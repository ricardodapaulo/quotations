/*
 * app.js — the [Un]Titled interface.
 * All of the selection logic lives in engine.js; this file only renders and keeps the book.
 */
(function () {
  'use strict';

  var data = window.QUOTATIONS;

  // Safari's engine (Safari on the Mac, and every browser on iPhone and iPad) does not blur behind a
  // masked element: there the progressive blurs are built from plain bands (CSS .banded-blur)
  var ua = navigator.userAgent;
  if (/AppleWebKit/.test(ua) && !/Chrome|Chromium|Android/.test(ua)) {
    document.documentElement.classList.add('banded-blur');
  }
  var engine = window.Engine.createEngine(data);
  var TOTAL = data.quotes.length; // "Create Book" is enabled once every citation has been selected
  // Subtitle on the printed book's cover
  var SUBTITLE = 'Reflections on AI and Creative Agency';
  // Rights statement: in About and after the References heading of the printed book
  var RIGHTS = 'All citations included in this book are the work of their respective authors or copyright holders. Their use is duly identified and acknowledged, and does not imply the transfer of any intellectual property rights.';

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
    // The book preview has its own commands: Create Book (and the bottom bar) leaves the screen
    $('bottombar').hidden = id === 'book';
    // On the start screen (intro, Explore, start words) the title is not a link
    $('home').disabled = id === 'start';
    // The title and the About icon are always visible
    updateBlurs();
  }

  // ---------- Progressive blurs: only while there is text beneath them ----------

  /**
   * Each blur shows only while some of the text of the area it covers lies beneath it (a citation
   * or note passing under the top bar or the counter, a book page under Back, Print and Refresh,
   * the About text under its title): with nothing beneath it there is nothing to blur, so the same
   * rule works at any screen size. The blurs at the top also wait for a scroll: before it, the
   * text is where it was laid out, clear of the commands, and is never blurred.
   * Checked on scroll, on resize and when the content changes.
   */
  var BLURS = [
    { blur: '.reading-blur', items: '#trail > li > *', scroller: '#trail-scroll' },
    { blur: '.bottombar-blur', items: '#trail > li > *' },
    { blur: '#book > .top-blur', items: '#book-preview .page', scroller: '#book-preview' },
    { blur: '.about-blur', items: '.about-panel > :not(h2)', scroller: '.about-panel' } // "About" sits above its blur
  ];
  var blurFrame = 0;
  function updateBlurs() {
    if (blurFrame) return;
    blurFrame = requestAnimationFrame(function () {
      blurFrame = 0;
      BLURS.forEach(function (b) {
        var blur = document.querySelector(b.blur);
        if (!blur) return;
        var area = blur.getBoundingClientRect();
        var beneath = false;
        var scroller = b.scroller && document.querySelector(b.scroller);
        if (area.height > 0 && !(scroller && scroller.scrollTop <= 0)) {
          var items = document.querySelectorAll(b.items);
          for (var i = 0; i < items.length && !beneath; i++) {
            var r = items[i].getBoundingClientRect();
            beneath = r.height > 0 && r.top < area.bottom && r.bottom > area.top &&
              r.left < area.right && r.right > area.left;
          }
        }
        blur.classList.toggle('is-shown', beneath);
      });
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
   * the author, the work and the year (no pages), even when the source has appeared before.
   */
  function noteFor(entries, i) {
    var q = engine.quote(entries[i].id);
    return [i + 1 + '. '].concat(richText(q.note));
  }

  /** Bibliography entries, alphabetical; every entry is complete (a repeated author is written in full). */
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
    return list.map(function (entry) {
      return el('li', null, richText(entry));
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

  function reduceMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  // ---------- Start ----------

  var EXPLORE_DELAY = 0;      // ms between the last word and "Explore": straight after
  var FIELD = 0.8;            // the start words' field (80% of the screen, centred): the words themselves then span at least 70%
  var GROUP_SIZE = 6;         // start words that get the effect together (24 words: 4 groups)
  var GROUP_TURN = 6000;      // ms during which each group has the effect
  var introTimer = null;
  var typing = false;         // the opening text is still being written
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

  var INTRO_START = 400;   // ms before the opening text starts to appear
  var INTRO_TIME = 3000;   // ms the whole opening text takes to appear

  /**
   * Splits the opening text into words (once), wrapped like the citations' words (.stream-word),
   * so each keeps its place from the start and the lines never shift. Spaces stay plain text.
   */
  function introWords(p) {
    if (!p.introWords) {
      p.introWords = [];
      [].slice.call(p.children).forEach(function (sentence) {
        var text = sentence.textContent;
        sentence.textContent = '';
        text.split(/(\s+)/).forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) return sentence.appendChild(document.createTextNode(part));
          var w = el('span', { class: 'stream-word', text: part });
          sentence.appendChild(w);
          p.introWords.push(w);
        });
        // Screen readers get the sentence whole, not word by word
        sentence.setAttribute('aria-label', text);
      });
    }
    return p.introWords;
  }

  /**
   * Opening text: written with the citations' effect, word by word, each word fading in, at the
   * same uneven pace (bursts of quick words, pauses after commas and full stops), scaled so the
   * whole text takes about 3 seconds; "Explore" appears as soon as it has been written.
   */
  function startIntro() {
    var p = $('instructions');
    p.classList.remove('shown');
    var words = introWords(p);

    var explore = $('explore');
    explore.classList.remove('visible', 'shimmering');
    $('intro').hidden = false;
    $('intro').classList.remove('leaving');

    typing = true;

    function showExplore() {
      clearTimeout(introTimer);
      typing = false;
      p.classList.add('shown');
      restartShimmer(explore);
      explore.classList.add('visible', 'shimmering');
    }

    // A click (or Enter/Space/Esc) before "Explore" shows both at once
    startIntro.skip = showExplore;
    if (reduceMotion()) return showExplore();

    // The citations' pace, scaled so the last word has faded in after INTRO_TIME
    var pace = { burst: 0 };
    var t = 0;
    var starts = words.map(function (w) {
      var at = t;
      t += streamPace(w.textContent, pace);
      return at;
    });
    var scale = (INTRO_TIME - STREAM_FADE) / (starts[starts.length - 1] || 1);
    words.forEach(function (w, i) {
      w.style.animationDelay = Math.round(INTRO_START + starts[i] * scale) + 'ms';
    });
    // The text is written: "Explore" follows straight away
    introTimer = setTimeout(showExplore, INTRO_START + INTRO_TIME + EXPLORE_DELAY);
  }

  /** Clicking the screen (or Enter/Space/Esc) while the text is written shows it all. */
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
   * Scatters the words over a field in the centre of the free area (below the title, above the
   * bottom bar): 80% of the screen, so the words span at least 70% of it; larger only if they need it), in a
   * balanced way: each word goes to the spot, among several random ones, furthest from the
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

    var free = container.clientWidth - 2 * margin;
    var avail = section.clientHeight - top - bottom;
    var letterHeight = boxes[0].h - 2 * pad;
    var area = boxes.reduce(function (s, c) {
      return s + (c.w + 32) * (letterHeight + 40);
    }, 0);
    // The field: centred, 80% of the screen (within the free area), larger if the words need it
    var H = Math.min(avail, FIELD * section.clientHeight);
    var W = Math.min(free, Math.max(FIELD * container.clientWidth, area / H));
    H = Math.max(H, area / W);
    var minGap = 24; // minimum distance between words

    for (var attempt = 0; attempt < 8; attempt++) {
      var rnd = seededRandom(wordSeed);
      var left = margin + (free - W) / 2;
      var fieldTop = top + Math.max(0, (avail - H) / 2); // centred vertically when it fits
      var placed = [];
      var worst = Infinity;
      order.forEach(function (c) {
        var best = null;
        for (var k = 0; k < 80; k++) {
          var cand = {
            x: left - pad + rnd() * Math.max(0, W - c.w + 2 * pad),
            y: fieldTop - pad + rnd() * Math.max(0, H - c.h + 2 * pad),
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
          var edge = Math.min(vis.x - left, left + W - (vis.x + vis.w), vis.y - fieldTop, fieldTop + H - (vis.y + vis.h));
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
      // They did not fit well: a wider field first, then a taller one (with scroll)
      if (W < free) W = Math.min(free, W * 1.15);
      else H *= 1.15;
    }
    container.style.height = Math.max(section.clientHeight, fieldTop + H + bottom) + 'px';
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
    var quote = engine.next(k, H).quote;
    if (!quote) return;
    book.push({ id: quote.id, k: k });
    stopShimmerRotation();
    hidePreview();

    // The previous citation stops accepting clicks and marks the chosen keyword
    var trail = $('trail');
    var previous = trail.lastElementChild;
    if (previous) deactivateKeywords(previous, k);

    showScreen('reading');
    var li = renderEntry(book[book.length - 1], book.length);
    // Each word or excerpt that can be chosen gets its effect (and becomes clickable) as soon as
    // it has appeared; once the citation has been written, any one still waiting gets it too
    streamText(li, function () {
      revealKeywords(li);
    });
    arrive(li);
    // The first citation sits at the top (32px below the top bar) and the others appear below
    // it; once they no longer fit on screen, the screen glides to the new one
    trail.appendChild(li);
    updateCreateBook();
    drawTrailLine();

    window.requestAnimationFrame(function () {
      scrollToEntry(li);
      li.focus({ preventScroll: true });
    });
  }

  /**
   * Brings a new citation into view: its top 32px below the top bar, where the first one sits.
   * While the citations fit on screen there is no room to scroll, so nothing moves; at the end
   * the scroll stops where adjustScrollRoom allows (the 25th citation's end above Create Book).
   */
  function scrollToEntry(li) {
    var scroller = $('trail-scroll');
    var top = $('trail').offsetTop + li.offsetTop; // the list is the entry's offsetParent
    var target = top - cssNumber('--topbar-height', 57) - 32;
    if (target <= scroller.scrollTop) return; // already in view: never scroll back up
    scroller.scrollTo({ top: target, behavior: reduceMotion() ? 'auto' : 'smooth' });
  }

  /**
   * Progressive reveal of a new citation: the words appear one after another, each fading in
   * (CSS .stream-word), as if written in real time; its note fades in as a whole together with the last word. Each citation has its own tempo
   * (quick, moderate or slow), and within it the pace is uneven: some words come quicker, some
   * slower, now and then a short burst of a few words, and a pause after commas and
   * full stops. Only the text is wrapped, word by word, so its formatting (italics, keywords) is
   * kept; when it is done, the wrappers are removed, the text is exactly as rendered, and done()
   * runs. Only new citations get it (never on re-render).
   */
  var STREAM_START = 150;  // ms: together with the citation's rise
  var STREAM_FADE = 350;   // ms each word takes to fade in (as in .stream-word)
  // Each citation is written at its own tempo: quick, moderate or slow (a multiplier of the
  // pace below), never the same as the previous citation, with a little variation
  var STREAM_TEMPOS = [0.5, 1, 1.7];
  var lastTempo = -1;

  function nextTempo() {
    var choices = [0, 1, 2].filter(function (i) {
      return i !== lastTempo;
    });
    lastTempo = choices[Math.floor(Math.random() * choices.length)];
    return STREAM_TEMPOS[lastTempo] * (0.9 + Math.random() * 0.2);
  }

  /** Time until the next word: uneven, like text arriving as it is written. */
  function streamPace(word, state) {
    if (state.burst > 0) {
      state.burst--;
      return 10;
    }
    if (Math.random() < 0.2) state.burst = 2 + Math.floor(Math.random() * 3); // 2–4 quick words
    var t = 14 + Math.random() * 24; // 14–38ms
    if (/[.!?;:]["”’)]*$/.test(word)) t += 90 + Math.random() * 50;
    else if (/,["”’)]*$/.test(word)) t += 40 + Math.random() * 30;
    return t;
  }

  function streamText(li, done) {
    if (reduceMotion()) return done();
    var time = STREAM_START; // when the next word starts to appear
    var pace = { burst: 0 };
    var tempo = nextTempo();
    var wrappers; // of the part being walked

    var lastStart = 0; // when the last word starts to appear
    function wrap(text) {
      var w = el('span', { class: 'stream-word' });
      lastStart = time;
      w.style.animationDelay = Math.round(time) + 'ms';
      text.trim().split(/\s+/).forEach(function (word) {
        time += streamPace(word, pace) * tempo;
      });
      wrappers.push(w);
      return w;
    }

    function walk(node) {
      [].slice.call(node.childNodes).forEach(function (child) {
        if (child.nodeType === 3) {
          var frag = document.createDocumentFragment();
          child.data.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) return frag.appendChild(document.createTextNode(part));
            var w = wrap(part);
            w.textContent = part;
            frag.appendChild(w);
          });
          node.replaceChild(frag, child);
        } else if (child.classList && child.classList.contains('keyword')) {
          // A keyword appears as a whole, in its turn: its shimmer is painted by the keyword
          // itself, so it cannot be hidden word by word from inside
          var w = wrap(child.textContent);
          w.keyword = true;
          node.replaceChild(w, child);
          w.appendChild(child);
          // It can be chosen (and gets its effect) as soon as it has appeared, without waiting
          // for the rest of the citation
          if (!child.classList.contains('inactive')) {
            keywordTimers.push(setTimeout(revealKeyword, lastStart + STREAM_FADE, child));
          }
        } else if (child.nodeType === 1) {
          walk(child);
        }
      });
    }

    /** Removes a part's wrappers: its text is back exactly as rendered. A keyword's wrapper stays
     * (only its fade is removed): moving the keyword would restart its effect with a jump. */
    function unwrap(part) {
      clearTimeout(part.timer);
      var parents = [];
      part.wrappers.splice(0).forEach(function (w) {
        var p = w.parentNode;
        if (!p) return;
        if (w.keyword) {
          w.classList.remove('stream-word');
          w.style.animationDelay = '';
          return;
        }
        while (w.firstChild) p.insertBefore(w.firstChild, w);
        p.removeChild(w);
        if (parents.indexOf(p) < 0) parents.push(p);
      });
      parents.forEach(function (p) {
        p.normalize(); // back to the original text nodes
      });
    }

    // Only the citation is written out; its note waits, hidden, and then simply fades in
    var keywordTimers = [];
    wrappers = [];
    walk(li.querySelector('.quotation'));
    var quote = { wrappers: wrappers, end: time + STREAM_FADE };
    var note = li.querySelector('.note');
    note.classList.add('waiting');

    // The note does not wait for the citation to settle: it starts to fade in together with the
    // last word
    function showNote() {
      clearTimeout(quote.noteTimer);
      note.classList.remove('waiting');
    }

    // The citation has been written: its keywords get their effect at once
    function citationWritten(silent) {
      li.finishStream = null;
      clearTimeout(quote.timer);
      keywordTimers.forEach(clearTimeout);
      unwrap(quote);
      showNote();
      if (silent) return;
      // The keywords have just been put back in place: let the browser settle their current
      // (plain white) look first, so their effect then fades in instead of switching on at once
      void li.offsetWidth;
      window.requestAnimationFrame(function () {
        window.requestAnimationFrame(done);
      });
    }

    // silent: the reader has already moved on (the citation is being deactivated)
    li.finishStream = citationWritten;
    quote.noteTimer = setTimeout(showNote, lastStart);
    quote.timer = setTimeout(function () {
      citationWritten(false);
    }, quote.end);
  }


  /**
   * The new citation rises slightly into place (CSS .entry.new) while its words appear. While it arrives, the line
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
    if (li.finishStream) li.finishStream(true); // still being revealed: show it all at once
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
    // one is underlined (no effect: only Create Book has it); the line ends there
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

  // ---------- Progress ("01 of 25 citations"), then Create Book ----------

  /** Whether every citation has been selected (Create Book appears). */
  function bookReady() {
    return book.length >= TOTAL;
  }

  /** Two digits: 01, 02… 25. */
  function twoDigits(n) {
    return (n < 10 ? '0' : '') + n;
  }

  var FLIP_TIME = 900; // ms the count takes to roll (as in the CSS: 0.1s + 0.8s)

  /**
   * Shows the count; when it changes on screen, it rolls upwards: the old number rises and fades
   * out while the new one rises from below into place (both share one spot, so nothing jumps).
   */
  function setCount(box, text, animate) {
    var current = box.querySelector('.flip-face:not(.flip-out)');
    if (current && current.textContent === text) return;
    // A page still turning away from a quick earlier change goes at once
    [].forEach.call(box.querySelectorAll('.flip-out'), function (f) {
      f.remove();
    });
    var face = el('span', { class: 'flip-face', text: text });
    if (!current || !animate || reduceMotion()) {
      if (current) current.remove();
      box.appendChild(face);
      return;
    }
    current.classList.add('flip-out');
    face.classList.add('flip-in');
    box.appendChild(face);
    setTimeout(function () {
      current.remove();
      face.classList.remove('flip-in');
    }, FLIP_TIME);
  }

  function updateCreateBook() {
    var button = $('create-book');
    var ready = bookReady();
    var progress = $('progress');
    // "01 of 25" (in bold) and, below it, "Citations Towards Your Book":
    // built once; afterwards only the count changes
    if (!progress.firstChild) {
      progress.appendChild(el('span', { class: 'progress-count' }, [
        el('span', { class: 'progress-n' }),
        // The spaces go with "of", so they have its (small) size
        el('span', { class: 'progress-of', text: ' of ' }),
        el('span', { class: 'progress-total', text: String(TOTAL) })
      ]));
      progress.appendChild(el('span', { class: 'progress-label', text: 'Citations Towards Your Book' }));
    }
    // It rolls only when the counter is already on screen (not on its first appearance)
    setCount(progress.querySelector('.progress-n'), twoDigits(book.length), !progress.hidden);
    // Only from the first citation on
    progress.hidden = ready || book.length === 0;
    button.hidden = !ready;
    // Once every citation has been selected, Create Book takes its place with the keywords' shimmer
    if (ready && !button.classList.contains('shimmering')) restartShimmer(button);
    button.classList.toggle('shimmering', ready);
  }

  // ---------- Line joining the selected words and excerpts ----------

  // Centres of the chosen words and excerpts, in the list's content space (scroll included)
  var trailPoints = [];

  /**
   * Draws a thin, solid straight line through every chosen word or excerpt, from the first
   * citation on, in the order in which they were selected, always touching the middle of its
   * (first) word: see anchorRect. Its last connection is the last citation's word or excerpt
   * (it never runs on to the Create Book button).
   * The SVG lives inside the scrolling area, behind the list, so the line scrolls together with
   * the text and always runs behind it. Points are in the coordinates of the scrolled content.
   */
  function drawTrailLine() {
    if ($('reading').hidden) return;
    var scroller = $('trail-scroll');
    adjustScrollRoom();
    // Not yet inside a citation that is still arriving (it is moving)
    trailPoints = [].map.call($('trail').querySelectorAll('.entry:not(.arriving) .keyword.chosen'), function (c) {
      return contentPoint(anchorRect(c));
    });
    // The line's layer takes the content's height (measured without it, so it never adds scroll)
    var lines = $('trail-lines');
    lines.style.height = '0';
    lines.style.height = scroller.scrollHeight + 'px';
    updateLine();
  }

  /**
   * Room after the last citation. While the citations fit on screen (above the bottom bar) there
   * is none, so the screen does not scroll at all; once they reach past it, the reader can scroll
   * up until the last citation has almost gone (its end 32px below the top bar). Once the 25th
   * citation is in, the scroll stops with its end 48px above Create Book.
   */
  function adjustScrollRoom() {
    var trail = $('trail');
    var visible = $('trail-scroll').clientHeight;
    var last = trail.lastElementChild;
    if (!last || !visible) {
      trail.style.paddingBottom = '0px';
      return;
    }
    var end = trail.offsetTop + last.offsetTop + last.offsetHeight; // without any room after it
    var button = $('create-book');
    if (bookReady() && !button.hidden) {
      // The last citation: the scroll stops with its end 48px above Create Book
      var scroller = $('trail-scroll');
      var target = button.getBoundingClientRect().top - scroller.getBoundingClientRect().top - 48;
      trail.style.paddingBottom = (end <= target ? 0 : Math.max(0, visible - target)) + 'px';
      return;
    }
    var fits = end <= visible - cssNumber('--safe-bottom', 120);
    var stop = cssNumber('--topbar-height', 57) + 32;
    trail.style.paddingBottom = (fits ? 0 : Math.max(0, visible - stop)) + 'px';
  }

  /**
   * Where the line touches a word or excerpt: the middle of its first word. An excerpt can wrap
   * over several lines, and the centre of its whole box may then fall between lines or on other
   * words; the first word is always on the text itself.
   */
  function anchorRect(c) {
    // The first text inside it (while a citation is being revealed, words are wrapped)
    var node = document.createTreeWalker(c, NodeFilter.SHOW_TEXT).nextNode();
    if (node) {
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

  /** A client rect's centre in the coordinates of the scrolled content (where the line is drawn). */
  function contentPoint(r) {
    var scroller = $('trail-scroll');
    var base = scroller.getBoundingClientRect();
    return { x: r.left + r.width / 2 - base.left, y: r.top + r.height / 2 - base.top + scroller.scrollTop };
  }

  /**
   * Hovering (or focusing) a word that can be chosen in the current citation previews the
   * connection: a fainter line from the last chosen word to it. Leaving the word removes it; a
   * click makes it part of the line, through the usual selection.
   */
  function choosable(target) {
    var c = target && target.closest && target.closest('.keyword');
    if (!c || !c.hasAttribute('role') || c.classList.contains('inactive')) return null;
    return c.closest('#trail > li:last-child') ? c : null;
  }

  function showPreview(c) {
    if (!trailPoints.length) return; // first citation: no chosen word to start from yet
    var from = trailPoints[trailPoints.length - 1];
    var to = contentPoint(anchorRect(c));
    var line = $('trail-preview');
    line.setAttribute('points', from.x.toFixed(1) + ',' + from.y.toFixed(1) + ' ' + to.x.toFixed(1) + ',' + to.y.toFixed(1));
    line.classList.add('visible');
  }

  function hidePreview() {
    $('trail-preview').classList.remove('visible');
  }

  function onPreview(ev) {
    var c = choosable(ev.target);
    if (ev.type === 'mouseover' || ev.type === 'focusin') {
      if (c) showPreview(c);
    } else if (c && !c.contains(ev.relatedTarget)) {
      hidePreview();
    }
  }

  /** Writes the line (its points scroll with the content, so nothing is recomputed on scroll). */
  function updateLine() {
    var points = trailPoints;
    var value = points.length > 1 ? points.map(function (p) {
      return p.x.toFixed(1) + ',' + p.y.toFixed(1);
    }).join(' ') : '';
    var line = $('trail-line');
    if (line.getAttribute('points') !== value) line.setAttribute('points', value);
  }

  // ---------- Book: preview and printing ----------

  /** Builds the book's A4 pages in the given container (preview or print). */
  function buildBook(container) {
    container.textContent = '';
    if (book.length === 0) return;

    // Page 1, cover: the title and, below it, the subtitle, aligned left, on black
    container.appendChild(el('section', { class: 'page cover' }, [
      el('p', { class: 'cover-title', text: '[Un]Titled' }),
      el('p', { class: 'cover-subtitle', text: SUBTITLE })
    ]));

    // One citation per page. The first citation is on page 2, the back of the cover, so it
    // falls on a left-hand page, the second on a right-hand one, and so on: the note sits on
    // the inner side (towards the spine), the citation on the outer.
    book.forEach(function (e, i) {
      var q = engine.quote(e.id);
      container.appendChild(
        el('section', { class: 'page page-quotation ' + (i % 2 ? 'page-right' : 'page-left') }, [
          el('p', { class: 'page-note' }, noteFor(book, i)),
          el('blockquote', { class: 'page-text' }, el('p', { text: q.text }))
        ])
      );
    });

    // References: the rights statement (the same as in About), then the sources used in this book
    container.appendChild(
      el('section', { class: 'page page-references' }, [
        el('h2', { text: 'References' }),
        el('p', { class: 'references-rights', text: RIGHTS }),
        el('ul', { class: 'references-list' }, bibliography(bookQuotes(book)))
      ])
    );
  }

  function createBook() {
    if (book.length < TOTAL) return;
    var preview = $('book-preview');
    buildBook(preview);
    readingScroll = $('trail-scroll').scrollTop;
    showScreen('book');
    preview.scrollTop = 0;
  }

  /** Back: returns to the reading screen where the reader left it (no automatic scroll). */
  var readingScroll = 0;
  function backToReading() {
    if (book.length === 0) return;
    showScreen('reading');
    $('trail-scroll').scrollTop = readingScroll;
    drawTrailLine();
  }

  /** Clears the book and returns to the start words (choose a word), as at the start of a new book. */
  function resetBook() {
    book = [];
    $('trail').textContent = '';
    trailPoints = [];
    $('trail-line').setAttribute('points', '');
    hidePreview();
    $('book-preview').textContent = '';
    $('book-print').textContent = '';
    updateCreateBook();
    showScreen('start');
    buildStart();
    showWords();
  }

  /** Printing (or cancelling) keeps the reader on the current screen: only Refresh starts a new book. */
  function preparePrint() {
    buildBook($('book-print'));
  }

  /**
   * Print: the book is written into a real A4 PDF (src/pdf.js), the same on every device, and opened
   * in a new tab, where it can be printed or saved (the browser's print dialog opens by itself
   * where the PDF viewer allows it). The tab is opened at once, while the click still counts, so no
   * pop-up blocker stops it; if it cannot be opened, the PDF is downloaded instead. Should the PDF
   * fail, the page is printed as before (print styles).
   */
  var printing = false;
  function print() {
    if (printing) return;
    preparePrint();
    if (!window.UntitledPDF || !window.Promise || !window.fetch) return window.print();
    printing = true;
    var button = $('print');
    button.textContent = 'Preparing';
    button.setAttribute('aria-busy', 'true');
    var tab = window.open('', '_blank');
    if (tab) {
      try {
        tab.document.write('<!DOCTYPE html><title>[Un]Titled</title><body style="margin:0;background:#0e0e0e;' +
          'color:rgba(255,255,255,.8);font:italic 500 24px/1.4 \'Cormorant Garamond\',serif;display:flex;' +
          'align-items:center;justify-content:center;height:100vh">Preparing your book…</body>');
        tab.document.close();
      } catch (e) { /* the tab stays blank until the PDF arrives */ }
    }
    window.UntitledPDF.make($('book-print')).then(function (pdf) {
      pdf.autoPrint();
      var url = URL.createObjectURL(pdf.output('blob'));
      if (tab && !tab.closed) tab.location.href = url;
      else pdf.save('Untitled.pdf');
    }).catch(function () {
      if (tab && !tab.closed) tab.close();
      window.print();
    }).then(function () {
      printing = false;
      button.textContent = 'Print';
      button.removeAttribute('aria-busy');
    });
  }


  // ---------- About: the quotation mark (“ to open, ” to close) ----------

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
    updateBlurs();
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
  $('new-book').addEventListener('click', resetBook); // straight away, no confirmation
  $('create-book').addEventListener('click', createBook);
  ['mouseover', 'mouseout', 'focusin', 'focusout'].forEach(function (type) {
    $('trail').addEventListener(type, onPreview);
  });
  // The title goes straight back to the start words, without confirmation
  $('home').addEventListener('click', function () {
    if (aboutIsOpen()) setAbout(false);
    resetBook();
  });
  $('trail').addEventListener('click', onKeywordChoice);
  $('trail').addEventListener('keydown', onKeywordChoice);
  if (window.ResizeObserver) {
    new ResizeObserver(function () {
      drawTrailLine();
    }).observe($('trail'));
    // Citations added, pages built, the About text laid out: the blurs check what is beneath them
    var blurWatch = new ResizeObserver(updateBlurs);
    blurWatch.observe($('trail'));
    blurWatch.observe($('book-preview'));
    blurWatch.observe($('about').querySelector('.about-panel'));
  }
  // Any scroll (the citations, the book preview, the About panel) moves text under the blurs
  document.addEventListener('scroll', updateBlurs, { capture: true, passive: true });
  window.addEventListener('resize', function () {
    updateBlurs();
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
      scatterWords();
      drawTrailLine();
      updateBlurs();
    });
  }
  $('about-toggle').addEventListener('click', function () {
    toggleAbout();
  });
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
