# Film 12 · Does it fit? (module `transaction-monitoring`)

Script v1, 2026-12-22. **Phase 1 of the script review gate** (`academy/SCRIPT_REVIEW.md`): brief,
storyboard and claim ledger. **Nothing is built.** Still to do: the independent check (gate step 3)
and the owner's written approval recorded in `academy/films/SIGNOFF.md` (gate step 5).

Status: self-checked by the author against `docs/data/laws/32024R1624_EN.json` (AMLR) and
`docs/data/laws/32024L1640_EN.json` (AMLD6). Independent check: **pending**. Owner sign-off: **pending**.
Every verdict below is the author's self-check, to be replaced by the independent reviewer's.

## Brief

| | |
|---|---|
| Module | `transaction-monitoring` (explainer, questions, Spot it and Decide already on the path; rooms The Queue and Night Shift) |
| Length | 60 s |
| Audience | A new analyst at a payment, e-money or crypto firm who will see alerts in a queue. |
| One message | **Monitoring means checking that what a customer does fits what you know about them, for as long as the relationship lasts. An alert is a prompt to look, not a suspicion.** |
| Situation shown | **One example scenario**, named in the first caption: Customer M, a fictional small shop with a business account at Brindle Pay (fictional payment and e-money firm, same firm as films 02 and 03). The profile says card takings from local customers. Then the account starts receiving many transfers from unrelated senders in other countries that are paid out the same day. Worded as "one example of a pattern firms look at, a warning sign, not proof". It ends with two outcomes, closed with a recorded reason or escalated, shown as possible, not as a result. |
| Teaching models | Rules and scenarios that raise "alerts" and the close or escalate triage are how monitoring is commonly organised; the AMLR uses neither word. Both are worded "commonly" or "in this example". |
| Fictional | Brindle Pay, Customer M, every transfer and country. No amounts appear. HUD and end card say "Fictional example". |
| Not covered | The AMLA guidelines on ongoing monitoring (Art. 26(5), due 10 July 2026; their status is not in the repo), the targeted-financial-sanctions verification (Art. 26(4)), the reporting detail (film 05), the update of beneficial-ownership data. |
| Caption load | About 300 words in 60 s (about 5 words a second, below films 02 to 04). No voice-over. |
| Chapters | Hook 0:00 · The yardstick 0:06 · Alerts 0:15 · Look, then decide 0:25 · Keep it current 0:36 · Show your work 0:45 · What goes wrong 0:51 · End card 0:57 |

## Storyboard

Same world, palette and camera grammar as films 01 to 05 (`academy/films/README.md`), always a dark
film, captions in the DOM, sound off by default, reduced-motion stills. Central object: **the
profile card** of Customer M, with a stream of coins moving beside it that either fit its outline or
do not.

### S1 · Hook · 0:00 to 0:06
- **Visual**: a small shop card `Customer M · fictional`. Card-payment coins arrive, a few per second, inside the outline of its profile card. Then transfer comets from many unrelated senders in several countries land on the same card and leave the same day.
- **Kinetic type**: `Does it fit?`
- **Caption C1**: One example scenario: Customer M, a fictional small shop with an account at Brindle Pay, a fictional payment and e-money firm. Its profile says card takings from local customers. Then many transfers arrive from unrelated senders in other countries and leave the same day. One example of a pattern firms look at. A warning sign, not proof.

### S2 · The yardstick · 0:06 to 0:15
- **Visual**: the profile card splits into `Customer` · `Business activity` · `Risk profile` · `Source and destination of funds, where necessary`; the coin stream is held against it.
- **Kinetic type**: `01 · THE YARDSTICK` / `What you know.`
- **Caption C2**: Ongoing monitoring means checking that the transactions throughout the relationship are consistent with what the firm knows about the customer, the customer's business activity and risk profile and, where necessary, where the funds come from and go. The aim is to detect transactions that need a more thorough assessment.

### S3 · Alerts · 0:15 to 0:25
- **Visual**: a rules box (`Rules`, tag `commonly`) over the stream; a bell on one coin cluster: `Alert`. A tag: `An alert says: look here.`
- **Kinetic type**: `02 · ALERTS` / `A prompt, not a verdict.`
- **Caption C3**: Firms commonly use rules or scenarios that raise an alert when something stands out. In this example, the pattern at Customer M raises one. An alert is a prompt to look. It is not a suspicion. If the firm has more than one product with the customer, or the customer is also a customer of another entity in its group, the firm takes that information into account.

### S4 · Look, then decide · 0:25 to 0:36
- **Visual**: the alert card opens next to the profile card; six small boxes (`Customer and counterparts` · `Size and nature` · `Methods and patterns` · `Links between transactions` · `Origin, destination or use of funds` · `Fit with what we know`) feed a split: `Explained: close, record why` and `Suspicion: report`. A clock tag `Urgent first`.
- **Kinetic type**: `03 · LOOK` / `Then decide.`
- **Caption C4**: The firm assesses the transactions against the facts and information it has, and, where necessary, looks first at the most urgent. A suspicion is based on the customer and its counterparts, the size and nature of the activity, methods and patterns, links between transactions, where funds come from, go and are used, or any other circumstance known to the firm, including whether it fits the risk profile. If the firm suspects, it reports to the FIU, whatever the amount. In this example, an alert with an innocent explanation is closed and the reason recorded.

### S5 · Keep it current · 0:36 to 0:45
- **Visual**: the profile card gets a calendar badge `Update`: `1 year` on a card tagged `Higher risk`, `5 years` on `All other customers`; a side trigger: `Change in circumstances`.
- **Kinetic type**: `04 · KEEP IT CURRENT` / `The yardstick moves.`
- **Caption C5**: Monitoring only works if the profile is current. Customer information is kept up to date: at least every year for higher-risk customers, at least every five years for all others. It is also reviewed when the customer's circumstances change or the firm becomes aware of a relevant fact.

### S6 · Show your work · 0:45 to 0:51
- **Visual**: a stack of two cards `Alert` and `Reason`, passed to a card `Supervisor`.
- **Kinetic type**: `05 · SHOW IT` / `Be able to prove it.`
- **Caption C6**: The firm must at all times be able to demonstrate to its supervisors that the measures it takes are appropriate to the risks it has identified. In this example, that means a recorded reason for every alert, closed or escalated.

### S7 · What goes wrong · 0:51 to 0:57
- **Visual**: warm chips under `ONE WAY IT GOES WRONG`: `Profile never updated` · `Alerts closed with no reason` · `Alerts nobody reads`. A thin rule: `Serious, repeated or systematic breaches → fines`.
- **Kinetic type**: `WHAT GOES WRONG` / `Out of date. Unrecorded.`
- **Caption C7**: Three ways it goes wrong: a profile nobody updates, alerts closed with no recorded reason, and a queue nobody works. Member States must ensure that fines are imposed for serious, repeated or systematic breaches of the customer due diligence rules, which include ongoing monitoring.

### S8 · End card · 0:57 to 1:00
- **Kinetic type**: `Does it fit? Look. Decide. Record.` RegRadar mark. Footers: `AMLR · Regulation (EU) 2024/1624 · applies from 10 July 2027` and `Fictional example. Not legal advice.`
- **Caption C8**: Does it fit what you know? Look, decide, record. The AMLR, Regulation (EU) 2024/1624, applies from 10 July 2027.

### Stills (reduced motion)

| t | Heading | Still caption |
|---|---|---|
| 0:04 | One example | Customer M, a fictional small shop at Brindle Pay: a pattern that does not fit its profile. A warning sign, not proof. |
| 0:11 | The yardstick | Transactions are checked against what the firm knows of the customer and its risk profile. |
| 0:21 | Alerts | An alert is a prompt to look, not a suspicion. |
| 0:31 | Look, then decide | Close with a recorded reason, or report to the FIU. |
| 0:41 | Keep it current | Update at least every year (higher risk) or every five years (others), and when things change. |
| 1:00 | Does it fit? | The AMLR applies from 10 July 2027. |

## Claim ledger

AMLR = Regulation (EU) 2024/1624, `docs/data/laws/32024R1624_EN.json`; AMLD6 = Directive (EU) 2024/1640,
`docs/data/laws/32024L1640_EN.json`. Text in “curly quotes” in the Source column is quoted from the JSON.

| # | Wording on screen | Where | Source checked | Verdict (self) | Notes |
|---|---|---|---|---|---|
| 1 | One example scenario: Customer M, a fictional small shop with an account at Brindle Pay, a fictional payment and e-money firm. | C1, S1 | Invented. Brindle Pay's scope as in film 02 (AMLR Art. 2(1), point (6)(a); the CRD Annex is not in the repo) | ok, fictional | Scope reasoning is the same open point as film 02. |
| 2 | One example of a pattern firms look at. A warning sign, not proof. | C1 | Typology, not law (practice wording) | ok, typology | No "commonly linked" claim: no official typology source in the repo. |
| 3 | Ongoing monitoring means checking that the transactions throughout the relationship are consistent with what the firm knows about the customer, the customer's business activity and risk profile and, where necessary, where the funds come from and go. | C2, S2 | Art. 26(1): “ongoing monitoring of business relationships, including transactions undertaken by the customer throughout the course of a business relationship, to ensure that those transactions are consistent with the obliged entity’s knowledge of the customer, the customer’s business activity and risk profile, and where necessary, with the information about the origin and destination of the funds” | ok | Also Art. 20(1)(f). |
| 4 | The aim is to detect transactions that need a more thorough assessment. | C2 | Art. 26(1): “to detect those transactions that shall be made subject to a more thorough assessment pursuant to Article 69(2)” | ok | |
| 5 | Firms commonly use rules or scenarios that raise an alert when something stands out. | C3, S3 | Not law. The AMLR does not use "alert" or "rules" | ok, teaching model | Worded "commonly". Not a statement that rules are required. |
| 6 | An alert is a prompt to look. It is not a suspicion. | C3, S3 | Art. 69(1)(a) sets the reporting test (“knows, suspects or has reasonable grounds to suspect”); an alert is not a legal term | ok, summary | Teaching distinction, not an article. |
| 7 | If the firm has more than one product with the customer, or the customer is also a customer of another entity in its group, the firm takes that information into account. | C3 | Art. 26(1), second and third subparagraphs: due diligence covers all products and services; for customers also of other group entities, “they shall take into account information relating to those other business relationships” | ok after paraphrase check | Shortened: the article covers group entities that are obliged entities or undertakings not subject to AML/CFT rules. The independent check decides whether "another entity in its group" is accurate enough. |
| 8 | The firm assesses the transactions against the facts and information it has, and, where necessary, looks first at the most urgent. | C4, S4 | Art. 69(2): “shall assess transactions or activities ... against any relevant fact and information known to them”; “Where necessary, obliged entities shall prioritise their assessment taking into consideration the urgency of the transaction or activity and the risks affecting the Member State in which they are established” | ok after review pending | The Member State risk limb is left out; flag for the checker. |
| 9 | A suspicion is based on the customer and its counterparts, the size and nature of the activity, methods and patterns, links between transactions, where funds come from, go and are used, or any other circumstance known to the firm, including whether it fits the risk profile. | C4, S4 | Art. 69(2), second subparagraph (as film 05, row 8) | ok | Reused wording already reviewed for film 05. |
| 10 | If the firm suspects, it reports to the FIU, whatever the amount. | C4 | Art. 69(1)(a): “knows, suspects or has reasonable grounds to suspect ... regardless of the amount involved” | ok, shortened | Film 05 states the full test; this film points to it. |
| 11 | In this example, an alert with an innocent explanation is closed and the reason recorded. | C4, C6 | Not law. Recording follows Art. 20(4) (be able to demonstrate) | ok, teaching model | "In this example". The AMLR does not prescribe closing alerts. |
| 12 | Customer information is kept up to date: at least every year for higher-risk customers, at least every five years for all others. | C5, S5 | Art. 26(2): the period depends on the risk “and shall not in any case exceed: (a) for higher risk customers to which measures under Section 4 of this Chapter apply, 1 year; (b) for all other customers, 5 years” | ok | "At least every" is read from "shall not exceed". Same wording as film 03, row C7. |
| 13 | It is also reviewed when the customer's circumstances change or the firm becomes aware of a relevant fact. | C5, S5 | Art. 26(3)(a) and (c): “a change in the relevant circumstances of a customer”; “they become aware of a relevant fact which pertains to the customer” | ok | Point (b), the legal duty to contact the customer, is left out. |
| 14 | The firm must at all times be able to demonstrate to its supervisors that the measures it takes are appropriate to the risks it has identified. | C6, S6 | Art. 20(4): “shall at all times be able to demonstrate to their supervisors that the measures taken are appropriate in view of the risks of money laundering and terrorist financing that have been identified” | ok | |
| 15 | Three ways it goes wrong: a profile nobody updates, alerts closed with no recorded reason, and a queue nobody works. | C7, chips | Judgement, contrasts with Art. 26(2) and Art. 20(4) | ok, judgement | "Three ways", no frequency claim. |
| 16 | Member States must ensure that fines are imposed for serious, repeated or systematic breaches of the customer due diligence rules, which include ongoing monitoring. | C7 | AMLD6 Art. 55(1)(b): “pecuniary sanctions are imposed ... for serious, repeated or systematic breaches ... of the requirements laid down in ... Chapter III (Customer due diligence)”; Art. 26 sits in Chapter III | ok | "Fines" for "pecuniary sanctions" as in film 05, row 20. |
| 17 | Does it fit what you know? Look, decide, record. / `Does it fit? Look. Decide. Record.` | C8, S8 | Summary of rows 3 to 14 | ok, slogan | |
| 18 | The AMLR, Regulation (EU) 2024/1624, applies from 10 July 2027. | C8, footer | AMLR Art. 90: “It shall apply from 10 July 2027” (10 July 2029 for the entities in Art. 3(3)(n) and (o)) | ok | |
| 19 | Customer M · small shop · transfers from several countries | S1 canvas | Invented | ok, fictional | No amount appears and none is a threshold. |

## Open points for the independent check and the owner

1. Row 7: is "another entity in its group" an acceptable shortening of the group sentence in Art. 26(1)?
2. Row 8: the second sentence of Art. 69(2), first subparagraph names the risks affecting the Member State; the caption leaves them out. Acceptable?
3. Rows 5, 6, 11: "alert", "rules" and "close with a recorded reason" are teaching vocabulary. Is the wording clear enough that they are not read as legal terms?
4. The AMLA guidelines on ongoing monitoring (Art. 26(5), due 10 July 2026) are not mentioned because their status is not in this repo. Add a line once someone confirms it from the AMLA site.
5. Caption C4 is long (about 90 words). The checker or the owner may prefer to trim it before the build.
6. Owner: approve, change or stop this script in `academy/films/SIGNOFF.md` before anything is built.
