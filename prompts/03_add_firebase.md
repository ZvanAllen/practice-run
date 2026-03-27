# Codex prompt 03 — add Firebase without breaking local mode

You are working on the **Practice Run** prototype.

Read first:
- `README.md`
- `AGENTS.md`
- `docs/ARCHITECTURE.md`
- `docs/FIREBASE_NEXT_STEPS.md`
- `docs/ANALYTICS_AND_PRIVACY.md`
- `lib/storage.ts`
- `app/onboarding/page.tsx`
- `app/game/page.tsx`

Task:
Introduce a **persistence abstraction** so the app can support:
- the current **local storage** mode
- a future **Firebase / Firestore** mode

Expected outcome:
1. Create a clear repository or adapter interface for persistence.
2. Keep the existing local storage implementation working.
3. Add a Firebase implementation scaffold behind environment variables.
4. Do not require Firebase for local development.
5. Document setup steps in plain language.
6. Keep the UI behavior unchanged unless a tiny adjustment improves clarity.
7. Add tests for any pure logic you introduce.

Constraints:
- No auth yet unless absolutely required for the chosen scaffold.
- No analytics SDK unless it is cleanly isolated and documented.
- No breaking changes to onboarding or gameplay flow.
- Keep the repo understandable for new builders.
