import type { ReactNode } from 'react'
import {
  bandStrip,
  barSegments,
  DISTANCE_AXIS_KM,
  EARTH_EQUATORIAL_DIAMETER_KM,
  EARTH_RADIUS_KM,
  ESA_L2_OVER_MOON,
  L2_DISTANCE_KM,
  logPosition,
  MOON_DISTANCE_KM,
  ORBIT_DISTANCES,
  orbitOf,
  rangeBars,
  shareThroughGround,
  timesEarthWidth,
  timesMoonDistance,
  WAVELENGTH_AXIS_M,
  type TelescopeId,
} from '../physics/telescopeMap'
import { groundOpacityAt, HC_KEV_NM, SPEED_OF_LIGHT_M_S, type LightBandId } from '../physics/whyGoToSpace'
import { CaptionBlock } from './BlackHoleGrowthPictures'
import { MUTED_COLOR, SvgLines, svgStyle, TEXT_COLOR } from './ChandraChapterPictures'
import type { LookFor } from './WideBinariesExperiment'

// Our Eyes in Space, closing recap (Chapter 9): Drawing 1, "Which light each telescope sees", with its caption. BUILD STEP 3 (2026-12-23). All wording is Claude's DRAFT of 2026-12-23, for the owner's approval
// (CLAUDE.md §28.1). Every number drawn or written here is read from the physics module (CLAUDE.md §9); this file only draws it. Our own drawing, because no agency drawing puts the eight together. It carries no guess.
// Colours show the kind of light (Chapter 0's seven bands); the grey area is Chapter 0's traced curve of how much the air blocks at the ground.

const W = 920
const X0 = 60
const PLOT_W = 830
const LOG_MIN = Math.log10(WAVELENGTH_AXIS_M.min)
const LOG_MAX = Math.log10(WAVELENGTH_AXIS_M.max)
const xOf = (wavelengthM: number) => X0 + ((Math.log10(wavelengthM) - LOG_MIN) / (LOG_MAX - LOG_MIN)) * PLOT_W

const KIND_COLOUR: Record<LightBandId, string> = {
  gamma: '#e879f9',
  xray: '#c084fc',
  ultraviolet: '#818cf8',
  visible: '#facc15',
  infrared: '#f87171',
  microwave: '#fb923c',
  radio: '#94a3b8',
}
const KIND_NAME: Record<LightBandId, string> = { gamma: 'gamma rays', xray: 'X-rays', ultraviolet: 'ultraviolet', visible: 'visible light', infrared: 'infrared', microwave: 'microwaves', radio: 'radio waves' }

const DECADE_LABELS: { exp: number; label: string }[] = [
  { exp: -10, label: '0.1 nm' },
  { exp: -9, label: '1 nm' },
  { exp: -8, label: '10 nm' },
  { exp: -7, label: '100 nm' },
  { exp: -6, label: '1 µm' },
  { exp: -5, label: '10 µm' },
  { exp: -4, label: '100 µm' },
  { exp: -3, label: '1 mm' },
  { exp: -2, label: '1 cm' },
  { exp: -1, label: '10 cm' },
  { exp: 0, label: '1 m' },
  { exp: 1, label: '10 m' },
  { exp: 2, label: '100 m' },
  { exp: 3, label: '1 km' },
]

const percent = (x: number) => `${Math.round(x * 100)}%`
const H = 640
const STRIP_Y = 56
const CURVE_TOP = 120
const CURVE_BASE = 200
const ROW0 = 236
const PITCH = 38
const AXIS_Y = ROW0 + 8 * PITCH + 6

export function DrawingLight() {
  const bars = rangeBars()
  const curve: string[] = []
  for (let i = 0; i <= 130; i++) {
    const wavelength = Math.pow(10, -10 + i * 0.1)
    curve.push(`${xOf(wavelength).toFixed(1)},${(CURVE_BASE - (CURVE_BASE - CURVE_TOP) * groundOpacityAt(wavelength)).toFixed(1)}`)
  }
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={svgStyle} role="img" aria-label="Drawing 1: a wavelength axis from 0.1 nanometre to 1 kilometre with a strip of the kinds of light, a grey area for how much the air blocks at the ground, and one coloured bar for each of the eight telescopes at the range of light it sees, each labelled with the share of its range that gets through the air">
      <SvgLines x={20} y={24} lines={['Drawing 1. Which light each telescope sees, and what the air lets through']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={42} lines={['Each step along the axis is ten times the one before (a log scale). Short waves are on the left, long waves on the right.']} fill={MUTED_COLOR} size={10} />

      {/* the kinds of light */}
      {bandStrip().map((b) => (
        <g key={b.id}>
          <rect x={xOf(b.minM)} y={STRIP_Y} width={Math.max(xOf(b.maxM) - xOf(b.minM), 2)} height={22} fill={KIND_COLOUR[b.id]} fillOpacity={0.35} stroke={KIND_COLOUR[b.id]} strokeWidth={1} />
          {xOf(b.maxM) - xOf(b.minM) > 50 ? (
            <SvgLines x={(xOf(b.minM) + xOf(b.maxM)) / 2} y={STRIP_Y + 15} lines={[b.name]} fill={TEXT_COLOR} size={10} bold anchor="middle" />
          ) : (
            <SvgLines x={(xOf(b.minM) + xOf(b.maxM)) / 2} y={STRIP_Y - 6} lines={[b.name]} fill={TEXT_COLOR} size={10} bold anchor="middle" />
          )}
        </g>
      ))}
      <SvgLines x={X0 + 2} y={STRIP_Y + 32} lines={['← gamma rays are even shorter than this chart goes']} fill={MUTED_COLOR} size={9.5} />

      {/* decade grid */}
      {DECADE_LABELS.map((d) => (
        <line key={d.exp} x1={xOf(Math.pow(10, d.exp))} y1={CURVE_TOP - 8} x2={xOf(Math.pow(10, d.exp))} y2={AXIS_Y} stroke="#334155" strokeWidth={0.7} strokeDasharray="2 4" />
      ))}

      {/* the air */}
      <polygon points={`${xOf(WAVELENGTH_AXIS_M.min)},${CURVE_BASE} ${curve.join(' ')} ${xOf(WAVELENGTH_AXIS_M.max)},${CURVE_BASE}`} fill="#94a3b8" fillOpacity={0.45} stroke="#cbd5e1" strokeWidth={1.5} />
      <SvgLines x={X0 + 4} y={CURVE_TOP - 4} lines={['The air at the ground: tall = blocks nearly all of that light']} fill={TEXT_COLOR} size={10} bold />
      <SvgLines x={X0 + 4} y={CURVE_BASE + 14} lines={['flat = lets it through (Chapter 0’s curve, traced from NASA’s chart; sea level, clear day)']} fill={MUTED_COLOR} size={9.5} />

      {/* one bar for each telescope */}
      {bars.map((b, i) => {
        const y = ROW0 + i * PITCH
        const share = shareThroughGround(b.id as TelescopeId)
        const x1 = xOf(b.minM)
        const x2 = xOf(b.maxM)
        const label = `${b.name} · ${b.short} · ${percent(share)} of this range gets through the air`
        const room = x1 + 420 <= W - 20
        return (
          <g key={b.id}>
            {barSegments(b.id as TelescopeId).map((seg, k) => (
              <rect key={k} x={xOf(seg.fromM)} y={y + 6} width={Math.max(xOf(seg.toM) - xOf(seg.fromM), 3)} height={14} fill={KIND_COLOUR[seg.kind]} stroke="#0b1020" strokeWidth={0.8} />
            ))}
            <SvgLines x={room ? x1 : x2} y={y + 2} lines={[label]} fill={TEXT_COLOR} size={10.5} bold anchor={room ? 'start' : 'end'} />
            
          </g>
        )
      })}

      {/* the axis */}
      <line x1={X0} y1={AXIS_Y} x2={X0 + PLOT_W} y2={AXIS_Y} stroke={MUTED_COLOR} strokeWidth={2} />
      {DECADE_LABELS.map((d) => (
        <g key={d.exp}>
          <line x1={xOf(Math.pow(10, d.exp))} y1={AXIS_Y - 4} x2={xOf(Math.pow(10, d.exp))} y2={AXIS_Y + 4} stroke={MUTED_COLOR} strokeWidth={1.5} />
          <SvgLines x={xOf(Math.pow(10, d.exp))} y={AXIS_Y + 18} lines={[d.label]} fill={TEXT_COLOR} size={9.5} anchor="middle" />
        </g>
      ))}
      <SvgLines x={X0 + PLOT_W / 2} y={AXIS_Y + 38} lines={['Wavelength: the distance from one wave crest to the next (nm = nanometre, µm = micrometre)']} fill={MUTED_COLOR} size={10} anchor="middle" />

      {/* legend */}
      {(['xray', 'ultraviolet', 'visible', 'infrared', 'microwave'] as LightBandId[]).map((k, i) => (
        <g key={k}>
          <rect x={60 + i * 150} y={H - 34} width={16} height={12} fill={KIND_COLOUR[k]} />
          <SvgLines x={82 + i * 150} y={H - 24} lines={[KIND_NAME[k]]} fill={TEXT_COLOR} size={10} />
        </g>
      ))}
    </svg>
  )
}

export function drawingLightCaption(): ReactNode {
  const bars = rangeBars()
  const share = (id: TelescopeId) => shareThroughGround(id)
  const sorted = (test: (x: number) => boolean) => bars.filter((b) => test(share(b.id as TelescopeId))).map((b) => `${b.name} (${percent(share(b.id as TelescopeId))})`)
  const blocked = sorted((x) => x < 0.1)
  const half = sorted((x) => x >= 0.4 && x < 0.6)
  const open = sorted((x) => x >= 0.8)
  const join = (xs: string[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}` : xs[0])
  const lookFor: LookFor[] = [
    {
      look: 'the grey area, and where it is tall and where it is flat.',
      means: 'the grey area is how much of each kind of light the air blocks before it reaches the ground, as you saw in Chapter 0. It is tall for X-rays, for most ultraviolet and for the stretch between infrared and microwaves, and flat for visible light, for parts of the near-infrared and for radio waves.',
      matters: 'a telescope whose bar sits under the tall part cannot do its job from the ground at all; one whose bar sits under the flat part could see through the air, and has other reasons to be above it.',
    },
    {
      look: `the bars of ${join(blocked)}.`,
      means: `almost none of their range gets through the air (the share is in each label, read from Chapter 0’s curve): Chandra’s X-rays are blocked completely, and Planck’s microwaves are nearly all blocked at these frequencies.`,
      matters: 'these two are the clearest answer to Chapter 0’s question, why go to space? Their light would never reach a telescope on a mountain.',
    },
    {
      look: `the bars of ${join(half)}.`,
      means: 'about half of each range gets through. Both bars cross from the flat part into the tall part: Hubble’s ultraviolet is blocked, and so are Webb’s longest infrared waves.',
      matters: 'the parts of the range that the air blocks are the parts that a ground telescope could not use, so each of these two sees something from space that the ground cannot.',
    },
    {
      look: `the bars of ${join(open)}.`,
      means: 'most of their range gets through the air, so by this curve alone they could look from the ground.',
      matters: 'the curve is only one reason to go to space. Chapter 0 named others, such as the blur that moving air gives and the glow of the sky, and each telescope’s own chapter gave its reasons; this drawing does not show them.',
    },
    {
      look: 'the colours inside a bar.',
      means: 'a bar changes colour where its range crosses from one kind of light into the next: Hubble’s runs from ultraviolet through visible light into infrared, and Webb’s, Euclid’s and Roman’s begin in visible light and run on into the infrared.',
      matters: 'it shows at a glance that the telescopes are not all looking at the same colours, even where their ranges overlap.',
    },
  ]
  const chandra = bars.find((b) => b.id === 'chandra')!
  const planck = bars.find((b) => b.id === 'planck')!
  return (
    <CaptionBlock
      title="Drawing 1"
      intro="The kinds of light along one axis, the air’s blocking behind them, and one bar for each of the eight telescopes. It is the same for every learner and has no guess in it."
      bullets={[
        <>
          <strong>The axis along the bottom</strong> is wavelength, the distance from one wave crest to the next, on a scale in which each step is ten times the one before. A nanometre (nm) is a billionth of a metre, a micrometre (µm) a millionth, a millimetre (mm) a thousandth. Short waves are on the left. <strong>The coloured strip at the top</strong> names the kinds of light with the edges that Chapter 0 chose; the edges between kinds are conventions, and gamma rays are shorter than the chart goes.
        </>,
        <>
          <strong>The grey area</strong> is Chapter 0’s traced curve of how much the air blocks at the ground: tall means that nearly all of that light is blocked. <strong>The eight bars</strong> run from the shortest to the longest wavelength each telescope sees, coloured by the kind of light in each stretch. <strong>The label on each bar</strong> says the telescope, its range and the share of that range that gets through the air on Chapter 0’s curve (the same rule as Chapter 0: a wavelength gets through where the curve is below one half).
        </>,
        <>
          <strong>Three kinds of range.</strong> Chandra’s and Planck’s bars are the ranges of their instruments (Chandra’s ACIS camera, Planck’s two instruments), Gaia’s and Euclid’s are their cameras together, and the others are the telescope’s band. So a bar is not exact in the same way for each.
        </>,
      ]}
      worked={
        <>
          Chandra gives its range as energies, so they are turned into wavelengths with E = hc ÷ λ, which is λ = {HC_KEV_NM} keV·nm ÷ E. At 0.2 keV that is {HC_KEV_NM} ÷ 0.2 = {(HC_KEV_NM / 0.2).toFixed(1)} nm, and at 10 keV it is {(HC_KEV_NM / 10).toFixed(3)} nm, so Chandra’s bar runs from {(chandra.minM * 1e9).toFixed(3)} nm to {(chandra.maxM * 1e9).toFixed(1)} nm. Planck gives frequencies, turned into wavelengths with λ = c ÷ f: at 27 GHz, {SPEED_OF_LIGHT_M_S.toLocaleString('en-US')} ÷ 27,000,000,000 = {(planck.maxM * 1000).toFixed(1)} mm, and at 1 THz it is {(planck.minM * 1000).toFixed(2)} mm. These sums are this page’s own.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Stated by the agencies:</em> each telescope’s range (the pages named in the chapters; where two pages differ, the table above shows both). <em>Traced from NASA’s chart:</em> the grey curve, in Chapter 0, an illustration and not a table of measurements. <em>Calculated here:</em> the conversions from keV and GHz, the share of each range that gets through, and the colours of the stretches. <em>Drawn here:</em> the bars, the strip and the axis, to scale. <em>Imagined:</em> nothing.
        </>
      }
    />
  )
}


// ---- Drawing 2: where each telescope flies ----

const D_H = 560
const D_ROW0 = 150
const D_PITCH = 38
const D_AXIS_Y = D_ROW0 + 8 * D_PITCH + 8
const xOfKm = (km: number) => X0 + logPosition(km, DISTANCE_AXIS_KM.min, DISTANCE_AXIS_KM.max) * PLOT_W
const KM_TICKS: { km: number; label: string }[] = [
  { km: 100, label: '100 km' },
  { km: 1_000, label: '1,000' },
  { km: 10_000, label: '10,000' },
  { km: 100_000, label: '100,000' },
  { km: 1_000_000, label: '1 million km' },
]
const FLY_COLOUR = '#38bdf8'

const km = (x: number) => Math.round(x).toLocaleString('en-US')

export function DrawingOrbits() {
  const marks = [
    { x: xOfKm(EARTH_EQUATORIAL_DIAMETER_KM), lines: ['Earth', `${km(EARTH_EQUATORIAL_DIAMETER_KM)} km across`], colour: '#94a3b8' },
    { x: xOfKm(MOON_DISTANCE_KM), lines: ['The Moon', `about ${km(MOON_DISTANCE_KM)} km`], colour: '#cbd5e1' },
    { x: xOfKm(L2_DISTANCE_KM), lines: ['L2', '1.5 million km'], colour: '#a78bfa' },
  ]
  return (
    <svg viewBox={`0 0 ${W} ${D_H}`} width="100%" style={svgStyle} role="img" aria-label="Drawing 2: a distance axis from 100 kilometres to 2 million kilometres with marks for the width of the Earth, the Moon and L2, and one mark or stretch for each of the eight telescopes at the distance it flies from Earth">
      <SvgLines x={20} y={24} lines={['Drawing 2. Where each telescope flies']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={42} lines={['Distance from Earth, in kilometres. Each step along the axis is ten times the one before (a log scale). This shows distance only, not the shape of the orbit.']} fill={MUTED_COLOR} size={10} />

      {/* the yardsticks */}
      {marks.map((m) => (
        <g key={m.lines[0]}>
          <line x1={m.x} y1={86} x2={m.x} y2={D_AXIS_Y} stroke={m.colour} strokeWidth={1.5} strokeDasharray="5 4" />
          <SvgLines x={m.x} y={64} lines={m.lines} fill={m.colour} size={10.5} bold anchor="middle" />
        </g>
      ))}

      {/* one mark or stretch for each telescope */}
      {ORBIT_DISTANCES.map((o, i) => {
        const y = D_ROW0 + i * D_PITCH
        const x1 = xOfKm(o.nearKm)
        const x2 = xOfKm(o.farKm)
        const single = o.nearKm === o.farKm
        const name = rangeBars()[i].name
        const label = `${name} · ${o.short}`
        const labelLeft = x2 > 560
        return (
          <g key={o.id}>
            {single ? (
              <polygon points={`${x1},${y + 3} ${x1 + 9},${y + 12} ${x1},${y + 21} ${x1 - 9},${y + 12}`} fill={FLY_COLOUR} stroke="#0b1020" strokeWidth={1.5} />
            ) : (
              <rect x={x1} y={y + 6} width={Math.max(x2 - x1, 3)} height={12} fill={FLY_COLOUR} stroke="#0b1020" strokeWidth={0.8} />
            )}
            <SvgLines x={labelLeft ? x1 - 14 : x2 + 14} y={y + 16} lines={[label]} fill={TEXT_COLOR} size={10.5} bold anchor={labelLeft ? 'end' : 'start'} />
          </g>
        )
      })}

      {/* the axis */}
      <line x1={X0} y1={D_AXIS_Y} x2={X0 + PLOT_W} y2={D_AXIS_Y} stroke={MUTED_COLOR} strokeWidth={2} />
      {KM_TICKS.map((t) => (
        <g key={t.km}>
          <line x1={xOfKm(t.km)} y1={D_AXIS_Y - 4} x2={xOfKm(t.km)} y2={D_AXIS_Y + 4} stroke={MUTED_COLOR} strokeWidth={1.5} />
          <SvgLines x={xOfKm(t.km)} y={D_AXIS_Y + 18} lines={[t.label]} fill={TEXT_COLOR} size={10} anchor="middle" />
        </g>
      ))}
      <SvgLines x={X0 + PLOT_W / 2} y={D_AXIS_Y + 38} lines={['Distance from Earth (km). The Moon and L2 are yardsticks, not telescopes.']} fill={MUTED_COLOR} size={10} anchor="middle" />

      {/* legend */}
      <polygon points={`66,${D_H - 36} 75,${D_H - 27} 66,${D_H - 18} 57,${D_H - 27}`} fill={FLY_COLOUR} />
      <SvgLines x={86} y={D_H - 23} lines={['one distance']} fill={TEXT_COLOR} size={10} />
      <rect x={210} y={D_H - 33} width={26} height={12} fill={FLY_COLOUR} />
      <SvgLines x={244} y={D_H - 23} lines={['a stretch, from the nearest to the farthest point']} fill={TEXT_COLOR} size={10} />
    </svg>
  )
}

export function drawingOrbitsCaption(): ReactNode {
  const hubble = orbitOf('hubble')
  const chandra = orbitOf('chandra')
  const tess = orbitOf('tess')
  const lookFor: LookFor[] = [
    {
      look: 'the Hubble diamond, far to the left, beside the Earth mark.',
      means: `Hubble flies ${km(hubble.nearKm)} km up, which is only ${(timesEarthWidth(hubble.nearKm) * 100).toFixed(1)} percent of Earth’s ${km(EARTH_EQUATORIAL_DIAMETER_KM)} km width: it skims just above the air, as the Hubble chapter said. It is the only telescope of the eight this low.`,
      matters: 'a low orbit means that the telescope goes round the Earth in about 95 minutes (Chapter 1). The other seven fly much farther out.',
    },
    {
      look: 'Chandra’s long stretch.',
      means: `Chandra’s oval orbit runs from about ${km(chandra.nearKm)} km to ${km(chandra.farKm)} km, so its far end is ${timesMoonDistance(chandra.farKm).toFixed(2)} of the Moon’s distance. The pages do not say whether these are heights above the surface or distances from the centre, so the stretch is drawn as the pages give it.`,
      matters: 'Chandra’s orbit takes about 63.5 hours, and its observers’ guide says that about a quarter of each orbit, near the closest point, is not usable for science because of radiation (Chapter 2). Why the orbit was made so long and oval is not on any page read, and this drawing does not say.',
    },
    {
      look: 'TESS’s stretch, ending just inside the Moon’s mark.',
      means: `TESS’s orbit runs from 17 to 59 Earth radii, which is ${km(tess.nearKm)} to ${km(tess.farKm)} km with the radius of ${km(EARTH_RADIUS_KM)} km, so its far end is ${timesMoonDistance(tess.farKm).toFixed(2)} of the Moon’s distance. NASA says it goes round twice for each time the Moon goes round once.`,
      matters: 'it is the one telescope whose orbit is tied to the Moon’s, a steady pattern that keeps the orbit stable for decades (HEASARC).',
    },
    {
      look: 'the five diamonds at the L2 mark: Planck, Gaia, Webb, Euclid and Roman.',
      means: `L2 is about ${(L2_DISTANCE_KM / 1e6).toFixed(1)} million km away, which is ${timesMoonDistance(L2_DISTANCE_KM).toFixed(1)} times the Moon’s distance; ESA says “about four times further away from the Earth than the Moon ever gets”. Planck and Gaia have finished, and the other three are working.`,
      matters: `five of the eight chose the same place. ESA’s and NASA’s pages say that from L2 the Sun, Earth and Moon all lie in one direction, so one shield can block them (Chapter 0). It is far from Earth: about ${ESA_L2_OVER_MOON} Moon distances away.`,
    },
  ]
  return (
    <CaptionBlock
      title="Drawing 2"
      intro="How far from Earth each of the eight telescopes flies, on one axis, with the Earth, the Moon and L2 as yardsticks. It is the same for every learner and has no guess in it."
      bullets={[
        <>
          <strong>The axis along the bottom</strong> is distance from Earth in kilometres, on a scale in which each step is ten times the one before. <strong>The three dashed lines</strong> are yardsticks: Earth’s width ({km(EARTH_EQUATORIAL_DIAMETER_KM)} km, NASA), the Moon’s distance (about {km(MOON_DISTANCE_KM)} km, NASA) and L2 (1.5 million km).
        </>,
        <>
          <strong>A blue diamond</strong> is a telescope that stays at about one distance. <strong>A blue stretch</strong> is a telescope whose distance changes round its orbit, from the nearest point (the left end) to the farthest (the right end). <strong>The label beside each</strong> gives the distance as the pages give it. A telescope at L2 does not stay at one spot: it circles round it, and this drawing shows distance only.
        </>,
        <>
          <strong>What each distance is measured from:</strong> TESS’s pages give Earth radii, which are turned into kilometres here. Hubble’s 483 km is a height above the surface (STScI says 480) and L2’s distance is from Earth. Chandra’s two pages do not say, so its figures are drawn as they are given.
        </>,
      ]}
      worked={
        <>
          TESS’s pages say 17 and 59 Earth radii. Earth’s radius is half of NASA’s equatorial diameter, {km(EARTH_EQUATORIAL_DIAMETER_KM)} ÷ 2 = {km(EARTH_RADIUS_KM)} km, so 17 × {km(EARTH_RADIUS_KM)} = {km(tess.nearKm)} km and 59 × {km(EARTH_RADIUS_KM)} = {km(tess.farKm)} km. Compared with the Moon’s {km(MOON_DISTANCE_KM)} km, the far end is {km(tess.farKm)} ÷ {km(MOON_DISTANCE_KM)} = {timesMoonDistance(tess.farKm).toFixed(2)}. L2 is {km(L2_DISTANCE_KM)} ÷ {km(MOON_DISTANCE_KM)} = {timesMoonDistance(L2_DISTANCE_KM).toFixed(1)} Moon distances. These sums are this page’s own.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Stated by the agencies:</em> Hubble’s height (NASA, STScI), Chandra’s figures (its two pages differ: 140,161 km and “up to 139,000”), TESS’s 17 and 59 Earth radii (NASA HEASARC), L2’s distance (ESA, NASA), the Moon’s distance and Earth’s width (NASA). <em>Calculated here:</em> TESS in kilometres, and every fraction and ratio. <em>Drawn here:</em> the axis, the marks and the stretches, to scale. <em>Imagined:</em> nothing. The five at L2 are drawn at the same distance; their orbits differ in size (the pages do not give one number for each).
        </>
      }
    />
  )
}
