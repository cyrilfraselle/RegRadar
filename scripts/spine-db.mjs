// RegRadar data spine: the Postgres adapter, server side.
//
// The browser never talks to the database (decision 002, rule 2). This module is what
// the small RegRadar API will use: it speaks the same five-method adapter interface as
// docs/rr-core.js (load, list, save, append, reset) and runs plain SQL against
// docs/data/spine/schema.sql.
//
// `db` is any client with `query(sql, params) -> { rows }` and `transaction(fn)`:
// PGlite (local, no server, no account; used by the tests and the CLI below) or a thin
// wrapper over node-postgres on a hosted Postgres later. Every call runs in its own
// transaction, as the low-privilege role rr_app, with app.org_id set, so row-level
// security does the tenant isolation, not this code.
//
// CLI (local demo database, fictional data only):
//   node scripts/spine-db.mjs demo [dir]   build a database with the CF Bank demo
//   node scripts/spine-db.mjs stats [dir]  count rows per table
// Default dir: .spine-db/ (git-ignored). Needs `npm ci` in tests/ (PGlite lives there).
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(path.join(root, 'tests', 'package.json'));
export const SCHEMA_SQL = path.join(root, 'docs', 'data', 'spine', 'schema.sql');

const TABLE = { meta: 'rr_meta', entities: 'rr_entity', links: 'rr_link', events: 'rr_event' };
const iso = (v) => (v == null ? null : v instanceof Date ? v.toISOString() : String(v));
const day = (v) => (v == null ? null : v instanceof Date ? v.toISOString().slice(0, 10) : String(v).slice(0, 10));

// Row <-> spine record. Column names differ in three places: owner/owner_id,
// from/to -> from_id/to_id, entity -> entity_id.
const toRecord = {
  meta: (r) => r.record,
  entities: (r) => ({ id: r.id, type: r.type, title: r.title, status: r.status, owner: r.owner_id, due: day(r.due), data: r.data,
    origin: r.origin, src: r.src, src_hash: r.src_hash, created_at: iso(r.created_at), updated_at: iso(r.updated_at),
    created_by: r.created_by, rev: r.rev, archived: r.archived }),
  links: (r) => ({ id: r.id, type: r.type, from: r.from_id, to: r.to_id, origin: r.origin, created_at: iso(r.created_at),
    created_by: r.created_by, ended_at: iso(r.ended_at), rev: r.rev }),
  events: (r) => ({ id: r.id, seq: Number(r.seq), at: iso(r.at), actor: r.actor, action: r.action, entity: r.entity_id,
    entity_type: r.entity_type, title: r.title, changes: r.changes, link: r.link, note: r.note, prev: r.prev, hash: r.hash })
};
const ORDER = { meta: 'id', entities: 'created_at, id', links: 'created_at, id', events: 'seq' };

/** Apply the schema and create the application role (idempotent). */
export async function migrate(db) {
  await db.exec(fs.readFileSync(SCHEMA_SQL, 'utf8'));
  // The role is created outside schema.sql on a real host (password from the secret store).
  // Locally it has no login; the adapter switches to it with SET LOCAL ROLE.
  await db.exec(`DO $$ BEGIN
      IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'rr_app') THEN CREATE ROLE rr_app NOLOGIN; END IF;
    END $$;
    GRANT SELECT, INSERT, UPDATE ON rr_config, rr_meta, rr_entity, rr_link TO rr_app;
    GRANT SELECT, INSERT ON rr_event TO rr_app;
    REVOKE UPDATE, DELETE ON rr_event FROM rr_app;
    REVOKE DELETE ON rr_entity, rr_link FROM rr_app;
    GRANT SELECT ON rr_organisation, rr_schema_version TO rr_app;`);
}

/** Create an organisation (admin step, outside row-level security). Returns its uuid. */
export async function createOrg(db, name, firmType = '') {
  const r = await db.query('INSERT INTO rr_organisation (name, firm_type) VALUES ($1, $2) RETURNING id', [name, firmType]);
  return r.rows[0].id;
}

/** The spine adapter for one organisation, acting as one person (actor). */
export function postgresAdapter(db, { orgId, actor = 'system:api' } = {}) {
  if (!orgId) throw new Error('postgresAdapter needs the organisation id.');
  async function scoped(fn) {
    return db.transaction(async (tx) => {
      await tx.query("SELECT set_config('app.org_id', $1, true), set_config('app.actor', $2, true)", [orgId, actor]);
      await tx.query('SET LOCAL ROLE rr_app');
      return fn(tx);
    });
  }
  function table(t) { if (!TABLE[t]) throw new Error('Unknown table: ' + t); return TABLE[t]; }
  async function load(t) {
    const r = await scoped((tx) => tx.query(`SELECT * FROM ${table(t)} ORDER BY ${ORDER[t]}`));
    return r.rows.map(toRecord[t]);
  }
  return {
    name: 'postgres', orgId,
    load,
    async list(t, pred) { const rows = await load(t); return pred ? rows.filter(pred) : rows; },
    async save(t, rec) {
      if (t === 'events') throw new Error('The event log is append-only: use append().');
      if (!rec || !rec.id) throw new Error('A record needs an id.');
      table(t);
      await scoped(async (tx) => {
        if (t === 'meta') {
          await tx.query(`INSERT INTO rr_meta (org_id, id, record) VALUES ($1, $2, $3)
            ON CONFLICT (org_id, id) DO UPDATE SET record = EXCLUDED.record, updated_at = now()`, [orgId, rec.id, rec]);
        } else if (t === 'entities') {
          await tx.query(`INSERT INTO rr_entity (org_id, id, type, title, status, owner_id, due, data, origin, src, src_hash,
              archived, rev, created_at, created_by, updated_at)
            VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,COALESCE($14::timestamptz, now()),$15,COALESCE($16::timestamptz, now()))
            ON CONFLICT (org_id, id) DO UPDATE SET type = EXCLUDED.type, title = EXCLUDED.title, status = EXCLUDED.status,
              owner_id = EXCLUDED.owner_id, due = EXCLUDED.due, data = EXCLUDED.data, origin = EXCLUDED.origin, src = EXCLUDED.src,
              src_hash = EXCLUDED.src_hash, archived = EXCLUDED.archived, rev = EXCLUDED.rev, updated_at = EXCLUDED.updated_at`,
            [orgId, rec.id, rec.type, rec.title, rec.status, rec.owner || null, rec.due || null, rec.data || {}, rec.origin || 'spine',
              rec.src || null, rec.src_hash || null, !!rec.archived, rec.rev || 1, rec.created_at || null, rec.created_by || '', rec.updated_at || null]);
        } else {
          await tx.query(`INSERT INTO rr_link (org_id, id, type, from_id, to_id, origin, created_at, created_by, ended_at, rev)
            VALUES ($1,$2,$3,$4,$5,$6,COALESCE($7::timestamptz, now()),$8,$9,$10)
            ON CONFLICT (org_id, id) DO UPDATE SET ended_at = EXCLUDED.ended_at, rev = EXCLUDED.rev, origin = EXCLUDED.origin`,
            [orgId, rec.id, rec.type, rec.from, rec.to, rec.origin || 'spine', rec.created_at || null, rec.created_by || '', rec.ended_at || null, rec.rev || 1]);
        }
      });
    },
    async append(t, ev) {
      if (t !== 'events') throw new Error('append() is only for the event log.');
      await scoped((tx) => tx.query(`INSERT INTO rr_event (org_id, id, seq, at, actor, action, entity_id, entity_type, title, changes, link, note, prev, hash)
        VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)`,
        [orgId, ev.id, ev.seq, ev.at, ev.actor, ev.action, ev.entity || null, ev.entity_type || null, ev.title || '',
          ev.changes || null, ev.link || null, ev.note || '', ev.prev, ev.hash]));
    },
    // An organisation's log is never wiped (schema.sql: no DELETE for rr_app).
    reset() { return Promise.reject(new Error('reset is not offered on Postgres: records are archived, the log is kept.')); }
  };
}

/** Open a local PGlite database (in memory when dir is null). */
export async function openLocal(dir = null) {
  const { PGlite } = await import(require.resolve('@electric-sql/pglite'));
  const db = dir ? new PGlite(dir) : new PGlite();
  await db.waitReady;
  return db;
}

/** Build a spine for the fictional CF Bank demo and copy it into the database. */
export async function loadDemo(db, { today } = {}) {
  const RR = require(path.join(root, 'docs', 'rr-core.js'));
  const J = (p) => JSON.parse(fs.readFileSync(path.join(root, 'docs', p), 'utf8'));
  const orgId = await createOrg(db, 'CF Bank (fictional)', 'emi');
  const s = RR.createSpine({ config: J('data/spine/config.json'), adapter: RR.adapters.memory(), today, actor: 'system:demo' });
  await s.ready;
  s.loadDemo(J('data/spine/demo.json'));
  await s.flush();
  await s.copyTo(postgresAdapter(db, { orgId, actor: 'system:demo' }));
  return { orgId, spine: s };
}

export async function stats(db) {
  const out = {};
  for (const t of ['rr_organisation', ...Object.values(TABLE)]) out[t] = Number((await db.query(`SELECT count(*)::int AS n FROM ${t}`)).rows[0].n);
  return out;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [cmd, dirArg] = process.argv.slice(2);
  const dir = path.resolve(root, dirArg || '.spine-db');
  if (cmd === 'demo') {
    if (fs.existsSync(dir)) { console.error(`${dir} already exists; remove it first to rebuild.`); process.exit(1); }
    const db = await openLocal(dir);
    await migrate(db);
    const { orgId } = await loadDemo(db);
    console.log('Demo database built at', dir, '\norganisation', orgId, '\n', await stats(db));
    await db.close();
  } else if (cmd === 'stats') {
    const db = await openLocal(dir);
    console.log(await stats(db));
    await db.close();
  } else {
    console.log('usage: node scripts/spine-db.mjs demo|stats [dir]');
  }
}
