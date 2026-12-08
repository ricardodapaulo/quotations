// Engine tests. Run with:  node --test tests/
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');

const { createEngine } = require('../src/engine.js');
const data = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'quotations.json'), 'utf8'));

const engine = createEngine(data);
const EPS = 1e-9;

/** Reproducible pseudo-random generator (mulberry32). */
function rng(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick(list, random) {
  return list[Math.floor(random() * list.length)];
}

function quotesWith(k) {
  return data.quotes.filter((q) => q.keywords.some((kw) => kw.k === k));
}

function approx(actual, expected, msg) {
  assert.ok(Math.abs(actual - expected) < 1e-6, `${msg}: expected ${expected}, got ${actual}`);
}

test('1. Labour, empty book: 5 candidates, Q21 is shown', () => {
  const r = engine.next('Labour', []);
  assert.equal(r.direct, true);
  assert.equal(r.ranking.length, 5);
  const ps = r.ranking.map((c) => c.P);
  approx(ps[0], 1.0 / 3.8, 'P of 1st place');
  approx(ps[1], 0.8 / 3.8, 'P of 2nd place (a)');
  approx(ps[2], 0.8 / 3.8, 'P of 2nd place (b)');
  approx(ps[3], 0.6 / 3.8, 'P of 3rd place (a)');
  approx(ps[4], 0.6 / 3.8, 'P of 3rd place (b)');
  approx(ps.reduce((s, p) => s + p, 0), 1, 'sum of probabilities');
  assert.equal(r.quote.id, 'Q21');
});

test('2. Agency, empty book: 3 × 23.8% and 2 × 14.3%, one of the three in 1st place is shown', () => {
  const firsts = quotesWith('Agency')
    .filter((q) => q.keywords[0].k === 'Agency')
    .map((q) => q.id);
  assert.equal(firsts.length, 3);
  const seen = new Set();
  for (let i = 0; i < 200; i++) {
    const r = createEngine(data, { random: rng(i + 1) }).next('Agency', []);
    assert.equal(r.ranking.length, 5);
    r.ranking.slice(0, 3).forEach((c) => approx(c.P, 1.0 / 4.2, 'P of 1st place'));
    r.ranking.slice(3).forEach((c) => approx(c.P, 0.6 / 4.2, 'P of 3rd place'));
    assert.ok(firsts.includes(r.quote.id), `${r.quote.id} does not have Agency in 1st place`);
    seen.add(r.quote.id);
  }
  // The draw must reach all three tied quotations
  assert.equal(seen.size, 3);
});

test('3. Invariant (3000 walks of 25 steps): always shows the highest available W(k, q)', () => {
  const random = rng(2026);
  const e = createEngine(data, { random });
  for (let walk = 0; walk < 3000; walk++) {
    const H = [];
    // Half of the walks follow the interface (pick one of the 3 keywords of the last quotation);
    // the other half pick any of the 24 keywords at each step.
    const free = walk % 2 === 1;
    for (let step = 0; step < 25; step++) {
      const last = H.length ? e.quote(H[H.length - 1]) : null;
      const k = free || !last ? pick(data.keywords, random) : pick(last.keywords, random).k;
      const unread = data.quotes.filter((q) => !H.includes(q.id));
      const maxW = Math.max(...unread.map((q) => e.W(k, q.id)));
      const r = e.next(k, H);
      if (maxW > 0) {
        assert.equal(r.direct, true);
        assert.ok(
          Math.abs(e.W(k, r.quote.id) - maxW) < EPS,
          `walk ${walk}, step ${step}: ${k} → ${r.quote.id} (W=${e.W(k, r.quote.id)}), max ${maxW}`
        );
      } else {
        assert.equal(r.direct, false);
      }
      H.push(r.quote.id);
    }
  }
});

test('4. No repeats: after 25 steps every quotation is used exactly once', () => {
  const random = rng(7);
  const e = createEngine(data, { random });
  for (let walk = 0; walk < 500; walk++) {
    const H = [];
    for (let step = 0; step < 25; step++) {
      const r = e.next(pick(data.keywords, random), H);
      assert.ok(r.quote, 'expected a quotation');
      assert.ok(!H.includes(r.quote.id), `${r.quote.id} repeated`);
      H.push(r.quote.id);
    }
    assert.equal(new Set(H).size, 25);
    // After 25 there is nothing left to show
    assert.equal(e.next('Agency', H).quote, null);
  }
});

test('5. Dead end: an exhausted keyword returns direct = false and a valid quotation', () => {
  for (const k of data.keywords) {
    const H = quotesWith(k).map((q) => q.id);
    const r = engine.next(k, H);
    assert.equal(r.direct, false, `${k}: expected a dead end`);
    assert.ok(r.quote, `${k}: expected a quotation`);
    assert.ok(!H.includes(r.quote.id), `${k}: repeated quotation`);
    assert.equal(engine.W(k, r.quote.id), 0);
    approx(r.ranking.reduce((s, c) => s + c.P, 0), 1, `${k}: sum of probabilities`);
  }
});

test('6. Count of distinct books (every tie branch): 25, 78, 214, 602, 1597', () => {
  // Follows the interface: the 1st keyword is any of the 24; then one of the 3 keywords
  // of the last quotation. Counts distinct sequences of quotations.
  const expected = [25, 78, 214, 602, 1597];
  let level = [[]]; // distinct books of length n (prefixes)
  const counts = [];
  for (let n = 1; n <= expected.length; n++) {
    const nextLevel = [];
    for (const H of level) {
      const options = new Set();
      const words = H.length
        ? engine.quote(H[H.length - 1]).keywords.map((kw) => kw.k)
        : data.keywords;
      for (const k of words) engine.possible(k, H).forEach((id) => options.add(id));
      for (const id of options) nextLevel.push(H.concat(id));
    }
    counts.push(nextLevel.length);
    level = nextLevel;
  }
  assert.deepEqual(counts, expected);
});
