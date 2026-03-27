import { GOALS } from '@/lib/content';
import type {
  Decision,
  DecisionChoice,
  GameState,
  GoalSummary,
  PlayerProfile,
  PlayerProfileDraft,
  ReflectionSummary,
  ScoreMap,
  ValueKey
} from '@/lib/types';

export const VALUE_KEYS: ValueKey[] = ['wellBeing', 'relationships', 'finance', 'fulfillment'];

export const VALUE_LABELS: Record<ValueKey, string> = {
  wellBeing: 'Well-being',
  relationships: 'Relationships',
  finance: 'Finance',
  fulfillment: 'Professional fulfillment'
};

const REFLECTION_YEARS = [5, 10, 15, 20];
const WEEKLY_HOURS_BUDGET = 80;
const VALID_GOALS = new Set(GOALS.map((goal) => goal.id));

type FlagRule = {
  effects?: Partial<ScoreMap>;
  stress?: number;
  burnout?: number;
  timeDebt?: number;
};

const FLAG_RULES: Record<string, FlagRule> = {
  'er-light': {
    effects: { finance: 1, wellBeing: -1 },
    stress: 1
  },
  'er-heavy': {
    effects: { finance: 1, wellBeing: -1 },
    stress: 2,
    burnout: 1
  },
  'hospital-light': {
    effects: { fulfillment: 1 },
    stress: 1
  },
  'inpatient-rounds': {
    effects: { fulfillment: 1, wellBeing: -1 },
    stress: 1,
    burnout: 1
  },
  'ob-light': {
    effects: { fulfillment: 1, relationships: -1 },
    stress: 1
  },
  'obstetrics-call': {
    effects: { fulfillment: 1, relationships: -1 },
    stress: 2,
    burnout: 1
  },
  leader: {
    effects: { fulfillment: 1, relationships: -1 },
    stress: 1
  },
  'teaching-track': {
    effects: { fulfillment: 1, relationships: 1 }
  },
  'research-track': {
    effects: { fulfillment: 1 },
    stress: 1
  },
  'community-anchor': {
    effects: { fulfillment: 1, relationships: 1 },
    stress: 1
  },
  'clinic-owner': {
    effects: { finance: 1, fulfillment: 1 },
    stress: 1
  },
  'side-business': {
    effects: { finance: 1 },
    stress: 1
  },
  'therapy-routine': {
    effects: { wellBeing: 1 },
    stress: -2,
    burnout: -1
  },
  'fitness-habit': {
    effects: { wellBeing: 1 },
    stress: -1,
    burnout: -1
  },
  'creative-practice': {
    effects: { wellBeing: 1, relationships: 1 },
    stress: -1
  },
  'financial-plan': {
    effects: { finance: 1 },
    stress: -1
  },
  'admin-support': {
    effects: { wellBeing: 1, fulfillment: 1 },
    stress: -1,
    timeDebt: -1
  },
  'flex-schedule': {
    effects: { wellBeing: 1, relationships: 1 },
    stress: -1,
    timeDebt: -1
  }
};

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function cloneState(state: GameState): GameState {
  return {
    ...state,
    scores: { ...state.scores },
    history: [...state.history],
    usedDecisionIds: [...state.usedDecisionIds],
    flags: [...state.flags],
    achievedGoals: [...state.achievedGoals],
    focusHistory: [...state.focusHistory],
    neglectHistory: [...state.neglectHistory],
    completedCheckpoints: [...state.completedCheckpoints],
    pendingReflection: state.pendingReflection
      ? {
          ...state.pendingReflection,
          highestScore: { ...state.pendingReflection.highestScore },
          lowestScore: { ...state.pendingReflection.lowestScore },
          mentorCommentary: [...state.pendingReflection.mentorCommentary]
        }
      : null
  };
}

export function normalizeCoreValues(values: ScoreMap): ScoreMap {
  const raw = VALUE_KEYS.map((key) => Math.max(0, Number(values[key] ?? 0)));
  const total = raw.reduce((sum, value) => sum + value, 0);

  if (total === 0) {
    return {
      wellBeing: 25,
      relationships: 25,
      finance: 25,
      fulfillment: 25
    };
  }

  const normalized = raw.map((value) => Math.floor((value / total) * 100));
  let remainder = 100 - normalized.reduce((sum, value) => sum + value, 0);
  let index = 0;

  while (remainder > 0) {
    normalized[index % normalized.length] += 1;
    remainder -= 1;
    index += 1;
  }

  return {
    wellBeing: normalized[0],
    relationships: normalized[1],
    finance: normalized[2],
    fulfillment: normalized[3]
  };
}

export function createProfileFromDraft(draft: PlayerProfileDraft): PlayerProfile {
  const lifeGoals = Array.from(new Set(draft.lifeGoals.filter((goal) => VALID_GOALS.has(goal))));
  return {
    id: `profile-${Date.now()}`,
    createdAt: new Date().toISOString(),
    name: draft.name.trim() || 'Learner',
    coreValues: normalizeCoreValues(draft.coreValues),
    lifeGoals,
    career: draft.career,
    personal: draft.personal
  };
}

export function calculateBaselineWeeklyHours(profile: PlayerProfile) {
  const clinicHours = {
    'full-time': 40,
    'part-time': 26,
    'walk-in': 32
  }[profile.career.clinicHours];

  const erHours = {
    none: 0,
    monthly: 2,
    biweekly: 5,
    weekly: 8
  }[profile.career.erCoverage];

  const hospitalHours = {
    none: 0,
    consults: 3,
    'inpatient-rounds': 6
  }[profile.career.hospitalCoverage];

  const obstetricsHours = {
    none: 0,
    low: 2,
    regular: 5
  }[profile.career.obstetrics];

  return clinicHours + erHours + hospitalHours + obstetricsHours;
}

export function getProfileTags(profile: PlayerProfile) {
  const tags = new Set<string>();

  if (profile.personal.relationshipStatus !== 'single') {
    tags.add('partnered');
  }

  if (profile.personal.childrenCount > 0) {
    tags.add('hasChildren');
  }

  if (profile.personal.hasDependents) {
    tags.add('hasDependents');
  }

  if (profile.career.clinicHours === 'full-time') {
    tags.add('fullTime');
  }

  if (profile.career.clinicHours === 'part-time') {
    tags.add('partTime');
  }

  if (profile.career.erCoverage !== 'none') {
    tags.add('erWork');
  }

  if (profile.career.hospitalCoverage !== 'none') {
    tags.add('hospitalWork');
  }

  if (profile.career.obstetrics !== 'none') {
    tags.add('obWork');
  }

  return [...tags];
}

function getStartingFlags(profile: PlayerProfile) {
  const flags = new Set<string>();

  if (profile.career.erCoverage === 'monthly') {
    flags.add('er-light');
  }

  if (profile.career.erCoverage === 'biweekly' || profile.career.erCoverage === 'weekly') {
    flags.add('er-heavy');
  }

  if (profile.career.hospitalCoverage === 'consults') {
    flags.add('hospital-light');
  }

  if (profile.career.hospitalCoverage === 'inpatient-rounds') {
    flags.add('inpatient-rounds');
  }

  if (profile.career.obstetrics === 'low') {
    flags.add('ob-light');
  }

  if (profile.career.obstetrics === 'regular') {
    flags.add('obstetrics-call');
  }

  if (profile.personal.childrenCount > 0) {
    flags.add('parent');
  }

  if (profile.personal.hasDependents) {
    flags.add('caregiver');
  }

  return [...flags];
}

function getInitialAchievedGoals(profile: PlayerProfile) {
  const achieved = new Set<string>();

  if (profile.personal.relationshipStatus !== 'single') {
    achieved.add('partner');
  }

  if (profile.personal.childrenCount > 0) {
    achieved.add('children');
  }

  if (profile.personal.hasDependents) {
    achieved.add('aging_family');
  }

  return [...achieved];
}

function createInitialScores(profile: PlayerProfile): ScoreMap {
  return {
    wellBeing: clamp(58 + Math.round((profile.coreValues.wellBeing - 25) / 2), 40, 75),
    relationships: clamp(58 + Math.round((profile.coreValues.relationships - 25) / 2), 40, 75),
    finance: clamp(58 + Math.round((profile.coreValues.finance - 25) / 2), 40, 75),
    fulfillment: clamp(58 + Math.round((profile.coreValues.fulfillment - 25) / 2), 40, 75)
  };
}

export function createInitialState(profile: PlayerProfile): GameState {
  const baselineWeeklyHours = calculateBaselineWeeklyHours(profile);

  return {
    timelineWeeks: 0,
    turn: 0,
    scores: createInitialScores(profile),
    weeklyHoursBudget: WEEKLY_HOURS_BUDGET,
    weeklyHoursCommitted: baselineWeeklyHours,
    stress: clamp(18 + Math.round((baselineWeeklyHours - 30) / 2), 10, 45),
    burnoutRisk: clamp(10 + Math.round((baselineWeeklyHours - 30) / 3), 5, 30),
    timeDebt: 0,
    history: [],
    usedDecisionIds: [],
    flags: getStartingFlags(profile),
    achievedGoals: getInitialAchievedGoals(profile),
    focusHistory: [],
    neglectHistory: [],
    completedCheckpoints: [],
    pendingReflection: null,
    lastOutcomeSummary:
      'Time is compressed in this prototype. Each card represents a meaningful chapter, not a single day.'
  };
}

export function getCurrentYear(state: GameState) {
  return Number((state.timelineWeeks / 52).toFixed(1));
}

export function getGoalLabel(goalId: string) {
  return GOALS.find((goal) => goal.id === goalId)?.label ?? goalId;
}

function deriveDynamicAchievements(profile: PlayerProfile, state: GameState) {
  const achieved = new Set<string>(state.achievedGoals);

  if (state.scores.wellBeing >= 68 && state.stress <= 45 && state.timeDebt <= 8) {
    achieved.add('work_life_balance');
  }

  if (state.scores.finance >= 80) {
    achieved.add('financial_independence');
  }

  if (state.scores.finance >= 70 && state.flags.includes('financial-plan')) {
    achieved.add('debt_reduction');
  }

  if (state.scores.wellBeing >= 72 && state.flags.includes('fitness-habit')) {
    achieved.add('fitness');
  }

  if (state.scores.relationships >= 72) {
    achieved.add('friendships');
  }

  if (state.flags.includes('creative-practice')) {
    achieved.add('creative_hobbies');
  }

  if (state.flags.includes('therapy-routine') && state.scores.wellBeing >= 65) {
    achieved.add('spiritual_growth');
  }

  if (state.flags.includes('teaching-track')) {
    achieved.add('teaching');
  }

  if (state.flags.includes('research-track')) {
    achieved.add('research');
  }

  if (state.flags.includes('community-anchor')) {
    achieved.add('volunteering');
  }

  if (state.flags.includes('leader')) {
    achieved.add('leadership');
  }

  if (state.flags.includes('clinic-owner') || state.flags.includes('side-business')) {
    achieved.add('business');
  }

  if (profile.personal.relationshipStatus !== 'single') {
    achieved.add('partner');
  }

  if (profile.personal.childrenCount > 0) {
    achieved.add('children');
  }

  if (profile.personal.hasDependents) {
    achieved.add('aging_family');
  }

  return [...achieved];
}

export function getSelectedGoalSummary(profile: PlayerProfile, state: GameState): GoalSummary {
  const achieved = new Set(deriveDynamicAchievements(profile, state));
  const selectedGoals = profile.lifeGoals.filter((goal) => VALID_GOALS.has(goal));

  return {
    achieved: selectedGoals.filter((goal) => achieved.has(goal)),
    pending: selectedGoals.filter((goal) => !achieved.has(goal)),
    total: selectedGoals.length
  };
}

function getPriorityKey(profile: PlayerProfile) {
  return VALUE_KEYS.slice().sort((left, right) => profile.coreValues[right] - profile.coreValues[left])[0];
}

export function getAlignmentRate(history: GameState['history']) {
  if (!history.length) {
    return 0;
  }

  const alignedChoices = history.filter((entry) => entry.alignmentScore >= 0).length;
  return Math.round((alignedChoices / history.length) * 100);
}

export function buildMentorCommentary(profile: PlayerProfile, state: GameState) {
  const notes: string[] = [];
  const priorityKey = getPriorityKey(profile);
  const goalSummary = getSelectedGoalSummary(profile, state);

  if (state.scores[priorityKey] < 45) {
    notes.push(
      `You began by prioritizing ${VALUE_LABELS[priorityKey].toLowerCase()}, but that domain is now under strain. What would it look like to protect it deliberately rather than hopefully?`
    );
  }

  if (state.stress >= 70 || state.burnoutRisk >= 75) {
    notes.push(
      'Your workload pattern is creating significant strain. In this prototype, burnout is a wake-up signal for recovery, delegation, and boundary-setting rather than a game-over condition.'
    );
  }

  if (goalSummary.total > 0 && goalSummary.achieved.length < Math.ceil(goalSummary.total / 2)) {
    notes.push(
      'Several of your selected life goals are still waiting for deliberate space. Which one keeps getting postponed because it never feels urgent enough?'
    );
  }

  if (state.scores.relationships >= 70 && state.scores.wellBeing >= 65 && state.stress <= 50) {
    notes.push(
      'You have built some protective factors around connection and recovery. Notice which structural choices, not just individual discipline, helped that balance survive.'
    );
  }

  if (!notes.length) {
    notes.push(
      'Your run is relatively balanced so far. Use the next few turns to test whether that balance survives new opportunities, obligations, and uncertainty.'
    );
  }

  return notes.slice(0, 3);
}

function buildReflectionSummary(
  profile: PlayerProfile,
  state: GameState,
  checkpointYear: number
): ReflectionSummary {
  const summary = getSelectedGoalSummary(profile, state);
  const orderedScores = VALUE_KEYS.map((key) => ({
    key,
    value: state.scores[key]
  })).sort((left, right) => right.value - left.value);

  return {
    checkpointYear,
    alignedChoiceRate: getAlignmentRate(state.history),
    selectedGoalsAchieved: summary.achieved.length,
    selectedGoalsTotal: summary.total,
    highestScore: orderedScores[0],
    lowestScore: orderedScores[orderedScores.length - 1],
    mentorCommentary: buildMentorCommentary(profile, state)
  };
}

function finalizeState(state: GameState) {
  for (const key of VALUE_KEYS) {
    state.scores[key] = clamp(state.scores[key], 0, 100);
  }

  state.stress = clamp(state.stress, 0, 100);
  state.burnoutRisk = clamp(state.burnoutRisk, 0, 100);
  state.timeDebt = clamp(state.timeDebt, 0, 100);
  state.weeklyHoursCommitted = clamp(state.weeklyHoursCommitted, 20, 95);

  return state;
}

function applyFlagEffects(state: GameState) {
  for (const flag of state.flags) {
    const rule = FLAG_RULES[flag];
    if (!rule) {
      continue;
    }

    if (rule.effects) {
      for (const key of VALUE_KEYS) {
        state.scores[key] += rule.effects[key] ?? 0;
      }
    }

    state.stress += rule.stress ?? 0;
    state.burnoutRisk += rule.burnout ?? 0;
    state.timeDebt += rule.timeDebt ?? 0;
  }
}

function getDominantPositiveKey(choice: DecisionChoice) {
  const positives = VALUE_KEYS.filter((key) => (choice.effects[key] ?? 0) > 0).sort(
    (left, right) => (choice.effects[right] ?? 0) - (choice.effects[left] ?? 0)
  );

  return positives[0] ?? null;
}

function getDominantNegativeKey(choice: DecisionChoice) {
  const negatives = VALUE_KEYS.filter((key) => (choice.effects[key] ?? 0) < 0).sort(
    (left, right) => (choice.effects[left] ?? 0) - (choice.effects[right] ?? 0)
  );

  return negatives[0] ?? null;
}

function applyMomentum(state: GameState) {
  const recentFocus = state.focusHistory.slice(-3);
  if (recentFocus.length === 3 && recentFocus.every((key) => key === recentFocus[0])) {
    const focus = recentFocus[0];

    if (focus === 'finance' || focus === 'fulfillment') {
      state.stress += 2;
      state.burnoutRisk += 1;
      state.scores.wellBeing -= 2;
      state.scores.relationships -= 1;
    }

    if (focus === 'wellBeing' || focus === 'relationships') {
      state.stress -= 1;
      state.burnoutRisk -= 2;
    }
  }

  const recentNeglect = state.neglectHistory.slice(-3);
  if (recentNeglect.length === 3 && recentNeglect.every((key) => key === recentNeglect[0])) {
    const neglected = recentNeglect[0];
    state.scores[neglected] -= 2;
  }
}

function calculateAlignment(profile: PlayerProfile, choice: DecisionChoice) {
  let score = 0;

  for (const key of VALUE_KEYS) {
    score += (profile.coreValues[key] / 25) * (choice.effects[key] ?? 0);
  }

  score -= choice.stress * 0.45;
  score -= choice.burnout * 0.5;
  score -= Math.max(0, choice.timeDebt) * 0.25;

  return Number(score.toFixed(1));
}

export function formatChoiceImpacts(choice: DecisionChoice) {
  const impacts: string[] = [];

  for (const key of VALUE_KEYS) {
    const delta = choice.effects[key] ?? 0;
    if (delta !== 0) {
      impacts.push(`${delta > 0 ? '+' : ''}${delta} ${VALUE_LABELS[key]}`);
    }
  }

  if (choice.stress !== 0) {
    impacts.push(`${choice.stress > 0 ? '+' : ''}${choice.stress} stress`);
  }

  if (choice.weeklyHours !== 0) {
    impacts.push(`${choice.weeklyHours > 0 ? '+' : ''}${choice.weeklyHours} weekly hrs`);
  }

  return impacts;
}

export function getNextDecision(decisions: Decision[], profile: PlayerProfile, state: GameState) {
  const activeTags = new Set([...getProfileTags(profile), ...state.flags]);
  const currentYear = getCurrentYear(state);
  const recentDecisionIds = state.history.slice(-3).map((entry) => entry.decisionId);

  const scored = decisions
    .filter((decision) => (decision.minYear ?? 0) <= currentYear)
    .filter((decision) => (decision.maxYear ?? 30) >= currentYear)
    .filter((decision) => decision.repeatable || !state.usedDecisionIds.includes(decision.id))
    .filter(
      (decision) =>
        !decision.requiredProfileTags ||
        decision.requiredProfileTags.every((tag) => activeTags.has(tag))
    )
    .map((decision) => {
      const usageCount = state.history.filter((entry) => entry.decisionId === decision.id).length;
      const goalMatches = (decision.goalTags ?? []).filter((goal) => profile.lifeGoals.includes(goal))
        .length;

      let score = 10 + goalMatches * 3 - usageCount * 4;

      if (!decision.repeatable) {
        score += 8;
      }

      if (decision.requiredProfileTags?.length) {
        score += 3;
      }

      if (recentDecisionIds.includes(decision.id)) {
        score -= 25;
      }

      return {
        decision,
        score
      };
    })
    .sort((left, right) => right.score - left.score || left.decision.title.localeCompare(right.decision.title));

  return scored[0]?.decision ?? null;
}

export function applyChoice(input: {
  profile: PlayerProfile;
  state: GameState;
  decision: Decision;
  choice: DecisionChoice;
}) {
  const { profile, state, decision, choice } = input;
  const next = cloneState(state);

  next.turn += 1;
  next.pendingReflection = null;

  applyFlagEffects(next);

  for (const key of VALUE_KEYS) {
    next.scores[key] += choice.effects[key] ?? 0;
  }

  next.stress += choice.stress;
  next.burnoutRisk += choice.burnout;
  next.weeklyHoursCommitted += choice.weeklyHours;
  next.timeDebt += choice.timeDebt;

  const flags = new Set(next.flags);
  for (const flag of choice.removeFlags ?? []) {
    flags.delete(flag);
  }
  for (const flag of choice.addFlags ?? []) {
    flags.add(flag);
  }
  next.flags = [...flags];

  next.achievedGoals = Array.from(
    new Set([...next.achievedGoals, ...(choice.goalProgress ?? [])])
  );

  const overload = Math.max(0, next.weeklyHoursCommitted - next.weeklyHoursBudget);
  if (overload > 0) {
    next.timeDebt += Math.round(overload / 4);
    next.stress += Math.round(overload / 5);
    next.burnoutRisk += Math.round(overload / 6);
  }

  if (overload === 0 && choice.weeklyHours <= 0) {
    next.timeDebt -= 2;
    next.stress -= 1;
  }

  if (next.timeDebt >= 16) {
    next.scores.wellBeing -= 2;
    next.scores.relationships -= 1;
  }

  if (next.stress >= 70) {
    next.scores.wellBeing -= 2;
  }

  if (next.burnoutRisk >= 80) {
    next.scores.wellBeing -= 2;
  }

  const focusKey = getDominantPositiveKey(choice);
  const neglectKey = getDominantNegativeKey(choice);

  if (focusKey) {
    next.focusHistory = [...next.focusHistory.slice(-3), focusKey];
  }

  if (neglectKey) {
    next.neglectHistory = [...next.neglectHistory.slice(-3), neglectKey];
  }

  applyMomentum(next);

  next.timelineWeeks += decision.weeksAdvanced ?? 26;
  next.achievedGoals = deriveDynamicAchievements(profile, next);

  const alignmentScore = calculateAlignment(profile, choice);
  next.history = [
    ...next.history,
    {
      decisionId: decision.id,
      decisionTitle: decision.title,
      choiceId: choice.id,
      choiceLabel: choice.label,
      year: getCurrentYear(next),
      weeksElapsed: next.timelineWeeks,
      alignmentScore,
      summary: choice.summary
    }
  ];

  if (!decision.repeatable) {
    next.usedDecisionIds = [...next.usedDecisionIds, decision.id];
  }

  next.lastOutcomeSummary = choice.summary;

  const checkpoint = REFLECTION_YEARS.find(
    (year) => !next.completedCheckpoints.includes(year) && getCurrentYear(next) >= year
  );

  if (checkpoint) {
    next.completedCheckpoints = [...next.completedCheckpoints, checkpoint];
    next.pendingReflection = buildReflectionSummary(profile, next, checkpoint);
  }

  return finalizeState(next);
}

export function continueAfterReflection(state: GameState) {
  return {
    ...state,
    pendingReflection: null
  };
}
