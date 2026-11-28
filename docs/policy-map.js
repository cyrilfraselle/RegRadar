/* RegRadar: policy mapper engine (docs/policy-map.js), window.PolicyMap or require().

   Reads a firm's policy text and, for each obligation in the register, finds
   the passage that most likely answers it. No AI model and no network: a
   BM25 ranking over the policy's paragraphs, queried with each obligation's
   own words (what it requires, its sub-requirements, its topic), using the
   same tokenizer and stemmer as Ask the law (docs/ai.js). The result is a
   SUGGESTION with its evidence (the policy sentence and the matched terms);
   a person accepts or rejects it. An optional AI check (the viewer's own key,
   set up in Ask the law) can explain a match; its quote is verified against
   the passage before it is shown.

   Levels: 'covered' (most of the obligation's distinctive terms are in one
   passage), 'partial' (some are), 'missing' (no passage carries them).
   Thresholds are fixed and documented below so the result is reproducible. */
(function (root, factory) {
  var api = factory(root && root.RegAI ? root.RegAI : (typeof require === 'function' ? require('./ai.js') : null));
  if (typeof module === 'object' && module.exports) module.exports = api; else root.PolicyMap = api;
})(typeof self !== 'undefined' ? self : this, function (AI) {
  'use strict';
  var THRESHOLDS = { covered: 0.42, partial: 0.24 };
  var K1 = 1.2, B = 0.75, TOP_TERMS = 14;

  /* Abbreviations are spelled out on both sides, so 'CDD' meets 'customer due diligence'. */
  var ABBR = [[/\bCDD\b/g, 'customer due diligence'], [/\bEDD\b/g, 'enhanced due diligence'], [/\bSDD\b/g, 'simplified due diligence'],
    [/\bPEPs?\b/g, 'politically exposed person'], [/\bFIUs?\b/g, 'financial intelligence unit'], [/\bUBOs?\b/g, 'beneficial owner'],
    [/\bML\/TF\b/g, 'money laundering terrorist financing'], [/\bAML\/CFT\b/g, 'anti-money laundering terrorist financing'],
    [/\bSTRs?\b|\bSARs?\b/g, 'suspicious transaction report'], [/\bCTIF-CFI\b/g, 'financial intelligence unit']];
  var EXTRA_STOP = {};
  ('must make sure take firm firms itself mean means own any every whenever where also only before after other same such ' +
   'apply applies applied require required requirement need needs your you their them they this that these those with without').split(' ').forEach(function (w) { EXTRA_STOP[w] = 1; });
  function expand(s) { s = String(s || ''); ABBR.forEach(function (a) { s = s.replace(a[0], a[1]); }); return s; }
  function tok(s) {
    var t = AI ? AI.tokenize(expand(s)) : expand(s).toLowerCase().match(/[a-z0-9]{3,}/g) || [];
    return t.filter(function (w) { return !EXTRA_STOP[w] && w.length > 2 && !/^\d+$/.test(w); });
  }

  /* Paragraphs: blank-line blocks; very long blocks are cut at sentence ends. */
  function splitParas(text) {
    var blocks = String(text || '').replace(/\r\n?/g, '\n').split(/\n\s*\n/), out = [];
    blocks.forEach(function (b) {
      b = b.trim(); if (b.length < 30) return;
      var lines = b.split('\n'), head = '';
      if (lines.length > 1 && lines[0].length < 90 && !/[.;:]$/.test(lines[0].trim())) { head = lines[0].trim(); b = lines.slice(1).join(' ').trim(); }
      b = b.replace(/\s*\n\s*/g, ' ');
      if (b.length <= 900) { out.push({ head: head, text: b }); return; }
      var sents = b.match(/[^.!?]+[.!?]+(\s|$)/g) || [b], cur = '';
      sents.forEach(function (s) { if ((cur + s).length > 600 && cur) { out.push({ head: head, text: cur.trim() }); cur = ''; } cur += s; });
      if (cur.trim()) out.push({ head: head, text: cur.trim() });
    });
    return out.map(function (p, i) { p.id = 'P' + (i + 1); return p; });
  }

  function queryTerms(ob) {
    var parts = [ob.what, ob.what, (ob.sub_requirements || []).join('. '), ob.topic, ob.topic];
    var tf = {};
    tok(parts.join('. ')).forEach(function (t) { tf[t] = (tf[t] || 0) + 1; });
    return tf;
  }

  function buildIndex(paras) {
    var df = {}, total = 0;
    paras.forEach(function (p) {
      var toks = tok((p.head ? p.head + '. ' : '') + p.text), tf = {};
      toks.forEach(function (t) { tf[t] = (tf[t] || 0) + 1; });
      p._tf = tf; p._len = toks.length || 1; total += p._len;
      Object.keys(tf).forEach(function (t) { df[t] = (df[t] || 0) + 1; });
    });
    var N = paras.length;
    return { paras: paras, N: N, avg: N ? total / N : 1,
      idf: function (t) { var n = df[t] || 0; return Math.log(1 + (N - n + 0.5) / (n + 0.5)); } };
  }

  /* How distinctive a term is among the obligations themselves ('politically' marks the PEP
     duty, 'customer' marks nothing): computed over the register, not over the policy, so a
     term the policy never uses still counts as missing evidence. */
  function oblIdf(obligations) {
    var df = {}, N = obligations.length || 1;
    obligations.forEach(function (o) { var seen = {}; Object.keys(queryTerms(o)).forEach(function (t) { if (!seen[t]) { seen[t] = 1; df[t] = (df[t] || 0) + 1; } }); });
    return function (t) { return Math.log(1 + N / (df[t] || 1)); };
  }
  function matchOne(ix, ob, oidf) {
    var q = queryTerms(ob), terms = Object.keys(q);
    var ranked = terms.map(function (t) { return { t: t, w: oidf(t) * Math.min(q[t], 3) }; }).sort(function (a, b) { return b.w - a.w; }).slice(0, TOP_TERMS);
    var denom = ranked.reduce(function (s, x) { return s + x.w; }, 0) || 1;
    var best = null;
    ix.paras.forEach(function (p) {
      var s = 0;
      terms.forEach(function (t) {
        var f = p._tf[t]; if (!f) return;
        s += ix.idf(t) * (f * (K1 + 1)) / (f + K1 * (1 - B + B * p._len / ix.avg)) * Math.min(q[t], 3);
      });
      if (!best || s > best.score) best = { para: p, score: s };
    });
    if (!best || best.score <= 0) return { id: ob.id, level: 'missing', coverage: 0, para: null, matched: [], missingTerms: ranked.map(function (x) { return x.t; }) };
    var hit = ranked.filter(function (x) { return best.para._tf[x.t]; });
    var cov = hit.reduce(function (s, x) { return s + x.w; }, 0) / denom;
    var level = cov >= THRESHOLDS.covered ? 'covered' : cov >= THRESHOLDS.partial ? 'partial' : 'missing';
    // 'covered' needs at least one of the 3 terms that mark THIS obligation among all others
    // (e.g. 'family' for Art. 46): sharing the PEP vocabulary of Art. 42 is not enough.
    var key = terms.slice().sort(function (a, b) { return oidf(b) - oidf(a) || q[b] - q[a]; }).slice(0, 3);
    var keyHit = key.some(function (t) { return best.para._tf[t]; });
    if (level === 'covered' && !keyHit) level = 'partial';
    return { id: ob.id, level: level, keyTerms: key, keyHit: keyHit, coverage: Math.round(cov * 100) / 100, score: Math.round(best.score * 10) / 10,
      para: level === 'missing' ? null : best.para.id, candidate: best.para.id,
      matched: hit.map(function (x) { return x.t; }), missingTerms: ranked.filter(function (x) { return !best.para._tf[x.t]; }).map(function (x) { return x.t; }) };
  }

  /* Map a policy against obligations. Returns { paras, results, summary }. */
  function map(text, obligations) {
    var paras = splitParas(text), ix = buildIndex(paras);
    var oidf = oblIdf(obligations || []);
    var results = (obligations || []).map(function (o) { return matchOne(ix, o, oidf); });
    var summary = { covered: 0, partial: 0, missing: 0 };
    results.forEach(function (r) { summary[r.level]++; });
    paras.forEach(function (p) { delete p._tf; delete p._len; });
    return { paras: paras, results: results, summary: summary, thresholds: THRESHOLDS };
  }

  /* Highlight the matched terms inside a passage (returns [{t, hit}] segments). */
  function segments(text, matched) {
    var set = {}; (matched || []).forEach(function (t) { set[t] = 1; });
    return String(text).split(/(\s+)/).map(function (w) {
      var core = tok(w)[0];
      return { t: w, hit: !!(core && set[core]) };
    });
  }

  /* Optional AI check: prompt + verification that the quoted words are in the passage. */
  function aiPrompt(ob, para) {
    return {
      system: 'You check whether a passage of a firm\'s AML policy meets one legal obligation. Use only the two texts given. Reply in exactly three lines:\nVERDICT: covers | partly | does not\nQUOTE: the exact words from the POLICY passage that support the verdict (copy them character for character, or "none")\nWHY: one plain sentence, no more than 30 words, naming what is missing if anything.',
      user: 'OBLIGATION (' + ob.legal_basis + '): ' + ob.what + (ob.sub_requirements && ob.sub_requirements.length ? '\nSub-requirements: ' + ob.sub_requirements.join('; ') : '') + '\n\nPOLICY passage:\n' + para.text
    };
  }
  function norm(s) { return String(s || '').toLowerCase().replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, ' ').trim(); }
  function parseAi(answer, para) {
    var v = /VERDICT:\s*(covers|partly|does not)/i.exec(answer || ''), q = /QUOTE:\s*(.+)/i.exec(answer || ''), w = /WHY:\s*(.+)/i.exec(answer || '');
    var quote = q ? q[1].trim().replace(/^["“]|["”]$/g, '') : '';
    var ok = !quote || /^none$/i.test(quote) || norm(para.text).indexOf(norm(quote)) >= 0;
    return { verdict: v ? v[1].toLowerCase() : 'unclear', quote: /^none$/i.test(quote) ? '' : quote, why: w ? w[1].trim() : '', quoteVerified: ok };
  }

  return { THRESHOLDS: THRESHOLDS, splitParas: splitParas, map: map, segments: segments, aiPrompt: aiPrompt, parseAi: parseAi };
});
