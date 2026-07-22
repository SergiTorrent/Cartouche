# Cartouche

**Guess the place hidden in a real antique map.** A Wordle-style daily geography
game: each day shows one cropped public-domain historical map, and every wrong
guess zooms the map back out — revealing more coastline, more detail, and
eventually the decorative title *cartouche* that gives the place away.

Built on public-domain maps from **Wikimedia Commons** and the **Library of
Congress**. No build step, no backend — just static files.

### ▶ Play: https://sergitorrent.github.io/Cartouche/

> **Beta.** Playable end to end. One new map every day.

## How to play

1. A tight crop of an antique map appears. Name the country or region it shows.
2. You get **six guesses**. Each wrong one **zooms the map out** and tells you
   the **distance** to the answer, a **compass arrow** toward it, and a
   **▰▰▱▱▱ proximity** bar.
3. Solve it (or run out) to reveal the full map, its cartographer, date, a line
   of history, and a link to the original scan — then share your result grid.

One map a day, the same for everyone. A countdown ticks down to the next.

## Run it locally

It's a static site. Any static server works:

```bash
python -m http.server 8000
# then open http://localhost:8000
```

(Opening `index.html` directly from disk works too, but a server avoids
browser file:// quirks and matches how it's deployed.)

## Deploy (GitHub Pages)

1. Push to GitHub.
2. **Settings → Pages → Build and deployment → Source: Deploy from a branch**,
   branch `main`, folder `/ (root)`.
3. Your game is live at `https://<user>.github.io/Cartouche/`.

The `.nojekyll` file tells Pages to serve the assets as-is.

## Project layout

```
index.html                 markup + the three modals (how-to / stats / archive)
assets/
  css/cartouche.css        all styling (antique-map theme, light only)
  js/countries.js          country centroids + aliases (distance/arrow + autocomplete)
  js/puzzles.js            THE MAPS REPOSITORY — one entry per daily puzzle
  js/cartouche.js          game engine: daily selection, zoom, persistence, stats, share
maps/README.md             how the maps work + how to add one
scripts/
  add_map.py               scaffold a new puzzle from a Wikimedia Commons search
  verify_maps.py           check every map still resolves (CI-friendly)
```

## How the daily works

The puzzle for a given day is `PUZZLES[dayIndex % PUZZLES.length]`, where
`dayIndex` counts days from the launch date (`EPOCH` in `cartouche.js`). Because
selection is a pure function of the date, everyone sees the same map with no
server involved. Progress, stats, and streaks live in `localStorage`.

**Practice** (a button on the main screen) plays a random map from the pool for
fun, and the **Archive** replays past days — both are non-scoring. Only
*today's* daily map counts toward your streak, keeping the "one map a day"
promise intact.

## Adding maps

The maps repository ships with **54 public-domain maps** (about eight weeks of
daily play) from Wikimedia Commons, the Library of Congress, the New York
Public Library, and Gallica (BnF), and is designed to grow — more maps means
more days before the rotation repeats. See
**[maps/README.md](maps/README.md)** and **[docs/map-sources.md](docs/map-sources.md)**.
In short:

```bash
python scripts/add_map.py "Ortelius Poloniae"        # find candidates + licenses
python scripts/add_map.py --pick 1 "Ortelius Poloniae"  # print a paste-ready entry
python scripts/verify_maps.py                        # confirm everything resolves
```

Append new entries to the **end** of `CARTOUCHE_PUZZLES` (never reorder — that
would change which map past days showed). Public domain only.

## Credits

All maps are in the public domain, digitised by
[Wikimedia Commons](https://commons.wikimedia.org/) and the
[Library of Congress](https://www.loc.gov/maps/). Fonts: IM Fell English SC,
EB Garamond, and JetBrains Mono via Google Fonts.

## License

Code is released under the [MIT License](LICENSE). The map images are public
domain and belong to no one; attribution to the digitising institution is
provided in-game on each reveal.
