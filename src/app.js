/*
 * app.js — the Untitled interface.
 * All of the selection logic lives in engine.js; this file only renders and keeps the book.
 */
(function () {
  'use strict';

  var data = window.QUOTATIONS;
  var engine = window.Engine.createEngine(data);
  var TOTAL = data.quotes.length; // "Create Book" is enabled once every citation has been selected
  // Subtitle of the printed book's second page, in three lines
  var SUBTITLE_LINES = ['Perspectives On', 'Artificial Intelligence And', 'Creative Practice'];

  // The reader's book: one entry per citation, in the order chosen.
  // { id, k (keyword that led to it) }
  var book = [];

  var $ = function (id) {
    return document.getElementById(id);
  };

  /** Creates an element. children: text, node, or a list of them. */
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (a) {
        if (a === 'class') node.className = attrs[a];
        else if (a === 'text') node.textContent = attrs[a];
        else if (a.slice(0, 2) === 'on') node.addEventListener(a.slice(2), attrs[a]);
        else if (attrs[a] !== false && attrs[a] != null) node.setAttribute(a, attrs[a] === true ? '' : attrs[a]);
      });
    }
    [].concat(children || []).forEach(function (c) {
      if (c == null) return;
      node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return node;
  }

  function showScreen(id) {
    ['start', 'reading', 'book'].forEach(function (s) {
      $(s).hidden = s !== id;
    });
  }

  // ---------- Notes and bibliography (Chicago Manual of Style, notes and bibliography) ----------

  /** Text with *italics* → list of strings and <em> elements. */
  function richText(str) {
    return str.split(/\*([^*]+)\*/).map(function (part, i) {
      return i % 2 ? el('em', { text: part }) : part;
    });
  }

  /**
   * Note for the i-th citation of the book (numbered 1, 2, 3… in reading order):
   * the full note the first time a source appears, the shortened note afterwards.
   */
  function noteFor(entries, i) {
    var q = engine.quote(entries[i].id);
    var seen = entries.slice(0, i).some(function (e) {
      return engine.quote(e.id).bibliography === q.bibliography;
    });
    return [i + 1 + '. '].concat(richText(seen ? q.note_short : q.note));
  }

  /** Bibliography entries, alphabetical; a repeated author is replaced by a 3-em dash. */
  function bibliography(quotes) {
    var key = function (s) {
      return s.replace(/[*“”‘’]/g, '').replace(/\. (The|A|An) /, '. ');
    };
    var list = [];
    quotes.forEach(function (q) {
      if (list.indexOf(q.bibliography) < 0) list.push(q.bibliography);
    });
    list.sort(function (a, b) {
      return key(a).localeCompare(key(b), 'en');
    });
    var previous = null;
    return list.map(function (entry) {
      var author = entry.match(/^[^.]+\./)[0];
      var text = author === previous ? '———.' + entry.slice(author.length) : entry;
      previous = author;
      return el('li', null, richText(text));
    });
  }

  function bookQuotes(entries) {
    return entries.map(function (e) {
      return engine.quote(e.id);
    });
  }

  function cssNumber(name, fallback) {
    return parseFloat(getComputedStyle(document.documentElement).getPropertyValue(name)) || fallback;
  }

  /** Free space at the top, below the title (set in the CSS: --safe-top). */
  function safeTop() {
    return cssNumber('--safe-top', 160);
  }

  /**
   * Space before the 1st citation and after the last: enough to centre them on screen,
   * without ever sitting under the title. A single citation that fits on screen does not scroll.
   */
  function adjustSpacing() {
    var trail = $('trail');
    var entries = trail.children;
    if (!entries.length) {
      trail.style.paddingTop = trail.style.paddingBottom = '';
      return;
    }
    var visible = $('trail-scroll').clientHeight;
    if (!visible) return; // hidden screen: adjusted when it is shown again
    var safeBottom = cssNumber('--safe-bottom', 120);
    var first = entries[0].offsetHeight;
    var last = entries[entries.length - 1].offsetHeight;
    trail.style.paddingTop = Math.max(safeTop(), (visible - first) / 2) + 'px';
    trail.style.paddingBottom = Math.max(safeBottom, (visible - last) / 2) + 'px';
  }

  function reduceMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  /**
   * Scrolls the reading screen to entry li, centred on screen.
   * If the citation is taller than the free space, aligns it just below the title.
   */
  function scrollToEntry(li, smooth) {
    var scroller = $('trail-scroll');
    var visible = scroller.clientHeight;
    var safe = safeTop();
    var top = li.offsetTop + $('trail').offsetTop; // the list is the entry's offsetParent
    var target = li.offsetHeight <= visible - 2 * safe
      ? top + li.offsetHeight / 2 - visible / 2
      : top - safe;
    scroller.scrollTo({ top: target, behavior: smooth && !reduceMotion() ? 'smooth' : 'auto' });
  }

  // ---------- Start ----------

  var INTRO_TEXT = $('instructions').textContent.trim();
  var TYPE_MIN = 38;          // ms per letter (plus a little at random): slow enough to read while typing
  var TYPE_VARIATION = 24;
  var PAUSE_PERIOD = 450;     // pause after a full stop
  var PAUSE_COMMA = 220;
  var EXPLORE_DELAY = 1200;   // ms between the end of the text and "Explore"
  var GROUP_SIZE = 6;         // start words that get the effect together (24 words: 4 groups)
  var GROUP_TURN = 6000;      // ms during which each group has the effect
  var introTimer = null;
  var typing = false;
  var shimmerTimer = null;
  var shimmerQueue = [];      // groups still to come in this round
  var shimmerGroup = [];      // the group that has the effect now
  var resizeTimer = null;

  function shuffle(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /** Restarts an element's shimmer, so the light sweeps through as soon as it gets the effect. */
  function restartShimmer(elem) {
    elem.style.animation = 'none';
    void elem.offsetWidth;
    elem.style.animation = '';
  }

  /** Opening text typed out like a typewriter; "Explore" appears at the end. */
  function startIntro() {
    var p = $('instructions');
    var typed = document.createTextNode('');
    var cursor = el('span', { class: 'typing-cursor' });
    var rest = el('span', { class: 'untyped', text: INTRO_TEXT });
    p.textContent = '';
    // Screen readers read the whole text at once
    p.appendChild(el('span', { class: 'visually-hidden', text: INTRO_TEXT }));
    p.appendChild(el('span', { 'aria-hidden': 'true' }, [typed, cursor, rest]));

    var explore = $('explore');
    explore.classList.remove('visible', 'shimmering');
    $('intro').hidden = false;
    $('intro').classList.remove('leaving');

    var i = 0;
    typing = true;

    function finish() {
      clearTimeout(introTimer);
      typing = false;
      typed.data = INTRO_TEXT;
      rest.textContent = '';
      introTimer = setTimeout(function () {
        cursor.classList.add('faded');
        restartShimmer(explore);
        explore.classList.add('visible', 'shimmering');
      }, reduceMotion() ? 0 : EXPLORE_DELAY);
    }

    function step() {
      i++;
      typed.data = INTRO_TEXT.slice(0, i);
      rest.textContent = INTRO_TEXT.slice(i);
      if (i >= INTRO_TEXT.length) return finish();
      var c = INTRO_TEXT.charAt(i - 1);
      var wait = TYPE_MIN + Math.random() * TYPE_VARIATION;
      if (c === '.') wait += PAUSE_PERIOD;
      else if (c === ',') wait += PAUSE_COMMA;
      introTimer = setTimeout(step, wait);
    }

    startIntro.skip = finish;
    if (reduceMotion()) finish();
    else introTimer = setTimeout(step, 600);
  }

  /** Clicking the screen (or Enter/Space/Esc) while the text is typing shows it all. */
  function skipIntro(ev) {
    if (!typing) return;
    if (ev.type === 'keydown' && ['Enter', ' ', 'Escape'].indexOf(ev.key) < 0) return;
    if (ev.target.closest && ev.target.closest('#explore')) return;
    startIntro.skip();
  }

  /** Seeded pseudo-random generator: the same layout is repeated on resize. */
  function seededRandom(seed) {
    return function () {
      seed = (seed + 0x6d2b79f5) | 0;
      var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  var wordSeed = 1;

  /** The start words: the citations' font, scattered across the screen. */
  function buildStart() {
    var container = $('start-words');
    container.textContent = '';
    wordSeed = Math.floor(Math.random() * 4294967296);
    shuffle(data.keywords).forEach(function (k) {
      container.appendChild(
        el('button', {
          type: 'button',
          class: 'scattered-word keyword entering',
          text: k,
          onclick: function () {
            choose(k);
          }
        })
      );
    });
  }

  /** Distance between two boxes (0 if they touch); vertical counts more, because words are wide. */
  function boxDistance(a, b) {
    var dx = Math.max(0, a.x - (b.x + b.w), b.x - (a.x + a.w));
    var dy = Math.max(0, a.y - (b.y + b.h), b.y - (a.y + a.h));
    return Math.sqrt(dx * dx + 4 * dy * dy);
  }

  /**
   * Scatters the words over the free area of the screen (below the title, above the bottom bar),
   * in a balanced way: each word goes to the spot, among several random ones, furthest from the
   * words already placed and from the edges ("best candidate"). They never touch. If they do not
   * fit (phone), the area grows and scrolls.
   */
  function scatterWords() {
    var container = $('start-words');
    if (container.hidden) return;
    var section = $('start');
    var top = safeTop();
    var bottom = cssNumber('--safe-bottom', 120);
    var margin = cssNumber('--margin', 40);
    var buttons = [].slice.call(container.children);
    if (!buttons.length) return;

    // Boxes include padding around the letters; the visible part starts and ends a little inside
    var pad = parseFloat(getComputedStyle(buttons[0]).paddingTop) || 0;
    var boxes = buttons.map(function (b) {
      return { b: b, w: b.offsetWidth, h: b.offsetHeight };
    });
    // Widest first: they are the hardest to fit
    var order = boxes.slice().sort(function (p, q) {
      return q.w - p.w;
    });

    var W = container.clientWidth - 2 * margin;
    var letterHeight = boxes[0].h - 2 * pad;
    var area = boxes.reduce(function (s, c) {
      return s + (c.w + 48) * (letterHeight + 56);
    }, 0);
    var H = Math.max(section.clientHeight - top - bottom, area / W);
    var minGap = 24; // minimum distance between words

    for (var attempt = 0; attempt < 8; attempt++) {
      var rnd = seededRandom(wordSeed);
      var placed = [];
      var worst = Infinity;
      order.forEach(function (c) {
        var best = null;
        for (var k = 0; k < 80; k++) {
          var cand = {
            x: margin - pad + rnd() * Math.max(0, W - c.w + 2 * pad),
            y: top - pad + rnd() * Math.max(0, H - c.h + 2 * pad),
            w: c.w,
            h: c.h
          };
          // Distances are measured on the visible part (without padding)
          var vis = { x: cand.x + pad, y: cand.y + pad, w: cand.w - 2 * pad, h: cand.h - 2 * pad };
          var d = Infinity;
          placed.forEach(function (p) {
            d = Math.min(d, boxDistance(vis, p.vis));
          });
          // Keep away from the edges too, with less weight, so the whole area is used
          var edge = Math.min(vis.x - margin, margin + W - (vis.x + vis.w), vis.y - top, top + H - (vis.y + vis.h));
          var score = Math.min(d, 3 * edge + 60);
          if (!best || score > best.score) best = { pos: cand, vis: vis, score: score, d: d };
        }
        placed.push({ c: c, pos: best.pos, vis: best.vis });
        worst = Math.min(worst, best.d);
      });
      if (worst >= minGap || attempt === 7) {
        placed.forEach(function (p) {
          p.c.b.style.left = p.pos.x + 'px';
          p.c.b.style.top = p.pos.y + 'px';
        });
        break;
      }
      H *= 1.15; // they did not fit well: more space (with scroll)
    }
    container.style.height = Math.max(section.clientHeight, top + H + bottom) + 'px';
  }

  /** Shows the start words (fading in one by one) and starts the shimmer rotation. */
  function showWords() {
    clearTimeout(introTimer);
    typing = false;
    $('intro').hidden = true;
    var container = $('start-words');
    container.hidden = false;
    $('start').scrollTop = 0;
    scatterWords();
    var buttons = [].slice.call(container.children);
    var reduce = reduceMotion();
    shuffle(buttons).forEach(function (b, i) {
      b.style.setProperty('--delay', reduce ? '0s' : i * 0.06 + 's');
    });
    void container.offsetWidth;
    buttons.forEach(function (b) {
      b.classList.remove('entering');
    });
    stopShimmerRotation();
    shimmerTimer = setTimeout(rotateShimmer, reduce ? 0 : 2000);
  }

  /** "Explore": the text fades out and the words scatter across the screen. */
  function explore() {
    $('intro').classList.add('leaving');
    setTimeout(showWords, reduceMotion() ? 0 : 600);
  }

  /** Splits the words into random groups of GROUP_SIZE (new groups every round). The words that
   * have just had the effect go to the end, so the next group never repeats any of them. */
  function shimmerGroups(buttons, previous) {
    var order = shuffle(buttons).sort(function (a, b) {
      return (previous.indexOf(a) >= 0) - (previous.indexOf(b) >= 0);
    });
    var groups = [];
    for (var i = 0; i < order.length; i += GROUP_SIZE) groups.push(order.slice(i, i + GROUP_SIZE));
    return groups;
  }

  /** The effect moves from group to group (6 words at a time), in random order. Within a group the
   * light sweeps are slightly out of step, so the words do not move in lockstep. */
  function rotateShimmer() {
    var buttons = [].slice.call($('start-words').children);
    if (!buttons.length) return;
    var previous = shimmerGroup;
    previous.forEach(function (b) {
      b.classList.remove('shimmering');
    });
    if (!shimmerQueue.length) shimmerQueue = shimmerGroups(buttons, previous);
    shimmerGroup = shimmerQueue.shift();
    shimmerGroup.forEach(function (b) {
      restartShimmer(b);
      b.style.animationDelay = -(Math.random() * 2).toFixed(2) + 's';
      b.classList.add('shimmering');
    });
    shimmerTimer = setTimeout(rotateShimmer, GROUP_TURN);
  }

  function stopShimmerRotation() {
    clearTimeout(shimmerTimer);
    shimmerTimer = null;
    shimmerQueue = [];
    shimmerGroup.forEach(function (b) {
      b.classList.remove('shimmering');
    });
    shimmerGroup = [];
  }

  // ---------- Reading ----------

  /** The reader chose keyword k: ask the engine for the next citation. */
  function choose(k) {
    var H = book.map(function (e) {
      return e.id;
    });
    var result = engine.next(k, H);
    if (!result.quote) return;
    book.push({ id: result.quote.id, k: k });
    stopShimmerRotation();

    // The previous citation stops accepting clicks and marks the chosen keyword
    var trail = $('trail');
    var previous = trail.lastElementChild;
    if (previous) deactivateKeywords(previous, k);

    showScreen('reading');
    var li = renderEntry(book[book.length - 1], book.length);
    arrive(li);
    trail.appendChild(li);
    adjustSpacing();
    revealKeywords(li);
    updateCreateBook();
    drawTrailLine();

    window.requestAnimationFrame(function () {
      scrollToEntry(li, book.length > 1);
      li.focus({ preventScroll: true });
    });
  }

  /**
   * The new citation fades in while rising slightly (CSS .entry.new). While it arrives, the line
   * does not reach into it: once it has settled, the line is redrawn to its final position.
   */
  function arrive(li) {
    if (reduceMotion()) return;
    li.classList.add('arriving');
    var done = function () {
      if (!li.classList.contains('arriving')) return;
      li.classList.remove('arriving');
      drawTrailLine();
    };
    li.addEventListener('animationend', function (ev) {
      if (ev.target.classList.contains('entry-body')) done();
    });
    setTimeout(done, 2000); // in case the animation does not run
  }

  /**
   * The word or excerpt of the last citation that connects it to the previous one: the keyword
   * the reader chose, if the citation has it; otherwise one it shares with the previous citation;
   * otherwise its main keyword.
   */
  function connectingKeyword(q, k) {
    var ks = q.keywords.map(function (kw) {
      return kw.k;
    });
    if (ks.indexOf(k) >= 0) return k;
    var prev = book.length > 1 ? engine.quote(book[book.length - 2].id).keywords.map(function (kw) {
      return kw.k;
    }) : [];
    var shared = ks.filter(function (x) {
      return prev.indexOf(x) >= 0;
    });
    return shared.length ? shared[0] : ks[0];
  }

  /** The previous citation stops accepting clicks; the chosen excerpt stays marked. */
  function deactivateKeywords(li, chosen) {
    // A fast reader may choose before the citation has fully arrived: it settles at once
    li.classList.remove('new', 'arriving');
    li.querySelectorAll('.keyword').forEach(function (c) {
      c.classList.add('inactive');
      c.classList.remove('shimmering');
      c.removeAttribute('role');
      c.removeAttribute('tabindex');
      c.removeAttribute('aria-label');
      if (c.getAttribute('data-k') === chosen) c.classList.add('chosen');
    });
  }

  /**
   * Citation text with its 3 keywords clickable inside the text itself:
   * the word, if it appears; otherwise, the associated excerpt (positions computed by scripts/parse.py).
   */
  function textWithKeywords(q, active) {
    var p = el('p');
    var pos = 0;
    q.keywords
      .slice()
      .sort(function (a, b) {
        return a.start - b.start;
      })
      .forEach(function (kw) {
        if (kw.start > pos) p.appendChild(document.createTextNode(q.text.slice(pos, kw.start)));
        // revealKeywords() gives it the effect and makes it clickable as soon as the citation appears
        var span = el('span', { class: 'keyword' + (active ? '' : ' inactive'), 'data-k': kw.k, text: q.text.slice(kw.start, kw.end) });
        // Offsets the shimmer of the three keywords (they do not run in sync)
        span.style.animationDelay = -(p.querySelectorAll('.keyword').length * 3.3) + 's';
        p.appendChild(span);
        pos = kw.end;
      });
    if (pos < q.text.length) p.appendChild(document.createTextNode(q.text.slice(pos)));
    return p;
  }

  /** Gives a keyword the effect and makes it clickable. */
  function revealKeyword(c) {
    c.classList.add('shimmering');
    c.setAttribute('role', 'button');
    c.setAttribute('tabindex', '0');
    c.setAttribute('aria-label', c.textContent + ' — choose ' + c.getAttribute('data-k') + ' for the next citation');
  }

  /** The new citation's keywords are selectable straight away: no wait, all three at once. */
  function revealKeywords(li) {
    li.querySelectorAll('.keyword:not(.inactive)').forEach(revealKeyword);
  }

  /** Click (or Enter/Space) on an active excerpt: choose that keyword. */
  function onKeywordChoice(ev) {
    var span = ev.target.closest('.keyword');
    if (!span || span.classList.contains('inactive') || !span.hasAttribute('role')) return;
    if (ev.type === 'keydown') {
      if (ev.key !== 'Enter' && ev.key !== ' ') return;
      ev.preventDefault();
    }
    choose(span.getAttribute('data-k'));
  }

  function renderEntry(entry, n) {
    var q = engine.quote(entry.id);
    var last = n >= TOTAL;
    var text = textWithKeywords(q, !last);
    // Last citation: no more choices, but the word or excerpt that connects it to the previous
    // one is underlined (no effect: only Create Book has it), and the line runs through it on to
    // Create Book
    if (last) {
      var k = connectingKeyword(q, entry.k);
      text.querySelectorAll('.keyword').forEach(function (c) {
        if (c.getAttribute('data-k') === k) c.classList.add('chosen');
      });
    }

    return el('li', { class: 'entry new', tabindex: '-1', 'aria-label': 'Citation chosen by the word ' + entry.k }, [
      el('div', { class: 'entry-body' }, [
        el('blockquote', { class: 'quotation' }, text),
        el('p', { class: 'note' }, noteFor(book.slice(0, n), n - 1))
      ])
    ]);
  }

  // ---------- Create Book: appears with the first citation, enabled only at the last one ----------

  function updateCreateBook() {
    var button = $('create-book');
    var ready = book.length >= TOTAL;
    button.hidden = book.length === 0;
    button.disabled = !ready;
    // Once enabled it gets the keywords' shimmer effect
    if (ready && !button.classList.contains('shimmering')) restartShimmer(button);
    button.classList.toggle('shimmering', ready);
    $('create-book-status').textContent = book.length === 0 ? '' : ready
      ? 'All ' + TOTAL + ' citations selected. Create Book is now available.'
      : book.length + ' of ' + TOTAL + ' citations selected.';
  }

  // ---------- Dotted line joining the selected words and excerpts ----------

  // Centres of the chosen words and excerpts, in the list's content space (scroll included)
  var trailPoints = [];

  /**
   * Draws a thin, solid straight line through every chosen word or excerpt, from the first
   * citation on, in the order in which they were selected, always touching the middle of its
   * (first) word: see anchorRect.
   * When the last of the 25 citations has been selected, it
   * also runs from the last one to the Create Book button, so the reader is led there.
   * The SVG lives inside the scrolling area, behind the list, so the line scrolls together with
   * the text and always runs behind it. Points are in the coordinates of the scrolled content.
   */
  function drawTrailLine() {
    if ($('reading').hidden) return;
    var scroller = $('trail-scroll');
    var base = scroller.getBoundingClientRect();
    var scrollTop = scroller.scrollTop;
    // Not yet inside a citation that is still arriving (it is moving)
    trailPoints = [].map.call($('trail').querySelectorAll('.entry:not(.arriving) .keyword.chosen'), function (c) {
      var r = anchorRect(c);
      return { x: r.left + r.width / 2 - base.left, y: r.top + r.height / 2 - base.top + scrollTop };
    });
    $('trail-lines').style.height = scroller.scrollHeight + 'px';
    updateLine();
  }

  /**
   * Where the line touches a word or excerpt: the middle of its first word. An excerpt can wrap
   * over several lines, and the centre of its whole box may then fall between lines or on other
   * words; the first word is always on the text itself.
   */
  function anchorRect(c) {
    var node = c.firstChild;
    if (node && node.nodeType === 3) {
      var m = /[^\s“”"‘’'«»(),.;:!?]+/.exec(node.data);
      if (m) {
        var range = document.createRange();
        range.setStart(node, m.index);
        range.setEnd(node, m.index + m[0].length);
        var rects = range.getClientRects();
        if (rects.length && rects[0].width > 0) return rects[0];
      }
    }
    return c.getBoundingClientRect();
  }

  /**
   * Writes the line. The chosen items scroll with the content, but the Create Book button is
   * fixed, so the last segment (only once Create Book is enabled) is recomputed on scroll.
   */
  function updateLine() {
    var scroller = $('trail-scroll');
    var points = trailPoints.slice();
    var button = $('create-book');
    if (points.length && !button.disabled && !$('trail').querySelector('.arriving')) {
      var base = scroller.getBoundingClientRect();
      var r = button.getBoundingClientRect();
      points.push({ x: r.left + r.width / 2 - base.left, y: r.top + r.height / 2 - base.top + scroller.scrollTop });
    }
    var value = points.length > 1 ? points.map(function (p) {
      return p.x.toFixed(1) + ',' + p.y.toFixed(1);
    }).join(' ') : '';
    var line = $('trail-line');
    if (line.getAttribute('points') !== value) line.setAttribute('points', value);
  }

  /** On scroll, only the segment to Create Book moves: at most once per frame, and only when it exists. */
  var lineFrame = 0;
  function followScroll() {
    if (lineFrame || $('create-book').disabled || !trailPoints.length) return;
    lineFrame = window.requestAnimationFrame(function () {
      lineFrame = 0;
      updateLine();
    });
  }

  // ---------- Book: preview and printing ----------

  /** Builds the book's A5 pages in the given container (preview or print). */
  function buildBook(container) {
    container.textContent = '';
    if (book.length === 0) return;

    // Page 1, cover: the title only, on black
    container.appendChild(el('section', { class: 'page cover' }, el('p', { class: 'cover-title', text: 'Untitled' })));

    // Page 2: the clouds image over the whole page, with the subtitle
    container.appendChild(el('section', { class: 'page page-clouds' }, el(
          'p',
          { class: 'clouds-subtitle' },
          SUBTITLE_LINES.map(function (line) {
            return el('span', { text: line });
          })
        )));

    // One citation per page
    book.forEach(function (e, i) {
      var q = engine.quote(e.id);
      container.appendChild(
        el('section', { class: 'page page-quotation' }, [
          el('blockquote', { class: 'page-text' }, el('p', { text: q.text })),
          el('footer', { class: 'page-footer' }, el('p', { class: 'page-note' }, noteFor(book, i)))
        ])
      );
    });

    // Bibliography of the sources used in this book
    container.appendChild(
      el('section', { class: 'page page-references' }, [
        el('h2', { text: 'Bibliography' }),
        el('ul', { class: 'references-list' }, bibliography(bookQuotes(book)))
      ])
    );
  }

  function createBook() {
    if (book.length < TOTAL) return;
    var preview = $('book-preview');
    buildBook(preview);
    showScreen('book');
    preview.scrollTop = 0;
  }

  /** Back arrow: returns to the reading screen, at the last citation. */
  function backToReading() {
    if (book.length === 0) return;
    showScreen('reading');
    adjustSpacing();
    var last = $('trail').lastElementChild;
    if (last) scrollToEntry(last, false);
    drawTrailLine();
  }

  function newBook() {
    if (book.length && !window.confirm('Start a new book? The current book will be lost.')) return;
    resetBook();
  }

  /** Clears the book and returns to the start words (choose a word), as at the start of a new book. */
  function resetBook() {
    book = [];
    $('trail').textContent = '';
    trailPoints = [];
    $('trail-line').setAttribute('points', '');
    $('book-preview').textContent = '';
    $('book-print').textContent = '';
    updateCreateBook();
    showScreen('start');
    buildStart();
    showWords();
  }

  /** Printing (or cancelling) keeps the reader on the current screen: only New Book starts a new book. */
  function preparePrint() {
    buildBook($('book-print'));
  }

  function print() {
    preparePrint();
    window.print();
  }


  // ---------- About: the quotation-mark icon opens and closes it ----------

  function buildAbout() {
    var list = $('about-references');
    list.textContent = '';
    bibliography(data.quotes).forEach(function (li) {
      list.appendChild(li);
    });
  }

  function aboutIsOpen() {
    return !$('about').hidden;
  }

  function setAbout(open) {
    var toggle = $('about-toggle');
    $('about').hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close About' : 'About');
    // While the overlay is open, the rest of the page cannot be reached (the icon stays available)
    ['content', 'bottombar'].forEach(function (id) {
      if (open) $(id).setAttribute('inert', '');
      else $(id).removeAttribute('inert');
    });
    if (open) {
      var panel = $('about').querySelector('.about-panel');
      panel.scrollTop = 0;
      panel.focus({ preventScroll: true });
    } else {
      toggle.focus({ preventScroll: true });
    }
  }

  function toggleAbout() {
    setAbout(!aboutIsOpen());
  }

  // ---------- Wiring ----------

  $('print').addEventListener('click', print);
  $('back').addEventListener('click', backToReading);
  $('new-book').addEventListener('click', newBook);
  $('create-book').addEventListener('click', createBook);
  $('trail').addEventListener('click', onKeywordChoice);
  $('trail').addEventListener('keydown', onKeywordChoice);
  $('trail-scroll').addEventListener('scroll', followScroll, { passive: true });
  if (window.ResizeObserver) new ResizeObserver(function () {
    drawTrailLine();
  }).observe($('trail'));
  window.addEventListener('resize', function () {
    adjustSpacing();
    drawTrailLine();
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(scatterWords, 150);
  });
  $('explore').addEventListener('click', explore);
  $('start').addEventListener('click', skipIntro);
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && aboutIsOpen()) {
      setAbout(false);
      return;
    }
    if (!$('start').hidden) skipIntro(ev);
  });
  // Fonts change the height of the citations: recompute once they have loaded
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      adjustSpacing();
      scatterWords();
      drawTrailLine();
    });
  }
  $('about-toggle').addEventListener('click', toggleAbout);
  // Clicking outside the panel also closes the About overlay
  $('about').addEventListener('click', function (ev) {
    if (ev.target === ev.currentTarget) setAbout(false);
  });
  // Also with Cmd/Ctrl+P: the book pages are generated before printing
  window.addEventListener('beforeprint', preparePrint);

  buildStart();
  buildAbout();
  updateCreateBook();
  showScreen('start');
  startIntro();
})();
