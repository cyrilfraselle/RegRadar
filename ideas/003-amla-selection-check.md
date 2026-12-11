---
id: 003-amla-selection-check
title: Will AMLA supervise us directly? A self-check
status: proposed
users: one-person compliance team at an EMI, payment or crypto firm that serves customers in several EU countries
needs_owner: false
effort: S
prototype:
---

![Mockup, illustrative](003-amla-selection-check.mockup.svg)

## Problem
Cross-border payment, e-money and crypto firms do not know whether they
could land in the first group of firms AMLA supervises directly, or what
they would need to show. The test mixes a footprint count (how many
Member States you operate in) with a risk rating, and the answer changes
what a team prepares for. Today it is a law-firm note plus a spreadsheet.

## Why now
Reported timeline (sources disagree on details, so verify against AMLA's
final text before relying on it): first selection in 2027, up to 40
entities, direct supervision from 1 January 2028. The reported draft
test is operation in at least six Member States plus a "high" residual
risk profile.
- AMLA news on the selection step:
  https://www.amla.europa.eu/amla-takes-next-step-toward-2027-selection-entities-direct-supervision_cs
- Freshfields on the draft RTS:
  https://www.freshfields.com/en/our-thinking/blogs/risk-and-compliance/will-you-be-directly-supervised-by-amla-draft-rts-on-the-selection-of-obliged-102k383
- A&L Goodbody on the final RTS:
  https://www.algoodbody.com/insights-publications/aml-reform-progresses-with-final-rts-on-risk-assessments-and-direct-supervision-selection
- Jones Day overview:
  https://www.jonesday.com/de/insights/2025/07/direct-supervisory-powers-of-the-new-european-antimoney-laundering-authority

## Idea
A small "Direct supervision check" card inside Country risk. The user
ticks the EU Member States where they have establishments or serve
customers under freedom to provide services. The page shows the count
against the threshold, a traffic light, and a short list of what a
directly supervised firm would need ready (BWRA approved, data points
for the risk rating, inspection pack). Each item links to the existing
module. A status chip always says "draft criteria, not confirmed".

## Smallest prototype
Static lab page `docs/labs/003-amla-selection-check/`: 27-country
checklist, count vs threshold, three-state result (below / near /
at or above), preparation list linking to existing pages, and a dated
printable summary. The threshold is a labelled, editable default, and
the risk rating is a manual dropdown, never computed. Demo data only.

## Risks and open questions
- The criteria may differ in the final RTS; the number and the risk
  test must come from the owner-verified text, not from this idea.
- A "residual risk" rating is AMLA's, not ours; the page must not
  pretend to predict it.
- Overlaps loosely with the BWRA (risk input) and idea 001 (readiness).

## How we would know it works
A tester can tick their countries and get a labelled result plus a
preparation list in under five minutes, and no line reads as certain.
