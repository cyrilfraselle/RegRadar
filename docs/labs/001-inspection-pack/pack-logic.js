/* Lab 001: Inspection pack, the rules (pure, read-only, no DOM, never writes).
   Reads what the modules keep on this device: the shared data layer
   ('regradar-spine-entities' and '-links', docs/rr-core.js) first, and the
   retired module keys only when the data layer has nothing for that section.
   A section is "Evidenced" only when the records prove it; existing is not enough
   (F-036). Rules are defaults: configure for your firm. */
(function (root, factory) {
  var L = factory();
  if (typeof module === 'object' && module.exports) module.exports = L; else root.PackLogic = L;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var FREQ_DAYS = { Monthly: 30, Quarterly: 91, Annual: 365 };   // same defaults as control_frequency_days in docs/data/spine/config.json
  var TRAINING_DAYS = 365;

  function arr(x) { return Array.isArray(x) ? x : []; }
  function plural(n, one, many) { return n + ' ' + (n === 1 ? one : many); }
  function day(s) { var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(s || '')); return m ? Date.UTC(+m[1], +m[2] - 1, +m[3]) / 864e5 : null; }
  function addDays(iso, n) { return new Date((day(iso) + n) * 864e5).toISOString().slice(0, 10); }
  function parse(read, key) { try { var r = read(key); return r ? JSON.parse(r) : null; } catch (e) { return null; } }
  function rows(t) { return Array.isArray(t) ? t : t && typeof t === 'object' ? Object.keys(t).map(function (k) { return t[k]; }) : []; }

  /* The data layer as plain lists, or null when this device has none. */
  function spine(read) {
    var e = parse(read, 'regradar-spine-entities'), l = parse(read, 'regradar-spine-links');
    if (!e) return null;
    var ents = rows(e).filter(function (x) { return x && x.id && !x.archived; });
    var links = rows(l).filter(function (x) { return x && !x.ended_at; });
    return { ents: ents, links: links, of: function (type) { return ents.filter(function (x) { return x.type === type; }); } };
  }

  function ctlResult(list, today, freqDays) {
    // list items: { owner:boolean, freq:string, last:'YYYY-MM-DD'|'', result:string }
    if (!list.length) return { state: 'gap', detail: 'No own controls recorded.', gaps: ['No controls mapped to obligations'] };
    var noOwner = 0, never = 0, late = 0, bad = 0;
    list.forEach(function (c) {
      if (!c.owner) noOwner++;
      if (!c.last) { never++; return; }
      var d = freqDays[c.freq];
      if (d && day(addDays(c.last, d)) < day(today)) late++;
      if (c.result === 'failed' || c.result === 'needs_improvement') bad++;
    });
    var gaps = [];
    if (never) gaps.push(plural(never, 'control', 'controls') + ' never tested');
    if (noOwner) gaps.push(plural(noOwner, 'control', 'controls') + ' without an owner');
    if (late) gaps.push(plural(late, 'control test', 'control tests') + ' overdue for the control\'s own frequency');
    if (bad) gaps.push(plural(bad, 'control', 'controls') + ' whose latest test was not effective');
    if (gaps.length) return { state: 'gap', detail: plural(list.length, 'control', 'controls') + ': ' + gaps.join('; ') + '.', gaps: gaps };
    return { state: 'ok', detail: plural(list.length, 'control', 'controls') + ', each with an owner and a current, effective test.' };
  }

  var SECTIONS = [
    { id: 'bwra', name: 'Business-wide risk assessment', href: '../../risk-assessment.html', key: 'regradar-bwra', rule: 'Evidenced when approved by a named person.',
      read: function (d) { var s = d && d.signoff; if (!s) return null;
        if (s.approvedBy && s.approvedOn) return { state: 'ok', detail: 'Approved by ' + s.approvedBy + ' on ' + s.approvedOn + '.' };
        return { state: 'gap', detail: 'An assessment exists but is not approved.', gaps: ['BWRA never approved'] }; } },
    { id: 'cra', name: 'Customer risk assessments', href: '../../customer-risk.html', key: 'regradar-cra', rule: 'Evidenced when customers are assessed and none has an overdue review.',
      read: function (d, ctx) { var c = d && arr(d.customers); if (!c) return null;
        var od = c.filter(function (x) { var n = x && (x.next_review || x.nextReview); return n && String(n).slice(0, 10) < ctx.today; }).length;
        if (!c.length) return { state: 'gap', detail: 'No customers assessed.', gaps: ['No customer risk assessments recorded'] };
        return od ? { state: 'gap', detail: c.length + ' customers, ' + od + ' overdue.', gaps: [od + ' customer review' + (od > 1 ? 's' : '') + ' overdue'] } : { state: 'ok', detail: c.length + ' customers assessed, none overdue.' }; } },
    { id: 'pol', name: 'Policies and procedures', href: '../../policies.html', key: 'regradar-policies', rule: 'Evidenced when every policy has an approved version.',
      fromSpine: function (sp) {
        var pols = sp.of('policy').filter(function (p) { return p.status !== 'retired'; });
        if (!pols.length) return null;
        var no = pols.filter(function (p) {
          return !sp.links.some(function (l) { return l.type === 'version_of' && l.to === p.id && sp.ents.some(function (v) { return v.id === l.from && v.status === 'approved'; }); });
        }).length;
        return no ? { state: 'gap', detail: pols.length + ' policies, ' + no + ' without an approved version.', gaps: [no + ' polic' + (no > 1 ? 'ies' : 'y') + ' without an approved version'] } : { state: 'ok', detail: pols.length + ' policies, all with an approved version.' }; },
      read: function (d) { var p = d && arr(d.policies); if (!p) return null;
        var no = p.filter(function (x) { return !arr(x.versions).some(function (v) { return v.status === 'approved'; }); }).length;
        if (!p.length) return { state: 'gap', detail: 'No policies recorded.', gaps: ['No policies in the library'] };
        return no ? { state: 'gap', detail: p.length + ' policies, ' + no + ' without an approved version.', gaps: [no + ' polic' + (no > 1 ? 'ies' : 'y') + ' without an approved version'] } : { state: 'ok', detail: p.length + ' policies, all with an approved version.' }; } },
    { id: 'ctl', name: 'Controls and tests', href: '../../controls.html', key: 'regradar-controls-mine', rule: 'Evidenced when every control has an owner and a test within its own frequency whose latest result is effective.',
      fromSpine: function (sp, ctx) {
        var cs = sp.of('control').filter(function (c) { return c.status !== 'retired'; });
        if (!cs.length) return null;
        var list = cs.map(function (c) {
          var d = c.data || {}, last = String(d.last_tested || '').slice(0, 10), result = d.effectiveness || '', best = '';
          sp.links.forEach(function (l) {
            if (l.type !== 'tests' || l.to !== c.id) return;
            var t = sp.ents.filter(function (x) { return x.id === l.from; })[0], on = t && String((t.data || {}).tested_on || '').slice(0, 10);
            if (on && on >= best) { best = on; result = t.status; }
          });
          if (best && best >= last) last = best;
          return { owner: !!(c.owner || d.owner_text), freq: d.frequency || (d.extra && d.extra.frequency) || '', last: last, result: result };
        });
        return ctlResult(list, ctx.today, ctx.freqDays); },
      read: function (d, ctx) { if (!d) return null;
        var list = arr(d.mine || d.controls).map(function (c) { c = c || {}; var o = String(c.owner || '').trim();
          return { owner: !!o && !/^unassigned$/i.test(o), freq: c.frequency || '', last: String(c.last_tested || '').slice(0, 10), result: c.effectiveness || '' }; });
        return ctlResult(list, ctx.today, ctx.freqDays); } },
    { id: 'act', name: 'Issues and actions', href: '../../actions.html', key: 'regradar-actions', rule: 'Evidenced when no open issue is past its due date.',
      fromSpine: function (sp, ctx) {
        var i = sp.of('issue'); if (!i.length) return null;
        var od = i.filter(function (x) { return x.status !== 'done' && x.due && String(x.due).slice(0, 10) < ctx.today; }).length;
        return od ? { state: 'gap', detail: i.length + ' issues, ' + od + ' overdue.', gaps: [od + ' open issue' + (od > 1 ? 's' : '') + ' overdue'] } : { state: 'ok', detail: i.length + ' issues tracked, none overdue.' }; },
      read: function (d, ctx) { var i = d && arr(d.issues); if (!i) return null;
        var od = i.filter(function (x) { return x.status !== 'closed' && x.due_on && x.due_on < ctx.today; }).length;
        return od ? { state: 'gap', detail: i.length + ' issues, ' + od + ' overdue.', gaps: [od + ' open issue' + (od > 1 ? 's' : '') + ' overdue'] } : { state: 'ok', detail: i.length + ' issues tracked, none overdue.' }; } },
    { id: 'cas', name: 'Alerts and cases', href: '../../cases.html', key: 'regradar-cases', rule: 'Evidenced when there is no unassigned alert backlog (open alerts without a case).',
      read: function (d) { if (!d || !Array.isArray(d.cases)) return null; var al = arr(d.alerts);
        var open = al.filter(function (a) { return a.status === 'open' || a.status === 'new'; }).length;
        return open ? { state: 'gap', detail: d.cases.length + ' cases, ' + open + ' alerts still open.', gaps: [open + ' alert' + (open > 1 ? 's' : '') + ' not yet triaged'] } : { state: 'ok', detail: d.cases.length + ' cases, no open alerts.' }; } },
    { id: 'trn', name: 'Staff training', href: '../../academy.html', key: 'regradar-academy-training', rule: 'Evidenced when a dated training completion is recorded within the last 12 months.',
      fromSpine: function (sp, ctx) {
        var t = sp.of('training').filter(function (x) { return x.status === 'completed'; }); if (!t.length) return null;
        return trainResult(t.map(function (x) { return String((x.data || {}).completed_on || '').slice(0, 10); }), ctx.today); },
      read: function (d, ctx) { if (!d) return null; var m = d.modules || {};
        var dates = Object.keys(m).filter(function (k) { return m[k] && m[k].completed; }).map(function (k) { return String(m[k].completed.at || '').slice(0, 10); });
        if (!dates.length) return { state: 'gap', detail: 'No training recorded.', gaps: ['No training recorded this year'] };
        return trainResult(dates, ctx.today); } },
    { id: 'imp', name: 'Regulatory change log', href: '../../impact.html', key: 'regradar-impact', rule: 'Evidenced when at least one regulatory change has been assessed with a decision.',
      fromSpine: function (sp) {
        var a = sp.of('reg_change').filter(function (x) { return String(x.id).indexOf('RC:imp-') === 0; }); if (!a.length) return null;
        var dec = a.filter(function (x) { return x.status === 'assessed' || x.status === 'not_relevant'; }).length;
        return dec ? { state: 'ok', detail: plural(dec, 'change', 'changes') + ' assessed with a decision (' + a.length + ' started).' } : { state: 'gap', detail: plural(a.length, 'assessment', 'assessments') + ' started, none with a decision.', gaps: ['No regulatory change assessed with a decision'] }; },
      read: function (d) { if (!d) return null; var o = d.assessments || {}, a = Array.isArray(o) ? o : Object.keys(o).map(function (k) { return o[k]; });
        var dec = a.filter(function (x) { return x && x.decision && x.decision !== 'none'; }).length;
        if (!a.length) return { state: 'gap', detail: 'Nothing assessed.', gaps: ['No regulatory change assessed'] };
        return dec ? { state: 'ok', detail: plural(dec, 'change', 'changes') + ' assessed with a decision (' + a.length + ' started).' } : { state: 'gap', detail: plural(a.length, 'assessment', 'assessments') + ' started, none with a decision.', gaps: ['No regulatory change assessed with a decision'] }; } }
  ];

  function trainResult(dates, today) {
    var dated = dates.filter(function (x) { return day(x) !== null; });
    if (!dated.length) return { state: 'gap', detail: 'Recorded, completion not dated (' + plural(dates.length, 'entry', 'entries') + ').', gaps: ['Training recorded, completion not dated'] };
    var cut = addDays(today, -TRAINING_DAYS), recent = dated.filter(function (x) { return x >= cut; }).length;
    return recent ? { state: 'ok', detail: plural(recent, 'completion', 'completions') + ' in the last 12 months.' }
                  : { state: 'gap', detail: dated.length + ' completions, none in the last 12 months.', gaps: ['No training completed in the last 12 months'] };
  }

  var DEMO = {
    bwra: { signoff: { approvedBy: '', approvedOn: '' } },
    cra: function (t) { return { customers: [{ next_review: ago(t, -20) }, { next_review: ago(t, -3) }, { next_review: ago(t, 200) }] }; },
    pol: { policies: [{ versions: [{ status: 'approved' }] }, { versions: [{ status: 'in_review' }] }, { versions: [{ status: 'draft' }] }] },
    ctl: { mine: [{}, {}, {}, {}] },
    act: function (t) { return { issues: [{ status: 'open', due_on: ago(t, -10) }, { status: 'closed', due_on: ago(t, -40) }] }; },
    cas: { cases: [{}], alerts: [{ status: 'open' }, { status: 'closed' }] },
    trn: { modules: { a: { completed: {} } } },
    imp: { assessments: { x: {} } }
  };
  function ago(today, d) { return addDays(today, d); }

  /* compute(read, mode, today, freqDays): one row per section. `read(key)` returns a stored string or null. */
  function compute(read, mode, today, freqDays) {
    var ctx = { today: today, freqDays: freqDays || FREQ_DAYS };
    var sp = mode === 'demo' ? null : spine(read);
    return SECTIONS.map(function (s) {
      var r = null, from = '';
      try {
        if (mode === 'demo') { var d = DEMO[s.id]; r = s.read(typeof d === 'function' ? d(today) : d, ctx); from = 'demo'; }
        else {
          if (sp && s.fromSpine) { r = s.fromSpine(sp, ctx); if (r) from = 'shared data layer (regradar-spine-*)'; }
          if (!r) { r = s.read(parse(read, s.key), ctx); if (r) from = s.key + (s.fromSpine ? ' (older storage)' : ''); }
        }
      } catch (e) { r = null; }
      return { s: s, from: from, r: r || { state: 'nodata', detail: 'No data found on this device for this module.', gaps: [s.name + ': no data yet'] } };
    });
  }

  return { compute: compute, spine: spine, SECTIONS: SECTIONS, FREQ_DAYS: FREQ_DAYS };
});
