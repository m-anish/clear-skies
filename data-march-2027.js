// ─────────────────────────────────────────────────────────────────────────────
// data-march-2027.js
// Month-specific astronomical data for the Clear Skies PWA engine.
// The engine (app.js) never changes. Drop this file to update the app.
//
// Sources cross-checked for this edition (times IST, site ~32.2°N 76.5°E):
//   Moon phases, planets, events — PyEphem (computed for the site) cross-checked with USNO, NASA eclipse tables, IMO 2027 meteor calendar and NAOJ phenomena
// ─────────────────────────────────────────────────────────────────────────────

window.SKY_DATA = {

  // ── IDENTITY ───────────────────────────────────────────────────────────────
  month:       'March',
  year:        2027,
  hemisphere:  'northern',
  title:       'March Skies',
  titleItalic: 'Skies',
  subtitle:    'Northern Hemisphere · Interactive Guide',

  // ── MONTH CHARACTER ────────────────────────────────────────────────────────
  season:             'spring',
  seasonAccent:       '#cf8fb4',     // blossom pink — early spring, the Plough climbs
  coverConstellation: 'ursa_major',  // the Plough climbing in the north-east in the evening
  starWarmBias:       0.35,          // early spring — Mars and Jupiter still warm the sky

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
  // New Moon Mar 8 (2:59pm) · First Qtr Mar 15 (9:55pm) · Full Moon Mar 22 (4:13pm) · Last Qtr Mar 30 (6:23am)
  moonPhases: [
    '🌘','🌘','🌘','🌘','🌘','🌘','🌑','🌑','🌑','🌒',
    '🌒','🌒','🌒','🌒','🌓','🌔','🌔','🌔','🌔','🌔',
    '🌕','🌕','🌖','🌖','🌖','🌖','🌖','🌖','🌗','🌗',
    '🌘',
  ],
  newMoonDay:  8,
  moonEvents: {
    newMoon:  'Mar 8',
    firstQtr: 'Mar 15',
    full:     'Mar 22',
    lastQtr:  'Mar 30',
  },

  // ── MOON FEATURES ──────────────────────────────────────────────────────────
  moonFeatures: [
    {
      name: 'Mare Crisium',
      desc: 'The "Sea of Crises", a dark, oval lava plain about 550km across near the Moon\'s eastern edge, standing on its own rather than joined to the other seas. It looks stretched north–south because we see it at a slant, though it is really wider east–west. On a thin crescent evening it is the first big feature to show; at 100× look for the small sharp crater Picard on its dark floor and the bright mountain wall around its rim.',
      best: 'Best: Mar 11–12 · 25mm (36×)',
    },
    {
      name: 'Rupes Recta — the Straight Wall',
      desc: 'A long, gentle cliff about 110km long on the eastern side of Mare Nubium. Just after first quarter, with the Sun rising over it, it casts a thin dark shadow and looks like a pencil line drawn across the grey plain. Next to it is the small, sharp crater Birt. Use 100× and look along the terminator south of the centre of the Moon. Near last quarter the same cliff shows as a thin bright line instead.',
      best: 'Best: Mar 16 · 9mm (100×)',
    },
    {
      name: 'Plato & the Alpine Valley',
      desc: 'Plato is a round, dark-floored crater about 100km across on the northern shore of Mare Imbrium — its floor is so smooth and dark that it stands out at any magnification. Just to its east the Alps cross the edge of the sea, cut through by the Alpine Valley (Vallis Alpes), a straight gash about 160km long. At 36× the valley is a clear notch in the mountains; at 100× on a steady night it looks like a cut made with a knife.',
      best: 'Best: Mar 16–17 · 25mm, then 9mm',
    },
    {
      name: 'Gassendi',
      desc: 'A big crater about 110km across on the northern shore of Mare Humorum, a small round sea in the south-west of the Moon. Its floor was flooded with lava and then cracked, and its south wall is broken where the sea has flooded in. At 100× look for its central peaks and the rough, crossed floor. On Mar 19 it shares the evening with the Moon\'s close pass by Jupiter and Mars.',
      best: 'Best: Mar 19–20 · 9mm (100×)',
    },
  ],

  // ── PLANNER ────────────────────────────────────────────────────────────────
  planner: [
    {
      dates:   'Mar 1–6',
      targets: 'Jupiter, Mars, NGC 2244, M48, Leo Triplet',
      time:    '7:45pm–3am',
      note:    'Moon rises after 3am — dark evenings',
      type:    'best',
    },
    {
      dates:   'Mar 7–11',
      targets: '★ All deep sky — NGC 2903, Leo Triplet, Ghost of Jupiter, M48',
      time:    '7:45pm–2am',
      note:    'New Moon Mar 8 — darkest skies',
      type:    'best',
    },
    {
      dates:   'Mar 12–16',
      targets: 'Mare Crisium, Straight Wall, Jupiter, Mars, Algieba, Mizar',
      time:    '7pm–midnight',
      note:    'First quarter Mar 15 — crater detail',
      type:    'normal',
    },
    {
      dates:   'Mar 17–20',
      targets: 'Moon by M44 (18th), Moon with Jupiter & Mars (19th), Plato, Gassendi',
      time:    '7–11pm',
      note:    'Bright Moon — planets, doubles, craters',
      type:    'normal',
    },
    {
      dates:   'Mar 21–25',
      targets: 'Jupiter, Mars, Algieba, Mizar, Ghost of Jupiter',
      time:    '8pm–midnight',
      note:    'Full Moon Mar 22 — planets & doubles',
      type:    'warn',
    },
    {
      dates:   'Mar 26–31',
      targets: '★ Mars & Jupiter closing in, NGC 2244, M48, NGC 2903, zodiacal light',
      time:    '8–11pm',
      note:    'Moon rises after 11pm',
      type:    'best',
    },
  ],
  plannerFooter: 'Jupiter & Mars → high E–SE at dusk, highest ~10:15–10:45pm mid-month · NGC 2244 → S at dusk, early evening only · M48 → due S ~9pm · NGC 2903 & Algieba → nearly overhead ~10:30–11:15pm · Ghost of Jupiter → S ~11:15pm, lower down · Leo Triplet → high S around midnight · Mizar → NE after 9pm, high N after midnight · Venus & Mercury → low E before dawn',

  // ── PLANETS ────────────────────────────────────────────────────────────────
  planets: [
    {
      name: 'Jupiter',
      ease: 5,
      rows: [
        ['Constellation',     'Leo → Cancer (Mar 17)'],
        ['Visible',           'Evening & most of the night'],
        ['Sets',              '~6am (Mar 1) → ~3:50am (Mar 31)'],
        ['Brightness',        'mag −2.4 → −2.2'],
        ['At 36× (25mm)',    'Big disc + 4 Galilean moons'],
        ['At 100× (9mm)',    'Two dark belts, disc ~45″ → 42″'],
      ],
      note: 'Jupiter is a few weeks past opposition and still superb: already up at sunset, high in the east at dusk and due south around 10:15pm mid-month, about 74° up. It is moving slowly westward (retrograde) and crosses from Leo into Cancer on Mar 17; it stops on Apr 13 and turns back east. Its disc shrinks only a little, from 44.6″ to 41.8″. This year the four big moons can eclipse and cover one another — see the events list.',
    },
    {
      name: 'Mars',
      ease: 4,
      rows: [
        ['Constellation',     'Leo'],
        ['Visible',           'Evening & most of the night'],
        ['Sets',              '~6:30am (Mar 1) → ~4:10am (Mar 31)'],
        ['Brightness',        'mag −1.1 → −0.4'],
        ['At 36× (25mm)',    'Small orange disc'],
        ['At 100× (9mm)',    'Disc 13.6″ → 11.3″, dark markings'],
      ],
      note: 'A month after its February opposition, Mars is fading (mag −1.1 to −0.4) and shrinking (13.6″ to 11.3″) as the Earth pulls ahead of it. It is still well placed: high in the east at dusk and due south around 10:30pm mid-month, about 75° up. It is moving slowly westward through Leo and stops on Apr 2. Look early in the month while the disc is bigger, and at 100× wait for moments of steady air to catch a polar cap or a dark marking.',
    },
    {
      name: 'Venus',
      ease: 4,
      rows: [
        ['Constellation',     'Sagittarius → Capricornus → Aquarius'],
        ['Visible',           'Dawn, low E'],
        ['Rises',             '~4:50am all month'],
        ['Brightness',        'mag −4.0 → −3.9'],
        ['At 36× (25mm)',    'Small bright disc, ~15″ → 13″'],
        ['At 100× (9mm)',    'Gibbous phase, 73% → 82% lit'],
      ],
      note: 'Venus is the brilliant "morning star", low in the east before dawn. It rises around 4:50am all month — about two hours before the Sun at the start of March, under an hour and a half by the end — so look around 5:30am, before the sky gets bright and the glare grows. In the telescope it is a small, gibbous disc that gets fuller and smaller through the month.',
    },
    {
      name: 'Mercury',
      ease: 1,
      rows: [
        ['Constellation',     'Capricornus → Aquarius'],
        ['Visible',           'Dawn, very low E, mid-month'],
        ['Rises',             '~5:50am (Mar 1) → ~5:20am (Mar 31)'],
        ['Brightness',        'mag +1.5 → 0.0'],
        ['At 36× (25mm)',    'Tiny disc, ~10″ → 6″'],
        ['At 100× (9mm)',    'Half phase around Mar 15'],
      ],
      note: 'Mercury reaches greatest western elongation on Mar 17, 27.6° from the Sun — but in the March dawn its path stands at a shallow angle to our horizon, so it is only about 9° up at 6:07am (civil dawn) that morning, at mag +0.3. Look very low in the east, below Venus, around 5:50–6:10am in the days around Mar 17. You need a clear, flat eastern horizon. Never sweep for it after sunrise.',
    },
  ],

  // ── EVENTS ─────────────────────────────────────────────────────────────────
  events: [
    {
      type:  'best',
      title: '★ Moon with Jupiter & Mars — dusk Mar 19',
      body:  'At dusk on Mar 19, around 7–7:40pm IST, the bright gibbous Moon (89% lit) sits 3.3° from Jupiter and 4° from Mars, high in the east to south-east. The three make an easy naked-eye group — the Moon, white Jupiter and orange Mars. They are too far apart to share one telescope field, so visit each in turn at 36×; binoculars show the whole group. The Moon is also at perigee (closest to Earth) that day, 366,436 km away.',
    },
    {
      type:  'best',
      title: '★ Mars and Jupiter close in — Mar 31',
      body:  'Both planets are moving slowly westward (retrograde) near the Leo–Cancer border, and both are slowing down: Mars stops and turns back east on Apr 2, Jupiter on Apr 13. Through March they draw together, and on Mar 31 they are at their closest, 4.3° apart, high in the south-east in the early evening — Jupiter in Cancer (it crossed over on Mar 17), Mars still in Leo. Watch them week by week against the stars; the change is easy to see with the naked eye.',
    },
    {
      type:  'info',
      title: 'Moon passes the Beehive — night of Mar 18',
      body:  'Around 10pm IST on Mar 18 the Moon (82% lit) passes about 0.4° from the centre of the Beehive Cluster (M44), very high — about 74° up. Moonlight drowns the cluster\'s fainter stars, but its brighter stars still show beside the Moon\'s edge in the 25mm, which takes in both at once. Watch over an hour or two as the Moon moves slowly eastward against the stars.',
    },
    {
      type:  'info',
      title: 'Zodiacal light — evenings Mar 1–9 & Mar 27–Apr 8',
      body:  'From a dark site with a clear western horizon, look west as soon as the sky is fully dark (about 7:45pm early in the month, 8pm at the end) for a faint, tilted cone of light rising from where the Sun set and leaning along the path of the planets. It is sunlight scattered by dust between the planets, and spring evenings are the best time to see it from northern latitudes. The Moon is out of the evening sky on these dates. It is fainter than the Milky Way, so any town glow hides it; use your eyes, not the telescope.',
    },
    {
      type:  'info',
      title: 'Jupiter\'s moons eclipse each other — all spring',
      body:  'Jupiter reached its equinox in December 2026, so for some months the Earth and the Sun lie close to the plane of its four big moons. As a result the moons can pass in front of one another (occultations) or cast their shadows on one another (eclipses). Each event lasts only a few minutes: one moon fades, or two moons merge into one. Predicted times are published by the IMCCE (Paris Observatory) PHEMU campaign — look them up and watch at 100×. These seasons come round only about every six years.',
    },
    {
      type:  'info',
      title: 'March equinox — Mar 21, 1:54am IST',
      body:  'The Sun crosses the celestial equator heading north at 1:54am IST on Mar 21, the start of astronomical spring in the northern hemisphere. Around this date the Sun rises almost due east and sets almost due west, and day and night are close to equal. Darkness now comes a little later each evening: full astronomical darkness begins at 7:42pm on Mar 1 and 8:05pm on Mar 31.',
    },
    {
      type:  'warn',
      title: 'Mercury at greatest western elongation — Mar 17 (poor)',
      body:  'Mercury is 27.6° west of the Sun on Mar 17, but this is a poor morning showing from here: at civil dawn (6:07am) it is only about 9° up in the east, at mag +0.3. Try a few mornings either side of Mar 17 from a spot with a clear, flat eastern horizon, looking below brilliant Venus. In the telescope it shows a tiny, roughly half-lit disc.',
    },
  ],

  // ── OBJECTS — ordered west to east ────────────────────────────────────────
  objects: [
    {
      id:       'ngc2244',
      navLabel: 'NGC 2244',
      name:     'NGC 2244 — Rosette Cluster',
      type:     'Open cluster · Monoceros · mag 4.8 · ~5,000 ly',
      ease:     4,
      warning:  '⚠ An early-evening target — best before 10pm, ideally Mar 1–11',
      meta: [
        ['Best dates', 'Mar 1–11 & Mar 26–31'],
        ['Best time',  '7:45–10pm (transit ~7:30pm mid-month)'],
        ['Direction',  'South, ~63° at best'],
        ['Use',        '25mm (36×)'],
        ['Look for',   'Rectangle of bright stars'],
        ['Moon caution','Cluster fine; nebula needs dark'],
      ],
      description: 'A young cluster of hot blue-white stars sitting in the middle of the Rosette Nebula, the cloud of gas they were born from. At 36× about a dozen bright stars make a loose rectangle, with fainter stars scattered around it. The brightest star in the group, the yellowish 12 Monocerotis, is a foreground star and not a true member. The Rosette itself is a big, faint ring about 1.3° across — almost as wide as the 25mm field — and too faint to see in a 114mm without help. From a very dark site a nebula filter (UHC or OIII) may show a faint grey ring around the cluster; the red colour of photos needs a camera. Stay with the 25mm: the cluster is large and loose.',
      finder:   'Start at Betelgeuse, Orion\'s orange shoulder. Go about 7–8° east-south-east to Epsilon Monocerotis, a lone 4th-magnitude star. NGC 2244 is about 2° east of it — just over one 25mm field. Another way to picture it: about a third of the way from Betelgeuse to Procyon, a little south of the line. It shows as a small rectangle of bright stars.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_ngc2244', label: '25mm · 36×\nloose rectangle of bright stars' },
      ],
    },

    {
      id:       'm48',
      navLabel: 'M48',
      name:     'M48 — Cluster in Hydra',
      type:     'Open cluster · Hydra · mag 5.5 · ~1,500 ly',
      ease:     3,
      warning:  null,
      meta: [
        ['Best dates', 'Mar 1–11 & Mar 26–31'],
        ['Best time',  '8–11pm (transit ~9pm)'],
        ['Direction',  'Due south, ~52° at best'],
        ['Use',        '25mm (36×)'],
        ['Look for',   'Many stars of similar brightness'],
        ['Moon caution','Best away from full Moon'],
      ],
      description: 'A big, bright cluster in an empty part of the sky at the western end of Hydra. From a dark site it is just visible to the naked eye as a faint smudge. At 36× it fills about a third of the field: 50 or more stars of fairly even brightness, many lying in short curving lines and small groups, slightly richer towards the middle. At 100× the field is too narrow to take it all in, so stay with the 25mm. Messier wrote down the wrong position for it, so for a long time M48 was counted as one of his "missing" objects.',
      finder:   'Start at Procyon, the bright star in Canis Minor. Go about 11° south-east (roughly a fist at arm\'s length) to Zeta Monocerotis, a lone 4th-magnitude star. M48 is about 3° further on, south-south-east of Zeta — two 25mm fields. There is no bright star right beside it, so sweep slowly; the cluster appears as a broad, grainy swarm.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m48', label: '25mm · 36×\nbroad swarm of even stars' },
      ],
    },

    {
      id:       'ngc2903',
      navLabel: 'NGC 2903',
      name:     'NGC 2903 — Spiral in Leo',
      type:     'Spiral galaxy · Leo · mag 9.0 · ~30 million ly',
      ease:     3,
      warning:  '⚠ Needs a moonless sky — Mar 1–10 or Mar 26–31',
      meta: [
        ['Best dates', 'Mar 1–10 & Mar 26–31'],
        ['Best time',  '9pm–midnight (transit ~10:25pm)'],
        ['Direction',  'Nearly overhead, ~79° at best'],
        ['Start with', '25mm (36×)'],
        ['Then try',   '9mm (100×)'],
        ['Moon caution','Needs a moonless sky'],
      ],
      description: 'One of the brightest galaxies of spring, and one that Messier missed. At 36× it is a soft oval glow lying roughly north–south, with a brighter middle. At 100× it looks larger and the oval shape is clearer; on a very dark night the middle can look slightly uneven. The spiral arms and bar seen in photographs are beyond a 114mm — what you see is the bright inner part of the galaxy. Tip: give your eyes 20 minutes in the dark and use averted vision; the glow seems to swell when you look just to one side of it.',
      finder:   'Find the Sickle of Leo, the backward question-mark above Regulus. At the top of the Sickle is Epsilon Leonis; about 3° west of it is the fainter Lambda Leonis, marking the lion\'s mouth. NGC 2903 is about 1.5° due south of Lambda — one 25mm field. Look for a faint oval smudge.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_ngc2903', label: '9mm · 100×\nsoft oval glow, brighter middle' },
      ],
    },

    {
      id:       'algieba',
      navLabel: 'Algieba',
      name:     'Algieba — γ Leonis',
      type:     'Double star · Leo · mag 2.4 + 3.6 · ~130 ly',
      ease:     4,
      warning:  null,
      meta: [
        ['Best dates', 'Mar 1–31'],
        ['Best time',  '9pm–1am (transit ~11:15pm)'],
        ['Direction',  'Nearly overhead, ~78° at best'],
        ['Use',        '9mm (100×)'],
        ['Separation', '~4.7″ — needs steady air'],
        ['Moon caution','Any phase fine'],
      ],
      description: 'A bright pair of golden-yellow giant stars, one of the finest doubles in the sky. At 36× it looks like a single bright star, perhaps slightly stretched. At 100× on a steady night the two stars separate cleanly, 4.7″ apart: the brighter one golden, the fainter one a paler yellow. They take several centuries to orbit each other. If they blur into one, the air is unsteady — wait for a calmer moment, or come back when Leo is higher. Because the Moon does not matter for doubles, this is a good target for the bright-Moon nights of mid-month.',
      finder:   'Find Regulus, the bright star at the base of the Sickle of Leo. Algieba is the bright star about 8° north-north-east of Regulus, partway up the curve of the Sickle. Centre it in the 25mm, then switch to the 9mm.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_algieba', label: '9mm · 100×\ngolden pair, cleanly split' },
      ],
    },

    {
      id:       'ngc3242',
      navLabel: 'NGC 3242',
      name:     'NGC 3242 — Ghost of Jupiter',
      type:     'Planetary nebula · Hydra · mag 7.7 · ~4,800 ly',
      ease:     4,
      warning:  null,
      meta: [
        ['Best dates', 'Mar 1–31 (darker is better)'],
        ['Best time',  '10pm–1am (transit ~11:15pm)'],
        ['Direction',  'Due south, ~39° at best'],
        ['Start with', '25mm (36×)'],
        ['Then try',   '9mm (100×)'],
        ['Moon caution','Bright enough for some moonlight'],
      ],
      description: 'A bright planetary nebula nicknamed the "Ghost of Jupiter" because its small oval disc looks like a pale copy of the planet. At 36× it looks like a slightly fuzzy blue-green "star" — the colour is the clue that you have found it. At 100× it becomes a small, pale blue-green oval about 40″ across with soft edges, and on a steady night the middle looks a little brighter, like an inner ring. The faint central star, the dying star that threw off the gas, is hard to see in a 114mm. Tip: Jupiter itself is about 43″ across this month — look at both on the same night and compare the two "discs".',
      finder:   'Start at Alphard, the lone orange star of Hydra, well below Regulus. Go about 11° east (a little south) to Lambda Hydrae, then about 6° south-east to Mu Hydrae, both 4th-magnitude stars. NGC 3242 is just under 2° south of Mu — a little over one 25mm field. Look for a "star" that is slightly fuzzy and blue-green, then switch to the 9mm.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_ngc3242', label: '9mm · 100×\nsmall blue-green oval disc' },
      ],
    },

    {
      id:       'leo_triplet',
      navLabel: 'M65/M66',
      name:     'Leo Triplet — M65, M66 & NGC 3628',
      type:     'Galaxy group · Leo · mag 8.9–9.5 · ~35 million ly',
      ease:     2,
      warning:  '⚠ Needs a dark, moonless sky — Mar 1–10 or Mar 28–31',
      meta: [
        ['Best dates', 'Mar 1–10 & Mar 28–31'],
        ['Best time',  '10:30pm–2am (transit ~12:10am)'],
        ['Direction',  'High S, ~71° at best'],
        ['Use',        '25mm (36×) — all in one field'],
        ['Look for',   'Two faint ovals, ~20′ apart'],
        ['Moon caution','Needs a moonless sky'],
      ],
      description: 'Three galaxies close together under the lion\'s hind leg. At 36× M65 and M66 show as two faint oval glows about 20′ apart, both in the field at once, each with a slightly brighter centre. M66 is a little brighter and broader; M65 is longer and thinner. The third galaxy, NGC 3628, lies about half a degree to the north and is much harder: a very faint, long, thin streak that needs a truly dark sky, averted vision and patience. At 100× M65 and M66 look larger but dimmer; their spiral arms are beyond a 114mm. Tip: if you cannot see NGC 3628 at first, nudge the scope gently — faint glows are easier to notice when they move.',
      finder:   'Find the triangle at the back of Leo: Denebola (the tail), Zosma and Chertan (Theta Leonis). From Chertan go about 2.5° south-south-east, towards the fainter Iota Leonis — the pair sits about halfway between the two stars. Sweep slowly with the 25mm for two faint smudges side by side.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_leo', label: '25mm · 36×\nfaint ovals, dark skies only' },
      ],
    },

    {
      id:       'mizar',
      navLabel: 'Mizar',
      name:     'Mizar & Alcor — ζ Ursae Majoris',
      type:     'Double star · Ursa Major · mag 2.2 + 3.9 · ~80 ly',
      ease:     5,
      warning:  null,
      meta: [
        ['Best dates', 'Mar 1–31'],
        ['Best time',  '10pm–3am (transit ~2:15am)'],
        ['Direction',  'NE → high N, ~67° at best'],
        ['Use',        '25mm (36×)'],
        ['Separation', '14″ — easy; Alcor 12′ away'],
        ['Moon caution','Any phase fine'],
      ],
      description: 'The middle star of the Plough\'s handle, and one of the easiest and prettiest doubles in the sky. With the naked eye, good eyes see a fainter star, Alcor, just beside it, 12′ away. At 36× Mizar itself splits cleanly into two white stars 14″ apart, one clearly brighter than the other, with Alcor in the same field and a fainter star nearby making a little triangle. At 100× the gap widens and the pair looks crisp and bright. Each of Mizar\'s two stars is itself a very close pair, but those were found only by splitting their light into a spectrum — no telescope can show them. Tip: it is a good first target of the night to check that your finder is lined up.',
      finder:   'Find the Plough (Big Dipper), climbing in the north-east in the evening. Mizar is the second star from the end of the handle — the one with faint Alcor beside it. Point the 25mm straight at it.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_mizar', label: '25mm · 36×\nwhite pair, Alcor nearby' },
      ],
    },
  ],

  // ── GLOSSARY ───────────────────────────────────────────────────────────────
  glossary: [
    ['Magnitude (mag)',      'Brightness scale — lower is brighter. Sun −26, naked-eye limit ~6, your scope reaches ~12.'],
    ['Retrograde',           'When a planet seems to drift westward against the stars for a few weeks around opposition, as Earth overtakes it. Mars and Jupiter are retrograde all March.'],
    ['Stationary point',     'The day a planet stops between moving westward and eastward against the stars. Mars on Apr 2, Jupiter on Apr 13.'],
    ['Planetary nebula',     'A glowing shell of gas thrown off by a dying Sun-like star. Nothing to do with planets — NGC 3242 just looks like a small disc.'],
    ['Open cluster',         'A loose group of stars born together from one cloud. NGC 2244 still sits inside the cloud it formed from.'],
    ['Galaxy',               'A huge system of billions of stars far beyond our Milky Way. NGC 2903 and the Leo Triplet are about 30–35 million light-years away.'],
    ['Double star',          'Two stars that look close together in the sky. Algieba and Mizar are true pairs that orbit each other.'],
    ['Equinox',              'When the Sun crosses the celestial equator and day and night are nearly equal. This year\'s March equinox is Mar 21 at 1:54am IST.'],
    ['Zodiacal light',       'A faint cone of light along the path of the planets after dusk or before dawn — sunlight scattered by dust in the solar system.'],
    ['Mutual event',         'When one of Jupiter\'s big moons eclipses or covers another. Possible only for a few months around Jupiter\'s equinox, as now.'],
    ['Terminator',           'The line between day and night on the Moon. Craters and cliffs near it cast long shadows and show the most detail.'],
  ],
  scopeLimitNote: 'Your 114mm f/7.9 reflector\'s limits: limiting magnitude ~12 under dark skies · max useful magnification ~230× (100× is the practical ceiling most nights) · 265× more light than the naked eye · resolving power ~1 arcsecond on the best nights · Mars shrinks from ~14″ to ~11″ this month, so a polar cap and one or two dark markings are the most you will see · NGC 2903 and the Leo Triplet show as soft glows, not spirals · the Rosette Nebula around NGC 2244 needs a nebula filter and a very dark sky.',

  // ── CONDITIONS ─────────────────────────────────────────────────────────────
  darkSkyWindow: 'Mar 1–10',

}; // end SKY_DATA
