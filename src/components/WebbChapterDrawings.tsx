import type { ReactNode } from 'react'
import { COLOUR_SLIDER_NM, HUBBLE_RANGE, landing, MOM_Z14, trialWaveWindowNm, wavesInWindow, WEBB_PART_TWO_DEFAULTS, WEBB_RANGE } from '../physics/webbChapter'
import { CaptionBlock } from './BlackHoleGrowthPictures'
import { CYAN, MUTED_COLOR, SvgLines, svgStyle, TEXT_COLOR, Diamond } from './ChandraChapterPictures'
import { LandingLineFor, micrometreText, P1_W, VIOLET, VisibleBandDefs, WaveRow } from './WebbChapterPictures'
import type { LookFor } from './WideBinariesExperiment'

// Our Eyes in Space, Chapter 6 (Webb), Part 2: Drawing A (where a trial colour lands for a trial redshift) and Drawing B (the same stretch as waves). The settings are the learner's own trial values: they change these
// two drawings and nothing else, and the guesses change neither (CLAUDE.md §14). Wording is Claude's DRAFT of 2026-12-23, for the owner's approval (CLAUDE.md §28.1). Every number comes from the physics module (§9).

/** An approximate colour for a wavelength in nanometres, for the dot only: violet for ultraviolet, a rainbow colour for visible light, dark red for infrared. */
export function colourOfWavelength(nm: number): string {
  if (nm < 380) return VIOLET
  if (nm < 490) return '#3b82f6'
  if (nm < 570) return '#22c55e'
  if (nm < 600) return '#eab308'
  if (nm <= 700) return '#ef4444'
  return '#b91c1c'
}

/** What kind of light a wavelength is, in plain words. */
export function kindOfLight(nm: number): string {
  if (nm < 380) return 'ultraviolet'
  if (nm <= 700) return 'visible'
  return 'infrared'
}

const fmt = (x: number) => x.toLocaleString('en-US', { maximumFractionDigits: 1 })
const sig = (x: number, digits = 4) => Number(x.toPrecision(digits)).toLocaleString('en-US', { maximumFractionDigits: 6 })

// ---- Drawing A ----
const A_H = 570
const A_AXIS_Y = 330

export function DrawingLanding({ z, emittedNm }: { z: number; emittedNm: number }) {
  const l = landing(emittedNm, z)
  const colour = colourOfWavelength(emittedNm)
  return (
    <svg viewBox={`0 0 ${P1_W} ${A_H}`} width="100%" style={svgStyle} role="img" aria-label="Drawing A: a wavelength scale from 0.1 to 30 micrometres with the ranges that NASA states for Hubble and Webb, the learner's chosen colour at the place where it leaves the galaxy, and the place where it arrives for the learner's chosen redshift">
      <VisibleBandDefs />
      <SvgLines x={20} y={24} lines={['Drawing A. Where does light of your chosen colour land for your chosen redshift?']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={42} lines={['Your trial values, not measured ones. Wavelength in micrometres; each step to the right is a multiple (a log scale).']} fill={MUTED_COLOR} size={10} />
      <LandingLineFor l={l} colour={colour} startTitle={`Your ${kindOfLight(emittedNm)} light leaves at`} arrivalNote="(calculated here, for your trial values)" axisY={A_AXIS_Y} />
      <circle cx={34} cy={A_H - 24} r={7} fill={colour} />
      <SvgLines x={48} y={A_H - 20} lines={['Where your colour starts (a trial value)']} fill={TEXT_COLOR} size={10} />
      <Diamond x={330} y={A_H - 24} fill={CYAN} />
      <SvgLines x={346} y={A_H - 20} lines={['Where it arrives (calculated here)']} fill={TEXT_COLOR} size={10} />
    </svg>
  )
}

export function drawingLandingCaption(): ReactNode {
  const start = landing(WEBB_PART_TWO_DEFAULTS.emittedNm, WEBB_PART_TWO_DEFAULTS.z)
  const lookFor: LookFor[] = [
    {
      look: 'the dot and the diamond, when you slide the redshift to 0.',
      means: 'the diamond sits exactly on the dot: with no stretch, the light arrives at the wavelength at which it left. As you raise the redshift, the diamond moves to the right and the cyan arrow gets longer.',
      matters: 'it shows that the redshift is what moves the light, and that the more space has grown while the light travelled, the further the light is carried to the long-wave side.',
    },
    {
      look: 'the diamond against the grey and violet bars, as you change the redshift or the colour.',
      means: `the diamond is inside or outside each telescope’s range as NASA states it. With the starting values (light of ${start.emittedNm} nm from a galaxy of redshift ${start.z}) it arrives at ${micrometreText(start.observedUm)}, which is outside Hubble’s range (up to ${HUBBLE_RANGE.toUm} micrometres), inside Webb’s, and under MIRI’s bar.`,
      matters: 'it shows which instruments cover the light you chose. The drawing does not say whether any telescope could or could not find a galaxy; it shows only where the light lands against the stated ranges.',
    },
    {
      look: 'the number in the arrow’s label as you move the redshift jump buttons, for example from the later value for JADES-GS-z14-0 to MoM-z14.',
      means: 'the stretch factor is always the redshift plus 1, so a small change in redshift makes a small change in the stretch.',
      matters: 'the two values that the pages give for the same galaxy (14.32 and 14.18) are close, and their landing places are close too. The pages’ disagreement does not change the picture much.',
    },
  ]
  return (
    <CaptionBlock
      title="Drawing A"
      intro="The same line of wavelengths as in Pictures 1 and 2, now for the redshift and the colour that you choose above it. It changes when you change a setting, and it is the only picture with this line that does."
      bullets={[
        <>
          <strong>The line of numbers, the rainbow band and the grey and violet bars</strong> are as in Picture 1: wavelengths in micrometres, visible light from 0.38 to 0.70, and the ranges that NASA states for Hubble ({HUBBLE_RANGE.fromUm} to {HUBBLE_RANGE.toUm}) and Webb ({WEBB_RANGE.fromUm} to {WEBB_RANGE.toUm}) and its instruments.
        </>,
        <>
          <strong>The coloured dot</strong> is where your chosen colour starts. Its colour is only a guide: violet for ultraviolet, a rainbow colour for visible light. <strong>The cyan diamond</strong> is where that light arrives for your chosen redshift. <strong>The cyan arrow</strong> joins them, and its label says how many times longer every wave has become.
        </>,
        <>
          <strong>No white marks.</strong> Your guesses from Part 1 are not drawn here, because this drawing follows your settings and your guesses are about the starting values only.
        </>,
      ]}
      worked={
        <>
          With the starting values, light of {start.emittedNm} nm from a galaxy of redshift {start.z} is stretched {start.stretch.toFixed(2)} times and arrives at {start.emittedNm} × {start.stretch.toFixed(2)} = {fmt(start.observedNm)} nm, which is {micrometreText(start.observedUm)}. Set the redshift to 0 and the stretch is 1, so {start.emittedNm} × 1 = {start.emittedNm} nm: no change.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Stated by NASA and ESA:</em> the ranges, and the redshifts of the three jump buttons ({MOM_Z14.z} for MoM-z14, and 14.32 and 14.18 for JADES-GS-z14-0, which NASA and ESA and two later papers give). <em>Calculated here:</em> the stretch and every arrival wavelength. <em>Imagined for the question:</em> any redshift or colour that you choose with a slider, and the colour of the dot. These are your own trial values and do not say that any real galaxy is like this.
        </>
      }
    />
  )
}

// ---- Drawing B ----
const B_H = 370

export function DrawingWaves({ z, emittedNm }: { z: number; emittedNm: number }) {
  const l = landing(emittedNm, z)
  const colour = colourOfWavelength(emittedNm)
  const windowNm = trialWaveWindowNm(l.observedNm)
  const rowA = 120
  const rowB = 250
  return (
    <svg viewBox={`0 0 ${P1_W} ${B_H}`} width="100%" style={svgStyle} role="img" aria-label="Drawing B: the light of the learner's chosen colour as waves, as it left the galaxy and as it arrives for the learner's chosen redshift, drawn to one scale">
      <SvgLines x={20} y={24} lines={['Drawing B. The waves of your chosen colour, as they left and as they arrive']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={42} lines={[`Your trial values, not measured ones. The length shown is ${fmt(windowNm)} nm and changes with your settings: it is always 1.25 arriving waves long. Both rows are drawn to the same scale.`]} fill={MUTED_COLOR} size={10} />
      <SvgLines x={70} y={rowA - 32} lines={[`As it left the galaxy: ${kindOfLight(emittedNm)}, ${fmt(emittedNm)} nm. About ${wavesInWindow(l.emittedNm, windowNm).toFixed(1)} waves fit in this length.`]} fill={colour} size={10.5} bold />
      <WaveRow cy={rowA} wavelengthNm={l.emittedNm} stroke={colour} windowNm={windowNm} bracketLabel={`one wave = ${fmt(l.emittedNm)} nm`} />
      <SvgLines x={70} y={rowB - 32} lines={[`As it arrives at Webb: ${kindOfLight(l.observedNm)}, ${fmt(l.observedNm)} nm (calculated here). ${wavesInWindow(l.observedNm, windowNm).toFixed(2)} waves fit in the same length.`]} fill={CYAN} size={10.5} bold />
      <WaveRow cy={rowB} wavelengthNm={l.observedNm} stroke={CYAN} windowNm={windowNm} bracketLabel={`one wave = ${fmt(l.observedNm)} nm`} />
      <SvgLines x={70} y={rowB + 70} lines={[z === 0 ? 'No stretch: the two waves are the same length.' : `The lower wave is ${l.stretch.toFixed(2)} times as long as the upper one (calculated here).`]} fill={CYAN} size={10.5} bold />
    </svg>
  )
}

export function drawingWavesCaption(): ReactNode {
  const start = landing(WEBB_PART_TWO_DEFAULTS.emittedNm, WEBB_PART_TWO_DEFAULTS.z)
  const window = trialWaveWindowNm(start.observedNm)
  const lookFor: LookFor[] = [
    {
      look: 'the two brackets, one under each wave.',
      means: `each bracket is one wave, from one crest to the next. With the starting values the upper one is ${fmt(start.emittedNm)} nm and the lower one is ${fmt(start.observedNm)} nm, which is ${start.stretch.toFixed(2)} times as long.`,
      matters: 'it is the stretch as a length you can compare by eye: the redshift plus 1 is how many times longer the lower bracket is than the upper one.',
    },
    {
      look: 'how many waves of the upper row fit in the length shown.',
      means: `the lower wave is always drawn about 1.25 waves long, so the upper row holds about 1.25 × (1 + z) waves: ${wavesInWindow(start.emittedNm, window).toFixed(1)} with the starting values. At redshift 0 the two rows match.`,
      matters: 'counting waves is a second way to see the same factor: the stretch is the number of waves that were squeezed into the space of one.',
    },
    {
      look: 'the length shown at the top of the drawing, as you change the settings.',
      means: 'the drawing chooses its own length so that the arriving wave is always in view. It is not the same length from one setting to the next, which is why the waves look the same size on the screen while the numbers change.',
      matters: 'compare the brackets and the numbers, not the size of the waves on the screen: the numbers are the real comparison.',
    },
  ]
  return (
    <CaptionBlock
      title="Drawing B"
      intro="The light you chose in Drawing A, drawn as waves: the wave as it left the galaxy above, the same wave as it arrives below, to one scale. It changes with your settings."
      bullets={[
        <>
          <strong>The upper wave</strong> is the light as it left the galaxy, in your chosen colour (violet for ultraviolet, a rainbow colour for visible light). <strong>The cyan wave below it</strong> is the same light as it arrives. <strong>The bracket under each wave</strong> marks one wavelength, and its label gives the length in nanometres.
        </>,
        <>
          <strong>The wavy lines are drawn by this page.</strong> Their height is only for show, and the length shown along the line is a drawing choice that follows your settings.
        </>,
      ]}
      worked={
        <>
          With the starting values the wave left at {fmt(start.emittedNm)} nm and arrives at {fmt(start.observedNm)} nm. {fmt(start.observedNm)} ÷ {fmt(start.emittedNm)} = {(start.observedNm / start.emittedNm).toFixed(2)}, which is 1 + {start.z}.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Stated by NASA and ESA:</em> the redshifts of the three jump buttons. <em>Calculated here:</em> the arrival wavelength, the stretch and every count of waves. <em>Drawn here:</em> the waves, to a scale and a height that this page chose. <em>Imagined for the question:</em> any redshift or colour that you choose with a slider. The slider for colour runs from {COLOUR_SLIDER_NM.min} to {COLOUR_SLIDER_NM.max} nm, which is from far ultraviolet to a little beyond the red end of visible light. These are your own trial values and do not say that any real galaxy is like this.
        </>
      }
    />
  )
}

export { sig, VIOLET }
