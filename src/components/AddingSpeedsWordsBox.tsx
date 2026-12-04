import type { CSSProperties } from 'react'
import { SPEED_OF_LIGHT_M_PER_S, fizeau1851, fizeauWorked, paperTiming, pictureOne, trainExample } from '../physics/addingSpeeds'

// Evidence and Imagination, Experiment 3, audit (Gravity 7 pass), Stage 2: the collapsed "Words and formulas" box (rule of 2026-11-07).
// Wording approved by the owner on 2026-12-04 ("all defaults"): docs/audit/evidence-and-imagination/03-draft-wording.md, section 2.1.
// Part A (words) and Part B (basic formulas) show from the start. Words that name what the page asks about (refractive index, drag, fringe, give-or-take, second postulate) and Part C (the page's
// own formulas, with the run's numbers) show only after Run has finished, because they give away what the predictions ask for (CLAUDE.md §12). Every number comes from the physics module
// (`pictureOne`, `fizeauWorked`, `fizeau1851`, `paperTiming`, `trainExample`), never typed in (CLAUDE.md §9).
// Sources: NIST "SI Units - Length" and BIPM "SI base unit: metre" (c fixed at 299 792 458 m/s; one metre is the path light travels in 1/299 792 458 of a second) and CERN's "How an accelerator works" and
// "The Proton Synchrotron", read by a helper agent on 2026-12-04 (its fetch tool returns summaries: quote-check before relying on exact wording). The 1964 paper's own definition of the second postulate and its
// figures were read from the page images (2026-12-04). The definitions of "GeV", "detector" and "proton synchrotron" as a kind of machine are this page's own plain wording (no plain official page found).

const entry: CSSProperties = { marginBottom: '0.4rem' }
const subhead: CSSProperties = { margin: '0.75rem 0 0.25rem', fontWeight: 'bold' }
const n3 = (x: number) => x.toFixed(3)
const num = (x: number) => String(Number(x.toFixed(3)))
const n2 = (x: number) => x.toFixed(2)
const speedE10 = (cmPerS: number) => (cmPerS / 1e10).toFixed(4)

export function AddingSpeedsWordsBox({ afterRun }: { afterRun: boolean }) {
  const one = pictureOne()
  const train = trainExample()
  const w = fizeauWorked()
  const f = fizeau1851()
  const t = paperTiming()
  return (
    <details style={{ margin: '0.75rem 0 1rem', padding: '0.5rem 0.75rem', border: '1px solid #ccc', borderRadius: '6px', fontSize: '0.875rem' }}>
      <summary style={{ cursor: 'pointer', fontWeight: 'bold' }}>Words and formulas</summary>
      <p style={subhead}>Words</p>
      <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
        <li style={entry}>
          <strong>Relative to:</strong> measured by someone who is moving along with the thing, or who is at rest compared with it. &ldquo;The spaceship&rsquo;s speed relative to the lab&rdquo; is the speed that someone in the lab measures for it.
        </li>
        <li style={entry}>
          <strong>Reference frame:</strong> the point of view of an observer, with the rulers and clocks that observer carries.
        </li>
        <li style={entry}>
          <strong>The everyday sum:</strong> simply adding the two speeds, as in the train example. This page calls it &ldquo;the everyday sum&rdquo; so that it can be compared with the rule that is actually measured.
        </li>
        <li style={entry}>
          <strong>c:</strong> the speed of light in empty space, about 300,000 kilometres per second.
        </li>
        <li style={entry}>
          <strong>Fraction of c:</strong> a speed written as a part of the speed of light. 0.5 c is half of it, about 150,000 kilometres per second, and 1 c is the speed of light itself.
        </li>
        <li style={entry}>
          <strong>The speed of light, exactly:</strong> {SPEED_OF_LIGHT_M_PER_S.toLocaleString('en-US')} metres a second. Since 1983 the metre has been <em>defined</em> from it: one metre is the distance light travels in 1/{SPEED_OF_LIGHT_M_PER_S.toLocaleString('en-US')} of a second (NIST; BIPM).
        </li>
        <li style={entry}>
          <strong>Probe:</strong> in this page&rsquo;s imagined spaceship, a small object that the spaceship fires straight ahead.
        </li>
        <li style={entry}>
          <strong>Gamma ray:</strong> light with extremely high energy. According to NASA, gamma rays have the smallest wavelengths and the most energy of any wave in the electromagnetic spectrum.
        </li>
        <li style={entry}>
          <strong>Neutral pion:</strong> a very short-lived particle that can be made when fast particles hit a target. This page uses only one fact about it: when it falls apart, it gives out gamma rays.
        </li>
        <li style={entry}>
          <strong>Particle accelerator:</strong> a machine that uses electric fields to speed particles up and magnets to steer them (CERN).
        </li>
        <li style={entry}>
          <strong>Proton synchrotron:</strong> a ring-shaped accelerator for protons. CERN&rsquo;s first one ran from 1959 and is a ring of magnets 628 metres round, and the 1964 test used it. (Calling this &ldquo;a kind of machine&rdquo; is our own plain wording.)
        </li>
        <li style={entry}>
          <strong>Detector:</strong> a device that notices when a particle or a gamma ray reaches it. In the 1964 test, two detectors a known distance apart noted when each gamma ray passed.
        </li>
        <li style={entry}>
          <strong>GeV:</strong> a unit of energy used for single particles. One GeV is a billion electron-volts, and an electron-volt is the energy one electron gains when it moves through one volt. (Our own plain definition: we found no plain official page for it.)
        </li>
        <li style={entry}>
          <strong>Model</strong> and <strong>idealisation:</strong> a simplified version of the real thing, with some details left out on purpose so that the main idea stands out. The spaceship and its probe are one.
        </li>
        {!afterRun && (
          <li style={entry}>
            <em>More words appear here after the run, because they name what the page is asking about.</em>
          </li>
        )}
        {afterRun && (
          <>
            <li style={entry}>
              <strong>Refractive index (n):</strong> a number that says how much a material slows light. Light in a material goes at 1 &divide; n times its speed in empty space.
            </li>
            <li style={entry}>
              <strong>Drag (of light by moving water):</strong> how much of the water&rsquo;s own speed the light going through it picks up.
            </li>
            <li style={entry}>
              <strong>Fringe:</strong> one of the light and dark stripes made when two beams of light meet. Fizeau measured how far the stripes moved when the water flowed (his paper calls them &ldquo;franges&rdquo;).
            </li>
            <li style={entry}>
              <strong>Give-or-take:</strong> the size of the possible error that comes with a measurement. &ldquo;(2.9977 &plusmn; 0.0004) &times; 10&sup1;&#8304; cm/s&rdquo; means the value is expected to lie within 0.0004 &times; 10&sup1;&#8304; of 2.9977 &times; 10&sup1;&#8304;.
            </li>
            <li style={entry}>
              <strong>Second postulate of special relativity:</strong> the statement that the speed of light does not depend on how its source is moving. The 1964 paper&rsquo;s own words: &ldquo;the velocity of electromagnetic radiation is independent of the motion of the source&rdquo;.
            </li>
          </>
        )}
      </ul>

      <p style={subhead}>Formulas</p>
      <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
        <li style={entry}>
          <strong>Speed.</strong> Speed = distance &divide; time. Light&rsquo;s speed is {SPEED_OF_LIGHT_M_PER_S.toLocaleString('en-US')} metres in one second.
        </li>
        <li style={entry}>
          <strong>A fraction of c.</strong> a = v &divide; c. A ship moving at 150,000 kilometres a second has a = 0.5.
        </li>
        <li style={entry}>
          <strong>The everyday sum.</strong> Add the two speeds. For the walker and the train: {train.walker} + {train.train} = {train.everyday} metres a second.
        </li>
      </ul>
      {!afterRun && (
        <p style={{ margin: '0.5rem 0 0' }}>
          <em>The page&rsquo;s own formulas, with this run&rsquo;s numbers, appear here after the run.</em>
        </p>
      )}

      {afterRun && (
        <>
          <p style={subhead}>The page&rsquo;s own formulas, with this run&rsquo;s numbers</p>
          <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
            <li style={entry}>
              <strong>The rule.</strong> Lab speed = (a + b) &divide; (1 + a &times; b), with a the spaceship&rsquo;s speed and b the probe&rsquo;s, both as fractions of c. <em>Worked from this run:</em> a = {one.ship}, b = {one.probe}, top = {one.ship} + {one.probe} = {num(one.ship + one.probe)}, bottom = 1 + {one.ship} &times; {one.probe} = {num(1 + one.ship * one.probe)}, result = {num(one.ship + one.probe)} &divide; {num(1 + one.ship * one.probe)} = <strong>{num(one.rule)} c</strong>.
            </li>
            <li style={entry}>
              <strong>A flash of light.</strong> If the probe is light, b = 1, and the rule gives (a + 1) &divide; (1 + a) = 1: <strong>c</strong>, whatever a is.
            </li>
            <li style={entry}>
              <strong>Light in water.</strong> Speed in still water = 1 &divide; n of c. With n = {n3(w.n)} (from Michelson and Morley&rsquo;s n&sup2; = {num(w.nSquared)}): 1 &divide; {n3(w.n)} = <strong>{n3(w.stillWaterSpeed)} c</strong>.
            </li>
            <li style={entry}>
              <strong>The rule&rsquo;s fraction for water.</strong> The rule adds a fraction 1 &minus; 1 &divide; n&sup2; of the water&rsquo;s speed to the light&rsquo;s: 1 &minus; 1 &divide; {num(w.nSquared)} = <strong>{n3(w.share)}</strong>.
            </li>
            <li style={entry}>
              <strong>Fizeau&rsquo;s own numbers.</strong> He printed how far the stripes moved when the flow was reversed: {n2(f.observedShift)} of a stripe&rsquo;s width observed, {n2(f.fullDragShift)} if the water carried the light completely, and {n2(f.fresnelShift)} by Fresnel&rsquo;s partial drag. Divide each by {n2(f.fullDragShift)} to get a fraction of the water&rsquo;s speed: observed {n2(f.observedShift)} &divide; {n2(f.fullDragShift)} = <strong>{n2(f.observedFraction)}</strong>, Fresnel&rsquo;s {n2(f.fresnelShift)} &divide; {n2(f.fullDragShift)} = <strong>{n3(f.fresnelFraction)}</strong>. (He does not print these fractions: the two divisions are our own. Fresnel&rsquo;s {n3(f.fresnelFraction)} and the rule&rsquo;s {n3(w.share)} differ in the third digit; Fizeau printed his shifts to two decimal places, so a third digit is not meaningful.)
            </li>
            <li style={entry}>
              <strong>The 1964 timing.</strong> c&prime; = S &divide; (1/f + &Delta;), with S the distance between the two detectors, f the radio frequency of the accelerator and &Delta; a small time shift found in the measurement. The paper&rsquo;s numbers: S = {t.separationM.toFixed(3)} m, f = {t.frequencyMHz.toFixed(5)} MHz so 1/f = {t.periodNs.toFixed(1)} billionths of a second, &Delta; = {t.shiftNs} &plusmn; {t.shiftGiveOrTakeNs} billionths of a second. {t.separationM.toFixed(3)} m &divide; ({t.periodNs.toFixed(1)} + {t.shiftNs}) billionths of a second = <strong>{speedE10(t.speedCmPerS)} &times; 10&sup1;&#8304; cm/s</strong>. With &Delta; = 0 the same arithmetic gives {speedE10(t.speedIfNoShiftCmPerS)} &times; 10&sup1;&#8304; cm/s, the value the paper uses for c.
            </li>
          </ul>
          <p style={{ margin: '0.5rem 0 0' }}>
            <em>The rule and the water and timing formulas are this page&rsquo;s way of showing the papers&rsquo; numbers. Your trial values in Part 2 are not measurements.</em>
          </p>
        </>
      )}
    </details>
  )
}
