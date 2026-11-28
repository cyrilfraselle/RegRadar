// Data spine on a real Postgres engine (PGlite: Postgres compiled to WebAssembly, in memory,
// no server, no account). From the repo root, after `npm ci` in tests/:
//   node tests/spine-db.test.mjs
// Proves that docs/data/spine/schema.sql runs, that the spine round-trips through the
// Postgres adapter (scripts/spine-db.mjs) with its hash chain intact, that row-level
// security isolates two organisations, and that the event log cannot be edited.
// Fictional data only. Exits 1 on any failure.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { openLocal, migrate, createOrg, postgresAdapter, loadDemo, stats } from '../scripts/spine-db.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const RR = require(path.join(root, 'docs', 'rr-core.js'));
const CFG = JSON.parse(fs.readFileSync(path.join(root, 'docs', 'data', 'spine', 'config.json'), 'utf8'));
const TODAY = '2026-11-28';

let n = 0, failed = 0;
async function test(name, fn) {
  n++;
  try { await fn(); console.log('ok   ' + name); }
  catch (e) { failed++; console.log('FAIL ' + name + '\n     ' + (e && e.stack ? e.stack.split('\n').slice(0, 6).join('\n     ') : e)); }
}
async function refuses(p, re, what) {
  let err = null;
  try { await p; } catch (e) { err = e; }
  assert.ok(err, what + ' should be refused');
  if (re) assert.match(String(err.message), re, what);
}

const db = await openLocal();
await migrate(db);
const demo = await loadDemo(db, { today: TODAY });
const bankA = demo.orgId;
const bankB = await createOrg(db, 'Other firm (fictional)', 'psp');
const A = postgresAdapter(db, { orgId: bankA, actor: 'person:test' });
const B = postgresAdapter(db, { orgId: bankB, actor: 'person:test' });

await test('schema applies twice without error (idempotent)', async () => {
  await migrate(db);
  const v = await db.query('SELECT max(version) AS v FROM rr_schema_version');
  assert.equal(Number(v.rows[0].v), 1);
});

await test('demo data lands in the database', async () => {
  const s = await stats(db);
  const d = demo.spine.exportAll();
  assert.equal(s.rr_entity, d.entities.length, 'entities');
  assert.equal(s.rr_link, d.links.length, 'links');
  assert.equal(s.rr_event, d.events.length, 'events');
  assert.ok(s.rr_entity > 10, 'the demo has real content');
});

await test('a fresh spine reads it back from Postgres, same records, hash chain intact', async () => {
  const s2 = RR.createSpine({ config: CFG, adapter: A, today: TODAY, actor: 'person:test' });
  await s2.ready;
  const a = demo.spine.exportAll(), b = s2.exportAll();
  const byId = (x) => Object.fromEntries(x.map((r) => [r.id, r]));
  assert.deepEqual(byId(b.entities), byId(a.entities), 'entities identical');
  assert.deepEqual(byId(b.links), byId(a.links), 'links identical');
  assert.deepEqual(b.events, a.events, 'events identical and in order');
  assert.deepEqual(s2.verifyLog(), { ok: true, count: a.events.length });
});

await test('a write through the spine persists (create, link, update) and stays chained', async () => {
  const s2 = RR.createSpine({ config: CFG, adapter: A, today: TODAY, actor: 'person:test' });
  await s2.ready;
  const person = s2.list('person')[0];
  const t = s2.create('action', { title: 'Check the Art. 75 DPIA draft', owner: person.id, due: '2026-12-15' });
  s2.update(t.id, { title: 'Check the Art. 75 DPIA draft (v2)' });
  await s2.flush();
  assert.ok(s2.saveOk(), 'no background write failed');
  const s3 = RR.createSpine({ config: CFG, adapter: A, today: TODAY, actor: 'person:test' });
  await s3.ready;
  const back = s3.get(t.id);
  assert.equal(back.title, 'Check the Art. 75 DPIA draft (v2)');
  assert.equal(back.owner, person.id);
  assert.equal(back.due, '2026-12-15');
  assert.equal(s3.verifyLog().ok, true);
});

await test('row-level security: another organisation sees nothing of CF Bank', async () => {
  for (const t of ['meta', 'entities', 'links', 'events']) assert.equal((await B.load(t)).length, 0, t);
});

await test('row-level security: another organisation cannot write into CF Bank', async () => {
  await refuses(db.transaction(async (tx) => {
    await tx.query("SELECT set_config('app.org_id', $1, true)", [bankB]);
    await tx.query('SET LOCAL ROLE rr_app');
    await tx.query("INSERT INTO rr_entity (org_id, id, type, title, status) VALUES ($1, 'X', 'task', 'x', 'open')", [bankA]);
  }), /row-level security/i, 'cross-tenant insert');
});

await test('without an organisation set, the app role sees nothing', async () => {
  const r = await db.transaction(async (tx) => { await tx.query('SET LOCAL ROLE rr_app'); return tx.query('SELECT count(*)::int AS n FROM rr_entity'); });
  assert.equal(r.rows[0].n, 0);
});

await test('the event log is append-only: UPDATE and DELETE refused, even for the owner role', async () => {
  await refuses(db.query("UPDATE rr_event SET note = 'edited'"), /append-only/, 'owner UPDATE');
  await refuses(db.query('DELETE FROM rr_event'), /append-only/, 'owner DELETE');
  await refuses(db.transaction(async (tx) => {
    await tx.query("SELECT set_config('app.org_id', $1, true)", [bankA]);
    await tx.query('SET LOCAL ROLE rr_app');
    await tx.query("UPDATE rr_event SET note = 'edited'");
  }), /permission denied|append-only/, 'app UPDATE');
});

await test('the app role cannot delete entities or links (archive and end instead)', async () => {
  for (const t of ['rr_entity', 'rr_link']) {
    await refuses(db.transaction(async (tx) => {
      await tx.query("SELECT set_config('app.org_id', $1, true)", [bankA]);
      await tx.query('SET LOCAL ROLE rr_app');
      await tx.query(`DELETE FROM ${t}`);
    }), /permission denied/, t + ' DELETE');
  }
});

await test('adapter refuses what the interface forbids', async () => {
  await refuses(A.save('events', { id: 'x' }), /append-only/, 'save on events');
  await refuses(A.append('entities', { id: 'x' }), /only for the event log/, 'append on entities');
  await refuses(A.reset(), /not offered/, 'reset');
  const ev = (await A.load('events'))[0];
  await refuses(A.append('events', ev), /duplicate|unique/i, 'appending an existing event');
});

await db.close();
console.log(`\n${n - failed}/${n} passed`);
process.exit(failed ? 1 : 0);
