// Policy mapper (docs/policy-map.js) on the fictional CF Bank policy: known matches, known gaps,
// the PEP family-member trap, and the AI quote check. Plain Node:  node tests/policy-map.test.mjs
import path from 'node:path';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const PM = require(path.join(root, 'docs', 'policy-map.js'));
const OBL = require(path.join(root, 'docs', 'data', 'obligations.json')).obligations;
const S = require(path.join(root, 'docs', 'data', 'policy-sample.json'));
let n = 0, failed = 0;
function test(name, fn) { n++; try { fn(); console.log('ok   ' + name); } catch (e) { failed++; console.log('FAIL ' + name + '\n     ' + e.message); } }

const R = PM.map(S.text, OBL), by = Object.fromEntries(R.results.map((r) => [r.id, r]));
const head = (r) => (R.paras.find((p) => p.id === r.para) || {}).head || '';
test('paragraphs and headings are read', () => { assert.equal(R.paras.length, 11); assert.match(R.paras[3].head, /Customer due diligence: when/); });
test('one result per obligation', () => assert.equal(R.results.length, OBL.length));
test('CDD triggers (Art. 19) covered by section 4', () => { assert.equal(by['AMLR-art19'].level, 'covered'); assert.match(head(by['AMLR-art19']), /when/); });
test('PEP measures (Art. 42) covered by section 8', () => { assert.equal(by['AMLR-art42'].level, 'covered'); assert.match(head(by['AMLR-art42']), /Politically/); });
test('PEP family members (Art. 46) are NOT covered: the policy never mentions family', () => assert.notEqual(by['AMLR-art46'].level, 'covered'));
test('gaps the sample leaves open are found', () => {
  for (const id of ['AMLR-art8', 'AMLR-art13', 'AMLR-art14', 'AMLR-art16', 'AMLR-art18', 'AMLR-art24']) assert.equal(by[id].level, 'missing', id);
});
test('an empty text maps to nothing covered', () => { const e = PM.map('', OBL); assert.equal(e.summary.covered, 0); });
test('AI quote check accepts a real quote and flags an invented one', () => {
  const p = R.paras[7];
  assert.equal(PM.parseAi('VERDICT: covers\nQUOTE: establish the source of wealth and the source of funds\nWHY: ok', p).quoteVerified, true);
  assert.equal(PM.parseAi('VERDICT: covers\nQUOTE: family members are screened\nWHY: ok', p).quoteVerified, false);
});
console.log(`\n${n - failed}/${n} passed`);
process.exit(failed ? 1 : 0);
