import type { CSSProperties } from 'react'
import { BOLTZMANN_EV_PER_K, chandraNumbers, FOCAL_LENGTH_M, grazingAngleDeg, shellById, temperatureFromKeV, thermalEnergyKeV } from '../physics/chandraChapter'
import { keVText } from './ChandraChapterPictures'

// Our Eyes in Space, Chapter 2 (Chandra): the collapsed "Words and formulas" box (rule of 2026-11-07). The wording is Claude's DRAFT of 2026-12-21, for the owner's approval (CLAUDE.md §28.1).
// Before the run it gives every term and both formulas with a NEUTRAL worked example (a 10-million-degree gas; an imagined mirror), so that nothing gives away what the two predictions ask for (CLAUDE.md §12).
// After the run it adds the formulas worked with Chandra's numbers. Every number comes from the physics module (CLAUDE.md §9). "kT" is this page's own rule of thumb (no official page states it);
// the constant is NIST's. "Grazing", "nested" and the ricochet picture follow the Chandra X-ray Center's "Telescope System" page.

const entry: CSSProperties = { marginBottom: '0.4rem' }
const subhead: CSSProperties = { margin: '0.75rem 0 0.25rem', fontWeight: 'bold' }

export function ChandraChapterWordsBox({ afterRun }: { afterRun: boolean }) {
  const n = chandraNumbers()
  const neutralKelvin = 1e7
  const neutralEnergy = thermalEnergyKeV(neutralKelvin)
  const neutralAngle = grazingAngleDeg(0.2, 5) // an imagined mirror: radius 0.2 m, focal length 5 m
  const outer = shellById(1)
  return (
    <details style={{ margin: '0.75rem 0 1rem', padding: '0.5rem 0.75rem', border: '1px solid #ccc', borderRadius: '6px', fontSize: '0.875rem' }}>
      <summary style={{ cursor: 'pointer', fontWeight: 'bold' }}>Words and formulas</summary>
      <p style={subhead}>Words</p>
      <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
        <li style={entry}>
          <strong>X-ray:</strong> light with very short wavelengths and a lot of energy, the kind used to see bones, as in Chapter 0.
        </li>
        <li style={entry}>
          <strong>Photon:</strong> a single particle of light. Every kind of light, from radio waves to X-rays, is made of photons; what differs is how much energy each one carries.
        </li>
        <li style={entry}>
          <strong>Electron-volt (eV) and keV:</strong> units of energy, used for single photons. An electron-volt is the energy an electron gains when it moves across a 1-volt battery. A keV is a thousand of them. Green visible light carries about 2 eV per photon; X-rays carry hundreds to thousands of times
          more.
        </li>
        <li style={entry}>
          <strong>Temperature, Celsius and kelvin:</strong> how hot something is. Kelvin starts at the coldest possible temperature, and a step of one kelvin is the same size as a step of one degree Celsius. At millions of degrees the two scales differ by 273, which is too little to matter, so this page uses them as the same.
        </li>
        <li style={entry}>
          <strong>Cluster of galaxies:</strong> a group of many galaxies held together by gravity, with a cloud of very hot gas between them.
        </li>
        <li style={entry}>
          <strong>kT:</strong> the temperature multiplied by a constant, <em>k</em>, that turns it into energy. It is a measure of the energy of a typical particle in a gas of that temperature. This page uses it as a rule of thumb for the typical photon energy; no official page states the link in these words.
        </li>
        <li style={entry}>
          <strong>Wavelength:</strong> the distance from the top of one light wave to the top of the next, as in Chapter 0. A photon of higher energy has a shorter wavelength.
        </li>
        <li style={entry}>
          <strong>Grazing angle:</strong> the angle at which a ray meets a surface, measured from the surface itself. A grazing angle is a small, glancing one; a ray that hits head-on is at 90 degrees.
        </li>
        <li style={entry}>
          <strong>Nested:</strong> fitted one inside another, like a stack of bowls or a set of barrels of different widths.
        </li>
        <li style={entry}>
          <strong>Focal length:</strong> the distance from a mirror to the place where it brings the light to a point.
        </li>
        <li style={entry}>
          <strong>Reaction wheel:</strong> a heavy wheel inside a spacecraft. Spin it one way and the spacecraft turns the other way, so it can be pointed without any engine.
        </li>
        <li style={entry}>
          <strong>CCD:</strong> an electronic chip, divided into a grid of tiny squares called pixels, that records where and how strongly light lands on it. Phone cameras use the same kind of chip. Chandra’s main camera uses ten of them to record where each X-ray lands and how much energy it carries.
        </li>
        <li style={entry}>
          <strong>Effective area:</strong> the area of a telescope’s mirrors that actually catches the light, once the losses are counted. For X-rays it is much smaller than the mirrors’ width suggests.
        </li>
        <li style={entry}>
          <strong>Deep Space Network:</strong> NASA’s set of large radio dishes around the world that talk to spacecraft far from Earth.
        </li>
        <li style={entry}>
          <strong>Grating:</strong> a screen of very fine, closely spaced bars that spreads light, or X-rays, out by energy, as a prism spreads light into colours.
        </li>
        <li style={entry}>
          <strong>Optical bench:</strong> the long tube on Chandra that holds the mirrors at one end and the cameras at the other, so that they stay exactly in line.
        </li>
        <li style={entry}>
          <strong>Dither:</strong> a small, deliberate back-and-forth nudge of the telescope’s pointing. It spreads the X-rays over many pixels of a camera, so that no single pixel’s quirks show up in the picture.
        </li>
        <li style={entry}>
          <strong>Aspect camera:</strong> a small camera on Chandra that watches guide stars, so that scientists know exactly where the telescope was pointing at every moment.
        </li>
        <li style={entry}>
          <strong>Microchannel plate:</strong> a plate pierced by millions of tiny glass tubes. An X-ray that strikes a tube releases electrons, and the tube multiplies them into a cloud that wires can detect.
        </li>
        <li style={entry}>
          <strong>Log scale:</strong> a scale where each step is ten times the one before, used when numbers range from very small to very large.
        </li>
      </ul>

      <p style={subhead}>Formulas, with a worked example</p>
      <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
        <li style={entry}>
          <strong>Photon energy from temperature: E ≈ kT.</strong> k is {BOLTZMANN_EV_PER_K.toExponential(3).replace('e-5', ' × 10⁻⁵')} electron-volts per kelvin (NIST). Worked example, for an imagined gas at {neutralKelvin / 1e6} million kelvin: E ≈ 8.617 × 10⁻⁵ × {neutralKelvin.toLocaleString('en-US')} ={' '}
          {Math.round(neutralEnergy * 1000)} eV, which is {keVText(neutralEnergy)}. Turned round, 1 keV goes with {Number((temperatureFromKeV(1) / 1e6).toPrecision(3))} million kelvin.
        </li>
        <li style={entry}>
          <strong>Grazing angle of a mirror shell: angle ≈ r ÷ 4f</strong> (in radians, then converted to degrees), where r is the shell’s radius and f is the focal length. This is the usual rule for the paraboloid-and-hyperboloid pairs that Chandra uses; it is an approximation. Worked example, for an imagined mirror with
          r = 0.2 m and f = 5 m: 0.2 ÷ (4 × 5) = 0.01 radians, which is {neutralAngle.toFixed(2)} degrees.
        </li>
      </ul>

      {afterRun && (
        <>
          <p style={subhead}>The same formulas with this page’s numbers</p>
          <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
            <li style={entry}>
              Gas at 50 million kelvin: E ≈ 8.617 × 10⁻⁵ × 50,000,000 = {Math.round(n.clusterEnergyKeV * 1000).toLocaleString('en-US')} eV, which is {keVText(n.clusterEnergyKeV)}.
            </li>
            <li style={entry}>
              The outermost mirror shell: r = {outer.diameterM} ÷ 2 = {outer.diameterM / 2} m and f = {FOCAL_LENGTH_M} m, so r ÷ 4f = {outer.diameterM / 2} ÷ {(4 * FOCAL_LENGTH_M).toFixed(2)} = {((outer.diameterM / 2) / (4 * FOCAL_LENGTH_M)).toFixed(4)} radians, which is{' '}
              {n.outerShellAngleDeg.toFixed(3)} degrees.
            </li>
          </ul>
        </>
      )}
    </details>
  )
}
