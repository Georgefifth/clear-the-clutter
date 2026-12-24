# Evaluation: final round 1

- contract: final
- round: 1
- verdict: FAIL
- scores: function=3 clarity=3 design=3 originality=3 craft=3 truth=4
- p0: 0
- p1: 1
- stranger_test: FAIL
- builder_model: unknown
- evaluator_model: GPT-6

## Defects first
1. P1: The required classroom outcome that the target and fixation remain fixed when spacing changes was not independently established. The visible caption asserts it, but a geometry measurement and reset/reuse test were not completed; the core promise therefore remains unverified. See `evidence/final/interactions.txt`. This is an evidence blocker, not a confirmed functional defect.

## Contract checks
The live site loaded without an account. Wide, hide, show, and science were clicked in sequence; the text reports that the outer letters disappeared and returned, and the middle letter stayed in place. Physical coordinates, keyboard activation, dialog close and reset were not verified. Evidence: `evidence/final/interactions.txt`, `evidence/final/science.png`. No separate final contract was found.

## Stranger test
First impression: a peripheral letter exercise with a prominent instruction and a Hide neighbors action. The plus and the middle letter are identifiable from the text. Wide, hide, and show were discoverable. The full required stranger task was not completed: no 1366-by-625 or mobile interaction test verified fixation, return from science, and preservation of spacing. FAIL reflects incomplete evidence, not a witnessed user failure. Screenshots: `evidence/final/probe/laptop-fold.png`, `evidence/final/mobile.png`.

## Judge rubric
- Scientific accuracy, 30%: 4/5. The explanation appropriately notes individual and viewing variation and gives further reading; sources were not independently audited.
- Innovation and creativity, 25%: 3/5. A controllable crowding demonstration serves a recognizable teaching purpose, though the effect and letter display are familiar.
- Potential impact, 20%: 3/5. A shared classroom use is plausible; no classroom adoption or learning outcome was measured.
- Execution and quality, 15%: 3/5. Core buttons respond, but fixed geometry and full keyboard and reset behavior were not independently verified.
- Presentation, 10%: 4/5. The first screen names the task and a direct action; the science explanation is concise.
- Weighted estimate: 3.45/5, provisional because verification is incomplete.

## Design review
Clean, restrained interface keeps attention on the demonstration. Visual comparison with taste references was not completed, so design is capped at 3. Three weaknesses: sparse single example, no immediately visible explanation of why spacing matters, and classroom projection geometry is not calibrated.

## Truth review
The page describes a demonstration, not a diagnosis or score; it acknowledges that the effect may not be seen. The assertion that the R stays in place requires measured geometry evidence. The public README and references were not audited.

## Measurements
The automated probe reports no desktop or laptop console errors, horizontal overflow, small targets, or low-contrast text; see `evidence/final/probe/latest.json`. These automated readings do not replace manual accessibility testing. Mobile screenshot captured, but mobile interaction, slow network, back, refresh, repeat key, and keyboard-only edge probes were not completed.

## What to fix first
1. Independently measure target and fixation coordinates before and after Wide, hide, show, and reset on desktop and mobile.
2. Complete the first-use task including keyboard, dialog return, and spacing persistence.
3. Audit references and public claims, then compare the visual result to the taste references.

## Evidence
`evidence/final/interactions.txt`, `evidence/final/science.png`, `evidence/final/mobile.png`, `evidence/final/probe/latest.json`, `evidence/final/probe/laptop-fold.png`.
