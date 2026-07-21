#!/usr/bin/env python3
"""
Scaffold a Cartouche puzzle from the Library of Congress.

The LoC Geography & Map digital collections are free to use and reuse, served
over a IIIF image API — a good second source alongside Wikimedia Commons.

    python scripts/add_map_loc.py "kingdom of siam"
    python scripts/add_map_loc.py --pick 1 --dates 1500/1850 "cape of good hope"

It prints a paste-ready entry using the `image` / `source` / `credit` fields
(see maps/README.md). Fill in focus / target / accept / title / maker / fact and
append it to the END of CARTOUCHE_PUZZLES.

Notes
- LoC lists the *collector* as often as the cartographer; set `maker` by hand
  from the printed "created/published" line.
- Only add clearly public-domain sheets (pre-1900 is safe). Run
  `python scripts/verify_maps.py` afterwards.
"""
import argparse, json, re, sys, urllib.parse, urllib.request

UA = {"User-Agent": "CartoucheGame/0.1 (map scaffolding; https://github.com/SergiTorrent/Cartouche)"}


def search(query, dates, limit):
    params = {"q": query, "fo": "json", "c": str(limit)}
    if dates:
        params["dates"] = dates
    url = "https://www.loc.gov/maps/?" + urllib.parse.urlencode(params)
    data = json.load(urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=45))
    out = []
    for r in data.get("results", []):
        iiif = [u for u in (r.get("image_url") or []) if "iiif" in u]
        if not iiif:
            continue
        out.append({
            "title": (r.get("title") or "").strip(),
            "date": r.get("date") or "?",
            "image": re.sub(r"/full/[^/]+/0/default\.jpg.*", "/full/1500,/0/default.jpg", iiif[-1]),
            "source": r.get("id") or "",
            "published": " ".join((r.get("item") or {}).get("created_published", []))[:100],
        })
    return out


def slugify(title):
    s = re.sub(r"[^a-zA-Z0-9]+", "-", title).strip("-").lower()
    return ("loc-" + s)[:40] or "loc-map"


def scaffold(r):
    return f'''  {{
    id: "{slugify(r['title'])}",
    title: "TODO short title",
    image: "{r['image']}",
    source: "{r['source']}",
    credit: "the Library of Congress",
    focus: {{ x: 50, y: 50 }},          // TODO nudge onto the geography
    target: {{ lat: 0.0, lng: 0.0 }},    // TODO centroid of the answer
    accept: ["todo"],                    // TODO lowercase country names / aliases
    answerDisplay: "TODO",
    year: "{r['date']}",
    maker: "TODO (see: {r['published']})",
    fact: "TODO one true, interesting line of history."
  }},'''


def main():
    ap = argparse.ArgumentParser(description="Scaffold a Cartouche puzzle from the Library of Congress.")
    ap.add_argument("query")
    ap.add_argument("--dates", default="1500/1850", help="date range, e.g. 1500/1850")
    ap.add_argument("--pick", type=int, default=None, help="print a paste-ready entry for result N")
    ap.add_argument("--limit", type=int, default=6)
    args = ap.parse_args()

    results = search(args.query, args.dates, args.limit)
    if not results:
        print("No results with images.", file=sys.stderr)
        sys.exit(1)

    if args.pick:
        print(scaffold(results[args.pick - 1]))
        return

    print(f"Top matches for: {args.query}  (dates {args.dates})\n")
    for i, r in enumerate(results, 1):
        print(f"[{i}] {r['title'][:66]}  [{r['date']}]")
        print(f"    {r['image']}")
        print(f"    src: {r['source']}")
        print()
    print(f'Re-run with --pick N, e.g.:  python scripts/add_map_loc.py --pick 1 "{args.query}"')


if __name__ == "__main__":
    main()
