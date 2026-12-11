# Obligations review, batch 02 (queue ranks 26 to 50, tier 0)

Reviewer: CHECK stream (did not write the drafts). Source: `docs/data/laws/32024R1624_EN.json`, Arts 13, 16, 17, 18(1)-(2). Draft records: `docs/data/obligations-draft.json`. Nothing here is promoted to `obligations.json`; the MAX builder does that from these verdicts. Batch 01 (ranks 1 to 25) is in PR 75, not yet on `main`.

Verdict key: **yes** = register as an obligation; **merge X** = fold into unit X; **no** = not a register item (reason given). Existing register ids `AMLR-art13`, `AMLR-art16`, `AMLR-art18` already cover these articles; promotion means refining or adding paragraph rows. `AMLR-art17` has no verified id yet.

## Summary
- 25 units reviewed: **12 yes**, **12 merge**, **1 no** (`art17-p2-s2`, binds the supervisor), 0 split.
- `binds` wrong: 4 (`art13-p1`, `art13-p2`, `art16-p3-s2`, `art17-p2-s2`), plus 4 `unspecified` that should be `obliged_entity` (`art13-p1-s2`, `art13-p1-s3`, `art16-p1-s4`) and `art18-p2` carrying a spurious `register`.
- Text check: all 25 are verbatim after normalising quote marks. Only `art18-p2` (law uses ‘ ’ around "central registers", draft uses ' ') and a few apostrophes (’) differ. Not a content error; normalise in the verbatim test.
- Missing from the draft (see end): Art. 13(4) exemption; Art. 18(1) first sentence (permission); Art. 16(1) group scope dependence on "parent undertaking" definition.
- Many units depend on Art. 2(1) point (42) "parent undertaking" and on groups: they apply to group heads, not to every obliged entity. Suggest a `applies_to` of "parent undertaking of a group" so single-entity users are not shown them.
- Suggested register granularity: Art 13 = 3 rows, Art 16 = 4 rows, Art 17 = 2 rows, Art 18 = continued in batch 03.

## Not a clean "yes" first

| id | locator | verdict | issue | proposed fix |
|---|---|---|---|---|
| AMLR-art13-p1 | Art. 13(1) | yes, binds wrong | `binds` = `supervisor` is a rule hit on "any administrative act issued by any supervisor". The duty is that employees (and agents, distributors) are assessed; the entity must run the assessment. Skills and good-repute assessment content is approved by the compliance officer. | binds `obliged_entity`. |
| AMLR-art13-p2 | Art. 13(2) | yes (own row), binds wrong | Same rule hit. The text obliges staff to inform the compliance officer of close private or professional relationships with customers or prospects and obliges the entity to prevent them from doing compliance tasks for those customers ("shall be prevented"). | binds `obliged_entity` (staff are the actors, entity ensures it). |
| AMLR-art13-p1-s2 | Art. 13(1) | merge art13-p1 | `binds` `unspecified` (no actor in sentence). Refers to "the assessment referred to in the first subparagraph". | binds `obliged_entity`; depends on art13-p1. |
| AMLR-art13-p1-s3 | Art. 13(1) | merge art13-p1 | `unspecified`; depends on previous sentence. | binds `obliged_entity`. |
| AMLR-art16-p1-s4 | Art. 16(1) | merge art16-p1 | `unspecified`. Group-wide policies and group-wide risk assessments must include all elements of Art. 9 and Art. 10 respectively. Duty falls on the parent undertaking. | binds `obliged_entity` (parent undertaking). |
| AMLR-art16-p3-s2 | Art. 16(3) | merge art16-p3 | `binds` = `fiu` is wrong: the FIU appears only in "unless otherwise instructed by the FIU". The duty is group information sharing. | binds `obliged_entity`; keep note that the FIU can instruct otherwise. |
| AMLR-art17-p2-s2 | Art. 17(2) | no (as register item for an obliged entity) | `binds` = `member_state` is imprecise: the text says "the supervisors of the home Member State ... shall exercise additional supervisory actions". It binds the supervisor, not the obliged entity. It is context: the consequence of insufficient measures. | binds `supervisor`; not a register item; mention in the art17-p2 row as the consequence. |

## All units

| id | locator | register? | binds ok? | topic tags | proposed plain-language "what to do" | suggested register title | dependencies |
|---|---|---|---|---|---|---|---|
| AMLR-art13-p1 | Art. 13(1) | yes | wrong (`supervisor`) | train ok (also `gov` plausible) | Assess staff, agents and distributors who directly take part in your AML compliance for (a) skills, knowledge and expertise and (b) good repute, honesty and integrity. The level of assessment fits the tasks' risk and its content is approved by the compliance officer. | Staff integrity assessment | Reg. (EU) 2023/1113; Art. 13(4) exemption |
| AMLR-art13-p1-s2 | Art. 13(1) | merge art13-p1 | wrong (`unspecified`) | train ok | Do the assessment before they start the activities, and repeat it regularly. | (in Staff integrity assessment) | art13-p1. Do not turn "regularly" into a fixed interval; the text sets none |
| AMLR-art13-p1-s3 | Art. 13(1) | merge art13-p1 | wrong (`unspecified`) | train ok | Make later assessments more or less intense depending on the person's tasks and the risk of their function. | (in Staff integrity assessment) | art13-p1-s2 |
| AMLR-art13-p2 | Art. 13(2) | yes (own row) | wrong (`supervisor`) | train ok | Make sure staff, agents and distributors with compliance tasks tell the compliance officer about close private or professional relationships with customers or prospects, and are kept off compliance tasks for those customers. | Conflict: close relationships with customers | Art. 13(4) exemption; art13-p3 |
| AMLR-art13-p3 | Art. 13(3) | yes | ok | train ok (`gov` plausible) | Have procedures to prevent and manage conflicts of interest that could affect your AML compliance tasks. | Conflict of interest procedures | none |
| AMLR-art16-p1 | Art. 16(1) | yes | ok (parent undertaking, not any obliged entity) | gov ok | If you are the parent undertaking of a group, make sure the internal procedures, risk assessment and staff requirements apply in all branches and subsidiaries in Member States and, for groups headed in the Union, in third countries. | Group-wide application (parent undertaking) | "parent undertaking" and "group" definitions (Art. 2(1)); Section 1 of Chapter II (Arts 9 to 15) |
| AMLR-art16-p1-s2 | Art. 16(1) | merge art16-p1 | ok | gov ok | Do a group-wide risk assessment that takes into account every branch's and subsidiary's own business-wide risk assessment, and set group-wide policies, procedures and controls (including data protection, intra-group information sharing, staff awareness). | (in Group-wide application) | art16-p1 |
| AMLR-art16-p1-s3 | Art. 16(1) | merge art16-p1 (or own row for group members) | ok | gov ok | If you are an obliged entity in a group, implement the group-wide policies, procedures and controls, adapted to your own specifics and risks. | Implementing group policies (group member) | Applies to group members, not only the parent; defensible as an own row |
| AMLR-art16-p1-s4 | Art. 16(1) | merge art16-p1 | wrong (`unspecified`) | gov ok | Group-wide policies, procedures and controls and group-wide risk assessments must include all elements of Art. 9 and Art. 10 respectively. | (in Group-wide application) | Arts 9 and 10 |
| AMLR-art16-p1-s5 | Art. 16(1) | merge art16-p1 | ok | gov ok | For a group with establishments in more than one Member State (and third countries, if headed in the Union), take into account information published by the authorities of each country. | (in Group-wide application) | art16-p1 |
| AMLR-art16-p2 | Art. 16(2) | yes | ok | gov ok | Set up compliance functions at group level. | Group compliance functions | art16-p2-s2, s3 |
| AMLR-art16-p2-s2 | Art. 16(2) | merge art16-p2 | ok | gov ok | The group functions include a group compliance manager and, where justified by group-level activities, a compliance officer. | (in Group compliance functions) | art16-p2. The officer is conditional ("where justified") |
| AMLR-art16-p2-s3 | Art. 16(2) | merge art16-p2 | ok | gov ok | Document the decision on how far the group compliance functions go. | (in Group compliance functions) | art16-p2-s2 |
| AMLR-art16-p2-s4 | Art. 16(2) | yes (own row) | ok | gov ok | The group compliance manager reports regularly to the parent's management body in its management function on how group-wide policies, procedures and controls are implemented. | Group reporting to the management body | art16-p2 |
| AMLR-art16-p2-s5 | Art. 16(2) | merge art16-p2-s4 | ok | gov ok | At least once a year, submit a report on implementation of internal policies, procedures and controls and fix identified deficiencies in good time. | (in Group reporting) | art16-p2-s4. Note: the law text says "the obliged entity's internal policies" here (not "group-wide"), copy the wording; the text sets "once a year" |
| AMLR-art16-p2-s6 | Art. 16(2) | merge art16-p2-s4 | ok | gov ok | Where the management body decides collectively, the group compliance manager assists and advises it and prepares the decisions needed to implement this Article. | (in Group reporting) | conditional on a collective body |
| AMLR-art16-p3 | Art. 16(3) | yes | ok | gov ok (`cdd` plausible) | Group policies on information sharing must make group obliged entities exchange information when relevant for customer due diligence and ML/TF risk management. | Information sharing within the group | Data-protection rules (not in repo) |
| AMLR-art16-p3-s2 | Art. 16(3) | merge art16-p3 | wrong (`fiu`) | gov ok (`str` plausible) | Sharing covers in particular: customer identity and characteristics, beneficial owners or the person on whose behalf the customer acts, nature and purpose of the relationship and of occasional transactions, and suspicions reported to the FIU under Art. 69 with the analyses, unless the FIU instructs otherwise. | (in Information sharing) | Art. 69; the FIU instruction exception |
| AMLR-art16-p3-s3 | Art. 16(3) | merge art16-p3 | ok | gov ok | Group-wide policies must not prevent group entities that are not obliged entities from giving obliged entities information needed to comply. | (in Information sharing) | art16-p3 |
| AMLR-art16-p3-s4 | Art. 16(3) | yes (own row) | ok | gov ok | If you are a parent undertaking, put in place group-wide policies and controls so shared information is protected: confidentiality, data protection, use, and prevention of disclosure. | Safeguards for shared information | art16-p3, p3-s2 |
| AMLR-art17-p1 | Art. 17(1) | yes | ok | gov ok | Where branches or subsidiaries sit in third countries with less strict minimum AML/CFT requirements, ensure they comply with the AMLR requirements (including data protection), or equivalent. | Third-country branches and subsidiaries | Which countries' rules are "less strict" is a judgement; Art. 17(3) RTS not yet in repo |
| AMLR-art17-p2 | Art. 17(2) | yes | ok | gov ok | Where third-country law does not permit compliance, take additional measures so the risk is effectively handled and tell your home Member State supervisor about those measures. | When third-country law blocks compliance | Art. 17(3) RTS (due 10 July 2026) specify the measures; not verified whether adopted |
| AMLR-art17-p2-s2 | Art. 17(2) | no (not an obligation of an obliged entity) | wrong (`member_state`) | gov ok | (Consequence: the supervisor may require the group not to enter or to terminate relationships, not to undertake transactions, or to close down operations in the third country.) | (note in art17-p2 row) | binds `supervisor` |
| AMLR-art18-p1-s2 | Art. 18(1) | yes | ok | cdd questionable, `gov` fits better | If you outsource AML tasks, notify your supervisor before the service provider starts the task. | Notify supervisor of outsourcing | Missing sentence 1 (permission to outsource). Outsourcing of tasks listed in Art. 18(3) is forbidden (batch 03) |
| AMLR-art18-p2 | Art. 18(2) | yes | ok | cdd questionable, `gov` fits better | Service providers performing outsourced tasks count as part of your entity, including when they consult the central registers for CDD on your behalf. | Service provider counted as part of the entity | `register` in binds is wrong: the text refers to central registers (Art. 10 of Directive (EU) 2024/1640, not in repo) but does not bind them. Draft text differs only by quote marks. Sentences 2 and 3 in batch 03 |

Counting: yes = art13-p1, art13-p2, art13-p3, art16-p1, art16-p2, art16-p2-s4, art16-p3, art16-p3-s4, art17-p1, art17-p2, art18-p1-s2, art18-p2 = 12. Merge = art13-p1-s2, art13-p1-s3, art16-p1-s2, art16-p1-s3, art16-p1-s4, art16-p1-s5, art16-p2-s2, art16-p2-s3, art16-p2-s5, art16-p2-s6, art16-p3-s2, art16-p3-s3 = 12. No = art17-p2-s2 = 1. Total 25.

## Missing units (not in the draft, in the law text)
- Art. 13(4): "This Article shall not apply where the obliged entity is a natural person or a legal person whose activities are performed by one natural person only." Exemption; mention in each Art. 13 row.
- Art. 18(1) sentence 1: "Obliged entities may outsource tasks resulting from this Regulation to service providers." Permission; mention in the outsourcing row.
- Art. 16(4) and Art. 17(3): AMLA regulatory technical standards due 10 July 2026. Not an obligation for obliged entities; whether adopted is not verified here.

## Other notes
- Tags: Art. 13 `train` fits `topics.json` (staff integrity), `gov` also plausible for 13(3). Art. 18 tagged `cdd`: outsourcing is governance, not CDD; suggest `gov`. Not a tag change owned by CHECK.
- Group obligations (Arts 16, 17) apply only where there is a group or third-country establishment: an `applies_to` filter is needed, otherwise every single-entity firm sees "not applicable" rows.
- Do not write "never outsource" in plain language yet: the list of non-outsourceable tasks is in Art. 18(3) (batch 03), not in these units.
- Wording caution: Art. 16(2) sentence 5 says "once a year" at a minimum; the law mixes "obliged entity's" into a group paragraph, so quote rather than paraphrase.

## What I could not verify
- Content of Art. 2(1) point (42) (definition of parent undertaking), Arts 9 and 10 cross-references as applied to groups, Art. 69 and Directive (EU) 2024/1640 Art. 10: only citations checked, not external text. No external fetch made.
- Whether the RTS due 10 July 2026 under Arts 16(4) and 17(3) were adopted: not found in repo, not searched.
- Whether existing verified ids' summaries (`AMLR-art13`, `AMLR-art16`, `AMLR-art18`) match these rows: not compared.

## Repository checks run (on main at 71a4f79, before this commit)
`node academy/verify.mjs` ok; `node tests/topics.test.mjs` 12/12; `python3 build_obligations.py` wrote 21 obligations (output not committed); `node tests/spine.test.mjs` 38/38.
