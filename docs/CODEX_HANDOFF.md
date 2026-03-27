# Codex handoff guide

This repo was prepared so a new builder can hand it to Codex and keep momentum.

## Recommended session pattern

1. Ask Codex to read the docs before coding.
2. Ask for a short plan.
3. Approve only one contained change at a time.
4. Ask it to explain trade-offs in plain language.
5. Run the app after each meaningful change.

## Best opening message

Use the prompt in `prompts/01_first_session.md`.

## Good instructions for Codex in this repo

- keep the engine testable
- preserve the reflective, non-competitive tone
- prefer JSON-authored content
- update docs when architecture changes
- avoid adding heavy dependencies without a clear reason
- keep local mode working without Firebase

## What not to ask for too early

Avoid jumping immediately to:
- auth
- multiplayer
- live collaboration
- LLM integration
- animations everywhere
- giant refactors

The current highest-value work is still:
- better content
- better reflection output
- better playtest readiness

## How to review Codex output

Ask:
- Did it keep the educational intent intact?
- Did it add unnecessary complexity?
- Could a future non-specialist understand the new code?
- Did it move content out of code when appropriate?
- Did it explain any new assumptions?

## Definition of a good Codex session

A good session leaves the repo:
- still runnable
- easier to understand
- better documented
- more useful for a faculty playtest
