// ─────────────────────────────────────────────────────────────────────────────
// data-january-2027.js
// Month-specific astronomical data for the Clear Skies PWA engine.
// The engine (app.js) never changes. Drop this file to update the app.
//
// Sources cross-checked for this edition (times IST, site ~32.2°N 76.5°E):
//   Moon phases & apsides — USNO + Skyfield (DE421) + PyEphem
//   Planet events          — NAOJ Celestial Phenomena + Skyfield
//   Meteor showers         — IMO 2027 Meteor Shower Calendar
// ─────────────────────────────────────────────────────────────────────────────

window.SKY_DATA = {

  // ── IDENTITY ───────────────────────────────────────────────────────────────
  month:       'January',
  year:        2027,
  hemisphere:  'northern',
  title:       'January Skies',
  titleItalic: 'Skies',
  subtitle:    'Northern Hemisphere · Interactive Guide',

  // ── MONTH CHARACTER ────────────────────────────────────────────────────────
  season:             'winter',
  seasonAccent:       '#6aa6cf',   // icy sky-blue — cold clear nights, Orion due south
  coverConstellation: 'orion',     // Orion due south in the late evening
  starWarmBias:       0.2,         // deep winter — crisp blue-white stars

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
  // New Moon Jan 8 (1:54am) · First Qtr Jan 16 (2:04am) · Full Moon Jan 22 (5:47pm, near perigee) · Last Qtr Jan 29 (4:25pm)
  moonPhases: [
    '🌘','🌘','🌘','🌘','🌘','🌑','🌑','🌑','🌒','🌒',
    '🌒','🌒','🌒','🌒','🌓','🌓','🌔','🌔','🌔','🌔',
    '🌕','🌕','🌖','🌖','🌖','🌖','🌖','🌖','🌗','🌘',
    '🌘',
  ],
  newMoonDay:  8,
  moonEvents: {
    newMoon:  'Jan 8',
    firstQtr: 'Jan 16',
    full:     'Jan 22',
    lastQtr:  'Jan 29',
  },

  // ── MOON FEATURES ──────────────────────────────────────────────────────────
  moonFeatures: [
    {
      name: 'Langrenus & Petavius',
      desc: 'Two big craters close to the Moon\'s eastern edge, best on a young crescent. Langrenus (132km) has bright terraced walls and a central peak; Petavius (177km), further south, has a domed floor with a central mountain group and a long rille running from the peaks to the wall — visible at 100× under a low sun. Foreshortening makes both look oval.',
      best: 'Best: Jan 11–12 · 9mm (100×)',
    },
    {
      name: 'Hyginus & Ariadaeus Rilles',
      desc: 'Two long, narrow clefts on the plains near the centre of the Moon — among the few rilles a 114mm can show. The Hyginus Rille bends at a small crater halfway along; the Ariadaeus Rille runs almost dead straight for about 250km. They show as fine dark threads at 100× when the terminator is close, just before first quarter.',
      best: 'Best: Jan 14–15 · 9mm (100×)',
    },
    {
      name: 'Tycho',
      desc: 'An 85km crater in the southern highlands with sharp terraced walls and a bright central peak. A couple of days after first quarter the low sun gives it deep shadows; as the Moon fills toward full, its huge system of bright rays spreads across the whole disc and Tycho becomes the most obvious crater on the Moon.',
      best: 'Best: Jan 17–19 · 9mm (100×)',
    },
    {
      name: 'Grimaldi',
      desc: 'A large, very dark-floored basin (about 170km) near the western edge of the Moon — the darkest patch on the near side. It shows best a day or two before full, when the terminator has moved west and the low sun picks out its broken outer rim. Its dark floor stands out clearly even at 36×.',
      best: 'Best: Jan 20–21 · 25mm (36×)',
    },
  ],

  // ── PLANNER ────────────────────────────────────────────────────────────────
  planner: [
    {
      dates:   'Jan 1–5',
      targets: 'Saturn, M42, M45; Quadrantids before dawn Jan 4',
      time:    '7pm–midnight · 3–6am',
      note:    'Moon rises after 1am — dark evenings',
      type:    'normal',
    },
    {
      dates:   'Jan 6–11',
      targets: '★ All deep sky — M42, M78, M35, M41, NGC 2392',
      time:    '7pm–3am',
      note:    'New Moon Jan 8 — darkest skies',
      type:    'best',
    },
    {
      dates:   'Jan 12–15',
      targets: 'Saturn, crescent Moon, Orion and Gemini later',
      time:    '9pm–2am',
      note:    'Crescent Moon sets 10pm–midnight',
      type:    'normal',
    },
    {
      dates:   'Jan 16–20',
      targets: 'Moon terminator, Jupiter, Mars, Castor',
      time:    '7pm–midnight',
      note:    'First quarter Jan 16 — crater detail',
      type:    'normal',
    },
    {
      dates:   'Jan 21–26',
      targets: 'Full Moon, Jupiter, Mars, Castor, Sigma Orionis',
      time:    '8pm–1am',
      note:    'Full Moon Jan 22 — bright targets only',
      type:    'warn',
    },
    {
      dates:   'Jan 27–31',
      targets: '★ Jupiter, Mars, M42, M35 in dark evenings',
      time:    '7–11pm',
      note:    'Moon rises after 11pm',
      type:    'best',
    },
  ],
  plannerFooter: 'Saturn → SW at dusk, sets ~11:20pm mid-month · M42/σ Ori/M78 → SE at 8pm, due south ~10:20pm · M35 → high E, overhead ~11pm · M41 → low S around 11:30pm · NGC 2392 & Castor → E at 9pm, near the zenith after midnight · Jupiter → rises ENE ~8pm mid-month · Mars → rises E ~9pm · Venus → SE before dawn',

  // ── PLANETS ────────────────────────────────────────────────────────────────
  planets: [
    {
      name: 'Jupiter',
      ease: 5,
      rows: [
        ['Constellation',     'Leo (5° from Regulus)'],
        ['Visible',           'Mid-evening → dawn'],
        ['Rises',             '~9pm (Jan 1) → ~6:50pm (Jan 31)'],
        ['Brightness',        'mag −2.3 → −2.4'],
        ['At 36× (25mm)',    'Big disc + 4 Galilean moons'],
        ['At 100× (9mm)',    'Belts, festoons, Red Spot hollow, ~44″'],
      ],
      note: 'Jupiter is approaching its Feb 11 opposition and is already almost as big and bright as it gets. By late January it rises soon after sunset and is high in the south around 2–3am. At 100× the two main belts are obvious and on steady nights they show knots and dark festoons. Watch the moons night to night, and look for the black dot of a moon\'s shadow crossing the disc — the transits are listed in most planetarium apps.',
    },
    {
      name: 'Mars',
      ease: 3,
      rows: [
        ['Constellation',     'Leo'],
        ['Visible',           'Late evening → dawn'],
        ['Rises',             '~10pm (Jan 1) → ~7:50pm (Jan 31)'],
        ['Brightness',        'mag −0.1 → −0.8'],
        ['At 36× (25mm)',    'Bright orange-red point'],
        ['At 100× (9mm)',    'Disc ~11″, polar cap and dark areas'],
      ],
      note: 'Mars stops around Jan 11 and starts moving westward (retrograde) as Earth catches up with it before the February opposition. The disc reaches about 11–12″ — enough at 100× on a steady night to show the white north polar cap and the darker markings. Let it climb high (after midnight) before trying for detail.',
    },
    {
      name: 'Saturn',
      ease: 4,
      rows: [
        ['Constellation',     'Cetus (on the Pisces border)'],
        ['Visible',           'Evening, SW'],
        ['Sets',              '~12:15am (Jan 1) → ~10:30pm (Jan 31)'],
        ['Brightness',        'mag +0.8 → +0.9'],
        ['At 36× (25mm)',    'Small disc and ring line, Titan'],
        ['At 100× (9mm)',    'Rings ~7° open, disc ~17″'],
      ],
      note: 'Saturn is now an early-evening object, highest in the south at dusk and sinking into the south-west. Look at it first thing after dark, while it is still about 50° up. The rings are slowly opening again after December\'s minimum, but are still narrow.',
    },
    {
      name: 'Venus',
      ease: 4,
      rows: [
        ['Constellation',     'Libra → Ophiuchus'],
        ['Visible',           'Dawn, SE'],
        ['Rises',             '~3:50am (Jan 1) → ~4:20am (Jan 31)'],
        ['Brightness',        'mag −4.3 → −4.1'],
        ['At 36× (25mm)',    'Small half-lit disc, ~26″ → 19″'],
        ['At 100× (9mm)',    'Half phase Jan 3 → gibbous'],
      ],
      note: 'Venus is at greatest western elongation on Jan 3, 47° from the Sun, and shows a half-lit "quarter moon" phase in the telescope. It is about 30° up in the south-east half an hour before sunrise. Over the month it turns gibbous and shrinks as it moves away from us.',
    },
  ],

  // ── EVENTS ─────────────────────────────────────────────────────────────────
  events: [
    {
      type:  'best',
      title: '★ Quadrantid meteors — before dawn, Jan 4',
      body:  'The Quadrantids are one of the year\'s strongest showers (ZHR 80 under ideal skies, sometimes more), but their peak is sharp — only a few hours. In 2027 it falls around 8:55am IST on Jan 4, in daylight for us, so the best chance is the dark hours before dawn on Jan 4, from about 3am to 6am, when the radiant (in northern Boötes, near the end of the Plough\'s handle) is high in the north-east. Rates will be lower than at the peak — perhaps 15–30 an hour from a dark site. A thin crescent Moon rises around 4:30am but hardly matters.',
    },
    {
      type:  'info',
      title: 'Venus at greatest western elongation — Jan 3',
      body:  'Venus reaches 47° west of the Sun on Jan 3, its farthest from the Sun in this morning apparition. Through the scope it shows a half phase, like a tiny first-quarter Moon (the exact half phase may come a few days earlier or later — an effect observers have noticed for centuries). Look in the south-east in the hour before sunrise.',
    },
    {
      type:  'info',
      title: 'Full Moon near perigee — Jan 22',
      body:  'The Moon reaches perigee (357,288km) about 14 hours before it is full at 5:47pm IST on Jan 22, so this is another "supermoon", only a little smaller than December\'s. It rises in the east-north-east at sunset in Cancer. On the morning of Jan 24 the waning Moon passes about 2° from Jupiter, in the west before dawn.',
    },
    {
      type:  'info',
      title: 'Mars turns retrograde — Jan 11',
      body:  'Around Jan 11 Mars stops moving eastward against the stars of Leo and starts drifting west. This backward "retrograde" loop happens every time Earth overtakes Mars on the inside track, and it means opposition is about five weeks away (Feb 19). Jupiter, also in Leo, has been moving retrograde since mid-December. Sketch the positions of Mars, Jupiter and Regulus every week to see the planets move.',
    },
  ],

  // ── OBJECTS — ordered west to east ────────────────────────────────────────
  objects: [
    {
      id:       'm42',
      navLabel: 'M42',
      name:     'M42 — Orion Nebula & Trapezium',
      type:     'Emission nebula · Orion · mag 4.0 · ~1,340 ly',
      ease:     5,
      warning:  null,
      meta: [
        ['Best dates', 'Jan 1–31 (darkest Jan 2–12)'],
        ['Best time',  '8pm–midnight (transit ~10:20pm)'],
        ['Direction',  'SE → due south, ~52° at best'],
        ['Start with', '25mm (36×)'],
        ['Then try',   '9mm (100×) for the Trapezium'],
        ['Needs',      'Works even in moonlight'],
      ],
      description: 'The finest nebula in the sky for any telescope. At 36× a big glowing cloud spreads out like a bird with outstretched wings, with a dark notch (the "Fish\'s Mouth") cutting into its bright core. Fainter wisps curl around the edges, and the small comma of M43 sits just to the north. At 100× the four stars of the Trapezium, the young stars that light the whole cloud, stand clearly in the dark notch — on an excellent night look for a faint fifth star. The nebula is grey-green to the eye; its red colour only shows in photographs.',
      finder:   'Below Orion\'s Belt hangs the Sword, a short line of three "stars" running south. The middle one is fuzzy to the naked eye — that is M42. Point straight at it with the 25mm. No star-hopping needed.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m42', label: '25mm · 36×\nbright wings, Trapezium in the core' },
      ],
    },

    {
      id:       'sigma_ori',
      navLabel: 'σ Ori',
      name:     'σ Orionis — Multiple star',
      type:     'Multiple star · Orion · mag 3.8 · ~1,260 ly',
      ease:     4,
      warning:  null,
      meta: [
        ['Best dates', 'Jan 1–31'],
        ['Best time',  '8:30pm–midnight (transit ~10:25pm)'],
        ['Direction',  'SE → due south'],
        ['Use',        '9mm (100×)'],
        ['Seeing',     'Steady air for the close star'],
        ['Moon caution','Fine in moonlight'],
      ],
      description: 'A little stellar family next to Orion\'s Belt. At 36× the bright primary has two fainter companions strung out on one side, 13″ and 41″ away (both about mag 6.6), so it looks like a tiny line of three. At 100× a fourth, fainter star appears closer in, about 11″ from the primary. About 3′ away sits Struve 761, a neat faint triple in a short line — two multiple systems in one field. The whole group belongs to a very young star cluster around σ Ori.',
      finder:   'Find Alnitak, the easternmost (left-hand) star of Orion\'s Belt. σ Orionis is the 4th-magnitude star just under 1° south-west of Alnitak, just below the Belt. Centre it in the 25mm, then switch to the 9mm.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_sigma_ori', label: '9mm · 100×\nbright primary, companions + Σ761' },
      ],
    },

    {
      id:       'm78',
      navLabel: 'M78',
      name:     'M78 — Reflection Nebula',
      type:     'Reflection nebula · Orion · mag 8.3 · ~1,350 ly',
      ease:     3,
      warning:  '⚠ Faint — needs a moonless night (Jan 2–12 or Jan 27–31)',
      meta: [
        ['Best dates', 'Jan 2–12'],
        ['Best time',  '8:30pm–midnight (transit ~10:30pm)'],
        ['Direction',  'SE → due south, ~58° at best'],
        ['Start with', '25mm (36×)'],
        ['Then try',   '9mm (100×)'],
        ['Needs',      'Dark sky, averted vision'],
      ],
      description: 'The brightest reflection nebula in the sky — dust lit by nearby stars rather than glowing itself. At 36× it looks like a small comet: a soft fan-shaped glow with two faint stars embedded at its head. At 100× the two stars are clear and the fan widens and fades to the south-east. A nice contrast to M42: this one is starlight bouncing off dust.',
      finder:   'Start at Alnitak, the left-hand star of Orion\'s Belt. M78 is about 2.5° north-east of it — less than two 25mm fields. Hop from Alnitak toward Betelgeuse and look for a small comet-like smudge with two stars in it.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m78', label: '9mm · 100×\ncomet-like fan, two stars at its head' },
      ],
    },

    {
      id:       'm35',
      navLabel: 'M35',
      name:     'M35 — Gemini Cluster',
      type:     'Open cluster · Gemini · mag 5.3 · ~2,970 ly',
      ease:     5,
      warning:  null,
      meta: [
        ['Best dates', 'Jan 1–31'],
        ['Best time',  '9pm–1am (transit ~10:55pm)'],
        ['Direction',  'High E → nearly overhead'],
        ['Use',        '25mm (36×)'],
        ['Bonus',      'NGC 2158 in the same field'],
        ['Moon caution','Best away from full Moon'],
      ],
      description: 'A big, rich cluster that fills the 25mm field — about the size of the full Moon. At 36× dozens of stars of mixed brightness sit in curving chains, with a sprinkling of fainter ones between. Just to the south-west, in the same field, is NGC 2158: a tiny, faint, misty patch. It is a much older and roughly four times more distant cluster, so its stars are too faint to resolve — the pair shows two clusters at very different depths in one view.',
      finder:   'Find Castor and Pollux, then follow the line of stars from Castor down to the "feet" of Gemini. The western foot has two stars, Propus (Eta Geminorum) and Tejat (Mu). M35 is about 2.3° north-west of Propus — a naked-eye haze from a dark site and obvious in the 25mm.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m35', label: '25mm · 36×\nrich chains + NGC 2158 haze' },
      ],
    },

    {
      id:       'm41',
      navLabel: 'M41',
      name:     'M41 — Sirius Cluster',
      type:     'Open cluster · Canis Major · mag 4.5 · ~2,300 ly',
      ease:     4,
      warning:  '⚠ Low in the south — look around 11:30pm when it is highest',
      meta: [
        ['Best dates', 'Jan 1–31'],
        ['Best time',  '10:30pm–12:30am (transit ~11:30pm)'],
        ['Direction',  'Due south, ~37° at best'],
        ['Use',        '25mm (36×)'],
        ['Size',       'About the size of the full Moon'],
        ['Moon caution','Bright enough for some moonlight'],
      ],
      description: 'A bright, easy cluster just below Sirius. At 36× it shows several dozen stars spread across a field the size of the Moon, many arranged in curving lines. Near the centre is a single orange giant (mag 6.9) that stands out against the white stars — find it and the cluster gains a focus. Low power is best; at 100× you only see part of it.',
      finder:   'Find Sirius, the brightest star in the night sky, low in the south-east to south. M41 is 4° due south of Sirius — about three 25mm fields. From a dark site it is a faint naked-eye patch. Move the scope straight down from Sirius and it appears.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m41', label: '25mm · 36×\nbright cluster, orange star near centre' },
      ],
    },

    {
      id:       'ngc2392',
      navLabel: 'NGC 2392',
      name:     'NGC 2392 — Eskimo Nebula',
      type:     'Planetary nebula · Gemini · mag 9.1 · ~6,500 ly',
      ease:     3,
      warning:  null,
      meta: [
        ['Best dates', 'Jan 3–31'],
        ['Best time',  '10pm–2am (transit ~12:15am)'],
        ['Direction',  'High E → nearly overhead'],
        ['Start with', '25mm (36×)'],
        ['Then try',   '9mm (100×)'],
        ['Needs',      'Steady air; works in some moonlight'],
      ],
      description: 'A small, bright planetary nebula with a rare feature for a small scope: an easy central star. At 36× it looks like a slightly fuzzy blue-green star. At 100× a round disc about 48″ across appears, with the central star (about mag 10) shining in its middle — like a fuzzy "eye". With averted vision the inner part looks brighter than the outer halo. The "Eskimo face in a parka hood" needs much bigger telescopes.',
      finder:   'Find Wasat (Delta Geminorum, mag 3.5), the star at the "waist" of the Pollux twin, about 8° south-west of Pollux. NGC 2392 is about 2.4° east-south-east of Wasat. Look in the 25mm for a "star" that looks a little soft, then switch to the 9mm.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_ngc2392', label: '9mm · 100×\nsmall blue-green disc, central star' },
      ],
    },

    {
      id:       'castor',
      navLabel: 'Castor',
      name:     'Castor — α Geminorum',
      type:     'Double star · Gemini · mag 1.9 + 3.0 · ~49 ly',
      ease:     4,
      warning:  null,
      meta: [
        ['Best dates', 'Jan 1–31'],
        ['Best time',  '10pm–3am (transit ~12:20am)'],
        ['Direction',  'High E → overhead'],
        ['Use',        '9mm (100×)'],
        ['Seeing',     'Steady air — ~6″ apart'],
        ['Moon caution','Any phase fine'],
      ],
      description: 'One of the best bright doubles. At 36× Castor looks single or just elongated. At 100× it splits into two bright white stars about 6″ apart — the brighter (A) and slightly fainter (B) almost touching, like a pair of headlights. The gap has been widening for decades as the two orbit each other. In fact each of the pair is itself a close double, and a faint red dwarf pair (Castor C, mag 9) sits about 70″ away, making six stars in all.',
      finder:   'Castor is the upper (more northern) of the two bright "twin" stars of Gemini, high in the east by mid-evening; Pollux is the brighter, more orange one below it. Point the 25mm at Castor, centre it, then go to the 9mm.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_castor', label: '9mm · 100×\ntwo white stars, ~6″ apart' },
      ],
    },
  ],

  // ── GLOSSARY ───────────────────────────────────────────────────────────────
  glossary: [
    ['Magnitude (mag)',      'Brightness scale — lower is brighter. Sun −26, naked-eye limit ~6, your scope reaches ~12.'],
    ['Emission nebula',      'A gas cloud glowing in its own light because hot young stars energise it. M42 is the brightest in the sky.'],
    ['Reflection nebula',    'Dust that shines by reflecting starlight, rather than glowing itself. M78 is the best example in a small scope.'],
    ['Trapezium',            'The four bright young stars at the heart of M42, which light the whole nebula. Split at 100×.'],
    ['Multiple star',        'Three or more stars bound together. Sigma Orionis and Castor each show several stars in the scope.'],
    ['Planetary nebula',     'A glowing shell of gas from a dying star. NGC 2392, the Eskimo, has an easy central star.'],
    ['Open cluster',         'A loose group of young stars born together. M35 and M41 are the bright January examples.'],
    ['Greatest elongation',  'When Venus or Mercury is farthest from the Sun in our sky. Venus reaches it on Jan 3, showing a half phase.'],
    ['Retrograde motion',    'When a planet seems to move backward (westward) against the stars as Earth overtakes it. Mars starts on Jan 11.'],
    ['Perigee',              'The point in the Moon\'s orbit nearest to Earth. The full Moon on Jan 22 is close to perigee.'],
    ['Light-year',           'The distance light travels in a year, about 9.5 trillion km. M42\'s light set out about 1,340 years ago.'],
  ],
  scopeLimitNote: 'Your 114mm f/7.9 reflector\'s limits: limiting magnitude ~12 under dark skies · max useful magnification ~230× (100× is the practical ceiling most nights) · 265× more light than the naked eye · resolving power ~1 arcsecond on the best nights · M42 looks grey-green, not red — its colours belong to photographs · Castor\'s 6″ split is easy, but each star\'s own close partner is far beyond any small scope.',

  // ── CONDITIONS ─────────────────────────────────────────────────────────────
  darkSkyWindow: 'Jan 2–12',

}; // end SKY_DATA
