# Priorities for 2027-01-02

Read first by MAX and ACADEMY builders. Source: strategy/NORTH_STAR.md.

Yesterday: #1 (owner merges #62, closes 8 Academy PRs) not done, no owner reply since 25 Dec. #2 (#110 up to date, smoke green) not done: no push on max/inspection-pack-real since 30 Dec. #3 (FATF list warning) not started. No product branch was pushed on 1 Jan except the log refresh on #62. HOLD stays: ACADEMY writes no new film script, polish, topic or review batch until open PRs are at 6 or fewer. MAX: if the WIP limit blocks you, branch from main and say so in your PR.

## 1. OWNER: merge #62, close the 8 Academy PRs
- Stream: OWNER. Why: #62 is green (criterion A) and 39 open PRs block the builders; D3 A already approved closing #73, #78, #82, #86, #90, #94, #98, #102.
- Done: #62 merged; those 8 closed; open PRs at 6 or fewer.
- Files: none.

## 2. MAX: bring #110 up to date and get smoke green (criterion C)
- Stream: MAX. Why: #110 makes the inspection pack honest (F-035, F-036) but is behind main and its smoke failed on 30 Dec.
- Done: max/inspection-pack-real merged with current origin/main and pushed; smoke result and cause of the earlier red noted in strategy/LOG.md; if still red, name the failing step plainly (repo, .github or runner).
- Files: docs inspection pack pages, tests/smoke.mjs (read only), strategy/LOG.md.

## 3. MAX: "list not up to date" warning on country risk (criterion D, D2 = B)
- Stream: MAX. Why: the FATF lists date from July and a buyer must not rely on them unknowingly.
- Done: country risk page and Excel export show each list's date and a visible warning when the FATF list is older than the latest plenary; a test; one small PR branched from main.
- Files: docs/data/country-lists.json, country risk page, tests/country-lists.test.mjs.

## Not now
- Chapter V (AMLR Arts 69-73) and TFR/safeguarding: wait until #62 is merged (same files).
- Hosting build (login, roles): waits for the owner's D1.
- Academy films, topics and review batches: not on the sellable checklist; they only lengthen the queue.
