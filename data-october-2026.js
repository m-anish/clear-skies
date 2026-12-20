// ─────────────────────────────────────────────────────────────────────────────
// data-october-2026.js
// Month-specific astronomical data for the Clear Skies PWA engine.
// The engine (app.js) never changes. Drop this file to update the app.
//
// Sources cross-checked for this edition (times IST, site ~32.2°N 76.5°E):
//   Moon phases & apsides — USNO + Skyfield (DE421) + PyEphem
//   Planet events          — NAOJ Celestial Phenomena + Skyfield
//   Meteor showers         — IMO 2026 Meteor Shower Calendar
// ─────────────────────────────────────────────────────────────────────────────

window.SKY_DATA = {

  // ── IDENTITY ───────────────────────────────────────────────────────────────
  month:       'October',
  year:        2026,
  hemisphere:  'northern',
  title:       'October Skies',
  titleItalic: 'Skies',
  subtitle:    'Northern Hemisphere · Interactive Guide',

  // ── MONTH CHARACTER ────────────────────────────────────────────────────────
  season:             'autumn',
  seasonAccent:       '#cc6f3a',   // pumpkin orange — autumn, the Great Square
  coverConstellation: 'pegasus',   // the Great Square of Pegasus high in the south-east
  starWarmBias:       0.42,        // autumn — warmth fading toward winter blue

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
  // Last Qtr Oct 3 (6:55pm) · New Moon Oct 10 (9:20pm) · First Qtr Oct 18 (9:42pm) · Full Moon Oct 26 (9:41am, Hunter's Moon)
  moonPhases: [
    '🌖','🌖','🌗','🌘','🌘','🌘','🌘','🌘','🌑','🌑',
    '🌑','🌒','🌒','🌒','🌒','🌒','🌒','🌓','🌔','🌔',
    '🌔','🌔','🌔','🌔','🌕','🌕','🌖','🌖','🌖','🌖',
    '🌖',
  ],
  newMoonDay:  10,
  moonEvents: {
    lastQtr:  'Oct 3',
    newMoon:  'Oct 10',
    firstQtr: 'Oct 18',
    full:     'Oct 26',
  },

  // ── MOON FEATURES ──────────────────────────────────────────────────────────
  moonFeatures: [
    {
      name: 'Theophilus, Cyrillus & Catharina',
      desc: 'A curving chain of three great craters on the western shore of Mare Nectaris, each about 100km across. Theophilus is the youngest and sharpest, with terraced walls and a cluster of central peaks; Cyrillus is older and softened; Catharina is the most battered of the three. Under a low morning sun the chain reads like a staircase down the terminator. Lovely at 36×, stunning at 100×.',
      best: 'Best: Oct 15–16 · 9mm (100×)',
    },
    {
      name: 'Rupes Recta — the Straight Wall',
      desc: 'A 110km fault line in Mare Nubium where the ground has dropped by a few hundred metres. A day after first quarter the low sun turns it into a thin dark line ruled across the grey plain, as if drawn with a pencil. It sits just east of the small crater Birt. A classic test for a small scope, and a clear one at 100× on a steady night.',
      best: 'Best: Oct 18–19 · 9mm (100×)',
    },
    {
      name: 'Copernicus',
      desc: 'The "Monarch of the Moon" — a 93km crater with tall terraced walls, a group of central mountains and a skirt of bright ejecta spilling over the dark mare around it. When the terminator has just passed it, the walls cast long shadows across the floor and the central peaks catch the first light. A showpiece at both powers.',
      best: 'Best: Oct 19–20 · 9mm (100×)',
    },
    {
      name: 'Sinus Iridum — the Bay of Rainbows',
      desc: 'A smooth half-circle bay on the northern edge of Mare Imbrium, 236km across, rimmed by the Jura Mountains. When the sunrise line sits just to its west, the Jura peaks light up while the bay floor is still dark, making the famous "jewelled handle". A gentle, beautiful view at 36×.',
      best: 'Best: Oct 20–21 · 25mm (36×)',
    },
  ],

  // ── PLANNER ────────────────────────────────────────────────────────────────
  planner: [
    {
      dates:   'Oct 1–4',
      targets: 'Saturn at opposition, M57, Albireo, M27',
      time:    '7:30–10:30pm',
      note:    'Moon rises after 9pm — dark early evenings',
      type:    'normal',
    },
    {
      dates:   'Oct 5–9',
      targets: '★ All deep sky — M15, M2, M52, Double Cluster',
      time:    '8pm–3am',
      note:    'Moonless evenings; minor Draconids Oct 8',
      type:    'best',
    },
    {
      dates:   'Oct 10–13',
      targets: '★ Deep sky + Mars inside the Beehive before dawn',
      time:    '8pm–midnight · 4:30–5:30am',
      note:    'New Moon Oct 10 — darkest skies',
      type:    'best',
    },
    {
      dates:   'Oct 14–17',
      targets: 'Double Cluster, M52, Saturn, young Moon',
      time:    '8:30pm–1am',
      note:    'Crescent Moon sets in early evening',
      type:    'normal',
    },
    {
      dates:   'Oct 18–23',
      targets: 'Moon terminator, Saturn, Orionid meteors',
      time:    '7–10pm · 2–5am',
      note:    'Orionids peak Oct 21; Moon sets ~1:30am',
      type:    'normal',
    },
    {
      dates:   'Oct 24–31',
      targets: 'Moon (full), Saturn, Albireo, bright doubles',
      time:    '7pm–midnight',
      note:    'Full Moon Oct 26 — skip faint deep sky',
      type:    'warn',
    },
  ],
  plannerFooter: 'M57/Albireo/M27 → high W after dusk, set by midnight · M15/M2 → due south 8–9pm · M52 → high N around 10pm · Double Cluster → NE, climbing all night · Saturn → SE at dusk, due south ~11:30pm mid-month · Mars → rises E ~1am · Jupiter → rises E ~2am, ~1am by month end · Orionid radiant → E after midnight',

  // ── PLANETS ────────────────────────────────────────────────────────────────
  planets: [
    {
      name: 'Saturn',
      ease: 5,
      rows: [
        ['Constellation',     'Cetus (on the Pisces border)'],
        ['Visible',           'All night — opposition Oct 4'],
        ['Best placed',       'Due south ~11:30pm (mid-month)'],
        ['Brightness',        'mag +0.3 → +0.5'],
        ['At 36× (25mm)',    'Pale disc with a thin ring line, Titan'],
        ['At 100× (9mm)',    'Rings ~7° open, disc ~19.6″'],
      ],
      note: 'Saturn reaches opposition on Oct 4, rising at sunset and setting at sunrise — the best night of the year to see it. It is as close and as bright as it gets in 2026 (mag +0.3). The rings are still nearly edge-on after the 2025 plane crossing, only about 7° open, so they show as a slim bright ellipse rather than a wide loop, and the Cassini Division is out of reach. Around opposition the rings brighten a little more than the globe (the "opposition surge"). Titan is easy at 36×; Rhea, Dione and Tethys show at 100× on a steady night.',
    },
    {
      name: 'Mars',
      ease: 2,
      rows: [
        ['Constellation',     'Cancer → Leo (late Oct)'],
        ['Visible',           'Pre-dawn, high in the E'],
        ['Rises',             '~1am (Oct 1) → ~12:25am (Oct 31)'],
        ['Brightness',        'mag +1.1 → +0.9'],
        ['At 36× (25mm)',    'Small orange dot'],
        ['At 100× (9mm)',    'Tiny disc ~6″, no markings yet'],
      ],
      note: 'Mars is still far away and small — about 6″, too little for surface detail in a 114mm. The reason to look this month is its passage through the Beehive Cluster (M44) before dawn on Oct 10–13, when it sits right among the cluster\'s stars in the 25mm field. Mars is heading for an opposition on Feb 19, 2027, but this is an "aphelic" opposition, so even then it will only reach ~14″.',
    },
    {
      name: 'Jupiter',
      ease: 3,
      rows: [
        ['Constellation',     'Leo (near Regulus)'],
        ['Visible',           'Pre-dawn, rising E'],
        ['Rises',             '~2:30am (Oct 1) → ~1am (Oct 31)'],
        ['Brightness',        'mag −1.7 → −1.9'],
        ['At 36× (25mm)',    'Bright disc + 4 Galilean moons'],
        ['At 100× (9mm)',    'Two dark belts, disc ~34″'],
      ],
      note: 'Jupiter is a morning object in Leo, about 8° from Regulus, and climbs high in the east by 5am. Even at 36× the four Galilean moons are lined up beside the disc, changing position from night to night. At 100× the two dark equatorial belts are obvious. It will get bigger and rise earlier every month until opposition on Feb 11, 2027 — this is a good time to start following it.',
    },
  ],

  // ── EVENTS ─────────────────────────────────────────────────────────────────
  events: [
    {
      type:  'best',
      title: '★ Saturn at opposition — October 4',
      body:  'Saturn is opposite the Sun on Oct 4 (5:59pm IST). It rises in the east as the Sun sets, stands due south around midnight and sets at dawn, so it is in view all night. This is when it is closest and brightest for the year. The rings are tilted only about 7° toward us, so they look like a thin bright blade through the planet — an unusual sight that will not come round again until the late 2030s. Look for the tiny shadow of the globe on the rings just before and after opposition, and for Titan, a mag 8–9 "star" a few ring-lengths away.',
    },
    {
      type:  'best',
      title: '★ Mars passes through the Beehive — Oct 10–13, before dawn',
      body:  'On the mornings of Oct 10–13 Mars glides through the Beehive Cluster (M44) in Cancer. At about 5am it is roughly 0.9° from the cluster\'s centre on Oct 10, 0.3° on Oct 11, 0.2° on Oct 12 and 0.8° on Oct 13 — so on Oct 11 and 12 the orange planet sits among the cluster\'s stars in a single 25mm field. The sky is moonless (New Moon Oct 10), and the pair is about 50° up in the east before twilight starts. Binoculars show it well too.',
    },
    {
      type:  'info',
      title: 'Orionid meteors — peak morning of Oct 21',
      body:  'The Orionids, debris from Halley\'s Comet, peak around Oct 21 with up to ~20 meteors an hour under a dark sky. They are fast and often leave short trains. The radiant, near Betelgeuse, rises in the east before midnight and is high by 4am. The first-quarter Moon sets around 1:20am on Oct 21 and 2:20am on Oct 22, leaving the best hours before dawn dark on both mornings. Active Oct 2–Nov 7, so a few can be seen any night this month.',
    },
    {
      type:  'info',
      title: 'Venus and Mercury lost in the twilight',
      body:  'Venus is sinking into the evening glow: on Oct 1 it is only ~4° up half an hour after sunset, and it is gone within a week. It passes between us and the Sun (inferior conjunction) on Oct 24 and returns as a brilliant morning star in November. Mercury reaches greatest eastern elongation on Oct 12, but it stays only ~5° up in the evening twilight from our latitude — a poor showing, not worth chasing.',
    },
  ],

  // ── OBJECTS — ordered west to east ────────────────────────────────────────
  objects: [
    {
      id:       'm57',
      navLabel: 'M57',
      name:     'M57 — Ring Nebula',
      type:     'Planetary nebula · Lyra · mag 8.8 · ~2,500 ly',
      ease:     4,
      warning:  '⚠ Sinking in the west — catch it in the first hours after dark',
      meta: [
        ['Best dates', 'Oct 1–17'],
        ['Best time',  '7:30–9:30pm'],
        ['Direction',  'High W, ~50° at 9pm'],
        ['Start with', '25mm (36×)'],
        ['Then try',   '9mm (100×)'],
        ['Needs',      'Dark sky, steady air'],
      ],
      description: 'At 36× the Ring is a tiny, slightly oval smudge that does not focus to a point — easy to miss if you sweep too fast. At 100× it becomes a clear smoke ring: a soft grey oval with a darker centre, brighter along its long sides. The faint central star (mag ~15) is far beyond a 114mm. Use averted vision and the dark centre stands out. In October it is still well placed for the first two hours after dark, then drops into the west.',
      finder:   'Find Vega, the brightest star high in the west after dusk. Just south of Vega is a small parallelogram of four stars — the body of Lyra. The bottom two stars are Sheliak (Beta Lyrae) and Sulafat (Gamma Lyrae), about 2° apart. M57 lies on the line between them, a little closer to Sheliak. Aim the 25mm there, look for a small "out of focus star", then switch to the 9mm.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m57', label: '9mm · 100×\nsmoke ring, darker centre' },
      ],
    },

    {
      id:       'albireo',
      navLabel: 'Albireo',
      name:     'Albireo — β Cygni',
      type:     'Double star · Cygnus · mag 3.1 + 5.1 · ~430 ly',
      ease:     5,
      warning:  null,
      meta: [
        ['Best dates', 'Oct 1–31'],
        ['Best time',  '7:30–10:30pm'],
        ['Direction',  'High W'],
        ['Use',        '25mm (36×)'],
        ['Seeing',     'Any — wide 34″ pair'],
        ['Moon caution','Any phase fine'],
      ],
      description: 'One of the loveliest sights in the sky and perfect for showing friends. At 36× the single star splits cleanly into two: a golden-orange primary and a fainter sapphire-blue companion, 34″ apart. The colour contrast is the whole show — slightly defocusing the image makes the colours even stronger. At 100× the pair sits far apart in the field; low power frames it best. Works in moonlight and even from town.',
      finder:   'Albireo is the foot of the Northern Cross (Cygnus), high in the west after dark. Start from Deneb, the bright star at the top of the cross, and run down the long axis past Sadr (the centre star) to the faint star at the far end — about 20° from Deneb. That is Albireo. It is naked-eye, so just put it in the 25mm.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_albireo', label: '25mm · 36×\ngold + blue, 34″ apart' },
      ],
    },

    {
      id:       'm27',
      navLabel: 'M27',
      name:     'M27 — Dumbbell Nebula',
      type:     'Planetary nebula · Vulpecula · mag 7.4 · ~1,360 ly',
      ease:     4,
      warning:  null,
      meta: [
        ['Best dates', 'Oct 1–17'],
        ['Best time',  '7:30–10pm'],
        ['Direction',  'High W, ~65° at 9pm'],
        ['Start with', '25mm (36×)'],
        ['Then try',   '9mm (100×)'],
        ['Needs',      'Dark sky, averted vision'],
      ],
      description: 'The biggest and brightest planetary nebula in the sky. At 36× it is an obvious grey patch about a quarter of the Moon\'s width. At 100× the "apple core" shape appears — a brighter bar pinched in the middle, with fainter wings filling out the sides on a dark night. No central star shows at 114mm. Still high in the west through the early evening this month.',
      finder:   'From Albireo, drop about 8° south to the small arrow of Sagitta. M27 lies about 3° north of the arrow\'s tip (Gamma Sagittae). Sweep slowly at 36× just north of the tip for a soft, sizeable glow — much larger and easier than M57.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m27', label: '9mm · 100×\napple-core bar + faint wings' },
      ],
    },

    {
      id:       'm15',
      navLabel: 'M15',
      name:     'M15 — Pegasus Globular',
      type:     'Globular cluster · Pegasus · mag 6.2 · ~33,600 ly',
      ease:     4,
      warning:  null,
      meta: [
        ['Best dates', 'Oct 1–17'],
        ['Best time',  '8–11pm (transit ~8:20pm)'],
        ['Direction',  'Due south, ~70° altitude'],
        ['Start with', '25mm (36×)'],
        ['Then try',   '9mm (100×)'],
        ['Needs',      'Dark sky, averted vision for the halo'],
      ],
      description: 'One of the most tightly packed globulars known — its core has collapsed into an almost star-like blaze. At 36× it looks like a fuzzy star with a bright centre. At 100× the very concentrated core is the striking feature, surrounded by a grainy haze that averted vision breaks into a few faint outer stars. A 114mm cannot resolve the core. In October it is high in the south at nightfall — its best placing of the year.',
      finder:   'Find Enif (Epsilon Pegasi), the orange star that marks the nose of Pegasus, west of the Great Square. M15 is about 4° to the north-west of Enif. Extend the line from Theta Pegasi through Enif by about the same distance again and it lands next to M15. At 36× it is a bright fuzzy star that will not focus.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m15', label: '9mm · 100×\nintense core, grainy halo' },
      ],
    },

    {
      id:       'm2',
      navLabel: 'M2',
      name:     'M2 — Aquarius Globular',
      type:     'Globular cluster · Aquarius · mag 6.5 · ~37,500 ly',
      ease:     4,
      warning:  null,
      meta: [
        ['Best dates', 'Oct 1–17'],
        ['Best time',  '8–11pm (transit ~8:20pm)'],
        ['Direction',  'Due south, ~59° altitude'],
        ['Start with', '25mm (36×)'],
        ['Then try',   '9mm (100×)'],
        ['Needs',      'Dark sky'],
      ],
      description: 'A big, bright globular that makes a good pair with M15. At 36× it is a round glow with a bright centre, a little larger than M15. At 100× the halo turns grainy and slightly oval, with a broad bright core rather than M15\'s pinpoint. Its outer stars sit at the edge of what a 114mm can show, so expect texture, not resolved stars. Compare the two clusters on the same night to see how different globulars can look.',
      finder:   'M2 lies about 13° due south of M15, so find M15 first and sweep straight down. Or start from Sadalsuud (Beta Aquarii), the brighter of the two stars that mark the "shoulders" of Aquarius: M2 is about 5° due north of it. At 36× it shows at once as a fuzzy ball with a few field stars around it.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m2', label: '9mm · 100×\nbroad bright core, grainy halo' },
      ],
    },

    {
      id:       'm52',
      navLabel: 'M52',
      name:     'M52 — Cassiopeia Cluster',
      type:     'Open cluster · Cassiopeia · mag 7.3 · ~4,600 ly',
      ease:     4,
      warning:  null,
      meta: [
        ['Best dates', 'Oct 1–17'],
        ['Best time',  '9pm–midnight (transit ~10:15pm)'],
        ['Direction',  'High N, ~60° altitude'],
        ['Start with', '25mm (36×)'],
        ['Then try',   '9mm (100×)'],
        ['Needs',      'Dark sky brings out the faint members'],
      ],
      description: 'A rich, compact cluster in the Milky Way of Cassiopeia. At 36× it is a hazy wedge of faint stars with a few brighter ones sprinkled across it, and a single orange-yellow star (mag ~8) on its south-west edge that marks it at once. At 100× dozens of faint stars resolve against a glow of fainter ones — a lovely "salt on velvet" view. The faint Bubble Nebula nearby is beyond this scope.',
      finder:   'Find the "W" of Cassiopeia high in the north. Take the two stars at the western end of the W — Shedar (Alpha) and Caph (Beta). Extend the line from Shedar through Caph by roughly the same distance again (about 6–7°). M52 is there, a small misty patch in the 25mm with its orange lead star.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m52', label: '9mm · 100×\nrich wedge, orange edge star' },
      ],
    },

    {
      id:       'double_cluster',
      navLabel: 'Dbl Clst',
      name:     'NGC 869 & 884 — Double Cluster',
      type:     'Pair of open clusters · Perseus · mag 3.7 & 3.8 · ~7,500 ly',
      ease:     5,
      warning:  null,
      meta: [
        ['Best dates', 'Oct 1–31'],
        ['Best time',  '9pm onwards (climbing NE)'],
        ['Direction',  'NE, ~40° at 9pm, high N after midnight'],
        ['Use',        '25mm (36×)'],
        ['Seeing',     'Any'],
        ['Moon caution','Fine except near full Moon'],
      ],
      description: 'Two bright open clusters side by side, both fitting in the 25mm field at once — one of the finest low-power sights in the northern sky. NGC 869 (west) is slightly richer and more concentrated; NGC 884 (east) is looser and holds several orange-red giant stars that stand out against the blue-white majority. At 100× you can only take in one cluster at a time, so stay at 36×. Naked-eye on a dark night as a brighter knot in the Milky Way.',
      finder:   'Look between Cassiopeia and Perseus. From Ruchbah (Delta Cassiopeiae), the star at the lower-left bend of the W, go about halfway toward Mirfak (Alpha Persei), slightly north of the line. On a dark night you will see a small hazy patch there with the naked eye. Put the 25mm on it and both clusters appear together.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_double_cluster', label: '25mm · 36×\ntwo clusters, orange giants in 884' },
      ],
    },
  ],

  // ── GLOSSARY ───────────────────────────────────────────────────────────────
  glossary: [
    ['Magnitude (mag)',      'Brightness scale — lower is brighter. Sun −26, naked-eye limit ~6, your scope reaches ~12.'],
    ['Opposition',           'When a planet is opposite the Sun in our sky: it rises at sunset, is up all night and is at its brightest. Saturn reaches opposition on Oct 4.'],
    ['Ring tilt',            'How far Saturn\'s rings are angled toward us. In 2026 they are only ~7° open, so they look like a thin blade rather than a wide loop.'],
    ['Globular cluster',     'A tight ball of 100,000+ very old stars. M15 and M2 are the October pair — both high in the south at nightfall.'],
    ['Open cluster',         'A loose group of young stars born together. M52 and the Double Cluster are rich October examples.'],
    ['Planetary nebula',     'A glowing shell of gas thrown off by a dying star. M57 (the Ring) and M27 (the Dumbbell) are the two easiest.'],
    ['Double star',          'Two stars that look like one to the eye but split in a telescope. Albireo is the classic gold-and-blue pair.'],
    ['Radiant',              'The point a meteor shower seems to come from. The Orionid radiant lies near Betelgeuse and rises before midnight.'],
    ['Inferior conjunction', 'When Venus or Mercury passes between Earth and the Sun and disappears from view. Venus does this on Oct 24.'],
    ['Terminator',           'The line between day and night on the Moon. Craters near it show long shadows and the most relief.'],
    ['Averted vision',       'Looking slightly to one side of a faint object to use the eye\'s more sensitive rod cells. Essential for nebulae and globular halos.'],
  ],
  scopeLimitNote: 'Your 114mm f/7.9 reflector\'s limits: limiting magnitude ~12 under dark skies · max useful magnification ~230× (100× is the practical ceiling most nights) · 265× more light than the naked eye · resolving power ~1 arcsecond on the best nights · M15 and M2 show grainy halos but need 150mm+ to resolve into stars · Saturn\'s nearly edge-on rings hide the Cassini Division this year.',

  // ── CONDITIONS ─────────────────────────────────────────────────────────────
  darkSkyWindow: 'Oct 4–15',

}; // end SKY_DATA
