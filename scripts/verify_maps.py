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


def map_files():
    with open(PUZZLES_JS, encoding="utf-8") as f:
        src = f.read()
    # matches  file: "Some Name.jpg"
    return re.findall(r'file:\s*"((?:[^"\\]|\\.)*)"', src)


def filepath_url(name, width=WIDTH):
    enc = urllib.parse.quote(name.replace(" ", "_"))
    return f"https://commons.wikimedia.org/wiki/Special:FilePath/{enc}?width={width}"


def check(name):
    url = filepath_url(name)
    req = urllib.request.Request(url, method="HEAD", headers=UA)
    r = urllib.request.urlopen(req, timeout=30)
    ct = r.headers.get("Content-Type", "")
    if r.status != 200 or not ct.startswith("image/"):
        raise RuntimeError(f"status {r.status}, content-type {ct}")
    cl = r.headers.get("Content-Length", "")
    return f"{ct}, {int(cl)//1024}KB" if cl.isdigit() else ct


def main():
    files = map_files()
    print(f"Verifying {len(files)} maps from puzzles.js\n")
    failures = []
    for i, name in enumerate(files, 1):
        try:
            info = check(name)
            print(f"[{i:>2}/{len(files)}] OK    {name[:55]:<55} {info}")
        except Exception as e:
            print(f"[{i:>2}/{len(files)}] FAIL  {name[:55]:<55} -> {e}")
            failures.append(name)
        time.sleep(2)  # be polite to Wikimedia
    print()
    if failures:
        print(f"{len(failures)} map(s) failed:")
        for f in failures:
            print(f"  - {f}")
        sys.exit(1)
    print("All maps resolved. OK")


if __name__ == "__main__":
    main()
