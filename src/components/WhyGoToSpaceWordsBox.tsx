import type { CSSProperties } from 'react'
import { energyToWavelengthM, frequencyToWavelengthM, HC_KEV_NM, MOSTLY_BLOCKED_SHARE, MOSTLY_REACHES_SHARE } from '../physics/whyGoToSpace'
import { wavelengthText } from './WhyGoToSpacePictures'

// Our Eyes in Space, Chapter 0: the collapsed "Words and formulas" box (rule of 2026-11-07). Wording is Claude's DRAFT of 2026-12-20, for the owner's approval (CLAUDE.md §28.1).
// A plain meaning for every specialised term the page uses. Nothing here says which kinds of light the air lets through, because that is what the prediction asks for (CLAUDE.md §12).
// The two formulas, with worked examples, are the ones the page uses later to turn a telescope's energy or frequency into a wavelength; their numbers come from the physics module (CLAUDE.md §9).
// Sources for the plain meanings: NASA's spectrum pages (science.nasa.gov/ems/, "Anatomy of an Electromagnetic Wave" and the visible-light page), read 2026-12-20 through a summarising tool. "Opacity" follows the
// label on NASA's chart ("atmospheric opacity"). "Band" and "share that gets through" are this page's own plain wording (no plain official page found).

const entry: CSSProperties = { marginBottom: '0.4rem' }
const subhead: CSSProperties = { margin: '0.75rem 0 0.25rem', fontWeight: 'bold' }

export function WhyGoToSpaceWordsBox() {
  const chandraNm = energyToWavelengthM(0.2) * 1e9
  const planckMm = frequencyToWavelengthM(27e9) * 1e3
  return (
    <details style={{ margin: '0.75rem 0 1rem', padding: '0.5rem 0.75rem', border: '1px solid #ccc', borderRadius: '6px', fontSize: '0.875rem' }}>
      <summary style={{ cursor: 'pointer', fontWeight: 'bold' }}>Words and formulas</summary>
      <p style={subhead}>Words</p>
      <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
        <li style={entry}>
          <strong>Wavelength:</strong> light travels as waves. The wavelength is the distance from the top of one wave to the top of the next. Different kinds of light have different wavelengths.
        </li>
        <li style={entry}>
          <strong>Nanometre (nm), micrometre (µm), millimetre (mm), metre (m):</strong> units of length. A nanometre is a billionth of a metre, a micrometre a millionth, and a millimetre a thousandth.
        </li>
        <li style={entry}>
          <strong>Visible light:</strong> the kind of light your eyes can see, with wavelengths from about 380 to 700 nanometres: violet at the short end and red at the long end (NASA).
        </li>
        <li style={entry}>
          <strong>Infrared:</strong> light with longer wavelengths than red. You feel it as warmth.
        </li>
        <li style={entry}>
          <strong>Microwave:</strong> longer waves still. A microwave oven uses microwaves.
        </li>
        <li style={entry}>
          <strong>Radio wave:</strong> the longest waves in the spectrum, as long as a football or longer.
        </li>
        <li style={entry}>
          <strong>Ultraviolet:</strong> light with shorter wavelengths than violet. It is the light that tans skin.
        </li>
        <li style={entry}>
          <strong>X-ray:</strong> light with very short wavelengths and a lot of energy. It is the kind used to see bones.
        </li>
        <li style={entry}>
          <strong>Gamma ray:</strong> light with the shortest wavelengths and the most energy of any kind (NASA).
        </li>
        <li style={entry}>
          <strong>Spectrum:</strong> all the kinds of light, from radio waves to gamma rays, laid out in order of wavelength.
        </li>
        <li style={entry}>
          <strong>Band:</strong> one stretch of the spectrum. This page uses seven bands, with the boundaries shown under Picture 1. The boundaries are a choice made for this page; NASA’s pages give some of them and not others.
        </li>
        <li style={entry}>
          <strong>L2 (second Lagrange point):</strong> a spot about 1.5 million kilometres from Earth, directly behind Earth as seen from the Sun, where the pull of the Sun and Earth together lets a spacecraft go round the Sun in step with Earth (ESA, NASA). Think of a runner who keeps pace
          beside you on a track: neither of you gains or falls behind (a comparison made for this page, not from a source).
        </li>
        <li style={entry}>
          <strong>Lagrange point:</strong> one of five spots, L1 to L5, near Earth’s path round the Sun where a small craft can stay in step with Earth. Our telescopes use L2.
        </li>
        <li style={entry}>
          <strong>Atmosphere:</strong> the layer of air around the Earth.
        </li>
        <li style={entry}>
          <strong>Absorb:</strong> to take in. A layer that absorbs light takes it in and does not let it through.
        </li>
        <li style={entry}>
          <strong>Opacity:</strong> how much of the light a layer blocks. 0% means all of it gets through and 100% means none does.
        </li>
        <li style={entry}>
          <strong>The share that gets through:</strong> for one band, the part of its wavelengths (measured on a log scale, so that each tenfold step counts equally) where less than half of the light is blocked. “Mostly reaches the ground” means that share is at least{' '}
          {Math.round(MOSTLY_REACHES_SHARE * 100)}%, “mostly blocked” means it is at most {Math.round(MOSTLY_BLOCKED_SHARE * 100)}%, and “partly” is anything in between. This is a rule made for this page, not a published scale.
        </li>
      </ul>

      <p style={subhead}>Formulas</p>
      <p style={{ margin: '0 0 0.4rem' }}>
        The page uses two small formulas later, to turn a telescope’s energy or frequency into a wavelength. Neither tells you anything about the air.
      </p>
      <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
        <li style={entry}>
          <strong>Wavelength from energy: λ = hc ÷ E.</strong> For X-rays, where E is the energy in keV (thousands of electron-volts), hc is {HC_KEV_NM} keV·nm. Worked example: for an energy of 0.2 keV, λ = {HC_KEV_NM} ÷ 0.2 ≈ {chandraNm.toFixed(1)} nm.
        </li>
        <li style={entry}>
          <strong>Wavelength from frequency: λ = c ÷ f.</strong> Here c is the speed of light (299,792,458 metres a second) and f is the frequency in hertz (waves per second). Worked example: for 27 GHz (27 billion waves a second), λ = 299,792,458 ÷ 27,000,000,000 ≈{' '}
          {wavelengthText(frequencyToWavelengthM(27e9))}, which is about {planckMm.toFixed(1)} millimetres.
        </li>
      </ul>
    </details>
  )
}
