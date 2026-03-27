'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { SectionCard } from '@/components/section-card';
import { GOALS } from '@/lib/content';
import {
  VALUE_KEYS,
  VALUE_LABELS,
  createInitialState,
  createProfileFromDraft,
  normalizeCoreValues
} from '@/lib/game';
import { saveGameState, saveProfile } from '@/lib/storage';
import type { CareerSetup, PersonalSetup, ScoreMap } from '@/lib/types';

const DEFAULT_VALUES: ScoreMap = {
  wellBeing: 25,
  relationships: 25,
  finance: 25,
  fulfillment: 25
};

const DEFAULT_CAREER: CareerSetup = {
  clinicHours: 'full-time',
  erCoverage: 'none',
  hospitalCoverage: 'none',
  obstetrics: 'none'
};

const DEFAULT_PERSONAL: PersonalSetup = {
  relationshipStatus: 'single',
  childrenCount: 0,
  hasDependents: false
};

export default function OnboardingPage() {
  const router = useRouter();
  const [name, setName] = useState('Learner');
  const [coreValues, setCoreValues] = useState<ScoreMap>(DEFAULT_VALUES);
  const [lifeGoals, setLifeGoals] = useState<string[]>([
    'work_life_balance',
    'financial_independence'
  ]);
  const [career, setCareer] = useState<CareerSetup>(DEFAULT_CAREER);
  const [personal, setPersonal] = useState<PersonalSetup>(DEFAULT_PERSONAL);
  const [startError, setStartError] = useState<string | null>(null);

  const currentTotal = Object.values(coreValues).reduce(
    (sum, value) => sum + value,
    0
  );
  const normalizedPreview = useMemo(
    () => normalizeCoreValues(coreValues),
    [coreValues]
  );

  function updateValue(key: keyof ScoreMap, value: number) {
    setCoreValues((previous) => ({
      ...previous,
      [key]: Math.max(0, value)
    }));
  }

  function toggleGoal(goalId: string) {
    setLifeGoals((previous) =>
      previous.includes(goalId)
        ? previous.filter((goal) => goal !== goalId)
        : [...previous, goalId]
    );
  }

  function handleStart() {
    const profile = createProfileFromDraft({
      name,
      coreValues,
      lifeGoals,
      career,
      personal
    });

    const initialState = createInitialState(profile);
    const savedProfile = saveProfile(profile);
    const savedGameState = saveGameState(initialState);

    if (!savedProfile || !savedGameState) {
      setStartError(
        'Practice Run could not access browser storage. Please allow local storage for this site and try again.'
      );
      return;
    }

    setStartError(null);
    router.push('/game');
  }

  return (
    <main className="page">
      <div className="page-header">
        <div>
          <p className="eyebrow">Setup</p>
          <h1>Build your starting point</h1>
          <p className="lede">
            The prototype will normalize core values to 100 and then use them
            to interpret trade-offs over time.
          </p>
        </div>
        <button type="button" className="button" onClick={handleStart}>
          Begin the run
        </button>
      </div>

      {startError ? <div className="callout warning">{startError}</div> : null}

      <div className="stack">
        <SectionCard title="Identity" eyebrow="Light personalization">
          <div className="field-grid two">
            <label className="field">
              <span className="field-label">Display name</span>
              <input
                className="input"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Learner"
              />
            </label>
          </div>
        </SectionCard>

        <SectionCard
          title="Core values"
          eyebrow={`Current total: ${currentTotal} · normalized automatically`}
        >
          <div className="field-grid two">
            {VALUE_KEYS.map((key) => (
              <label key={key} className="field">
                <span className="field-label">{VALUE_LABELS[key]}</span>
                <input
                  className="input"
                  type="number"
                  min={0}
                  value={coreValues[key]}
                  onChange={(event) =>
                    updateValue(key, Number(event.target.value))
                  }
                />
                <span className="field-note">
                  Engine preview: {normalizedPreview[key]} / 100
                </span>
              </label>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Life goals" eyebrow="Pick as many as feel relevant">
          <div className="checkbox-grid">
            {GOALS.map((goal) => {
              const checked = lifeGoals.includes(goal.id);

              return (
                <label
                  key={goal.id}
                  className={`checkbox-card ${checked ? 'selected' : ''}`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleGoal(goal.id)}
                  />
                  <span className="checkbox-title">{goal.label}</span>
                  <span className="field-note">{goal.description}</span>
                </label>
              );
            })}
          </div>
        </SectionCard>

        <SectionCard title="Career setup" eyebrow="Starting practice pattern">
          <div className="field-grid two">
            <label className="field">
              <span className="field-label">Clinic hours</span>
              <select
                className="input"
                value={career.clinicHours}
                onChange={(event) =>
                  setCareer((previous) => ({
                    ...previous,
                    clinicHours: event.target.value as CareerSetup['clinicHours']
                  }))
                }
              >
                <option value="full-time">Full-time</option>
                <option value="part-time">Part-time</option>
                <option value="walk-in">Walk-in focused</option>
              </select>
            </label>

            <label className="field">
              <span className="field-label">ER coverage</span>
              <select
                className="input"
                value={career.erCoverage}
                onChange={(event) =>
                  setCareer((previous) => ({
                    ...previous,
                    erCoverage: event.target.value as CareerSetup['erCoverage']
                  }))
                }
              >
                <option value="none">None</option>
                <option value="monthly">Monthly</option>
                <option value="biweekly">Biweekly</option>
                <option value="weekly">Weekly</option>
              </select>
            </label>

            <label className="field">
              <span className="field-label">Hospital coverage</span>
              <select
                className="input"
                value={career.hospitalCoverage}
                onChange={(event) =>
                  setCareer((previous) => ({
                    ...previous,
                    hospitalCoverage:
                      event.target.value as CareerSetup['hospitalCoverage']
                  }))
                }
              >
                <option value="none">None</option>
                <option value="consults">Consults only</option>
                <option value="inpatient-rounds">Inpatient rounds</option>
              </select>
            </label>

            <label className="field">
              <span className="field-label">Obstetrics</span>
              <select
                className="input"
                value={career.obstetrics}
                onChange={(event) =>
                  setCareer((previous) => ({
                    ...previous,
                    obstetrics: event.target.value as CareerSetup['obstetrics']
                  }))
                }
              >
                <option value="none">None</option>
                <option value="low">Occasional</option>
                <option value="regular">Regular call</option>
              </select>
            </label>
          </div>
        </SectionCard>

        <SectionCard title="Personal setup" eyebrow="Starting life context">
          <div className="field-grid two">
            <label className="field">
              <span className="field-label">Relationship status</span>
              <select
                className="input"
                value={personal.relationshipStatus}
                onChange={(event) =>
                  setPersonal((previous) => ({
                    ...previous,
                    relationshipStatus:
                      event.target.value as PersonalSetup['relationshipStatus']
                  }))
                }
              >
                <option value="single">Single</option>
                <option value="partner">Partner</option>
                <option value="married">Married</option>
              </select>
            </label>

            <label className="field">
              <span className="field-label">Children</span>
              <select
                className="input"
                value={personal.childrenCount}
                onChange={(event) =>
                  setPersonal((previous) => ({
                    ...previous,
                    childrenCount: Number(event.target.value)
                  }))
                }
              >
                <option value={0}>0</option>
                <option value={1}>1</option>
                <option value={2}>2</option>
                <option value={3}>3+</option>
              </select>
            </label>

            <label className="checkbox-inline">
              <input
                type="checkbox"
                checked={personal.hasDependents}
                onChange={(event) =>
                  setPersonal((previous) => ({
                    ...previous,
                    hasDependents: event.target.checked
                  }))
                }
              />
              <span>I have aging family or other dependents in the picture</span>
            </label>
          </div>
        </SectionCard>
      </div>
    </main>
  );
}
