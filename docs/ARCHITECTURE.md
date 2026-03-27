# Architecture overview

## Chosen stack

- Next.js app router
- React + TypeScript
- plain CSS for low setup friction
- JSON-authored content
- local storage for the first runnable prototype

## Why this stack

The pack is meant for a team new to “vibe coding”.  
The stack therefore prioritizes:
- fast local setup
- low dependency count
- easy Codex comprehension
- simple deployment path later
- straightforward move to Firebase once the prototype deserves it

## Layers

### 1. UI layer
Files in `app/` and `components/`
- onboarding
- game screen
- content preview / authoring review
- reflection presentation
- calm dashboard widgets

### 2. Domain / simulation layer
File: `lib/game.ts`
- profile normalization
- starting state creation
- decision selection
- effect application
- momentum logic
- checkpoint generation
- mentor commentary

### 3. Content layer
Files in `data/`
- `goals.json`
- `decisions.json`

These should remain editable by non-specialists.

### 4. Persistence layer
File: `lib/storage.ts`
- current implementation: local storage
- future target: Firestore-backed adapter

## Data flow

1. user completes onboarding
2. profile is normalized and stored
3. initial game state is derived from profile
4. game screen asks the engine for the next eligible decision
5. user chooses
6. engine mutates state predictably
7. updated state is stored locally
8. reflections are generated when thresholds are crossed

## Important prototype simplifications

- time is compressed
- decisions are high-signal chapters, not daily micro-actions
- finances are represented abstractly through a meter, not dollars
- burnout is a soft signal, not a forced ending
- mentor commentary is deterministic and explainable

## Why keep the engine pure

The simulation engine is the part most likely to keep changing.
Keeping it framework-light and testable means:
- easier Codex refactors
- easier workshop iteration
- more confidence when new decision content is added

## Suggested next architectural move

Add a repository interface for persistence:

- `loadProfile()`
- `saveProfile()`
- `loadSession()`
- `saveSession()`
- `appendAnalyticsEvent()`

Then provide:
- `localRepository`
- `firebaseRepository`

That keeps the educational logic unchanged while storage evolves.
