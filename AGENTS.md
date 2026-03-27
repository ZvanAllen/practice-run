# Agent instructions for this repository

This project is an educational prototype for reflective learning in family medicine.

## Product intent

The product is not a competitive game and should not drift into one.
Preserve the following design intent:
- single-player
- reflective
- values-based
- trade-off driven
- psychologically gentle in tone
- useful in a workshop or curricular setting

## What to optimize for

Optimize for:
- clarity of trade-offs
- interpretability of the simulation logic
- data-driven content authoring
- accessibility
- privacy
- maintainability for a small non-specialist team

Do not optimize for:
- leaderboards
- “perfect score” mechanics
- addictive reward loops
- dark-pattern retention features
- patient-level clinical realism

## Engineering rules

1. Keep the simulation engine pure and testable.
2. Prefer content in JSON over hard-coded JSX copy where practical.
3. Keep educational assumptions documented in `/docs`.
4. If you add new metrics, explain why they support reflection.
5. If you introduce AI features, keep a rule-based fallback path.
6. Preserve a local-only mode that works without cloud credentials.
7. Avoid collecting personal health information or patient data.
8. Keep copy nonjudgmental and non-shaming.

## UX rules

- Burnout is a warning state, not a hard fail state.
- Choices should rarely have an obviously “correct” answer.
- Reflection copy should invite interpretation, not deliver verdicts.
- Keep the interface calm, readable, and workshop-friendly.

## Documentation rules

If you make a meaningful architectural change, update:
- `README.md`
- `docs/ARCHITECTURE.md`
- `docs/ASSUMPTIONS_AND_OPEN_QUESTIONS.md` if the change reflects a product assumption

## Acceptance checklist for substantial changes

Before considering a task complete, confirm:
- the app still runs
- the engine tests still pass
- docs are updated where needed
- no new feature undermines the non-competitive reflective intent
