import type { ReactNode } from 'react'
import {
  CHANDRA_DEEP_FIELD_SECONDS,
  CHANDRA_STACKED_SECONDS,
  dimmerBy,
  euclidWideSurveySharePercent,
  GAIA_PRECESSION_DAYS,
  GAIA_SPIN_HOURS,
  lymanAlphaLandsAtNm,
  REDSHIFT_OF_HUBBLE_UDF_GALAXIES,
  secondsToDays,
  secondsToYears,
} from '../physics/techniqueToolbox'
import { CaptionBlock } from './BlackHoleGrowthPictures'
import { MUTED_COLOR, SvgLines, svgStyle, TEXT_COLOR } from './ChandraChapterPictures'
import type { LookFor } from './WideBinariesExperiment'

// Our Eyes in Space, Chapter 10 ("The Toolbox"), build step 5: Drawings 11 to 18, for the distance, motion, change and survey families, with their captions.
// All wording is Claude's DRAFT of 2026-12-24, for the owner's approval (CLAUDE.md §28.1). Our own drawings, not to scale and not measurements; each caption says so.
// Every number drawn or written comes from `techniqueToolbox.ts` (Chapters 4, 6 and 7's rules and the pages' own figures). White is kept for a learner's guess in other chapters, so none is used here.

const W = 920
const STAR = '#fbbf24'
const SOURCE = '#22d3ee'
const LIGHT = '#fde68a'
const IMAGE = '#f472b6'
const OBSERVER = '#a3e635'
const PLANET = '#fb923c'
const BG = '#0b1020'

function Frame({ height, label, children }: { height: number; label: string; children: ReactNode }) {
  return (
    <svg viewBox={`0 0 ${W} ${height}`} width="100%" style={svgStyle} role="img" aria-label={label}>
      <defs>
        <linearGradient id="tb3-rainbow" x1="0" x2="1" y1="0" y2="0">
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

// ---- Drawing 11: the distance ladder ----

export function DrawingLadder() {
  const rungs = [
    { x: 30, y: 230, w: 240, title: 'RUNG 1: PARALLAX', lines: ['a star’s shift as we move', 'gives its distance directly'], who: 'Gaia, Hubble', colour: SOURCE },
    { x: 340, y: 160, w: 240, title: 'RUNG 2: CEPHEID STARS', lines: ['stars that pulse: their pulsing', 'rate gives their true brightness'], who: 'Hubble', colour: LIGHT },
    { x: 650, y: 90, w: 240, title: 'RUNG 3: TYPE Ia SUPERNOVAE', lines: ['exploding stars of known', 'brightness, seen very far away'], who: 'Hubble, Roman (planned)', colour: IMAGE },
  ]
  return (
    <Frame height={360} label="Drawing 11: three steps going up from left to right. The first is parallax, the second is Cepheid stars and the third is Type Ia supernovae. Arrows show that each step is used to set the scale of the next.">
      <SvgLines x={20} y={26} lines={['Drawing 11. The distance ladder (our own sketch, not to scale)']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={44} lines={['Each rung is used to set the scale of the next one, reaching farther each time.']} fill={MUTED_COLOR} size={10} />
      {rungs.map((r, i) => (
        <g key={i}>
          <rect x={r.x} y={r.y} width={r.w} height={70} fill={r.colour} fillOpacity={0.12} stroke={r.colour} strokeWidth={2} />
          <SvgLines x={r.x + 10} y={r.y + 20} lines={[r.title]} fill={r.colour} size={11} bold />
          <SvgLines x={r.x + 10} y={r.y + 38} lines={r.lines} fill={TEXT_COLOR} size={10} />
          <SvgLines x={r.x} y={r.y + 88} lines={['used by: ' + r.who]} fill={MUTED_COLOR} size={10} />
        </g>
      ))}
      {[0, 1].map((i) => {
        const x1 = rungs[i].x + rungs[i].w
        const y1 = rungs[i].y + 35
        const x2 = rungs[i + 1].x - 4
        const y2 = rungs[i + 1].y + 35
        return (
          <g key={i}>
            <line x1={x1 + 4} y1={y1} x2={x2 - 8} y2={y2} stroke={OBSERVER} strokeWidth={2} />
            <polygon points={`${x2},${y2} ${x2 - 11},${y2 - 6} ${x2 - 11},${y2 + 6}`} fill={OBSERVER} />
            <SvgLines x={(x1 + x2) / 2} y={(y1 + y2) / 2 - 12} lines={['sets the', 'scale']} fill={OBSERVER} size={9.5} bold anchor="middle" />
          </g>
        )
      })}
      <SvgLines x={20} y={346} lines={['Near  ←  distance  →  far']} fill={MUTED_COLOR} size={10} />
    </Frame>
  )
}

export function drawingLadderCaption(): ReactNode {
  const lookFor: LookFor[] = [
    {
      look: 'the three boxes, from left to right.',
      means: 'each box is a way of finding distance, and each reaches farther than the one before. Parallax works for the nearest stars. Cepheid stars can be seen much farther away, and Type Ia supernovae are bright enough to be seen very far away.',
      matters: 'no single method works at every distance, so astronomers join them, as the rungs of a ladder.',
    },
    {
      look: 'the green arrows between the boxes.',
      means: 'a rung can only be trusted for distance once its brightness is known, and the rung below is what tells it. Parallax gives the true distance of nearby Cepheids, so their true brightness is known. Cepheids in galaxies that also hold a supernova then give that supernova’s true brightness.',
      matters: 'an error low down the ladder carries upward, so the first rung has to be as exact as possible, which is part of why Gaia was built.',
    },
  ]
  return (
    <CaptionBlock
      title="Drawing 11"
      intro="Three ways of measuring distance, joined into a ladder. It is a sketch of the idea: the sizes of the boxes mean nothing, and it carries no guess."
      bullets={[
        <>
          <strong>The three boxes</strong> are the three rungs: <strong>parallax</strong> (blue), <strong>Cepheid stars</strong> (yellow) and <strong>Type Ia supernovae</strong> (pink). <strong>The green arrows</strong> show that a rung sets the scale for the next. <strong>“Used by”</strong> names the telescopes that the cards below list for each.
        </>,
      ]}
      worked={
        <>
          A bulb of known brightness looks dimmer the farther away it is. At twice the distance it looks {dimmerBy(2)} times dimmer (1 ÷ 2 ÷ 2), and at three times the distance {dimmerBy(3)} times dimmer. A Cepheid or a Type Ia supernova is like that bulb: if its true brightness is known, then how dim it looks gives its distance.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Imagined for this page:</em> the sketch. <em>Stated by the agencies:</em> that Hubble observed Cepheid variable stars and Type Ia supernovae “that have known brightnesses”, and that astronomers move beyond our galaxy once the Cepheids are calibrated (NASA, “Hubble constant and tension”). The way the rungs hand their scale up is this page’s plain reading of that ladder. <em>Calculated here:</em> the dimming factors, from the inverse-square rule. <em>Measured:</em> nothing is measured here.
        </>
      }
    />
  )
}

// ---- Drawing 12: redshift ----

export function DrawingRedshift() {
  const z = REDSHIFT_OF_HUBBLE_UDF_GALAXIES
  const landing = lymanAlphaLandsAtNm(z)
  const x0 = 80
  const x1 = 860
  const xOf = (nm: number) => x0 + (nm / 1100) * (x1 - x0)
  // A wave drawn over `total` pixels with `cycles` crests: the long wave has 1 + z times fewer crests than the short one, so its wavelength is (1 + z) times as long.
  const wave = (x: number, total: number, cycles: number, y: number) => {
    const pts: string[] = []
    for (let i = 0; i <= 400; i++) {
      const t = i / 400
      pts.push(`${(x + t * total).toFixed(1)},${(y - 12 * Math.sin(2 * Math.PI * t * cycles)).toFixed(1)}`)
    }
    return pts.join(' ')
  }
  return (
    <Frame height={380} label={`Drawing 12: a short wave at the top and a longer wave beneath it, the same light before and after being stretched, and below them a line of wavelengths with a mark at 121.6 nanometres for light as it left the galaxy and a mark at ${landing.toFixed(1)} nanometres for the same light as we receive it.`}>
      <SvgLines x={20} y={26} lines={['Drawing 12. Redshift: light stretched on its way here (our own sketch)']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={44} lines={['Space expands while light crosses it, and the light’s waves are stretched with it.']} fill={MUTED_COLOR} size={10} />

      <SvgLines x={80} y={86} lines={['AS IT LEFT THE GALAXY: short waves']} fill={SOURCE} size={10.5} bold />
      <polyline points={wave(80, 780, 2 * (1 + z), 112)} fill="none" stroke={SOURCE} strokeWidth={2} />
      <SvgLines x={80} y={152} lines={['AS WE RECEIVE IT: long waves (the same light, stretched)']} fill={IMAGE} size={10.5} bold />
      <polyline points={wave(80, 780, 2, 178)} fill="none" stroke={IMAGE} strokeWidth={2} />

      {/* a wavelength line */}
      <SvgLines x={80} y={212} lines={['The wavelength of one hydrogen line (a colour that hydrogen gas gives out), on a line of wavelengths in nanometres:']} fill={TEXT_COLOR} size={10.5} bold />
      <rect x={x0} y={250} width={x1 - x0} height={22} fill="url(#tb3-rainbow)" fillOpacity={0.35} />
      <line x1={x0} y1={290} x2={x1} y2={290} stroke={MUTED_COLOR} />
      {[0, 200, 400, 600, 800, 1000].map((nm) => (
        <g key={nm}>
          <line x1={xOf(nm)} y1={286} x2={xOf(nm)} y2={294} stroke={MUTED_COLOR} />
          <SvgLines x={xOf(nm)} y={308} lines={[String(nm)]} fill={MUTED_COLOR} size={9.5} anchor="middle" />
        </g>
      ))}
      <line x1={xOf(121.6)} y1={244} x2={xOf(121.6)} y2={290} stroke={SOURCE} strokeWidth={3} />
      <SvgLines x={xOf(121.6) + 6} y={240} lines={['121.6 nm as emitted']} fill={SOURCE} size={10} bold />
      <line x1={xOf(landing)} y1={244} x2={xOf(landing)} y2={290} stroke={IMAGE} strokeWidth={3} />
      <SvgLines x={xOf(landing) - 6} y={240} lines={[`${landing.toFixed(1)} nm as received (redshift ${z})`]} fill={IMAGE} size={10} bold anchor="end" />
      <line x1={xOf(121.6) + 4} y1={262} x2={xOf(landing) - 8} y2={262} stroke={OBSERVER} strokeWidth={2} />
      <SvgLines x={(xOf(121.6) + xOf(landing)) / 2} y={332} lines={['wavelength in nanometres (a nanometre is a billionth of a metre)  →']} fill={MUTED_COLOR} size={10} anchor="middle" />
      <SvgLines x={80} y={362} lines={['The waves are only to show the idea: the real wave of this line is far shorter than the page allows. Here the long wave is 8 times as long as the short one, which is 1 + 7.']} fill={MUTED_COLOR} size={9.5} />
    </Frame>
  )
}

export function drawingRedshiftCaption(): ReactNode {
  const z = REDSHIFT_OF_HUBBLE_UDF_GALAXIES
  const landing = lymanAlphaLandsAtNm(z)
  const lookFor: LookFor[] = [
    {
      look: 'the short waves at the top and the long waves beneath them.',
      means: 'the same light, before and after. As the universe expands, the waves are stretched. The longer the light has travelled, the more it is stretched.',
      matters: 'NASA’s Webb page says that redshift “tells us how long the light has spent being stretched to longer wavelengths by the expansion of the universe”. So how much a galaxy’s light is stretched tells how far away, and how long ago, the galaxy was.',
    },
    {
      look: `the two marks on the line, one at 121.6 nanometres and one at ${landing.toFixed(1)} nanometres.`,
      means: `a known hydrogen line gives out light at 121.6 nm. The sums of Chapter 6 say that the light we receive is (1 + z) times as long, so for a redshift of ${z} the line lands at (1 + ${z}) × 121.6 = ${landing.toFixed(1)} nm. NASA’s page on Hubble’s Ultra Deep Field says that Hubble found galaxies at a redshift of ${z}.`,
      matters: 'the line began in ultraviolet light, which the air blocks, and it arrives as infrared light. Because the line’s true wavelength is known, how far it has moved gives the redshift.',
    },
  ]
  return (
    <CaptionBlock
      title="Drawing 12"
      intro="How the expansion of the universe stretches light, and what that does to one line of hydrogen. A redshift, written z, is how much a galaxy’s light has been stretched. It is a sketch of the idea with the numbers of Chapter 6’s rule, and it carries no guess."
      bullets={[
        <>
          <strong>The blue wave</strong> is the light as it left the galaxy. <strong>The pink wave</strong> is the same light as we receive it. <strong>The coloured band</strong> is a line of wavelengths. <strong>The blue mark and the pink mark</strong> show where one hydrogen line is at the start and at the end, and <strong>the green arrow</strong> is the shift.
        </>,
      ]}
      worked={
        <>
          Draw a pattern on a rubber band and stretch the band to twice its length. Every part of the pattern is twice as long. Chapter 6’s rule is observed = (1 + z) × emitted, so with z = {z}, a wave is stretched to {1 + z} times its length: 121.6 × {1 + z} = {landing.toFixed(1)} nm.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Imagined for this page:</em> the waves and the drawing. <em>Stated by the agencies:</em> what redshift means (NASA, “Measuring the distances to galaxies with space telescopes”) and that Hubble found galaxies at a redshift of 7 (NASA, “Hubble’s deepest view ever”). <em>Calculated here:</em> {landing.toFixed(1)} nm, from Chapter 6’s rule. <em>Measured:</em> nothing is measured here.
        </>
      }
    />
  )
}

// ---- Drawing 13: baryon acoustic oscillations ----

export function DrawingBao() {
  const gx0 = 520
  const gx1 = 880
  const gy = 300
  const pts: string[] = []
  for (let i = 0; i <= 160; i++) {
    const t = i / 160
    const base = 150 * Math.exp(-3 * t) + 20
    const bump = 22 * Math.exp(-Math.pow((t - 0.55) / 0.05, 2))
    pts.push(`${(gx0 + t * (gx1 - gx0)).toFixed(1)},${(gy - base - bump).toFixed(1)}`)
  }
  const galaxies = [
    [0, 62], [45, 40], [62, -12], [30, -58], [-20, -66], [-60, -34], [-66, 14], [-38, 56], [8, 70], [58, 36], [70, -30], [-10, -62],
  ]
  return (
    <Frame height={400} label="Drawing 13: on the left, a spot with a ring round it and dots on the ring, showing a preferred distance between galaxies. On the right, a graph of how many galaxy pairs there are at each separation, falling steadily with a small bump at one separation.">
      <SvgLines x={20} y={26} lines={['Drawing 13. A standard ruler in the sky (our own sketch, not to scale)']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={44} lines={['Ripples that spread in the early universe left a preferred distance between galaxies. It is the same size everywhere.']} fill={MUTED_COLOR} size={10} />
      <g transform="translate(250,215)">
        <circle r={78} fill="none" stroke={IMAGE} strokeWidth={2} strokeDasharray="5 4" />
        <circle r={7} fill={STAR} stroke={STAR} />
        {galaxies.map((g, i) => (
          <ellipse key={i} cx={g[0]} cy={g[1]} rx={8} ry={4} fill={SOURCE} fillOpacity={0.7} stroke={SOURCE} />
        ))}
        <line x1={0} y1={0} x2={78} y2={0} stroke={OBSERVER} strokeWidth={2} />
        <SvgLines x={40} y={-8} lines={['THE RULER']} fill={OBSERVER} size={10} bold anchor="middle" />
        <SvgLines x={0} y={118} lines={['a region that began a little denser', 'the ring: where the ripple reached']} fill={MUTED_COLOR} size={10} anchor="middle" />
      </g>
      <line x1={gx0} y1={gy} x2={gx1} y2={gy} stroke={MUTED_COLOR} />
      <line x1={gx0} y1={110} x2={gx0} y2={gy} stroke={MUTED_COLOR} />
      <polyline points={pts.join(' ')} fill="none" stroke={SOURCE} strokeWidth={2.5} />
      <SvgLines x={gx0} y={98} lines={['how many pairs of galaxies lie this far apart']} fill={SOURCE} size={10.5} bold />
      <SvgLines x={gx0 + 0.55 * (gx1 - gx0)} y={gy - 150} lines={['a small extra bump at', 'the ruler’s length']} fill={IMAGE} size={10} bold anchor="middle" />
      <line x1={gx0 + 0.55 * (gx1 - gx0)} y1={gy - 120} x2={gx0 + 0.55 * (gx1 - gx0)} y2={gy - 78} stroke={IMAGE} />
      <SvgLines x={(gx0 + gx1) / 2} y={gy + 28} lines={['how far apart two galaxies are  →']} fill={MUTED_COLOR} size={10} anchor="middle" />
      <SvgLines x={20} y={380} lines={['In real data the bump is faint and is found by counting very many pairs; here it is drawn much bigger than it is.']} fill={MUTED_COLOR} size={10} />
    </Frame>
  )
}

export function drawingBaoCaption(): ReactNode {
  const lookFor: LookFor[] = [
    {
      look: 'the dashed ring round the bright spot, and the galaxies on it.',
      means: 'sound-like waves spread out through the early universe from places that were a little denser, and stopped spreading at a fixed distance. Galaxies are then slightly more likely to be found that distance apart. The green line is that distance, and ESA calls it “a standard cosmological ruler”.',
      matters: 'its true length can be worked out, and it is the same size everywhere, so how big it looks gives how far away it is (as a coin looks half as wide at twice the distance).',
    },
    {
      look: 'the small bump in the graph.',
      means: 'if you count pairs of galaxies at every separation, there are fewer pairs as the separation grows, but a few more at the ruler’s length. The bump is where the ruler is.',
      matters: 'ESA says that the same acoustic features seen in the oldest light can be seen in how galaxies are spread, so the ruler can be measured at different distances and times. Euclid and Roman both use it.',
    },
  ]
  return (
    <CaptionBlock
      title="Drawing 13"
      intro="A preferred distance between galaxies, and how it shows in a count of galaxy pairs. A standard ruler is something whose true size is known, so how big it looks tells how far away it is. It is a sketch of the idea, the bump is exaggerated and it carries no guess."
      bullets={[
        <>
          <strong>The amber dot and the dashed pink ring</strong> are a region that began a little denser and the distance its ripple reached. <strong>The cyan ovals</strong> are galaxies. <strong>The green line</strong> is the ruler. <strong>The blue curve</strong> is a count of galaxy pairs by separation.
        </>,
      ]}
      worked={
        <>
          Drop a stone in a pond and a ring of ripples spreads out. If you knew that every stone made a ring of exactly the same size, then the size of the ring in a photo would tell you how far from the camera the pond is: a small ring is far away, and a big ring is close.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Imagined for this page:</em> the whole sketch, including the galaxies and the shape of the curve. <em>Stated by the agencies:</em> that baryon acoustic oscillations are a standard ruler seen in the oldest light and in how galaxies are spread (ESA, “Baryonic acoustic oscillations”), and that Roman will detect “vestiges of sound waves” (NASA, “Roman: dark energy”). <em>Measured:</em> nothing is measured here.
        </>
      }
    />
  )
}

// ---- Drawing 14: Gaia's scanning ----

export function DrawingScanning() {
  const cx = 230
  const cy = 210
  const r = 110
  const pt = (deg: number, rad: number) => ({ x: cx + rad * Math.cos((deg * Math.PI) / 180), y: cy - rad * Math.sin((deg * Math.PI) / 180) })
  const a = pt(143, r)
  const b = pt(143 - 106.5, r)
  const sx = 540
  const sy = 215
  return (
    <Frame height={400} label="Drawing 14: on the left, the satellite with two lines of sight 106.5 degrees apart and an arrow showing a spin. On the right, the Sun, and a cone showing the spin axis going slowly round the Sun direction.">
      <SvgLines x={20} y={26} lines={['Drawing 14. How Gaia sweeps the sky (our own sketch, not to scale)']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={44} lines={['A spin sweeps a ring of sky. A slow turn of the spin axis moves the ring, so over time every part of the sky is crossed.']} fill={MUTED_COLOR} size={10} />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={MUTED_COLOR} strokeOpacity={0.5} strokeDasharray="4 4" />
      <circle cx={cx} cy={cy} r={13} fill={OBSERVER} fillOpacity={0.6} stroke={OBSERVER} />
      <SvgLines x={cx} y={cy + 4} lines={['GAIA']} fill={BG} size={8} bold anchor="middle" />
      <line x1={cx} y1={cy} x2={a.x} y2={a.y} stroke={SOURCE} strokeWidth={2.5} />
      <line x1={cx} y1={cy} x2={b.x} y2={b.y} stroke={IMAGE} strokeWidth={2.5} />
      <SvgLines x={a.x - 6} y={a.y - 8} lines={['VIEW 1']} fill={SOURCE} size={10.5} bold anchor="end" />
      <SvgLines x={b.x + 6} y={b.y - 8} lines={['VIEW 2']} fill={IMAGE} size={10.5} bold />
      <path d={`M ${cx + 38 * Math.cos((143 * Math.PI) / 180)} ${cy - 38 * Math.sin((143 * Math.PI) / 180)} A 38 38 0 0 1 ${cx + 38 * Math.cos(((143 - 106.5) * Math.PI) / 180)} ${cy - 38 * Math.sin(((143 - 106.5) * Math.PI) / 180)}`} fill="none" stroke={LIGHT} strokeWidth={1.5} />
      <SvgLines x={cx} y={cy - 46} lines={['106.5°']} fill={LIGHT} size={10.5} bold anchor="middle" />
      <path d={`M ${cx - r - 20} ${cy + 20} A ${r + 20} ${r + 20} 0 0 0 ${cx - 20} ${cy + r + 20}`} fill="none" stroke={PLANET} strokeWidth={2} />
      <SvgLines x={cx} y={cy + r + 58} lines={[`SPIN: one turn every ${GAIA_SPIN_HOURS} hours`]} fill={PLANET} size={10.5} bold anchor="middle" />

      {/* the sun and the axis */}
      <circle cx={sx} cy={sy} r={24} fill={STAR} fillOpacity={0.55} stroke={STAR} strokeWidth={2} />
      <SvgLines x={sx} y={sy + 44} lines={['THE SUN']} fill={STAR} size={10.5} bold anchor="middle" />
      <ellipse cx={sx + 170} cy={sy} rx={42} ry={86} fill="none" stroke={PLANET} strokeWidth={2} strokeDasharray="5 4" />
      <circle cx={sx + 170} cy={sy} r={8} fill={OBSERVER} fillOpacity={0.6} stroke={OBSERVER} />
      <line x1={sx + 170} y1={sy} x2={sx + 212} y2={sy - 4} stroke={PLANET} strokeWidth={2} />
      <line x1={sx + 170} y1={sy} x2={sx + 150} y2={sy - 86} stroke={PLANET} strokeWidth={2} strokeOpacity={0.5} />
      <SvgLines x={sx + 170} y={sy - 124} lines={['the spin axis slowly turns round,', `once in about ${GAIA_PRECESSION_DAYS} days,`, 'always 45° from the Sun']} fill={PLANET} size={10} bold anchor="middle" />
      <SvgLines x={sx + 170} y={sy + 126} lines={['GAIA']} fill={OBSERVER} size={10} bold anchor="middle" />
    </Frame>
  )
}

export function drawingScanningCaption(): ReactNode {
  const lookFor: LookFor[] = [
    {
      look: 'the two coloured lines and the angle between them.',
      means: 'Gaia looks in two directions at the same time, 106.5 degrees apart (ESA calls the angle the “basic angle”). As the satellite spins, each direction sweeps a ring of sky.',
      matters: 'two directions let Gaia compare stars that are far apart on the sky. This card does not give the full reason.',
    },
    {
      look: 'the orange arc, and the slow turn of the axis on the right.',
      means: `the satellite turns once in ${GAIA_SPIN_HOURS} hours. Its axis, kept 45 degrees from the Sun, slowly turns round, once in about ${GAIA_PRECESSION_DAYS} days. Together these move the ring of sky that is swept, so each part of the sky is crossed again and again.`,
      matters: 'ESA says that each star is crossed about 12 times a year. Many looks are what allow tiny shifts to be measured, and they are what the alerts and the wobbles rely on.',
    },
  ]
  return (
    <CaptionBlock
      title="Drawing 14"
      intro="How the way Gaia moves covers the whole sky. The left shows its two lines of sight and its spin. The right shows the slow turn of its axis. It is a sketch with real angles and times from ESA, not to scale, and it carries no guess."
      bullets={[
        <>
          <strong>The green dot</strong> is Gaia. <strong>The blue and pink lines</strong> are its two lines of sight. <strong>The orange curve</strong> is the spin. <strong>The yellow disc</strong> is the Sun, and <strong>the dashed orange ellipse</strong> is the slow turn of the axis.
        </>,
      ]}
      worked={
        <>
          In a day Gaia turns 24 ÷ {GAIA_SPIN_HOURS} = 4 times. A year has 365 ÷ {GAIA_PRECESSION_DAYS} = {(365 / GAIA_PRECESSION_DAYS).toFixed(1)} of the slow turns. Think of a garden sprinkler that spins quickly while its head slowly wobbles: the spray wets one ring at a time, but the wobble moves the ring, and in the end the whole lawn is wet.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Imagined for this page:</em> the sketch itself. <em>Stated by the agencies:</em> the six-hour spin, the 45 degrees to the Sun, the 63-day turn of the axis and the 106.5-degree angle (ESA, “Gaia: scanning the sky”), and about 12 crossings a year (ESA, “Gaia science performance”). <em>Calculated here:</em> 4 turns a day and 5.8 slow turns a year. <em>Measured:</em> nothing is measured here.
        </>
      }
    />
  )
}

// ---- Drawing 15: asteroseismology ----

export function DrawingSeismology() {
  const gx0 = 480
  const gx1 = 880
  const gy = 235
  const wave: string[] = []
  for (let i = 0; i <= 200; i++) {
    const t = i / 200
    const y = gy - 22 * Math.sin(2 * Math.PI * t * 5) - 9 * Math.sin(2 * Math.PI * t * 12.5)
    wave.push(`${(gx0 + t * (gx1 - gx0)).toFixed(1)},${y.toFixed(1)}`)
  }
  return (
    <Frame height={360} label="Drawing 15: on the left, a star shown as a circle that swells and shrinks, with arrows showing waves inside it. On the right, a graph of the star's brightness against time, wobbling in a pattern.">
      <SvgLines x={20} y={26} lines={['Drawing 15. Starquakes (our own sketch, not to scale)']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={44} lines={['Sound waves inside a star make it swell and shrink a tiny amount, so its brightness flickers.']} fill={MUTED_COLOR} size={10} />
      <circle cx={230} cy={190} r={92} fill="none" stroke={STAR} strokeOpacity={0.35} strokeDasharray="4 4" />
      <circle cx={230} cy={190} r={78} fill={STAR} fillOpacity={0.35} stroke={STAR} strokeWidth={2} />
      {[0, 60, 120, 180, 240, 300].map((deg) => {
        const rad = (deg * Math.PI) / 180
        return <line key={deg} x1={230 + 20 * Math.cos(rad)} y1={190 + 20 * Math.sin(rad)} x2={230 + 66 * Math.cos(rad)} y2={190 + 66 * Math.sin(rad)} stroke={IMAGE} strokeWidth={1.5} strokeDasharray="3 3" />
      })}
      <SvgLines x={230} y={194} lines={['sound waves']} fill={IMAGE} size={10} bold anchor="middle" />
      <SvgLines x={230} y={312} lines={['THE STAR swells and shrinks a tiny amount', '(the dashed circle is its biggest size)']} fill={STAR} size={10} bold anchor="middle" />
      <line x1={gx0} y1={gy} x2={gx1} y2={gy} stroke={MUTED_COLOR} strokeOpacity={0.5} />
      <line x1={gx0} y1={110} x2={gx0} y2={310} stroke={MUTED_COLOR} />
      <polyline points={wave.join(' ')} fill="none" stroke={SOURCE} strokeWidth={2.5} />
      <SvgLines x={gx0} y={98} lines={['the star’s brightness over time']} fill={SOURCE} size={10.5} bold />
      <SvgLines x={(gx0 + gx1) / 2} y={332} lines={['time  →']} fill={MUTED_COLOR} size={10} anchor="middle" />
      <SvgLines x={gx0 + 8} y={290} lines={['a mix of a few steady beats: each is one way the star rings']} fill={MUTED_COLOR} size={10} />
    </Frame>
  )
}

export function drawingSeismologyCaption(): ReactNode {
  const lookFor: LookFor[] = [
    {
      look: 'the pink dashed lines inside the star.',
      means: 'waves that travel through the star like sound through the air. They bounce around inside and make the whole star swell and shrink by a tiny amount.',
      matters: 'NASA says that “just as earthquakes ... tell us about the inside of Earth, stellar waves ... reveal the secret inner workings of stars”.',
    },
    {
      look: 'the wobble in the blue curve.',
      means: 'as the star swells and shrinks its brightness rises and falls. The curve is a mixture of a few steady beats, and each beat is one way that the star rings.',
      matters: 'the beats depend on the star’s size, mass and make-up, so reading them gives you these without going near the star. A telescope that watches a star for a long time and often, as TESS, Roman and Gaia do, can pick them out.',
    },
  ]
  return (
    <CaptionBlock
      title="Drawing 15"
      intro="A star that rings, and the flicker that this gives in its brightness. Asteroseismology is the study of these starquakes. It is a sketch: the star’s change in size is drawn far larger than it is, and it carries no guess."
      bullets={[
        <>
          <strong>The yellow disc and dashed circle</strong> are the star and its biggest size. <strong>The pink dashed lines</strong> are sound waves inside it. <strong>The blue curve</strong> is its brightness over time.
        </>,
      ]}
      worked={
        <>
          Tap a bell. Its tone depends on how big it is and what it is made of, so someone who has never seen the bell can still tell a small brass one from a large iron one. A star is a bell of gas: the tones it rings are its beats of light, and they say what it is like inside.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Imagined for this page:</em> the sketch, including the wobble. <em>Stated by the agencies:</em> that stellar waves reveal the inside of stars and that TESS may observe sound waves in up to one million red giants (NASA, “Symphony of stars”), that Roman’s bulge survey is expected to give masses for over 10,000 evolved stars (NASA, “Galactic Bulge Time-Domain Survey, technical”) and that Gaia’s brightness data show starquakes (ESA, “How do they blink?”). <em>Measured:</em> nothing is measured here.
        </>
      }
    />
  )
}

// ---- Drawing 16: wide and deep ----

export function DrawingWideDeep() {
  const share = euclidWideSurveySharePercent()
  const days = secondsToDays(CHANDRA_DEEP_FIELD_SECONDS)
  return (
    <Frame height={400} label="Drawing 16: two panels. On the left a wide, flat rectangle of sky covered by many small looks, labelled wide. On the right a small square with a tall column above it, labelled deep.">
      <SvgLines x={20} y={26} lines={['Drawing 16. Wide and deep: two ways of spending the same time (our own sketch, not to scale)']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={44} lines={['A telescope can look a little at a lot of sky, or a lot at a little sky. Each shows something the other cannot.']} fill={MUTED_COLOR} size={10} />
      <SvgLines x={240} y={84} lines={['WIDE: a large patch, a short look at each spot']} fill={SOURCE} size={11} bold anchor="middle" />
      <rect x={60} y={110} width={360} height={150} fill="none" stroke={SOURCE} strokeWidth={2} />
      {Array.from({ length: 6 }).map((_, i) =>
        Array.from({ length: 3 }).map((__, j) => <rect key={`${i}-${j}`} x={60 + i * 60} y={110 + j * 50} width={60} height={50} fill={SOURCE} fillOpacity={0.12} stroke={SOURCE} strokeOpacity={0.45} />),
      )}
      <SvgLines x={240} y={292} lines={['Euclid: a planned Wide Survey of at least 14,000 square degrees,', `which is ${share.toFixed(1)} percent of the whole sky (Chapter 7’s sum)`]} fill={MUTED_COLOR} size={10} anchor="middle" />

      <SvgLines x={690} y={84} lines={['DEEP: a tiny patch, a very long look']} fill={IMAGE} size={11} bold anchor="middle" />
      <rect x={645} y={150} width={90} height={110} fill={IMAGE} fillOpacity={0.18} stroke={IMAGE} strokeWidth={2} />
      <line x1={690} y1={150} x2={690} y2={104} stroke={IMAGE} strokeWidth={2} strokeDasharray="3 3" />
      <SvgLines x={745} y={130} lines={['time: a very long exposure']} fill={IMAGE} size={10} />
      <SvgLines x={690} y={292} lines={['Hubble: 400 orbits (Ultra Deep Field). Webb: 12.5 hours (its first deep field).', `Chandra: over 7 million seconds, which is about ${days.toFixed(0)} days`]} fill={MUTED_COLOR} size={10} anchor="middle" />
      <SvgLines x={20} y={360} lines={['The sizes of the two shapes are not to scale: a deep patch is tiny next to the sky that a wide survey covers.']} fill={MUTED_COLOR} size={10} />
    </Frame>
  )
}

export function drawingWideDeepCaption(): ReactNode {
  const share = euclidWideSurveySharePercent()
  const lookFor: LookFor[] = [
    {
      look: 'the big grid on the left.',
      means: 'a wide survey covers a large area by looking at one tile of sky after another, each for a short time. Together they add up to a map of a big share of the sky.',
      matters: `you learn what is common, and how things are spread. It is also where rare things turn up, because there is so much sky to search. Euclid’s planned area is ${share.toFixed(1)} percent of the whole sky.`,
    },
    {
      look: 'the small square on the right, and the tall dashed line above it.',
      means: 'a deep field looks at one tiny patch for a very long time, so the faintest things in it add up enough light to show. The dashed line stands for the time spent.',
      matters: 'you learn about what is faint and far away, such as the early galaxies. The same patch of sky looks empty to a short look.',
    },
  ]
  return (
    <CaptionBlock
      title="Drawing 16"
      intro="A wide look and a deep look, side by side. The left is a wide survey and the right a deep field. It is a sketch of the idea, it is not to scale, and it carries no guess."
      bullets={[
        <>
          <strong>The blue grid</strong> is the wide survey, with each small tile one short look. <strong>The pink square</strong> is a deep field, and <strong>the dashed line</strong> above it stands for the very long time spent on it.
        </>,
      ]}
      worked={
        <>
          Chandra’s deep field took over 7 million seconds, and 7,000,000 ÷ 86,400 = {secondsToDays(CHANDRA_DEEP_FIELD_SECONDS).toFixed(1)} days of looking. A wide survey spends a fraction of that on each spot but covers a third of the sky. It is like taking a map of a whole country from a plane, and a long-exposure photograph of one street at night.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Imagined for this page:</em> the sketch and its shapes. <em>Stated by the agencies:</em> Euclid’s at least 14,000 square degrees (ESA, “Euclid survey”), Hubble’s 400 orbits (NASA, “Hubble’s deepest view ever”), Webb’s 12.5 hours (ESA, “Webb’s first deep field”) and Chandra’s 7 million seconds (Chandra, “Chandra Deep Field South”). <em>Calculated here:</em> the share of the sky (Chapter 7) and the days. <em>Measured:</em> nothing is measured here.
        </>
      }
    />
  )
}

// ---- Drawing 17: stacking ----

export function DrawingStacking() {
  const dots = [
    [12, 20], [52, 10], [30, 48], [70, 62], [14, 72], [86, 30], [48, 82], [62, 38], [90, 84], [24, 34],
  ]
  const frame = (ox: number, label: string, caption: string, strength: number, noise: number) => (
    <g transform={`translate(${ox},90)`}>
      <SvgLines x={55} y={-12} lines={[label]} fill={TEXT_COLOR} size={11} bold anchor="middle" />
      <rect x={0} y={0} width={110} height={110} fill="none" stroke={MUTED_COLOR} strokeOpacity={0.6} />
      {dots.slice(0, noise).map((d, i) => (
        <circle key={i} cx={d[0]} cy={d[1]} r={2.5} fill={MUTED_COLOR} fillOpacity={0.6} />
      ))}
      <circle cx={55} cy={55} r={4 + strength * 14} fill={SOURCE} fillOpacity={0.15 + strength * 0.7} />
      <SvgLines x={55} y={132} lines={caption.split('|')} fill={MUTED_COLOR} size={9.5} anchor="middle" />
    </g>
  )
  return (
    <Frame height={310} label="Drawing 17: four small squares. The first shows one faint patch lost among specks. The next shows several squares added together, with the patch clearer. The last shows very many added together, with a clear glow and few specks.">
      <SvgLines x={20} y={26} lines={['Drawing 17. Stacking: adding up many faint looks (our own sketch, not to scale)']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={44} lines={['A real glow is in the same place every time. The specks are in different places every time.']} fill={MUTED_COLOR} size={10} />
      {frame(40, 'ONE LOOK', 'a glow too faint|to tell from the specks', 0.15, 10)}
      {frame(260, 'A FEW ADDED', 'the glow grows,|the specks do not', 0.45, 6)}
      {frame(480, 'MANY ADDED', 'the glow stands out|from the specks', 0.85, 2)}
      <SvgLines x={700} y={150} lines={['Chandra added up the X-rays near the', 'positions of many faint galaxies, and so', 'found what no single one shows.']} fill={LIGHT} size={10.5} bold />
    </Frame>
  )
}

export function drawingStackingCaption(): ReactNode {
  const years = secondsToYears(CHANDRA_STACKED_SECONDS)
  const lookFor: LookFor[] = [
    {
      look: 'the glow in the first square, and the grey specks.',
      means: 'one faint thing gives too little light to tell from the random specks (noise) in a single look. The specks are not real objects: they are chance.',
      matters: 'most of the sky’s galaxies are too faint to detect on their own. If they could be used only one at a time, nearly all of them would be lost.',
    },
    {
      look: 'how the glow and the specks change from left to right.',
      means: 'the glow is at the same place in every look, so it adds up. The specks fall in different places every time, so they do not. As more looks are added, the glow stands out.',
      matters: 'it gives the average X-ray brightness of a whole group of galaxies that cannot be seen one at a time.',
    },
  ]
  return (
    <CaptionBlock
      title="Drawing 17"
      intro="How adding up many looks makes a faint thing stand out. Stacking is adding the counts at the positions of many objects, so that what they share is clear. It is a sketch of the idea and it carries no guess."
      bullets={[
        <>
          <strong>The blue glow</strong> is a faint real signal. <strong>The grey specks</strong> are random noise. <strong>The three squares</strong> are one look, a few added and many added.
        </>,
      ]}
      worked={
        <>
          Chandra’s page says that, by stacking, the team reached “equivalent exposure times up to about 8 billion seconds, equivalent to about 260 years”. This page’s own sum gives 8,000,000,000 ÷ (365.25 × 86,400) = {years.toFixed(0)} years, close to NASA’s rounding. Think of laying thin sheets of tracing paper over the same faint pencil mark: each sheet shows it a little more, and the dirt on each sheet is in a different place.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Imagined for this page:</em> the sketch, including the specks. <em>Stated by the agencies:</em> that the team “added up all the X-ray counts near the positions of these galaxies” (Chandra, “Chandra Deep Field South”). <em>Calculated here:</em> the years. <em>Measured:</em> nothing is measured here.
        </>
      }
    />
  )
}

// ---- Drawing 18: AI and volunteers ----

export function DrawingFunnel() {
  const stages = [
    { w: 820, label: 'about 72 million galaxies from Euclid’s first big release, classified by AI', colour: SOURCE },
    { w: 700, label: 'about 300,000 images pre-selected by AI, to be shown to volunteers', colour: LIGHT },
    { w: 580, label: 'volunteers look at them (citizen science, “Space Warps”)', colour: IMAGE },
    { w: 460, label: 'more than 10,000 high-quality candidates expected (ESA)', colour: PLANET },
  ]
  return (
    <Frame height={340} label="Drawing 18: a funnel of four stages that narrow from top to bottom, from about 72 million galaxies, to about 300,000 images pre-selected by AI, to volunteers, to a count of candidates that ESA expects.">
      <SvgLines x={20} y={26} lines={['Drawing 18. A funnel: artificial intelligence, then volunteers (our own sketch, not to scale)']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={44} lines={['Too many candidates for people to look at, so each step lets fewer through to the next.']} fill={MUTED_COLOR} size={10} />
      {stages.map((s, i) => (
        <g key={i}>
          <rect x={(W - s.w) / 2} y={66 + i * 58} width={s.w} height={44} fill={s.colour} fillOpacity={0.15} stroke={s.colour} strokeWidth={2} />
          <SvgLines x={W / 2} y={66 + i * 58 + 26} lines={[s.label]} fill={s.colour} size={10.5} bold anchor="middle" />
        </g>
      ))}
      <SvgLines x={20} y={318} lines={['The widths are only a sketch. ESA gives the first two numbers and says that the 300,000 images “will be shown” (April 2026); the last number is ESA’s expectation, not a count.']} fill={MUTED_COLOR} size={9.5} />
    </Frame>
  )
}

export function drawingFunnelCaption(): ReactNode {
  const lookFor: LookFor[] = [
    {
      look: 'the first two bars, and their numbers.',
      means: 'ESA says that the highest-ranked candidates come from about 72 million galaxies that artificial intelligence (AI) programs classified, and that about 300,000 images pre-selected by AI will be shown to volunteers. The page uses the future tense, so the volunteer step had not finished when it was written (21 April 2026).',
      matters: 'no person could look at 72 million galaxies. The AI’s job is to rank them, so that people see only the few that are likely to be lenses.',
    },
    {
      look: 'the last two bars.',
      means: 'volunteers look at the pre-selected images and mark the ones that look like lenses. ESA says that more than 10,000 high-quality candidates are expected from this search, which is an expectation and not a count. An earlier search found about 500 lenses in just the first 0.04 percent of the data.',
      matters: 'a person is good at spotting something odd in a picture. A program is good at going through millions. The funnel uses each for what it does well.',
    },
  ]
  return (
    <CaptionBlock
      title="Drawing 18"
      intro="How Euclid’s team narrows millions of galaxies to a few lens candidates, with a program first and people after. It is a sketch of the steps and not a chart: the widths are not to scale, and it carries no guess."
      bullets={[
        <>
          <strong>Each coloured bar</strong> is one step, and the bar below it is smaller because fewer images go on. The first two steps have ESA’s numbers, and the last is ESA’s expectation, not a count.
        </>,
      ]}
      worked={
        <>
          If you had 72 million photographs to look through and could look at one a second, it would take 72,000,000 ÷ 86,400 = {(72_000_000 / 86_400).toFixed(0)} days, which is more than two years of looking day and night. After the AI has chosen 300,000, the same job takes 300,000 ÷ 86,400 = {(300_000 / 86_400).toFixed(1)} days.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Imagined for this page:</em> the sketch and the widths of the bars. <em>Stated by the agencies:</em> the 72 million, the 300,000, the volunteers and the expected 10,000 (ESA, “Euclid Space Warps help spot galaxies bending spacetime”, 21 April 2026). <em>Calculated here:</em> the days. <em>Measured:</em> nothing is measured here.
        </>
      }
    />
  )
}
