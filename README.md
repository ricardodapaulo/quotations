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
assets/background-blur.jpg  the same image, pre-blurred (faded in during the zoom instead of an animated CSS blur)
assets/favicon.svg     favicon: a black square with square corners (PNG copies: favicon-32.png, apple-touch-icon.png)
tests/engine.test.js   engine tests
index.html
```

## Design

Follows the Figma screens (1440 × 820 frame). The interface and the citations are in English (original text).

- Fonts: Roboto across the interface; Roboto Condensed Regular 16/20 for the notes (each citation's reference, at 30% opacity so it recedes behind the citation) and the citation counter; Cormorant Garamond Italic Regular only for the text of the citations (at 90% opacity on screen).
- Site name: Roboto SemiBold 36/44, no letter spacing, the same on desktop and mobile. It is also the way home (except on the start screen, where it is plain text): a click returns straight to the start words with an empty book, without confirmation.
- While reading and on the book preview, the site name and the About icon fade out; hovering (or focusing) each one brings it back. On touch screens the first tap reveals it for a few seconds and a second tap uses it. The About icon stays visible while the panel is open.
- Start: the opening text (Roboto Regular 16/22, 40%, centred, in a 348px column; the second sentence starts on a new line, with no space between them) fades in slowly as a whole (2.4s); "Explore" appears 2s after the text starts to appear, 48px below it. A click shows it at once.
- Bottom bar, centred: from the first citation on, the reader's progress, "01 of 25 citations : Towards your book" (the notes' lettering, Roboto Condensed Regular 16/20, at 30%), updated with every citation.
- Once the 25th citation is in, "Create Book" (Roboto Regular 22/30) takes the progress's place (80% opacity, with the keywords' shimmer effect) and opens the book preview, where it is no longer shown. In the preview, "Back", "Print" and "New Book" are plain words in the same type as Create Book, one group centred on the top bar (on the line of the title, 32px apart; just below the top bar on screens up to 520px wide). The pages scroll across the whole screen and pass behind the transparent bars (no background, blur or mask). "Print" prints the book or saves it as PDF; afterwards (or after Cancel) the reader stays on the preview. Only "New Book" starts a new book, at once (no confirmation), at the start words. "Back" returns to the citations.
- The printed book (A5): a black cover with the title (Roboto SemiBold 28pt) and, below it, the subtitle in two lines (A Book On / AI and Creative Practice, Roboto Regular 10.5pt), white and centred in the upper part of the page; then one citation per page, white on black, alternating left- and right-hand pages (the first citation is on the back of the cover, a left-hand page): a narrow column with the note at the top on the inner side (towards the spine) and the citation (Cormorant Garamond Italic Regular 17pt, aligned left, without hyphenation; the note in Roboto Condensed Regular) on the outer side; and the references, "References", white on black like the citation pages. No date or page numbers are printed.
- Notes and bibliography follow the Chicago Manual of Style, 17th edition (notes and bibliography), without web addresses: notes are numbered in reading order and give the source and page (the chapter, when the source has no page numbers); in each reader's book, the first citation of a source carries the full note and later ones the shortened note, whatever path the reader takes; the bibliography lists the sources used, alphabetically (a repeated author becomes ———).
- Background: the image zooms in and out slowly (100% ↔ 115%) and blurs progressively as it zooms in, sharpening again as it zooms out. Turned off when the system asks for reduced motion.
- Start words: scattered over a field in the centre of the screen (80% of it, within the space between the title and the bottom bar, so the words span at least 70% of its width; larger only when the words need it), never touching.
- Start words: the effect runs on random groups of 6 of the 24 words at a time (new groups every round, never repeating the words that have just had it).
- Reading: each new citation rises slightly into place (1.2s) as the screen scrolls to it, while its text appears progressively, word by word (each word fading in), as if written in real time; once it has been written, its note fades in as a whole (0.8s). Each citation is written at its own tempo (quick, moderate or slow, never the same as the previous one), and within it the pace is uneven: some words quicker, some slower, short bursts of a few words and a pause after commas and full stops. The formatting is kept and only new citations are revealed this way; the words that can be chosen become clickable as soon as the citation has been written, and their effect then fades in gently (1.5s) (off when the system asks for reduced motion); the chosen citations stack in a vertical scroll without fades (the text passes behind the top and bottom bars, which have no background).
- The keywords for the next citation are clickable within the text of the citation itself (no buttons). Selected words and excerpts stay underlined, and a thin, solid white line (60% opacity, 1px: half the 2px underline) touches the middle of each one (of its first word, so it stays on the text when an excerpt wraps), in the order they were selected and, once the 25th citation has been selected, runs on to it and then to the Create Book button, always behind the text. Hovering (or focusing) a word that can be chosen previews the connection: a fainter line (30%) from the last chosen word to it, fading in and out; the click makes it part of the line. The first citation has no preview (there is no chosen word yet to start from). In the 25th citation (no more choices) the word or excerpt that connects it to the previous one is underlined, without the effect (only Create Book has it): the keyword the reader chose, or else one it shares with the previous citation, or else its main keyword. The line reaches a new citation only once it has settled.
- The quotation-mark icon (80%, 100% on hover, open or closed) opens and closes the About side panel (right side, full height). Inside: the title "About" (26/40, 80%) on the line of the icon (below the top bar on small screens), the text (80%, 16px in from the headings; only the project's name, "Untitled — A Book on AI and Creative Practice", in Roboto Regular, the rest in Light), right below it the student and academic details (90%), then "Bibliographic References" (80%; entries left-aligned at 80%, 16px in from the heading, without web addresses). Escape or a click outside the panel also closes it.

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

1. Edit `untitled_web.md`, keeping the format of each citation: `### Qnn — Author, Year`, the `::: palavras-chave`, `::: traducao` and `::: nota` blocks, and the original text on lines starting with `> ` (only the words of the citation: when the author quotes someone else, the person is named in the heading, `(citando Name)`, and in the note, not at the end of the text; the one exception is Q13, which ends with “(Robbie Barrat)” by the author's choice. Cuts are marked with `[...]`, at the start or end of the text as needed). In the original text, mark the span of each keyword:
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
