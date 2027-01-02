/* Lab 001: Inspection pack. Read-only: never writes to any storage. Rules: pack-logic.js */
(function () {
  'use strict';
  var TODAY = new Date().toISOString().slice(0, 10), FREQ = null;
  function $(id) { return document.getElementById(id); }
  function get(key) { try { var r = localStorage.getItem(key); return r ? JSON.parse(r) : null; } catch (e) { return null; } }
  function arr(x) { return Array.isArray(x) ? x : []; }
  function read(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }

  var mode = 'real';
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function compute() { return PackLogic.compute(read, mode, TODAY, FREQ); }

  function render() {
    var rows = compute(), anyReal = rows.some(function (x) { return x.r.state !== 'nodata'; });
    if (mode === 'real' && !anyReal) { mode = 'demo'; rows = compute(); $('srcNote').textContent = 'Nothing found on this device yet, so demo data is shown. Use the modules, then come back and choose "This device".'; }
    else $('srcNote').textContent = mode === 'demo' ? 'Showing clearly fictional demo data (CF Bank).' : 'Reading this device only. Nothing is sent anywhere.';
    $('srcReal').setAttribute('aria-pressed', String(mode === 'real'));
    $('srcDemo').setAttribute('aria-pressed', String(mode === 'demo'));
    $('cvFirm').textContent = mode === 'demo' ? 'CF Bank (fictional)' : ((get('regradar-bwra') || {}).firm || {}).name || 'Firm name not set';
    $('cvDate').textContent = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    $('cvData').textContent = mode === 'demo' ? 'Demo data' : 'Device-local data from RegRadar modules';
    var gaps = [];
    rows.forEach(function (x) { arr(x.r.gaps).forEach(function (g) { gaps.push({ g: g, href: x.s.href, name: x.s.name }); }); });
    $('gaps').innerHTML = gaps.length ? '<div class="gaps"><ul>' + gaps.map(function (g) { return '<li><span>' + esc(g.g) + '</span><a class="go" href="' + g.href + '">Open ' + esc(g.name) + '</a></li>'; }).join('') + '</ul></div>' : '<p class="empty">Nothing missing under the default rules.</p>';
    var lbl = { ok: 'Evidenced', gap: 'Gap', nodata: 'No data' };
    $('secs').innerHTML = rows.map(function (x) { return '<li><span class="n">' + esc(x.s.name) + '</span><span class="pill ' + x.r.state + '">' + lbl[x.r.state] + '</span><span class="d">' + esc(x.r.detail) + ' Rule (default, configure for your firm): ' + esc(x.s.rule) + '</span><span class="src">source: ' + esc(x.from || 'none found') + '</span><a class="go" href="' + x.s.href + '">Open module</a></li>'; }).join('');
  }

  $('srcReal').addEventListener('click', function () { mode = 'real'; render(); });
  $('srcDemo').addEventListener('click', function () { mode = 'demo'; render(); });
  $('printBtn').addEventListener('click', function () { window.print(); });
  // the control test frequencies come from the shared configuration when it can be read; the defaults match it
  fetch('../../data/spine/config.json').then(function (r) { return r.json(); }).then(function (c) { if (c && c.control_frequency_days) FREQ = c.control_frequency_days; }).catch(function () {}).then(render);
})();
