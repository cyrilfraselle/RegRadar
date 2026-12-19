# Priorities for 2026-12-19

Read first by MAX and ACADEMY builders. Source: strategy/NORTH_STAR.md.

Yesterday's priorities: (1) merge #62 and green PRs: not done, 31 open PRs (was 30). (2) Inspection pack (F-035, F-036): no push (carried 20 times). (3) Chapter V: no push. Builders: if a priority is blocked by a file in an open PR, branch from that PR's branch and say so in your PR. ACADEMY: no new film script or review batch until the queue is at 6 or fewer.

## 1. OWNER: merge #62, then the green waiting PRs
- Stream: OWNER. Why: #62 adds 10 AMLR obligations (criterion A), is green and mergeable, and 31 open PRs block builders.
- Done: #62 merged; then green PRs #75, #80, #84, #88, #92, #68, #64, #100 merged or closed; open PRs at 6 or fewer.
- Files: none.

## 2. MAX: make the inspection pack real (criterion C)
- Stream: MAX. Why: an inspector pack is what a buyer asks for first, and the prototype shows untested controls as evidenced.
- Done: F-035 and F-036 fixed, a test added, one PR (<500 lines).
- Files: docs/labs/001-inspection-pack/, rr-core.js reads, tests/, findings/open/F-035*, F-036*.

## 3. MAX: Chapter V, reporting suspicions (AMLR Arts 69 to 73)
- Stream: MAX. Why: owner decision of 23 Nov; adds verified obligations (criterion A) and matches Academy film 05.
- Done: branch from max/amlr-ch4-ubo (or main once #62 is merged); obligations added with verbatim quotes, build and tests pass, one PR.
- Files: build_obligations.py, docs/data/obligations*.json, tests/.

## Not now
- Stale-source alert (criterion D): after the inspection pack.
- Hosting build: waits for the owner's provider choice (D1).
- Academy films 07 to 11, further review batches: not on the sellable checklist; they only add to the queue.
