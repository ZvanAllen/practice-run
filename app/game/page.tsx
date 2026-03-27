'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { DecisionCard } from '@/components/decision-card';
import { ReflectionCard } from '@/components/reflection-card';
import { SectionCard } from '@/components/section-card';
import { StatBar } from '@/components/stat-bar';
import { DECISIONS } from '@/lib/content';
import {
  VALUE_KEYS,
  VALUE_LABELS,
  applyChoice,
  buildMentorCommentary,
  continueAfterReflection,
  createInitialState,
  getAlignmentRate,
  getCurrentYear,
  getGoalLabel,
  getNextDecision,
  getSelectedGoalSummary
} from '@/lib/game';
import { clearRun, loadGameState, loadProfile, saveGameState } from '@/lib/storage';
import type { GameState, PlayerProfile } from '@/lib/types';

export default function GamePage() {
  const [profile, setProfile] = useState<PlayerProfile | null>(null);
  const [state, setState] = useState<GameState | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedProfile = loadProfile();
    const savedState = loadGameState();

    // localStorage is only available after mount in this client-side prototype.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setProfile(savedProfile);
    setState(savedState);
    setLoading(false);
  }, []);

  const goalSummary = useMemo(
    () => (profile && state ? getSelectedGoalSummary(profile, state) : null),
    [profile, state]
  );

  const mentorCommentary = useMemo(
    () => (profile && state ? buildMentorCommentary(profile, state) : []),
    [profile, state]
  );

  const currentDecision = useMemo(() => {
    if (!profile || !state || state.pendingReflection) {
      return null;
    }

    return getNextDecision(DECISIONS, profile, state);
  }, [profile, state]);

  function handleResetRun() {
    if (!profile) {
      return;
    }

    const fresh = createInitialState(profile);
    saveGameState(fresh);
    setState(fresh);
  }

  function handleClearAll() {
    clearRun();
    setProfile(null);
    setState(null);
  }

  if (loading) {
    return (
      <main className="page">
        <SectionCard title="Loading run">
          <p className="muted">Reading local prototype state…</p>
        </SectionCard>
      </main>
    );
  }

  if (!profile || !state) {
    return (
      <main className="page">
        <SectionCard title="No run found" eyebrow="Prototype state">
          <p className="lede">
            Start a new run to create a player profile and seed the local
            simulation state.
          </p>
          <div className="button-row">
            <Link href="/onboarding" className="button">
              Create a new run
            </Link>
            <Link href="/" className="button secondary">
              Back to home
            </Link>
          </div>
        </SectionCard>
      </main>
    );
  }

  const year = getCurrentYear(state);
  const alignedChoices = getAlignmentRate(state.history);
  const recentHistory = state.history.slice(-6).reverse();
  const allGoalsAchieved =
    Boolean(goalSummary && goalSummary.total > 0 && goalSummary.pending.length === 0);

  function chooseDecision(choiceId: string) {
    if (!profile || !state || !currentDecision) {
      return;
    }

    const choice = currentDecision.choices.find((item) => item.id === choiceId);
    if (!choice) {
      return;
    }

    const next = applyChoice({
      profile,
      state,
      decision: currentDecision,
      choice
    });

    saveGameState(next);
    setState(next);
  }

  function handleContinueReflection() {
    if (!state) {
      return;
    }

    const next = continueAfterReflection(state);
    saveGameState(next);
    setState(next);
  }

  return (
    <main className="page">
      <div className="page-header">
        <div>
          <p className="eyebrow">Current run</p>
          <h1>Year {year.toFixed(1)}</h1>
          <p className="lede">
            Each decision acts like a meaningful chapter in the learner’s life,
            while the dashboard tracks cumulative trade-offs.
          </p>
        </div>

        <div className="button-row">
          <button type="button" className="button secondary" onClick={handleResetRun}>
            Restart this run
          </button>
          <button type="button" className="button ghost" onClick={handleClearAll}>
            Clear local data
          </button>
        </div>
      </div>

      {state.burnoutRisk >= 80 ? (
        <div className="callout warning">
          Burnout risk is elevated. The prototype treats this as a prompt to
          experiment with recovery and boundary-setting, not as a fail state.
        </div>
      ) : null}

      {allGoalsAchieved ? (
        <div className="callout success">
          Soft completion reached: all currently selected life goals are marked
          achieved in this run. You can keep playing to see whether the balance
          holds.
        </div>
      ) : null}

      <div className="game-layout">
        <aside className="sidebar">
          <SectionCard title="Core values" eyebrow="Live dashboard">
            {VALUE_KEYS.map((key) => (
              <StatBar
                key={key}
                label={VALUE_LABELS[key]}
                value={state.scores[key]}
                hint={`Started at ${profile.coreValues[key]} / 100 priority`}
              />
            ))}
          </SectionCard>

          <SectionCard title="Time and pressure" eyebrow="Prototype signals">
            <div className="metric-grid">
              <div className="metric">
                <span>Weekly hours</span>
                <strong>
                  {state.weeklyHoursCommitted}/{state.weeklyHoursBudget}
                </strong>
              </div>
              <div className="metric">
                <span>Stress</span>
                <strong>{state.stress}</strong>
              </div>
              <div className="metric">
                <span>Burnout risk</span>
                <strong>{state.burnoutRisk}</strong>
              </div>
              <div className="metric">
                <span>Time debt</span>
                <strong>{state.timeDebt}</strong>
              </div>
              <div className="metric">
                <span>Aligned choices</span>
                <strong>{alignedChoices}%</strong>
              </div>
              <div className="metric">
                <span>Turns</span>
                <strong>{state.turn}</strong>
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Selected goals" eyebrow="Tracked against the run">
            {goalSummary?.total ? (
              <ul className="status-list">
                {profile.lifeGoals.map((goalId) => (
                  <li
                    key={goalId}
                    className={`status-item ${
                      goalSummary.achieved.includes(goalId) ? 'done' : ''
                    }`}
                  >
                    {getGoalLabel(goalId)}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="muted">No explicit life goals were selected for this run.</p>
            )}
          </SectionCard>
        </aside>

        <div className="main-column">
          {state.pendingReflection ? (
            <ReflectionCard
              reflection={state.pendingReflection}
              achievedGoals={goalSummary?.achieved ?? []}
              pendingGoals={goalSummary?.pending ?? []}
              onContinue={handleContinueReflection}
            />
          ) : currentDecision ? (
            <DecisionCard
              decision={currentDecision}
              onChoose={(choice) => chooseDecision(choice.id)}
            />
          ) : (
            <SectionCard title="No decision available">
              <p className="lede">
                The engine could not find an eligible decision. Try restarting
                the run or expanding the content library.
              </p>
            </SectionCard>
          )}

          <SectionCard title="Mentor note" eyebrow="Rule-based commentary">
            <ul className="mentor-list">
              {mentorCommentary.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </SectionCard>

          <SectionCard
            title="Recent timeline"
            eyebrow={state.lastOutcomeSummary ?? 'Recent chapters'}
          >
            {recentHistory.length ? (
              <ol className="timeline-list">
                {recentHistory.map((entry) => (
                  <li key={`${entry.decisionId}-${entry.choiceId}-${entry.weeksElapsed}`}>
                    <strong>{entry.decisionTitle}</strong>
                    <span>{entry.choiceLabel}</span>
                    <p>{entry.summary}</p>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="muted">Make the first decision to begin the run.</p>
            )}
          </SectionCard>
        </div>
      </div>
    </main>
  );
}
