#!/usr/bin/env python3
"""Converte untitled_web.md em data/citacoes.json e data/citacoes.js.

Uso:  python3 scripts/parse.py

O markdown é a única fonte de dados. Este script só lê, valida e converte:
não altera, não reordena e não inventa citações nem palavras-chave.
Os blocos "::: print" (capítulos e secções do PDF) são ignorados de propósito.

Se alguma validação falhar, o script lista todos os erros e termina com
código 1, sem escrever ficheiros.
"""

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "untitled_web.md"
OUT_JSON = ROOT / "data" / "citacoes.json"
OUT_JS = ROOT / "data" / "citacoes.js"

EXPECTED_QUOTES = 25
EXPECTED_KEYWORDS = 24
EXPECTED_WEIGHTS = [1.0, 0.8, 0.6]
EXPECTED_PLACES = ["1.º", "2.º", "3.º"]

HEADING_RE = re.compile(r"^### (Q\d{2}) — (.+), (\d{4})\s*$")
SPEAKER_RE = re.compile(r"\(citando ([^)]+)\)")
KEYWORD_RE = re.compile(r"^(.+?) \((\d\.º), (\d(?:\.\d)?)\)$")
# "- Intelligence — no texto: <u>**“intelligence”**</u> / <u>**«inteligência»**</u>"
IN_TEXT_RE = re.compile(r"^- (.+?) — no texto: .*?“(.+?)”")
# "- Critique — não aparece no texto; identificável em: <u>“excerto EN”</u> / <u>«excerto PT»</u>"
EXCERPT_RE = re.compile(r"^- (.+?) — não aparece no texto; identificável em: <u>“(.+?)”</u>")
UNDERLINE_RE = re.compile(r"</?u>|\*\*")
# Trecho marcado no texto: <u>**palavra**</u> (a palavra aparece) ou <u>excerto</u>
MARK_RE = re.compile(r"<u>(\*\*)?(.+?)(?:\*\*)?</u>")
NOTE_RE = re.compile(r"^(.+?)\. (\d{4})\. (.+)$")
VOCAB_RE = re.compile(r"^Vocabulário \((\d+)\): (.+)$", re.MULTILINE)


def split_quote_sections(text):
    """Divide o markdown em blocos, um por citação (do '### Qnn' ao seguinte)."""
    sections = []
    current = None
    for line in text.splitlines():
        if line.startswith("### Q"):
            current = [line]
            sections.append(current)
        elif line.startswith("## ") and current is not None:
            current = None  # p. ex. "## Referências completas" fecha a última citação
        elif current is not None:
            current.append(line)
    return sections


def parse_section(lines, errors):
    """Lê uma citação. Os erros de formato vão para a lista errors."""
    heading = lines[0]
    m = HEADING_RE.match(heading)
    if not m:
        errors.append(f"Título com formato inesperado: {heading!r}")
        return None
    qid, heading_author, year = m.group(1), m.group(2), int(m.group(3))
    speaker_match = SPEAKER_RE.search(heading_author)

    blocks = {}       # conteúdo dos blocos ::: nome ... :::
    quote_lines = []  # linhas começadas por "> "
    evidence = {}     # palavra -> ("termos", [formas]) ou ("excerto", texto)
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
            evidence[ev.group(1).strip()] = ("termos", ev.group(2).strip())
            continue
        ev = EXCERPT_RE.match(line)
        if ev:
            evidence[ev.group(1).strip()] = ("excerto", ev.group(2))

    if block_name is not None:
        errors.append(f"{qid}: o bloco '::: {block_name}' não foi fechado com ':::'")

    for required in ("palavras-chave", "traducao", "nota"):
        if not blocks.get(required):
            errors.append(f"{qid}: falta o bloco '::: {required}'")
    if not quote_lines:
        errors.append(f"{qid}: falta o texto original (linha começada por '> ')")

    # Texto limpo + trechos marcados (<u>…</u>) com as suas posições no texto limpo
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
    source = blocks.get("nota", "")

    # Autor e ano tirados da nota bibliográfica ("Apelido, Nome. Ano. Título")
    author = None
    note = NOTE_RE.match(source)
    if note:
        author = note.group(1)
        if int(note.group(2)) != year:
            errors.append(f"{qid}: o ano do título ({year}) não coincide com o da nota ({note.group(2)})")
    elif source:
        errors.append(f"{qid}: a nota não segue o formato 'Apelido, Nome. Ano. Título': {source!r}")

    keywords = []
    raw_keywords = blocks.get("palavras-chave", "")
    parts = [p.strip() for p in raw_keywords.split("·")] if raw_keywords else []
    for part in parts:
        km = KEYWORD_RE.match(part)
        if not km:
            errors.append(f"{qid}: palavra-chave com formato inesperado: {part!r}")
            continue
        keywords.append({"k": km.group(1), "place": km.group(2), "w": float(km.group(3))})

    return {
        "id": qid,
        "author": author,
        "year": year,
        "speaker": speaker_match.group(1).strip() if speaker_match else None,
        "text": text,
        "text_pt": UNDERLINE_RE.sub("", blocks.get("traducao", "")),
        "source": source,
        "keywords": keywords,
        "_evidence": evidence,
        "_marks": marks,
    }


def locate_spans(q, evidence, errors):
    """Guarda em cada palavra-chave o trecho do texto onde ela é clicável, a partir das marcas
    do markdown: <u>**palavra**</u> quando a palavra aparece, <u>excerto</u> quando não aparece.
    Resultado: k["found"], k["evidence"], k["start"], k["end"]. Cada marca serve uma só palavra."""
    text = q["text"]
    if any(ord(c) > 0xFFFF for c in text):
        errors.append(f"{q['id']}: o texto tem caracteres fora do BMP; as posições não coincidiriam com o JavaScript.")
        return
    marks = q["_marks"]
    used = set()
    for k in q["keywords"]:
        ev = evidence.get(k["k"])
        if ev is None:
            errors.append(f"{q['id']}: falta a justificação de {k['k']}.")
            continue
        kind, value = ev
        found = kind == "termos"
        match = None
        for i, m in enumerate(marks):
            if i in used or m["bold"] != found:
                continue
            same = m["text"].casefold() == value.casefold() if found else m["text"] == value
            if same:
                match = i
                break
        if match is None:
            como = "a negrito e sublinhada (<u>**…**</u>)" if found else "sublinhado (<u>…</u>)"
            errors.append(f"{q['id']}: {k['k']} — “{value}” não está marcado {como} no texto original em inglês.")
            continue
        used.add(match)
        m = marks[match]
        k.update(found=found, evidence=m["text"], start=m["start"], end=m["end"])
    for i, m in enumerate(marks):
        if i not in used:
            errors.append(f"{q['id']}: trecho marcado no texto sem palavra-chave correspondente: “{m['text']}”")

    extra = set(evidence) - {k["k"] for k in q["keywords"]}
    if extra:
        errors.append(f"{q['id']}: justificação para palavra que não é desta citação: {', '.join(sorted(extra))}")


def validate(quotes, vocabulary, errors):
    # 1. Exatamente 25 citações, com ids únicos
    if len(quotes) != EXPECTED_QUOTES:
        errors.append(f"Esperava {EXPECTED_QUOTES} citações, encontrei {len(quotes)}.")
    ids = [q["id"] for q in quotes]
    duplicated = sorted({i for i in ids if ids.count(i) > 1})
    if duplicated:
        errors.append(f"Ids repetidos: {', '.join(duplicated)}")

    usage = {}
    for q in quotes:
        kws = q["keywords"]
        # 2. Exatamente 3 palavras-chave, com pesos 1.0, 0.8, 0.6 por esta ordem
        if len(kws) != 3:
            errors.append(f"{q['id']}: esperava 3 palavras-chave, encontrei {len(kws)}.")
        weights = [k["w"] for k in kws]
        places = [k["place"] for k in kws]
        if len(kws) == 3 and (weights != EXPECTED_WEIGHTS or places != EXPECTED_PLACES):
            errors.append(
                f"{q['id']}: pesos/lugares {list(zip(places, weights))} em vez de 1.º 1.0, 2.º 0.8, 3.º 0.6."
            )
        names = [k["k"] for k in kws]
        if len(set(names)) != len(names):
            errors.append(f"{q['id']}: palavra-chave repetida na mesma citação ({', '.join(names)}).")

        # 5. Cada palavra-chave tem um trecho no texto original (a própria palavra ou o
        #    excerto sublinhado), e os trechos de uma citação não se sobrepõem.
        evidence = q["_evidence"]
        locate_spans(q, evidence, errors)
        for k in kws:
            usage.setdefault(k["k"], []).append(q["id"])

    # 3. 24 palavras-chave diferentes (e as mesmas do vocabulário declarado no markdown)
    if len(usage) != EXPECTED_KEYWORDS:
        errors.append(f"Esperava {EXPECTED_KEYWORDS} palavras-chave diferentes, encontrei {len(usage)}.")
    if vocabulary is not None and set(vocabulary) != set(usage):
        missing = sorted(set(vocabulary) - set(usage))
        unknown = sorted(set(usage) - set(vocabulary))
        if missing:
            errors.append(f"No vocabulário mas em nenhuma citação: {', '.join(missing)}")
        if unknown:
            errors.append(f"Em citações mas não no vocabulário: {', '.join(unknown)}")

    # 4. Cada palavra-chave aparece em pelo menos 2 citações
    for k, qs in sorted(usage.items()):
        if len(qs) < 2:
            errors.append(f"A palavra {k} só aparece em {len(qs)} citação ({', '.join(qs)}).")

    return usage


def main():
    if not SOURCE.exists():
        sys.exit(f"Erro: não encontrei {SOURCE.name} na pasta do projeto.")
    text = SOURCE.read_text(encoding="utf-8")
    errors = []

    vocab_match = VOCAB_RE.search(text)
    vocabulary = None
    if vocab_match:
        vocabulary = [v.strip() for v in vocab_match.group(2).split(",")]
        if len(vocabulary) != int(vocab_match.group(1)):
            errors.append(f"A linha do vocabulário diz {vocab_match.group(1)} mas lista {len(vocabulary)} palavras.")

    quotes = [q for q in (parse_section(s, errors) for s in split_quote_sections(text)) if q]
    usage = validate(quotes, vocabulary, errors)

    if errors:
        print(f"✗ {len(errors)} erro(s) em {SOURCE.name}. Nada foi escrito.\n", file=sys.stderr)
        for e in errors:
            print(f"  - {e}", file=sys.stderr)
        sys.exit(1)

    for q in quotes:
        del q["_evidence"]
        del q["_marks"]
        for k in q["keywords"]:
            del k["place"]  # o lugar está implícito na ordem (1.º, 2.º, 3.º)

    data = {"keywords": sorted(usage, key=str.casefold), "quotes": quotes}
    payload = json.dumps(data, ensure_ascii=False, indent=2)
    OUT_JSON.parent.mkdir(exist_ok=True)
    OUT_JSON.write_text(payload + "\n", encoding="utf-8")
    # Versão em script para a app abrir com duplo clique (file:// bloqueia fetch)
    OUT_JS.write_text(
        "// Gerado por scripts/parse.py — não editar à mão.\n"
        f"window.CITACOES = {payload};\n",
        encoding="utf-8",
    )
    print(f"✓ {len(quotes)} citações, {len(usage)} palavras-chave. Escrito:")
    print(f"  {OUT_JSON.relative_to(ROOT)}\n  {OUT_JS.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
