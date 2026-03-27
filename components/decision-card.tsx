import { formatChoiceImpacts } from '@/lib/game';
import type { Decision, DecisionChoice } from '@/lib/types';
import { SectionCard } from '@/components/section-card';

type DecisionCardProps = {
  decision: Decision;
  onChoose: (choice: DecisionChoice) => void;
};

export function DecisionCard({ decision, onChoose }: DecisionCardProps) {
  return (
    <SectionCard
      title={decision.title}
      eyebrow={`${decision.category} · prototype chapter`}
    >
      <p className="lede">{decision.prompt}</p>
      <div className="choice-list">
        {decision.choices.map((choice) => (
          <button
            key={choice.id}
            type="button"
            className="choice-button"
            onClick={() => onChoose(choice)}
          >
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
          </button>
        ))}
      </div>
    </SectionCard>
  );
}
