# North star: a product that can be sold (2026-12-19)

Goal: an AI-native compliance workspace sold to EU obliged entities (first payment and e-money firms in Belgium, then banks, insurers, others). Facts come from origin/main at 2026-12-18 and the public PR list. Not legal advice.

| | Criterion | Status | Evidence | Next step |
|---|---|---|---|---|
| A | Content complete and correct for the first buyer | in progress | 21 verified AMLR obligations on main; PR #62 (10 more, smoke and guard green 19 Dec, mergeable clean) waits for the owner; review batches 01 to 05 green in PRs #75, #80, #84, #88, #92; batch 06 (#96) smoke red; F-013, F-041, F-044, F-045: no TFR, safeguarding, DORA, MiCA obligations; no Belgian AML law or NBB rule obligations | Owner merges #62 then the green review batches; Max then does Chapter V (Arts 69-73) |
| B | Data shared by a team, safely | in progress | Postgres layer with row-level isolation, hash-chained log, 10/10 tests (scripts/spine-db.mjs); hosting provider not chosen (decisions/002); no login or roles; F-042 no backup/restore | Owner picks provider (D1); then Max wires login and roles |
| C | Easy in and out | in progress | Gap view .xlsx and policy-map CSV exist; no Excel import; inspection pack is a prototype (docs/labs/001-inspection-pack) with F-035 and F-036 open; no evidence attached to tests | Max fixes F-035/F-036 and promotes the pack |
| D | Reliable, explained engines | in progress | RegWatch relevance and country-risk floors fixed and tested; FATF Oct 2026 plenary not applied; no stale-source alert | Owner confirms FATF list (D2); then stale-source alert |
| E | AI-native | in progress | Ask the law (cited, recall@5 95.7%), Map a policy (quote verified, 8/8 tests), guidance in AI answers; RegWatch item -> affected obligations not built | Link RegWatch items to affected obligations |

Counts (metrics 17 Dec, PR list 19 Dec): 21 verified obligations on main, 31 open PRs (30 yesterday; new: #100 review batch 07), 24 files in findings/open (12 P1, 8 P2, 4 P3, 0 P0), 14 serious/critical accessibility issues, 2 pages with console errors. Smoke green on #62, #68, #75, #80, #84, #88, #92, #100; red on #96. No builder feature push since 18 Dec (only data auto-update and reviews). No owner reply in the last 3 days (Gmail checked 19 Dec: only GitHub notifications).
