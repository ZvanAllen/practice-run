# Decision authoring guide

## Goal

Decisions should feel believable, emotionally clear, and educationally useful.

## Current content shape

Each object in `data/decisions.json` includes:

- `id`
- `title`
- `category`
- `prompt`
- optional `minYear`
- optional `maxYear`
- optional `repeatable`
- optional `goalTags`
- optional `requiredProfileTags`
- `choices[]`

Each choice includes:

- `id`
- `label`
- `summary`
- `effects`
- `stress`
- `burnout`
- `weeklyHours`
- `timeDebt`
- optional `addFlags`
- optional `removeFlags`
- optional `goalProgress`

## Writing rules

1. Keep prompts short enough to scan quickly.
2. Make both options defensible when possible.
3. Avoid saint / villain choices.
4. Let choices affect more than one dimension.
5. Use summaries that describe trade-offs, not judgments.
6. Prefer specifics over generic wording.

## Effect scale guidance

For `effects`:

- `±1 to ±2` = small nudge
- `±3 to ±5` = meaningful shift
- `±6 to ±8` = major shift
- `±9+` = rare / high salience

For `stress`, `burnout`, `weeklyHours`, `timeDebt`:

- use negative values for restorative or simplifying choices
- use positive values for load, complexity, or cumulative strain

## Tags

`goalTags` help the engine prioritize decisions that match selected goals.

`requiredProfileTags` restrict decisions to contexts where they make sense, such as:
- `partnered`
- `hasChildren`
- `hasDependents`
- `erWork`
- `hospitalWork`
- `obWork`

## Good authoring test

Before adding a card, ask:
- would a learner debate both options?
- does the card illuminate a trade-off?
- would a facilitator have something to discuss afterward?
- does the language stay respectful and non-shaming?

## Validation

Run `npm test` after changing content.

The content validation tests now check:
- unique goal and decision ids
- goal references in `goalTags` and `goalProgress`
- allowed `requiredProfileTags`
- allowed `addFlags` and `removeFlags`
- duplicate choice ids and invalid numeric fields

If you add a new authoring tag or flag on purpose, update the validation contract alongside the engine logic.
