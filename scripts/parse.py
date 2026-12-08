#!/usr/bin/env python3
"""Converts untitled_web.md into data/quotations.json and data/quotations.js.

Usage:  python3 scripts/parse.py

The markdown is the single source of data. This script only reads, validates and converts:
it never changes, reorders or invents quotations or keywords.
The "::: print" blocks (chapters and sections of the PDF) are ignored on purpose.

The markdown itself is written in Portuguese, so the markers matched below
("palavras-chave", "traducao", "nota", "no texto:", ...) are part of the data format.

If any validation fails, the script lists every error and exits with
code 1, without writing any file.
"""

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "untitled_web.md"
OUT_JSON = ROOT / "data" / "quotations.json"
OUT_JS = ROOT / "data" / "quotations.js"

EXPECTED_QUOTES = 25
EXPECTED_KEYWORDS = 24
EXPECTED_WEIGHTS = [1.0, 0.8, 0.6]
EXPECTED_PLACES = ["1.º", "2.º", "3.º"]

HEADING_RE = re.compile(r"^### (Q\d{2}) — (.+), (\d{4})\s*$")
SPEAKER_RE = re.compile(r"\(citando ([^)]+)\)")
KEYWORD_RE = re.compile(r"^(.+?) \((\d\.º), (\d(?:\.\d)?)\)$")
# "- Intelligence — no texto: <u>**“intelligence”**</u> / <u>**«inteligência»**</u>"
IN_TEXT_RE = re.compile(r"^- (.+?) — no texto: .*?“(.+?)”")
# "- Critique — não aparece no texto; identificável em: <u>“EN excerpt”</u> / <u>«PT excerpt»</u>"
EXCERPT_RE = re.compile(r"^- (.+?) — não aparece no texto; identificável em: <u>“(.+?)”</u>")
UNDERLINE_RE = re.compile(r"</?u>|\*\*")
# Span marked in the text: <u>**word**</u> (the word appears) or <u>excerpt</u>
MARK_RE = re.compile(r"<u>(\*\*)?(.+?)(?:\*\*)?</u>")
# Chicago bibliography entry: "Surname, Name. Title. … Year. …"
BIB_RE = re.compile(r"^[^,.]+, [^.]+\. ")
VOCAB_RE = re.compile(r"^Vocabulário \((\d+)\): (.+)$", re.MULTILINE)


def split_quote_sections(text):
    """Splits the markdown into blocks, one per quotation (from '### Qnn' to the next)."""
    sections = []
    current = None
    for line in text.splitlines():
        if line.startswith("### Q"):
            current = [line]
            sections.append(current)
        elif line.startswith("## ") and current is not None:
            current = None  # e.g. "## Referências completas" closes the last quotation
        elif current is not None:
            current.append(line)
    return sections


def parse_section(lines, errors):
    """Reads one quotation. Format errors are appended to errors."""
    heading = lines[0]
    m = HEADING_RE.match(heading)
    if not m:
        errors.append(f"Unexpected heading format: {heading!r}")
        return None
    qid, heading_author, year = m.group(1), m.group(2), int(m.group(3))
    speaker_match = SPEAKER_RE.search(heading_author)

    blocks = {}       # contents of the ::: name ... ::: blocks
    quote_lines = []  # lines starting with "> "
    evidence = {}     # keyword -> ("term", text) or ("excerpt", text)
    block_name = None
    block_lines = []

    for line in lines[1:]:
        if block_name is not None:
            if line.strip() == ":::":
                blocks[block_name] = "\n".join(block_lines).strip()
                block_name, block_lines = None, []
            else:
                block_lines.append(line)
            continue
        if line.startswith("::: "):
            block_name = line[4:].strip()
            continue
        if line.startswith("> "):
            quote_lines.append(line[2:].strip())
            continue
        ev = IN_TEXT_RE.match(line)
        if ev:
            evidence[ev.group(1).strip()] = ("term", ev.group(2).strip())
            continue
        ev = EXCERPT_RE.match(line)
        if ev:
            evidence[ev.group(1).strip()] = ("excerpt", ev.group(2))

    if block_name is not None:
        errors.append(f"{qid}: block '::: {block_name}' was not closed with ':::'")

    for required in ("palavras-chave", "traducao", "nota", "nota-curta", "bibliografia"):
        if not blocks.get(required):
            errors.append(f"{qid}: missing block '::: {required}'")
    if not quote_lines:
        errors.append(f"{qid}: missing original text (line starting with '> ')")

    # Clean text + marked spans (<u>…</u>) with their positions in the clean text
    raw = " ".join(quote_lines)
    text_parts, marks, pos, last = [], [], 0, 0
    for m in MARK_RE.finditer(raw):
        before = UNDERLINE_RE.sub("", raw[last:m.start()])
        text_parts.append(before)
        pos += len(before)
        seg = m.group(2)
        marks.append({"start": pos, "end": pos + len(seg), "text": seg, "bold": bool(m.group(1))})
        text_parts.append(seg)
        pos += len(seg)
        last = m.end()
    text_parts.append(UNDERLINE_RE.sub("", raw[last:]))
    text = "".join(text_parts)
    # Notes follow the Chicago Manual of Style (notes and bibliography):
    # full note on the first citation of a source, shortened note afterwards,
    # and one bibliography entry per source. *…* marks italics.
    note = blocks.get("nota", "")
    note_short = blocks.get("nota-curta", "")
    bibliography = blocks.get("bibliografia", "")
    author = SPEAKER_RE.sub("", heading_author).strip()
    for name, value in (("nota", note), ("nota-curta", note_short), ("bibliografia", bibliography)):
        if value and (not value.endswith((".", ".”")) or value.count("*") % 2):
            errors.append(f"{qid}: '::: {name}' must end with a full stop and close every *italic*: {value!r}")
    if note and str(year) not in note:
        errors.append(f"{qid}: heading year ({year}) does not appear in the note")
    if bibliography and (str(year) not in bibliography or not BIB_RE.match(bibliography)):
        errors.append(f"{qid}: bibliography entry should read 'Surname, Name. Title. … {year}': {bibliography!r}")

    keywords = []
    raw_keywords = blocks.get("palavras-chave", "")
    parts = [p.strip() for p in raw_keywords.split("·")] if raw_keywords else []
    for part in parts:
        km = KEYWORD_RE.match(part)
        if not km:
            errors.append(f"{qid}: unexpected keyword format: {part!r}")
            continue
        keywords.append({"k": km.group(1), "place": km.group(2), "w": float(km.group(3))})

    return {
        "id": qid,
        "author": author,
        "year": year,
        "speaker": speaker_match.group(1).strip() if speaker_match else None,
        "text": text,
        "text_pt": UNDERLINE_RE.sub("", blocks.get("traducao", "")),
        "note": note,
        "note_short": note_short,
        "bibliography": bibliography,
        "keywords": keywords,
        "_evidence": evidence,
        "_marks": marks,
    }


def locate_spans(q, evidence, errors):
    """Stores, in each keyword, the span of the text where it is clickable, taken from the
    markdown marks: <u>**word**</u> when the word appears, <u>excerpt</u> when it does not.
    Result: k["found"], k["evidence"], k["start"], k["end"]. Each mark serves one keyword only."""
    text = q["text"]
    if any(ord(c) > 0xFFFF for c in text):
        errors.append(f"{q['id']}: text has characters outside the BMP; positions would not match JavaScript.")
        return
    marks = q["_marks"]
    used = set()
    for k in q["keywords"]:
        ev = evidence.get(k["k"])
        if ev is None:
            errors.append(f"{q['id']}: missing evidence for {k['k']}.")
            continue
        kind, value = ev
        found = kind == "term"
        match = None
        for i, m in enumerate(marks):
            if i in used or m["bold"] != found:
                continue
            same = m["text"].casefold() == value.casefold() if found else m["text"] == value
            if same:
                match = i
                break
        if match is None:
            how = "bold and underlined (<u>**…**</u>)" if found else "underlined (<u>…</u>)"
            errors.append(f"{q['id']}: {k['k']} — “{value}” is not marked {how} in the original English text.")
            continue
        used.add(match)
        m = marks[match]
        k.update(found=found, evidence=m["text"], start=m["start"], end=m["end"])
    for i, m in enumerate(marks):
        if i not in used:
            errors.append(f"{q['id']}: marked span with no matching keyword: “{m['text']}”")

    extra = set(evidence) - {k["k"] for k in q["keywords"]}
    if extra:
        errors.append(f"{q['id']}: evidence for a keyword that is not in this quotation: {', '.join(sorted(extra))}")


def validate(quotes, vocabulary, errors):
    # 1. Exactly 25 quotations, with unique ids
    if len(quotes) != EXPECTED_QUOTES:
        errors.append(f"Expected {EXPECTED_QUOTES} quotations, found {len(quotes)}.")
    ids = [q["id"] for q in quotes]
    duplicated = sorted({i for i in ids if ids.count(i) > 1})
    if duplicated:
        errors.append(f"Duplicated ids: {', '.join(duplicated)}")

    usage = {}
    for q in quotes:
        kws = q["keywords"]
        # 2. Exactly 3 keywords, with weights 1.0, 0.8, 0.6 in this order
        if len(kws) != 3:
            errors.append(f"{q['id']}: expected 3 keywords, found {len(kws)}.")
        weights = [k["w"] for k in kws]
        places = [k["place"] for k in kws]
        if len(kws) == 3 and (weights != EXPECTED_WEIGHTS or places != EXPECTED_PLACES):
            errors.append(
                f"{q['id']}: places/weights {list(zip(places, weights))} instead of 1st 1.0, 2nd 0.8, 3rd 0.6."
            )
        names = [k["k"] for k in kws]
        if len(set(names)) != len(names):
            errors.append(f"{q['id']}: keyword repeated in the same quotation ({', '.join(names)}).")

        # 5. Every keyword has a span in the original text (the word itself or the
        #    underlined excerpt), and the spans of one quotation do not overlap.
        evidence = q["_evidence"]
        locate_spans(q, evidence, errors)
        for k in kws:
            usage.setdefault(k["k"], []).append(q["id"])

    # 3. 24 distinct keywords (and the same as the vocabulary declared in the markdown)
    if len(usage) != EXPECTED_KEYWORDS:
        errors.append(f"Expected {EXPECTED_KEYWORDS} distinct keywords, found {len(usage)}.")
    if vocabulary is not None and set(vocabulary) != set(usage):
        missing = sorted(set(vocabulary) - set(usage))
        unknown = sorted(set(usage) - set(vocabulary))
        if missing:
            errors.append(f"In the vocabulary but in no quotation: {', '.join(missing)}")
        if unknown:
            errors.append(f"In quotations but not in the vocabulary: {', '.join(unknown)}")

    # 4. Every keyword appears in at least 2 quotations
    for k, qs in sorted(usage.items()):
        if len(qs) < 2:
            errors.append(f"Keyword {k} appears in only {len(qs)} quotation ({', '.join(qs)}).")

    # 6. A source has a single bibliography entry
    by_author = {}
    for q in quotes:
        by_author.setdefault((q["author"], q["year"]), set()).add(q["bibliography"])
    for (author, year), entries in sorted(by_author.items()):
        if len(entries) > 1:
            errors.append(f"{author} {year}: different bibliography entries for the same source.")

    return usage


def main():
    if not SOURCE.exists():
        sys.exit(f"Error: {SOURCE.name} not found in the project folder.")
    text = SOURCE.read_text(encoding="utf-8")
    errors = []

    vocab_match = VOCAB_RE.search(text)
    vocabulary = None
    if vocab_match:
        vocabulary = [v.strip() for v in vocab_match.group(2).split(",")]
        if len(vocabulary) != int(vocab_match.group(1)):
            errors.append(f"The vocabulary line says {vocab_match.group(1)} but lists {len(vocabulary)} keywords.")

    quotes = [q for q in (parse_section(s, errors) for s in split_quote_sections(text)) if q]
    usage = validate(quotes, vocabulary, errors)

    if errors:
        print(f"✗ {len(errors)} error(s) in {SOURCE.name}. Nothing was written.\n", file=sys.stderr)
        for e in errors:
            print(f"  - {e}", file=sys.stderr)
        sys.exit(1)

    for q in quotes:
        del q["_evidence"]
        del q["_marks"]
        for k in q["keywords"]:
            del k["place"]  # the place is implicit in the order (1st, 2nd, 3rd)

    data = {"keywords": sorted(usage, key=str.casefold), "quotes": quotes}
    payload = json.dumps(data, ensure_ascii=False, indent=2)
    OUT_JSON.parent.mkdir(exist_ok=True)
    OUT_JSON.write_text(payload + "\n", encoding="utf-8")
    # Script version so the app opens with a double click (file:// blocks fetch)
    OUT_JS.write_text(
        "// Generated by scripts/parse.py — do not edit by hand.\n"
        f"window.QUOTATIONS = {payload};\n",
        encoding="utf-8",
    )
    print(f"✓ {len(quotes)} quotations, {len(usage)} keywords. Written:")
    print(f"  {OUT_JSON.relative_to(ROOT)}\n  {OUT_JS.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
