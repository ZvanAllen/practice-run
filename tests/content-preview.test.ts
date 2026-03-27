import { describe, expect, it } from 'vitest';
import { DECISIONS } from '@/lib/content';
import { getDecisionPreviewSummary } from '@/lib/content-preview';

describe('content preview summary', () => {
  it('summarizes the seeded decision library', () => {
    const summary = getDecisionPreviewSummary(DECISIONS);

    expect(summary.totalDecisions).toBe(34);
    expect(summary.repeatableCount).toBe(10);
    expect(summary.setupSensitiveCount).toBe(6);
    expect(summary.goalTaggedCount).toBe(32);
    expect(summary.categoryBreakdown).toEqual([
      { category: 'Career', count: 12 },
      { category: 'Personal Life', count: 6 },
      { category: 'Finance', count: 5 },
      { category: 'Community', count: 4 },
      { category: 'Health & Well-being', count: 4 },
      { category: 'Leisure & Development', count: 3 }
    ]);
  });
});
