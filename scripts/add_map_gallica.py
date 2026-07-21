#!/usr/bin/env python3
"""
Scaffold a Cartouche puzzle from Gallica (Bibliothèque nationale de France).

Gallica holds millions of public-domain items, strong on French, colonial and
European maps, served over a IIIF image API. Its search API (SRU) blocks
default clients, so this sends a browser User-Agent.

    python scripts/add_map_gallica.py "carte de la Corée"
    python scripts/add_map_gallica.py --pick 1 "carte de l'Indochine"

Prints a paste-ready entry using the `image` / `source` / `credit` fields.
Only add clearly public-domain (pre-1900) sheets; confirm the item is
"domaine public" on its Gallica page. Then run scripts/verify_maps.py.
"""
import argparse, re, sys, ssl, urllib.parse, urllib.request

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36"
CTX = ssl.create_default_context()


def sru(query, limit):
    q = f'(gallica all "{query}") and (dc.type all "carte")'
    url = ("https://gallica.bnf.fr/SRU?operation=searchRetrieve&version=1.2"
           f"&maximumRecords={limit}&query=" + urllib.parse.quote(q))
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    return urllib.request.urlopen(req, timeout=40, context=CTX).read().decode("utf-8", "replace")


def parse(xml):
    out = []
    for chunk in xml.split("<srw:record>")[1:]:
        ark = re.search(r"ark:/12148/(btv1b[a-z0-9]+)", chunk)
        if not ark:
            continue
        title = re.search(r"<dc:title>(.*?)</dc:title>", chunk, re.S)
        date = re.search(r"<dc:date>(.*?)</dc:date>", chunk, re.S)
        creator = re.search(r"<dc:creator>(.*?)</dc:creator>", chunk, re.S)
        rec = {
            "ark": ark.group(1),
            "title": re.sub(r"\s+", " ", (title.group(1) if title else "")).strip(),
            "date": (date.group(1).strip() if date else "?"),
            "creator": re.sub(r"\s+", " ", (creator.group(1) if creator else "")).strip(),
        }
        if not any(r["ark"] == rec["ark"] for r in out):
            out.append(rec)
    return out


def image_url(ark):
    return f"https://gallica.bnf.fr/iiif/ark:/12148/{ark}/f1/full/1500,/0/default.jpg"


def source_url(ark):
    return f"https://gallica.bnf.fr/ark:/12148/{ark}"


def slugify(t):
    s = re.sub(r"[^a-zA-Z0-9]+", "-", t).strip("-").lower()
    return ("gallica-" + s)[:40] or "gallica-map"


def scaffold(r):
    return f'''  {{
    id: "{slugify(r['title'])}",
    title: "TODO short title",
    image: "{image_url(r['ark'])}",
    source: "{source_url(r['ark'])}",
    credit: "the Bibliothèque nationale de France (Gallica)",
    focus: {{ x: 50, y: 50 }},          // TODO nudge onto the geography
    target: {{ lat: 0.0, lng: 0.0 }},    // TODO centroid of the answer
    accept: ["todo"],                    // TODO lowercase country names / aliases
    answerDisplay: "TODO",
    year: "{r['date']}",
    maker: "{r['creator'] or 'TODO'}",
    fact: "TODO one true, interesting line of history."
  }},'''


def main():
    ap = argparse.ArgumentParser(description="Scaffold a Cartouche puzzle from Gallica (BnF).")
    ap.add_argument("query")
    ap.add_argument("--pick", type=int, default=None)
    ap.add_argument("--limit", type=int, default=6)
    args = ap.parse_args()

    recs = parse(sru(args.query, args.limit))
    if not recs:
        print("No map records found.", file=sys.stderr)
        sys.exit(1)
    if args.pick:
        print(scaffold(recs[args.pick - 1]))
        return
    print(f"Top map matches for: {args.query}\n")
    for i, r in enumerate(recs, 1):
        print(f"[{i}] {r['title'][:66]}  [{r['date']}]")
        print(f"    {r['creator'][:60]}")
        print(f"    {image_url(r['ark'])}")
        print()
    print(f'Re-run with --pick N, e.g.:  python scripts/add_map_gallica.py --pick 1 "{args.query}"')


if __name__ == "__main__":
    main()
