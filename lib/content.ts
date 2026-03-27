import decisionsData from '@/data/decisions.json';
import goalsData from '@/data/goals.json';
import type { Decision, GoalDefinition } from '@/lib/types';

export const GOALS = goalsData as GoalDefinition[];
export const DECISIONS = decisionsData as Decision[];
