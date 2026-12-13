import { useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { ExternalLink } from './TidalEffectExperiment'
import {
  BARYON_DENSITY_BBN_PDG,
  BARYON_DENSITY_CMB_PDG,
  DEUTERIUM_OBSERVED_E5,
  FREEZE_OUT_KT_MEV,
  GUIDE_WAIT_MAX_S,
  GUIDE_WAIT_MIN_S,
  HELIUM_OBSERVED_EMPRESS,
  HELIUM_OBSERVED_LBT,
  HELIUM_PDG_RECOMMENDED,
  LITHIUM_OBSERVED_E10,
  LITHIUM_OBSERVED_E10_PDG,
  LITHIUM_THEORY_E10,
  LITHIUM_THEORY_E10_PDG,
  LOOSENESS_MAX,
  LOOSENESS_MIN,
  NEUTRON_LIFETIME_BOTTLE_S,
  NEUTRON_LIFETIME_IN_BEAM_S,
  NEUTRON_LIFETIME_S,
  PDG_FREEZE_OUT_ONE_IN,
  PDG_WHEN_NUCLEI_BEGIN_ONE_IN,
  PDG_LITHIUM_QUOTED_SIGMA,
  REAL_WAIT_S,
  guideTrial,
  lithiumLooseness,
  pdgLithiumGapOverGiveOrTake,
} from '../physics/earlyUniverseRecipe'
import type { LithiumPairId } from '../physics/earlyUniverseRecipe'

// Evidence and Imagination, Experiment 6, audit (Gravity 7 pass), Stage 3: the field guide, shown after the tutor's explanation.
// Wording: docs/audit/evidence-and-imagination/06-draft-wording-stage3.md, section C (owner's "all defaults", 2026-12-06).
// Sources, read on 2026-12-06 unless said otherwise: the Particle Data Group review (Fields, Molaro and Sarkar, revised August 2025), its running text for sections 24.1 to 24.5 (pulled from the PDF's streams; tables and figures NOT read);
// NIST's neutron-lifetime page (read 2026-11-01); Coc, Uzan and Vangioni (read in full 2026-11-01); the abstracts of the LBT and EMPRESS papers and parts of Burns's review (2026-11-01). The CERN and NASA pages were read through a fetch helper.
// Our own wording, not from a source: section 7's reading of the numbers and the two sliders. The sliders show this page's simple calculation (a chosen temperature, not a test) and arithmetic on quoted numbers; every figure comes
// from the physics module (CLAUDE.md §9).

const paragraph: CSSProperties = { marginTop: 0, marginBottom: '0.5rem' }
const small: CSSProperties = { fontSize: '0.8125rem', marginTop: '0.25rem', marginBottom: '0.5rem' }
const n1 = (x: number) => x.toFixed(1)
const n2 = (x: number) => x.toFixed(2)

const LINK = {
  pdg: <ExternalLink href="https://pdg.lbl.gov/2026/reviews/rpp2026-rev-bbang-nucleosynthesis.pdf">Particle Data Group: “Big-Bang nucleosynthesis”</ExternalLink>,
  nist: <ExternalLink href="https://www.nist.gov/news-events/news/2014/02/toward-new-precision-measuring-neutron-lifetime">NIST: Toward New Precision in Measuring the Neutron Lifetime</ExternalLink>,
  lbt: <ExternalLink href="https://arxiv.org/abs/2601.22238">The LBT Y_p Project IV (arXiv)</ExternalLink>,
  empress: <ExternalLink href="https://arxiv.org/abs/2506.24050">EMPRESS XV (arXiv)</ExternalLink>,
  coc: <ExternalLink href="https://arxiv.org/abs/1307.6955">Coc, Uzan and Vangioni (arXiv)</ExternalLink>,
  burns: <ExternalLink href="https://arxiv.org/abs/2603.22414">Burns’s review (arXiv)</ExternalLink>,
  cern: <ExternalLink href="https://home.cern/science/physics/early-universe">CERN: The early universe</ExternalLink>,
  nasa: <ExternalLink href="https://science.nasa.gov/universe/overview/">NASA: Cosmic History</ExternalLink>,
}

function Section({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section style={{ marginTop: '1.5rem' }}>
      <h4 style={{ margin: '0 0 0.5rem', fontSize: '1rem' }}>
        {n}. {title}
      </h4>
      {children}
    </section>
  )
}

function Deeper({ items }: { items: ReactNode[] }) {
  return (
    <p style={{ ...small, color: 'var(--text-muted)' }}>
      <strong>Look further:</strong>{' '}
      {items.map((item, i) => (
        <span key={i}>
          {i > 0 && ' · '}
          {item}
        </span>
      ))}
    </p>
  )
}

// Slider 1's picture: the helium share on a ruler from 0 to 35 percent, with this page's calculation and the measured marks.
function HeliumRuler({ heliumPercent }: { heliumPercent: number }) {
  const W = 640
  const x = (p: number) => 30 + (p / 35) * (W - 60)
  const marks = [
    { label: 'LBT (measured)', v: HELIUM_OBSERVED_LBT.value * 100, g: HELIUM_OBSERVED_LBT.giveOrTake * 100, colour: '#15803d', y: 62 },
    { label: 'EMPRESS (measured)', v: HELIUM_OBSERVED_EMPRESS.value * 100, g: HELIUM_OBSERVED_EMPRESS.giveOrTake * 100, colour: '#15803d', y: 88 },
    { label: 'The review’s recommended value', v: HELIUM_PDG_RECOMMENDED.value * 100, g: HELIUM_PDG_RECOMMENDED.giveOrTake * 100, colour: '#0f766e', y: 114 },
  ]
  return (
    <svg viewBox={`0 0 ${W} 150`} width="100%" style={{ background: '#0f172a', borderRadius: '6px', maxWidth: 700 }} role="img" aria-label="A ruler of the helium share from 0 to 35 percent, with this page's own calculation as a cyan dot and three measured or recommended values as green and teal bars.">
      <text x={30} y={18} fill="#e2e8f0" fontSize={12}>
        Helium, percent of the weight
      </text>
      <line x1={x(0)} y1={40} x2={x(35)} y2={40} stroke="#94a3b8" />
      {[0, 5, 10, 15, 20, 25, 30, 35].map((p) => (
        <g key={p}>
          <line x1={x(p)} y1={36} x2={x(p)} y2={44} stroke="#94a3b8" />
          <text x={x(p)} y={32} fill="#cbd5e1" fontSize={10} textAnchor="middle">
            {p}
          </text>
        </g>
      ))}
      <circle cx={x(heliumPercent)} cy={40} r={7} fill="#22d3ee" />
      {marks.map((m) => (
        <g key={m.label}>
          <rect x={x(m.v - m.g)} y={m.y - 8} width={Math.max(2, x(m.v + m.g) - x(m.v - m.g))} height={12} fill={m.colour} />
          <text x={30} y={m.y + 2} fill="#e2e8f0" fontSize={11}>
            {m.label}: {n2(m.v)} ± {n2(m.g)}
          </text>
        </g>
      ))}
      <text x={30} y={142} fill="#22d3ee" fontSize={11}>
        ● This page’s calculation: {n1(heliumPercent)} percent (a simple calculation, not a test)
      </text>
    </svg>
  )
}

// Slider 2's picture: the measured and the calculated lithium-7 ranges, each with its give-or-take made k times as big.
function LithiumRanges({ pair, k }: { pair: LithiumPairId; k: number }) {
  const l = lithiumLooseness(k, pair)
  const W = 640
  const lo = -4
  const hi = 10
  const x = (v: number) => 30 + ((Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo)) * (W - 60)
  return (
    <svg viewBox={`0 0 ${W} 130`} width="100%" style={{ background: '#0f172a', borderRadius: '6px', maxWidth: 700 }} role="img" aria-label="Two ranges of lithium-7 on one ruler, the measured one in green and the calculated one in cyan, each with its give-or-take made larger by the chosen factor.">
      <text x={30} y={18} fill="#e2e8f0" fontSize={12}>
        Lithium-7, ×10⁻¹⁰ atoms per hydrogen atom (the ruler is cut off at −4 and 10)
      </text>
      <line x1={x(lo)} y1={30} x2={x(hi)} y2={30} stroke="#94a3b8" />
      {[-4, -2, 0, 2, 4, 6, 8, 10].map((v) => (
        <g key={v}>
          <line x1={x(v)} y1={26} x2={x(v)} y2={34} stroke="#94a3b8" />
          <text x={x(v)} y={46} fill="#cbd5e1" fontSize={10} textAnchor="middle">
            {v}
          </text>
        </g>
      ))}
      <rect x={x(l.measured.value - l.measured.giveOrTake)} y={58} width={Math.max(2, x(l.measured.value + l.measured.giveOrTake) - x(l.measured.value - l.measured.giveOrTake))} height={14} fill="#15803d" />
      <text x={30} y={88} fill="#86efac" fontSize={11}>
        Measured: {n2(l.measured.value)} ± {n2(l.measured.giveOrTake)}
      </text>
      <rect x={x(l.calculated.value - l.calculated.giveOrTake)} y={96} width={Math.max(2, x(l.calculated.value + l.calculated.giveOrTake) - x(l.calculated.value - l.calculated.giveOrTake))} height={14} fill="none" stroke="#22d3ee" strokeWidth={2} strokeDasharray="5 3" />
      <text x={30} y={124} fill="#67e8f9" fontSize={11}>
        Calculated by others: {n2(l.calculated.value)} ± {n2(l.calculated.giveOrTake)}
      </text>
    </svg>
  )
}

export function EarlyUniverseRecipeFieldGuide() {
  const [waitS, setWaitS] = useState<number>(REAL_WAIT_S)
  const [k, setK] = useState<number>(LOOSENESS_MIN)
  const [pair, setPair] = useState<LithiumPairId>('page')
  const trial = guideTrial(waitS)
  const loose = lithiumLooseness(k, pair)
  const lithiumDifference = Math.abs((pair === 'page' ? LITHIUM_THEORY_E10 : LITHIUM_THEORY_E10_PDG).value - (pair === 'page' ? LITHIUM_OBSERVED_E10 : LITHIUM_OBSERVED_E10_PDG).value)
  return (
    <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '3px solid #0066cc' }}>
      <h3 style={{ margin: '0 0 0.5rem', color: '#0066cc' }}>Field guide: the first three minutes, and how well they are tested</h3>
      <p style={paragraph}>
        You have now seen the recipe and how well it has been tested. This guide is for anyone who wants to look further. Each section says where its facts come from. Links open in a new tab.
      </p>

      <Section n={1} title="The first three minutes, in order">
        <p style={paragraph}>
          About 1 second after the start the temperature was about 1 MeV, and the changes that turned neutrons into protons and back could no longer keep up, so the neutron share was fixed at about 1 in {PDG_FREEZE_OUT_ONE_IN}. Then neutrons slowly decayed, to about 1 in {PDG_WHEN_NUCLEI_BEGIN_ONE_IN}.
          Light was still so energetic that it broke up deuterium as fast as it formed, until the temperature fell to about 0.1 MeV, about three minutes in. Then deuterium survived, and nearly every neutron was locked into helium-4. By then the gas was thin, “comparable to that of air”, so
          only collisions of two particles at a time mattered. <em>All of this is from the Particle Data Group review (section 24.2).</em>
        </p>
        <Deeper items={[LINK.pdg, <>{LINK.cern} (“within minutes”)</>, <>{LINK.nasa} (“after five minutes”, a rounder way to say the same)</>]} />
      </Section>

      <Section n={2} title="Why helium, and almost nothing heavier">
        <p style={paragraph}>
          There is <strong>no stable nucleus with 5 or 8 particles</strong>. So helium could not grow by taking one more proton or one more neutron, nor by two helium nuclei joining, and heavier nuclei had to climb a steep wall of electric push-back between their protons. So the neutrons stopped at
          helium-4, apart from the tiny amounts of lithium-7. <em>From the Particle Data Group review (section 24.2).</em>
        </p>
        <Deeper items={[LINK.pdg]} />
      </Section>

      <Section n={3} title="How helium is measured">
        <p style={paragraph}>
          Nobody can visit the early universe, so astronomers look at the gas in galaxies that have made very few heavy elements, because their gas is nearest to the first gas. They measure the light that helium and hydrogen give out in that gas, correct for what stars added since, and read off the
          helium share. The LBT team used 54 such gas clouds, with 15 in the final average ({n2(HELIUM_OBSERVED_LBT.value * 100)} ± {n2(HELIUM_OBSERVED_LBT.giveOrTake * 100)} percent). The EMPRESS team used infrared light from 29 galaxies, seen with the Subaru telescope, and added others
          ({n2(HELIUM_OBSERVED_EMPRESS.value * 100)} ± {n2(HELIUM_OBSERVED_EMPRESS.giveOrTake * 100)}). The review says the analyses differ in how they extend results to a galaxy with no heavy elements, how uniform the data are, and how impossible values are treated in the fitting.
          <em> From the Particle Data Group review (section 24.3) and the abstracts of the two papers.</em>
        </p>
        <Deeper items={[LINK.lbt, LINK.empress, LINK.pdg]} />
      </Section>

      <Section n={4} title="Deuterium, a meter for ordinary matter">
        <p style={paragraph}>
          How much deuterium is left depends on how much ordinary matter there was, because the nuclear reactions in those minutes depend on it. So the 12 best measurements of deuterium in faraway gas clouds, which give {DEUTERIUM_OBSERVED_E5.value} ± {DEUTERIUM_OBSERVED_E5.giveOrTake} (×10⁻⁵ atoms
          per hydrogen atom), fix the amount of ordinary matter, and that is the 0.02205 in the tutor’s point 11. The review says the agreed range “is essentially determined by D/H”. Helium depends on it only very weakly. <em>From the Particle Data Group review (sections 24.2, 24.4 and 24.5).</em>
        </p>
        <Deeper items={[LINK.pdg]} />
      </Section>

      <Section n={5} title="The neutron clock">
        <p style={paragraph}>
          A free neutron lasts {NEUTRON_LIFETIME_S} seconds on average, so that number sets how many neutrons are left, and so how much helium there is. The review says that the spread in its helium prediction comes mainly from the doubt in this number. Two kinds of experiment, one trapping neutrons in a bottle
          ({NEUTRON_LIFETIME_BOTTLE_S} seconds) and one counting them in a beam ({NEUTRON_LIFETIME_IN_BEAM_S} seconds), still disagree by about {Math.round(NEUTRON_LIFETIME_IN_BEAM_S - NEUTRON_LIFETIME_BOTTLE_S)} seconds. <em>From the Particle Data Group review (section 24.2) and NIST’s page.</em>
        </p>
        <Deeper items={[LINK.nist, LINK.pdg]} />
      </Section>

      <Section n={6} title="The lithium problem, plainly">
        <p style={paragraph}>
          Measured, lithium-7 is {LITHIUM_OBSERVED_E10.value} ± {LITHIUM_OBSERVED_E10.giveOrTake}. Calculated, it is {LITHIUM_THEORY_E10_PDG.value} ± {LITHIUM_THEORY_E10_PDG.giveOrTake} in the review (3.3 times as much), or {LITHIUM_THEORY_E10.value} ± {LITHIUM_THEORY_E10.giveOrTake} in the 2026 paper that this page quotes
          (3.8 times). The gap is far wider than the doubts. Either the measurement misses lithium that stars have destroyed, or something in the first minutes is not as in the calculation. Both are open, and scientists have not agreed. <em>From the Particle Data Group review (section 24.5),
          Burns’s review and Coc and others.</em>
        </p>
        <Deeper items={[LINK.pdg, LINK.coc, LINK.burns]} />
      </Section>

      <Section n={7} title={`Reading “${n1(pdgLithiumGapOverGiveOrTake())} give-or-takes away”`}>
        <p style={paragraph}>
          A give-or-take (the σ, “sigma”) is the size of a doubt. The review’s lithium gap is {n2(LITHIUM_THEORY_E10_PDG.value)} − {n2(LITHIUM_OBSERVED_E10_PDG.value)} = {n2(lithiumDifferenceForReview())}, which is {n2(lithiumDifferenceForReview())} ÷ ({LITHIUM_THEORY_E10_PDG.giveOrTake} + {LITHIUM_OBSERVED_E10_PDG.giveOrTake}) ={' '}
          <strong>{n1(pdgLithiumGapOverGiveOrTake())}</strong> of the two doubts added together. The review says {PDG_LITHIUM_QUOTED_SIGMA} in its own way of counting. Whichever way you count it, a gap of several give-or-takes is not a coincidence you would expect in a fair test, and that is why lithium is called a problem.
          <em> The reading of the numbers is this page’s own; the {PDG_LITHIUM_QUOTED_SIGMA} is the review’s.</em>
        </p>
        <Deeper items={[LINK.pdg]} />
      </Section>

      <Section n={8} title="Try it: how long the neutrons wait">
        <p style={paragraph}>
          Slide the wait and watch this page’s own calculation. It is a simple calculation with a chosen temperature of {FREEZE_OUT_KT_MEV} MeV, <strong>not a test</strong>, and the measured values are drawn only for comparison.
        </p>
        <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
          Wait: <strong>{waitS} seconds</strong>
          {waitS === REAL_WAIT_S && ' (the value used on this page, about three minutes)'}
          <input
            type="range"
            min={GUIDE_WAIT_MIN_S}
            max={GUIDE_WAIT_MAX_S}
            step={1}
            value={waitS}
            onChange={(e) => setWaitS(Number(e.target.value))}
            aria-label="How long the neutrons wait, in seconds"
            style={{ display: 'block', width: '100%', maxWidth: 700 }}
          />
        </label>
        <p style={{ ...small, marginBottom: '0.5rem' }}>
          Neutrons for every proton: <strong>{trial.neutronsPerProton.toFixed(4)}</strong> (1 in {n1(trial.oneIn)}) · neutrons left from the start: <strong>{Math.round(trial.leftPercent)} percent</strong> · helium by mass: <strong>{n1(trial.heliumPercent)} percent</strong> · helium atoms for every 100 hydrogen atoms:{' '}
          <strong>{n2(trial.atomsPerHundred)}</strong>
        </p>
        <HeliumRuler heliumPercent={trial.heliumPercent} />
        <p style={small}>
          These are your own trial values on this page’s simple calculation. They do not say the real early universe waited that long.
        </p>
      </Section>

      <Section n={9} title="Try it: how loose would lithium’s measurement need to be?">
        <p style={paragraph}>
          Make every give-or-take {LOOSENESS_MIN} to {LOOSENESS_MAX} times as big, and see whether the measured and the calculated ranges reach each other. This is arithmetic on the quoted numbers. It does not say how loose the real measurement is.
        </p>
        <div style={{ marginBottom: '0.5rem' }}>
          {(['page', 'review'] as const).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => setPair(id)}
              className={`toggle-button${pair === id ? ' is-selected' : ''}`}
              style={{ marginRight: '0.5rem', padding: '0.4rem 0.9rem', fontSize: '0.8125rem' }}
            >
              {id === 'page' ? `This page’s pair (${LITHIUM_THEORY_E10.value} and ${LITHIUM_OBSERVED_E10.value})` : `The review’s pair (${LITHIUM_THEORY_E10_PDG.value} and ${LITHIUM_OBSERVED_E10_PDG.value})`}
            </button>
          ))}
        </div>
        <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
          Every give-or-take × <strong>{k.toFixed(1)}</strong>
          <input
            type="range"
            min={LOOSENESS_MIN}
            max={LOOSENESS_MAX}
            step={0.5}
            value={k}
            onChange={(e) => setK(Number(e.target.value))}
            aria-label="Factor to multiply every give-or-take by"
            style={{ display: 'block', width: '100%', maxWidth: 700 }}
          />
        </label>
        <p style={{ ...small, marginBottom: '0.5rem' }}>
          <strong>{loose.reach ? 'The ranges reach each other.' : 'The ranges do not reach each other.'}</strong> The gap is {n2(lithiumDifference)}. With this pair they first reach each other at <strong>{n1(loose.firstReachAt)} times</strong> the give-or-takes.
        </p>
        <LithiumRanges pair={pair} k={k} />
      </Section>

      <p style={{ ...small, marginTop: '1.5rem', color: 'var(--text-muted)' }}>
        <strong>What was read and what was not.</strong> Read: the text of sections 24.1 to 24.5 of the Particle Data Group review (Fields, Molaro and Sarkar, revised August 2025) on 6 December 2026, and its two tables (D/H and helium) and Figure 24.1 on 13 December 2026 (it has no table of predicted against observed abundances); the NIST page; Coc, Uzan and Vangioni in full (2013); the LBT, EMPRESS XV and Burns papers as full text (13 December 2026); Cooke and others (2018) and Sbordone and others (2010) as text. Read again as page text on 13 December 2026: the CERN and NASA pages. <strong>Read only as summaries (13 December 2026):</strong> the newer work named in Part 3, including the July 2026 paper on a possible deuterium tension. <strong>Not read:</strong> Matas Pinto and others (2021) beyond its abstract, and any plain official page on very metal-poor galaxies or on the lithium problem (none was found). <strong>This page&rsquo;s chosen temperature of {FREEZE_OUT_KT_MEV} MeV has no source of its own, and sources do not agree on one:</strong> the PDG review gives about 1 MeV, Cyburt and others (2016) and Pitrou and others (2018) about 0.8 MeV. Our own wording, not from a source: section 7&rsquo;s reading of the
        numbers and the two sliders. Baryon densities quoted in the tutor’s point 11: {BARYON_DENSITY_BBN_PDG.value} ± {BARYON_DENSITY_BBN_PDG.giveOrTake} and {BARYON_DENSITY_CMB_PDG.value} ± {BARYON_DENSITY_CMB_PDG.giveOrTake}.
      </p>
    </div>
  )
}

function lithiumDifferenceForReview(): number {
  return Math.abs(LITHIUM_THEORY_E10_PDG.value - LITHIUM_OBSERVED_E10_PDG.value)
}
