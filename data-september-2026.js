// ─────────────────────────────────────────────────────────────────────────────
// data-september-2026.js
// Month-specific astronomical data for the Clear Skies PWA engine.
// The engine (app.js) never changes. Drop this file to update the app.
//
// Sources cross-checked for this edition (times IST, site ~32.2°N 76.5°E):
//   Moon phases & apsides — USNO + Skyfield (DE421) + PyEphem
//   Planet events          — NAOJ Celestial Phenomena + Skyfield
//   Object facts           — Wikipedia / SEDS Messier pages
// ─────────────────────────────────────────────────────────────────────────────

window.SKY_DATA = {

  // ── IDENTITY ───────────────────────────────────────────────────────────────
  month:       'September',
  year:        2026,
  hemisphere:  'northern',
  title:       'September Skies',
  titleItalic: 'Skies',
  subtitle:    'Northern Hemisphere · Interactive Guide',

  // ── MONTH CHARACTER ────────────────────────────────────────────────────────
  season:             'autumn',
  seasonAccent:       '#cf9b3e',   // harvest gold — early autumn, the Harvest Moon
  coverConstellation: 'cassiopeia', // Cassiopeia climbing the north-east
  starWarmBias:       0.48,        // late summer turning to autumn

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
  // Last Qtr Sep 4 (1:21pm) · New Moon Sep 11 (8:56am) · First Qtr Sep 19 (2:13am) · Full Moon Sep 26 (10:19pm, Harvest Moon)
  moonPhases: [
    '🌖','🌖','🌖','🌗','🌘','🌘','🌘','🌘','🌘','🌑',
    '🌑','🌒','🌒','🌒','🌒','🌒','🌒','🌓','🌓','🌔',
    '🌔','🌔','🌔','🌔','🌕','🌕','🌕','🌖','🌖','🌖',
  ],
  newMoonDay:  11,
  moonEvents: {
    newMoon:  'Sep 11',
    firstQtr: 'Sep 19',
    full:     'Sep 26',
    lastQtr:  'Sep 4',
  },

  // ── MOON FEATURES ──────────────────────────────────────────────────────────
  moonFeatures: [
    {
      name: 'Mare Crisium',
      desc: 'The "Sea of Crises", a dark oval plain about 550km across near the Moon\'s eastern edge, cut off from the other seas. On a young crescent it is the first big feature to appear. Foreshortening makes it look stretched north–south, though it is really wider east–west. At 36× look for the small bright craters Picard and Peirce on its floor, and the mountain walls around its rim.',
      best: 'Best: Sep 14–15 · 25mm (36×)',
    },
    {
      name: 'Plato & the Alpine Valley',
      desc: 'Plato is a 101km crater with a smooth, very dark lava floor on the northern shore of Mare Imbrium — it stands out like a dark oval eye. Just to its east, the Alpine Valley (Vallis Alpes) cuts a straight 160km trench through the lunar Alps. Both show well a day after first quarter, when the low sun fills the valley with shadow.',
      best: 'Best: Sep 19–20 · 9mm (100×)',
    },
    {
      name: 'Gassendi',
      desc: 'A 110km crater on the northern edge of Mare Humorum, its floor cracked by a network of fine rilles and dotted with small central peaks. The southern wall has been partly flooded by the lava of Humorum, so it looks like a ring sitting at the edge of a dark sea. Best around day 10–11 of the Moon.',
      best: 'Best: Sep 21–22 · 9mm (100×)',
    },
    {
      name: 'Aristarchus',
      desc: 'The brightest spot on the Moon — a 40km crater so reflective it can be seen even on the dark part of the Moon by earthshine. Next to it, Schröter\'s Valley winds away like a dry riverbed, the largest sinuous rille on the Moon. Look in the dark Oceanus Procellarum in the west, a few days before full.',
      best: 'Best: Sep 23–24 · 9mm (100×)',
    },
  ],

  // ── PLANNER ────────────────────────────────────────────────────────────────
  planner: [
    {
      dates:   'Sep 1–4',
      targets: 'Venus + Spica at dusk, M92, M16, ε Lyrae, Saturn later',
      time:    '7:30–10pm',
      note:    'Moon rises 9–11pm — dark early evenings',
      type:    'normal',
    },
    {
      dates:   'Sep 5–9',
      targets: '★ All deep sky — M92, M16, M56, M71, NGC 6826, M39',
      time:    '7:30pm–midnight',
      note:    'Moon rises after midnight; Moon near Mars & Jupiter before dawn',
      type:    'best',
    },
    {
      dates:   'Sep 10–16',
      targets: '★ All deep sky, Saturn; crescent Moon + Venus Sep 14',
      time:    '7:30pm–1am',
      note:    'New Moon Sep 11 — darkest skies',
      type:    'best',
    },
    {
      dates:   'Sep 17–21',
      targets: 'Moon terminator, ε Lyrae, NGC 6826, Saturn',
      time:    '7:30–11pm',
      note:    'First quarter Sep 19 — crater detail',
      type:    'normal',
    },
    {
      dates:   'Sep 22–28',
      targets: 'Harvest Moon, Saturn, ε Lyrae, M39',
      time:    '8pm–midnight',
      note:    'Full Moon Sep 26 — bright targets only',
      type:    'warn',
    },
    {
      dates:   'Sep 29–30',
      targets: 'Saturn near opposition, M92, ε Lyrae',
      time:    '7–8:30pm · then Saturn',
      note:    'Moon rises 7:30–8:30pm',
      type:    'normal',
    },
  ],
  plannerFooter: 'Venus → low W at dusk, sets ~8pm mid-month · M92 → high WNW at 9pm · M16 → SW, look by 8:30pm · ε Lyr, M56, M71 → near the zenith 8–9pm · NGC 6826 → high N · M39 → high NE, near the zenith after 10pm · Saturn → rises E ~7:30pm mid-month, due south ~1:30am · Mars & Jupiter → E before dawn',

  // ── PLANETS ────────────────────────────────────────────────────────────────
  planets: [
    {
      name: 'Saturn',
      ease: 5,
      rows: [
        ['Constellation',     'Pisces → Cetus (on the border)'],
        ['Visible',           'Mid-evening → dawn'],
        ['Rises',             '~8:30pm (Sep 1) → ~6:30pm (Sep 30)'],
        ['Brightness',        'mag +0.5 → +0.3'],
        ['At 36× (25mm)',    'Ringed disc, Titan nearby'],
        ['At 100× (9mm)',    'Rings ~8° open, disc ~19″'],
      ],
      note: 'Saturn is heading for opposition on Oct 4, so September is already an excellent month for it. It rises in the east around sunset by the end of the month and is highest in the south around 1:30am mid-month. The rings are tilted only about 8° toward us — a thin, bright ellipse rather than the wide-open rings of a few years ago — and they narrow slightly through the month. Look for Titan (mag 8.5) within a few ring-widths of the planet.',
    },
    {
      name: 'Venus',
      ease: 3,
      rows: [
        ['Constellation',     'Virgo'],
        ['Visible',           'Dusk, low W'],
        ['Sets',              '~8:30pm (Sep 1) → ~7pm (Sep 30)'],
        ['Brightness',        'mag −4.4 → −4.5'],
        ['At 36× (25mm)',    'Growing crescent, ~31″ → 48″'],
        ['At 100× (9mm)',    'Crescent, 39% → 15% lit'],
      ],
      note: 'Venus is swinging back toward the Sun and turning into a big, thin crescent — a lovely sight even at 36×. It is at its brightest around Sep 19–22. The catch is height: half an hour after sunset it is only about 15° up on Sep 1 and under 5° by Sep 30, so you need a clear western horizon. Look early, while the sky is still blue; the glare is less and the crescent sharper.',
    },
    {
      name: 'Jupiter',
      ease: 3,
      rows: [
        ['Constellation',     'Cancer → Leo'],
        ['Visible',           'Before dawn, E'],
        ['Rises',             '~4am (Sep 1) → ~2:30am (Sep 30)'],
        ['Brightness',        'mag −1.7'],
        ['At 36× (25mm)',    'Disc + 4 Galilean moons'],
        ['At 100× (9mm)',    'Two main belts, ~32″'],
      ],
      note: 'Jupiter is back in the morning sky after its July conjunction with the Sun. It rises a little earlier each night and by late September is about 40° up in the east before dawn. The disc is still smallish (about 32″) but the belts and moons are clear at 100×. It will be much better placed in the evenings from December onward.',
    },
    {
      name: 'Mars',
      ease: 2,
      rows: [
        ['Constellation',     'Gemini → Cancer'],
        ['Visible',           'After midnight → dawn'],
        ['Rises',             '~1:40am (Sep 1) → ~1am (Sep 30)'],
        ['Brightness',        'mag +1.2 → +1.1'],
        ['At 36× (25mm)',    'Orange point'],
        ['At 100× (9mm)',    'Tiny gibbous disc, ~5″'],
      ],
      note: 'Mars is far away on the other side of its orbit and shows only a tiny orange disc about 5″ across — no surface detail yet. It is worth a look mainly to follow it: it moves from Gemini into Cancer this month, passes about 6° south of Pollux around Sep 17, and heads for the Beehive Cluster in mid-October. It grows steadily toward its February 2027 opposition.',
    },
  ],

  // ── EVENTS ─────────────────────────────────────────────────────────────────
  events: [
    {
      type:  'best',
      title: '★ Crescent Moon meets Venus — dusk, Sep 14',
      body:  'A thin crescent Moon (13% lit) sits about half a degree from brilliant Venus in the west-south-west at sunset on Sep 14. Around 6:45pm they are about 14° up — the Moon and Venus fit in the same 25mm field, Venus a tiny crescent next to the bigger one. Look early: by 7:15pm they are only 8° up. (Earlier, around 5:30pm, they are even closer, but the Sun is still up — never sweep the scope near the Sun.)',
    },
    {
      type:  'best',
      title: '★ Saturn all month — opposition Oct 4',
      body:  'Saturn reaches opposition on Oct 4, so September already shows it at almost its best: bright (mag +0.3), 19.5″ across, and up most of the night. The narrow rings and Titan are easy at 36×; on steady nights at 100× look for the Cassini Division at the ring tips and the shadow of the globe on the rings.',
    },
    {
      type:  'info',
      title: 'Venus passes Spica — evenings of Sep 1–2',
      body:  'Venus passes about 1.5° from Spica, Virgo\'s brightest star, low in the west-south-west after sunset on Sep 1 and 2. Spica is the much fainter star just above Venus, both about 15° up half an hour after sunset. Both fit in the finder; the scope shows the difference between a planet\'s disc and a star\'s point.',
    },
    {
      type:  'info',
      title: 'Neptune at opposition — Sep 26',
      body:  'Neptune is opposite the Sun on Sep 26, in Pisces about 9° west of Saturn. At mag 7.8 it is far below naked-eye brightness but easy in the 25mm once you know which "star" it is — you need a finder chart from a planetarium app. At 100× it shows a tiny blue-grey disc only 2.4″ across, not quite a point. The full Moon nearby makes it harder that week, so try Sep 10–20.',
    },
    {
      type:  'info',
      title: 'Equinox Sep 23 and the Harvest Moon Sep 26',
      body:  'The autumn equinox falls at 5:35am IST on Sep 23, when day and night are nearly equal. The full Moon closest to it, the Harvest Moon, is full at 10:19pm IST on Sep 26. Around this time of year the Moon rises only about 30 minutes later each night (Sep 24–28), so there are several evenings of bright moonrise soon after sunset.',
    },
  ],

  // ── OBJECTS — ordered west to east ────────────────────────────────────────
  objects: [
    {
      id:       'm92',
      navLabel: 'M92',
      name:     'M92 — Hercules\' other globular',
      type:     'Globular cluster · Hercules · mag 6.4 · ~26,700 ly',
      ease:     4,
      warning:  null,
      meta: [
        ['Best dates', 'Sep 1–16'],
        ['Best time',  '7:30–9:30pm (transit ~6pm)'],
        ['Direction',  'High W → WNW, ~55° at 9pm'],
        ['Start with', '25mm (36×)'],
        ['Then try',   '9mm (100×)'],
        ['Moon caution','Bright enough for some moonlight'],
      ],
      description: 'Often skipped because M13 is so close, but M92 is nearly as bright and very rewarding. At 36× it is a round ball of light with a very bright, compact core — smaller and more concentrated than M13. At 100× the edges turn grainy and a few of the outer stars resolve on a steady, dark night. It is one of the oldest objects in the galaxy, about 13 billion years old.',
      finder:   'Find the Keystone of Hercules, the lopsided square of four stars between Vega and Arcturus. From its north-east corner star, Pi Herculis, go about 6° north (toward Draco). Sweep with the 25mm — M92 is a bright fuzzy "star" in an empty patch of sky.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m92', label: '25mm · 36×\nbright compact core, grainy edge' },
      ],
    },

    {
      id:       'm16',
      navLabel: 'M16',
      name:     'M16 — Eagle Nebula',
      type:     'Cluster + nebula · Serpens · mag 6.4 · ~5,700 ly',
      ease:     3,
      warning:  '⚠ Nebula is faint — needs a moonless night (Sep 4–16) and an early start',
      meta: [
        ['Best dates', 'Sep 4–16'],
        ['Best time',  '7:30–9pm (transit ~7pm)'],
        ['Direction',  'S → SW, ~44° at best'],
        ['Use',        '25mm (36×)'],
        ['Look for',   'Cluster in a faint glow'],
        ['Needs',      'Dark sky, averted vision'],
      ],
      description: 'The cloud behind Hubble\'s famous "Pillars of Creation". In a 114mm the young star cluster (NGC 6611) is the easy part: a loose scatter of 20–30 stars in a small group. With averted vision on a dark night a faint grey glow surrounds them, larger than the cluster, with a darker notch near the centre where the pillars are. The pillars themselves need large telescopes or long photographs — enjoy the cluster and the hint of nebula.',
      finder:   'Find M17 (the Swan Nebula, from August) at the top of the Sagittarius star clouds. M16 is about 2.5° north of M17 — two 25mm fields. Move straight up from M17 and the small cluster appears.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m16', label: '25mm · 36×\nyoung cluster, faint glow around it' },
      ],
    },

    {
      id:       'eps_lyr',
      navLabel: 'ε Lyr',
      name:     'ε Lyrae — the Double Double',
      type:     'Quadruple star · Lyra · mag 4.7 + 4.6 · ~160 ly',
      ease:     3,
      warning:  null,
      meta: [
        ['Best dates', 'Sep 1–30'],
        ['Best time',  '7:30–10pm (transit ~7:30pm)'],
        ['Direction',  'Nearly overhead'],
        ['Use',        '9mm (100×)'],
        ['Seeing',     'Steady air — pairs ~2.3″'],
        ['Moon caution','Any phase fine'],
      ],
      description: 'A classic test for a small telescope. In the finder ε Lyrae is a wide pair of stars 3.5′ apart (sharp eyes can split it with no optics). At 36× it is two clean white stars. At 100× each of those splits again into two, about 2.3″ apart — four stars in all, like two pairs of tiny headlights. The two close pairs are tilted at different angles to each other. If they only look like little ovals, wait for a steadier moment.',
      finder:   'Find Vega, the brilliant white star nearly overhead. ε Lyrae is the faint star about 1.7° to its east-north-east, one corner of a small triangle with Vega and Zeta Lyrae. Centre it in the 25mm, then switch to the 9mm.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_eps_lyr', label: '9mm · 100×\ntwo pairs, each split in two' },
      ],
    },

    {
      id:       'm56',
      navLabel: 'M56',
      name:     'M56 — Lyra globular',
      type:     'Globular cluster · Lyra · mag 8.3 · ~32,900 ly',
      ease:     3,
      warning:  '⚠ Faint — best on a moonless night',
      meta: [
        ['Best dates', 'Sep 4–16'],
        ['Best time',  '8–10:30pm (transit ~8pm)'],
        ['Direction',  'Nearly overhead'],
        ['Start with', '25mm (36×)'],
        ['Then try',   '9mm (100×)'],
        ['Needs',      'Dark sky'],
      ],
      description: 'A small, faint globular cluster set in a rich Milky Way star field. At 36× it is a soft round glow, smaller and much fainter than M92, with no bright core, surrounded by many field stars. At 100× it looks slightly grainy around the edges. Its light has travelled about 33,000 years — half as far again as M13\'s. The pleasure here is the setting: a faint glow among a sprinkling of stars.',
      finder:   'M56 lies almost exactly halfway between Albireo (the head of the Swan, Beta Cygni) and Sulafat (Gamma Lyrae, the lower left star of Lyra\'s parallelogram). Point halfway between them and sweep slowly with the 25mm.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m56', label: '25mm · 36×\nsoft glow in a rich star field' },
      ],
    },

    {
      id:       'ngc6826',
      navLabel: 'NGC 6826',
      name:     'NGC 6826 — Blinking Planetary',
      type:     'Planetary nebula · Cygnus · mag 8.8 · ~2,000 ly',
      ease:     3,
      warning:  null,
      meta: [
        ['Best dates', 'Sep 1–30'],
        ['Best time',  '8–11pm (transit ~8:30pm)'],
        ['Direction',  'High N, ~72° at best'],
        ['Start with', '25mm (36×)'],
        ['Then try',   '9mm (100×)'],
        ['Trick',      'Look straight, then aside'],
      ],
      description: 'A small blue-green disc with a bright central star, and a famous trick. Look straight at it and the central star dominates — the nebula seems to fade away. Look slightly to one side (averted vision) and the round glow pops back. Switching between the two makes it "blink" on and off. At 100× the disc is about 27″ across. Works even with some moonlight.',
      finder:   'Find Delta Cygni, the bright star on the western wing of the Swan (Northern Cross). Go about 5° north to Theta Cygni (mag 4.5). NGC 6826 is about 1.4° east of Theta Cygni, near the yellow pair 16 Cygni. Look in the 25mm for a "star" that looks fuzzy and greenish.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_ngc6826', label: '25mm · 36×\ngreenish disc with a bright centre' },
      ],
    },

    {
      id:       'm71',
      navLabel: 'M71',
      name:     'M71 — Sagitta globular',
      type:     'Globular cluster · Sagitta · mag 8.2 · ~13,000 ly',
      ease:     3,
      warning:  null,
      meta: [
        ['Best dates', 'Sep 4–16'],
        ['Best time',  '8–10:30pm (transit ~8:40pm)'],
        ['Direction',  'High S, ~77° at best'],
        ['Start with', '25mm (36×)'],
        ['Then try',   '9mm (100×)'],
        ['Needs',      'Darker sky for the halo'],
      ],
      description: 'An unusual globular cluster that looks more like a rich open cluster: it has no bright, dense core. At 36× it is a small, slightly patchy glow; at 100× it breaks into a grainy haze with several faint stars on top. Astronomers argued for decades over what kind of cluster it is — it is now known to be a loose globular about 12 billion years old.',
      finder:   'Find Sagitta, the small "arrow" of four stars between Albireo and Altair. M71 lies about halfway between the two stars of the arrow\'s shaft, Delta and Gamma Sagittae, just south of the line joining them.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m71', label: '25mm · 36×\nloose, grainy glow, no bright core' },
      ],
    },

    {
      id:       'm39',
      navLabel: 'M39',
      name:     'M39 — Pyramid Cluster',
      type:     'Open cluster · Cygnus · mag 4.6 · ~1,010 ly',
      ease:     5,
      warning:  null,
      meta: [
        ['Best dates', 'Sep 1–30'],
        ['Best time',  '8:30pm–midnight (transit ~10:20pm)'],
        ['Direction',  'High NE → overhead'],
        ['Use',        '25mm (36×)'],
        ['Size',       'About the size of the full Moon'],
        ['Moon caution','Bright enough for moonlight'],
      ],
      description: 'A big, bright, scattered cluster that fills much of the 25mm field. At 36× about two dozen stars of mixed brightness form a rough triangle, or pyramid, with a few brighter stars at its corners and a sprinkling of fainter ones inside. It sits on a rich Milky Way background. Low power is everything here — at 100× you only see part of it.',
      finder:   'Find Deneb, the bright star at the top of the Northern Cross. M39 is about 9° east-north-east of Deneb — roughly one fist at arm\'s length. It is visible to the naked eye from a dark site as a faint patch; sweep with the 25mm and it is unmistakable.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m39', label: '25mm · 36×\nbright, scattered triangle of stars' },
      ],
    },
  ],

  // ── GLOSSARY ───────────────────────────────────────────────────────────────
  glossary: [
    ['Magnitude (mag)',      'Brightness scale — lower is brighter. Sun −26, naked-eye limit ~6, your scope reaches ~12.'],
    ['Globular cluster',     'A ball of hundreds of thousands of very old stars. M92 is about 13 billion years old.'],
    ['Open cluster',         'A loose group of young stars born together. M39 and the cluster in M16 are examples.'],
    ['Planetary nebula',     'A shell of gas thrown off by a dying star. NGC 6826 "blinks" as you look straight at it and away.'],
    ['Averted vision',       'Looking slightly to one side of a faint object, so its light falls on the more sensitive edge of the eye.'],
    ['Double star',          'Two stars that look close together. ε Lyrae is a double whose two stars are each double.'],
    ['Opposition',           'When a planet is opposite the Sun in our sky — up all night and near its closest. Saturn on Oct 4, Neptune on Sep 26.'],
    ['Phase (Venus)',        'Like the Moon, Venus shows phases. As it swings toward Earth it becomes a bigger, thinner crescent.'],
    ['Equinox',              'One of two dates when the Sun crosses the celestial equator and day and night are nearly equal. Sep 23 this year.'],
    ['Harvest Moon',         'The full Moon nearest the autumn equinox. Its rises come only a little later each night.'],
  ],
  scopeLimitNote: 'Your 114mm f/7.9 reflector\'s limits: limiting magnitude ~12 under dark skies · max useful magnification ~230× (100× is the practical ceiling most nights) · 265× more light than the naked eye · resolving power ~1 arcsecond on the best nights · ε Lyrae\'s 2.3″ pairs are a fair test of the optics and the air · M16\'s Pillars of Creation and Neptune\'s moons are far beyond a small scope.',

  // ── CONDITIONS ─────────────────────────────────────────────────────────────
  darkSkyWindow: 'Sep 4–16',

}; // end SKY_DATA
