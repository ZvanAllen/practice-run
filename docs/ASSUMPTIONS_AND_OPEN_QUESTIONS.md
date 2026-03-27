# Assumptions and open questions

This file documents the educated guesses used to turn the source concept into a starter pack.

## Current assumptions baked into the scaffold

1. **The first prototype should be a web app.**  
   Rationale: easiest for learners, faculty, and Codex-supported iteration.

2. **The experience is single-player and non-competitive.**  
   This matches the reflective tone from the source material.

3. **The first vertical slice should run without cloud setup.**  
   Firebase is valuable, but local-first is better for an immediate handoff.

4. **Rule-based mentor feedback is enough for version one.**  
   This keeps the reflection logic inspectable and workshop-safe.

5. **Time is intentionally compressed.**  
   Each card stands for a meaningful chapter, roughly half a year in the current engine.

6. **Meters should stay abstract.**  
   Exact money, call counts, and billing realism are not needed yet.

7. **The team will want content to be editable outside of JSX.**  
   That is why decisions and goals live in JSON.

## Questions the next team should answer early

- Should the mentor remain rule-based, or become AI-assisted later?
- Should the timeline stay compressed, or move toward shorter turns?
- Will this be used primarily in workshops, asynchronously, or both?
- Is there a need for facilitator dashboards or group debrief views?
- Should urban / rural / academic / community practice settings become first-class setup options?
- Should there be a formal export of the learner's reflection summary?
- What analytics are acceptable in the educational setting?

## Assumptions most likely to change

- the time model
- the breadth of the decision library
- the reflection visualizations
- persistence and analytics
- whether AI is used at all

## Safe default if the team is unsure

Keep the current rule-based version,
expand content,
test with users,
and only add cloud / AI features once the educational core feels useful.
