# [Un]Titled — Reflections on AI and Creative Agency

A web application in which each reader composes their own book of citations on artificial intelligence and creative practice by choosing keywords. Once all 25 citations have been selected, the book can be previewed, then printed or saved as a PDF, in A4.

## How to run

Open `index.html` in a browser (double-click). No server or installation is needed.

The app also works on GitHub Pages: publish the folder as it is.

## Structure

```
untitled_web.md        single source: citations, keywords (with the span that justifies each), notes, bibliography
scripts/parse.py       converts the markdown into data/ and validates the data
data/quotations.json   generated data (do not edit by hand)
data/quotations.js     the same data, so the app opens without a server
src/engine.js          the selection logic (no DOM; testable in Node)
src/app.js             the interface
src/pdf.js             writes the printed book as an A4 PDF (word by word, where the browser lays it out)
src/vendor/jspdf.umd.min.js  the PDF library (jsPDF 4.2.1, MIT licence: jspdf.LICENSE.txt), loaded on the first print
assets/fonts/          the printed book's fonts as TTF files (Cormorant Garamond, Roboto Condensed; SIL Open Font Licence), embedded in the PDF
src/style.css          screen styles, and the A4 print styles (used when the browser prints the page itself)
assets/background.png  background image (50% black overlay in the CSS)
assets/background-blur.jpg  the same image, pre-blurred (faded in during the zoom instead of an animated CSS blur)
assets/Untitled.pdf    the printed book (208 pages), downloaded from the About text ("download")
assets/favicon.svg     favicon: a black square with square corners (PNG copies: favicon-32.png, apple-touch-icon.png)
tests/engine.test.js   engine tests
index.html
```

## Design

Follows the Figma screens (1440 × 820 frame). The interface and the citations are in English (the citations in their original text).

The fonts come from Google Fonts (an internet connection is needed; without it the browser uses fallback fonts):

- **Cormorant Garamond** (the citations' font): the citations, the site name, the opening text, the start words, the counter, Create Book, Back / Print / Refresh, the About and References headings, and the whole printed book except the notes.
- **Roboto Condensed**: the notes, on screen and in print.
- **Roboto**: the content of the About panel.

### Top bar

- Site name "[Un]Titled": Cormorant Garamond Medium (upright) 36/44, 80%, the same on desktop and mobile. It is also the way home (except on the start screen, where it is plain text): a click returns straight to the start words with an empty book, without confirmation.
- About: a quotation mark in Cormorant Garamond Italic Regular 96px (80%, 100% on hover): the opening mark “ opens the About panel and the closing mark ” closes it.
- The site name and the quotation mark are always visible, on every screen.

### Start

- Background: the image zooms in and out slowly (100% ↔ 115%) and blurs progressively as it zooms in (a pre-blurred copy fades in), sharpening again as it zooms out; a 50% black overlay sits on top. Turned off when the system asks for reduced motion.
- Opening text: Cormorant Garamond Italic SemiBold 22/28, 60%, centred, in a 348px column; the second sentence starts on a new line. It is written word by word, with the citations' effect (each word fading in, at an uneven pace: bursts of quick words, pauses after commas and full stops), in about 3 seconds; every word keeps its place from the start, so the lines never shift. "Explore" (Cormorant Garamond Italic Medium 40/42, with the keywords' shimmer) appears 48px below it as soon as the last word has appeared. A click (or Enter, Space, Escape) shows everything at once.
- Start words: the 24 keywords (Cormorant Garamond Italic Medium 40/42, at 80%), scattered over a field in the centre of the screen (80% of it, within the space between the title and the bottom bar; larger only when the words need it), never touching. The shimmer runs on random groups of 6 words at a time (new groups every round, never repeating the words that have just had it). Choosing one starts the book.

### Reading

- Citations: Cormorant Garamond Italic Regular 40/42 at 90%, in a centred column up to 740px wide. Notes: Roboto Condensed Regular 16/20 at 30%, so they recede behind the citation. 24px from each citation to its note, 42px from the note to the next citation.
- Each new citation rises slightly into place (1.2s) while its text appears word by word (each word fading in over 0.35s), as if written in real time. Each citation is written at its own tempo (quick, moderate or slow, never the same as the previous one), and within it the pace is uneven. Its note fades in as a whole (0.4s), starting together with the citation's last word. Turned off when the system asks for reduced motion.
- The three keywords of the newest citation are clickable within its text (no buttons), on the word itself or, when the word does not appear, on the excerpt where the concept can be identified. Each becomes clickable as soon as it has appeared, without waiting for the rest of the citation, and its shimmer then fades in gently (1.5s). Hover or keyboard focus underlines it.
- Chosen words and excerpts stay underlined (2px). A thin, solid white line (1px, 60%) joins them in the order they were chosen, touching the middle of each one's first word (so it stays on the text when an excerpt wraps), always behind the text; it reaches a new citation only once it has settled, and its last connection is the 25th citation's word or excerpt. Hovering (or focusing) a keyword that can be chosen previews the connection: a fainter line (30%) from the last chosen word to it. The first citation has no preview (there is no chosen word yet).
- In the 25th citation there are no more choices: the word or excerpt that connects it to the previous one is underlined, without the effect (the keyword the reader chose, or else one it shares with the previous citation, or else its main keyword).
- Scroll: the first citation sits 32px below the top bar and each new one appears below the previous one. While the citations fit on screen it does not scroll at all. Once they no longer fit, each new citation is brought into view: the screen glides until its top is 32px below the top bar (at once with reduced motion), never back up; once they reach past the bottom, the reader can scroll up until the end of the last citation is 32px below the top bar. Once the 25th citation is in, the scroll stops with its end 48px above Create Book. The text passes behind the top and bottom bars, which have no background; behind the site name and the quotation mark it is blurred progressively, from the top edge to 16px below the top bar (the first citation, 32px below it, is never blurred); behind the counter (or Create Book) it is blurred progressively, gently, from 8px at the bottom edge to none 200px above it (on small screens, 16px above the counter's or Create Book's box). Each blur shows only while text lies beneath it (the top one only after a scroll), fading in and out, so with nothing beneath it there is no blur, at any screen size. Besides the About panel, these are the only blurs: the start words and the book preview have none.

### Counter and Create Book

- Bottom bar, centred, from the first citation on: the progress in two lines, in Cormorant Garamond Italic at 100%. Line 1, all in Bold: the count "01" and "25" at the citations' size (40px; 30px on small screens) and "of" (22px). Line 2: "Citations Towards Your Book" (Medium 22px). The baselines are 39px apart (12px of space between the figures' tails and the second line), which sits 27px above the bottom edge.
- When the count changes it rolls upwards: the old number rises a little (20%), blurs slightly (2px) and fades out (0.6s), while the new one rises from just below into place, sharpening as it settles (0.8s, starting 0.1s later), both on gentle sine curves. Both numbers share one spot, so nothing around them moves. Turned off when the system asks for reduced motion.
- Once the 25th citation is in, "Create Book" takes the progress's place: Cormorant Garamond Bold Italic at the citations' size (40px; 30px on small screens), 100%, with the keywords' shimmer, on the count's baseline (66px above the bottom edge). It opens the book preview.

### Book preview

- "Back", "Print" and "Refresh": Cormorant Garamond Medium Italic 32/40, 80%, one group centred on the top bar, on the title's line, 32px apart (24/30 on screens up to 720px wide; just below the top bar on screens up to 600px wide).
- The A4 pages scroll across the whole screen and pass behind the transparent bars, with no blur. On phones they are scaled down to fit the width (42%; 35% on screens under 375px).
- "Print" makes the book as a 27-page A4 PDF and opens it in a new tab, with the print dialogue (the label reads "Preparing" meanwhile; if the tab cannot open, the PDF is downloaded). The PDF is the same on every device: phones do not reflow it to the screen or turn it to landscape, as they do when printing a web page. The pages are laid out by the browser exactly as in the preview, and each word is written into the PDF where the browser placed it, in the same font (embedded). If the PDF cannot be made (no internet for the fonts, an old browser), the browser prints the page instead, with the A4 print styles. Afterwards the reader stays on the preview. "Back" returns to the citations, where the reader left them. "Refresh" starts a new book at once (no confirmation), at the start words.

### Printed book (A4)

- 27 pages, white on black, with no date or page numbers: the cover, one citation per page, and the references.
- Cover (black): the title and subtitle at the top of the page, upright, in Cormorant Garamond Medium. The title "[Un]Titled" at 46pt, its baseline 40mm from the top edge, starting 24.6mm from the left; below it the subtitle "Reflections on AI and Creative Agency" at 23pt, on one line, its baseline 54.5mm from the top, starting 53.5mm from the left.
- Citation pages: the first citation is on the back of the cover (a left-hand page), then right and left alternate. Margins 25mm (top and bottom) and 23mm (sides); the note in a 34mm column on the inner side (towards the spine), 17mm from the citation, which fills a 113mm column on the outer side.
  - Citation: Cormorant Garamond Italic Regular 29.5pt, line height 1.2, aligned left, without hyphenation. One size for every citation, calculated so that a citation takes about 2/3 of the page (the median citation is 200mm tall; 2/3 of the page is 198mm; the shortest is about 175mm, the longest 225mm).
  - Note: Roboto Condensed Regular 10pt; the top of its first line is level with the top of the citation's capitals.
- References: "References" in Cormorant Garamond Bold 28pt, upright; then the rights statement ("All citations included in this book are the work of their respective authors or copyright holders…") and the sources used, in Cormorant Garamond Medium 14pt, upright (italic only where the Chicago style requires it, as in titles), each with a hanging indent of 2em.

### Notes and bibliography

Chicago Manual of Style, 17th edition (notes and bibliography), without web addresses. Notes are numbered in reading order and give only the author, the work and the year (no pages), even when a source repeats. The bibliography lists the sources alphabetically, each entry complete (a repeated author is written in full, never replaced by ———).

### About panel

- Opened by the quotation mark, on the right side, full height (full width on small screens). Escape or a click outside the panel also closes it.
- "About": Cormorant Garamond Bold Italic 32/40, 80%, on the line of the quotation mark, 32px above the text. It is fixed: only the content scrolls, passing up behind "About" and the quotation mark to the top edge (no background box), with the same progressive blur as over the citations (from the top edge to 16px below the top bar), shown only while text lies beneath it; "About" stays sharp above it. On small screens, where the panel covers the whole width, "About" takes the place of the site name, which is hidden while the panel is open.
- Text: Roboto Regular 16/22, 80%, 16px in from the headings. The last paragraph ends with "The book is also available for download.": "download" is underlined and downloads the printed book (assets/Untitled.pdf, saved as "[Un]Titled.pdf").
- Student and academic details: Roboto Regular 16/20, 80%, 32px below the text: "An academic project developed by:", an empty line, then the name, the course units, the master's and "Faculty of Fine Arts, University of Lisbon, 2026/27".
- "References": Cormorant Garamond Bold 24/32, upright and smaller than "About", 80%. Below it the rights statement ("All citations included in this project…") and the references, both Roboto Regular 16/22 at 80%; each reference with a Chicago hanging indent of 2em, italic only where the style requires it.

### Small screens (up to 720px)

Margins of 20px; the citations, "Explore" and the start words at 30/33, and the counter's numbers and Create Book at 30px; Back, Print and Refresh at 24/30 (below the top bar up to 600px). The site name keeps its size.

## Tests

Requires Node.js 18 or later:

```
node --test tests/
```

## The logic

The only rule is probability, computed from the keywords alone. Author, chapter and the order of the citations never enter any calculation.

Each citation has 3 keywords in order of importance, with weights 1.0 (1st), 0.8 (2nd) and 0.6 (3rd). `W(k, q)` is the weight of keyword `k` in citation `q` (0 if it does not have it).

1. **Probability.** When the reader chooses keyword `k`, the candidates are the unread citations that have `k`:
   `P(q | k) = W(k, q) ÷ Σ W(k, ·)` over those candidates.
2. **Choice.** The citation with the highest probability is shown.
3. **Tie.** The one that shares most keywords with the citations already read wins (the reader's memory; the most recent count more):
   `mem(q) = Σ_r 0.6^r · Σ_x W(x, H[r]) · W(x, q)`, with `r = 0` the last citation read.
   If the tie persists, a random draw.
4. **Dead end.** If no unread citation has `k`, the keywords that usually appear alongside `k` are used:
   `S(k, x) = Σ_q W(k, q) · W(x, q)` and `base(q) = Σ_x W(x, q) · S(k, x)`; then `P(q) = base(q) ÷ Σ base`.
5. No citation repeats within the same book.

### Example

Empty book, the reader chooses **Labour**. There are 5 citations with Labour:

| Citation | Place of Labour | W | P |
|---|---|---|---|
| Q21 | 1st | 1.0 | 1.0 ÷ 3.8 = 26.3% |
| Q05 | 2nd | 0.8 | 0.8 ÷ 3.8 = 21.1% |
| Q20 | 2nd | 0.8 | 0.8 ÷ 3.8 = 21.1% |
| Q04 | 3rd | 0.6 | 0.6 ÷ 3.8 = 15.8% |
| Q16 | 3rd | 0.6 | 0.6 ÷ 3.8 = 15.8% |

Sum of weights: 1.0 + 0.8 + 0.8 + 0.6 + 0.6 = 3.8. **Q21** is shown.

The reader then chooses **Data** (Q04 appears: Data, Bias, Labour) and next **Agency**. Three citations have Agency in 1st place (Q13, Q15, Q24), all with P = 1.0 ÷ 4.2 = 23.8%. The tie is broken by memory, with H = [Q21, Q04]:

- Q13 (Agency, Data, Craft) shares **Data** with Q04 (r = 0): 1.0 × 0.8 = 0.8; and with Q21 (r = 1): 0.6 × (0.8 × 0.8) = 0.384. mem = 1.184.
- Q15 and Q24 share no keywords with the book: mem = 0.

**Q13** is shown.

## Changing citations or keywords

1. Edit `untitled_web.md`, keeping the format of each citation: `### Qnn — Author, Year`, the `::: keywords` block (`Keyword (1st, 1.0) · Keyword (2nd, 0.8) · Keyword (3rd, 0.6)`), and the original text on lines starting with `> ` (only the words of the citation: when the author quotes someone else, the person is named in the heading, `(quoting Name)`, and in the note, not at the end of the text; the one exception is Q13, which ends with “(Robbie Barrat)” by the author's choice. Cuts are marked with `[...]`, at the start or end of the text as needed). In the original text, mark the span of each keyword:
   - `<u>**word**</u>` when the word appears in the text;
   - `<u>excerpt</u>` when it does not (the excerpt where the concept can be identified).

   Below it, one line per keyword:
   - `- Keyword — in the text: <u>**“word”**</u>`;
   - `- Keyword — not in the text; identifiable in: <u>“excerpt”</u>`.

   Each citation also has two Chicago-style blocks (`*…*` for italics): `::: note` (author, work and year: `Name Surname, *Book Title*, Year.` or `Name Surname, “Article Title,” Year.`) and `::: bibliography` (the entry for its source).
2. Run `python3 scripts/parse.py`.

When reading, each keyword is clickable within the text of the citation, exactly on the marked span. The script stores those positions (`start`, `end`) and checks that every keyword has its marked span and that there are no extra marked spans.

The script validates the data and writes nothing if it finds an error: 25 citations; 3 keywords per citation with weights 1.0, 0.8, 0.6; 24 distinct keywords; each keyword in at least 2 citations; each keyword or excerpt marked in the original English text.

If you change the number of citations or keywords, adjust the constants at the top of `scripts/parse.py` and the expected values in the tests.
