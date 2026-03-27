import type { ReflectionSummary } from '@/lib/types';
import { getGoalLabel, VALUE_LABELS } from '@/lib/game';
import { SectionCard } from '@/components/section-card';

type ReflectionCardProps = {
  reflection: ReflectionSummary;
  achievedGoals: string[];
  pendingGoals: string[];
  onContinue: () => void;
};

export function ReflectionCard({
  reflection,
  achievedGoals,
  pendingGoals,
  onContinue
}: ReflectionCardProps) {
  return (
    <SectionCard
      title={`${reflection.checkpointYear}-year reflection`}
      eyebrow="Soft checkpoint"
      actions={
        <button type="button" className="button" onClick={onContinue}>
          Continue the run
        </button>
      }
    >
      <div className="reflection-grid">
        <div className="metric">
          <span>Aligned choices</span>
          <strong>{reflection.alignedChoiceRate}%</strong>
        </div>
        <div className="metric">
          <span>Selected goals achieved</span>
          <strong>
            {reflection.selectedGoalsAchieved}/{reflection.selectedGoalsTotal}
          </strong>
        </div>
        <div className="metric">
          <span>Strongest dimension</span>
          <strong>{VALUE_LABELS[reflection.highestScore.key]}</strong>
        </div>
        <div className="metric">
          <span>Most strained dimension</span>
          <strong>{VALUE_LABELS[reflection.lowestScore.key]}</strong>
        </div>
      </div>

      <div className="two-column">
        <div>
          <h3>Mentor commentary</h3>
          <ul className="mentor-list">
            {reflection.mentorCommentary.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>

        <div>
          <h3>Goals achieved</h3>
          {achievedGoals.length ? (
            <ul className="status-list">
              {achievedGoals.map((goalId) => (
                <li key={goalId} className="status-item done">
                  {getGoalLabel(goalId)}
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted">No selected goals are marked achieved yet.</p>
          )}

          {pendingGoals.length ? (
            <>
              <h3>Still in progress</h3>
              <ul className="status-list">
                {pendingGoals.map((goalId) => (
                  <li key={goalId} className="status-item">
                    {getGoalLabel(goalId)}
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </div>
      </div>
    </SectionCard>
  );
}
