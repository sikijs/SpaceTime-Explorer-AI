import type { ReactNode } from 'react'
import {
  ANGLE_CHOICES,
  angleGuessDeg,
  coneCheckDeg,
  FOCAL_LENGTH_M,
  shellById,
  type AngleChoiceId,
  BAND_KEV,
  CLUSTER_GAS_K,
  CLUSTER_RANGE_K,
  CORONA_K,
  ENERGY_CHOICES,
  energyGuessKeV,
  chandraNumbers,
  visibleLightEnergyKeV,
  type EnergyChoiceId,
} from '../physics/chandraChapter'
import { CaptionBlock } from './BlackHoleGrowthPictures'
import type { LookFor } from './WideBinariesExperiment'

// Our Eyes in Space, Chapter 2 (Chandra): Picture 1 ("How much energy does a typical X-ray photon from hot gas carry?") and its caption.
// Spec: docs/experiments/our-eyes-in-space/chapter-02-chandra.md. The caption wording is Claude's DRAFT of 2026-12-21, for the owner's approval (CLAUDE.md §28.1).
// Every number drawn or written here is read from the physics module (CLAUDE.md §9); this file only draws it. Colours: cyan is calculated here, grey is a reference for scale, and white is always the learner's
// guess (CLAUDE.md §14). The real marks sit below the axis and the guess above it, so that a guess close to the real value cannot hide it. The guess is only a marker: it has no size or position of its own.
// Deliberate change from the specification: the axis runs from 0.001 keV (not 0.01) so that visible light, at 0.00225 keV, can be drawn for scale.

export const TEXT_COLOR = '#e2e8f0'
export const MUTED_COLOR = '#94a3b8'
export const CYAN = '#22d3ee'
const YOURS_COLOR = '#ffffff'

export const svgStyle = {
  display: 'block',
  maxWidth: '100%',
  height: 'auto',
  border: '1px solid var(--border-color, #ccc)',
  borderRadius: '8px',
  overflow: 'hidden',
  backgroundColor: '#0b1020',
} as const

export function SvgLines({ x, y, lines, fill, size = 10, bold = false, anchor = 'start' }: { x: number; y: number; lines: string[]; fill: string; size?: number; bold?: boolean; anchor?: 'start' | 'middle' | 'end' }) {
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

/** An energy in keV, with as few digits as read well: 4.3087 becomes "4.31 keV", 0.1723 "0.172 keV", 0.002254 "0.00225 keV". */
export function keVText(keV: number): string {
  if (keV >= 10) return `${Number(keV.toPrecision(3))} keV`
  if (keV >= 1) return `${keV.toFixed(2)} keV`
  if (keV >= 0.1) return `${keV.toFixed(3)} keV`
  return `${Number(keV.toPrecision(3))} keV`
}

/** The label with only its first letter lower-cased, so that units keep their capitals: "About 3 keV" becomes "about 3 keV". */
export const lowerFirst = (label: string) => label.charAt(0).toLowerCase() + label.slice(1)

/** A temperature in millions of kelvin: 50e6 becomes "50 million". */
export const millionsText = (kelvin: number) => `${Number((kelvin / 1e6).toPrecision(3))} million`

// ---- Picture 1: how much energy does a photon from hot gas carry? ----
const P1_W = 920
const P1_H = 500
const AXIS_X = 90
const AXIS_W = 740
const AXIS_Y = 210
const LOG_MIN = -3 // 0.001 keV
const LOG_MAX = 3 // 1,000 keV
const xOf = (keV: number) => AXIS_X + ((Math.log10(keV) - LOG_MIN) / (LOG_MAX - LOG_MIN)) * AXIS_W

const TICKS: { keV: number; label: string }[] = [
  { keV: 0.001, label: '0.001' },
  { keV: 0.01, label: '0.01' },
  { keV: 0.1, label: '0.1' },
  { keV: 1, label: '1' },
  { keV: 10, label: '10' },
  { keV: 100, label: '100' },
  { keV: 1000, label: '1,000' },
]

export function Diamond({ x, y, fill }: { x: number; y: number; fill: string }) {
  return <polygon points={`${x},${y - 9} ${x + 9},${y} ${x},${y + 9} ${x - 9},${y}`} fill={fill} stroke="#0b1020" strokeWidth={2} />
}

export function PictureEnergy({ guessId }: { guessId: EnergyChoiceId | null }) {
  const n = chandraNumbers()
  const guess = guessId === null ? null : energyGuessKeV(guessId)
  const guessLabel = guessId === null ? '' : lowerFirst(ENERGY_CHOICES.find((c) => c.id === guessId)!.label)
  const guessX = guess === null ? 0 : xOf(guess)
  const boxW = 250
  const boxX = Math.min(Math.max(guessX - boxW / 2, 20), P1_W - boxW - 20)
  const visible = visibleLightEnergyKeV()
  return (
    <svg viewBox={`0 0 ${P1_W} ${P1_H}`} width="100%" style={svgStyle} role="img" aria-label="Picture 1: the energy of a typical X-ray photon from gas at 50 million degrees, in keV, on a scale from 0.001 to 1,000 keV, with visible light and the Sun's corona for comparison">
      <SvgLines x={20} y={24} lines={['Picture 1. How much energy does a typical X-ray photon from gas at 50 million degrees carry?']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={42} lines={['Energy of one photon, in keV. Each step to the right is ten times more. Equal distances on this scale are equal multiples (a log scale).']} fill={MUTED_COLOR} size={10} />

      {/* the axis */}
      <line x1={AXIS_X} y1={AXIS_Y} x2={AXIS_X + AXIS_W} y2={AXIS_Y} stroke={MUTED_COLOR} strokeWidth={2} />
      {TICKS.map((t) => (
        <g key={t.keV}>
          <line x1={xOf(t.keV)} y1={AXIS_Y - 6} x2={xOf(t.keV)} y2={AXIS_Y + 6} stroke={MUTED_COLOR} />
          <SvgLines x={xOf(t.keV)} y={AXIS_Y + 22} lines={[t.label]} fill={MUTED_COLOR} size={10} anchor="middle" />
        </g>
      ))}
      {/* the axis title sits between the first two dashed lines, so that no line crosses it */}
      <SvgLines x={xOf(0.01) - 14} y={AXIS_Y + 40} lines={['Photon energy, in keV']} fill={MUTED_COLOR} size={10} bold />

      {/* references for scale (grey): visible light, and the Sun's corona */}
      <Diamond x={xOf(visible)} y={AXIS_Y} fill={MUTED_COLOR} />
      <line x1={xOf(visible)} y1={AXIS_Y + 9} x2={xOf(visible)} y2={AXIS_Y + 60} stroke={MUTED_COLOR} strokeWidth={1.5} strokeDasharray="3 3" />
      <SvgLines x={xOf(visible) - 4} y={AXIS_Y + 74} lines={['Green visible light (550 nm):', `${keVText(visible)} (2.25 eV)`, 'for scale; calculated here']} fill={TEXT_COLOR} size={10} bold />
      <Diamond x={xOf(n.coronaEnergyKeV)} y={AXIS_Y} fill={MUTED_COLOR} />
      <line x1={xOf(n.coronaEnergyKeV)} y1={AXIS_Y + 9} x2={xOf(n.coronaEnergyKeV)} y2={AXIS_Y + 110} stroke={MUTED_COLOR} strokeWidth={1.5} strokeDasharray="3 3" />
      <SvgLines x={xOf(n.coronaEnergyKeV) - 8} y={AXIS_Y + 124} lines={[`The Sun’s corona, ${millionsText(CORONA_K)} degrees:`, `${keVText(n.coronaEnergyKeV)} (calculated here)`]} fill={TEXT_COLOR} size={10} bold anchor="end" />

      {/* the cluster gas: the 30 to 100 million range (a band) and the 50 million case (a diamond), both cyan = calculated here */}
      <rect x={xOf(n.clusterEnergyLowKeV)} y={AXIS_Y - 6} width={xOf(n.clusterEnergyHighKeV) - xOf(n.clusterEnergyLowKeV)} height={12} fill={CYAN} fillOpacity={0.3} stroke={CYAN} strokeWidth={1.5} />
      <line x1={xOf(n.clusterEnergyLowKeV)} y1={AXIS_Y + 7} x2={xOf(n.clusterEnergyLowKeV)} y2={AXIS_Y + 180} stroke={CYAN} strokeWidth={1} strokeDasharray="3 3" />
      <SvgLines x={xOf(n.clusterEnergyLowKeV) + 8} y={AXIS_Y + 194} lines={[`Cluster gas, ${CLUSTER_RANGE_K.min / 1e6} to ${CLUSTER_RANGE_K.max / 1e6} million degrees:`, `${keVText(n.clusterEnergyLowKeV)} to ${keVText(n.clusterEnergyHighKeV)} (calculated here)`]} fill={CYAN} size={10} bold />
      <line x1={xOf(n.clusterEnergyKeV)} y1={AXIS_Y + 9} x2={xOf(n.clusterEnergyKeV)} y2={AXIS_Y + 60} stroke={CYAN} strokeWidth={1.5} strokeDasharray="3 3" />
      <Diamond x={xOf(n.clusterEnergyKeV)} y={AXIS_Y} fill={CYAN} />
      <SvgLines x={xOf(n.clusterEnergyKeV) + 8} y={AXIS_Y + 74} lines={[`Gas at ${millionsText(CLUSTER_GAS_K)} degrees:`, `${keVText(n.clusterEnergyKeV)} (calculated here)`]} fill={CYAN} size={10} bold />

      {/* the learner's guess, above the axis, drawn after the real marks */}
      {guess !== null && (
        <g>
          <line x1={guessX} y1={AXIS_Y - 60} x2={guessX} y2={AXIS_Y - 12} stroke={YOURS_COLOR} strokeWidth={4} />
          <polygon points={`${guessX - 11},${AXIS_Y - 22} ${guessX + 11},${AXIS_Y - 22} ${guessX},${AXIS_Y - 4}`} fill={YOURS_COLOR} />
          <line x1={guessX} y1={AXIS_Y - 60} x2={guessX} y2={AXIS_Y - 78} stroke={YOURS_COLOR} strokeWidth={2} />
          <rect x={boxX} y={AXIS_Y - 126} width={boxW} height={48} rx={4} fill="#0b1020" stroke={YOURS_COLOR} strokeWidth={2.5} />
          <SvgLines x={boxX + boxW / 2} y={AXIS_Y - 108} lines={['YOUR GUESS (Prediction 1):', `${guessLabel} per photon`]} fill={YOURS_COLOR} size={11} bold anchor="middle" />
        </g>
      )}

      {/* legend */}
      <Diamond x={34} y={P1_H - 26} fill={CYAN} />
      <SvgLines x={50} y={P1_H - 22} lines={['Calculated here (E ≈ kT)']} fill={TEXT_COLOR} size={10} />
      <Diamond x={220} y={P1_H - 26} fill={MUTED_COLOR} />
      <SvgLines x={236} y={P1_H - 22} lines={['A reference, for scale']} fill={TEXT_COLOR} size={10} />
      <polygon points={`${384 - 8},${P1_H - 34} ${384 + 8},${P1_H - 34} ${384},${P1_H - 18}`} fill={YOURS_COLOR} />
      <SvgLines x={400} y={P1_H - 22} lines={['Your guess (a marker only: it has no size of its own)']} fill={TEXT_COLOR} size={10} />
    </svg>
  )
}

// ---- The caption ("How to read Picture 1"), Claude's DRAFT of 2026-12-21 ----
export function pictureEnergyCaption(): ReactNode {
  const n = chandraNumbers()
  const visible = visibleLightEnergyKeV()
  const timesVisible = n.clusterEnergyKeV / visible
  const withCommas = (x: number) => Math.round(x).toLocaleString('en-US')
  const lookFor: LookFor[] = [
    {
      look: 'the cyan diamond at about 4, inside the cyan band.',
      means: `the rule E ≈ kT gives ${keVText(n.clusterEnergyKeV)} for gas at ${millionsText(CLUSTER_GAS_K)} degrees. The band is the whole range the Chandra X-ray Center gives for cluster gas, ${CLUSTER_RANGE_K.min / 1e6} to ${CLUSTER_RANGE_K.max / 1e6} million degrees, which gives ${keVText(n.clusterEnergyLowKeV)} to ${keVText(n.clusterEnergyHighKeV)}.`,
      matters: 'it is the number your first guess is about. A typical X-ray photon from this gas is a single light particle with thousands of electron-volts, which is why a telescope for it has to be built differently from one for visible light.',
    },
    {
      look: 'the two grey diamonds, one at the far left and one near 0.2.',
      means: `green visible light carries ${keVText(visible)} per photon, and gas at ${millionsText(CORONA_K)} degrees (the Sun’s corona) gives ${keVText(n.coronaEnergyKeV)}. The cluster gas’s ${keVText(n.clusterEnergyKeV)} is about ${withCommas(timesVisible)} times a photon of green light.`,
      matters: 'every step up the picture is a hotter source. This is the ladder the chapter is about: the hotter the gas, the more energy each particle of light carries.',
    },
    {
      look: 'your white arrow above the axis, and how far it sits from the cyan diamond.',
      means: 'where your guess falls on the same scale as the real number. It is only a marker: it has no size of its own.',
      matters: 'it lets you compare your guess with the calculated number at a glance. The tutor goes through it with you.',
    },
  ]
  return (
    <CaptionBlock
      title="Picture 1"
      intro="A single scale for the energy of one photon, a single particle of light, from 0.001 keV to 1,000 keV. Each step to the right is ten times more, so one scale can hold the faint energy of visible light and the large energy of an X-ray together. It is the same for every learner; your guess does not change it."
      bullets={[
        <>
          <strong>The line with numbers</strong> is the scale. A keV is a thousand electron-volts; an electron-volt (eV) is the energy an electron gains moving across a 1-volt battery. 1 keV is 1,000 eV, and 10 keV is 10,000 eV.
        </>,
        <>
          <strong>The cyan diamond</strong> is the typical photon energy for gas at {millionsText(CLUSTER_GAS_K)} degrees. <strong>The cyan band</strong> is the same calculation for the whole range of {CLUSTER_RANGE_K.min / 1e6} to {CLUSTER_RANGE_K.max / 1e6} million degrees. <strong>The grey diamonds</strong> are for scale: green
          visible light, and the Sun’s corona. Dashed lines join each mark to its label.
        </>,
        <>
          <strong>The white arrow and its YOUR GUESS box</strong> are your guess for Prediction 1. They sit above the axis, so that they never hide the real marks. The arrow only marks the place on the scale that you chose; it has no size of its own.
        </>,
        <>
          <strong>Units.</strong> “keV” is a thousand electron-volts. “Million degrees” is the gas’s temperature; at millions of degrees, the difference between Celsius and kelvin is too small to matter.
        </>,
      ]}
      worked={
        <>
          The rule is E = kT, where k is 8.617 × 10⁻⁵ electron-volts for every kelvin (NIST) and T is the temperature. For gas at {millionsText(CLUSTER_GAS_K)} degrees: 8.617 × 10⁻⁵ × 50,000,000 = {withCommas(n.clusterEnergyKeV * 1000)} eV, which is {keVText(n.clusterEnergyKeV)}. It is a rule of thumb for one
          typical number, not a prediction of the whole spread of X-ray energies.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Measured, by the Chandra X-ray Center:</em> the gas temperatures, “about 50 million” and “30 to 100 million” degrees for cluster gas and “about 2 million” for the Sun’s corona, from the Center’s pages read on 21 December 2026 through a tool that summarises pages. <em>Calculated here:</em> every energy,
          by E ≈ kT with NIST’s exact constant; no official page states this link, so it is this page’s own rule of thumb. The photon energy of green light comes from the same conversion as Chapter 0 (hc ÷ wavelength). <em>Imagined:</em> nothing, except your own white guess. Chandra’s own energy range
          ({BAND_KEV.min} to {BAND_KEV.max} keV) is held back for the results, so that this picture shows only what the gas gives off. The Chandra X-ray Center says the Sun’s corona is “too close and bright for Chandra”, so it is drawn only for scale.
        </>
      }
    />
  )
}

// ---- Picture 2: at what angle do X-rays meet the outermost mirror? ----
// A log scale in degrees from 0.1 to 100, shallow to the left. Real marks below the axis: the outermost shell's angle (cyan, calculated here from its published width and the published focal length), a narrow cyan
// band for the cross-check (the published exit-cone angles divided by four, this page's own inference), and head-on, 90 degrees (grey, a reference). The learner's white arrow is above the axis, at the chosen angle.
// Every number is the module's (CLAUDE.md §9). Colours: cyan is calculated here, grey is a reference, white is the guess (CLAUDE.md §14).
const P2_W = 920
const P2_H = 480
const P2_AXIS_X = 90
const P2_AXIS_W = 740
const P2_AXIS_Y = 200
const P2_LOG_MIN = -1 // 0.1 degree
const P2_LOG_MAX = 2 // 100 degrees
const x2 = (deg: number) => P2_AXIS_X + ((Math.log10(deg) - P2_LOG_MIN) / (P2_LOG_MAX - P2_LOG_MIN)) * P2_AXIS_W
const P2_TICKS: { deg: number; label: string }[] = [
  { deg: 0.1, label: '0.1' },
  { deg: 1, label: '1' },
  { deg: 10, label: '10' },
  { deg: 100, label: '100' },
]

/** An angle in degrees with as few digits as read well: 0.8748 becomes "0.875 degree", 90 becomes "90 degrees". */
export function degreesText(deg: number): string {
  const text = deg >= 10 ? String(Number(deg.toPrecision(3))) : deg.toFixed(3).replace(/0+$/, '').replace(/\.$/, '')
  return `${text} degree${Number(text) === 1 ? '' : 's'}`
}

export function PictureAngle({ guessId }: { guessId: AngleChoiceId | null }) {
  const n = chandraNumbers()
  const outer = shellById(1)
  const [coneLow, coneHigh] = coneCheckDeg(1)
  const guess = guessId === null ? null : angleGuessDeg(guessId)
  const guessLabel = guessId === null ? '' : lowerFirst(ANGLE_CHOICES.find((c) => c.id === guessId)!.label)
  const guessX = guess === null ? 0 : x2(guess)
  const boxW = 270
  const boxX = Math.min(Math.max(guessX - boxW / 2, 20), P2_W - boxW - 20)
  const realX = x2(n.outerShellAngleDeg)
  const coneX0 = x2(coneLow)
  const coneX1 = x2(coneHigh)
  const headX = x2(90)
  return (
    <svg viewBox={`0 0 ${P2_W} ${P2_H}`} width="100%" style={svgStyle} role="img" aria-label="Picture 2: the angle at which X-rays meet Chandra's outermost mirror, in degrees from the surface, on a scale from 0.1 to 100 degrees, with a head-on beam at 90 degrees for comparison">
      <SvgLines x={20} y={24} lines={['Picture 2. At what angle do X-rays meet Chandra’s outermost mirror?']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={42} lines={['The angle between the X-ray and the mirror’s surface, in degrees. Each step to the right is ten times more (a log scale). A beam straight at the mirror is 90 degrees.']} fill={MUTED_COLOR} size={10} />

      {/* the axis */}
      <line x1={P2_AXIS_X} y1={P2_AXIS_Y} x2={P2_AXIS_X + P2_AXIS_W} y2={P2_AXIS_Y} stroke={MUTED_COLOR} strokeWidth={2} />
      {P2_TICKS.map((t) => (
        <g key={t.deg}>
          <line x1={x2(t.deg)} y1={P2_AXIS_Y - 6} x2={x2(t.deg)} y2={P2_AXIS_Y + 6} stroke={MUTED_COLOR} />
          <SvgLines x={x2(t.deg)} y={P2_AXIS_Y + 22} lines={[t.label]} fill={MUTED_COLOR} size={10} anchor="middle" />
        </g>
      ))}
      <SvgLines x={P2_AXIS_X} y={P2_AXIS_Y + 40} lines={['◀ glancing: a shallow angle']} fill={MUTED_COLOR} size={10} bold />
      <SvgLines x={P2_AXIS_X + P2_AXIS_W} y={P2_AXIS_Y + 40} lines={['head-on ▶']} fill={MUTED_COLOR} size={10} bold anchor="end" />
      <SvgLines x={x2(3)} y={P2_AXIS_Y + 40} lines={['degrees from the surface (log scale)']} fill={MUTED_COLOR} size={10} anchor="middle" />

      {/* the reference: head-on (grey) */}
      <line x1={headX} y1={P2_AXIS_Y + 9} x2={headX} y2={P2_AXIS_Y + 70} stroke={MUTED_COLOR} strokeWidth={1.5} strokeDasharray="3 3" />
      <Diamond x={headX} y={P2_AXIS_Y} fill={MUTED_COLOR} />
      <SvgLines x={headX - 8} y={P2_AXIS_Y + 84} lines={['Head-on: 90 degrees', '(a beam straight at the mirror)', 'for scale']} fill={TEXT_COLOR} size={10} bold anchor="end" />

      {/* the outermost shell: the band (the cross-check) and the diamond (the calculation), both cyan = calculated here */}
      <rect x={coneX0} y={P2_AXIS_Y - 6} width={Math.max(coneX1 - coneX0, 3)} height={12} fill={CYAN} fillOpacity={0.3} stroke={CYAN} strokeWidth={1.5} />
      <line x1={coneX0} y1={P2_AXIS_Y + 7} x2={coneX0} y2={P2_AXIS_Y + 150} stroke={CYAN} strokeWidth={1} strokeDasharray="3 3" />
      <SvgLines x={coneX0 - 8} y={P2_AXIS_Y + 164} lines={['Cross-check: the published exit-cone angles', `of this shell, divided by four: ${coneLow.toFixed(3)} to ${coneHigh.toFixed(3)} degrees`, '(calculated here from NASA’s numbers)']} fill={CYAN} size={10} bold anchor="end" />
      <line x1={realX} y1={P2_AXIS_Y + 9} x2={realX} y2={P2_AXIS_Y + 60} stroke={CYAN} strokeWidth={1.5} strokeDasharray="3 3" />
      <Diamond x={realX} y={P2_AXIS_Y} fill={CYAN} />
      <SvgLines x={realX + 8} y={P2_AXIS_Y + 74} lines={[`The outermost shell, ${outer.diameterM} m wide:`, `${degreesText(n.outerShellAngleDeg)} (calculated here)`, `about ${Math.round(n.headOnRatio)} times shallower than head-on`]} fill={CYAN} size={10} bold />

      {/* the learner's guess, above the axis, drawn after the real marks */}
      {guess !== null && (
        <g>
          <line x1={guessX} y1={P2_AXIS_Y - 60} x2={guessX} y2={P2_AXIS_Y - 12} stroke={YOURS_COLOR} strokeWidth={4} />
          <polygon points={`${guessX - 11},${P2_AXIS_Y - 22} ${guessX + 11},${P2_AXIS_Y - 22} ${guessX},${P2_AXIS_Y - 4}`} fill={YOURS_COLOR} />
          <line x1={guessX} y1={P2_AXIS_Y - 60} x2={guessX} y2={P2_AXIS_Y - 78} stroke={YOURS_COLOR} strokeWidth={2} />
          <rect x={boxX} y={P2_AXIS_Y - 126} width={boxW} height={48} rx={4} fill="#0b1020" stroke={YOURS_COLOR} strokeWidth={2.5} />
          <SvgLines x={boxX + boxW / 2} y={P2_AXIS_Y - 108} lines={['YOUR GUESS (Prediction 2):', `${guessLabel} from the surface`]} fill={YOURS_COLOR} size={11} bold anchor="middle" />
        </g>
      )}

      {/* legend */}
      <Diamond x={34} y={P2_H - 26} fill={CYAN} />
      <SvgLines x={50} y={P2_H - 22} lines={['Calculated here (angle ≈ r ÷ 4f)']} fill={TEXT_COLOR} size={10} />
      <Diamond x={250} y={P2_H - 26} fill={MUTED_COLOR} />
      <SvgLines x={266} y={P2_H - 22} lines={['A reference, for scale']} fill={TEXT_COLOR} size={10} />
      <polygon points={`${414 - 8},${P2_H - 34} ${414 + 8},${P2_H - 34} ${414},${P2_H - 18}`} fill={YOURS_COLOR} />
      <SvgLines x={430} y={P2_H - 22} lines={['Your guess (a marker only: it has no size of its own)']} fill={TEXT_COLOR} size={10} />
    </svg>
  )
}

// ---- The caption ("How to read Picture 2"), Claude's DRAFT of 2026-12-21 ----
export function pictureAngleCaption(): ReactNode {
  const n = chandraNumbers()
  const outer = shellById(1)
  const [coneLow, coneHigh] = coneCheckDeg(1)
  const radius = outer.diameterM / 2
  const radians = radius / (4 * FOCAL_LENGTH_M)
  const lookFor: LookFor[] = [
    {
      look: 'the cyan diamond just left of 1, and the narrow cyan band at its left edge.',
      means: `the outermost mirror, ${outer.diameterM} m wide with a focal length of ${FOCAL_LENGTH_M} m, meets the X-rays at ${degreesText(n.outerShellAngleDeg)}. The band is a cross-check: the guide’s published exit-cone angles for this shell, divided by four, give ${coneLow.toFixed(3)} to ${coneHigh.toFixed(3)} degrees. The two agree to within about 2 percent.`,
      matters: 'the angle is less than one degree, a very glancing blow. It is the number your second guess is about, and it is why the mirrors have to be shaped like barrels lying almost along the beam.',
    },
    {
      look: 'the grey diamond at the far right, at 90 degrees.',
      means: `a beam straight at a mirror meets it at 90 degrees. Chandra’s outermost mirror is hit at an angle about ${Math.round(n.headOnRatio)} times shallower than that.`,
      matters: 'at 90 degrees an X-ray goes straight into the mirror, as the Chandra X-ray Center says bullets go into a wall. The picture shows how far from head-on the real design sits.',
    },
    {
      look: 'your white arrow above the axis, and how far it sits from the cyan diamond.',
      means: 'where your guess falls on the same scale as the real number. It is only a marker: it has no size of its own.',
      matters: 'it lets you compare your guess with the calculated angle at a glance. The tutor goes through it with you.',
    },
  ]
  return (
    <CaptionBlock
      title="Picture 2"
      intro="A single scale of angles, in degrees, from 0.1 to 100. The angle is measured from the mirror’s surface, so a small angle is a glancing one and 90 degrees is a beam coming straight in. Each step to the right is ten times more, so one scale can hold a very small angle and a large one together. It is the same for every learner; your guess does not change it."
      bullets={[
        <>
          <strong>The line with numbers</strong> is the scale. 1 means one degree, 10 means ten degrees, and 100 is beyond a right angle, so only the left part up to 90 is used.
        </>,
        <>
          <strong>The cyan diamond</strong> is the angle worked out here for the outermost mirror shell. <strong>The cyan band</strong> is the cross-check from the published exit-cone angles. <strong>The grey diamond</strong> is a beam straight at the mirror, for scale. Dashed lines join each mark to
          its label.
        </>,
        <>
          <strong>The white arrow and its YOUR GUESS box</strong> are your guess for Prediction 2. They sit above the axis, so that they never hide the real marks. The arrow only marks the place on the scale that you chose; it has no size of its own.
        </>,
        <>
          <strong>Units.</strong> A degree is 1/360 of a full turn. “Radian” is another unit of angle: one radian is about 57.3 degrees. The rule below gives its answer in radians first.
        </>,
      ]}
      worked={
        <>
          The rule is angle ≈ r ÷ 4f, where r is the shell’s radius and f is the focal length. The outermost shell is {outer.diameterM} m wide, so r = {radius} m, and f = {FOCAL_LENGTH_M} m. So r ÷ 4f = {radius} ÷ {(4 * FOCAL_LENGTH_M).toFixed(2)} = {radians.toFixed(4)} radians, and times 57.3 degrees to the radian
          that is {degreesText(n.outerShellAngleDeg)}.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Stated, in NASA’s Chandra Proposers’ Observatory Guide (Table 4.1):</em> the shell’s width, {outer.diameterM} m, the focal length, {FOCAL_LENGTH_M} m, and the exit-cone angles of the hyperboloid, 3.42 and 3.50 degrees for this shell. <em>Calculated here:</em> the cyan diamond, by the usual rule for this kind
          of mirror (angle ≈ r ÷ 4f), which is an approximation; the guide does not give a grazing angle and no page states the rule. The cross-check divides the published cone angles by four, which is this page’s own inference. <em>Imagined:</em> nothing, except your own white guess. Chandra’s other shells
          are narrower and meet the X-rays at shallower angles; Part 2 shows them.
        </>
      }
    />
  )
}

