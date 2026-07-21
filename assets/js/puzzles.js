/* =========================================================================
   CARTOUCHE — the maps repository
   -------------------------------------------------------------------------
   Each entry is one daily puzzle. The game serves ONE puzzle per day, walking
   through this list in order (day 1 = index 0, and so on), so the order here
   is the order players will meet them. Add new maps at the END so you never
   change which map a past day showed.

   Fields
     id            stable slug, unique, never reused (used in storage keys)
     title         short evocative name shown on the reveal
     file          EXACT Wikimedia Commons file name (with extension). The
                   engine builds the image + source URLs from this — see
                   assets/js/cartouche.js -> imageURL()/sourceURL().
     focus {x,y}   the point (in %) the tight crop centres on. Keep it on the
                   geography, away from the title cartouche, so the final
                   zoom-out is the reveal. Nudge after you see it render.
     target {lat,lng}   centroid of the intended answer — drives the
                   distance + compass-arrow feedback.
     accept []     lowercase country names/aliases that count as correct
                   (old maps span borders that no longer exist).
     answerDisplay what to print when the player runs out of guesses.
     year          as it should read on the reveal.
     maker         cartographer / workshop.
     fact          one true, interesting line of history.

   Every image here is in the PUBLIC DOMAIN (pre-1900 scans on Wikimedia
   Commons / Library of Congress). Run `python scripts/verify_maps.py` to
   confirm every file still resolves, and `python scripts/add_map.py` to
   scaffold a new entry from a Commons search.
   ========================================================================= */
window.CARTOUCHE_PUZZLES = [
  {
    id: "island-of-california",
    title: "The Island of California",
    file: "Island of California.jpg",
    focus: { x: 42, y: 45 },
    target: { lat: 27.5, lng: -112.5 },
    accept: ["mexico", "united states", "usa"],
    answerDisplay: "Mexico (also accepted: United States)",
    year: "c. 1650",
    maker: "After Johannes Vingboons, Dutch cartography workshop",
    fact: "For over a century mapmakers copied each other's mistake: Baja California drawn as an island, cut from the mainland by an imagined strait. Overland expeditions in the 1770s finally proved it a peninsula."
  },
  {
    id: "east-africa-danville",
    title: "East Africa, by d'Anville",
    file: "1727 map of East Africa by Jean-Baptiste Bourguignon d'Anville.jpg",
    focus: { x: 58, y: 48 },
    target: { lat: -18.8, lng: 46.9 },
    accept: ["madagascar", "tanzania", "mozambique"],
    answerDisplay: "Madagascar (also accepted: Tanzania, Mozambique)",
    year: "1727",
    maker: "Jean-Baptiste Bourguignon d'Anville",
    fact: "D'Anville began leaving unknown regions blank rather than filling them with inherited guesswork — a quiet shift toward treating a map as a claim that could be wrong."
  },
  {
    id: "edo-before-tokyo",
    title: "Edo, before it was Tokyo",
    file: "Edo 1844-1848 Map.jpg",
    focus: { x: 50, y: 52 },
    target: { lat: 35.68, lng: 139.77 },
    accept: ["japan"],
    answerDisplay: "Japan",
    year: "1844–1848",
    maker: "Unknown Edo-period publisher",
    fact: "This city was renamed Tokyo — 'Eastern Capital' — in 1868, when the Meiji government moved imperial power from Kyoto. Much of this street layout still underlies modern Tokyo."
  },
  {
    id: "ortelius-islandia",
    title: "Islandia",
    file: "Ortelius, Islandia 161, 1598.jpg",
    focus: { x: 50, y: 55 },
    target: { lat: 65, lng: -19 },
    accept: ["iceland"],
    answerDisplay: "Iceland",
    year: "1598",
    maker: "Abraham Ortelius",
    fact: "Ortelius's Islandia crawls with sea monsters and a smoking Mount Hekla, then believed a mouth of Hell. It drew on a manuscript by the Icelandic bishop Guðbrandur Þorláksson."
  },
  {
    id: "ortelius-hispania",
    title: "Regni Hispaniae",
    file: "Regni Hispaniae (from Theatrum Orbis Terrarum, 1570), by Abraham Ortelius.jpg",
    focus: { x: 45, y: 50 },
    target: { lat: 40.5, lng: -3.7 },
    accept: ["spain", "portugal"],
    answerDisplay: "Spain (also accepted: Portugal)",
    year: "1570",
    maker: "Abraham Ortelius",
    fact: "It comes from the Theatrum Orbis Terrarum (1570), widely called the first modern atlas: uniform maps, bound together, each credited to its source."
  },
  {
    id: "ortelius-eryn",
    title: "Eryn — the Irish Isle",
    file: "Ortelius - Eryn, Britannicae Insulae.jpg",
    focus: { x: 50, y: 50 },
    target: { lat: 53.4, lng: -8.2 },
    accept: ["ireland"],
    answerDisplay: "Ireland",
    year: "c. 1573",
    maker: "Abraham Ortelius",
    fact: "'Eryn' echoes Éirinn, the Irish name for the island. Ortelius turned it on its side, west at the top, to fit the page — a common liberty in early atlases."
  },
  {
    id: "ortelius-graecia",
    title: "Graeciae Universae",
    file: "1584 map of Greece by Abraham Ortelius.jpg",
    focus: { x: 48, y: 45 },
    target: { lat: 39.1, lng: 21.8 },
    accept: ["greece"],
    answerDisplay: "Greece",
    year: "1584",
    maker: "Abraham Ortelius",
    fact: "Renaissance mapmakers revered classical Greece, so its coastlines were mapped with unusual care — reconstructed as much from Ptolemy and Strabo as from contemporary survey."
  },
  {
    id: "ortelius-aegyptus",
    title: "Aegyptus Antiqua",
    file: "1584 Aegyptus Antiqua by Abraham Ortelius, from the Digital Commonwealth - commonwealth cj82kx52v.jpg",
    focus: { x: 50, y: 48 },
    target: { lat: 26, lng: 30 },
    accept: ["egypt"],
    answerDisplay: "Egypt",
    year: "1584",
    maker: "Abraham Ortelius",
    fact: "Part of Ortelius's Parergon, an atlas of the ancient world. The Nile's fan-shaped delta is the giveaway — drawn much as Herodotus described it two thousand years earlier."
  },
  {
    id: "ortelius-cyprus",
    title: "Cypri Insulae",
    file: "Cypri Insulae - 16th century map of Cyprus.jpg",
    focus: { x: 50, y: 50 },
    target: { lat: 35, lng: 33 },
    accept: ["cyprus"],
    answerDisplay: "Cyprus",
    year: "c. 1573",
    maker: "Abraham Ortelius",
    fact: "Engraved just after the Ottomans took the island from Venice in 1571 — a map already out of date politically the moment it was printed."
  },
  {
    id: "ortelius-persia",
    title: "Persici Regni Typus",
    file: "Persici Sive Sophorum Regni Typus.jpg",
    focus: { x: 50, y: 50 },
    target: { lat: 32.4, lng: 53.7 },
    accept: ["iran"],
    answerDisplay: "Iran (Persia)",
    year: "1574",
    maker: "Abraham Ortelius",
    fact: "'Sophorum Regni' — kingdom of the Sophy — was Europe's name for Safavid Persia, from the ruling Safavid dynasty. The Caspian Sea sits, misshapen, along the top."
  },
  {
    id: "ortelius-chinae",
    title: "Chinae Descriptio",
    file: "Abraham Ortelius - Chinae (1584).jpg",
    focus: { x: 50, y: 50 },
    target: { lat: 35, lng: 105 },
    accept: ["china"],
    answerDisplay: "China",
    year: "1584",
    maker: "Abraham Ortelius (after Luís Jorge de Barbuda)",
    fact: "Oriented with west at the top and drawn from Jesuit and Portuguese reports, it shows tent-dwellers on wheeled land-ships in the interior — hearsay rendered as fact."
  },
  {
    id: "ortelius-indiae-orientalis",
    title: "Indiae Orientalis",
    file: "Abraham Ortelius, Indiae Orientalis, insularumque adjacientium typus (FL25570014 2467670).jpg",
    focus: { x: 42, y: 52 },
    target: { lat: 22, lng: 79 },
    accept: ["india", "indonesia", "malaysia", "thailand"],
    answerDisplay: "India / the East Indies (also accepted: Indonesia, Malaysia, Thailand)",
    year: "c. 1570",
    maker: "Abraham Ortelius",
    fact: "The 'East Indies' stretched from the Indian subcontinent across the spice islands — the whole prize of the trade that European fleets were then racing to control."
  },
  {
    id: "iaponia-1619",
    title: "Iaponia",
    file: "Iaponia.jpg",
    focus: { x: 50, y: 50 },
    target: { lat: 36.2, lng: 138.3 },
    accept: ["japan"],
    answerDisplay: "Japan",
    year: "c. 1619",
    maker: "After Luís Teixeira / Ortelius workshop",
    fact: "One of the first European maps devoted to Japan, based on charts by the Portuguese cartographer Luís Teixeira. Honshū curls like a shrimp — the shape Jesuit missionaries reported home."
  },
  {
    id: "italiae-novissima",
    title: "Italiae Novissima Descriptio",
    file: "Bodleian Libraries, Italiae Novissima descriptio.jpg",
    focus: { x: 45, y: 50 },
    target: { lat: 42.8, lng: 12.8 },
    accept: ["italy"],
    answerDisplay: "Italy",
    year: "1606",
    maker: "Abraham Ortelius (after Giacomo Gastaldi)",
    fact: "The unmistakable boot, after Giacomo Gastaldi — the most influential Italian cartographer of the 1500s, whose surveys were copied across Europe for a century."
  },
  {
    id: "mercator-terra-sancta",
    title: "Terra Sancta",
    file: "Gerardus Mercator, Terra Sancta quae in Sacris Terra Promissionis ol. Palestina (FL200820098 2368763).jpg",
    focus: { x: 50, y: 50 },
    target: { lat: 31, lng: 34.8 },
    accept: ["israel", "jordan", "lebanon", "palestine"],
    answerDisplay: "The Holy Land / Israel (also accepted: Jordan, Lebanon)",
    year: "c. 1585",
    maker: "Gerardus Mercator",
    fact: "The 'Promised Land' was mapped less for travel than for reading scripture — divided into the territories of the twelve tribes of Israel rather than contemporary states."
  },
  {
    id: "ortelius-angliae",
    title: "Angliae Regni",
    file: "Map of England by Abraham Ortelius.jpeg",
    focus: { x: 50, y: 52 },
    target: { lat: 54, lng: -2 },
    accept: ["united kingdom", "uk", "great britain", "britain", "england"],
    answerDisplay: "The United Kingdom (England)",
    year: "c. 1608",
    maker: "Abraham Ortelius (after Humphrey Llwyd)",
    fact: "It descends from the map of Welsh scholar Humphrey Llwyd, the first dedicated map of England and Wales to reach a European atlas."
  }
];
