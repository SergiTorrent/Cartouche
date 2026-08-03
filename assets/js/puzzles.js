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

     -- image source: use ONE of the following two options --
     file          EXACT Wikimedia Commons file name (with extension). The
                   engine builds the image + source URLs from this — see
                   assets/js/cartouche.js -> imageURL()/sourceURL().
     image+source  for maps from other repositories (e.g. the Library of
                   Congress). `image` is a direct, already-sized image URL
                   (a IIIF `.../full/1500,/0/default.jpg` works well); `source`
                   is the human page for attribution; `credit` names the
                   holding institution (e.g. "the Library of Congress").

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
    file: "Abraham Ortelius, Hiberniae, Britannicae Insulae, Nova Descriptio. Eryn. Irlandt (FL35475086 2582119).jpg",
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
    title: "Nova Italiae Delineatio",
    file: "Joan Blaeu, Nova Italiae delineatio (FL37479416 2590629).jpg",
    focus: { x: 45, y: 50 },
    target: { lat: 42.8, lng: 12.8 },
    accept: ["italy"],
    answerDisplay: "Italy",
    year: "c. 1640",
    maker: "Joan Blaeu",
    fact: "The unmistakable boot, drawn by Joan Blaeu of Amsterdam — whose workshop produced the Atlas Maior, the grandest and most expensive atlas of the Dutch Golden Age."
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
  },
  {
    id: "loc-new-holland",
    title: "New Holland",
    image: "https://tile.loc.gov/image-services/iiif/service:gmd:gmd8:g8960:g8960:ct000507/full/1500,/0/default.jpg",
    source: "https://www.loc.gov/item/00556400/",
    credit: "the Library of Congress",
    focus: { x: 48, y: 45 },
    target: { lat: -25, lng: 134 },
    accept: ["australia"],
    answerDisplay: "Australia (New Holland)",
    year: "c. 1780",
    maker: "British sea chart",
    fact: "Cook's charting of the east coast in 1770 finally closed the outline of 'New Holland'; the name Australia would not catch on for decades more."
  },
  {
    id: "loc-brasilia",
    title: "Brasilia",
    image: "https://tile.loc.gov/image-services/iiif/service:gmd:gmd5:g5400:g5400:ct000634/full/1500,/0/default.jpg",
    source: "https://www.loc.gov/item/2001620475/",
    credit: "the Library of Congress",
    focus: { x: 52, y: 45 },
    target: { lat: -9, lng: -52 },
    accept: ["brazil"],
    answerDisplay: "Brazil",
    year: "1671",
    maker: "17th-century Dutch cartography",
    fact: "Dutch fleets held Brazil's sugar-rich northeast for a generation in the 1600s, and their cartographers mapped that coast in unusual detail before being driven out."
  },
  {
    id: "loc-nouvelle-france",
    title: "La Nouvelle France",
    image: "https://tile.loc.gov/image-services/iiif/service:gmd:gmd3:g3400:g3400:ar011200/full/1500,/0/default.jpg",
    source: "https://www.loc.gov/item/74692111/",
    credit: "the Library of Congress",
    focus: { x: 50, y: 50 },
    target: { lat: 49, lng: -85 },
    accept: ["canada"],
    answerDisplay: "Canada (New France)",
    year: "1764",
    maker: "French map, Paris",
    fact: "'New France' had just been surrendered to Britain in 1763; this French map traces the lost empire along the St Lawrence and the Great Lakes."
  },
  {
    id: "loc-west-indies",
    title: "The West Indies",
    image: "https://tile.loc.gov/image-services/iiif/service:gmd:gmd4:g4900:g4900:ar172200/full/1500,/0/default.jpg",
    source: "https://www.loc.gov/item/2010593321/",
    credit: "the Library of Congress",
    focus: { x: 45, y: 45 },
    target: { lat: 19, lng: -76 },
    accept: ["cuba", "jamaica", "haiti", "dominican republic"],
    answerDisplay: "the West Indies (Cuba / Jamaica / Hispaniola)",
    year: "1758",
    maker: "General Magazine of Arts & Sciences, London",
    fact: "The Caribbean's sugar islands were the most valuable real estate of the 18th-century Atlantic, traded between Britain, France and Spain by treaty and by war."
  },
  {
    id: "loc-royaumes-de-siam",
    title: "Royaumes de Siam",
    image: "https://tile.loc.gov/image-services/iiif/service:gmd:gmd8:g8025:g8025:ct002397/full/1500,/0/default.jpg",
    source: "https://www.loc.gov/item/2008621653/",
    credit: "the Library of Congress",
    focus: { x: 50, y: 48 },
    target: { lat: 15.9, lng: 101 },
    accept: ["thailand", "myanmar", "vietnam", "laos", "cambodia"],
    answerDisplay: "mainland Southeast Asia (Thailand / Myanmar / Vietnam…)",
    year: "1764",
    maker: "Jacques-Nicolas Bellin, Paris",
    fact: "French interest in Siam surged after Louis XIV and the court of Ayutthaya exchanged grand embassies in the 1680s — Versailles's first real reach into Southeast Asia."
  },
  {
    id: "loc-cape-of-good-hope",
    title: "Cape of Good Hope",
    image: "https://tile.loc.gov/image-services/iiif/service:gmd:gmd8:g8500:g8500:ct000161/full/1500,/0/default.jpg",
    source: "https://www.loc.gov/item/98687123/",
    credit: "the Library of Congress",
    focus: { x: 42, y: 52 },
    target: { lat: -31, lng: 23 },
    accept: ["south africa"],
    answerDisplay: "South Africa (the Cape)",
    year: "1842",
    maker: "19th-century engraving",
    fact: "The Cape was the great refreshment station on the sea road to India — a Dutch garden colony from 1652, and firmly in British hands by the time of this map."
  },
  {
    id: "loc-guinea",
    title: "Guinea Propria",
    image: "https://tile.loc.gov/image-services/iiif/service:gmd:gmd8:g8735:g8735:ct000313/full/1500,/0/default.jpg",
    source: "https://www.loc.gov/item/96687096/",
    credit: "the Library of Congress",
    focus: { x: 48, y: 45 },
    target: { lat: 8, lng: 2 },
    accept: ["nigeria", "ghana", "benin", "togo", "ivory coast"],
    answerDisplay: "the Guinea Coast (Nigeria / Ghana / Benin…)",
    year: "1743",
    maker: "Homann Heirs, Nuremberg",
    fact: "Europeans named this coast for what they took from it — the Gold Coast, the Ivory Coast, the Slave Coast — labels the Homann workshop of Nuremberg stamped onto the map."
  },
  {
    id: "loc-philippines-1734",
    title: "Carta de las Yslas Filipinas",
    image: "https://tile.loc.gov/image-services/iiif/service:gdc:gdcwdl:wd:l_:10:08:9:wdl_10089:MR_000045_031_0001/full/1500,/0/default.jpg",
    source: "https://www.loc.gov/item/2021668467/",
    credit: "the Library of Congress",
    focus: { x: 50, y: 50 },
    target: { lat: 12.9, lng: 121.8 },
    accept: ["philippines"],
    answerDisplay: "the Philippines",
    year: "1734",
    maker: "Pedro Murillo Velarde (engr. Nicolás de la Cruz Bagay)",
    fact: "The 1734 Murillo Velarde chart was the first scientific map of the Philippines, its margins crowded with scenes of Manila; a copy was cited in a 2016 tribunal on the South China Sea."
  },
  {
    id: "nypl-arabia",
    title: "Arabia",
    image: "https://images.nypl.org/index.php?id=1503440&t=w",
    source: "https://digitalcollections.nypl.org/items/50e948f0-c5d4-012f-73bc-58d385a7bc34",
    credit: "the New York Public Library",
    focus: { x: 48, y: 50 },
    target: { lat: 23, lng: 45 },
    accept: ["saudi arabia", "yemen", "oman"],
    answerDisplay: "the Arabian Peninsula (Saudi Arabia / Yemen / Oman)",
    year: "1681",
    maker: "Moses Pitt, The English Atlas",
    fact: "From Moses Pitt's ambitious English Atlas of 1681 — a bid to rival the great Dutch atlases that instead bankrupted its maker and landed him in debtors' prison."
  },
  {
    id: "nypl-chili",
    title: "Chili",
    image: "https://images.nypl.org/index.php?id=1505057&t=w",
    source: "https://digitalcollections.nypl.org/items/a01a0ec0-c5d4-012f-9f98-58d385a7bc34",
    credit: "the New York Public Library",
    focus: { x: 50, y: 58 },
    target: { lat: -35, lng: -71 },
    accept: ["chile"],
    answerDisplay: "Chile",
    year: "1671",
    maker: "John Ogilby, America",
    fact: "From John Ogilby's America (1671), the first English atlas of the New World — Chile drawn as a thin ribbon pinned between the Andes and the Pacific."
  },
  {
    id: "nypl-peru",
    title: "Peru",
    image: "https://images.nypl.org/index.php?id=1404016&t=w",
    source: "https://digitalcollections.nypl.org/items/30245730-c603-012f-2094-58d385a7bc34",
    credit: "the New York Public Library",
    focus: { x: 50, y: 45 },
    target: { lat: -9.2, lng: -75 },
    accept: ["peru"],
    answerDisplay: "Peru",
    year: "1814",
    maker: "Mathew Carey, Philadelphia",
    fact: "An American-made map by the Philadelphia publisher Mathew Carey, from the years when Spain's South American colonies were breaking apart into independent republics."
  },
  {
    id: "nypl-la-plata",
    title: "Brazill and La Plata",
    image: "https://images.nypl.org/index.php?id=1503454&t=w",
    source: "https://digitalcollections.nypl.org/items/580cd060-c5d4-012f-bc46-58d385a7bc34",
    credit: "the New York Public Library",
    focus: { x: 46, y: 60 },
    target: { lat: -34, lng: -59 },
    accept: ["argentina", "uruguay", "paraguay", "brazil"],
    answerDisplay: "the Río de la Plata (Argentina / Uruguay / Paraguay)",
    year: "1681",
    maker: "Moses Pitt, The English Atlas",
    fact: "'La Plata' — the river of silver — was named for the metal Spain hoped flowed down it from the Andes; from that Latin 'argentum,' Argentina took its name."
  },
  {
    id: "gallica-coree",
    title: "Carte de la Corée",
    image: "https://gallica.bnf.fr/iiif/ark:/12148/btv1b8468520p/f1/full/1500,/0/default.jpg",
    source: "https://gallica.bnf.fr/ark:/12148/btv1b8468520p",
    credit: "the Bibliothèque nationale de France (Gallica)",
    focus: { x: 48, y: 52 },
    target: { lat: 37, lng: 127.8 },
    accept: ["south korea", "north korea"],
    answerDisplay: "Korea",
    year: "1737",
    maker: "Jean-Baptiste Bourguignon d'Anville",
    fact: "D'Anville drew Korea for Europe from Jesuit surveys smuggled out of the Qing court — for a century the most accurate map of the peninsula the West possessed."
  },
  {
    id: "gallica-cochinchine-tonkin",
    title: "Cochinchine et Tonkin",
    image: "https://gallica.bnf.fr/iiif/ark:/12148/btv1b530814228/f1/full/1500,/0/default.jpg",
    source: "https://gallica.bnf.fr/ark:/12148/btv1b530814228",
    credit: "the Bibliothèque nationale de France (Gallica)",
    focus: { x: 48, y: 55 },
    target: { lat: 16, lng: 107 },
    accept: ["vietnam", "laos", "cambodia"],
    answerDisplay: "Vietnam / Indochina (also: Laos, Cambodia)",
    year: "1860s",
    maker: "French colonial cartography, Paris",
    fact: "Cochinchina in the south and Tonkin in the north — the two ends of Vietnam that France seized first in the 1860s to assemble its colony of Indochina."
  },
  {
    id: "gallica-suede-norvege",
    title: "Suède, Danemarck et Norvège",
    image: "https://gallica.bnf.fr/iiif/ark:/12148/btv1b53093477k/f1/full/1500,/0/default.jpg",
    source: "https://gallica.bnf.fr/ark:/12148/btv1b53093477k",
    credit: "the Bibliothèque nationale de France (Gallica)",
    focus: { x: 58, y: 45 },
    target: { lat: 62, lng: 16 },
    accept: ["sweden", "norway", "denmark", "finland"],
    answerDisplay: "Scandinavia (Sweden / Norway / Denmark)",
    year: "1813",
    maker: "Eustache Hérisson, Paris",
    fact: "Printed in 1813 — a year before the Treaty of Kiel wrenched Norway away from Denmark and handed it to the Swedish crown."
  },
  {
    id: "beauplan-ukraina",
    title: "Ukraina",
    file: "Atlas Van der Hagen-KW1049B10 040-Delineatio Generalis CAMPORUM DESERTORUM vulgo UKRAINA, Cum adjacentibus Provinciis Bono publico erecta.jpeg",
    focus: { x: 50, y: 50 },
    target: { lat: 48.4, lng: 31.2 },
    accept: ["ukraine"],
    answerDisplay: "Ukraine",
    year: "1648",
    maker: "Guillaume Le Vasseur de Beauplan",
    fact: "Beauplan's maps carried the name 'Ukraïna' — literally 'the borderland' — into Western Europe; he had spent years as a military engineer charting the Cossack frontier for the Polish crown."
  },
  {
    id: "formosa-1640",
    title: "Formosa",
    file: "1640 Map of Formosa-Taiwan by Dutch 荷蘭人所繪福爾摩沙-臺灣.jpg",
    focus: { x: 50, y: 50 },
    target: { lat: 23.7, lng: 121.0 },
    accept: ["taiwan"],
    answerDisplay: "Taiwan (Formosa)",
    year: "c. 1640",
    maker: "Dutch East India Company",
    fact: "The Dutch held a colony on Formosa from 1624 until Koxinga drove them out in 1662; 'Ilha Formosa' — 'beautiful island' — was the name Portuguese sailors had given it."
  },
  {
    id: "ortelius-livoniae",
    title: "Livoniae Nova Descriptio",
    file: "LIVONIAE NOVA DESCRIPTIO 1573-1578.jpg",
    focus: { x: 50, y: 50 },
    target: { lat: 57.5, lng: 25.5 },
    accept: ["latvia", "estonia"],
    answerDisplay: "Livonia (Latvia / Estonia)",
    year: "c. 1573",
    maker: "Abraham Ortelius",
    fact: "'Livonia' covered today's Latvia and Estonia — a Baltic land fought over for centuries by the Teutonic Knights, Poland, Sweden and Russia."
  },
  {
    id: "sanson-colchis",
    title: "Colchis, Iberia & Albania",
    file: "A-3-37-47-Colchis-Black-Sea-CaspianIberia-Albania.jpg",
    focus: { x: 50, y: 50 },
    target: { lat: 42.0, lng: 44.0 },
    accept: ["georgia", "armenia", "azerbaijan"],
    answerDisplay: "the Caucasus (Georgia / Armenia / Azerbaijan)",
    year: "1651",
    maker: "Nicolas Sanson",
    fact: "Colchis — the land of the Golden Fleece in Greek myth — is western Georgia; the ancient labels 'Iberia' and 'Albania' here mark Georgia and Azerbaijan, not their modern namesakes."
  },
  {
    id: "lemoyne-floridae",
    title: "Floridae Americae Provinciae",
    file: "Floridae Americae provinciae recens & exactissima descriptio auctorè Iacobo le Moyne cui cognomen de Morgues, qui Laudōnierum, altera Gallorum in eam prouinciam nauigatione comitat est, atque LOC 2003623393.jpg",
    focus: { x: 45, y: 50 },
    target: { lat: 30.0, lng: -82.0 },
    accept: ["united states", "usa"],
    answerDisplay: "the United States (Florida)",
    year: "1591",
    maker: "Jacques Le Moyne de Morgues (engr. Theodor de Bry)",
    fact: "Le Moyne survived France's short-lived Florida colony of the 1560s; his map, engraved by Theodor de Bry, shaped Europe's picture of the American Southeast for generations — its rivers and lakes largely imagined."
  }
];
