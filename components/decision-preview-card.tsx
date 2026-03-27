import { formatChoiceImpacts } from '@/lib/game';
import type { Decision } from '@/lib/types';
import { SectionCard } from '@/components/section-card';

type DecisionPreviewCardProps = {
  decision: Decision;
  goalLabels: Record<string, string>;
};

function formatWindow(decision: Decision) {
  if (decision.minYear === undefined && decision.maxYear === undefined) {
    return 'Any point in the run';
  }

  if (decision.minYear !== undefined && decision.maxYear !== undefined) {
    return `Years ${decision.minYear} to ${decision.maxYear}`;
  }

  if (decision.minYear !== undefined) {
    return `Year ${decision.minYear} onward`;
  }

  return `Up to year ${decision.maxYear}`;
}

export function DecisionPreviewCard({ decision, goalLabels }: DecisionPreviewCardProps) {
  return (
    <SectionCard
      title={decision.title}
      eyebrow={`${decision.category} - ${decision.repeatable ? 'repeatable' : 'one-time'} chapter`}
    >
      <p className="lede">{decision.prompt}</p>

      {decision.context ? <p className="muted">{decision.context}</p> : null}

      <div className="preview-pill-row">
        <span className="preview-pill">{formatWindow(decision)}</span>
        <span className="preview-pill">Advances {decision.weeksAdvanced ?? 26} weeks</span>
        <span className="preview-pill">{decision.choices.length} choices</span>
      </div>

      {decision.goalTags?.length ? (
        <div className="preview-meta-group">
          <h3>Goal tags</h3>
          <div className="preview-pill-row">
            {decision.goalTags.map((goalId) => (
              <span key={goalId} className="preview-pill">
                {goalLabels[goalId] ?? goalId}
              </span>
            ))}
          </div>
        </div>
      ) : null}

      {decision.requiredProfileTags?.length ? (
        <div className="preview-meta-group">
          <h3>Profile tags required</h3>
          <div className="preview-pill-row">
            {decision.requiredProfileTags.map((tag) => (
              <span key={tag} className="preview-pill">
                {tag}
              </span>
            ))}
          </div>
        </div>
      ) : null}

      <div className="choice-preview-list">
        {decision.choices.map((choice) => (
          <article key={choice.id} className="choice-preview-card">
            <div className="choice-header">
              <h3>{choice.label}</h3>
            </div>
            <p>{choice.summary}</p>
            <div className="impact-list">
              {formatChoiceImpacts(choice).map((impact) => (
                <span key={impact} className="impact-pill">
                  {impact}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </SectionCard>
  );
}
