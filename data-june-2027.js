// ─────────────────────────────────────────────────────────────────────────────
// data-june-2027.js
// Month-specific astronomical data for the Clear Skies PWA engine.
// The engine (app.js) never changes. Drop this file to update the app.
//
// Sources cross-checked for this edition (times IST, site ~32.2°N 76.5°E):
//   Moon phases, planets, events — PyEphem (computed for the site) cross-checked with USNO, NASA eclipse tables, IMO 2027 meteor calendar and NAOJ phenomena
// ─────────────────────────────────────────────────────────────────────────────

window.SKY_DATA = {

  // ── IDENTITY ───────────────────────────────────────────────────────────────
  month:       'June',
  year:        2027,
  hemisphere:  'northern',
  title:       'June Skies',
  titleItalic: 'Skies',
  subtitle:    'Northern Hemisphere · Interactive Guide',

  // ── MONTH CHARACTER ────────────────────────────────────────────────────────
  season:             'summer',
  seasonAccent:       '#5ab89a',     // teal-green — Milky Way season, Scorpius low south
  coverConstellation: 'scorpius',    // Scorpius low in the south around midnight
  starWarmBias:       0.55,          // full summer warmth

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
  // New Moon Jun 5 (1:10am) · First Qtr Jun 11 (4:26pm) · Full Moon Jun 19 (6:14am) · Last Qtr Jun 27 (10:24am)
  moonPhases: [
    '🌘','🌘','🌘','🌑','🌑','🌒','🌒','🌒','🌒','🌒',
    '🌓','🌔','🌔','🌔','🌔','🌔','🌔','🌕','🌕','🌖',
    '🌖','🌖','🌖','🌖','🌖','🌖','🌗','🌘','🌘','🌘',
  ],
  newMoonDay:  5,
  moonEvents: {
    newMoon:  'Jun 5',
    firstQtr: 'Jun 11',
    full:     'Jun 19',
    lastQtr:  'Jun 27',
  },

  // ── MOON FEATURES ──────────────────────────────────────────────────────────
  moonFeatures: [
    {
      name: 'Theophilus, Cyrillus & Catharina',
      desc: 'A chain of three big craters on the north-west shore of Mare Nectaris, each about 100km across. Theophilus, the northern one, is the youngest and sharpest: high terraced walls and a group of central mountains that catch the sunlight while its floor is still in shadow. Cyrillus and Catharina, running south from it, are older and more worn down. At 36× the three look like a staircase stepping down the terminator; at 100× look for the peaks in the middle of Theophilus.',
      best: 'Best: Jun 9–10 · 25mm, then 9mm',
    },
    {
      name: 'Ptolemaeus, Alphonsus & Arzachel',
      desc: 'Another line of three craters, this time running north–south down the middle of the Moon. Ptolemaeus, the northern one, is about 150km across with a flat, smooth, lava-filled floor and no central peak. Alphonsus, next in line, has a small central peak and a ridge across its floor. Arzachel, the smallest at about 100km, is the sharpest, with terraced walls and a clear central peak. Around first quarter, with the Sun low over them, the three look very different from one another — a good lesson in how craters age.',
      best: 'Best: Jun 12–13 · 9mm (100×)',
    },
    {
      name: 'Clavius',
      desc: 'One of the largest craters on the near side, about 225km across, in the rough southern highlands. It is so big that its walls curve with the Moon\'s surface. Inside it, look for a curved line of smaller craters that get smaller one after another across the floor — at 100× you can usually count four or five. When the terminator crosses it, its floor fills with shadow and the inner craters pop out one by one.',
      best: 'Best: Jun 12–13 · 9mm (100×)',
    },
    {
      name: 'Aristarchus',
      desc: 'A small crater, only about 40km across, but the brightest spot on the whole Moon. It sits alone in the dark lava plain of Oceanus Procellarum, near the western edge. Its walls and floor are so bright that it stands out even at 36×, and it can be picked out even when it is not near the terminator. At 100× look just beside it for Schröter\'s Valley, a winding channel cut by ancient lava. On Jun 17 it shares the evening with the Moon\'s close pass by Antares.',
      best: 'Best: Jun 16–17 · 25mm, then 9mm',
    },
  ],

  // ── PLANNER ────────────────────────────────────────────────────────────────
  planner: [
    {
      dates:   'Jun 1–5',
      targets: 'Mercury by M35 (1st), ★ Milky Way core, M6, M7, M23, M4, M10, M12',
      time:    '7:50pm–3:30am',
      note:    'New Moon Jun 5 — darkest skies',
      type:    'best',
    },
    {
      dates:   'Jun 6–10',
      targets: 'Moon by M44 (8th) & Jupiter (9th), Theophilus (9th–10th), then M4, M10, M12, M23',
      time:    '8pm–3:30am',
      note:    'Crescent Moon sets 9:20pm–midnight',
      type:    'best',
    },
    {
      dates:   'Jun 11–15',
      targets: 'Ptolemaeus chain, Clavius, Rasalgethi, Jupiter, Mars',
      time:    '8–11pm',
      note:    'First quarter Jun 11 — crater detail',
      type:    'normal',
    },
    {
      dates:   'Jun 16–20',
      targets: 'Moon by Antares (17th), Aristarchus, Rasalgethi, Saturn before dawn',
      time:    '8–11pm · 4–5am',
      note:    'Full Moon Jun 19 — doubles & planets',
      type:    'warn',
    },
    {
      dates:   'Jun 21–26',
      targets: 'Solstice (21st), Jupiter, Mars, Rasalgethi, M4, Saturn at dawn',
      time:    '8–10pm · 4–5am',
      note:    'Moon rises 9:30pm–midnight',
      type:    'normal',
    },
    {
      dates:   'Jun 27–30',
      targets: '★ Milky Way core, M6, M7, M23, M4, M10, M12',
      time:    '9:15pm–midnight',
      note:    'Moon rises after midnight',
      type:    'best',
    },
  ],
  plannerFooter: 'Jupiter → W at dusk, sets ~midnight (Jun 1) → ~10:15pm (Jun 30) · Mars → SW–W at dusk, sets ~12:45am → ~11:30pm · Mercury → low WNW at dusk, Jun 1–7 · M4 → low due S ~11:15pm mid-month · M12 & M10 → S ~11:35–11:45pm · Rasalgethi → high S around midnight · M6 & M7 → very low S ~12:30–12:45am · M23 → S ~12:45am · Saturn → E before dawn, rises ~2am mid-month · Venus → very low ENE before sunrise',

  // ── PLANETS ────────────────────────────────────────────────────────────────
  planets: [
    {
      name: 'Jupiter',
      ease: 4,
      rows: [
        ['Constellation',     'Leo'],
        ['Visible',           'Evening, W after dusk'],
        ['Sets',              '~midnight (Jun 1) → ~10:15pm (Jun 30)'],
        ['Brightness',        'mag −1.8 → −1.6'],
        ['At 36× (25mm)',    'Disc + 4 Galilean moons'],
        ['At 100× (9mm)',    'Two dark belts, disc ~35″ → 33″'],
      ],
      note: 'Jupiter is now an evening planet on its way towards the Sun (conjunction in August). It crosses the meridian in daylight, so by the time the sky darkens it is already in the west and sinking. Look as early as you can, from about 8pm: it sets around midnight on Jun 1 but by about 10:15pm on Jun 30, and the lower it gets the more the air blurs it. Its disc shrinks a little, from 34.9″ to 32.6″, as it draws away from us (5.6 to 6.0 AU). The thin crescent Moon passes 3.4° from it on the evening of Jun 9.',
    },
    {
      name: 'Mars',
      ease: 2,
      rows: [
        ['Constellation',     'Leo'],
        ['Visible',           'Evening, SW → W'],
        ['Sets',              '~12:45am (Jun 1) → ~11:30pm (Jun 30)'],
        ['Brightness',        'mag +0.8 → +1.1'],
        ['At 36× (25mm)',    'Small orange dot'],
        ['At 100× (9mm)',    'Tiny disc, 7.0″ → 6.0″'],
      ],
      note: 'Four months after its February opposition, Mars is far away (1.3 to 1.6 AU) and has faded to about the brightness of an ordinary bright star. It is easy to find by its steady orange colour, in the south-west at dusk early in the month and lower in the west by the end. It is moving east through Leo and reaches Virgo in July. At 6–7″ the disc is too small to show surface markings in a 114mm — at 100× it is a tiny orange ball, often with a slightly lopsided (gibbous) look.',
    },
    {
      name: 'Saturn',
      ease: 3,
      rows: [
        ['Constellation',     'Pisces'],
        ['Visible',           'Before dawn, E'],
        ['Rises',             '~3am (Jun 1) → ~1:10am (Jun 30)'],
        ['Brightness',        'mag +0.7 → +0.6'],
        ['At 36× (25mm)',    'Ringed disc, Titan nearby'],
        ['At 100× (9mm)',    'Rings ~14° open, disc ~17″'],
      ],
      note: 'Saturn is back in the morning sky after passing behind the Sun in April. It rises around 3am on Jun 1, 2am in mid-month and just after 1am by Jun 30, so the best time is the hour before dawn (sky gets bright from about 3:40am; sunrise ~5:20am), when it has climbed higher in the east. The rings are opening up again: tilted 13.7° towards us in mid-June, compared with 12.5° in mid-May, so they are clear even at 36×. On a very steady morning, try 100× for the Cassini Division at the ends of the rings.',
    },
    {
      name: 'Mercury',
      ease: 2,
      rows: [
        ['Constellation',     'Gemini'],
        ['Visible',           'Dusk, low WNW, Jun 1–7'],
        ['Sets',              '~9:05pm (Jun 1), earlier each night'],
        ['Brightness',        'mag +0.9 (Jun 1), fading fast'],
        ['At 36× (25mm)',    'Tiny disc, ~9″'],
        ['At 100× (9mm)',    'Thin phase, ~29% lit (Jun 1)'],
      ],
      note: 'Mercury is finishing its best evening showing of the year (greatest elongation was May 28). On Jun 1 it is about 14° up at civil dusk (7:53pm), sets around 9:05pm, and is 0.9° from the star cluster M35 (0.6° the evening before). After that it fades quickly and drops towards the Sun: it stops on Jun 10 and passes between us and the Sun on Jun 23. Catch it in the first week, low in the west-north-west 20–40 minutes after sunset, from a spot with a clear, flat horizon. In the telescope it shows a small crescent-like phase.',
    },
    {
      name: 'Venus',
      ease: 1,
      rows: [
        ['Constellation',     'Aries → Taurus'],
        ['Visible',           'Dawn, very low ENE'],
        ['Rises',             '~4:15am (Jun 1) → ~4:30am (Jun 30)'],
        ['Brightness',        'mag −3.8'],
        ['At 36× (25mm)',    'Small bright disc, ~10″'],
        ['At 100× (9mm)',    'Nearly full, 94% → 98% lit'],
      ],
      note: 'Venus is sinking towards the Sun (superior conjunction in August) and is now very hard to see. It rises only about an hour before the Sun on Jun 1 (sunrise ~5:18am) and only about 50 minutes before it by Jun 30, so it never gets far above the horizon before the sky is bright. Try early in the month around 4:50am, very low in the east-north-east, with a clear, flat horizon. ⚠ Stop as soon as the Sun is near rising — never point the telescope near the Sun.',
    },
  ],

  // ── EVENTS ─────────────────────────────────────────────────────────────────
  events: [
    {
      type:  'best',
      title: '★ Milky Way core — Jun 1–10 & Jun 27–30',
      body:  'June is when the bright heart of our galaxy, in Sagittarius and the tail of Scorpius, is due south in the middle of the night. From here it stays low — the rich star clouds around M6 and M7 never climb much above 25° — so you need a dark site and a clear southern horizon. Jun 1–5 are dark all night (the Moon rises after about 3am); on Jun 6–10 wait until the crescent Moon sets, between 9:20pm and midnight. The core region is due south around 1:30am early in the month and 12:30am mid-month. On Jun 27–30 it is due south around 11:30pm, with full darkness from about 9:15pm until moonrise (12:20am on Jun 27 to 2:10am on Jun 30). Use your eyes and binoculars first, then sweep the 25mm along the band.',
    },
    {
      type:  'best',
      title: '★ Moon passes Antares — evening Jun 17',
      body:  'Around 8:10pm IST on Jun 17 the nearly full Moon (97–98% lit) is just 0.9° from Antares, the red heart of Scorpius (closest, about 0.4°, was around moonrise). The pair are low in the south-east at that hour (the Moon rose at 6:22pm), climbing higher as the evening goes on, while the Moon slowly drifts away eastward. In the 25mm both just fit in one field. The Moon\'s glare is strong, so Antares looks paler than usual; binoculars show the pair well. M4, right next to Antares, is lost in the moonlight this night.',
    },
    {
      type:  'info',
      title: 'Mercury beside M35 — dusk Jun 1',
      body:  'On the evening of Jun 1 Mercury (mag +0.9) sits just 0.9° from the open cluster M35 in Gemini — both fit in the 25mm field. (On May 31 it is even closer, 0.6°.) They are low: Mercury is about 14° up in the west-north-west at civil dusk (7:53pm) and sets around 9:05pm. The cluster is faint against the twilight, so use binoculars to find Mercury first, then the telescope, and look between about 7:55 and 8:20pm. You need a clear, flat western horizon. This is Mercury\'s last good evening of its best showing of the year.',
    },
    {
      type:  'info',
      title: 'Crescent Moon with the Beehive and Jupiter — Jun 8 & 9',
      body:  'At 8pm on Jun 8 the thin crescent Moon (20% lit) is 2.2° from the Beehive Cluster (M44), low in the west after sunset — too wide for one telescope field but lovely in binoculars. The next evening, Jun 9, the slightly thicker crescent (30% lit) is 3.4° from Jupiter. Look between about 8 and 9pm; the Moon sets at 10:55pm on Jun 8 and 11:31pm on Jun 9. Watch for earthshine — the faint grey glow on the dark part of the Moon.',
    },
    {
      type:  'info',
      title: 'Saturn\'s rings opening — all month, before dawn',
      body:  'Saturn returns to the dawn sky this month, rising around 3am on Jun 1 and just after 1am by Jun 30. Its rings are tilting further towards us each month: 12.5° in mid-May, 13.7° in mid-June and 14.3° by mid-July. Only two years ago, in 2025, they were edge-on and nearly invisible. Look in the east in the hour before dawn; the rings show clearly at 36×, and Titan, Saturn\'s largest moon, is the bright "star" close by.',
    },
    {
      type:  'info',
      title: 'June solstice — Jun 21, 7:40pm IST',
      body:  'The Sun reaches its farthest point north at 7:40pm IST on Jun 21 — just after sunset here. This is the longest day and the shortest night: full astronomical darkness lasts only from about 9:14pm to 3:37am that night, under six and a half hours. Oddly, the latest sunsets (about 7:34pm) come around the end of June, not on the solstice itself. What darkness there is belongs to Scorpius, Hercules and the summer Milky Way.',
    },
    {
      type:  'warn',
      title: 'June Bootids — Jun 22 (usually weak)',
      body:  'A minor shower that peaks around Jun 22. In most years it gives almost nothing — a few meteors an hour at best — but it has produced rare surprise outbursts. This year the waning gibbous Moon (89% lit) rises at about 10pm, so only the early evening is dark. If you are out anyway, glance up now and then; do not stay up specially for it.',
    },
  ],

  // ── OBJECTS — ordered west to east ────────────────────────────────────────
  objects: [
    {
      id:       'm4',
      navLabel: 'M4',
      name:     'M4 — Globular Cluster',
      type:     'Globular cluster · Scorpius · mag 5.6 · ~7,200 ly',
      ease:     4,
      warning:  null,
      meta: [
        ['Best dates', 'Jun 1–10 & Jun 26–30'],
        ['Best time',  '10pm–12:30am (transit ~11:15pm mid-month)'],
        ['Direction',  'Due south, ~31° at best'],
        ['Use',        '25mm, then 9mm (100×)'],
        ['Look for',   'Loose glow, bar of stars'],
        ['Moon caution','Skip Jun 16–19 — Moon near Antares'],
      ],
      description: 'One of the nearest globular clusters to us, which is why it looks so loose. At 36× it is a large, round, soft glow — bigger but fainter-looking than most globulars, with no bright core. At 100× it starts to break up: on a dark, steady night the brightest stars around its edge show as separate points of light, and a short line of brighter stars (the "bar") runs across the middle. A 114mm cannot resolve it all the way into the centre, but it shows more single stars than any other globular this month. Tip: it is only about 31° up, so look within an hour of transit when it is highest and the air above it is thinnest.',
      finder:   'Find Antares, the bright red-orange star low in the south — the heart of Scorpius. M4 is just 1.3° west of it, with the fainter star Sigma Scorpii about 1° to its north-north-west. Put Antares at the eastern edge of the 25mm field and M4 appears near the opposite edge as a round, faint glow.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m4', label: '9mm · 100×\nloose glow, bar of stars across centre' },
      ],
    },

    {
      id:       'm12',
      navLabel: 'M12',
      name:     'M12 — Globular Cluster',
      type:     'Globular cluster · Ophiuchus · mag 6.7 · ~16,000 ly',
      ease:     3,
      warning:  null,
      meta: [
        ['Best dates', 'Jun 1–10 & Jun 26–30'],
        ['Best time',  '10:30pm–1:30am (transit ~11:35pm mid-month)'],
        ['Direction',  'South, ~56° at best'],
        ['Use',        '25mm, then 9mm (100×)'],
        ['Look for',   'Round glow, loose middle'],
        ['Moon caution','Needs a dark sky'],
      ],
      description: 'The western one of two similar globular clusters in the middle of Ophiuchus. At 36× it is a round, soft glow with only a slightly brighter centre — it is a fairly loose globular. At 100× the edges look grainy, and on a dark, steady night a few of the brightest stars twinkle out of the haze with averted vision. A 114mm cannot resolve it into stars all the way across. Tip: look at M12 and M10 one after the other — they are only about 3° apart — and compare them: M12 looks looser and more even, M10 has a brighter, tighter middle.',
      finder:   'Find Yed Prior and Yed Posterior (Delta and Epsilon Ophiuchi), a pair of 3rd-magnitude stars about 1.5° apart, roughly 23° north of Antares (a little over two fists). M12 is about 8.5° east of Yed Prior, a little to the north, with no bright star beside it. An easier way is to find M10 first (see next object) and then move about 3.3° north-west. Look for a faint round glow that will not focus to a point.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m12', label: '9mm · 100×\nloose round glow, grainy edges' },
      ],
    },

    {
      id:       'm10',
      navLabel: 'M10',
      name:     'M10 — Globular Cluster',
      type:     'Globular cluster · Ophiuchus · mag 6.6 · ~14,300 ly',
      ease:     3,
      warning:  null,
      meta: [
        ['Best dates', 'Jun 1–10 & Jun 26–30'],
        ['Best time',  '10:30pm–1:30am (transit ~11:45pm mid-month)'],
        ['Direction',  'South, ~54° at best'],
        ['Use',        '25mm, then 9mm (100×)'],
        ['Look for',   'Round glow, bright middle'],
        ['Moon caution','Needs a dark sky'],
      ],
      description: 'The eastern partner of M12, slightly brighter and more compact. At 36× it is a round glow that gets clearly brighter towards the middle — more like a fuzzy star than M12\'s even haze. At 100× the centre looks bright and tight and the outer halo grainy, with a few stars sparkling at the edge on the best nights. A 114mm cannot split the middle into single stars; what you see is the combined glow of many thousands of them. Tip: give your eyes 20 minutes in the dark and use averted vision — the halo seems to grow when you look just to one side.',
      finder:   'From Yed Prior (Delta Ophiuchi), go about 11° due east — a fist at arm\'s length. On the way you meet 30 Ophiuchi, a lone orange 5th-magnitude star; M10 is about 1.8° east of it, a little over one 25mm field. It shows as a small round glow. From M10, M12 is about 3.3° to the north-west.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m10', label: '9mm · 100×\ncompact core, granular halo' },
      ],
    },

    {
      id:       'alpha_her',
      navLabel: 'Rasalgethi',
      name:     'Rasalgethi — α Herculis',
      type:     'Double star · Hercules · mag ~3.5 + 5.4 · ~360 ly',
      ease:     4,
      warning:  null,
      meta: [
        ['Best dates', 'Jun 1–30'],
        ['Best time',  '10:30pm–2am (transit ~midnight mid-month)'],
        ['Direction',  'High S, ~72° at best'],
        ['Use',        '9mm (100×)'],
        ['Look for',   'Orange + greenish pair, 4.7″'],
        ['Moon caution','Any phase fine'],
      ],
      description: 'A lovely colour-contrast double, and good for the bright-Moon nights of mid-month. The main star is a huge red giant whose brightness changes slowly and irregularly. At 36× it looks like a single orange star, perhaps with a hint of something beside it. At 100× on a steady night the pair splits, 4.7″ apart: the bright one deep orange, the much fainter companion close beside it looking bluish-green — partly a trick of the eye next to the orange star. If they blur together, the air is unsteady; wait for a calm moment, or try again when it is highest around midnight.',
      finder:   'Find Rasalhague (Alpha Ophiuchi), a lone 2nd-magnitude white star high in the south-east in the late evening, in the big empty area between Vega and Antares. Rasalgethi is the slightly fainter orange star about 5° west of it, a little to the north — about three fingers at arm\'s length. Centre it in the 25mm, then switch to the 9mm.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_rasalgethi', label: '9mm · 100×\norange star, greenish companion' },
      ],
    },

    {
      id:       'm6',
      navLabel: 'M6',
      name:     'M6 — Butterfly Cluster',
      type:     'Open cluster · Scorpius · mag 4.2 · ~1,600 ly',
      ease:     3,
      warning:  '⚠ Never more than ~26° up — look near transit (~1:25am Jun 1, ~11:30pm Jun 30)',
      meta: [
        ['Best dates', 'Jun 1–10 & Jun 27–30'],
        ['Best time',  '12–1am (transit ~12:30am mid-month)'],
        ['Direction',  'Low S, ~26° at best'],
        ['Use',        '25mm (36×)'],
        ['Look for',   'Butterfly shape, one orange star'],
        ['Moon caution','Needs a dark, moonless sky'],
      ],
      description: 'A bright open cluster above the tail of Scorpius, named for its shape. At 36× about 50 stars fill roughly a third of the field, arranged like a butterfly with its wings spread — two loose wings of stars either side of a thinner body. The brightest star, on the edge of one wing, is a clear orange (BM Scorpii), standing out among the blue-white members. At 100× the field is too narrow to show the shape, so stay with the 25mm. Because it is low, its stars look dimmer and twinkle more than they would higher up. Tip: on a dark night, sweep slowly between M6 and M7 — the Milky Way behind them is packed with stars.',
      finder:   'From Antares, follow the curving tail of Scorpius down and round to its tip, the Stinger: Shaula and Lesath, a close pair of bright stars low in the south. M6 is about 5° north of Shaula. M7, larger and brighter, is about 4° south-east of M6. From a dark site both show to the naked eye as small hazy patches above the Stinger.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m6', label: '25mm · 36×\nbutterfly of stars, one orange' },
      ],
    },

    {
      id:       'm7',
      navLabel: 'M7',
      name:     'M7 — Ptolemy\'s Cluster',
      type:     'Open cluster · Scorpius · mag 3.3 · ~980 ly',
      ease:     2,
      warning:  '⚠ Never more than ~23° up — needs a clear, flat southern horizon; look near transit (~1:40am Jun 1, ~11:45pm Jun 30)',
      meta: [
        ['Best dates', 'Jun 1–10 & Jun 27–30'],
        ['Best time',  '12:15–1:15am (transit ~12:45am mid-month)'],
        ['Direction',  'Low S, ~23° at best'],
        ['Use',        '25mm (36×)'],
        ['Look for',   'Big scatter of bright stars'],
        ['Moon caution','Bright, but low — avoid moonlight'],
      ],
      description: 'A big, bright open cluster recorded by the Greek astronomer Ptolemy nearly 1,900 years ago. To the naked eye, from a dark site, it is a hazy patch above the Scorpion\'s Stinger. At 36× it nearly fills the 25mm field: a few dozen bright stars scattered loosely across it, many in rough lines and pairs, with the rich star clouds of the Milky Way behind. At 100× you see only a small part of it at once, so stay with the 25mm. From here it never gets more than about 23° up, so haze and town glow near the horizon dim it — trees or buildings to the south will hide it completely. Tip: it is close enough to us that binoculars show it beautifully.',
      finder:   'Find Shaula and Lesath, the bright close pair at the tip of the Scorpion\'s tail, low in the south. M7 is about 5° north-east of Shaula. Its brightest stars show in the finder; in the 25mm it fills the field. M6 is about 4° to its north-west.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m7', label: '25mm · 36×\nlarge scatter of bright stars' },
      ],
    },

    {
      id:       'm23',
      navLabel: 'M23',
      name:     'M23 — Cluster in Sagittarius',
      type:     'Open cluster · Sagittarius · mag 5.5 · ~2,100 ly',
      ease:     3,
      warning:  '⚠ Needs a moonless sky — Jun 1–10 or Jun 27–30',
      meta: [
        ['Best dates', 'Jun 1–10 & Jun 27–30'],
        ['Best time',  '11pm–2:30am (transit ~12:45am mid-month)'],
        ['Direction',  'South, ~39° at best'],
        ['Use',        '25mm (36×)'],
        ['Look for',   'Many faint stars in curving lines'],
        ['Moon caution','Needs a moonless sky'],
      ],
      description: 'A rich open cluster in the Milky Way, north-west of the Teapot of Sagittarius. At 36× it fills about a third of the field with dozens of faint stars of fairly even brightness, many lying in curving chains and short lines, like scattered beads. At 100× more faint stars appear but the overall shape is lost, so the 25mm gives the best view. The cluster sits on a busy star field, so its edges blend into the background — part of the fun is deciding where M23 ends. Tip: it is higher than M6 and M7, so it looks crisper — a good one to finish on.',
      finder:   'Find the Teapot of Sagittarius, low in the south-east to south after midnight. From Kaus Borealis, the star at the top of the lid, go about 5.5° north-west to Mu Sagittarii, a 4th-magnitude star. M23 is about 4.5° west-north-west of Mu — about three 25mm fields. Sweep slowly for a grainy patch of faint stars.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m23', label: '25mm · 36×\nrich field of faint stars in chains' },
      ],
    },
  ],

  // ── GLOSSARY ───────────────────────────────────────────────────────────────
  glossary: [
    ['Magnitude (mag)',      'Brightness scale — lower is brighter. Sun −26, naked-eye limit ~6, your scope reaches ~12.'],
    ['Globular cluster',     'A tight ball of hundreds of thousands of old stars. M4, M10 and M12 are this month\'s examples; M4 is one of the nearest to us.'],
    ['Open cluster',         'A loose group of young stars born together from one cloud. M6, M7 and M23 all lie in the summer Milky Way.'],
    ['Double star',          'Two stars that look close together in the sky. Rasalgethi is a true pair, 4.7″ apart — split it at 100×.'],
    ['Milky Way core',       'The crowded centre of our galaxy, towards Sagittarius and the tail of Scorpius. From here it is due south around midnight in June, low down.'],
    ['Solstice',             'When the Sun reaches its farthest point north or south. This year\'s June solstice is Jun 21 at 7:40pm IST — the shortest night.'],
    ['Inferior conjunction', 'When Mercury or Venus passes between the Earth and the Sun and is lost in its glare. Mercury does this on Jun 23.'],
    ['Ring tilt',            'How far Saturn\'s rings are tipped towards us. About 14° this month and opening — edge-on rings, as in 2025, almost vanish.'],
    ['Averted vision',       'Looking slightly to one side of a faint object so its light falls on the more sensitive edge of your eye.'],
    ['Seeing',               'How steady the air is. Low objects like M6 and M7 shimmer more because their light passes through more air.'],
    ['Terminator',           'The line between day and night on the Moon. Craters near it cast long shadows and show the most detail.'],
  ],
  scopeLimitNote: 'Your 114mm f/7.9 reflector\'s limits: limiting magnitude ~12 under dark skies · max useful magnification ~230× (100× is the practical ceiling most nights) · 265× more light than the naked eye · resolving power ~1 arcsecond on the best nights · Mars is only 6–7″ across this month, too small to show markings · M4 partly resolves at its edges at 100×, while M10 and M12 stay grainy glows · M6 and M7 are so low that haze dims them — the horizon matters more than the telescope · Saturn\'s Cassini Division needs a very steady morning.',

  // ── CONDITIONS ─────────────────────────────────────────────────────────────
  darkSkyWindow: 'Jun 1–10',

}; // end SKY_DATA
