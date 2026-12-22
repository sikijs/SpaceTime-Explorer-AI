import type { ReactNode } from 'react'
import {
  AFTERGLOW_K,
  DETECTOR_CHOICES,
  detectorGuessK,
  ESA_AFTERGLOW_K,
  HFI_RANGE_MM,
  LFI_RANGE_MM,
  PERSON_K,
  peakWavelengthMm,
  planckExponent,
  planckNumbers,
  relativeGlowAtPeak,
  stageGlowRows,
  timesColderThanSky,
  SKY_CHOICES,
  skyGuessK,
  temperatureFromPeakMm,
  WATER_FREEZES_K,
  type DetectorChoiceId,
  type SkyChoiceId,
} from '../physics/planckChapter'
import { CaptionBlock } from './BlackHoleGrowthPictures'
import { CYAN, Diamond, lowerFirst, MUTED_COLOR, SvgLines, svgStyle, TEXT_COLOR } from './ChandraChapterPictures'
import type { LookFor } from './WideBinariesExperiment'

// Our Eyes in Space, Chapter 3 (Planck): the labelled drawing of the spacecraft (introduction) and Picture 1 ("How cold is the sky's afterglow?") with its caption.
// Spec: docs/experiments/our-eyes-in-space/chapter-03-planck.md. All wording is Claude's DRAFT of 2026-12-21, for the owner's approval (CLAUDE.md §28.1).
// Every number drawn or written here is read from the physics module (CLAUDE.md §9); this file only draws it. Colours: cyan is the real value for this page, grey is a reference for scale or a range that ESA states,
// and white is always the learner's guess (CLAUDE.md §14). The real marks sit below the axis and the guess above it, so that a guess close to the real value cannot hide it.

const YOURS_COLOR = '#ffffff'

/** A temperature in kelvin with as few digits as read well: 2.725 becomes "2.725 K", 3000 "3,000 K", 0.1 "0.1 K". */
export function kelvinText(kelvin: number): string {
  return `${Number(kelvin.toPrecision(4)).toLocaleString('en-US')} K`
}

/** A wavelength given in millimetres, in the unit that reads best: 1.0634 becomes "1.06 mm", 0.009347 becomes "9.35 µm". */
export function wavelengthText(mm: number): string {
  if (mm >= 0.1) return `${Number(mm.toPrecision(3))} mm`
  return `${Number((mm * 1000).toPrecision(3))} µm`
}

// ---- The labelled drawing of the spacecraft (drawn for this page; ESA's own picture has no printed labels) ----
const D_W = 920
const D_H = 580

export function PlanckDrawing() {
  const SUN = '#fde047'
  const PANEL = '#3b82f6'
  const PATH = '#fb923c'
  const HFI = '#a78bfa'
  const LFI = '#34d399'
  return (
    <svg viewBox={`0 0 ${D_W} ${D_H}`} width="100%" style={svgStyle} role="img" aria-label="A labelled side-view drawing of the Planck spacecraft, drawn for this page and not to scale: the solar panel and sunshield at the bottom facing the Sun, the service module above it, three V-groove shields above that, then the telescope with its baffle, two mirrors and the focal plane, and the wave guides that run from the focal plane down to the service module">
      <SvgLines x={20} y={24} lines={['Planck, drawn for this page. A side view, simplified and not to scale.']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={42} lines={['The numbers match the steps in “How Planck works” below. The Sun is at the bottom; the sky Planck looks at is at the top.']} fill={MUTED_COLOR} size={10} />

      {/* sunlight, from below */}
      {[210, 330, 450].map((x) => (
        <g key={x}>
          <line x1={x} y1={560} x2={x} y2={506} stroke={SUN} strokeWidth={3} />
          <polygon points={`${x - 7},${510} ${x + 7},${510} ${x},${496}`} fill={SUN} />
        </g>
      ))}
      <SvgLines x={330} y={574} lines={['Sunlight']} fill={SUN} size={10} bold anchor="middle" />

      {/* 1: the solar panel and sunshield */}
      <rect x={140} y={482} width={380} height={14} rx={2} fill={PANEL} stroke="#0b1020" strokeWidth={2} />
      {/* 2: the service module */}
      <rect x={185} y={404} width={290} height={76} rx={4} fill="#475569" stroke="#0b1020" strokeWidth={2} />
      <SvgLines x={330} y={448} lines={['Service module']} fill={TEXT_COLOR} size={11} bold anchor="middle" />
      {/* 3: three V-groove shields */}
      {[
        { y: 384, x1: 200, x2: 460 },
        { y: 364, x1: 212, x2: 448 },
        { y: 344, x1: 224, x2: 436 },
      ].map((s) => (
        <polygon key={s.y} points={`${s.x1},${s.y} ${s.x2},${s.y} ${s.x2 - 14},${s.y - 7} ${s.x1 + 14},${s.y - 7}`} fill="#cbd5e1" stroke="#0b1020" strokeWidth={1.5} />
      ))}
      {/* 7: wave guides, from the back of the focal plane down into the service module */}
      <line x1={318} y1={326} x2={318} y2={404} stroke="#e2e8f0" strokeWidth={2} strokeDasharray="4 3" />
      <line x1={342} y1={326} x2={342} y2={404} stroke="#e2e8f0" strokeWidth={2} strokeDasharray="4 3" />
      {/* 6: the focal plane, with HFI at the centre and LFI round it */}
      <rect x={262} y={290} width={136} height={36} rx={4} fill="#1e293b" stroke={MUTED_COLOR} strokeWidth={1.5} />
      <ellipse cx={330} cy={308} rx={50} ry={13} fill="none" stroke={LFI} strokeWidth={4} />
      <circle cx={330} cy={308} r={11} fill={HFI} stroke="#0b1020" strokeWidth={1.5} />
      {/* 5: the two mirrors */}
      <ellipse cx={330} cy={200} rx={92} ry={22} transform="rotate(-24 330 200)" fill="#94a3b8" stroke="#0b1020" strokeWidth={2} />
      <ellipse cx={478} cy={258} rx={44} ry={12} transform="rotate(32 478 258)" fill="#94a3b8" stroke="#0b1020" strokeWidth={2} />
      {/* 4: the baffle, a large open shield round the telescope */}
      <polygon points="214,342 446,342 548,300 566,150 540,92 150,64 126,140" fill="none" stroke={MUTED_COLOR} strokeWidth={2} strokeDasharray="8 5" />
      {/* the light's path: sky, primary mirror, secondary mirror, focal plane */}
      <path d="M 600 78 L 372 176 L 462 250 L 352 300" fill="none" stroke={PATH} strokeWidth={2.5} />
      <polygon points="372,176 388,172 381,186" fill={PATH} />
      <polygon points="462,250 452,238 446,250" fill={PATH} />
      <polygon points="352,300 366,298 358,312" fill={PATH} />
      <SvgLines x={606} y={74} lines={['Light from the sky']} fill={PATH} size={10} bold />

      {/* labels, right column */}
      <g>
        <line x1={520} y1={489} x2={588} y2={489} stroke={MUTED_COLOR} strokeWidth={1} strokeDasharray="3 3" />
        <SvgLines x={594} y={484} lines={['1  Solar panel and sunshield', 'It always faces the Sun and shadows the rest.']} fill={PANEL} size={10.5} bold />
        <line x1={475} y1={440} x2={588} y2={440} stroke={MUTED_COLOR} strokeWidth={1} strokeDasharray="3 3" />
        <SvgLines x={594} y={438} lines={['2  Service module', 'The base of the spacecraft.']} fill={TEXT_COLOR} size={10.5} bold />
        <line x1={398} y1={310} x2={588} y2={330} stroke={MUTED_COLOR} strokeWidth={1} strokeDasharray="3 3" />
        <SvgLines x={594} y={330} lines={['6  Focal plane', 'The two instruments sit here:', 'HFI (violet) at the centre,', 'LFI (green) in a ring round it.']} fill={TEXT_COLOR} size={10.5} bold />
        <line x1={522} y1={268} x2={588} y2={238} stroke={MUTED_COLOR} strokeWidth={1} strokeDasharray="3 3" />
        <SvgLines x={594} y={226} lines={['5  Two mirrors', 'The large one is the primary, the', 'smaller one the secondary.']} fill={TEXT_COLOR} size={10.5} bold />
        <line x1={555} y1={118} x2={588} y2={134} stroke={MUTED_COLOR} strokeWidth={1} strokeDasharray="3 3" />
        <SvgLines x={594} y={138} lines={['4  Baffle (dashed outline)', 'A big open shield round the', 'telescope.']} fill={MUTED_COLOR} size={10.5} bold />
      </g>
      {/* labels, left column */}
      <g>
        <line x1={146} y1={358} x2={206} y2={358} stroke={MUTED_COLOR} strokeWidth={1} strokeDasharray="3 3" />
        <SvgLines x={140} y={336} lines={['3  Three V-groove', 'shields (silver)', 'Between the base and', 'the telescope.']} fill={TEXT_COLOR} size={10.5} bold anchor="end" />
        <line x1={146} y1={396} x2={316} y2={388} stroke={MUTED_COLOR} strokeWidth={1} strokeDasharray="3 3" />
        <SvgLines x={140} y={408} lines={['7  Wave guides', 'They carry the signals', 'from the focal plane', 'down to the base.']} fill={TEXT_COLOR} size={10.5} bold anchor="end" />
      </g>

      {/* legend */}
      <SvgLines x={20} y={D_H - 8} lines={['Spinning, stepping and scanning (step 8) are not drawn.']} fill={MUTED_COLOR} size={10} />
    </svg>
  )
}

// ---- Picture 1: how cold is the sky's afterglow? ----
const P1_W = 920
const P1_H = 600
const AXIS_X = 90
const AXIS_W = 740
const AXIS_Y = 200
const WAV_Y = 440
const LOG_MIN = -2 // 0.01 K
const LOG_MAX = 4 // 10,000 K
const xOf = (kelvin: number) => AXIS_X + ((Math.log10(kelvin) - LOG_MIN) / (LOG_MAX - LOG_MIN)) * AXIS_W
const xOfWavelength = (mm: number) => xOf(temperatureFromPeakMm(mm))

const T_TICKS: { k: number; label: string }[] = [
  { k: 0.01, label: '0.01' },
  { k: 0.1, label: '0.1' },
  { k: 1, label: '1' },
  { k: 10, label: '10' },
  { k: 100, label: '100' },
  { k: 1000, label: '1,000' },
  { k: 10000, label: '10,000' },
]
const W_TICKS: { mm: number; label: string }[] = [
  { mm: 100, label: '100 mm' },
  { mm: 10, label: '10 mm' },
  { mm: 1, label: '1 mm' },
  { mm: 0.1, label: '0.1 mm' },
  { mm: 0.01, label: '10 µm' },
  { mm: 0.001, label: '1 µm' },
]

export function PictureSky({ guessId }: { guessId: SkyChoiceId | null }) {
  const n = planckNumbers()
  const guess = guessId === null ? null : skyGuessK(guessId)
  const guessLabel = guessId === null ? '' : lowerFirst(SKY_CHOICES.find((c) => c.id === guessId)!.label)
  const guessX = guess === null ? 0 : xOf(guess)
  const boxW = 250
  const boxX = Math.min(Math.max(guessX - boxW / 2, 20), P1_W - boxW - 20)
  const skyX = xOf(n.afterglowK)
  const personX = xOf(PERSON_K)
  const personPeak = peakWavelengthMm(PERSON_K)
  return (
    <svg viewBox={`0 0 ${P1_W} ${P1_H}`} width="100%" style={svgStyle} role="img" aria-label="Picture 1: the temperature of the sky's afterglow on a scale from 0.01 to 10,000 kelvin, with the wavelength at which that temperature's glow is brightest on a matching scale below, Planck's two instruments' ranges, and a person and freezing water for comparison">
      <SvgLines x={20} y={24} lines={['Picture 1. How cold is the sky’s afterglow, and what waves does it give off?']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={42} lines={['Temperature, in kelvin (K). Each step to the right is ten times hotter. Equal distances on this scale are equal multiples (a log scale).']} fill={MUTED_COLOR} size={10} />

      {/* the temperature axis */}
      <line x1={AXIS_X} y1={AXIS_Y} x2={AXIS_X + AXIS_W} y2={AXIS_Y} stroke={MUTED_COLOR} strokeWidth={2} />
      {T_TICKS.map((t) => (
        <g key={t.k}>
          <line x1={xOf(t.k)} y1={AXIS_Y - 6} x2={xOf(t.k)} y2={AXIS_Y + 6} stroke={MUTED_COLOR} />
          <SvgLines x={xOf(t.k)} y={AXIS_Y + 22} lines={[t.label]} fill={MUTED_COLOR} size={10} anchor="middle" />
        </g>
      ))}
      <SvgLines x={AXIS_X} y={AXIS_Y + 40} lines={['Temperature, in kelvin (K). Colder is to the left.']} fill={MUTED_COLOR} size={10} bold />

      {/* a person, and freezing water (grey references): a band and a diamond */}
      <rect x={xOf(WATER_FREEZES_K)} y={AXIS_Y - 6} width={personX - xOf(WATER_FREEZES_K)} height={12} fill={MUTED_COLOR} fillOpacity={0.35} stroke={MUTED_COLOR} strokeWidth={1.5} />
      <line x1={personX} y1={AXIS_Y + 9} x2={personX} y2={WAV_Y - 9} stroke={MUTED_COLOR} strokeWidth={1.5} strokeDasharray="3 3" />
      <Diamond x={personX} y={AXIS_Y} fill={MUTED_COLOR} />
      <SvgLines x={personX + 8} y={AXIS_Y + 74} lines={['Water freezes (273 K) to a person', '(310 K): a reference, for scale']} fill={TEXT_COLOR} size={10} bold />

      {/* the afterglow: a diamond on the temperature axis, a dashed line straight down to the wavelength axis */}
      <line x1={skyX} y1={AXIS_Y + 9} x2={skyX} y2={WAV_Y - 9} stroke={CYAN} strokeWidth={1.5} strokeDasharray="3 3" />
      <Diamond x={skyX} y={AXIS_Y} fill={CYAN} />
      <SvgLines x={skyX + 8} y={AXIS_Y + 74} lines={[`The sky’s afterglow: ${kelvinText(n.afterglowK)}`, 'Measured by COBE’s FIRAS', `(Fixsen 2009); ESA quotes ${kelvinText(ESA_AFTERGLOW_K)}`]} fill={CYAN} size={10} bold />

      {/* the matching wavelength axis */}
      <line x1={AXIS_X} y1={WAV_Y} x2={AXIS_X + AXIS_W} y2={WAV_Y} stroke={MUTED_COLOR} strokeWidth={2} />
      {W_TICKS.map((t) => (
        <g key={t.mm}>
          <line x1={xOfWavelength(t.mm)} y1={WAV_Y - 6} x2={xOfWavelength(t.mm)} y2={WAV_Y + 6} stroke={MUTED_COLOR} />
          <SvgLines x={xOfWavelength(t.mm)} y={WAV_Y + 22} lines={[t.label]} fill={MUTED_COLOR} size={10} anchor="middle" />
        </g>
      ))}
      <SvgLines x={AXIS_X} y={WAV_Y - 48} lines={['Brightest wavelength of each', 'temperature’s glow (calculated here).', 'Longer waves are to the left.']} fill={MUTED_COLOR} size={10} bold />

      {/* Planck's two instruments' ranges on the wavelength axis (grey: ESA's figures) */}
      <rect x={xOfWavelength(LFI_RANGE_MM.max)} y={WAV_Y - 7} width={xOfWavelength(LFI_RANGE_MM.min) - xOfWavelength(LFI_RANGE_MM.max)} height={14} fill="#64748b" fillOpacity={0.55} stroke={MUTED_COLOR} strokeWidth={1} />
      <rect x={xOfWavelength(HFI_RANGE_MM.max)} y={WAV_Y - 7} width={xOfWavelength(HFI_RANGE_MM.min) - xOfWavelength(HFI_RANGE_MM.max)} height={14} fill="#64748b" fillOpacity={0.55} stroke={MUTED_COLOR} strokeWidth={1} />
      <line x1={(xOfWavelength(LFI_RANGE_MM.max) + xOfWavelength(LFI_RANGE_MM.min)) / 2} y1={WAV_Y + 8} x2={(xOfWavelength(LFI_RANGE_MM.max) + xOfWavelength(LFI_RANGE_MM.min)) / 2} y2={WAV_Y + 70} stroke={MUTED_COLOR} strokeWidth={1} strokeDasharray="3 3" />
      <SvgLines x={(xOfWavelength(LFI_RANGE_MM.max) + xOfWavelength(LFI_RANGE_MM.min)) / 2 - 6} y={WAV_Y + 84} lines={[`LFI looks at ${LFI_RANGE_MM.max} to ${LFI_RANGE_MM.min} mm`, '(ESA’s figures)']} fill={TEXT_COLOR} size={10} bold anchor="end" />
      <line x1={xOfWavelength(1.8)} y1={WAV_Y + 8} x2={xOfWavelength(1.8)} y2={WAV_Y + 70} stroke={MUTED_COLOR} strokeWidth={1} strokeDasharray="3 3" />
      <SvgLines x={xOfWavelength(1.8) + 8} y={WAV_Y + 84} lines={[`HFI looks at ${HFI_RANGE_MM.max} to ${HFI_RANGE_MM.min} mm`, '(ESA’s figures)']} fill={TEXT_COLOR} size={10} bold />

      {/* the afterglow's and the person's brightest wavelengths */}
      <Diamond x={skyX} y={WAV_Y} fill={CYAN} />
      <SvgLines x={skyX + 10} y={WAV_Y - 48} lines={['The afterglow is brightest at', `${wavelengthText(n.peakWavelengthMm)} (calculated here)`]} fill={CYAN} size={10} bold />
      <Diamond x={personX} y={WAV_Y} fill={MUTED_COLOR} />
      <SvgLines x={personX + 10} y={WAV_Y - 48} lines={[`A person is brightest at ${wavelengthText(personPeak)}:`, 'infrared (calculated here)']} fill={TEXT_COLOR} size={10} bold />

      {/* the learner's guess, above the axis, drawn after the real marks */}
      {guess !== null && (
        <g>
          <line x1={guessX} y1={AXIS_Y - 60} x2={guessX} y2={AXIS_Y - 12} stroke={YOURS_COLOR} strokeWidth={4} />
          <polygon points={`${guessX - 11},${AXIS_Y - 22} ${guessX + 11},${AXIS_Y - 22} ${guessX},${AXIS_Y - 4}`} fill={YOURS_COLOR} />
          <line x1={guessX} y1={AXIS_Y - 60} x2={guessX} y2={AXIS_Y - 78} stroke={YOURS_COLOR} strokeWidth={2} />
          <rect x={boxX} y={AXIS_Y - 126} width={boxW} height={48} rx={4} fill="#0b1020" stroke={YOURS_COLOR} strokeWidth={2.5} />
          <SvgLines x={boxX + boxW / 2} y={AXIS_Y - 108} lines={['YOUR GUESS (Prediction 1):', `${guessLabel} for the afterglow`]} fill={YOURS_COLOR} size={11} bold anchor="middle" />
        </g>
      )}

      {/* legend */}
      <Diamond x={34} y={P1_H - 26} fill={CYAN} />
      <SvgLines x={50} y={P1_H - 22} lines={['The real value (the label says who measured it)']} fill={TEXT_COLOR} size={10} />
      <Diamond x={340} y={P1_H - 26} fill={MUTED_COLOR} />
      <SvgLines x={356} y={P1_H - 22} lines={['A reference, for scale']} fill={TEXT_COLOR} size={10} />
      <polygon points={`${510 - 8},${P1_H - 34} ${510 + 8},${P1_H - 34} ${510},${P1_H - 18}`} fill={YOURS_COLOR} />
      <SvgLines x={526} y={P1_H - 22} lines={['Your guess (a marker only: it has no size of its own)']} fill={TEXT_COLOR} size={10} />
    </svg>
  )
}

// ---- The caption ("How to read Picture 1"), Claude's DRAFT of 2026-12-21 ----
export function pictureSkyCaption(): ReactNode {
  const n = planckNumbers()
  const personPeak = peakWavelengthMm(PERSON_K)
  const timesLonger = n.peakWavelengthMm / personPeak
  const timesColderThanIce = WATER_FREEZES_K / AFTERGLOW_K
  const lookFor: LookFor[] = [
    {
      look: 'the cyan diamond on the upper scale, and how far it sits from the grey band for water and a person.',
      means: `the sky’s afterglow is at ${kelvinText(n.afterglowK)}, a few degrees above 0 K, about ${Math.round(timesColderThanIce)} times colder than ice at ${WATER_FREEZES_K} K. COBE’s FIRAS measured it; ESA quotes ${kelvinText(ESA_AFTERGLOW_K)}.`,
      matters: 'it is the number your first guess is about. Something this cold has almost no heat of its own to give off, which is why the glow is so faint and why a telescope has to be built so carefully to see it.',
    },
    {
      look: 'the cyan diamond on the lower scale, and the two grey-blue bars that sit around it.',
      means: `a glow at ${kelvinText(n.afterglowK)} is brightest at waves ${wavelengthText(n.peakWavelengthMm)} long. That is inside the range of Planck’s High Frequency Instrument (HFI), ${HFI_RANGE_MM.max} to ${HFI_RANGE_MM.min} mm. The Low Frequency Instrument’s (LFI) range, ${LFI_RANGE_MM.max} to ${LFI_RANGE_MM.min} mm, is for longer waves.`,
      matters: 'a telescope can only see waves its instruments are built for. This is why Planck carries two instruments side by side, covering from a third of a millimetre to about eleven millimetres.',
    },
    {
      look: 'the grey diamond at 310 K on both scales, and how far it is from the cyan diamond on the lower scale.',
      means: `a person glows brightest at ${wavelengthText(personPeak)}, infrared. The afterglow’s ${wavelengthText(n.peakWavelengthMm)} is about ${Math.round(timesLonger)} times longer.`,
      matters: 'the colder a thing is, the longer the waves it gives off. That is the sense in which the afterglow is a glow of microwaves and not of light our eyes can see.',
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
      intro="Two scales, one above the other, that line up exactly. The upper one is a temperature. The lower one shows the length of the waves that a glow at that temperature gives off most brightly. Each step to the right is ten times hotter. It is the same for every learner; your guess does not change it."
      bullets={[
        <>
          <strong>The upper line with numbers</strong> is temperature in kelvin (K). 0 K is the coldest anything can be, and a step of one kelvin is the same size as a step of one degree Celsius. Water freezes at {WATER_FREEZES_K} K and a person is at about {PERSON_K} K.
        </>,
        <>
          <strong>The lower line</strong> is the length of a light wave, from 100 millimetres (mm) on the left to 1 micrometre (µm, a thousandth of a millimetre) on the right. Every temperature on the upper line has a brightest wavelength straight below it. A dashed line joins each mark to its place on the lower line.
        </>,
        <>
          <strong>The cyan diamonds</strong> are the real afterglow: its temperature on the upper line, and the wavelength at which it is brightest on the lower line. <strong>The grey band and the grey diamonds</strong> are a reference for scale: water freezing, and a person. <strong>The two grey-blue bars</strong> on the lower line are
          the wavelengths that Planck’s two instruments, LFI and HFI, look at, as ESA gives them.
        </>,
        <>
          <strong>The white arrow and its YOUR GUESS box</strong> are your guess for Prediction 1. They sit above the upper scale, so that they never hide the real marks. The arrow only marks the place on the scale that you chose; it has no size of its own.
        </>,
        <>
          <strong>Units.</strong> “K” is kelvin. “mm” is a millimetre, a thousandth of a metre. “µm” is a micrometre, a thousandth of a millimetre. “Infrared” is the light just beyond red that we feel as heat.
        </>,
      ]}
      worked={
        <>
          The brightest wavelength of a glow is a constant divided by its temperature (Wien’s law). The constant is 2.898 × 10⁻³ metre kelvin (NIST). For the afterglow: 2.898 × 10⁻³ ÷ {n.afterglowK} = {(peakWavelengthMm(n.afterglowK) / 1000).toExponential(2).replace('e-3', ' × 10⁻³')} metres, which is {wavelengthText(n.peakWavelengthMm)}. For a person: 2.898 × 10⁻³ ÷ {PERSON_K} ={' '}
          {wavelengthText(personPeak)}. Planck did not measure the temperature itself. It measured tiny differences from one part of the sky to another; the {kelvinText(n.afterglowK)} comes from an earlier satellite, COBE.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Measured:</em> the afterglow’s temperature, by the FIRAS instrument on the COBE satellite (Fixsen 2009: 2.72548 ± 0.00057 K), and quoted by ESA as {kelvinText(ESA_AFTERGLOW_K)}; the two instruments’ wavelength ranges, as ESA gives them. <em>Calculated here:</em> every brightest wavelength, by Wien’s law with NIST’s exact constant; no official page gives the figure for the afterglow in these words, though ESA says its waves are “roughly 1
          millimetre”. <em>Imagined:</em> nothing, except your own white guess. These pages were read on 21 December 2026 through a tool that summarises pages.
        </>
      }
    />
  )
}

// ---- Picture 2: how cold were the detectors, and how bright is each stage's own glow beside the sky's? ----
const P2_W = 920
const P2_H = 790
const A_Y = 210 // the temperature axis of panel A
const A_LOG_MIN = -2 // 0.01 K
const A_LOG_MAX = 3 // 1,000 K
const xOfA = (kelvin: number) => AXIS_X + ((Math.log10(kelvin) - A_LOG_MIN) / (A_LOG_MAX - A_LOG_MIN)) * AXIS_W
const A_TICKS: { k: number; label: string }[] = [
  { k: 0.01, label: '0.01' },
  { k: 0.1, label: '0.1' },
  { k: 1, label: '1' },
  { k: 10, label: '10' },
  { k: 100, label: '100' },
  { k: 1000, label: '1,000' },
]
// panel B: a log scale of "how many times the sky's own glow", from 10^-60 to 10^4, with 1 (the sky's own glow) marked
const B_LEFT = 250
const B_W = 470
const B_LOG_MIN = -60
const B_LOG_MAX = 4
const xOfB = (times: number) => B_LEFT + ((Math.log10(times) - B_LOG_MIN) / (B_LOG_MAX - B_LOG_MIN)) * B_W
const B_TICKS: { exp: number; label: string }[] = [
  { exp: -60, label: '10⁻⁶⁰' },
  { exp: -40, label: '10⁻⁴⁰' },
  { exp: -20, label: '10⁻²⁰' },
  { exp: 0, label: '1' },
  { exp: 4, label: '10⁴' },
]
const B_TOP = 438
const B_ROW = 32

const SUPERSCRIPT: Record<string, string> = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' }
/** How bright a body's own glow is beside the sky's, in words: 3,085 becomes "3,085 times the sky’s glow", 5 "5.0 times", 0.00019 "1.9 × 10⁻⁴ times", 2.5e-57 "2.5 × 10⁻⁵⁷ times". */
export function glowText(times: number): string {
  if (times >= 100) return `${Math.round(times).toLocaleString('en-US')} times the sky’s glow`
  if (times >= 1) return `${times.toFixed(1)} times the sky’s glow`
  const [mantissa, exponent] = times.toExponential(1).split('e')
  const sup = String(Number(exponent)).split('').map((ch) => SUPERSCRIPT[ch]).join('')
  return `${mantissa} × 10${sup} times the sky’s glow`
}

export function PictureDetector({ guessId }: { guessId: DetectorChoiceId | null }) {
  const n = planckNumbers()
  const rows = stageGlowRows()
  const guess = guessId === null ? null : detectorGuessK(guessId)
  const guessLabel = guessId === null ? '' : lowerFirst(DETECTOR_CHOICES.find((c) => c.id === guessId)!.label)
  const guessX = guess === null ? 0 : xOfA(guess)
  const boxW = 270
  const boxX = Math.min(Math.max(guessX - boxW / 2, 20), P2_W - boxW - 20)
  const skyX = xOfA(n.afterglowK)
  const hfiX = xOfA(n.detectorK)
  const guessGlow = guess === null ? null : relativeGlowAtPeak(guess)
  const guessRowY = B_TOP + rows.length * B_ROW
  const axisBY = B_TOP + (rows.length + 1) * B_ROW + 10
  return (
    <svg viewBox={`0 0 ${P2_W} ${P2_H}`} width="100%" style={svgStyle} role="img" aria-label="Picture 2: the temperature of the High Frequency Instrument's detectors beside the sky's, on a scale from 0.01 to 1,000 kelvin, and below it, for each stage of Planck's cooling, how bright its own glow is compared with the sky's">
      <SvgLines x={20} y={24} lines={['Picture 2. How cold were Planck’s detectors, and what does that do to their own glow?']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={42} lines={['Panel A: temperature, in kelvin (K), on a log scale. Panel B, below it: a different scale, the brightness of each stage’s own glow beside the sky’s.']} fill={MUTED_COLOR} size={10} />
      <SvgLines x={20} y={64} lines={['A. How cold were the High Frequency Instrument’s detectors?']} fill={TEXT_COLOR} size={11} bold />

      {/* panel A: the temperature axis */}
      <line x1={AXIS_X} y1={A_Y} x2={AXIS_X + AXIS_W} y2={A_Y} stroke={MUTED_COLOR} strokeWidth={2} />
      {A_TICKS.map((tk) => (
        <g key={tk.k}>
          <line x1={xOfA(tk.k)} y1={A_Y - 6} x2={xOfA(tk.k)} y2={A_Y + 6} stroke={MUTED_COLOR} />
          <SvgLines x={xOfA(tk.k)} y={A_Y + 22} lines={[tk.label]} fill={MUTED_COLOR} size={10} anchor="middle" />
        </g>
      ))}
      <SvgLines x={AXIS_X + AXIS_W} y={A_Y + 40} lines={['Temperature, in kelvin (K). Colder is to the left.']} fill={MUTED_COLOR} size={10} bold anchor="end" />

      {/* the sky's own glow (grey), from Picture 1 */}
      <line x1={skyX} y1={A_Y + 9} x2={skyX} y2={A_Y + 60} stroke={MUTED_COLOR} strokeWidth={1.5} strokeDasharray="3 3" />
      <Diamond x={skyX} y={A_Y} fill={MUTED_COLOR} />
      <SvgLines x={skyX + 8} y={A_Y + 74} lines={[`The sky’s afterglow: ${kelvinText(n.afterglowK)}`, 'the real value from Picture 1,', 'for comparison']} fill={TEXT_COLOR} size={10} bold />
      {/* the detectors (cyan) */}
      <line x1={hfiX} y1={A_Y + 9} x2={hfiX} y2={A_Y + 60} stroke={CYAN} strokeWidth={1.5} strokeDasharray="3 3" />
      <Diamond x={hfiX} y={A_Y} fill={CYAN} />
      <SvgLines x={hfiX + 8} y={A_Y + 74} lines={[`HFI’s detectors: ${kelvinText(n.detectorK)}`, 'ESA: “operated at 0.1K”', 'the Planck wiki: about 101 mK']} fill={CYAN} size={10} bold />
      {/* how many times colder */}
      <line x1={hfiX} y1={A_Y + 134} x2={skyX} y2={A_Y + 134} stroke={CYAN} strokeWidth={1.5} />
      <line x1={hfiX} y1={A_Y + 128} x2={hfiX} y2={A_Y + 140} stroke={CYAN} strokeWidth={1.5} />
      <line x1={skyX} y1={A_Y + 128} x2={skyX} y2={A_Y + 140} stroke={CYAN} strokeWidth={1.5} />
      <SvgLines x={(hfiX + skyX) / 2} y={A_Y + 156} lines={[`${kelvinText(n.afterglowK)} ÷ ${kelvinText(n.detectorK)} = about ${Math.round(timesColderThanSky(n.detectorK))} times colder than the sky (calculated here)`]} fill={CYAN} size={10} bold anchor="middle" />

      {/* the learner's guess, above axis A, drawn after the real marks */}
      {guess !== null && (
        <g>
          <line x1={guessX} y1={A_Y - 60} x2={guessX} y2={A_Y - 12} stroke={YOURS_COLOR} strokeWidth={4} />
          <polygon points={`${guessX - 11},${A_Y - 22} ${guessX + 11},${A_Y - 22} ${guessX},${A_Y - 4}`} fill={YOURS_COLOR} />
          <line x1={guessX} y1={A_Y - 60} x2={guessX} y2={A_Y - 78} stroke={YOURS_COLOR} strokeWidth={2} />
          <rect x={boxX} y={A_Y - 126} width={boxW} height={48} rx={4} fill="#0b1020" stroke={YOURS_COLOR} strokeWidth={2.5} />
          <SvgLines x={boxX + boxW / 2} y={A_Y - 108} lines={['YOUR GUESS (Prediction 2):', `${guessLabel} for HFI’s detectors`]} fill={YOURS_COLOR} size={11} bold anchor="middle" />
        </g>
      )}

      {/* panel B, on its own scale */}
      <line x1={20} y1={B_TOP - 52} x2={P2_W - 20} y2={B_TOP - 52} stroke={MUTED_COLOR} strokeWidth={1} strokeDasharray="2 4" />
      <SvgLines x={20} y={B_TOP - 32} lines={['B. How bright is each stage’s own glow, beside the sky’s, at the afterglow’s brightest wavelength?']} fill={TEXT_COLOR} size={11} bold />
      <SvgLines x={20} y={B_TOP - 16} lines={[`At ${wavelengthText(n.peakWavelengthMm)}, worked out with Planck’s law (this page’s own illustration, not a model of the detectors’ noise). Each step to the right is ten times brighter.`]} fill={MUTED_COLOR} size={10} />
      {rows.map((r, i) => {
        const y = B_TOP + i * B_ROW + B_ROW / 2
        const isHfi = r.id === 'hfi'
        const x1 = xOfB(1)
        const x2 = xOfB(r.times)
        const colour = isHfi ? CYAN : MUTED_COLOR
        return (
          <g key={r.id}>
            <SvgLines x={B_LEFT - 12} y={y + 4} lines={[`${r.short}, ${kelvinText(r.kelvin)}`]} fill={isHfi ? CYAN : TEXT_COLOR} size={10} bold anchor="end" />
            <rect x={Math.min(x1, x2)} y={y - 7} width={Math.max(Math.abs(x2 - x1), 2)} height={14} fill={colour} fillOpacity={0.45} stroke={colour} strokeWidth={1.5} />
            <SvgLines x={Math.max(x1, x2) + 8} y={y + 4} lines={[glowText(r.times)]} fill={isHfi ? CYAN : TEXT_COLOR} size={10} bold />
          </g>
        )
      })}
      {/* the sky's own glow: 1 */}
      <line x1={xOfB(1)} y1={B_TOP - 4} x2={xOfB(1)} y2={axisBY} stroke={MUTED_COLOR} strokeWidth={1.5} strokeDasharray="4 3" />
      <line x1={B_LEFT} y1={axisBY} x2={B_LEFT + B_W} y2={axisBY} stroke={MUTED_COLOR} strokeWidth={2} />
      {B_TICKS.map((tk) => (
        <g key={tk.exp}>
          <line x1={xOfB(10 ** tk.exp)} y1={axisBY - 6} x2={xOfB(10 ** tk.exp)} y2={axisBY + 6} stroke={MUTED_COLOR} />
          <SvgLines x={xOfB(10 ** tk.exp)} y={axisBY + 22} lines={[tk.label]} fill={MUTED_COLOR} size={10} anchor="middle" />
        </g>
      ))}
      <SvgLines x={xOfB(1)} y={axisBY + 38} lines={['1 = the same as the sky’s own glow']} fill={MUTED_COLOR} size={10} bold anchor="middle" />
      <SvgLines x={B_LEFT} y={axisBY + 54} lines={['Dimmer than the sky’s glow is to the left; brighter is to the right.']} fill={MUTED_COLOR} size={10} bold />
      <SvgLines x={B_LEFT} y={axisBY + 70} lines={['This is for a detector that senses heat, like HFI’s. LFI’s radio receivers work differently, so panel B does not apply to them.']} fill={MUTED_COLOR} size={10} />

      {/* the learner's guess in panel B: what a body at that temperature would glow like (drawn after the real marks) */}
      {guess !== null && guessGlow !== null && (
        <g>
          <SvgLines x={B_LEFT - 12} y={guessRowY + B_ROW / 2 + 4} lines={[`YOUR GUESS, ${kelvinText(guess)}`]} fill={YOURS_COLOR} size={10} bold anchor="end" />
          <rect x={Math.min(xOfB(1), xOfB(guessGlow))} y={guessRowY + B_ROW / 2 - 7} width={Math.max(Math.abs(xOfB(guessGlow) - xOfB(1)), 2)} height={14} fill="none" stroke={YOURS_COLOR} strokeWidth={3} />
          <SvgLines x={Math.max(xOfB(1), xOfB(guessGlow)) + 8} y={guessRowY + B_ROW / 2 + 4} lines={[glowText(guessGlow)]} fill={YOURS_COLOR} size={10} bold />
        </g>
      )}

      {/* legend */}
      <Diamond x={34} y={P2_H - 26} fill={CYAN} />
      <SvgLines x={50} y={P2_H - 22} lines={['The real value or what it gives']} fill={TEXT_COLOR} size={10} />
      <Diamond x={280} y={P2_H - 26} fill={MUTED_COLOR} />
      <SvgLines x={296} y={P2_H - 22} lines={['The sky, or another stage, for comparison']} fill={TEXT_COLOR} size={10} />
      <polygon points={`${560 - 8},${P2_H - 34} ${560 + 8},${P2_H - 34} ${560},${P2_H - 18}`} fill={YOURS_COLOR} />
      <SvgLines x={576} y={P2_H - 22} lines={['Your guess (a marker only)']} fill={TEXT_COLOR} size={10} />
    </svg>
  )
}

// ---- The caption ("How to read Picture 2"), Claude's DRAFT of 2026-12-21 ----
export function pictureDetectorCaption(): ReactNode {
  const n = planckNumbers()
  const rows = stageGlowRows()
  const warm = rows[0]
  const lfi = rows[2]
  const fourK = rows[3]
  const hfi = rows[4]
  const peak = n.peakWavelengthMm
  const xSky = planckExponent(n.afterglowK, peak)
  const x20 = planckExponent(lfi.kelvin, peak)
  const lookFor: LookFor[] = [
    {
      look: 'the cyan diamond in panel A, and the grey diamond to its right.',
      means: `HFI’s detectors were at ${kelvinText(n.detectorK)}, about ${Math.round(timesColderThanSky(n.detectorK))} times colder than the sky’s own glow at ${kelvinText(n.afterglowK)}. ESA gives ${kelvinText(n.detectorK)}; the Planck wiki gives a stage held near 101 mK.`,
      matters: 'it is the number your second guess is about. A detector that senses heat is colder than the thing it measures; this one is far colder than the sky.',
    },
    {
      look: 'the bars in panel B, from the warm end at the top to HFI’s detectors at the bottom, and where each one ends beside the dashed line at 1.',
      means: `at ${wavelengthText(peak)}, a body at ${kelvinText(warm.kelvin)} glows ${glowText(warm.times).replace(' times the sky’s glow', '')} times as brightly as the sky; at ${kelvinText(lfi.kelvin)}, ${Math.round(lfi.times)} times; at ${kelvinText(fourK.kelvin)}, ${fourK.times.toFixed(1)} times; and at ${kelvinText(hfi.kelvin)}, ${glowText(hfi.times).replace(' times the sky’s glow', '')} of it, which is nothing at all.`,
      matters: 'a detector’s own glow competes with what it is trying to see. Only the last bar is dimmer than the sky, by a huge margin. Panel B is a picture of the idea, not of Planck’s real noise.',
    },
    {
      look: 'your white box in panel A and your white bar at the bottom of panel B.',
      means: 'the white box is your guess on the temperature scale. The white bar shows how bright a body at that temperature would glow beside the sky, by the same rule as the other bars. It is only a marker of your guess; it is not a result.',
      matters: 'moving your guess along panel A moves the white bar along panel B, so you can see at a glance what each temperature would do. The tutor goes through it with you.',
    },
  ]
  return (
    <CaptionBlock
      title="Picture 2"
      intro="Two panels, each with its own scale. Panel A is a temperature scale like Picture 1’s, now for the detectors. Panel B, below it, is a different scale: not a temperature but how many times brighter a body’s own glow is than the sky’s, when both are seen at the same wavelength. Both are the same for every learner; your guess does not change them."
      bullets={[
        <>
          <strong>Panel A’s line with numbers</strong> is temperature in kelvin, from 0.01 K to 1,000 K. Each step to the right is ten times hotter. <strong>The cyan diamond</strong> is HFI’s detectors. <strong>The grey diamond</strong> is the sky’s afterglow from Picture 1. <strong>The cyan bracket</strong> between them says how many times colder the detectors were.
        </>,
        <>
          <strong>Panel B’s rows</strong> are the stages of Planck’s cooling, from the warm end at the top to HFI’s detectors at the bottom, with their temperatures. <strong>Each bar</strong> starts at the dashed line at 1, which means “as bright as the sky’s own glow”. A bar to the right is brighter than the sky, and a bar to the left is dimmer. Each step on this scale is ten times, and the scale runs from 10⁻⁶⁰ to 10⁴.
        </>,
        <>
          <strong>The cyan bar</strong> is HFI’s detectors; <strong>the grey bars</strong> are the other stages, for comparison. <strong>The white box and the white bar</strong> are your guess for Prediction 2. The white box sits above panel A and the white bar below the real bars, so that they never hide the real marks. They are only markers: a guess has no size of its own.
        </>,
        <>
          <strong>A limit.</strong> Panel B is for a detector that senses heat, like HFI’s bolometers. The Low Frequency Instrument’s receivers are radio receivers, which work differently and ran at 20 K, warmer than the sky; no page read says how they cope with their own glow, so this page does not say. The 20 K bar shows only what a body at that temperature would glow like.
        </>,
        <>
          <strong>Units and terms.</strong> “K” is kelvin. “mK” is a thousandth of a kelvin, so 101 mK is 0.101 K. “10⁻⁶⁰” means 1 divided by 1 followed by sixty zeros: a number too small to imagine. “Glow” here means the light a body gives off because of its own temperature.
        </>,
      ]}
      worked={
        <>
          By Planck’s law, a body’s glow at one wavelength is proportional to 1 ÷ (eˣ − 1), where x = 0.01439 ÷ (wavelength × temperature), in metres and kelvin. At {wavelengthText(peak)}: for the sky, x = {xSky.toFixed(2)}, so eˣ − 1 = {Math.expm1(xSky).toFixed(1)}. For a body at {kelvinText(lfi.kelvin)}, x = {x20.toFixed(3)}, so eˣ − 1 = {Math.expm1(x20).toFixed(3)}. The ratio is {Math.expm1(xSky).toFixed(1)} ÷{' '}
          {Math.expm1(x20).toFixed(3)} = about {Math.round(lfi.times)}: a {kelvinText(lfi.kelvin)} body glows about {Math.round(lfi.times)} times as brightly as the sky at that wavelength. For a body at {kelvinText(hfi.kelvin)}, x is {planckExponent(hfi.kelvin, peak).toFixed(0)}, and eˣ is enormous, so the ratio is almost zero.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Measured or stated:</em> HFI’s detector temperature (ESA, “operated at 0.1K”; the Planck wiki, a stage near 101 mK); the other stages’ temperatures as ESA gives them (about 50 K for the passively cooled part, 20 K for LFI, and a 4 K stage; ESA also says there is “an astounding 300 K” between the warm and cold ends, so the 300 K for the warm end is rounded and approximate); the sky’s temperature, by COBE’s FIRAS. ESA gives about
          −223 °C (50 K) for the passive stage in one page and about −230 °C in another; the Planck wiki measured the telescope mirror at 35.9 K and the baffle at 42.3 K. <em>Calculated here:</em> every bar and the “times colder”, by Planck’s law with NIST’s constants. This is a simplified illustration of why a detector must be colder than the sky; it does not explain why exactly 0.1 K was needed (the Planck US Data Center says only that the bolometers must be cooled to 0.1 K “in order to minimize sources of noise”). <em>Imagined:</em> nothing, except your own white guess. These pages were read on 21 December 2026 through a tool that summarises pages.
        </>
      }
    />
  )
}
