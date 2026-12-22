import type { CSSProperties } from 'react'
import { AFTERGLOW_K, fluctuationMicroK, frequencyGHzFromMm, peakWavelengthMm, planckNumbers, RELEASE_K, stretchFactor, WIEN_B_M_K } from '../physics/planckChapter'
import { kelvinText, wavelengthText } from './PlanckChapterPictures'

// Our Eyes in Space, Chapter 3 (Planck): the collapsed "Words and formulas" box (rule of 2026-11-07). The wording is Claude's DRAFT of 2026-12-21, for the owner's approval (CLAUDE.md §28.1).
// Before the run it gives every term and the formulas with a NEUTRAL worked example (an imagined glow at 1,000 K), so that nothing gives away what the two predictions ask for (CLAUDE.md §12).
// After the run it adds the formulas worked with Planck's numbers. Every number comes from the physics module (CLAUDE.md §9). Wien's law is standard physics with NIST's constant; no official page states the
// afterglow's brightest wavelength, so it is this page's own sum.

const entry: CSSProperties = { marginBottom: '0.4rem' }
const subhead: CSSProperties = { margin: '0.75rem 0 0.25rem', fontWeight: 'bold' }

export function PlanckChapterWordsBox({ afterRun }: { afterRun: boolean }) {
  const n = planckNumbers()
  const neutralKelvin = 1000
  const neutralPeak = peakWavelengthMm(neutralKelvin)
  return (
    <details style={{ margin: '0.75rem 0 1rem', padding: '0.5rem 0.75rem', border: '1px solid #ccc', borderRadius: '6px', fontSize: '0.875rem' }}>
      <summary style={{ cursor: 'pointer', fontWeight: 'bold' }}>Words and formulas</summary>
      <p style={subhead}>Words</p>
      <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
        <li style={entry}>
          <strong>Afterglow:</strong> this page’s plain name for the faint glow that fills the whole sky and is left over from the early universe. Its official name is the cosmic microwave background, or CMB.
        </li>
        <li style={entry}>
          <strong>Microwave:</strong> a kind of light with waves longer than infrared and shorter than radio waves. The waves in a microwave oven are one example. They are invisible to us.
        </li>
        <li style={entry}>
          <strong>Wavelength and frequency:</strong> the wavelength is the distance from the top of one light wave to the top of the next. The frequency is how many waves pass each second. Short waves have a high frequency. GHz (gigahertz) is a billion waves a second, and THz (terahertz) is a thousand GHz.
        </li>
        <li style={entry}>
          <strong>Millimetre (mm) and micrometre (µm):</strong> a millimetre is a thousandth of a metre. A micrometre is a thousandth of a millimetre. A human hair is roughly a tenth of a millimetre wide.
        </li>
        <li style={entry}>
          <strong>Kelvin (K) and absolute zero:</strong> a temperature scale that starts at the coldest temperature there can be, 0 K, called absolute zero. A step of one kelvin is the same size as a step of one degree Celsius. Water freezes at 273.15 K, and a person is at about 310 K.
        </li>
        <li style={entry}>
          <strong>Blackbody:</strong> an object that gives off light only because of its temperature, and nothing else. Its glow depends on its temperature alone. ESA calls the afterglow “pure thermal radiation”. Hot stove rings, the Sun and a person all glow this way, roughly.
        </li>
        <li style={entry}>
          <strong>Wien’s law:</strong> the hotter an object, the shorter the wavelength at which it glows brightest. The brightest wavelength is a constant divided by the temperature.
        </li>
        <li style={entry}>
          <strong>Planck’s law:</strong> the rule, by the physicist Max Planck, for how bright a glow is at each wavelength for a given temperature. This page uses it for one thing: to compare how bright two glows are at the same wavelength. Wien’s law comes from it.
        </li>
        <li style={entry}>
          <strong>Bolometer:</strong> a detector that senses light by the heat it brings, “much like feeling the warmth of sunlight with your hand” (Planck US Data Center).
        </li>
        <li style={entry}>
          <strong>L2 and Lissajous orbit:</strong> L2 is a spot about 1.5 million kilometres from Earth, on the side away from the Sun, introduced in Chapter 0. A Lissajous orbit is a slow looping path round it.
        </li>
        <li style={entry}>
          <strong>Baffle:</strong> a shield that keeps unwanted light off the mirrors and detectors.
        </li>
        <li style={entry}>
          <strong>V-groove shield:</strong> one of a stack of thin, silvery, V-shaped plates that stop heat from the warm base reaching the cold telescope, by sending it out to space instead.
        </li>
        <li style={entry}>
          <strong>Focal plane:</strong> the place where the mirrors bring the light to a focus, and where the detectors sit.
        </li>
        <li style={entry}>
          <strong>Micro-kelvin:</strong> a millionth of a kelvin.
        </li>
        <li style={entry}>
          <strong>Log scale:</strong> a scale where each step is ten times the one before, used when numbers range from very small to very large.
        </li>
      </ul>

      <p style={subhead}>Formulas, with a worked example</p>
      <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
        <li style={entry}>
          <strong>Brightest wavelength: wavelength = b ÷ T</strong> (Wien’s law), where T is the temperature in kelvin and b is {(WIEN_B_M_K * 1000).toFixed(3)} × 10⁻³ metre kelvin (NIST, exact). Worked example, for an imagined glow at {neutralKelvin.toLocaleString('en-US')} K: 2.898 × 10⁻³ ÷ {neutralKelvin.toLocaleString('en-US')} ={' '}
          {wavelengthText(neutralPeak)}, which is infrared. Turned round, a glow whose brightest wavelength is {wavelengthText(neutralPeak)} is at {kelvinText(neutralKelvin)}.
        </li>
        <li style={entry}>
          <strong>Wavelength and frequency: frequency = speed of light ÷ wavelength.</strong> Worked example: light of wavelength 1 mm has frequency 299,792,458 ÷ 0.001 = about {Math.round(frequencyGHzFromMm(1))} billion waves a second, {Math.round(frequencyGHzFromMm(1))} GHz.
        </li>
      </ul>

      {afterRun && (
        <>
          <p style={subhead}>The same formulas with this page’s numbers</p>
          <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
            <li style={entry}>
              The afterglow, at {kelvinText(AFTERGLOW_K)}: 2.898 × 10⁻³ ÷ {AFTERGLOW_K} = {wavelengthText(n.peakWavelengthMm)}, which is {Math.round(n.peakFrequencyGHz)} GHz.
            </li>
            <li style={entry}>
              The afterglow when it was set free, at about {kelvinText(RELEASE_K)} (ESA): 2.898 × 10⁻³ ÷ {RELEASE_K.toLocaleString('en-US')} = {wavelengthText(peakWavelengthMm(RELEASE_K))}, near-infrared. {RELEASE_K.toLocaleString('en-US')} ÷ {AFTERGLOW_K} = {Math.round(stretchFactor())}, and {wavelengthText(peakWavelengthMm(RELEASE_K))} × {Math.round(stretchFactor())} = {wavelengthText(peakWavelengthMm(RELEASE_K) * Math.round(stretchFactor()))}: the same wavelength by a second route.
            </li>
            <li style={entry}>
              Tiny differences: ESA gives “1 part in 100,000”. {kelvinText(AFTERGLOW_K)} ÷ 100,000 = {fluctuationMicroK().toFixed(1)} micro-kelvin (this page’s own sum).
            </li>
          </ul>
        </>
      )}
    </details>
  )
}
