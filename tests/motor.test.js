// Testes do motor. Correr com:  node --test
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');

const { criarMotor } = require('../src/motor.js');
const data = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'citacoes.json'), 'utf8'));

const motor = criarMotor(data);
const EPS = 1e-9;

/** Gerador pseudo-aleatório reprodutível (mulberry32). */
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
  assert.ok(Math.abs(actual - expected) < 1e-6, `${msg}: esperava ${expected}, obtive ${actual}`);
}

test('1. Labour, livro vazio: 5 candidatas, aparece Q21', () => {
  const r = motor.next('Labour', []);
  assert.equal(r.direct, true);
  assert.equal(r.ranking.length, 5);
  const ps = r.ranking.map((c) => c.P);
  approx(ps[0], 1.0 / 3.8, 'P do 1.º lugar');
  approx(ps[1], 0.8 / 3.8, 'P do 2.º lugar (a)');
  approx(ps[2], 0.8 / 3.8, 'P do 2.º lugar (b)');
  approx(ps[3], 0.6 / 3.8, 'P do 3.º lugar (a)');
  approx(ps[4], 0.6 / 3.8, 'P do 3.º lugar (b)');
  approx(ps.reduce((s, p) => s + p, 0), 1, 'soma das probabilidades');
  assert.equal(r.quote.id, 'Q21');
});

test('2. Agency, livro vazio: 3 × 23,8% e 2 × 14,3%, aparece uma das três em 1.º', () => {
  const primeiros = quotesWith('Agency')
    .filter((q) => q.keywords[0].k === 'Agency')
    .map((q) => q.id);
  assert.equal(primeiros.length, 3);
  const vistas = new Set();
  for (let i = 0; i < 200; i++) {
    const r = criarMotor(data, { random: rng(i + 1) }).next('Agency', []);
    assert.equal(r.ranking.length, 5);
    r.ranking.slice(0, 3).forEach((c) => approx(c.P, 1.0 / 4.2, 'P do 1.º lugar'));
    r.ranking.slice(3).forEach((c) => approx(c.P, 0.6 / 4.2, 'P do 3.º lugar'));
    assert.ok(primeiros.includes(r.quote.id), `${r.quote.id} não tem Agency em 1.º lugar`);
    vistas.add(r.quote.id);
  }
  // O sorteio deve chegar às três empatadas
  assert.equal(vistas.size, 3);
});

test('3. Invariante (3000 percursos de 25 passos): mostra sempre o maior W(k, q) disponível', () => {
  const random = rng(2026);
  const m = criarMotor(data, { random });
  for (let walk = 0; walk < 3000; walk++) {
    const H = [];
    // Metade dos percursos segue a interface (escolhe uma das 3 palavras da última citação);
    // a outra metade escolhe qualquer uma das 24 palavras em cada passo.
    const livre = walk % 2 === 1;
    for (let step = 0; step < 25; step++) {
      const ultima = H.length ? m.quote(H[H.length - 1]) : null;
      const k = livre || !ultima ? pick(data.keywords, random) : pick(ultima.keywords, random).k;
      const porLer = data.quotes.filter((q) => !H.includes(q.id));
      const maxW = Math.max(...porLer.map((q) => m.W(k, q.id)));
      const r = m.next(k, H);
      if (maxW > 0) {
        assert.equal(r.direct, true);
        assert.ok(
          Math.abs(m.W(k, r.quote.id) - maxW) < EPS,
          `percurso ${walk}, passo ${step}: ${k} → ${r.quote.id} (W=${m.W(k, r.quote.id)}), máximo ${maxW}`
        );
      } else {
        assert.equal(r.direct, false);
      }
      H.push(r.quote.id);
    }
  }
});

test('4. Sem repetições: ao fim de 25 passos estão todas usadas, uma vez cada', () => {
  const random = rng(7);
  const m = criarMotor(data, { random });
  for (let walk = 0; walk < 500; walk++) {
    const H = [];
    for (let step = 0; step < 25; step++) {
      const r = m.next(pick(data.keywords, random), H);
      assert.ok(r.quote, 'devia haver uma citação');
      assert.ok(!H.includes(r.quote.id), `${r.quote.id} repetida`);
      H.push(r.quote.id);
    }
    assert.equal(new Set(H).size, 25);
    // Depois de 25, já não há nada para mostrar
    assert.equal(m.next('Agency', H).quote, null);
  }
});

test('5. Caso sem saída: palavra esgotada devolve direct = false e uma citação válida', () => {
  for (const k of data.keywords) {
    const H = quotesWith(k).map((q) => q.id);
    const r = motor.next(k, H);
    assert.equal(r.direct, false, `${k}: devia ser caso sem saída`);
    assert.ok(r.quote, `${k}: devia devolver uma citação`);
    assert.ok(!H.includes(r.quote.id), `${k}: citação repetida`);
    assert.equal(motor.W(k, r.quote.id), 0);
    approx(r.ranking.reduce((s, c) => s + c.P, 0), 1, `${k}: soma das probabilidades`);
  }
});

test('6. Contagem de livros distintos (todos os ramos de empate): 25, 80, 225, 639, 1715', () => {
  // Segue a interface: a 1.ª palavra é qualquer uma das 24; depois, uma das 3 palavras
  // da última citação. Conta sequências distintas de citações.
  const esperado = [25, 80, 225, 639, 1715];
  let nivel = [[]]; // livros distintos de comprimento n (prefixos)
  const contagens = [];
  for (let n = 1; n <= esperado.length; n++) {
    const seguinte = [];
    for (const H of nivel) {
      const opcoes = new Set();
      const palavras = H.length
        ? motor.quote(H[H.length - 1]).keywords.map((kw) => kw.k)
        : data.keywords;
      for (const k of palavras) motor.possiveis(k, H).forEach((id) => opcoes.add(id));
      for (const id of opcoes) seguinte.push(H.concat(id));
    }
    contagens.push(seguinte.length);
    nivel = seguinte;
  }
  assert.deepEqual(contagens, esperado);
});
