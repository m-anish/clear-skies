// ─────────────────────────────────────────────────────────────────────────────
// data-november-2026.js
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
  month:       'November',
  year:        2026,
  hemisphere:  'northern',
  title:       'November Skies',
  titleItalic: 'Skies',
  subtitle:    'Northern Hemisphere · Interactive Guide',

  // ── MONTH CHARACTER ────────────────────────────────────────────────────────
  season:             'autumn',
  seasonAccent:       '#b1524e',   // russet red — late autumn, Andromeda overhead
  coverConstellation: 'andromeda', // Andromeda and her galaxy near the zenith
  starWarmBias:       0.35,        // late autumn — neutral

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
  // Last Qtr Nov 2 (1:58am) · New Moon Nov 9 (12:32pm) · First Qtr Nov 17 (5:17pm) · Full Moon Nov 24 (8:23pm, beside the Pleiades)
  moonPhases: [
    '🌗','🌗','🌘','🌘','🌘','🌘','🌘','🌑','🌑','🌒',
    '🌒','🌒','🌒','🌒','🌒','🌒','🌓','🌔','🌔','🌔',
    '🌔','🌔','🌕','🌕','🌖','🌖','🌖','🌖','🌖','🌖',
  ],
  newMoonDay:  9,
  moonEvents: {
    lastQtr:  'Nov 2',
    newMoon:  'Nov 9',
    firstQtr: 'Nov 17',
    full:     'Nov 24',
  },

  // ── MOON FEATURES ──────────────────────────────────────────────────────────
  moonFeatures: [
    {
      name: 'Mare Crisium & Proclus',
      desc: 'The "Sea of Crises" is the first big dark plain to appear on a young Moon — a sharply bounded oval about 550km across near the eastern edge, foreshortened by the curve of the limb. Look for the low wrinkle ridges on its floor and the small, very bright crater Proclus on its western shore, which throws two fans of rays across the plain. Clear at 36×.',
      best: 'Best: Nov 12–13 · 25mm (36×)',
    },
    {
      name: 'Posidonius & Mare Serenitatis',
      desc: 'The round "Sea of Serenity" comes out of shadow a few days before first quarter. On its north-eastern shore sits Posidonius, a 95km crater with a cracked, rille-crossed floor and a lower inner rim. Low light also brings out the long wrinkle ridges snaking across the mare. Good at 36×, full of detail at 100×.',
      best: 'Best: Nov 14–15 · 9mm (100×)',
    },
    {
      name: 'Plato & the Alpine Valley',
      desc: 'Plato is a 101km walled plain with a floor so smooth and dark it looks like a hole in the Moon. Just east of it, the Alpine Valley (Vallis Alpes) cuts a straight 160km notch through the lunar Alps. Watch the long spiky shadows of the Alps\' peaks fall across the grey Mare Imbrium. The valley is plain at 100×.',
      best: 'Best: Nov 17–18 · 9mm (100×)',
    },
    {
      name: 'Gassendi',
      desc: 'A 110km crater on the northern shore of Mare Humorum, its floor crossed by a network of fine rilles and dotted with small central hills. The southern wall has been partly flooded by the mare, giving it a broken look. A rewarding crater to study slowly at 100× when the terminator lies just to its west.',
      best: 'Best: Nov 19–20 · 9mm (100×)',
    },
  ],

  // ── PLANNER ────────────────────────────────────────────────────────────────
  planner: [
    {
      dates:   'Nov 1–4',
      targets: 'Saturn, M31, NGC 7662; Moon by Jupiter at dawn Nov 3',
      time:    '7–11pm · 4–5:30am',
      note:    'Moon rises near midnight — dark evenings',
      type:    'normal',
    },
    {
      dates:   'Nov 5–8',
      targets: '★ All deep sky — M31, M33, NGC 457, Double Cluster',
      time:    '7pm–4am',
      note:    'Crescent Moon only at dawn, near Venus Nov 7',
      type:    'best',
    },
    {
      dates:   'Nov 9–13',
      targets: '★ M33, M34, Almach; Venus by Spica at dawn',
      time:    '7pm–4am · 6–6:30am',
      note:    'New Moon Nov 9 — darkest skies',
      type:    'best',
    },
    {
      dates:   'Nov 14–18',
      targets: '★ Mars–Jupiter pair at dawn, Leonid meteors',
      time:    '7–10pm · 4–6am',
      note:    'Leonids peak before dawn Nov 18',
      type:    'best',
    },
    {
      dates:   'Nov 19–23',
      targets: 'Moon terminator, Saturn, Mercury low at dawn',
      time:    '6:30–10pm · 6:15–6:45am',
      note:    'Mercury best in the morning Nov 21',
      type:    'normal',
    },
    {
      dates:   'Nov 24–30',
      targets: 'Full Moon by the Pleiades, Saturn, Uranus',
      time:    '6:30pm–midnight',
      note:    'Full Moon Nov 24 — skip faint deep sky',
      type:    'warn',
    },
  ],
  plannerFooter: 'NGC 7662 → overhead ~8pm · M31 → overhead ~9:30pm · M33 → overhead ~10:20pm · NGC 457/Almach/M34 → high NE → N, best 9pm–midnight · Saturn → S at dusk, due south ~9:20pm, sets ~3:20am mid-month · Uranus → Taurus, 5° SE of the Pleiades, best after 9pm · Jupiter & Mars → rise E around midnight · Venus & Mercury → low ESE before sunrise',

  // ── PLANETS ────────────────────────────────────────────────────────────────
  planets: [
    {
      name: 'Venus',
      ease: 4,
      rows: [
        ['Constellation',     'Virgo'],
        ['Visible',           'Dawn, low E → ESE'],
        ['Rises',             '~5:45am (Nov 1) → ~3:55am (Nov 30)'],
        ['Brightness',        'mag −3.9 → −4.5'],
        ['At 36× (25mm)',    'Large, thin crescent, ~58″ → 40″'],
        ['At 100× (9mm)',    'Crescent thickening, ~5% → 27% lit'],
      ],
      note: 'Venus swept past the Sun on Oct 24 and now climbs quickly into the morning sky. In early November it is a huge, very thin crescent low in the east before sunrise; by month end it rises around 4am and blazes at mag −4.5, reaching its greatest brilliancy around late November. Even at 36× the crescent shape is obvious. Look while the sky is still dark-blue, not black, to cut the glare. It passes 1.2° from Spica on the mornings of Nov 9–10.',
    },
    {
      name: 'Mercury',
      ease: 3,
      rows: [
        ['Constellation',     'Virgo → Libra'],
        ['Visible',           'Dawn, low ESE, Nov 15–27'],
        ['Greatest elongation','Nov 21 (19.6° from the Sun)'],
        ['Brightness',        'mag +0.3 → −0.5'],
        ['At 36× (25mm)',    'Tiny bright dot in twilight'],
        ['At 100× (9mm)',    'Small disc, ~half → gibbous phase'],
      ],
      note: 'This is Mercury\'s best morning showing of 2026 for us. Around Nov 15–27 it stands about 12° up in the east-south-east half an hour before sunrise, to the lower left of Venus. Scan with binoculars first, then put the scope on it — at 100× you can see its phase change from half-lit toward gibbous across the fortnight. Stop observing before the Sun rises and never sweep near the Sun.',
    },
    {
      name: 'Saturn',
      ease: 5,
      rows: [
        ['Constellation',     'Cetus (on the Pisces border)'],
        ['Visible',           'Evening, S after dusk'],
        ['Sets',              '~4:20am (Nov 1) → ~2:20am (Nov 30)'],
        ['Brightness',        'mag +0.5 → +0.7'],
        ['At 36× (25mm)',    'Disc with thin ring line, Titan'],
        ['At 100× (9mm)',    'Rings ~6° open, disc ~19″'],
      ],
      note: 'Saturn is now an early-evening planet, already well up in the south-east at dusk and due south around 9:20pm mid-month — a comfortable time to look. The rings are still close to edge-on (about 6° open), so they show as a fine bright line through the ball. Titan circles the planet in 16 days; note where it is from night to night.',
    },
    {
      name: 'Jupiter',
      ease: 4,
      rows: [
        ['Constellation',     'Leo (near Regulus)'],
        ['Visible',           'After midnight → dawn'],
        ['Rises',             '~12:50am (Nov 1) → ~11:10pm (Nov 30)'],
        ['Brightness',        'mag −1.9 → −2.0'],
        ['At 36× (25mm)',    'Disc + 4 Galilean moons'],
        ['At 100× (9mm)',    'Belts and polar shading, ~37″'],
      ],
      note: 'Jupiter rises before midnight by the end of the month and is high in the south-east before dawn. At 100× the two main belts are clear, and on a steady night you may see dark bars or festoons along their edges. The Moon passes about 1° from Jupiter before dawn on Nov 3, and Mars closes in to 1.2° on Nov 16.',
    },
    {
      name: 'Mars',
      ease: 2,
      rows: [
        ['Constellation',     'Leo'],
        ['Visible',           'After midnight → dawn'],
        ['Rises',             '~12:25am (Nov 1) → ~11:30pm (Nov 30)'],
        ['Brightness',        'mag +0.9 → +0.5'],
        ['At 36× (25mm)',    'Orange point'],
        ['At 100× (9mm)',    'Tiny disc ~7″, featureless'],
      ],
      note: 'Mars is still small but brightening as Earth catches up with it. The highlight is its close pairing with Jupiter at dawn on Nov 14–18 — closest on Nov 16 at 1.2° — and its pass 1.7° from Regulus on Nov 26. The disc is still too small for surface markings in a 114mm; that changes slowly toward its February opposition.',
    },
  ],

  // ── EVENTS ─────────────────────────────────────────────────────────────────
  events: [
    {
      type:  'best',
      title: '★ Mars and Jupiter side by side — dawn, Nov 14–18',
      body:  'Before dawn on Nov 16 Mars passes just 1.2° from Jupiter in Leo, and the two stay within about 1.5° of each other from Nov 14 to Nov 18. That is close enough to fit both in the 25mm field (1.44°): a bright cream disc with four moons next to a small orange dot. The pair is high in the south-east around 5–5:30am, with Regulus a few degrees away. A lovely naked-eye sight too.',
    },
    {
      type:  'best',
      title: '★ Leonid meteors — before dawn, Nov 18',
      body:  'The Leonids peak around 5:15am IST on Nov 18. Expect about 15 an hour under a dark sky — the shower is famous for rare storms, but 2026 is a normal year. The Moon sets around midnight, so the hours before dawn are dark. The radiant is in the Sickle of Leo, which rises around midnight close to Jupiter and Mars, so you get a planet pair and meteors in the same part of the sky. Leonids are very fast and often leave glowing trains. Active Nov 6–30.',
    },
    {
      type:  'info',
      title: 'Venus returns as the morning star',
      body:  'After passing the Sun on Oct 24, Venus climbs into the dawn sky. Look low in the east about 40 minutes before sunrise. On Nov 7 a very thin crescent Moon (3% lit) sits about 5° from it, with Spica nearby. On the mornings of Nov 9–10 Venus passes 1.2° from Spica. Through the scope Venus is a large, thin crescent all month, thickening as it pulls away from the Sun.',
    },
    {
      type:  'info',
      title: 'Mercury at its best morning showing — Nov 21',
      body:  'Mercury reaches greatest western elongation on Nov 21, 19.6° from the Sun. Between about Nov 15 and Nov 27 it stands roughly 12° high in the east-south-east half an hour before sunrise, shining at mag 0 to −0.5 — the best chance this year to catch it before dawn. Use binoculars to find it below and left of Venus, then switch to the scope.',
    },
    {
      type:  'info',
      title: 'Uranus at opposition — Nov 26',
      body:  'Uranus is opposite the Sun on Nov 26 and visible all night in Taurus, about 5° south-east of the Pleiades. At mag 5.6 it is a faint naked-eye "star" from a very dark site and easy in binoculars. At 100× it shows a tiny (3.8″) but definite pale blue-green disc that does not twinkle like the stars around it. The full Moon sits near the Pleiades on Nov 24, so look earlier in the month (Nov 5–15) or in early December.',
    },
  ],

  // ── OBJECTS — ordered west to east ────────────────────────────────────────
  objects: [
    {
      id:       'ngc7662',
      navLabel: 'NGC 7662',
      name:     'NGC 7662 — Blue Snowball',
      type:     'Planetary nebula · Andromeda · mag 8.3 · ~5,700 ly',
      ease:     4,
      warning:  null,
      meta: [
        ['Best dates', 'Nov 1–20'],
        ['Best time',  '7–10pm (transit ~8:10pm)'],
        ['Direction',  'Nearly overhead'],
        ['Start with', '25mm (36×)'],
        ['Then try',   '9mm (100×)'],
        ['Needs',      'Steady air; works in some moonlight'],
      ],
      description: 'A small but bright planetary nebula. At 36× it looks like a slightly swollen star with a blue tint — easy to pass over. At 100× it becomes an obvious round disc about 30″ across, with a clear blue-green colour, and on a steady night the rim looks a little brighter than the middle. Its high surface brightness means it stands up well to moonlight. The central star is too faint for this scope.',
      finder:   'Find the Great Square of Pegasus overhead. From Alpheratz (its north-east corner) look north-west for a small curve of three 4th-magnitude stars — Iota, Kappa and Lambda Andromedae. NGC 7662 is about 2.3° west-south-west of Iota. Put the 25mm there and look for a "star" that looks fat and blue; then switch to the 9mm.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_ngc7662', label: '9mm · 100×\nsmall blue-green disc, brighter rim' },
      ],
    },

    {
      id:       'm31',
      navLabel: 'M31',
      name:     'M31 — Andromeda Galaxy',
      type:     'Spiral galaxy · Andromeda · mag 3.4 · ~2.5 million ly',
      ease:     5,
      warning:  null,
      meta: [
        ['Best dates', 'Nov 1–15'],
        ['Best time',  '7:30pm–midnight (transit ~9:30pm)'],
        ['Direction',  'Nearly overhead'],
        ['Start with', '25mm (36×)'],
        ['Then try',   '9mm (100×) for M32'],
        ['Needs',      'Dark sky, averted vision'],
      ],
      description: 'November is the best month for the Andromeda Galaxy: it passes almost straight overhead in the mid-evening. At 36× it fills and overflows the field as a long oval glow with a bright, star-like core. Sweep along its length and the glow keeps going. Its two companions are in reach: M32, a small round bright knot just south of the core, and M110, a larger, fainter oval on the other side. At 100× M32 looks like a fuzzy star. Spiral arms are beyond a small scope, but on a very dark night a faint dust lane may show along one edge.',
      finder:   'From Alpheratz at the corner of the Great Square, count two stars east along Andromeda to Mirach (Beta Andromedae). From Mirach turn north: go to the fainter Mu Andromedae, then the same distance again to Nu Andromedae. M31 is just west of Nu — a naked-eye smudge from a dark site. Use the 25mm.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m31', label: '25mm · 36×\nlong glow, bright core, M32/M110' },
      ],
    },

    {
      id:       'ngc457',
      navLabel: 'NGC 457',
      name:     'NGC 457 — Owl Cluster',
      type:     'Open cluster · Cassiopeia · mag 6.4 · ~7,900 ly',
      ease:     5,
      warning:  null,
      meta: [
        ['Best dates', 'Nov 1–30'],
        ['Best time',  '8pm–midnight (transit ~10pm)'],
        ['Direction',  'High N, ~64° altitude'],
        ['Start with', '25mm (36×)'],
        ['Then try',   '9mm (100×)'],
        ['Needs',      'Any sky; moonlight is fine'],
      ],
      description: 'A cluster with character. At 36× two bright stars — Phi Cassiopeiae (mag 5) and a mag 7 companion — form the glaring "eyes", and a stick-figure body of fainter stars trails away with two outstretched "arms". People see an owl or the film alien E.T. At 100× the body resolves into dozens of stars. Bright enough to enjoy even when the Moon is up.',
      finder:   'Find Ruchbah (Delta Cassiopeiae), the star at the lower-left bend of the W. NGC 457 lies about 2° south-south-west of Ruchbah. Sweep the 25mm from Ruchbah toward the south; the two bright "eyes" catch your attention at once.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_ngc457', label: '25mm · 36×\ntwo bright eyes, stick-figure body' },
      ],
    },

    {
      id:       'm33',
      navLabel: 'M33',
      name:     'M33 — Triangulum Galaxy',
      type:     'Spiral galaxy · Triangulum · mag 5.7 · ~2.7 million ly',
      ease:     2,
      warning:  '⚠ Very low surface brightness — needs a moonless night (Nov 3–13)',
      meta: [
        ['Best dates', 'Nov 3–13'],
        ['Best time',  '8:30pm–midnight (transit ~10:20pm)'],
        ['Direction',  'Overhead'],
        ['Use',        '25mm (36×) only'],
        ['Needs',      'Dark, transparent sky; no Moon'],
        ['Tip',        'Move the scope gently to find it'],
      ],
      description: 'The third-largest galaxy in our Local Group, seen face-on. Its total brightness (mag 5.7) is high, but the light is spread over an area larger than the full Moon, so it is a ghost: at 36× a big, very faint, roughly oval brightening of the background with a slightly brighter middle. It is easy to look straight through it. Tapping the tube so the field drifts helps the eye pick it out. Higher power makes it vanish. On an excellent night, averted vision may hint at a lumpy texture.',
      finder:   'Start at Mirach (Beta Andromedae) and look south-east toward Alpha Trianguli, the tip of the small Triangulum. M33 sits a little past halfway from Mirach to Alpha Trianguli, roughly 7° from Mirach. Under a really dark sky it is a borderline naked-eye smudge. In the 25mm, look for a faint, large glow filling a good part of the field.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m33', label: '25mm · 36×\nlarge faint oval, soft core' },
      ],
    },

    {
      id:       'almach',
      navLabel: 'Almach',
      name:     'Almach — γ Andromedae',
      type:     'Double star · Andromeda · mag 2.3 + 5.5 · ~390 ly',
      ease:     4,
      warning:  null,
      meta: [
        ['Best dates', 'Nov 1–30'],
        ['Best time',  '8pm–1am (transit ~10:50pm)'],
        ['Direction',  'High E → near the zenith'],
        ['Start with', '25mm (36×)'],
        ['Then try',   '9mm (100×) — clean split'],
        ['Seeing',     'Any — 10″ apart'],
      ],
      description: 'One of the best coloured doubles, often compared with Albireo. A bright golden-orange primary has a much fainter blue companion about 10″ away. At 36× the companion sits tight against the primary\'s glare but is visible on a steady night. At 100× the split is clean and the colours are striking: amber beside indigo-blue. Fine in moonlight.',
      finder:   'Almach is the third bright star in the chain that runs east from the Great Square: Alpheratz, then Mirach, then Almach — a naked-eye, 2nd-magnitude star. Point straight at it with the 25mm, then switch to the 9mm.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_almach', label: '9mm · 100×\ngolden primary + blue companion' },
      ],
    },

    {
      id:       'm34',
      navLabel: 'M34',
      name:     'M34 — Spiral Cluster',
      type:     'Open cluster · Perseus · mag 5.5 · ~1,500 ly',
      ease:     5,
      warning:  null,
      meta: [
        ['Best dates', 'Nov 1–30'],
        ['Best time',  '9pm–1am (transit ~11:30pm)'],
        ['Direction',  'High NE → near the zenith'],
        ['Use',        '25mm (36×)'],
        ['Size',       '~35′ — fits the low-power field'],
        ['Moon caution','Fine in moderate moonlight'],
      ],
      description: 'A big, bright, scattered cluster that is at its best at low power. At 36× about 30–40 stars of mixed brightness spread across half the field, many arranged in neat pairs and short curved lines. Near the centre is a close pair of similar stars. It is not rich like M37, but it is bright and pleasant, and makes a good start to a session. At 100× you lose the overall shape, so stay with the 25mm.',
      finder:   'Draw a line from Almach (Gamma Andromedae) east to Algol (Beta Persei). M34 sits close to the halfway point, about 1° north of the line. It is a faint naked-eye patch on a dark night and obvious in binoculars. Sweep the 25mm along the line until the scatter of stars appears.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m34', label: '25mm · 36×\nbright scatter, neat pairs' },
      ],
    },
  ],

  // ── GLOSSARY ───────────────────────────────────────────────────────────────
  glossary: [
    ['Magnitude (mag)',      'Brightness scale — lower is brighter. Sun −26, naked-eye limit ~6, your scope reaches ~12.'],
    ['Galaxy',               'A system of billions of stars far beyond the Milky Way. M31 and M33 are the two nearest big spirals to us.'],
    ['Local Group',          'Our small family of galaxies: the Milky Way, M31, M33 and dozens of dwarfs, all within about 3 million light-years.'],
    ['Surface brightness',   'How bright an object is per patch of sky. M33 has a high total magnitude but low surface brightness, so it looks very faint.'],
    ['Planetary nebula',     'A glowing shell of gas thrown off by a dying star. NGC 7662, the Blue Snowball, is small but bright.'],
    ['Open cluster',         'A loose group of young stars born together. NGC 457 and M34 are good low-power examples.'],
    ['Double star',          'Two stars that look like one to the eye but split in a telescope. Almach is a golden and blue pair.'],
    ['Conjunction',          'When two sky objects appear close together, like Mars and Jupiter on Nov 16. They are not really near each other in space.'],
    ['Greatest elongation',  'When Mercury or Venus is farthest from the Sun in our sky. Mercury reaches it on Nov 21 in the morning sky.'],
    ['Opposition',           'When a planet is opposite the Sun and up all night. Uranus reaches opposition on Nov 26.'],
    ['Radiant',              'The point a meteor shower seems to come from. The Leonid radiant is in the Sickle of Leo.'],
  ],
  scopeLimitNote: 'Your 114mm f/7.9 reflector\'s limits: limiting magnitude ~12 under dark skies · max useful magnification ~230× (100× is the practical ceiling most nights) · 265× more light than the naked eye · resolving power ~1 arcsecond on the best nights · M33 shows only as a large faint glow — its spiral arms need bigger apertures and very dark skies · Uranus is a tiny 3.8″ disc with no visible detail.',

  // ── CONDITIONS ─────────────────────────────────────────────────────────────
  darkSkyWindow: 'Nov 3–13',

}; // end SKY_DATA
