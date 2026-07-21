# Where Cartouche gets its maps

A research note on public-domain map repositories, and how to pull maps from
each into the game. Findings below were verified hands-on in July 2026.

## What the game needs from a source

1. **Public domain** (or an equally free, redistributable licence). Pre-1900
   scans are almost always fine; the risk is *modern* reproductions and the
   institution's own terms.
2. **A stable, hot-linkable image URL** that can be resized. The game loads a
   ~1500–1600px image directly in the browser — it never stores the file. Two
   URL shapes cover every source below:
   - Wikimedia: `…/Special:FilePath/NAME?width=1600`
   - **IIIF** Image API: `{base}/full/1500,/0/default.jpg` (swap `1500,` for any
     width). Most digital libraries expose this.
3. **Maps of a nameable place** — a country, island, or well-known region. Whole
   hemispheres and thematic sheets make poor puzzles.

The puzzle schema supports both shapes: a Wikimedia `file`, **or** a direct
`image` + `source` (+ `credit`) for anything else. See
[`assets/js/puzzles.js`](../assets/js/puzzles.js) and `maps/README.md`.

## Sources

| Source | Licence | Image access | Auth | Status |
|---|---|---|---|---|
| **Wikimedia Commons** | PD per-file (stated on each file) | `Special:FilePath?width=` | none | **In use** (primary) |
| **Library of Congress** — Geography & Map | "Free to use and reuse" for G&M digital collections | IIIF (`tile.loc.gov`) | none | **In use** (2nd source) |
| **Gallica (BnF)** | Large PD holdings ("domaine public"); check per item | IIIF (`gallica.bnf.fr/iiif/ark:`) | none (browser UA) | **In use** (3 maps) |
| **NYPL Digital Collections** | PD items dedicated **CC0** | Repo API + image derivatives | **API token** required | **In use** (4 maps) — set token & run |
| **David Rumsey** | Free reuse **with attribution** — *not* CC0; post-1929 may be under copyright | IIIF (`davidrumsey.com`) | none | Use pre-1929 only, with care |

### Library of Congress (now integrated)

The strongest non-Wikimedia source: the world's largest map collection, a plain
JSON API, no auth, and an explicit "free to use and reuse" statement for the
Geography & Map digital collections.

- **Search (JSON):**
  `https://www.loc.gov/maps/?q=QUERY&dates=1500/1850&fo=json&c=10`
- Each result's `image_url` contains a IIIF URL like
  `https://tile.loc.gov/image-services/iiif/service:gmd:…/full/pct:25/0/default.jpg`
- Swap the size segment for a fixed width the game can use:
  `…/full/1500,/0/default.jpg`
- **Attribution / source page:** the result's `id`
  (`https://www.loc.gov/item/XX␣/`).

Helper: [`scripts/add_map_loc.py`](../scripts/add_map_loc.py) searches LoC and
prints a paste-ready puzzle entry (with the `image`/`source`/`credit` fields).

> Caveat: LoC contributor metadata often lists the *collector*, not the
> cartographer — set `maker` by hand from the item's "Created/Published" line.

### Gallica (Bibliothèque nationale de France)

Millions of digitised items, huge for European and colonial-era French maps,
IIIF-enabled and free for public-domain works.

- IIIF image: `https://gallica.bnf.fr/iiif/ark:/12148/{ark}/f1/full/1500,/0/default.jpg`
- Search via the SRU API, then take the `ark` id.
- **Gallica rejects non-browser clients** (default User-Agents get `403 Access
  Interdit`), so the tooling sends a browser User-Agent.

Helper: [`scripts/add_map_gallica.py`](../scripts/add_map_gallica.py) searches
Gallica (SRU, restricted to `dc.type = carte`) and prints a paste-ready entry.

```bash
python scripts/add_map_gallica.py "carte de la Corée"
python scripts/add_map_gallica.py --pick 1 "carte de l'Indochine"
```

### NYPL Digital Collections (pipeline ready — needs a token)

Clean **CC0** dedication on public-domain items and a good API with a
`publicDomainOnly=true` filter. Every request needs a free API token, so this is
the one source that can't be fully anonymous:

1. **Register** at <http://api.repo.nypl.org/> — the token arrives by email.
2. **Set it in your environment** (never commit it):
   - git-bash: `export NYPL_API_TOKEN="…"`
   - PowerShell: `$env:NYPL_API_TOKEN = "…"`
3. **Run the helper** — same flow as the others:
   ```bash
   python scripts/add_map_nypl.py "map of ceylon"
   python scripts/add_map_nypl.py --pick 1 "map of ceylon"
   ```
   It requests only public-domain items, picks the largest image derivative, and
   prints a paste-ready `image`/`source`/`credit` entry (source =
   `digitalcollections.nypl.org/items/{uuid}`, credit = "the New York Public
   Library").

**API contract used** (v2): search `GET /items/search?q=…&publicDomainOnly=true`
with header `Authorization: Token token="…"`; then `GET /items/{uuid}` →
`nyplAPI.response.capture[].imageLinks.imageLink[]` for the image URLs.

> TLS note: `api.repo.nypl.org` validated fine from Python here (a bad token
> correctly returned HTTP 401), even though `curl`/schannel did not. If your
> environment rejects the certificate, point `SSL_CERT_FILE` at the right CA
> bundle, or pass `--insecure` on a network you trust.

### David Rumsey Historical Map Collection

~150,000 beautifully scanned maps, IIIF-served. **Licence caution:** Rumsey
permits free reproduction *with attribution*, which is not the same as public
domain, and maps first published after 1929 may still be in copyright. For a
public game, prefer clearly pre-1929 sheets and always attribute; when in doubt,
find the same map on Wikimedia or LoC instead.

## Recommendation

1. Keep **Wikimedia Commons** as the backbone (best metadata, easiest tooling).
2. Use the **Library of Congress** to fill gaps and add variety — done here for
   regions Ortelius/Blaeu never centred on (the Americas, Australia, Arabia, …).
3. Add **Gallica** maps by hand when a specific French/colonial map is wanted.
4. **NYPL** is wired up (`scripts/add_map_nypl.py`) — just set `NYPL_API_TOKEN`.
5. Treat **David Rumsey** as a last resort, pre-1929 and attributed.

## Sources consulted

- [APIs at the Library of Congress](https://www.loc.gov/apis/) ·
  [LoC Image Services (IIIF)](https://www.loc.gov/apis/micro-services/image-services/) ·
  [G&M Rights & Access](https://www.loc.gov/collections/single-sheet-maps-title-collection/about-this-collection/rights-and-access/)
- [NYPL Digital Collections API](https://api.repo.nypl.org/api_documentation_v1)
- [IIIF resource guides](https://iiif.io/guides/finding_resources/) ·
  [Gallica IIIF](https://iiif.io/guides/guides/gallica.bnf.fr/) ·
  [David Rumsey IIIF](https://iiif.io/guides/guides/davidrumsey.com/)
- [David Rumsey — Copyright & Permissions](https://www.davidrumsey.com/about/copyright-and-permissions)
