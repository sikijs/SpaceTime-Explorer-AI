import type { CSSProperties } from 'react'
import {
  ASTRONOMICAL_UNIT_M,
  SPEED_OF_LIGHT_M_PER_S,
  SUN_GM_OVER_C3_US,
  WILL_ROUNDED_COEFFICIENTS,
  delayFormulaWorked,
  lightDistanceInOneMicrosecondM,
  lightTimeSeconds,
  ppmOfDelay,
  willRoundedExactCoefficientsUs,
  willRoundedFormUs,
} from '../physics/sunDelay'

// Evidence and Imagination, Experiment 5, audit (Gravity 7 pass), Stage 2: the collapsed "Words and formulas" box (rule of 2026-11-07).
// Wording: docs/audit/evidence-and-imagination/05-draft-wording-stage2.md, section B (owner's "all defaults", 2026-12-05).
// The words and the first three formulas show from the start. The delay formula, its worked example, Will's rounded form and the test-size line, and the words "gamma" and "ordinary (Newtonian) picture",
// show only after Run has finished, because they give the mechanism and the size of the delay that the predictions ask for (CLAUDE.md §12). Every number comes from the physics module (CLAUDE.md §9).
// Sources: the formula and its rounded form are from Clifford Will, "The Confrontation between General Relativity and Experiment", Living Reviews in Relativity 17 (2014) 4, section 4.1.2 (read in its
// arXiv version on 2026-12-05, where they are Eq. 62 and 63; the journal version numbers them 64 and 65). The corona, superior conjunction, give-or-take, ranging and Shapiro delay entries are this page's own
// plain wording (the corona and conjunction ideas are supported by JPL's "What's Mars Solar Conjunction" page; the Shapiro delay entry by Einstein-Online's dictionary page).

const entry: CSSProperties = { marginBottom: '0.4rem' }
const subhead: CSSProperties = { margin: '0.75rem 0 0.25rem', fontWeight: 'bold' }
const n1 = (x: number) => x.toFixed(1)
const n2 = (x: number) => x.toFixed(2)
const n3 = (x: number) => x.toFixed(3)
const n5 = (x: number) => x.toFixed(5)
const spaced = (x: number) => String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, ',')

export function SunDelayWordsBox({ afterRun }: { afterRun: boolean }) {
  const oneAuS = lightTimeSeconds(ASTRONOMICAL_UNIT_M)
  const microsecondM = lightDistanceInOneMicrosecondM()
  const w = delayFormulaWorked('venus', 1)
  const rounded = willRoundedFormUs('venus', 1)
  const exactCoefficients = willRoundedExactCoefficientsUs()
  const scale = ppmOfDelay(w.delayUs, 20)
  const venusAu = w.targetRadii / w.earthRadii
  return (
    <details style={{ margin: '0.75rem 0 1rem', padding: '0.5rem 0.75rem', border: '1px solid #ccc', borderRadius: '6px', fontSize: '0.875rem' }}>
      <summary style={{ cursor: 'pointer', fontWeight: 'bold' }}>Words and formulas</summary>
      <p style={{ margin: '0.5rem 0 0' }}>
        The words are here from the start, with the formulas that do not give away your predictions. The other formulas, and two more words, appear in this box after the run.
      </p>
      <p style={subhead}>Words</p>
      <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
        <li style={entry}>
          <strong>Radio wave:</strong> a kind of light that our eyes cannot see, with a very long wavelength. It travels at the speed of light.
        </li>
        <li style={entry}>
          <strong>Radar and echo:</strong> radar sends a pulse of radio waves and times its return after it bounces back, like an echo.
        </li>
        <li style={entry}>
          <strong>Ranging:</strong> timing a signal to find a distance.
        </li>
        <li style={entry}>
          <strong>Round trip:</strong> the whole journey there and back.
        </li>
        <li style={entry}>
          <strong>c:</strong> the speed of light in empty space, about 300,000 kilometres per second.
        </li>
        <li style={entry}>
          <strong>Microsecond (µs):</strong> one millionth of a second. Light goes about {Math.round(microsecondM)} metres in one.
        </li>
        <li style={entry}>
          <strong>Astronomical unit (AU):</strong> the average distance from the Earth to the Sun, about 150 million kilometres.
        </li>
        <li style={entry}>
          <strong>Solar radius:</strong> the distance from the centre of the Sun to its visible surface, about 696,000 kilometres.
        </li>
        <li style={entry}>
          <strong>Closest distance:</strong> how near the signal’s path comes to the <em>centre</em> of the Sun, in solar radii. A path that just touches the Sun’s surface has a closest distance of 1 solar radius.
        </li>
        <li style={entry}>
          <strong>Deep Space Network:</strong> NASA’s worldwide set of giant radio antennas that send signals to spacecraft and listen for their replies.
        </li>
        <li style={entry}>
          <strong>Corona:</strong> the Sun’s hot outer atmosphere. It glows faintly, and radio signals that pass close to the Sun go through it. This page’s model leaves its effect out.
        </li>
        <li style={entry}>
          <strong>Superior conjunction:</strong> the time when a planet or spacecraft is on the far side of the Sun as seen from the Earth, so that signals between them pass close to the Sun.
        </li>
        <li style={entry}>
          <strong>General relativity:</strong> Einstein’s theory of gravity, from the Gravity and Curved Spacetime chapter. It describes gravity through the shape of space and time.
        </li>
        <li style={entry}>
          <strong>Shapiro delay:</strong> the name of the effect these tests look for, after Irwin Shapiro, who suggested the test in 1964.
        </li>
        <li style={entry}>
          <strong>Parts per million (ppm):</strong> a way of saying how precise a measurement is. 1 part per million is 1 in every 1,000,000.
        </li>
        <li style={entry}>
          <strong>Give-or-take (±):</strong> the size of the doubt that the people who made a measurement give with it.
        </li>
        {afterRun && (
          <>
            <li style={entry}>
              <strong>Gamma (γ):</strong> a number that is 1 in general relativity and 0 in the ordinary picture of gravity. The papers write their results as how far gamma is from 1.
            </li>
            <li style={entry}>
              <strong>The ordinary (Newtonian) picture of gravity:</strong> the picture named after Isaac Newton, used in Experiment 8 of the Gravity and Curved Spacetime chapter. On this page it gives half the extra time that general relativity does.
            </li>
          </>
        )}
      </ul>

      <p style={subhead}>Formulas (from your page’s own numbers)</p>
      <ol style={{ margin: 0, paddingLeft: '1.25rem' }}>
        <li style={entry}>
          <strong>Time = distance ÷ speed.</strong> Light crosses 1 AU, {spaced(ASTRONOMICAL_UNIT_M)} m, at {spaced(SPEED_OF_LIGHT_M_PER_S)} m a second: {spaced(ASTRONOMICAL_UNIT_M)} ÷ {spaced(SPEED_OF_LIGHT_M_PER_S)} = <strong>{Math.round(oneAuS)} seconds</strong> ({(oneAuS / 60).toFixed(1)} minutes).
        </li>
        <li style={entry}>
          <strong>How far light goes in a microsecond.</strong> {spaced(SPEED_OF_LIGHT_M_PER_S)} m a second × one millionth of a second = <strong>about {Math.round(microsecondM)} metres</strong>.
        </li>
        <li style={entry}>
          <strong>Parts per million.</strong> 1 part per million is 1 in 1,000,000, which is 0.0001 percent. So 20 parts per million of a number is 20 ÷ 1,000,000 of it: of 1,000,000 µs, that is 20 µs.
        </li>
        {afterRun && (
          <>
            <li style={entry}>
              <strong>The extra time in a round trip, to leading order</strong> (from section 4.1.2 of Clifford Will’s review of the tests; his equation is numbered 62 in the arXiv version and 64 in the journal): extra time = 2 × (1 + γ) × (GM ÷ c³) × ln[ (r<sub>Earth</sub> + x<sub>Earth</sub>) × (r<sub>target</sub> + x<sub>target</sub>) ÷ closest² ].
              Here GM ÷ c³ for the Sun is <strong>{SUN_GM_OVER_C3_US.toFixed(4)} µs</strong>; each r is that end’s distance from the Sun’s centre; each x is how far that end is along the path from the closest point; and ln is the natural logarithm, which counts how many times a number has been multiplied by about 2.72. Because x is nearly the same as r when the path is close to the Sun, the bracket is close to 4 r<sub>Earth</sub> r<sub>target</sub> ÷ closest².
            </li>
            <li style={entry}>
              <strong>Worked example: Venus, a path that just touches the Sun’s surface.</strong> Distances in solar radii: the Earth {n1(w.earthRadii)}, Venus {n1(w.targetRadii)}, closest distance {w.closestRadii}. The bracket is about {spaced(w.bracket)}; ln {spaced(w.bracket)} = {n2(w.logOfBracket)}. With γ = 1: extra time = {w.prefactor} × {n4(w.gmOverC3Us)} × {n2(w.logOfBracket)} = <strong>{n1(w.delayUs)} µs</strong>.
            </li>
            <li style={entry}>
              <strong>Will’s rounded form, for a signal that passes close to the Sun</strong> (his equation 63, or 65 in the journal): extra time ≈ ½ (1 + γ) × [{WILL_ROUNDED_COEFFICIENTS.constantUs} − {WILL_ROUNDED_COEFFICIENTS.logUs} × ln(d² ÷ r)] µs, with d the closest distance in solar radii and r the target’s distance from the Sun in AU. For Venus (r = {venusAu.toFixed(2)}), d = 1, γ = 1: ln(1 ÷ {venusAu.toFixed(2)}) = {n3(Math.log(1 / venusAu))}; {WILL_ROUNDED_COEFFICIENTS.constantUs} − {WILL_ROUNDED_COEFFICIENTS.logUs} × {n3(Math.log(1 / venusAu))} = <strong>{n1(rounded)} µs</strong>. That is {n1(rounded - w.delayUs)} µs from {n1(w.delayUs)} µs because Will rounds his two numbers. Worked out from the constants, they are {n1(exactCoefficients.constantUs)} and {n2(exactCoefficients.logUs)}, which give {n1(exactCoefficients.constantUs - exactCoefficients.logUs * Math.log(1 / venusAu))} µs.
            </li>
            <li style={entry}>
              <strong>What a test’s precision means in time and in length.</strong> A test good to P parts per million of an extra time D fixes it to D × P ÷ 1,000,000. For 20 parts per million of {n1(w.delayUs)} µs: {n1(w.delayUs)} × 20 ÷ 1,000,000 = {n5(scale.us)} µs, which is {n2(scale.nanoseconds)} billionths of a second, or about {n1(scale.metres)} metres of light’s path.
            </li>
          </>
        )}
      </ol>
      {!afterRun && <p style={{ margin: '0.5rem 0 0', color: 'var(--text-muted)' }}>More formulas appear here after you run the experiment, because they would give away what you are asked to guess.</p>}
    </details>
  )
}
const n4 = (x: number) => x.toFixed(4)
