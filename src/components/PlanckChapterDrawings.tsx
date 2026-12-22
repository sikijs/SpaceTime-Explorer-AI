import type { ReactNode } from 'react'
import {
  AFTERGLOW_K,
  detectorReadout,
  GLOW_SLIDER_K,
  glowReadout,
  HFI_RANGE_MM,
  LFI_RANGE_MM,
  peakWavelengthMm,
  planckExponent,
  planckNumbers,
  relativeSpectrum,
  temperatureFromPeakMm,
  type PlanckBandPlace,
} from '../physics/planckChapter'
import { CaptionBlock } from './BlackHoleGrowthPictures'
import { CYAN, Diamond, MUTED_COLOR, svgStyle, SvgLines, TEXT_COLOR } from './ChandraChapterPictures'
import { PINK } from './ChandraChapterDrawings'
import { glowText, kelvinText, wavelengthText } from './PlanckChapterPictures'
import type { LookFor } from './WideBinariesExperiment'

// Our Eyes in Space, Chapter 3 (Planck), Part 2: Drawing A (a trial glow temperature, the wavelength it is brightest at and whether Planck's instruments cover it) and Drawing B (the glow of a trial body beside the
// sky's, as two curves), with their captions. Spec: docs/experiments/our-eyes-in-space/chapter-03-planck.md. All wording is Claude's DRAFT of 2026-12-21, for the owner's approval (CLAUDE.md §28.1).
// Every number is read from the physics module (CLAUDE.md §9). Colours: pink is the learner's own trial setting (CLAUDE.md §14), cyan is the real afterglow, grey is a reference. No white: these drawings carry no guess.

/** Where a brightest wavelength falls against Planck's two instruments, in words. */
export function placeText(place: PlanckBandPlace): string {
  switch (place) {
    case 'hfi':
      return 'inside HFI’s range'
    case 'lfi':
      return 'inside LFI’s range'
    case 'between':
      return 'between the two instruments’ ranges'
    case 'shorter':
      return 'shorter than any wave Planck’s instruments look at'
    default:
      return 'longer than any wave Planck’s instruments look at'
  }
}

// ---- Drawing A: what waves does a glow of this temperature give off, and does Planck look at them? ----
const A_W = 920
const A_H = 530
const A_X = 90
const A_WIDTH = 740
const T_Y = 200
const W_Y = 400
const A_LOG_MIN = Math.log10(GLOW_SLIDER_K.min)
const A_LOG_MAX = Math.log10(GLOW_SLIDER_K.max)
const xOfT = (kelvin: number) => A_X + ((Math.log10(kelvin) - A_LOG_MIN) / (A_LOG_MAX - A_LOG_MIN)) * A_WIDTH
const xOfW = (mm: number) => xOfT(temperatureFromPeakMm(mm))
const A_T_TICKS: { k: number; label: string }[] = [
  { k: 0.1, label: '0.1' },
  { k: 1, label: '1' },
  { k: 10, label: '10' },
  { k: 100, label: '100' },
  { k: 1000, label: '1,000' },
  { k: 10000, label: '10,000' },
]
const A_W_TICKS: { mm: number; label: string }[] = [
  { mm: 10, label: '10 mm' },
  { mm: 1, label: '1 mm' },
  { mm: 0.1, label: '0.1 mm' },
  { mm: 0.01, label: '10 µm' },
  { mm: 0.001, label: '1 µm' },
]

export function DrawingGlow({ kelvin }: { kelvin: number }) {
  const n = planckNumbers()
  const r = glowReadout(kelvin)
  const markX = xOfT(kelvin)
  const skyX = xOfT(n.afterglowK)
  const boxW = 330
  const boxX = Math.min(Math.max(markX - boxW / 2, 20), A_W - boxW - 20)
  const lfiMid = (xOfW(LFI_RANGE_MM.max) + xOfW(LFI_RANGE_MM.min)) / 2
  const hfiMid = (xOfW(HFI_RANGE_MM.max) + xOfW(HFI_RANGE_MM.min)) / 2
  return (
    <svg viewBox={`0 0 ${A_W} ${A_H}`} width="100%" style={svgStyle} role="img" aria-label="Drawing A: a glow temperature you chose, the wavelength at which it glows brightest, and whether that wavelength falls inside the ranges of Planck's two instruments">
      <SvgLines x={20} y={24} lines={[`Drawing A. What waves does a glow at ${kelvinText(kelvin)} give off, and does Planck look at them?`]} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={42} lines={['The same two scales as Picture 1: temperature above, the wavelength at which that temperature’s glow is brightest below. Each step to the right is ten times hotter.']} fill={MUTED_COLOR} size={10} />

      {/* the temperature axis */}
      <line x1={A_X} y1={T_Y} x2={A_X + A_WIDTH} y2={T_Y} stroke={MUTED_COLOR} strokeWidth={2} />
      {A_T_TICKS.map((t) => (
        <g key={t.k}>
          <line x1={xOfT(t.k)} y1={T_Y - 6} x2={xOfT(t.k)} y2={T_Y + 6} stroke={MUTED_COLOR} />
          <SvgLines x={xOfT(t.k)} y={T_Y + 22} lines={[t.label]} fill={MUTED_COLOR} size={10} anchor="middle" />
        </g>
      ))}

      {/* the real afterglow, for comparison (cyan), on both scales */}
      <line x1={skyX} y1={T_Y + 9} x2={skyX} y2={W_Y - 9} stroke={CYAN} strokeWidth={1.5} strokeDasharray="3 3" />
      <Diamond x={skyX} y={T_Y} fill={CYAN} />
      <SvgLines x={skyX - 8} y={T_Y + 74} lines={[`The sky’s afterglow: ${kelvinText(n.afterglowK)}`, `brightest at ${wavelengthText(n.peakWavelengthMm)}`, '(the real value from Picture 1)']} fill={CYAN} size={10} bold anchor="end" />

      {/* the wavelength axis, with Planck's two instruments' ranges (grey: ESA's figures) */}
      <line x1={A_X} y1={W_Y} x2={A_X + A_WIDTH} y2={W_Y} stroke={MUTED_COLOR} strokeWidth={2} />
      {A_W_TICKS.map((t) => (
        <g key={t.mm}>
          <line x1={xOfW(t.mm)} y1={W_Y - 6} x2={xOfW(t.mm)} y2={W_Y + 6} stroke={MUTED_COLOR} />
          <SvgLines x={xOfW(t.mm)} y={W_Y + 22} lines={[t.label]} fill={MUTED_COLOR} size={10} anchor="middle" />
        </g>
      ))}
      <rect x={xOfW(LFI_RANGE_MM.max)} y={W_Y - 7} width={xOfW(LFI_RANGE_MM.min) - xOfW(LFI_RANGE_MM.max)} height={14} fill="#64748b" fillOpacity={0.55} stroke={MUTED_COLOR} strokeWidth={1} />
      <rect x={xOfW(HFI_RANGE_MM.max)} y={W_Y - 7} width={xOfW(HFI_RANGE_MM.min) - xOfW(HFI_RANGE_MM.max)} height={14} fill="#64748b" fillOpacity={0.55} stroke={MUTED_COLOR} strokeWidth={1} />
      <line x1={lfiMid} y1={W_Y + 8} x2={lfiMid} y2={W_Y + 60} stroke={MUTED_COLOR} strokeWidth={1} strokeDasharray="3 3" />
      <SvgLines x={lfiMid - 6} y={W_Y + 74} lines={[`LFI looks at ${LFI_RANGE_MM.max} to ${LFI_RANGE_MM.min} mm`, '(ESA’s figures)']} fill={TEXT_COLOR} size={10} bold anchor="end" />
      <line x1={hfiMid} y1={W_Y + 8} x2={hfiMid} y2={W_Y + 60} stroke={MUTED_COLOR} strokeWidth={1} strokeDasharray="3 3" />
      <SvgLines x={hfiMid + 8} y={W_Y + 74} lines={[`HFI looks at ${HFI_RANGE_MM.max} to ${HFI_RANGE_MM.min} mm`, '(ESA’s figures)']} fill={TEXT_COLOR} size={10} bold />

      {/* the learner's trial glow (pink), drawn after the real marks */}
      <line x1={markX} y1={T_Y + 9} x2={markX} y2={W_Y - 9} stroke={PINK} strokeWidth={2} strokeDasharray="5 3" />
      <Diamond x={markX} y={T_Y} fill={PINK} />
      <Diamond x={markX} y={W_Y} fill={PINK} />
      <line x1={markX} y1={T_Y - 12} x2={markX} y2={T_Y - 78} stroke={PINK} strokeWidth={2} />
      <rect x={boxX} y={T_Y - 140} width={boxW} height={62} rx={4} fill="#0b1020" stroke={PINK} strokeWidth={2.5} />
      <SvgLines x={boxX + boxW / 2} y={T_Y - 122} lines={[`YOUR TRIAL GLOW: ${kelvinText(kelvin)}`, `brightest at ${wavelengthText(r.peakWavelengthMm)} (${Math.round(r.peakFrequencyGHz).toLocaleString('en-US')} GHz)`, placeText(r.place)]} fill={PINK} size={11} bold anchor="middle" />

      {/* the axis titles, drawn last so that no dashed line runs through them */}
      <SvgLines x={A_X + A_WIDTH} y={T_Y + 40} lines={['Temperature, in kelvin (K). Colder is to the left.']} fill={MUTED_COLOR} size={10} bold anchor="end" />
      <SvgLines x={A_X + A_WIDTH} y={W_Y + 40} lines={['Brightest wavelength of that temperature’s glow (calculated here). Longer waves are to the left.']} fill={MUTED_COLOR} size={10} bold anchor="end" />

      {/* legend */}
      <Diamond x={34} y={A_H - 26} fill={CYAN} />
      <SvgLines x={50} y={A_H - 22} lines={['The real afterglow, for comparison']} fill={TEXT_COLOR} size={10} />
      <Diamond x={300} y={A_H - 26} fill={PINK} />
      <SvgLines x={316} y={A_H - 22} lines={['Your trial glow (imagined for the question)']} fill={TEXT_COLOR} size={10} />
      <rect x={580} y={A_H - 33} width={20} height={12} fill="#64748b" fillOpacity={0.55} stroke={MUTED_COLOR} strokeWidth={1} />
      <SvgLines x={608} y={A_H - 22} lines={['The ranges that Planck’s two instruments look at']} fill={TEXT_COLOR} size={10} />
    </svg>
  )
}

export function drawingGlowCaption(): ReactNode {
  const n = planckNumbers()
  const personPeak = peakWavelengthMm(310)
  const lookFor: LookFor[] = [
    {
      look: 'your pink diamond on the upper scale, and the pink diamond straight below it on the lower scale.',
      means: `the lower one is the wavelength at which a glow at the temperature you chose is brightest, by Wien’s law. A glow at ${kelvinText(310)}, for example, is brightest at ${wavelengthText(personPeak)}; the real afterglow, at ${kelvinText(n.afterglowK)}, is brightest at ${wavelengthText(n.peakWavelengthMm)}.`,
      matters: 'moving the setting shows the rule at work: every time the temperature is ten times higher, the brightest wavelength is ten times shorter.',
    },
    {
      look: 'the two grey-blue bars, and whether your pink diamond on the lower scale sits inside one of them.',
      means: 'the bars are the wavelengths that the Low Frequency Instrument (LFI) and the High Frequency Instrument (HFI) look at. The pink box says whether the brightest wavelength of your glow falls inside one of them, between them, or outside both.',
      matters: 'a telescope sees a glow best when its instruments cover the glow’s brightest waves. This is why Planck carries two instruments, and why a much hotter glow, such as a person’s, would be outside both.',
    },
  ]
  return (
    <CaptionBlock
      title="Drawing A"
      intro="The same two scales as Picture 1, now for a temperature you choose. The upper scale is temperature. The lower scale shows the wavelength at which a glow of that temperature is brightest. Each step to the right is ten times hotter."
      bullets={[
        <>
          <strong>The pink diamond, its dashed line and its YOUR TRIAL GLOW box</strong> are your own setting: the temperature you chose with the slider or a jump button. The box says the temperature, the brightest wavelength, the matching frequency in GHz, and where Planck’s instruments cover it.
        </>,
        <>
          <strong>The cyan diamond and its dashed line</strong> are the real afterglow from Picture 1, kept here for comparison. They do not move. <strong>The grey-blue bars</strong> on the lower scale are the wavelengths that LFI and HFI look at, as ESA gives them. There is no white in this drawing, because it carries no guess.
        </>,
        <>
          <strong>Units.</strong> “K” is kelvin. “GHz” is billions of waves a second: 1 mm waves are about 300 GHz. “µm” is a micrometre, a thousandth of a millimetre. The frequency is the speed of light divided by the wavelength.
        </>,
      ]}
      worked={
        <>
          Suppose you choose {kelvinText(310)}, a person. Wien’s law gives 2.898 × 10⁻³ ÷ 310 = {wavelengthText(personPeak)}. That is {Math.round(n.peakWavelengthMm / personPeak)} times shorter than the afterglow’s {wavelengthText(n.peakWavelengthMm)}, and it is {placeText(glowReadout(310).place)}. The brightest wavelength is a constant divided by the temperature, so a glow {Math.round(310 / n.afterglowK)} times hotter has waves about {Math.round(310 / n.afterglowK)} times shorter.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Stated:</em> the two instruments’ wavelength ranges, by ESA (the Instruments page). <em>Measured:</em> the afterglow’s temperature, by COBE’s FIRAS (Fixsen 2009), shown in cyan. <em>Calculated here:</em> every brightest wavelength and frequency, by Wien’s law with NIST’s exact constant, and where it falls against the ranges. <em>Imagined for the question:</em> the pink temperature, which is your own trial value. It does not say that any real object is like this.
        </>
      }
    />
  )
}

// ---- Drawing B: the glow of a trial body beside the sky's, as two curves ----
const B_W = 920
const B_H = 600
const PX = 130 // plot area, left
const PW = 700
const PY = 100
const PH = 360
const BX_LOG_MIN = -3 // 0.001 mm = 1 micrometre
const BX_LOG_MAX = 2 // 100 mm
const BY_LOG_MIN = -12
const BY_LOG_MAX = 12
const xOfMm = (mm: number) => PX + ((Math.log10(mm) - BX_LOG_MIN) / (BX_LOG_MAX - BX_LOG_MIN)) * PW
const yOfRel = (rel: number) => PY + PH - ((Math.log10(rel) - BY_LOG_MIN) / (BY_LOG_MAX - BY_LOG_MIN)) * PH
const B_X_TICKS: { mm: number; label: string }[] = [
  { mm: 0.001, label: '1 µm' },
  { mm: 0.01, label: '10 µm' },
  { mm: 0.1, label: '0.1 mm' },
  { mm: 1, label: '1 mm' },
  { mm: 10, label: '10 mm' },
  { mm: 100, label: '100 mm' },
]
const B_Y_TICKS: { exp: number; label: string }[] = [
  { exp: -12, label: '10⁻¹²' },
  { exp: -8, label: '10⁻⁸' },
  { exp: -4, label: '10⁻⁴' },
  { exp: 0, label: '1' },
  { exp: 4, label: '10⁴' },
  { exp: 8, label: '10⁸' },
  { exp: 12, label: '10¹²' },
]

/** The path of a body's curve across the plot, broken wherever the curve leaves the chart (a cold body's curve falls below the bottom edge on its short-wave side). */
function curvePath(kelvin: number): string {
  const steps = 200
  let d = ''
  let drawing = false
  for (let i = 0; i <= steps; i++) {
    const mm = 10 ** (BX_LOG_MIN + ((BX_LOG_MAX - BX_LOG_MIN) * i) / steps)
    const rel = relativeSpectrum(kelvin, mm)
    const inside = rel > 10 ** BY_LOG_MIN && rel < 10 ** BY_LOG_MAX
    if (inside) {
      d += `${drawing ? 'L' : 'M'} ${xOfMm(mm).toFixed(1)} ${yOfRel(rel).toFixed(1)} `
      drawing = true
    } else drawing = false
  }
  return d
}

export function DrawingCurves({ kelvin }: { kelvin: number }) {
  const n = planckNumbers()
  const d = detectorReadout(kelvin)
  const peakMm = n.peakWavelengthMm
  const lineX = xOfMm(peakMm)
  const skyRel = relativeSpectrum(AFTERGLOW_K, peakMm)
  const bodyRel = relativeSpectrum(kelvin, peakMm)
  const bodyInside = bodyRel > 10 ** BY_LOG_MIN && bodyRel < 10 ** BY_LOG_MAX
  const bodyPeakMm = peakWavelengthMm(kelvin)
  return (
    <svg viewBox={`0 0 ${B_W} ${B_H}`} width="100%" style={svgStyle} role="img" aria-label="Drawing B: the glow of a body at a temperature you chose, drawn as a curve of brightness against wavelength beside the sky's afterglow, with the afterglow's brightest wavelength marked">
      <SvgLines x={20} y={24} lines={[`Drawing B. A body at ${kelvinText(kelvin)} beside the sky’s afterglow`]} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={42} lines={['Each curve shows how bright a body’s own glow is at each wavelength (Planck’s law). Both axes are log scales: each step is ten times more.']} fill={MUTED_COLOR} size={10} />
      <SvgLines x={20} y={62} lines={[`At the afterglow’s brightest wavelength, ${wavelengthText(peakMm)}, your body glows ${glowText(d.times)}.`]} fill={PINK} size={11} bold />

      {/* the plot frame, grid and ticks */}
      <rect x={PX} y={PY} width={PW} height={PH} fill="none" stroke={MUTED_COLOR} strokeWidth={1.5} />
      {B_X_TICKS.map((t) => (
        <g key={t.mm}>
          <line x1={xOfMm(t.mm)} y1={PY} x2={xOfMm(t.mm)} y2={PY + PH} stroke={MUTED_COLOR} strokeOpacity={0.25} />
          <SvgLines x={xOfMm(t.mm)} y={PY + PH + 20} lines={[t.label]} fill={MUTED_COLOR} size={10} anchor="middle" />
        </g>
      ))}
      {B_Y_TICKS.map((t) => (
        <g key={t.exp}>
          <line x1={PX} y1={yOfRel(10 ** t.exp)} x2={PX + PW} y2={yOfRel(10 ** t.exp)} stroke={MUTED_COLOR} strokeOpacity={0.25} />
          <SvgLines x={PX - 8} y={yOfRel(10 ** t.exp) + 4} lines={[t.label]} fill={MUTED_COLOR} size={10} anchor="end" />
        </g>
      ))}
      <SvgLines x={PX + PW / 2} y={PY + PH + 42} lines={['Wavelength. Longer waves are to the right.']} fill={MUTED_COLOR} size={10} bold anchor="middle" />
      <text transform={`translate(26 ${PY + PH / 2}) rotate(-90)`} fill={MUTED_COLOR} fontSize={10} fontWeight="bold" textAnchor="middle">
        Brightness, as a multiple of the afterglow’s brightest
      </text>

      {/* the afterglow's brightest wavelength */}
      <line x1={lineX} y1={PY} x2={lineX} y2={PY + PH} stroke={MUTED_COLOR} strokeWidth={1.5} strokeDasharray="4 3" />
      <SvgLines x={lineX + 6} y={PY + 14} lines={[`${wavelengthText(peakMm)}: the afterglow’s`, 'brightest wavelength']} fill={TEXT_COLOR} size={10} bold />

      {/* the two curves: the sky's afterglow (cyan) and the trial body (pink, drawn after) */}
      <path d={curvePath(AFTERGLOW_K)} fill="none" stroke={CYAN} strokeWidth={3} />
      <path d={curvePath(kelvin)} fill="none" stroke={PINK} strokeWidth={3} />
      <Diamond x={lineX} y={yOfRel(skyRel)} fill={CYAN} />
      {bodyInside ? (
        <Diamond x={lineX} y={yOfRel(bodyRel)} fill={PINK} />
      ) : (
        <g>
          <polygon points={`${lineX - 9},${PY + PH - 14} ${lineX + 9},${PY + PH - 14} ${lineX},${PY + PH - 2}`} fill={PINK} />
          <SvgLines x={lineX + 12} y={PY + PH - 6} lines={[`Off the bottom of the chart: ${glowText(d.times)}`]} fill={PINK} size={10} bold />
        </g>
      )}
      <SvgLines x={lineX + 12} y={yOfRel(skyRel) - 8} lines={['The sky’s afterglow']} fill={CYAN} size={10} bold />
      {bodyInside && <SvgLines x={lineX + 12} y={yOfRel(bodyRel) + (bodyRel < skyRel ? 16 : -8)} lines={[`Your body: ${glowText(d.times)}`]} fill={PINK} size={10} bold />}
      {/* where the trial body's own curve peaks, on the chart's edge, when it is inside it */}
      {bodyPeakMm >= 10 ** BX_LOG_MIN && bodyPeakMm <= 10 ** BX_LOG_MAX && (
        <SvgLines x={xOfMm(bodyPeakMm)} y={PY + PH + 58} lines={[`Your body’s own curve is highest at ${wavelengthText(bodyPeakMm)}`]} fill={PINK} size={10} bold anchor="middle" />
      )}

      {/* legend */}
      <line x1={26} y1={B_H - 26} x2={50} y2={B_H - 26} stroke={CYAN} strokeWidth={3} />
      <SvgLines x={58} y={B_H - 22} lines={[`The sky’s afterglow, ${kelvinText(AFTERGLOW_K)} (calculated here)`]} fill={TEXT_COLOR} size={10} />
      <line x1={380} y1={B_H - 26} x2={404} y2={B_H - 26} stroke={PINK} strokeWidth={3} />
      <SvgLines x={412} y={B_H - 22} lines={['Your trial body (imagined for the question)']} fill={TEXT_COLOR} size={10} />
    </svg>
  )
}

export function drawingCurvesCaption(): ReactNode {
  const n = planckNumbers()
  const peak = n.peakWavelengthMm
  const x20 = planckExponent(20, peak)
  const xSky = planckExponent(AFTERGLOW_K, peak)
  const t20 = detectorReadout(20).times
  const t300 = detectorReadout(300).times
  const lookFor: LookFor[] = [
    {
      look: 'the cyan curve (the afterglow) and the pink curve (your body), and which one is higher at the dashed line.',
      means: `the dashed line is the afterglow’s brightest wavelength, ${wavelengthText(peak)}. Where the pink curve is above the cyan one, your body glows more brightly than the sky there. For a body at ${kelvinText(300)} the pink curve is ${glowText(t300).replace(' times the sky’s glow', '')} times higher than the cyan one at that line.`,
      matters: 'a detector at that temperature would glow much more brightly than the sky it was trying to see. This is the idea behind the question: a detector has to be colder than the glow it measures.',
    },
    {
      look: 'where each curve is highest, and how the pink curve moves when you make your body colder.',
      means: 'a colder body’s curve is highest at longer waves, and the whole curve is lower. At very low temperatures the pink curve leaves the chart at short wavelengths, and the label at the bottom of the dashed line gives the number that is off the chart.',
      matters: 'a very cold body gives off almost nothing at the waves the afterglow gives off. This is the sense in which a very cold detector would not drown out the sky. It is a picture of the idea, not a model of Planck’s real detectors.',
    },
  ]
  return (
    <CaptionBlock
      title="Drawing B"
      intro="Two curves on one chart. Along the bottom is the wavelength of light, with longer waves to the right. Up the side is how bright a body’s own glow is at that wavelength, as a multiple of the afterglow’s brightest. Both scales are log scales: each step is ten times more."
      bullets={[
        <>
          <strong>The cyan curve</strong> is the real afterglow at {kelvinText(AFTERGLOW_K)}. It is highest at {wavelengthText(peak)}. <strong>The pink curve</strong> is a body at the temperature you chose with the detector slider or a jump button. It does not move when you change a guess.
        </>,
        <>
          <strong>The dashed vertical line</strong> marks the afterglow’s brightest wavelength, {wavelengthText(peak)}. <strong>The two diamonds</strong> where the curves meet that line give the glow of each body there. <strong>The pink label</strong> says how many times the sky’s glow your body’s is at that wavelength: the same number as in Picture 2, panel B.
        </>,
        <>
          <strong>If the pink diamond is missing</strong>, your body is so cold that its glow at that wavelength is off the bottom of the chart. A pink arrow at the bottom takes its place, with the number.
        </>,
        <>
          <strong>Units.</strong> “K” is kelvin; “mm” is a millimetre; “µm” is a micrometre, a thousandth of a millimetre. “10⁸” means 1 followed by eight zeros, and “10⁻⁴” means 1 divided by 10,000. There is no white in this drawing, because it carries no guess.
        </>,
      ]}
      worked={
        <>
          By Planck’s law, a body’s glow at one wavelength is proportional to 1 ÷ (eˣ − 1), where x = 0.01439 ÷ (wavelength × temperature) in metres and kelvin. At {wavelengthText(peak)}, the sky has x = {xSky.toFixed(2)}, so eˣ − 1 = {Math.expm1(xSky).toFixed(1)}. A body at {kelvinText(20)} has x = {x20.toFixed(3)}, so eˣ − 1 = {Math.expm1(x20).toFixed(3)}. The ratio is {Math.expm1(xSky).toFixed(1)} ÷ {Math.expm1(x20).toFixed(3)} = about{' '}
          {Math.round(t20)}. Choose {kelvinText(20)} and the pink label will say {glowText(t20)}.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Measured:</em> the afterglow’s temperature, by COBE’s FIRAS (Fixsen 2009). <em>Calculated here:</em> both curves, by Planck’s law with NIST’s exact constants. This is a simplified illustration of why a detector must be colder than the sky; it is not a model of Planck’s detectors, and it does not explain why exactly 0.1 K was needed. <em>Imagined for the question:</em> the pink temperature, which is your own trial value. It does not say that any real detector is like this.
        </>
      }
    />
  )
}
