#!/usr/bin/env python3
"""
Verify every map in the Cartouche repository still resolves on Wikimedia Commons.

Reads the `file:` names out of assets/js/puzzles.js and issues a scaled
thumbnail request for each (the same URL the game uses). Rate-limited to stay
friendly to Wikimedia's servers.

    python scripts/verify_maps.py

Exit code is non-zero if any map fails, so this is CI-friendly.
"""
import os, re, sys, time, urllib.parse, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUZZLES_JS = os.path.join(ROOT, "assets", "js", "puzzles.js")
WIDTH = 1600
UA = {"User-Agent": "CartoucheGame/0.1 (map verification; https://github.com/)"}


def map_targets():
    """Return a list of (label, url) to check — one per puzzle, whether it's a
    Wikimedia `file` or a direct `image` URL from another repository."""
    with open(PUZZLES_JS, encoding="utf-8") as f:
        src = f.read()
    targets = []
    for m in re.finditer(r'file:\s*"((?:[^"\\]|\\.)*)"', src):
        name = m.group(1)
        targets.append((name, filepath_url(name)))
    for m in re.finditer(r'image:\s*"((?:[^"\\]|\\.)*)"', src):
        url = m.group(1).replace("\\/", "/")
        targets.append((url.split("//")[-1][:55], url))
    return targets


def filepath_url(name, width=WIDTH):
    enc = urllib.parse.quote(name.replace(" ", "_"))
    return f"https://commons.wikimedia.org/wiki/Special:FilePath/{enc}?width={width}"


def check(url):
    req = urllib.request.Request(url, method="HEAD", headers=UA)
    r = urllib.request.urlopen(req, timeout=30)
    ct = r.headers.get("Content-Type", "")
    if r.status != 200 or not ct.startswith("image/"):
        raise RuntimeError(f"status {r.status}, content-type {ct}")
    cl = r.headers.get("Content-Length", "")
    return f"{ct}, {int(cl)//1024}KB" if cl.isdigit() else ct


def main():
    targets = map_targets()
    print(f"Verifying {len(targets)} maps from puzzles.js\n")
    failures = []
    for i, (label, url) in enumerate(targets, 1):
        try:
            info = check(url)
            print(f"[{i:>2}/{len(targets)}] OK    {label[:55]:<55} {info}")
        except Exception as e:
            print(f"[{i:>2}/{len(targets)}] FAIL  {label[:55]:<55} -> {e}")
            failures.append(label)
        time.sleep(2)  # be polite to the servers
    print()
    if failures:
        print(f"{len(failures)} map(s) failed:")
        for f in failures:
            print(f"  - {f}")
        sys.exit(1)
    print("All maps resolved. OK")


if __name__ == "__main__":
    main()
