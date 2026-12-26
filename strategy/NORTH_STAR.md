# North star: a product that can be sold (2026-12-26)

Goal: an AI-native compliance workspace sold to EU obliged entities (first payment and e-money firms in Belgium, then banks, insurers, others). Facts: origin/main, metrics of 24 Dec, public PR list of 26 Dec. Not legal advice.

| | Criterion | Status | Evidence | Next step |
|---|---|---|---|---|
| A | Content complete and correct for the first buyer | in progress | 21 verified AMLR obligations on main; PR #62 (10 more, 5 files, +666 lines) is mergeable and clean; review batches 01-05, 07 clean; batch 08 (#104) waits; no TFR, safeguarding, DORA, MiCA, Belgian AML law or NBB obligations | Owner merges #62 and clean review batches; Max then does Chapter V (Arts 69-73) |
| B | Data shared by a team, safely | in progress | Postgres layer with row-level isolation, hash-chained log, 10/10 tests (scripts/spine-db.mjs); no hosting chosen; no login or roles; no backup/restore (F-042) | Owner picks hosting (D1); then Max wires login and roles |
| C | Easy in and out | in progress | Gap view .xlsx and policy-map CSV exist; no Excel import; inspection pack is a prototype (docs/labs/001-inspection-pack), F-035 and F-036 open; no evidence attached to tests | Max fixes F-035/F-036 and promotes the pack |
| D | Reliable, explained engines | in progress | RegWatch relevance and country-risk floors fixed and tested; FATF Oct 2026 plenary not applied; no stale-source alert | Owner decides on FATF lists (D2); then stale-source alert |
| E | AI-native | in progress | Ask the law (cited, recall@5 95.7%), Map a policy (quote verified, 8/8 tests), guidance in AI answers; RegWatch item -> affected obligations not built | Link RegWatch items to affected obligations |

Counts: 21 verified obligations on main; 37 open PRs; 24 files in findings/open (12 P1, 8 P2, 4 P3, 0 P0); 14 serious/critical accessibility issues; 2 pages with console errors. Since 25 Dec: main got only data auto-updates; the only push was the rolling review (#108). No Max feature push since 18 Dec. No owner reply in 3 days (Gmail checked 26 Dec).
