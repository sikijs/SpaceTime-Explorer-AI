import type { CSSProperties } from 'react'
import {
  ARCSEC_PER_RADIAN,
  diffractionLimitArcsec,
  DIFFRACTION_FACTOR,
  hubbleNumbers,
  lightGatheredRatio,
  PUPIL_DARK_ADAPTED_M,
  VISIBLE_WAVELENGTH_M,
  widthAtDistanceMm,
  HUBBLE_MIRROR_M,
  HUBBLE_TECH,
  orbitsPerDay,
} from '../physics/hubbleChapter'
import { scientificText, withCommas } from './HubbleChapterPictures'

// Our Eyes in Space, Chapter 1 (Hubble): the collapsed "Words and formulas" box (rule of 2026-11-07). The wording is Claude's DRAFT of 2026-12-21, for the owner's approval (CLAUDE.md §28.1).
// Before the run it gives every term and both formulas with a NEUTRAL worked example (a 10 cm mirror against a 1 cm one), so that nothing gives away what the two predictions ask for (CLAUDE.md §12).
// After the run it adds the formulas worked with Hubble's numbers. Every number comes from the physics module (CLAUDE.md §9). Sources for the formulas: the diffraction limit is the OpenStax College Physics
// textbook's (read through Lumen Learning on 2026-12-21; no NASA, ESA, NOIRLab or ESO page states it); the area rule is arithmetic. The pupil's width is from a University of Virginia lecture. "Seeing" and
// "arcsecond" follow NASA's ground-versus-Hubble comparison page. "Diffraction", "resolution" and "Rayleigh" are this page's own plain wording (no plain official page found).

const entry: CSSProperties = { marginBottom: '0.4rem' }
const subhead: CSSProperties = { margin: '0.75rem 0 0.25rem', fontWeight: 'bold' }

export function HubbleChapterWordsBox({ afterRun }: { afterRun: boolean }) {
  const n = hubbleNumbers()
  const smallRatio = lightGatheredRatio(0.1, 0.01) // the neutral example: a 10 cm mirror against a 1 cm one
  const neutralArcsec = diffractionLimitArcsec(0.1, VISIBLE_WAVELENGTH_M)
  return (
    <details style={{ margin: '0.75rem 0 1rem', padding: '0.5rem 0.75rem', border: '1px solid #ccc', borderRadius: '6px', fontSize: '0.875rem' }}>
      <summary style={{ cursor: 'pointer', fontWeight: 'bold' }}>Words and formulas</summary>
      <p style={subhead}>Words</p>
      <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
        <li style={entry}>
          <strong>Diameter:</strong> the width of a circle, measured straight across through its middle.
        </li>
        <li style={entry}>
          <strong>Area:</strong> how much flat surface a shape covers. For a circle, area = π × diameter² ÷ 4. Two circles’ areas compare as the squares of their diameters: a circle twice as wide has four times the area.
        </li>
        <li style={entry}>
          <strong>Mirror:</strong> a telescope’s main light-catcher. Hubble’s is a curved mirror that gathers light from space and brings it to a focus.
        </li>
        <li style={entry}>
          <strong>Pupil:</strong> the round opening in the middle of your eye that lets light in. It is wider in the dark and narrower in bright light.
        </li>
        <li style={entry}>
          <strong>Light gathered:</strong> how much light an opening collects. It goes with the area of the opening, like rain in a bucket.
        </li>
        <li style={entry}>
          <strong>Arcsecond:</strong> a very small angle. A degree is divided into 60 arcminutes, and each arcminute into 60 arcseconds, so one arcsecond is 1/3,600 of a degree. Seen from 2 kilometres away, something about {(widthAtDistanceMm(1, 2) / 10).toFixed(0)} centimetre across spans about one
          arcsecond (calculated here).
        </li>
        <li style={entry}>
          <strong>Resolution (sharpness):</strong> the smallest detail that can still be told apart, written as an angle. Two stars closer together than this look like one blur.
        </li>
        <li style={entry}>
          <strong>Diffraction:</strong> waves spread out when they pass through an opening, and the smaller the opening, the more they spread. For light, that spreading blurs every point of light a little. A wider mirror spreads the light less.
        </li>
        <li style={entry}>
          <strong>Diffraction limit:</strong> the smallest detail an opening can tell apart because of that spreading alone, even when everything else is perfect.
        </li>
        <li style={entry}>
          <strong>Seeing:</strong> the blur that moving air adds to a picture taken from the ground, which makes stars shimmer. NASA’s page on ground and space pictures calls it “seeing”. It is not a fault of the telescope.
        </li>
        <li style={entry}>
          <strong>Wavelength:</strong> the distance from the top of one light wave to the top of the next, as in the last chapter. This chapter uses visible light of 550 nanometres (a billionth of a metre is a nanometre).
        </li>
        <li style={entry}>
          <strong>Spectrograph:</strong> an instrument that spreads light into its colours, like a rainbow, so that astronomers can read what the light is made of. Hubble has two (NASA).
        </li>
        <li style={entry}>
          <strong>Fine guidance sensor:</strong> an instrument that locks onto a chosen “guide star” and tells Hubble if it has drifted, so that it stays pointed at its target. Hubble has three (NASA).
        </li>
        <li style={entry}>
          <strong>Reaction wheel:</strong> a heavy wheel inside Hubble. Spin it one way and the telescope turns the other way. Push off a wall on roller skates and you roll backwards, for the same reason (a comparison made for this page, not from NASA). Hubble has {HUBBLE_TECH.reactionWheels}.
        </li>
        <li style={entry}>
          <strong>Aperture door:</strong> the door at the front of Hubble’s tube. It can close to keep sunlight from entering the telescope and damaging it or its instruments (NASA’s drawing).
        </li>
        <li style={entry}>
          <strong>Gyroscope:</strong> a heavy wheel spinning very fast, which resists being tilted, as a spinning bicycle wheel does in your hands. Hubble’s gyroscopes tell it whether it is turning, how fast and in which direction (NASA).
        </li>
        <li style={entry}>
          <strong>Relay satellite:</strong> a satellite in a high orbit that passes messages between Hubble and the ground. NASA’s are called TDRS.
        </li>
        <li style={entry}>
          <strong>Solid-state recorder:</strong> a data store with no moving parts, like a phone’s memory, where Hubble keeps its pictures until it can send them down.
        </li>
        <li style={entry}>
          <strong>Log scale:</strong> a scale where each step is ten times the one before, used when numbers range from very small to very large.
        </li>
      </ul>

      <p style={subhead}>Formulas, with a worked example</p>
      <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
        <li style={entry}>
          <strong>Trips round Earth in a day:</strong> minutes in a day ÷ minutes for one orbit. Worked example, with Hubble’s numbers from the introduction: 24 × 60 = 1,440 minutes; 1,440 ÷ {HUBBLE_TECH.orbitMinutes} ≈ {orbitsPerDay().toFixed(1)}, about {Math.round(orbitsPerDay())} trips a day. This is worked out for this page, not stated by NASA, and it gives neither prediction’s answer.
        </li>
        <li style={entry}>
          <strong>Light gathered, compared:</strong> (diameter of the first ÷ diameter of the second)². Worked example, for two imagined mirrors: a 10 cm mirror against a 1 cm one is 10 times wider, so it gathers 10² = {withCommas(smallRatio)} times as much light.
        </li>
        <li style={entry}>
          <strong>The diffraction limit:</strong> θ = {DIFFRACTION_FACTOR} × wavelength ÷ diameter, in radians (a unit of angle; one radian is {withCommas(ARCSEC_PER_RADIAN)} arcseconds). Worked example, for an imagined 10 cm mirror and 550 nm light: θ = {DIFFRACTION_FACTOR} × 550 × 10⁻⁹ ÷ 0.1 = 6.7 × 10⁻⁶ radians, which
          is {neutralArcsec.toFixed(2)} arcseconds. A wider mirror gives a smaller angle: a sharper picture. This is the textbook (OpenStax) formula; no NASA or ESA page states it.
        </li>
        <li style={entry}>
          <strong>Two points are told apart</strong> if the angle between them is at least the resolution. (The textbook calls this the Rayleigh criterion.)
        </li>
      </ul>

      {afterRun && (
        <>
          <p style={subhead}>The same formulas, worked with Hubble’s numbers</p>
          <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
            <li style={entry}>
              <strong>Light gathered:</strong> Hubble’s mirror is {HUBBLE_MIRROR_M} m = {HUBBLE_MIRROR_M * 1000} mm across and the pupil {PUPIL_DARK_ADAPTED_M * 1000} mm, so ({HUBBLE_MIRROR_M * 1000} ÷ {PUPIL_DARK_ADAPTED_M * 1000})² = {withCommas(n.lightRatio)} times an eye. NASA’s page says {withCommas(n.lightRatioNasa)}. For
              that to be right, the pupil would have to be {(n.pupilNasaImpliesM * 1000).toFixed(0)} mm across.
            </li>
            <li style={entry}>
              <strong>The diffraction limit:</strong> θ = {DIFFRACTION_FACTOR} × 550 × 10⁻⁹ ÷ {HUBBLE_MIRROR_M} = {scientificText((DIFFRACTION_FACTOR * VISIBLE_WAVELENGTH_M) / HUBBLE_MIRROR_M)} radians, which is {n.diffractionArcsec.toFixed(4)} arcseconds. NASA’s page says 0.05 arcsecond.
            </li>
            <li style={entry}>
              <strong>Against the ground:</strong> the ground’s blur is {n.groundArcsec} arcseconds, so {n.groundArcsec} ÷ {n.diffractionArcsec.toFixed(4)} = {n.sharpnessCalculated.toFixed(1)}: Hubble can separate details about that many times finer.
            </li>
          </ul>
        </>
      )}
    </details>
  )
}
