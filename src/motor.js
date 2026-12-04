/*
 * motor.js — a lógica de [Un]Titled.
 *
 * Módulo puro: não usa o DOM. Funciona no browser (window.Motor) e em Node
 * (require('./src/motor.js')).
 *
 * A única regra é a probabilidade, calculada só com as palavras-chave.
 * Autor, capítulo, secção ou ordem das citações no PDF não entram em nenhum cálculo.
 *
 * Notação (igual à da especificação):
 *   W(k, q)  peso da palavra k na citação q: 1.0 (1.ª), 0.8 (2.ª), 0.6 (3.ª), 0 se não tiver
 *   H        lista ordenada dos ids já no livro; o último é o mais recente
 *   k        palavra escolhida pelo leitor
 *   "por ler" citações que não estão em H
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.Motor = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /** Tolerância para comparar números de vírgula flutuante. */
  var EPS = 1e-9;

  /** Fator de esquecimento da memória: a citação lida há r passos conta 0.6^r. */
  var DECAIMENTO = 0.6;

  /**
   * Cria um motor para um conjunto de dados (o conteúdo de data/citacoes.json).
   * opts.random: função que devolve um número em [0, 1); por omissão Math.random.
   * Só é usada para o sorteio nos empates.
   */
  function criarMotor(data, opts) {
    var random = (opts && opts.random) || Math.random;
    var quotes = data.quotes;
    var keywords = data.keywords;

    // Índices de acesso rápido
    var porId = {};
    // pesos[id][palavra] = W(palavra, citação)
    var pesos = {};
    quotes.forEach(function (q) {
      porId[q.id] = q;
      pesos[q.id] = {};
      q.keywords.forEach(function (kw) {
        pesos[q.id][kw.k] = kw.w;
      });
    });

    /** W(k, q): peso da palavra k na citação q (0 se a citação não a tiver). */
    function W(k, qid) {
      return pesos[qid][k] || 0;
    }

    /**
     * S(a, b) = Σ_q W(a, q) · W(b, q), para a ≠ b.
     * Mede quanto duas palavras costumam aparecer juntas nas mesmas citações.
     * Calcula-se uma vez, sobre as 25 citações.
     */
    var coocorrencia = {};
    keywords.forEach(function (a) {
      coocorrencia[a] = {};
      keywords.forEach(function (b) {
        if (a === b) return;
        var soma = 0;
        quotes.forEach(function (q) {
          soma += W(a, q.id) * W(b, q.id);
        });
        coocorrencia[a][b] = soma;
      });
    });
    function S(a, b) {
      if (a === b) return 0;
      return (coocorrencia[a] && coocorrencia[a][b]) || 0;
    }

    /**
     * Memória do leitor (só para desempatar):
     * mem(q) = Σ_{r=0}^{|H|-1} 0.6^r · Σ_{x ∈ palavras de H[r]} W(x, H[r]) · W(x, q)
     * com r = 0 a citação lida mais recentemente.
     */
    function mem(qid, H) {
      var total = 0;
      for (var r = 0; r < H.length; r++) {
        var lida = porId[H[H.length - 1 - r]]; // r = 0 → a última de H
        var partilha = 0;
        lida.keywords.forEach(function (kw) {
          partilha += kw.w * W(kw.k, qid);
        });
        total += Math.pow(DECAIMENTO, r) * partilha;
      }
      return total;
    }

    /**
     * Calcula a lista ordenada de candidatas para a palavra k e o histórico H,
     * sem sortear: os empates totais ficam lado a lado, pela ordem original.
     * Devolve { ranking, direct }.
     */
    function calcular(k, H) {
      if (keywords.indexOf(k) === -1) {
        throw new Error('Palavra-chave desconhecida: ' + k);
      }
      var lidas = {};
      H.forEach(function (id) {
        lidas[id] = true;
      });
      var porLer = quotes.filter(function (q) {
        return !lidas[q.id];
      });
      if (porLer.length === 0) {
        return { ranking: [], direct: false };
      }

      var candidatas;
      var direct;

      // 1. Caso normal: há citações por ler com W(k, q) > 0.
      //    base(q) = W(k, q), só para essas citações.
      var comK = porLer.filter(function (q) {
        return W(k, q.id) > 0;
      });
      if (comK.length > 0) {
        direct = true;
        candidatas = comK.map(function (q) {
          return { id: q.id, base: W(k, q.id) };
        });
      } else {
        // 2. Caso sem saída: nenhuma citação por ler tem k.
        //    base(q) = Σ_{x ∈ palavras de q} W(x, q) · S(k, x), para todas as por ler.
        direct = false;
        candidatas = porLer
          .map(function (q) {
            var base = 0;
            q.keywords.forEach(function (kw) {
              base += kw.w * S(k, kw.k);
            });
            return { id: q.id, base: base };
          })
          .filter(function (c) {
            return c.base > EPS;
          });
        //    Se nenhuma tiver base > 0, todas as por ler entram com base = 1.
        if (candidatas.length === 0) {
          candidatas = porLer.map(function (q) {
            return { id: q.id, base: 1 };
          });
        }
      }

      // 3. Probabilidade: P(q) = base(q) / Σ base, sobre as candidatas (soma 1).
      var somaBase = candidatas.reduce(function (s, c) {
        return s + c.base;
      }, 0);
      // 4. Memória do leitor, para desempatar.
      var ranking = candidatas.map(function (c) {
        return { id: c.id, base: c.base, P: c.base / somaBase, mem: mem(c.id, H) };
      });

      // 5. Ordenação: P descendente; em empate de P, mem descendente.
      //    (sort estável: os empates totais mantêm-se juntos, para serem sorteados depois)
      ranking.sort(comparar);
      return { ranking: ranking, direct: direct, somaBase: somaBase };
    }

    /** Ordena por P e depois por mem (descendente), com tolerância EPS. */
    function comparar(a, b) {
      if (Math.abs(a.P - b.P) > EPS) return b.P - a.P;
      if (Math.abs(a.mem - b.mem) > EPS) return b.mem - a.mem;
      return 0;
    }

    /** As candidatas no topo empatadas em P e em mem com a primeira (os ramos possíveis). */
    function empatadasNoTopo(ranking) {
      if (ranking.length === 0) return [];
      return ranking.filter(function (c) {
        return comparar(c, ranking[0]) === 0;
      });
    }

    /**
     * next(k, H) → { quote, ranking, direct, somaBase, desempate }
     *   quote     a citação mostrada (objeto completo), ou null se já não houver por ler
     *   ranking   todas as candidatas, ordenadas, com id, P e mem
     *   direct    true no caso normal, false no caso sem saída
     *   desempate 'nenhum' | 'memoria' | 'sorteio': como se escolheu a primeira
     */
    function next(k, H) {
      var r = calcular(k, H || []);
      var ranking = r.ranking;
      if (ranking.length === 0) {
        return { quote: null, ranking: [], direct: false, somaBase: 0, desempate: 'nenhum' };
      }

      // Empate em P e em mem: sorteio aleatório uniforme entre as empatadas no topo.
      // Os blocos empatados mais abaixo também são baralhados, para o ranking
      // não favorecer nenhuma citação pela ordem do ficheiro.
      var baralhado = [];
      var i = 0;
      while (i < ranking.length) {
        var j = i + 1;
        while (j < ranking.length && comparar(ranking[i], ranking[j]) === 0) j++;
        baralhado = baralhado.concat(baralhar(ranking.slice(i, j)));
        i = j;
      }

      var desempate = 'nenhum';
      if (baralhado.length > 1 && Math.abs(baralhado[0].P - baralhado[1].P) <= EPS) {
        desempate = Math.abs(baralhado[0].mem - baralhado[1].mem) > EPS ? 'memoria' : 'sorteio';
      }

      return {
        quote: porId[baralhado[0].id],
        ranking: baralhado.map(function (c) {
          return { id: c.id, P: c.P, mem: c.mem, base: c.base };
        }),
        direct: r.direct,
        somaBase: r.somaBase,
        desempate: desempate
      };
    }

    /** Fisher–Yates com a função random do motor. */
    function baralhar(lista) {
      var a = lista.slice();
      for (var i = a.length - 1; i > 0; i--) {
        var j = Math.floor(random() * (i + 1));
        var t = a[i];
        a[i] = a[j];
        a[j] = t;
      }
      return a;
    }

    /**
     * Todas as citações que podem aparecer a seguir a H para a palavra k,
     * incluindo todos os ramos de empate (útil para testes e contagens).
     */
    function possiveis(k, H) {
      return empatadasNoTopo(calcular(k, H || []).ranking).map(function (c) {
        return c.id;
      });
    }

    return {
      next: next,
      possiveis: possiveis,
      W: W,
      S: S,
      mem: mem,
      quote: function (id) {
        return porId[id];
      },
      keywords: keywords.slice(),
      total: quotes.length,
      EPS: EPS
    };
  }

  return { criarMotor: criarMotor };
});
