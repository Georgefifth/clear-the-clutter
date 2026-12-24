# Claims ledger

Every number, benchmark, accuracy figure or "works with X" statement in the README, the Devpost text
or the video narration must have a row here. `python3 scripts/audit_claims.py` runs the evidence.
If you cannot write a row, you cannot make the claim.

Kind is one of: `cmd` (command that must exit 0), `file` (path that must exist), `url` (must return 200).

| Claim (exactly as written in public copy) | Evidence | Kind |
|---|---|---|
| 16 viewport widths | test "$(grep -c 'px passed' evidence/slice/live-geometry.txt)" = 16 | cmd |
| Node.js 22.22 | node -v | cmd |
| The R stays in place | evidence/eval/slice-r1/flow.log | file |
| Live comparison | https://clear-the-clutter-ten.vercel.app | url |
| The classroom comparison preserves wide spacing | evidence/ux-benchmark/retest.txt | file |
| Shared projection leaves hand masking local | evidence/classroom/comparison.md | file |
| Only the outside letters move or disappear | evidence/final/geometry.txt | file |
| The lesson collects no student responses | src/main.js | file |
| Nearby shapes can interfere with peripheral letter recognition | project/sources.md | file |
| Viewing distance may affect what the audience sees | project/sources.md | file |
| Source of the browser walkthrough | demo/scenes.cjs | file |
