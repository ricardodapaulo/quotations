# [Un]Titled — Reflections on AI and Creative Agency


A web application in which each reader composes their own book of citations on artificial intelligence and creative practice by choosing keywords. Once all 25 citations have been selected, the book can be previewed and printed in A4.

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
src/style.css          screen and A4 print styles
assets/background.png  background image (50% black overlay in the CSS)
assets/background-blur.jpg  the same image, pre-blurred (faded in during the zoom instead of an animated CSS blur)
assets/favicon.svg     favicon: a black square with square corners (PNG copies: favicon-32.png, apple-touch-icon.png)
tests/engine.test.js   engine tests
index.html
```

## Design

Follows the Figma screens (1440 × 820 frame). The interface and the citations are in English (original text).

- Fonts: Roboto across the interface; Roboto Condensed Regular 16/20 for the notes (each citation's reference, at 30% opacity so it recedes behind the citation) and the citation counter; Cormorant Garamond Italic Regular for the text of the citations (at 90% opacity on screen) and, in Bold Italic, for the site name.
- Site name: Cormorant Garamond Bold Italic 36/44 (the citations' font, in bold), no letter spacing, the same on desktop and mobile. It is also the way home (except on the start screen, where it is plain text): a click returns straight to the start words with an empty book, without confirmation.
- While reading and on the book preview, the site name and the About icon fade out; hovering (or focusing) each one brings it back. On touch screens the first tap reveals it for a few seconds and a second tap uses it. The About icon stays visible while the panel is open.
- Start: the opening text (the citations' font, Cormorant Garamond Italic SemiBold, 22/28, 60%, centred, in a 348px column; the second sentence starts on a new line, with no space between them) is written with the citations' effect, word by word (each word fading in, at the same uneven pace: bursts of quick words, pauses after commas and full stops), in about 3 seconds; the lines never shift, as every word keeps its place from the start; "Explore" appears as soon as the last letter is typed, 48px below it. A click shows it at once.
- Bottom bar, centred: from the first citation on, the reader's progress in two lines, in the citations' font (Cormorant Garamond Italic, 80% like the title): "01" (Bold 68px) followed by "of" (Medium 22px) and "25" (Medium 36px), and below it "Citations : Towards Your Book" (Medium 22px); baselines 42px apart, so the figures' tails (the large 4, 5, 7…) never touch the second line, the second 27px above the bottom edge. Updated with every citation: the count (only the first number) rolls upwards as it changes: softly: the old number rises a little (20%), blurs slightly (2px) and fades out (0.6s), and the new one rises from just below into place, sharpening as it settles (0.8s, starting 0.1s later), both on gentle sine curves; only transform, opacity and a light blur move, both numbers share one spot, set against "of" in room for the widest count, so nothing jumps (off when the system asks for reduced motion). Hidden shortcut: clicking the "25" completes the book at once from the current citation, along a random path never generated before in that browser (remembered in localStorage; once no new path turns up, the memory starts again); it does not look clickable (no pointer, no hover effect).
- Once the 25th citation is in, "Create Book" (the type of the counter's first number, Cormorant Garamond Bold Italic 68px, on the same baseline, 69px above the bottom edge) takes the progress's place (80% opacity, with the keywords' shimmer effect) and opens the book preview, where it is no longer shown. In the preview, "Back", "Print" and "Refresh" are plain words in the citations' font (Cormorant Garamond Italic Bold 32/40), one group centred on the top bar (on the line of the title, 32px apart; just below the top bar on screens up to 520px wide). The pages scroll across the whole screen and pass behind the transparent bars (no background, blur or mask). "Print" prints the book or saves it as PDF; afterwards (or after Cancel) the reader stays on the preview. Only "Refresh" starts a new book, at once (no confirmation), at the start words. "Back" returns to the citations.
- The printed book (A4): a black cover, aligned left, in the citations' font: the title "[Un]Titled" (Cormorant Garamond Italic Bold 36pt, baseline 60mm from the top, 31mm from the left edge) and, below it, the subtitle "Reflections on AI and Creative Agency" (Italic Regular 22pt, baseline 13.25mm below the title's); then one citation per page, white on black, alternating left- and right-hand pages (the first citation is on the back of the cover, a left-hand page): a narrow column (34mm) with the note at the top on the inner side (towards the spine) and the citation (Cormorant Garamond Italic Regular 29.5pt, aligned left, without hyphenation; the note in Roboto Condensed Regular 10pt) on the outer side, in a 113mm column. The citations' size is one for all, calculated so that a citation takes about 2/3 of the page (the median citation is 200mm tall; 2/3 of the page is 198mm); and the references, "References" (Bold 28pt), white on black like the citation pages, in the citations' font, upright (Cormorant Garamond Medium 14pt; italic only where the Chicago style requires it, as in titles; the notes on the citation pages stay in Roboto Condensed), opening (right after the heading) with the same rights statement as About ("All citations included in this book are the work of their respective authors or copyright holders…"). No date or page numbers are printed.
- Notes and bibliography follow the Chicago Manual of Style, 17th edition (notes and bibliography), without web addresses: notes are numbered in reading order and give only the author, the work and the year (no pages), even when a source repeats; the bibliography lists the sources used, alphabetically, each entry complete (a repeated author is written in full, never replaced by ———).
- Background: the image zooms in and out slowly (100% ↔ 115%) and blurs progressively as it zooms in, sharpening again as it zooms out. Turned off when the system asks for reduced motion.
- Start words: scattered over a field in the centre of the screen (80% of it, within the space between the title and the bottom bar, so the words span at least 70% of its width; larger only when the words need it), never touching.
- Start words: the effect runs on random groups of 6 of the 24 words at a time (new groups every round, never repeating the words that have just had it).
- Reading: the first citation sits at the top, 32px below the top bar, and each new one appears below the previous one; the screen never scrolls by itself, and while the citations fit on screen it does not scroll at all; once they reach past the bottom of the screen the reader can scroll, up until the last citation has almost gone (its end 32px below the top bar); once the 25th citation is in, the scroll stops with its end 48px above Create Book; and "Back" from the book preview returns to where the reader left it. Each new citation rises slightly into place (1.2s), while its text appears progressively, word by word (each word fading in), as if written in real time; its note fades in as a whole (0.4s), starting together with the citation's last word. Each citation is written at its own tempo (quick, moderate or slow, never the same as the previous one), and within it the pace is uneven: some words quicker, some slower, short bursts of a few words and a pause after commas and full stops. The formatting is kept and only new citations are revealed this way; each word or excerpt that can be chosen becomes clickable as soon as it has appeared (without waiting for the rest of the citation), and its effect then fades in gently (1.5s) (off when the system asks for reduced motion); the chosen citations stack in a vertical scroll without fades (24px from each citation to its note, 36px from the note to the next citation) (the text passes behind the top and bottom bars, which have no background).
- The keywords for the next citation are clickable within the text of the citation itself (no buttons). Selected words and excerpts stay underlined, and a thin, solid white line (60% opacity, 1px: half the 2px underline) touches the middle of each one (of its first word, so it stays on the text when an excerpt wraps), in the order they were selected, always behind the text; its last connection is the 25th citation's word or excerpt (it does not run on to the Create Book button). Hovering (or focusing) a word that can be chosen previews the connection: a fainter line (30%) from the last chosen word to it, fading in and out; the click makes it part of the line. The first citation has no preview (there is no chosen word yet to start from). In the 25th citation (no more choices) the word or excerpt that connects it to the previous one is underlined, without the effect (only Create Book has it): the keyword the reader chose, or else one it shares with the previous citation, or else its main keyword. The line reaches a new citation only once it has settled.
- The quotation mark (the citations' character, Cormorant Garamond Italic Regular, at the size of the former icon; 80%, 100% on hover): the opening mark “ opens and the closing mark ” closes the About side panel (right side, full height). Inside (italic only where the Chicago style requires it): the title "About" (as Back, Print and Refresh: Italic Bold 32/40, 80%, 32px above the text), all the content (text, details, rights statement and references) in Roboto Regular 16/22; "References" less prominent, upright Cormorant Garamond Bold 24/32 on the line of the icon (below the top bar on small screens), the text (80%, 16px in from the headings; the rights statement sits right after the References heading, as in the printed book; only the project's name, "[Un]Titled: Reflections on AI and Creative Agency", in Roboto Medium Italic), right below it the student and academic details (16/20, 80%), then "References" (80%; entries left-aligned at 80%, 16px in from the heading, each with a Chicago hanging indent (following lines indented 2em), without web addresses). Escape or a click outside the panel also closes it.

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
