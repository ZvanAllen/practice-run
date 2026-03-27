import { describe, expect, it } from 'vitest';
import { DECISIONS, GOALS } from '@/lib/content';
import { validateContent } from '@/lib/content-validation';
import type { Decision, GoalDefinition } from '@/lib/types';

describe('content validation', () => {
  it('accepts the seeded content library', () => {
    expect(validateContent({ goals: GOALS, decisions: DECISIONS })).toEqual([]);
  });

  it('reports goal, tag, and choice authoring errors clearly', () => {
    const goals: GoalDefinition[] = [
      {
        id: 'balance',
        label: 'Balance',
        group: 'Lifestyle',
        description: 'Protect time for life outside work.'
      },
      {
        id: 'balance',
        label: '',
        group: 'Lifestyle',
        description: ''
      }
    ];

    const decisions: Decision[] = [
      {
        id: 'bad_card',
        title: '',
        category: 'Career',
        prompt: '',
        requiredProfileTags: ['unknown-tag'],
        goalTags: ['missing-goal'],
        choices: [
          {
            id: 'duplicate_choice',
            label: '',
            summary: '',
            effects: { wellBeing: Number.NaN },
            stress: 0,
            burnout: 0,
            weeklyHours: 0,
            timeDebt: 0,
            addFlags: ['unknown-flag'],
            goalProgress: ['missing-goal']
          },
          {
            id: 'duplicate_choice',
            label: 'Repeat the id',
            summary: 'Still invalid because the id is duplicated.',
            effects: {},
            stress: Number.POSITIVE_INFINITY,
            burnout: 0,
            weeklyHours: 0,
            timeDebt: 0
          }
        ]
      }
    ];

    const errors = validateContent({ goals, decisions });

    expect(errors).toEqual(
      expect.arrayContaining([
        'Goal id "balance" is duplicated.',
        'Goal "balance" must have a non-empty label.',
        'Goal "balance" must have a non-empty description.',
        'Decision "bad_card" must have a non-empty title.',
        'Decision "bad_card" must have a non-empty prompt.',
        'Decision "bad_card" references unknown goalTag "missing-goal".',
        'Decision "bad_card" uses unknown requiredProfileTag "unknown-tag".',
        'Decision "bad_card" choice "duplicate_choice" has an empty summary.',
        'Decision "bad_card" choice "duplicate_choice" has an empty label.',
        'Decision "bad_card" choice "duplicate_choice" effect "wellBeing" must be a finite number.',
        'Decision "bad_card" choice "duplicate_choice" adds unknown flag "unknown-flag".',
        'Decision "bad_card" choice "duplicate_choice" references unknown goalProgress "missing-goal".',
        'Decision "bad_card" repeats choice id "duplicate_choice".',
        'Decision "bad_card" choice "duplicate_choice" stress must be a finite number.'
      ])
    );
  });
});
