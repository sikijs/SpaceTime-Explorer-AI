import { useState } from 'react'
import type { ReactNode } from 'react'
import {
  CMB_WAVELENGTH_ESA_METERS,
  EARTH_MASS_KG,
  GLOW_SLIDER,
  METERS_PER_LIGHT_YEAR,
  MAX_MASS_KG,
  MIN_MASS_KG,
  SUN_MASS_KG,
  glowRows,
  greenGlowMassKg,
  hawkingPowerWatts,
  hawkingTemperatureKelvin,
  horizonDiameterMillimetersOfEarthMass,
  thermalWavelengthInHorizonRadii,
  thermalWavelengthMeters,
  trialGlow,
} from '../physics/hawkingRadiationExperiment'
import type { GlowBand } from '../physics/hawkingRadiationExperiment'
import { ExternalLink } from './TidalEffectExperiment'
import { LookForList } from './WideBinariesExperiment'

// Black Holes, Experiment 10: "The Hawking Radiation field guide" (Step 10, 18 December 2026), shown after the tutor's explanation so that it gives away
// nothing before the learner has guessed (CLAUDE.md §12). Draft wording: docs/audit/black-holes-and-strong-gravity/10-fieldguide-draft-wording.md
// (owner's standing "approve all defaults", 15 December 2026). Every number comes from the physics module (CLAUDE.md §9). Hawking radiation has never been
// observed from a real black hole; every figure here is a calculation from the page's formulas, and the guide says so.

const BASE = import.meta.env.BASE_URL
const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const note = { fontSize: '0.8125rem', margin: '0.5rem 0 0', color: 'var(--text-muted)' } as const
const cell = { padding: '0.35rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const, verticalAlign: 'top' as const }
const captionStyle = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' } as const
const fmt = (n: number, digits = 0) => n.toLocaleString('en-US', { maximumFractionDigits: digits, minimumFractionDigits: digits })
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹'
const superscript = (n: number) => `${n < 0 ? '⁻' : ''}${String(Math.abs(n)).split('').map((d) => SUP[Number(d)]).join('')}`
// A big or small number as a power of ten: 3.6e8 -> "3.6 × 10⁸", 0.44 -> "0.44", 1408 -> "1,408".
export function sciText(x: number): string {
  if (x >= 0.01 && x < 1e5) return x >= 100 ? fmt(Math.round(x)) : String(Number(x.toPrecision(2)))
  const exponent = Math.floor(Math.log10(x))
  const mantissa = Number((x / 10 ** exponent).toPrecision(2))
  return `${mantissa} × 10${superscript(exponent)}`
}
// A length in meters in the unit that reads best: "1.2 × 10⁻¹⁴ m", "550 nm", "2.5 mm", "2,300 km", "0.16 light-years".
export function lengthText(m: number): string {
  if (m >= METERS_PER_LIGHT_YEAR * 0.01) return `${String(Number((m / METERS_PER_LIGHT_YEAR).toPrecision(2)))} light-years`
  if (m >= 1e6) return `${fmt(Math.round(m / 1000))} km`
  if (m >= 1) return `${String(Number(m.toPrecision(3)))} m`
  if (m >= 1e-3) return `${String(Number((m * 1000).toPrecision(2)))} mm`
  if (m >= 1e-6) return `${String(Number((m * 1e6).toPrecision(2)))} µm`
  if (m >= 1e-9) return `${String(Number((m * 1e9).toPrecision(2)))} nm`
  return `${sciText(m)} m`
}
export function massKgText(kg: number): string {
  if (kg >= SUN_MASS_KG * 0.99) return `${String(Number((kg / SUN_MASS_KG).toPrecision(3)).toLocaleString('en-US'))} Suns`
  return `${sciText(kg)} kg`
}
export function bandText(band: GlowBand): string {
  switch (band) {
    case 'gamma-ray':
      return 'gamma rays (shorter than X-rays)'
    case 'x-ray':
      return 'X-rays'
    case 'between-x-ray-and-ultraviolet':
      return 'between X-rays and ultraviolet'
    case 'ultraviolet':
      return 'ultraviolet'
    case 'visible':
      return 'visible light'
    case 'infrared':
      return 'infrared'
    case 'microwave':
      return 'microwaves'
    case 'radio':
      return 'radio waves'
  }
}

const LINE = '#a78bfa'
const REAL = '#2dd4bf'
const TRIAL = '#f472b6'
const CMB = '#fbbf24'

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

// ---- Section 2: our own picture, "What would a black hole's glow look like?" ----
const W = { left: 70, right: 650, top: 60, bottom: 330, minMassExp: 11, maxMassExp: 41, minLenExp: -16, maxLenExp: 17 }
const px = (massKg: number) => W.left + ((Math.log10(massKg) - W.minMassExp) / (W.maxMassExp - W.minMassExp)) * (W.right - W.left)
const py = (meters: number) => W.bottom - ((Math.log10(meters) - W.minLenExp) / (W.maxLenExp - W.minLenExp)) * (W.bottom - W.top)

// The kinds of light as bands of wavelength, in meters (NASA's visible 380 to 700 nm and X-rays 0.03 to 3 nm; the other edges are this page's conventions).
const BANDS: { label: string; fromM: number; toM: number; color: string }[] = [
  { label: 'gamma rays', fromM: 1e-17, toM: 3e-11, color: '#f87171' },
  { label: 'X-rays', fromM: 3e-11, toM: 3e-9, color: '#2dd4bf' },
  { label: 'ultraviolet', fromM: 1e-8, toM: 380e-9, color: '#a78bfa' },
  { label: 'visible', fromM: 380e-9, toM: 700e-9, color: '#fbbf24' },
  { label: 'infrared', fromM: 700e-9, toM: 1e-3, color: '#fb923c' },
  { label: 'microwaves', fromM: 1e-3, toM: 1, color: '#60a5fa' },
  { label: 'radio waves', fromM: 1, toM: 1e17, color: '#94a3b8' },
]

function bandLabelYs(): number[] {
  // Spread the labels so that they do not sit on top of each other (at least 11 pixels apart), working from the top down.
  const centers = BANDS.map((b) => py(Math.sqrt(Math.max(b.fromM, 1e-16) * Math.min(b.toM, 1e17))))
  const order = centers.map((c, i) => ({ c, i })).sort((a, b) => a.c - b.c)
  const out = new Array<number>(BANDS.length)
  let last = -100
  for (const { c, i } of order) {
    const y = Math.max(c, last + 11)
    out[i] = y
    last = y
  }
  return out
}

function GlowChart({ massExponent }: { massExponent: number }) {
  const text = '#e5e7eb'
  const muted = '#9ca3af'
  const rows = glowRows()
  const trial = trialGlow(massExponent)
  const xTicks = [12, 18, 24, 30, 36, 41]
  const yTicks = [-15, -12, -9, -6, -3, 0, 3, 6, 9, 12, 15]
  const labelYs = bandLabelYs()
  const line = `${px(MIN_MASS_KG)},${py(thermalWavelengthMeters(MIN_MASS_KG))} ${px(MAX_MASS_KG)},${py(thermalWavelengthMeters(MAX_MASS_KG))}`
  const alt = `A chart on logarithmic scales. Across the bottom: the mass of a black hole in kilograms, from a hundred billion to 10 to the 41. Up the side: the wavelength of its glow in meters, from 10 to the minus 16 to 10 to the 17. One straight violet line rises from the lower left to the upper right: the heavier the black hole, the longer the wavelength of its glow, always about ${fmt(thermalWavelengthInHorizonRadii(1e12))} times its horizon radius. Shaded bands mark gamma rays, X-rays, ultraviolet, visible light, infrared, microwaves and radio waves. Marks on the line: ${rows.map((r) => `${r.preset.label}, ${lengthText(r.wavelengthMeters)}, ${bandText(r.band)}`).join('; ')}. A dashed amber line marks about 1 millimeter, the wavelength of the cosmic microwave background's photons.`
  return (
    <svg viewBox="0 0 800 410" style={{ width: '100%', maxWidth: '800px', display: 'block', background: '#0f172a', borderRadius: '8px' }} role="img" aria-label={alt}>
      <text x={16} y={24} fill={text} fontSize={14} fontWeight="bold">What would a black hole’s glow look like?</text>
      <text x={16} y={42} fill={muted} fontSize={11}>Calculated here: the wavelength whose photon carries the energy k × T. Each line is ten times the last.</text>
      {BANDS.map((b) => {
        const top = py(Math.min(b.toM, 1e17))
        const bottom = py(Math.max(b.fromM, 1e-16))
        return <rect key={b.label} x={W.left} y={top} width={W.right - W.left} height={Math.max(2, bottom - top)} fill={b.color} opacity={0.14} />
      })}
      {BANDS.map((b, i) => (
        <text key={b.label} x={W.right + 8} y={labelYs[i] + 3} fill={b.color} fontSize={9} fontWeight="bold">{b.label}</text>
      ))}
      {xTicks.map((e) => (
        <g key={e}>
          <line x1={px(10 ** e)} y1={W.top} x2={px(10 ** e)} y2={W.bottom} stroke="#1e293b" />
          <text x={px(10 ** e)} y={W.bottom + 15} fill={muted} fontSize={10} textAnchor="middle">10{superscript(e)}</text>
        </g>
      ))}
      {yTicks.map((e) => (
        <g key={e}>
          <line x1={W.left} y1={py(10 ** e)} x2={W.right} y2={py(10 ** e)} stroke="#1e293b" />
          <text x={W.left - 6} y={py(10 ** e) + 3} fill={muted} fontSize={10} textAnchor="end">{e === 0 ? '1' : `10${superscript(e)}`}</text>
        </g>
      ))}
      <text x={(W.left + W.right) / 2} y={W.bottom + 34} fill={muted} fontSize={11} textAnchor="middle">mass of the black hole, in kilograms</text>
      <text x={14} y={(W.top + W.bottom) / 2} fill={muted} fontSize={11} textAnchor="middle" transform={`rotate(-90 14 ${(W.top + W.bottom) / 2})`}>wavelength of its glow, in meters</text>
      <line x1={W.left} y1={py(CMB_WAVELENGTH_ESA_METERS)} x2={W.right} y2={py(CMB_WAVELENGTH_ESA_METERS)} stroke={CMB} strokeDasharray="6 4" />
      <text x={W.right - 4} y={py(CMB_WAVELENGTH_ESA_METERS) + 12} fill={CMB} fontSize={10} textAnchor="end">background’s photons: about 1 mm (ESA)</text>
      <polyline points={line} fill="none" stroke={LINE} strokeWidth={2.5} />
      {rows.map((r) => {
        const below = r.preset.id === 'mountain' || r.preset.id === 'balance' || r.preset.id === 'ten-suns'
        return (
          <g key={r.preset.id}>
            <circle cx={px(r.preset.massKg)} cy={py(r.wavelengthMeters)} r={5} fill={REAL} stroke="#0f172a" strokeWidth={1} />
            <text x={px(r.preset.massKg) + (below ? 9 : -9)} y={py(r.wavelengthMeters) + (below ? 15 : -8)} fill={REAL} fontSize={10} fontWeight="bold" textAnchor={below ? 'start' : 'end'}>{r.preset.label.replace('A mountain-sized black hole', 'mountain-sized').replace('The balance mass', 'balance mass')}</text>
          </g>
        )
      })}
      <line x1={px(trial.massKg)} y1={W.top} x2={px(trial.massKg)} y2={W.bottom} stroke={TRIAL} strokeDasharray="2 4" strokeWidth={1.5} />
      <circle cx={px(trial.massKg)} cy={py(trial.wavelengthMeters)} r={6} fill="none" stroke={TRIAL} strokeWidth={2.5} />
      <text x={px(trial.massKg) + (px(trial.massKg) > 520 ? -9 : 9)} y={W.top + 10} fill={TRIAL} fontSize={10} fontWeight="bold" textAnchor={px(trial.massKg) > 520 ? 'end' : 'start'}>your trial black hole</text>
      <circle cx={W.left} cy={387} r={4} fill={REAL} />
      <text x={W.left + 10} y={391} fill={text} fontSize={11}>the page’s black holes, calculated</text>
      <circle cx={W.left + 250} cy={387} r={5} fill="none" stroke={TRIAL} strokeWidth={2} />
      <text x={W.left + 260} y={391} fill={text} fontSize={11}>your trial value</text>
    </svg>
  )
}

function GlowSection() {
  const rows = glowRows()
  const [massExp, setMassExp] = useState<number>(GLOW_SLIDER.startExponent)
  const trial = trialGlow(massExp)
  const mountain = rows[0]
  const sun = rows[2]
  const ten = rows[3]
  const m87 = rows[5]
  const green = greenGlowMassKg()
  const ratio = thermalWavelengthInHorizonRadii(1e12)
  return (
    <>
      <p style={paragraph}>
        You found that a small black hole is hotter than a big one. A hot thing glows with shorter waves: a hot stove glows red, a hotter flame glows blue-white. So how short would a black hole’s glow be, and in which part of the spectrum? The chart turns your page’s temperature into a wavelength scale and
        shows a surprise: whatever the mass, that wavelength is the same number of horizon radii. (A daily-life comparison: a drum and a bell. A big drum thumps at a low pitch and a small bell rings high; the size of the thing sets the length of the sound waves it makes.)
      </p>
      <GlowChart massExponent={massExp} />
      <div style={{ ...note, color: 'inherit', fontSize: '0.875rem' }}>
        <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>How to read this picture.</strong></p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          <li><strong>Across the bottom</strong> is a black hole’s mass in kilograms, from a hundred billion (10¹¹) to 10⁴¹, the same range as the graph of the page. <strong>Up the side</strong> is the wavelength of its glow in meters, from 10⁻¹⁶ (far smaller than an atom) to 10¹⁷. Each line on both scales is ten times the last.</li>
          <li><strong>The violet line</strong> is the wavelength whose photons carry the energy k × T, where T is this page’s Hawking temperature. It is a rough scale for where the glow lies, not the exact peak of a spectrum. It is a straight line: {fmt(ratio, 0)} horizon radii at every mass.</li>
          <li><strong>The shaded bands</strong> are kinds of light: gamma rays, X-rays (NASA’s 0.03 to 3 nanometers), ultraviolet, visible light (NASA’s 380 to 700 nanometers), infrared, microwaves and radio waves. A wavelength in a band means that kind of light.</li>
          <li><strong>The dashed amber line</strong> is about 1 millimeter, the wavelength ESA gives for the photons of the cosmic microwave background (the 2.725 K glow of space itself). <strong>The teal dots</strong> are this page’s six black holes. <strong>The pink ring and dotted line</strong> follow the slider below.</li>
        </ul>
        <p style={{ margin: '0.75rem 0 0.25rem' }}>
          <strong>A worked moment.</strong> A 10-Sun black hole has a horizon radius of about {lengthText(ten.horizonRadiusMeters)}. The glow’s wavelength is {fmt(ratio, 0)} times that, about {lengthText(ten.wavelengthMeters)}: radio waves far too long to be anything but very cold. A black hole of 10¹² kg has a horizon radius of {sciText(mountain.horizonRadiusMeters)} m and a glow of {sciText(mountain.wavelengthMeters)} m: gamma rays.
          Seen the other way round, only a black hole of about {sciText(green)} kg would glow green (550 nanometers).
        </p>
        <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>What to look for.</strong></p>
        <LookForList
          items={[
            { look: 'That the violet line is perfectly straight.', means: `Its wavelength is always about ${fmt(ratio, 0)} times the black hole’s own horizon radius, from a mountain-sized one to M87*.`, matters: 'A black hole’s glow is as long as a few dozen black holes laid end to end. It cannot be fine and bright like light from a small lamp: it is a long, soft wave, which is part of why such a glow is so hard to see.' },
            { look: 'Where the line crosses the amber dashed line.', means: `At a mass a little above the page’s balance mass, a black hole’s glow wavelength is close to that of the background’s photons. A 1-Sun black hole’s glow is ${lengthText(sun.wavelengthMeters)}, a thousand times longer than that.`, matters: 'This is the page’s balance, seen as a wavelength: black holes with longer waves than the background’s are colder than space, so they take in more than they give out.' },
            { look: 'How far apart the visible band and the page’s black holes are.', means: `Only a black hole of about ${sciText(green)} kg would glow green. M87*’s glow is ${lengthText(m87.wavelengthMeters)} across.`, matters: 'No black hole that astronomers know glows in any kind of light that a telescope could pick out of the sky. The glow, if it exists, is far weaker and colder than anything else around.' },
          ]}
        />
      </div>
      <p style={note}>
        <strong>Where the real picture comes from.</strong> <em>Measured and published:</em> the cosmic microwave background’s wavelength of roughly 1 millimeter (ESA’s Planck page), NASA’s ranges for visible light and X-rays. <em>Calculated here:</em> the violet line, every dot, the horizon radii and the green-glow mass, from this page’s temperature formula (given, not derived). <em>Imagined for the question:</em> the mountain-sized black hole (none has been found) and the pink trial values. <em>Not claimed:</em> that any black hole’s glow has been seen. Hawking radiation has never been observed from a real black hole.
      </p>

      <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: '1px dashed var(--border-color, #ccc)', borderRadius: '8px' }}>
        <p style={{ margin: '0 0 0.5rem', fontWeight: 'bold' }}>Try a black hole (trial values)</p>
        <label style={{ display: 'block', marginBottom: '0.5rem' }}>
          Mass: <strong>{massKgText(trial.massKg)}</strong>
          <input
            type="range"
            min={GLOW_SLIDER.minExponent}
            max={GLOW_SLIDER.maxExponent}
            step={GLOW_SLIDER.step}
            value={massExp}
            onChange={(e) => setMassExp(Number(e.target.value))}
            aria-label="Trial mass in kilograms, from a hundred billion to 10 to the 41; each step multiplies it by the same amount"
            style={{ display: 'block', width: '100%', maxWidth: '520px' }}
          />
        </label>
        <p style={{ margin: '0 0 0.25rem' }}>
          Its temperature is <strong>{sciText(trial.temperatureKelvin)} K</strong> and its horizon radius is <strong>{lengthText(trial.horizonRadiusMeters)}</strong>. The glow’s wavelength is about <strong>{lengthText(trial.wavelengthMeters)}</strong>: <strong>{bandText(trial.band)}</strong>.
          In today’s 2.725 K background it <strong>{trial.direction === 'loses' ? 'loses mass' : trial.direction === 'gains' ? 'gains mass' : 'stays in balance'}</strong>. Alone, in perfectly cold space, it would take about <strong>{sciText(trial.lifetimeYears)} years</strong> to evaporate, and it would radiate about <strong>{sciText(hawkingPowerWatts(trial.massKg))} watts</strong> while it did.
        </p>
        <p style={{ ...note, margin: '0.25rem 0 0' }}>
          These are trial values for the thought experiment. Nobody has seen Hawking radiation from a real black hole; the numbers come from this page’s simplest formulas, which leave out how a real black hole differs from a perfect glowing body.
        </p>
      </div>

      <div style={{ overflowX: 'auto', maxWidth: '100%', marginTop: '1rem' }}>
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <caption style={{ textAlign: 'left', fontWeight: 'bold', padding: '0.25rem 0.6rem' }}>Six black holes and what their glow would be</caption>
          <thead>
            <tr>
              <th style={cell}>Black hole</th>
              <th style={cell}>Temperature (K)</th>
              <th style={cell}>Glow wavelength, and the kind of light</th>
              <th style={cell}>Power radiated, alone (watts)</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.preset.id}>
                <td style={cell}>{r.preset.label}, {massKgText(r.preset.massKg)}</td>
                <td style={cell}>{sciText(r.temperatureKelvin)}</td>
                <td style={cell}>{lengthText(r.wavelengthMeters)}: {bandText(r.band)}</td>
                <td style={cell}>{sciText(hawkingPowerWatts(r.preset.massKg))}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={note}>
        What this table tells us: <strong>what it is</strong>, the glow of the page’s six black holes from its own formulas. <strong>What it means</strong>: the mountain-sized one would glow in gamma rays at about {sciText(hawkingPowerWatts(mountain.preset.massKg))} watts, and the heavy ones have a glow of long radio waves at a tiny power: {sciText(hawkingPowerWatts(sun.preset.massKg))} watts for 1 Sun. <strong>Why it matters</strong>: it shows why Hawking radiation could matter only for tiny black holes, and why for the black holes we know it cannot be seen. The power is the page’s simplest form (no greybody factors); it is the power that the lifetime formula is built from.
      </p>
    </>
  )
}

// ---- Section 3: NASA's artist's concept of primordial black holes ----
function PrimordialPicture() {
  return (
    <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
      <img
        src={`${BASE}images/black-holes/primordial-black-holes-artist-concept-nasa-goddard.jpg`}
        alt="A dark, softly blurred field scattered with many small glowing orange rings, each a tiny black hole with a bright disk of gas around a dark centre. Some are sharp and some are out of focus. A yellow glow brightens the upper right corner."
        width={1200}
        height={675}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', width: '760px', height: 'auto', borderRadius: '6px' }}
      />
      <figcaption style={captionStyle}>
        <strong>Small black holes, imagined.</strong> NASA’s caption: “This artist’s concept takes a fanciful approach to imagining small primordial black holes. In reality, such tiny black holes would have a difficult time forming the accretion disks that make them visible here.” NASA adds that one “weighing the mass of Earth would have an event horizon ... about as wide as a U.S. dime coin”.
        <br />
        <em>Credit: NASA’s Goddard Space Flight Center (Scientific Visualization Studio; visualizer Jeremy Schnittman, graphics Scott Wiessinger). NASA’s media guidelines say NASA content generally is not subject to copyright in the United States and may be used for educational purposes, with NASA acknowledged. We used a copy at 1,200 pixels wide (NASA lists a 1,920 by 1,080 original), otherwise unaltered.</em>
        <br />
        <strong>How to read this picture.</strong> <strong>Each small orange ring</strong> is an imagined tiny black hole: <strong>the dark centre</strong> is its horizon and <strong>the bright ring</strong> is a disk of hot gas that NASA says such tiny black holes could not really form. <strong>The blur</strong> shows that some are nearer and some farther away. <strong>The yellow glow</strong> at the upper right is only lighting. These black holes are “primordial”: the idea is that they could have formed very early in the universe, long before any star. None has been found. The picture is a fanciful drawing, and its sizes are not to scale.
        <br />
        <strong>A worked moment.</strong> NASA says an Earth-mass black hole’s horizon is about as wide as a dime. With this page’s formula, 2 × G × M ÷ c², and Earth’s mass of {sciText(EARTH_MASS_KG)} kg (NASA’s Earth fact sheet), the horizon is about {fmt(horizonDiameterMillimetersOfEarthMass(), 1)} millimeters across. Its glow would be {fmt(thermalWavelengthInHorizonRadii(EARTH_MASS_KG), 0)} times its radius, about {lengthText(thermalWavelengthMeters(EARTH_MASS_KG))}, and its temperature about {sciText(hawkingTemperatureKelvin(EARTH_MASS_KG))} K. That is colder than the 2.725 K background, so today it would take in more than it gives out.
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> how small each ring is compared with the space around it. <strong>What it means:</strong> these would be tiny: the Earth-mass one would be dime-sized. <strong>Why it matters:</strong> the black holes that could lose mass fast enough to show it are very much lighter again, and they are the ones that no search has found.
        <br />
        &bull; <strong>Look at</strong> the glowing rings. <strong>What it means:</strong> NASA says tiny black holes could not really form bright disks. <strong>Why it matters:</strong> a real search cannot rely on seeing a ring; it has to look for other signs, such as how gravity bends light. That is why Roman’s planned hunt looks for lensing.
        <br />
        &bull; <strong>Look at</strong> what the picture leaves out. <strong>What it means:</strong> it does not show any Hawking glow. <strong>Why it matters:</strong> nothing anyone has drawn or photographed shows it: it has never been observed from a real black hole.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Drawn by NASA’s visualizers:</em> everything you see. <em>Measured and published:</em> Earth’s mass (NASA’s fact sheet) and NASA’s description of the Earth-mass horizon. <em>Calculated here:</em> the horizon width and the glow. <em>Not claimed:</em> that such black holes exist.
      </figcaption>
    </figure>
  )
}

const LINKS = [
  { href: 'https://www.hawking.org.uk/in-words/lectures/into-a-black-hole', label: 'Stephen Hawking Estate: the lecture “Into a Black Hole” (2008)', what: 'Hawking’s own plain account: a mountain-mass black hole “would give off x-rays and gamma rays”, and “people have searched for mini black holes of this mass, but have so far, not found any”.' },
  { href: 'https://www.nasa.gov/missions/roman-space-telescope/how-nasas-roman-mission-will-hunt-for-primordial-black-holes/', label: 'NASA: “How NASA’s Roman Mission Will Hunt for Primordial Black Holes” (7 May 2024)', what: 'how a space telescope might look for the small black holes, and why Earth-mass ones could have survived.' },
  { href: 'https://science.nasa.gov/svs/primordial-black-holes/', label: 'NASA Scientific Visualization Studio: “Primordial Black Holes”', what: 'the page for the artist’s concept above, with its caption and credits.' },
  { href: 'https://science.nasa.gov/science-research/astrophysics/shedding-light-on-black-holes/', label: 'NASA: “Shedding Light on Black Holes”', what: 'a plain page that says the slow leak of what is now called Hawking radiation “would, over time, cause the black hole to simply evaporate”.' },
]

function Timeline() {
  const items: { when: string; what: string; src: string }[] = [
    { when: '1 Mar 1974', what: 'Hawking’s letter “Black hole explosions?” appears in Nature (volume 248, pages 30 to 31).', src: 'Nature' },
    { when: '1976', what: 'Don Page’s careful calculation of how a black hole evaporates (the tutor’s point 9).', src: 'Caltech thesis (this page’s links)' },
    { when: '2008', what: 'Hawking’s lecture “Into a Black Hole”: mini black holes of mountain mass searched for, “not found any”.', src: 'Stephen Hawking Estate' },
    { when: '7 May 2024', what: 'NASA explains how the Roman Space Telescope might hunt for primordial black holes, a class that “has so far eluded detection”.', src: 'NASA' },
    { when: '12 Feb 2025', what: 'KM3NeT detects the highest-energy neutrino ever seen (the page’s links).', src: 'KM3NeT' },
    { when: '1 Jul 2026', what: 'A Nature paper on laboratory analogues of black holes (the page’s links).', src: 'Nature' },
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

export function HawkingRadiationFieldGuide() {
  const rows = glowRows()
  const mountain = rows[0]
  const sun = rows[2]
  const balance = rows[1]
  const ratio = thermalWavelengthInHorizonRadii(1e12)
  return (
    <div style={{ marginTop: '2rem', padding: '1.25rem', border: `2px solid ${GUIDE}`, borderRadius: '10px', backgroundColor: 'rgba(124, 58, 237, 0.04)' }} data-testid="hawking-radiation-field-guide">
      <h3 style={{ marginTop: 0, color: GUIDE }}>The Hawking Radiation field guide</h3>
      <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
        You found that a small black hole is hotter, that the black holes we know are colder than space, and that a bigger one lasts vastly longer. This guide asks what a black hole’s glow would look like, what has and has not been seen, and where the sources and this page’s numbers differ.
        It sorts popular ideas into myth, fact and open question. Seven short sections, with a chart of its own, a slider, a table and a picture. Every item is marked as a measurement, a calculation made on this page, or something still open. Nothing here has been observed from a real black hole.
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
              <td style={cell}>“Hawking radiation has been seen.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>Hawking’s own lecture says people searching for mini black holes “have so far, not found any”; NASA calls primordial black holes a class that “has so far eluded detection”. The page’s tutor says nobody has seen Hawking radiation from a real black hole; lab analogues are copies, not the real thing.</td>
            </tr>
            <tr>
              <td style={cell}>“Black holes today are shrinking.”</td>
              <td style={cell}><strong>Myth, for the ones we know</strong></td>
              <td style={cell}>Every black hole above the balance mass ({massKgText(balance.preset.massKg)}) is colder than the 2.725 K background, so on this page it takes in more than it gives out (the tutor’s point 5).</td>
            </tr>
            <tr>
              <td style={cell}>“Black holes evaporate completely in a final burst.”</td>
              <td style={cell}><strong>A prediction, with open questions</strong></td>
              <td style={cell}>NASA’s FAQ says a black hole “eventually evaporates completely in a burst of radiation”, then adds “Not a lot is really understood about evaporating black holes” and that some physicists think a remnant is left behind.</td>
            </tr>
            <tr>
              <td style={cell}>“A black hole’s glow would be light.”</td>
              <td style={cell}><strong>Only for tiny ones</strong></td>
              <td style={cell}>A 10-Sun black hole’s glow has a wavelength of about {lengthText(rows[3].wavelengthMeters)}: radio waves. Only a black hole of about {sciText(greenGlowMassKg())} kg would glow green. Hawking’s lecture says a mountain-mass one would give off “x-rays and gamma rays”.</td>
            </tr>
            <tr>
              <td style={cell}>“A black hole can be as old as the universe and still be tiny.”</td>
              <td style={cell}><strong>Only above a certain mass</strong></td>
              <td style={cell}>NASA: theory predicts the smallest primordial ones “should evaporate before the universe has reached its current age, those with masses similar to Earth could have survived”. Hawking’s 1974 letter said any of mass less than 10¹⁵ g would have evaporated by now.</td>
            </tr>
            <tr>
              <td style={cell}>“What happens to what fell in is settled.”</td>
              <td style={cell}><strong>Still a mystery</strong></td>
              <td style={cell}>This is the information paradox, which the page says is still open. No plain official page on it was found.</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={2} title="What would a black hole’s glow look like?">
        <Label kind="page-numbers" />
        <GlowSection />
      </Section>

      <Section n={3} title="Small black holes, imagined by NASA">
        <Label kind="measured" />
        <p style={paragraph}>
          The black holes that Hawking radiation could really shorten are tiny ones that might have formed in the early universe. NASA has drawn how a field of them might look.
        </p>
        <PrimordialPicture />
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
            <tr><td style={cell}>A black hole should have a temperature that falls as its mass rises</td><td style={cell}>Hawking’s 1974 calculation (quantum physics in curved spacetime), repeated since</td><td style={cell}><strong>A prediction</strong>; never measured from a real black hole</td></tr>
            <tr><td style={cell}>Its glow’s wavelength is about {fmt(ratio, 0)} horizon radii at every mass</td><td style={cell}>This page’s temperature formula and k × T; our arithmetic</td><td style={cell}><strong>Our calculation</strong>; a rough scale, not a spectrum’s peak</td></tr>
            <tr><td style={cell}>Black holes of known kinds are colder than the microwave background</td><td style={cell}>The page’s temperature compared with the background’s 2.725 K (COBE; NASA)</td><td style={cell}><strong>A calculation</strong> from two measured or standard numbers</td></tr>
            <tr><td style={cell}>Small primordial black holes exist</td><td style={cell}>No detection; NASA’s Roman page says the class has “eluded detection”</td><td style={cell}><strong>Not known</strong></td></tr>
          </tbody>
        </table>
      </Section>

      <Section n={6} title="Where the sources differ, and what this guide does not tell you">
        <Label kind="debated" />
        <ul style={{ margin: 0, paddingLeft: '1.25rem', lineHeight: 1.6 }}>
          <li><strong>The temperature of a 1-Sun black hole.</strong> Hawking’s 1974 abstract gives “≈ 10⁻⁶ (M☉/M) K”, NASA Goddard’s FAQ (2001) “one ten-millionth of a degree”, and this page’s formula {sciText(sun.temperatureKelvin)} K. The page’s check-up says the 1974 figure is about 16 times higher than the formula; no page read explains why.</li>
          <li><strong>A “mountain”.</strong> Hawking’s 2008 lecture says a mountain-mass black hole would radiate “about ten million Megawatts”, which is 10¹³ watts. This page’s mountain-sized black hole (10¹² kg) radiates {sciText(hawkingPowerWatts(mountain.preset.massKg))} watts, because the power falls as one over the mass squared. The lecture does not give the mountain’s mass in kilograms, so the guide cannot tell which mass was meant, and the two figures cannot be compared.</li>
          <li><strong>A rough wavelength.</strong> The violet line is the wavelength for the photon energy k × T. The background’s photons are given as “roughly 1 millimetre” (ESA); k × T at 2.725 K gives {lengthText(thermalWavelengthMeters(balance.preset.massKg))}, about five times longer. They are two different ways of naming a wavelength for a glow; the real peak of a spectrum is shorter.</li>
          <li><strong>Greybody factors.</strong> This page treats a black hole as a perfect glowing body. A real one would differ, and the tutor’s point 9 says this page’s lifetime for 1 Sun is about ten times Page’s careful figure.</li>
          <li><strong>Evaporating completely, or leaving a remnant.</strong> NASA’s FAQ states both views. The guide does not choose.</li>
          <li><strong>Not covered:</strong> the information paradox (no plain official page found), what happens in the last instants, how a lab analogue works (the page has a box on it). Not read: the full text of Hawking’s paper beyond its abstract, a CERN, ESA or Perimeter page on Hawking radiation.</li>
        </ul>
      </Section>

      <Section n={7} title="Going further">
        <p style={paragraph}>Four new pages, each opening in a new tab. (The pages already listed above are not repeated.)</p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          {LINKS.map((link) => (
            <li key={link.href}>
              <ExternalLink href={link.href}>{link.label}</ExternalLink>: {link.what}
            </li>
          ))}
        </ul>
      </Section>

      <p style={{ ...note, marginTop: '1.5rem' }}>
        <strong>Source note.</strong> Read on 18 December 2026 as raw text through helpers: Hawking’s 1974 abstract (nature.com, raw HTML); NASA’s black-hole FAQ (raw HTML; some sentences as relayed by a summarising helper), NASA’s Roman Space Telescope page, NASA’s “Shedding Light on Black Holes” and NASA’s SVS page for the artwork (the media guidelines through a helper); the Stephen Hawking Estate’s lecture (through a helper); ESA’s Planck page; NASA’s Earth fact sheet; NIST’s CODATA values.
        Read earlier (1 December 2026) and kept: Page’s 1976 thesis, the 2026 papers and the sources of the page’s real-things block. Not read: any CERN, ESA or Perimeter page on Hawking radiation. The wavelengths, powers and the Earth-mass horizon are this page’s own calculations; the 8π² (about {fmt(ratio, 0)}) factor follows from its temperature formula.
      </p>
    </div>
  )
}
