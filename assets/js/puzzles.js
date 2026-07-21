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
  },
  {
    id: "ortelius-galliae",
    title: "Gallia",
    file: "Map of Gallia, now France, as it was in the time of ancient geographers, by Abraham Ortelius.jpeg",
    focus: { x: 50, y: 50 },
    target: { lat: 46.6, lng: 2.2 },
    accept: ["france"],
    answerDisplay: "France",
    year: "circa 1608",
    maker: "Abraham Ortelius",
    fact: "France appears under its Roman name, Gallia; Renaissance atlases leaned on Caesar's Commentaries as much as on any fresh survey."
  },
  {
    id: "ortelius-germaniae",
    title: "Germaniae Veteris Typus",
    file: "Germaniae Veteris typus. Ex conatibus geographicis Abrah. Ortelij. Cum Privilegio Imperiali, Regio, et Belgico (IA dr germaniae-veteris-typus-ex-conatibus-geographicis-abrah-ortelij-cum-priv-10001371).jpg",
    focus: { x: 50, y: 50 },
    target: { lat: 51.2, lng: 10.4 },
    accept: ["germany"],
    answerDisplay: "Germany",
    year: "16th c.",
    maker: "Abraham Ortelius",
    fact: "Ortelius's Germania Vetus maps the tribes Rome never subdued, its forests and rivers lifted largely from the pages of Tacitus."
  },
  {
    id: "blaeu-hollandia",
    title: "Hollandia Comitatus",
    file: "Willem Blaeu - Hollandia Comitatus.jpg",
    focus: { x: 50, y: 50 },
    target: { lat: 52.1, lng: 5.3 },
    accept: ["netherlands"],
    answerDisplay: "the Netherlands",
    year: "17th century",
    maker: "Willem Blaeu",
    fact: "Willem Blaeu's Holland, engraved at the height of the Dutch Golden Age, when Amsterdam was the map-printing capital of the world."
  },
  {
    id: "ortelius-russiae",
    title: "Russiae, Moscoviae et Tartariae Descriptio",
    file: "Russiae, Moscoviae et Tartariae Descriptio (BM 1881,0611.273).jpg",
    focus: { x: 40, y: 50 },
    target: { lat: 56.0, lng: 42.0 },
    accept: ["russia"],
    answerDisplay: "Russia (Muscovy)",
    year: "c. 1562",
    maker: "After Anthony Jenkinson",
    fact: "It is built on the survey of Anthony Jenkinson, an English merchant who crossed Muscovy in the 1550s hunting an overland route to Persia and Cathay."
  },
  {
    id: "ortelius-portugalliae",
    title: "Portugalliae, olim Lusitania",
    file: "Portugalliae - que olim Lusitania, nouissima & exactissima descriptio LOC 2001622524.tif",
    focus: { x: 50, y: 50 },
    target: { lat: 39.4, lng: -8.2 },
    accept: ["portugal"],
    answerDisplay: "Portugal",
    year: "1560",
    maker: "Abraham Ortelius",
    fact: "Ortelius gives it its Roman name too — 'Portugalliae, quae olim Lusitania' — the westernmost edge of the classical world."
  },
  {
    id: "ortelius-austriae",
    title: "Austriae Ducatus Chorographia",
    file: "Austriae Ducatus Chorographia, Wolfgango Lazio Auctore. Cum privilegio. (IA dr austriae-ducatus-chorographia-wolfgango-lazio-auctore-cum-privilegio-10000063).jpg",
    focus: { x: 50, y: 50 },
    target: { lat: 47.5, lng: 14.5 },
    accept: ["austria"],
    answerDisplay: "Austria",
    year: "16th c.",
    maker: "Abraham Ortelius (after Wolfgang Lazius)",
    fact: "Drawn from Wolfgang Lazius, court cartographer to the Habsburgs, whose maps of the Austrian lands were among the first grounded in local survey."
  },
  {
    id: "ortelius-hungariae",
    title: "Hungariae Descriptio",
    file: "Hungariae Descriptio, Wolfgango Lazio Auct. Cum privilegio. (IA dr hungariae-descriptio-wolfgango-lazio-auct-cum-privilegio-10001282).jpg",
    focus: { x: 50, y: 50 },
    target: { lat: 47.2, lng: 19.5 },
    accept: ["hungary"],
    answerDisplay: "Hungary",
    year: "16th c.",
    maker: "Abraham Ortelius (after Wolfgang Lazius)",
    fact: "Mapped when much of Hungary lay under Ottoman control, in the long aftermath of the kingdom's defeat at Mohács in 1526."
  },
  {
    id: "ortelius-abissinorum",
    title: "Presbiteri Iohannis (Abyssinia)",
    file: "Presbiteri Iohannis sive Abissinorum imperii descriptio.jpg",
    focus: { x: 50, y: 50 },
    target: { lat: 9.1, lng: 40.5 },
    accept: ["ethiopia"],
    answerDisplay: "Ethiopia (Abyssinia)",
    year: "1580",
    maker: "Abraham Ortelius",
    fact: "Labelled the realm of 'Prester John,' the legendary Christian king Europe spent centuries hoping to find — a myth finally pinned onto Ethiopia."
  },
  {
    id: "mercator-hispaniae-novae",
    title: "Hispaniae Novae (New Spain)",
    file: "Hispaniae novae nova descriptio - (Mercator) - btv1b8596104n.jpg",
    focus: { x: 50, y: 50 },
    target: { lat: 23.6, lng: -102.5 },
    accept: ["mexico"],
    answerDisplay: "Mexico (New Spain)",
    year: "1628",
    maker: "Gerardus Mercator / Jodocus Hondius",
    fact: "'New Spain' — the Aztec heartland Hernán Cortés had toppled two generations earlier, now the beating hub of Spanish America."
  },
  {
    id: "ortelius-neapolitani",
    title: "Regni Neapolitani Typus",
    file: "Typus Regni Neapolitani. NYPL1632206.tiff",
    focus: { x: 50, y: 50 },
    target: { lat: 41.0, lng: 15.0 },
    accept: ["italy"],
    answerDisplay: "Italy (Kingdom of Naples)",
    year: "1603",
    maker: "Abraham Ortelius",
    fact: "The Kingdom of Naples spanned all of mainland southern Italy, ruled for two centuries from Madrid through a Spanish viceroy."
  },
  {
    id: "ortelius-natoliae",
    title: "Natolia (Asia Minor)",
    file: "Natoliae Quae Olim Asia Minor Nova Descriptio.jpg",
    focus: { x: 50, y: 50 },
    target: { lat: 39.0, lng: 35.2 },
    accept: ["turkey"],
    answerDisplay: "Turkey (Anatolia)",
    year: "1606",
    maker: "Abraham Ortelius",
    fact: "'Natolia, quae olim Asia Minor' — the peninsula that carried Greek and Roman Asia, by Ortelius's day the core of the Ottoman world."
  },
  {
    id: "ortelius-barbariae",
    title: "Barbaria (the Barbary Coast)",
    file: "Barbariae et Biledulgerid, Nova Descriptio. Cum Privilegio. (IA dr barbariae-et-biledulgerid-nova-descriptio-cum-privilegio-10001323).jpg",
    focus: { x: 50, y: 50 },
    target: { lat: 31.0, lng: 2.0 },
    accept: ["morocco", "algeria", "tunisia", "libya"],
    answerDisplay: "the Barbary Coast (Morocco / Algeria / Tunisia / Libya)",
    year: "16th c.",
    maker: "Abraham Ortelius",
    fact: "The 'Barbary Coast' took its name from the Berbers; its ports were the base of the corsairs who raided Mediterranean shipping for centuries."
  },
  {
    id: "ortelius-candiae",
    title: "Candia (Crete)",
    file: "Insula Candia olim Creta - CBT 5883819.jpg",
    focus: { x: 50, y: 50 },
    target: { lat: 35.2, lng: 24.9 },
    accept: ["greece"],
    answerDisplay: "Greece (Crete)",
    year: "17th c.",
    maker: "Dutch engraver (17th c.)",
    fact: "Crete was 'Candia' to Venice, which ruled the island for over four centuries until the Ottomans took it after a war of Homeric length."
  },
  {
    id: "olaus-carta-marina",
    title: "Carta Marina",
    file: "Carta Marina.jpeg",
    focus: { x: 50, y: 50 },
    target: { lat: 63.0, lng: 16.0 },
    accept: ["sweden", "norway", "finland"],
    answerDisplay: "Scandinavia (Sweden / Norway / Finland)",
    year: "1539",
    maker: "Olaus Magnus",
    fact: "Olaus Magnus's 1539 Carta Marina, the first detailed map of the Nordic lands, is famous for the sea monsters prowling its northern ocean."
  },
  {
    id: "mercator-daniae",
    title: "Daniae Regnum",
    file: "Daniae regnum. (to accompany) Atlas sive Cosmographicae Meditationes de Fabrica mundi et fabricati figura. De novo multis in (IA dr daniae-regnum-to-accompany-atlas-sive-cosmographicae-meditationes-de-fab-11487138).jpg",
    focus: { x: 50, y: 50 },
    target: { lat: 56.0, lng: 10.0 },
    accept: ["denmark"],
    answerDisplay: "Denmark",
    year: "16th c.",
    maker: "Gerardus Mercator / Jodocus Hondius",
    fact: "Denmark then held both shores of the Sound, the narrow strait every ship entering the Baltic had to pay a toll to pass."
  },
  {
    id: "blaeu-scotia",
    title: "Scotia Regnum",
    file: "Blaeu - Atlas of Scotland 1654 - SCOTIA REGNUM - Kingdom of Scotland.jpg",
    focus: { x: 50, y: 50 },
    target: { lat: 57.0, lng: -4.2 },
    accept: ["united kingdom", "scotland", "uk"],
    answerDisplay: "the United Kingdom (Scotland)",
    year: "1654",
    maker: "Joan Blaeu",
    fact: "A generation after the crowns of Scotland and England were united under James VI and I, Blaeu still mapped Scotland as its own kingdom."
  },
  {
    id: "blaeu-sicilia",
    title: "Siciliae Regnum",
    file: "Siciliae Regnum. Per Gerardum Mercatorem Cum Privilegio. (IA dr siciliae-regnum-per-gerardum-mercatorem-cum-privilegio-10534305).jpg",
    focus: { x: 50, y: 50 },
    target: { lat: 37.5, lng: 14.2 },
    accept: ["italy"],
    answerDisplay: "Italy (Sicily)",
    year: "16th c.",
    maker: "Gerardus Mercator",
    fact: "Sicily sat at the Mediterranean's crossroads; Greek, Roman, Arab, Norman and Spanish rulers each left their mark on the island."
  },
  {
    id: "blaeu-flandria",
    title: "Flandria",
    file: "Atlas Van der Hagen-KW1049B11 065-FLANDRIAE COMITATUS Accuratissima Descriptio, edita.jpeg",
    focus: { x: 50, y: 50 },
    target: { lat: 51.0, lng: 3.4 },
    accept: ["belgium"],
    answerDisplay: "Belgium (Flanders)",
    year: "17th c.",
    maker: "Blaeu / Janssonius workshop",
    fact: "Flanders' weaving towns — Bruges, Ghent, Ypres — were among medieval Europe's richest, and Ortelius himself hailed from nearby Antwerp."
  },
  {
    id: "visscher-novi-belgii",
    title: "Novi Belgii Novaeque Angliae",
    file: "Novi Belgii Novaeque Angliae Nec Non Partis Virginiae MET MM4557.jpg",
    focus: { x: 50, y: 50 },
    target: { lat: 41.5, lng: -73.5 },
    accept: ["united states", "usa"],
    answerDisplay: "the United States (New Netherland & New England)",
    year: "1651–55",
    maker: "Nicolaes Visscher",
    fact: "This is the map that first drew 'Manhattans' — a Dutch New Netherland beside an English New England, decades before New York had that name."
  },
  {
    id: "ortelius-tartariae",
    title: "Tartaria",
    file: "CEM-10-Tartariae-sive-Magni-Chami-Regni-2516.jpg",
    focus: { x: 50, y: 50 },
    target: { lat: 47.0, lng: 100.0 },
    accept: ["mongolia", "kazakhstan", "china", "russia"],
    answerDisplay: "Central Asia (Tartary)",
    year: "circa 1570",
    maker: "Abraham Ortelius",
    fact: "'Tartary' was Europe's catch-all for the vast steppe of the Mongol and Turkic peoples — here still ruled, on paper, by the Great Khan."
  },
  {
    id: "blaeu-helvetia",
    title: "Helvetia",
    file: "Blaeu 1645 - Helvetia cum finitimis regionibus confœderatis.jpg",
    focus: { x: 50, y: 50 },
    target: { lat: 46.8, lng: 8.2 },
    accept: ["switzerland"],
    answerDisplay: "Switzerland",
    year: "1645",
    maker: "Joan Blaeu",
    fact: "'Helvetia,' after the Celtic Helvetii — the Roman name the Swiss Confederation still stamps on its coins and stamps to this day."
  },
  {
    id: "ortelius-bohemiae",
    title: "Bohemia",
    file: "Bodleian Libraries, Regni Bohemiae descriptio.jpg",
    focus: { x: 50, y: 50 },
    target: { lat: 49.8, lng: 15.5 },
    accept: ["czechia"],
    answerDisplay: "Czechia (Bohemia)",
    year: "1606",
    maker: "Abraham Ortelius (after Johann Criginger)",
    fact: "The Kingdom of Bohemia, ringed by mountains and rich in silver, held one of the seven votes that elected the Holy Roman Emperor."
  },
  {
    id: "ortelius-transylvaniae",
    title: "Transylvania",
    file: "Transylvania by Abraham Ortelius, 1612.jpg",
    focus: { x: 50, y: 50 },
    target: { lat: 46.2, lng: 24.5 },
    accept: ["romania"],
    answerDisplay: "Romania (Transylvania)",
    year: "1612",
    maker: "Abraham Ortelius (after Johannes Sambucus)",
    fact: "Transylvania was then a self-governing principality, playing the Ottoman sultan against the Habsburg emperor to hold onto its independence."
  }
];
