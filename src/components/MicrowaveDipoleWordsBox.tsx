import type { CSSProperties } from 'react'
import {
  ABSOLUTE_ZERO_CELSIUS,
  KINEMATIC_ALPHA_RANGE,
  KINEMATIC_X_RANGE,
  MEASURED_SPEED_KM_S,
  MICROWAVE_TEMPERATURE_K,
  PLANCK_DIPOLE_AMPLITUDE_UK,
  QUASAR_EXPECTED_AMPLITUDE,
  QUASAR_OBSERVED_AMPLITUDE,
  SPEED_OF_LIGHT_KM_S,
  celsiusOfKelvin,
  dipole,
  firstOrderAmplitudeK,
  kinematicDipole,
  kinematicDipoleRange,
  speedFromAmplitudeKmS,
} from '../physics/microwaveDipole'

// Evidence and Imagination, Experiment 7, audit (Gravity 7 pass), Stage 2: the collapsed "Words and formulas" box (rule of 2026-11-07).
// Wording: docs/audit/evidence-and-imagination/07-draft-wording-stage2.md, section G3 (owner's "all defaults", 2026-12-06).
// The words and two formulas (kelvin to Celsius, millikelvin to kelvin) show from the start, with neutral examples. The word "dipole" and formulas 3 to 7 (beta, the temperature in a direction, the first-order size, the
// ratio, the quasar formula) show only after Run has finished, because they give or hint at the two answers and at the pattern itself (CLAUDE.md §12). Every number comes from the physics module (CLAUDE.md §9).
// Sources: T(theta) is Eq. 13 and the first-order size Eq. 14 of the Colloquium (Secrest and others, arXiv:2505.23526, text read 2026-12-06); D = [2 + x(1 + alpha)] beta is its Eq. 21 (Ellis and Baldwin 1984) and the ranges
// of x and alpha are the ones its figure shades; the speed 369.82 km/s agrees with the Planck 2018 overview (arXiv:1807.06205). Blackbody, microkelvin, quasar and the plain meanings are this page's own wording.

const entry: CSSProperties = { marginBottom: '0.4rem' }
const subhead: CSSProperties = { margin: '0.75rem 0 0.25rem', fontWeight: 'bold' }
const n2 = (x: number) => x.toFixed(2)
const n4 = (x: number) => x.toFixed(4)
const n6 = (x: number) => x.toFixed(6)
const n7 = (x: number) => x.toFixed(7)
const spaced = (x: number) => String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, ',')

export function MicrowaveDipoleWordsBox({ afterRun }: { afterRun: boolean }) {
  const d = dipole(MEASURED_SPEED_KM_S)
  const range = kinematicDipoleRange(d.beta)
  const firstOrderMk = firstOrderAmplitudeK(MEASURED_SPEED_KM_S) * 1000
  const speedBack = speedFromAmplitudeKmS(firstOrderMk * 1000)
  const zeroRounded = Math.round(Math.abs(ABSOLUTE_ZERO_CELSIUS) * 100) / 100
  return (
    <details style={{ margin: '0.75rem 0 1rem', padding: '0.5rem 0.75rem', border: '1px solid #ccc', borderRadius: '6px', fontSize: '0.875rem' }}>
      <summary style={{ cursor: 'pointer', fontWeight: 'bold' }}>Words and formulas</summary>
      <p style={{ margin: '0.5rem 0 0' }}>
        {afterRun
          ? 'The words and all the formulas are shown now that the run has finished.'
          : 'The words are here from the start, with the formulas that do not give away your predictions. More words and formulas appear in this box after the run.'}
      </p>
      <p style={subhead}>Words</p>
      <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
        <li style={entry}>
          <strong>Cosmic microwave background:</strong> the oldest light there is, left over from the early universe and reaching us from every direction in the sky. Its waves are microwaves, which our eyes cannot see.
        </li>
        <li style={entry}>
          <strong>Kelvin (K):</strong> the temperature scale that starts at the coldest possible temperature, 0 K, which is −{zeroRounded} °C. One step is the same size as one degree Celsius.
        </li>
        <li style={entry}>
          <strong>Millikelvin (mK):</strong> a thousandth of a kelvin. 3 mK is 0.003 K.
        </li>
        <li style={entry}>
          <strong>Blackbody:</strong> an ideal glowing body whose light depends only on its temperature, not on what it is made of. The microwave glow is very nearly one.
        </li>
        <li style={entry}>
          <strong>Absolute zero:</strong> 0 K, the coldest temperature there is.
        </li>
        <li style={entry}>
          <strong>Colour temperature:</strong> the temperature of a glowing hot body whose light is about the colour of a given light. An old-fashioned light bulb has a colour temperature of about 3,000 K (NIST).
        </li>
        <li style={entry}>
          <strong>Frequency:</strong> how many waves of light arrive each second. A higher frequency looks bluer for visible light.
        </li>
        <li style={entry}>
          <strong>Doppler shift:</strong> the change in the frequency of a wave because the observer and the source are moving toward or away from each other.
        </li>
        <li style={entry}>
          <strong>km/s:</strong> kilometres per second, a unit of speed.
        </li>
        <li style={entry}>
          <strong>The glow’s own frame:</strong> the point of view in which the microwave glow looks, on average, equally warm in every direction. Speeds “relative to the glow” are measured from it.
        </li>
        {afterRun && (
          <>
            <li style={entry}>
              <strong>Dipole:</strong> “two poles”: a pattern with one warm side and one cool side, opposite each other, changing smoothly between them.
            </li>
            <li style={entry}>
              <strong>β (beta):</strong> a speed as a fraction of the speed of light, v ÷ c.
            </li>
            <li style={entry}>
              <strong>Microkelvin (µK):</strong> a millionth of a kelvin. 3,362 µK is 3.362 mK.
            </li>
            <li style={entry}>
              <strong>Sigma (σ):</strong> the size of a doubt, as in “4.9σ”. The bigger the number, the less likely it is that a gap this big is a chance.
            </li>
            <li style={entry}>
              <strong>Quasar:</strong> the extremely bright centre of a distant galaxy, powered by a black hole eating gas.
            </li>
            <li style={entry}>
              <strong>Kinematic dipole:</strong> the lopsided count of faraway sources that our own motion should cause.
            </li>
          </>
        )}
      </ul>

      <p style={subhead}>Formulas (with this page’s own numbers)</p>
      <ol style={{ margin: 0, paddingLeft: '1.25rem' }}>
        <li style={entry}>
          <strong>From kelvin to degrees Celsius.</strong> °C = K − 273.15. <em>Example:</em> {MICROWAVE_TEMPERATURE_K} K − 273.15 = <strong>{n2(celsiusOfKelvin(MICROWAVE_TEMPERATURE_K)).replace('-', '−')} °C</strong>.
        </li>
        <li style={entry}>
          <strong>Millikelvin and kelvin.</strong> 1 mK = 0.001 K. <em>Example:</em> 3 mK = 0.003 K.
        </li>
        {afterRun && (
          <>
            <li style={entry}>
              <strong>The speed as a fraction of light.</strong> β = v ÷ c. <em>Example:</em> {MEASURED_SPEED_KM_S} ÷ {spaced(SPEED_OF_LIGHT_KM_S)} = <strong>{n7(d.beta)}</strong>.
            </li>
            <li style={entry}>
              <strong>The temperature in a direction.</strong> T(θ) = T₀ × √(1 − β²) ÷ (1 − β cos θ), with θ the angle from the direction of travel. <em>Example:</em> straight ahead (θ = 0°) it is <strong>{n6(d.aheadK)} K</strong> and straight behind <strong>{n6(d.behindK)} K</strong>, so the difference is <strong>{n4(d.aheadMinusBehindK * 1000)} mK</strong>.
            </li>
            <li style={entry}>
              <strong>The size of the pattern, to first order.</strong> A = β × T₀. <em>Example:</em> {n7(d.beta)} × {MICROWAVE_TEMPERATURE_K} K = <strong>{n4(firstOrderMk)} mK</strong>, or {n2(firstOrderMk * 1000)} µK. Turned round, v = c × A ÷ T₀ gives <strong>{n2(speedBack)} km/s</strong>. The published {PLANCK_DIPOLE_AMPLITUDE_UK.value} µK is a first-order figure, which is why it differs
              by about 2 µK from half of the exact difference.
            </li>
            <li style={entry}>
              <strong>How many times bigger one number is than another.</strong> Ratio = the bigger ÷ the smaller. <em>Example:</em> the quasars’ {QUASAR_OBSERVED_AMPLITUDE} ÷ the expected “about {QUASAR_EXPECTED_AMPLITUDE}” = <strong>{n2(QUASAR_OBSERVED_AMPLITUDE / QUASAR_EXPECTED_AMPLITUDE)}</strong> (“over twice”).
            </li>
            <li style={entry}>
              <strong>How big the quasar pattern should be.</strong> D = [2 + x(1 + α)] × β, with x the slope of the source counts and α the sources’ spectral index. <em>Example:</em> with x from {KINEMATIC_X_RANGE.low} to {KINEMATIC_X_RANGE.high} and α from {KINEMATIC_ALPHA_RANGE.low} to {KINEMATIC_ALPHA_RANGE.high} (the ranges the review shades), D runs from{' '}
              <strong>{n4(range.low)}</strong> (x = {KINEMATIC_X_RANGE.low}, α = {KINEMATIC_ALPHA_RANGE.low}: {n2(2 + KINEMATIC_X_RANGE.low * (1 + KINEMATIC_ALPHA_RANGE.low))} × {n7(d.beta)}) to <strong>{n4(range.high)}</strong> (x = {KINEMATIC_X_RANGE.high}, α = {KINEMATIC_ALPHA_RANGE.high}: {n2(kinematicDipole(KINEMATIC_X_RANGE.high, KINEMATIC_ALPHA_RANGE.high, 1))} × {n7(d.beta)}), and the paper’s
              “about {QUASAR_EXPECTED_AMPLITUDE}” lies inside. <em>Said plainly:</em> the single x and α for this quasar sample were not found in the pages read.
            </li>
          </>
        )}
      </ol>
    </details>
  )
}
