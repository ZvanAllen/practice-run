# Start here

This repo was assembled so a new builder can hand it to Codex and keep moving without a long setup phase.

## First 10 minutes

1. Unzip the folder.
2. Open it in your editor.
3. Make sure Node 20.9+ is installed.
4. Run:
   ```bash
   npm install
   npm run dev
   ```
5. Visit `http://localhost:3000`
6. Click through one short run so you understand the current baseline.
7. Paste `prompts/01_first_session.md` into Codex.

## Read these in order

1. `README.md`
2. `AGENTS.md`
3. `docs/PRD.md`
4. `docs/ARCHITECTURE.md`
5. `docs/ASSUMPTIONS_AND_OPEN_QUESTIONS.md`
6. `docs/CODEX_HANDOFF.md`

## What already works

- onboarding
- a playable local prototype
- values / goals setup
- time debt, stress, burnout risk
- rule-based mentor feedback
- reflection checkpoints
- seeded decisions in JSON
- tests for the engine

## Best first Codex task

Ask Codex to:
- read the repo docs
- run through the existing architecture
- suggest the smallest high-value improvements
- implement one contained improvement at a time

## If you want to expand the game quickly

The highest leverage files are:
- `data/decisions.json`
- `lib/game.ts`
- `app/game/page.tsx`
- `docs/DECISION_AUTHORING_GUIDE.md`

## If an assumption feels wrong

Start with `docs/ASSUMPTIONS_AND_OPEN_QUESTIONS.md`.  
That file is the intended “change me first” document when the team decides the game should lean in a different direction.

## Minimum definition of success for the next builder

By the end of the first serious Codex session, the builder should be able to:
- run the app locally
- understand the core loop
- add a new decision without changing engine code
- explain which parts are prototype shortcuts and which parts are intended to stay
