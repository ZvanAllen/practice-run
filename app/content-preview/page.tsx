'use client';

import Link from 'next/link';
import { useDeferredValue, useMemo, useState } from 'react';
import { DecisionPreviewCard } from '@/components/decision-preview-card';
import { SectionCard } from '@/components/section-card';
import { DECISIONS, GOALS } from '@/lib/content';
import { getDecisionPreviewSummary } from '@/lib/content-preview';
import type { Decision } from '@/lib/types';

type CategoryFilter = Decision['category'] | 'all';
type StringFilter = 'all' | string;
type RepeatabilityFilter = 'all' | 'repeatable' | 'one-time';

export default function ContentPreviewPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [goalTag, setGoalTag] = useState<StringFilter>('all');
  const [profileTag, setProfileTag] = useState<StringFilter>('all');
  const [repeatability, setRepeatability] = useState<RepeatabilityFilter>('all');
  const deferredSearch = useDeferredValue(search.trim().toLowerCase());

  const summary = useMemo(() => getDecisionPreviewSummary(DECISIONS), []);
  const goalLabels = useMemo(
    () => Object.fromEntries(GOALS.map((goal) => [goal.id, goal.label] as const)),
    []
  );
  const categories = useMemo(
    () => summary.categoryBreakdown.map((item) => item.category),
    [summary]
  );
  const goalOptions = useMemo(
    () =>
      GOALS.filter((goal) => DECISIONS.some((decision) => decision.goalTags?.includes(goal.id))),
    []
  );
  const profileTagOptions = useMemo(
    () =>
      [...new Set(DECISIONS.flatMap((decision) => decision.requiredProfileTags ?? []))].sort(),
    []
  );

  const filteredDecisions = useMemo(() => {
    return DECISIONS.filter((decision) => {
      if (category !== 'all' && decision.category !== category) {
        return false;
      }

      if (goalTag !== 'all' && !decision.goalTags?.includes(goalTag)) {
        return false;
      }

      if (profileTag !== 'all' && !decision.requiredProfileTags?.includes(profileTag)) {
        return false;
      }

      if (repeatability === 'repeatable' && !decision.repeatable) {
        return false;
      }

      if (repeatability === 'one-time' && decision.repeatable) {
        return false;
      }

      if (!deferredSearch) {
        return true;
      }

      const searchableText = [
        decision.title,
        decision.prompt,
        decision.context,
        decision.category,
        ...(decision.goalTags ?? []),
        ...(decision.requiredProfileTags ?? []),
        ...decision.choices.flatMap((choice) => [choice.label, choice.summary])
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      return searchableText.includes(deferredSearch);
    }).sort((left, right) => left.title.localeCompare(right.title));
  }, [category, deferredSearch, goalTag, profileTag, repeatability]);

  return (
    <main className="page">
      <div className="page-header">
        <div>
          <p className="eyebrow">Author view</p>
          <h1>Content preview</h1>
          <p className="lede">
            Review authored decision cards, setup conditions, and trade-offs
            without stepping through a full run.
          </p>
        </div>
        <div className="button-row">
          <Link href="/game" className="button secondary">
            Open current run
          </Link>
          <Link href="/onboarding" className="button">
            Start a new run
          </Link>
        </div>
      </div>

      <div className="card-grid preview-summary-grid">
        <SectionCard title={`${summary.totalDecisions}`} eyebrow="Decision cards">
          <p className="muted">Current authored library available to the simulation engine.</p>
        </SectionCard>
        <SectionCard title={`${summary.goalTaggedCount}`} eyebrow="Goal-tagged cards">
          <p className="muted">Cards the engine can prioritize around selected life goals.</p>
        </SectionCard>
        <SectionCard title={`${summary.setupSensitiveCount}`} eyebrow="Setup-sensitive cards">
          <p className="muted">Cards gated by profile tags such as children or hospital work.</p>
        </SectionCard>
      </div>

      <div className="game-layout preview-layout">
        <aside className="sidebar">
          <SectionCard title="Filters" eyebrow="Authoring controls">
            <div className="field-grid">
              <label className="field">
                <span className="field-label">Search text</span>
                <input
                  className="input"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search titles, prompts, tags, or choice summaries"
                />
              </label>

              <label className="field">
                <span className="field-label">Category</span>
                <select
                  className="input"
                  value={category}
                  onChange={(event) => setCategory(event.target.value as CategoryFilter)}
                >
                  <option value="all">All categories</option>
                  {categories.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>

              <label className="field">
                <span className="field-label">Goal tag</span>
                <select
                  className="input"
                  value={goalTag}
                  onChange={(event) => setGoalTag(event.target.value)}
                >
                  <option value="all">All goal tags</option>
                  {goalOptions.map((goal) => (
                    <option key={goal.id} value={goal.id}>
                      {goal.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="field">
                <span className="field-label">Required profile tag</span>
                <select
                  className="input"
                  value={profileTag}
                  onChange={(event) => setProfileTag(event.target.value)}
                >
                  <option value="all">All profile tags</option>
                  {profileTagOptions.map((tag) => (
                    <option key={tag} value={tag}>
                      {tag}
                    </option>
                  ))}
                </select>
              </label>

              <label className="field">
                <span className="field-label">Repeatability</span>
                <select
                  className="input"
                  value={repeatability}
                  onChange={(event) =>
                    setRepeatability(event.target.value as RepeatabilityFilter)
                  }
                >
                  <option value="all">All cards</option>
                  <option value="one-time">One-time cards</option>
                  <option value="repeatable">Repeatable cards</option>
                </select>
              </label>
            </div>
          </SectionCard>

          <SectionCard title="Library shape" eyebrow="Category mix">
            <ul className="status-list">
              {summary.categoryBreakdown.map((item) => (
                <li key={item.category} className="status-item">
                  {item.category}: {item.count}
                </li>
              ))}
            </ul>
          </SectionCard>

          <SectionCard title="Engine note" eyebrow="Why this route exists">
            <p className="muted">
              This view keeps content authoring inspectable. Educators can check
              tone, setup conditions, and trade-offs without needing to simulate
              a full learner journey first.
            </p>
          </SectionCard>
        </aside>

        <div className="main-column">
          <SectionCard
            title={`${filteredDecisions.length} matching cards`}
            eyebrow={`${summary.repeatableCount} repeatable cards in the full library`}
          >
            <p className="muted">
              Use the filters to spot thin categories, overloaded choices, or
              setup conditions that need better coverage.
            </p>
          </SectionCard>

          {filteredDecisions.length ? (
            filteredDecisions.map((decision) => (
              <DecisionPreviewCard
                key={decision.id}
                decision={decision}
                goalLabels={goalLabels}
              />
            ))
          ) : (
            <SectionCard title="No cards match the current filters">
              <p className="muted">
                Broaden the search or clear one of the filters to inspect more
                of the authored library.
              </p>
            </SectionCard>
          )}
        </div>
      </div>
    </main>
  );
}
