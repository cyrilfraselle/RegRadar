/* RegRadar Library data (docs/library-data.js), window.LibraryData or require().

   One searchable list of every compliance document RegRadar knows:
   - what the RegWatch engine collects every day (docs/data/sources/entries.json:
     AMLA, EBA, NBB, FSMA, EUR-Lex, Commission...), with the dates each page was
     seen to change, so versions build up automatically;
   - a hand-curated seed of reference texts the engine cannot crawl (FATF,
     Wolfsberg, key EBA guidelines, EU acts), docs/data/library-seed.json.
   Sorted into the themes and sub-themes of docs/data/topics.json.
   Links and short facts only: the Library does not copy documents. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api; else root.LibraryData = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // RegWatch topic tags -> [theme, sub-theme] of docs/data/topics.json
  var TAGMAP = {
    'cdd': ['cdd'], 'cdd-natural-person': ['cdd', 'cdd-natural'], 'cdd-legal-entity': ['cdd', 'cdd-legal'],
    'pep': ['pep', 'pep-measures'], 'beneficial-ownership': ['bo'], 'simplified-edd': ['cdd', 'cdd-edd'],
    'ongoing-monitoring': ['cdd', 'cdd-monitoring'], 'reporting-str': ['str', 'str-report'], 'record-keeping': ['rec', 'rec-retention'],
    'governance-risk-assessment': ['gov'], 'sanctions': ['sanctions', 'sanc-screening'], 'crypto-assets': ['crypto', 'crypto-cdd'],
    'transfers-of-funds': ['crypto', 'tfr-funds'], 'high-risk-countries': ['third', 'third-lists'], 'training': ['train'],
    'outsourcing-reliance': ['cdd', 'cdd-reliance'], 'payments-emoney': ['pay']
  };
  var EXTRA_THEMES = [
    { id: 'pay', title: 'Payments and e-money', children: [] },
    { id: 'gen', title: 'General, other acts and supervision', children: [] }
  ];
  var KIND = { legislation: 'Legislation', rts_its_draft: 'Technical standard', consultation: 'Consultation', guideline: 'Guidance',
    faq: 'Q&A', enforcement: 'Enforcement decision', supervisory_communication: 'News and communications' };
  var WEIGHT_OF_TYPE = { legislation: 'binding', rts_its_draft: 'draft', consultation: 'draft', guideline: 'supervisory expectation',
    faq: 'supervisory expectation', enforcement: 'information', supervisory_communication: 'information' };
  var WEIGHTS = [
    { id: 'binding', label: 'Binding', note: 'Law: you must comply.' },
    { id: 'supervisory expectation', label: 'Supervisory expectation', note: 'Guidelines and Q&As: supervisors expect you to follow them or explain.' },
    { id: 'international standard', label: 'International standard', note: 'FATF: the benchmark behind EU law; not binding on firms directly.' },
    { id: 'industry practice', label: 'Industry practice', note: 'Wolfsberg and similar: market practice, not law.' },
    { id: 'draft', label: 'Draft or consultation', note: 'Not final: may change.' },
    { id: 'information', label: 'Information', note: 'News, communications and decisions.' }
  ];
  var RANK = {}; WEIGHTS.forEach(function (w, i) { RANK[w.id] = i; });

  function day(s) { return (s || '').slice(0, 10); }

  // Same rule as the RegWatch feed: an Official Journal act is a sanctions act only if its
  // title says so (CFSP military or diplomatic decisions are not sanctions).
  var SANCTIONS_TITLE = /restrictive measures|sanction|asset freez|freezing of (funds|assets)/i;
  function isNoise(e) { return /eurlex-cellar-ojl-recent/.test(e.source || '') && (e.topics || []).indexOf('sanctions') >= 0 && !SANCTIONS_TITLE.test(e.title || '') && (e.topics || []).length === 1; }
  function fromEntry(e) {
    var th = {}, sub = {};
    (e.topics || []).forEach(function (t) { var m = TAGMAP[t]; if (!m) return; th[m[0]] = 1; if (m[1]) sub[m[1]] = 1; });
    if (!Object.keys(th).length) th.gen = 1;
    var changes = (e.history || []).filter(function (h) { return h.change === 'changed'; }).map(function (h) { return { label: 'Changed on the publisher\'s site', date: day(h.at), url: e.url }; });
    var versions = [{ label: e.date ? 'Published' : 'First seen by RegWatch', date: day(e.date || e.first_seen), url: e.url }].concat(changes.reverse());
    return { id: e.id, title: e.title, publisher: e.authority === 'EU Publications Office (EUR-Lex data)' ? 'EU (Official Journal)' : e.authority,
      kind: KIND[e.type] || 'Document', weight: WEIGHT_OF_TYPE[e.type] || 'information', status: e.status || '',
      date: day(e.date || ''), dateMissing: !e.date, themes: Object.keys(th), subtopics: Object.keys(sub), what: '',
      url: e.url, versions: versions, reuse: '', origin: 'RegWatch (collected ' + day(e.first_seen) + ')', withdrawn: e.change === 'withdrawn' };
  }

  function fromSeed(d) {
    var v = (d.versions || []).slice().sort(function (a, b) { return (b.date || '').localeCompare(a.date || ''); });
    var themes = (d.topics || []).length ? d.topics.slice() : ['gen'];
    return { id: d.id, title: d.title, publisher: d.publisher, kind: d.kind.charAt(0).toUpperCase() + d.kind.slice(1), weight: d.weight,
      status: d.status || '', date: (v[0] && v[0].date) || '', dateMissing: !(v[0] && v[0].date), themes: themes, subtopics: d.subtopics || [],
      what: d.what || '', url: (v[0] || {}).url || '', versions: v, reuse: d.reuse || '', read: d.read || '', related: d.related || '', origin: 'Curated' };
  }

  /* Sub-themes from the keywords of docs/data/topics.json, matched in the title. Generic
     keywords that would misfile documents ('update', 'policy', 'group'...) are skipped. */
  var GENERIC = {}; ('update refresh policy procedure approval control group register records screening large complex pattern individual address company corporate indirect delete archive hold disclosure licensed agents distributors training retention correspondent respondent payer payee unusual anonymous crypto onboarding').split(' ').forEach(function (w) { GENERIC[w] = 1; });
  function keywordIndex(topics) {
    var out = [];
    ((topics && topics.topics) || []).forEach(function (t) { (t.children || []).forEach(function (c) {
      (c.keywords || []).forEach(function (k) { if (GENERIC[k.toLowerCase()]) return; out.push({ re: new RegExp('(^|[^a-z0-9])' + k.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^a-z0-9])'), theme: t.id, sub: c.id }); });
    }); });
    return out;
  }
  function classify(d, kw) {
    var t = d.title.toLowerCase(), add = false;
    kw.forEach(function (k) { if (!k.re.test(t)) return; if (d.themes.indexOf(k.theme) < 0) { d.themes.push(k.theme); add = true; } if (d.subtopics.indexOf(k.sub) < 0) d.subtopics.push(k.sub); });
    if (add && d.themes.length > 1) d.themes = d.themes.filter(function (x) { return x !== 'gen'; });
  }

  /* Build the library. sources = { entries, seed, topics }. */
  function build(src) {
    var entries = ((src.entries && src.entries.entries) || []);
    if (!Array.isArray(entries)) entries = Object.keys(entries).map(function (k) { return entries[k]; });
    var docs = (src.seed && src.seed.documents || []).map(fromSeed);
    var seen = {}; docs.forEach(function (d) { seen[d.url] = 1; });
    // A corrigendum of an act we list (title ends '(32024R1624R(03))') becomes a version of that act.
    var byCelex = {}; docs.forEach(function (d) { var m = /celex=(\w+)/.exec(d.read || ''); if (m) byCelex[m[1]] = d; });
    entries.forEach(function (e) {
      if (!e.in_scope || e.change === 'withdrawn' || seen[e.url] || isNoise(e)) return;
      seen[e.url] = 1;
      var c = /\((3\d{4}[RL]\d{4})R\(\d+\)\)/.exec(e.title || '');
      if (c && byCelex[c[1]]) { byCelex[c[1]].versions.push({ label: 'Corrigendum ' + /R\((\d+)\)\)/.exec(e.title)[1], date: day(e.date || e.first_seen), url: e.url }); return; }
      docs.push(fromEntry(e));
    });
    docs.forEach(function (d) { d.versions.sort(function (a, b) { return (b.date || '').localeCompare(a.date || ''); }); });
    var kw = keywordIndex(src.topics); docs.forEach(function (d) { classify(d, kw); });
    // sanctions-list acts are binding but numerous: list them after the other binding texts
    // curated reference texts first, corrigenda last, within each weight
    var low = function (d) { return d.origin === 'Curated' ? 0 : /^Corrigendum/.test(d.title) ? 2 : 1; };
    var sl = function (d) { return d.themes.length === 1 && d.themes[0] === 'sanctions' && d.origin !== 'Curated' ? 1 : 0; };
    docs.sort(function (a, b) { return (RANK[a.weight] - RANK[b.weight]) || (low(a) - low(b)) || (sl(a) - sl(b)) || (b.date || '').localeCompare(a.date || ''); });
    var themes = ((src.topics && src.topics.topics) || []).map(function (t) { return { id: t.id, title: t.title, children: (t.children || []).map(function (c) { return { id: c.id, title: c.title }; }) }; }).concat(EXTRA_THEMES);
    return { docs: docs, themes: themes, weights: WEIGHTS };
  }

  function words(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').split(/[^a-z0-9]+/).filter(Boolean); }
  /* Filter: q (all words must appear), theme, sub, publisher, weight, hideNews. */
  function filter(lib, f) {
    var q = words(f.q), labels = {};
    var clean = function (x) { return String(x).replace(/\s*\([^)]*\)/g, ''); };   // '(context, outside AMLR)' must not match 'AMLR'
    lib.themes.forEach(function (t) { labels[t.id] = clean(t.title); t.children.forEach(function (c) { labels[c.id] = clean(c.title); }); });
    return lib.docs.filter(function (d) {
      if (f.theme && d.themes.indexOf(f.theme) < 0) return false;
      if (f.sub && d.subtopics.indexOf(f.sub) < 0) return false;
      if (f.publisher && d.publisher !== f.publisher) return false;
      if (f.weight && d.weight !== f.weight) return false;
      if (f.hideNews && d.kind === 'News and communications') return false;
      if (!q.length) return true;
      var hay = words([d.title, d.publisher, d.kind, d.what, d.status].concat(d.themes.map(function (t) { return labels[t]; }), d.subtopics.map(function (t) { return labels[t]; })).join(' ')).join(' ');
      return q.every(function (w) { return hay.indexOf(w) >= 0; });
    });
  }

  /* Guidance related to one obligation: documents filed under a sub-theme of topics.json that
     lists the obligation (strong), else documents of the obligation's theme (weaker). Only AML
     publishers and curated texts; no news, no sanctions-list acts. */
  var AML_PUBLISHERS = { 'AMLA': 1, 'EBA': 1, 'NBB': 1, 'FSMA': 1, 'FATF': 1, 'Wolfsberg Group': 1, 'CTIF-CFI': 1, 'European Commission (DG FISMA)': 1 };
  var THEME_OF_TOPIC = { 'Governance': 'gov', 'CDD': 'cdd', 'UBO': 'bo', 'Transaction Monitoring': 'cdd', 'EDD': 'cdd', 'PEP': 'pep', 'STR/SAR': 'str', 'Training': 'train' };
  function related(lib, topics, ob, n) {
    if (typeof ob === 'string') ob = { id: ob };
    var subs = [], themes = [];
    ((topics && topics.topics) || []).forEach(function (t) { (t.children || []).forEach(function (c) {
      if ((c.obligations || []).indexOf(ob.id) >= 0) { subs.push(c.id); if (themes.indexOf(t.id) < 0) themes.push(t.id); }
    }); });
    if (THEME_OF_TOPIC[ob.topic] && themes.indexOf(THEME_OF_TOPIC[ob.topic]) < 0) themes.push(THEME_OF_TOPIC[ob.topic]);
    if (!subs.length && !themes.length) return [];
    var own = THEME_OF_TOPIC[ob.topic] || '', obWords = {};
    words((ob.what || '') + ' ' + (ob.sub_requirements || []).join(' ')).forEach(function (w) { if (w.length >= 7) obWords[w.slice(0, 7)] = 1; });   // 7-letter stems: 'outsource' meets 'outsourcing'
    var scored = lib.docs.filter(function (d) {
      if (d.kind === 'News and communications') return false;
      if (d.origin !== 'Curated' && !AML_PUBLISHERS[d.publisher]) return false;
      if (d.themes.length === 1 && d.themes[0] === 'sanctions' && themes.indexOf('sanctions') < 0) return false;
      return true;
    }).map(function (d) {
      var s = d.subtopics.some(function (x) { return subs.indexOf(x) >= 0; }) ? 2 : (d.themes.some(function (x) { return themes.indexOf(x) >= 0; }) ? 1 : 0);
      if (s && own && d.themes.indexOf(own) >= 0) s += 1;                 // filed under the obligation's own theme
      var shared = words(d.title).filter(function (w) { return w.length >= 7 && obWords[w.slice(0, 7)]; }).length;   // e.g. 'outsourcing'
      if (s) s += Math.min(1.5, shared * 0.75); else if (shared >= 1) s = 1 + Math.min(1.5, shared * 0.75);   // same subject in the title, other theme
      return { d: d, s: s };
    }).filter(function (x) { return x.s > 0; });
    scored.sort(function (a, b) { return (b.s - a.s) || (RANK[a.d.weight] - RANK[b.d.weight]) || ((a.d.origin === 'Curated' ? 0 : 1) - (b.d.origin === 'Curated' ? 0 : 1)); });
    return scored.slice(0, n || 4).map(function (x) { return x.d; });
  }

  return { build: build, filter: filter, related: related, WEIGHTS: WEIGHTS, TAGMAP: TAGMAP };
});
