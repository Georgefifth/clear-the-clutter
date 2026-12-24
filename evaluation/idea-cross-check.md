# Independent idea cross-check

Evaluator: fresh GPT-5 context, independent web review. Time budget: 45 minutes. Reviewed the unranked dossier and rubric only; no proposed winner or prior evaluator reasoning was supplied.

## Idea A

- Verdict: needs validation

### Evidence and source check

The underlying user and teaching occasion are credible. JoVE's classroom lesson explicitly asks learners to identify letters in the peripheral visual field and describes crowding, fixation, eccentricity and inter-stimulus spacing: [Peripheral Vision and Letter Crowding](https://www.jove.com/schools/v/10280/peripheral-vision-and-letter-crowding). Its companion protocol gives the same first-use sequence—fixate, show a three-letter group briefly to one side, identify the middle letter, and compare accuracy by spacing—while also specifying a chin rest and repeated trials: [Investigating Crowding in Peripheral Vision](https://www.jove.com/v/10280/investigating-crowding-in-peripheral-vision).

The science is well supported. Pelli and Tillman's review says crowding results when features from nearby objects are combined into a jumbled percept and presents a same-target demonstration with fixation and nearby “chaff”: [The uncrowded window of object recognition](https://pmc.ncbi.nlm.nih.gov/articles/PMC2772078/). That supports preserving target identity/position while changing nearby clutter, and it supports explaining crowding as recognition in the periphery rather than reduced acuity. It does not support a home threshold, diagnosis, or a guaranteed perceptual flip.

The proposed first-use path is plausible: the visitor sees a fixation mark and letter group, selects “target alone” (or presses Space), then restores flankers or changes spacing. The exact moment of value is the side-by-side causal comparison: the central letter stays in place while only neighbors disappear or move. This is faster to understand than physically covering a printed figure, and it can fit the rubric's account-free prototype requirement.

### Strong counterevidence and alternatives

1. The manual demonstration is already a strong, free alternative. Pelli and Tillman's “A in chaff” lets a learner repeatedly fixate and compare the unchanged target with clutter; JoVE supplies a ready-made lesson/video. For a teacher who already has either source open, the proposed app has not yet shown enough friction reduction to make switching likely.
2. A direct public web competitor already provides a no-account crowding experience with a fixation dot, 150 ms peripheral target, response buttons, spacing/eccentricity controls, optional calibration, and explicit “approximate” labels: [Cognitive Train Visual Crowding Test](https://cognitivetrain.com/crowding-challenge-test/). This is aimed at testing/training rather than teaching, so it is not an automatic rejection, but it sets a high bar for clear controls and honest geometry caveats.
3. Accurate online measurement is substantially harder than the proposed demonstration. The dossier's matching EasyEyes preprint is [EasyEyes — Accurate fixation for online vision testing of crowding and beyond](https://pmc.ncbi.nlm.nih.gov/articles/PMC10370065/) ([bioRxiv DOI 10.1101/2023.07.14.549019](https://doi.org/10.1101/2023.07.14.549019)); it documents fixation control, brief presentation, screen/viewing geometry and gaze-related threshold error. (PMC10718086 is a different later EasyEyes paper, not the dossier's cited preprint.) The app must not present a user's result as a threshold or medical/visual assessment. A persistent, non-brief toggle may also let users look directly at the target and experience no crowding, weakening the promised “see it happen” moment.
4. Crowd­ing strength depends on eccentricity, spacing, target/flanker similarity and fixation. A fixed responsive layout can change those relationships between phones and projected screens. The dossier's own kill criterion is therefore central, not cosmetic: if the target is too near fixation or the close/wide positions are not visibly stable at both viewports, the hook fails.

### What to absorb and what to beat

Absorb these proven mechanisms and trust cues:

- JoVE's concise lesson narrative and explicit instructions to keep looking at fixation; teach one manipulable variable rather than implying a test result.
- Cognitive Train's visible controls and honest “approximate”/calibrated distinction, plus an immediate brief target-alone versus crowded comparison. Pelli and Tillman's unchanged-target framing should anchor the explanation.

Beat them with a narrower teaching workflow: one zero-install scene that labels “same target / neighbors changed,” toggles flankers without moving the target, and makes the causal comparison inspectable in one click. Do not compete on threshold accuracy, training claims, or breadth of settings. The product's defensible difference is a classroom-ready explanation, not a better visual test.

### Feasibility, track fit, and switch likelihood

The thin DOM/CSS interaction is feasible in the stated schedule if it stays a demonstration: local state, no participant data, no account, two viewport checks, and citations. The cognitive-neuroscience rubric fit is good because the phenomenon and its limits can be explained with primary/review literature. No sponsor integration is needed for main judging according to the supplied rubric; the optional ArgosX scan should not displace the core slice.

I would not yet predict that an instructor switches. The teacher already has a static figure/video, and the dossier has no observed classroom complaint or adoption evidence. The idea becomes compelling only if a fresh user can understand the invariant target and the changed flankers in under ten seconds, while the live comparison remains perceptually meaningful without claiming a measurement.

### Falsification condition / what changes the verdict

Change to **contradicted** if either condition is observed:

- At the widest supported viewport, the fixation mark, target and close/wide flankers cannot remain stable and visibly separated, or the first interaction changes target position, size, contrast, or target identity; or
- A quick side-by-side test shows that a teacher/learner gets equal or better comprehension from the existing Pelli/JoVE material and sees no meaningful advantage in the app's one-click comparison.

Change to **supported** if a small usability check shows that first-time viewers can state “the middle letter stayed the same; only nearby clutter changed,” can reproduce the comparison without setup, and prefer it to the static/manual workflow, while the build clearly labels fixation and non-measurement limitations. Any follow-up with people is conditional on the competition rules and applicable consent/ethics approval; the immediate next step is a non-participant content and geometry audit at the supported viewports. Any positioning that says “first-ever,” “measures your vision,” or “improves reading/driving” should be removed; public prior art and the cited science do not justify those claims.

## Search and rejections

The strongest public matches were not rejected as automatic contradictions because they serve different occasions or require more setup: JoVE's [classroom crowding lesson](https://www.jove.com/schools/v/10280/peripheral-vision-and-letter-crowding), Pelli and Tillman's [same-target “chaff” demonstration](https://pmc.ncbi.nlm.nih.gov/articles/PMC2772078/), and the research-oriented [EasyEyes tool](https://github.com/EasyEyes/threshold). The closest zero-install adjacent product is [Cognitive Train's Visual Crowding Test](https://cognitivetrain.com/crowding-challenge-test/); it is a test/training flow with calibration and scores, not a compact causal teaching comparison. A further published interactive lead is [Crowding by a repeating pattern](https://pmc.ncbi.nlm.nih.gov/articles/PMC4441529/), whose linked demonstrations vary fixation and spacing. The concrete next lead is to inspect that demo and Cognitive Train side by side, then run a non-participant audit of target invariance, fixation placement, and close/wide spacing at phone and projection widths before any user follow-up.
