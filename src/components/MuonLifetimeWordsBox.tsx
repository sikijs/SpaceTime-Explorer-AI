import type { CSSProperties } from 'react'
import {
  MOUNT_BETA,
  MOUNT_HEIGHT_M,
  REST_LIFETIME_US,
  RING_GAMMA,
  SPEED_OF_LIGHT_M_PER_S,
  factorWorked,
  flightTimeInLifetimes,
  flightTimeUs,
  halfLifeUs,
  lightDistanceInOneLifetimeM,
  meanDecayLengthM,
  muonView,
  ringPredictedLifetimeUs,
  shareAfterLifetimes,
} from '../physics/muonLifetime'

// Evidence and Imagination, Experiment 4, audit (Gravity 7 pass), Stage 2: the collapsed "Words and formulas" box (rule of 2026-11-07).
// Wording: docs/audit/evidence-and-imagination/04-draft-wording.md, section 2a (owner's "all defaults", 2026-12-05).
// The words and the first three formulas show from the start. The factor, the longer lifetime, the average distance before falling apart, the muon's road and the ring's lifetime, and the words "special
// relativity" and "the factor", show only after Run has finished, because they say that a moving muon lasts longer and so give away what the predictions ask for (CLAUDE.md §12). Every number comes
// from the physics module, never typed in (CLAUDE.md §9). Sources: the half-life and mean-life relation (t1/2 = 0.693 T) and the exponential rule N = N0 e^(-t/T) are from Berkeley Lab's "Radioactivity"
// page (read in Chrome 2026-12-05); "heavy cousin of the electron" from Fermilab's "Muons" page and "about 200 times more massive" from Fermilab's Muon g-2 release; the decay into an electron and two neutrinos
// from the Department of Energy's "DOE Explains...Muons"; "mostly single protons" from the Pierre Auger Observatory. The definitions of "background", "give-or-take", "share still alive" and "storage ring"
// are this page's own plain wording.

const entry: CSSProperties = { marginBottom: '0.4rem' }
const subhead: CSSProperties = { margin: '0.75rem 0 0.25rem', fontWeight: 'bold' }
const n1 = (x: number) => x.toFixed(1)
const n2 = (x: number) => x.toFixed(2)
const n3 = (x: number) => x.toFixed(3)
const spaced = (x: number) => String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, ',')

export function MuonLifetimeWordsBox({ afterRun }: { afterRun: boolean }) {
  const lightM = lightDistanceInOneLifetimeM()
  const tripUs = flightTimeUs(MOUNT_HEIGHT_M, MOUNT_BETA)
  const tripLifetimes = flightTimeInLifetimes(MOUNT_HEIGHT_M, MOUNT_BETA)
  const oneLifetime = shareAfterLifetimes(1)
  const threeLifetimes = shareAfterLifetimes(3)
  const w = factorWorked(MOUNT_BETA)
  const view = muonView(MOUNT_HEIGHT_M, MOUNT_BETA)
  const lifetimeInFlightUs = view.gamma * REST_LIFETIME_US
  return (
    <details style={{ margin: '0.75rem 0 1rem', padding: '0.5rem 0.75rem', border: '1px solid #ccc', borderRadius: '6px', fontSize: '0.875rem' }}>
      <summary style={{ cursor: 'pointer', fontWeight: 'bold' }}>Words and formulas</summary>
      <p style={{ margin: '0.5rem 0 0' }}>
        The words are here from the start, with the formulas that do not give away your predictions. The other formulas, and three more words, appear in this box after the run.
      </p>
      <p style={subhead}>Words</p>
      <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
        <li style={entry}>
          <strong>Muon:</strong> a tiny particle, a heavy cousin of the electron, about 200 times heavier. At rest it does not last: on average it falls apart after about {REST_LIFETIME_US.toFixed(1)} millionths of a second.
        </li>
        <li style={entry}>
          <strong>Cosmic ray:</strong> a very fast particle that comes from space and hits the air. Most are single protons, the nuclei of hydrogen atoms.
        </li>
        <li style={entry}>
          <strong>Decay:</strong> a particle falling apart into lighter particles. A muon decays into an electron and two kinds of very light particles called neutrinos.
        </li>
        <li style={entry}>
          <strong>Average lifetime:</strong> the average time a muon lasts before it decays: {REST_LIFETIME_US.toFixed(3)} µs for a muon at rest. Some last less and a few last more.
        </li>
        <li style={entry}>
          <strong>Half-life:</strong> the time it takes for half of a crowd to fall apart. It is not the same as the average lifetime. For muons at rest it is {n2(halfLifeUs())} µs, which is 0.693 × {REST_LIFETIME_US.toFixed(3)}. This page uses the average lifetime, not the half-life.
        </li>
        <li style={entry}>
          <strong>Microsecond (µs):</strong> one millionth of a second.
        </li>
        <li style={entry}>
          <strong>Share still alive:</strong> out of every 100 muons that start together, how many have not yet decayed.
        </li>
        <li style={entry}>
          <strong>Storage ring:</strong> a circular track, with magnets round it, that keeps particles going round and round so that they can be timed for as long as they last.
        </li>
        <li style={entry}>
          <strong>c and fraction of c:</strong> c is the speed of light in empty space, about 300,000 kilometres a second. 0.995 c means 99.5 percent of that, about 298,000 kilometres a second.
        </li>
        <li style={entry}>
          <strong>Relative to the lab, and frame of reference:</strong> a speed or a time is always measured by someone. &ldquo;Relative to the lab&rdquo; means as measured by someone at rest in the laboratory or on the ground. A frame of reference is that observer&rsquo;s point of view, with the
          rulers and clocks the observer carries.
        </li>
        <li style={entry}>
          <strong>Background:</strong> counts that a detector makes that do not come from the thing being studied, such as other stray particles. Frisch and Smith measured the background and took it off.
        </li>
        <li style={entry}>
          <strong>Give-or-take (±):</strong> how far a measured number could be off. &ldquo;563 ± 10&rdquo; means the true average is probably within about 10 of 563.
        </li>
        {afterRun && (
          <>
            <li style={entry}>
              <strong>Special relativity:</strong> the theory, from 1905, that the first chapter of this site explains. It says how time and length are measured by observers who move relative to each other.
            </li>
            <li style={entry}>
              <strong>The factor:</strong> a number that depends only on the speed. By the ground&rsquo;s clocks, a moving muon&rsquo;s average lifetime is the lifetime at rest multiplied by this factor. The formulas below work it out.
            </li>
            <li style={entry}>
              <strong>Average distance before falling apart:</strong> how far a muon goes, on average, before it decays, as the ground measures it.
            </li>
          </>
        )}
      </ul>

      <p style={subhead}>Formulas (from your page&rsquo;s own numbers)</p>
      <ol style={{ margin: 0, paddingLeft: '1.25rem' }}>
        <li style={entry}>
          <strong>Distance = speed × time.</strong> Light: 300,000 km/s × 0.0000022 s = about 0.66 km, which is {lightM.toFixed(0)} metres. This is how far light goes in one average muon lifetime.
        </li>
        <li style={entry}>
          <strong>Share left after n lifetimes = 0.368 multiplied by itself n times.</strong> After one lifetime {n3(oneLifetime)}, so {n1(oneLifetime * 100)} of every 100. After three: {n3(oneLifetime)} × {n3(oneLifetime)} × {n3(oneLifetime)} = {n2(threeLifetimes)}, so {n1(threeLifetimes * 100)} of every
          100. In symbols, N = N₀ × e<sup>−t ÷ τ</sup>, where N₀ is the number at the start, N the number left after a time t, τ the average lifetime and e = 2.718… The number 0.368 is 1 ÷ e. It is the same rule (Berkeley Lab&rsquo;s page on radioactivity gives it).
        </li>
        <li style={entry}>
          <strong>Trip time = height ÷ speed.</strong> For the mountain: {spaced(MOUNT_HEIGHT_M)} m ÷ ({MOUNT_BETA} × {spaced(SPEED_OF_LIGHT_M_PER_S)} m/s) = {n2(tripUs)} millionths of a second. In lifetimes: {n2(tripUs)} ÷ {REST_LIFETIME_US.toFixed(3)} = {n2(tripLifetimes)}.
        </li>
        {afterRun && (
          <>
            <li style={entry}>
              <strong>The factor = 1 ÷ √(1 − β²),</strong> where β is the speed as a fraction of c. For {MOUNT_BETA} c: β × β = {w.betaSquared.toFixed(6)}; 1 − {w.betaSquared.toFixed(6)} = {w.oneMinus.toFixed(6)}; the square root is {w.root.toFixed(4)}; and 1 ÷ {w.root.toFixed(4)} = <strong>{n2(w.factor)}</strong>.
            </li>
            <li style={entry}>
              <strong>Lifetime as the ground measures it = factor × lifetime at rest.</strong> {n2(w.factor)} × {REST_LIFETIME_US.toFixed(3)} = <strong>{n1(lifetimeInFlightUs)} µs</strong>.
            </li>
            <li style={entry}>
              <strong>Average distance before falling apart = speed × that lifetime.</strong> {MOUNT_BETA} × {spaced(SPEED_OF_LIGHT_M_PER_S)} m/s × {n1(lifetimeInFlightUs)} µs = <strong>about {spaced(meanDecayLengthM(MOUNT_BETA))} metres</strong>, against {lightM.toFixed(0)} metres with no change to the lifetime.
            </li>
            <li style={entry}>
              <strong>The road in the muon&rsquo;s own description = height ÷ factor.</strong> {spaced(MOUNT_HEIGHT_M)} m ÷ {n2(w.factor)} = <strong>{n1(view.roadM)} m</strong>.
            </li>
            <li style={entry}>
              <strong>The ring.</strong> Lifetime in the ring = factor × lifetime at rest = {RING_GAMMA} × {REST_LIFETIME_US.toFixed(3)} = <strong>{n2(ringPredictedLifetimeUs())} µs</strong>.
            </li>
          </>
        )}
      </ol>
    </details>
  )
}
