export type ValueKey = 'wellBeing' | 'relationships' | 'finance' | 'fulfillment';

export type ScoreMap = Record<ValueKey, number>;

export type CareerSetup = {
  clinicHours: 'full-time' | 'part-time' | 'walk-in';
  erCoverage: 'none' | 'monthly' | 'biweekly' | 'weekly';
  hospitalCoverage: 'none' | 'consults' | 'inpatient-rounds';
  obstetrics: 'none' | 'low' | 'regular';
};

export type PersonalSetup = {
  relationshipStatus: 'single' | 'partner' | 'married';
  childrenCount: number;
  hasDependents: boolean;
};

export type PlayerProfileDraft = {
  name: string;
  coreValues: ScoreMap;
  lifeGoals: string[];
  career: CareerSetup;
  personal: PersonalSetup;
};

export type PlayerProfile = PlayerProfileDraft & {
  id: string;
  createdAt: string;
};

export type GoalDefinition = {
  id: string;
  label: string;
  group: 'Personal' | 'Professional' | 'Lifestyle' | 'Financial' | 'Community';
  description: string;
};

export type DecisionChoice = {
  id: string;
  label: string;
  summary: string;
  effects: Partial<ScoreMap>;
  stress: number;
  burnout: number;
  weeklyHours: number;
  timeDebt: number;
  addFlags?: string[];
  removeFlags?: string[];
  goalProgress?: string[];
};

export type Decision = {
  id: string;
  title: string;
  category:
    | 'Career'
    | 'Personal Life'
    | 'Finance'
    | 'Health & Well-being'
    | 'Leisure & Development'
    | 'Community';
  prompt: string;
  context?: string;
  minYear?: number;
  maxYear?: number;
  weeksAdvanced?: number;
  repeatable?: boolean;
  goalTags?: string[];
  requiredProfileTags?: string[];
  choices: DecisionChoice[];
};

export type HistoryEntry = {
  decisionId: string;
  decisionTitle: string;
  choiceId: string;
  choiceLabel: string;
  year: number;
  weeksElapsed: number;
  alignmentScore: number;
  summary: string;
};

export type ReflectionSummary = {
  checkpointYear: number;
  alignedChoiceRate: number;
  selectedGoalsAchieved: number;
  selectedGoalsTotal: number;
  highestScore: { key: ValueKey; value: number };
  lowestScore: { key: ValueKey; value: number };
  mentorCommentary: string[];
};

export type GoalSummary = {
  achieved: string[];
  pending: string[];
  total: number;
};

export type GameState = {
  timelineWeeks: number;
  turn: number;
  scores: ScoreMap;
  weeklyHoursBudget: number;
  weeklyHoursCommitted: number;
  stress: number;
  burnoutRisk: number;
  timeDebt: number;
  history: HistoryEntry[];
  usedDecisionIds: string[];
  flags: string[];
  achievedGoals: string[];
  focusHistory: ValueKey[];
  neglectHistory: ValueKey[];
  completedCheckpoints: number[];
  pendingReflection: ReflectionSummary | null;
  lastOutcomeSummary: string | null;
};
