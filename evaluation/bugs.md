# Bugs

Filed by the evaluator. The builder fixes them and ticks the box only after the evaluator re-tests.
P0 = core flow broken or data lost. P1 = a first-time user gets stuck or misled. P2 = rough edge. P3 = polish.
Format: `- [ ] P1 short title | how to reproduce | evidence file`

- [x] P1 Missing independent coordinates in the first final review. The second review measured the live geometry, classroom sequence and reset. See evidence/final/geometry.txt and evidence/final/flow.txt.
- [x] P3 Pointer users needed to move back to the primary button after choosing a gap. The spacing click now returns focus to the toggle. The live geometry test uses Space directly after that click.
