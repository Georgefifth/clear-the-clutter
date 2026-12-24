## Users and stories
An instructor shares a peripheral vision example. Accepted when one action isolates the middle letter and another restores its neighbors. A learner can read why the effect varies and follow references.
## Core flow
Keep looking at the plus, hide neighbors, restore, adjust spacing and discuss.
## Product value
- Current workflow: Pelli and Tillman's hand mask in evidence/classroom/comparison.md works locally. A projected pair requires preparing alternate slides.
- Representative case: During a shared lesson a student asks whether a wider gap will help. Keep the target fixed and move both outer letters, then hide and restore them at the new positions.
- Required capabilities: Repeatable keyboard reveal and restore, persistent spacing presets, fixed fixation and target, plain explanation and reset.
- Observable payoff: The whole shared image changes without editing slides. Target drift or losing spacing on restore disproves the control.
- Next use or one-off payoff: Reset for another class immediately without refreshing.
## Architecture
Static Vite application with bundled type and Lucide icons. Browser state holds display settings only. No participant input, records or external runtime services.
## Judge-runnability
Public static URL or npm ci followed by npm run dev. Build with npm run build.
## Risks
Fixation and viewing geometry vary. Explain that the illustration can look unchanged and provides no individual score. Bound spacing to fit mobile.
## Out of scope
Clinical interpretation, tracking and training claims.
