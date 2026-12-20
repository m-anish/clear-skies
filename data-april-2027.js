// ─────────────────────────────────────────────────────────────────────────────
// data-april-2027.js
// Month-specific astronomical data for the Clear Skies PWA engine.
// The engine (app.js) never changes. Drop this file to update the app.
//
// Sources cross-checked for this edition (times IST, site ~32.2°N 76.5°E):
//   Moon phases, planets, events — PyEphem (computed for the site) cross-checked with USNO, NASA eclipse tables, IMO 2027 meteor calendar and NAOJ phenomena
// ─────────────────────────────────────────────────────────────────────────────

window.SKY_DATA = {

  // ── IDENTITY ───────────────────────────────────────────────────────────────
  month:       'April',
  year:        2027,
  hemisphere:  'northern',
  title:       'April Skies',
  titleItalic: 'Skies',
  subtitle:    'Northern Hemisphere · Interactive Guide',

  // ── MONTH CHARACTER ────────────────────────────────────────────────────────
  season:             'spring',
  seasonAccent:       '#c8955a',     // warm amber-rose — Leo rides the meridian
  coverConstellation: 'leo',         // Leo high in the south in the evening, with Mars
  starWarmBias:       0.35,          // spring — Jupiter and orange Mars still warm the sky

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
  // New Moon Apr 7 (5:21am) · First Qtr Apr 14 (4:26am) · Full Moon Apr 21 (3:57am) · Last Qtr Apr 29 (1:47am)
  moonPhases: [
    '🌘','🌘','🌘','🌘','🌘','🌑','🌑','🌒','🌒','🌒',
    '🌒','🌒','🌓','🌓','🌔','🌔','🌔','🌔','🌕','🌕',
    '🌕','🌖','🌖','🌖','🌖','🌖','🌖','🌗','🌗','🌘',
  ],
  newMoonDay:  7,
  moonEvents: {
    newMoon:  'Apr 7',
    firstQtr: 'Apr 14',
    full:     'Apr 21',
    lastQtr:  'Apr 29',
  },

  // ── MOON FEATURES ──────────────────────────────────────────────────────────
  moonFeatures: [
    {
      name: 'Posidonius & the Serpentine Ridge',
      desc: 'Posidonius is a crater about 95km across on the north-eastern shore of Mare Serenitatis, the "Sea of Serenity". Lava has partly flooded it, so its floor is low and flat, crossed by fine cracks (rilles) and the remains of an inner wall. Just to its west, out on the dark sea, a long wrinkled ridge winds north–south — the Serpentine Ridge (Dorsa Smirnov). It shows only when the Sun is low over it, so catch it on these evenings while the terminator is close by. Start at 36×, then use 100× for the floor of the crater.',
      best: 'Best: Apr 11–12 · 25mm, then 9mm',
    },
    {
      name: 'Ptolemaeus, Alphonsus & Arzachel',
      desc: 'A chain of three big craters running north to south just west of the Moon\'s centre. Ptolemaeus (about 150km) is old and flat-floored, almost a walled plain. Alphonsus (about 110km) has a small central peak and a ridge across its floor. Arzachel (about 100km) is the youngest and sharpest, with terraced walls and a clear central peak. Just after first quarter the sunrise line is close by and the floors fill with long shadows; at 100× watch them change over an hour or two.',
      best: 'Best: Apr 14–15 · 9mm (100×)',
    },
    {
      name: 'Clavius',
      desc: 'One of the largest craters on the near side, about 225km across, in the rough, crater-packed highlands south of Tycho. Its floor holds a curving line of smaller craters that get smaller one by one across it — a lovely sight at 100× when the Sun is low and the walls throw long shadows. Clavius is so big that at 36× it looks like a dent in the edge of the terminator. On Apr 15 you can look at it and then swing over to the Moon\'s close pass by Jupiter.',
      best: 'Best: Apr 15–16 · 9mm (100×)',
    },
    {
      name: 'Aristarchus',
      desc: 'A small crater, only about 40km across, but the brightest spot on the whole Moon: its fresh, pale rock shines out of the dark lava of Oceanus Procellarum, the "Ocean of Storms", in the west of the Moon. Even near full Moon it stands out like a small star. Beside it, at 100× on a steady night, look for Schröter\'s Valley (Vallis Schröteri), a winding valley about 160km long that starts in a little crater and wanders away from Aristarchus. The valley shows best while the Sun is still fairly low over it.',
      best: 'Best: Apr 18–19 · 9mm (100×)',
    },
  ],

  // ── PLANNER ────────────────────────────────────────────────────────────────
  planner: [
    {
      dates:   'Apr 1–5',
      targets: 'Jupiter, Mars, M106, M94, Cor Caroli, zodiacal light, Moon & Venus at dawn (4th)',
      time:    '8pm–2am',
      note:    'Moon rises after 3:30am — dark evenings',
      type:    'best',
    },
    {
      dates:   'Apr 6–9',
      targets: '★ All deep sky — M84/M86, M104, M106, M94, M53, M3',
      time:    '8:15pm–2am',
      note:    'New Moon Apr 7 — darkest skies',
      type:    'best',
    },
    {
      dates:   'Apr 10–14',
      targets: 'Posidonius, Ptolemaeus chain, Jupiter, Mars, Cor Caroli, M3',
      time:    '7pm–midnight',
      note:    'First quarter Apr 14 — crater detail',
      type:    'normal',
    },
    {
      dates:   'Apr 15–18',
      targets: 'Moon by Jupiter (15th), Moon by Regulus (16th), Clavius, Aristarchus, Cor Caroli',
      time:    '7–11pm',
      note:    'Bright Moon — planets, doubles, craters',
      type:    'normal',
    },
    {
      dates:   'Apr 19–24',
      targets: 'Jupiter, Mars, Cor Caroli, M3, Moon by Antares at dawn (24th)',
      time:    '7:30pm–midnight',
      note:    'Full Moon Apr 21 — planets & doubles',
      type:    'warn',
    },
    {
      dates:   'Apr 25–30',
      targets: '★ M104, M84/M86, M106, M94, M53, M3',
      time:    '8:30pm–midnight',
      note:    'Moon rises after 11:30pm',
      type:    'best',
    },
  ],
  plannerFooter: 'Jupiter & Mars → high SE at dusk, due S ~8–8:30pm, set ~3am mid-month · M106, M94 & Cor Caroli → high NE in the evening, nearly overhead ~11:10–11:45pm · M84/M86 → high S ~11:15pm · M104 → due S ~11:30pm, lower down · M53 & M3 → high S around midnight–12:30am · Venus → low E before dawn',

  // ── PLANETS ────────────────────────────────────────────────────────────────
  planets: [
    {
      name: 'Jupiter',
      ease: 5,
      rows: [
        ['Constellation',     'Cancer'],
        ['Visible',           'Evening to after midnight'],
        ['Sets',              '~3:45am (Apr 1) → ~1:55am (Apr 30)'],
        ['Brightness',        'mag −2.2 → −2.0'],
        ['At 36× (25mm)',    'Big disc + 4 Galilean moons'],
        ['At 100× (9mm)',    'Two dark belts, disc ~42″ → 38″'],
      ],
      note: 'Jupiter is the brightest point in the evening sky, already high in the south-east as the sky darkens and due south around 8pm mid-month, about 75° up. It is in Cancer all month. It stops moving westward on Apr 13 and then starts creeping back east. Look early in the evening while it is highest and the air is steadiest. Its disc shrinks a little, from 41.7″ to 38.3″. This spring the four big moons can also eclipse and cover one another (mutual events): each lasts only minutes, and predicted times are published by the IMCCE (Paris Observatory) PHEMU campaign.',
    },
    {
      name: 'Mars',
      ease: 3,
      rows: [
        ['Constellation',     'Leo'],
        ['Visible',           'Evening to after midnight'],
        ['Sets',              '~4:05am (Apr 1) → ~2:20am (Apr 30)'],
        ['Brightness',        'mag −0.4 → +0.3'],
        ['At 36× (25mm)',    'Small orange disc'],
        ['At 100× (9mm)',    'Disc 11″ → 9″, hard markings'],
      ],
      note: 'Mars is fading fast as the Earth pulls away from it: from mag −0.4 to +0.3, and its disc shrinks from 11.2″ to 8.8″. It is high in the south-east at dusk, due south around 8:30pm mid-month (about 74° up), among the stars of Leo. It stops moving westward on Apr 2 and then heads back east towards Regulus, which it passes in mid-May. At 100× it is a small orange disc, very slightly out of round; a dark marking shows only in moments of steady air. Look at it early in the month while it is bigger.',
    },
    {
      name: 'Venus',
      ease: 3,
      rows: [
        ['Constellation',     'Aquarius → Pisces (Cetus Apr 26–29)'],
        ['Visible',           'Dawn, low E'],
        ['Rises',             '~4:45am (Apr 1) → ~4:30am (Apr 30)'],
        ['Brightness',        'mag −3.9 → −3.8'],
        ['At 36× (25mm)',    'Small bright disc, ~13″ → 12″'],
        ['At 100× (9mm)',    'Gibbous phase, 82% → 89% lit'],
      ],
      note: 'Venus is still the brilliant "morning star", but it is sinking slowly towards the Sun and is low in the east before dawn. It rises around 4:30–4:45am, an hour and a quarter to an hour and a half before the Sun, so look between about 5 and 5:30am from a spot with a clear eastern horizon. In the telescope it is a small, nearly full disc. Mercury and Saturn are hidden in the Sun\'s glare all month — Saturn passes behind the Sun on Apr 7 and Mercury on Apr 29 — and Saturn returns to the dawn sky in May.',
    },
  ],

  // ── EVENTS ─────────────────────────────────────────────────────────────────
  events: [
    {
      type:  'best',
      title: '★ Moon meets Jupiter — evening Apr 15',
      body:  'At 7:20pm IST on Apr 15, just after sunset, the Moon (68% lit) sits only 1.1° from Jupiter, about 70° up in the south-east. It is the best Moon–planet pairing of the spring. In the 25mm (a field about 1.4° wide) you can fit Jupiter and part of the Moon in the same view — try it before the sky is fully dark, while the Moon\'s glare is softer. The next evening, Apr 16 at 7:20pm, the Moon has moved on and sits 2° from Regulus, the bright star of Leo.',
    },
    {
      type:  'best',
      title: '★ Crescent Moon and Venus — dawn Apr 4',
      body:  'Before dawn on Apr 4, around 5:40am IST, a thin crescent Moon (8–9% lit) sits 2.4° from brilliant Venus, low in the east, with the Moon about 13° up. Look for earthshine — the faint grey glow on the dark part of the Moon, which is sunlight bounced off the Earth. It is an easy naked-eye sight and lovely in binoculars; you need a clear, low eastern horizon.',
    },
    {
      type:  'info',
      title: 'Mars and Jupiter stop and turn east — Apr 2 & Apr 13',
      body:  'Both planets have been moving westward (retrograde) against the stars since the winter. Mars stops on Apr 2 and Jupiter on Apr 13; after that, each one creeps back eastward. Mars, in Leo, starts heading back towards Regulus; Jupiter stays in Cancer this month. Note where each sits against nearby stars early in the month and check again a few weeks later — you will see them draw apart.',
    },
    {
      type:  'info',
      title: 'Zodiacal light — evenings Apr 1–10',
      body:  'From a dark site with a clear western horizon, look west as soon as the sky is fully dark (about 8:05pm at the start of the month, 8:15pm by Apr 10) for a faint, tilted cone of light rising from where the Sun set and leaning along the path of the planets. It is sunlight scattered by dust between the planets. Apr 1–8 are best; on Apr 9 and 10 the young crescent Moon is still up in the west until about 9:30pm and 10:40pm. It is fainter than the Milky Way, so any town glow hides it; use your eyes, not the telescope.',
    },
    {
      type:  'info',
      title: 'Moon by Antares, Venus by Neptune — dawn Apr 24',
      body:  'Two pairings on the same morning. At 5:10am IST the bright Moon (about 90% lit) sits 1° from Antares, the red star of Scorpius, in the south-west — an easy naked-eye sight. In the east, Venus is about 0.6° from Neptune (their closest, 0.24°, comes that afternoon in daylight), but this one is hard: Venus is only about 9° up at 5:19am (civil dawn), and Neptune is a mag 7.9 point that needs the telescope and a dark-enough sky. Try at 36× around 5:10–5:20am with a clear, flat eastern horizon; both fit in the 25mm field, and Neptune is the faint bluish "star" just beside Venus.',
    },
    {
      type:  'warn',
      title: 'Lyrid meteors — night of Apr 22–23 (washed out)',
      body:  'The Lyrids are active Apr 14–30 and peak around 7:10am IST on Apr 23, after sunrise, with a rate of about 18 an hour under perfect skies. This year the Moon is just two days past full and is up most of the night, so its glare will hide all but the brightest meteors. If you try, look in the last hours before dawn on Apr 22 and 23, when the radiant in Lyra is high, and face away from the Moon.',
    },
    {
      type:  'info',
      title: 'η-Aquariid meteors begin — Apr 19 (peak May 5–7)',
      body:  'The η-Aquariids, made of dust from Halley\'s Comet, become active on Apr 19 and peak on May 6. This year the peak falls at new Moon, so the sky will be dark. From our latitude the radiant rises only around 2am, so expect perhaps 10–20 meteors an hour at best, in the hour before dawn. Plan for 3–4:30am on the mornings of May 5, 6 and 7; full details are in the May edition.',
    },
  ],

  // ── OBJECTS — ordered west to east ────────────────────────────────────────
  objects: [
    {
      id:       'm106',
      navLabel: 'M106',
      name:     'M106 — Spiral in Canes Venatici',
      type:     'Spiral galaxy · Canes Venatici · mag 8.4 · ~24 million ly',
      ease:     3,
      warning:  '⚠ Needs a moonless sky — Apr 1–9 or Apr 25–30',
      meta: [
        ['Best dates', 'Apr 1–9 & Apr 25–30'],
        ['Best time',  '9pm–1am (transit ~11:10pm)'],
        ['Direction',  'High N, ~75° at best'],
        ['Use',        '25mm (36×), then 9mm (100×)'],
        ['Look for',   'Long oval glow, bright core'],
        ['Moon caution','Needs a moonless sky'],
      ],
      description: 'One of the biggest and brightest galaxies of spring. At 36× it is a clear oval glow with a bright, almost star-like centre, noticeably longer than it is wide. At 100× the oval grows and the brighter middle stands out more; on a dark night the faint outer glow seems to spread further the longer you look. The spiral arms in photographs, and the strange extra arms seen in radio and X-ray images, are far beyond a 114mm. Tip: use averted vision — look slightly to one side — and the faint ends of the oval appear.',
      finder:   'Find Phecda, the star of the Plough\'s bowl diagonally opposite Dubhe, and Chara (Beta Canum Venaticorum), the fainter of the two stars of Canes Venatici below the handle. M106 lies almost exactly halfway between them, about 7° from each. Sweep slowly at the halfway point with the 25mm for an oval smudge with a bright middle.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m106', label: '25mm · 36×\nlong oval glow, bright core' },
      ],
    },

    {
      id:       'm84_m86',
      navLabel: 'M84/M86',
      name:     'M84 & M86 — Markarian\'s Chain',
      type:     'Galaxy pair · Virgo · mag 9.1 & 8.9 · ~50–60 million ly',
      ease:     2,
      warning:  '⚠ Needs a dark, moonless sky — Apr 1–9 or Apr 25–30',
      meta: [
        ['Best dates', 'Apr 1–9 & Apr 25–30'],
        ['Best time',  '10pm–1am (transit ~11:15pm)'],
        ['Direction',  'High S, ~71° at best'],
        ['Use',        '25mm (36×) — both in one field'],
        ['Look for',   'Two round glows, ~17′ apart'],
        ['Moon caution','Needs a moonless sky'],
      ],
      description: 'Two large elliptical galaxies side by side at the heart of the Virgo Cluster, a huge crowd of galaxies. At 36× they show as two round, soft glows about 17′ apart, both in the field at once, each with a brighter middle — M84 on the west, M86 a little bigger to the east. They are the first two "links" of Markarian\'s Chain, a curved line of galaxies running north-east from here. On a very dark night, look about 20′ east-north-east of M86 for a much fainter pair of small smudges, NGC 4435 and NGC 4438, nicknamed "the Eyes". At 100× the two Messiers look bigger but dimmer, with no structure; a 114mm shows them as glows, not as shaped galaxies. Tip: slowly sweep the area — more faint smudges appear the longer you look.',
      finder:   'Find Denebola, the tail star of Leo, and Vindemiatrix (Epsilon Virginis), the 3rd-magnitude star at the top of Virgo, about 18° to its east. M84 and M86 lie very close to the halfway point between them, about 9° from each. There are no bright stars nearby, so go to the halfway point and sweep slowly with the 25mm for two round glows side by side.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m84_m86', label: '25mm · 36×\ntwo round glows, one field' },
      ],
    },

    {
      id:       'm104',
      navLabel: 'M104',
      name:     'M104 — Sombrero Galaxy',
      type:     'Spiral galaxy · Virgo · mag 8.0 · ~30 million ly',
      ease:     3,
      warning:  '⚠ Lower in the south — catch it near 11:30pm, Apr 1–9 or Apr 25–30',
      meta: [
        ['Best dates', 'Apr 1–9 & Apr 25–30'],
        ['Best time',  '10:30pm–12:30am (transit ~11:30pm)'],
        ['Direction',  'Due south, ~46° at best'],
        ['Use',        '25mm (36×), then 9mm (100×)'],
        ['Look for',   'Bright spindle, very bright core'],
        ['Moon caution','Best with no Moon'],
      ],
      description: 'A bright spiral galaxy seen almost edge-on, famous for its "hat" shape in photographs. At 36× it is a small, bright, spindle-shaped glow lying roughly east–west, with a very bright core. At 100× the spindle grows to several arcminutes long and the bright bulge in the middle is clear. On a dark, steady night, look for a thin dark line along one long edge — the dust lane that makes the brim of the "hat". It is subtle in a 114mm and easier when the galaxy is highest. The full, bright brim of the photos is beyond your scope. Tip: it is lower than the other galaxies this month, so look within an hour of 11:30pm when it is highest.',
      finder:   'Start at Spica, the brightest star of Virgo. M104 lies about 11° due west of Spica — about a fist at arm\'s length. Another route: from Algorab (Delta Corvi), the upper-left star of the Corvus quadrilateral, go about 5° north-north-east. Sweep with the 25mm for a small, bright, elongated glow.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m104', label: '9mm · 100×\nbright spindle, hint of dark lane' },
      ],
    },

    {
      id:       'm94',
      navLabel: 'M94',
      name:     'M94 — Croc\'s Eye Galaxy',
      type:     'Spiral galaxy · Canes Venatici · mag 8.2 · ~16 million ly',
      ease:     4,
      warning:  null,
      meta: [
        ['Best dates', 'Apr 1–9 & Apr 25–30'],
        ['Best time',  '9:30pm–1:30am (transit ~11:40pm)'],
        ['Direction',  'Nearly overhead, ~81° at best'],
        ['Use',        '25mm (36×), then 9mm (100×)'],
        ['Look for',   'Bright round core, soft halo'],
        ['Moon caution','Core shows through some moonlight'],
      ],
      description: 'A compact, face-on spiral with a very bright middle — one of the easiest galaxies to find in the spring sky. At 36× it looks like a fuzzy star with a soft round halo around it, a little like an out-of-focus star that will not sharpen. At 100× the bright core is clear and the halo around it is small and round. Its faint outer ring and spiral arms are beyond a 114mm; what you see is the bright inner part. Tip: because its light is packed into a small area, it shows even on hazy or partly moonlit nights when other galaxies vanish.',
      finder:   'Find Cor Caroli and Chara, the two stars of Canes Venatici under the Plough\'s handle. M94 makes a triangle with them: it is about 3° east of Chara and about 3° north of Cor Caroli (a little to the west). Point the 25mm there and look for a "star" that will not come to a sharp point.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m94', label: '9mm · 100×\nbright core, soft round halo' },
      ],
    },

    {
      id:       'cor_caroli',
      navLabel: 'Cor Caroli',
      name:     'Cor Caroli — α Canum Venaticorum',
      type:     'Double star · Canes Venatici · mag 2.9 + 5.5 · ~110 ly',
      ease:     5,
      warning:  null,
      meta: [
        ['Best dates', 'Apr 1–30'],
        ['Best time',  '9pm–2am (transit ~11:45pm)'],
        ['Direction',  'Nearly overhead, ~84° at best'],
        ['Use',        '25mm, then 9mm (100×)'],
        ['Look for',   '19″ pair — easy, unequal'],
        ['Moon caution','Any phase fine'],
      ],
      description: 'An easy, pretty double and the brightest star of the little constellation Canes Venatici, the Hunting Dogs. The name means "Charles\'s heart", after an English king. At 36× the two stars sit cleanly apart, 19″ apart: a bright white main star and a much fainter companion that many people see as pale yellow or faintly lilac — the colours are subtle, so compare them yourself. At 100× the gap is wide and the pair looks crisp. Because the Moon does not matter for doubles, this is a perfect target for the bright-Moon nights of mid-month.',
      finder:   'Find the Plough\'s handle, high in the north-east in the evening. From Alioth, the handle star nearest the bowl, go about 17° (nearly two fists) due south to the lone 3rd-magnitude star Cor Caroli. Centre it in the 25mm; the companion shows straight away.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_cor_caroli', label: '9mm · 100×\nwhite star, fainter companion' },
      ],
    },

    {
      id:       'm53',
      navLabel: 'M53',
      name:     'M53 — Globular in Coma Berenices',
      type:     'Globular cluster · Coma Berenices · mag 7.6 · ~58,000 ly',
      ease:     3,
      warning:  null,
      meta: [
        ['Best dates', 'Apr 1–11 & Apr 25–30'],
        ['Best time',  '10pm–2am (transit ~midnight)'],
        ['Direction',  'High S, ~76° at best'],
        ['Use',        '25mm (36×), then 9mm (100×)'],
        ['Look for',   'Small round glow beside α Com'],
        ['Moon caution','Best away from bright Moon'],
      ],
      description: 'A rich globular cluster, one of the more distant ones in Messier\'s list — its light has been travelling for about 58,000 years. At 36× it is a small, round, even glow, brighter towards the middle, sitting in the same field as the star Alpha Comae. At 100× it grows and looks slightly grainy at the edges on a dark, steady night, but a 114mm cannot break it into separate stars. Tip: compare it with M3 later the same night — M3 is brighter and bigger because it is closer to us.',
      finder:   'Start at Arcturus, the bright orange star in the east. Go about 16° due west (a fist and a half) to Alpha Comae (Diadem), a lone 4th-magnitude star. M53 is just 1° north-east of it — in the same 25mm field. Look for a small, round, fuzzy patch beside the star.',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m53', label: '25mm · 36×\nsmall round glow by α Com' },
      ],
    },

    {
      id:       'm3',
      navLabel: 'M3',
      name:     'M3 — Globular Cluster',
      type:     'Globular cluster · Canes Venatici · mag 6.2 · ~34,000 ly',
      ease:     4,
      warning:  null,
      meta: [
        ['Best dates', 'Apr 1–11 & Apr 25–30'],
        ['Best time',  '10:30pm–2:30am (transit ~12:30am)'],
        ['Direction',  'Nearly overhead, ~86° at best'],
        ['Use',        '25mm (36×), then 9mm (100×)'],
        ['Look for',   'Bright round glow, dense core'],
        ['Moon caution','Best away from full Moon'],
      ],
      description: 'One of the finest globular clusters in the northern sky: a ball of hundreds of thousands of old stars. At 36× it is an obvious round glow with a bright, dense centre — a fuzzy "star" that will not come to focus. At 100× the halo becomes larger and grainy at the edges, with hints of single stars on a steady night, but the core stays a soft blaze; a 114mm cannot fully break it into stars. M3 is famous for its many variable stars — over 200 are known, more than in almost any other globular cluster. Tip: it passes almost straight overhead around 12:30am mid-month, so the air above it is at its thinnest and steadiest then.',
      finder:   'Find orange Arcturus and Cor Caroli. M3 lies almost exactly halfway between them, a little nearer Arcturus — about 12° from Arcturus. There are no bright stars right beside it, so go to the halfway point and sweep slowly with the 25mm for a fuzzy round "star".',
      twoSketch: false,
      sketches: [
        { svgId: 'sk_m3', label: '9mm · 100×\ngranular halo, bright core' },
      ],
    },
  ],

  // ── GLOSSARY ───────────────────────────────────────────────────────────────
  glossary: [
    ['Magnitude (mag)',      'Brightness scale — lower is brighter. Sun −26, naked-eye limit ~6, your scope reaches ~12.'],
    ['Stationary point',     'The day a planet stops between moving westward and eastward against the stars. Mars on Apr 2, Jupiter on Apr 13.'],
    ['Galaxy',               'A huge system of billions of stars far beyond our Milky Way. April\'s galaxies are about 16–60 million light-years away.'],
    ['Virgo Cluster',        'A crowd of well over a thousand galaxies in Virgo and Coma Berenices. M84 and M86 sit near its centre.'],
    ['Elliptical galaxy',    'A smooth, round or oval galaxy of old stars with no spiral arms. M84 and M86 are this kind.'],
    ['Dust lane',            'A dark band of dust seen across a galaxy that is tilted nearly edge-on to us, as in M104.'],
    ['Globular cluster',     'A tight ball of hundreds of thousands of very old stars orbiting our galaxy. M3 and M53 are two of them.'],
    ['Double star',          'Two stars that look close together in the sky. Cor Caroli is an easy, wide pair.'],
    ['Zodiacal light',       'A faint cone of light along the path of the planets after dusk or before dawn — sunlight scattered by dust in the solar system.'],
    ['Radiant',              'The point in the sky that the meteors of a shower seem to come from. The Lyrids come from Lyra, the η-Aquariids from Aquarius.'],
    ['Terminator',           'The line between day and night on the Moon. Craters and ridges near it cast long shadows and show the most detail.'],
  ],
  scopeLimitNote: 'Your 114mm f/7.9 reflector\'s limits: limiting magnitude ~12 under dark skies · max useful magnification ~230× (100× is the practical ceiling most nights) · 265× more light than the naked eye · resolving power ~1 arcsecond on the best nights · Mars shrinks from ~11″ to ~9″ this month, so dark markings are very hard to see · April\'s galaxies show as glows with brighter middles, not spirals — a hint of M104\'s dust lane is the most detail to hope for · M3 and M53 look grainy at the edges but do not break fully into stars.',

  // ── CONDITIONS ─────────────────────────────────────────────────────────────
  darkSkyWindow: 'Apr 1–9',

}; // end SKY_DATA
