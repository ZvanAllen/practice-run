import { describe, expect, it } from 'vitest';
import { DECISIONS } from '@/lib/content';
import {
  applyChoice,
  createInitialState,
  createProfileFromDraft,
  getAlignmentRate,
  getNextDecision,
  normalizeCoreValues
} from '@/lib/game';
import type { Decision } from '@/lib/types';

const profile = createProfileFromDraft({
  name: 'Test Learner',
  coreValues: {
    wellBeing: 30,
    relationships: 30,
    finance: 20,
    fulfillment: 20
  },
  lifeGoals: ['work_life_balance', 'teaching', 'financial_independence'],
  career: {
    clinicHours: 'full-time',
    erCoverage: 'none',
    hospitalCoverage: 'none',
    obstetrics: 'none'
  },
  personal: {
    relationshipStatus: 'partner',
    childrenCount: 0,
    hasDependents: false
  }
});

describe('simulation engine', () => {
  it('normalizes core values to a total of 100', () => {
    const normalized = normalizeCoreValues({
      wellBeing: 10,
      relationships: 10,
      finance: 10,
      fulfillment: 0
    });

    expect(
      Object.values(normalized).reduce((sum, value) => sum + value, 0)
    ).toBe(100);
  });

  it('applies a choice and records history', () => {
    const state = createInitialState(profile);
    const decision = DECISIONS.find(
      (item) => item.id === 'teaching_residents_block'
    );

    expect(decision).toBeTruthy();

    const next = applyChoice({
      profile,
      state,
      decision: decision!,
      choice: decision!.choices[0]
    });

    expect(next.turn).toBe(1);
    expect(next.history).toHaveLength(1);
    expect(next.timelineWeeks).toBeGreaterThan(0);
    expect(next.lastOutcomeSummary).toContain(decision!.choices[0].summary);
  });

  it('eventually reaches the 5-year reflection checkpoint', () => {
    let state = createInitialState(profile);

    for (let index = 0; index < 24; index += 1) {
      const decision = getNextDecision(DECISIONS, profile, state);
      expect(decision).toBeTruthy();

      state = applyChoice({
        profile,
        state,
        decision: decision!,
        choice: decision!.choices[0]
      });

      if (state.pendingReflection?.checkpointYear === 5) {
        break;
      }
    }

    expect(state.completedCheckpoints).toContain(5);
    expect(state.pendingReflection?.checkpointYear).toBe(5);
  });

  it('tracks alignment rate from history entries', () => {
    let state = createInitialState(profile);
    const firstDecision = getNextDecision(DECISIONS, profile, state)!;
    state = applyChoice({
      profile,
      state,
      decision: firstDecision,
      choice: firstDecision.choices[0]
    });

    const rate = getAlignmentRate(state.history);
    expect(rate).toBeGreaterThanOrEqual(0);
    expect(rate).toBeLessThanOrEqual(100);
  });

  it('does not resurface used non-repeatable decisions', () => {
    const oneTimeDecision: Decision = {
      id: 'one_time_card',
      title: 'One-time chapter',
      category: 'Career',
      prompt: 'A one-time opportunity appears.',
      choices: [
        {
          id: 'take_it',
          label: 'Take it',
          summary: 'You take the opportunity.',
          effects: { fulfillment: 2 },
          stress: 1,
          burnout: 0,
          weeklyHours: 1,
          timeDebt: 0
        }
      ]
    };

    const state = createInitialState(profile);
    state.usedDecisionIds = [oneTimeDecision.id];

    expect(getNextDecision([oneTimeDecision], profile, state)).toBeNull();
  });

  it('still allows repeatable decisions after prior use', () => {
    const repeatableDecision: Decision = {
      id: 'repeatable_check_in',
      title: 'Repeatable check-in',
      category: 'Health & Well-being',
      prompt: 'You reconsider a sustainable routine.',
      repeatable: true,
      choices: [
        {
          id: 'keep_it_up',
          label: 'Keep it up',
          summary: 'You reinforce the routine.',
          effects: { wellBeing: 2 },
          stress: -1,
          burnout: -1,
          weeklyHours: 0,
          timeDebt: -1
        }
      ]
    };

    const state = createInitialState(profile);
    state.usedDecisionIds = [repeatableDecision.id];
    state.history = [
      {
        decisionId: repeatableDecision.id,
        decisionTitle: repeatableDecision.title,
        choiceId: repeatableDecision.choices[0].id,
        choiceLabel: repeatableDecision.choices[0].label,
        year: 1,
        weeksElapsed: 26,
        alignmentScore: 1,
        summary: repeatableDecision.choices[0].summary
      }
    ];

    expect(getNextDecision([repeatableDecision], profile, state)?.id).toBe(repeatableDecision.id);
  });
});
