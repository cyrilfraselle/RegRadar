// Country lists (docs/data/country-lists.json): every legal quote is verbatim in the AMLR text in
// docs/data/laws/, inside the paragraph it cites; every list has the fields the page needs.
//   node tests/country-lists.test.mjs
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const J = (p) => JSON.parse(fs.readFileSync(path.join(root, p), 'utf8'));
const L = J('docs/data/country-lists.json');
const norm = (s) => s.replace(/ /g, ' ').replace(/\s+/g, ' ').trim();
const laws = {};
let n = 0, failed = 0;
function test(name, fn) { n++; try { fn(); console.log('ok   ' + name); } catch (e) { failed++; console.log('FAIL ' + name + '\n     ' + e.message); } }

const groups = new Set(L.groups.map((g) => g.id));
for (const l of L.lists) {
  test(`${l.id}: fields`, () => {
    for (const k of ['name', 'publisher', 'tells_you', 'you_must', 'group', 'rhythm']) assert.ok(l[k], `missing ${k}`);
    assert.ok(groups.has(l.group), `unknown group ${l.group}`);
    if (l.floor) assert.ok(['med', 'high'].includes(l.floor), 'floor must be med or high');
  });
  if (!l.law) continue;
  test(`${l.id}: AMLR Art. ${l.law.art}(${l.law.para}) quote is verbatim in that paragraph`, () => {
    const law = laws[l.law.celex] ||= J(`docs/data/laws/${l.law.celex}_EN.json`);
    const art = law.articles.find((a) => a.id === l.law.art);
    assert.ok(art, `Art. ${l.law.art} not found`);
    const text = norm(art.text), q = norm(l.law.quote);
    const at = text.indexOf(q);
    assert.ok(at >= 0, 'quote not found verbatim');
    // the nearest paragraph number before the quote must be the cited one ("N. " at a paragraph start)
    const before = text.slice(0, at);
    const paras = [...before.matchAll(/(?:^|\s)(\d+)\.\s/g)].map((m) => m[1]);
    assert.equal(paras.length ? paras[paras.length - 1] : '1', l.law.para, 'quote sits in another paragraph');
  });
}
console.log(`\n${n - failed}/${n} passed`);
process.exit(failed ? 1 : 0);
