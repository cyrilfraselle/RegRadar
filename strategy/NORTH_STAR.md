# North star: a product that can be sold (2026-12-12)

Goal: an AI-native compliance workspace sold to EU obliged entities (first payment and e-money firms in Belgium, then banks, insurers, others). Facts come from origin/main at 2026-12-12 and the public PR list. Not legal advice.

| | Criterion | Status | Evidence | Next step |
|---|---|---|---|---|
| A | Content complete and correct for the first buyer | in progress | 21 verified AMLR obligations on main; 10 more in open PR #62 (clean); review batches 01 to 05 in PRs #75, #80, #84, #88, #92; F-013, F-041, F-044, F-045 say TFR, safeguarding, DORA, MiCA obligations are missing; no Belgian AML law or NBB rule obligations | Owner merges #62, #75, #80, #84; then Chapter V (Arts 69-73) |
| B | Data shared by a team, safely | in progress | Postgres layer with row-level isolation, hash-chained log, 10/10 tests (`scripts/spine-db.mjs`); hosting provider not chosen (decisions/002); no login or roles; F-042 no backup/restore | Owner picks provider (D1); then Max wires login and roles |
| C | Easy in and out | in progress | Gap view .xlsx and policy-map CSV exist; no Excel import; inspection pack is a prototype (`docs/labs/001-inspection-pack`) with F-035 and F-036 open; no evidence attached to tests | Fix F-035/F-036 and promote the pack |
| D | Reliable, explained engines | in progress | RegWatch relevance and country-risk floors fixed and tested; FATF Oct 2026 plenary not applied; no stale-source alert | Stale-source alert; owner confirms FATF list (D2) |
| E | AI-native | in progress | Ask the law (cited, recall@5 95.7%), Map a policy (quote verified, 8/8 tests), guidance in AI answers; RegWatch item -> affected obligations not built | Link RegWatch items to affected obligations |

Counts (metrics 10 Dec, PR list 12 Dec): 21 verified obligations on main, 25 open PRs (clean per API: all except #66 unstable and #64, #63 unknown), 24 files in findings/open (12 P1, 8 P2, 4 P3, 0 P0), 14 serious/critical accessibility issues, 2 pages with console errors. Since 11 Dec: nothing reached main except automatic data updates; only new PR is #92 (review batch 05). Still no MAX work on the inspection pack or the stale-source alert (carried 13 times). No owner reply in the last 3 days (only CAP digests); D1 to D3 of 11 Dec remain open.
