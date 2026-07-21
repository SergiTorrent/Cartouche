#!/usr/bin/env python3
"""
Scaffold a new Cartouche puzzle from Wikimedia Commons.

Give it a search term (or an exact "File:Name.jpg"). It queries Commons, shows
the top public-domain matches with year + cartographer, and prints a ready-to-
paste entry for assets/js/puzzles.js — you just fill in focus / target / accept
/ fact and append it to the END of the CARTOUCHE_PUZZLES array.

    python scripts/add_map.py "Ortelius Poloniae"
    python scripts/add_map.py --pick 1 "Blaeu Nova Belgica"
    python scripts/add_map.py "File:1584 map of Greece by Abraham Ortelius.jpg"

Only append maps that are clearly public domain (the license is printed for
each result). Never change existing entries' order — the daily rotation walks
the array in order, so a reorder would change which map a past day showed.
"""
import argparse, json, re, sys, urllib.parse, urllib.request

API = "https://commons.wikimedia.org/w/api.php"
UA = {"User-Agent": "CartoucheGame/0.1 (map scaffolding; https://github.com/SergiTorrent/Cartouche)"}


def strip(html):
    return re.sub("<[^>]+>", "", html or "").strip()


def api(params):
    url = API + "?" + urllib.parse.urlencode(params)
    return json.load(urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30))


def search(query, limit=5):
    if query.lower().startswith("file:"):
        params = {"action": "query", "format": "json", "prop": "imageinfo",
                  "iiprop": "url|extmetadata|size", "titles": query}
    else:
        params = {"action": "query", "format": "json", "prop": "imageinfo",
                  "iiprop": "url|extmetadata|size", "generator": "search",
                  "gsrsearch": f"filetype:bitmap {query}", "gsrnamespace": "6",
                  "gsrlimit": str(limit)}
    pages = api(params).get("query", {}).get("pages", {})
    out = []
    for p in pages.values():
        ii = (p.get("imageinfo") or [{}])[0]
        em = ii.get("extmetadata", {})
        out.append({
            "title": p.get("title", ""),
            "year": strip(em.get("DateTimeOriginal", {}).get("value")) or "?",
            "artist": strip(em.get("Artist", {}).get("value")) or "Unknown",
            "license": strip(em.get("LicenseShortName", {}).get("value")) or "?",
            "w": ii.get("width"), "h": ii.get("height"),
        })
    return out


def slugify(title):
    base = re.sub(r"^File:", "", title)
    base = re.sub(r"\.\w+$", "", base)
    base = re.sub(r"[^a-zA-Z0-9]+", "-", base).strip("-").lower()
    return base[:40] or "new-map"


def scaffold(r):
    file_name = re.sub(r"^File:", "", r["title"])
    return f'''  {{
    id: "{slugify(r['title'])}",
    title: "TODO short title",
    file: "{file_name}",
    focus: {{ x: 50, y: 50 }},          // TODO nudge onto the geography, off the cartouche
    target: {{ lat: 0.0, lng: 0.0 }},    // TODO centroid of the answer
    accept: ["todo"],                    // TODO lowercase country names / aliases
    answerDisplay: "TODO",
    year: "{r['year']}",
    maker: "{r['artist'][:70]}",
    fact: "TODO one true, interesting line of history."
  }},'''


def main():
    ap = argparse.ArgumentParser(description="Scaffold a Cartouche puzzle from Wikimedia Commons.")
    ap.add_argument("query", help='search term, or "File:Exact name.jpg"')
    ap.add_argument("--pick", type=int, default=None, help="auto-pick result N (1-based) and print only its scaffold")
    args = ap.parse_args()

    results = search(args.query)
    if not results:
        print("No results.", file=sys.stderr)
        sys.exit(1)

    if args.pick:
        r = results[args.pick - 1]
        print(scaffold(r))
        return

    print(f"Top matches for: {args.query}\n")
    for i, r in enumerate(results, 1):
        print(f"[{i}] {r['title']}")
        print(f"    year: {r['year']}   license: {r['license']}   {r['w']}x{r['h']}")
        print(f"    artist: {r['artist'][:80]}")
        print()
    print("Re-run with --pick N to print a paste-ready entry for that result, e.g.:")
    print(f'  python scripts/add_map.py --pick 1 "{args.query}"')


if __name__ == "__main__":
    main()
