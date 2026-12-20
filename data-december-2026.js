// ─────────────────────────────────────────────────────────────────────────────
// data-december-2026.js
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
  month:       'December',
  year:        2026,
  hemisphere:  'northern',
  title:       'December Skies',
  titleItalic: 'Skies',
  subtitle:    'Northern Hemisphere · Interactive Guide',

  // ── MONTH CHARACTER ────────────────────────────────────────────────────────
  season:             'winter',
  seasonAccent:       '#4f6fb0',   // midnight blue — the long nights, Taurus & the Pleiades
  coverConstellation: 'taurus',    // Taurus and the Pleiades high in the evening
  starWarmBias:       0.25,        // winter — cool blue-white stars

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
  // Last Qtr Dec 1 (11:38am) · New Moon Dec 9 (6:21am) · First Qtr Dec 17 (11:12am) · Full Moon Dec 24 (6:58am, closest full Moon of the year) · Last Qtr Dec 31 (12:29am)
  moonPhases: [
    '🌗','🌘','🌘','🌘','🌘','🌘','🌘','🌑','🌑','🌒',
    '🌒','🌒','🌒','🌒','🌒','🌓','🌓','🌔','🌔','🌔',
    '🌔','🌔','🌕','🌕','🌖','🌖','🌖','🌖','🌖','🌗',
    '🌗',
  ],
  newMoonDay:  9,
  moonEvents: {
    lastQtr:  'Dec 1 & 31',
    newMoon:  'Dec 9',
    firstQtr: 'Dec 17',
    full:     'Dec 24',
  },

  // ── MOON FEATURES ──────────────────────────────────────────────────────────
  moonFeatures: [
    {
      name: 'Ptolemaeus, Alphonsus & Arzachel',
      desc: 'A north–south chain of three large craters near the centre of the Moon. Ptolemaeus (153km) has a smooth, flooded floor dotted with tiny craterlets that show only under a very low sun; Alphonsus has a central peak and a few dark patches; Arzachel is deep and sharp with terraced walls. When the first-quarter terminator runs down the chain the relief is superb at 100×.',
      best: 'Best: Dec 16–17 · 9mm (100×)',
    },
    {
      name: 'Clavius',
      desc: 'One of the largest craters on the near side, 225km across, in the rugged southern highlands. Its floor holds a curving line of smaller craters, getting smaller one after another — a lovely test of a steady night. Near first quarter it sits on the terminator with its walls throwing long shadows across the floor. Fine at 100×.',
      best: 'Best: Dec 17–18 · 9mm (100×)',
    },
    {
      name: 'Eratosthenes & the Apennines',
      desc: 'The Montes Apenninus form a 600km curve of mountains along the south-east shore of Mare Imbrium — the finest mountain range on the Moon. At their southern end sits Eratosthenes, a sharp 58km crater with a central peak. A day after first quarter the peaks cast long spiky shadows west across the mare. Wonderful at both powers.',
      best: 'Best: Dec 17–18 · 25mm (36×)',
    },
    {
      name: 'Aristarchus & Schröter\'s Valley',
      desc: 'Aristarchus is the brightest crater on the Moon — a small, dazzling white spot in the dark Oceanus Procellarum that stands out even near full Moon. Beside it, Schröter\'s Valley winds north as a long, snake-like channel, visible at 100× when the sun is low on it. Look for the subtle colour of the surrounding Aristarchus Plateau.',
      best: 'Best: Dec 20–22 · 9mm (100×)',
    },
  ],

  // ── PLANNER ────────────────────────────────────────────────────────────────
  planner: [
    {
      dates:   'Dec 1–4',
      targets: 'Saturn, M45, M1, Auriga clusters',
      time:    '7–11pm',
      note:    'Moon rises after midnight — dark evenings',
      type:    'normal',
    },
    {
      dates:   'Dec 5–12',
      targets: '★ All deep sky — M45, M38, M36, M37, M1',
      time:    '7pm–3am',
      note:    'New Moon Dec 9 — darkest skies',
      type:    'best',
    },
    {
      dates:   'Dec 13–15',
      targets: '★ Geminid meteors, Saturn, Pleiades',
      time:    '10pm–dawn',
      note:    'Geminids peak Dec 14; Moon sets ~10pm',
      type:    'best',
    },
    {
      dates:   'Dec 16–20',
      targets: 'Moon terminator, Saturn, Rigel',
      time:    '6:30–11pm',
      note:    'First quarter Dec 17 — crater detail',
      type:    'normal',
    },
    {
      dates:   'Dec 21–27',
      targets: 'Full Moon, Jupiter, Mars, bright doubles',
      time:    '9pm–1am',
      note:    'Closest full Moon of the year Dec 24',
      type:    'warn',
    },
    {
      dates:   'Dec 28–31',
      targets: 'Moon near Regulus & Jupiter at dawn Dec 28, Venus',
      time:    '4:30–6:30am · 7–10pm',
      note:    'Moon rises later each night',
      type:    'normal',
    },
  ],
  plannerFooter: 'Saturn → S at dusk, sets ~1:15am mid-month · M45 → overhead ~10:30pm · M1 & the Auriga clusters → high E at 9pm, near the zenith around midnight · Rigel → SE after 9pm, highest ~midnight · Jupiter → rises E ~10pm mid-month · Mars → rises E ~11pm · Venus → SE before dawn · Geminid radiant → NE at dusk, high by midnight',

  // ── PLANETS ────────────────────────────────────────────────────────────────
  planets: [
    {
      name: 'Saturn',
      ease: 5,
      rows: [
        ['Constellation',     'Cetus (on the Pisces border)'],
        ['Visible',           'Evening, high S at dusk'],
        ['Sets',              '~2:15am (Dec 1) → ~12:20am (Dec 31)'],
        ['Brightness',        'mag +0.7 → +0.8'],
        ['At 36× (25mm)',    'Small disc and ring line, Titan'],
        ['At 100× (9mm)',    'Rings ~6° open (narrowest of the season)'],
      ],
      note: 'Saturn is at its highest in the south at around 7:20pm mid-month, so it is the first target of the evening. Its rings are at their narrowest for this season — about 6° open — before slowly widening again in 2027. That makes the ring a fine bright line through the ball, a view you will not get again for many years. The planet stops moving westward against the stars around Dec 12 and starts drifting east again.',
    },
    {
      name: 'Jupiter',
      ease: 4,
      rows: [
        ['Constellation',     'Leo (3° from Regulus)'],
        ['Visible',           'Late evening → dawn'],
        ['Rises',             '~11pm (Dec 1) → ~9pm (Dec 31)'],
        ['Brightness',        'mag −2.1 → −2.2'],
        ['At 36× (25mm)',    'Disc + 4 Galilean moons'],
        ['At 100× (9mm)',    'Belts, festoons on steady nights, ~41″'],
      ],
      note: 'Jupiter now rises in the late evening and is high in the south before dawn. It stops on Dec 13 and begins moving westward (retrograde) — at that time it sits only about 3° from Regulus, a pretty naked-eye pairing. At 100× look for the Great Red Spot\'s pale "hollow" in the southern belt and for moon shadows crossing the disc. Best viewed after 1am when it is high.',
    },
    {
      name: 'Mars',
      ease: 3,
      rows: [
        ['Constellation',     'Leo'],
        ['Visible',           'Late evening → dawn'],
        ['Rises',             '~11:30pm (Dec 1) → ~10pm (Dec 31)'],
        ['Brightness',        'mag +0.5 → −0.1'],
        ['At 36× (25mm)',    'Bright orange point'],
        ['At 100× (9mm)',    'Small disc ~9″, polar cap hint'],
      ],
      note: 'Mars is brightening steadily — it passes mag 0 at the end of December — and its disc grows to about 9″. At 100× on a steady night you may see a brighter polar cap and a darker band across the disc, but this is still small. It sits east of Jupiter and Regulus in Leo; watch the three slowly change positions through the month.',
    },
    {
      name: 'Venus',
      ease: 4,
      rows: [
        ['Constellation',     'Virgo → Libra'],
        ['Visible',           'Dawn, SE'],
        ['Rises',             '~3:50am all month'],
        ['Brightness',        'mag −4.5 → −4.3'],
        ['At 36× (25mm)',    'Crescent → near half, ~40″ → 26″'],
        ['At 100× (9mm)',    'Phase ~27% → 48% lit'],
      ],
      note: 'Venus is the brilliant morning star, about 30–35° up in the south-east half an hour before sunrise — its highest of this apparition. Through the scope the crescent thickens toward a half-phase as Venus moves away from Earth, and the disc shrinks. Observe in the dawn twilight to cut the glare; a bright sky actually helps.',
    },
  ],

  // ── EVENTS ─────────────────────────────────────────────────────────────────
  events: [
    {
      type:  'best',
      title: '★ Geminid meteors — peak night Dec 14–15',
      body:  'The richest meteor shower of the year peaks around 7:30pm IST on Dec 14. In 2026 the timing is kind: the crescent Moon sets around 10pm, leaving a dark sky for the rest of the night. The radiant, near Castor in Gemini, rises in the north-east at dusk and is high by midnight, so the best rates come from about 10pm to 3am on Dec 14–15. Under a really dark sky the theoretical rate is ~150 an hour; from a real site expect several dozen an hour. Geminids are slower and often brighter than other showers. Dec 13–14 is also worth watching. No telescope needed.',
    },
    {
      type:  'info',
      title: 'Closest full Moon of the year — Dec 24',
      body:  'The Moon is full at 6:58am IST on Dec 24, and reaches perigee (its nearest point, 356,648km) about seven hours later. That makes it the largest and brightest full Moon of 2026 — a "supermoon", about 14% larger than a full Moon at its farthest. The difference is hard to see by eye, but the rising Moon on the evenings of Dec 23 and 24 is a fine sight. The bright Moon washes out faint objects for a week either side.',
    },
    {
      type:  'info',
      title: 'Moon, Regulus, Jupiter and Mars — before dawn, Dec 28',
      body:  'At about 4:30am on Dec 28 the waning gibbous Moon sits less than 2° from Regulus, with Jupiter about 4° away and Mars about 10° further east. A nice wide-field naked-eye group high in the south before dawn. Jupiter itself is only about 3° from Regulus all month.',
    },
    {
      type:  'info',
      title: 'Winter solstice — Dec 22',
      body:  'The Sun reaches its southernmost point at 2:20am IST on Dec 22. This is the longest night of the year: at our latitude full darkness lasts about 11 hours, from around 6:50pm to 5:50am. The Ursid meteors also peak on Dec 22, but the Moon is nearly full, so they are hard to see this year.',
    },
  ],

  // ── OBJECTS — ordered west to east ────────────────────────────────────────
  objects: [
    {
      id:       'm45',
      navLabel: 'M45',
      name:     'M45 — Pleiades',
      type:     'Open cluster · Taurus · mag 1.6 · ~444 ly',
      ease:     5,
      warning:  null,
      meta: [
        ['Best dates', 'Dec 1–15'],
        ['Best time',  '8pm–1am (transit ~10:30pm)'],
        ['Direction',  'High E → nearly overhead'],
        ['Use',        '25mm (36×)'],
        ['Size',       '~2° — just overfills the field'],
        ['Moon caution','The Moon passes close Dec 22–23'],
      ],
      description: 'The Seven Sisters are best at the lowest power you have. At 36× the bright blue-white stars spread right across the field and beyond, with dozens of fainter members between them. Sweep slowly around the cluster to take it all in. Under a very dark, clear sky a faint haze shows around Merope (the bottom-left bright star) — the reflection nebula NGC 1435 — but it is easily confused with dew or eyepiece glare, so check other stars too. Binoculars give the best overall view.',
      finder:   'No finding needed: the Pleiades are the small, tight dipper-shaped group of stars high in the east after dark, about the size of a thumbnail at arm\'s length. Point the scope straight at the middle of the group with the 25mm.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m45', label: '25mm · 36×\nblue-white dipper, faint haze' },
      ],
    },

    {
      id:       'rigel',
      navLabel: 'Rigel',
      name:     'Rigel — β Orionis',
      type:     'Double star · Orion · mag 0.1 + 6.7 · ~850 ly',
      ease:     3,
      warning:  null,
      meta: [
        ['Best dates', 'Dec 1–31'],
        ['Best time',  '10pm–2am (transit ~midnight)'],
        ['Direction',  'SE → S, ~50° at best'],
        ['Use',        '9mm (100×)'],
        ['Seeing',     'Needs steady air'],
        ['Separation', '9.5″ — tight against the glare'],
      ],
      description: 'Rigel is one of the most powerful stars in our part of the galaxy, a blue-white supergiant that blazes at the foot of Orion. At 36× the tiny companion is buried in the glare. At 100× on a steady night a faint point (mag 6.7) appears 9.5″ away, sitting just outside the bright glow — like a tiny moon next to a floodlight. When the air is unsteady it vanishes, so try several nights. Wait until Rigel is well up, around midnight.',
      finder:   'Rigel is the bright blue-white star at the lower right of Orion (the foot opposite Betelgeuse). Centre it in the 25mm, then switch to the 9mm and look just south-south-west of the star for the companion.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_rigel', label: '9mm · 100×\nblazing primary, faint close companion' },
      ],
    },

    {
      id:       'm38',
      navLabel: 'M38',
      name:     'M38 — Starfish Cluster',
      type:     'Open cluster · Auriga · mag 7.4 · ~3,500 ly',
      ease:     4,
      warning:  null,
      meta: [
        ['Best dates', 'Dec 1–15'],
        ['Best time',  '9pm–2am (transit ~12:15am)'],
        ['Direction',  'High E → overhead'],
        ['Start with', '25mm (36×)'],
        ['Then try',   '9mm (100×)'],
        ['Bonus',      'NGC 1907 in the same field'],
      ],
      description: 'The westernmost and loosest of the three Auriga clusters. At 36× it is a broad, even scatter of faint stars about the size of the Moon, with its brighter stars forming a rough cross or "starfish" shape. About half a degree to the south-south-west, in the same field, lies the small compact cluster NGC 1907 — a faint misty knot that only partly resolves at 100×. Comparing the pair is part of the fun.',
      finder:   'Find the big pentagon of Auriga, with Capella at its top. M38 lies near the middle of the pentagon, about 7° due north of Elnath (Beta Tauri, the star at the bottom of the pentagon that it shares with Taurus). Sweep the 25mm up from Elnath and the hazy patch appears.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m38', label: '25mm · 36×\ncross of stars + NGC 1907 haze' },
      ],
    },

    {
      id:       'm1',
      navLabel: 'M1',
      name:     'M1 — Crab Nebula',
      type:     'Supernova remnant · Taurus · mag 8.4 · ~6,500 ly',
      ease:     2,
      warning:  '⚠ Faint — needs a moonless night (Dec 3–13)',
      meta: [
        ['Best dates', 'Dec 3–13'],
        ['Best time',  '10pm–2am (transit ~12:20am)'],
        ['Direction',  'High E → near the zenith'],
        ['Start with', '25mm (36×)'],
        ['Then try',   '9mm (100×)'],
        ['Needs',      'Dark sky, averted vision'],
      ],
      description: 'The remains of a star that exploded in the year 1054, recorded by Chinese astronomers as a "guest star" bright enough to see by day. At 36× it is a small, faint, grey oval — like an out-of-focus comet with no tail. At 100× it grows into a clearer oval with uneven, slightly mottled edges. The famous crab-like filaments need big telescopes and long exposures; here it is about the history as much as the view.',
      finder:   'Find Zeta Tauri, the star at the tip of the southern (lower) horn of Taurus, about 15° east of Aldebaran, above Orion\'s raised arm. M1 is just over 1° north-west of Zeta. Put Zeta at the edge of the 25mm field and nudge north-west; look for a faint grey smudge.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m1', label: '9mm · 100×\nfaint grey oval, mottled edge' },
      ],
    },

    {
      id:       'm36',
      navLabel: 'M36',
      name:     'M36 — Pinwheel Cluster',
      type:     'Open cluster · Auriga · mag 6.3 · ~4,300 ly',
      ease:     5,
      warning:  null,
      meta: [
        ['Best dates', 'Dec 1–31'],
        ['Best time',  '9pm–2am (transit ~12:25am)'],
        ['Direction',  'High E → overhead'],
        ['Start with', '25mm (36×)'],
        ['Then try',   '9mm (100×)'],
        ['Needs',      'Works in some moonlight'],
      ],
      description: 'The smallest and brightest of the three Auriga clusters. At 36× a compact group of about a dozen bright blue-white stars stands out against a few fainter ones, scattered in curving lines like the arms of a pinwheel. At 100× it fills the field with crisp points and several close pairs. Bright enough to look good even with some moonlight.',
      finder:   'M36 is about 2.3° south-east of M38. From M38, nudge the 25mm south-east and the brighter, tighter M36 appears. Or start from Elnath and go about 6° north-north-east.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m36', label: '9mm · 100×\nbright stars in pinwheel arcs' },
      ],
    },

    {
      id:       'm37',
      navLabel: 'M37',
      name:     'M37 — Salt-and-Pepper Cluster',
      type:     'Open cluster · Auriga · mag 6.2 · ~4,500 ly',
      ease:     4,
      warning:  null,
      meta: [
        ['Best dates', 'Dec 3–15'],
        ['Best time',  '9:30pm–2am (transit ~12:40am)'],
        ['Direction',  'High E → overhead'],
        ['Start with', '25mm (36×)'],
        ['Then try',   '9mm (100×)'],
        ['Needs',      'Dark sky for the faint stars'],
      ],
      description: 'The richest of the Auriga trio and a real favourite. At 36× a large, granular glow of very many faint stars, evenly spread. At 100× it breaks into a rich field of hundreds of fine points, like salt spilled on black velvet, with a slightly orange star near the middle. The contrast between the "busy" M37 and the bolder M36 is striking. Give your eyes time to adapt and more stars keep appearing.',
      finder:   'M37 is about 3.7° south-east of M36, just outside the Auriga pentagon toward Gemini. From Elnath, go about 7° north-east. The three clusters M38, M36 and M37 lie in a gentle arc about 6° long, so you can hop from one to the next with the 25mm.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m37', label: '9mm · 100×\nrich fine stars, orange centre star' },
      ],
    },
  ],

  // ── GLOSSARY ───────────────────────────────────────────────────────────────
  glossary: [
    ['Magnitude (mag)',      'Brightness scale — lower is brighter. Sun −26, naked-eye limit ~6, your scope reaches ~12.'],
    ['Open cluster',         'A loose group of young stars born together. The Pleiades and the three Auriga clusters are December\'s best.'],
    ['Supernova remnant',    'The expanding cloud left after a star explodes. M1, the Crab Nebula, is the remains of a supernova seen in 1054.'],
    ['Reflection nebula',    'Dust that shines by reflecting nearby starlight, usually bluish. The faint haze around Merope in the Pleiades is one.'],
    ['Double star',          'Two stars that look like one to the eye but split in a telescope. Rigel\'s faint companion is a test of steady air.'],
    ['Seeing',               'How steady the air is. Good seeing keeps stars sharp; bad seeing makes them boil and hides close pairs.'],
    ['ZHR',                  'Zenithal hourly rate — how many meteors one observer would see in a perfect dark sky with the radiant overhead. Real counts are lower.'],
    ['Perigee',              'The point in the Moon\'s orbit nearest to Earth. A full Moon near perigee is called a supermoon.'],
    ['Solstice',             'When the Sun reaches its farthest point south (December) or north (June). Dec 22 brings the longest night.'],
    ['Retrograde motion',    'When a planet seems to move backward (westward) against the stars as Earth overtakes it. Jupiter starts on Dec 13.'],
    ['Averted vision',       'Looking slightly to one side of a faint object to use the eye\'s more sensitive rod cells. Essential for M1.'],
  ],
  scopeLimitNote: 'Your 114mm f/7.9 reflector\'s limits: limiting magnitude ~12 under dark skies · max useful magnification ~230× (100× is the practical ceiling most nights) · 265× more light than the naked eye · resolving power ~1 arcsecond on the best nights · M1\'s filaments need large apertures and filters — expect a soft grey oval · Rigel\'s companion shows only on steady nights at 100×.',

  // ── CONDITIONS ─────────────────────────────────────────────────────────────
  darkSkyWindow: 'Dec 3–13',

}; // end SKY_DATA
