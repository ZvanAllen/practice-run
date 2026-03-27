# Codex prompt 04 — improve reflection output and accessibility

You are improving the **Practice Run** prototype.

Read first:
- `README.md`
- `AGENTS.md`
- `docs/PRD.md`
- `docs/EDUCATIONAL_GUARDRAILS.md`
- `app/game/page.tsx`
- `components/reflection-card.tsx`
- `lib/game.ts`
- `app/globals.css`

Task:
Improve the reflection and end-of-checkpoint experience.

Goals:
1. Make the 5 / 10 / 15 / 20 year reflection screens more informative.
2. Add lightweight visual summaries of:
   - value trends
   - aligned choices
   - achieved vs pending goals
3. Improve keyboard accessibility and focus states.
4. Improve screen-reader clarity for the dashboard and decision cards.
5. Keep the experience calm, reflective, and workshop-friendly.
6. Update docs if you introduce new accessibility or reflection patterns.
7. Add tests where practical for pure helper logic.

Constraints:
- Avoid heavy visualization libraries unless there is a strong reason.
- Do not turn the experience into a competitive score chase.
- Keep copy supportive and non-judgmental.
