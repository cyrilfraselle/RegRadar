---
id: F-044
title: The obligations register has no DORA obligations, though applicability tells payment, e-money and crypto firms DORA applies to them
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
- `docs/data/obligations.json` holds 21 obligations, all `AMLR-art*` (ids Art. 8 to 69). `grep -c DORA` = 1, and that one hit is the `_meta.next` note "Extend to ... CRD IV/DORA for a second sector" (line 10): DORA is planned, not delivered.
- `docs/data/applicability.json` has a DORA entry (`id: "DORA"`, celex 32022R2554) that is shown to payment institutions, e-money institutions and CASPs. The law text is already in the repo: `docs/data/laws/32022R2554_EN.json` has 64 articles (Art. 5 Governance and organisation, 6 ICT risk management framework, 17 ICT-related incident management process, 19 Reporting of major ICT-related incidents, 24 General requirements for digital operational resilience testing, 28 General principles for third-party risk).
- Downstream modules therefore cannot map anything to DORA: `controls.json`, `policies-seed.json` have 0 DORA references; `gaps.html`, `impact-match.js`, `policy-map.html` and the calendar all read `obligations.json` only.
- `32022R2554_EN.json` has `dates.application: ""` (entry into force 2023-01-16 is filled), so no module can state when DORA applies.

## Why it matters
For a payment, e-money or crypto firm, DORA's major-incident reporting (Art. 19), third-party register and testing duties are among the first things a supervisor asks about, and the product says DORA applies but offers no obligation to cover, test or evidence. The gap view then shows an all-AMLR picture as if it were the whole regime. A compliance officer reads the register as complete for their firm.

## Proposed fix
Owner approves scope (legal content, hence risk high). Recommended first slice of at most 8 obligations, verbatim and article-checked against `32022R2554_EN.json` the same way the AMLR ones were (`_meta.method`): Art. 5 (management body responsibility), 6 (ICT risk management framework), 17 (incident management process), 19 (major incident reporting), 24 (testing programme), 28 (third-party risk and register of information), 30 (key contractual provisions). Use the existing entry schema (`who`: pi, emi, casp, bank, invfirm; `verbatim`; `what`; `deadline`: the application date, once confirmed against the OJ text, and fill `dates.application` for the law file). Update `_meta.count`, `_meta.scope` and drop the "next" note. Extend `build_obligations.py` only as far as needed to accept a second regulation.

## How to verify
`obligations.json` count rises, `node tests/*.test.mjs` and `python3 validate_data.py` stay green, every new `verbatim` is a substring of the article text in `32022R2554_EN.json`, and `gaps.html` lists the DORA rows as gaps for a payment institution.
