import type { ReactNode } from 'react'
import {
  ARCSEC_PER_RADIAN,
  blobProfile,
  DIFFRACTION_FACTOR,
  PART_TWO_DEFAULTS,
  twoStars,
  windowHalfWidthArcsec,
  GROUND_SEEING_ARCSEC,
  HUBBLE_MIRROR_M,
  hubbleNumbers,
  lightGatheredRatio,
  LIGHT_CHOICES,
  lightGuessFactor,
  PUPIL_DARK_ADAPTED_M,
  SHARPNESS_CHOICES,
  sharpnessGuessArcsec,
  VISIBLE_WAVELENGTH_M,
  type LightChoiceId,
  type SharpnessChoiceId,
} from '../physics/hubbleChapter'
import { CaptionBlock } from './BlackHoleGrowthPictures'
import type { LookFor } from './WideBinariesExperiment'

// Our Eyes in Space, Chapter 1 (Hubble): Picture 1 ("How much light does a mirror gather?") and its caption.
// Spec: docs/experiments/our-eyes-in-space/chapter-01-hubble.md. The caption wording is Claude's DRAFT of 2026-12-21, for the owner's approval (CLAUDE.md §28.1).
// Every number drawn or written here is read from the physics module (CLAUDE.md §9); this file only draws it. Colours: cyan is calculated here, green is stated by NASA, grey is the reference (an eye),
// and white is always the learner's guess (CLAUDE.md §14). The real markers sit below the axis and the guess above it, so that a guess of "about 100,000 times", which lies close to the calculated
// 117,551, does not hide it. The guess is only a marker: it has no size or position of its own.

const TEXT_COLOR = '#e2e8f0'
const MUTED_COLOR = '#94a3b8'
const CYAN = '#22d3ee'
const GREEN = '#4ade80'
const YOURS_COLOR = '#ffffff'
const PINK = '#f472b6'

const svgStyle = {
  display: 'block',
  maxWidth: '100%',
  height: 'auto',
  border: '1px solid var(--border-color, #ccc)',
  borderRadius: '8px',
  overflow: 'hidden',
  backgroundColor: '#0b1020',
} as const

function SvgLines({ x, y, lines, fill, size = 10, bold = false, anchor = 'start' }: { x: number; y: number; lines: string[]; fill: string; size?: number; bold?: boolean; anchor?: 'start' | 'middle' | 'end' }) {
  return (
    <text x={x} y={y} fill={fill} fontSize={size} fontWeight={bold ? 'bold' : 'normal'} textAnchor={anchor} stroke="#0b1020" strokeWidth={3} paintOrder="stroke" strokeLinejoin="round">
      {lines.map((line, i) => (
        <tspan key={i} x={x} dy={i === 0 ? 0 : size + 3}>
          {line}
        </tspan>
      ))}
    </text>
  )
}

/** A number in scientific notation with a proper superscript exponent: 2.796e-7 becomes "2.80 × 10⁻⁷". */
export function scientificText(x: number): string {
  const [mantissa, exponent] = x.toExponential(2).split('e')
  const superscript = String(Number(exponent)).replace(/-/g, '⁻').replace(/\d/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)])
  return `${mantissa} × 10${superscript}`
}

/** A mirror's or pupil's width in the unit that suits it: 0.007 becomes "7 mm", 0.105 "10.5 cm", 2.4 "2.4 m". */
export function widthText(m: number): string {
  if (m >= 1) return `${Number(m.toPrecision(3))} m`
  if (m >= 0.01) return `${Number((m * 100).toPrecision(3))} cm`
  return `${Number((m * 1000).toPrecision(3))} mm`
}

/** A wavelength of light in nanometres or micrometres: 5.5e-7 becomes "550 nm", 2e-6 "2 µm". */
export function wavelengthText(m: number): string {
  return m >= 1e-6 ? `${Number((m * 1e6).toPrecision(3))} µm` : `${Number((m * 1e9).toPrecision(3))} nm`
}

/** A whole number with commas: 117551 becomes "117,551". */
export const withCommas = (x: number) => Math.round(x).toLocaleString('en-US')

// ---- Picture 1: how much light does a mirror gather? ----
const P1_W = 920
const P1_H = 470
const AXIS_X = 90
const AXIS_W = 740
const AXIS_Y = 200
const LOG_MIN = 0 // an eye: 1 time
const LOG_MAX = 6 // a million times
const xOf = (factor: number) => AXIS_X + ((Math.log10(factor) - LOG_MIN) / (LOG_MAX - LOG_MIN)) * AXIS_W

const TICKS: { factor: number; label: string }[] = [
  { factor: 1, label: '1' },
  { factor: 10, label: '10' },
  { factor: 100, label: '100' },
  { factor: 1_000, label: '1,000' },
  { factor: 10_000, label: '10,000' },
  { factor: 100_000, label: '100,000' },
  { factor: 1_000_000, label: '1,000,000' },
]

function Diamond({ x, y, fill }: { x: number; y: number; fill: string }) {
  return <polygon points={`${x},${y - 9} ${x + 9},${y} ${x},${y + 9} ${x - 9},${y}`} fill={fill} stroke="#0b1020" strokeWidth={2} />
}

export function PictureLight({ guessId }: { guessId: LightChoiceId | null }) {
  const n = hubbleNumbers()
  const guess = guessId === null ? null : lightGuessFactor(guessId)
  const guessLabel = guessId === null ? '' : LIGHT_CHOICES.find((c) => c.id === guessId)!.label.toLowerCase()
  const guessX = guess === null ? 0 : xOf(guess)
  const boxW = 250
  const boxX = Math.min(Math.max(guessX - boxW / 2, 20), P1_W - boxW - 20)
  const calcX = xOf(n.lightRatio)
  const nasaX = xOf(n.lightRatioNasa)
  return (
    <svg viewBox={`0 0 ${P1_W} ${P1_H}`} width="100%" style={svgStyle} role="img" aria-label="Picture 1: how many times more light Hubble's mirror gathers than a human eye, on a scale from 1 to 1,000,000 times">
      <SvgLines x={20} y={24} lines={['Picture 1. How many times more light does Hubble’s mirror gather than a human eye?']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={42} lines={['Each step to the right is ten times more. An eye’s pupil is the starting point: 1.']} fill={MUTED_COLOR} size={10} />

      {/* the axis */}
      <line x1={AXIS_X} y1={AXIS_Y} x2={AXIS_X + AXIS_W} y2={AXIS_Y} stroke={MUTED_COLOR} strokeWidth={2} />
      {TICKS.map((t) => (
        <g key={t.factor}>
          <line x1={xOf(t.factor)} y1={AXIS_Y - 6} x2={xOf(t.factor)} y2={AXIS_Y + 6} stroke={MUTED_COLOR} />
          <SvgLines x={xOf(t.factor)} y={AXIS_Y + 22} lines={[t.label]} fill={MUTED_COLOR} size={10} anchor="middle" />
        </g>
      ))}
      <SvgLines x={AXIS_X} y={AXIS_Y + 40} lines={['Light gathered, in times an eye’s (each step is ten times more)']} fill={MUTED_COLOR} size={10} bold />

      {/* the reference: an eye */}
      <Diamond x={xOf(1)} y={AXIS_Y} fill={MUTED_COLOR} />
      <SvgLines x={xOf(1) - 4} y={AXIS_Y + 70} lines={['An eye’s pupil:', `${(PUPIL_DARK_ADAPTED_M * 1000).toFixed(0)} mm across,`, 'the starting point (1)']} fill={TEXT_COLOR} size={10} bold />

      {/* what NASA states (green) and what the area rule gives (cyan) */}
      <line x1={nasaX} y1={AXIS_Y + 9} x2={nasaX} y2={AXIS_Y + 150} stroke={GREEN} strokeWidth={1.5} strokeDasharray="3 3" />
      <Diamond x={nasaX} y={AXIS_Y} fill={GREEN} />
      <SvgLines x={nasaX - 8} y={AXIS_Y + 164} lines={['What NASA’s page says:', `${withCommas(n.lightRatioNasa)} times an eye`, '(stated, not worked out on the page)']} fill={GREEN} size={10} bold anchor="end" />
      <line x1={calcX} y1={AXIS_Y + 9} x2={calcX} y2={AXIS_Y + 110} stroke={CYAN} strokeWidth={1.5} strokeDasharray="3 3" />
      <Diamond x={calcX} y={AXIS_Y} fill={CYAN} />
      <SvgLines x={calcX + 8} y={AXIS_Y + 124} lines={['What the area rule gives:', `${withCommas(n.lightRatio)} times an eye`, '(calculated here)']} fill={CYAN} size={10} bold />

      {/* the learner's guess, above the axis, drawn after the real markers */}
      {guess !== null && (
        <g>
          <line x1={guessX} y1={AXIS_Y - 60} x2={guessX} y2={AXIS_Y - 12} stroke={YOURS_COLOR} strokeWidth={4} />
          <polygon points={`${guessX - 11},${AXIS_Y - 22} ${guessX + 11},${AXIS_Y - 22} ${guessX},${AXIS_Y - 4}`} fill={YOURS_COLOR} />
          <line x1={guessX} y1={AXIS_Y - 60} x2={guessX} y2={AXIS_Y - 78} stroke={YOURS_COLOR} strokeWidth={2} />
          <rect x={boxX} y={AXIS_Y - 126} width={boxW} height={48} rx={4} fill="#0b1020" stroke={YOURS_COLOR} strokeWidth={2.5} />
          <SvgLines x={boxX + boxW / 2} y={AXIS_Y - 108} lines={['YOUR GUESS (Prediction 1):', `${guessLabel} more light than an eye`]} fill={YOURS_COLOR} size={11} bold anchor="middle" />
        </g>
      )}

      {/* legend */}
      <Diamond x={34} y={P1_H - 26} fill={CYAN} />
      <SvgLines x={50} y={P1_H - 22} lines={['Calculated here']} fill={TEXT_COLOR} size={10} />
      <Diamond x={190} y={P1_H - 26} fill={GREEN} />
      <SvgLines x={206} y={P1_H - 22} lines={['Stated by NASA']} fill={TEXT_COLOR} size={10} />
      <polygon points={`${344 - 8},${P1_H - 34} ${344 + 8},${P1_H - 34} ${344},${P1_H - 18}`} fill={YOURS_COLOR} />
      <SvgLines x={360} y={P1_H - 22} lines={['Your guess (a marker only: it has no size of its own)']} fill={TEXT_COLOR} size={10} />
    </svg>
  )
}

// ---- The caption ("How to read Picture 1"), Claude's DRAFT of 2026-12-21 ----
export function pictureLightCaption(): ReactNode {
  const n = hubbleNumbers()
  const widthRatio = HUBBLE_MIRROR_M / PUPIL_DARK_ADAPTED_M
  const lookFor: LookFor[] = [
    {
      look: 'the cyan diamond and the green diamond, which sit close together near 100,000.',
      means: `the area rule gives ${withCommas(n.lightRatio)} times an eye, and NASA’s page says ${withCommas(n.lightRatioNasa)} times. The first is ${n.lightCalculatedOverNasa.toFixed(1)} times the second. The page does not say how its number was worked out.`,
      matters: 'two numbers for the same thing do not agree, and that is a reason to check a figure before trusting it, even from a source as good as NASA. Table 1 sets them side by side, and the tutor comes back to it.',
    },
    {
      look: 'your white arrow above the axis, and how far it sits from the two diamonds.',
      means: 'where your guess falls on the same scale as the real numbers. It is only a marker: it has no size of its own.',
      matters: 'it lets you compare your guess with both numbers at a glance. The tutor goes through it with you.',
    },
    {
      look: 'the grey diamond at the left, at 1.',
      means: 'the starting point: an eye’s pupil counts as 1, and every other mark is how many times more light than that.',
      matters: 'a ratio needs something to be a ratio of. Here it is a human eye, so the picture answers “how much better than my own eye?”.',
    },
  ]
  return (
    <CaptionBlock
      title="Picture 1"
      intro="A single scale that runs from 1 (an eye) to 1,000,000 times an eye. Each step to the right is ten times more, so one scale can hold small and large numbers together. It is the same for every learner; your guess does not change it."
      bullets={[
        <>
          <strong>The line with numbers</strong> is the scale. 1 is a dark-adapted eye’s pupil. 100 means a hundred times as much light, and 1,000,000 means a million times.
        </>,
        <>
          <strong>The cyan diamond</strong> is what the area rule gives for Hubble’s mirror. <strong>The green diamond</strong> is the number NASA’s page states. <strong>The grey diamond</strong> is the eye. Dashed lines join each diamond to its label.
        </>,
        <>
          <strong>The white arrow and its YOUR GUESS box</strong> are your guess for Prediction 1. They sit above the axis, so that they never hide the real marks. The arrow only marks the place on the scale that you chose; it has no size of its own.
        </>,
        <>
          <strong>Units.</strong> “Times an eye” means a multiple of the light a dark-adapted eye’s pupil gathers. A millimetre (mm) is a thousandth of a metre, and a metre (m) is about the length of a long stride.
        </>,
      ]}
      worked={
        <>
          Hubble’s mirror is {HUBBLE_MIRROR_M} m across and the pupil is {PUPIL_DARK_ADAPTED_M * 1000} mm across, which is {withCommas(HUBBLE_MIRROR_M * 1000)} mm ÷ {PUPIL_DARK_ADAPTED_M * 1000} mm = {widthRatio.toFixed(0)} times wider. Light gathered goes with the area of the opening, and area goes as the width squared, so the
          mirror gathers about {widthRatio.toFixed(0)} × {widthRatio.toFixed(0)} = {withCommas(n.lightRatio)} times as much.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Stated by NASA:</em> the mirror’s width (2.4 m) and the number {withCommas(n.lightRatioNasa)}, both from NASA’s Hubble pages, read on 21 December 2026 through a tool that summarises pages. <em>From a lecture:</em> the pupil’s width (about 7 mm, dark adapted), from the University of Virginia’s
          astronomy lecture notes; no NIH or NEI page was found. <em>Calculated here:</em> the cyan diamond, by the area rule. <em>Imagined:</em> nothing, except your own white guess. A ground telescope’s blur ({GROUND_SEEING_ARCSEC} arcseconds) belongs to Picture 2, not this one.
        </>
      }
    />
  )
}

// ---- Picture 2: how fine a detail can be told apart? ----
// A log scale in arcseconds, smaller to the left (finer). Real markers below the axis: NASA's three stated numbers (green) and the diffraction limit calculated here (cyan), with labels stepped down from
// right to left so that no line crosses another's label. The learner's white arrow is above the axis, at the ground's resolution divided by the chosen factor. Every number is the module's (CLAUDE.md §9).
const P2_W = 920
const P2_H = 500
const P2_AXIS_X = 80
const P2_AXIS_W = 760
const P2_AXIS_Y = 190
const P2_LOG_MIN = Math.log10(0.005)
const P2_LOG_MAX = Math.log10(2)
const x2 = (arcsec: number) => P2_AXIS_X + ((Math.log10(arcsec) - P2_LOG_MIN) / (P2_LOG_MAX - P2_LOG_MIN)) * P2_AXIS_W
const P2_TICKS: { arcsec: number; label: string }[] = [
  { arcsec: 0.01, label: '0.01' },
  { arcsec: 0.02, label: '0.02' },
  { arcsec: 0.05, label: '' }, // NASA's own 0.05 is labelled by its marker; a tick label here would sit under that marker's line
  { arcsec: 0.1, label: '0.1' },
  { arcsec: 0.2, label: '0.2' },
  { arcsec: 0.5, label: '0.5' },
  { arcsec: 1, label: '1' },
  { arcsec: 2, label: '2' },
]

export function PictureSharpness({ guessId }: { guessId: SharpnessChoiceId | null }) {
  const n = hubbleNumbers()
  const guess = guessId === null ? null : sharpnessGuessArcsec(guessId)
  const guessLabel = guessId === null ? '' : SHARPNESS_CHOICES.find((c) => c.id === guessId)!.label.toLowerCase()
  const guessX = guess === null ? 0 : x2(guess)
  const boxW = 270
  const boxX = Math.min(Math.max(guessX - boxW / 2, 20), P2_W - boxW - 20)
  const arc = (v: number) => (v < 0.1 ? v.toFixed(3) : v.toFixed(2)).replace(/0+$/, '').replace(/\.$/, '')
  // Real markers, left to right, with the label depth increasing to the left so that no line crosses another label.
  const marks = [
    { x: x2(n.groundArcsec), depth: 70, fill: GREEN, lines: ['A telescope on the ground:', `about ${arc(n.groundArcsec)} arcsecond`, '(NASA, 2004)'] },
    { x: x2(n.acsArcsec), depth: 70, fill: GREEN, lines: ['Hubble’s ACS camera, in theory:', `about ${arc(n.acsArcsec)} arcsecond (NASA, 2004)`] },
    { x: x2(n.diffractionArcsec), depth: 120, fill: CYAN, lines: ['What the spreading of light gives for a', `${HUBBLE_MIRROR_M} m mirror: ${arc(n.diffractionArcsec)} arcsecond (calculated here)`] },
    { x: x2(n.nasaResolutionArcsec), depth: 170, fill: GREEN, lines: ['What NASA’s page says for Hubble:', `${arc(n.nasaResolutionArcsec)} arcsecond, in visible light`] },
  ]
  return (
    <svg viewBox={`0 0 ${P2_W} ${P2_H}`} width="100%" style={svgStyle} role="img" aria-label="Picture 2: the smallest detail a telescope on the ground and Hubble can tell apart, in arcseconds, on a scale where smaller means sharper">
      <SvgLines x={20} y={24} lines={['Picture 2. How fine a detail can Hubble tell apart, beside a telescope on the ground?']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={42} lines={['The smallest angle between two points that can still be told apart, in arcseconds. A smaller number is a sharper view. Equal distances on this scale are equal multiples (a log scale).']} fill={MUTED_COLOR} size={10} />

      {/* the axis */}
      <line x1={P2_AXIS_X} y1={P2_AXIS_Y} x2={P2_AXIS_X + P2_AXIS_W} y2={P2_AXIS_Y} stroke={MUTED_COLOR} strokeWidth={2} />
      {P2_TICKS.map((tick) => (
        <g key={tick.arcsec}>
          <line x1={x2(tick.arcsec)} y1={P2_AXIS_Y - 6} x2={x2(tick.arcsec)} y2={P2_AXIS_Y + 6} stroke={MUTED_COLOR} />
          <SvgLines x={x2(tick.arcsec)} y={P2_AXIS_Y + 22} lines={[tick.label]} fill={MUTED_COLOR} size={10} anchor="middle" />
        </g>
      ))}
      <SvgLines x={P2_AXIS_X + P2_AXIS_W} y={P2_AXIS_Y + 40} lines={['coarser ▶']} fill={MUTED_COLOR} size={10} bold anchor="end" />
      <SvgLines x={P2_AXIS_X} y={P2_AXIS_Y + 40} lines={['◀ finer: smaller angle, sharper view']} fill={MUTED_COLOR} size={10} bold />
      <SvgLines x={x2(0.35)} y={P2_AXIS_Y + 40} lines={['arcseconds (log scale)']} fill={MUTED_COLOR} size={10} anchor="middle" />

      {/* real markers: lines and diamonds, then labels (stepped), all below the axis */}
      {marks.map((m, i) => (
        <g key={i}>
          <line x1={m.x} y1={P2_AXIS_Y + 9} x2={m.x} y2={P2_AXIS_Y + m.depth - 6} stroke={m.fill} strokeWidth={1.5} strokeDasharray="3 3" />
        </g>
      ))}
      {marks.map((m, i) => (
        <g key={`d${i}`}>
          <Diamond x={m.x} y={P2_AXIS_Y} fill={m.fill} />
          <SvgLines x={m.x + 8} y={P2_AXIS_Y + m.depth} lines={m.lines} fill={m.fill} size={10} bold />
        </g>
      ))}

      {/* the learner's guess, above the axis, drawn after the real markers */}
      {guess !== null && (
        <g>
          <line x1={guessX} y1={P2_AXIS_Y - 60} x2={guessX} y2={P2_AXIS_Y - 12} stroke={YOURS_COLOR} strokeWidth={4} />
          <polygon points={`${guessX - 11},${P2_AXIS_Y - 22} ${guessX + 11},${P2_AXIS_Y - 22} ${guessX},${P2_AXIS_Y - 4}`} fill={YOURS_COLOR} />
          <line x1={guessX} y1={P2_AXIS_Y - 60} x2={guessX} y2={P2_AXIS_Y - 78} stroke={YOURS_COLOR} strokeWidth={2} />
          <rect x={boxX} y={P2_AXIS_Y - 126} width={boxW} height={48} rx={4} fill="#0b1020" stroke={YOURS_COLOR} strokeWidth={2.5} />
          <SvgLines x={boxX + boxW / 2} y={P2_AXIS_Y - 108} lines={['YOUR GUESS (Prediction 2):', `Hubble tells apart details ${guessLabel.replace('no finer', 'no finer than the ground')}`]} fill={YOURS_COLOR} size={11} bold anchor="middle" />
        </g>
      )}

      {/* legend */}
      <Diamond x={34} y={P2_H - 26} fill={CYAN} />
      <SvgLines x={50} y={P2_H - 22} lines={['Calculated here']} fill={TEXT_COLOR} size={10} />
      <Diamond x={190} y={P2_H - 26} fill={GREEN} />
      <SvgLines x={206} y={P2_H - 22} lines={['Stated by NASA']} fill={TEXT_COLOR} size={10} />
      <polygon points={`${344 - 8},${P2_H - 34} ${344 + 8},${P2_H - 34} ${344},${P2_H - 18}`} fill={YOURS_COLOR} />
      <SvgLines x={360} y={P2_H - 22} lines={['Your guess (a marker only: it has no size of its own)']} fill={TEXT_COLOR} size={10} />
    </svg>
  )
}

// ---- The caption ("How to read Picture 2"), Claude's DRAFT of 2026-12-21 ----
export function pictureSharpnessCaption(): ReactNode {
  const n = hubbleNumbers()
  const radians = (DIFFRACTION_FACTOR * VISIBLE_WAVELENGTH_M) / HUBBLE_MIRROR_M
  const lookFor: LookFor[] = [
    {
      look: 'the three diamonds close together at the left: the green one at 0.05, the cyan one at about 0.058 and the green one at 0.08.',
      means: `three numbers for how fine a detail Hubble can tell apart. The calculation gives ${n.diffractionArcsec.toFixed(3)} arcsecond. NASA’s page states ${n.nasaResolutionArcsec} “in visible light”, and its 2004 page gives ${n.acsArcsec} for one camera in theory. The calculation lies between them: ${n.calculatedOverNasaResolution.toFixed(2)} times the first and ${n.calculatedOverAcs.toFixed(2)} times the second.`,
      matters: 'a formula that needs only the mirror’s width and the colour of the light lands in the same range as the numbers NASA states. Each of NASA’s numbers is for its own case, so they are not expected to be identical.',
    },
    {
      look: 'the green diamond at the right, the ground, and the gap between it and the three at the left.',
      means: `a telescope on the ground is held to about ${n.groundArcsec} arcsecond by the air, which is ${n.sharpnessCalculated.toFixed(1)} times coarser than the calculation, ${n.sharpnessNasa.toFixed(0)} times coarser than NASA’s ${n.nasaResolutionArcsec} and ${n.sharpnessAcs.toFixed(0)} times coarser than the ACS’s ${n.acsArcsec}.`,
      matters: 'that gap is what Hubble gains by being above the air. It is also a reason why the ground’s number, not its mirror, is what limits a telescope on the ground.',
    },
    {
      look: 'your white arrow above the axis, and where it sits among the diamonds.',
      means: 'where your guess falls on the same scale as the real numbers: the ground’s number divided by the number of times finer that you chose. It is only a marker: it has no size of its own.',
      matters: 'it lets you compare your guess with all four real marks at a glance. The tutor goes through it with you.',
    },
  ]
  return (
    <CaptionBlock
      title="Picture 2"
      intro="A single scale of angles, in arcseconds, running from very fine on the left to coarse on the right. Each point on it is the smallest angle between two points of light that a telescope can still tell apart, so a smaller number means a sharper view. It is the same for every learner; your guess does not change it."
      bullets={[
        <>
          <strong>The line with numbers</strong> is the scale, in arcseconds. 1 arcsecond is 1/3,600 of a degree. The scale is a log scale, so each step to the right is a larger multiple, not an equal amount.
        </>,
        <>
          <strong>The green diamonds</strong> are numbers stated on NASA’s pages: the ground’s 0.8 and the ACS camera’s 0.08, both from a 2004 page, and Hubble’s 0.05 in visible light. <strong>The cyan diamond</strong> is the diffraction limit calculated here for Hubble’s mirror and light of 550 nanometres. Dashed
          lines join each diamond to its label.
        </>,
        <>
          <strong>The white arrow and its YOUR GUESS box</strong> are your guess for Prediction 2. They sit above the axis, so that they never hide the real marks. The arrow only marks a place on the scale; it has no size of its own.
        </>,
        <>
          <strong>Units.</strong> An arcsecond (″) is 1/3,600 of a degree. A radian is a unit of angle too: one radian is {withCommas(ARCSEC_PER_RADIAN)} arcseconds. “Diffraction” is the spreading of light waves as they pass through an opening.
        </>,
      ]}
      worked={
        <>
          For Hubble, θ = {DIFFRACTION_FACTOR} × 550 nm ÷ {HUBBLE_MIRROR_M} m = {scientificText(radians)} radians, and times {withCommas(ARCSEC_PER_RADIAN)} arcseconds to the radian that is {n.diffractionArcsec.toFixed(4)} arcseconds. The ground’s {n.groundArcsec} ÷ {n.diffractionArcsec.toFixed(4)} = {n.sharpnessCalculated.toFixed(1)}, so Hubble can separate details about that many times finer.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Stated by NASA:</em> the ground’s 0.8 (the “seeing” of one telescope) and the ACS camera’s 0.08, from NASA’s 2004 comparison page, and Hubble’s 0.05, from NASA’s Hubble Optics page, all read on 21 December 2026 through a tool that summarises pages. <em>Calculated here:</em> the cyan
          diamond, from the formula θ = 1.22 × wavelength ÷ diameter, which is a university textbook’s (OpenStax); no NASA, ESA, NOIRLab or ESO page states it. <em>Imagined:</em> nothing, except your own white guess. The 0.8 is one telescope’s figure, not a measured average for every site.
        </>
      }
    />
  )
}

// ---- Drawing A (Part 2): can you tell two stars apart? ----
// Two panels, "From space (no air)" and "From the ground (with the chosen seeing)", on the SAME angle scale, each showing the same two stars as the telescope would blur them: a pair of glowing discs above, and the brightness
// along the line joining the stars below. The pink ticks are the stars' true positions (imagined for the question, the learner's trial values); cyan is what the telescope shows (calculated here). Pink is the learner's own
// setting (CLAUDE.md §14). No white: Drawing A carries no guess. Every number comes from the module (CLAUDE.md §9).
const DA_W = 920
const DA_H = 450
const PANEL_W = 420
const PANEL_X = [20, 480]
const PLOT_PAD = 24
const DISC_Y = 134
const PROFILE_BASE = 292
const PROFILE_H = 110

/** Where each star's label sits. A label is about 40 px wide, so when the two ticks are closer than that plus a margin the labels are pushed outward (star 1 ends at its tick, star 2 starts at its tick) and cannot overlap. */
export const STAR_LABEL_MIN_GAP_PX = 56
export function starLabelPlacement(gapPx: number): { anchor: 'start' | 'middle' | 'end'; dx: number }[] {
  if (gapPx >= STAR_LABEL_MIN_GAP_PX) return [{ anchor: 'middle', dx: 0 }, { anchor: 'middle', dx: 0 }]
  return [{ anchor: 'end', dx: -3 }, { anchor: 'start', dx: 3 }]
}

export function DrawingTwoStars({ separationArcsec, diameterM, wavelengthM, seeingArcsec }: { separationArcsec: number; diameterM: number; wavelengthM: number; seeingArcsec: number }) {
  const r = twoStars(separationArcsec, diameterM, wavelengthM, seeingArcsec)
  const half = windowHalfWidthArcsec(separationArcsec, r.space.resolutionArcsec, r.ground.resolutionArcsec)
  const plotW = PANEL_W - 2 * PLOT_PAD
  const scale = plotW / (2 * half) // pixels per arcsecond, the same in both panels
  const stars = [-separationArcsec / 2, separationArcsec / 2]
  const labelPlacement = starLabelPlacement(separationArcsec * scale)
  const panels = [
    { title: 'From space (no air)', sub: 'only the spreading of light limits it', panel: r.space },
    { title: `From the ground (seeing ${seeingArcsec} arcsecond${seeingArcsec === 1 ? '' : 's'})`, sub: 'the blur of the air is added', panel: r.ground },
  ]
  return (
    <svg viewBox={`0 0 ${DA_W} ${DA_H}`} width="100%" style={svgStyle} role="img" aria-label="Drawing A: the same two stars as seen from space and from the ground, with the mirror width, colour of light, seeing and star separation you chose">
      <defs>
        {panels.map((_, i) => (
          <clipPath key={`c${i}`} id={`why-panel-clip-${i}`}>
            <rect x={PANEL_X[i]} y={82} width={PANEL_W} height={DA_H - 142} />
          </clipPath>
        ))}
        {panels.map((_, i) => (
          <radialGradient key={i} id={`why-disc-${i}`}>
            <stop offset="0" stopColor={CYAN} stopOpacity={0.95} />
            <stop offset="0.5" stopColor={CYAN} stopOpacity={0.35} />
            <stop offset="1" stopColor={CYAN} stopOpacity={0} />
          </radialGradient>
        ))}
      </defs>
      <SvgLines x={20} y={24} lines={[`Drawing A. Can you tell two stars apart? Mirror ${widthText(diameterM)} across, light of ${wavelengthText(wavelengthM)}, stars ${arcText(separationArcsec)} apart`]} fill={TEXT_COLOR} size={13} bold />
      {panels.map((pn, i) => {
        const x0 = PANEL_X[i] + PLOT_PAD
        const xOfAngle = (a: number) => x0 + plotW / 2 + a * scale
        const fwhm = pn.panel.resolutionArcsec
        const points: string[] = []
        for (let k = 0; k <= 160; k++) {
          const a = -half + (2 * half * k) / 160
          const v = blobProfile(a, stars, fwhm)
          points.push(`${xOfAngle(a).toFixed(1)},${(PROFILE_BASE - Math.min(v / 2, 1.05) * PROFILE_H).toFixed(1)}`)
        }
        const resolved = pn.panel.resolved
        return (
          <g key={pn.title}>
            <rect x={PANEL_X[i]} y={40} width={PANEL_W} height={DA_H - 100} rx={6} fill="#0e1630" stroke="#334155" strokeWidth={1} />
            <SvgLines x={PANEL_X[i] + 12} y={60} lines={[pn.title]} fill={TEXT_COLOR} size={12} bold />
            <SvgLines x={PANEL_X[i] + 12} y={76} lines={[pn.sub]} fill={MUTED_COLOR} size={10} />
            {/* the two stars as the telescope shows them: glowing discs, drawn as overlapping blobs */}
            <g clipPath={`url(#why-panel-clip-${i})`}>
              {stars.map((a, k) => (
                <circle key={k} cx={xOfAngle(a)} cy={DISC_Y} r={Math.max(0.8 * fwhm * scale, 3)} fill={`url(#why-disc-${i})`} />
              ))}
            </g>
            {/* the stars' true positions (pink ticks) */}
            {stars.map((a, k) => (
              <g key={`t${k}`}>
                <line x1={xOfAngle(a)} y1={DISC_Y - 34} x2={xOfAngle(a)} y2={PROFILE_BASE} stroke={PINK} strokeWidth={1.5} strokeDasharray="3 3" />
                <SvgLines x={xOfAngle(a) + labelPlacement[k].dx} y={DISC_Y - 40} lines={[k === 0 ? 'star 1' : 'star 2']} fill={PINK} size={10} bold anchor={labelPlacement[k].anchor} />
              </g>
            ))}
            {/* the brightness along the line joining the stars */}
            <polyline points={points.join(' ')} fill="none" stroke={CYAN} strokeWidth={2.5} strokeLinejoin="round" />
            <line x1={x0} y1={PROFILE_BASE} x2={x0 + plotW} y2={PROFILE_BASE} stroke={MUTED_COLOR} strokeWidth={1.5} />
            <SvgLines x={x0} y={PROFILE_BASE + 16} lines={['◀ angle on the sky']} fill={MUTED_COLOR} size={10} />
            <SvgLines x={x0 + plotW} y={PROFILE_BASE + 16} lines={['(same scale in both panels) ▶']} fill={MUTED_COLOR} size={10} anchor="end" />
            <SvgLines x={PANEL_X[i] + PANEL_W / 2} y={PROFILE_BASE + 40} lines={[`Sharpest detail here: ${arcText(fwhm)}`]} fill={CYAN} size={11} bold anchor="middle" />
            <SvgLines x={PANEL_X[i] + PANEL_W / 2} y={PROFILE_BASE + 62} lines={[resolved ? 'Told apart: you can see two stars' : 'Not told apart: one blur']} fill={resolved ? CYAN : PINK} size={13} bold anchor="middle" />
          </g>
        )
      })}
      <line x1={30} y1={DA_H - 28} x2={30} y2={DA_H - 14} stroke={PINK} strokeWidth={2} strokeDasharray="3 3" />
      <SvgLines x={42} y={DA_H - 17} lines={['The two stars’ true positions (imagined, your trial values)']} fill={TEXT_COLOR} size={10} />
      <rect x={430} y={DA_H - 28} width={26} height={3} fill={CYAN} />
      <SvgLines x={466} y={DA_H - 17} lines={['What the telescope shows: the brightness along the line between them (calculated here)']} fill={TEXT_COLOR} size={10} />
    </svg>
  )
}

/** How much light an opening gathers compared with a reference opening, in words that stay true at every size: "about 117,551 times as much light as a 7 mm pupil", "about 7.34 times as much light as Hubble's mirror", "the same amount of light as ...", "only about 0.25 times as much light as ... , which is less", or "only about 1 in 117,551 of the light of ..." for a very small ratio. The reference is a pupil of the given width unless a name is given. */
export function lightGatheredText(diameterM: number, referenceM: number, referenceName: string = `a ${widthText(referenceM)} pupil`): string {
  const ratio = lightGatheredRatio(diameterM, referenceM)
  if (Math.abs(ratio - 1) < 0.005) return `the same amount of light as ${referenceName}`
  if (ratio < 0.01) return `only about 1 in ${withCommas(1 / ratio)} of the light of ${referenceName}, which is far less`
  if (ratio < 1) return `only about ${Number(ratio.toPrecision(2))} times as much light as ${referenceName}, which is less`
  return `about ${ratio >= 100 ? withCommas(ratio) : Number(ratio.toPrecision(3))} times as much light as ${referenceName}`
}

const arcText = (v: number) => `${v < 0.1 ? Number(v.toPrecision(3)) : Number(v.toFixed(2))} arcsecond${v === 1 ? '' : 's'}`

/** The words under Part 2's controls: whether each panel tells the two stars apart, with the resolution that decides it. Every number is the module's. */
export function drawingReadout(separationArcsec: number, diameterM: number, wavelengthM: number, seeingArcsec: number): { space: string; ground: string; diffraction: string } {
  const r = twoStars(separationArcsec, diameterM, wavelengthM, seeingArcsec)
  const verdict = (resolved: boolean, resolution: number) =>
    resolved ? `the stars are ${arcText(separationArcsec)} apart and the sharpest detail is ${arcText(resolution)}, so they are told apart` : `the stars are ${arcText(separationArcsec)} apart but the sharpest detail is ${arcText(resolution)}, so they run together into one blur`
  return {
    diffraction: arcText(r.diffractionArcsec),
    space: verdict(r.space.resolved, r.space.resolutionArcsec),
    ground: verdict(r.ground.resolved, r.ground.resolutionArcsec),
  }
}

// ---- The caption ("How to read Drawing A"), Claude's DRAFT of 2026-12-21 ----
export function drawingTwoStarsCaption(): ReactNode {
  const d = PART_TWO_DEFAULTS
  const r = twoStars(d.separationArcsec, d.diameterM, d.wavelengthM, d.seeingArcsec)
  const lookFor: LookFor[] = [
    {
      look: 'the two panels, which show the same two stars through the same mirror.',
      means: 'the left panel is the view from above the air and the right panel is the view from the ground. Both use the same angle scale, so the stars are the same distance apart in each.',
      matters: 'comparing them shows what the air does to a view that the mirror alone would give. The mirror, the colour of light and the stars are the same; only the air differs.',
    },
    {
      look: 'the width of the cyan hump or humps in each panel, as you move the mirror-width slider or press a telescope button.',
      means: 'the width drawn is the “sharpest detail here” written under the panel: in space it is the diffraction limit for the mirror and the colour of light you chose, and on the ground it is the larger of that and the seeing you chose.',
      matters: 'it shows, for each panel, which of the two numbers is setting how sharp the view is.',
    },
    {
      look: 'the pink dashed lines and the cyan curve between them.',
      means: 'the pink lines are where the two stars truly are. The cyan curve is the brightness the telescope shows. Two separate humps with a dip between them mean the stars are told apart; one hump means they run together.',
      matters: 'it is the difference between what is there and what a telescope can show, which is the whole subject of this chapter.',
    },
  ]
  return (
    <CaptionBlock
      title="Drawing A"
      intro="An imagined pair of stars seen two ways: from space, with no air in the way, and from the ground, with the blur of moving air added. The settings above the drawing (the mirror’s width, the colour of the light, the seeing and how far apart the stars are) are your own trial values. They change this drawing and nothing else."
      bullets={[
        <>
          <strong>The glowing cyan discs at the top</strong> are the two stars as the telescope shows them. A sharper view makes smaller discs. When the discs overlap, the stars have run together.
        </>,
        <>
          <strong>The pink dashed lines and the labels “star 1” and “star 2”</strong> mark the stars’ true positions. They are imagined for the question, and their distance apart is the separation you chose. They are the same in both panels.
        </>,
        <>
          <strong>The cyan curve below</strong> is the brightness along the line joining the stars. Two humps with a dip between them mean two stars; a single hump means one blur.
        </>,
        <>
          <strong>The line of angles at the bottom</strong> is the angle on the sky, on the same scale in both panels. <strong>The words under each panel</strong> give the sharpest detail that panel can tell apart and whether the stars are told apart.
        </>,
        <>
          <strong>Units.</strong> An arcsecond is 1/3,600 of a degree. “Seeing” is the blur added by moving air, as a number in arcseconds. “Sharpest detail” is the resolution: the smallest angle between two points that can still be told apart.
        </>,
      ]}
      worked={
        <>
          With the settings at their starting values (a {widthText(d.diameterM)} mirror, light of {wavelengthText(d.wavelengthM)}, seeing {d.seeingArcsec} arcsecond, stars {d.separationArcsec} arcsecond apart), the mirror’s sharpest detail is {arcText(r.space.resolutionArcsec)}. The stars are {arcText(d.separationArcsec)} apart, which is more than
          that, so the view from space tells them apart. From the ground the sharpest detail is {arcText(r.ground.resolutionArcsec)}, which is more than the {arcText(d.separationArcsec)} between them, so the two run together into one blur.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Imagined for the question:</em> the two stars and their distance apart, the mirror’s width, the colour of light and the seeing. They are your own trial values and say nothing about any real star or site. <em>Calculated here:</em> the cyan discs and curve, from the diffraction limit
          (the OpenStax textbook’s formula, θ = 1.22 × wavelength ÷ diameter), the larger-of-two rule for the ground, and the textbook’s idea that two points are told apart when they are at least that far apart. <em>Stated by NASA:</em> the starting seeing of 0.8 arcsecond (one telescope, 2004). Real pictures are
          also limited by the camera, by exposure and by how a picture is processed, which this drawing does not model.
        </>
      }
    />
  )
}
