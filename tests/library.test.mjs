// Library (docs/library-data.js + docs/data/library-seed.json): builds from the RegWatch entries and the
// curated seed, every link is https, curated themes and sub-themes exist in topics.json, corrigenda become
// versions of their act, CFSP noise is out, search works.   node tests/library.test.mjs
import path from 'node:path';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const L = require(path.join(root, 'docs', 'library-data.js'));
const seed = require(path.join(root, 'docs', 'data', 'library-seed.json'));
const topics = require(path.join(root, 'docs', 'data', 'topics.json'));
const entries = require(path.join(root, 'docs', 'data', 'sources', 'entries.json'));
let n = 0, failed = 0;
function test(name, fn) { n++; try { fn(); console.log('ok   ' + name); } catch (e) { failed++; console.log('FAIL ' + name + '\n     ' + e.message); } }

const lib = L.build({ entries, seed, topics });
const ids = new Set(), subs = new Set();
topics.topics.forEach((t) => { ids.add(t.id); t.children.forEach((c) => subs.add(c.id)); });
const weights = new Set(L.WEIGHTS.map((w) => w.id));

test('seed: every document has a title, publisher, weight and at least one https link', () => {
  for (const d of seed.documents) {
    assert.ok(d.title && d.publisher, d.id);
    assert.ok(weights.has(d.weight), `${d.id}: weight ${d.weight}`);
    assert.ok(d.versions.length, `${d.id}: no version`);
    for (const v of d.versions) assert.match(v.url, /^https:\/\//, `${d.id}: ${v.url}`);
  }
});
test('seed: themes and sub-themes exist in topics.json', () => {
  for (const d of seed.documents) {
    for (const t of d.topics || []) assert.ok(ids.has(t), `${d.id}: theme ${t}`);
    for (const s of d.subtopics || []) assert.ok(subs.has(s), `${d.id}: sub-theme ${s}`);
  }
});
test('the library merges both sources and has no duplicate links', () => {
  assert.ok(lib.docs.length > 150);
  const urls = lib.docs.map((d) => d.url); assert.equal(new Set(urls).size, urls.length);
  assert.ok(lib.docs.some((d) => d.origin === 'Curated') && lib.docs.some((d) => d.origin.startsWith('RegWatch')));
});
test('AMLR corrigenda are versions of the AMLR, not separate documents', () => {
  const a = lib.docs.find((d) => d.id === 'lib-amlr');
  assert.ok(a.versions.some((v) => /^Corrigendum/.test(v.label)));
  assert.ok(!lib.docs.some((d) => /Corrigendum to AMLR/.test(d.title)));
});
test('CFSP military and diplomatic acts are not in the library', () => assert.ok(!lib.docs.some((d) => /EUNAVFOR|Diplomatic Academy|Military Assistance Mission/.test(d.title))));
test('search: words and references', () => {
  assert.ok(L.filter(lib, { q: 'wolfsberg' }).length >= 2);
  assert.equal(L.filter(lib, { q: 'EBA/GL/2021/02' })[0].id, 'lib-eba-rf');
  assert.ok(!L.filter(lib, { q: 'AMLR' }).some((d) => d.themes.length === 1 && d.themes[0] === 'sanctions'), "'AMLR' must not match the sanctions theme label");
});
test('theme filter returns only that theme', () => {
  const s = L.filter(lib, { theme: 'third' }); assert.ok(s.length > 0); assert.ok(s.every((d) => d.themes.includes('third')));
});
console.log(`\n${n - failed}/${n} passed`);
process.exit(failed ? 1 : 0);
