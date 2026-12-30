// Inspection pack lab (docs/labs/001-inspection-pack/pack-logic.js): F-035 (reads the shared data layer, not
// the retired keys) and F-036 (never "Evidenced" on mere existence). Read-only: the reader never writes.
//   node tests/inspection-pack.test.mjs
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const RR = require(path.join(root, 'docs', 'rr-core.js'));
const CS = require(path.join(root, 'docs', 'controls-store.js'));
const PL = require(path.join(root, 'docs', 'labs', '001-inspection-pack', 'pack-logic.js'));
const J = (p) => JSON.parse(fs.readFileSync(path.join(root, p), 'utf8'));
const CFG = J('docs/data/spine/config.json'), CTL = J('docs/data/controls.json'), OBL = J('docs/data/obligations.json');
const TODAY = new Date().toISOString().slice(0, 10);

let n = 0, failed = 0;
async function test(name, fn) { n++; try { await fn(); console.log('ok   ' + name); } catch (e) { failed++; console.log('FAIL ' + name + '\n     ' + (e && e.message)); } }

async function spine() {
  const s = RR.createSpine({ config: CFG, adapter: RR.adapters.memory(), today: TODAY });
  await s.ready;
  s.addReference(RR.reference.obligations(OBL));
  return s;
}
// What the page would find in localStorage: one table per key, each { id: record }.
function storageOf(s) {
  const d = s.exportAll(), byId = (a) => Object.fromEntries(a.map((r) => [r.id, r]));
  const m = { 'regradar-spine-entities': JSON.stringify(byId(d.entities)), 'regradar-spine-links': JSON.stringify(byId(d.links)) };
  const writes = [];
  return { read: (k) => (k in m ? m[k] : null), writes };
}
const row = (rows, id) => rows.find((r) => r.s.id === id).r;
const none = () => null;

await test('nothing stored: every section says "No data", none says Evidenced', () => {
  const rows = PL.compute(none, 'real', TODAY);
  assert.ok(rows.every((x) => x.r.state === 'nodata'));
});

await test('F-035: controls on the shared data layer are seen (old key is absent)', async () => {
  const s = await spine();
  CS.syncLibrary(s, CTL);
  const st = storageOf(s), r = row(PL.compute(st.read, 'real', TODAY), 'ctl');
  assert.notEqual(r.state, 'nodata');
  assert.match(r.detail, /^8 controls/);
});

await test('F-036: library controls have an owner and a test date but some are in review/overdue: not green unless tested within frequency', async () => {
  const s = await spine();
  CS.syncLibrary(s, CTL);
  const r = row(PL.compute(storageOf(s).read, 'real', '2027-12-31'), 'ctl');   // far in the future: every test is overdue
  assert.equal(r.state, 'gap');
  assert.match(r.gaps.join('|'), /overdue/);
});

await test('F-036: a control with no test and no owner is a gap, with counts', async () => {
  const s = await spine();
  CS.addControl(s, { id: 'c-new', name: 'New control', owner: '', frequency: 'Quarterly', type: 'Preventive', status: 'approved', last_tested: null, obligation_ids: [] });
  const r = row(PL.compute(storageOf(s).read, 'real', TODAY), 'ctl');
  assert.equal(r.state, 'gap');
  assert.ok(r.gaps.includes('1 control never tested'), r.gaps.join('|'));
  assert.ok(r.gaps.includes('1 control without an owner'), r.gaps.join('|'));
});

await test('F-036: the green state appears only after an effective test, with an owner', async () => {
  const s = await spine();
  CS.addControl(s, { id: 'c-ok', name: 'Screening', owner: 'T. Nguyen', frequency: 'Quarterly', type: 'Preventive', status: 'approved', last_tested: null, obligation_ids: [] });
  assert.equal(row(PL.compute(storageOf(s).read, 'real', TODAY), 'ctl').state, 'gap');
  CS.recordTest(s, 'c-ok', 'effective', 'ok', 'ref-1');
  assert.equal(row(PL.compute(storageOf(s).read, 'real', TODAY), 'ctl').state, 'ok');
  CS.recordTest(s, 'c-ok', 'failed', 'broke', '');
  const r = row(PL.compute(storageOf(s).read, 'real', TODAY), 'ctl');
  assert.equal(r.state, 'gap');
  assert.match(r.gaps.join('|'), /latest test was not effective/);
});

await test('F-036: the demo set (4 controls, no tests, no owner) shows "4 controls never tested"', () => {
  const r = row(PL.compute(none, 'demo', TODAY), 'ctl');
  assert.equal(r.state, 'gap');
  assert.ok(r.gaps.includes('4 controls never tested'));
});

await test('F-036: training is Evidenced only with a dated completion in the last 12 months', () => {
  const mk = (at) => JSON.stringify({ v: 1, modules: { m1: { completed: { at } } } });
  const key = 'regradar-academy-training';
  assert.equal(row(PL.compute((k) => (k === key ? mk(TODAY + 'T08:00:00Z') : null), 'real', TODAY), 'trn').state, 'ok');
  assert.equal(row(PL.compute((k) => (k === key ? mk('2024-01-01T08:00:00Z') : null), 'real', TODAY), 'trn').state, 'gap');
  const undated = row(PL.compute((k) => (k === key ? mk('') : null), 'real', TODAY), 'trn');
  assert.equal(undated.state, 'gap');
  assert.match(undated.detail, /not dated/);
  assert.equal(row(PL.compute((k) => (k === key ? JSON.stringify({ v: 1, modules: {} }) : null), 'real', TODAY), 'trn').state, 'gap');
});

await test('F-036: change log is Evidenced only when an assessment has a decision', () => {
  const key = 'regradar-impact';
  const rd = (o) => (k) => (k === key ? JSON.stringify(o) : null);
  assert.equal(row(PL.compute(rd({ assessments: { a: { decision: 'none' } } }), 'real', TODAY), 'imp').state, 'gap');
  assert.equal(row(PL.compute(rd({ assessments: { a: { decision: 'action' } } }), 'real', TODAY), 'imp').state, 'ok');
});

await test('F-035: policies and issues on the shared data layer are counted', async () => {
  const s = await spine();
  s.create('policy', { id: 'POL:p1', title: 'AML policy', status: 'approved', data: {} });
  s.create('policy', { id: 'POL:p2', title: 'Sanctions policy', status: 'draft', data: {} });
  s.create('policy_version', { id: 'POLV:p1:1.0', title: 'v1.0', status: 'approved', data: { ver: '1.0' } });
  s.link('version_of', 'POLV:p1:1.0', 'POL:p1');
  s.create('issue', { id: 'ISS-001', title: 'Late review', status: 'todo', due: '2020-01-01', data: {} });
  const rows = PL.compute(storageOf(s).read, 'real', TODAY);
  assert.match(row(rows, 'pol').detail, /2 policies, 1 without an approved version/);
  assert.match(row(rows, 'act').detail, /1 issues, 1 overdue/);
});

await test('the reader never writes (no setItem, no removeItem called)', () => {
  const calls = [];
  const read = (k) => { calls.push(k); return null; };
  PL.compute(read, 'real', TODAY);
  assert.ok(calls.length > 0);
  const src = fs.readFileSync(path.join(root, 'docs/labs/001-inspection-pack/pack-logic.js'), 'utf8') + fs.readFileSync(path.join(root, 'docs/labs/001-inspection-pack/pack.js'), 'utf8');
  assert.ok(!/setItem|removeItem|localStorage\.clear/.test(src));
});

console.log(`\n${n - failed}/${n} passed`);
process.exit(failed ? 1 : 0);
