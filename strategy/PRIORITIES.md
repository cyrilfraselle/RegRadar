# Priorities for 2026-12-05

Read first by MAX and ACADEMY builders. Source: strategy/NORTH_STAR.md.

Yesterday's priorities: none finished. (1) Merge or close PRs: 19 open now (18 yesterday, new: #84 review of obligations batch 03); the owner did merge `max/ip-and-sources` into main on 4 Dec (NBB/FSMA text no longer republished), no PR was merged. (2) Inspection pack: no push, `lab/001-inspection-pack` untouched since 17 Nov (carried 6 times). (3) Stale-source alert: no branch (carried 5 times). Pushed 4 Dec: merges of main into #62, #78, #82 branches and review #84 only. Reason: unknown; the PR queue likely blocks MAX.

No owner reply by e-mail since 30 Nov. The three decisions of 1 Dec (hosting provider, NBB copyright, country lists): NBB copyright is settled by the merge; hosting and country lists still open.

## 1. OWNER: merge or close the waiting pull requests
- Stream: OWNER. Why: 19 open PRs block agents from building on each other.
- Done: open PRs at 6 or fewer. Checks green today: #62, #64, #67, #68, #69, #70, #72, #73, #74, #75, #77, #78, #79, #80, #82, #83, #84; #66 fails smoke; #63 paused (owner D2 B).
- Files: none.

## 2. MAX: make the inspection pack real (criterion C), carried over six times
- Stream: MAX. Why: an inspector pack is what a buyer asks for first, and the prototype shows untested controls as evidenced.
- Done: F-035 and F-036 fixed, a test added, a PR from `lab/001-inspection-pack` (rebased on main). Start before anything else.
- Files: `lab/` inspection pack page, `rr-core.js` reads, `tests/`, `findings/open/F-035*`, `F-036*`.

## 3. MAX: stale-source alert (criterion D), carried over five times
- Stream: MAX. Why: country lists and RegWatch sources go stale silently (updater last ran 25 Aug).
- Done: each country list and RegWatch source shows its last-checked date, with a visible warning past a set threshold; test added.
- Files: `docs/data/country-lists.json`, country risk page, RegWatch status page, `tests/`.

## Not now
- Hosting build: waits for the owner to pick the provider and create the account.
- Unblock #66 (Academy records topic): not on the sellable checklist; wait until the PR queue is under 7.
- Register Chapter V (Arts 69-73): wait until #62 and #75 are merged to avoid conflicts on the same files.
