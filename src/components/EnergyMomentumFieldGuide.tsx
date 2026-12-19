import { useState } from 'react'
import type { ReactNode } from 'react'
import {
  CERN_ANTIMATTER_FACTORY,
  CERN_STEP_ANTIPROTONS,
  GUIDE_MASS_BUTTONS,
  GUIDE_MASS_SLIDER,
  PROTON_MASS_KG,
  PROTON_REST_ENERGY_MEV,
  RELEASE_WAYS,
  antimatterFactoryYearDelivered,
  antiprotonsRestEnergyJoules,
  energyMarks,
  energyReleasedJoules,
  guideMassKg,
  heliumReleaseFraction,
  lampSeconds,
  massEquivalentKg,
  megaElectronVoltsToJoules,
  protonPairAnnihilationJoules,
  restEnergyJoules,
} from '../physics/energyMomentum'
import type { ReleaseWayId } from '../physics/energyMomentum'
import { ExternalLink } from './TidalEffectExperiment'
import { LookForList } from './WideBinariesExperiment'

// Spacetime Geometry, Experiment 5: "The energy, momentum and mass field guide" (Step 10, 19 December 2026), shown after Section C's tutor explanation so that it gives away nothing
// before the learner has guessed (CLAUDE.md §12). Draft wording: docs/audit/spacetime-geometry/05-fieldguide-draft-wording.md (owner's standing "approve all defaults", 15 December 2026).
// Every number comes from the physics module (CLAUDE.md §9). No picture is embedded: CERN's terms of use for its images do not let a page pass them on to third parties.
// Sources read on 19 December 2026: CERN, "Antimatter" (raw HTML, read directly: BASE-STEP, "100 and 1000 antiparticles", "about a millionth of a Joule", 400 million antiprotons an hour,
// 300 billion, "3*10-16 kilograms", "about 500 Joules", the matter-antimatter asymmetry), "Large Hadron Collider" (13.6 TeV; read through a helper), "Terms of Use for CERN Audiovisual
// Media" (through a helper), CERN's news article of 25 October 2024 and its BASE page (through a helper). Earlier: the pages already linked on this page (NASA's Sun fact sheet, the NIST masses).

const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const note = { fontSize: '0.8125rem', margin: '0.5rem 0 0', color: 'var(--text-muted)' } as const
const cell = { padding: '0.35rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const, verticalAlign: 'top' as const }
const plain = (n: number, digits = 2) => String(Number(n.toPrecision(digits)))
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹'
const superscript = (n: number) => `${n < 0 ? '⁻' : ''}${String(Math.abs(n)).split('').map((d) => SUP[Number(d)]).join('')}`
// 4.9e-16 -> "4.9 × 10⁻¹⁶"; 1 -> "1"; 25 -> "25".
export function sciText(x: number, digits = 2): string {
  if (x === 0) return '0'
  if (x >= 0.01 && x < 1e5) return plain(x, digits)
  const exponent = Math.floor(Math.log10(x))
  return `${Number((x / 10 ** exponent).toPrecision(digits))} × 10${superscript(exponent)}`
}
export const joulesText = (j: number) => `${sciText(j)} J`
export const kgText = (kg: number) => `${sciText(kg)} kg`
// How long an energy would run a 100-watt lamp: seconds to years.
export function lampText(joules: number): string {
  const s = lampSeconds(joules)
  const YEAR = 365.25 * 86_400
  const one = (n: number, unit: string) => `${plain(n)} ${unit}${plain(n) === '1' ? '' : 's'}`
  if (s < 1e-3) return `${sciText(s)} seconds`
  if (s < 60) return one(s, 'second')
  if (s < 3_600) return one(s / 60, 'minute')
  if (s < 86_400) return one(s / 3_600, 'hour')
  if (s < YEAR) return one(s / 86_400, 'day')
  if (s < 1e6 * YEAR) return one(s / YEAR, 'year')
  if (s < 1e9 * YEAR) return `${plain(s / YEAR / 1e6)} million years`
  return `${plain(s / YEAR / 1e9)} billion years`
}

const MARK_COLOR = '#fbbf24'
const REST_COLOR = '#f472b6'
const RELEASE_COLOR = '#2dd4bf'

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
  const text =
    kind === 'measured' ? 'Real measurements and records, as published' : kind === 'page-numbers' ? 'Figures calculated on this page' : kind === 'debated' ? 'Still debated, or still open' : 'What the sources say, in our words'
  const color = kind === 'measured' ? '#0f766e' : kind === 'page-numbers' ? '#7c3aed' : kind === 'debated' ? '#b45309' : '#0369a1'
  return <p style={{ margin: '0 0 0.75rem', fontSize: '0.75rem', fontWeight: 'bold', letterSpacing: '0.04em', textTransform: 'uppercase', color }}>{text}</p>
}

// ---- Section 2: our own picture, "A ruler of energy" ----
// A logarithmic ruler of energy in joules, 10⁻¹⁴ to 10²⁷, 15.5 pixels for each step of ten.
const R = { left: 60, y: 250, perStep: 15.5, minExp: -14, maxExp: 27 }
const rx = (joules: number) => R.left + (Math.log10(joules) - R.minExp) * R.perStep
const RIGHT = R.left + (R.maxExp - R.minExp) * R.perStep

function EnergyRuler({ massKg, way }: { massKg: number; way: ReleaseWayId }) {
  const text = '#e5e7eb'
  const muted = '#9ca3af'
  const marks = energyMarks()
  const rest = restEnergyJoules(massKg)
  const released = energyReleasedJoules(massKg, way)
  const alt = `A ruler of energy in joules on a logarithmic scale, from a ten-trillionth of a joule to a thousand trillion trillion joules. Six gold dots mark ${marks.map((m) => m.label).join('; ')}. A pink dot marks the rest energy of the mass you choose, ${sciText(rest)} joules, and a teal dot marks the energy released if ${way === 'all' ? 'all of it' : 'the share released as helium-4 forms'} is let go, ${sciText(released)} joules.`
  // Labels above the ruler for the four small marks (leftmost highest), below it for the two large ones.
  const above = [110, 140, 170, 200]
  const below = [292, 320]
  const ticks = [-10, -5, 0, 5, 10, 15, 20, 25]
  return (
    <svg viewBox="0 0 760 440" style={{ width: '100%', maxWidth: '760px', display: 'block', background: '#0f172a', borderRadius: '8px' }} role="img" aria-label={alt}>
      <text x={16} y={24} fill={text} fontSize={14} fontWeight="bold">A ruler of energy: from one electron to the Sun’s light in a second</text>
      <text x={16} y={42} fill={muted} fontSize={11}>Calculated here. Each step along the ruler is ten times the last; the ruler is 41 steps long.</text>
      <line x1={R.left} y1={R.y} x2={RIGHT} y2={R.y} stroke="#475569" strokeWidth={2} />
      {ticks.map((e) => (
        <g key={e}>
          <line x1={rx(10 ** e)} y1={R.y - 5} x2={rx(10 ** e)} y2={R.y + 5} stroke={muted} />
          <text x={rx(10 ** e)} y={R.y + 20} fill={muted} fontSize={10} textAnchor="middle">{e === 0 ? '1' : `10${superscript(e)}`}</text>
        </g>
      ))}
      <text x={RIGHT} y={R.y + 36} fill={muted} fontSize={10} textAnchor="end">energy, in joules →</text>
      {marks.map((m, i) => {
        const smallIndex = i < 4 ? i : -1
        const labelY = smallIndex >= 0 ? above[smallIndex] : below[i - 4]
        const x = rx(m.joules)
        return (
          <g key={m.id}>
            <line x1={x} y1={R.y} x2={x} y2={labelY + (smallIndex >= 0 ? 4 : -10)} stroke={MARK_COLOR} strokeWidth={1} />
            <circle cx={x} cy={R.y} r={5} fill={MARK_COLOR} stroke="#0f172a" strokeWidth={1.5} />
            <text x={smallIndex >= 0 ? x + 5 : x - 5} y={labelY} fill={MARK_COLOR} fontSize={11} fontWeight="bold" textAnchor={smallIndex >= 0 ? 'start' : 'end'}>{m.label}: {sciText(m.joules)} J</text>
          </g>
        )
      })}
      <line x1={rx(rest)} y1={R.y} x2={rx(rest)} y2={372} stroke={REST_COLOR} strokeDasharray="2 4" />
      <circle cx={rx(rest)} cy={R.y} r={7} fill="none" stroke={REST_COLOR} strokeWidth={3} />
      <text x={Math.min(Math.max(rx(rest), 150), 640)} y={386} fill={REST_COLOR} fontSize={11} fontWeight="bold" textAnchor="middle">your mass’s rest energy: {sciText(rest)} J</text>
      <line x1={rx(released)} y1={R.y} x2={rx(released)} y2={396} stroke={RELEASE_COLOR} strokeDasharray="2 4" />
      <circle cx={rx(released)} cy={R.y} r={4} fill={RELEASE_COLOR} stroke="#0f172a" strokeWidth={1.5} />
      <text x={Math.min(Math.max(rx(released), 150), 640)} y={410} fill={RELEASE_COLOR} fontSize={11} fontWeight="bold" textAnchor="middle">the energy released: {sciText(released)} J</text>
      <text x={R.left} y={432} fill={muted} fontSize={10}>gold: real figures · pink and teal: your trial mass</text>
    </svg>
  )
}

function EnergySection() {
  const [massKg, setMassKg] = useState<number>(guideMassKg(GUIDE_MASS_SLIDER.startExponent))
  const [way, setWay] = useState<ReleaseWayId>('all')
  const rest = restEnergyJoules(massKg)
  const released = energyReleasedJoules(massKg, way)
  const marks = energyMarks()
  const protonJoules = megaElectronVoltsToJoules(PROTON_REST_ENERGY_MEV)
  const kilo = restEnergyJoules(1)
  const isOn = (kg: number) => Math.abs(Math.log10(massKg) - Math.log10(kg)) < 1e-9
  return (
    <>
      <p style={paragraph}>
        On the page, a particle at rest still had energy, its rest energy, and a system’s mass was worked out from its total energy and total momentum. Here is what that comes to in joules, the units of everyday energy, from one electron to a star.
        (A daily-life comparison: exchange rates. A coin is worth a certain number of another currency, and c² is the rate that turns kilograms into joules. The rate is enormous, so a tiny mass is worth a lot of energy.)
      </p>
      <EnergyRuler massKg={massKg} way={way} />
      <div style={{ ...note, color: 'inherit', fontSize: '0.875rem' }}>
        <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>How to read this picture.</strong></p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          <li><strong>The line</strong> is a ruler of energy in joules. Each step along it is ten times the last, so the ruler is 41 steps long, from a ten-trillionth of a joule to a thousand trillion trillion.</li>
          <li><strong>The six gold dots</strong> are real figures: the rest energy of an electron and of a proton, the energy CERN’s lorry trap would release if its 1,000 antiprotons met 1,000 protons, one collision at the Large Hadron Collider (13.6 TeV), the rest energy of a kilogram, and the light the Sun gives out in one second.</li>
          <li><strong>The pink ring and the teal dot</strong> follow the buttons and slider below: the rest energy of the mass you choose (pink), and the energy released if all of it, or the share released as helium-4 forms, is let go (teal).</li>
        </ul>
        <p style={{ margin: '0.75rem 0 0.25rem' }}>
          <strong>A worked moment.</strong> One kilogram’s rest energy is m × c² = 1 × (299,792,458)² = {sciText(kilo, 3)} joules. A 100-watt bulb uses 100 joules a second, so that would run it for {lampText(kilo)}. The Sun’s light in a second is {sciText(3.828e26, 3)} joules, worth {sciText(massEquivalentKg(3.828e26), 3)} kilograms: NASA’s figure for what the Sun converts in a second, {sciText(4260e6, 3)} kilograms, to within 1 percent (our arithmetic).
        </p>
        <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>What to look for.</strong></p>
        <LookForList
          items={[
            { look: 'The proton’s dot and the LHC collision’s dot.', means: `A proton at rest is worth ${sciText(protonJoules)} joules. One LHC collision carries ${sciText(marks[3].joules)} joules, about ${plain(marks[3].joules / protonJoules, 3)} times a proton’s rest energy.`, matters: 'The collider’s energy is huge for a particle, as the page’s Section A showed for a fast proton, and still tiny for us: a few millionths of a joule.' },
            { look: 'The kilogram’s dot, far to the right.', means: `A kilogram’s rest energy is ${sciText(kilo)} joules, about ${sciText(kilo / marks[3].joules)} LHC collisions.`, matters: 'The exchange rate c² is so large that everyday masses hold enormous rest energy. Almost none of it is ever released, which is why we never notice it.' },
            { look: 'Your teal dot against your pink ring.', means: `For ${kgText(massKg)}, letting go ${way === 'all' ? 'all of it' : `${plain(heliumReleaseFraction() * 100, 3)} percent`} releases ${sciText(released)} joules, that is ${plain((released / rest) * 100, 3)} percent of the rest energy.`, matters: 'Matter meeting antimatter lets go of all of it; forming helium-4 lets go of about 0.75 percent, the share Section C found. The Sun runs on the second way.' },
          ]}
        />
      </div>
      <p style={note}>
        <strong>Where the real picture comes from.</strong> <em>Measured and published:</em> the electron’s and proton’s masses (NIST, as on this page), 13.6 TeV and 100 to 1000 antiparticles (CERN), the Sun’s 3.828 × 10²⁶ W (NASA). <em>Calculated here:</em> every rest energy and every release, from E = mc² for a particle at rest and the helium-4 share. <em>Imagined for the question:</em> your trial mass. <em>Not claimed:</em> that any real device lets go of all of a mass; and the electron-volt’s exact value in joules was not fetched today.
      </p>

      <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: '1px dashed var(--border-color, #ccc)', borderRadius: '8px' }}>
        <p style={{ margin: '0 0 0.5rem', fontWeight: 'bold' }}>Try a mass (trial values)</p>
        <div role="group" aria-label="Choose a mass" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
          {GUIDE_MASS_BUTTONS.map((b) => (
            <button key={b.id} type="button" onClick={() => setMassKg(b.kg)} aria-pressed={isOn(b.kg)} className="toggle-button" style={{ padding: '0.35rem 0.8rem', fontWeight: isOn(b.kg) ? 'bold' : 'normal', border: isOn(b.kg) ? `2px solid ${REST_COLOR}` : '1px solid #888', borderRadius: '6px', background: 'transparent', color: 'inherit', cursor: 'pointer' }}>
              {b.label}
            </button>
          ))}
        </div>
        <label style={{ display: 'block', marginBottom: '0.5rem' }}>
          Mass: <strong>{kgText(massKg)}</strong>
          <input
            type="range"
            min={GUIDE_MASS_SLIDER.minExponent}
            max={GUIDE_MASS_SLIDER.maxExponent}
            step={GUIDE_MASS_SLIDER.step}
            value={Math.log10(massKg)}
            onChange={(e) => setMassKg(guideMassKg(Number(e.target.value)))}
            aria-label="Trial mass in kilograms, from 10⁻³⁰ to 10¹² kilograms; each step multiplies it by the same amount"
            style={{ display: 'block', width: '100%', maxWidth: '520px' }}
          />
        </label>
        <div role="group" aria-label="Choose how much is released" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
          {RELEASE_WAYS.map((w) => (
            <button key={w.id} type="button" onClick={() => setWay(w.id)} aria-pressed={way === w.id} className="toggle-button" style={{ padding: '0.35rem 0.8rem', fontWeight: way === w.id ? 'bold' : 'normal', border: way === w.id ? `2px solid ${RELEASE_COLOR}` : '1px solid #888', borderRadius: '6px', background: 'transparent', color: 'inherit', cursor: 'pointer' }}>
              {w.id === 'all' ? 'Release all of it (matter meeting antimatter)' : 'Release the helium-4 share (about 0.75%)'}
            </button>
          ))}
        </div>
        <p style={{ margin: '0 0 0.25rem' }}>
          Rest energy: <strong>{joulesText(rest)}</strong>. Released: <strong>{joulesText(released)}</strong>, enough to run a 100-watt bulb for <strong>{lampText(released)}</strong>.
        </p>
        <p style={{ ...note, margin: '0.25rem 0 0' }}>These are trial values for the thought experiment. They use E = mc² for a particle at rest and the share released as helium-4 forms; they do not say any device could release this.</p>
      </div>

      <div style={{ overflowX: 'auto', maxWidth: '100%', marginTop: '1rem' }}>
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <caption style={{ textAlign: 'left', fontWeight: 'bold', padding: '0.25rem 0.6rem' }}>Six real energies, and the mass each is worth</caption>
          <thead>
            <tr>
              <th style={cell}>Figure</th>
              <th style={cell}>Energy (joules)</th>
              <th style={cell}>Worth a mass of (E ÷ c²)</th>
              <th style={cell}>In proton masses</th>
            </tr>
          </thead>
          <tbody>
            {marks.map((m) => (
              <tr key={m.id}>
                <td style={cell}>{m.label}</td>
                <td style={cell}>{sciText(m.joules, 3)}</td>
                <td style={cell}>{sciText(massEquivalentKg(m.joules), 3)} kg</td>
                <td style={cell}>{sciText(m.joules / protonJoules, 3)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={note}>
        What this table tells us: <strong>what it is</strong>, each real energy turned back into a mass with E ÷ c². <strong>What it means</strong>: CERN’s lorry trap, with 1,000 antiprotons meeting 1,000 protons, is worth 2,000 proton masses; one LHC collision, about {sciText(marks[3].joules / protonJoules, 3)}; the Sun’s light in a second, about {sciText(massEquivalentKg(marks[5].joules), 3)} kilograms. <strong>Why it matters</strong>: it is the page’s system mass seen in familiar units: energy and mass are two ways of counting the same thing. These are our calculations.
      </p>
    </>
  )
}

// ---- Section 3: CERN's antimatter figures, checked against E = mc² ----
function CernCheck() {
  const stepMax = protonPairAnnihilationJoules(CERN_STEP_ANTIPROTONS.max)
  const stepMin = protonPairAnnihilationJoules(CERN_STEP_ANTIPROTONS.min)
  const delivered = antimatterFactoryYearDelivered()
  const deliveredJ = antiprotonsRestEnergyJoules(delivered)
  const quoted = CERN_ANTIMATTER_FACTORY.quotedYearAntiprotons
  const quotedJ = antiprotonsRestEnergyJoules(quoted)
  const quotedKg = quoted * PROTON_MASS_KG
  return (
    <>
      <p style={paragraph}>
        CERN’s antimatter page gives energies for its antiprotons. We can check them with the rule you used, E = mc², using a proton’s mass for an antiproton’s (they have the same mass). CERN’s page says that in November 2025 “BASE-STEP trapped antiprotons inside a special transportable ion trap and loaded them onto a lorry”;
        it gives no distance, time or result for the journey. No picture is shown here: CERN’s terms of use for its images do not let a page like this pass them on to others.
      </p>
      <div style={{ overflowX: 'auto', maxWidth: '100%' }}>
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <caption style={{ textAlign: 'left', fontWeight: 'bold', padding: '0.25rem 0.6rem' }}>CERN’s figures beside this page’s arithmetic</caption>
          <thead>
            <tr>
              <th style={cell}>What</th>
              <th style={cell}>CERN says</th>
              <th style={cell}>E = mc² gives</th>
              <th style={cell}>Reading</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={cell}>The lorry trap fails: {CERN_STEP_ANTIPROTONS.min} to {CERN_STEP_ANTIPROTONS.max.toLocaleString('en-US')} antiparticles annihilate</td>
              <td style={cell}>“about a millionth of a Joule”</td>
              <td style={cell}>{sciText(stepMin)} to {sciText(stepMax)} J (each with a proton as its partner)</td>
              <td style={cell}>The same order of magnitude; CERN rounds up.</td>
            </tr>
            <tr>
              <td style={cell}>All antiprotons a year of non-stop running would deliver</td>
              <td style={cell}>400 million an hour; “about 500 Joules”, a 100 W bulb for five seconds</td>
              <td style={cell}>{plain(delivered / 1e12)} trillion antiprotons (400 million × 8,760 hours) carry {plain(deliveredJ, 3)} J of rest energy, enough to run a 100 W bulb for {lampText(deliveredJ)}</td>
              <td style={cell}>Close to CERN’s 500 J and five seconds.</td>
            </tr>
            <tr>
              <td style={cell}>CERN’s “300 billion” antiprotons in a year</td>
              <td style={cell}>“3*10<sup>-16</sup> kilograms”</td>
              <td style={cell}>300 billion antiprotons weigh {kgText(quotedKg)} and carry {plain(quotedJ, 3)} J</td>
              <td style={cell}>The mass is {plain(quotedKg / CERN_ANTIMATTER_FACTORY.quotedYearKg, 2)} times CERN’s; the energy is about a tenth of its 500 J.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p style={note}>
        What this table tells us: <strong>what it is</strong>, three of CERN’s antimatter figures set beside E = mc². <strong>What it means</strong>: the lorry trap’s worst case is a few tenths of a millionth of a joule (CERN: “a single key press on a keyboard is about 10 000 times more”), and a year of the Antimatter Factory’s antiprotons carries about 500 joules, a 100-watt bulb for five seconds. CERN’s “300 billion” is the part experiments capture (10 percent of the 3.5 trillion delivered, by our multiplication), so its mass and its 500 J belong to different numbers of antiprotons. <strong>Why it matters</strong>: a year of the Antimatter Factory’s antiprotons carries only about 500 joules; E = mc² is a huge exchange rate, but it takes a lot of mass for the energy to matter in daily life. These are our calculations from CERN’s numbers.
      </p>
      <p style={note}>
        <strong>Where the real figures come from.</strong> <em>Measured and published:</em> every figure in the “CERN says” column (CERN’s “Antimatter” page, read on 19 December 2026). <em>Calculated here:</em> the “E = mc² gives” column, from a proton’s rest energy of {PROTON_REST_ENERGY_MEV} MeV. <em>Not claimed:</em> that CERN’s figures are mistaken; its page rounds, and we do not know which numbers it used.
      </p>
    </>
  )
}

const LINKS = [
  { href: 'https://home.cern/base-experiment-takes-big-step-towards-portable-antimatter', label: 'CERN: “BASE experiment takes a big step towards portable antimatter” (25 October 2024)', what: 'the test before the lorry: a cloud of 70 protons carried in a truck across CERN’s main site, with protons standing in for antiprotons. Read through a helper.' },
  { href: 'https://home.cern/science/experiments/base', label: 'CERN: the BASE experiment', what: 'what BASE does, including its record of keeping antiprotons trapped for 600 days. Read through a helper.' },
]

function Timeline() {
  const items: { when: string; what: string; src: string }[] = [
    { when: '1928', what: 'Paul Dirac writes an equation for the electron whose solutions include a particle of opposite charge.', src: 'CERN' },
    { when: '1932', what: 'Carl Anderson discovers the positron, the anti-electron.', src: 'CERN' },
    { when: '2022', what: 'The Large Hadron Collider starts its third run at 13.6 TeV.', src: 'CERN' },
    { when: '24 Oct 2024', what: 'The BASE trap, carrying 70 protons, is driven across CERN’s main site (CERN’s article of 25 October says “yesterday”).', src: 'CERN' },
    { when: 'Nov 2025', what: 'BASE-STEP loads antiprotons in a transportable trap onto a lorry.', src: 'CERN' },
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

export function EnergyMomentumFieldGuide() {
  const protonJoules = megaElectronVoltsToJoules(PROTON_REST_ENERGY_MEV)
  const lhc = energyMarks()[3].joules
  const step = protonPairAnnihilationJoules(CERN_STEP_ANTIPROTONS.max)
  return (
    <div style={{ marginTop: '2rem', padding: '1.25rem', border: `2px solid ${GUIDE}`, borderRadius: '10px', backgroundColor: 'rgba(124, 58, 237, 0.04)' }} data-testid="energy-momentum-field-guide">
      <h3 style={{ marginTop: 0, color: GUIDE }}>The energy, momentum and mass field guide</h3>
      <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
        You found what every observer agrees on for a particle, that a lump can weigh more than its parts, and that particles can be made and destroyed. This guide puts a mass in joules, from an electron to the Sun, checks CERN’s antimatter figures against the rule you used,
        sorts popular ideas into myth, fact and open question, and says where the sources and this page’s numbers differ. Seven short sections, with a ruler of energy of our own, buttons and a slider, and two tables. Every item is marked as a measurement, a calculation made on this page, or something still open.
      </p>

      <Section n={1} title="Myth, fact or still a mystery?">
        <Label kind="summary" />
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <thead>
            <tr>
              <th style={cell}>Claim</th>
              <th style={cell}>Verdict</th>
              <th style={cell}>In plain words</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={cell}>“A particle gets heavier the faster it goes.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>On this page, mass is the number every observer agrees on, and it does not change with speed. A moving particle’s energy grows, and its mass does not (Section A’s tutor sets the older meaning of “mass” aside).</td>
            </tr>
            <tr>
              <td style={cell}>“E = mc² means mass turns into energy and disappears.”</td>
              <td style={cell}><strong>Loose wording</strong></td>
              <td style={cell}>CERN writes that annihilation is “converting their mass into high-energy photons and pions”. This page’s reading is more careful: the energy was there all along, and a system’s mass, from its total energy and total momentum, is the same before and after (Section C).</td>
            </tr>
            <tr>
              <td style={cell}>“Antimatter on a lorry is a bomb on wheels.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>CERN: the trap holds “between 100 and 1000 antiparticles”, and if they annihilated the energy would be “about a millionth of a Joule”. Our check: {sciText(step)} joules for 1,000 antiprotons meeting 1,000 protons.</td>
            </tr>
            <tr>
              <td style={cell}>“CERN makes enough antimatter to power anything.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>CERN: all the antiprotons from a year of non-stop running “would equate to about 500 Joules of energy”, enough for a 100 W bulb for five seconds.</td>
            </tr>
            <tr>
              <td style={cell}>“The Large Hadron Collider’s collisions are huge in everyday terms.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>13.6 TeV is {sciText(lhc)} joules (our arithmetic), about {plain(lhc / protonJoules, 3)} times a proton’s rest energy and a few millionths of a joule. CERN compares it with a needle falling from a few centimetres.</td>
            </tr>
            <tr>
              <td style={cell}>“Nothing with mass can reach the speed of light.”</td>
              <td style={cell}><strong>Fact</strong></td>
              <td style={cell}>A particle’s energy grows without limit as its speed nears c, so no finite push reaches it (the page’s Section A). Light, with no mass, always moves at c.</td>
            </tr>
            <tr>
              <td style={cell}>“We know why the universe has so little antimatter.”</td>
              <td style={cell}><strong>Still a mystery</strong></td>
              <td style={cell}>CERN: the best explanation is “some unknown mechanism” that left “approximately one extra particle per billion antiparticles”; “One of the greatest challenges in physics today is figuring out what happened to the antimatter”.</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={2} title="A ruler of energy">
        <Label kind="page-numbers" />
        <EnergySection />
      </Section>

      <Section n={3} title="CERN’s antimatter lorry, checked against E = mc²">
        <Label kind="measured" />
        <CernCheck />
      </Section>

      <Section n={4} title="A timeline">
        <Label kind="measured" />
        <Timeline />
        <p style={note}>Only dates that appear on a page we read.</p>
      </Section>

      <Section n={5} title="How sure are we?">
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <thead>
            <tr>
              <th style={cell}>Finding</th>
              <th style={cell}>How it is known</th>
              <th style={cell}>How sure</th>
            </tr>
          </thead>
          <tbody>
            <tr><td style={cell}>A mass m at rest is worth m × c² of energy</td><td style={cell}>The rule of this page, tested in accelerators (the page’s source note)</td><td style={cell}><strong>Our calculation</strong> from the rule; the “tested in accelerators” claim has no source read</td></tr>
            <tr><td style={cell}>The lorry trap’s worst case is a few tenths of a millionth of a joule</td><td style={cell}>CERN’s figure and our check</td><td style={cell}><strong>Published and checked</strong>; same order of magnitude</td></tr>
            <tr><td style={cell}>CERN’s year-of-antiprotons figures</td><td style={cell}>CERN’s page and our check</td><td style={cell}><strong>Partly consistent</strong>: 500 J fits the antiprotons delivered, the mass and the count do not (section 6)</td></tr>
            <tr><td style={cell}>13.6 TeV for an LHC collision</td><td style={cell}>CERN’s Large Hadron Collider page</td><td style={cell}><strong>Published by CERN</strong></td></tr>
            <tr><td style={cell}>BASE-STEP carried antiprotons on a lorry in November 2025</td><td style={cell}>One sentence on CERN’s antimatter page</td><td style={cell}><strong>Stated by CERN</strong>; no distance, time or result given</td></tr>
          </tbody>
        </table>
      </Section>

      <Section n={6} title="Where the sources differ, and what this guide does not tell you">
        <Label kind="debated" />
        <ul style={{ margin: 0, paddingLeft: '1.25rem', lineHeight: 1.6 }}>
          <li><strong>CERN’s antimatter-factory figures do not all fit together.</strong> The page says 400 million antiprotons an hour; a year non-stop is {plain(antimatterFactoryYearDelivered() / 1e12)} trillion (our multiplication), about the number that fits “about 500 Joules”. It then says “the total number of antiprotons delivered would be 300 billion” and “3*10<sup>-16</sup> kilograms”, which fits the 10 percent experiments capture. A proton’s mass makes 300 billion weigh {kgText(300e9 * PROTON_MASS_KG)}, not 3 × 10⁻¹⁶. We could not tell which numbers CERN used for each; this guide does not decide.</li>
          <li><strong>“Converting their mass”.</strong> CERN’s popular wording differs from this page’s careful one about what a system’s mass does in annihilation; the guide shows both.</li>
          <li><strong>The lorry.</strong> CERN’s antimatter page says antiprotons were loaded onto a lorry in November 2025 and gives no distance, time or result. CERN’s article of 25 October 2024 describes a test with 70 protons across its main site. This guide says no more than the pages say.</li>
          <li><strong>The electron-volt.</strong> The exact value used (1.602176634 × 10⁻¹⁹ joules) is the SI definition and was not fetched today. CERN’s own FAQ link on the electron-volt redirects to a page with no definition; no plain official page was found. NIST’s masses (already linked on this page) are what the rest energies use.</li>
          <li><strong>The Sun.</strong> NASA’s Sun fact sheet gives 4,260 million kilograms a second; an older NASA page gives about 4.4 billion. The ruler uses the first (the page’s tutor says the two differ).</li>
          <li><strong>Not covered:</strong> why a proton’s mass is mostly not its parts’ (the page’s Section B points to the source), antimatter’s weight, the Higgs field, and how reactors or the Sun work in detail. No picture: CERN’s terms of use do not let a page like this pass its images on. Not read: any paper in full.</li>
        </ul>
      </Section>

      <Section n={7} title="Going further">
        <p style={paragraph}>Two new pages, each opening in a new tab. (CERN’s “Antimatter” and “Large Hadron Collider” pages are already listed above.)</p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          {LINKS.map((link) => (
            <li key={link.href}>
              <ExternalLink href={link.href}>{link.label}</ExternalLink>: {link.what}
            </li>
          ))}
        </ul>
      </Section>

      <p style={{ ...note, marginTop: '1.5rem' }}>
        <strong>Source note.</strong> Read on 19 December 2026: CERN’s “Antimatter” page (raw HTML, read directly); CERN’s “Large Hadron Collider” page, its “Terms of Use for CERN Audiovisual Media”, its article of 25 October 2024 and its BASE page (through a helper). The helper could not fetch an electron-volt explainer or a plain E = mc² page from CERN, and CERN’s image pages sit behind a bot check.
        Read earlier and kept: the pages already linked on this chapter. Not read: any paper in full. The ruler, the masses, the checks of CERN’s figures and the lamp times are this page’s own calculations; the exact electron-volt in joules is the SI definition, not fetched today.
      </p>
    </div>
  )
}
