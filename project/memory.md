# Project memory

## Decisions

- 2026-12-24. The entrant confirmed registration and eligibility. Official cutoff is 2026-12-27 04:00 GMT+8, 2026-12-26 noon PST. Use the [organizer update](https://neuro-quest.devpost.com/updates/48135-3-days-left-submit-your-neuroquest-project) and the local rubric as the source of truth.
- Focus on the main awards and a single browser teaching experience. Reserve a clean ten-hour submission buffer. Optional sponsor benefits are documented in the rubric.
- The proposed scope is an educational demonstration of peripheral visual crowding. Compare the same target with and without flankers at fixed size, position and contrast. Use Bouma 1970, Pelli and Tillman 2008, and Whitney and Levi 2011 as scientific references. Device geometry and observer fixation are uncalibrated. Avoid threshold estimates, diagnoses, participant data collection and learning-outcome claims.
- The Mobbin notes in design/references/mobbin.md link to observed Brilliant patterns. Start with the live stimulus and a short instruction. Keep the controls outside the stimulus area and the original visual design distinct.

## Gotchas

- Devpost blocks the shell intake and search requests with HTTP 403. The in-app browser loaded the official pages. project/devpost contains labelled summaries of those pages.
- The recommended OpenCode models did not pass the vision smoke test. The separate Respan Stage 1 text evaluation failed with HTTP 401. See evidence/review/stage-1/provider-errors.json. Verify a separate vision-capable evaluator before the first visual review.
- The user requested a stop at Stage 1 and plans to switch models before continuing. Read STATE.md first.

## Commands

- `python3 scripts/gate.py 0` validated the official intake.
- `python3 scripts/gate.py 1` validates the idea shortlist and approval state. The gate expects an approved brief before Stage 2 starts.
