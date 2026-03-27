# Analytics and privacy notes

## Current recommendation

Keep analytics off by default until the team explicitly decides what is acceptable in the educational context.

## If analytics are added later

Prefer event-based, anonymous signals such as:
- `run_started`
- `run_resumed`
- `decision_viewed`
- `choice_selected`
- `reflection_viewed`
- `run_reset`
- `soft_completion_reached`

## Do not collect

- patient data
- free-text personal disclosures unless there is a very clear reason
- anything that could be interpreted as mental health screening without governance

## Good first pilot metrics

- average turns played
- % reaching 5-year reflection
- distribution of selected life goals
- common decision branches
- repeat-play rate
- time spent at reflection checkpoints

## Qualitative feedback prompts

- Which decisions felt most real?
- Which felt missing?
- Did the reflection summary feel fair?
- Did the mentor tone feel supportive or preachy?
- Would you use this in a workshop?
