#!/usr/bin/env python3
"""
Scaffold a Cartouche puzzle from the New York Public Library Digital Collections.

NYPL dedicates its public-domain items to the public domain (CC0). Its Digital
Collections API needs a free token — register at http://api.repo.nypl.org/ and
you'll be emailed one.

    # 1. put your token in the environment (NEVER commit it):
    export NYPL_API_TOKEN="your-token-here"        # bash / git-bash
    #   PowerShell:  $env:NYPL_API_TOKEN = "your-token-here"

    # 2. search, then scaffold the one you want:
    python scripts/add_map_nypl.py "map of ceylon"
    python scripts/add_map_nypl.py --pick 1 "map of ceylon"

It prints a paste-ready entry using the `image` / `source` / `credit` fields
(see maps/README.md). Fill in focus / target / accept / title / maker / fact and
append it to the END of CARTOUCHE_PUZZLES, then run `verify_maps.py`.

Notes
- Only public-domain items are requested (`publicDomainOnly=true`).
- Network / TLS: if you are behind a corporate proxy that re-signs TLS, Python
  may reject NYPL's certificate. Point SSL_CERT_FILE at your corporate root CA,
  or pass --insecure to skip verification (only on a network you trust).
"""
import argparse, json, os, re, ssl, sys, urllib.parse, urllib.request

API = "https://api.repo.nypl.org/api/v2"
# largest-first preference for the images.nypl.org derivative size code (&t=)
T_PRIORITY = ["g", "v", "q", "w", "r", "f", "t", "b"]


def make_opener(insecure):
    ctx = ssl.create_default_context()
    if insecure:
        ctx.check_hostname = False
        ctx.verify_mode = ssl.CERT_NONE
    return urllib.request.build_opener(urllib.request.HTTPSHandler(context=ctx))


def api_get(opener, path, token):
    url = API + path
    req = urllib.request.Request(url, headers={
        "Authorization": f'Token token="{token}"',
        "User-Agent": "CartoucheGame/0.1 (map scaffolding)",
    })
    with opener.open(req, timeout=45) as r:
        return json.load(r)


def as_list(x):
    if x is None:
        return []
    return x if isinstance(x, list) else [x]


def search(opener, token, query, limit):
    q = urllib.parse.urlencode({"q": query, "publicDomainOnly": "true", "per_page": str(limit)})
    data = api_get(opener, f"/items/search?{q}", token)
    resp = data.get("nyplAPI", {}).get("response", {})
    return as_list(resp.get("result"))


def best_image(opener, token, uuid):
    """Return (image_url, image_id, rights) for the item's first capture."""
    data = api_get(opener, f"/items/{uuid}", token)
    resp = data.get("nyplAPI", {}).get("response", {})
    caps = as_list(resp.get("capture"))
    def rank(u):
        m = re.search(r"[?&]t=([a-z])", u)
        return T_PRIORITY.index(m.group(1)) if (m and m.group(1) in T_PRIORITY) else 99
    # Some items' first capture is a container; scan for the first with an image.
    for cap in caps:
        links = sorted(as_list((cap.get("imageLinks") or {}).get("imageLink")), key=rank)
        img = links[0] if links else None
        # Only 2016 CC0-release items carry imageLinks; the rest still serve
        # derivatives from images.nypl.org, built from the imageID.
        if not img and cap.get("imageID"):
            img = f"https://images.nypl.org/index.php?id={cap['imageID']}&t=w"
        if img:
            # NYPL hands back http:// URLs; force https so the image is not
            # mixed-content-blocked when the game is served over https.
            img = img.replace("&amp;", "&").replace("http://", "https://")
            return img, cap.get("imageID"), cap.get("rightsStatement")
    return None, None, None


def slugify(title):
    s = re.sub(r"[^a-zA-Z0-9]+", "-", title or "").strip("-").lower()
    return ("nypl-" + s)[:40] or "nypl-map"


def title_of(r):
    t = r.get("title")
    if isinstance(t, list):
        t = t[0] if t else ""
    return (t or "").strip()


def scaffold(r, image, rights):
    uuid = r.get("uuid", "")
    return f'''  {{
    id: "{slugify(title_of(r))}",
    title: "TODO short title",
    image: "{image}",
    source: "https://digitalcollections.nypl.org/items/{uuid}",
    credit: "the New York Public Library",
    focus: {{ x: 50, y: 50 }},          // TODO nudge onto the geography
    target: {{ lat: 0.0, lng: 0.0 }},    // TODO centroid of the answer
    accept: ["todo"],                    // TODO lowercase country names / aliases
    answerDisplay: "TODO",
    year: "TODO",
    maker: "TODO",
    fact: "TODO one true, interesting line of history."
    // rights: {json.dumps(rights)[:80]}
  }},'''


def main():
    ap = argparse.ArgumentParser(description="Scaffold a Cartouche puzzle from the NYPL Digital Collections.")
    ap.add_argument("query")
    ap.add_argument("--pick", type=int, default=None, help="print a paste-ready entry for result N")
    ap.add_argument("--limit", type=int, default=6)
    ap.add_argument("--insecure", action="store_true", help="skip TLS verification (trusted networks only)")
    args = ap.parse_args()

    token = os.environ.get("NYPL_API_TOKEN")
    if not token:
        sys.exit("NYPL_API_TOKEN is not set. Register at http://api.repo.nypl.org/ "
                 "and `export NYPL_API_TOKEN=...` (see the header of this file).")

    opener = make_opener(args.insecure)
    try:
        results = search(opener, token, args.query, args.limit)
    except urllib.error.HTTPError as e:
        if e.code in (401, 403):
            sys.exit(f"Auth failed ({e.code}); check NYPL_API_TOKEN.")
        raise
    except ssl.SSLError as e:
        sys.exit(f"TLS error reaching NYPL: {e}. Behind a proxy? Set SSL_CERT_FILE "
                 f"to your corporate root CA, or re-run with --insecure on a trusted network.")
    except urllib.error.URLError as e:
        sys.exit(f"Could not reach NYPL: {e.reason}. (TLS/proxy? try SSL_CERT_FILE or --insecure.)")

    if not results:
        sys.exit("No public-domain results.")

    if args.pick:
        r = results[args.pick - 1]
        img, _id, rights = best_image(opener, token, r.get("uuid", ""))
        if not img:
            sys.exit("That item has no public-domain image derivative.")
        print(scaffold(r, img, rights))
        return

    print(f"Top public-domain matches for: {args.query}\n")
    for i, r in enumerate(results, 1):
        print(f"[{i}] {title_of(r)[:66]}")
        print(f"    uuid: {r.get('uuid','')}")
    print(f'\nRe-run with --pick N, e.g.:  python scripts/add_map_nypl.py --pick 1 "{args.query}"')


if __name__ == "__main__":
    main()
