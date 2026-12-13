import type { CSSProperties } from 'react'
import {
  FREEZE_OUT_KT_MEV,
  FREEZE_OUT_TIME_S,
  HELIUM_OBSERVED_LBT,
  HELIUM_TO_HYDROGEN_WEIGHT,
  LITHIUM_OBSERVED_E10,
  LITHIUM_OBSERVED_E10_PDG,
  LITHIUM_THEORY_E10,
  LITHIUM_THEORY_E10_PDG,
  NEUTRON_LIFETIME_S,
  NEUTRON_PROTON_MASS_DIFFERENCE_MEV,
  REAL_WAIT_S,
  heliumAtomsPerHundredHydrogen,
  pageLithiumRatio,
  pdgFreezeOutCheck,
  pdgLithiumRatio,
  recipe,
} from '../physics/earlyUniverseRecipe'

// Evidence and Imagination, Experiment 6, audit (Gravity 7 pass), Stage 2: the collapsed "Words and formulas" box (rule of 2026-11-07).
// Wording: docs/audit/evidence-and-imagination/06-draft-wording-stage2.md, section G3 (owner's "all defaults", 2026-12-06).
// The words and the first formula show from the start. Formulas 3 to 7 (the helium share, the atom count, the neutron rule at the start, the decay and the lithium ratio) show only after Run has finished,
// because they give or hint at the two answers the predictions ask for (CLAUDE.md §12). Every number comes from the physics module (CLAUDE.md §9).
// Sources: the helium share rule, 1 in 6 and 1 in 7, the lifetime and the mass difference agree with the Particle Data Group review (Fields, Molaro and Sarkar, revised August 2025, read 2026-12-06 in its running text).
// The lithium-7, give-or-take, metal-poor, percentage point and baryon entries are this page's own plain wording.

const entry: CSSProperties = { marginBottom: '0.4rem' }
const subhead: CSSProperties = { margin: '0.75rem 0 0.25rem', fontWeight: 'bold' }
const n1 = (x: number) => x.toFixed(1)
const n2 = (x: number) => x.toFixed(2)
const n3 = (x: number) => x.toFixed(3)
const n4 = (x: number) => x.toFixed(4)

export function EarlyUniverseRecipeWordsBox({ afterRun }: { afterRun: boolean }) {
  const smallCount = 10
  const bigCount = 5
  const bigMass = bigCount * HELIUM_TO_HYDROGEN_WEIGHT
  const totalMass = smallCount * 1 + bigMass
  const r = recipe()
  const decaySeconds = REAL_WAIT_S - FREEZE_OUT_TIME_S
  const pdg = pdgFreezeOutCheck()
  const lbtY = HELIUM_OBSERVED_LBT.value
  const atoms = heliumAtomsPerHundredHydrogen(lbtY)
  return (
    <details style={{ margin: '0.75rem 0 1rem', padding: '0.5rem 0.75rem', border: '1px solid #ccc', borderRadius: '6px', fontSize: '0.875rem' }}>
      <summary style={{ cursor: 'pointer', fontWeight: 'bold' }}>Words and formulas</summary>
      <p style={{ margin: '0.5rem 0 0' }}>
        {afterRun
          ? 'The words and all the formulas are shown now that the run has finished.'
          : 'The words are here from the start, with the formula that does not give away your predictions. The other formulas appear in this box after the run.'}
      </p>
      <p style={subhead}>Words</p>
      <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
        <li style={entry}>
          <strong>Element:</strong> a kind of atom, such as hydrogen, helium or lithium, set by how many protons its nucleus holds.
        </li>
        <li style={entry}>
          <strong>Nucleus:</strong> the tiny centre of an atom, made of protons and neutrons.
        </li>
        <li style={entry}>
          <strong>Proton and neutron:</strong> the two particles that make up a nucleus. A proton has a positive electric charge. A neutron has none, and is slightly heavier.
        </li>
        <li style={entry}>
          <strong>Isotope, helium-4 and deuterium:</strong> an isotope is a version of an element with a particular number of neutrons. Helium-4 has 2 protons and 2 neutrons. Deuterium is hydrogen with one proton and one neutron.
        </li>
        <li style={entry}>
          <strong>Lithium-7:</strong> the nucleus of lithium with 3 protons and 4 neutrons (3 + 4 = 7). Only a very small amount of it was made in the early universe.
        </li>
        <li style={entry}>
          <strong>Ordinary matter:</strong> the matter that atoms are made of, as opposed to dark matter.
        </li>
        <li style={entry}>
          <strong>Nucleosynthesis:</strong> the making of nuclei. Big Bang nucleosynthesis is the making of the first nuclei in the early universe, in its first minutes.
        </li>
        <li style={entry}>
          <strong>MeV:</strong> a million electron-volts, a unit of energy used for single particles.
        </li>
        <li style={entry}>
          <strong>By number and by mass:</strong> two ways to give a share of a mixture: counting the atoms, or weighing them.
        </li>
        <li style={entry}>
          <strong>Abundance:</strong> how much there is of an element, as a share of the whole.
        </li>
        <li style={entry}>
          <strong>Give-or-take (±):</strong> how much a measured or calculated number could be off, written after the “±”. “878.4 ± 0.5 seconds” means the true value is probably between 877.9 and 878.9 seconds.
        </li>
        <li style={entry}>
          <strong>Neutron lifetime:</strong> the average time a free neutron lasts before it turns into a proton: {NEUTRON_LIFETIME_S} seconds ({n1(NEUTRON_LIFETIME_S / 60)} minutes).
        </li>
        <li style={entry}>
          <strong>Metal-poor (a very metal-poor galaxy):</strong> to astronomers, “metals” means every element heavier than helium. A very metal-poor galaxy has made very few of them, so its gas is close to what the universe started with.
        </li>
        <li style={entry}>
          <strong>Percentage point:</strong> the plain gap between two percentages. From 40 to 35 percent is 5 percentage points.
        </li>
        <li style={entry}>
          <strong>Dwarf galaxy:</strong> a small galaxy, much smaller than our Milky Way (the ESA/Webb picture’s own description of I Zwicky 18).
        </li>
        <li style={entry}>
          <strong>Afterglow:</strong> the light left over from when the universe became see-through, about 380,000 years after the start (ESA’s Planck map says 380,000 years; the NASA timeline says 375,000 years after inflation). It is now seen as the microwave background, which the Cosmology chapter looks at.
        </li>
        <li style={entry}>
          <strong>Baryon:</strong> a proton or a neutron. “Baryon density” is how many there are in a given volume.
        </li>
      </ul>

      <p style={subhead}>Formulas (with your page’s own numbers)</p>
      <ol style={{ margin: 0, paddingLeft: '1.25rem' }}>
        <li style={entry}>
          <strong>Share by number and share by mass.</strong> Share by number = (count of one kind) ÷ (count of all). Share by mass = (weight of one kind) ÷ (weight of all). <em>Example:</em> {bigCount} big marbles of {HELIUM_TO_HYDROGEN_WEIGHT} grams among {smallCount} small marbles of 1 gram. By number: {bigCount} ÷ {bigCount + smallCount} = {Math.round((bigCount / (bigCount + smallCount)) * 100)} percent.
          By mass: {bigMass} ÷ {totalMass} = {Math.round((bigMass / totalMass) * 100)} percent.
        </li>
        {afterRun && (
          <>
            <li style={entry}>
              <strong>Helium by mass, from the neutrons.</strong> Helium share = 2x ÷ (1 + x), where x is the number of neutrons for each proton. <em>Example (this page’s own calculation):</em> x = {n4(r.neutronsPerProton)} (1 in {n1(r.neutronsPerProtonAsOneIn)}) gives 2 × {n4(r.neutronsPerProton)} ÷ {n4(1 + r.neutronsPerProton)} = {n3(r.heliumMassShare)}, which is {n1(r.heliumMassShare * 100)} percent. The Particle
              Data Group review gives the same counting rule.
            </li>
            <li style={entry}>
              <strong>Helium atoms for every 100 hydrogen atoms.</strong> 100 × (Y ÷ {HELIUM_TO_HYDROGEN_WEIGHT}) ÷ (1 − Y), where Y is the helium share by mass and {HELIUM_TO_HYDROGEN_WEIGHT} is a helium atom’s weight against a hydrogen atom’s 1. <em>Example:</em> Y = {lbtY} gives 100 × {n4(lbtY / HELIUM_TO_HYDROGEN_WEIGHT)} ÷ {n4(1 - lbtY)} = {n2(atoms)}.
            </li>
            <li style={entry}>
              <strong>How many neutrons there are at the start.</strong> x₀ = e^(−Q ÷ T), where Q is the {n2(NEUTRON_PROTON_MASS_DIFFERENCE_MEV)} MeV mass difference and T is a temperature in MeV. <em>Example:</em> this page uses T = {FREEZE_OUT_KT_MEV} MeV, so x₀ = e^(−{n2(NEUTRON_PROTON_MASS_DIFFERENCE_MEV)} ÷ {FREEZE_OUT_KT_MEV}) = {n4(r.freezeOutNeutronsPerProton)}, about 1 in {n1(1 / r.freezeOutNeutronsPerProton)}.{' '}
              <em>Said plainly:</em> {FREEZE_OUT_KT_MEV} MeV was chosen by this page so that the rule gives the Particle Data Group review’s “about 1 in 6”. The review itself says “about 1 MeV”, which this rule would turn into 1 in {n1(pdg.oneInAtOneMeV)}. The page does not hide the difference.
            </li>
            <li style={entry}>
              <strong>How many neutrons are left after a wait.</strong> x = x₀ × e^(−t ÷ {NEUTRON_LIFETIME_S}), with t in seconds. <em>Example:</em> t = {decaySeconds} seconds (the {REAL_WAIT_S}-second wait, counted from {FREEZE_OUT_TIME_S} second): e^(−{decaySeconds} ÷ {NEUTRON_LIFETIME_S}) = {n4(r.neutronsLeftFraction)}, so {n4(r.freezeOutNeutronsPerProton)} × {n4(r.neutronsLeftFraction)} = {n4(r.neutronsPerProton)}.
            </li>
            <li style={entry}>
              <strong>How many times bigger one number is than another.</strong> Ratio = the bigger ÷ the smaller. <em>Example:</em> the published lithium-7 calculation this page quotes, {LITHIUM_THEORY_E10.value}, over the measurement, {LITHIUM_OBSERVED_E10.value}: {LITHIUM_THEORY_E10.value} ÷ {LITHIUM_OBSERVED_E10.value} = {n1(pageLithiumRatio())}. The Particle Data Group review’s own pair, {LITHIUM_THEORY_E10_PDG.value} ÷{' '}
              {LITHIUM_OBSERVED_E10_PDG.value}, gives {n2(pdgLithiumRatio())}, which the review rounds to 3.3.
            </li>
          </>
        )}
      </ol>
    </details>
  )
}
