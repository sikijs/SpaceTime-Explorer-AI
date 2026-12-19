import { useState } from 'react'
import type { ReactNode } from 'react'
import {
  BEVATRON_ANTIPROTONS_COUNTED,
  BEVATRON_DESIGN_ENERGY_GEV,
  BEVATRON_OTHER_PARTICLES_PER_ANTIPROTON,
  BEVATRON_RUN_HOURS,
  COURIER_FIXED_TARGET_ENERGY_GEV,
  COURIER_PAIR_ENERGY_GEV,
  GUIDE_X_SLIDER,
  HIGGS_MASS_PDG_GEV,
  LHC_RUN3_BEAM_ENERGY_GEV,
  NEUTRAL_PION_REST_ENERGY_MEV,
  PROTON_REST_ENERGY_MEV,
  fixedTargetBeamTotalGeV,
  guideNewMass,
  guidePrice,
  guidePrices,
  priceInGeV,
  priceRatio,
} from '../physics/makingNewParticles'
import { ExternalLink } from './TidalEffectExperiment'
import { LookForList } from './WideBinariesExperiment'

// Spacetime Geometry, Experiment 6: the opening hook and "The price of a new particle field guide" (Step 10, 19 December 2026), shown after Section B's tutor explanation so that it gives
// away nothing before the learner has guessed (CLAUDE.md §12). Draft wording: docs/audit/spacetime-geometry/06-fieldguide-draft-wording.md (owner's standing "approve all defaults", 15 December 2026).
// Every number comes from the physics module (CLAUDE.md §9). One photograph is embedded in section 3 (6 October 1955, HAER copy at the Library of Congress; Wikimedia Commons states public domain as a National Park Service work; Berkeley Lab's own policy pages could not be read).
// Sources read on 19 December 2026 (through helpers, not by me): CERN Courier, "Fifty years of antiprotons" (Lynn Yarris, 2 November 2005); CERN, "The Antiproton Decelerator" and "Antimatter".
// Not read (403): Berkeley Lab's "The golden anniversary of the antiproton".

const BASE = import.meta.env.BASE_URL
export const ANTIPROTON_SETUP_IMAGE = `${BASE}images/spacetime-geometry-6/bevatron-antiproton-setup-1955.jpg`

const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const note = { fontSize: '0.8125rem', margin: '0.5rem 0 0', color: 'var(--text-muted)' } as const
const cell = { padding: '0.35rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const, verticalAlign: 'top' as const }
const plain = (n: number, digits = 3) => String(Number(n.toPrecision(digits)))
const gev = (g: number) => (g >= 1000 ? `${plain(g / 1000)} TeV` : g < 1 ? `${plain(g * 1000)} MeV` : `${plain(g)} GeV`)

const HEAD_ON = '#2dd4bf'
const FIXED = '#fb923c'
const TRIAL = '#f472b6'
const MARK = '#fbbf24'

// The opening hook, placed at the very top of Section A's introduction. It says nothing about what the energy must pay for, why a stationary target costs more or what a pair is (CLAUDE.md §12).
export function MakingNewParticlesHook() {
  return (
    <div data-testid="making-new-particles-hook" style={{ borderLeft: '5px solid #d97706', background: 'rgba(217, 119, 6, 0.07)', borderRadius: '0 8px 8px 0', padding: '0.9rem 1.1rem', marginBottom: '1.25rem', color: 'var(--text)' }}>
      <p style={{ margin: '0 0 0.5rem', fontSize: '1.125rem', fontWeight: 'bold' }}>In 1955, a machine built to reach 6.5 billion electron volts found 60 particles in seven hours.</p>
      <p style={{ margin: '0 0 0.75rem', fontSize: '1rem', lineHeight: 1.6 }}>
        CERN Courier says the Bevatron, at Berkeley in California, &ldquo;was designed to accelerate protons up to 6.5 GeV&rdquo; (a GeV is a billion electron volts, a unit of energy for particles), and that &ldquo;Though never its officially stated purpose, the Bevatron was built to go after the antiproton.&rdquo;
        In one run of about seven hours, the team counted {BEVATRON_ANTIPROTONS_COUNTED} antiprotons. For every one made, the article says, {BEVATRON_OTHER_PARTICLES_PER_ANTIPROTON.toLocaleString('en-US')} other particles were created.
      </p>
      <p style={{ margin: '0 0 0.75rem', fontSize: '1rem', lineHeight: 1.6 }}>
        Why build a machine that big for one kind of particle? What does it take to make a particle that was not there before, and does it matter how the collision is arranged? Guess first, then see.
      </p>
      <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>
        Where these facts come from: CERN Courier, &ldquo;Fifty years of antiprotons&rdquo; by Lynn Yarris of Lawrence Berkeley National Laboratory, 2 November 2005 (read on 19 December 2026 through a helper). As of December 2026.
      </p>
    </div>
  )
}

function Section({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section style={{ marginTop: '1.5rem', padding: '1rem 1.25rem', border: '1px solid var(--border-color, #ddd)', borderLeft: `6px solid ${GUIDE}`, borderRadius: '8px', fontSize: '0.9375rem' }}>
      <h4 style={{ margin: '0 0 0.75rem', color: GUIDE, fontSize: '1.125rem' }}>
        {n}. {title}
      </h4>
      {children}
    </section>
  )
}

function Label({ kind }: { kind: 'measured' | 'page-numbers' | 'summary' | 'debated' }) {
  const text = kind === 'measured' ? 'Real measurements and records, as published' : kind === 'page-numbers' ? 'Figures calculated on this page' : kind === 'debated' ? 'Still debated, or still open' : 'What the sources say, in our words'
  const color = kind === 'measured' ? '#0f766e' : kind === 'page-numbers' ? '#7c3aed' : kind === 'debated' ? '#b45309' : '#0369a1'
  return <p style={{ margin: '0 0 0.75rem', fontSize: '0.75rem', fontWeight: 'bold', letterSpacing: '0.04em', textTransform: 'uppercase', color }}>{text}</p>
}

// ---- Section 2: our own picture, "The price of a new particle" ----
// A logarithmic ruler of the energy of motion needed, from 0.1 GeV to 10,000 GeV, 160 pixels for each step of ten.
const P = { left: 70, perStep: 160, minExp: -1, maxExp: 4 }
const px = (g: number) => P.left + (Math.log10(g) - P.minExp) * P.perStep
const PRIGHT = px(10 ** P.maxExp)

function PriceRuler({ trialX }: { trialX: number }) {
  const text = '#e5e7eb'
  const muted = '#9ca3af'
  const rows = [...guidePrices().map((p) => ({ ...p, trial: false })), { ...guidePrice(trialX * PROTON_REST_ENERGY_MEV, 'pion', 'your trial mass'), trial: true }]
  const ticks = [-1, 0, 1, 2, 3, 4]
  const rowY = (i: number) => 120 + i * 62
  const alt = `A ruler of the energy of motion needed to make a new particle, from 0.1 to 10,000 GeV on a logarithmic scale. For each of three real particles and for your trial mass, a teal dot marks head-on beams and an orange dot marks a beam on a stationary target. ${rows.map((r) => `${r.trial ? `Your trial mass of ${plain(r.newMass)} proton masses` : r.label}: head-on ${gev(r.headOnGeV)}, stationary target ${gev(r.fixedTargetGeV)}`).join('; ')}. Vertical lines mark the Bevatron's design energy, 6.5 GeV, and an LHC beam proton's 6.8 TeV.`
  return (
    <svg viewBox="0 0 760 420" style={{ width: '100%', maxWidth: '760px', display: 'block', background: '#0f172a', borderRadius: '8px' }} role="img" aria-label={alt}>
      <text x={16} y={24} fill={text} fontSize={14} fontWeight="bold">The price of a new particle: energy of motion needed</text>
      <text x={16} y={42} fill={muted} fontSize={11}>Calculated here, for two protons colliding. Each step along the ruler is ten times the last.</text>
      {ticks.map((e) => (
        <g key={e}>
          <line x1={px(10 ** e)} y1={70} x2={px(10 ** e)} y2={400} stroke="#1e293b" />
          <text x={px(10 ** e)} y={64} fill={muted} fontSize={10} textAnchor="middle">{e === -1 ? '0.1' : (10 ** e).toLocaleString('en-US')}</text>
        </g>
      ))}
      <text x={PRIGHT} y={56} fill={muted} fontSize={10} textAnchor="end">GeV of energy of motion →</text>
      <line x1={px(BEVATRON_DESIGN_ENERGY_GEV)} y1={70} x2={px(BEVATRON_DESIGN_ENERGY_GEV)} y2={400} stroke={MARK} strokeDasharray="3 4" />
      <text x={px(BEVATRON_DESIGN_ENERGY_GEV) + 4} y={412} fill={MARK} fontSize={10} fontWeight="bold">Bevatron design energy, 6.5 GeV</text>
      <line x1={px(LHC_RUN3_BEAM_ENERGY_GEV)} y1={70} x2={px(LHC_RUN3_BEAM_ENERGY_GEV)} y2={400} stroke={MARK} strokeDasharray="3 4" />
      <text x={px(LHC_RUN3_BEAM_ENERGY_GEV) - 4} y={412} fill={MARK} fontSize={10} fontWeight="bold" textAnchor="end">one LHC beam proton, 6.8 TeV</text>
      {rows.map((r, i) => {
        const y = rowY(i)
        const colour = r.trial ? TRIAL : text
        return (
          <g key={r.trial ? 'trial' : r.id}>
            <text x={16} y={y - 14} fill={colour} fontSize={11} fontWeight="bold">{r.trial ? `Your trial mass: ${plain(r.newMass)} proton masses` : `${r.label[0].toUpperCase()}${r.label.slice(1)}: ${plain(r.newMass)} proton masses`}</text>
            <line x1={px(r.headOnGeV)} y1={y} x2={px(r.fixedTargetGeV)} y2={y} stroke="#64748b" strokeWidth={2} />
            <circle cx={px(r.headOnGeV)} cy={y} r={6} fill={HEAD_ON} stroke="#0f172a" strokeWidth={1.5} />
            <circle cx={px(r.fixedTargetGeV)} cy={y} r={6} fill={FIXED} stroke="#0f172a" strokeWidth={1.5} />
            <text x={px(r.headOnGeV) - 9} y={y + 4} fill={HEAD_ON} fontSize={10} textAnchor="end">head-on {gev(r.headOnGeV)}</text>
            <text x={px(r.fixedTargetGeV) + 9} y={y + 4} fill={FIXED} fontSize={10} textAnchor="start">stationary target {gev(r.fixedTargetGeV)}</text>
            {r.trial && <circle cx={px(r.headOnGeV)} cy={y} r={10} fill="none" stroke={TRIAL} strokeWidth={2} />}
            {r.trial && <circle cx={px(r.fixedTargetGeV)} cy={y} r={10} fill="none" stroke={TRIAL} strokeWidth={2} />}
          </g>
        )
      })}
    </svg>
  )
}

function PriceSection() {
  const [exponent, setExponent] = useState<number>(GUIDE_X_SLIDER.startExponent)
  const x = guideNewMass(exponent)
  const prices = guidePrices()
  const anti = prices[1]
  const higgs = prices[2]
  const pion = prices[0]
  const protonGeV = PROTON_REST_ENERGY_MEV / 1000
  const trial = guidePrice(x * PROTON_REST_ENERGY_MEV, 'pion', 'your trial mass')
  const buttons = [
    { id: 'pion', label: 'A neutral pion', x: pion.newMass },
    { id: 'anti', label: 'An antiproton, with its proton', x: anti.newMass },
    { id: 'higgs', label: 'A Higgs boson', x: higgs.newMass },
  ]
  return (
    <>
      <p style={paragraph}>
        The page found that two head-on beams make all their energy of motion usable, and that a beam on a stationary target needs K = 2X + X²/2 to make a new particle of mass X (in proton masses). Here is what that costs in GeV for three real particles and for a mass of your choice.
        (A daily-life comparison: two cars meeting head-on crumple each other with all their motion; a car hitting a parked one drives the wreck on afterwards, so some of its motion is never available for the crunch.)
      </p>
      <PriceRuler trialX={x} />
      <div style={{ ...note, color: 'inherit', fontSize: '0.875rem' }}>
        <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>How to read this picture.</strong></p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          <li><strong>The ruler</strong> runs from 0.1 to 10,000 GeV of energy of motion (a GeV is a billion electron volts). Each step along it is ten times the last, so a short gap on the page is a huge gap in energy.</li>
          <li><strong>Each row is one new particle.</strong> The teal dot is the energy of motion needed by two beams meeting head-on. The orange dot is the energy needed by a beam on a stationary target. The grey line joins them, so a longer line means a bigger penalty for using a stationary target.</li>
          <li><strong>The first three rows are real particles</strong> (a neutral pion, an antiproton made together with a proton, and a Higgs boson); the pink-ringed row follows your slider.</li>
          <li><strong>The two gold dashed lines</strong> are the Bevatron&rsquo;s design energy, 6.5 GeV, and the energy of one proton in the Large Hadron Collider&rsquo;s beam today, 6.8 TeV (6,800 GeV).</li>
          <li><strong>Units.</strong> This is the energy of motion only; the particles&rsquo; rest energies are not included. A proton at rest is worth {plain(protonGeV)} GeV.</li>
        </ul>
        <p style={{ margin: '0.75rem 0 0.25rem' }}>
          <strong>A worked moment.</strong> An antiproton is made together with a proton, so the new mass is X = 2 proton masses. Head-on: K = X = 2 proton masses = 2 × {plain(protonGeV)} = {plain(anti.headOnGeV)} GeV. Stationary target: K = 2X + X²/2 = 4 + 2 = 6 proton masses = {plain(anti.fixedTargetGeV)} GeV, which is {plain(anti.ratio)} times as much.
          Add the proton&rsquo;s own rest energy and the beam&rsquo;s total energy is {plain(fixedTargetBeamTotalGeV(2))} GeV (our arithmetic).
        </p>
        <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>What to look for.</strong></p>
        <LookForList
          items={[
            { look: 'The antiproton row against the Bevatron line.', means: `The stationary-target dot is at ${plain(anti.fixedTargetGeV)} GeV of motion, ${plain(fixedTargetBeamTotalGeV(2))} GeV in total, just under the Bevatron's 6.5 GeV design energy, while the head-on dot is at ${plain(anti.headOnGeV)} GeV.`, matters: 'A machine that shoots a beam at a stationary target had to reach about 6 GeV to make an antiproton, though two head-on beams would need only about 2 GeV in this page’s simplified rule.' },
            { look: 'The grey line getting longer from the pion row to the Higgs row.', means: `The penalty for a stationary target is ${plain(pion.ratio)} times for a pion, ${plain(anti.ratio)} for the antiproton and ${plain(higgs.ratio)} for a Higgs boson, always 2 + X ÷ 2.`, matters: 'The heavier the particle you want, the more a collider that sends two beams head-on saves, which is one reason physicists build colliders.' },
            { look: 'The Higgs row against the 6.8 TeV line.', means: `By this page's rule a Higgs boson on a stationary target needs ${gev(higgs.fixedTargetGeV)} of motion, more than one LHC beam proton carries (6.8 TeV); head-on it needs ${gev(higgs.headOnGeV)}.`, matters: 'Two LHC beams head-on (13.6 TeV) can make it with plenty to spare. The rule is simplified: real production happens between the pieces inside the protons.' },
          ]}
        />
      </div>
      <p style={note}>
        <strong>Where the real picture comes from.</strong> <em>Measured and published:</em> the neutral pion&rsquo;s mass ({NEUTRAL_PION_REST_ENERGY_MEV} MeV) and the Higgs boson&rsquo;s ({HIGGS_MASS_PDG_GEV} GeV) from the Particle Data Group&rsquo;s 2026 release, the proton&rsquo;s mass, the Bevatron&rsquo;s 6.5 GeV (CERN Courier) and the LHC beam&rsquo;s 6.8 TeV (CERN). <em>Calculated here:</em> every dot, from this page&rsquo;s own formulas for two protons. <em>Imagined for the question:</em> your trial mass. <em>Not claimed:</em> that real machines work from these formulas alone; real targets are nuclei, whose protons already move a little, and the Higgs is made between the pieces inside protons.
      </p>

      <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: '1px dashed var(--border-color, #ccc)', borderRadius: '8px' }}>
        <p style={{ margin: '0 0 0.5rem', fontWeight: 'bold' }}>Try a new particle mass (trial values)</p>
        <div role="group" aria-label="Choose a particle" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
          {buttons.map((b) => {
            const on = Math.abs(Math.log10(x) - Math.log10(b.x)) < 1e-6
            return (
              <button key={b.id} type="button" onClick={() => setExponent(Math.log10(b.x))} aria-pressed={on} className="toggle-button" style={{ padding: '0.35rem 0.8rem', fontWeight: on ? 'bold' : 'normal', border: on ? `2px solid ${TRIAL}` : '1px solid #888', borderRadius: '6px', background: 'transparent', color: 'inherit', cursor: 'pointer' }}>
                {b.label}
              </button>
            )
          })}
        </div>
        <label style={{ display: 'block', marginBottom: '0.5rem' }}>
          New particle&rsquo;s mass: <strong>{plain(x)} proton masses</strong> ({gev(x * protonGeV)})
          <input type="range" min={GUIDE_X_SLIDER.minExponent} max={GUIDE_X_SLIDER.maxExponent} step={GUIDE_X_SLIDER.step} value={exponent} onChange={(e) => setExponent(Number(e.target.value))} aria-label="New particle's mass in proton masses, from 0.1 to 1000; each step multiplies it by the same amount" style={{ display: 'block', width: '100%', maxWidth: '520px' }} />
        </label>
        <p style={{ margin: '0 0 0.25rem' }}>
          Head-on: <strong>{gev(trial.headOnGeV)}</strong>. Stationary target: <strong>{gev(trial.fixedTargetGeV)}</strong>, which is <strong>{plain(priceRatio(x))} times</strong> as much.
        </p>
        <p style={{ ...note, margin: '0.25rem 0 0' }}>These are trial values for the thought experiment. They do not say a real particle has this mass.</p>
      </div>

      <div style={{ overflowX: 'auto', maxWidth: '100%', marginTop: '1rem' }}>
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <caption style={{ textAlign: 'left', fontWeight: 'bold', padding: '0.25rem 0.6rem' }}>Three real particles: the energy of motion each costs</caption>
          <thead>
            <tr>
              <th style={cell}>New particle</th>
              <th style={cell}>Mass (proton masses)</th>
              <th style={cell}>Head-on beams</th>
              <th style={cell}>Beam on a stationary target</th>
              <th style={cell}>Times as much</th>
            </tr>
          </thead>
          <tbody>
            {prices.map((p) => (
              <tr key={p.id}>
                <td style={cell}>{p.label}</td>
                <td style={cell}>{plain(p.newMass)}</td>
                <td style={cell}>{gev(p.headOnGeV)}</td>
                <td style={cell}>{gev(p.fixedTargetGeV)}</td>
                <td style={cell}>{plain(p.ratio)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={note}>
        What this table tells us: <strong>what it is</strong>, the least energy of motion each real particle costs by this page&rsquo;s rule. <strong>What it means</strong>: a pion costs {gev(pion.fixedTargetGeV)} on a stationary target; an antiproton {gev(anti.fixedTargetGeV)}; a Higgs boson {gev(higgs.fixedTargetGeV)}, against {gev(higgs.headOnGeV)} head-on. <strong>Why it matters</strong>: the same collision rule explains why the Bevatron needed about 6 GeV in 1955 and why a stationary-target machine would be hopeless for the Higgs boson. These are our calculations, from the PDG&rsquo;s masses and CERN Courier&rsquo;s setup.
      </p>
    </>
  )
}

// ---- Section 3: CERN Courier's Bevatron figures, checked ----
function BevatronCheck() {
  const antiHead = priceInGeV('head-on', 2)
  const antiFixed = priceInGeV('stationary-target', 2)
  const total = fixedTargetBeamTotalGeV(2)
  return (
    <>
      <p style={paragraph}>
        CERN Courier&rsquo;s article (Lynn Yarris of Berkeley Lab, 2 November 2005) gives the energies the Berkeley team worked with. We can set them beside the rule you used. A proton&rsquo;s rest energy is {plain(PROTON_REST_ENERGY_MEV / 1000)} GeV. The photograph below was taken at the experiment.
      </p>
      <figure style={{ margin: '1rem 0', padding: 0 }}>
        <img
          src={ANTIPROTON_SETUP_IMAGE}
          alt="A black and white photograph of five men in shirts and ties standing and talking beside tall racks of electronic equipment with dials and cables, inside a large workshop hall. A long dark tube lies behind them, a gas cylinder stands on the right, and stacked concrete blocks are in the background."
          width={960}
          height={765}
          style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '8px', border: '1px solid var(--border-color, #ccc)' }}
        />
        <figcaption style={{ marginTop: '0.5rem', fontSize: '0.8125rem' }}>
          <p style={{ margin: '0 0 0.4rem' }}>
            <strong>The antiproton experiment&rsquo;s set-up at the Bevatron, 6 October 1955.</strong> The record&rsquo;s title reads &ldquo;Anti-proton set-up with work group&rdquo; and names Emilio Segr&egrave;, Clyde Wiegand, Edward Lofgren, Owen Chamberlain and Thomas Ypsilantis; it does not say which man is which, so we do not say either.
          </p>
          <ul style={{ margin: '0 0 0.4rem', paddingLeft: '1.25rem' }}>
            <li><strong>Look at</strong> the racks of dials and cables on the left. <strong>What it means:</strong> this is the electronic equipment that counted and timed particles; the picture does not show the beam itself. <strong>Why it matters:</strong> an antiproton cannot be seen directly, and CERN Courier says its first evidence came from &ldquo;momentum and velocity&rdquo; measurements, which this kind of equipment records.</li>
            <li><strong>Look at</strong> the five men, close together beside the equipment. <strong>What it means:</strong> the 60 antiprotons of the hook were found by a small group, not by one person. <strong>Why it matters:</strong> two of them, Chamberlain and Segr&egrave;, shared the 1959 Nobel Prize.</li>
            <li><strong>Look at</strong> the long dark tube behind them. <strong>What it means:</strong> the record does not say what it is, so we do not name it. <strong>Why it matters:</strong> it is a reminder that even a well-documented photograph leaves out details we would like to know.</li>
          </ul>
          <p style={{ margin: 0, color: 'var(--text-muted)' }}>
            <strong>Where the picture comes from.</strong> <em>Photograph, not a calculation or drawing.</em> Photographer unknown. The original print is in Berkeley Lab&rsquo;s photo collection; this is a copy made for the Historic American Engineering Record (National Park Service), held by the Library of Congress as HAER CAL,1-BERK,4-34 and shown on Wikimedia Commons as public domain in the United States, as a work of a federal employee. Shown at 960 pixels wide, with no other change. That public-domain status rests on the copying, not on the original print, and Berkeley Lab&rsquo;s own reuse policy could not be read.
          </p>
        </figcaption>
      </figure>
      <div style={{ overflowX: 'auto', maxWidth: '100%' }}>
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <caption style={{ textAlign: 'left', fontWeight: 'bold', padding: '0.25rem 0.6rem' }}>CERN Courier&rsquo;s figures beside this page&rsquo;s arithmetic</caption>
          <thead>
            <tr>
              <th style={cell}>What</th>
              <th style={cell}>CERN Courier says</th>
              <th style={cell}>This page&rsquo;s rule gives</th>
              <th style={cell}>Reading</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={cell}>Energy to make the pair, head-on</td>
              <td style={cell}>&ldquo;twice the proton rest energy, or about 2 billion eV&rdquo; ({COURIER_PAIR_ENERGY_GEV} GeV)</td>
              <td style={cell}>K = X = 2 proton masses = {plain(antiHead)} GeV</td>
              <td style={cell}>Within 10 percent of the quoted &ldquo;about 2&rdquo;.</td>
            </tr>
            <tr>
              <td style={cell}>Beam energy needed on a stationary target</td>
              <td style={cell}>&ldquo;about 6 billion eV&rdquo; ({COURIER_FIXED_TARGET_ENERGY_GEV} GeV), and &ldquo;6.5 GeV needed&rdquo; in one caption</td>
              <td style={cell}>{plain(antiFixed)} GeV of motion, {plain(total)} GeV in total</td>
              <td style={cell}>The same order; the article does not say whether its figures are energy of motion or total energy, and mixes 6 and 6.5.</td>
            </tr>
            <tr>
              <td style={cell}>The run</td>
              <td style={cell}>{BEVATRON_ANTIPROTONS_COUNTED} antiprotons in about {BEVATRON_RUN_HOURS} hours; {BEVATRON_OTHER_PARTICLES_PER_ANTIPROTON.toLocaleString('en-US')} other particles for each</td>
              <td style={cell}>{BEVATRON_ANTIPROTONS_COUNTED} × {BEVATRON_OTHER_PARTICLES_PER_ANTIPROTON.toLocaleString('en-US')} = {(BEVATRON_ANTIPROTONS_COUNTED * BEVATRON_OTHER_PARTICLES_PER_ANTIPROTON).toLocaleString('en-US')} other particles</td>
              <td style={cell}>Our multiplication of the article&rsquo;s two figures; the article does not total them.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p style={note}>
        What this table tells us: <strong>what it is</strong>, three figures from the 1955 story beside this page&rsquo;s formulas. <strong>What it means</strong>: the article&rsquo;s 2 GeV and 6 GeV are what the two setups of Section A would cost, {plain(antiHead)} and {plain(antiFixed)} GeV of motion by our rule. <strong>Why it matters</strong>: the Bevatron&rsquo;s designers chose their energy from exactly this kind of arithmetic, so the rule you tested is the one that shaped a real machine. These are our calculations from CERN Courier&rsquo;s numbers.
      </p>
      <p style={note}>
        <strong>Where the real figures come from.</strong> <em>Measured and published:</em> every figure in the &ldquo;CERN Courier says&rdquo; column. <em>Calculated here:</em> the &ldquo;rule gives&rdquo; column. <em>Not claimed:</em> that the Berkeley team used this formula by name; the article does not say how they worked it out.
      </p>
    </>
  )
}

const LINKS = [
  { href: 'https://cerncourier.com/a/fifty-years-of-antiprotons/', label: 'CERN Courier: “Fifty years of antiprotons” (Lynn Yarris, 2 November 2005)', what: 'the story of the Bevatron and the 1955 search for the antiproton, with the beam energy, the copper target and the count of 60. Read through a helper.' },
  { href: 'https://home.cern/science/accelerators/antiproton-decelerator', label: 'CERN: The Antiproton Decelerator', what: 'how CERN makes antiprotons today by firing a proton beam into a block of metal, and how they are slowed to a tenth of the speed of light. It gives no beam energy. Read through a helper.' },
]

function Timeline() {
  const items: { when: string; what: string; src: string }[] = [
    { when: '1954', what: 'Ernest Lawrence commissions the Bevatron, the world’s most powerful accelerator in 1955, designed for 6.5 GeV.', src: 'CERN Courier' },
    { when: 'Aug 1955', what: 'The antiproton experiments begin in the first week of August.', src: 'CERN Courier' },
    { when: '21 Sep 1955', what: 'Segrè, Chamberlain and their team find their first evidence of the antiproton.', src: 'CERN Courier' },
    { when: '1 Nov 1955', what: 'Physical Review Letters publishes “Observation of antiprotons”.', src: 'CERN Courier' },
    { when: '1959', what: 'Chamberlain and Segrè share the Nobel Prize in Physics.', src: 'CERN Courier' },
    { when: '4 Jul 2012', what: 'CERN announces the Higgs boson, found in about one in a billion LHC collisions.', src: 'CERN, read 2 Dec 2026' },
    { when: 'Nov 2025', what: 'BASE-STEP loads antiprotons in a transportable trap onto a lorry.', src: 'CERN, read 19 Dec 2026' },
  ]
  return (
    <div style={{ overflowX: 'auto', maxWidth: '100%' }}>
      <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
        <tbody>
          {items.map((t) => (
            <tr key={t.when}>
              <td style={{ ...cell, fontWeight: 'bold', whiteSpace: 'nowrap' }}>{t.when}</td>
              <td style={cell}>{t.what}</td>
              <td style={{ ...cell, color: 'var(--text-muted)' }}>{t.src}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function MakingNewParticlesFieldGuide() {
  const prices = guidePrices()
  const anti = prices[1]
  const higgs = prices[2]
  return (
    <div style={{ marginTop: '2rem', padding: '1.25rem', border: `2px solid ${GUIDE}`, borderRadius: '10px', backgroundColor: 'rgba(124, 58, 237, 0.04)' }} data-testid="making-new-particles-field-guide">
      <h3 style={{ marginTop: 0, color: GUIDE }}>The price of a new particle field guide</h3>
      <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
        You found that two head-on beams use all their energy of motion, that a stationary target locks part of it away, and that a particle can decay only into lighter pieces. This guide prices three real particles in GeV, sets CERN Courier&rsquo;s account of the Bevatron beside the rule you used,
        sorts popular ideas into myth, fact and open question, and says where the sources and this page&rsquo;s numbers differ. Seven short sections, with a picture of our own, buttons and a slider, and two tables. Every item is marked as a measurement, a calculation made on this page, or something still open.
      </p>

      <Section n={1} title="Myth, fact or still a mystery?">
        <Label kind="summary" />
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <thead>
            <tr><th style={cell}>Claim</th><th style={cell}>Verdict</th><th style={cell}>In plain words</th></tr>
          </thead>
          <tbody>
            <tr>
              <td style={cell}>“The Bevatron was built to find the antiproton.”</td>
              <td style={cell}><strong>Fact, with a caveat</strong></td>
              <td style={cell}>CERN Courier: “Though never its officially stated purpose, the Bevatron was built to go after the antiproton.” Its designers “made certain the Bevatron would be able to get there”.</td>
            </tr>
            <tr>
              <td style={cell}>“Making an antiproton needs only an antiproton’s worth of energy.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>CERN Courier: “creating an antiproton would require the simultaneous creation of a proton or a neutron”, so the pair costs twice the proton rest energy, “about 2 billion eV”. Our check: {plain(anti.headOnGeV)} GeV head-on.</td>
            </tr>
            <tr>
              <td style={cell}>“All the energy you put in goes into the new particle.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>On a stationary target, part of the energy of motion stays locked in the motion of the whole system (Section A). By our rule the antiproton costs {plain(anti.fixedTargetGeV)} GeV of motion that way, {plain(anti.ratio)} times the {plain(anti.headOnGeV)} GeV head-on.</td>
            </tr>
            <tr>
              <td style={cell}>“A collision that makes a new particle makes mostly that particle.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>CERN Courier: “For every antiproton created, {BEVATRON_OTHER_PARTICLES_PER_ANTIPROTON.toLocaleString('en-US')} other particles would be created.”</td>
            </tr>
            <tr>
              <td style={cell}>“An antiproton, once made, simply lasts.”</td>
              <td style={cell}><strong>Fact, in ordinary matter</strong></td>
              <td style={cell}>CERN Courier: within about 10<sup>−7</sup> seconds it meets a proton and both are annihilated. CERN today holds antiprotons in traps; the trap on its lorry holds “between 100 and 1000 antiparticles” (Experiment 5’s page).</td>
            </tr>
            <tr>
              <td style={cell}>“A stationary target at the Large Hadron Collider’s beam energy could make a Higgs boson.”</td>
              <td style={cell}><strong>Myth, by this page’s simplified rule</strong></td>
              <td style={cell}>The rule gives about {gev(higgs.fixedTargetGeV)} of motion for a stationary target, more than one 6.8 TeV beam proton carries. The rule is simplified: real production happens between the pieces inside protons.</td>
            </tr>
            <tr>
              <td style={cell}>“We know why the universe has so little antimatter.”</td>
              <td style={cell}><strong>Still a mystery</strong></td>
              <td style={cell}>CERN: the best explanation is “some unknown mechanism” that left “approximately one extra particle per billion antiparticles”; making and studying antiprotons is one way to look for the difference.</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={2} title="The price of a new particle">
        <Label kind="page-numbers" />
        <PriceSection />
      </Section>

      <Section n={3} title="The Bevatron’s figures, checked against this page’s rule">
        <Label kind="measured" />
        <BevatronCheck />
      </Section>

      <Section n={4} title="A timeline">
        <Label kind="measured" />
        <Timeline />
        <p style={note}>Only dates that appear on a page we read.</p>
      </Section>

      <Section n={5} title="How sure are we?">
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <thead>
            <tr><th style={cell}>Finding</th><th style={cell}>How it is known</th><th style={cell}>How sure</th></tr>
          </thead>
          <tbody>
            <tr><td style={cell}>The Bevatron was designed for 6.5 GeV and the team counted 60 antiprotons in about 7 hours</td><td style={cell}>CERN Courier, 2005, by a Berkeley Lab writer</td><td style={cell}><strong>Published</strong>; one article read through a helper, no paper read</td></tr>
            <tr><td style={cell}>A pair costs “about 2 billion eV” head-on</td><td style={cell}>CERN Courier and our check ({plain(anti.headOnGeV)} GeV)</td><td style={cell}><strong>Published and checked</strong></td></tr>
            <tr><td style={cell}>Stationary-target price of about 6 GeV</td><td style={cell}>CERN Courier’s “about 6 billion eV” and our {plain(anti.fixedTargetGeV)} GeV of motion</td><td style={cell}><strong>Same order</strong>; the article’s 6 and 6.5 do not say energy of motion or total</td></tr>
            <tr><td style={cell}>The pion needs 279.6 MeV and the Higgs 8.6 TeV on a stationary target</td><td style={cell}>This page’s simplified rule and the PDG’s masses</td><td style={cell}><strong>Our calculation</strong>, not a published figure</td></tr>
            <tr><td style={cell}>The Higgs boson’s mass, {HIGGS_MASS_PDG_GEV} GeV</td><td style={cell}>Particle Data Group, 2026 release</td><td style={cell}><strong>Published</strong>, read on 2 December 2026</td></tr>
          </tbody>
        </table>
      </Section>

      <Section n={6} title="Where the sources differ, and what this guide does not tell you">
        <Label kind="debated" />
        <ul style={{ margin: 0, paddingLeft: '1.25rem', lineHeight: 1.6 }}>
          <li><strong>6 or 6.5 GeV.</strong> CERN Courier says “about 6 billion eV” in its text and “the 6.5 GeV needed” in a caption; this page’s rule gives {plain(anti.fixedTargetGeV)} GeV of motion and {plain(fixedTargetBeamTotalGeV(2))} GeV in total. The article does not say which kind of energy it means, and this guide does not decide. (Another source we did not read may say 6.2 GeV; we do not use it.)</li>
          <li><strong>Real targets are not single protons.</strong> The Bevatron&rsquo;s target was a block of copper. Protons inside a nucleus move a little, which general physics says lowers the beam energy needed; no page read gives the size of this effect, and this page&rsquo;s numbers ignore it.</li>
          <li><strong>The Higgs is simplified.</strong> The 8.6 TeV and 125.13 GeV figures come from the same two-proton rule. Real production happens between the pieces inside protons (the page&rsquo;s tutor says so).</li>
          <li><strong>CERN&rsquo;s pages today.</strong> CERN&rsquo;s Antiproton Decelerator page says a proton beam is fired into “a block of metal” and gives no beam energy, target metal or yield per collision, so none is used here.</li>
          <li><strong>Not read.</strong> Berkeley Lab&rsquo;s own anniversary page (it refused the fetch, error 403) and the 1955 paper itself. The photograph in section 3 is public domain according to Wikimedia Commons, which rests on the copying and not on the original print; Berkeley Lab&rsquo;s own reuse policy could not be read.</li>
          <li><strong>Not covered:</strong> how the antiprotons were identified (speed and momentum traps), the quark structure of a proton, and why a real collision shares its leftover energy as it does.</li>
        </ul>
      </Section>

      <Section n={7} title="Going further">
        <p style={paragraph}>Two new pages, each opening in a new tab.</p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          {LINKS.map((link) => (
            <li key={link.href}>
              <ExternalLink href={link.href}>{link.label}</ExternalLink>: {link.what}
            </li>
          ))}
        </ul>
      </Section>

      <p style={{ ...note, marginTop: '1.5rem' }}>
        <strong>Source note.</strong> Read on 19 December 2026 through a helper: CERN Courier&rsquo;s &ldquo;Fifty years of antiprotons&rdquo; and CERN&rsquo;s Antiproton Decelerator and Antimatter pages. Not read: Berkeley Lab&rsquo;s anniversary page (403) and any paper in full. The photograph in section 3: Wikimedia Commons&rsquo; file page (read through a helper) and the picture itself (viewed on 19 December 2026).
        Earlier and kept: the Particle Data Group&rsquo;s 2026 masses and CERN&rsquo;s Higgs and Large Hadron Collider pages. The prices, ratios and times-as-much figures are this page&rsquo;s own calculations.
      </p>
    </div>
  )
}
