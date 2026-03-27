# Practice Run starter pack

A starter repository for a reflective simulation game about career decisions, resilience, and values alignment in family medicine.

This pack is intentionally opinionated:
- web-based
- single-player
- non-competitive
- card-driven
- local-first for the first prototype
- ready for Codex or another coding agent to extend

## What is already in the repo

- A runnable Next.js + TypeScript scaffold
- Player onboarding for values, goals, career setup, and personal setup
- A rule-based simulation engine with:
  - four core value meters
  - weekly hours / time debt
  - stress and burnout-risk tracking
  - momentum effects
  - soft reflection checkpoints at 5, 10, 15, and 20 years
- 34 seeded decisions in JSON
- A rule-based mentor commentary system
- An internal `/content-preview` route for authors and facilitators
- Test coverage for the simulation engine
- Handoff docs, prompts, and implementation notes for Codex
- The original reference docs in `/reference`

## Quick start

1. Install Node.js 20.9 or newer.
2. Run `npm install`
3. Run `npm run dev`
4. Open `http://localhost:3000`
   - Optional author view: `http://localhost:3000/content-preview`
5. Read `START_HERE.md`
6. Then paste `prompts/01_first_session.md` into Codex

## Recommended first workflow

- Read `START_HERE.md`
- Read `AGENTS.md`
- Skim:
  - `docs/PRD.md`
  - `docs/ARCHITECTURE.md`
  - `docs/ASSUMPTIONS_AND_OPEN_QUESTIONS.md`
  - `docs/CODEX_HANDOFF.md`
- Run the app once before asking Codex to change anything

## Project structure

```text
app/                    Next.js routes
components/             UI building blocks
data/                   goals + decisions JSON
docs/                   product, architecture, handoff, playtest notes
lib/                    simulation engine + storage helpers
prompts/                copy-paste prompts for Codex sessions
reference/              original source documents
tests/                  engine tests
```

## Product principles

1. Reflection over optimization  
   The player should be nudged to reflect, not to “win”.

2. Trade-offs over moralizing  
   Most choices should have mixed consequences.

3. Burnout as a signal, not a fail state  
   The game should invite recovery experiments instead of punishing the learner with a hard stop.

4. Data-driven content  
   Decisions should stay easy for non-programmers to author.

5. Privacy by design  
   No patient data, no PHI, no free-text fields required for the prototype.

## Suggested next build targets

- Add 20-40 more decisions and better personalization
- Add a facilitator / workshop mode
- Replace local storage with a Firebase-backed persistence adapter
- Add reflection visualizations and exportable summaries
- Add anonymous playtest analytics

## Important notes

- This is an educational prototype, not a clinical decision support tool.
- The mentor commentary is rule-based for now.
- The timeline is intentionally compressed so prototype playthroughs stay manageable.

## If you only read one file next

Read `START_HERE.md`.
