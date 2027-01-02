# North star: a product that can be sold (2027-01-02)

Goal: an AI-native compliance workspace sold to EU obliged entities (first payment and e-money firms in Belgium, then banks, insurers, others). Facts: origin/main, public PR list and check runs of 2 Jan, Gmail of 2 Jan. Not legal advice.

| | Criterion | Status | Evidence | Next step |
|---|---|---|---|---|
| A | Content complete and correct for the first buyer | in progress | 21 verified AMLR obligations on main; PR #62 (10 more, legal review done) is green on 1 Jan (smoke and guard pass), unmerged; no TFR, safeguarding, DORA, MiCA, Belgian AML law or NBB obligations (F-013, F-041, F-044, F-045) | Owner merges #62; then Max does Chapter V (Arts 69-73) |
| B | Data shared by a team, safely | in progress | Postgres layer, row-level isolation, hash-chained log, 10/10 tests (scripts/spine-db.mjs); D1 (hosting provider) still unanswered; no login, roles, backup/restore (F-042) | Owner answers D1; then Max wires login and roles |
| C | Easy in and out | in progress | Gap view .xlsx and policy-map CSV exist; no Excel import; no evidence attached to tests; PR #110 (inspection pack, F-035/F-036) unmerged, its smoke failed on 30 Dec | Max brings #110 up to date with main and re-runs smoke; owner merges |
| D | Reliable, explained engines | in progress | RegWatch relevance and country-risk floors fixed and tested; D2 = B (keep July FATF lists with a warning), warning not built; no stale-source alert | Max builds the "list not up to date" warning, then the stale-source alert |
| E | AI-native | in progress | Ask the law (cited, recall@5 95.7%), Map a policy (quote verified, 8/8), guidance in AI answers; RegWatch item -> affected obligations not built | Link RegWatch items to affected obligations |

Counts: 21 verified obligations on main; 39 open PRs; 24 files in findings/open; last metrics (28 Dec): 12 P1, 8 P2, 4 P3, 14 serious/critical accessibility issues. Nothing new on main or on product branches since 1 Jan 06:06 UTC (only automatic data updates). #62 still unmerged and green; #110 still behind main, smoke failed on 30 Dec (cause unknown). No owner reply in Gmail since 25 Dec; D1 (hosting) still open.
