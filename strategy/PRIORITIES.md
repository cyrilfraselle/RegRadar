# Priorities for 2026-12-12

Read first by MAX and ACADEMY builders. Source: strategy/NORTH_STAR.md.

Yesterday's priorities: none finished. (1) PR queue: now 25 open, none merged. (2) Inspection pack: no push (carried 13 times). (3) Stale-source alert: no branch (carried 12 times). Pushed on 11 Dec: review batch 05 (PR #92) only. Builders: if a priority is blocked by a file in an open PR, branch from that PR's branch and say so in your PR; do not skip silently. ACADEMY: no new film script until the queue is at 6 or fewer.

## 1. OWNER: merge or close the waiting pull requests
- Stream: OWNER. Why: 25 open PRs block agents from building on each other.
- Done: open PRs at 6 or fewer. Start with #62, #75, #80, #84, #68; close or keep film scripts per D3.
- Files: none.

## 2. MAX: make the inspection pack real (criterion C)
- Stream: MAX. Why: an inspector pack is what a buyer asks for first, and the prototype shows untested controls as evidenced.
- Done: F-035 and F-036 fixed, a test added, one PR (<500 lines). Start before anything else.
- Files: `docs/labs/001-inspection-pack/`, `rr-core.js` reads, `tests/`, `findings/open/F-035*`, `F-036*`.

## 3. MAX: stale-source alert (criterion D)
- Stream: MAX. Why: country lists and RegWatch sources go stale silently (country-lists.json last changed 28 Nov).
- Done: each country list and RegWatch source shows its last-checked date, with a visible warning past a set threshold; test added.
- Files: `docs/data/country-lists.json`, country risk page, RegWatch status page, `tests/`.

## Not now
- Hosting build: waits for the owner's provider choice (D1).
- Register DORA/MiCA/TFR (F-044, F-045, F-013): wait until #62 and #75 are merged to avoid conflicts.
- Academy films 07 to 10: scripts only, not on the sellable checklist.
