# North star: a product that can be sold (2026-12-05)

Goal: an AI-native compliance workspace sold to EU obliged entities (first payment and e-money firms in Belgium, then banks, insurers, others). Facts come from the repo on main at 2026-12-05 and the public PR list. Not legal advice.

| | Criterion | Status | Evidence | Next step |
|---|---|---|---|---|
| A | Content complete and correct for the first buyer | in progress | 21 verified AMLR obligations on main; 10 more in open PR #62 (checks green); reviews of batches 01 to 03 in PRs #75, #80, #84 (checks green); 417 draft units await review; no TFR, no Belgian AML law obligations, no NBB rules, no safeguarding obligation (F-041). Belgian law and other sources are in the Library (links only) | Owner merges #62, #75, #80, #84, then Chapter V (Arts 69-73) |
| B | Data shared by a team, safely | in progress | Postgres layer with row-level isolation, hash-chained log, 10/10 tests (`scripts/spine-db.mjs`); provider and account still unknown; no login or roles; data still in the browser | Owner picks provider and creates the account; then Max wires login and roles |
| C | Easy in and out | in progress | Gap view .xlsx and policy-map CSV exist; Excel import not started; inspection pack still a prototype (`lab/001-inspection-pack`, last push 17 Nov; F-035, F-036 open); no evidence attached to tests | Fix F-035/F-036, promote the inspection pack |
| D | Reliable, explained engines | in progress | RegWatch relevance and country-risk floors fixed and tested; country lists file last changed 28 Nov, FATF Oct 2026 plenary not applied, updater last ran 25 Aug; no stale-source alert | Stale-source alert; owner confirms FATF list |
| E | AI-native | in progress | Ask the law (cited, recall@5 95.7%), Map a policy (quote verified, 8/8), guidance in AI answers; RegWatch item -> affected obligations not built | Link RegWatch items to affected obligations |

Counts today: 21 verified obligations on main, 19 open PRs (18 yesterday; new: #84), 108 remote branches not in main, 22 open findings (10 P1, 8 P2, 4 P3; 0 P0, metrics of 3 Dec), 14 serious/critical accessibility issues. Merged to main since 4 Dec: `max/ip-and-sources` (owner, 4 Dec) and automatic data updates. No e-mail reply from the owner since 30 Nov. Inspection pack branch untouched since 17 Nov.
