# Strategy log

Dated notes from strategy conversations between the owner and the assistant.
Newest first. Each entry: context, what we decided, what we deferred, next.

## 2026-10-16 (later): answers to the four strategy questions

1. First buyer: a team; MLRO and managers dispatch work and need a clear
   overview (dispatch, workload, status per person).
2. Wedge confirmed: horizon scanning + obligation register + evidence.
   Owner asked for next-level features: ten proposed in ROADMAP.md.
3. Build a fully working prototype free until the first contract, then
   upgrade; see decisions/002-free-prototype-stack.md.
4. Tickets: own board plus two-way link to Jira-class tools; everything
   configurable by the team. Connection map in CONNECTIONS.md.
5. Weekly strategy brief on Fridays (routine created).

Next: data spine (F1) designed for a Postgres adapter, Home/Jarvis, work
board with dispatch and workload view, horizon calendar, import wizards.

## 2026-10-16: the "replace the stack" vision

Context: after the first eight modules and the autonomous build loop, the owner
set the ambition: replace the whole tool set a compliance team uses (Excel,
GRC suites, ticketing, wikis, horizon scanning), feel like "Jarvis for
compliance teams" (a daily briefing and outstanding dashboards), include
Kanban and ticketing built for compliance work, and connect natively to the
tools and databases of banks and fintechs.

Decided: capture it in VISION.md and ROADMAP.md; make the shared entity graph
(F1) the first foundation; build Home/Jarvis v1, a work board, a horizon
calendar and import wizards in Phase 1.

Deferred (owner): first buyer and size, backend and hosting, first connectors.

## 2026-11-14: scraper v2 (max/scraper-v2)
Audit in strategy/scraper-audit.md. New registry-driven source engine (collect_sources.py, regwatch_sources/) writing docs/data/sources/: CELLAR instead of EUR-Lex RSS (robots.txt), AMLA tracker and consultations with deadlines, NBB AML guidance corpus with page and paragraph locators, proposal stubs, coverage check, story-clustered feed. Legacy RegWatch untouched except the seen.json eviction fix.
- 2026-11-14 (MAX): Topic view `docs/topics.html`: 10 themes, 40 subtopics, 114 verbatim AMLR/TFR extracts checked by `tests/topics.test.mjs`; AMLA mandates quoted; NBB/EBA/FATF layers marked not collected yet; controls with gap markers; deterministic highlights; AI summariser hook (no AI code).
- 2026-11-14 (MAX): RegWatch v2 (max/regwatch-v2): legacy pipeline drops EUR-Lex RSS and the 18 Google News searches (robots.txt) and checks robots.txt before each remaining source; `docs/regwatch.html` rebuilt on the source engine feed (story cards, primary first, news collapsed), deadlines strip with .ics export, filters by authority/topic/type/status/jurisdiction, topic tags linked to the Topics view, legacy archive as fallback.
- 2026-11-14 ACADEMY (academy/path-v2): Academy rebuilt as one AMLR programme page in three levels; new topic 'Who is covered' (Art. 2, 3, 70(2)); practice rooms folded into the path; evidence as last step; programme summary from data; rr-ui.css. Needs legal fact-check.

- 2026-11-14 (academy/films-02-04): films 02 to 04 built on a shared data-driven engine (docs/academy-film-engine.js); gate step 6 automated by tests/films.test.mjs; films registered in docs/data/academy/films.json. Needs legal fact-check.
- 2026-11-14 MAX (max/obligations-bulk): bulk extraction started: extract_obligations_draft.py, docs/data/obligations-draft.json (AMLR 330, TFR 58, AMLD6 29 draft units, not reviewed), review queue, tests/obligations_draft.test.py, strategy/obligations-bulk.md. Verified register untouched. Needs legal fact-check.
- 2026-11-22 (digest): recorded owner replies of 21 Nov (D1=A film 05 script, D2=A Cases next) in strategy/decisions-log.md.
- 2026-11-16 MAX (max/amlr-chapter2): 9 verified AMLR Chapter II obligations added (Arts 8 to 14, 16, 18: internal policies, business-wide risk assessment, compliance functions, training, integrity, whistleblowing, group, outsourcing); register now 21. Verbatim excerpts checked by build_obligations.py. Needs legal fact-check.
- 2026-11-17 ACADEMY (academy/governance): topic 'Governance' (Arts 9 to 13) built: explainer, 4 questions, Spot it (Who does what?), Decide, 5 verbatim law excerpts; removed from coming soon; content 1.2.0. Film script not started. Needs legal fact-check.
- 2026-11-19 ACADEMY (academy/film-05-str-script): film 05 "Report, do not tell" script, storyboard and 23-row claim ledger for the reporting-suspicions topic (`academy/films/suspicious-transaction-reports.script.md`); quotes checked verbatim by script; independent check and owner approval pending, nothing built. Slice (b) paused: open PR #48 changes the same academy data files. Needs legal fact-check.
- 2026-11-18 MAX (max/gap-view): Gap assessment page `docs/gaps.html`: coverage map by topic (covered and tested, covered untested, partly, not covered, not applicable; configurable definition), list, dated snapshots with compare, real .xlsx export written in the browser, print. No legal text added. Menu entry left to SYSTEM.
- 2026-11-20 MAX (max/migrate-impact): Change impact assessments moved onto the data layer (docs/impact-store.js): one reg_change record per assessment, one-time idempotent import of 'regradar-impact' (old key kept as backup), page falls back to the old key if the spine cannot open; bridge no longer mirrors impact; 4 new tests (spine 38/38). Register growth skipped: Chapter II is in open PR #45 on the same files.
- 2026-11-23 (OWNER): decisions D1 A (Chapter V next), D2 A, D3 A recorded; PRs #60 #59 #56 #52 #49 #44 merged; Kanban register page started.
- 2026-11-28 MAX (max/spine-postgres): Data spine runs on a real Postgres engine: scripts/spine-db.mjs (server-side Postgres adapter, same 5-method interface as rr-core.js; local PGlite CLI for a demo database) and tests/spine-db.test.mjs (10/10: schema idempotent, CF Bank demo round-trips with hash chain intact, writes persist, RLS isolates two organisations, event log append-only, no deletes for the app role). Fixed a schema bug found by the test: RLS now fails closed (NULLIF) when no organisation is set instead of erroring. Not hosted (owner decision, decisions/002). Follow-up for the owner: add the test to .github/workflows/smoke.yml (agents may not edit .github/).
- 2026-11-28 MAX (max/regwatch-relevance): RegWatch relevance fixes from the owner's review: undated reference pages (NBB AML guidance snapshots, incl. 'Brexit') no longer appear as new on the day we first read them, only when they change; undated items never rank as fresh; CFSP military/diplomatic acts are no longer tagged sanctions (topic-scoped sources re-tagged at feed build); sanctions-list acts rank below AML texts. Offline rebuild: top 20 now AMLA/EU AML texts instead of 20 CFSP acts. Test added.
- 2026-11-28 MAX (max/country-risk-floor): Country risk legal floor: a country on the EU high-risk third-country list is rated at least High (AMLR Art. 29(4) requires EDD); before, the default model rated Vanuatu Low (3.45) and Monaco, Trinidad & Tobago, BVI Medium. Shown in the drawer and the Excel export. Lists themselves are stale (FATF Oct 2026 plenary not applied; owner to confirm against the official FATF page, which blocks automated fetches).
- 2026-11-28 ACADEMY (academy/simplify-rooms): owner asked to remove the Desk and the Laundromat. Pages retired (redirect stubs to academy.html); practice rooms now Ownership, The Queue (triage.html), Night Shift (shift.html), The Casefile (casefile.html), plus the workstation capstone; TM and STR topics point to The Queue and The Casefile; dead 'Filing' and 'Inspection' locked tabs removed. The workstation still embeds its own Desk and Laundromat windows (pending the owner's decision on simplifying it). academy/verify.mjs ok.
- 2026-11-28 MAX (max/country-lists): Country risk reworked around the lists (owner request): docs/data/country-lists.json says for each list what it tells you, what you must do, its legal basis (verbatim AMLR, checked by tests/country-lists.test.mjs) and the minimum rating it sets; groups Binding / Expected / Context / Off. Floors replace ad-hoc rules: EU high-risk list and FATF black list => at least High (fixed); FATF grey and EU tax Annex I => Medium (firm's choice). Unsourced sanctions and secrecy estimates are off by default (weights 0, rule off). Drawer shows 'Lists that apply'. Known gap: per-country sanctions regimes (EU Sanctions Map) not in the data yet; e.g. Cuba now Low because its rating came from the unsourced estimate.
- 2026-11-28 ACADEMY (academy/film-browser-voice): films 02-04 get a 'Voice on' button: the browser's speech synthesis reads the signed-off captions (no new words), the picture waits for the end of each sentence, with a time cap so a silent browser cannot freeze the film; novelty macOS voices excluded; 'Sound' renamed 'Effects'. Film 01 has its own player (not yet). Studio voice only once the films are final (owner, 28 Nov).
- 2026-11-28 ACADEMY (academy/voice-guard): film voice can no longer speak where the viewer is not looking: stops when the Academy changes step (embedded frame), when the tab is hidden, when the player scrolls out of view, when the page hides, or when the player is removed; an utterance that starts while paused is cancelled.
- 2026-11-28 SYSTEM (system/max-navigation): Max reads as one tool: the top bar 'Max' opens its home (Briefing, with cards for the five areas); every Max page gets a sticky area bar (Overview, Comply, Assess, Act, Ask) with the current tool marked, a compact header with a breadcrumb instead of the identical dark hero; Register title follows Obligations/Controls; Calendar moved under Max Overview; site-nav cache version bumped. Also fixed two regressions from today's merges found by the smoke test: workstation error after the Desk retirement, unlabeled fixed-floor checkboxes on country risk.
- 2026-11-28 MAX (max/policy-map): 'Map a policy' (docs/policy-map.html, engine docs/policy-map.js): paste an AML policy, each of the 21 register obligations gets the passage that answers it (covered / partly / not found), the policy sentence next to the law excerpt with matched words highlighted, accept/reject per link, CSV export; no key needed (BM25 over the policy, terms weighted by how distinctive they are among obligations, abbreviations spelled out, key-term rule so PEP family members are not 'covered' by the PEP section); optional 'Check with AI' with the Ask-the-law key, quote verified against the passage. Fictional CF Bank sample policy. tests/policy-map.test.mjs 8/8. Landing: new 'AI that shows its work' section (per tool: what the AI does, live / in progress / planned) and country risk copy updated; Max CTAs open home.html.
- 2026-11-28 MAX (max/library): Library (docs/library.html, docs/library-data.js): one searchable page of AML/CFT documents, built in the browser from what the RegWatch engine collects daily (entries.json: AMLA, EBA, NBB, EUR-Lex...) plus a curated seed with checked links (docs/data/library-seed.json: AMLR, AMLD6, TFR, EU high-risk list with its amendments, EBA risk factors/remote onboarding/travel rule/restrictive measures guidelines, FATF Recommendations and lists, Wolfsberg CBDDQ and principles, EU Sanctions Map, FSMA AML circulars, CTIF-CFI). Sorted by the 10 themes and 40 sub-themes of topics.json (plus keyword placement), weight labels (binding / supervisory expectation / international standard / industry practice / draft / information), versions (publisher-site changes seen by RegWatch, corrigenda attached to their act, curated editions), links only (no copies; reuse note per publisher). Top menu entry 'Library'. tests/library.test.mjs 7/7, smoke clean.
