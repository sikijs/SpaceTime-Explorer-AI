import type { ReactNode } from 'react'
import {
  DEPTH_CHOICES,
  depthGuessPercent,
  JUPITER_RADIUS_KM,
  SUN_RADIUS_KM,
  tessNumbers,
  TESS_ORBIT_DAYS,
  TESS_TECH,
  type DepthChoiceId,
} from '../physics/tessChapter'
import { CaptionBlock } from './BlackHoleGrowthPictures'
import { CYAN, Diamond, lowerFirst, MUTED_COLOR, SvgLines, svgStyle, TEXT_COLOR } from './ChandraChapterPictures'
import type { LookFor } from './WideBinariesExperiment'

// Our Eyes in Space, Chapter 5 (TESS): the labelled drawing of the spacecraft (introduction) and Picture 1 ("How much does a Jupiter-size planet dim a Sun-size star?") with its caption.
// Spec: docs/experiments/our-eyes-in-space/chapter-05-tess.md. All wording is Claude's DRAFT of 2026-12-22, for the owner's approval (CLAUDE.md §28.1).
// Every number drawn or written here is read from the physics module (CLAUDE.md §9); this file only draws it. Colours: cyan is the real value for this page, grey is a reference for scale, and white is always
// the learner's guess (CLAUDE.md §14). The real marks sit below the axis and the guess above it, so that a guess close to the real value cannot hide it.

const YOURS_COLOR = '#ffffff'

/** A dip in percent with as few digits as read well: 1.056 becomes "1.06 percent", 0.0084 "0.0084 percent", 10 "10 percent". */
export function percentText(percent: number): string {
  return `${Number(percent.toPrecision(3)).toLocaleString('en-US', { maximumFractionDigits: 6 })} percent`
}

/** A dip in parts per million: 10,560 becomes "10,560 parts per million", 84 "84 parts per million". */
export function ppmText(ppm: number): string {
  return `${Number(ppm.toPrecision(3)).toLocaleString('en-US', { maximumFractionDigits: 3 })} parts per million`
}

// ---- The labelled drawing of the spacecraft (drawn for this page; NASA's pictures have no printed labels) ----
const D_W = 920
const D_H = 560

export function TessDrawing() {
  const t = TESS_TECH
  const BARREL = '#94a3b8'
  const CONE = '#fb923c'
  const CCD = '#a78bfa'
  const pivot = { x: 450, y: 366 }
  const angles = [-36, -12, 12, 36]
  return (
    <svg viewBox={`0 0 ${D_W} ${D_H}`} width="100%" style={svgStyle} role="img" aria-label="A labelled drawing of the TESS spacecraft, drawn for this page and not to scale: a body at the bottom, four identical cameras fanned out above it so that their fields of view lie side by side, a small diagram of one camera's detector made of four chips, and a diagram of the strip of sky the four fields make together">
      <SvgLines x={20} y={24} lines={['TESS, drawn for this page. A simplified view, not to scale.']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={42} lines={['The numbers match the steps in “How TESS works” below. Solar panels, antennas and anything else that no page read describes are not drawn.']} fill={MUTED_COLOR} size={10} />

      {/* the four fields of view, as wedges of 24 degrees each, side by side */}
      {angles.map((a) => {
        const r = 215
        const half = 12
        const rad = (d: number) => ((a + d - 90) * Math.PI) / 180
        const p1 = { x: pivot.x + r * Math.cos(rad(-half)), y: pivot.y + r * Math.sin(rad(-half)) }
        const p2 = { x: pivot.x + r * Math.cos(rad(half)), y: pivot.y + r * Math.sin(rad(half)) }
        return <polygon key={a} points={`${pivot.x},${pivot.y} ${p1.x},${p1.y} ${p2.x},${p2.y}`} fill={CONE} fillOpacity={0.16} stroke={CONE} strokeWidth={1.2} strokeDasharray="5 4" />
      })}
      {/* 3: the body */}
      <rect x={330} y={378} width={240} height={88} rx={6} fill="#475569" stroke="#0b1020" strokeWidth={2} />
      <SvgLines x={450} y={426} lines={['Spacecraft body']} fill={TEXT_COLOR} size={11} bold anchor="middle" />
      {/* 1: the four cameras */}
      {angles.map((a) => (
        <g key={a} transform={`rotate(${a} ${pivot.x} ${pivot.y})`}>
          <rect x={pivot.x - 17} y={pivot.y - 92} width={34} height={92} rx={4} fill={BARREL} stroke="#0b1020" strokeWidth={2} />
          <ellipse cx={pivot.x} cy={pivot.y - 92} rx={15} ry={5} fill="#cbd5e1" stroke="#0b1020" strokeWidth={1.5} />
        </g>
      ))}
      <SvgLines x={pivot.x} y={pivot.y - 230} lines={['The four fields of view lie side by side']} fill={CONE} size={10} bold anchor="middle" />

      {/* labels, left column */}
      <g>
        <line x1={286} y1={150} x2={422} y2={318} stroke={MUTED_COLOR} strokeWidth={1} strokeDasharray="3 3" />
        <SvgLines x={20} y={110} lines={['1  Four identical cameras', `Each has a ${t.pupilCm} cm opening and`, 'seven lenses in two barrels, and', `sees a patch ${t.fieldPerCameraDegrees}° × ${t.fieldPerCameraDegrees}° of sky.`]} fill={TEXT_COLOR} size={10.5} bold />
        <line x1={286} y1={420} x2={332} y2={420} stroke={MUTED_COLOR} strokeWidth={1} strokeDasharray="3 3" />
        <SvgLines x={20} y={398} lines={['3  Spacecraft body', 'It keeps the pictures until they', `are sent to Earth, once every ${TESS_ORBIT_DAYS}`, 'days, at the closest point of its orbit.']} fill={TEXT_COLOR} size={10.5} bold />
      </g>

      {/* 2: one camera's detector */}
      <g>
        <rect x={640} y={80} width={250} height={170} rx={6} fill="none" stroke={MUTED_COLOR} strokeWidth={1} />
        <SvgLines x={765} y={100} lines={['2  One camera’s detector', 'four CCD chips (violet)']} fill={TEXT_COLOR} size={10.5} bold anchor="middle" />
        {[0, 1].flatMap((row) => [0, 1].map((col) => <rect key={`${row}${col}`} x={720 + col * 48} y={124 + row * 48} width={44} height={44} rx={3} fill={CCD} stroke="#0b1020" strokeWidth={1.5} />))}
        <SvgLines x={765} y={238} lines={[`each ${t.ccdPixels} × ${t.ccdPixels} pixels, kept at ${t.ccdTemperatureC} °C`]} fill={MUTED_COLOR} size={9.5} anchor="middle" />
      </g>

      {/* the strip of sky the four fields make together */}
      <g>
        <rect x={640} y={290} width={250} height={170} rx={6} fill="none" stroke={MUTED_COLOR} strokeWidth={1} />
        <SvgLines x={765} y={310} lines={['The strip of sky the four make']} fill={TEXT_COLOR} size={10.5} bold anchor="middle" />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={660 + i * 52} y={352} width={52} height={52} fill={CONE} fillOpacity={0.2} stroke={CONE} strokeWidth={1.5} />
        ))}
        {[0, 1, 2, 3].map((i) => (
          <SvgLines key={i} x={686 + i * 52} y={383} lines={[`${i + 1}`]} fill={CONE} size={11} bold anchor="middle" />
        ))}
        <SvgLines x={765} y={424} lines={[`${t.fieldPerCameraDegrees}° each, ${t.fieldTotalDegrees.short}° × ${t.fieldTotalDegrees.long}° together`]} fill={TEXT_COLOR} size={10} bold anchor="middle" />
        <SvgLines x={765} y={442} lines={['(MIT’s page rounds the strip to 24° × 90°)']} fill={MUTED_COLOR} size={9.5} anchor="middle" />
      </g>

      {/* legend */}
      <SvgLines x={20} y={D_H - 10} lines={['Orbit, scanning and the data (steps 4 to 6) are not drawn. The size and shape of the real spacecraft are not given on any page read, so none is drawn.']} fill={MUTED_COLOR} size={10} />
    </svg>
  )
}

// ---- Picture 1: how much does a Jupiter-size planet dim a Sun-size star? ----
const P1_W = 920
const P1_H = 620
const AXIS_X = 90
const AXIS_W = 740
const AXIS_Y = 370
const PPM_Y = 510
const LOG_MIN = -5 // 0.00001 percent
const LOG_MAX = 2 // 100 percent
const xOf = (percent: number) => AXIS_X + ((Math.log10(percent) - LOG_MIN) / (LOG_MAX - LOG_MIN)) * AXIS_W

const PERCENT_TICKS: { p: number; label: string }[] = [
  { p: 1e-5, label: '0.00001' },
  { p: 1e-4, label: '0.0001' },
  { p: 1e-3, label: '0.001' },
  { p: 1e-2, label: '0.01' },
  { p: 1e-1, label: '0.1' },
  { p: 1, label: '1' },
  { p: 10, label: '10' },
  { p: 100, label: '100' },
]
const PPM_LABELS = ['0.1', '1', '10', '100', '1,000', '10,000', '100,000', '1,000,000']

export function PictureJupiterDip({ guessId }: { guessId: DepthChoiceId | null }) {
  const n = tessNumbers()
  const guess = guessId === null ? null : depthGuessPercent(guessId)
  const guessLabel = guessId === null ? '' : lowerFirst(DEPTH_CHOICES.find((c) => c.id === guessId)!.label)
  const guessX = guess === null ? 0 : xOf(guess)
  const boxW = 300
  const boxX = Math.min(Math.max(guessX - boxW / 2, 20), P1_W - boxW - 20)
  const dipX = xOf(n.jupiterPercent)
  const starR = 72
  const planetR = (starR * JUPITER_RADIUS_KM) / SUN_RADIUS_KM
  return (
    <svg viewBox={`0 0 ${P1_W} ${P1_H}`} width="100%" style={svgStyle} role="img" aria-label="Picture 1: a Sun-size star and a Jupiter-size planet drawn to the same scale, and below them the fraction of the star's light that the planet blocks, on a scale from 0.00001 to 100 percent with the same scale in parts per million underneath, and the learner's guess">
      <SvgLines x={20} y={24} lines={['Picture 1. How much does a Jupiter-size planet dim a Sun-size star?']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={42} lines={['Fraction of the star’s light that is blocked, in percent. Each step to the right is ten times more. Equal distances on this scale are equal multiples (a log scale).']} fill={MUTED_COLOR} size={10} />

      {/* the star and the planet, to the same scale: a bright disc and a small dark disc crossing it */}
      <circle cx={140} cy={150} r={starR} fill="#fde68a" stroke="#0b1020" strokeWidth={2} />
      <circle cx={170} cy={140} r={planetR} fill="#0b1020" stroke={MUTED_COLOR} strokeWidth={1} />
      <SvgLines x={240} y={112} lines={[`The star: a Sun-size disc, radius ${SUN_RADIUS_KM.toLocaleString('en-US')} km`]} fill={TEXT_COLOR} size={10.5} bold />
      <SvgLines x={240} y={134} lines={[`The planet: a Jupiter-size dark disc, radius ${JUPITER_RADIUS_KM.toLocaleString('en-US')} km`]} fill={TEXT_COLOR} size={10.5} bold />
      <SvgLines x={240} y={156} lines={['Both discs are drawn to the same scale. Seen from far away,', 'the dark disc crosses the bright one and hides the part it covers.']} fill={MUTED_COLOR} size={10} />
      <SvgLines x={240} y={196} lines={['The disc sizes are NASA’s radii; the picture is this page’s drawing.']} fill={MUTED_COLOR} size={10} />

      {/* the percent axis */}
      <line x1={AXIS_X} y1={AXIS_Y} x2={AXIS_X + AXIS_W} y2={AXIS_Y} stroke={MUTED_COLOR} strokeWidth={2} />
      {PERCENT_TICKS.map((t) => (
        <g key={t.label}>
          <line x1={xOf(t.p)} y1={AXIS_Y - 6} x2={xOf(t.p)} y2={AXIS_Y + 6} stroke={MUTED_COLOR} />
          <SvgLines x={xOf(t.p)} y={AXIS_Y + 22} lines={[t.label]} fill={MUTED_COLOR} size={10} anchor="middle" />
        </g>
      ))}
      <SvgLines x={AXIS_X} y={AXIS_Y + 40} lines={['Light blocked while the planet crosses, in percent of the star’s light. More is to the right.']} fill={MUTED_COLOR} size={10} bold />

      {/* the real dip: a diamond on the percent axis, a dashed line down to the parts-per-million axis */}
      <line x1={dipX} y1={AXIS_Y + 52} x2={dipX} y2={PPM_Y - 9} stroke={CYAN} strokeWidth={1.5} strokeDasharray="3 3" />
      <Diamond x={dipX} y={AXIS_Y} fill={CYAN} />
      <SvgLines x={dipX - 8} y={AXIS_Y + 72} lines={['A Jupiter-size planet in front', 'of a Sun-size star blocks', `${percentText(n.jupiterPercent)} of its light`, '(calculated here)']} fill={CYAN} size={10} bold anchor="end" />

      {/* the matching parts-per-million axis */}
      <line x1={AXIS_X} y1={PPM_Y} x2={AXIS_X + AXIS_W} y2={PPM_Y} stroke={MUTED_COLOR} strokeWidth={2} />
      {PERCENT_TICKS.map((t, i) => (
        <g key={t.label}>
          <line x1={xOf(t.p)} y1={PPM_Y - 6} x2={xOf(t.p)} y2={PPM_Y + 6} stroke={MUTED_COLOR} />
          <SvgLines x={xOf(t.p)} y={PPM_Y + 22} lines={[PPM_LABELS[i]]} fill={MUTED_COLOR} size={10} anchor="middle" />
        </g>
      ))}
      <SvgLines x={AXIS_X} y={PPM_Y + 42} lines={['The same scale in parts per million: 1 part per million is 0.0001 percent. More is to the right.']} fill={MUTED_COLOR} size={10} bold />
      <Diamond x={dipX} y={PPM_Y} fill={CYAN} />
      <SvgLines x={dipX - 8} y={PPM_Y - 18} lines={[`${ppmText(n.jupiterPpm).replace(' parts per million', '')} ppm`]} fill={CYAN} size={10} bold anchor="end" />

      {/* the learner's guess, above the axis, drawn after the real marks */}
      {guess !== null && (
        <g>
          <line x1={guessX} y1={AXIS_Y - 60} x2={guessX} y2={AXIS_Y - 12} stroke={YOURS_COLOR} strokeWidth={4} />
          <polygon points={`${guessX - 11},${AXIS_Y - 22} ${guessX + 11},${AXIS_Y - 22} ${guessX},${AXIS_Y - 4}`} fill={YOURS_COLOR} />
          <line x1={guessX} y1={AXIS_Y - 60} x2={guessX} y2={AXIS_Y - 78} stroke={YOURS_COLOR} strokeWidth={2} />
          <rect x={boxX} y={AXIS_Y - 126} width={boxW} height={48} rx={4} fill="#0b1020" stroke={YOURS_COLOR} strokeWidth={2.5} />
          <SvgLines x={boxX + boxW / 2} y={AXIS_Y - 108} lines={['YOUR GUESS (Prediction 1):', `${guessLabel} for a Jupiter-size planet`]} fill={YOURS_COLOR} size={11} bold anchor="middle" />
        </g>
      )}

      {/* legend */}
      <Diamond x={34} y={P1_H - 26} fill={CYAN} />
      <SvgLines x={50} y={P1_H - 22} lines={['The real value (the label says how it was found)']} fill={TEXT_COLOR} size={10} />
      <polygon points={`${400 - 8},${P1_H - 34} ${400 + 8},${P1_H - 34} ${400},${P1_H - 18}`} fill={YOURS_COLOR} />
      <SvgLines x={416} y={P1_H - 22} lines={['Your guess (a marker only: it has no size of its own)']} fill={TEXT_COLOR} size={10} />
    </svg>
  )
}

// ---- The caption ("How to read Picture 1"), Claude's DRAFT of 2026-12-22 ----
export function pictureJupiterDipCaption(): ReactNode {
  const n = tessNumbers()
  const ratio = JUPITER_RADIUS_KM / SUN_RADIUS_KM
  const lookFor: LookFor[] = [
    {
      look: 'the cyan diamond on the upper scale, and which number it sits beside.',
      means: `a planet as big as Jupiter in front of a star as big as the Sun blocks ${percentText(n.jupiterPercent)} of the star’s light, which is ${ppmText(n.jupiterPpm)}. That is about one hundredth of the light: the star dims by roughly a hundredth while the planet crosses.`,
      matters: 'it is the number your first guess is about. A dip of this size is the biggest a planet is likely to make on a star like the Sun, and it is the kind of dip a transit survey looks for.',
    },
    {
      look: 'the two discs at the top, and how small the dark one is beside the bright one.',
      means: `the planet’s radius is ${ratio.toFixed(3)} times the star’s, about a tenth. The dark disc looks tiny, yet it hides about a hundredth of the star’s face, not a tenth, because what is hidden is an area and not a width.`,
      matters: 'the dip depends on how much of the star’s face the planet covers, so it follows the ratio of the two areas. Double the planet’s width and the dip is four times as big.',
    },
    {
      look: 'the two scales together: the same dashed line runs from a percent on the upper scale to a count of parts per million on the lower one.',
      means: 'they are two ways of writing the same number. One percent is ten thousand parts per million, so 1 percent on the upper line is 10,000 on the lower line.',
      matters: 'small dips are easier to say in parts per million. Later in the chapter the dips are far smaller than a percent, and the lower scale is the one that reads best.',
    },
    {
      look: 'your white arrow above the upper scale, and how far it sits from the cyan diamond.',
      means: 'where your guess falls on the same scale as the real number. It is only a marker: it has no size of its own.',
      matters: 'it lets you compare your guess with the real number at a glance. The tutor goes through it with you.',
    },
  ]
  return (
    <CaptionBlock
      title="Picture 1"
      intro="A star and a planet drawn to the same scale, and below them a scale of how much light the planet blocks. The upper scale is in percent and the lower scale is the same scale in parts per million. Each step to the right is ten times more. The picture is the same for every learner; your guess does not change it."
      bullets={[
        <>
          <strong>The two discs at the top</strong> are the star (bright) and the planet (dark), drawn to the same scale from NASA’s radii: {SUN_RADIUS_KM.toLocaleString('en-US')} km for the Sun and {JUPITER_RADIUS_KM.toLocaleString('en-US')} km for Jupiter. Seen from far away, a planet that passes in front of its star hides the part of the star’s face that it covers. That is a transit.
        </>,
        <>
          <strong>The upper line with numbers</strong> is the share of the star’s light that is blocked, in percent. <strong>The lower line</strong> is the same share in parts per million (ppm): one part per million is a millionth, which is 0.0001 percent.
        </>,
        <>
          <strong>The cyan diamonds</strong> are the real value for this planet and this star, on both lines, joined by a dashed line. <strong>The white arrow and its YOUR GUESS box</strong> are your guess for Prediction 1. They sit above the upper line, so that they never hide the real marks. The arrow only marks the place on the scale that you chose; it has no size of its own.
        </>,
      ]}
      worked={
        <>
          The share of light blocked is the planet’s disc divided by the star’s disc, which is the planet’s radius over the star’s radius, squared. The NASA Exoplanet Archive words it as “the ratio of the projected area of the planet to that of the star”, and ESA’s Hack an Exoplanet likewise; no plain NASA page was found that states it, so the sum is this page’s own. For Jupiter and the Sun: {JUPITER_RADIUS_KM.toLocaleString('en-US')} ÷ {SUN_RADIUS_KM.toLocaleString('en-US')} = {ratio.toFixed(4)}, and {ratio.toFixed(4)} × {ratio.toFixed(4)} = {n.jupiterDepth.toFixed(5)}, which is {percentText(n.jupiterPercent)}.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Stated by NASA:</em> the Sun’s and Jupiter’s radii (NASA’s planetary fact sheets: the Sun’s 695,700 km is the volumetric mean radius, and Jupiter’s 71,492 km is the equatorial radius). <em>Stated by the NASA Exoplanet Archive and ESA:</em> that the dip is the ratio of the two areas. <em>Calculated here:</em> the percent and the parts per million; no official page read gives them. <em>Imagined:</em> nothing, except your own white guess. These pages were read on 22 December 2026 through a tool that summarises pages.
        </>
      }
    />
  )
}
