// ─────────────────────────────────────────────────────────────────────────────
// data-may-2027.js
// Month-specific astronomical data for the Clear Skies PWA engine.
// The engine (app.js) never changes. Drop this file to update the app.
//
// Sources cross-checked for this edition (times IST, site ~32.2°N 76.5°E):
//   Moon phases, planets, events — PyEphem (computed for the site) cross-checked with USNO, NASA eclipse tables, IMO 2027 meteor calendar and NAOJ phenomena
// ─────────────────────────────────────────────────────────────────────────────

window.SKY_DATA = {

  // ── IDENTITY ───────────────────────────────────────────────────────────────
  month:       'May',
  year:        2027,
  hemisphere:  'northern',
  title:       'May Skies',
  titleItalic: 'Skies',
  subtitle:    'Northern Hemisphere · Interactive Guide',

  // ── MONTH CHARACTER ────────────────────────────────────────────────────────
  season:             'spring',
  seasonAccent:       '#8fba6a',     // fresh spring green — Virgo & galaxy season
  coverConstellation: 'virgo',       // Spica and Virgo high in the south in the evening
  starWarmBias:       0.45,          // late spring — Jupiter and Mars low in the west, Arcturus overhead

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
  // New Moon May 6 (4:28pm) · First Qtr May 13 (10:13am) · Full Moon May 20 (4:28pm) · Last Qtr May 28 (7:27pm)
  moonPhases: [
    '🌘','🌘','🌘','🌘','🌑','🌑','🌑','🌒','🌒','🌒',
    '🌒','🌒','🌓','🌔','🌔','🌔','🌔','🌔','🌕','🌕',
    '🌖','🌖','🌖','🌖','🌖','🌖','🌖','🌗','🌘','🌘',
    '🌘',
  ],
  newMoonDay:  6,
  moonEvents: {
    newMoon:  'May 6',
    firstQtr: 'May 13',
    full:     'May 20',
    lastQtr:  'May 28',
  },

  // ── MOON FEATURES ──────────────────────────────────────────────────────────
  moonFeatures: [
    {
      name: 'Posidonius & Mare Serenitatis',
      desc: 'Posidonius is a wide, shallow crater about 95km across on the north-eastern shore of Mare Serenitatis, the round "Sea of Serenity". Its floor was flooded and then cracked, so at 100× you can see low ridges, a smaller crater inside the rim and fine lines (rilles) crossing the floor. While the terminator is nearby, look out onto the grey sea itself for long, low wrinkle ridges that only show when the Sun is low.',
      best: 'Best: May 11–12 · 9mm (100×)',
    },
    {
      name: 'Ptolemaeus, Alphonsus & Arzachel',
      desc: 'A line of three big craters running north to south just west of the Moon\'s centre, best around first quarter. Ptolemaeus (about 150km) is the largest, with a flat, smooth floor that fills with shadow when the Sun is low. Alphonsus (about 110km) has a small central peak and a ridge down its middle. Arzachel (about 95km) is the youngest and sharpest, with terraced walls and a clear central mountain. At 36× they look like a chain of rings; at 100× each one shows its own character.',
      best: 'Best: May 13–14 · 25mm, then 9mm',
    },
    {
      name: 'Clavius & Tycho',
      desc: 'Clavius is one of the largest craters on the near side, over 200km across, in the rugged southern highlands. Inside it is a curved line of smaller craters, getting smaller one after another — a lovely sight at 100× when the terminator is close. Tycho, about 85km across, lies to the north of it: a sharp young crater with a central peak. Near full Moon Tycho becomes the centre of bright rays that stretch across much of the Moon.',
      best: 'Best: May 14–15 · 9mm (100×)',
    },
    {
      name: 'Aristarchus',
      desc: 'A small crater, about 40km across, but the brightest spot on the Moon — it shines out of the dark lava plains of Oceanus Procellarum in the north-west. Beside it is the darker crater Herodotus and, starting near Herodotus, Schröter\'s Valley, a winding channel cut by lava. At 36× Aristarchus is a bright point; at 100× on a steady night look for the valley curling away from it. It stays bright even after the terminator has moved on, so it is easy to find on the nights before full Moon.',
      best: 'Best: May 17–18 · 9mm (100×)',
    },
  ],

  // ── PLANNER ────────────────────────────────────────────────────────────────
  planner: [
    {
      dates:   'May 1–4',
      targets: 'Jupiter, Mars, M51, M101, Izar, M5',
      time:    '8:30pm–2:30am',
      note:    'Moon rises after 2:30am — dark evenings',
      type:    'best',
    },
    {
      dates:   'May 5–10',
      targets: '★ η-Aquariids (5–7, before dawn), Venus & Saturn (8th), M51, M101, M80, M13',
      time:    '8:45pm–4am',
      note:    'New Moon May 6 — darkest skies',
      type:    'best',
    },
    {
      dates:   'May 11–15',
      targets: 'Posidonius, Ptolemaeus chain, Clavius, Moon by Mars (13th), ★ Mars by Regulus (15th)',
      time:    '7:30–11pm',
      note:    'First quarter May 13 — crater detail',
      type:    'normal',
    },
    {
      dates:   'May 16–19',
      targets: 'Moon near Spica (17th), Aristarchus, Mercury appears, Izar, Acrab',
      time:    '7:45–11pm',
      note:    'Bright Moon — craters, doubles, planets',
      type:    'normal',
    },
    {
      dates:   'May 20–24',
      targets: 'Mercury, Jupiter, Mars, Izar, Acrab, M13',
      time:    '7:45–10:30pm',
      note:    'Full Moon May 20 — planets & doubles',
      type:    'warn',
    },
    {
      dates:   'May 25–31',
      targets: '★ Mercury at its best (28th), M51, M101, M5, M13',
      time:    '7:45–11:30pm',
      note:    'Moon rises after 11:30pm',
      type:    'best',
    },
  ],
  plannerFooter: 'Jupiter → W at dusk, sets ~1am mid-month · Mars → high S–SW at dusk, sets ~1:30am · Mercury → low W–NW after sunset, May 18 onwards · M51 & M101 → high N ~10:30–11pm · Izar → nearly overhead ~11:40pm · M5 → S around midnight · Acrab & M80 → S ~1am, lower down · M13 → nearly overhead ~1:30am · Venus & Saturn → low E before dawn',

  // ── PLANETS ────────────────────────────────────────────────────────────────
  planets: [
    {
      name: 'Jupiter',
      ease: 5,
      rows: [
        ['Constellation',     'Cancer → Leo (May 11)'],
        ['Visible',           'Evening, W'],
        ['Sets',              '~1:50am (May 1) → ~midnight (May 31)'],
        ['Brightness',        'mag −2.0 → −1.8'],
        ['At 36× (25mm)',    'Disc + 4 Galilean moons'],
        ['At 100× (9mm)',    'Two dark belts, disc ~38″ → 35″'],
      ],
      note: 'Jupiter is now an early-evening planet. On May 1 it is due south at 7:08pm, about 74° up, just as the sky darkens; by the end of the month it is past its highest before the Sun sets and is sinking in the west during the evening. Look soon after dark, while it is still high and the air is steadier. It moves back from Cancer into Leo on May 11, and its disc shrinks from 38″ to 35″. The four big moons can still eclipse and cover one another this year — watch for one moon fading, or two merging, over a few minutes; predicted times are published by the IMCCE (PHEMU campaign).',
    },
    {
      name: 'Mars',
      ease: 3,
      rows: [
        ['Constellation',     'Leo'],
        ['Visible',           'Evening, high S–SW at dusk'],
        ['Sets',              '~2:20am (May 1) → ~12:50am (May 31)'],
        ['Brightness',        'mag +0.3 → +0.8'],
        ['At 36× (25mm)',    'Small orange disc'],
        ['At 100× (9mm)',    'Disc 8.7″ → 7.1″, little detail'],
      ],
      note: 'Mars keeps fading and shrinking as the Earth pulls away from it: mag +0.3 to +0.8, and only 8.7″ to 7.1″ across. It is high in the south to south-west as the sky darkens and sets after midnight. The disc is now too small for much detail in a 114mm — enjoy its colour instead, and watch it move against the stars of Leo. On May 15 it passes 1.2° from Regulus, Leo\'s brightest star; see the events list.',
    },
    {
      name: 'Mercury',
      ease: 3,
      rows: [
        ['Constellation',     'Taurus → Gemini'],
        ['Visible',           'Dusk, low W–NW, from ~May 18'],
        ['Sets',              '~7:15pm (May 1) → ~9:05pm (May 31)'],
        ['Brightness',        'mag −0.7 (May 15) → +0.8 (May 31)'],
        ['At 36× (25mm)',    'Tiny disc, ~6″ → 9″'],
        ['At 100× (9mm)',    'Phase: 71% (May 15) → 31% lit'],
      ],
      note: 'This is Mercury\'s best evening showing of the year from here. It is lost in the Sun\'s glare early in the month, then climbs into the dusk sky: by May 31 it sets at about 9:05pm, nearly an hour and three-quarters after the Sun. It is 22.9° from the Sun on May 28 (greatest eastern elongation), about 15° up at 7:50pm, at mag +0.5. Look low in the west-north-west 20–40 minutes after sunset. As it swings towards us it grows (6″ to 9″) but thins from a gibbous shape to a fat crescent. Never sweep for it before the Sun has set.',
    },
    {
      name: 'Venus',
      ease: 3,
      rows: [
        ['Constellation',     'Pisces → Aries'],
        ['Visible',           'Dawn, low E'],
        ['Rises',             '~4:30am (May 1) → ~4:15am (May 31)'],
        ['Brightness',        'mag −3.8'],
        ['At 36× (25mm)',    'Small bright disc, ~12″ → 11″'],
        ['At 100× (9mm)',    'Nearly full, 89% → 94% lit'],
      ],
      note: 'Venus is still the brilliant "morning star" but is slowly sinking towards the Sun: its distance from the Sun drops from 27° to 19.5° during May. It rises about 70 minutes before the Sun on May 1 and about an hour before it at the end of the month, so look low in the east around 5am. In the telescope it is a small, nearly full disc. On May 8 it passes just 0.6° from Saturn — see the events list.',
    },
    {
      name: 'Saturn',
      ease: 2,
      rows: [
        ['Constellation',     'Pisces'],
        ['Visible',           'Dawn, low E, from mid-May'],
        ['Rises',             '~4:50am (May 1) → ~3am (May 31)'],
        ['Brightness',        'mag +0.7'],
        ['At 36× (25mm)',    'Small disc with rings'],
        ['At 100× (9mm)',    'Rings tilted ~12.5°, disc ~16″'],
      ],
      note: 'Saturn passed behind the Sun on Apr 7 and returns to the morning sky this month. On May 15 it rises at about 4am, and by May 31 at about 3am, so each week it stands a little higher in the east before dawn. It is still low, so the view wobbles, but the rings are already clear at 36×. We see their southern face, tilted about 12.5° in mid-May and opening a little more each month. Its largest moon, Titan, shows as a faint star nearby at 100×.',
    },
  ],

  // ── EVENTS ─────────────────────────────────────────────────────────────────
  events: [
    {
      type:  'best',
      title: '★ η-Aquariid meteors — mornings of May 5, 6 & 7',
      body:  'This shower comes from dust left by Halley\'s Comet. It peaks on May 6 (around 2:30pm IST, in daylight), so the best nights are the mornings of May 5, 6 and 7, and the New Moon on May 6 means no moonlight at all. The radiant, in Aquarius, rises only at about 2:05am and is about 24° up at 4am, just as astronomical dawn begins (about 4:02am). Watch from about 3 to 4:30am, lying back and looking at a wide patch of sky towards the east. From our latitude expect perhaps 10–20 meteors an hour at best — fewer than the official rate of about 50, which assumes the radiant overhead. These meteors are fast and often leave short glowing trails. Use your eyes, not the telescope.',
    },
    {
      type:  'best',
      title: '★ Mars passes Regulus — evening of May 15',
      body:  'On May 15 Mars passes 1.2° from Regulus, the brightest star in Leo. At about 7:40pm they are high in the sky — about 69° up, a little west of due south — so this is an easy, comfortable sight. With the naked eye compare their colours: orange Mars (mag +0.5) and blue-white Regulus. In the 25mm (36×) the two just fit in the same field. Watch on the nights before and after to see Mars move against the star.',
    },
    {
      type:  'best',
      title: '★ Mercury at its best — greatest elongation May 28',
      body:  'Mercury is 22.9° east of the Sun on May 28 — the best evening showing of the year from here. At 7:50pm (civil dusk) it is about 15° up in the west-north-west at mag +0.5, and it sets at 9:09pm. It is worth a look on any clear evening from about May 18 to Jun 8, and there is no Moon in the evening sky on May 28. In the telescope it shows a tiny disc less than half lit. Heads-up: on the evenings of May 31 and Jun 1 it passes 0.6° and then 0.9° from the star cluster M35.',
    },
    {
      type:  'info',
      title: 'Moon with Mars & Regulus — May 13–14',
      body:  'Around 10pm on May 13 the Moon, just past first quarter, is 3.7° from Mars. Just after midnight (about 12:10am on May 14) it is 2.5° from Regulus. Mars, Regulus and the Moon make a neat group with the naked eye; they are too far apart for one telescope field, so visit each in turn. Watch the Moon slide eastward past them during the evening.',
    },
    {
      type:  'info',
      title: 'Moon near Spica — May 17',
      body:  'At about 9pm on May 17 the bright gibbous Moon (92% lit) is 3.3° from Spica, the brightest star in Virgo. The star is easy to see beside the Moon with the naked eye or binoculars. A nice pairing, but the moonlight washes out faint galaxies that night.',
    },
    {
      type:  'warn',
      title: 'Venus meets Saturn at dawn — May 8 (low)',
      body:  'On the morning of May 8 brilliant Venus (mag −3.8) is only 0.6° from Saturn (mag +0.7). Both are low: about 8° up in the east at 5:05am (civil dawn). You need a clear, flat eastern horizon. Both fit in the same 25mm field, and Saturn\'s rings show even this low down, though the view will wobble. It is also Saturn\'s return: it was behind the Sun in April, and it rises earlier each morning from here on.',
    },
    {
      type:  'info',
      title: 'Milky Way core before dawn — mornings of May 5–14',
      body:  'The bright star clouds around the centre of our galaxy, in Sagittarius, rise in the south-east late in the evening and are higher in the last dark hour before dawn. On the moonless mornings of May 5–14, from a dark site with a clear south-eastern horizon, scan this part of the sky with the naked eye and the 25mm — it is a first look at the summer Milky Way. It pairs well with the η-Aquariid meteors on the mornings of May 5–7.',
    },
  ],

  // ── OBJECTS — ordered west to east ────────────────────────────────────────
  objects: [
    {
      id:       'm51',
      navLabel: 'M51',
      name:     'M51 — Whirlpool Galaxy',
      type:     'Spiral galaxy pair · Canes Venatici · mag 8.4 · ~30 million ly',
      ease:     3,
      warning:  '⚠ Needs a moonless sky — May 1–10 or May 25–31',
      meta: [
        ['Best dates', 'May 1–10 & May 25–31'],
        ['Best time',  '9pm–1am (transit ~10:20pm mid-month)'],
        ['Direction',  'High N, ~75° at best'],
        ['Use',        '25mm, then 9mm'],
        ['Look for',   'Two round glows almost touching'],
        ['Moon caution','Needs a moonless sky'],
      ],
      description: 'A face-on spiral galaxy with a smaller companion galaxy, NGC 5195, at the end of one of its arms. At 36× you see two round glows almost touching, the larger one (M51) with a bright centre and the smaller one just to its north. At 100× both look bigger and M51\'s bright core stands out inside its round halo. The famous spiral arms of photographs need a larger telescope and a very dark sky; in a 114mm the most you will get is a hint that the halo is uneven. Tip: it rides very high this month, so the view is through the least air — wait until it is well up and use averted vision.',
      finder:   'Find Alkaid, the star at the end of the Plough\'s handle. M51 is about 3.5° south-west of Alkaid — two and a half 25mm fields. Sweep slowly with the 25mm from Alkaid; the pair shows as two faint smudges side by side.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m51', label: '9mm · 100×\ntwo cores, faint round halos' },
      ],
    },

    {
      id:       'm101',
      navLabel: 'M101',
      name:     'M101 — Pinwheel Galaxy',
      type:     'Spiral galaxy · Ursa Major · mag 7.9 · ~21 million ly',
      ease:     2,
      warning:  '⚠ Very faint — needs a dark, moonless sky, May 1–10 or May 25–31',
      meta: [
        ['Best dates', 'May 1–10 & May 25–31'],
        ['Best time',  '9:30pm–1am (transit ~10:55pm mid-month)'],
        ['Direction',  'High N, ~68° at best'],
        ['Use',        '25mm (36×)'],
        ['Look for',   'Large, very faint round glow'],
        ['Moon caution','Needs a moonless sky'],
      ],
      description: 'A big face-on spiral, almost as wide as the full Moon in photographs. Its total brightness sounds easy, but the light is spread over such a large area that it is one of the hardest Messier galaxies to see. At 36× look for a faint, round, even glow with a small brighter centre; most of what you notice is the centre. At 100× the glow spreads out and fades into the sky, so the 25mm usually gives the better view. The spiral arms are beyond a 114mm. Tip: it needs a truly dark sky — if you cannot see it, the sky is too bright; try again on a darker night.',
      finder:   'Find Mizar and Alkaid, the last two stars of the Plough\'s handle. M101 makes a triangle with them, on the north side of the handle: about 5.7° from Mizar, almost due east of it. Sweep slowly with the 25mm; the galaxy is a faint, large patch, so move the scope gently to help your eye notice it.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m101', label: '25mm · 36×\nlarge faint glow, small core' },
      ],
    },

    {
      id:       'izar',
      navLabel: 'Izar',
      name:     'Izar — ε Boötis',
      type:     'Double star · Boötes · mag 2.5 + 4.8 · ~240 ly',
      ease:     2,
      warning:  '⚠ Tight pair — needs steady air and 100×',
      meta: [
        ['Best dates', 'May 1–31 (steady nights)'],
        ['Best time',  '10:30pm–1am (transit ~11:40pm mid-month)'],
        ['Direction',  'Nearly overhead, ~85° at best'],
        ['Use',        '9mm (100×)'],
        ['Separation', '2.9″ — tight, needs steady air'],
        ['Moon caution','Any phase fine'],
      ],
      description: 'One of the most beautiful doubles in the sky, but a real test for a 114mm. A bright orange-gold star with a much fainter blue-green companion just 2.9″ away. At 36× it looks like a single orange star. At 100× on a steady night the companion shows as a small coloured point touching the edge of the bright star\'s glow, a little to one side. If the air is unsteady the two blur into one — that is the air, not your telescope. Tip: try when Izar is near the top of the sky, where the air is steadiest, and come back on several nights.',
      finder:   'Find Arcturus, the bright orange star high in the east to south-east in the evening, at the bottom of the kite shape of Boötes. Izar is the bright orange star about 10° (one fist) north-east of Arcturus. Centre it in the 25mm, then switch to the 9mm.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_izar', label: '9mm · 100×\ngold star, tight blue-green companion' },
      ],
    },

    {
      id:       'm5',
      navLabel: 'M5',
      name:     'M5 — Globular in Serpens',
      type:     'Globular cluster · Serpens · mag 5.7 · ~24,500 ly',
      ease:     4,
      warning:  null,
      meta: [
        ['Best dates', 'May 1–12 & May 27–31'],
        ['Best time',  '10:30pm–2am (transit ~12:10am mid-month)'],
        ['Direction',  'South, ~60° at best'],
        ['Use',        '25mm, then 9mm'],
        ['Look for',   'Bright ball with a dense centre'],
        ['Moon caution','Bright enough for some moonlight'],
      ],
      description: 'One of the finest globular clusters in the sky — a ball of hundreds of thousands of very old stars. At 36× it is a bright, round glow with a strongly brighter centre, like a fuzzy star. At 100× it becomes a large ball whose outer parts look grainy, with the faintest stars at the edge just starting to flicker into view on a steady night. A 114mm cannot break the centre into stars — it stays a bright glow. Tip: compare it with M13 later the same night; M5 has a more compact, brighter core.',
      finder:   'Find Unukalhai (Alpha Serpentis), a lone orange star, the brightest in Serpens, about 25° (two and a half fists) south-east of Arcturus. M5 is about 8° south-west of it. Look for the 5th-magnitude star 5 Serpentis: M5 sits just beside it, in the same 25mm field, as a round fuzzy "star".',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m5', label: '9mm · 100×\nbright oval, granular halo' },
      ],
    },

    {
      id:       'beta_sco',
      navLabel: 'Acrab',
      name:     'Acrab (Graffias) — β Scorpii',
      type:     'Double star · Scorpius · mag 2.6 + 4.9 · ~400 ly',
      ease:     5,
      warning:  null,
      meta: [
        ['Best dates', 'May 1–31'],
        ['Best time',  'Midnight–2am (transit ~1am mid-month)'],
        ['Direction',  'South, ~38° at best'],
        ['Use',        '25mm, then 9mm (100×)'],
        ['Separation', '13.6″ — easy'],
        ['Moon caution','Any phase fine'],
      ],
      description: 'An easy, bright double at the head of Scorpius. At 36× it splits at once into a bright blue-white star and a fainter white companion 13.6″ away — a clear gap between them. At 100× the pair is wide apart and crisp; look for a slight difference in colour between the two. The brighter star is itself a very close double that no amateur telescope can split. Because the Moon does not matter for doubles, it is a good target for bright-Moon nights. Tip: Scorpius is lower than the other objects this month, so wait until it is near the south, when it is highest.',
      finder:   'Find Antares, the bright orange-red heart of Scorpius, low in the south-east to south late in the evening. About 9° north-west of Antares is a curved line of three stars running north to south — the scorpion\'s head. Acrab is the northernmost (top) star of the three. Point the 25mm straight at it.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_acrab', label: '9mm · 100×\nbright white pair, clean gap' },
      ],
    },

    {
      id:       'm80',
      navLabel: 'M80',
      name:     'M80 — Globular in Scorpius',
      type:     'Globular cluster · Scorpius · mag 7.3 · ~32,600 ly',
      ease:     3,
      warning:  '⚠ Low in the south — best around 1am, May 1–13 or May 28–31',
      meta: [
        ['Best dates', 'May 1–13 & May 28–31'],
        ['Best time',  'Midnight–2:30am (transit ~1:10am mid-month)'],
        ['Direction',  'South, ~35° at best'],
        ['Use',        '25mm, then 9mm'],
        ['Look for',   'Small, very bright fuzzy ball'],
        ['Moon caution','Best away from moonlight'],
      ],
      description: 'One of the most tightly packed globular clusters in our galaxy. At 36× it looks like a small, bright fuzzy star, easy to pass over. At 100× it becomes a small round ball with a very bright, concentrated centre fading quickly to a soft edge. Even at 100× a 114mm cannot pick out its stars — it stays a smooth glow. Tip: once you have found it, swing across to M5 and M13 on the same night and compare how big and loose they look next to this compact one.',
      finder:   'Find Antares and Acrab (see the Acrab entry). M80 lies almost exactly halfway between them. Aim the 25mm at the midpoint and look for a small round fuzzy spot, brighter in the middle, among faint stars.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m80', label: '9mm · 100×\nsmall bright ball, unresolved' },
      ],
    },

    {
      id:       'm13',
      navLabel: 'M13',
      name:     'M13 — Great Globular in Hercules',
      type:     'Globular cluster · Hercules · mag 5.8 · ~25,000 ly',
      ease:     5,
      warning:  null,
      meta: [
        ['Best dates', 'May 1–12 & May 27–31'],
        ['Best time',  '11pm–3am (transit ~1:30am mid-month)'],
        ['Direction',  'Nearly overhead, ~86° at best'],
        ['Use',        '25mm, then 9mm'],
        ['Look for',   'Large ball, grainy edges'],
        ['Moon caution','Bright enough for some moonlight'],
      ],
      description: 'The best-known globular cluster of the northern sky. At 36× it is an obvious round glow, much larger than M80, with a bright centre. At 100× it fills a good part of the field: the outer halo looks grainy, and on a steady, dark night some of its edge stars sparkle on their own. The dense centre stays a glow in a 114mm — a bigger telescope is needed to break it up. Tip: as it climbs this month it passes almost straight overhead, so look at it when it is highest, even if that means a stiff neck.',
      finder:   'Find the Keystone of Hercules, a lopsided square of four 3rd-magnitude stars between Vega and Arcturus. M13 is on the western side of the Keystone, about a third of the way from Eta Herculis (the north-west corner) to Zeta Herculis (the south-west corner). Sweep with the 25mm along that side; it is a fuzzy ball you can\'t miss.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m13', label: '9mm · 100×\nrich halo, resolved edge stars' },
      ],
    },
  ],

  // ── GLOSSARY ───────────────────────────────────────────────────────────────
  glossary: [
    ['Magnitude (mag)',      'Brightness scale — lower is brighter. Sun −26, naked-eye limit ~6, your scope reaches ~12.'],
    ['Meteor shower',        'Many shooting stars over a few nights, when the Earth passes through dust left by a comet. The η-Aquariids come from Halley\'s Comet.'],
    ['Radiant',              'The point in the sky that a shower\'s meteors seem to fly out from. The higher it is, the more meteors you see.'],
    ['Greatest elongation',  'When Mercury or Venus is furthest from the Sun in our sky, and easiest to see. Mercury reaches it on May 28, 22.9° east of the Sun.'],
    ['Conjunction',          'When two objects pass close together in the sky, like Venus and Saturn on May 8. They only look close; they are far apart in space.'],
    ['Globular cluster',     'A tight ball of hundreds of thousands of very old stars orbiting our galaxy. M5, M80 and M13 are three of them.'],
    ['Galaxy',               'A huge system of billions of stars far beyond our Milky Way. M51 and M101 are tens of millions of light-years away.'],
    ['Surface brightness',   'How bright an object looks per patch of sky. M101 is bright in total but its light is spread out, so it looks very faint.'],
    ['Double star',          'Two stars that look close together in the sky. Izar and Acrab are true pairs that orbit each other.'],
    ['Averted vision',       'Looking slightly to one side of a faint object so its light falls on the more sensitive edge of your eye.'],
    ['Terminator',           'The line between day and night on the Moon. Craters and cliffs near it cast long shadows and show the most detail.'],
  ],
  scopeLimitNote: 'Your 114mm f/7.9 reflector\'s limits: limiting magnitude ~12 under dark skies · max useful magnification ~230× (100× is the practical ceiling most nights) · 265× more light than the naked eye · resolving power ~1 arcsecond on the best nights · Izar\'s 2.9″ pair is close to what 100× can show and needs steady air · Mars is now only 7–9″ across, so expect a small orange disc · M51 and M101 show as soft glows, not spirals · M5 and M13 show grainy edges, but M80 stays a smooth glow.',

  // ── CONDITIONS ─────────────────────────────────────────────────────────────
  darkSkyWindow: 'May 1–10',

}; // end SKY_DATA
