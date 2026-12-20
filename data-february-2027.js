// ─────────────────────────────────────────────────────────────────────────────
// data-february-2027.js
// Month-specific astronomical data for the Clear Skies PWA engine.
// The engine (app.js) never changes. Drop this file to update the app.
//
// Sources cross-checked for this edition (times IST, site ~32.2°N 76.5°E):
//   Moon phases & eclipse — USNO + NASA eclipse tables + Skyfield (DE421) + PyEphem
//   Planet events         — NAOJ Celestial Phenomena + Skyfield
// ─────────────────────────────────────────────────────────────────────────────

window.SKY_DATA = {

  // ── IDENTITY ───────────────────────────────────────────────────────────────
  month:       'February',
  year:        2027,
  hemisphere:  'northern',
  title:       'February Skies',
  titleItalic: 'Skies',
  subtitle:    'Northern Hemisphere · Interactive Guide',

  // ── MONTH CHARACTER ────────────────────────────────────────────────────────
  season:             'winter',
  seasonAccent:       '#7e84c8',   // periwinkle — late-winter nights, Gemini overhead
  coverConstellation: 'gemini',    // Gemini near the zenith in the evening
  starWarmBias:       0.25,        // late winter — Mars and Jupiter warm the sky

  // ── TELESCOPE ──────────────────────────────────────────────────────────────
  scope: {
    aperture:     114,
    fRatio:       7.9,
    focalLength:  900,
    eyepieces: [
      { focal: 25, mag: 36,  trueFov: 1.44, afov: 52 },
      { focal:  9, mag: 100, trueFov: 0.52, afov: 52 },
    ],
    limitingMag:  12,
    maxUsefulMag: 230,
    lightGain:    265,
    resolution:   1,
    notes: 'Cannot fully resolve globular clusters — only granular halo texture at the edges.',
  },

  // ── CREDITS ────────────────────────────────────────────────────────────────
  credits: {
    author:       'Anish Mangal',
    contributors: ['Ishan Chrungoo', 'Sohail Lalani'],
  },

  // ── MOON PHASES ────────────────────────────────────────────────────────────
  // New Moon Feb 6 (9:26pm) · First Qtr Feb 14 (1:28pm) · Full Moon Feb 21 (4:53am, penumbral eclipse) · Last Qtr Feb 28 (10:46am)
  moonPhases: [
    '🌘','🌘','🌘','🌘','🌑','🌑','🌑','🌒','🌒','🌒',
    '🌒','🌒','🌒','🌓','🌔','🌔','🌔','🌔','🌔','🌕',
    '🌕','🌖','🌖','🌖','🌖','🌖','🌗','🌗',
  ],
  newMoonDay:  6,
  moonEvents: {
    newMoon:  'Feb 6',
    firstQtr: 'Feb 14',
    full:     'Feb 21',
    lastQtr:  'Feb 28',
  },

  // ── MOON FEATURES ──────────────────────────────────────────────────────────
  moonFeatures: [
    {
      name: 'Mare Nectaris & Fracastorius',
      desc: 'A small, round dark sea on the eastern side of the Moon, with the big flooded crater Fracastorius (124km) opening off its southern shore like a bay. Fracastorius has lost its northern wall to the lava, so it looks like a horseshoe. At 100× look along the sea\'s western edge for the chain of three big craters Theophilus, Cyrillus and Catharina.',
      best: 'Best: Feb 11–12 · 9mm (100×)',
    },
    {
      name: 'Albategnius & Hipparchus',
      desc: 'Two large, old, battered craters side by side near the centre of the Moon, best right at first quarter. Hipparchus (138km) is worn down almost to a ghost; Albategnius (114km) has higher walls and a small central peak. Low sun makes their floors fill with shadow and then slowly emerge over a few hours.',
      best: 'Best: Feb 13–14 · 9mm (100×)',
    },
    {
      name: 'Copernicus',
      desc: 'The "monarch of the Moon": a 93km crater with wide terraced walls and a cluster of central peaks. Two days after first quarter the sunrise line crosses it and it stands out with bold shadows; the bright rays around it spread out as the Moon grows. Easy at 36×, spectacular at 100×.',
      best: 'Best: Feb 15–16 · 9mm (100×)',
    },
    {
      name: 'Sinus Iridum',
      desc: 'The "Bay of Rainbows", a 260km half-circle bay on the northern edge of Mare Imbrium. When the terminator lies just west of it, the mountains of its rim (the Jura Mountains) catch the sunlight while the bay floor is still dark, giving the "Jewelled Handle" — a curved bright arc hanging off the dark edge of the Moon.',
      best: 'Best: Feb 16–17 · 25mm (36×)',
    },
  ],

  // ── PLANNER ────────────────────────────────────────────────────────────────
  planner: [
    {
      dates:   'Feb 1–5',
      targets: 'Mercury at dusk, Saturn, Jupiter, Mars, M42',
      time:    '6:30pm–midnight',
      note:    'Moon rises after 4am — dark evenings',
      type:    'best',
    },
    {
      dates:   'Feb 6–10',
      targets: '★ All deep sky — M50, M46/M47, M93, M44, M67, M81',
      time:    '7:30pm–2am',
      note:    'New Moon Feb 6 — darkest skies',
      type:    'best',
    },
    {
      dates:   'Feb 11–13',
      targets: 'Jupiter at opposition, Mars, crescent Moon',
      time:    '7pm–1am',
      note:    'Crescent Moon sets 10:30pm–midnight',
      type:    'normal',
    },
    {
      dates:   'Feb 14–18',
      targets: 'Moon terminator, Jupiter, Mars, ι Cancri',
      time:    '7pm–midnight',
      note:    'First quarter Feb 14 — crater detail',
      type:    'normal',
    },
    {
      dates:   'Feb 19–23',
      targets: 'Mars at opposition, Jupiter, lunar eclipse Feb 21',
      time:    '8pm–midnight · 3–6am Feb 21',
      note:    'Full Moon Feb 21 — planets only',
      type:    'warn',
    },
    {
      dates:   'Feb 24–28',
      targets: '★ Mars, Jupiter, M44, M67, M81/M82',
      time:    '7–10pm',
      note:    'Moon rises after 10pm',
      type:    'best',
    },
  ],
  plannerFooter: 'Mercury → low WSW 30 min after sunset, Feb 1–7 · Saturn → W at dusk, sets ~9:30pm mid-month · M50/M46/M47/M93 → S at 9–10:30pm · M44 & ι Cnc & M67 → high E at 9pm, due south ~11:30pm · M81/M82 → high NE, best after 10pm · Jupiter & Mars → E at dusk, in Leo near Regulus · Venus → SE before dawn',

  // ── PLANETS ────────────────────────────────────────────────────────────────
  planets: [
    {
      name: 'Jupiter',
      ease: 5,
      rows: [
        ['Constellation',     'Leo (8° from Regulus)'],
        ['Visible',           'All night (opposition Feb 11)'],
        ['Rises',             '~6:45pm (Feb 1) → ~4:40pm (Feb 28)'],
        ['Brightness',        'mag −2.4'],
        ['At 36× (25mm)',    'Big disc + 4 Galilean moons'],
        ['At 100× (9mm)',    'Belts, festoons, Red Spot hollow, ~45″'],
      ],
      note: 'Jupiter is at opposition on Feb 11, opposite the Sun: it rises at sunset, is highest around midnight (about 70° up) and sets at sunrise. It is the closest it gets this year (4.36 AU on Feb 10) and its disc is at its largest. Near opposition the moons\' shadows fall almost behind them, so a moon and its shadow cross the disc nearly together. Best views come around midnight when it is highest.',
    },
    {
      name: 'Mars',
      ease: 4,
      rows: [
        ['Constellation',     'Leo (4° from Regulus)'],
        ['Visible',           'All night (opposition Feb 19)'],
        ['Rises',             '~7:45pm (Feb 1) → ~5:15pm (Feb 28)'],
        ['Brightness',        'mag −0.8 → −1.2'],
        ['At 36× (25mm)',    'Bright orange disc'],
        ['At 100× (9mm)',    'Disc ~14″, polar cap, dark markings'],
      ],
      note: 'Mars is at opposition on Feb 19 and closest to Earth on Feb 20 (101 million km). This is a small, distant opposition — Mars is near the far point of its orbit — so the disc is only about 14″, less than half the size of 2018\'s. Even so, at 100× on a steady night you should see the white north polar cap and the darker markings such as Syrtis Major. Look around midnight when Mars is highest; it rotates a little slower than Earth, so the same face turns toward us about 40 minutes later each night.',
    },
    {
      name: 'Saturn',
      ease: 3,
      rows: [
        ['Constellation',     'Cetus → Pisces'],
        ['Visible',           'Evening, low W'],
        ['Sets',              '~10:20pm (Feb 1) → ~8:50pm (Feb 28)'],
        ['Brightness',        'mag +0.9'],
        ['At 36× (25mm)',    'Small disc and ring line, Titan'],
        ['At 100× (9mm)',    'Rings ~8° open, disc ~17″'],
      ],
      note: 'Saturn is sinking into the western evening twilight. It is about 30° up an hour after sunset in mid-February and gets lower each week, so look at it as soon as the sky darkens. By the end of the month it is getting low and wobbly in the thick air near the horizon.',
    },
    {
      name: 'Venus',
      ease: 4,
      rows: [
        ['Constellation',     'Sagittarius'],
        ['Visible',           'Dawn, SE'],
        ['Rises',             '~4:20am (Feb 1) → ~4:45am (Feb 28)'],
        ['Brightness',        'mag −4.1 → −4.0'],
        ['At 36× (25mm)',    'Small gibbous disc, ~19″ → 16″'],
        ['At 100× (9mm)',    'Gibbous phase, 63% → 73% lit'],
      ],
      note: 'Venus is still the bright "morning star" in the south-east before dawn, about 20° up half an hour before sunrise. It is slowly sinking toward the Sun and turning more gibbous and smaller. Look for it early, before the sky gets bright, so the glare is less.',
    },
    {
      name: 'Mercury',
      ease: 2,
      rows: [
        ['Constellation',     'Aquarius'],
        ['Visible',           'Dusk, low WSW, Feb 1–7'],
        ['Sets',              '~7:20pm (Feb 1–6)'],
        ['Brightness',        'mag −0.6 → 0.0'],
        ['At 36× (25mm)',    'Tiny disc, ~7″'],
        ['At 100× (9mm)',    'Half phase near Feb 4'],
      ],
      note: 'Mercury reaches greatest eastern elongation on Feb 3, 18° from the Sun. Look low in the west-south-west 30–45 minutes after sunset, about 8–10° up, during the first week of February. You need a clear, flat western horizon. After about Feb 8 it fades quickly and drops into the twilight.',
    },
  ],

  // ── EVENTS ─────────────────────────────────────────────────────────────────
  events: [
    {
      type:  'best',
      title: '★ Jupiter at opposition — Feb 11',
      body:  'Jupiter is opposite the Sun at 5:58am IST on Feb 11 and closest to Earth the day before (4.36 AU, about 652 million km). It shines at mag −2.4 in Leo, about 8° from Regulus, and is up all night. This is the best time of the year for Jupiter, and the whole month is good. Watch the four moons change places from night to night.',
    },
    {
      type:  'best',
      title: '★ Mars at opposition — Feb 19–20',
      body:  'Mars is opposite the Sun at 9:20pm IST on Feb 19 and closest to Earth at 5:38am on Feb 20, 101.4 million km away. It is the brightest it gets this time (about mag −1.2) and glows orange in Leo, only 4° from Regulus and about 11° from Jupiter. The disc is small for an opposition (about 14″), so steady air matters more than usual. Mars, Jupiter and Regulus together make a striking group in the east at dusk all month.',
    },
    {
      type:  'info',
      title: 'Penumbral lunar eclipse — before dawn Feb 21',
      body:  'The full Moon passes through the Earth\'s faint outer shadow (the penumbra) and just misses the dark inner shadow. The eclipse runs from 2:42am to 6:43am IST, with the deepest point at 4:43am, when the Moon is about 28° up in the west. Penumbral eclipses are subtle: around 4:00–5:30am look for a faint grey shading on the Moon\'s northern edge, which is closest to the dark shadow. The naked eye or binoculars show it better than the telescope. Mars and Regulus are close by during the eclipse.',
    },
    {
      type:  'info',
      title: 'Mercury at greatest eastern elongation — Feb 3',
      body:  'Mercury is 18° east of the Sun on Feb 3. It is not a high apparition from here — about 8–10° up 45 minutes after sunset — but at mag −0.6 it is easy to see in a clear western twilight Feb 1–7. In the telescope it shows a tiny half-lit disc.',
    },
    {
      type:  'info',
      title: 'Half Moon passes the Pleiades — evening Feb 14',
      body:  'On the night of Feb 14 the first-quarter Moon moves past the Pleiades (M45). Around 11pm IST it passes about half a degree from the cluster\'s southern stars, close to Taygeta and Asterope, about 30° up in the west — a fine sight at 36×. (From our site the Moon does not cover any of the bright stars.)',
    },
  ],

  // ── OBJECTS — ordered west to east ────────────────────────────────────────
  objects: [
    {
      id:       'm50',
      navLabel: 'M50',
      name:     'M50 — Heart-shaped Cluster',
      type:     'Open cluster · Monoceros · mag 5.9 · ~2,900 ly',
      ease:     4,
      warning:  null,
      meta: [
        ['Best dates', 'Feb 1–10 & Feb 24–28'],
        ['Best time',  '8:30–11pm (transit ~9:45pm)'],
        ['Direction',  'Due south, ~49° at best'],
        ['Use',        '25mm (36×)'],
        ['Look for',   'Heart shape, a reddish star'],
        ['Moon caution','Best away from full Moon'],
      ],
      description: 'A rich cluster in the faint constellation Monoceros, between Sirius and Procyon. At 36× it shows several dozen stars of fairly even brightness spread in a loose heart or arrowhead shape, about half the size of the full Moon. Look near the south side of the cluster for a slightly orange-red star standing out among the white ones. The background Milky Way here is rich, so the cluster sits in a star-filled field.',
      finder:   'Imagine a line from Sirius to Procyon. M50 sits about one-third of the way along it, starting from Sirius (about 9° north-north-east of Sirius). Sweep slowly with the 25mm along that line and it appears as a clear clump of stars.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m50', label: '25mm · 36×\nheart-shaped group of stars' },
      ],
    },

    {
      id:       'm4647',
      navLabel: 'M46 / M47',
      name:     'M46 & M47 — Contrasting pair',
      type:     'Open clusters · Puppis · mag 6.1 & 4.2 · ~5,000 & ~1,600 ly',
      ease:     4,
      warning:  null,
      meta: [
        ['Best dates', 'Feb 1–10 & Feb 24–28'],
        ['Best time',  '9–11:30pm (transit ~10:20pm)'],
        ['Direction',  'Due south, ~43° at best'],
        ['Use',        '25mm (36×)'],
        ['Separation', '~1.3° — outside FOV'],
        ['Moon caution','M46 needs a dark sky'],
      ],
      description: 'Two clusters side by side that look nothing alike. M47 is close and bright: a scattering of a dozen or so bold stars, some slightly gold, loosely spread. M46, just 1.3° to the east, is three times farther away: a rich, even haze of a hundred faint stars, like sugar spilled on velvet. Look carefully at M46\'s northern edge for a tiny faint ring — NGC 2438, a planetary nebula that just happens to lie in front of the cluster. Switch between them to see the difference.',
      finder:   'Start at Sirius. Move about 12° east (left) and a little north — roughly the width of your fist at arm\'s length. There is no bright star to guide you, so sweep slowly with the 25mm: M47\'s bright stars show first, then nudge east for M46\'s soft glow.',
      twoSketch: true,
      sketches: [
        { svgId: 'sk_m47', label: 'M47 · 25mm · 36×\nbright & loose' },
        { svgId: 'sk_m46', label: 'M46 · 25mm · 36×\nrich & faint, NGC 2438 ring' },
      ],
    },

    {
      id:       'm93',
      navLabel: 'M93',
      name:     'M93 — Puppis Cluster',
      type:     'Open cluster · Puppis · mag 6.0 · ~3,400 ly',
      ease:     3,
      warning:  '⚠ Low in the south — look around 10:30pm when it is highest',
      meta: [
        ['Best dates', 'Feb 1–10 & Feb 24–28'],
        ['Best time',  '9:30–11:30pm (transit ~10:25pm)'],
        ['Direction',  'Due south, ~34° at best'],
        ['Use',        '25mm (36×)'],
        ['Shape',      'Wedge / arrowhead'],
        ['Moon caution','Best on dark nights'],
      ],
      description: 'A compact, bright cluster shaped like a wedge or arrowhead. At 36× a tight group of brighter stars points one way with fainter stars fanning out behind. It is smaller and denser than M47 and looks very different from M46. Low altitude dims it, so pick a night with a clear southern sky.',
      finder:   'Find M47 first. Then go about 9° south (down) and slightly west. A simpler route: find Xi Puppis (mag 3.3), a lone bright star south of M47; M93 is about 1.5° north-west of it. Look in the 25mm for a small, bright, wedge-shaped clump.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m93', label: '25mm · 36×\ncompact wedge of stars' },
      ],
    },

    {
      id:       'm44',
      navLabel: 'M44',
      name:     'M44 — Beehive Cluster',
      type:     'Open cluster · Cancer · mag 3.7 · ~577 ly',
      ease:     5,
      warning:  null,
      meta: [
        ['Best dates', 'Feb 1–28'],
        ['Best time',  '9pm–1am (transit ~11:25pm)'],
        ['Direction',  'High E → nearly overhead (78°)'],
        ['Use',        '25mm (36×) — it is large'],
        ['Size',       'Over 1° — bigger than the field'],
        ['Moon caution','Bright enough for some moonlight'],
      ],
      description: 'One of the closest star clusters, a naked-eye haze in the faint constellation Cancer. It is so big — over 1° across — that the 25mm shows only its heart: several dozen bright stars, white and a few orange, scattered in pairs and triangles. Move the scope around it to explore. In binoculars or the finder it looks like a swarm of bees, which gave it its name. Galileo was the first to see it as stars.',
      finder:   'Find Pollux (Gemini) and Regulus (Leo). M44 lies roughly halfway between them, in a dark area with no bright stars. Look for a faint misty patch with the naked eye from a dark site. Two faint stars, Asellus Borealis and Asellus Australis, sit just north-east and south-east of it.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m44', label: '25mm · 36×\nbright, loose swarm' },
      ],
    },

    {
      id:       'iota_cnc',
      navLabel: 'ι Cnc',
      name:     'ι Cancri — Gold & white double',
      type:     'Double star · Cancer · mag 4.0 + 6.6 · ~350 ly',
      ease:     5,
      warning:  null,
      meta: [
        ['Best dates', 'Feb 1–28'],
        ['Best time',  '9pm–1am (transit ~11:30pm)'],
        ['Direction',  'High E → nearly overhead'],
        ['Use',        '25mm (36×)'],
        ['Separation', '30″ — easy'],
        ['Moon caution','Any phase fine'],
      ],
      description: 'A beautiful, easy pair that is often called a winter Albireo. At 36× a bright golden-yellow star sits next to a fainter white (some see it bluish) companion, 30″ away — clearly split. The colours show best slightly out of focus, or by gently tapping the tube to make the stars wobble. A good target for any phase of the Moon.',
      finder:   'From M44, go about 9° north (up), toward the faint stars of the "head" of Cancer. Iota Cancri is the brightest star in that area (mag 4). Centre it in the 25mm.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_iota_cnc', label: '25mm · 36×\ngold and white, 30″ apart' },
      ],
    },

    {
      id:       'm67',
      navLabel: 'M67',
      name:     'M67 — Ancient Cluster',
      type:     'Open cluster · Cancer · mag 6.1 · ~2,800 ly',
      ease:     4,
      warning:  null,
      meta: [
        ['Best dates', 'Feb 1–10 & Feb 24–28'],
        ['Best time',  '9:30pm–1:30am (transit ~11:35pm)'],
        ['Direction',  'High S, ~69° at best'],
        ['Use',        '25mm (36×)'],
        ['Then try',   '9mm (100×) to resolve more stars'],
        ['Moon caution','Best on dark nights'],
      ],
      description: 'One of the oldest open clusters known — 3 to 5 billion years old, about as old as the Sun. Most clusters break up long before that. At 36× it is a rich, round haze about the size of the full Moon, with many faint stars of similar brightness and a scattering of brighter ones. At 100× it resolves into dozens of stars on a grainy glow. Some of its stars are yellow and orange giants — old stars, unlike the young blue clusters of winter.',
      finder:   'Find Acubens (Alpha Cancri), the faint star at the southern "claw" of Cancer, about 9° south-south-east of M44. M67 is about 1.8° west of Acubens — one or two 25mm fields. Look for a round haze of faint stars.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m67', label: '25mm · 36×\nrich, even haze of faint stars' },
      ],
    },

    {
      id:       'm81',
      navLabel: 'M81/M82',
      name:     'M81 & M82 — Bode\'s & Cigar Galaxies',
      type:     'Galaxies · Ursa Major · mag 6.9 & 8.4 · ~12 million ly',
      ease:     3,
      warning:  '⚠ Needs a dark, moonless sky (Feb 1–10 or Feb 24–28)',
      meta: [
        ['Best dates', 'Feb 1–10 & Feb 24–28'],
        ['Best time',  '10pm–3am (transit ~12:40am)'],
        ['Direction',  'High NNE, ~53° at best'],
        ['Use',        '25mm (36×) — both in one field'],
        ['Separation', '38′ apart'],
        ['Needs',      'Dark sky, averted vision'],
      ],
      description: 'The best pair of galaxies for a small scope, both in one 25mm field. M81 (Bode\'s Galaxy) is a bright oval glow with a brighter star-like centre, its spiral arms too faint to see. Just 38′ to the north, M82 (the Cigar Galaxy) is a long, thin streak seen edge-on, about four times longer than it is wide. On a very dark night M82 looks a little patchy along its length, where dust cuts across it. Light from both left them about 12 million years ago.',
      finder:   'Find the Plough (Big Dipper), high in the north-east. Draw a line from Phecda (bottom left of the bowl) through Dubhe (top right of the bowl) and extend it the same distance again beyond Dubhe. M81 and M82 are there. Sweep slowly with the 25mm — M81 shows first as a fuzzy oval, with M82\'s thin streak above it.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m81', label: '25mm · 36×\nM81 oval glow, M82 thin streak' },
      ],
    },
  ],

  // ── GLOSSARY ───────────────────────────────────────────────────────────────
  glossary: [
    ['Magnitude (mag)',      'Brightness scale — lower is brighter. Sun −26, naked-eye limit ~6, your scope reaches ~12.'],
    ['Opposition',           'When a planet is opposite the Sun in our sky — up all night and near its closest. Jupiter on Feb 11, Mars on Feb 19.'],
    ['Aphelic opposition',   'A Mars opposition when Mars is near the far point of its orbit. Mars looks small (~14″) — like this February.'],
    ['Penumbral eclipse',    'When the Moon passes only through Earth\'s faint outer shadow. It dims a little; it never turns red.'],
    ['Open cluster',         'A loose group of stars born together. Most are young; M67 is unusually old, about the age of the Sun.'],
    ['Galaxy',               'A huge system of billions of stars, far beyond our Milky Way. M81 and M82 are about 12 million light-years away.'],
    ['Edge-on',              'A galaxy seen from the side, so it looks like a thin streak. M82 is the classic example.'],
    ['Double star',          'Two stars that look close together in the sky. Iota Cancri shows a gold and a white star.'],
    ['Greatest elongation',  'When Mercury or Venus is farthest from the Sun in our sky. Mercury reaches it on Feb 3 in the evening sky.'],
    ['Polar cap',            'The white ice cap at a pole of Mars. Its north cap is tilted toward us this opposition.'],
  ],
  scopeLimitNote: 'Your 114mm f/7.9 reflector\'s limits: limiting magnitude ~12 under dark skies · max useful magnification ~230× (100× is the practical ceiling most nights) · 265× more light than the naked eye · resolving power ~1 arcsecond on the best nights · Mars is only ~14″ this opposition, so on most nights the polar cap and one or two dark markings are all you will see · M81 and M82 show as glows, not spirals — their arms need much bigger telescopes or long photographs.',

  // ── CONDITIONS ─────────────────────────────────────────────────────────────
  darkSkyWindow: 'Feb 1–10',

}; // end SKY_DATA
