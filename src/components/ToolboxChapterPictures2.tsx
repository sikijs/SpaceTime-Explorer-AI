import type { ReactNode } from 'react'
import { earthDipPercent, GAIA_PLANET_SEARCH_PARSEC, jupiterDipPercent, oneInEveryAfterBlocking, WEBB_CORONAGRAPH_BLOCKS_PERCENT } from '../physics/techniqueToolbox'
import { CaptionBlock } from './BlackHoleGrowthPictures'
import { MUTED_COLOR, SvgLines, svgStyle, TEXT_COLOR } from './ChandraChapterPictures'
import type { LookFor } from './WideBinariesExperiment'

// Our Eyes in Space, Chapter 10 ("The Toolbox"), build step 4: Drawings 5 to 10, for the glare, planet and spectroscopy families, with their captions.
// All wording is Claude's DRAFT of 2026-12-24, for the owner's approval (CLAUDE.md §28.1). Our own drawings, not to scale and not measurements; each caption says so.
// The numbers in the captions come from `techniqueToolbox.ts` (Chapter 5's dips; NASA's 99.99999999 percent; ESA's 500 parsecs). White is kept for a learner's guess in other chapters, so none is used here.

const W = 920
const STAR = '#fbbf24'
const PLANET = '#fb923c'
const SOURCE = '#22d3ee'
const LIGHT = '#fde68a'
const MASK = '#64748b'
const OBSERVER = '#a3e635'
const IMAGE = '#f472b6'
const BG = '#0b1020'

function Frame({ height, label, children }: { height: number; label: string; children: ReactNode }) {
  return (
    <svg viewBox={`0 0 ${W} ${height}`} width="100%" style={svgStyle} role="img" aria-label={label}>
      <defs>
        <radialGradient id="tb-glare" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={STAR} stopOpacity={0.95} />
          <stop offset="35%" stopColor={STAR} stopOpacity={0.45} />
          <stop offset="100%" stopColor={STAR} stopOpacity={0} />
        </radialGradient>
        <linearGradient id="tb-rainbow" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#a78bfa" />
          <stop offset="20%" stopColor="#60a5fa" />
          <stop offset="40%" stopColor="#34d399" />
          <stop offset="60%" stopColor="#facc15" />
          <stop offset="80%" stopColor="#fb923c" />
          <stop offset="100%" stopColor="#f87171" />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={W} height={height} fill={BG} />
      {children}
    </svg>
  )
}

// ---- Drawing 5: the coronagraph ----

export function DrawingCoronagraph() {
  const panel = (cx: number, masked: boolean) => (
    <g>
      <rect x={cx - 190} y={86} width={380} height={290} fill="none" stroke={MUTED_COLOR} strokeOpacity={0.5} />
      <circle cx={cx} cy={230} r={130} fill="url(#tb-glare)" opacity={masked ? 0.3 : 1} />
      <circle cx={cx + 118} cy={178} r={5} fill={PLANET} stroke={PLANET} />
      {masked ? (
        <>
          <circle cx={cx} cy={230} r={46} fill={BG} stroke={MASK} strokeWidth={2} />
          <SvgLines x={cx} y={228} lines={['THE MASK', 'covers the star']} fill={MASK} size={10} bold anchor="middle" />
          <SvgLines x={cx} y={324} lines={['the star’s glare is blocked, so the planet shows']} fill={MUTED_COLOR} size={10} anchor="middle" />
        </>
      ) : (
        <>
          <circle cx={cx} cy={230} r={16} fill={STAR} stroke={STAR} />
          <SvgLines x={cx} y={324} lines={['the star’s glare drowns the faint planet']} fill={MUTED_COLOR} size={10} anchor="middle" />
        </>
      )}
      <SvgLines x={cx + 118} y={166} lines={['A FAINT PLANET']} fill={PLANET} size={10} bold anchor="middle" />
      {!masked && <SvgLines x={cx} y={266} lines={['THE STAR']} fill={STAR} size={10} bold anchor="middle" />}
    </g>
  )
  return (
    <Frame height={410} label="Drawing 5: two panels. Left, a bright star with a glare that hides a faint planet beside it. Right, the same view with a round mask over the star, so the glare is gone and the planet can be seen.">
      <SvgLines x={20} y={26} lines={['Drawing 5. A coronagraph (our own sketch, not to scale)']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={44} lines={['The same view of the sky, without and with a mask inside the camera that covers the star.']} fill={MUTED_COLOR} size={10} />
      <SvgLines x={230} y={76} lines={['WITHOUT A CORONAGRAPH']} fill={TEXT_COLOR} size={11} bold anchor="middle" />
      <SvgLines x={690} y={76} lines={['WITH A CORONAGRAPH']} fill={TEXT_COLOR} size={11} bold anchor="middle" />
      {panel(230, false)}
      {panel(690, true)}
    </Frame>
  )
}

export function drawingCoronagraphCaption(): ReactNode {
  const left = oneInEveryAfterBlocking(WEBB_CORONAGRAPH_BLOCKS_PERCENT)
  const lookFor: LookFor[] = [
    {
      look: 'the glow around the star in the left panel.',
      means: 'a star is so much brighter than a planet beside it that its light spreads over the picture and swamps the planet. The glow here is that spread-out light.',
      matters: 'this is the problem a coronagraph solves. Without it a faint planet right next to a star cannot be seen, however big the telescope is.',
    },
    {
      look: 'the grey disc in the right panel, and the orange dot beside it.',
      means: 'the mask sits inside the camera and covers the star’s image. The glow is much weaker, and the planet, which was hidden, can be picked out beside the mask.',
      matters: 'it is how Webb has photographed young giant planets, and how Hubble photographed a disc of dust round a star. The planet is not made brighter: the star is made fainter.',
    },
    {
      look: 'that the planet is drawn in both panels.',
      means: 'the planet is there in both. Only what the camera lets through has changed.',
      matters: 'a coronagraph does not find anything new by itself. It removes the light that was in the way.',
    },
  ]
  return (
    <CaptionBlock
      title="Drawing 5"
      intro="Two views of the same patch of sky. The left shows what a camera sees when a bright star sits next to a faint planet. The right shows the same view with a coronagraph. It is a sketch of the idea: it is not to scale, it is not a picture of a real star, and it carries no guess."
      bullets={[
        <>
          <strong>The yellow glow and dot</strong> are the star and its glare. <strong>The orange dot</strong> is a faint planet. <strong>The grey disc</strong> is the mask. The planet is far fainter than the star, so it is drawn as a tiny dot.
        </>,
      ]}
      worked={
        <>
          Hold up your thumb at arm’s length to cover the Sun, and you can suddenly see a bird or an aircraft close beside it that the glare had hidden. A coronagraph is a thumb inside the camera. NASA says that Webb’s coronagraphs block {WEBB_CORONAGRAPH_BLOCKS_PERCENT} percent of a star’s light. That leaves one part in every {left.toLocaleString('en-GB')} (100 − 99.99999999 = 0.00000001 percent, and 1 ÷ 0.0000000001 = 10 billion), and NASA says that Webb can spot planets “over 10 million times fainter” than their stars.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Imagined for this page:</em> the whole drawing. <em>Stated by the agencies:</em> that a coronagraph blocks a star’s light so that faint planets and discs beside it show, and the 99.99999999 percent (NASA, “How will Webb study exoplanets?” and “How Webb’s coronagraphs reveal exoplanets in the infrared”). <em>Calculated here:</em> one part in ten billion, from that percentage. <em>Measured:</em> nothing is measured here.
        </>
      }
    />
  )
}

// ---- Drawing 6: transit and transmission ----

export function DrawingTransit() {
  const base = 330
  const x0 = 70
  const x1 = 440
  // a flat line with a shallow dip: built by hand so the shape is clear
  const dipPts = `${x0},${base - 40} ${x0 + 0.33 * (x1 - x0)},${base - 40} ${x0 + 0.37 * (x1 - x0)},${base - 28} ${x0 + 0.63 * (x1 - x0)},${base - 28} ${x0 + 0.67 * (x1 - x0)},${base - 40} ${x1},${base - 40}`
  return (
    <Frame height={400} label="Drawing 6: two panels. Left, a planet crossing in front of a star, and below it a graph of the star's brightness with a shallow dip while the planet crosses. Right, starlight passing through the thin air of a planet on its way to a telescope, and a rainbow strip with a few dark gaps.">
      <SvgLines x={20} y={26} lines={['Drawing 6. A transit, and what the planet’s air does to the light (our own sketches, not to scale)']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={44} lines={['Left: the star dims a little when a planet crosses. Right: starlight that grazes the planet’s air carries a mark of what the air holds.']} fill={MUTED_COLOR} size={10} />

      {/* left: the transit */}
      <SvgLines x={255} y={76} lines={['THE DIP (a transit)']} fill={TEXT_COLOR} size={11} bold anchor="middle" />
      <circle cx={255} cy={150} r={52} fill={STAR} fillOpacity={0.45} stroke={STAR} strokeWidth={2} />
      <circle cx={255} cy={150} r={13} fill={BG} stroke={PLANET} strokeWidth={2} />
      <SvgLines x={255} y={218} lines={['THE STAR', 'the planet is a dark disc in front of it']} fill={STAR} size={10} bold anchor="middle" />
      <line x1={x0} y1={base} x2={x1} y2={base} stroke={MUTED_COLOR} />
      <line x1={x0} y1={base - 60} x2={x1} y2={base - 60} stroke={MUTED_COLOR} strokeOpacity={0} />
      <polyline points={dipPts} fill="none" stroke={SOURCE} strokeWidth={2.5} />
      <SvgLines x={x0} y={base - 70} lines={['the star’s brightness over time']} fill={SOURCE} size={10.5} bold />
      <SvgLines x={(x0 + x1) / 2} y={base - 6} lines={['the planet crosses']} fill={MUTED_COLOR} size={10} anchor="middle" />
      <SvgLines x={x1} y={base + 22} lines={['time  →']} fill={MUTED_COLOR} size={10} anchor="end" />

      {/* right: transmission spectroscopy */}
      <SvgLines x={690} y={76} lines={['THE PLANET’S AIR (transmission spectroscopy)']} fill={TEXT_COLOR} size={11} bold anchor="middle" />
      <circle cx={540} cy={170} r={34} fill={STAR} fillOpacity={0.45} stroke={STAR} strokeWidth={2} />
      <SvgLines x={540} y={226} lines={['THE STAR']} fill={STAR} size={10} bold anchor="middle" />
      <circle cx={690} cy={170} r={16} fill={BG} stroke={PLANET} strokeWidth={2} />
      <circle cx={690} cy={170} r={23} fill="none" stroke={PLANET} strokeOpacity={0.5} strokeWidth={5} />
      <SvgLines x={690} y={218} lines={['THE PLANET', 'with a thin ring of air']} fill={PLANET} size={10} bold anchor="middle" />
      <circle cx={840} cy={170} r={11} fill={OBSERVER} fillOpacity={0.6} stroke={OBSERVER} />
      <SvgLines x={840} y={204} lines={['THE TELESCOPE']} fill={OBSERVER} size={10} bold anchor="middle" />
      <line x1={570} y1={152} x2={668} y2={152} stroke={LIGHT} strokeWidth={1.5} />
      <line x1={712} y1={152} x2={829} y2={166} stroke={LIGHT} strokeWidth={1.5} />
      <SvgLines x={690} y={138} lines={['light that grazes the air']} fill={LIGHT} size={9.5} anchor="middle" />
      <rect x={560} y={262} width={300} height={34} fill="url(#tb-rainbow)" />
      {[0.18, 0.43, 0.7].map((f, i) => (
        <rect key={i} x={560 + 300 * f - 3} y={262} width={6} height={34} fill={BG} />
      ))}
      <SvgLines x={710} y={316} lines={['the starlight, split into colours: the dark gaps are colours the air absorbed']} fill={IMAGE} size={10} bold anchor="middle" />
      <SvgLines x={710} y={332} lines={['each kind of gas absorbs its own colours, so the gaps are a fingerprint']} fill={MUTED_COLOR} size={10} anchor="middle" />
    </Frame>
  )
}

export function drawingTransitCaption(): ReactNode {
  const j = jupiterDipPercent()
  const e = earthDipPercent()
  const lookFor: LookFor[] = [
    {
      look: 'the dip in the graph on the left.',
      means: `the star is a little dimmer while the planet is in front of it. The planet blocks a share of the star’s disc, so the dip is the share of the area it covers. From Chapter 5: a Jupiter-size planet in front of a Sun-size star dims it by about ${j.toFixed(3)} percent, and an Earth-size planet by about ${e.toFixed(4)} percent.`,
      matters: 'the depth of the dip tells you how big the planet is next to its star, and the time between dips tells you how long the planet takes to go round. The dip here is drawn much deeper than a real one so that you can see it.',
    },
    {
      look: 'the thin ring round the planet on the right.',
      means: 'a planet with air has a thin layer round it. During a transit, a little starlight passes through that layer on its way to us.',
      matters: 'that light has been filtered by the planet’s air, so it carries a mark of what the air is made of. This is the only light from the planet’s own atmosphere that can be picked out during a transit.',
    },
    {
      look: 'the dark gaps in the rainbow strip.',
      means: 'the starlight is split into colours (a spectrum). The dark gaps are colours that the air took out. Each kind of gas takes out its own colours.',
      matters: 'the gaps are a fingerprint, so a gap in the right place tells you that a certain gas is in the air of a planet that is far too faint to see on its own.',
    },
  ]
  return (
    <CaptionBlock
      title="Drawing 6"
      intro="Two sketches of what happens when a planet passes in front of its star, as seen from here. On the left is the dip in the star’s light, which is the transit you met in Chapter 5. On the right is what the planet’s air does to the light. A spectrum is light split into its colours. Both are sketches: nothing is to scale, and neither carries a guess."
      bullets={[
        <>
          <strong>The yellow disc</strong> is the star. <strong>The dark disc with an orange edge</strong> is the planet, and <strong>the pale orange ring</strong> is its air. <strong>The green dot</strong> is the telescope, and <strong>the blue line</strong> is the star’s brightness over time.
        </>,
        <>
          <strong>The rainbow strip</strong> is starlight split into colours, from violet on the left to red on the right. <strong>The dark gaps</strong> are the colours that the planet’s air has absorbed. Where the gaps fall in the sketch is only an example.
        </>,
      ]}
      worked={
        <>
          Hold a glass of tea up to a lamp. The tea is a colour because it lets some colours of the lamp’s light through and takes out others, and which colours are missing tells you something about the tea. The planet’s air is the tea, and the star is the lamp. For the dip, Chapter 5’s rule is (planet’s radius ÷ star’s radius) squared, which is the share of the star’s disc that the planet covers.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Imagined for this page:</em> both sketches, including the gaps in the strip. <em>Stated by the agencies:</em> that a transit dims the star and that light filtered through a planet’s air carries the signature of its gases (NASA, “What’s a transit?”; NASA, “How will Webb study exoplanets?”). <em>Calculated here:</em> the two dips, with Chapter 5’s rule. <em>Measured:</em> nothing is measured here.
        </>
      }
    />
  )
}

// ---- Drawing 7: a phase curve ----

export function DrawingPhaseCurve() {
  const cx = 230
  const cy = 190
  const r = 100
  const spots = [
    { a: 270, label: 'planet behind the star', k: 0 },
    { a: 0, label: 'side on', k: 1 },
    { a: 90, label: 'in front of the star', k: 2 },
    { a: 180, label: 'side on', k: 3 },
  ]
  const pt = (deg: number, rad: number) => ({ x: cx + rad * Math.cos((deg * Math.PI) / 180), y: cy + rad * Math.sin((deg * Math.PI) / 180) })
  const gx0 = 520
  const gx1 = 880
  const gy = 280
  const curve: string[] = []
  for (let i = 0; i <= 120; i++) {
    const t = i / 120
    // bright when the planet is behind the star (we see its day side), dim when it is in front: a gentle wave drawn as a sketch.
    curve.push(`${(gx0 + t * (gx1 - gx0)).toFixed(1)},${(gy - 20 - 26 * Math.cos(2 * Math.PI * t)).toFixed(1)}`)
  }
  return (
    <Frame height={420} label="Drawing 7: on the left, a view from above of a planet going round a star at four places, with the telescope below. On the right, a graph of the combined light of star and planet over one orbit, rising and falling smoothly.">
      <SvgLines x={20} y={26} lines={['Drawing 7. A phase curve (our own sketch, not to scale)']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={44} lines={['As a planet goes round its star, we see different parts of it, and the total light changes.']} fill={MUTED_COLOR} size={10} />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={MUTED_COLOR} strokeDasharray="4 4" />
      <circle cx={cx} cy={cy} r={22} fill={STAR} fillOpacity={0.55} stroke={STAR} />
      <SvgLines x={cx} y={cy + 42} lines={['THE STAR']} fill={STAR} size={10} bold anchor="middle" />
      {spots.map((s) => {
        const p = pt(s.a, r)
        const outside = pt(s.a, r + 28)
        return (
          <g key={s.k}>
            <circle cx={p.x} cy={p.y} r={10} fill={PLANET} fillOpacity={0.5} stroke={PLANET} />
            <SvgLines x={outside.x} y={outside.y + (s.a === 270 ? -4 : s.a === 90 ? 12 : 3)} lines={[s.label]} fill={PLANET} size={9.5} anchor={s.a === 0 ? 'start' : s.a === 180 ? 'end' : 'middle'} />
          </g>
        )
      })}
      <circle cx={cx} cy={cy + r + 70} r={11} fill={OBSERVER} fillOpacity={0.6} stroke={OBSERVER} />
      <SvgLines x={cx + 20} y={cy + r + 74} lines={['THE TELESCOPE (looking up at the star)']} fill={OBSERVER} size={10} bold />

      <line x1={gx0} y1={gy} x2={gx1} y2={gy} stroke={MUTED_COLOR} />
      <line x1={gx0} y1={110} x2={gx0} y2={gy} stroke={MUTED_COLOR} />
      <SvgLines x={gx0 - 8} y={128} lines={['brighter']} fill={MUTED_COLOR} size={10} anchor="end" />
      <polyline points={curve.join(' ')} fill="none" stroke={SOURCE} strokeWidth={2.5} />
      <SvgLines x={(gx0 + gx1) / 2} y={gy + 28} lines={['one full orbit of the planet  →']} fill={MUTED_COLOR} size={10} anchor="middle" />
      <SvgLines x={gx0} y={96} lines={['star + planet: the total light we receive']} fill={SOURCE} size={10.5} bold />
      <SvgLines x={gx0} y={gy + 56} lines={['in a real case the wave is tiny: for WASP-43 b, Webb saw differences as small as 0.004 percent']} fill={MUTED_COLOR} size={10} />
    </Frame>
  )
}

export function drawingPhaseCurveCaption(): ReactNode {
  const lookFor: LookFor[] = [
    {
      look: 'the four orange dots on the dashed circle.',
      means: 'the same planet at four places on its orbit. When it is behind the star we look at the half of it that is lit by the star. When it is in front we look at the half that is facing away from us.',
      matters: 'a planet shows phases like the Moon does, and it is the same reason: from where we are, we see a changing share of its lit half.',
    },
    {
      look: 'the curve on the right, rising and falling once in an orbit.',
      means: 'a telescope cannot separate the planet from its star, so the graph is the light of both added together. The planet’s share is small and changes with the phase, so the total goes up a little and down a little. The size of the wave here is drawn much bigger than it is in life.',
      matters: 'the shape of the curve gives the planet’s brightness from its lit side to its dark side across a whole orbit. With Webb’s MIRI, NASA says the brightness differences were as small as 0.004 percent (40 parts per million), measured in 24 hours of looking.',
    },
  ]
  return (
    <CaptionBlock
      title="Drawing 7"
      intro="A view from above of a planet going round its star, and the graph of the light we receive as it goes. A phase curve is a brightness curve over a whole orbit. It is a sketch with no numbers read from a real planet, and it carries no guess."
      bullets={[
        <>
          <strong>The yellow disc</strong> is the star. <strong>The orange dots</strong> are the planet at four places. <strong>The green dot</strong> is the telescope, far below the page, looking at the star.
        </>,
        <>
          <strong>The blue line</strong> is the star’s light and the planet’s light together, over one orbit. A full orbit is one trip round the dashed circle.
        </>,
      ]}
      worked={
        <>
          The Moon goes through its phases because we see a changing share of its lit half, from a thin crescent when most of it faces away to a full Moon when the lit side faces us. A planet does the same, but far too small and close to its star to see by itself, so what we measure is the small rise and fall of the total light.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Imagined for this page:</em> the whole sketch and its wave. <em>Stated by the agencies:</em> that a phase curve “includes the entire orbit, or all phases of the planet”, and the figures for Webb’s MIRI and the planet WASP-43 b (NASA, “WASP-43 b MIRI phase curve”). <em>Measured:</em> nothing is measured here.
        </>
      }
    />
  )
}

// ---- Drawing 8: the wobble ----

export function DrawingWobble() {
  const gx0 = 520
  const gx1 = 880
  const gy = 220
  const wave: string[] = []
  for (let i = 0; i <= 120; i++) {
    const t = i / 120
    wave.push(`${(gx0 + t * (gx1 - gx0)).toFixed(1)},${(gy - 44 * Math.sin(2 * Math.PI * t * 2)).toFixed(1)}`)
  }
  return (
    <Frame height={370} label="Drawing 8: on the left, a star and an unseen planet going round a point between them, with the star making a small circle. On the right, a wavy line showing the star's position in the sky shifting back and forth over time.">
      <SvgLines x={20} y={26} lines={['Drawing 8. A wobble (our own sketch, not to scale)']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={44} lines={['A planet tugs its star, so the star moves in a small circle. We cannot see the planet, but we can see the star move.']} fill={MUTED_COLOR} size={10} />
      <circle cx={230} cy={200} r={100} fill="none" stroke={PLANET} strokeOpacity={0.5} strokeDasharray="4 4" />
      <circle cx={230} cy={200} r={22} fill="none" stroke={STAR} strokeOpacity={0.5} strokeDasharray="3 3" />
      <circle cx={252} cy={200} r={14} fill={STAR} fillOpacity={0.6} stroke={STAR} strokeWidth={2} />
      <circle cx={130} cy={200} r={7} fill="none" stroke={PLANET} strokeWidth={2} strokeDasharray="2 2" />
      <circle cx={230} cy={200} r={2.5} fill={MUTED_COLOR} />
      <SvgLines x={252} y={236} lines={['THE STAR', 'moves in a small circle']} fill={STAR} size={10} bold anchor="middle" />
      <SvgLines x={130} y={178} lines={['THE PLANET', '(too faint to see)']} fill={PLANET} size={10} bold anchor="middle" />
      <SvgLines x={230} y={330} lines={['the small grey dot is the centre that both go round']} fill={MUTED_COLOR} size={10} anchor="middle" />
      <line x1={gx0} y1={gy} x2={gx1} y2={gy} stroke={MUTED_COLOR} />
      <line x1={gx0} y1={140} x2={gx0} y2={300} stroke={MUTED_COLOR} />
      <polyline points={wave.join(' ')} fill="none" stroke={SOURCE} strokeWidth={2.5} />
      <SvgLines x={gx0} y={126} lines={['where the star seems to be in the sky, over time']} fill={SOURCE} size={10.5} bold />
      <SvgLines x={(gx0 + gx1) / 2} y={gy + 100} lines={['time (several orbits)  →']} fill={MUTED_COLOR} size={10} anchor="middle" />
      <SvgLines x={gx0 - 8} y={gy - 36} lines={['to one side']} fill={MUTED_COLOR} size={10} anchor="end" />
      <SvgLines x={gx0 - 8} y={gy + 50} lines={['to the other']} fill={MUTED_COLOR} size={10} anchor="end" />
    </Frame>
  )
}

export function drawingWobbleCaption(): ReactNode {
  const lookFor: LookFor[] = [
    {
      look: 'the small dashed circle in the left sketch, and the star on it.',
      means: 'a star and its planet both go round the point between them, which lies very close to the star because the star is far heavier. So the star goes round a small circle while the planet goes round a big one.',
      matters: 'the star’s small circle is the only part we can see. Its size depends on how heavy the planet is, and how long it takes tells you how long the planet’s year is.',
    },
    {
      look: 'the wavy line on the right.',
      means: 'seen from here, the star appears to shift back and forth across the sky, once for each trip round the circle. The line is its position against time.',
      matters: 'ESA expects Gaia to find some tens of thousands of planets this way out to ' + GAIA_PLANET_SEARCH_PARSEC + ' parsecs, which is around 1,600 light-years. That is a forecast on an older ESA page, not a count of planets found.',
    },
  ]
  return (
    <CaptionBlock
      title="Drawing 8"
      intro="A star and an unseen planet going round their shared centre, and the star’s position in the sky over time. It is a sketch: the star’s circle is drawn far bigger than it is, it is not to scale and it carries no guess. Astrometry, from Chapter 4, is the exact measurement of positions."
      bullets={[
        <>
          <strong>The yellow disc</strong> is the star. <strong>The dashed orange circle and ring</strong> are the planet and its path. <strong>The small dashed grey circle</strong> is the path of the star. <strong>The blue wave</strong> is the star’s apparent position over time.
        </>,
      ]}
      worked={
        <>
          A person walking a large dog on a lead is tugged a little from side to side as the dog moves. If you could only see the person, the sideways wobble in their walk would still tell you that something is on the end of the lead, and the size and rhythm of the wobble would say something about it.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Imagined for this page:</em> the whole sketch. <em>Stated by the agencies:</em> that a planet perturbs its star’s motion so that the star’s measured positions show it, and the forecast of tens of thousands of planets out to 500 parsecs (ESA, “Detecting exoplanets with astrometry”, an older page). <em>Measured:</em> nothing is measured here.
        </>
      }
    />
  )
}

// ---- Drawing 9: a spectrum ----

export function DrawingSpectrum() {
  const x0 = 330
  const x1 = 880
  const gaps = [0.14, 0.33, 0.52, 0.8]
  const dip = (t: number) => gaps.reduce((acc, g) => acc + 34 * Math.exp(-Math.pow((t - g) / 0.012, 2)), 0)
  const pts: string[] = []
  for (let i = 0; i <= 220; i++) {
    const t = i / 220
    pts.push(`${(x0 + t * (x1 - x0)).toFixed(1)},${(300 - 56 + dip(t)).toFixed(1)}`)
  }
  return (
    <Frame height={400} label="Drawing 9: a beam of light enters a prism on the left and leaves as a rainbow strip with a few dark lines. Below the strip, a graph of brightness against colour shows a dip at each dark line.">
      <SvgLines x={20} y={26} lines={['Drawing 9. A spectrum: light split into its colours (our own sketch)']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={44} lines={['A prism (or a grating) sends each colour in a slightly different direction, so the colours spread out side by side.']} fill={MUTED_COLOR} size={10} />
      <line x1={60} y1={140} x2={170} y2={140} stroke={LIGHT} strokeWidth={4} />
      <SvgLines x={60} y={122} lines={['LIGHT from one object']} fill={LIGHT} size={10} bold />
      <polygon points="170,100 250,100 210,180" fill="none" stroke={SOURCE} strokeWidth={2} fillOpacity={0.1} />
      <SvgLines x={210} y={198} lines={['PRISM OR GRATING']} fill={SOURCE} size={10} bold anchor="middle" />
      <line x1={230} y1={125} x2={x0} y2={110} stroke="#a78bfa" strokeOpacity={0.7} />
      <line x1={230} y1={125} x2={x0} y2={170} stroke="#f87171" strokeOpacity={0.7} />
      <rect x={x0} y={110} width={x1 - x0} height={60} fill="url(#tb-rainbow)" />
      {gaps.map((g, i) => (
        <rect key={i} x={x0 + g * (x1 - x0) - 2} y={110} width={4} height={60} fill={BG} />
      ))}
      <SvgLines x={x0} y={100} lines={['THE SPECTRUM: shorter waves (violet) on the left, longer waves (red) on the right']} fill={TEXT_COLOR} size={10} bold />
      <SvgLines x={x0 + 0.33 * (x1 - x0)} y={192} lines={['a dark line: a colour that is missing']} fill={IMAGE} size={10} bold anchor="middle" />
      <line x1={x0 + 0.33 * (x1 - x0)} y1={172} x2={x0 + 0.33 * (x1 - x0)} y2={180} stroke={IMAGE} />
      <line x1={x0} y1={300} x2={x1} y2={300} stroke={MUTED_COLOR} />
      <polyline points={pts.join(' ')} fill="none" stroke={SOURCE} strokeWidth={2.5} />
      <SvgLines x={x0} y={238} lines={['the same spectrum as a graph: brightness against colour']} fill={SOURCE} size={10.5} bold />
      <SvgLines x={(x0 + x1) / 2} y={326} lines={['colour (wavelength)  →']} fill={MUTED_COLOR} size={10} anchor="middle" />
      <SvgLines x={x0 - 8} y={246 + 40} lines={['brighter']} fill={MUTED_COLOR} size={10} anchor="end" />
      <SvgLines x={60} y={370} lines={['The dark lines in the sketch are an example, not the lines of a real object.']} fill={MUTED_COLOR} size={10} />
    </Frame>
  )
}

export function drawingSpectrumCaption(): ReactNode {
  const lookFor: LookFor[] = [
    {
      look: 'the beam on the left and the spread of colours on the right.',
      means: 'the light of one object goes in as a single beam and comes out spread into its colours, each colour in its own place. Short waves (violet) go one way and long waves (red) the other.',
      matters: 'a picture only tells you how much light there is. A spectrum tells you how much there is of each colour, which holds far more.',
    },
    {
      look: 'the dark lines, and the dips in the graph beneath them.',
      means: 'a dark line is a colour that is missing because material in the way absorbed it. The graph shows the same thing as a dip at that colour.',
      matters: 'NASA’s spectroscopy page says that different materials emit and interact with different colours of light in different ways, so the pattern of lines shows what an object is made of.',
    },
    {
      look: 'which way the colours run.',
      means: 'violet is on the left and red on the right. Light that has been stretched by the expansion of the universe, or by motion away from us, shifts all its lines toward the red end.',
      matters: 'the position of a known line shows how far it has been shifted, which is how redshift and speed are measured. Chapter 6 and Chapter 4 use this.',
    },
  ]
  return (
    <CaptionBlock
      title="Drawing 9"
      intro="How a spectrum is made, and what it looks like as a strip and as a graph. A spectrum is light split into its colours. This is a sketch with made-up lines, and it carries no guess."
      bullets={[
        <>
          <strong>The yellow beam</strong> is the light of one object. <strong>The blue triangle</strong> is a prism or a grating. <strong>The rainbow strip</strong> is the spectrum, <strong>the dark lines</strong> are missing colours, and <strong>the blue curve</strong> is the same spectrum drawn as a graph.
        </>,
      ]}
      worked={
        <>
          A rainbow is a spectrum of sunlight, spread by drops of water. Look at a CD held in the light: its fine grooves do the same job as a grating. In an astronomer’s spectrum the same spread is measured carefully, and the dark lines are read like a bar code.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Imagined for this page:</em> the sketch, including the lines. <em>Stated by the agencies:</em> that a spectrum shows what an object is made of (NASA, “Spectroscopy 101”). <em>Measured:</em> nothing is measured here.
        </>
      }
    />
  )
}

// ---- Drawing 10: ways to take spectra ----

export function DrawingSpectraModes() {
  const stars = [
    { x: 36, y: 40 }, { x: 94, y: 62 }, { x: 62, y: 110 }, { x: 128, y: 118 }, { x: 28, y: 138 }, { x: 118, y: 22 },
  ]
  const panel = (ox: number, title: string, children: ReactNode, note: string) => (
    <g transform={`translate(${ox},70)`}>
      <SvgLines x={80} y={0} lines={[title]} fill={TEXT_COLOR} size={11} bold anchor="middle" />
      <g transform="translate(0,14)">
        <rect x={0} y={0} width={160} height={160} fill="none" stroke={MUTED_COLOR} strokeOpacity={0.5} />
        {children}
      </g>
      <SvgLines x={80} y={196} lines={note.split('|')} fill={MUTED_COLOR} size={9.5} anchor="middle" />
    </g>
  )
  const dots = stars.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={4} fill={STAR} fillOpacity={0.8} />)
  return (
    <Frame height={330} label="Drawing 10: four small squares of sky with the same stars. First, a thin slit over one star. Second, small open doors over several chosen stars. Third, a grid of slices over a patch with a rainbow for every slice. Fourth, no mask, with a short rainbow streak beside every star.">
      <SvgLines x={20} y={26} lines={['Drawing 10. Four ways of taking spectra (our own sketch)']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={44} lines={['The same patch of sky each time. What changes is which light is let through to be split into colours.']} fill={MUTED_COLOR} size={10} />
      {panel(25, 'SLIT: one object', <>{dots}<rect x={0} y={0} width={160} height={160} fill={BG} fillOpacity={0.7} /><rect x={52} y={92} width={22} height={4} fill={BG} fillOpacity={0} /><rect x={0} y={106} width={160} height={8} fill="none" stroke={SOURCE} strokeWidth={2} /><circle cx={62} cy={110} r={4} fill={STAR} /></>, 'a narrow slit lets in the|light of one chosen object')}
      {panel(240, 'MANY DOORS: chosen objects', <>{dots}<rect x={0} y={0} width={160} height={160} fill={BG} fillOpacity={0.7} />{[0, 1, 3, 4].map((i) => <rect key={i} x={stars[i].x - 8} y={stars[i].y - 5} width={16} height={10} fill="none" stroke={SOURCE} strokeWidth={2} />)}{[0, 1, 3, 4].map((i) => <circle key={i} cx={stars[i].x} cy={stars[i].y} r={3.5} fill={STAR} />)}</>, 'doors open only on the|objects you want')}
      {panel(455, 'EVERY PIXEL: a patch', <>{dots}{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={30 + i * 20} y={30} width={18} height={100} fill="url(#tb-rainbow)" fillOpacity={0.8} />)}</>, 'a rainbow for every slice|of one small patch')}
      {panel(670, 'NO MASK: grism', <>{stars.map((s, i) => <g key={i}><circle cx={s.x} cy={s.y} r={3.5} fill={STAR} /><rect x={s.x + 6} y={s.y - 2} width={26} height={4} fill="url(#tb-rainbow)" /></g>)}</>, 'every object in view gets|its own short rainbow streak')}
    </Frame>
  )
}

export function drawingSpectraModesCaption(): ReactNode {
  const lookFor: LookFor[] = [
    {
      look: 'the first two squares: one slit, and many doors.',
      means: 'both block the light of the objects you do not want and let through the ones you do. A slit takes one object. The many-door mask takes a chosen set, each with its own spectrum.',
      matters: 'a spectrum is hungry for light, so choosing which objects to take, and not wasting time on the empty sky between them, saves time. NASA says that Webb’s microshutters open on up to 100 objects at once, and ESA says up to 200.',
    },
    {
      look: 'the third square, with a rainbow in every slice.',
      means: 'this mode cuts one small patch of sky into slices and gives a spectrum for every point in it, so you get a picture in which every pixel has a rainbow behind it.',
      matters: 'it shows how the colours, and so the speed and the make-up, change across a nebula or a galaxy, instead of for one point.',
    },
    {
      look: 'the fourth square, with a short streak beside every object.',
      means: 'nothing is blocked. A grism (a prism joined to a grating) spreads the light of everything in view at once, so each object leaves its own short streak of colours.',
      matters: 'it takes the spectra of everything in a wide field in a single exposure, which is why wide surveys such as Euclid’s and Roman’s use it.',
    },
  ]
  return (
    <CaptionBlock
      title="Drawing 10"
      intro="Four small squares of sky, all with the same six stars. Each shows a different way of taking spectra. It is a sketch: it is not a real field, it is not to scale and it carries no guess."
      bullets={[
        <>
          <strong>The yellow dots</strong> are stars. <strong>The cyan frames</strong> are the openings that let light through. <strong>The rainbow strips</strong> are the spectra. <strong>The dark shading</strong> is the part of the sky that the mask blocks.
        </>,
      ]}
      worked={
        <>
          Listening in a crowded room. A slit is a directional microphone pointed at one person. Many doors are several microphones each pointed at a person you chose. A grism is a recorder on the table that picks up everyone at once. And the “every pixel” mode is a recording made of every point in one small corner of the room.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Imagined for this page:</em> all four squares. <em>Stated by the agencies:</em> the modes themselves and Webb’s numbers (NASA, “NIRSpec” and “Spectroscopy modes of Webb’s instruments”; ESA/Webb, “Spectroscopy with Webb”; ESA, “Euclid’s instruments”). <em>Measured:</em> nothing is measured here.
        </>
      }
    />
  )
}
