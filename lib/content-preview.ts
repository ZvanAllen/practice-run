import type { Decision } from '@/lib/types';

export type DecisionCategorySummary = {
  category: Decision['category'];
  count: number;
};

export type DecisionPreviewSummary = {
  totalDecisions: number;
  repeatableCount: number;
  setupSensitiveCount: number;
  goalTaggedCount: number;
  categoryBreakdown: DecisionCategorySummary[];
};

export function getDecisionPreviewSummary(decisions: Decision[]): DecisionPreviewSummary {
  const categoryCounts = new Map<Decision['category'], number>();

  for (const decision of decisions) {
    categoryCounts.set(decision.category, (categoryCounts.get(decision.category) ?? 0) + 1);
  }

  const categoryBreakdown = [...categoryCounts.entries()]
    .map(([category, count]) => ({ category, count }))
    .sort((left, right) => right.count - left.count || left.category.localeCompare(right.category));

  return {
    totalDecisions: decisions.length,
    repeatableCount: decisions.filter((decision) => decision.repeatable).length,
    setupSensitiveCount: decisions.filter((decision) => decision.requiredProfileTags?.length).length,
    goalTaggedCount: decisions.filter((decision) => decision.goalTags?.length).length,
    categoryBreakdown
  };
}
