import type { Decision, DecisionChoice, GoalDefinition, ValueKey } from '@/lib/types';

const VALUE_KEYS: ValueKey[] = ['wellBeing', 'relationships', 'finance', 'fulfillment'];

const DECISION_CATEGORIES = new Set<Decision['category']>([
  'Career',
  'Personal Life',
  'Finance',
  'Health & Well-being',
  'Leisure & Development',
  'Community'
]);

const PROFILE_TAGS = new Set([
  'partnered',
  'hasChildren',
  'hasDependents',
  'fullTime',
  'partTime',
  'erWork',
  'hospitalWork',
  'obWork'
]);

const FLAG_KEYS = new Set([
  'er-light',
  'er-heavy',
  'hospital-light',
  'inpatient-rounds',
  'ob-light',
  'obstetrics-call',
  'leader',
  'teaching-track',
  'research-track',
  'community-anchor',
  'clinic-owner',
  'side-business',
  'therapy-routine',
  'fitness-habit',
  'creative-practice',
  'financial-plan',
  'admin-support',
  'flex-schedule',
  'parent',
  'caregiver'
]);

function validateNumericField(value: number, path: string, errors: string[]) {
  if (!Number.isFinite(value)) {
    errors.push(`${path} must be a finite number.`);
  }
}

function validateChoice(
  decision: Decision,
  choice: DecisionChoice,
  goalIds: Set<string>,
  errors: string[]
) {
  if (!choice.label.trim()) {
    errors.push(`Decision "${decision.id}" choice "${choice.id}" has an empty label.`);
  }

  if (!choice.summary.trim()) {
    errors.push(`Decision "${decision.id}" choice "${choice.id}" has an empty summary.`);
  }

  for (const key of Object.keys(choice.effects)) {
    if (!VALUE_KEYS.includes(key as ValueKey)) {
      errors.push(`Decision "${decision.id}" choice "${choice.id}" uses unknown effect key "${key}".`);
      continue;
    }

    validateNumericField(choice.effects[key as ValueKey] ?? 0, `Decision "${decision.id}" choice "${choice.id}" effect "${key}"`, errors);
  }

  validateNumericField(choice.stress, `Decision "${decision.id}" choice "${choice.id}" stress`, errors);
  validateNumericField(choice.burnout, `Decision "${decision.id}" choice "${choice.id}" burnout`, errors);
  validateNumericField(choice.weeklyHours, `Decision "${decision.id}" choice "${choice.id}" weeklyHours`, errors);
  validateNumericField(choice.timeDebt, `Decision "${decision.id}" choice "${choice.id}" timeDebt`, errors);

  for (const goalId of choice.goalProgress ?? []) {
    if (!goalIds.has(goalId)) {
      errors.push(`Decision "${decision.id}" choice "${choice.id}" references unknown goalProgress "${goalId}".`);
    }
  }

  for (const flag of choice.addFlags ?? []) {
    if (!FLAG_KEYS.has(flag)) {
      errors.push(`Decision "${decision.id}" choice "${choice.id}" adds unknown flag "${flag}".`);
    }
  }

  for (const flag of choice.removeFlags ?? []) {
    if (!FLAG_KEYS.has(flag)) {
      errors.push(`Decision "${decision.id}" choice "${choice.id}" removes unknown flag "${flag}".`);
    }
  }
}

export function validateGoals(goals: GoalDefinition[]) {
  const errors: string[] = [];
  const seenGoalIds = new Set<string>();

  for (const goal of goals) {
    if (!goal.id.trim()) {
      errors.push('Goals must have a non-empty id.');
      continue;
    }

    if (seenGoalIds.has(goal.id)) {
      errors.push(`Goal id "${goal.id}" is duplicated.`);
    }
    seenGoalIds.add(goal.id);

    if (!goal.label.trim()) {
      errors.push(`Goal "${goal.id}" must have a non-empty label.`);
    }

    if (!goal.description.trim()) {
      errors.push(`Goal "${goal.id}" must have a non-empty description.`);
    }
  }

  return errors;
}

export function validateDecisions(decisions: Decision[], goals: GoalDefinition[]) {
  const errors: string[] = [];
  const seenDecisionIds = new Set<string>();
  const goalIds = new Set(goals.map((goal) => goal.id));

  for (const decision of decisions) {
    if (!decision.id.trim()) {
      errors.push('Decisions must have a non-empty id.');
      continue;
    }

    if (seenDecisionIds.has(decision.id)) {
      errors.push(`Decision id "${decision.id}" is duplicated.`);
    }
    seenDecisionIds.add(decision.id);

    if (!DECISION_CATEGORIES.has(decision.category)) {
      errors.push(`Decision "${decision.id}" uses unsupported category "${decision.category}".`);
    }

    if (!decision.title.trim()) {
      errors.push(`Decision "${decision.id}" must have a non-empty title.`);
    }

    if (!decision.prompt.trim()) {
      errors.push(`Decision "${decision.id}" must have a non-empty prompt.`);
    }

    if (decision.choices.length < 2) {
      errors.push(`Decision "${decision.id}" must provide at least two choices.`);
    }

    const seenChoiceIds = new Set<string>();
    for (const choice of decision.choices) {
      if (!choice.id.trim()) {
        errors.push(`Decision "${decision.id}" has a choice with an empty id.`);
        continue;
      }

      if (seenChoiceIds.has(choice.id)) {
        errors.push(`Decision "${decision.id}" repeats choice id "${choice.id}".`);
      }
      seenChoiceIds.add(choice.id);

      validateChoice(decision, choice, goalIds, errors);
    }

    for (const goalId of decision.goalTags ?? []) {
      if (!goalIds.has(goalId)) {
        errors.push(`Decision "${decision.id}" references unknown goalTag "${goalId}".`);
      }
    }

    for (const tag of decision.requiredProfileTags ?? []) {
      if (!PROFILE_TAGS.has(tag)) {
        errors.push(`Decision "${decision.id}" uses unknown requiredProfileTag "${tag}".`);
      }
    }

    if (decision.minYear !== undefined) {
      validateNumericField(decision.minYear, `Decision "${decision.id}" minYear`, errors);
    }

    if (decision.maxYear !== undefined) {
      validateNumericField(decision.maxYear, `Decision "${decision.id}" maxYear`, errors);
    }

    if (
      decision.minYear !== undefined &&
      decision.maxYear !== undefined &&
      decision.minYear > decision.maxYear
    ) {
      errors.push(`Decision "${decision.id}" has minYear greater than maxYear.`);
    }

    if (decision.weeksAdvanced !== undefined) {
      validateNumericField(decision.weeksAdvanced, `Decision "${decision.id}" weeksAdvanced`, errors);
    }
  }

  return errors;
}

export function validateContent(input: {
  goals: GoalDefinition[];
  decisions: Decision[];
}) {
  return [...validateGoals(input.goals), ...validateDecisions(input.decisions, input.goals)];
}
