import type { ReactNode } from 'react'
import { distanceForAngleKm, steinShiftArcsec } from '../physics/techniqueToolbox'
import { CaptionBlock } from './BlackHoleGrowthPictures'
import { MUTED_COLOR, SvgLines, svgStyle, TEXT_COLOR } from './ChandraChapterPictures'
import type { LookFor } from './WideBinariesExperiment'

// Our Eyes in Space, Chapter 10 ("The Toolbox"), build step 3: the four drawings of the lensing family, with their captions.
// All wording is Claude's DRAFT of 2026-12-24, for the owner's approval (CLAUDE.md §28.1). Our own drawings, not to scale and not measurements; each caption says so.
// No physics is calculated in this file: the one worked number (the coin) comes from `techniqueToolbox.ts`. These drawings carry no guess, and white is kept for a learner's guess in other chapters, so none is used here.

const W = 920
const SOURCE = '#22d3ee'
const LENS = '#fbbf24'
const LIGHT = '#fde68a'
const OBSERVER = '#a3e635'
const IMAGE = '#f472b6'
const PLANET = '#fb923c'
const BG = '#0b1020'

function Frame({ height, label, children }: { height: number; label: string; children: ReactNode }) {
  return (
    <svg viewBox={`0 0 ${W} ${height}`} width="100%" style={svgStyle} role="img" aria-label={label}>
      <rect x={0} y={0} width={W} height={height} fill={BG} />
      {children}
    </svg>
  )
}

// ---- Drawing 1: what a lens does ----

export function DrawingLensGeometry() {
  const src = { x: 90, y: 210 }
  const lens = { x: 450, y: 210 }
  const obs = { x: 830, y: 210 }
  const bend = 62
  const slope = bend / (obs.x - lens.x)
  // The telescope follows each ray back in a straight line: from the lens plane the line keeps going away from the middle, so the galaxy seems to sit farther out than it really is.
  const apparentY = (side: 1 | -1) => lens.y - side * (bend + slope * (lens.x - src.x))
  return (
    <Frame height={400} label="Drawing 1: a far galaxy on the left, a massive cluster in the middle and a telescope on the right. Two rays of light leave the galaxy, bend round the cluster and reach the telescope. Dashed lines run back from the telescope along the directions the rays arrive from, to two places where the galaxy seems to be.">
      <SvgLines x={20} y={26} lines={['Drawing 1. What a gravitational lens does (our own sketch, not to scale)']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={44} lines={['Mass bends the path of light. Here the bending sends two rays of the same galaxy to the same telescope.']} fill={MUTED_COLOR} size={10} />

      {/* the lens, with a soft halo for all its mass, seen and unseen */}
      <circle cx={lens.x} cy={lens.y} r={74} fill={LENS} fillOpacity={0.1} stroke={LENS} strokeOpacity={0.4} strokeDasharray="4 4" />
      <circle cx={lens.x} cy={lens.y} r={22} fill={LENS} fillOpacity={0.55} stroke={LENS} />
      <SvgLines x={lens.x} y={lens.y + 108} lines={['THE LENS: a galaxy or a cluster of galaxies', 'its mass (dashed halo) bends the light']} fill={LENS} size={10.5} bold anchor="middle" />

      {/* the far galaxy */}
      <ellipse cx={src.x} cy={src.y} rx={24} ry={11} fill={SOURCE} fillOpacity={0.6} stroke={SOURCE} />
      <SvgLines x={src.x} y={src.y + 34} lines={['THE FAR GALAXY', '(the real position)']} fill={SOURCE} size={10.5} bold anchor="middle" />

      {/* the telescope */}
      <circle cx={obs.x} cy={obs.y} r={13} fill={OBSERVER} fillOpacity={0.6} stroke={OBSERVER} />
      <SvgLines x={obs.x} y={obs.y + 34} lines={['THE TELESCOPE', '(Hubble, Webb or Euclid)']} fill={OBSERVER} size={10.5} bold anchor="middle" />

      {/* the two bent rays */}
      {([1, -1] as const).map((side) => (
        <g key={side}>
          <polyline points={`${src.x + 26},${src.y - side * 2} ${lens.x},${lens.y - side * bend} ${obs.x - 14},${obs.y - side * 3}`} fill="none" stroke={LIGHT} strokeWidth={2} />
          <line x1={obs.x} y1={obs.y} x2={src.x} y2={apparentY(side)} stroke={IMAGE} strokeWidth={1.25} strokeDasharray="5 4" />
          <ellipse cx={src.x} cy={apparentY(side)} rx={20} ry={9} fill={IMAGE} fillOpacity={0.35} stroke={IMAGE} strokeDasharray="3 3" />
        </g>
      ))}
      <SvgLines x={src.x} y={apparentY(1) - 20} lines={['WHERE THE GALAXY SEEMS TO BE (image 1)']} fill={IMAGE} size={10} bold />
      <SvgLines x={src.x} y={apparentY(-1) + 34} lines={['WHERE THE GALAXY SEEMS TO BE (image 2)']} fill={IMAGE} size={10} bold />
    </Frame>
  )
}

export function drawingLensGeometryCaption(): ReactNode {
  const lookFor: LookFor[] = [
    {
      look: 'the two yellow rays, and the places where they bend.',
      means: 'each ray leaves the real galaxy, passes on one side of the lens, is bent towards it, and reaches the telescope. Light follows the bend that mass makes in space (NASA’s Roman page puts it this way: “if space-time is bent – which happens near something massive, like a star – light follows the curve”).',
      matters: 'the telescope cannot tell that the light was bent. It only sees which way each ray arrives from, and that is what the next item is about.',
    },
    {
      look: 'the pink dashed lines and the two pink shapes.',
      means: 'the telescope sees each ray coming from the direction it arrives from, so it sees the galaxy in two places, both away from where the galaxy really is. Two places is the simplest case: a real lens can make more copies, arcs or a ring (the next drawing).',
      matters: 'this is why a lens makes pictures that look “wrong”: copies, arcs and shifted positions are the signature of bent light.',
    },
    {
      look: 'the dashed halo around the lens.',
      means: 'a lens bends light by all of its mass, whether the mass shines or not. The halo stands for all of it, including dark matter, which gives off no light.',
      matters: 'because the bending depends on the mass and not on the brightness, how the light is bent can be used to measure how much mass is there, which is how lensing maps dark matter.',
    },
  ]
  return (
    <CaptionBlock
      title="Drawing 1"
      intro="A sideways view of the idea. Light travels from a far galaxy (left) past a massive lens (middle) to a telescope (right). It is a sketch of the idea: nothing in it is to scale, and it carries no measurement and no guess."
      bullets={[
        <>
          <strong>The cyan oval</strong> is the far galaxy at its real position. <strong>The amber circle and its dashed halo</strong> are the lens, a galaxy or a cluster of galaxies whose gravity does the bending. <strong>The green circle</strong> is a telescope.
        </>,
        <>
          <strong>The yellow lines</strong> are the paths of the light. <strong>The pink dashed lines and ovals</strong> show where the telescope sees the galaxy: along the line each ray arrives on, as if the light had come in straight.
        </>,
      ]}
      worked={
        <>
          Look through the bottom of a wine glass at a street lamp. The lamp does not look like one lamp in one place: it may be smeared into a ring, or copied into two or three. The glass bends the light on its way to your eye, and your eye follows each ray back in a straight line. A heavy cluster of galaxies does the same for a galaxy behind it, only with gravity in place of glass.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Imagined for this page:</em> the whole sketch, drawn to show the idea. It is not a picture of any real lens. <em>Stated by the agencies:</em> that mass bends the light that passes it and can make several images of a far object (NASA, “Hubble’s Gravitational Lenses”; NASA, “Roman: microlensing”). <em>Measured:</em> nothing is measured here.
        </>
      }
    />
  )
}

// ---- Drawing 2: strong and weak lensing ----

// A small fixed list of ellipses (x, y, tilt in degrees), so the "without" and "with" fields are the same galaxies. No random numbers: the drawing is the same every time.
const FIELD: { x: number; y: number; tilt: number }[] = [
  { x: -90, y: -70, tilt: 20 }, { x: -30, y: -85, tilt: -35 }, { x: 40, y: -75, tilt: 70 }, { x: 95, y: -60, tilt: 5 },
  { x: -100, y: -5, tilt: -60 }, { x: 105, y: 0, tilt: 40 },
  { x: -95, y: 65, tilt: 15 }, { x: -35, y: 80, tilt: -20 }, { x: 35, y: 85, tilt: 55 }, { x: 92, y: 68, tilt: -75 },
  { x: -55, y: -30, tilt: 80 }, { x: 60, y: 35, tilt: -10 },
]

export function DrawingStrongWeak() {
  const panel = (cx: number) => cx
  // The tilt a galaxy gets from the lens: along the circle round the lens centre (this is the pattern, exaggerated).
  const tangent = (x: number, y: number) => (Math.atan2(y, x) * 180) / Math.PI + 90
  return (
    <Frame height={420} label="Drawing 2: three panels. Left, a lens and a bright ring round it. Middle, a lens, arcs and separate copies of one object. Right, two fields of the same galaxies, one with random tilts and one with each galaxy slightly stretched in a circle round a lens.">
      <SvgLines x={20} y={26} lines={['Drawing 2. Strong lensing and weak lensing (our own sketches, not to scale)']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={44} lines={['Same cause, different strength: a lens that is very massive and well lined up changes a picture a lot; a lens far off changes it a little.']} fill={MUTED_COLOR} size={10} />

      {/* panel 1: a ring */}
      <g>
        <SvgLines x={panel(150)} y={88} lines={['STRONG: a ring', '(a near-perfect line-up)']} fill={TEXT_COLOR} size={11} bold anchor="middle" />
        <circle cx={150} cy={210} r={58} fill="none" stroke={SOURCE} strokeWidth={6} strokeOpacity={0.8} />
        <circle cx={150} cy={210} r={12} fill={LENS} fillOpacity={0.6} stroke={LENS} />
        <SvgLines x={150} y={296} lines={['THE LENS in the centre', 'THE RING is one galaxy,', 'smeared all the way round']} fill={MUTED_COLOR} size={10} anchor="middle" />
      </g>
      {/* panel 2: arcs and copies */}
      <g>
        <SvgLines x={panel(410)} y={88} lines={['STRONG: arcs and copies', '(a looser line-up)']} fill={TEXT_COLOR} size={11} bold anchor="middle" />
        <circle cx={410} cy={210} r={14} fill={LENS} fillOpacity={0.6} stroke={LENS} />
        <path d="M 352 188 A 62 62 0 0 1 392 152" fill="none" stroke={SOURCE} strokeWidth={6} strokeOpacity={0.85} strokeLinecap="round" />
        <path d="M 470 236 A 62 62 0 0 1 438 270" fill="none" stroke={SOURCE} strokeWidth={6} strokeOpacity={0.85} strokeLinecap="round" />
        <ellipse cx={468} cy={170} rx={9} ry={5} fill={SOURCE} fillOpacity={0.8} stroke={SOURCE} />
        <ellipse cx={368} cy={256} rx={9} ry={5} fill={SOURCE} fillOpacity={0.8} stroke={SOURCE} />
        <SvgLines x={410} y={296} lines={['all four shapes are the', 'SAME far galaxy, seen again']} fill={MUTED_COLOR} size={10} anchor="middle" />
      </g>
      {/* panel 3: a field of galaxies */}
      <g>
        <SvgLines x={panel(745)} y={88} lines={['WEAK: shapes nudged', '(a distant, light bend)']} fill={TEXT_COLOR} size={11} bold anchor="middle" />
        {([0, 1] as const).map((k) => {
          const ox = 670 + k * 150
          const oy = 205
          return (
            <g key={k}>
              <rect x={ox - 70} y={oy - 70} width={140} height={140} fill="none" stroke={MUTED_COLOR} strokeOpacity={0.5} />
              {k === 1 && <circle cx={ox} cy={oy} r={5} fill={LENS} stroke={LENS} />}
              {FIELD.map((g, i) => {
                const gx = (g.x / 110) * 62
                const gy = (g.y / 110) * 62
                const tilt = k === 0 ? g.tilt : tangent(gx, gy)
                const rx = k === 0 ? 9 : 12
                const ry = k === 0 ? 9 : 6
                return <ellipse key={i} cx={ox + gx} cy={oy + gy} rx={rx} ry={ry} transform={`rotate(${tilt} ${ox + gx} ${oy + gy})`} fill={SOURCE} fillOpacity={0.5} stroke={SOURCE} />
              })}
              <SvgLines x={ox} y={oy + 90} lines={[k === 0 ? 'without a lens' : 'with a lens (exaggerated)']} fill={MUTED_COLOR} size={10} anchor="middle" />
            </g>
          )
        })}
        <SvgLines x={745} y={330} lines={['in real life the stretch is only', 'a few percent, so it is found by', 'averaging over a great many galaxies']} fill={MUTED_COLOR} size={10} anchor="middle" />
      </g>
    </Frame>
  )
}

export function drawingStrongWeakCaption(): ReactNode {
  const lookFor: LookFor[] = [
    {
      look: 'the ring in the left panel and the arcs and copies in the middle panel.',
      means: 'strong lensing: the lens is massive enough, and the line-up close enough, that one galaxy is bent into a ring, into curved arcs, or into several separate copies, all of the same far galaxy. A ring needs an almost perfect line-up; a looser line-up gives arcs and copies instead.',
      matters: 'you can see strong lensing in a single picture, so each one can be studied on its own. ESA’s Euclid pages say that strong lensing is “one of the few ways we can measure the mass of galaxies”, and that a lens also magnifies the object behind it, so a galaxy too faint to see alone may show.',
    },
    {
      look: 'the two small fields on the right, with and without a lens.',
      means: 'weak lensing: in the left field the galaxies are tilted at random. In the right field each one is stretched a little along a circle round the lens, and the circle pattern is the clue. In real life the stretch is only a few percent (ESA), far too little to see in any one galaxy, because galaxies are not round to begin with.',
      matters: 'this is why weak lensing needs enormous numbers of galaxies: only by averaging over many does a real pattern stand out from the galaxies’ own shapes. It maps mass over wide areas, including dark matter, but needs a whole survey, not one picture.',
    },
    {
      look: 'which galaxies are “the same” in the middle panel.',
      means: 'the four shapes (two arcs and two ovals) are not four galaxies. They are four views of one galaxy, made by the way the lens bends the light on different routes.',
      matters: 'astronomers have to work out which shapes are copies of one thing. Euclid’s team did it first with AI and then with volunteers, as the card says.',
    },
  ]
  return (
    <CaptionBlock
      title="Drawing 2"
      intro="Three small panels that show strong lensing (left and middle) and weak lensing (right). They are sketches of the idea in the same colours as Drawing 1: cyan for the far galaxy, amber for the lens."
      bullets={[
        <>
          <strong>The amber dot</strong> is the lens, as before. <strong>The cyan rings, arcs and ovals</strong> are the far galaxy, or in the right-hand panel a field of different galaxies.
        </>,
        <>
          <strong>The two grey boxes on the right</strong> hold the same twelve galaxies. In the left box they are tilted every which way, as galaxies really are. In the right box, a lens at the centre has stretched each one a little along a circle round it. The stretch here is drawn far larger than it is in life, so that you can see it.
        </>,
      ]}
      worked={
        <>
          The grass on a windy field: each blade leans a little in its own way, so one blade tells you almost nothing about the wind. But if you measure ten thousand blades and every one leans a little more to the east than to the west, you know the wind blows from the west. Weak lensing is that. One galaxy’s shape tells you little; the shared lean of millions tells you where the mass is.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Imagined for this page:</em> all three panels, drawn to show the idea. The stretch in the right-hand panel is exaggerated. <em>Stated by the agencies:</em> that strong lensing gives rings, arcs and multiple images and that weak lensing distorts shapes “by a few percent” and can be found only by “analysing large numbers of sources in a statistical way” (NASA, “Hubble’s Gravitational Lenses”; ESA, “What Euclid will measure: weak lensing”). <em>Measured:</em> nothing is measured here.
        </>
      }
    />
  )
}

// ---- Drawing 3: microlensing ----

export function DrawingMicrolensing() {
  const left = 90
  const right = 860
  const top = 150
  const base = 300
  const xAt = (t: number) => left + t * (right - left)
  // A smooth rise and fall (a bell shape) with a small extra bump on the way down. Both are drawn as a sketch; the heights are not data.
  const planetT = 0.62
  const height = (t: number) => 0.85 * Math.exp(-Math.pow((t - 0.5) / 0.14, 2)) + 0.2 * Math.exp(-Math.pow((t - planetT) / 0.012, 2))
  const yAt = (t: number) => base - (base - top) * height(t)
  const curve: string[] = []
  for (let i = 0; i <= 240; i++) {
    const t = i / 240
    curve.push(`${xAt(t).toFixed(1)},${yAt(t).toFixed(1)}`)
  }
  return (
    <Frame height={460} label="Drawing 3: three small snapshots of a star passing in front of a farther star, and below them a graph of brightness against time. The brightness rises to a peak and falls back, and on the falling side there is a small extra bump.">
      <SvgLines x={20} y={26} lines={['Drawing 3. Microlensing: a brightness curve (our own sketch, not data)']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={44} lines={['A star passes almost exactly in front of a farther star. For a while the farther one looks brighter.']} fill={MUTED_COLOR} size={10} />

      {/* three snapshots */}
      {[0.28, 0.5, 0.72].map((t, i) => (
        <g key={i}>
          <rect x={xAt(t) - 70} y={62} width={140} height={44} fill="none" stroke={MUTED_COLOR} strokeOpacity={0.5} />
          <circle cx={xAt(t)} cy={84} r={5} fill={SOURCE} stroke={SOURCE} />
          <circle cx={xAt(t) - 52 + i * 52} cy={84} r={9} fill={LENS} fillOpacity={0.6} stroke={LENS} />
        </g>
      ))}
      <SvgLines x={xAt(0.28)} y={122} lines={['lens star still to the side']} fill={MUTED_COLOR} size={9.5} anchor="middle" />
      <SvgLines x={xAt(0.5)} y={122} lines={['lens star in front']} fill={MUTED_COLOR} size={9.5} anchor="middle" />
      <SvgLines x={xAt(0.72)} y={122} lines={['lens star moving away']} fill={MUTED_COLOR} size={9.5} anchor="middle" />

      {/* the graph */}
      <line x1={left} y1={base} x2={right} y2={base} stroke={MUTED_COLOR} />
      <line x1={left} y1={top} x2={left} y2={base} stroke={MUTED_COLOR} />
      <SvgLines x={left - 8} y={top + 14} lines={['brighter']} fill={MUTED_COLOR} size={10} anchor="end" />
      <SvgLines x={left - 8} y={base} lines={['normal']} fill={MUTED_COLOR} size={10} anchor="end" />
      <SvgLines x={(left + right) / 2} y={base + 28} lines={['time (the real scale depends on the event)  →']} fill={MUTED_COLOR} size={10} anchor="middle" />
      <polyline points={curve.join(' ')} fill="none" stroke={SOURCE} strokeWidth={2.5} />
      <SvgLines x={xAt(0.5)} y={yAt(0.5) - 12} lines={['the farther star at its brightest']} fill={SOURCE} size={10.5} bold anchor="middle" />

      {/* the planet's extra feature */}
      <circle cx={xAt(planetT)} cy={yAt(planetT)} r={9} fill="none" stroke={PLANET} strokeWidth={2} />
      <line x1={xAt(planetT) + 8} y1={yAt(planetT) - 8} x2={xAt(planetT) + 56} y2={yAt(planetT) - 50} stroke={PLANET} />
      <SvgLines x={xAt(planetT) + 60} y={yAt(planetT) - 66} lines={['a short extra bump:', 'a sign of a planet', 'going round the lens star']} fill={PLANET} size={10.5} bold />

      {/* a note on sampling */}
      <SvgLines x={left} y={base + 60} lines={['To catch a short extra feature, a telescope must look often. Roman will look every 12 minutes at its bulge field.']} fill={MUTED_COLOR} size={10} />
    </Frame>
  )
}

export function drawingMicrolensingCaption(): ReactNode {
  const lookFor: LookFor[] = [
    {
      look: 'the three small snapshots at the top, from left to right.',
      means: 'a star (amber) drifts across the line of sight to a farther star (cyan). At the left it is off to one side, in the middle it is right in front, and at the right it has moved on. The two stars are very far apart; they only seem to meet because of the line from us.',
      matters: 'it is a chance alignment, so it happens once and is over, and it cannot be repeated. A telescope has to be looking at the right time, and that is why microlensing needs a survey that keeps watching.',
    },
    {
      look: 'the blue curve below, rising to a peak and falling back.',
      means: 'brightness against time. While the lens star is near the line, its gravity bends more of the farther star’s light towards us, so the farther star looks brighter. As the lens star moves away the brightness falls back to normal.',
      matters: 'the shape of the rise and fall carries the story of the event, so the curve is the data. It has the same job as the dip in Chapter 5’s transit curve, but it goes up and not down.',
    },
    {
      look: 'the orange circle and its label.',
      means: 'if the lens star has a planet, the planet adds a short extra bump to the curve, and the ring marks it. The label says “a sign of a planet”. NASA described exactly this when TESS’s closely spaced looks showed “extra features in the light curve caused by a planet”.',
      matters: 'microlensing can find planets that no other method finds easily, including ones far from their star. It is a one-off: it can only be seen if a telescope happens to be looking at that moment, and often enough to catch a feature that is short.',
    },
  ]
  return (
    <CaptionBlock
      title="Drawing 3"
      intro="A star passes in front of a farther one, and the farther one brightens for a while. The top shows three moments in the event, and the graph underneath shows the brightness through the whole event. A light curve is brightness over time, as in Chapter 5."
      bullets={[
        <>
          <strong>The amber circle</strong> is the star in front (the lens). <strong>The cyan dot</strong> is the farther star, which is the one we watch.
        </>,
        <>
          <strong>The line along the bottom of the graph</strong> is time, and <strong>the line up the left side</strong> is how bright the farther star looks. The curve’s height and width here are only a sketch: real events differ.
        </>,
        <>
          <strong>The orange ring</strong> marks where a planet’s short extra feature would show on the curve.
        </>,
      ]}
      worked={
        <>
          Slide a magnifying glass across a line of print. The letters swell as the glass passes over them and shrink back as it leaves, and nothing about the letters changed. A passing star does the same to a farther star’s light, with its gravity in place of the glass.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Imagined for this page:</em> the whole drawing, its curve and its planet feature. It is a sketch, not an event. <em>Stated by the agencies:</em> that a nearer object passing close to a distant star bends and magnifies its light, that a planet adds extra features to the light curve, and that Roman will observe its bulge field every 12 minutes (NASA, “Roman: microlensing”; NASA, “TESS mission finds planetary system in new way”; NASA, “Roman Galactic Bulge Time-Domain Survey”). <em>Measured:</em> nothing is measured here.
        </>
      }
    />
  )
}

// ---- Drawing 4: time delay ----

export function DrawingTimeDelay() {
  const src = { x: 90, y: 140 }
  const lens = { x: 400, y: 140 }
  const obs = { x: 700, y: 140 }
  const g1 = 295
  const g2 = 390
  const x0 = 90
  const x1 = 830
  const t1 = 0.25
  const t2 = 0.6
  return (
    <Frame height={445} label="Drawing 4: an exploding star on the left, a lens in the middle and a telescope on the right. Light reaches the telescope by two routes, a shorter one above the lens and a longer one below it. Below, two brightness graphs show the same flare, the second one later.">
      <SvgLines x={20} y={26} lines={['Drawing 4. Time delay: one explosion, two routes (our own sketch, not to scale)']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={44} lines={['Light that takes the longer route arrives later, so the same flare is seen twice.']} fill={MUTED_COLOR} size={10} />

      <circle cx={lens.x} cy={lens.y} r={20} fill={LENS} fillOpacity={0.55} stroke={LENS} />
      <SvgLines x={lens.x} y={lens.y - 28} lines={['THE LENS']} fill={LENS} size={10.5} bold anchor="middle" />
      <circle cx={src.x} cy={src.y} r={14} fill={SOURCE} fillOpacity={0.6} stroke={SOURCE} />
      <SvgLines x={src.x} y={src.y + 34} lines={['THE EXPLOSION', '(a supernova)']} fill={SOURCE} size={10.5} bold anchor="middle" />
      <circle cx={obs.x} cy={obs.y} r={13} fill={OBSERVER} fillOpacity={0.6} stroke={OBSERVER} />
      <SvgLines x={obs.x} y={obs.y + 34} lines={['THE TELESCOPE']} fill={OBSERVER} size={10.5} bold anchor="middle" />

      <polyline points={`${src.x + 14},${src.y - 3} ${lens.x},${lens.y - 56} ${obs.x - 14},${obs.y - 3}`} fill="none" stroke={LIGHT} strokeWidth={2} />
      <polyline points={`${src.x + 14},${src.y + 3} ${lens.x - 60},${lens.y + 50} ${lens.x},${lens.y + 62} ${lens.x + 60},${lens.y + 50} ${obs.x - 14},${obs.y + 3}`} fill="none" stroke={IMAGE} strokeWidth={2} />
      <SvgLines x={lens.x} y={lens.y - 66} lines={['route 1: the shorter road']} fill={LIGHT} size={10} bold anchor="middle" />
      <SvgLines x={lens.x} y={lens.y + 82} lines={['route 2: the longer road']} fill={IMAGE} size={10} bold anchor="middle" />

      {/* two brightness graphs: the same flare, the second later */}
      {[
        { y: g1, colour: LIGHT, label: 'image 1 (route 1): brightness over time', t: t1 },
        { y: g2, colour: IMAGE, label: 'image 2 (route 2): brightness over time', t: t2 },
      ].map((g, i) => {
        const pts: string[] = []
        for (let k = 0; k <= 100; k++) {
          const t = k / 100
          const h = t < g.t ? 0 : Math.exp(-(t - g.t) / 0.1) * 40
          pts.push(`${(x0 + t * (x1 - x0)).toFixed(1)},${(g.y - h).toFixed(1)}`)
        }
        return (
          <g key={i}>
            <line x1={x0} y1={g.y} x2={x1} y2={g.y} stroke={MUTED_COLOR} />
            <polyline points={pts.join(' ')} fill="none" stroke={g.colour} strokeWidth={2.5} />
            <SvgLines x={x0} y={g.y - 52} lines={[g.label]} fill={g.colour} size={10.5} bold />
          </g>
        )
      })}
      <line x1={x0 + t1 * (x1 - x0)} y1={g1 - 46} x2={x0 + t1 * (x1 - x0)} y2={g2 + 6} stroke={MUTED_COLOR} strokeDasharray="3 3" />
      <line x1={x0 + t2 * (x1 - x0)} y1={g1 - 46} x2={x0 + t2 * (x1 - x0)} y2={g2 + 6} stroke={MUTED_COLOR} strokeDasharray="3 3" />
      <line x1={x0 + t1 * (x1 - x0)} y1={343} x2={x0 + t2 * (x1 - x0)} y2={343} stroke={TEXT_COLOR} />
      <SvgLines x={x0 + ((t1 + t2) / 2) * (x1 - x0)} y={336} lines={['the time delay']} fill={TEXT_COLOR} size={10.5} bold anchor="middle" />
      <SvgLines x={x1} y={g2 + 30} lines={['time  →']} fill={MUTED_COLOR} size={10} anchor="end" />
    </Frame>
  )
}

export function drawingTimeDelayCaption(): ReactNode {
  const lookFor: LookFor[] = [
    {
      look: 'the two coloured routes, one short and one long.',
      means: 'the lens bends the same explosion’s light onto two different paths to the telescope. Light travels at a fixed speed, so the longer path takes longer, even though the light left at the same moment.',
      matters: 'the two images are not simultaneous. The same flare is seen twice, on two different dates.',
    },
    {
      look: 'the two graphs and the gap between the dashed lines.',
      means: 'each graph shows the same flare of the supernova, as seen in one of the images. The second graph repeats the first, later. The gap is the time delay.',
      matters: 'the size of the delay depends on how long the two routes are and on how fast space is expanding, so measuring it, together with the lens’s own properties, gives a way to find the expansion rate. NASA’s page on Webb’s supernova H0pe says that “the time delays, supernova distance, and gravitational lensing properties yield a value for the Hubble constant”.',
    },
    {
      look: 'that the picture has no numbers.',
      means: 'real delays depend on the lens and can be days, months or longer; this sketch does not say how long, because no real value is drawn.',
      matters: 'it is the way of thinking that is the point: a delay is a clock that was built into the sky.',
    },
  ]
  return (
    <CaptionBlock
      title="Drawing 4"
      intro="One explosion seen through a lens by two routes, and what each route’s image looks like on a graph. The Hubble constant is the speed at which the universe is expanding for every unit of distance; this card only says that a delay can be used to measure it. It is a sketch with no numbers and no guess."
      bullets={[
        <>
          <strong>The cyan dot</strong> is the exploding star, <strong>the amber circle</strong> is the lens and <strong>the green circle</strong> is the telescope. <strong>The yellow road</strong> is the shorter route, and <strong>the pink road</strong> is the longer one.
        </>,
        <>
          <strong>Each graph</strong> is brightness against time for one of the two images. A flat line is the quiet before the flare, the sudden rise is the flare, and the slow fall is it fading. The second graph is the first moved later.
        </>,
      ]}
      worked={
        <>
          Two friends leave the same town at the same moment for the same city, one by a direct road and one by a longer road round a hill. They drive at the same speed, so they do not arrive together. The one on the long road arrives later, and the gap tells you how much longer the road is. The lens makes two roads out of one, and the delay between the flares is the gap.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Imagined for this page:</em> the whole sketch, including the two routes and the two curves. <em>Stated by the agencies:</em> that a lens can bend a supernova’s light into several images and that delays between them help to measure the Hubble constant (NASA, “Webb Researchers Discover Lensed Supernova, Confirm Hubble Tension”). <em>Measured:</em> nothing is measured here.
        </>
      }
    />
  )
}

/** The coin comparison for the astrometric card: this page's own sum, from the module. */
export function coinComparison(): { widthCm: number; km: number } {
  return { widthCm: 1, km: distanceForAngleKm(1, steinShiftArcsec()) }
}
