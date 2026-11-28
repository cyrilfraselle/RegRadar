"""Guidance index for Ask the law and Map a policy (docs/data/guidance-index.json).

Rebuilt at the end of every engine run, so it follows what RegWatch collects.

What goes in, by publisher, according to each publisher's reuse terms (checked
2026-11-28; not legal advice):
  * FULL TEXT paragraphs, with locators: EBA (reproduction authorised with the
    source acknowledged), European Commission (reuse with attribution), AMLA
    (non-commercial reproduction authorised with the source acknowledged: fine
    for the free prototype, needs AMLA's permission before a paid product).
  * TITLE + RegRadar's own one-line summary + link only: everyone else (NBB and
    FATF reserve their rights; FSMA and Wolfsberg terms not confirmed).
EU legislation is not here: Ask the law already reads it from docs/data/laws/.
"""
from __future__ import annotations

import json
from pathlib import Path

FULL_TEXT = {"EBA": "reuse with attribution (EBA legal notice)",
             "European Commission (DG FISMA)": "reuse with attribution (Commission reuse policy)",
             "AMLA": "non-commercial reuse with attribution (AMLA legal notice)"}
MAX_PARAS = 40          # per document
MAX_CHARS = 700         # per paragraph
WEIGHT = {"legislation": "binding", "rts_its_draft": "draft", "consultation": "draft", "guideline": "supervisory expectation",
          "faq": "supervisory expectation", "enforcement": "information", "supervisory_communication": "information"}
SKIP_AUTHORITIES = {"EU Publications Office (EUR-Lex data)"}


def build(sources_dir: Path, seed_path: Path, out_path: Path) -> dict:
    entries = json.loads((sources_dir / "entries.json").read_text(encoding="utf-8")).get("entries", {})
    entries = entries if isinstance(entries, list) else list(entries.values())
    passages, docs_seen = [], set()

    # 1. full text where the publisher allows it
    for f in sorted((sources_dir / "docs").glob("*.json")):
        try:
            d = json.loads(f.read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError):
            continue
        pub = d.get("authority", "")
        if pub not in FULL_TEXT:
            continue
        n = 0
        for s in d.get("sections", []):
            for p in s.get("paras", []):
                t = (p.get("text") or "").strip()
                if len(t) < 60:
                    continue
                passages.append({"id": f"{d['id']}:{p.get('loc', n)}", "kind": "guidance", "mode": "text", "name": pub,
                                 "title": d.get("title", "")[:200], "heading": s.get("heading", "")[:120], "loc": p.get("loc", ""),
                                 "text": t[:MAX_CHARS], "href": d.get("url", ""), "date": (d.get("publication_date") or "")[:10],
                                 "weight": WEIGHT.get(d.get("type", ""), "information"), "reuse": FULL_TEXT[pub],
                                 "topics": p.get("topics", [])})
                n += 1
                if n >= MAX_PARAS:
                    break
            if n >= MAX_PARAS:
                break
        if n:
            docs_seen.add(d.get("url", ""))

    # 2. curated reference texts (FATF, Wolfsberg, EBA guidelines, FSMA circulars...): our summary + link
    seed = json.loads(seed_path.read_text(encoding="utf-8")) if seed_path.exists() else {"documents": []}
    for d in seed.get("documents", []):
        if d.get("read"):                 # EU acts: Ask the law has the full text already
            continue
        v = sorted(d.get("versions", []), key=lambda x: x.get("date", ""), reverse=True)
        url = v[0]["url"] if v else ""
        passages.append({"id": d["id"], "kind": "guidance", "mode": "summary", "name": d["publisher"], "title": d["title"],
                         "text": f"{d['title']}. {d.get('what', '')}", "href": url, "date": (v[0].get("date", "") if v else ""),
                         "weight": d.get("weight", "information"), "reuse": d.get("reuse", "link only"),
                         "themes": d.get("topics", []), "subtopics": d.get("subtopics", [])})
        docs_seen.add(url)

    # 3. other collected documents (NBB guidance pages, FSMA...): title + link
    for e in entries:
        if not e.get("in_scope") or e.get("change") == "withdrawn" or e.get("url") in docs_seen:
            continue
        if e.get("authority") in SKIP_AUTHORITIES or e.get("authority") in FULL_TEXT and e.get("type") == "supervisory_communication":
            continue
        if e.get("type") == "supervisory_communication":
            continue
        passages.append({"id": e["id"], "kind": "guidance", "mode": "title", "name": e.get("authority", ""), "title": e.get("title", ""),
                         "text": e.get("title", ""), "href": e.get("url", ""), "date": (e.get("date") or e.get("first_seen") or "")[:10],
                         "weight": WEIGHT.get(e.get("type", ""), "information"), "reuse": "link only", "topics": e.get("topics", [])})

    out = {"_meta": {"purpose": "Guidance passages for Ask the law and Map a policy. Built by regwatch_sources/guidance.py at the end of each engine run.",
                     "modes": {"text": "verbatim paragraph from a publisher that allows reuse", "summary": "title and RegRadar's own summary, not the publisher's words",
                               "title": "title only, open the source"},
                     "reuse": FULL_TEXT, "counts": {m: sum(1 for p in passages if p["mode"] == m) for m in ("text", "summary", "title")}},
           "passages": passages}
    out_path.write_text(json.dumps(out, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    return out["_meta"]["counts"]


if __name__ == "__main__":
    root = Path(__file__).resolve().parent.parent
    print(build(root / "docs/data/sources", root / "docs/data/library-seed.json", root / "docs/data/guidance-index.json"))
