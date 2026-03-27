# Firebase next steps

The source concept points toward Firebase / Firestore.  
This starter pack keeps the first version local-first so it runs immediately, but the migration path is intentionally straightforward.

## Recommended Firestore collections

- `profiles`
- `sessions`
- `session_events`
- `playtest_feedback`
- optional `decision_packs`

## Suggested schema direction

### `profiles`
- id
- createdAt
- anonymized metadata only
- selected goals
- setup choices

### `sessions`
- profileId
- current state snapshot
- current year
- completed checkpoints
- updatedAt

### `session_events`
- sessionId
- eventType
- timestamp
- decisionId
- choiceId
- lightweight metrics only

## Migration strategy

1. Extract a repository interface
2. Keep local storage as one implementation
3. Add Firestore as another implementation
4. Toggle with config, not conditionals spread across the UI

## Important reminder

Keep a no-credentials local mode even after Firebase is added.  
It is useful for demos, workshops, and easy contributor onboarding.
