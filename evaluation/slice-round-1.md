# Evaluation: slice round 1

- contract: slice
- round: 1
- verdict: PASS
- scores: function=4 clarity=4 design=3 originality=3 craft=4 truth=4
- p0: 0
- p1: 0
- stranger_test: PASS
- builder_model: Codex
- evaluator_model: Codex GPT-6, independent context
- product use: PASS

## Defects first

- P3. At 1366×625, the spacing selector and Reset sit on the far left of the action row and the primary action sits on the far right. After reading the stimulus, the presenter has to scan across the row when alternating between the two. The mobile layout groups them more tightly. See [laptop start](../evidence/eval/slice-r1/1366-start.png).

## Contract checks

1. PASS. Opening view fits fixation, letters and action at 1366×625 and 390×760. [Mobile opening](../evidence/eval/slice-r1/390-start.png)
2. PASS. Click reveals the isolated R in under ten seconds and the caption explains the change. [Laptop reveal](../evidence/eval/slice-r1/1366-alone.png)
3. PASS. The R stayed isolated for ten seconds with identical bounds, color and font at laptop width. [Browser trace](../evidence/eval/slice-r1/flow.log)
4. PASS. Space twice on a fresh page isolates then restores, with scrollY at zero. [Browser trace](../evidence/eval/slice-r1/flow.log)
5. PASS. Wide moves both outer letters apart while preserving the target and plus. [Mobile wide](../evidence/eval/slice-r1/390-wide.png)
6. PASS. Keyboard reveal and restore at Wide returned both outer letters to the same coordinates. [Browser trace](../evidence/eval/slice-r1/flow.log)
7. PASS. Escape closes the explanation and restores focus to its trigger with Wide preserved. [Mobile explanation](../evidence/eval/slice-r1/390-science.png)
8. PASS. Reset restores the three letters and initial positions. [Browser trace](../evidence/eval/slice-r1/flow.log)
9. PASS. Repeated Space keydowns on the page background toggle only once. [Browser trace](../evidence/eval/slice-r1/flow.log)
10. PASS. Wide is disabled during isolation and the scene remains isolated. [Laptop reveal](../evidence/eval/slice-r1/1366-alone.png)

## Stranger test

Opening through five seconds of evaluator inspection, I read the instruction as a challenge to pick out the middle letter while looking at the blue plus. The colored button gave me the next action. The first click produced the isolated R and its explanation with no wrong clicks. The browser action was under ten seconds. These are evaluator observations, with no timed participant study.

## Representative product use

I used the approved spec's projected lesson scenario in a separate browser sequence at 1920×1080, 1366×625 and 390×760. I selected Wide to answer a question about spacing, then used Space with focus on the reveal button to isolate and restore the target, opened the explanation, and reset for the next class. At 1920×1080, the target's x coordinate remained 1140.90625 px and both neighbors returned to their exact wide positions. The browser changes the shared scene directly, where a hand mask changes the local view and a slide pair requires preparation. This establishes the in-session display behavior, with teacher adoption and physical projector viewing conditions unmeasured. [Projection frame](../evidence/eval/slice-r1/1920-wide.png) · [Browser trace](../evidence/eval/slice-r1/flow.log)

## Design review

The pale yellow stimulus, cobalt plus and restrained controls match the direction. The opening and reveal frames are readable at both inspected widths. The centered exercise and outline icons follow the owner's references, with less control cohesion than the ChatGPT composer. The generic details are the bare header divider, the stock eye mark and the broad segmented-control pill. The typography and consistent alignments keep them functional.

## Truth review

The simulation is a fixed-letter visual example. The science panel explicitly allows no visible difference and explains that fixation, screen size and distance matter. The observed behavior supports the copy about the fixed R. README and physical projector readability were not examined in this round.

## Measurements

The [deployed probe](../evidence/eval/slice-r1/latest.json) returned no findings at desktop, laptop and mobile sizes. There were no console errors, failed requests, horizontal overflow or sampled low-contrast text. All six controls were in the first viewport. The interactive checks also proved reload returns to the default scene. Slow-network and 200% browser zoom were not tested. There are no input fields or file uploads.

## What to fix first

Keep the desktop spacing and reveal controls visually associated while maintaining the fixation and target positions.

## Evidence

[Probe](../evidence/eval/slice-r1/latest.json) · [Browser test](../evidence/eval/slice-r1/flow.cjs) · [Browser trace](../evidence/eval/slice-r1/flow.log) · [Laptop reveal](../evidence/eval/slice-r1/1366-alone.png) · [Mobile opening](../evidence/eval/slice-r1/390-start.png) · [Projection frame](../evidence/eval/slice-r1/1920-wide.png)

`evidence/eval/slice-r1/latest.json` · `evidence/eval/slice-r1/1366-alone.png` · `evidence/eval/slice-r1/390-start.png` · `evidence/eval/slice-r1/1920-wide.png`
