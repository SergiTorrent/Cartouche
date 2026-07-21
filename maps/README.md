# The Cartouche maps repository

Every daily puzzle is one entry in [`assets/js/puzzles.js`](../assets/js/puzzles.js).
The game serves **one map per day**, walking through that array in order
(day 1 = first entry, day 2 = second, …), wrapping around once it reaches the
end. So the array order *is* the calendar.

> ⚠️ **Only ever append new maps to the end of the array.**
> Re-ordering or inserting in the middle would change which map a past day
> showed, breaking shareable results and the archive.

## Anatomy of a puzzle

```js
{
  id: "ortelius-islandia",        // stable, unique slug — used in storage keys, never reuse
  title: "Islandia",              // shown on the reveal
  file: "Ortelius, Islandia 161, 1598.jpg",  // EXACT Wikimedia Commons file name
  focus: { x: 50, y: 55 },        // point (%) the tight crop centres on
  target: { lat: 65, lng: -19 },  // centroid of the answer — drives distance + arrow
  accept: ["iceland"],            // lowercase names / aliases that count as correct
  answerDisplay: "Iceland",       // printed when the player runs out of guesses
  year: "1598",
  maker: "Abraham Ortelius",
  fact: "Ortelius's Islandia crawls with sea monsters…"  // one true line of history
}
```

The image and source URLs are **derived from `file`** by the engine
(`imageURL()` / `sourceURL()` in [`cartouche.js`](../assets/js/cartouche.js)),
using Wikimedia's `Special:FilePath` endpoint with a `?width=` thumbnail — so
the game loads a lightweight scaled image, never the multi-megabyte original.

### Choosing `focus`

The crop starts *tight* and zooms out with each wrong guess. Put `focus` on a
piece of recognisable geography and **away from the decorative title cartouche**
— revealing that cartouche (which often literally names the place) should be the
payoff of the final zoom-out, not a giveaway on turn one. Nudge the values after
you see the map render.

### Choosing `accept`

Old maps span borders that no longer exist, and a single antique region can
cover several modern countries. List every modern country a fair player might
name. Names must match [`countries.js`](../assets/js/countries.js) (or one of
its aliases), lowercase.

## Sourcing rules

- **Public domain only.** Use pre-1900 scans from
  [Wikimedia Commons](https://commons.wikimedia.org/) or the
  [Library of Congress](https://www.loc.gov/maps/). `add_map.py` prints each
  candidate's license so you can confirm.
- The map should depict a place a player can reasonably *name* — a country,
  island, or well-known region works; a whole hemisphere does not.

## Adding a map

```bash
# 1. Find a map and see candidates + licenses
python scripts/add_map.py "Ortelius Poloniae"

# 2. Print a paste-ready entry for the one you want
python scripts/add_map.py --pick 1 "Ortelius Poloniae"

# 3. Paste it at the END of CARTOUCHE_PUZZLES, fill in the TODO fields.

# 4. Confirm every map (old and new) still resolves
python scripts/verify_maps.py
```

To pull from the **Library of Congress** instead (uses the `image`/`source`
fields), use the sibling script — same flow:

```bash
python scripts/add_map_loc.py "kingdom of siam"
python scripts/add_map_loc.py --pick 1 --dates 1500/1850 "kingdom of siam"
```

Or from the **New York Public Library** (CC0; needs a free token in
`NYPL_API_TOKEN` — see [../docs/map-sources.md](../docs/map-sources.md)):

```bash
export NYPL_API_TOKEN="your-token"
python scripts/add_map_nypl.py "map of ceylon"
python scripts/add_map_nypl.py --pick 1 "map of ceylon"
```

## Current maps

Run `python scripts/verify_maps.py` for the live list and status. As shipped,
the beta includes 54 maps — 39 from Wikimedia Commons, 8 from the Library of
Congress, 4 from the New York Public Library, and 3 from Gallica (BnF) — about
eight weeks before the rotation repeats. Grow this list and the "days until
repeat" grows with it. See [../docs/map-sources.md](../docs/map-sources.md) for
the full list of usable public-domain repositories, each with its own
`add_map_*.py` helper.
