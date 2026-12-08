/*
 * engine.js — the selection logic of [Un]Titled.
 *
 * Pure module: it does not touch the DOM. Works in the browser (window.Engine)
 * and in Node (require('./src/engine.js')).
 *
 * The only rule is probability, computed from the keywords alone.
 * Author, chapter, section or the order of the quotations in the PDF never enter any calculation.
 *
 * Notation (same as the specification):
 *   W(k, q)  weight of keyword k in quotation q: 1.0 (1st), 0.8 (2nd), 0.6 (3rd), 0 if absent
 *   H        ordered list of the ids already in the book; the last one is the most recent
 *   k        keyword chosen by the reader
 *   "unread" quotations that are not in H
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.Engine = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /** Tolerance for floating-point comparisons. */
  var EPS = 1e-9;

  /** Memory decay factor: the quotation read r steps ago counts 0.6^r. */
  var DECAY = 0.6;

  /**
   * Creates an engine for a dataset (the contents of data/quotations.json).
   * opts.random: function returning a number in [0, 1); defaults to Math.random.
   * Only used to break full ties.
   */
  function createEngine(data, opts) {
    var random = (opts && opts.random) || Math.random;
    var quotes = data.quotes;
    var keywords = data.keywords;

    // Fast lookup tables
    var byId = {};
    // weights[id][keyword] = W(keyword, quotation)
    var weights = {};
    quotes.forEach(function (q) {
      byId[q.id] = q;
      weights[q.id] = {};
      q.keywords.forEach(function (kw) {
        weights[q.id][kw.k] = kw.w;
      });
    });

    /** W(k, q): weight of keyword k in quotation q (0 if the quotation does not have it). */
    function W(k, qid) {
      return weights[qid][k] || 0;
    }

    /**
     * S(a, b) = Σ_q W(a, q) · W(b, q), for a ≠ b.
     * Measures how often two keywords appear together in the same quotations.
     * Computed once, over all 25 quotations.
     */
    var cooccurrence = {};
    keywords.forEach(function (a) {
      cooccurrence[a] = {};
      keywords.forEach(function (b) {
        if (a === b) return;
        var sum = 0;
        quotes.forEach(function (q) {
          sum += W(a, q.id) * W(b, q.id);
        });
        cooccurrence[a][b] = sum;
      });
    });
    function S(a, b) {
      if (a === b) return 0;
      return (cooccurrence[a] && cooccurrence[a][b]) || 0;
    }

    /**
     * Reader memory (only used to break ties):
     * mem(q) = Σ_{r=0}^{|H|-1} 0.6^r · Σ_{x ∈ keywords of H[r]} W(x, H[r]) · W(x, q)
     * with r = 0 the most recently read quotation.
     */
    function mem(qid, H) {
      var total = 0;
      for (var r = 0; r < H.length; r++) {
        var read = byId[H[H.length - 1 - r]]; // r = 0 → the last one in H
        var shared = 0;
        read.keywords.forEach(function (kw) {
          shared += kw.w * W(kw.k, qid);
        });
        total += Math.pow(DECAY, r) * shared;
      }
      return total;
    }

    /**
     * Computes the ordered list of candidates for keyword k and history H,
     * without drawing: full ties stay side by side, in their original order.
     * Returns { ranking, direct, baseSum }.
     */
    function compute(k, H) {
      if (keywords.indexOf(k) === -1) {
        throw new Error('Unknown keyword: ' + k);
      }
      var read = {};
      H.forEach(function (id) {
        read[id] = true;
      });
      var unread = quotes.filter(function (q) {
        return !read[q.id];
      });
      if (unread.length === 0) {
        return { ranking: [], direct: false };
      }

      var candidates;
      var direct;

      // 1. Normal case: there are unread quotations with W(k, q) > 0.
      //    base(q) = W(k, q), for those quotations only.
      var withK = unread.filter(function (q) {
        return W(k, q.id) > 0;
      });
      if (withK.length > 0) {
        direct = true;
        candidates = withK.map(function (q) {
          return { id: q.id, base: W(k, q.id) };
        });
      } else {
        // 2. Dead end: no unread quotation has k.
        //    base(q) = Σ_{x ∈ keywords of q} W(x, q) · S(k, x), for every unread quotation.
        direct = false;
        candidates = unread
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
        //    If none has base > 0, every unread quotation enters with base = 1.
        if (candidates.length === 0) {
          candidates = unread.map(function (q) {
            return { id: q.id, base: 1 };
          });
        }
      }

      // 3. Probability: P(q) = base(q) / Σ base, over the candidates (sums to 1).
      var baseSum = candidates.reduce(function (s, c) {
        return s + c.base;
      }, 0);
      // 4. Reader memory, for tie-breaking.
      var ranking = candidates.map(function (c) {
        return { id: c.id, base: c.base, P: c.base / baseSum, mem: mem(c.id, H) };
      });

      // 5. Ordering: P descending; on equal P, mem descending.
      //    (stable sort: full ties stay together, to be drawn later)
      ranking.sort(compare);
      return { ranking: ranking, direct: direct, baseSum: baseSum };
    }

    /** Orders by P, then by mem (descending), with tolerance EPS. */
    function compare(a, b) {
      if (Math.abs(a.P - b.P) > EPS) return b.P - a.P;
      if (Math.abs(a.mem - b.mem) > EPS) return b.mem - a.mem;
      return 0;
    }

    /** Candidates at the top tied in P and mem with the first one (the possible branches). */
    function tiedAtTop(ranking) {
      if (ranking.length === 0) return [];
      return ranking.filter(function (c) {
        return compare(c, ranking[0]) === 0;
      });
    }

    /**
     * next(k, H) → { quote, ranking, direct, baseSum, tieBreak }
     *   quote     the quotation shown (full object), or null if none is left unread
     *   ranking   every candidate, ordered, with id, P and mem
     *   direct    true in the normal case, false in the dead-end case
     *   tieBreak  'none' | 'memory' | 'draw': how the first one was chosen
     */
    function next(k, H) {
      var r = compute(k, H || []);
      var ranking = r.ranking;
      if (ranking.length === 0) {
        return { quote: null, ranking: [], direct: false, baseSum: 0, tieBreak: 'none' };
      }

      // Tie in P and mem: uniform random draw among the tied candidates at the top.
      // Tied blocks further down are shuffled too, so the ranking never
      // favours a quotation because of its position in the file.
      var shuffled = [];
      var i = 0;
      while (i < ranking.length) {
        var j = i + 1;
        while (j < ranking.length && compare(ranking[i], ranking[j]) === 0) j++;
        shuffled = shuffled.concat(shuffle(ranking.slice(i, j)));
        i = j;
      }

      var tieBreak = 'none';
      if (shuffled.length > 1 && Math.abs(shuffled[0].P - shuffled[1].P) <= EPS) {
        tieBreak = Math.abs(shuffled[0].mem - shuffled[1].mem) > EPS ? 'memory' : 'draw';
      }

      return {
        quote: byId[shuffled[0].id],
        ranking: shuffled.map(function (c) {
          return { id: c.id, P: c.P, mem: c.mem, base: c.base };
        }),
        direct: r.direct,
        baseSum: r.baseSum,
        tieBreak: tieBreak
      };
    }

    /** Fisher–Yates shuffle using the engine's random function. */
    function shuffle(list) {
      var a = list.slice();
      for (var i = a.length - 1; i > 0; i--) {
        var j = Math.floor(random() * (i + 1));
        var t = a[i];
        a[i] = a[j];
        a[j] = t;
      }
      return a;
    }

    /**
     * Every quotation that may come after H for keyword k,
     * including every tie branch (useful for tests and counts).
     */
    function possible(k, H) {
      return tiedAtTop(compute(k, H || []).ranking).map(function (c) {
        return c.id;
      });
    }

    return {
      next: next,
      possible: possible,
      W: W,
      S: S,
      mem: mem,
      quote: function (id) {
        return byId[id];
      },
      keywords: keywords.slice(),
      total: quotes.length,
      EPS: EPS
    };
  }

  return { createEngine: createEngine };
});
