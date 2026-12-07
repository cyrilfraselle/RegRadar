---
id: F-045
title: No MiCA obligations for crypto-asset service providers, and every AMLR row is listed as applying to CASPs
area: data
severity: P1
risk: high
status: needs_owner
effort: S
files:
  - docs/data/obligations.json
  - build_obligations.py
found: 2026-12-07
fixed_by:
---

## Evidence
Measured on origin/main 2026-12-07:
- `docs/data/obligations.json`: 21 of 21 obligations carry `"casp"` in `who`, and 0 of 21 cite MiCA (Regulation (EU) 2023/1114). The only crypto-specific duties a CASP sees in the register are AML ones.
- `docs/data/laws/32023R1114_EN.json` is in the repo (149 articles) and has the CASP provisions: Art. 59 Authorisation, 66 Obligation to act honestly, fairly and professionally, 67 Prudential requirements, 68 Governance arrangements, 70 Safekeeping of clients' crypto-assets and funds, 71 Complaints-handling procedures, 72 Conflicts of interest, 75 Custody and administration, 76 Operation of a trading platform, 82 Transfer services.
- `applicability.json` has a MiCA entry shown to `casp`, so the product tells a CASP MiCA applies and then offers nothing to map controls, policies or gaps against.
- `32023R1114_EN.json` has `dates.application: ""`; only entry into force (2023-06-29) is filled.

## Why it matters
VISION.md targets crypto firms as one of three audiences. For them the register, gap view and calendar show an AML-only regime, so a CASP reading "N percent covered" is missing the rules its authorisation is conditional on (safekeeping, complaints, conflicts, governance).

## Proposed fix
Owner approves scope (legal content, risk high). Add at most 8 CASP obligations (`who: ["casp"]`, plus `emi` where Art. 60 applies) with verbatim text checked against `32023R1114_EN.json`: Art. 66, 67, 68, 70, 71, 72, 75 and 76 (the last two only if `who` is narrowed to the matching service). Narrow nothing in the existing AMLR rows without a decision (they are correct for CASPs as obliged entities under AMLR). Fill the application dates from the OJ text. Update `_meta`.

## How to verify
`obligations.json` count increases, `python3 validate_data.py` and the tests stay green, each `verbatim` is a substring of the cited MiCA article, and a CASP view of `gaps.html` lists MiCA rows as gaps.
