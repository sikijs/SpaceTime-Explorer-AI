import { useState } from 'react'
import type { ReactNode } from 'react'
import {
  GUIDE_SLIDER,
  REFERENCE_MASS_SOLAR,
  massSnapshot,
  objectSnapshots,
  relativeToReference,
  scalingExponents,
  trialSnapshot,
} from '../physics/blackHolesFieldGuide'
import type { MassSnapshot } from '../physics/blackHolesFieldGuide'
import { ExternalLink } from './TidalEffectExperiment'
import { LookForList } from './WideBinariesExperiment'

// The Black Holes group's own field guide: "The Black Holes field guide: one mass, eleven chapters" (Step 10, 18 December 2026), shown after the closing synthesis at
// the bottom of Black Holes 11's page, so it appears only after the learner has reached the tutor's explanation (CLAUDE.md §12). Draft wording:
// docs/audit/black-holes-and-strong-gravity/closing-fieldguide-draft-wording.md (the owner chose "a guide for the closing synthesis", 18 December 2026). Every number
// comes from the physics module `blackHolesFieldGuide.ts`, which reads each one from an earlier experiment's own export (CLAUDE.md §9). It adds no physics.

const BASE = import.meta.env.BASE_URL
const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const note = { fontSize: '0.8125rem', margin: '0.5rem 0 0', color: 'var(--text-muted)' } as const
const cell = { padding: '0.35rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const, verticalAlign: 'top' as const }
const captionStyle = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' } as const
const fmt = (n: number, digits = 0) => n.toLocaleString('en-US', { maximumFractionDigits: digits, minimumFractionDigits: digits })
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹'
const superscript = (n: number) => `${n < 0 ? '⁻' : ''}${String(Math.abs(n)).split('').map((d) => SUP[Number(d)]).join('')}`
// A big or small number as a power of ten: 2.1e7 -> "2.1 × 10⁷", 0.44 -> "0.44", 1408 -> "1,408".
export function sciText(x: number): string {
  if (x >= 0.01 && x < 1e5) return x >= 100 ? fmt(Math.round(x)) : String(Number(x.toPrecision(2)))
  const exponent = Math.floor(Math.log10(x))
  const mantissa = Number((x / 10 ** exponent).toPrecision(2))
  return `${mantissa} × 10${superscript(exponent)}`
}
// A mass in Suns: 10, 33, 4.3 million, 6.5 billion.
export function massText(n: number): string {
  if (n >= 1e9) return `${fmt(n / 1e9, 1).replace(/\.0$/, '')} billion`
  if (n >= 1e6) return `${fmt(n / 1e6, 1).replace(/\.0$/, '')} million`
  return String(Number(n.toPrecision(3)))
}
// A length in kilometers: "30 km", "1.3 × 10⁷ km".
export function kmText(km: number): string {
  if (km >= 1e5) return `${sciText(km)} km`
  if (km >= 100) return `${fmt(Math.round(km))} km`
  return `${String(Number(km.toPrecision(3)))} km`
}
// A time in seconds in a unit that fits: "4.8 thousandths of a second", "35 minutes", "36 days".
export function secondsText(s: number): string {
  if (s < 1) return `${String(Number((s * 1000).toPrecision(2)))} thousandths of a second`
  if (s < 120) return `${String(Number(s.toPrecision(2)))} seconds`
  if (s < 7200) return `${String(Number((s / 60).toPrecision(2)))} minutes`
  if (s < 172_800) return `${String(Number((s / 3600).toPrecision(2)))} hours`
  return `${String(Number((s / 86_400).toPrecision(2)))} days`
}
export function formationText(outcome: MassSnapshot['formation']): string {
  switch (outcome) {
    case 'white-dwarf':
      return 'a white dwarf holds it up'
    case 'neutron-star':
      return 'neutrons can hold it up'
    case 'uncertain':
      return 'not known: a neutron star or a black hole'
    case 'black-hole':
      return 'nothing known holds it up: a black hole'
  }
}

const COLORS = { horizon: '#2dd4bf', stretch: '#f472b6', temperature: '#fbbf24', lifetime: '#a78bfa', flat: '#9ca3af' }
const PINK = '#f472b6'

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
    kind === 'measured'
      ? 'Real measurements and records, as published'
      : kind === 'page-numbers'
        ? 'Figures calculated on these pages'
        : kind === 'debated'
          ? 'Still debated, or still open'
          : 'What the sources say, in our words'
  const color = kind === 'measured' ? '#0f766e' : kind === 'page-numbers' ? '#7c3aed' : kind === 'debated' ? '#b45309' : '#0369a1'
  return <p style={{ margin: '0 0 0.75rem', fontSize: '0.75rem', fontWeight: 'bold', letterSpacing: '0.04em', textTransform: 'uppercase', color }}>{text}</p>
}

// ---- Section 2: our own picture, "What changes with the mass, and what does not?" ----
const W = { left: 70, right: 730, top: 60, bottom: 330, minMassExp: Math.log10(3), maxMassExp: 10, minRatioExp: -20, maxRatioExp: 28 }
const px = (massSolarMasses: number) => W.left + ((Math.log10(massSolarMasses) - W.minMassExp) / (W.maxMassExp - W.minMassExp)) * (W.right - W.left)
const py = (ratio: number) => W.bottom - ((Math.log10(ratio) - W.minRatioExp) / (W.maxRatioExp - W.minRatioExp)) * (W.bottom - W.top)
const LINES = [
  { key: 'lifetime', label: 'time to evaporate, alone (mass³)', color: COLORS.lifetime },
  { key: 'horizonRadius', label: 'size of the horizon (mass)', color: COLORS.horizon },
  { key: 'temperature', label: 'Hawking temperature (1 ÷ mass)', color: COLORS.temperature },
  { key: 'stretchAtHorizon', label: 'stretch felt at the horizon (1 ÷ mass²)', color: COLORS.stretch },
] as const

function ScalingChart({ massExponent }: { massExponent: number }) {
  const text = '#e5e7eb'
  const muted = '#9ca3af'
  const trial = trialSnapshot(massExponent)
  const rel = relativeToReference(trial.massSolarMasses)
  const objects = objectSnapshots()
  const xTicks = [1, 2, 4, 6, 8, 10]
  const yTicks = [-18, -12, -6, 0, 6, 12, 18, 24]
  const lo = 10 ** W.minMassExp
  const hi = 10 ** W.maxMassExp
  const alt = `A chart on logarithmic scales. Across the bottom: a black hole's mass in Suns, from 3 to ten billion. Up the side: how a quantity compares with its value for a 10-Sun black hole, from a billionth of a billionth to a thousand trillion trillion. Four straight lines cross at 10 Suns: the time to evaporate climbs steeply, as the cube of the mass; the horizon's size climbs, as the mass; the Hawking temperature falls, as one over the mass; and the stretch felt at the horizon falls fastest, as one over the mass squared. A flat grey line at 1 stands for everything that does not change with the mass when distance is counted in horizon radii. Marks along the bottom show ${objects.map((o) => `${o.object.label}, ${massText(o.object.massSolarMasses)} Suns`).join('; ')}.`
  const lineEnds = (key: (typeof LINES)[number]['key']) => {
    const a = relativeToReference(lo)[key]
    const b = relativeToReference(hi)[key]
    return { x1: px(lo), y1: py(a), x2: px(hi), y2: py(b) }
  }
  return (
    <svg viewBox="0 0 760 410" style={{ width: '100%', maxWidth: '760px', display: 'block', background: '#0f172a', borderRadius: '8px' }} role="img" aria-label={alt}>
      <text x={16} y={24} fill={text} fontSize={14} fontWeight="bold">What changes with a black hole’s mass, and what does not?</text>
      <text x={16} y={42} fill={muted} fontSize={11}>Each line: the quantity ÷ its value for a 10-Sun black hole. Calculated from the eleven chapters’ own functions. Each line is ten times the last.</text>
      {xTicks.map((e) => (
        <g key={e}>
          <line x1={px(10 ** e)} y1={W.top} x2={px(10 ** e)} y2={W.bottom} stroke="#1e293b" />
          <text x={px(10 ** e)} y={W.bottom + 15} fill={muted} fontSize={10} textAnchor="middle">{e === 1 ? '10' : `10${superscript(e)}`}</text>
        </g>
      ))}
      {yTicks.map((e) => (
        <g key={e}>
          <line x1={W.left} y1={py(10 ** e)} x2={W.right} y2={py(10 ** e)} stroke="#1e293b" />
          <text x={W.left - 6} y={py(10 ** e) + 3} fill={muted} fontSize={10} textAnchor="end">{e === 0 ? '1' : `10${superscript(e)}`}</text>
        </g>
      ))}
      <text x={(W.left + W.right) / 2} y={W.bottom + 34} fill={muted} fontSize={11} textAnchor="middle">mass of the black hole, in Suns</text>
      <text x={14} y={(W.top + W.bottom) / 2} fill={muted} fontSize={11} textAnchor="middle" transform={`rotate(-90 14 ${(W.top + W.bottom) / 2})`}>compared with a 10-Sun black hole</text>
      <line x1={W.left} y1={py(1)} x2={W.right} y2={py(1)} stroke={COLORS.flat} strokeWidth={2} strokeDasharray="6 4" />
      <text x={W.right - 4} y={py(1) - 6} fill={COLORS.flat} fontSize={10} textAnchor="end">same for every mass (distance in horizon radii)</text>
      {LINES.map((l) => {
        const e = lineEnds(l.key)
        return <line key={l.key} x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} stroke={l.color} strokeWidth={2.5} />
      })}
      {LINES.map((l, i) => (
        <text key={l.key} x={W.left + 8} y={W.top + 12 + i * 13} fill={l.color} fontSize={10} fontWeight="bold">{l.label}</text>
      ))}
      {objects.map((o) => (
        <g key={o.object.id}>
          <line x1={px(o.object.massSolarMasses)} y1={W.bottom - 6} x2={px(o.object.massSolarMasses)} y2={W.bottom} stroke="#2dd4bf" strokeWidth={2} />
        </g>
      ))}
      <line x1={px(trial.massSolarMasses)} y1={W.top} x2={px(trial.massSolarMasses)} y2={W.bottom} stroke={PINK} strokeDasharray="2 4" strokeWidth={1.5} />
      {LINES.map((l) => (
        <circle key={l.key} cx={px(trial.massSolarMasses)} cy={py(rel[l.key])} r={5} fill="none" stroke={PINK} strokeWidth={2} />
      ))}
      <text x={px(trial.massSolarMasses) + (px(trial.massSolarMasses) > 560 ? -9 : 9)} y={W.bottom - 10} fill={PINK} fontSize={10} fontWeight="bold" textAnchor={px(trial.massSolarMasses) > 560 ? 'end' : 'start'}>your trial black hole</text>
      <line x1={W.left} y1={384} x2={W.left} y2={392} stroke="#2dd4bf" strokeWidth={2} />
      <text x={W.left + 8} y={391} fill={text} fontSize={11}>the five black holes of the table</text>
      <circle cx={W.left + 260} cy={388} r={5} fill="none" stroke={PINK} strokeWidth={2} />
      <text x={W.left + 270} y={391} fill={text} fontSize={11}>your trial value</text>
    </svg>
  )
}

function OneMassSection() {
  const [massExp, setMassExp] = useState<number>(GUIDE_SLIDER.startExponent)
  const s = trialSnapshot(massExp)
  const n = scalingExponents()
  const objects = objectSnapshots()
  const ten = massSnapshot(REFERENCE_MASS_SOLAR)
  const sgr = massSnapshot(4.3e6)
  const m87 = massSnapshot(6.5e9)
  const chapters: Array<[string, string, boolean]> = [
    ['1. How small is a black hole?', `Its horizon radius is ${kmText(s.horizonRadiusKm)}.`, true],
    ['2. Time near a black hole', `A clock at 2 horizon radii ticks at ${fmt(s.clockFactorAt2Radii, 3)} of the far-away rate.`, false],
    ['3. Orbits near a black hole', `The last safe orbit is ${s.lastSafeOrbitRadii} horizon radii out, ${kmText(s.lastSafeOrbitKm)} from the center.`, true],
    ['4. Light near a black hole', `Light aimed inside ${fmt(s.captureCircleRadii, 2)} horizon radii, ${kmText(s.captureCircleKm)}, is captured.`, true],
    ['5. Falling in', `From rest at 10 horizon radii the traveler reaches the horizon in ${secondsText(s.fallSecondsFrom10Radii)}, and is stretched by ${sciText(s.stretchAtHorizonInG)} g across 2 meters.`, true],
    ['6. Seeing the fall', 'The flashes arrive ever further apart; the crossing flash never arrives. The same for every mass.', false],
    ['7. The color of the fall', 'A green lamp turns red, then infrared, then microwave. The same for every mass.', false],
    ['8. Spinning black holes', `A probe on a slow descent gives up ${fmt(s.energyNoSpin * 100, 1)}% of its rest-mass energy with no spin, ${fmt(s.energyAtSpin * 100, 1)}% at spin ${s.spin}. The same for every mass.`, false],
    ['9. How a black hole forms', `A dead core of this mass: ${formationText(s.formation)}.`, true],
    ['10. Hawking radiation', `Its temperature is ${sciText(s.temperatureKelvin)} K, so in today’s background it ${s.direction === 'gains' ? 'gains' : s.direction === 'loses' ? 'loses' : 'balances'} mass. Alone, it would last ${sciText(s.lifetimeYears)} years.`, true],
    ['11. Why quasars outshine galaxies', `3C 273’s light needs ${fmt(s.quasarFuelSolarPerYear, 1)} Suns a year to fall in, with no spin. The same for every mass of black hole doing the feeding.`, false],
  ]
  return (
    <>
      <p style={paragraph}>
        Through the group you counted distance in horizon radii, and found that almost everything strong gravity did was the same for every black hole. A few things were not. This guide puts both on one chart and one slider: choose any mass, and every chapter answers for it.
        (A daily-life comparison: a map and its scale bar. The coastline has the same shape at any scale; only the scale bar tells you how many kilometers one inch is. Here the horizon radius is the scale bar.)
      </p>
      <ScalingChart massExponent={massExp} />
      <div style={{ ...note, color: 'inherit', fontSize: '0.875rem' }}>
        <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>How to read this picture.</strong></p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          <li><strong>Across the bottom</strong> is a black hole’s mass in Suns, from 3 (the least mass at which a dead core is sure to become a black hole, Black Holes 9) to ten billion. <strong>Up the side</strong> is how a quantity compares with its value for a 10-Sun black hole, so every line passes through 1 at 10 Suns. Each line on both scales is ten times the last.</li>
          <li><strong>The four sloping lines</strong> are the quantities that depend on the mass: the horizon’s size (Black Holes 1) rises as the mass, the Hawking temperature (Black Holes 10) falls as 1 ÷ mass, the stretch felt at the horizon (Black Holes 5) falls as 1 ÷ mass², and the time to evaporate (Black Holes 10) rises as the mass cubed. A steeper line means a stronger dependence.</li>
          <li><strong>The grey dashed line</strong> stands for everything else: the clock slowing, the last safe orbit, the capture circle, the fall’s colour and timing, the energy shares and the quasar’s fuel. Counted in horizon radii, none depends on the mass.</li>
          <li><strong>The short teal ticks</strong> along the bottom are the five black holes of the table below. <strong>The pink rings and dotted line</strong> follow the slider.</li>
        </ul>
        <p style={{ margin: '0.75rem 0 0.25rem' }}>
          <strong>A worked moment.</strong> Take Sagittarius A*, {massText(4.3e6)} Suns, which is {fmt(4.3e6 / 10, 0)} times a 10-Sun black hole’s mass. Its horizon is {fmt(sgr.horizonRadiusKm / ten.horizonRadiusKm, 0)} times as wide ({kmText(sgr.horizonRadiusKm)}). The stretch at its horizon is 1 ÷ ({fmt(4.3e6 / 10, 0)})² times as strong: {sciText(sgr.stretchAtHorizonInG)} g instead of {sciText(ten.stretchAtHorizonInG)} g. Its Hawking temperature is {fmt(4.3e6 / 10, 0)} times lower. The traveler’s fall from 10 horizon radii takes {fmt(sgr.fallSecondsFrom10Radii / ten.fallSecondsFrom10Radii, 0)} times longer ({secondsText(sgr.fallSecondsFrom10Radii)}) because the ruler is bigger, and the last safe orbit is still 3 horizon radii out.
        </p>
        <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>What to look for.</strong></p>
        <LookForList
          items={[
            { look: 'The four sloping lines against the flat grey one.', means: `Four quantities change with the mass, by powers of ${fmt(n.horizonRadius)}, ${fmt(n.temperature)}, ${fmt(n.stretchAtHorizon)} and ${fmt(n.lifetime)}; everything else does not change at all.`, matters: 'This is the group’s main idea in one picture: the mass sets the scale, and counting distance in horizon radii removes it. That is why a 10-Sun black hole in a thought experiment tells you something about M87*.' },
            { look: 'How the stretch line and the lifetime line run in opposite directions.', means: `Between a 10-Sun black hole and M87*, the stretch at the horizon falls to ${sciText(m87.stretchAtHorizonInG / ten.stretchAtHorizonInG)} of its value, and the time to evaporate rises to ${sciText(m87.lifetimeYears / ten.lifetimeYears)} times.`, matters: 'Small black holes are violent and short-lived; giant ones are gentle and last almost for ever. The same black-hole idea gives both a place that tears things apart and a place where you would not feel the horizon.' },
            { look: 'Where the five teal ticks sit.', means: `Real black holes found so far run from about ${massText(10)} Suns to ${massText(6.5e9)} Suns, a span of ${sciText(6.5e9 / 10)} in mass.`, matters: 'The chart’s range is wide, but astronomers have found stellar, supermassive and (in dispute) intermediate black holes; NASA says scientists are “puzzled by the size gap” between the first two (section 5).' },
          ]}
        />
      </div>
      <p style={note}>
        <strong>Where the real picture comes from.</strong> <em>Measured and published:</em> the masses of the real black holes (ESO, the GW231123 paper, this group’s earlier pages). <em>Calculated here:</em> every line, ratio and table entry, each read from an earlier chapter’s own function for a non-spinning black hole (the spin shares are the chapters’). <em>Imagined for the question:</em> any mass on the slider, and the pink trial values. <em>Not claimed:</em> that a black hole of any trial mass exists, or that the formulas hold at the extremes of the chart.
      </p>

      <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: '1px dashed var(--border-color, #ccc)', borderRadius: '8px' }}>
        <p style={{ margin: '0 0 0.5rem', fontWeight: 'bold' }}>Try a black hole (trial values): every chapter, for one mass</p>
        <label style={{ display: 'block', marginBottom: '0.5rem' }}>
          Mass: <strong>{massText(s.massSolarMasses)} Suns</strong>
          <input
            type="range"
            min={GUIDE_SLIDER.minExponent}
            max={GUIDE_SLIDER.maxExponent}
            step={GUIDE_SLIDER.step}
            value={massExp}
            onChange={(e) => setMassExp(Number(e.target.value))}
            aria-label="Trial mass in Suns, from 3 to ten billion; each step multiplies it by the same amount"
            style={{ display: 'block', width: '100%', maxWidth: '520px' }}
          />
        </label>
        <div style={{ overflowX: 'auto', maxWidth: '100%' }}>
          <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
            <thead>
              <tr>
                <th style={cell}>Chapter</th>
                <th style={cell}>What it says for this black hole</th>
                <th style={cell}>Changes with the mass?</th>
              </tr>
            </thead>
            <tbody>
              {chapters.map(([name, text, changes]) => (
                <tr key={name}>
                  <td style={cell}>{name}</td>
                  <td style={cell}>{text}</td>
                  <td style={cell}>{changes ? 'yes' : 'no'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={{ ...note, margin: '0.5rem 0 0' }}>
          These are trial values for the thought experiments of the group. They are for a black hole that does not spin (except the spin shares), and nothing here has been measured for a black hole of a trial mass.
        </p>
      </div>

      <div style={{ overflowX: 'auto', maxWidth: '100%', marginTop: '1rem' }}>
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <caption style={{ textAlign: 'left', fontWeight: 'bold', padding: '0.25rem 0.6rem' }}>Five black holes, and what the mass-dependent chapters say for each</caption>
          <thead>
            <tr>
              <th style={cell}>Black hole</th>
              <th style={cell}>Horizon radius</th>
              <th style={cell}>Stretch at the horizon</th>
              <th style={cell}>Fall from 10 radii</th>
              <th style={cell}>Hawking temperature, and direction</th>
            </tr>
          </thead>
          <tbody>
            {objects.map(({ object, snapshot }) => (
              <tr key={object.id}>
                <td style={cell}>{object.label}, {massText(object.massSolarMasses)} Suns</td>
                <td style={cell}>{kmText(snapshot.horizonRadiusKm)}</td>
                <td style={cell}>{sciText(snapshot.stretchAtHorizonInG)} g</td>
                <td style={cell}>{secondsText(snapshot.fallSecondsFrom10Radii)}</td>
                <td style={cell}>{sciText(snapshot.temperatureKelvin)} K, {snapshot.direction === 'gains' ? 'gains mass' : snapshot.direction === 'loses' ? 'loses mass' : 'balanced'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={note}>
        What this table tells us: <strong>what it is</strong>, five black holes and the numbers of Black Holes 1, 5 and 10 for each. <strong>What it means</strong>: from a 10-Sun black hole to M87*, the horizon grows {sciText(m87.horizonRadiusKm / ten.horizonRadiusKm)} times, the fall from 10 radii takes {secondsText(m87.fallSecondsFrom10Radii)} instead of {secondsText(ten.fallSecondsFrom10Radii)}, and the stretch at the horizon falls from {sciText(ten.stretchAtHorizonInG)} g to {sciText(m87.stretchAtHorizonInG)} g. <strong>Why it matters</strong>: it shows the group’s two kinds of result side by side. Every entry here comes from an earlier chapter’s calculation; the last three black holes are real, with masses from ESO, the GW231123 paper and this group.
      </p>
    </>
  )
}

// ---- Section 3: two real pictures ----
function Pictures() {
  const sgr = massSnapshot(4.3e6)
  const m87 = massSnapshot(6.5e9)
  return (
    <>
      <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'flex-start' }}>
          <img
            src={`${BASE}images/black-holes/m87-eht-eso1907a.jpg`}
            alt="A blurry ring of orange and yellow glowing gas, brighter at the bottom, around a dark patch in the middle, on a black background."
            width={1280}
            height={746}
            loading="lazy"
            decoding="async"
            style={{ display: 'block', maxWidth: '100%', width: '370px', height: 'auto', borderRadius: '6px' }}
          />
          <img
            src={`${BASE}images/black-holes/sgra-eht-eso2208.jpg`}
            alt="A blurry ring of orange and yellow glowing gas with two bright patches, around a dark patch in the middle, on a dark red background."
            width={1280}
            height={1280}
            loading="lazy"
            decoding="async"
            style={{ display: 'block', maxWidth: '100%', width: '300px', height: 'auto', borderRadius: '6px' }}
          />
        </div>
        <figcaption style={captionStyle}>
          <strong>Two real black holes, M87* (left) and Sagittarius A* (right).</strong> The Event Horizon Telescope’s two pictures. ESA says that “in 2019 the Event Horizon Telescope captured a black hole’s dark silhouette cast against light from matter in its immediate surroundings”. NASA says there is “much we don’t know about black holes, like what matter looks like inside their event horizons”.
          <br />
          <em>Credit: EHT Collaboration (CC BY 4.0), via ESO, for both pictures, unaltered.</em>
          <br />
          <strong>How to read this picture.</strong> <strong>Each bright ring</strong> is hot gas around a black hole. <strong>Each dark patch</strong> is where light is missing: the black hole’s shadow, whose radius is about 2.6 times the horizon’s (Black Holes 4). The two pictures are shown at about the same size, but the black holes are not: M87* is {massText(6.5e9)} Suns and Sagittarius A* {massText(4.3e6)}, so M87*’s horizon is {kmText(m87.horizonRadiusKm)} across and Sagittarius A*’s {kmText(sgr.horizonRadiusKm)}. They look alike because M87* is far farther away. The colours are not the light’s own: the EHT observed at 1.3 mm (Black Holes 7).
          <br />
          <strong>A worked moment.</strong> The ratio of the two masses is {fmt(6.5e9 / 4.3e6, 0)}. So M87*’s horizon is {fmt(m87.horizonRadiusKm / sgr.horizonRadiusKm, 0)} times wider, and, because the stretch at the horizon goes as 1 ÷ mass², the stretch there is about {sciText(m87.stretchAtHorizonInG / sgr.stretchAtHorizonInG)} of Sagittarius A*’s: both are far below Earth’s gravity, so neither horizon would feel violent to a traveler (Black Holes 5).
          <br />
          <strong>What to look for</strong>
          <br />
          &bull; <strong>Look at</strong> how similar the two rings look. <strong>What it means:</strong> two black holes that differ by a factor of {fmt(6.5e9 / 4.3e6, 0)} in mass look alike in the sky. <strong>Why it matters:</strong> it is the group’s main idea in a photograph: the same shape at different scales, and only the distance and the mass change its size on the sky.
          <br />
          &bull; <strong>Look at</strong> the dark patches. <strong>What it means:</strong> they are shadows, not the horizons themselves. <strong>Why it matters:</strong> the horizon is smaller: this is the capture circle of Black Holes 4 seen from far away.
          <br />
          &bull; <strong>Look at</strong> the bright spots. <strong>What it means:</strong> the glow is uneven, and some parts are brighter than others. <strong>Why it matters:</strong> what these pictures show is gas, outside the horizon; nothing has been seen from inside one.
          <br />
          <strong>Where the real picture comes from.</strong> <em>Measured and published:</em> the pictures (the EHT Collaboration) and the black holes’ masses. <em>Calculated here:</em> the horizon sizes and the stretch ratio. <em>Not claimed:</em> that the shadow equals the horizon, or what is inside.
        </figcaption>
      </figure>
      <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
        <img
          src={`${BASE}images/black-holes/gaia-bh3-eso2408a.jpg`}
          alt="A bright white star on the left and a tiny red ring on the lower right, joined by a thin blue oval line showing their orbit, on a dark background of faint stars."
          width={1280}
          height={1280}
          loading="lazy"
          decoding="async"
          style={{ display: 'block', maxWidth: '100%', width: '340px', height: 'auto', borderRadius: '6px' }}
        />
        <figcaption style={captionStyle}>
          <strong>A black hole found by the way it makes a star wobble: Gaia BH3.</strong> ESO says Gaia BH3 has “33 times that of the Sun” and is “a mere 2000 light-years away”. It is a stellar-mass black hole, found in the same way as many others: by the pull it has on a companion star.
          <br />
          <em>Credit: ESO/L. Calçada/Space Engine (spaceengine.org). Licensed by ESO under Creative Commons Attribution 4.0 International (ESO’s copyright page), unaltered.</em>
          <br />
          <strong>How to read this picture.</strong> <strong>The bright white star</strong> is the companion. <strong>The tiny red ring</strong> marks the black hole, which is drawn far too large to be seen at this scale. <strong>The thin blue oval</strong> is the orbit. The sizes are not to scale.
          <br />
          <strong>What to look for</strong>
          <br />
          &bull; <strong>Look at</strong> how small the ring is next to the star. <strong>What it means:</strong> a 33-Sun black hole’s horizon is only about {kmText(massSnapshot(33).horizonRadiusKm)} across, far smaller than the star. <strong>Why it matters:</strong> a black hole is a size, not a thing (Black Holes 1): a lot of mass in a very small place.
          <br />
          &bull; <strong>Look at</strong> the orbit. <strong>What it means:</strong> the star circles something unseen. <strong>Why it matters:</strong> this is how astronomers find black holes that give off no light: by what they do to their surroundings, as NASA says.
          <br />
          <strong>Where the real picture comes from.</strong> <em>Drawn by the credited artists:</em> everything you see. <em>Measured and published:</em> the mass and distance (ESO). <em>Calculated here:</em> the horizon size. <em>Not claimed:</em> that the picture is to scale.
        </figcaption>
      </figure>
    </>
  )
}

const LINKS = [
  { href: 'https://science.nasa.gov/universe/black-holes/', label: 'NASA Science: “Black Holes”', what: 'a plain overview, with a list of things black holes are not (“Cosmic vacuum cleaners. Black holes don’t suck in other matter.”).' },
  { href: 'https://science.nasa.gov/universe/black-holes/types/', label: 'NASA Science: “Black Hole Types”', what: 'stellar, intermediate-mass and supermassive black holes, with their mass ranges and the “size gap” between the first two.' },
  { href: 'https://www.esa.int/articles/about-us/directorates/science/black-holes', label: 'ESA: “Black holes”', what: 'ESA’s overview, from John Michell’s “dark stars” of 1784 to the first picture of a black hole’s silhouette in 2019.' },
]

function Timeline() {
  const items: { when: string; what: string; src: string }[] = [
    { when: '1784', what: 'John Michell argues that a star 500 times wider than the Sun could trap light: a “dark star”.', src: 'ESA' },
    { when: '1939', what: 'Oppenheimer and Volkoff find a mass above which a gas of neutrons cannot hold itself up (Black Holes 9).', src: 'Physical Review (this group)' },
    { when: '1 Mar 1974', what: 'Hawking’s “Black hole explosions?” (Black Holes 10).', src: 'Nature' },
    { when: '1976', what: 'Page’s careful calculation of how a black hole evaporates (Black Holes 10).', src: 'Caltech thesis (this group)' },
    { when: '2015', what: 'A black hole merger is first detected, by LIGO.', src: 'ESA' },
    { when: '10 Apr 2019', what: 'ESO and the EHT show M87*, the first picture of a black hole’s shadow (Black Holes 4).', src: 'ESO' },
    { when: '2020', what: 'The Nobel Prize in Physics recognises the tracking of stars near the Milky Way’s centre that proved a supermassive black hole is there.', src: 'NASA' },
    { when: '12 May 2022', what: 'ESO and the EHT show Sagittarius A* (Black Holes 4).', src: 'ESO' },
    { when: '19 Feb 2024', what: 'ESO announces the record quasar J0529-4351 (Black Holes 11).', src: 'ESO' },
    { when: '2025', what: 'GW231123, a merger of two fast-spinning black holes, is reported (Black Holes 8).', src: 'LIGO' },
    { when: '24 Nov 2026', what: 'ESA’s Euclid finds the most distant quasar yet (Black Holes 11).', src: 'ESA' },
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

export function BlackHolesFieldGuide() {
  const ten = massSnapshot(10)
  const m87 = massSnapshot(6.5e9)
  return (
    <div style={{ marginTop: '2rem', padding: '1.25rem', border: `2px solid ${GUIDE}`, borderRadius: '10px', backgroundColor: 'rgba(124, 58, 237, 0.04)' }} data-testid="black-holes-field-guide">
      <h3 style={{ marginTop: 0, color: GUIDE }}>The Black Holes field guide: one mass, eleven chapters</h3>
      <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
        You have run all eleven experiments of this group. Each had a field guide of its own; this one steps back to the whole. It asks which of the group’s results change with a black hole’s mass and which do not, gives you one slider that answers every chapter at once, shows two real pictures,
        and gathers in one place where the sources and this group’s numbers differ. It sorts the big ideas into myth, fact and open question. Seven short sections, with a chart of its own, a slider, two tables and two pictures. Every item is marked as a measurement, a calculation made on these pages, or something still open.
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
              <td style={cell}>“A black hole sucks in everything around it, like a vacuum cleaner.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>NASA: “Black holes don’t suck in other matter. From far enough away, their gravitational effects are just like those of other objects of the same mass.”</td>
            </tr>
            <tr>
              <td style={cell}>“A black hole is a hole.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>NASA: “These objects aren’t really holes. They’re huge concentrations of matter packed into very tiny spaces.” Black Holes 1: a black hole is a size that matter is squeezed inside.</td>
            </tr>
            <tr>
              <td style={cell}>“All black holes are about the same.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>NASA’s three kinds range from a few Suns to billions. Between a 10-Sun black hole and M87* the horizon is {sciText(m87.horizonRadiusKm / ten.horizonRadiusKm)} times wider, the stretch at it {sciText(ten.stretchAtHorizonInG / m87.stretchAtHorizonInG)} times weaker and the time to evaporate {sciText(m87.lifetimeYears / ten.lifetimeYears)} times longer (the slider).</td>
            </tr>
            <tr>
              <td style={cell}>“We have photographed black holes.”</td>
              <td style={cell}><strong>Fact, with care</strong></td>
              <td style={cell}>ESA: in 2019 the EHT “captured a black hole’s dark silhouette cast against light from matter in its immediate surroundings”. The picture is the shadow in light of 1.3 mm, coloured by the team, not the black hole itself (Black Holes 4 and 7).</td>
            </tr>
            <tr>
              <td style={cell}>“Intermediate-mass black holes are confirmed.”</td>
              <td style={cell}><strong>Still a mystery</strong></td>
              <td style={cell}>NASA: “Scientists are puzzled by the size gap between stellar-mass and supermassive black holes”, and “numerous candidates have been identified but have proven difficult to confirm”.</td>
            </tr>
            <tr>
              <td style={cell}>“Black holes last for ever.”</td>
              <td style={cell}><strong>A prediction; not seen</strong></td>
              <td style={cell}>Hawking’s idea says they slowly lose mass, but today’s black holes gain more than they lose (Black Holes 10), and Hawking radiation has never been observed from a real one.</td>
            </tr>
            <tr>
              <td style={cell}>“We know what is inside a black hole.”</td>
              <td style={cell}><strong>Still a mystery</strong></td>
              <td style={cell}>NASA: “There is much we don’t know about black holes, like what matter looks like inside their event horizons.” Every chapter of this group stops at the horizon.</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={2} title="What changes with a black hole’s mass, and what does not?">
        <Label kind="page-numbers" />
        <OneMassSection />
      </Section>

      <Section n={3} title="Two black holes, in pictures">
        <Label kind="measured" />
        <p style={paragraph}>
          The first pictures of black holes’ shadows, and a black hole found only by the wobble of its star. Neither is a picture of the horizon.
        </p>
        <Pictures />
      </Section>

      <Section n={4} title="A timeline">
        <Label kind="measured" />
        <Timeline />
        <p style={note}>Only dates that appear on a page we read or in this group’s own text.</p>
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
            <tr><td style={cell}>Black holes exist, from a few Suns to billions</td><td style={cell}>Stars and gas orbiting them, gravitational waves, pictures (NASA, ESA, ESO, LIGO)</td><td style={cell}><strong>Observed</strong></td></tr>
            <tr><td style={cell}>Clocks slow, light is captured, a fall has two descriptions</td><td style={cell}>Einstein’s equations, given and not derived here; their weak-field forms are tested (Black Holes 2, 3, 4, 5, 6)</td><td style={cell}><strong>Standard results</strong>; the strong-field parts are not seen directly</td></tr>
            <tr><td style={cell}>The limits on how a black hole forms</td><td style={cell}>Chandrasekhar’s about 1.4 Suns; the neutron star’s between about 2 and 3 (Black Holes 9)</td><td style={cell}><strong>Measured in part</strong>; the upper limit is open</td></tr>
            <tr><td style={cell}>Spin and the energy a feeding black hole gives out</td><td style={cell}>Formulas given; spins measured as ranges (Black Holes 8, 11)</td><td style={cell}><strong>Measured as limits and ranges</strong></td></tr>
            <tr><td style={cell}>Hawking radiation</td><td style={cell}>A calculation of 1974, repeated since (Black Holes 10)</td><td style={cell}><strong>A prediction</strong>; never observed</td></tr>
            <tr><td style={cell}>What is inside the horizon, and what becomes of what fell in</td><td style={cell}>Not modelled in this group</td><td style={cell}><strong>Open</strong></td></tr>
          </tbody>
        </table>
      </Section>

      <Section n={6} title="Where the sources differ, and what this guide does not tell you">
        <Label kind="debated" />
        <p style={paragraph}>The eleven chapters’ guides each reported source differences. Here, in one place, are the ones that a reader of the whole group should know about. None has been settled by us.</p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem', lineHeight: 1.6 }}>
          <li><strong>When a dead star becomes a black hole.</strong> NASA says a star of “around 20 times the Sun’s mass or more” leaves a stellar-mass black hole; ESA says a core of more than three Suns is crushed; this group’s ladder (Black Holes 9) uses 1.4, between 2 and 3, and 3 for the core. They are about different things (the whole star against the core) and the group does not reconcile them.</li>
          <li><strong>Sagittarius A*’s mass.</strong> NASA says 4 million Suns; this group uses 4.3 million (Black Holes 1, 4); the chart here uses 4.3 million, so the numbers agree with the rest of the group.</li>
          <li><strong>The 1-Sun black hole’s temperature.</strong> Hawking’s 1974 abstract, NASA Goddard’s 2001 answer and this group’s formula give three values (Black Holes 10).</li>
          <li><strong>How safe a fall would be.</strong> NASA’s 1995 FAQ says black holes larger than about 1,000 Suns could be survived; this group’s 1 g marker sits near 46,000 Suns (Black Holes 5).</li>
          <li><strong>The share of mass that becomes light.</strong> Chandra’s “six times” and “42 times” against this group’s 5.7% and 42% (Black Holes 8), and ESO’s rate for J0529-4351 implying about 9% (Black Holes 11).</li>
          <li><strong>Where visible light ends.</strong> This group says 750 nm, NASA 700 nm (Black Holes 7).</li>
          <li><strong>“Dim”, “freeze” or “wink out”?</strong> NASA’s pages differ on what the last light of a fall would look like (Black Holes 6, 7); this group models only timing and wavelength.</li>
          <li><strong>Not covered:</strong> what is inside the horizon; a spinning or charged black hole’s full story; how the information paradox is resolved. No plain official page was found on the last. Not read: the original papers beyond their abstracts.</li>
        </ul>
      </Section>

      <Section n={7} title="Going further">
        <p style={paragraph}>Three plain pages to start with, each opening in a new tab. (Some also appear in an earlier chapter’s list.)</p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          {LINKS.map((link) => (
            <li key={link.href}>
              <ExternalLink href={link.href}>{link.label}</ExternalLink>: {link.what}
            </li>
          ))}
        </ul>
      </Section>

      <p style={{ ...note, marginTop: '1.5rem' }}>
        <strong>Source note.</strong> Read on 18 December 2026 as raw text through a helper: NASA Science’s “Black Holes” (last updated 17 November 2026) and “Black Hole Types” (12 August 2026) pages, ESA’s “Black holes” page (undated), NASA’s black-hole FAQ (a 1995 Usenet FAQ reposted by NASA, so not a modern NASA explainer) and ESO’s copyright page. Read earlier (in the chapters’ own guides) and kept: every other source named here.
        Not read: the full text of any paper. The mass-dependent quantities are read from the chapters’ own functions; the slopes are our reading of them.
      </p>
    </div>
  )
}
