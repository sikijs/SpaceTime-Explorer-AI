import type { CSSProperties } from 'react'
import {
  depthPercent,
  depthPpm,
  EARTH_RADIUS_KM,
  EARTH_VOLUMETRIC_RADIUS_KM,
  JUPITER_RADIUS_KM,
  JUPITER_VOLUMETRIC_RADIUS_KM,
  SUN_RADIUS_KM,
  tessNumbers,
  transitDepth,
} from '../physics/tessChapter'
import { percentText, ppmText } from './TessChapterPictures'

// Our Eyes in Space, Chapter 5 (TESS): the collapsed "Words and formulas" box (rule of 2026-11-07). The wording is Claude's DRAFT of 2026-12-22, for the owner's approval (CLAUDE.md §28.1).
// Before the run it gives every term but NO formula and no worked example, because the one formula of this chapter (the dip is the radii squared) would answer both predictions (CLAUDE.md §12); it says so.
// After the run it adds the formula and worked examples. Every number comes from the physics module (CLAUDE.md §9). The rule is stated by the NASA Exoplanet Archive and ESA; the sums are this page's own.

const entry: CSSProperties = { marginBottom: '0.4rem' }
const subhead: CSSProperties = { margin: '0.75rem 0 0.25rem', fontWeight: 'bold' }

export function TessChapterWordsBox({ afterRun }: { afterRun: boolean }) {
  const n = tessNumbers()
  const km = (x: number) => x.toLocaleString('en-US')
  return (
    <details style={{ margin: '0.75rem 0 1rem', padding: '0.5rem 0.75rem', border: '1px solid #ccc', borderRadius: '6px', fontSize: '0.875rem' }}>
      <summary style={{ cursor: 'pointer', fontWeight: 'bold' }}>Words and formulas</summary>
      <p style={subhead}>Words</p>
      <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
        <li style={entry}>
          <strong>Exoplanet:</strong> a planet beyond our solar system. Most of them go round other stars (NASA).
        </li>
        <li style={entry}>
          <strong>Transit:</strong> the event when a planet passes in front of its star, as we see it, and blocks a little of the star’s light. It is the detection method that gave TESS its name (NASA).
        </li>
        <li style={entry}>
          <strong>Light curve:</strong> a graph of a star’s brightness through time. A transit shows as a dip in it.
        </li>
        <li style={entry}>
          <strong>Depth (or dip):</strong> how much light is blocked during a transit, as a share of the star’s light. The NASA Exoplanet Archive calls it “the size of the relative flux decrement”.
        </li>
        <li style={entry}>
          <strong>Percent and parts per million (ppm):</strong> a percent is a hundredth. A part per million is a millionth, so 1 ppm is 0.0001 percent and 10,000 ppm is 1 percent.
        </li>
        <li style={entry}>
          <strong>Radius:</strong> the distance from the centre of a ball to its surface. A planet or star that bulges at its equator has a larger radius there than a mean one; this page uses NASA’s equatorial radii for the planets and NASA’s one listed radius for the Sun.
        </li>
        <li style={entry}>
          <strong>Sector:</strong> one of the strips of sky TESS stares at, each 24 degrees by 96 degrees, for about a month before turning to the next.
        </li>
        <li style={entry}>
          <strong>Orbit period (or orbit time):</strong> how long a planet, or TESS, takes to go once round its orbit.
        </li>
        <li style={entry}>
          <strong>TOI, candidate, false positive:</strong> a “TESS Object of Interest” (TOI) is a star where TESS saw a dip worth a closer look. Most are candidates: possible planets, not yet confirmed. A false positive is a dip that turned out not to be a planet (NASA Exoplanet Archive).
        </li>
        <li style={entry}>
          <strong>CCD:</strong> the light-sensing chip in a digital camera, as in Chapter 4.
        </li>
        <li style={entry}>
          <strong>Log scale:</strong> a scale where each step is ten times the one before, used when numbers range from very small to very large.
        </li>
      </ul>

      <p style={subhead}>Formulas, with a worked example</p>
      {!afterRun && (
        <p style={{ margin: 0 }}>
          This chapter has one formula, and it is the answer to both predictions in disguise. It appears here after you press Run, with worked examples.
        </p>
      )}
      {afterRun && (
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          <li style={entry}>
            <strong>Light blocked = (planet’s radius ÷ star’s radius) × (planet’s radius ÷ star’s radius).</strong> This says that the dip is the ratio of the two discs’ areas, which is how the NASA Exoplanet Archive and ESA word it; no plain NASA page states it, so the sums on this page are this page’s own. Worked example, Jupiter in front of the Sun: {km(JUPITER_RADIUS_KM)} ÷ {km(SUN_RADIUS_KM)} = {(JUPITER_RADIUS_KM / SUN_RADIUS_KM).toFixed(4)}, and {(JUPITER_RADIUS_KM / SUN_RADIUS_KM).toFixed(4)} squared = {n.jupiterDepth.toFixed(5)}, which is {percentText(n.jupiterPercent)} or {ppmText(n.jupiterPpm)}. Earth in front of the Sun: {EARTH_RADIUS_KM} ÷ {km(SUN_RADIUS_KM)} = {(EARTH_RADIUS_KM / SUN_RADIUS_KM).toFixed(6)}, squared = {n.earthDepth.toExponential(3).replace('e-5', ' × 10⁻⁵')}, which is {percentText(n.earthPercent)} or {ppmText(n.earthPpm)}.
          </li>
          <li style={entry}>
            <strong>Percent and parts per million.</strong> Share × 100 = percent; share × 1,000,000 = ppm. Worked example: {n.earthDepth.toFixed(7)} × 100 = {percentText(depthPercent(n.earthDepth))}, and × 1,000,000 = {ppmText(depthPpm(n.earthDepth))}.
          </li>
          <li style={entry}>
            <strong>Equatorial or mean radius.</strong> NASA lists Jupiter’s radius as {km(JUPITER_RADIUS_KM)} km (equatorial) and {km(JUPITER_VOLUMETRIC_RADIUS_KM)} km (volumetric mean), and Earth’s as {EARTH_RADIUS_KM} km and {EARTH_VOLUMETRIC_RADIUS_KM.toFixed(3)} km. With the means, Jupiter’s dip would be {percentText(depthPercent(transitDepth(JUPITER_VOLUMETRIC_RADIUS_KM, SUN_RADIUS_KM)))} and Earth’s {percentText(depthPercent(transitDepth(EARTH_VOLUMETRIC_RADIUS_KM, SUN_RADIUS_KM)))}: the choice changes Jupiter’s by about 4 percent of itself and Earth’s hardly at all.
          </li>
        </ul>
      )}
    </details>
  )
}
