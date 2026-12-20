/* [Un]Titled — the printed book as a real A4 PDF.
 *
 * Browsers print a web page in their own way: Safari on iPhone and iPad ignores the A4 page set by
 * the print styles and lays the pages out at the size of the screen. So the book is not printed
 * from the page: it is written into a PDF of 27 A4 pages, the same on every device, which can then
 * be printed or saved from any PDF viewer.
 *
 * The pages are laid out by the browser itself, exactly as on screen (#book-print, at full size,
 * out of sight); each word is then written into the PDF at the place the browser gave it, in the
 * same font and size. The PDF library (jsPDF) and the fonts are only loaded on the first print.
 */
(function () {
  'use strict';

  var LIBRARY = 'src/vendor/jspdf.umd.min.js';
  var FONT_DIR = 'assets/fonts/';
  // The faces the printed book uses: family, style and weight → file
  var FACES = [
    { family: 'Cormorant Garamond', style: 'italic', weight: 400, file: 'CormorantGaramond-400-italic.ttf' },
    { family: 'Cormorant Garamond', style: 'italic', weight: 500, file: 'CormorantGaramond-500-italic.ttf' },
    { family: 'Cormorant Garamond', style: 'normal', weight: 500, file: 'CormorantGaramond-500.ttf' },
    { family: 'Cormorant Garamond', style: 'normal', weight: 700, file: 'CormorantGaramond-700.ttf' },
    { family: 'Roboto Condensed', style: 'normal', weight: 400, file: 'RobotoCondensed-400.ttf' },
    { family: 'Roboto Condensed', style: 'italic', weight: 400, file: 'RobotoCondensed-400-italic.ttf' }
  ];
  var A4 = { width: 595.28, height: 841.89 }; // points

  var ready = null; // loading of the library and the fonts, once

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      if (window.jspdf) return resolve();
      var s = document.createElement('script');
      s.src = src;
      s.onload = function () { resolve(); };
      s.onerror = function () { reject(new Error('Could not load ' + src)); };
      document.head.appendChild(s);
    });
  }

  function fetchBase64(url) {
    return fetch(url).then(function (r) {
      if (!r.ok) throw new Error('Could not load ' + url);
      return r.arrayBuffer();
    }).then(function (buffer) {
      var bytes = new Uint8Array(buffer), chunks = [];
      for (var i = 0; i < bytes.length; i += 0x8000) {
        chunks.push(String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000)));
      }
      return btoa(chunks.join(''));
    });
  }

  function load() {
    if (!ready) {
      ready = Promise.all([loadScript(LIBRARY)].concat(FACES.map(function (face) {
        return fetchBase64(FONT_DIR + face.file).then(function (data) { face.data = data; });
      }))).catch(function (err) {
        ready = null; // try again next time
        throw err;
      });
    }
    return ready;
  }

  function faceName(face) {
    return face.family.replace(/ /g, '') + '-' + face.weight + (face.style === 'italic' ? '-italic' : '');
  }

  /** The face for a computed style: same family and style, the nearest weight. */
  function faceFor(cs) {
    var family = /Roboto Condensed/i.test(cs.fontFamily) ? 'Roboto Condensed' : 'Cormorant Garamond';
    var style = cs.fontStyle === 'normal' ? 'normal' : 'italic';
    var weight = parseInt(cs.fontWeight, 10) || 400;
    var best = null;
    FACES.forEach(function (f) {
      if (f.family !== family) return;
      var score = (f.style === style ? 0 : 1000) + Math.abs(f.weight - weight);
      if (!best || score < best.score) best = { face: f, score: score };
    });
    return best.face;
  }

  /** "rgb(r, g, b)" / "rgba(r, g, b, a)" → [r, g, b, a] */
  function parseColor(value) {
    var m = value.match(/[\d.]+/g) || [0, 0, 0];
    return [+m[0], +m[1], +m[2], m.length > 3 ? +m[3] : 1];
  }

  /** The opacity of an element as drawn: its own and that of its ancestors, up to the page. */
  function opacityOf(el, page) {
    var o = 1;
    for (var n = el; n && n !== page.parentNode; n = n.parentElement) {
      o *= parseFloat(getComputedStyle(n).opacity);
    }
    return o;
  }

  /**
   * Where the baseline sits below the top of a word's box, as a share of the font size: measured
   * once for each face, with the browser's own layout (an empty inline box sits on the baseline).
   */
  var baselines = {};
  function baselineRatio(face, host) {
    var key = faceName(face);
    if (baselines[key] === undefined) {
      var probe = document.createElement('span');
      probe.style.cssText = 'position:absolute;left:0;top:0;white-space:nowrap;line-height:normal;' +
        'font-family:"' + face.family + '";font-style:' + face.style + ';font-weight:' + face.weight +
        ';font-size:100px';
      probe.appendChild(document.createTextNode('Hxg'));
      var mark = document.createElement('span');
      mark.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline';
      probe.appendChild(mark);
      host.appendChild(probe);
      var range = document.createRange();
      range.selectNodeContents(probe.firstChild);
      baselines[key] = (mark.getBoundingClientRect().top - range.getBoundingClientRect().top) / 100;
      host.removeChild(probe);
    }
    return baselines[key];
  }

  /** A word's letters grouped by the line they are on: [{ text, rect of its first letter }]. */
  function lineParts(range, node, start, word) {
    var parts = [], last = null;
    for (var j = 0; j < word.length; j++) {
      range.setStart(node, start + j);
      range.setEnd(node, start + j + 1);
      var r = range.getClientRects()[0];
      if (!r) continue;
      if (last && Math.abs(r.top - last.rect.top) < r.height / 2) last.text += word[j];
      else parts.push(last = { text: word[j], rect: r });
    }
    return parts;
  }

  /** Writes one laid-out page into the PDF, word by word. */
  function drawPage(pdf, page) {
    var box = page.getBoundingClientRect();
    var k = A4.width / box.width; // points per CSS pixel
    var bg = parseColor(getComputedStyle(page).backgroundColor);
    pdf.setFillColor(bg[0], bg[1], bg[2]);
    pdf.rect(0, 0, A4.width, A4.height, 'F');

    var walker = document.createTreeWalker(page, NodeFilter.SHOW_TEXT);
    var range = document.createRange();
    var node;
    while ((node = walker.nextNode())) {
      var el = node.parentElement;
      var cs = getComputedStyle(el);
      if (cs.visibility === 'hidden' || !/\S/.test(node.data)) continue;
      var face = faceFor(cs);
      var size = parseFloat(cs.fontSize);
      var color = parseColor(cs.color);
      var alpha = color[3] * opacityOf(el, page);
      var ratio = baselineRatio(face, page.parentNode);
      pdf.setFont(faceName(face), 'normal');
      pdf.setFontSize(size * k);
      pdf.setTextColor(color[0], color[1], color[2]);
      pdf.setGState(new pdf.GState({ opacity: alpha }));

      var word = /\S+/g, m;
      while ((m = word.exec(node.data))) {
        range.setStart(node, m.index);
        range.setEnd(node, m.index + m[0].length);
        var rects = range.getClientRects();
        if (!rects.length) continue;
        // A word broken across two lines (at a hyphen: "ultra-" | "cited") is written in its parts,
        // each on its own line
        var parts = rects.length > 1 ? lineParts(range, node, m.index, m[0]) : [{ text: m[0], rect: rects[0] }];
        parts.forEach(function (part) {
          var r = part.rect;
          if (r.bottom < box.top || r.top > box.bottom) return; // outside the page
          pdf.text(part.text, (r.left - box.left) * k, (r.top - box.top + ratio * size) * k, { baseline: 'alphabetic' });
        });
      }
    }
    pdf.setGState(new pdf.GState({ opacity: 1 }));
  }

  /**
   * Makes the PDF of the book laid out in `container` (its .page sections) and returns it as a
   * Blob. The container is shown at full size, out of sight, while it is measured.
   */
  function make(container) {
    return load().then(function () {
      // The faces must be ready in the page too, so the layout measured is the final one
      return Promise.all(FACES.map(function (f) {
        return document.fonts ? document.fonts.load(f.style + ' ' + f.weight + ' 20px "' + f.family + '"') : null;
      }));
    }).then(function () {
      container.classList.add('measuring');
      try {
        var jsPDF = window.jspdf.jsPDF;
        var pdf = new jsPDF({ unit: 'pt', format: 'a4', orientation: 'portrait', compress: true });
        FACES.forEach(function (f) {
          var file = faceName(f) + '.ttf';
          pdf.addFileToVFS(file, f.data);
          pdf.addFont(file, faceName(f), 'normal');
        });
        pdf.setProperties({ title: '[Un]Titled', subject: 'Reflections on AI and Creative Agency' });
        var pages = container.querySelectorAll('.page');
        for (var i = 0; i < pages.length; i++) {
          if (i > 0) pdf.addPage('a4', 'portrait');
          drawPage(pdf, pages[i]);
        }
        return pdf;
      } finally {
        container.classList.remove('measuring');
      }
    });
  }

  window.UntitledPDF = { make: make, load: load };
})();
