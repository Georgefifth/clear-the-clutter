# NeuroQuest evidence dossier

## Track comparison

| Entry | Requirements | Scoring and feasibility | Official source |
| --- | --- | --- | --- |
| Main judging, cognitive neuroscience | An original neuroscience project with English scientific background, motivation, method, materials, citations and an accessible prototype link. Disclose AI use. | Accuracy 30%, originality 25%, impact 20%, execution 15%, presentation 10%. Two tightly timeboxed interface variants can share one stimulus before verification and presentation. | https://neuro-quest.devpost.com/ |
| Research Excellence | Original and ethically responsible work with scientific references. | A clear worked demonstration can be credible without claiming experimental findings. No new participant data. | https://neuro-quest.devpost.com/rules |
| ArgosX side award | Optional Pro scan and leaderboard opt-in before closing. | Separate scoring and additional setup for the entrant; excluded from the schedule. | https://neuro-quest.devpost.com/updates/48135-3-days-left-submit-your-neuroquest-project |

Deadline December 27 04:00 GMT+8. As of December 24 23:39 GMT+8, about 52 hours remain. Working budget after approval: up to 6 hours for specification and two thin variants, 9 hours to finish one build and deploy, 5 hours to verify the stimulus and two viewports, 3 hours for references and demonstration materials. Keep ten hours ahead of submission and absorb any delay by cutting presentation extras.

## Search and rejections

- [JoVE Schools teaching team](https://www.jove.com/schools/v/10280/peripheral-vision-and-letter-crowding) publishes a letter-based classroom investigation. Its authors describe asking participants to identify peripheral letters with varying spacing. This is first-hand evidence of an existing instructional occasion. It supplies no evidence of adoption intent or how commonly a class skips the lesson.
- [Pelli and Tillman, 2008](https://pmc.ncbi.nlm.nih.gov/articles/PMC2772078/) instruct readers to hold fixation and cover nearby features by hand to reveal the unchanged target. The manual workaround and its perceptual contrast are documented by the investigators themselves. The extra effort to repeat the comparison in class is an inference from that workflow.
- [EasyEyes research paper](https://pmc.ncbi.nlm.nih.gov/articles/PMC10370065/) shows what accurate online measurement involves, including gaze and setup controls. Reject a home threshold test or a diagnosis: the proposed setup cannot establish valid measurements.
- [Exploratorium's apparent-motion exhibit](https://www.exploratorium.edu/exhibits/apparent-motion) already offers multiple examples and controlled comparisons. [UCI's interactive quartet](https://sites.socsci.uci.edu/~ddhoff/SquareMotion.html) offers temporal controls. A generic motion quartet adds little and cannot guarantee a quick perceptual flip.
- [DePaul's phonemic restoration demo](https://condor.depaul.edu/dallbrit/extra/psy404/phonemic-restoration-demonstration.html) already compares speech with noise overlaid versus substituted. Reject producing an audio exhibit in this window because it depends on reliably aligned recordings and silent judging playback undermines the primary effect.
- Devpost's search API returned HTTP 403. Public search found an adjacent [reading aid](https://devpost.com/software/inclusive-reader), current entries about [perception and predictive processing](https://devpost.com/software/predictable), and other simulations. GitHub search surfaced [EasyEyes Threshold](https://github.com/EasyEyes/threshold). Product Hunt search did not surface a direct match. Search coverage is limited and establishes no exclusivity.

## Idea A: Clear the Clutter

- User: An introductory psychology instructor preparing the visual perception segment of a classroom lesson, or a student revisiting the example independently.
- Problem: A static illustration can show crowding, but a learner must physically cover neighbors or switch examples to compare the same peripheral target. Moving their eyes or changing other stimulus variables can make it unclear what caused a difference.
- First-hand evidence: https://pmc.ncbi.nlm.nih.gov/articles/PMC2772078/ describes holding fixation and using a finger to hide neighboring clutter so the same target can be identified. https://www.jove.com/schools/v/10280/peripheral-vision-and-letter-crowding documents lesson authors using a peripheral-letter recognition activity.
- Today they: Use a static figure with manual masking or walk through a video-led experiment with fixation and spacing instructions. Both are usable when an instructor has time to set up and explain the comparison.
- Best alternative: Pelli and Tillman's same-target cover demonstration is free and fast with excellent causal control. Absorb its stable fixation and unchanged target. JoVE demonstrates spacing as the variable and provides a lesson narrative. EasyEyes validates precise viewing parameters for research use.
- Reason to switch: Move flankers in place while preserving the target and fixation geometry, with one-click removal, a spacing control and a labelled comparison. This replaces physically covering the example and makes the control inspectable in a single projected or self-guided scene. Value over the figure is a hypothesis.
- Try-it moment: From the opening view, keep looking at a fixation mark and tap Show target alone or use Space. The neighboring letters disappear while the target retains its position, size and contrast. In under ten seconds the viewer sees exactly what changed and can experience easier recognition if the effect is visible to them.
- Core flow: Fixate on the mark beside a three-letter group. Toggle neighbors with a key or button. Bring them back and change their spacing without moving the middle letter. Open an explanation of the control, its limitations and citations.
- Feasibility: Use a small static DOM/CSS stimulus and local interaction state. Validate target bounds, contrast, glyph, fixation position, keyboard focus and available spacing at two viewports. Use a labelled explanatory comparison if the effect is weak on small screens. The device and gaze are unmeasured; model no individual threshold, angle or expected result.
- Rubric fit: A controlled visual demonstration grounded in [Bouma's primary paper](https://pubmed.ncbi.nlm.nih.gov/5437004/) and [Whitney and Levi's review](https://pubmed.ncbi.nlm.nih.gov/21420894/). Keep interpretation at recognition in clutter and distinguish it from reduced acuity. No human research, clinical claims or telemetry.
- Kill criterion: Drop the live illusion as the hook if the widest supported layout cannot fit a stable fixation mark and clearly separated close and wide flanker positions, or if the first interaction changes target position, size or contrast. Do not claim classroom uptake or learning gains without evidence.

## Updated classroom occasion

The instructor is projecting or screen-sharing a lesson, where a hand placed on a laptop cannot mask the shared image. The [comparison audit](../evidence/classroom/comparison.md) tests an indefinite reveal with the same target, reversible from a keyboard. Prepared slides remain competitive. The proposed advantage is removing slide preparation and allowing a follow-up spacing change.

## Recommendation

- Decision: shortlist

Choose A for screen sharing. The [independent follow-up](../evaluation/idea-cross-check.md) supports a reversible full-class comparison. Prepared slides match the clicks but require advance editing for new spacing. The alternative motion lesson already has interactive timing controls. Comprehension and teacher preference remain open questions.
