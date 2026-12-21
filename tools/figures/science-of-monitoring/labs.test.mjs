// Checks that assets/js/monitoring-labs.js computes exactly what semantics.py computes.
// Run: node labs.test.mjs <path to monitoring-labs.js> <path to fixtures.json>
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const require = createRequire(import.meta.url);
const [, , jsPath, fixPath] = process.argv;
const L = require(jsPath);
const fx = JSON.parse(readFileSync(fixPath, 'utf8'));
let n = 0;
for (const c of fx.traces) {
  assert.deepEqual(L.crossing(c.trace, c.theta), c.crossing, JSON.stringify(c));
  assert.deepEqual(L.touch(c.trace, c.theta), c.touch, JSON.stringify(c));
  n += 2;
}
for (const s of fx.scenarios) {
  const sc = { tp: s.tp, tq: s.tq, tqEnd: s.tq_end, tpEnd: s.tp_end === null ? Infinity : s.tp_end };
  const r = L.tokens(sc, s.dt, s.n, s.phase);
  assert.deepEqual(r.tokens, s.tokens, JSON.stringify(s));
  assert.deepEqual(r.collisions, s.collisions);
  assert.deepEqual(L.verdict(r.tokens, s.k), s.verdict);
  assert.equal(L.groundTruth(sc, s.k, s.dt), s.truth);
  assert.equal(L.propSampling(sc, s.dt), s.prop);
  assert.deepEqual(L.bands(r.tokens, s.k), s.bands);
  assert.deepEqual(L.presence(r.tokens, s.k), s.presence);
  const ex = L.explain(r.tokens, s.dt, s.k, s.phase);
  const rd = (v) => (Number.isFinite(v) ? Math.round(v * 1e9) / 1e9 : null);
  assert.deepEqual({ order: ex.order, within: ex.within, delay: ex.delay && ex.delay.map(rd), alternatives: ex.alternatives },
    s.explain, JSON.stringify(s));
  n += 8;
}
// A moving threshold can create a crossing while the signal remains flat.
assert.deepEqual(L.crossing([0, 0, 0], [1, 0, -1]), [[1, 'V']]);
assert.deepEqual(L.crossing([0, 0, 0], [0, 1, 0]), [[0, 'V'], [1, 'I'], [2, 'V']]);
assert.deepEqual(L.touch([0, 0, 0], [1, -1, 1]), []);
assert.deepEqual(L.touch([0, 1, 0], [0, 1, 0]), [[1, 'V']]);
assert.deepEqual(L.touch([0, 1, 0], [-1, 1.1, -1]), []);
assert.equal(L.constantUpwardCrossings(1, 1, 90, 0, 1), 1);
assert.equal(L.estimateUpwardCrossings(t => Math.sin(2 * Math.PI * t), 2, 1, 1), 2);
assert.equal(L.estimateUpwardCrossings(t => Math.cos(2 * Math.PI * t) - 1, 2, 1, 2), 0);
n += 8;
// The worked rows of the implication figure
const row = (tp, tq, te, dt, nt, k) => L.verdict(L.tokens({ tp, tq, tqEnd: te }, dt, nt, 0).tokens, k)[0];
assert.equal(row(1.3, 3.1, 99, 1, 8, 3), 'answered');
assert.equal(row(1.3, 1.7, 99, 1, 8, 3), 'vacuous');
assert.equal(row(1.3, 2.2, 2.7, 1, 8, 3), 'violated');
assert.equal(row(1.3, 1.7, 99, 0.2, 38, 15), 'answered');
console.log(`labs.test: ${n + 4} assertions passed (${fx.traces.length} traces, ${fx.scenarios.length} scenarios)`);
