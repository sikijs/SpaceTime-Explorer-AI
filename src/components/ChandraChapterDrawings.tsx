import type { ReactNode } from 'react'
import {
  BAND_KEV,
  CLUSTER_GAS_K,
  CLUSTER_RANGE_K,
  CORONA_K,
  exitAngleDeg,
  FOCAL_LENGTH_M,
  SHELLS,
  shellGrazingAngleDeg,
  shellReadout,
  temperatureFromKeV,
  temperatureReadout,
  TEMPERATURE_SLIDER_K,
} from '../physics/chandraChapter'
import { CaptionBlock } from './BlackHoleGrowthPictures'
import { CYAN, degreesText, Diamond, keVText, millionsText, MUTED_COLOR, svgStyle, SvgLines, TEXT_COLOR } from './ChandraChapterPictures'
import type { LookFor } from './WideBinariesExperiment'

// Our Eyes in Space, Chapter 2 (Chandra), Part 2: Drawing A (a gas temperature, the photon energy it gives and Chandra's band) and Drawing B (a side view of the nested mirror shells and their angles), with their captions.
// Spec: docs/experiments/our-eyes-in-space/chapter-02-chandra.md. All wording is Claude's DRAFT of 2026-12-21, for the owner's approval (CLAUDE.md §28.1). Every number is read from the physics module (CLAUDE.md §9).
// Colours: pink is the learner's own trial setting (CLAUDE.md §14), cyan is calculated here, grey is a reference. No white: these drawings carry no guess.

export const PINK = '#f472b6'

/** The temperature in millions of kelvin, written with a plural and as few digits as read well: 50e6 becomes "50 million kelvin", 1e5 "0.1 million kelvin". */
export const kelvinText = (kelvin: number) => `${millionsText(kelvin)} kelvin`

// ---- Drawing A: which gas does Chandra's energy band cover? ----
const A_W = 920
const A_H = 420
const A_X = 90
const A_WIDTH = 740
const A_Y = 200
const A_LOG_MIN = Math.log10(TEMPERATURE_SLIDER_K.min)
const A_LOG_MAX = Math.log10(TEMPERATURE_SLIDER_K.max)
const xOfT = (kelvin: number) => A_X + ((Math.log10(kelvin) - A_LOG_MIN) / (A_LOG_MAX - A_LOG_MIN)) * A_WIDTH
const A_TICKS: { kelvin: number; label: string }[] = [
  { kelvin: 1e5, label: '0.1 million' },
  { kelvin: 1e6, label: '1 million' },
  { kelvin: 1e7, label: '10 million' },
  { kelvin: 1e8, label: '100 million' },
  { kelvin: 1e9, label: '1,000 million' },
]
const A_ENERGY_TICKS = [0.01, 0.1, 1, 10]

export function DrawingTemperature({ kelvin }: { kelvin: number }) {
  const r = temperatureReadout(kelvin)
  const markX = xOfT(kelvin)
  const placeText = r.place === 'inside' ? 'inside Chandra’s band' : r.place === 'below' ? 'below Chandra’s band' : 'above Chandra’s band'
  const bandX0 = xOfT(r.bandLowK)
  const bandX1 = xOfT(r.bandHighK)
  const boxW = 340
  const boxX = Math.min(Math.max(markX - boxW / 2, 20), A_W - boxW - 20)
  return (
    <svg viewBox={`0 0 ${A_W} ${A_H}`} width="100%" style={svgStyle} role="img" aria-label="Drawing A: a gas temperature you chose, the typical photon energy it gives, and whether that energy falls inside Chandra's energy band">
      <SvgLines x={20} y={24} lines={[`Drawing A. Does Chandra’s band cover gas at ${kelvinText(kelvin)}?`]} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={42} lines={['Gas temperature along the top scale, and the typical photon energy the same gas gives (E ≈ kT) along the lower scale. Each step to the right is ten times more.']} fill={MUTED_COLOR} size={10} />

      {/* Chandra's band, as temperatures (cyan: calculated here) */}
      <rect x={bandX0} y={A_Y - 52} width={bandX1 - bandX0} height={44} fill={CYAN} fillOpacity={0.18} stroke={CYAN} strokeWidth={1.5} />
      <SvgLines x={(bandX0 + bandX1) / 2} y={A_Y - 34} lines={[`Chandra’s band: ${BAND_KEV.min} to ${BAND_KEV.max} keV`, `= ${millionsText(r.bandLowK)} to ${millionsText(r.bandHighK)} kelvin`]} fill={CYAN} size={10} bold anchor="middle" />

      {/* the temperature axis */}
      <line x1={A_X} y1={A_Y} x2={A_X + A_WIDTH} y2={A_Y} stroke={MUTED_COLOR} strokeWidth={2} />
      {A_TICKS.map((t) => (
        <g key={t.kelvin}>
          <line x1={xOfT(t.kelvin)} y1={A_Y - 6} x2={xOfT(t.kelvin)} y2={A_Y + 6} stroke={MUTED_COLOR} />
          <SvgLines x={xOfT(t.kelvin)} y={A_Y + 22} lines={[t.label]} fill={MUTED_COLOR} size={10} anchor="middle" />
        </g>
      ))}
      <SvgLines x={A_X} y={A_Y + 40} lines={['Gas temperature, in kelvin (a log scale)']} fill={MUTED_COLOR} size={10} bold />

      {/* the energy scale on the same positions */}
      <line x1={A_X} y1={A_Y + 62} x2={A_X + A_WIDTH} y2={A_Y + 62} stroke={MUTED_COLOR} strokeWidth={1} />
      {A_ENERGY_TICKS.map((e) => (
        <g key={e}>
          <line x1={xOfT(temperatureFromKeV(e))} y1={A_Y + 56} x2={xOfT(temperatureFromKeV(e))} y2={A_Y + 68} stroke={MUTED_COLOR} />
          <SvgLines x={xOfT(temperatureFromKeV(e))} y={A_Y + 82} lines={[`${e} keV`]} fill={MUTED_COLOR} size={10} anchor="middle" />
        </g>
      ))}
      <SvgLines x={A_X} y={A_Y + 98} lines={['Photon energy, in keV']} fill={MUTED_COLOR} size={10} bold />

      {/* references (grey): the Sun's corona, and cluster gas */}
      <Diamond x={xOfT(CORONA_K)} y={A_Y} fill={MUTED_COLOR} />
      <line x1={xOfT(CORONA_K)} y1={A_Y + 9} x2={xOfT(CORONA_K)} y2={A_Y + 120} stroke={MUTED_COLOR} strokeWidth={1.5} strokeDasharray="3 3" />
      <SvgLines x={xOfT(CORONA_K) - 8} y={A_Y + 134} lines={[`The Sun’s corona, ${millionsText(CORONA_K)} kelvin:`, `${keVText(temperatureReadout(CORONA_K).energyKeV)}`]} fill={TEXT_COLOR} size={10} bold anchor="end" />
      <rect x={xOfT(CLUSTER_RANGE_K.min)} y={A_Y - 4} width={xOfT(CLUSTER_RANGE_K.max) - xOfT(CLUSTER_RANGE_K.min)} height={8} fill={MUTED_COLOR} fillOpacity={0.6} />
      <Diamond x={xOfT(CLUSTER_GAS_K)} y={A_Y} fill={MUTED_COLOR} />
      <line x1={xOfT(CLUSTER_GAS_K)} y1={A_Y + 9} x2={xOfT(CLUSTER_GAS_K)} y2={A_Y + 120} stroke={MUTED_COLOR} strokeWidth={1.5} strokeDasharray="3 3" />
      <SvgLines x={xOfT(CLUSTER_GAS_K) + 8} y={A_Y + 134} lines={[`Cluster gas, ${CLUSTER_RANGE_K.min / 1e6} to ${CLUSTER_RANGE_K.max / 1e6} million (the bar),`, `${millionsText(CLUSTER_GAS_K)} (the diamond): ${keVText(temperatureReadout(CLUSTER_GAS_K).energyKeV)}`]} fill={TEXT_COLOR} size={10} bold />

      {/* the learner's trial temperature (pink), above the band */}
      <line x1={markX} y1={A_Y - 52} x2={markX} y2={A_Y - 6} stroke={PINK} strokeWidth={3} />
      <Diamond x={markX} y={A_Y} fill={PINK} />
      <line x1={markX} y1={A_Y - 52} x2={markX} y2={A_Y - 74} stroke={PINK} strokeWidth={2} />
      <rect x={boxX} y={A_Y - 130} width={boxW} height={56} rx={4} fill="#0b1020" stroke={PINK} strokeWidth={2.5} />
      <SvgLines x={boxX + boxW / 2} y={A_Y - 112} lines={['YOUR TRIAL GAS:', `${kelvinText(kelvin)} gives ${keVText(r.energyKeV)} per photon`, `${placeText}`]} fill={PINK} size={11} bold anchor="middle" />

      {/* legend */}
      <Diamond x={34} y={A_H - 26} fill={PINK} />
      <SvgLines x={50} y={A_H - 22} lines={['Your trial temperature']} fill={TEXT_COLOR} size={10} />
      <rect x={210} y={A_H - 32} width={22} height={12} fill={CYAN} fillOpacity={0.18} stroke={CYAN} strokeWidth={1.5} />
      <SvgLines x={240} y={A_H - 22} lines={['Chandra’s band (calculated here)']} fill={TEXT_COLOR} size={10} />
      <Diamond x={460} y={A_H - 26} fill={MUTED_COLOR} />
      <SvgLines x={476} y={A_H - 22} lines={['A real case, for scale']} fill={TEXT_COLOR} size={10} />
    </svg>
  )
}

export function drawingTemperatureCaption(): ReactNode {
  const corona = temperatureReadout(CORONA_K)
  const cluster = temperatureReadout(CLUSTER_GAS_K)
  const band = temperatureReadout(CLUSTER_GAS_K)
  const lookFor: LookFor[] = [
    {
      look: 'the pink diamond, and whether it sits inside the cyan band.',
      means: `the band is the temperatures whose kT lies between ${BAND_KEV.min} and ${BAND_KEV.max} keV: ${millionsText(band.bandLowK)} to ${millionsText(band.bandHighK)} kelvin. A gas inside it gives photons that Chandra’s main camera is built to record. At the starting setting, ${kelvinText(CLUSTER_GAS_K)}, the photon energy is ${keVText(cluster.energyKeV)}.`,
      matters: `the band spans a factor of about ${Math.round(band.bandHighK / band.bandLowK)} in temperature, so one telescope sees a very wide range of hot gas, from the corona’s neighbourhood to the hottest cluster gas.`,
    },
    {
      look: 'the grey diamond for the Sun’s corona, just left of the band.',
      means: `gas at ${millionsText(CORONA_K)} kelvin gives about ${keVText(corona.energyKeV)} per photon, a little below the band’s lower edge of ${BAND_KEV.min} keV.`,
      matters: 'the band begins just above the corona’s energy. Gas has to be hot to give off X-rays that Chandra records. The Chandra X-ray Center also says the corona is too close and bright for Chandra to look at.',
    },
    {
      look: 'the two scales, one above the other, and the pink diamond’s place on both.',
      means: 'the same position reads as a temperature on the upper scale and as an energy on the lower scale. Moving the pink diamond a step to the right makes the gas ten times hotter and each photon ten times more energetic.',
      matters: 'it is the ladder this chapter is about: the hotter the gas, the more energy each particle of light carries.',
    },
  ]
  return (
    <CaptionBlock
      title="Drawing A"
      intro="One scale of gas temperatures, from 0.1 million to 1,000 million kelvin, and the energy of the typical X-ray photon that each temperature gives. A shaded band shows the energies that Chandra’s main camera is built for. You choose the temperature with the slider or the buttons above the drawing; nothing else changes it."
      bullets={[
        <>
          <strong>The upper line</strong> is the gas temperature in kelvin. Each step to the right is ten times hotter, so one scale can hold a corona and a galaxy cluster together. <strong>The lower line</strong> gives the typical photon energy at the same places, in keV, by E ≈ kT.
        </>,
        <>
          <strong>The cyan band</strong> is Chandra’s band written as temperatures. <strong>The grey diamonds and the grey bar</strong> are real cases for scale: the Sun’s corona, cluster gas at 50 million kelvin and the whole 30 to 100 million range the Chandra X-ray Center gives for cluster gas. Dashed lines join each
          diamond to its label.
        </>,
        <>
          <strong>The pink diamond and its YOUR TRIAL GAS box</strong> are the temperature you chose. Pink is always your own setting, and it is not a guess: it changes only this drawing.
        </>,
        <>
          <strong>Units.</strong> A kelvin is a step of one degree on a scale that starts at the coldest possible temperature; at millions of kelvin it matches Celsius for all practical purposes. A keV is a thousand electron-volts.
        </>,
      ]}
      worked={
        <>
          Move the pink diamond to {kelvinText(1e7)}: E ≈ 8.617 × 10⁻⁵ × 10,000,000 = {Math.round(temperatureReadout(1e7).energyKeV * 1000)} eV = {keVText(temperatureReadout(1e7).energyKeV)}. That is inside the band, because {BAND_KEV.min} keV is less than {keVText(temperatureReadout(1e7).energyKeV)}, which is less than {BAND_KEV.max} keV.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Measured, by the Chandra X-ray Center:</em> the temperatures of the Sun’s corona and of cluster gas. <em>Stated, in the Center’s specifications:</em> the band, {BAND_KEV.min} to {BAND_KEV.max} keV for the main camera. <em>Calculated here:</em> every energy, by E ≈ kT with NIST’s exact constant, and the band as
          temperatures; no official page states the link between temperature and photon energy, so it is this page’s own rule of thumb. <em>Imagined:</em> the temperature you choose. These are your own trial values: they do not say that any real gas is like this.
        </>
      }
    />
  )
}

// ---- Drawing B: the nested shells, seen from the side ----
const B_W = 920
const B_H = 450
const B_X0 = 240 // where the shells begin
const B_LENGTH_M = 0.84 // each shell is about 84 cm long (Observatory Guide)
const B_XF = 860 // the focus
const B_Y0 = 225 // the optical axis
const B_STRETCH = 4 // heights are stretched this many times so that the shells can be seen
const B_PX_PER_M = (B_XF - B_X0) / (FOCAL_LENGTH_M + B_LENGTH_M / 2) // so that the focus is one focal length beyond the middle of the shells, at B_XF
const yOfRadius = (radiusM: number) => radiusM * B_PX_PER_M * B_STRETCH
const B_LENGTH_PX = B_LENGTH_M * B_PX_PER_M

export function DrawingShells({ widthM }: { widthM: number }) {
  const trial = shellReadout(widthM)
  const mid = B_X0 + B_LENGTH_PX / 2
  const trialY = yOfRadius(trial.radiusM)
  const barrel = (radiusM: number, colour: string, strokeWidth: number, opacity = 1) => (
    <>
      <line x1={B_X0} y1={B_Y0 - yOfRadius(radiusM)} x2={B_X0 + B_LENGTH_PX} y2={B_Y0 - yOfRadius(radiusM)} stroke={colour} strokeWidth={strokeWidth} strokeOpacity={opacity} strokeLinecap="round" />
      <line x1={B_X0} y1={B_Y0 + yOfRadius(radiusM)} x2={B_X0 + B_LENGTH_PX} y2={B_Y0 + yOfRadius(radiusM)} stroke={colour} strokeWidth={strokeWidth} strokeOpacity={opacity} strokeLinecap="round" />
    </>
  )
  return (
    <svg viewBox={`0 0 ${B_W} ${B_H}`} width="100%" style={svgStyle} role="img" aria-label="Drawing B: a side view of Chandra's four nested mirror shells and a shell of the width you chose, with the angle at which X-rays meet each, and the rays running to a common focus">
      <SvgLines x={20} y={24} lines={[`Drawing B. The nested shells, and a trial shell ${Number(widthM.toPrecision(3))} m wide: ${degreesText(trial.angleDeg)}`]} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={42} lines={['A side view. X-rays come in from the left, skim along a shell, and run on to the focus at the right. Heights are stretched four times so that the shells can be seen.']} fill={MUTED_COLOR} size={10} />

      {/* the optical axis */}
      <line x1={40} y1={B_Y0} x2={B_XF + 30} y2={B_Y0} stroke={MUTED_COLOR} strokeWidth={1} strokeDasharray="6 4" />

      {/* the rays: in from the left along each shell, then straight to the focus (cyan for the real shells) */}
      {SHELLS.map((s) => {
        const y = yOfRadius(s.diameterM / 2)
        return (
          <g key={`ray${s.id}`}>
            <line x1={B_X0 - 70} y1={B_Y0 - y} x2={B_X0} y2={B_Y0 - y} stroke={CYAN} strokeWidth={1} strokeOpacity={0.55} />
            <line x1={mid} y1={B_Y0 - y} x2={B_XF} y2={B_Y0} stroke={CYAN} strokeWidth={1} strokeOpacity={0.55} />
            <line x1={B_X0 - 70} y1={B_Y0 + y} x2={B_X0} y2={B_Y0 + y} stroke={CYAN} strokeWidth={1} strokeOpacity={0.55} />
            <line x1={mid} y1={B_Y0 + y} x2={B_XF} y2={B_Y0} stroke={CYAN} strokeWidth={1} strokeOpacity={0.55} />
          </g>
        )
      })}
      {/* the trial shell's ray (pink), under the shells */}
      <line x1={B_X0 - 70} y1={B_Y0 - trialY} x2={B_X0} y2={B_Y0 - trialY} stroke={PINK} strokeWidth={2} strokeDasharray="4 3" />
      <line x1={mid} y1={B_Y0 - trialY} x2={B_XF} y2={B_Y0} stroke={PINK} strokeWidth={2} strokeDasharray="4 3" />

      {/* the trial shell (pink, drawn wide so that it shows even over a real shell), then the four real shells (cyan) */}
      {barrel(trial.radiusM, PINK, 8, 0.6)}
      {SHELLS.map((s) => (
        <g key={`shell${s.id}`}>{barrel(s.diameterM / 2, CYAN, 3)}</g>
      ))}

      {/* labels for the real shells, at the left of the incoming rays, upper half */}
      {SHELLS.map((s) => (
        <SvgLines key={`lab${s.id}`} x={B_X0 - 78} y={B_Y0 - yOfRadius(s.diameterM / 2) + 3} lines={[`Shell ${s.id}, ${s.diameterM} m: ${shellGrazingAngleDeg(s.id).toFixed(3)}°`]} fill={CYAN} size={10} bold anchor="end" />
      ))}

      {/* the focus and the mirrors' place */}
      <Diamond x={B_XF} y={B_Y0} fill={CYAN} />
      <SvgLines x={B_XF} y={B_Y0 + 30} lines={['The focus: where the cameras are,', `${FOCAL_LENGTH_M} m from the mirrors`]} fill={TEXT_COLOR} size={10} bold anchor="end" />
      <SvgLines x={B_X0 + B_LENGTH_PX / 2} y={B_Y0 + yOfRadius(SHELLS[0].diameterM / 2) + 26} lines={['The four shells,', 'each about 84 cm long']} fill={TEXT_COLOR} size={10} bold anchor="middle" />

      {/* the learner's trial shell label (pink) */}
      <rect x={B_X0 + 230} y={56} width={400} height={44} rx={4} fill="#0b1020" stroke={PINK} strokeWidth={2.5} />
      <SvgLines x={B_X0 + 430} y={74} lines={['YOUR TRIAL SHELL:', `${Number(widthM.toPrecision(3))} m wide, ${degreesText(trial.angleDeg)} from the surface${trial.realShellId === null ? ' (an imagined width)' : ` (the real shell ${trial.realShellId})`}`]} fill={PINK} size={11} bold anchor="middle" />

      {/* legend */}
      <line x1={26} y1={B_H - 26} x2={52} y2={B_H - 26} stroke={CYAN} strokeWidth={3} />
      <SvgLines x={60} y={B_H - 22} lines={['The four real shells (calculated here)']} fill={TEXT_COLOR} size={10} />
      <line x1={300} y1={B_H - 26} x2={326} y2={B_H - 26} stroke={PINK} strokeWidth={6} strokeOpacity={0.6} />
      <SvgLines x={334} y={B_H - 22} lines={['Your trial shell']} fill={TEXT_COLOR} size={10} />
      <line x1={460} y1={B_H - 26} x2={486} y2={B_H - 26} stroke={CYAN} strokeWidth={1} strokeOpacity={0.55} />
      <SvgLines x={494} y={B_H - 22} lines={['An X-ray’s path, in and then to the focus']} fill={TEXT_COLOR} size={10} />
    </svg>
  )
}

export function drawingShellsCaption(): ReactNode {
  const outer = SHELLS[0]
  const inner = SHELLS[3]
  const lookFor: LookFor[] = [
    {
      look: 'the four cyan barrels, from the outermost at the top and bottom to the innermost near the axis, and the angle beside each.',
      means: `the shells are ${outer.diameterM}, ${SHELLS[1].diameterM}, ${SHELLS[2].diameterM} and ${inner.diameterM} m wide, and the angles are ${shellGrazingAngleDeg(outer.id).toFixed(3)}, ${shellGrazingAngleDeg(SHELLS[1].id).toFixed(3)}, ${shellGrazingAngleDeg(SHELLS[2].id).toFixed(3)} and ${shellGrazingAngleDeg(inner.id).toFixed(3)} degrees. A narrower shell is met at a shallower angle.`,
      matters: 'each shell works at its own very shallow angle, and all of them are under one degree. That is why a barrel, lying almost along the beam, is the right shape.',
    },
    {
      look: 'the thin cyan lines that run from each shell to the diamond at the right.',
      means: `an X-ray that skims along a shell goes on, in a straight line, to the same point ${FOCAL_LENGTH_M} m away, whichever shell it met. The outermost shell’s ray leaves at ${exitAngleDeg(outer.diameterM / 2).toFixed(2)} degrees to the axis, which is four times its angle of ${shellGrazingAngleDeg(outer.id).toFixed(3)}.`,
      matters: 'all the shells bring their X-rays to one focus, so nesting them adds up what they catch. The tutor comes back to why the turn is four times the angle.',
    },
    {
      look: 'the pink barrel, and the angle written in its YOUR TRIAL SHELL box.',
      means: 'the width you chose, with the angle that the rule gives for it. Moving the slider changes only this barrel and its ray; the four cyan shells do not move.',
      matters: 'it shows that the angle follows the width: a wider shell is met at a larger angle, a narrower one at a smaller angle, for the same focal length.',
    },
  ]
  return (
    <CaptionBlock
      title="Drawing B"
      intro="A side view of Chandra’s mirror shells, as if cut along the axis. The dashed line along the middle is the axis; the X-rays travel from left to right. You choose the width of a trial shell with the slider or the buttons above the drawing; nothing else changes it."
      bullets={[
        <>
          <strong>The cyan barrels</strong> are the four real shells, drawn as the top and bottom edges of each barrel, each about 84 centimetres long. The label to the left of each gives its width and the angle at which X-rays meet it. <strong>The thin cyan lines</strong> are the paths of X-rays: in from the left,
          along the shell, then on to the focus.
        </>,
        <>
          <strong>The diamond at the right</strong> is the focus, where the cameras sit. It is {FOCAL_LENGTH_M} metres from the mirrors, far further than the picture can show to scale, so the heights are stretched four times to let the shells be seen.
        </>,
        <>
          <strong>The pink barrel and its YOUR TRIAL SHELL box</strong> are the width you chose. Pink is always your own setting, and it is not a guess: it changes only this drawing.
        </>,
        <>
          <strong>Units.</strong> “Focal length” is the distance from the mirrors to the focus. A degree is 1/360 of a full turn; the angles here are all under one degree.
        </>,
      ]}
      worked={
        <>
          For the narrowest real shell, {inner.diameterM} m wide, the radius is {(inner.diameterM / 2).toFixed(3)} m, so r ÷ 4f = {(inner.diameterM / 2).toFixed(3)} ÷ {(4 * FOCAL_LENGTH_M).toFixed(2)} = {((inner.diameterM / 2) / (4 * FOCAL_LENGTH_M)).toFixed(4)} radians, which is {degreesText(shellGrazingAngleDeg(inner.id))}. For the outermost, {outer.diameterM} m wide, the
          same rule gives {degreesText(shellGrazingAngleDeg(outer.id))}.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Stated, in NASA’s Chandra Proposers’ Observatory Guide (Table 4.1):</em> the four shells’ widths, the focal length of {FOCAL_LENGTH_M} m and the shells’ length (about 84 cm). <em>Calculated here:</em> every angle, by the usual rule for this kind of mirror (angle ≈ r ÷ 4f), which is an approximation; the
          guide gives no grazing angle and no page states the rule. <em>Drawn for the picture, not measured:</em> the paths of the X-rays are straight lines from each shell to the focus, and the heights are stretched four times. <em>Imagined:</em> any trial width other than the four real ones. These are your own trial
          values: they do not say that Chandra has a shell of that width.
        </>
      }
    />
  )
}
