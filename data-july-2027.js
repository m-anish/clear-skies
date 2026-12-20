// ─────────────────────────────────────────────────────────────────────────────
// data-july-2027.js
// Month-specific astronomical data for the Clear Skies PWA engine.
// The engine (app.js) never changes. Drop this file to update the app.
//
// Sources cross-checked for this edition (times IST, site ~32.2°N 76.5°E):
//   Moon phases, planets, events — PyEphem (computed for the site) cross-checked with USNO, NASA eclipse tables, IMO 2027 meteor calendar and NAOJ phenomena
// ─────────────────────────────────────────────────────────────────────────────

window.SKY_DATA = {

  // ── IDENTITY ───────────────────────────────────────────────────────────────
  month:       'July',
  year:        2027,
  hemisphere:  'northern',
  title:       'July Skies',
  titleItalic: 'Skies',
  subtitle:    'Northern Hemisphere · Interactive Guide',

  // ── MONTH CHARACTER ────────────────────────────────────────────────────────
  season:             'summer',
  seasonAccent:       '#5277cc',     // cobalt blue — deep high-summer night skies
  coverConstellation: 'cygnus',      // the Northern Cross riding high in the east
  starWarmBias:       0.55,          // full summer warmth — the Milky Way core due south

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
  // New Moon Jul 4 (8:31am) · First Qtr Jul 11 (12:08am) · Full Moon Jul 18 (9:14pm, penumbral eclipse) · Last Qtr Jul 26 (10:24pm)
  moonPhases: [
    '🌘','🌘','🌑','🌑','🌒','🌒','🌒','🌒','🌒','🌓',
    '🌔','🌔','🌔','🌔','🌔','🌔','🌕','🌕','🌕','🌖',
    '🌖','🌖','🌖','🌖','🌖','🌗','🌗','🌘','🌘','🌘',
    '🌘',
  ],
  newMoonDay:  4,
  moonEvents: {
    newMoon:  'Jul 4',
    firstQtr: 'Jul 11',
    full:     'Jul 18',
    lastQtr:  'Jul 26',
  },

  // ── MOON FEATURES ──────────────────────────────────────────────────────────
  moonFeatures: [
    {
      name: 'Posidonius & the Serpentine Ridge',
      desc: 'Posidonius is a crater about 95km across on the north-eastern shore of Mare Serenitatis, the round "Sea of Serenity". Its floor was flooded with lava long ago, so it is shallow and cracked, with the remains of an inner ring. When the terminator lies just west of it, look out across the smooth grey sea for the Serpentine Ridge (Dorsa Smirnov), a low, winding wrinkle in the lava that only shows when the Sun is low and throws long shadows. Use 100× and follow the ridge south from Posidonius.',
      best: 'Best: Jul 9–10 · 9mm (100×)',
    },
    {
      name: 'The Apennines & Archimedes',
      desc: 'The Montes Apenninus are the Moon\'s grandest mountain range, a curving wall about 600km long on the south-eastern shore of Mare Imbrium, with peaks rising up to about 5km. Just after first quarter the sunrise catches the summits while the ground below is still dark, and the range stands out in bold relief at 36×. North-west of the range, out on the dark sea, is Archimedes, a crater about 80km across with a smooth, lava-flooded floor and a sharp rim. At 100× follow the long shadows of the peaks across the plain.',
      best: 'Best: Jul 11–12 · 25mm, then 9mm',
    },
    {
      name: 'Tycho',
      desc: 'A young, sharp crater about 85km across in the bright, crater-crowded southern highlands. It has steep terraced walls and a central peak, and a day or two after first quarter, with the Sun low over it, its shadows look crisp and deep at 100×. Come back at full Moon and it looks completely different: Tycho becomes the centre of bright rays that spread across much of the Moon, so it is easy to spot even without shadows.',
      best: 'Best: Jul 12–13 · 9mm (100×)',
    },
    {
      name: 'Grimaldi',
      desc: 'A big, very dark-floored crater basin, roughly 170km across, near the Moon\'s western edge. Because it lies so close to the edge we see it at a steep slant, as a dark oval rather than a circle. Its floor is one of the darkest patches on the whole Moon, so it stands out clearly even around full Moon when most craters lose their shadows. Look at 36× along the western limb just south of the Moon\'s middle.',
      best: 'Best: Jul 17–18 · 25mm (36×)',
    },
  ],

  // ── PLANNER ────────────────────────────────────────────────────────────────
  planner: [
    {
      dates:   'Jul 1–6',
      targets: '★ All deep sky — M8 & M20, M24, M28, M25, M26, M11',
      time:    '9:15pm–1am',
      note:    'New Moon Jul 4 — darkest skies',
      type:    'best',
    },
    {
      dates:   'Jul 7–11',
      targets: 'Posidonius, Apennines, Mars by Zavijava (10th–11th), NGC 6210, M11',
      time:    '8–11:30pm',
      note:    'Crescent Moon sets 10pm–midnight',
      type:    'normal',
    },
    {
      dates:   'Jul 12–17',
      targets: 'Tycho, Grimaldi, Moon by Nunki (17th), Mercury at dawn (16th), Saturn',
      time:    '8–11pm · 2–5am',
      note:    'Bright Moon — craters, planets, dawn sky',
      type:    'normal',
    },
    {
      dates:   'Jul 18–24',
      targets: 'Smallest full Moon (18th), Saturn, Jupiter low W, NGC 6210',
      time:    '8pm–midnight · 2–4am',
      note:    'Full Moon Jul 18 — planets only',
      type:    'warn',
    },
    {
      dates:   'Jul 25–28',
      targets: '★ M8 & M20, M24, M25, M11, Jupiter by Regulus (27th)',
      time:    '7:30–11pm',
      note:    'Moon rises after 10:45pm',
      type:    'best',
    },
    {
      dates:   'Jul 29–31',
      targets: '★ δ-Aquariid & α-Capricornid meteors, all deep sky',
      time:    '9pm–2:45am',
      note:    'Thin Moon rises after 1:30am',
      type:    'best',
    },
  ],
  plannerFooter: 'NGC 6210 → nearly overhead ~9:30pm mid-month · M8/M20, M24, M28, M25 → low due S, ~10:55–11:25pm mid-month · M26 & M11 → S, ~11:35–11:45pm · Mars → W–SW at dusk, sets ~11:30pm → ~10:15pm · Jupiter → very low W at dusk, gone by month-end · Saturn → rises E around midnight, best 2–4am · Mercury → low ENE before dawn, mid-month',

  // ── PLANETS ────────────────────────────────────────────────────────────────
  planets: [
    {
      name: 'Saturn',
      ease: 4,
      rows: [
        ['Constellation',     'Pisces'],
        ['Visible',           'After midnight → dawn, E–SE'],
        ['Rises',             '~1:05am (Jul 1) → ~11:15pm (Jul 31)'],
        ['Brightness',        'mag +0.6 → +0.5'],
        ['At 36× (25mm)',    'Ringed disc + Titan'],
        ['At 100× (9mm)',    'Rings ~14° open, disc ~17″ → 18″'],
      ],
      note: 'Saturn is the planet of the month for late observers. It rises in the east around 1:05am at the start of July, around 12:15am mid-month and about 11:15pm by Jul 31, and climbs into the south-east before dawn — look between about 2am and 4am, once it is clear of the low haze. Its rings are tilted about 14° towards us (we see their south face), much wider than the 8.6° of March, so they now stand clearly away from the disc. At 36× the ringed shape is obvious and Titan, its largest moon, shows as a faint star nearby. At 100× look for the shadow of the globe on the rings and, on a very steady night, a hint of the dark Cassini Division near the ring ends.',
    },
    {
      name: 'Mars',
      ease: 2,
      rows: [
        ['Constellation',     'Leo → Virgo'],
        ['Visible',           'Evening, W–SW'],
        ['Sets',              '~11:30pm (Jul 1) → ~10:15pm (Jul 31)'],
        ['Brightness',        'mag +1.1 → +1.2'],
        ['At 36× (25mm)',    'Small orange dot'],
        ['At 100× (9mm)',    'Tiny disc, 6.0″ → 5.3″'],
      ],
      note: 'Mars is well past its best: it has faded to about mag +1.2 and its disc has shrunk to 6″ and then 5.3″ — too small to show any markings in a 114mm. It is still easy to find by its orange colour, in the west to south-west after dusk, crossing from Leo into Virgo, and it sets around 11:30pm at the start of the month and 10:15pm at the end. The highlight is the evenings of Jul 10 and 11, when Mars passes within about 0.3° of the star Zavijava (β Virginis) — see the events list.',
    },
    {
      name: 'Jupiter',
      ease: 2,
      rows: [
        ['Constellation',     'Leo'],
        ['Visible',           'Dusk, very low W'],
        ['Sets',              '~10:15pm (Jul 1) → ~8:30pm (Jul 31)'],
        ['Brightness',        'mag −1.6'],
        ['At 36× (25mm)',    'Disc + moons, in twilight'],
        ['At 100× (9mm)',    'Disc ~33″ → 31″, belts if steady'],
      ],
      note: 'Last chance for Jupiter this season. It is sinking into the evening twilight: at the start of July it sets around 10:15pm, more than two and a half hours after the Sun, but by Jul 31 it sets at 8:30pm, only about an hour after sunset. By Jul 20 it is only about 15° up as the sky darkens, and about 11° on Jul 27, when it passes 0.44° from Regulus. Look early in the month, soon after sunset, low in the west. Low down the air is thick and unsteady, so expect the two main belts and the four moons, not fine detail. Jupiter then passes behind the Sun in August.',
    },
    {
      name: 'Mercury',
      ease: 2,
      rows: [
        ['Constellation',     'Orion → Gemini'],
        ['Visible',           'Dawn, very low ENE, mid-month'],
        ['Rises',             '~4:45am (Jul 1) → ~4:05am (Jul 15)'],
        ['Brightness',        'mag +2.6 → +0.4 (Jul 15) → −1.3'],
        ['At 36× (25mm)',    'Tiny disc, ~8″ mid-month'],
        ['At 100× (9mm)',    'About one-third lit on Jul 15'],
      ],
      note: 'Mercury reaches greatest western elongation on Jul 16, 20.7° from the Sun. This is a fair morning showing from here: at civil dawn (5:00am) it is about 11° up in the east-north-east, at mag +0.3. It rises around 4:05am, so look between about 4:40 and 5:05am in the days around Jul 16, from a spot with a clear, flat eastern horizon. Through the rest of the month it brightens but sinks back towards the Sun. Never sweep for it after sunrise (about 5:30am).',
    },
  ],

  // ── EVENTS ─────────────────────────────────────────────────────────────────
  events: [
    {
      type:  'best',
      title: '★ δ-Aquariid & α-Capricornid meteors — night of Jul 30–31',
      body:  'Two showers peak together on Jul 31. The Southern δ-Aquariids (active Jul 12–Aug 23, ZHR about 25) give fairly fast, faint meteors; the α-Capricornids (Jul 3–Aug 15, ZHR about 5) are few but slow, and now and then produce a bright fireball. This year the timing is good: on the night of Jul 30–31 only a thin crescent Moon rises, at about 2:50am, and on the next night (Jul 31–Aug 1) it does not rise until about 4am. The δ-Aquariid radiant is low in the south — about 36° up at 1am and about 41° from 2 to 3am — so real rates will be lower than the ZHR, perhaps 10–15 an hour from a dark site. Watch from about 11pm until dawn begins (about 4am), best from 1am. Lie back and look about halfway up the sky; no telescope needed. The Perseids also become active from Jul 17, so a few of the meteors you see will be early Perseids from the north-east.',
    },
    {
      type:  'best',
      title: '★ Coming next: partial solar eclipse — Aug 2 afternoon',
      body:  'On Aug 2 there is a total eclipse of the Sun along a path through Spain, North Africa, Egypt, Saudi Arabia, Yemen and Somalia. From here we see only a small partial eclipse: from about 3:53pm to 4:51pm IST, with the Moon covering about 11% of the Sun\'s diameter (only about 5% of its area) at maximum around 4:23pm, the Sun about 36° up in the west. ⚠ Never look at the Sun without a proper solar filter — not with your eyes, not through the telescope and not through the finder. Safe ways to watch: certified eclipse glasses (ISO 12312-2), a proper solar filter that covers the whole front of the telescope (never a small filter that screws into the eyepiece), or projecting the Sun\'s image through a pinhole onto white card. Keep the finder capped. If you want a filter, order it in July.',
    },
    {
      type:  'info',
      title: 'Mars passes Zavijava — evenings of Jul 10–11',
      body:  'On the evening of Jul 10 Mars is just 0.27° (about 16′) from Zavijava (β Virginis, mag 3.6), about 38° up in the west-south-west at 8pm. They are closest, 0.2° apart, at about 3am on Jul 11, after both have set; on the evening of Jul 11 they are still only 0.45° (27′) apart. On Jul 10 the pair fits easily in one field, even at 100×: orange Mars and the pale yellow-white star side by side, with Mars about ten times brighter. Look again on Jul 12 or 13 and you will see that Mars has moved on — a nice way to watch a planet travel against the stars.',
    },
    {
      type:  'info',
      title: 'Mercury at greatest western elongation — Jul 16 (fair)',
      body:  'Mercury is 20.7° west of the Sun on Jul 16. At civil dawn (5:00am) it is about 11° up in the east-north-east, at mag +0.3 — not high, but better than March\'s showing. It rises around 4:05am; try between 4:40 and 5:05am on the mornings around Jul 16, from a spot with a clear, flat eastern horizon. In the telescope it shows a tiny disc, about one-third lit. Never sweep for it after sunrise.',
    },
    {
      type:  'info',
      title: 'Smallest full Moon & a hidden eclipse — Jul 18',
      body:  'The full Moon at 9:14pm on Jul 18 is the smallest of 2027: the Moon reaches apogee, its farthest point, at 406,215 km on Jul 19 at about 5:30pm. It looks about 12% smaller across than at its close perigee on Jul 5 (358,283 km) — too little to notice by eye, but clear in side-by-side photos. The same evening there is a penumbral lunar eclipse, greatest at 9:33pm (about 9:24–9:42pm), with the Moon about 20° up. But it only grazes the edge of the Earth\'s outer shadow (penumbral magnitude 0.003), so no dimming at all can be seen — a curiosity for the calendar, not a sight.',
    },
    {
      type:  'warn',
      title: 'Jupiter beside Regulus — dusk Jul 27 (very low)',
      body:  'On Jul 27 Jupiter passes 0.44° (about 26′) from Regulus, the brightest star in Leo — close enough for both to sit together in the 25mm field. The catch is height: the pair is only about 11° up in the west as the sky darkens after sunset (7:22pm), and Jupiter sets around 8:45pm. You need a clear, flat western horizon and binoculars to find them in the twilight first. A week earlier, on Jul 20, Jupiter is still about 15° up at dusk.',
    },
    {
      type:  'info',
      title: 'Earth at aphelion — Jul 5',
      body:  'Around 10:30am IST on Jul 5 the Earth is at its farthest from the Sun this year, about 152.1 million km away. It is a reminder that seasons come from the tilt of the Earth\'s axis, not from our distance to the Sun: northern summer happens when we are farthest away. The Sun now looks a little over 3% smaller across than it did in early January — far too small a change to notice, and never look at the Sun to check.',
    },
  ],

  // ── OBJECTS — ordered west to east ────────────────────────────────────────
  objects: [
    {
      id:       'ngc6210',
      navLabel: 'NGC 6210',
      name:     'NGC 6210 — the Turtle',
      type:     'Planetary nebula · Hercules · mag 8.8 · ~6,500 ly',
      ease:     3,
      warning:  null,
      meta: [
        ['Best dates', 'Jul 1–31 (darker is better)'],
        ['Best time',  '9:15pm–midnight (transit ~9:35pm mid-month)'],
        ['Direction',  'Nearly overhead, ~82° at best'],
        ['Use',        '25mm to find, 9mm to view'],
        ['Look for',   'Blue-green "star" that won\'t focus'],
        ['Moon caution','Bright enough for some moonlight'],
      ],
      description: 'A small, bright planetary nebula in Hercules, nicknamed the Turtle after its shape in large-telescope photographs. At 36× it looks like a star that will not quite come to focus, with a pale blue-green tint — the colour is the clue that you have the right one. At 100× it becomes a tiny, bright oval disc only about 15–20″ across, brighter in the middle and with soft edges. The faint outer loops that make the "turtle" in photos, and its central star, are beyond a 114mm. Tip: in July it passes almost straight overhead, where the air is steadiest — compare it at 100× with a true star in the same field and the difference is plain.',
      finder:   'Find the Keystone of Hercules, high overhead in the evening. About 10° south-west of the Keystone\'s south-west corner (Zeta Herculis) is Kornephoros (β Herculis, mag 2.8), the brightest star in Hercules. NGC 6210 is about 4° north-east of Kornephoros — a little east of the line from Kornephoros back to Zeta. Sweep with the 25mm for a "star" with a slight blue-green tint, then switch to the 9mm.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_ngc6210', label: '9mm · 100×\ntiny blue-green oval disc' },
      ],
    },

    {
      id:       'm8_m20',
      navLabel: 'M8 / M20',
      name:     'M8 & M20 — Lagoon & Trifid Nebulae',
      type:     'Emission nebulae + clusters · Sagittarius · mag 6.0 & 6.3 · ~4,000–5,000 ly',
      ease:     3,
      warning:  '⚠ Low in the south and needs a moonless sky — Jul 1–8 or Jul 26–31',
      meta: [
        ['Best dates', 'Jul 1–8 & Jul 26–31'],
        ['Best time',  '10–11:45pm (transit ~10:55pm mid-month)'],
        ['Direction',  'Due south, ~34° at best'],
        ['Use',        '25mm (36×)'],
        ['Look for',   'M8\'s dark lane; M20 ~1.4° north'],
        ['Moon caution','Needs a moonless sky'],
      ],
      description: 'Two of the finest nebulae in the sky, one above the other in the richest part of the Milky Way. M8, the Lagoon, is big and bright: at 36× a large glowing cloud about 1.5° long — three Moon-widths — split by a dark lane, with the young cluster NGC 6530 scattered over its eastern half and a brighter knot of glow on the western side. M20, the Trifid, lies about 1.4° to the north: a smaller, rounder glow around a bright star. On a dark, clear night averted vision shows faint dark lanes dividing it into three parts. The blue glow just north of M20, and the colours of photographs, are beyond a 114mm. Tip: a UHC nebula filter, if you have one, makes both clouds stand out more.',
      finder:   'Find the Teapot of Sagittarius, low in the south. Alnasl (Gamma Sagittarii) is the tip of the spout. M8 is about 6° due north of it — on a dark night you may see it with the naked eye as a brighter patch in the Milky Way, like steam rising from the spout. Centre M8 in the 25mm, then move about 1.4° north (a little west) — about one field — for M20. The small cluster M21 sits less than 1° north-east of M20.',
      twoSketch: true,
      sketches: [
        { svgId: 'sk_m8',  label: 'M8 · 25mm · 36×\nbig glow split by a dark lane' },
        { svgId: 'sk_m20', label: 'M20 · 25mm · 36×\nround glow, faint dark lanes' },
      ],
    },

    {
      id:       'm24',
      navLabel: 'M24',
      name:     'M24 — Small Sagittarius Star Cloud',
      type:     'Star cloud · Sagittarius · mag 4.6 · ~10,000 ly',
      ease:     4,
      warning:  '⚠ Needs a moonless sky — Jul 1–8 or Jul 26–31',
      meta: [
        ['Best dates', 'Jul 1–8 & Jul 26–31'],
        ['Best time',  '10:15pm–12:15am (transit ~11:10pm mid-month)'],
        ['Direction',  'Due south, ~39° at best'],
        ['Use',        '25mm (36×)'],
        ['Look for',   'Star-dust patch, small dark hole'],
        ['Moon caution','Needs a moonless sky'],
      ],
      description: 'Not a true cluster but a window: a gap in the dust of our galaxy lets us look through to a distant part of the Milky Way, packed with countless faint stars. With the naked eye on a dark night it is a bright knot in the Milky Way, about 2° long. At 36× it more than fills the 25mm field — hundreds of faint stars like fine sand, with brighter, nearer stars scattered over them. On its north-western edge look for a small, inky dark spot: Barnard 92, a cloud of dust blocking the stars behind it. At 100× the field is too small to give the full effect. Tip: July evenings are when the Milky Way core is best placed; sweep slowly around M24 with the 25mm and just enjoy the star fields.',
      finder:   'Find Kaus Borealis (Lambda Sagittarii), the star at the top of the Teapot\'s lid. M24 is about 7° north of it, a little west of north. On a dark night you can see it with the naked eye as a brighter knot in the Milky Way. Point the 25mm at it and the field fills with faint stars.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m24', label: '25mm · 36×\nrich star field, dark spot B92' },
      ],
    },

    {
      id:       'm28',
      navLabel: 'M28',
      name:     'M28 — Globular by the Teapot\'s lid',
      type:     'Globular cluster · Sagittarius · mag 6.8 · ~18,000 ly',
      ease:     3,
      warning:  '⚠ Low in the south — best Jul 1–8 or Jul 26–31, near transit',
      meta: [
        ['Best dates', 'Jul 1–8 & Jul 26–31'],
        ['Best time',  '10:30pm–12:15am (transit ~11:15pm mid-month)'],
        ['Direction',  'Due south, ~33° at best'],
        ['Use',        '25mm, then 9mm'],
        ['Look for',   'Small bright glow, brighter core'],
        ['Moon caution','Best on dark nights'],
      ],
      description: 'A compact globular cluster just beside the lid of the Teapot. At 36× it is a small, round glow with a bright centre, like a fuzzy star. At 100× it grows into a bright core with a softer, slightly grainy edge. A 114mm cannot break it into separate stars, and its low height in our sky blurs the view further, so do not expect the sparkle of M13. Tip: the bigger, brighter globular M22 lies about 3° to the north-east — look at both on the same night and compare: M28 is smaller and more tightly packed.',
      finder:   'Find Kaus Borealis (Lambda Sagittarii), the star at the top of the Teapot\'s lid. M28 is only about 1° north-west of it — put Kaus Borealis at the edge of the 25mm field and M28 shows near the opposite edge as a small, round, fuzzy spot.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m28', label: '9mm · 100×\nsmall bright core, grainy edge' },
      ],
    },

    {
      id:       'm25',
      navLabel: 'M25',
      name:     'M25 — Open cluster in Sagittarius',
      type:     'Open cluster · Sagittarius · mag 4.6 · ~2,000 ly',
      ease:     4,
      warning:  null,
      meta: [
        ['Best dates', 'Jul 1–8 & Jul 26–31'],
        ['Best time',  '10:30pm–12:30am (transit ~11:25pm mid-month)'],
        ['Direction',  'Due south, ~39° at best'],
        ['Use',        '25mm (36×)'],
        ['Look for',   'Loose stars, a few golden'],
        ['Moon caution','Bright stars cope with some moonlight'],
      ],
      description: 'A big, bright, loosely scattered cluster — on a dark night just visible to the naked eye as a faint smudge. At 36× it fills about a third of the field: a few dozen stars of mixed brightness, some in pairs and short lines, with a few golden-coloured ones among the white. One of its stars, U Sagittarii, is a variable star that brightens and fades slightly about once a week — compare it with its neighbours on different nights. At 100× the cluster is too big for the field, so stay with the 25mm. Tip: because its stars are bright, M25 is one of the better Sagittarius targets when there is some moonlight.',
      finder:   'Find Kaus Borealis (Lambda Sagittarii), the top of the Teapot\'s lid. M25 is about 6° due north of it (slightly east). If you have just looked at M24, M25 is about 3.5° east of it. Look for a loose, bright scattering of stars in the 25mm.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m25', label: '25mm · 36×\nloose scatter of bright stars' },
      ],
    },

    {
      id:       'm26',
      navLabel: 'M26',
      name:     'M26 — Small cluster in Scutum',
      type:     'Open cluster · Scutum · mag 8.0 · ~5,000 ly',
      ease:     3,
      warning:  null,
      meta: [
        ['Best dates', 'Jul 1–8 & Jul 26–31'],
        ['Best time',  '10:30pm–1am (transit ~11:35pm mid-month)'],
        ['Direction',  'South, ~48° at best'],
        ['Use',        '25mm, then 9mm'],
        ['Look for',   'Small knot of faint stars'],
        ['Moon caution','Best on dark nights'],
      ],
      description: 'A small, modest cluster — not a showpiece, but a good test of your eye in a rich part of the sky. At 36× it is a little knot of faint stars that is easy to pass over among the many stars of the Milky Way; look for a slightly denser, hazy patch. At 100× a handful of brighter stars stand out in a small group, with a faint glow of unresolved stars around them. Fainter members are beyond a 114mm. Tip: look at M26 and then at M11 a few degrees away — one is sparse and faint, the other rich and bright, and the contrast shows how different clusters can be.',
      finder:   'Start at Altair. Follow the body of Aquila south-west through Delta Aquilae to Lambda Aquilae, the tip of the eagle\'s tail. From Lambda go about 4° west-south-west to M11 (see the next card), then about 3.5° further, to the south-south-west, to M26. It lies about 1° east-south-east of Delta Scuti, a faint 5th-magnitude star.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m26', label: '9mm · 100×\nsmall group of faint stars' },
      ],
    },

    {
      id:       'm11',
      navLabel: 'M11',
      name:     'M11 — Wild Duck Cluster',
      type:     'Open cluster · Scutum · mag 5.8 · ~6,000 ly',
      ease:     4,
      warning:  null,
      meta: [
        ['Best dates', 'Jul 1–8 & Jul 26–31'],
        ['Best time',  '10:30pm–1am (transit ~11:45pm mid-month)'],
        ['Direction',  'South, ~52° at best'],
        ['Use',        '25mm, then 9mm'],
        ['Look for',   'Fan of stars, bright "head"'],
        ['Moon caution','Best on dark nights'],
      ],
      description: 'One of the richest and most tightly packed open clusters in the sky, lying on the bright Scutum Star Cloud. At 36× it is a bright, compact, fan-shaped haze with one brighter star near its point. At 100× it breaks into dozens of stars spread in a V, like a flock of ducks in flight — the reason for its name — over a misty glow of fainter stars. The faintest members stay as a soft glow in a 114mm. Tip: of this month\'s Milky Way clusters it climbs the highest, about 52° up, so it is the one that stands up best to 100× on a steady night.',
      finder:   'Start at Altair. Follow the body of Aquila south-west through Delta Aquilae to Lambda Aquilae (mag 3.4), the tip of the eagle\'s tail. M11 is about 4° west-south-west of Lambda — about three 25mm fields. Another way: it is about 2° south-east of Beta Scuti. Under a dark sky the Scutum Star Cloud glows around it, and the cluster shows as a small, bright, grainy knot.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m11', label: '9mm · 100×\ndense wedge, lead star at the head' },
      ],
    },
  ],

  // ── GLOSSARY ───────────────────────────────────────────────────────────────
  glossary: [
    ['Magnitude (mag)',      'Brightness scale — lower is brighter. Sun −26, naked-eye limit ~6, your scope reaches ~12.'],
    ['Aphelion',             'The point in the Earth\'s orbit farthest from the Sun. This year it falls on Jul 5, at about 152.1 million km.'],
    ['Apogee / perigee',     'The Moon\'s farthest and closest points from the Earth. The Jul 18 full Moon is near apogee, so it is the smallest full Moon of 2027.'],
    ['Penumbral eclipse',    'When the Moon passes through the faint outer part of the Earth\'s shadow. The Jul 18 one is so shallow that no dimming can be seen.'],
    ['Greatest elongation',  'When Mercury or Venus appears farthest from the Sun in our sky. Mercury reaches it before dawn on Jul 16.'],
    ['Radiant',              'The point a meteor shower seems to come from. The δ-Aquariid radiant is low in the south after midnight.'],
    ['Emission nebula',      'A cloud of gas made to glow by hot young stars inside it. M8 and M20 are two of the finest.'],
    ['Star cloud',           'A part of the Milky Way so packed with stars that it looks like a bright patch. M24 is a window through the dust to one of them.'],
    ['Dark nebula',          'A cloud of dust that blocks the light of the stars behind it, seen as a dark patch. Barnard 92, at the edge of M24, is an easy one.'],
    ['Globular cluster',     'A tight ball of hundreds of thousands of old stars. M28 is a small one, beside the lid of the Teapot.'],
    ['Planetary nebula',     'A glowing shell of gas thrown off by a dying Sun-like star. Nothing to do with planets — NGC 6210 just looks like a tiny disc.'],
    ['Ring tilt',            'How far Saturn\'s rings are tipped towards us. About 14° this month, so the rings stand clearly open.'],
  ],
  scopeLimitNote: 'Your 114mm f/7.9 reflector\'s limits: limiting magnitude ~12 under dark skies · max useful magnification ~230× (100× is the practical ceiling most nights) · 265× more light than the naked eye · resolving power ~1 arcsecond on the best nights · Mars is only 6″ → 5″ across this month, a tiny orange dot with no markings · Saturn\'s rings, about 14° open, show clearly; the Cassini Division needs a very steady night · M28 shows a bright core with a grainy edge, not separate stars · the Sagittarius objects sit only 33–39° up, so they look their best near transit on clear, moonless nights.',

  // ── CONDITIONS ─────────────────────────────────────────────────────────────
  darkSkyWindow: 'Jul 1–8',

}; // end SKY_DATA
