# Priorities for 2026-12-26

Read first by MAX and ACADEMY builders. Source: strategy/NORTH_STAR.md.

Yesterday's priorities: (1) owner merges #62 and clean PRs: not done (37 open PRs, no owner reply). (2) Inspection pack F-035/F-036: no push. (3) Chapter V: no push. Only the rolling review (#108) was pushed. HOLD stays: ACADEMY writes no new film script, polish, topic or review batch until open PRs are at 6 or fewer. MAX: if the WIP limit blocks you, branch from the PR's branch and say so in your PR; do not wait for the merge.

## 1. OWNER: merge #62, then the clean waiting PRs
- Stream: OWNER. Why: #62 adds 10 AMLR obligations (criterion A) and 37 open PRs block the builders.
- Done: #62 merged; then #75, #80, #84, #88, #92, #100 merged or closed; open PRs at 6 or fewer.
- Files: none.

## 2. MAX: make the inspection pack real (criterion C)
- Stream: MAX. Why: an inspector pack is what a buyer asks for first, and the prototype marks untested controls as evidenced.
- Done: F-035 and F-036 fixed, a test added, one PR (under 500 lines).
- Files: docs/labs/001-inspection-pack/, rr-core.js reads, tests/, findings/open/F-035*, F-036*.

## 3. MAX: Chapter V, reporting suspicions (AMLR Arts 69 to 73)
- Stream: MAX. Why: owner decision of 23 Nov; adds verified obligations (criterion A).
- Done: branch from max/amlr-ch4-ubo; obligations with verbatim quotes, build and tests pass, one PR.
- Files: build_obligations.py, docs/data/obligations*.json, tests/.

## Not now
- Stale-source alert (criterion D): after the inspection pack.
- Hosting build (login, roles): waits for owner's choice D1.
- Academy films, topics and review batches: not on the sellable checklist; they only lengthen the queue.
