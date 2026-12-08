# [Un]Titled — a book of citations

*Perspectives on Artificial Intelligence and Creative Practice*

A web application in which each reader composes their own book of citations on artificial intelligence and creative practice by choosing keywords. Once all 25 citations have been selected, the book can be previewed and printed in A5.

## How to run

Open `index.html` in a browser (double-click). No server or installation is needed.

The app also works on GitHub Pages: publish the folder as it is.

## Structure

```
untitled_web.md        single source: citations, keywords, translations, justifications, notes (in Portuguese)
scripts/parse.py       converts the markdown into data/ and validates the data
data/quotations.json   generated data (do not edit by hand)
data/quotations.js     the same data, so the app opens without a server
src/engine.js          the selection logic (no DOM; testable in Node)
src/app.js             the interface
src/style.css          screen and A5 print styles
assets/background.png  background image (50% black overlay in the CSS)
assets/print-clouds.png  clouds image for the printed book (watermark)
tests/engine.test.js   engine tests
index.html
```

## Design

Follows the Figma screens (1440 × 820 frame). The interface and the citations are in English (original text).

- Fonts: Roboto across the interface; Roboto Condensed for the notes (each citation's reference); Cormorant Garamond Italic only for the text of the citations.
- Site name: Roboto SemiBold 36/44, no letter spacing, the same on desktop and mobile.
- Bottom bar (Roboto Medium 22/30): the subtitle "Perspectives on Artificial Intelligence and Creative Practice" on the left and "Create Book" on the right.
- "Create Book" appears with the first citation, disabled (40% opacity) until the 25th; it then becomes active (80% opacity, with the keywords' shimmer effect) and opens the book preview. "Print" prints it or saves it as PDF; the back arrow returns to the citations.
- The printed book (A5): a black cover with the title only; a second page with the site's background image and the subtitle in three lines (Perspectives On / Artificial Intelligence And / Creative Practice); then one citation per page and the bibliography, with the clouds image as a 20% watermark behind the text. No date is printed.
- Notes and bibliography follow the Chicago Manual of Style (notes and bibliography): notes are numbered in reading order; the first citation of a source carries the full note, later ones the shortened note; the bibliography lists the sources used, alphabetically.
- Background: the image zooms in and out slowly (100% ↔ 115%) and blurs progressively as it zooms in, sharpening again as it zooms out. Turned off when the system asks for reduced motion.
- Reading: the chosen citations stack in a vertical scroll without fades (the text passes behind the top and bottom bars, which have no background).
- The keywords for the next citation are clickable within the text of the citation itself (no buttons). Selected words and excerpts stay underlined, and a white dotted line (60% opacity) joins their centres in the order they were selected and, once the 25th citation has been selected, runs from the last one to the Create Book button, always behind the text.
- The quotation-mark icon opens and closes the About side panel (right side, full height): project summary and bibliography. Escape or a click outside the panel also closes it.

The fonts come from Google Fonts (an internet connection is needed; without it the browser uses fallback fonts).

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

1. Edit `untitled_web.md`, keeping the format of each citation: `### Qnn — Author, Year`, the `::: palavras-chave`, `::: traducao` and `::: nota` blocks, and the original text on lines starting with `> `. In the original text, mark the span of each keyword:
   - `<u>**word**</u>` when the word appears in the text;
   - `<u>excerpt</u>` when it does not (the excerpt where the concept can be identified).

   Below it, one line per keyword:
   - `- Keyword — no texto: <u>**“word”**</u> / <u>**«PT word»**</u>`;
   - `- Keyword — não aparece no texto; identificável em: <u>“EN excerpt”</u> / <u>«PT excerpt»</u>`.

   Each citation also has three note blocks (Chicago style; `*…*` for italics): `::: nota` (full note with page), `::: nota-curta` (shortened note) and `::: bibliografia` (bibliography entry for the source).
2. Run `python3 scripts/parse.py`.

When reading, each keyword is clickable within the text of the citation, exactly on the marked span. The script stores those positions (`start`, `end`) and checks that every keyword has its marked span and that there are no extra marked spans.

The script validates the data and writes nothing if it finds an error: 25 citations; 3 keywords per citation with weights 1.0, 0.8, 0.6; 24 distinct keywords; each keyword in at least 2 citations; each keyword or excerpt marked in the original English text.

If you change the number of citations or keywords, adjust the constants at the top of `scripts/parse.py` and the expected values in the tests.
