import type { ReactNode } from 'react'
import {
  arcsecToMicro,
  FACTSHEET_PRECISION_MICRO_ARCSEC,
  PREDICTED_PARALLAX_ERRORS_MICRO_ARCSEC,
  reachGuessLightYears,
  REACH_CHOICES,
  shiftMicroArcsecAtLightYears,
  type ReachChoiceId,
  arcsecToMilli,
  degreesToArcsec,
  gaiaNumbers,
  GAIA_TECH,
  GUESS_STAR_PARSEC,
  parallaxArcsec,
  parsecToLightYears,
  shiftGuessArcsec,
  SHIFT_CHOICES,
  type ShiftChoiceId,
} from '../physics/gaiaChapter'
import { CaptionBlock } from './BlackHoleGrowthPictures'
import { CYAN, Diamond, lowerFirst, MUTED_COLOR, SvgLines, svgStyle, TEXT_COLOR } from './ChandraChapterPictures'
import type { LookFor } from './WideBinariesExperiment'

// Our Eyes in Space, Chapter 4 (Gaia): the labelled drawing of the spacecraft (introduction) and Picture 1 ("How big is a star's yearly shift?") with its caption.
// Spec: docs/experiments/our-eyes-in-space/chapter-04-gaia.md. All wording is Claude's DRAFT of 2026-12-22, for the owner's approval (CLAUDE.md §28.1).
// Every number drawn or written here is read from the physics module (CLAUDE.md §9); this file only draws it. Colours: cyan is the real value for this page, grey is a reference for scale, and white is always
// the learner's guess (CLAUDE.md §14). The real marks sit below the upper axis and the guess above it, so that a guess close to the real value cannot hide it.

const YOURS_COLOR = '#ffffff'

/** A shift in arcseconds, in the unit that reads best: 0.1 becomes "0.1 arcsecond", 0.01 "10 milliarcseconds" (mas), 0.000024 "24 microarcseconds" (µas). */
export function shiftText(arcsec: number): string {
  const plural = (value: number, unit: string) => `${value} ${unit}${value === 1 ? '' : 's'}`
  if (arcsec >= 0.1) return `${Number(arcsec.toPrecision(3))} arcsecond${arcsec <= 1 ? '' : 's'}`
  const mas = arcsecToMilli(arcsec)
  if (mas >= 0.1) return plural(Number(mas.toPrecision(3)), 'milliarcsecond')
  return plural(Number(arcsecToMicro(arcsec).toPrecision(3)), 'microarcsecond')
}

/** The same shift in the short form used on the axes. */
export function shortShiftText(arcsec: number): string {
  if (arcsec >= 0.1) return `${Number(arcsec.toPrecision(3))}″`
  const mas = arcsecToMilli(arcsec)
  if (mas >= 0.1) return `${Number(mas.toPrecision(3))} mas`
  return `${Number(arcsecToMicro(arcsec).toPrecision(3))} µas`
}

/** A distance in parsecs with its light-years: "10 parsecs (32.6 light-years)". */
export function distanceText(parsec: number): string {
  const ly = parsecToLightYears(parsec)
  return `${Number(parsec.toPrecision(3)).toLocaleString('en-US')} parsec${parsec === 1 ? '' : 's'} (${Number(ly.toPrecision(3)).toLocaleString('en-US')} light-years)`
}

// ---- The labelled drawing of the spacecraft (drawn for this page; ESA's drawings are "All rights reserved" or credit-only) ----
const D_W = 920
const D_H = 580

export function GaiaDrawing() {
  const SUN = '#fde047'
  const SHIELD = '#3b82f6'
  const SIGHT = '#fb923c'
  const FOCAL = '#a78bfa'
  const t = GAIA_TECH
  return (
    <svg viewBox={`0 0 ${D_W} ${D_H}`} width="100%" style={svgStyle} role="img" aria-label="A labelled side-view drawing of the Gaia spacecraft, drawn for this page and not to scale: a wide sunshield with solar panels at the bottom facing the Sun, the service module above it, the ring-shaped payload module above that holding two telescopes and one shared focal plane, and a small diagram of the angle of 106.5 degrees between the two telescopes' lines of sight">
      <SvgLines x={20} y={24} lines={['Gaia, drawn for this page. A side view, simplified and not to scale.']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={42} lines={['The numbers match the steps in “How Gaia works” below. The Sun is at the bottom; the sky Gaia looks at is at the top.']} fill={MUTED_COLOR} size={10} />

      {/* sunlight, from below */}
      {[160, 330, 500].map((x) => (
        <g key={x}>
          <line x1={x} y1={566} x2={x} y2={522} stroke={SUN} strokeWidth={3} />
          <polygon points={`${x - 7},${526} ${x + 7},${526} ${x},${512}`} fill={SUN} />
        </g>
      ))}
      <SvgLines x={342} y={548} lines={['Sunlight']} fill={SUN} size={10} bold />

      {/* 1: the sunshield, with solar panels on its outer face */}
      <rect x={90} y={494} width={480} height={14} rx={3} fill={SHIELD} stroke="#0b1020" strokeWidth={2} />
      {/* 2: the service module */}
      <rect x={200} y={410} width={260} height={82} rx={4} fill="#475569" stroke="#0b1020" strokeWidth={2} />
      <SvgLines x={330} y={456} lines={['Service module']} fill={TEXT_COLOR} size={11} bold anchor="middle" />
      {/* 3: the payload module, a ring (the optical bench) */}
      <ellipse cx={330} cy={352} rx={170} ry={44} fill="#1e293b" stroke={MUTED_COLOR} strokeWidth={2} />
      <ellipse cx={330} cy={352} rx={140} ry={30} fill="none" stroke={MUTED_COLOR} strokeWidth={1} strokeDasharray="4 3" />
      {/* 5: the one shared focal plane, in the middle of the ring */}
      <rect x={292} y={344} width={76} height={16} rx={3} fill={FOCAL} stroke="#0b1020" strokeWidth={1.5} />
      {/* 4: the two telescopes: a mirror each, looking out on two different lines of sight */}
      <ellipse cx={208} cy={332} rx={34} ry={10} transform="rotate(-37 208 332)" fill="#94a3b8" stroke="#0b1020" strokeWidth={2} />
      <ellipse cx={452} cy={332} rx={34} ry={10} transform="rotate(37 452 332)" fill="#94a3b8" stroke="#0b1020" strokeWidth={2} />
      {/* each line of sight, from a mirror out to the sky, and its light folded to the shared focal plane */}
      <line x1={196} y1={322} x2={60} y2={142} stroke={SIGHT} strokeWidth={2.5} strokeDasharray="7 4" />
      <polygon points="60,142 74,150 64,158" fill={SIGHT} />
      <line x1={464} y1={322} x2={600} y2={142} stroke={SIGHT} strokeWidth={2.5} strokeDasharray="7 4" />
      <polygon points="600,142 586,150 596,158" fill={SIGHT} />
      <path d="M 226 340 L 296 352" fill="none" stroke={SIGHT} strokeWidth={2.5} />
      <path d="M 434 340 L 364 352" fill="none" stroke={SIGHT} strokeWidth={2.5} />
      <SvgLines x={66} y={132} lines={['Line of sight 1']} fill={SIGHT} size={10} bold />
      <SvgLines x={594} y={132} lines={['Line of sight 2']} fill={SIGHT} size={10} bold anchor="end" />

      {/* the angle between the two lines of sight, as a small separate diagram */}
      <g>
        <rect x={690} y={70} width={210} height={180} rx={6} fill="none" stroke={MUTED_COLOR} strokeWidth={1} />
        <SvgLines x={795} y={90} lines={['The angle between the', 'two lines of sight']} fill={TEXT_COLOR} size={10.5} bold anchor="middle" />
        <line x1={795} y1={226} x2={795 - 66} y2={226 - 88} stroke={SIGHT} strokeWidth={2.5} />
        <line x1={795} y1={226} x2={795 + 66} y2={226 - 88} stroke={SIGHT} strokeWidth={2.5} />
        <path d="M 777 202 A 28 28 0 0 1 813 202" fill="none" stroke={TEXT_COLOR} strokeWidth={1.5} />
        <SvgLines x={795} y={186} lines={[`${t.basicAngleDegrees}°`]} fill={TEXT_COLOR} size={12} bold anchor="middle" />
        <SvgLines x={795} y={244} lines={['(ESA: the “basic angle”)']} fill={MUTED_COLOR} size={9.5} anchor="middle" />
      </g>

      {/* labels, right column */}
      <g>
        <line x1={570} y1={501} x2={640} y2={501} stroke={MUTED_COLOR} strokeWidth={1} strokeDasharray="3 3" />
        <SvgLines x={646} y={496} lines={['1  Sunshield with solar panels', 'About 10 m across. It faces the Sun,', 'makes the power, and shades the rest.']} fill={SHIELD} size={10.5} bold />
        <line x1={460} y1={446} x2={640} y2={446} stroke={MUTED_COLOR} strokeWidth={1} strokeDasharray="3 3" />
        <SvgLines x={646} y={442} lines={['2  Service module', 'The base of the spacecraft.']} fill={TEXT_COLOR} size={10.5} bold />
        <line x1={500} y1={372} x2={640} y2={384} stroke={MUTED_COLOR} strokeWidth={1} strokeDasharray="3 3" />
        <SvgLines x={646} y={382} lines={['3  Payload module', 'A ring-shaped bench, about 3 m wide,', 'that holds the telescopes steady.']} fill={TEXT_COLOR} size={10.5} bold />
        <line x1={486} y1={326} x2={640} y2={318} stroke={MUTED_COLOR} strokeWidth={1} strokeDasharray="3 3" />
        <SvgLines x={646} y={316} lines={['4  Two telescopes (grey mirrors)', 'Each looks out along its own', 'line of sight.']} fill={TEXT_COLOR} size={10.5} bold />
      </g>
      {/* labels, left column */}
      <g>
        <line x1={296} y1={362} x2={140} y2={392} stroke={MUTED_COLOR} strokeWidth={1} strokeDasharray="3 3" />
        <SvgLines x={134} y={390} lines={['5  Focal plane (violet)', 'One shared camera for', 'both telescopes: about', 'a billion pixels.']} fill={FOCAL} size={10.5} bold anchor="end" />
      </g>

      {/* legend */}
      <SvgLines x={20} y={D_H - 8} lines={['Spinning and scanning (step 6) are not drawn. How each telescope’s light is folded to the focal plane is simplified: no page read here gives the path.']} fill={MUTED_COLOR} size={10} />
    </svg>
  )
}

// ---- Picture 1: how big is the yearly shift of a star 10 parsecs away? ----
const P1_W = 920
const P1_H = 600
const AXIS_X = 90
const AXIS_W = 740
const AXIS_Y = 200
const DIST_Y = 440
const LOG_MIN = -6 // 0.000001 arcsecond = 1 microarcsecond
const LOG_MAX = 1 // 10 arcseconds
const xOf = (arcsec: number) => AXIS_X + ((Math.log10(arcsec) - LOG_MIN) / (LOG_MAX - LOG_MIN)) * AXIS_W
const xOfDistance = (parsec: number) => xOf(parallaxArcsec(parsec))

const S_TICKS: { arcsec: number; label: string }[] = [
  { arcsec: 1e-6, label: '1 µas' },
  { arcsec: 1e-5, label: '10 µas' },
  { arcsec: 1e-4, label: '100 µas' },
  { arcsec: 1e-3, label: '1 mas' },
  { arcsec: 1e-2, label: '10 mas' },
  { arcsec: 1e-1, label: '100 mas' },
  { arcsec: 1, label: '1″' },
  { arcsec: 10, label: '10″' },
]
const D_TICKS: { pc: number; label: string }[] = [
  { pc: 0.1, label: '0.1' },
  { pc: 1, label: '1' },
  { pc: 10, label: '10' },
  { pc: 100, label: '100' },
  { pc: 1_000, label: '1,000' },
  { pc: 10_000, label: '10,000' },
  { pc: 100_000, label: '100,000' },
  { pc: 1_000_000, label: '1 million' },
]

export function PictureShift({ guessId }: { guessId: ShiftChoiceId | null }) {
  const n = gaiaNumbers()
  const guess = guessId === null ? null : shiftGuessArcsec(guessId)
  const guessLabel = guessId === null ? '' : lowerFirst(SHIFT_CHOICES.find((c) => c.id === guessId)!.label)
  const guessX = guess === null ? 0 : xOf(guess)
  const boxW = 290
  const boxX = Math.min(Math.max(guessX - boxW / 2, 20), P1_W - boxW - 20)
  const starX = xOf(n.shiftArcsec)
  const proxX = xOf(n.proximaShiftArcsec)
  return (
    <svg viewBox={`0 0 ${P1_W} ${P1_H}`} width="100%" style={svgStyle} role="img" aria-label="Picture 1: the yearly shift of a star on a scale from 1 microarcsecond to 10 arcseconds, with the matching distance in parsecs on a scale below, the real shift of a star 10 parsecs away, the nearest star Proxima Centauri for comparison, and the learner's guess">
      <SvgLines x={20} y={24} lines={['Picture 1. How big is a star’s yearly shift, and how far away is that star?']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={42} lines={['Shift, in arcseconds (″). Each step to the right is ten times bigger. Equal distances on this scale are equal multiples (a log scale).']} fill={MUTED_COLOR} size={10} />

      {/* the shift axis */}
      <line x1={AXIS_X} y1={AXIS_Y} x2={AXIS_X + AXIS_W} y2={AXIS_Y} stroke={MUTED_COLOR} strokeWidth={2} />
      {S_TICKS.map((t) => (
        <g key={t.label}>
          <line x1={xOf(t.arcsec)} y1={AXIS_Y - 6} x2={xOf(t.arcsec)} y2={AXIS_Y + 6} stroke={MUTED_COLOR} />
          <SvgLines x={xOf(t.arcsec)} y={AXIS_Y + 22} lines={[t.label]} fill={MUTED_COLOR} size={10} anchor="middle" />
        </g>
      ))}
      <SvgLines x={AXIS_X} y={AXIS_Y + 40} lines={['Yearly shift against the far-away stars. Bigger is to the right.']} fill={MUTED_COLOR} size={10} bold />

      {/* Proxima Centauri (grey reference): a diamond on both axes, joined by a dashed line */}
      <line x1={proxX} y1={AXIS_Y + 50} x2={proxX} y2={DIST_Y - 9} stroke={MUTED_COLOR} strokeWidth={1.5} strokeDasharray="3 3" />
      <Diamond x={proxX} y={AXIS_Y} fill={MUTED_COLOR} />
      <SvgLines x={proxX + 8} y={AXIS_Y + 74} lines={['Proxima Centauri,', 'the nearest star:', `${Number(n.proximaParsec.toPrecision(3))} parsecs (4.24 ly),`, `shift ${shortShiftText(n.proximaShiftArcsec)}`, '(calculated here)']} fill={TEXT_COLOR} size={10} bold />

      {/* the star asked about: a diamond on the shift axis, a dashed line straight down to the distance axis */}
      <line x1={starX} y1={AXIS_Y + 50} x2={starX} y2={DIST_Y - 9} stroke={CYAN} strokeWidth={1.5} strokeDasharray="3 3" />
      <Diamond x={starX} y={AXIS_Y} fill={CYAN} />
      <SvgLines x={starX - 8} y={AXIS_Y + 128} lines={[`A star ${GUESS_STAR_PARSEC} parsecs away`, `(${Number(n.guessStarLightYears.toPrecision(3))} light-years):`, `shift ${shortShiftText(n.shiftArcsec)}`, '(calculated here)']} fill={CYAN} size={10} bold anchor="end" />

      {/* the matching distance axis */}
      <line x1={AXIS_X} y1={DIST_Y} x2={AXIS_X + AXIS_W} y2={DIST_Y} stroke={MUTED_COLOR} strokeWidth={2} />
      {D_TICKS.map((t) => (
        <g key={t.label}>
          <line x1={xOfDistance(t.pc)} y1={DIST_Y - 6} x2={xOfDistance(t.pc)} y2={DIST_Y + 6} stroke={MUTED_COLOR} />
          <SvgLines x={xOfDistance(t.pc)} y={DIST_Y + 22} lines={[t.label]} fill={MUTED_COLOR} size={10} anchor="middle" />
        </g>
      ))}
      <SvgLines x={AXIS_X} y={DIST_Y + 42} lines={['Distance of the star, in parsecs (1 parsec is 3.26 light-years). Farther is to the left.']} fill={MUTED_COLOR} size={10} bold />
      <SvgLines x={AXIS_X} y={DIST_Y - 44} lines={['The distance that gives each shift', '(this page’s own sum, see below).']} fill={MUTED_COLOR} size={10} bold />
      <Diamond x={proxX} y={DIST_Y} fill={MUTED_COLOR} />
      <Diamond x={starX} y={DIST_Y} fill={CYAN} />

      {/* the learner's guess, above the axis, drawn after the real marks */}
      {guess !== null && (
        <g>
          <line x1={guessX} y1={AXIS_Y - 60} x2={guessX} y2={AXIS_Y - 12} stroke={YOURS_COLOR} strokeWidth={4} />
          <polygon points={`${guessX - 11},${AXIS_Y - 22} ${guessX + 11},${AXIS_Y - 22} ${guessX},${AXIS_Y - 4}`} fill={YOURS_COLOR} />
          <line x1={guessX} y1={AXIS_Y - 60} x2={guessX} y2={AXIS_Y - 78} stroke={YOURS_COLOR} strokeWidth={2} />
          <rect x={boxX} y={AXIS_Y - 126} width={boxW} height={48} rx={4} fill="#0b1020" stroke={YOURS_COLOR} strokeWidth={2.5} />
          <SvgLines x={boxX + boxW / 2} y={AXIS_Y - 108} lines={['YOUR GUESS (Prediction 1):', `${guessLabel} for a star ${GUESS_STAR_PARSEC} parsecs away`]} fill={YOURS_COLOR} size={11} bold anchor="middle" />
        </g>
      )}

      {/* legend */}
      <Diamond x={34} y={P1_H - 26} fill={CYAN} />
      <SvgLines x={50} y={P1_H - 22} lines={['The real value for the star you guessed about']} fill={TEXT_COLOR} size={10} />
      <Diamond x={340} y={P1_H - 26} fill={MUTED_COLOR} />
      <SvgLines x={356} y={P1_H - 22} lines={['A reference, for scale']} fill={TEXT_COLOR} size={10} />
      <polygon points={`${510 - 8},${P1_H - 34} ${510 + 8},${P1_H - 34} ${510},${P1_H - 18}`} fill={YOURS_COLOR} />
      <SvgLines x={526} y={P1_H - 22} lines={['Your guess (a marker only: it has no size of its own)']} fill={TEXT_COLOR} size={10} />
    </svg>
  )
}

// ---- The caption ("How to read Picture 1"), Claude's DRAFT of 2026-12-22 ----
export function pictureShiftCaption(): ReactNode {
  const n = gaiaNumbers()
  const moonArcsec = degreesToArcsec(0.5)
  const lookFor: LookFor[] = [
    {
      look: 'the cyan diamond on the upper scale, and which number it sits beside.',
      means: `a star ${GUESS_STAR_PARSEC} parsecs away (${Number(n.guessStarLightYears.toPrecision(3))} light-years) shifts by ${shiftText(n.shiftArcsec)} over a year, which is ${Number(n.shiftMilliArcsec.toPrecision(3))} milliarcseconds. A full Moon is about ${moonArcsec.toLocaleString('en-US')} arcseconds wide, so this shift is about ${Math.round(moonArcsec / n.shiftArcsec).toLocaleString('en-US')} times smaller than the Moon’s width.`,
      matters: 'it is the number your first guess is about. A shift this small is far too small to see by eye, which is why a telescope built for the job is needed.',
    },
    {
      look: 'the grey diamond for Proxima Centauri, and how it compares with the cyan one.',
      means: `Proxima Centauri is the nearest star, ${Number(n.proximaParsec.toPrecision(3))} parsecs away, and shifts by ${shiftText(n.proximaShiftArcsec)}. ESA says the same of the nearest stars: the shift is “less than one arcsecond”. The cyan star is about ${Math.round(GUESS_STAR_PARSEC / n.proximaParsec)} times farther away than Proxima and shifts about ${Math.round(n.proximaShiftArcsec / n.shiftArcsec)} times less.`,
      matters: 'even the nearest star, the biggest shift anywhere in the sky, is smaller than one arcsecond. Every other star shifts by less.',
    },
    {
      look: 'the two scales together: the same dashed line runs from a shift on the upper scale to a distance on the lower one.',
      means: 'a star ten times farther away has a shift ten times smaller, so the distance scale runs the other way from the shift scale: the farther you go to the left on the lower line, the smaller the shift on the upper line.',
      matters: 'the shift is the clue to the distance. If a telescope can measure the shift, the lower scale gives the distance. How small a shift a telescope can measure sets how far it can see.',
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
      intro="Two scales, one above the other, that line up exactly. The upper one is the size of a star’s yearly shift. The lower one is how far away the star is. Each step to the right on the upper scale is ten times a bigger shift. It is the same for every learner; your guess does not change it."
      bullets={[
        <>
          <strong>The upper line with numbers</strong> is the shift, in arcseconds. A degree is cut into 3,600 arcseconds (written ″), so one arcsecond is 1/3,600 of a degree. Because the shifts are so tiny, smaller units are needed: <strong>mas</strong> is a milliarcsecond, a thousandth of an arcsecond, and <strong>µas</strong> is a microarcsecond, a millionth of an arcsecond.
        </>,
        <>
          <strong>The lower line</strong> is the star’s distance in parsecs. ESA defines a parsec as the distance at which a star’s shift would be one arcsecond; it equals 3.26 light-years. A dashed line joins each mark to its place on the lower line.
        </>,
        <>
          <strong>The cyan diamonds</strong> are the star you guessed about, on both lines. <strong>The grey diamonds</strong> are Proxima Centauri, the nearest star, as a reference for scale.
        </>,
        <>
          <strong>The shift p</strong> is half of the full jump between the star’s two positions six months apart. The two views are on opposite sides of the Sun, so the jump between them is p on one side and p on the other, 2 × p in all. Drawing A in Part 2 shows this.
        </>,
        <>
          <strong>The white arrow and its YOUR GUESS box</strong> are your guess for Prediction 1. They sit above the upper scale, so that they never hide the real marks. The arrow only marks the place on the scale that you chose; it has no size of its own.
        </>,
      ]}
      worked={
        <>
          A star’s yearly shift in arcseconds is 1 divided by its distance in parsecs. This is this page’s own sum: no ESA page gives it as a formula, but it follows from ESA’s definition of the parsec above. For the star at {GUESS_STAR_PARSEC} parsecs: 1 ÷ {GUESS_STAR_PARSEC} = {n.shiftArcsec} arcsecond, or {Number(n.shiftMilliArcsec.toPrecision(3))} milliarcseconds. For Proxima Centauri: 4.24 light-years ÷ 3.26 = {Number(n.proximaParsec.toPrecision(3))} parsecs, and 1 ÷ {Number(n.proximaParsec.toPrecision(3))} = {Number(n.proximaShiftArcsec.toPrecision(2))} arcsecond.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Measured:</em> the star distances that ESA gives (Proxima Centauri at 4.24 light-years, from Gaia’s Data Release 4), and ESA’s definition of the parsec and its 3.26 light-years. <em>Calculated here:</em> every shift, from 1 ÷ distance in parsecs, and Proxima’s distance in parsecs; no official page reads out Proxima’s shift. The Moon’s width of about half a degree is common knowledge, not a figure from a page read. <em>Imagined:</em> the star at {GUESS_STAR_PARSEC} parsecs is a
          star chosen for the question, not a named one, plus your own white guess. These pages were read on 22 December 2026 through a tool that summarises pages.
        </>
      }
    />
  )
}


// ---- Picture 2: how far can a precision of 24 microarcseconds reach? ----
const P2_W = 920
const P2_H = 800
const A_Y = 220 // panel A: the distance axis, in light-years
const A_LOG_MIN = 0 // 1 light-year
const A_LOG_MAX = 8 // 100 million light-years
const xOfLy = (ly: number) => AXIS_X + ((Math.log10(ly) - A_LOG_MIN) / (A_LOG_MAX - A_LOG_MIN)) * AXIS_W
const LY_TICKS: { ly: number; label: string }[] = [
  { ly: 1, label: '1' },
  { ly: 10, label: '10' },
  { ly: 100, label: '100' },
  { ly: 1e3, label: '1,000' },
  { ly: 1e4, label: '10,000' },
  { ly: 1e5, label: '100,000' },
  { ly: 1e6, label: '1 million' },
  { ly: 1e7, label: '10 million' },
  { ly: 1e8, label: '100 million' },
]
const B_Y = 590 // panel B: the ruler of shifts, in microarcseconds
const B_LOG_MIN = -1 // 0.1 microarcsecond
const B_LOG_MAX = 6 // 1 arcsecond
const xOfMicro = (micro: number) => AXIS_X + ((Math.log10(micro) - B_LOG_MIN) / (B_LOG_MAX - B_LOG_MIN)) * AXIS_W
const M_TICKS: { micro: number; label: string }[] = [
  { micro: 0.1, label: '0.1 µas' },
  { micro: 1, label: '1 µas' },
  { micro: 10, label: '10 µas' },
  { micro: 100, label: '100 µas' },
  { micro: 1e3, label: '1 mas' },
  { micro: 1e4, label: '10 mas' },
  { micro: 1e5, label: '100 mas' },
  { micro: 1e6, label: '1″' },
]

export function PictureReach({ guessId }: { guessId: ReachChoiceId | null }) {
  const n = gaiaNumbers()
  const guess = guessId === null ? null : reachGuessLightYears(guessId)
  const guessLabel = guessId === null ? '' : lowerFirst(REACH_CHOICES.find((c) => c.id === guessId)!.label)
  const guessX = guess === null ? 0 : xOfLy(guess)
  const guessShift = guess === null ? null : shiftMicroArcsecAtLightYears(guess)
  const guessShiftX = guessShift === null ? 0 : xOfMicro(guessShift)
  const boxW = 290
  const boxX = Math.min(Math.max(guessX - boxW / 2, 20), P2_W - boxW - 20)
  const reachX = xOfLy(n.reachLightYears)
  const starLy = n.guessStarLightYears
  const proxLy = 4.24
  const errs = PREDICTED_PARALLAX_ERRORS_MICRO_ARCSEC
  const bandLo = errs[0].dr4
  const bandHi = errs[errs.length - 1].dr4
  const gaiaX = xOfMicro(FACTSHEET_PRECISION_MICRO_ARCSEC)
  const starShift = arcsecToMicro(n.shiftArcsec)
  const proxShift = arcsecToMicro(n.proximaShiftArcsec)
  const gBoxW = 300
  const gBoxX = Math.min(Math.max(guessShiftX - gBoxW / 2, 20), P2_W - gBoxW - 20)
  return (
    <svg viewBox={`0 0 ${P2_W} ${P2_H}`} width="100%" style={svgStyle} role="img" aria-label="Picture 2: how far away a star is whose shift equals Gaia's smallest measurable shift of 24 microarcseconds, on a distance scale in light-years, and below it, on a different scale, the ruler of shifts with Gaia's 24 microarcseconds, ESA's predicted errors and the shifts of two stars">
      <SvgLines x={20} y={24} lines={['Picture 2. How far away is a star whose shift is as small as Gaia’s smallest?']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={42} lines={['Panel A: distance, in light-years, on a log scale. Panel B, below it: a different scale, the size of a shift, in microarcseconds (µas), on a log scale.']} fill={MUTED_COLOR} size={10} />
      <SvgLines x={20} y={64} lines={['A. How far away is a star whose yearly shift is 24 microarcseconds?']} fill={TEXT_COLOR} size={11} bold />

      {/* panel A: the distance axis */}
      <line x1={AXIS_X} y1={A_Y} x2={AXIS_X + AXIS_W} y2={A_Y} stroke={MUTED_COLOR} strokeWidth={2} />
      {LY_TICKS.map((tk) => (
        <g key={tk.label}>
          <line x1={xOfLy(tk.ly)} y1={A_Y - 6} x2={xOfLy(tk.ly)} y2={A_Y + 6} stroke={MUTED_COLOR} />
          <SvgLines x={xOfLy(tk.ly)} y={A_Y + 22} lines={[tk.label]} fill={MUTED_COLOR} size={10} anchor="middle" />
        </g>
      ))}
      <SvgLines x={AXIS_X + AXIS_W} y={A_Y + 40} lines={['Distance of the star, in light-years. Farther is to the right.']} fill={MUTED_COLOR} size={10} bold anchor="end" />

      {/* the two stars from Picture 1, as grey references on this axis */}
      <line x1={xOfLy(proxLy)} y1={A_Y + 50} x2={xOfLy(proxLy)} y2={A_Y + 64} stroke={MUTED_COLOR} strokeWidth={1.5} strokeDasharray="3 3" />
      <Diamond x={xOfLy(proxLy)} y={A_Y} fill={MUTED_COLOR} />
      <SvgLines x={xOfLy(proxLy) - 6} y={A_Y + 78} lines={['Proxima Centauri', '4.24 light-years']} fill={TEXT_COLOR} size={10} bold anchor="end" />
      <line x1={xOfLy(starLy)} y1={A_Y + 50} x2={xOfLy(starLy)} y2={A_Y + 100} stroke={MUTED_COLOR} strokeWidth={1.5} strokeDasharray="3 3" />
      <Diamond x={xOfLy(starLy)} y={A_Y} fill={MUTED_COLOR} />
      <SvgLines x={xOfLy(starLy) + 6} y={A_Y + 114} lines={[`The star of Picture 1`, `${Number(starLy.toPrecision(3))} light-years`]} fill={TEXT_COLOR} size={10} bold />

      {/* the reach (cyan): the distance at which the shift equals 24 microarcseconds */}
      <line x1={reachX} y1={A_Y + 52} x2={reachX} y2={A_Y + 130} stroke={CYAN} strokeWidth={1.5} strokeDasharray="3 3" />
      <Diamond x={reachX} y={A_Y} fill={CYAN} />
      <SvgLines x={reachX - 8} y={A_Y + 120} lines={[`A star with a shift of ${n.factsheetErrorMicroArcsec} µas`, `is ${Math.round(n.reachParsec).toLocaleString('en-US')} parsecs away:`, `about ${(Math.round(n.reachLightYears / 1000) * 1000).toLocaleString('en-US')} light-years`, '(calculated here)']} fill={CYAN} size={10} bold anchor="end" />

      {/* the learner's guess, above axis A, drawn after the real marks */}
      {guess !== null && (
        <g>
          <line x1={guessX} y1={A_Y - 60} x2={guessX} y2={A_Y - 12} stroke={YOURS_COLOR} strokeWidth={4} />
          <polygon points={`${guessX - 11},${A_Y - 22} ${guessX + 11},${A_Y - 22} ${guessX},${A_Y - 4}`} fill={YOURS_COLOR} />
          <line x1={guessX} y1={A_Y - 60} x2={guessX} y2={A_Y - 78} stroke={YOURS_COLOR} strokeWidth={2} />
          <rect x={boxX} y={A_Y - 126} width={boxW} height={48} rx={4} fill="#0b1020" stroke={YOURS_COLOR} strokeWidth={2.5} />
          <SvgLines x={boxX + boxW / 2} y={A_Y - 108} lines={['YOUR GUESS (Prediction 2):', `${guessLabel} for a star with a 24 µas shift`]} fill={YOURS_COLOR} size={11} bold anchor="middle" />
        </g>
      )}

      {/* panel B, on its own scale */}
      <line x1={20} y1={B_Y - 190} x2={P2_W - 20} y2={B_Y - 190} stroke={MUTED_COLOR} strokeWidth={1} strokeDasharray="2 4" />
      <SvgLines x={20} y={B_Y - 170} lines={['B. How small a shift can Gaia measure, beside the shifts of some stars?']} fill={TEXT_COLOR} size={11} bold />
      <SvgLines x={20} y={B_Y - 154} lines={['A ruler of shifts: each step to the right is ten times bigger. µas is a microarcsecond (a millionth of an arcsecond), mas a milliarcsecond.']} fill={MUTED_COLOR} size={10} />
      <line x1={AXIS_X} y1={B_Y} x2={AXIS_X + AXIS_W} y2={B_Y} stroke={MUTED_COLOR} strokeWidth={2} />
      {M_TICKS.map((tk) => (
        <g key={tk.label}>
          <line x1={xOfMicro(tk.micro)} y1={B_Y - 6} x2={xOfMicro(tk.micro)} y2={B_Y + 6} stroke={MUTED_COLOR} />
          <SvgLines x={xOfMicro(tk.micro)} y={B_Y + 22} lines={[tk.label]} fill={MUTED_COLOR} size={10} anchor="middle" />
        </g>
      ))}
      {/* the learner's second mark, on panel B: the shift of a star at the distance guessed (white, below the ruler) */}
      {guessShift !== null && (
        <g>
          <line x1={guessShiftX} y1={B_Y + 98} x2={guessShiftX} y2={B_Y + 12} stroke={YOURS_COLOR} strokeWidth={3} />
          <polygon points={`${guessShiftX - 9},${B_Y + 22} ${guessShiftX + 9},${B_Y + 22} ${guessShiftX},${B_Y + 8}`} fill={YOURS_COLOR} />
          <rect x={gBoxX} y={B_Y + 98} width={gBoxW} height={52} rx={4} fill="#0b1020" stroke={YOURS_COLOR} strokeWidth={2.5} />
          <SvgLines x={gBoxX + gBoxW / 2} y={B_Y + 116} lines={['YOUR GUESS (Prediction 2), on this ruler:', `a star ${guessLabel.replace('about ', '')} away shifts`, `${Number(guessShift.toPrecision(3)).toLocaleString('en-US')} µas (calculated here)`]} fill={YOURS_COLOR} size={10.5} bold anchor="middle" />
        </g>
      )}

      {/* ESA's predicted errors: a grey-blue band on the ruler */}
      <rect x={xOfMicro(bandLo)} y={B_Y - 7} width={xOfMicro(bandHi) - xOfMicro(bandLo)} height={14} fill="#64748b" fillOpacity={0.55} stroke={MUTED_COLOR} strokeWidth={1} />
      <line x1={(xOfMicro(bandLo) + xOfMicro(bandHi)) / 2} y1={B_Y + 30} x2={(xOfMicro(bandLo) + xOfMicro(bandHi)) / 2} y2={B_Y + 56} stroke={MUTED_COLOR} strokeWidth={1} strokeDasharray="3 3" />
      <SvgLines x={(xOfMicro(bandLo) + xOfMicro(bandHi)) / 2} y={B_Y + 68} lines={[`ESA’s predicted errors for Release 4: ${bandLo} to ${bandHi} µas,`, 'from bright stars to the faintest (predictions made before the release, not measured values)']} fill={TEXT_COLOR} size={10} bold anchor="middle" />
      {/* Gaia's smallest: 24 µas (cyan) */}
      <line x1={gaiaX} y1={B_Y - 9} x2={gaiaX} y2={B_Y - 64} stroke={CYAN} strokeWidth={1.5} strokeDasharray="3 3" />
      <Diamond x={gaiaX} y={B_Y} fill={CYAN} />
      <SvgLines x={gaiaX - 8} y={B_Y - 86} lines={[`Gaia’s smallest: ${n.factsheetErrorMicroArcsec} µas`, '(ESA factsheet, faint stars);', 'the shift of a star at the reach']} fill={CYAN} size={10} bold anchor="end" />
      {/* the two stars of Picture 1 (grey) */}
      <line x1={xOfMicro(starShift)} y1={B_Y - 9} x2={xOfMicro(starShift)} y2={B_Y - 40} stroke={MUTED_COLOR} strokeWidth={1.5} strokeDasharray="3 3" />
      <Diamond x={xOfMicro(starShift)} y={B_Y} fill={MUTED_COLOR} />
      <SvgLines x={xOfMicro(starShift) - 8} y={B_Y - 58} lines={['The star of Picture 1:', `${Math.round(starShift).toLocaleString('en-US')} µas (calculated here)`]} fill={TEXT_COLOR} size={10} bold anchor="end" />
      <line x1={xOfMicro(proxShift)} y1={B_Y - 9} x2={xOfMicro(proxShift)} y2={B_Y - 96} stroke={MUTED_COLOR} strokeWidth={1.5} strokeDasharray="3 3" />
      <Diamond x={xOfMicro(proxShift)} y={B_Y} fill={MUTED_COLOR} />
      <SvgLines x={xOfMicro(proxShift) - 8} y={B_Y - 114} lines={['Proxima Centauri:', `${Math.round(proxShift).toLocaleString('en-US')} µas (calculated here)`]} fill={TEXT_COLOR} size={10} bold anchor="end" />

      {/* legend */}
      <Diamond x={34} y={P2_H - 26} fill={CYAN} />
      <SvgLines x={50} y={P2_H - 22} lines={['The real value, or Gaia’s own figure']} fill={TEXT_COLOR} size={10} />
      <Diamond x={310} y={P2_H - 26} fill={MUTED_COLOR} />
      <SvgLines x={326} y={P2_H - 22} lines={['A reference, for scale']} fill={TEXT_COLOR} size={10} />
      <polygon points={`${480 - 8},${P2_H - 34} ${480 + 8},${P2_H - 34} ${480},${P2_H - 18}`} fill={YOURS_COLOR} />
      <SvgLines x={496} y={P2_H - 22} lines={['Your guess (a marker only: it has no size of its own)']} fill={TEXT_COLOR} size={10} />
    </svg>
  )
}

// ---- The caption ("How to read Picture 2"), Claude's DRAFT of 2026-12-22 ----
export function pictureReachCaption(): ReactNode {
  const n = gaiaNumbers()
  const reachRounded = (Math.round(n.reachLightYears / 1000) * 1000).toLocaleString('en-US')
  const errs = PREDICTED_PARALLAX_ERRORS_MICRO_ARCSEC
  const lookFor: LookFor[] = [
    {
      look: 'the cyan diamond on the upper scale, and which number it sits beside.',
      means: `a star whose yearly shift is ${n.factsheetErrorMicroArcsec} microarcseconds is about ${Math.round(n.reachParsec).toLocaleString('en-US')} parsecs away, which is about ${reachRounded} light-years. That is ${Math.round(n.reachLightYears / n.guessStarLightYears).toLocaleString('en-US')} times farther than the star of Picture 1.`,
      matters: 'it is the number your second guess is about. It shows how far out the smallest shift Gaia can measure reaches: a precision this fine takes the method from the nearest stars to stars tens of thousands of light-years away.',
    },
    {
      look: 'the cyan diamond on the lower ruler, and the grey-blue band that it sits inside.',
      means: `Gaia’s smallest measurable shift, ${n.factsheetErrorMicroArcsec} µas, is the figure ESA’s factsheet gives for faint stars. ESA’s predictions of the error in Release 4 run from ${errs[0].dr4} µas for bright stars to ${errs[errs.length - 1].dr4} µas for the faintest. These are predictions made before the release, not measured values.`,
      matters: 'the precision is not one number for every star. Fainter stars have bigger errors, so the distance Gaia can measure depends on how bright the star is.',
    },
    {
      look: 'the grey diamonds for Proxima Centauri and the star of Picture 1, far to the right of the band.',
      means: `Proxima’s shift (${Math.round(arcsecToMicro(n.proximaShiftArcsec)).toLocaleString('en-US')} µas) and the Picture 1 star’s (${Math.round(arcsecToMicro(n.shiftArcsec)).toLocaleString('en-US')} µas) are thousands of times bigger than Gaia’s smallest.`,
      matters: 'for nearby stars the shift is huge compared with the error, so their distances are very certain. The comparison only becomes tight for far stars, and that is where the question of how far Gaia can reach comes from.',
    },
    {
      look: 'your white arrow above the upper scale, and the white arrow and box below the lower ruler.',
      means: 'the upper arrow is the distance you guessed, on the same scale as the real number. The lower arrow shows how big the shift would be for a star at that distance. Both are markers only: they have no size of their own.',
      matters: 'if your guess is far from the cyan diamond, the lower arrow sits far from Gaia’s 24 µas, and you can see by how many steps of ten. The tutor goes through it with you.',
    },
  ]
  return (
    <CaptionBlock
      title="Picture 2"
      intro="Two panels, each with its own scale. Panel A, at the top, is a distance in light-years: how far away a star is. Panel B, below it, is a ruler of shifts: how big a star’s yearly shift is, in microarcseconds. They are different scales, so a mark on one is not at the same place as the same star on the other. Each step to the right is ten times more. The picture is the same for every learner; your guess does not change it."
      bullets={[
        <>
          <strong>Panel A’s line</strong> is the star’s distance in light-years, from 1 to 100 million. The cyan diamond is the distance at which a star’s shift would be {n.factsheetErrorMicroArcsec} microarcseconds. <strong>The grey diamonds</strong> are the two stars from Picture 1, as a reference for scale.
        </>,
        <>
          <strong>Panel B’s ruler</strong> is the size of a shift, from 0.1 microarcsecond to 1 arcsecond. <strong>The cyan diamond</strong> is Gaia’s smallest, {n.factsheetErrorMicroArcsec} µas (ESA factsheet). <strong>The grey-blue band</strong> is ESA’s range of predicted errors for Release 4, {errs[0].dr4} to {errs[errs.length - 1].dr4} µas, from bright stars to the faintest. <strong>The grey diamonds</strong> are the shifts of Proxima Centauri and the star of Picture 1.
        </>,
        <>
          <strong>The white arrows and their YOUR GUESS boxes</strong> are your guess for Prediction 2. The upper one marks the distance you chose. The lower one is the shift a star at that distance would have, worked out here, so that a different guess gives a different mark on both panels. They are only markers: they have no size of their own.
        </>,
        <>
          <strong>Units.</strong> A microarcsecond (µas) is a millionth of an arcsecond, and a milliarcsecond (mas) a thousandth. ESA compares Gaia’s precision with the width of a human hair seen from 1,000 kilometres away.
        </>,
      ]}
      worked={
        <>
          A star’s distance in parsecs is 1,000,000 divided by its shift in microarcseconds. This is this page’s own sum, from the formula of Picture 1 turned round. For {n.factsheetErrorMicroArcsec} µas: 1,000,000 ÷ {n.factsheetErrorMicroArcsec} = {Math.round(n.reachParsec).toLocaleString('en-US')} parsecs. Then {Math.round(n.reachParsec).toLocaleString('en-US')} × 3.26 = {Math.round(n.reachLightYears).toLocaleString('en-US')} light-years, which this page rounds to about {reachRounded}. At that distance the shift is exactly as small as the smallest Gaia can measure.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Stated by ESA:</em> the {n.factsheetErrorMicroArcsec} µas (the Gaia factsheet, “for objects 4000 times fainter than the naked eye limit”), the human-hair comparison and the predicted errors for Release 4 (ESA’s science-performance table, last updated in 2022, so predictions and not measured values). <em>Calculated here:</em> the distance for a given shift, and the shift for a given distance. <em>Imagined:</em> nothing, except your own white guess and the star it implies. These pages were read on 22 December 2026 through a tool that summarises pages.
        </>
      }
    />
  )
}
