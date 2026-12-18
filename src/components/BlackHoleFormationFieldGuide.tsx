import { useState } from 'react'
import type { ReactNode } from 'react'
import {
  CRAB_PULSES_PER_SECOND,
  DENSITY_RANGES,
  SOLAR_MASS_KG,
  SUN_MEAN_DENSITY_NASA_KG_PER_M3,
  WATER_DENSITY_KG_PER_M3,
  densityRows,
  deadCoreDensityKgPerM3,
  equatorSpeedKmPerS,
  equatorSpeedOverLight,
  nasaChecks,
  sunMeanDensityKgPerM3,
  trialDensity,
} from '../physics/blackHoleFormationExperiment'
import type { DeadCoreKind } from '../physics/blackHoleFormationExperiment'
import { ExternalLink } from './TidalEffectExperiment'
import { LookForList } from './WideBinariesExperiment'

// Black Holes, Experiment 9: "The How a Black Hole Forms field guide" (Step 10, 18 December 2026), shown after the tutor's explanation so that it gives away
// nothing before the learner has guessed (CLAUDE.md §12). Draft wording: docs/audit/black-holes-and-strong-gravity/09-fieldguide-draft-wording.md
// (owner's standing "approve all defaults", 15 December 2026). Every number comes from the physics module (CLAUDE.md §9). The "density" of a black hole is
// a naive measure (mass divided by the volume inside the horizon); nothing is known about the inside.

const BASE = import.meta.env.BASE_URL
const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const note = { fontSize: '0.8125rem', margin: '0.5rem 0 0', color: 'var(--text-muted)' } as const
const cell = { padding: '0.35rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const, verticalAlign: 'top' as const }
const captionStyle = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' } as const
const fmt = (n: number, digits = 0) => n.toLocaleString('en-US', { maximumFractionDigits: digits, minimumFractionDigits: digits })
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹'
const superscript = (n: number) => `${n < 0 ? '⁻' : ''}${String(Math.abs(n)).split('').map((d) => SUP[Number(d)]).join('')}`
// A big or small number as a power of ten: 3.8e17 -> "3.8 × 10¹⁷", 0.44 -> "0.44", 1408 -> "1,408".
export function sciText(x: number): string {
  if (x >= 0.01 && x < 1e5) return x >= 100 ? fmt(Math.round(x)) : String(Number(x.toPrecision(2)))
  const exponent = Math.floor(Math.log10(x))
  const mantissa = Number((x / 10 ** exponent).toPrecision(2))
  return `${mantissa} × 10${superscript(exponent)}`
}
// A mass in Suns: 1.4, 10, 4.3 million, 6.5 billion.
export function massText(n: number): string {
  if (n >= 1e9) return `${fmt(n / 1e9, 1).replace(/\.0$/, '')} billion`
  if (n >= 1e6) return `${fmt(n / 1e6, 1).replace(/\.0$/, '')} million`
  return String(Number(n.toPrecision(3)))
}
export function kmText(km: number): string {
  if (km >= 1e9) return `${sciText(km)} km`
  if (km >= 100) return `${fmt(Math.round(km))} km`
  return `${String(Number(km.toPrecision(3)))} km`
}

const COLORS: Record<DeadCoreKind, string> = { 'white-dwarf': '#60a5fa', 'neutron-star': '#fbbf24', 'black-hole': '#a78bfa' }
const KIND_LABEL: Record<DeadCoreKind, string> = { 'white-dwarf': 'white dwarf', 'neutron-star': 'neutron star', 'black-hole': 'black hole (horizon)' }
const REAL = '#2dd4bf'
const TRIAL = '#f472b6'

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
        ? 'Figures calculated on this page'
        : kind === 'debated'
          ? 'Still debated, or still open'
          : 'What the sources say, in our words'
  const color = kind === 'measured' ? '#0f766e' : kind === 'page-numbers' ? '#7c3aed' : kind === 'debated' ? '#b45309' : '#0369a1'
  return <p style={{ margin: '0 0 0.75rem', fontSize: '0.75rem', fontWeight: 'bold', letterSpacing: '0.04em', textTransform: 'uppercase', color }}>{text}</p>
}

// ---- Section 2: our own picture, "How tightly is each dead core squeezed?" ----
const W = { left: 70, right: 730, top: 60, bottom: 330, minMassExp: -0.6, maxMassExp: 10.2, minDensityExp: -1, maxDensityExp: 21 }
const px = (massSolarMasses: number) => W.left + ((Math.log10(massSolarMasses) - W.minMassExp) / (W.maxMassExp - W.minMassExp)) * (W.right - W.left)
const py = (density: number) => W.bottom - ((Math.log10(density) - W.minDensityExp) / (W.maxDensityExp - W.minDensityExp)) * (W.bottom - W.top)

const curveCache = new Map<DeadCoreKind, string>()
function curveFor(kind: DeadCoreKind): string {
  const cached = curveCache.get(kind)
  if (cached) return cached
  const r = DENSITY_RANGES[kind]
  const pts: string[] = []
  const steps = 80
  for (let i = 0; i <= steps; i++) {
    const e = r.minExponent + (i / steps) * (r.maxExponent - r.minExponent)
    pts.push(`${px(10 ** e).toFixed(1)},${py(trialDensity(kind, e).densityKgPerM3).toFixed(1)}`)
  }
  const points = pts.join(' ')
  curveCache.set(kind, points)
  return points
}

function DensityChart({ kind, massExponent }: { kind: DeadCoreKind; massExponent: number }) {
  const text = '#e5e7eb'
  const muted = '#9ca3af'
  const rows = densityRows()
  const trial = trialDensity(kind, massExponent)
  const xTicks = [0, 2, 4, 6, 8, 10]
  const yTicks = [0, 3, 6, 9, 12, 15, 18]
  const labelAt: Record<string, { dx: number; dy: number; anchor: 'start' | 'end' }> = {
    sun: { dx: 8, dy: 12, anchor: 'start' },
    'sirius-b': { dx: -8, dy: -8, anchor: 'end' },
    'psr-j0437': { dx: -8, dy: 16, anchor: 'end' },
    'psr-j0740': { dx: 8, dy: -12, anchor: 'start' },
    'bh-10': { dx: 8, dy: 4, anchor: 'start' },
    'sgr-a-star': { dx: 8, dy: -8, anchor: 'start' },
    m87: { dx: -8, dy: -8, anchor: 'end' },
  }
  const alt = `A chart on logarithmic scales. Across the bottom: mass in Suns, from about a quarter to ten billion. Up the side: average density in kilograms per cubic meter, from one tenth to a billion billion. A blue line for white dwarfs climbs steeply as the mass nears 1.4 Suns. A yellow line for neutron stars sits very high, near ${sciText(deadCoreDensityKgPerM3('neutron-star', 1.4))}. A violet line for black holes, measured at their horizons, falls from the top left down to ${sciText(rows[6].densityKgPerM3)} for M87*, below the density of water. Teal dots mark ${rows.map((r) => `${r.object.label}, ${sciText(r.densityKgPerM3)}`).join('; ')}.`
  return (
    <svg viewBox="0 0 760 410" style={{ width: '100%', maxWidth: '760px', display: 'block', background: '#0f172a', borderRadius: '8px' }} role="img" aria-label={alt}>
      <text x={16} y={24} fill={text} fontSize={14} fontWeight="bold">How tightly is each kind of dead core squeezed?</text>
      <text x={16} y={42} fill={muted} fontSize={11}>Calculated here: average density = mass ÷ volume of a sphere of the radius this page gives. Each line on both scales is ten times the last.</text>
      {xTicks.map((e) => (
        <g key={e}>
          <line x1={px(10 ** e)} y1={W.top} x2={px(10 ** e)} y2={W.bottom} stroke="#1e293b" />
          <text x={px(10 ** e)} y={W.bottom + 15} fill={muted} fontSize={10} textAnchor="middle">{e === 0 ? '1' : `10${superscript(e)}`}</text>
        </g>
      ))}
      {yTicks.map((e) => (
        <g key={e}>
          <line x1={W.left} y1={py(10 ** e)} x2={W.right} y2={py(10 ** e)} stroke="#1e293b" />
          <text x={W.left - 6} y={py(10 ** e) + 3} fill={muted} fontSize={10} textAnchor="end">{e === 0 ? '1' : `10${superscript(e)}`}</text>
        </g>
      ))}
      <text x={(W.left + W.right) / 2} y={W.bottom + 34} fill={muted} fontSize={11} textAnchor="middle">mass, in Suns</text>
      <text x={14} y={(W.top + W.bottom) / 2} fill={muted} fontSize={11} textAnchor="middle" transform={`rotate(-90 14 ${(W.top + W.bottom) / 2})`}>average density, kg per cubic meter</text>
      <line x1={W.left} y1={py(WATER_DENSITY_KG_PER_M3)} x2={W.right} y2={py(WATER_DENSITY_KG_PER_M3)} stroke={text} strokeDasharray="6 4" />
      <text x={W.right - 4} y={py(WATER_DENSITY_KG_PER_M3) - 5} fill={text} fontSize={10} textAnchor="end">water: 1,000</text>
      {(['white-dwarf', 'neutron-star', 'black-hole'] as DeadCoreKind[]).map((k) => (
        <polyline key={k} points={curveFor(k)} fill="none" stroke={COLORS[k]} strokeWidth={2.5} />
      ))}
      <text x={px(0.45)} y={py(1e6)} fill={COLORS['white-dwarf']} fontSize={10} fontWeight="bold">white dwarfs</text>
      <text x={px(1.6)} y={py(deadCoreDensityKgPerM3('neutron-star', 1.6)) + 24} fill={COLORS['neutron-star']} fontSize={10} fontWeight="bold">neutron stars</text>
      <text x={px(1e5)} y={py(deadCoreDensityKgPerM3('black-hole', 1e5)) - 8} fill={COLORS['black-hole']} fontSize={10} fontWeight="bold">black holes, at their horizons</text>
      {rows.map((r) => {
        const l = labelAt[r.object.id]
        return (
          <g key={r.object.id}>
            <circle cx={px(r.object.massSolarMasses)} cy={py(r.densityKgPerM3)} r={5} fill={REAL} stroke="#0f172a" strokeWidth={1} />
            <text x={px(r.object.massSolarMasses) + l.dx} y={py(r.densityKgPerM3) + l.dy} fill={REAL} fontSize={10} fontWeight="bold" textAnchor={l.anchor}>{r.object.label.replace(/ \(.*\)/, '')}</text>
          </g>
        )
      })}
      <line x1={px(trial.massSolarMasses)} y1={W.top} x2={px(trial.massSolarMasses)} y2={W.bottom} stroke={TRIAL} strokeDasharray="2 4" strokeWidth={1.5} />
      <circle cx={px(trial.massSolarMasses)} cy={py(trial.densityKgPerM3)} r={6} fill="none" stroke={TRIAL} strokeWidth={2.5} />
      <text x={px(trial.massSolarMasses) + (px(trial.massSolarMasses) > 560 ? -9 : 9)} y={W.bottom - 8} fill={TRIAL} fontSize={10} fontWeight="bold" textAnchor={px(trial.massSolarMasses) > 560 ? 'end' : 'start'}>your trial {KIND_LABEL[kind]}</text>
      <circle cx={W.left} cy={387} r={4} fill={REAL} />
      <text x={W.left + 10} y={391} fill={text} fontSize={11}>real or page object, calculated</text>
      <circle cx={W.left + 250} cy={387} r={5} fill="none" stroke={TRIAL} strokeWidth={2} />
      <text x={W.left + 260} y={391} fill={text} fontSize={11}>your trial value</text>
    </svg>
  )
}

function DensitySection() {
  const rows = densityRows()
  const checks = nasaChecks()
  const get = (id: string) => rows.find((r) => r.object.id === id)!
  const [kind, setKind] = useState<DeadCoreKind>('neutron-star')
  const [massExp, setMassExp] = useState<number>(DENSITY_RANGES['neutron-star'].startExponent)
  const trial = trialDensity(kind, massExp)
  const choose = (k: DeadCoreKind) => {
    setKind(k)
    setMassExp(DENSITY_RANGES[k].startExponent)
  }
  const range = DENSITY_RANGES[kind]
  const psr = get('psr-j0437')
  const bh10 = get('bh-10')
  const m87 = get('m87')
  const sirius = get('sirius-b')
  return (
    <>
      <p style={paragraph}>
        You found how big each dead core is. Now ask how tightly it is squeezed: the average density, which is the mass divided by the volume. (A daily-life comparison: a suitcase packed with pillows against the same suitcase packed with bricks. Same size, very different weight, and the more you pack into it, the heavier it gets.) The chart compares a white dwarf, a neutron star and the
        inside of a black hole’s horizon, all with this page’s sizes.
      </p>
      <DensityChart kind={kind} massExponent={massExp} />
      <div style={{ ...note, color: 'inherit', fontSize: '0.875rem' }}>
        <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>How to read this picture.</strong></p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          <li><strong>Across the bottom</strong> is mass in Suns, from about a quarter of a Sun to ten billion. <strong>Up the side</strong> is the average density in kilograms per cubic meter. Both scales are stretched so that each line is ten times the last, so a rise of three lines is a thousand times denser.</li>
          <li><strong>The blue line</strong> is a white dwarf (the radius formula of Part 3), <strong>the yellow line</strong> a neutron star (12 km across the whole mass range, as in Black Holes 1) and <strong>the violet line</strong> a black hole, using its horizon radius (Black Holes 1) as the radius.</li>
          <li><strong>The dashed white line</strong> is water, 1,000 kg per cubic meter. <strong>The teal dots</strong> are real objects and the page’s three black holes: the Sun, Sirius B, two measured neutron stars, and the horizons of a 10-Sun black hole, Sagittarius A* and M87*.</li>
          <li><strong>The pink ring and dotted line</strong> follow the buttons and the slider below.</li>
        </ul>
        <p style={{ margin: '0.75rem 0 0.25rem' }}>
          <strong>A worked moment.</strong> The neutron star PSR J0437−4715 has {fmt(psr.object.massSolarMasses, 2)} Suns in a radius of {fmt(psr.object.radiusKm, 2)} km (NICER). A Sun’s mass is {sciText(SOLAR_MASS_KG)} kg, so its mass is {sciText(psr.object.massSolarMasses * SOLAR_MASS_KG)} kg. Its volume, 4/3 × π × radius³, is {sciText((4 / 3) * Math.PI * (psr.object.radiusKm * 1000) ** 3)} cubic meters.
          Mass ÷ volume gives about {sciText(psr.densityKgPerM3)} kg per cubic meter. A sugar cube, 1 cubic centimeter or a millionth of a cubic meter, would weigh about {sciText(psr.sugarCubeKg)} kg.
        </p>
        <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>What to look for.</strong></p>
        <LookForList
          items={[
            { look: 'The neutron star dots, far above the white dwarf line.', means: `A neutron star such as PSR J0437−4715 is about ${sciText(psr.densityKgPerM3)} kg per cubic meter, Sirius B (a white dwarf) about ${sciText(sirius.densityKgPerM3)}, and the Sun ${fmt(sunMeanDensityKgPerM3())} (NASA: ${fmt(SUN_MEAN_DENSITY_NASA_KG_PER_M3)}).`, matters: `A neutron star is about ${sciText(psr.densityKgPerM3 / sirius.densityKgPerM3)} times as dense as a white dwarf. That is why it can hold up a heavier core: the neutrons are pressed together far more tightly.` },
            { look: 'The violet line, falling to the right.', means: `On this naive measure a 10-Sun black hole averages about ${sciText(bh10.densityKgPerM3)} kg per cubic meter, less than the neutron star. Sagittarius A* averages ${sciText(get('sgr-a-star').densityKgPerM3)} and M87* only ${sciText(m87.densityKgPerM3)}, less than water.`, matters: 'A black hole is not defined by being denser than everything else: it is defined by its horizon, and the horizon grows in step with the mass, so the volume grows faster than the mass. The biggest ones are thin on average.' },
            { look: 'The blue line, climbing steeply to the right.', means: `A white dwarf of 1.4 Suns is ${sciText(deadCoreDensityKgPerM3('white-dwarf', 1.4) / deadCoreDensityKgPerM3('white-dwarf', 0.6))} times denser than one of 0.6 Suns.`, matters: 'More mass squeezes the electrons into less room, so the radius falls (as in Part 3). The rise is the same fact as “a heavier white dwarf is smaller”, shown as a density.' },
          ]}
        />
      </div>
      <p style={note}>
        <strong>Where the real picture comes from.</strong> <em>Measured and published:</em> the Sun’s mass, radius and density (NASA’s Sun fact sheet), Sirius B’s mass and diameter, the two neutron stars’ masses and radii (NICER). <em>Calculated here:</em> every line and dot, from mass ÷ volume with this page’s sizes. <em>Imagined for the question:</em> a black hole’s “average density”, which spreads its mass over the volume inside the horizon and says nothing about what is inside, and the pink trial values. <em>Not claimed:</em> that matter inside a black hole is spread evenly or has any particular density.
      </p>

      <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: '1px dashed var(--border-color, #ccc)', borderRadius: '8px' }}>
        <p style={{ margin: '0 0 0.5rem', fontWeight: 'bold' }}>Try a dead core (trial values)</p>
        <div role="group" aria-label="Choose a kind of dead core" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
          {(['white-dwarf', 'neutron-star', 'black-hole'] as DeadCoreKind[]).map((k) => (
            <button key={k} type="button" onClick={() => choose(k)} aria-pressed={kind === k} className="toggle-button" style={{ padding: '0.35rem 0.8rem', fontWeight: kind === k ? 'bold' : 'normal', border: kind === k ? `2px solid ${TRIAL}` : '1px solid #888', borderRadius: '6px', background: 'transparent', color: 'inherit', cursor: 'pointer' }}>
              A {KIND_LABEL[k]}
            </button>
          ))}
        </div>
        <label style={{ display: 'block', marginBottom: '0.5rem' }}>
          Mass: <strong>{massText(trial.massSolarMasses)} Suns</strong>
          <input
            type="range"
            min={range.minExponent}
            max={range.maxExponent}
            step={0.01}
            value={massExp}
            onChange={(e) => setMassExp(Number(e.target.value))}
            aria-label={`Trial mass in Suns, from ${massText(range.minSolarMasses)} to ${massText(range.maxSolarMasses)}`}
            style={{ display: 'block', width: '100%', maxWidth: '520px' }}
          />
        </label>
        <p style={{ margin: '0 0 0.25rem' }}>
          Its radius is <strong>{kmText(trial.radiusKm)}</strong>. Its average density is <strong>{sciText(trial.densityKgPerM3)} kg per cubic meter</strong>, which is {trial.timesWater >= 1 ? `${sciText(trial.timesWater)} times` : `${sciText(trial.timesWater)} of`} water’s. A sugar cube of it would weigh <strong>{sciText(trial.sugarCubeKg)} kg</strong>.
        </p>
        <p style={{ ...note, margin: '0.25rem 0 0' }}>
          These are trial values for the thought experiment. A white dwarf is only possible up to 1.4 Suns here, a neutron star from 1 to 3, and a black hole from 3 upward. A black hole’s density is the naive one described above.
        </p>
      </div>

      <div style={{ overflowX: 'auto', maxWidth: '100%', marginTop: '1rem' }}>
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <caption style={{ textAlign: 'left', fontWeight: 'bold', padding: '0.25rem 0.6rem' }}>Seven objects: mass, size and average density</caption>
          <thead>
            <tr>
              <th style={cell}>Object</th>
              <th style={cell}>Mass and radius</th>
              <th style={cell}>Average density (kg per cubic meter)</th>
              <th style={cell}>A sugar cube would weigh</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.object.id}>
                <td style={cell}>{r.object.label}</td>
                <td style={cell}>{massText(r.object.massSolarMasses)} Suns, {kmText(r.object.radiusKm)}</td>
                <td style={cell}>{sciText(r.densityKgPerM3)}</td>
                <td style={cell}>{sciText(r.sugarCubeKg)} kg</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={note}>
        What this table tells us: <strong>what it is</strong>, the average density of seven objects from this page’s own sizes. <strong>What it means</strong>: from the Sun to a neutron star the density rises by about {sciText(psr.densityKgPerM3 / get('sun').densityKgPerM3)} times, and a sugar cube of PSR J0437−4715 would weigh about {sciText(psr.sugarCubeKg)} kg. <strong>Why it matters</strong>: it shows what “crushed” means in numbers, and that a black hole’s size, not its squeeze, is what makes it a black hole.
        As a check against NASA’s own numbers: NASA says an Earth-sized white dwarf of half the Sun’s mass has a density of 1 × 10⁹; this page’s formula gives {sciText(checks.whiteDwarfDensity)}. NASA says a sugar cube of neutron-star material weighs about 10¹² kg for a Sun’s mass in about 20 km across; this page’s arithmetic gives {sciText(checks.neutronStarCubeKg)} kg, about {fmt(checks.neutronStarCubeRatio, 1)} of it: the same order, and NASA says “about”.
      </p>
    </>
  )
}

// ---- Section 3: the Crab Nebula ----
function CrabPicture() {
  const small = 12
  const earthSized = 6371
  return (
    <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
      <img
        src={`${BASE}images/black-holes/crab-hubble-heic0515a.jpg`}
        alt="A tangled shell of glowing red, orange, green and blue gas, with a pale blue haze in the middle, on a black background dotted with stars."
        width={1280}
        height={1280}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', width: '520px', height: 'auto', borderRadius: '6px' }}
      />
      <figcaption style={captionStyle}>
        <strong>What a star’s death leaves behind: the Crab Nebula.</strong> ESA/Hubble’s release says the Crab is “a six-light-year-wide expanding remnant of a star’s supernova explosion” that astronomers “witnessed ... nearly 1,000 years ago in 1054”, and that “the rapidly spinning neutron star embedded in the centre of the nebula” appears “to pulse 30 times a second”. It calls a neutron star “the crushed ultra-dense core of the exploded star”.
        <br />
        <em>Credit: NASA, ESA and Allison Loll/Jeff Hester (Arizona State University). Acknowledgement: Davide De Martin (ESA/Hubble). ESA/Hubble releases its images under the Creative Commons Attribution 4.0 International licence, with the full credit shown. The same picture is used on Black Holes 1; we use it at the same size, otherwise unaltered.</em>
        <br />
        <strong>How to read this picture.</strong> <strong>The tangled shell</strong> is gas thrown out by the explosion. In ESA/Hubble’s colours, <strong>blue</strong> is neutral oxygen, <strong>green</strong> singly ionised sulphur and <strong>red</strong> doubly ionised oxygen. <strong>The pale blue haze in the middle</strong> glows because of the neutron star at the very centre, which is “only barely visible” in the picture. The picture does not show the neutron star’s size: it is far too small to resolve.
        <br />
        <strong>A worked moment.</strong> The neutron star pulses 30 times a second, so it turns once every {fmt(1000 / CRAB_PULSES_PER_SECOND, 1)} thousandths of a second. No page we read gives its size, so try this page’s two: a neutron star 12 km in radius has an equator moving at 2 × π × 12 km × 30 = {fmt(equatorSpeedKmPerS(small, CRAB_PULSES_PER_SECOND))} km every second, {fmt(equatorSpeedOverLight(small, CRAB_PULSES_PER_SECOND) * 100, 2)}% of the speed of light. An Earth-sized white dwarf ({fmt(earthSized)} km radius) turning 30 times a second would need an equator moving at {fmt(equatorSpeedKmPerS(earthSized, CRAB_PULSES_PER_SECOND))} km every second, {fmt(equatorSpeedOverLight(earthSized, CRAB_PULSES_PER_SECOND), 1)} times the speed of light, which nothing can do.
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> the middle of the nebula. <strong>What it means:</strong> the glow there is powered by something tiny and fast: ESA/Hubble calls the neutron star “the dynamo powering the nebula’s eerie interior bluish glow”. <strong>Why it matters:</strong> this is a dead core that held up and did not become a black hole.
        <br />
        &bull; <strong>Look at</strong> the size of the shell compared with the unseen core. <strong>What it means:</strong> the shell is six light-years wide; the core is a few kilometers to a few tens of kilometers. <strong>Why it matters:</strong> a star’s explosion spreads most of its matter far out, and only a small core is left to be squeezed.
        <br />
        &bull; <strong>Look at</strong> the 30 pulses a second. <strong>What it means:</strong> nothing as big as a white dwarf could spin that fast without flying apart, by the arithmetic above. <strong>Why it matters:</strong> it is a clue, from the spin alone, that the core is far smaller than a white dwarf: a neutron star.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured and published:</em> the explosion’s date, the shell’s size, the pulse rate, the colours’ meaning (ESA/Hubble heic0515; NASA’s Hubble Messier 1 page). <em>Calculated here:</em> the equator speeds, with this page’s two sizes. <em>Not claimed:</em> the Crab pulsar’s own size or mass, which no page read gives.
      </figcaption>
    </figure>
  )
}

const LINKS = [
  { href: 'https://esahubble.org/news/heic0515/', label: 'ESA/Hubble: “Most detailed image of the Crab Nebula” (1 December 2005)', what: 'the release for the Crab picture: the 1054 explosion, the neutron star that pulses 30 times a second, and what the colours mean.' },
  { href: 'https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-1/', label: 'NASA: Hubble’s page on Messier 1, the Crab Nebula', what: 'a plain page on the supernova of 1054 and its neutron star, which “appear[s] to pulse 30 times per second”.' },
  { href: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html', label: 'NASA: Sun fact sheet', what: 'the Sun’s mass, radius and mean density (1408 kg per cubic meter) used for the comparison.' },
]

function Timeline() {
  const items: { when: string; what: string; src: string }[] = [
    { when: '1054', what: 'Astronomers in Japan and China record the supernova that left the Crab Nebula.', src: 'ESA/Hubble heic0515' },
    { when: '1939', what: 'Oppenheimer and Volkoff find that for a gas of free neutrons there are no stable solutions above a certain mass (the tutor’s point 9).', src: 'Physical Review (this page’s links)' },
    { when: '1 Dec 2005', what: 'ESA/Hubble shows the most detailed picture of the Crab Nebula.', src: 'ESA/Hubble heic0515' },
    { when: '13 Dec 2005', what: 'ESA/Hubble reports the size of the white dwarf Sirius B.', src: 'ESA/Hubble heic0516' },
    { when: '25 May 2017', what: 'NASA’s page on N6946-BH1, a star that may have collapsed to a black hole without a supernova.', src: 'NASA' },
    { when: '2022', what: 'PSR J0952−0607, at 2.35 ± 0.17 Suns, is reported as a record-heavy neutron star.', src: 'Romani et al.' },
    { when: '16 Apr 2024', what: 'ESO announces Gaia BH3, 33 Suns.', src: 'ESO eso2408' },
    { when: '4 Dec 2025', what: 'A refit of PSR J0952−0607 gives 2.35 ± 0.11 Suns.', src: 'arXiv 2512.05099' },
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

export function BlackHoleFormationFieldGuide() {
  const rows = densityRows()
  const checks = nasaChecks()
  const get = (id: string) => rows.find((r) => r.object.id === id)!
  const psr = get('psr-j0437')
  return (
    <div style={{ marginTop: '2rem', padding: '1.25rem', border: `2px solid ${GUIDE}`, borderRadius: '10px', backgroundColor: 'rgba(124, 58, 237, 0.04)' }} data-testid="black-hole-formation-field-guide">
      <h3 style={{ marginTop: 0, color: GUIDE }}>The How a Black Hole Forms field guide</h3>
      <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
        You found what holds up a dead star’s core, and where the holding stops. This guide asks how tightly each kind of dead core is squeezed, what the Crab Nebula’s neutron star shows, and where the sources and this page’s numbers differ.
        It sorts popular ideas into myth, fact and open question. Seven short sections, with a chart of its own, a slider, a table and a picture. Every item is marked as a measurement, a calculation made on this page, or something still open.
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
              <td style={cell}>“A black hole is the densest thing there is.”</td>
              <td style={cell}><strong>Myth, on average</strong></td>
              <td style={cell}>NASA calls a neutron star “the most dense object known”. On this page’s sizes a neutron star averages about {sciText(psr.densityKgPerM3)} kg per cubic meter, a 10-Sun black hole about {sciText(get('bh-10').densityKgPerM3)}, and M87* only {sciText(get('m87').densityKgPerM3)}, less than water (naively, mass over the volume inside the horizon).</td>
            </tr>
            <tr>
              <td style={cell}>“A neutron star is a star squeezed small.”</td>
              <td style={cell}><strong>Fact, roughly</strong></td>
              <td style={cell}>NASA: “an object with the mass of a sun squished down to the size of a city”, about 20 kilometers across. NICER measures radii of 11.4 to 12.5 km for two of them (the page’s check-up).</td>
            </tr>
            <tr>
              <td style={cell}>“Any dead core above 1.4 Suns becomes a black hole.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>1.4 Suns is where electrons stop being enough for a white dwarf; neutrons can hold a core up to somewhere between about 2 and 3 Suns (the tutor’s points 5 and 9).</td>
            </tr>
            <tr>
              <td style={cell}>“The upper limit of a neutron star is known exactly.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>The heaviest measured neutron star so far is PSR J0952−0607 at 2.35 ± 0.11 Suns (December 2025). Two studies of a merger put the maximum near 2.16 to 2.17. The range between about 2 and 3 is still open.</td>
            </tr>
            <tr>
              <td style={cell}>“Every massive star explodes in a supernova.”</td>
              <td style={cell}><strong>Still a mystery</strong></td>
              <td style={cell}>NASA’s page on N6946-BH1 and a 2024 candidate in the Andromeda Galaxy suggest some may collapse without one. The Andromeda candidate is in dispute (the page’s real-stars block). No official release settles it.</td>
            </tr>
            <tr>
              <td style={cell}>“Nobody knows what is inside a black hole, so its density is infinite.”</td>
              <td style={cell}><strong>Still a mystery</strong></td>
              <td style={cell}>NASA says “there is much we don’t know about black holes, like what matter looks like inside their event horizons”. The densities in this guide are not claims about the inside.</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={2} title="How tightly is each kind of dead core squeezed?">
        <Label kind="page-numbers" />
        <DensitySection />
      </Section>

      <Section n={3} title="What a star’s death leaves behind: the Crab Nebula">
        <Label kind="measured" />
        <p style={paragraph}>
          The Crab Nebula is the remains of a star that was seen to explode in 1054. At its centre is a neutron star. Its spin gives a clue to how small it must be.
        </p>
        <CrabPicture />
      </Section>

      <Section n={4} title="A timeline">
        <Label kind="measured" />
        <Timeline />
        <p style={note}>Only dates that appear on a page we read or in this page’s own text.</p>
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
            <tr><td style={cell}>A neutron star is far denser than a white dwarf, about {sciText(psr.densityKgPerM3 / get('sirius-b').densityKgPerM3)} times</td><td style={cell}>This page’s sizes, which NICER and ESA/Hubble measurements support</td><td style={cell}><strong>Measured sizes, our arithmetic</strong></td></tr>
            <tr><td style={cell}>A neutron star’s sugar cube weighs about {sciText(psr.sugarCubeKg)} kg</td><td style={cell}>Our calculation; NASA says “about 1 trillion kilograms” for a rounder, larger star ({fmt(checks.neutronStarCubeRatio, 1)} of it here)</td><td style={cell}><strong>Same order of size</strong></td></tr>
            <tr><td style={cell}>A 30-pulses-a-second pulsar cannot be an Earth-sized white dwarf</td><td style={cell}>The pulse rate (ESA/Hubble, NASA) and plain geometry: an equator moving {fmt(equatorSpeedOverLight(6371, CRAB_PULSES_PER_SECOND), 1)} times the speed of light</td><td style={cell}><strong>Our reasoning</strong>, from published numbers</td></tr>
            <tr><td style={cell}>Heavy enough dead cores become black holes</td><td style={cell}>Detections of black holes of stellar mass (the page’s real-stars block); the limits are results given, not derived, on this page</td><td style={cell}><strong>Observed; the exact limit is open</strong></td></tr>
          </tbody>
        </table>
      </Section>

      <Section n={6} title="Where the sources differ, and what this guide does not tell you">
        <Label kind="debated" />
        <ul style={{ margin: 0, paddingLeft: '1.25rem', lineHeight: 1.6 }}>
          <li><strong>NASA’s round numbers.</strong> NASA Imagine says a neutron star is about 20 km across with the mass of a Sun and a sugar cube of it “about 1 trillion kilograms”; this page’s 12 km radius (NICER’s measurements are 11.4 to 12.5 km) and mass-over-volume arithmetic give {sciText(psr.sugarCubeKg)} kg for PSR J0437−4715, and {sciText(checks.neutronStarCubeKg)} kg for NASA’s own numbers. These agree in size, not in digits. The Imagine pages carry a banner that NASA is not updating the site, and their text dates from 2017 and 2021.</li>
          <li><strong>The Sun’s mass and density.</strong> Our mass-over-volume for the Sun is {fmt(sunMeanDensityKgPerM3())} kg per cubic meter; NASA’s fact sheet prints {fmt(SUN_MEAN_DENSITY_NASA_KG_PER_M3)}. NASA’s Earth sheet prints 5513 for Earth’s density and its Sun sheet prints 5514; the Imagine page says 5.4 × 10³.</li>
          <li><strong>The white dwarf limit.</strong> NASA and Chandra say about 1.4 Suns; this page uses 1.44 (the tutor’s point 9).</li>
          <li><strong>A black hole’s “density”.</strong> This guide divides a black hole’s mass by the volume inside its horizon. That is a naive measure: it assumes the inside is an ordinary ball, which no page read says. Other ways to measure “size” give other answers.</li>
          <li><strong>The Crab pulsar’s size.</strong> No page read gives it, so section 3 tries this page’s two sizes and shows only that a white dwarf’s would be impossible.</li>
          <li><strong>Not covered:</strong> how the supernova happens, whether every dead core of a massive star ends as one of these three, what is inside a horizon. Not read: Chandrasekhar’s and Oppenheimer and Volkoff’s papers, the full text of the NICER papers.</li>
        </ul>
      </Section>

      <Section n={7} title="Going further">
        <p style={paragraph}>Three new pages, each opening in a new tab. (The pages already listed above are not repeated.)</p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          {LINKS.map((link) => (
            <li key={link.href}>
              <ExternalLink href={link.href}>{link.label}</ExternalLink>: {link.what}
            </li>
          ))}
        </ul>
      </Section>

      <p style={{ ...note, marginTop: '1.5rem' }}>
        <strong>Source note.</strong> Read on 18 December 2026 as raw text through helpers: NASA Imagine the Universe’s “Neutron Stars” and “White Dwarfs” pages; NASA’s Sun fact sheet (last updated 9 May 2024) and Earth fact sheet (15 November 2024); ESA/Hubble’s heic0515 release and copyright page; NASA’s Hubble Messier 1 page (updated 24 April 2025). Read earlier (1 December 2026) and kept: the sources of the page’s real-stars block and the tutor’s point 9.
        Not read: the full text of any paper; no page read gives the Crab pulsar’s size or mass. The densities, the sugar-cube weights and the equator speeds are this page’s own calculations; the mass of a Sun in kilograms is NASA’s Sun fact sheet’s.
      </p>
    </div>
  )
}
