import { useState } from 'react'
import type { ReactNode } from 'react'
import {
  CENSUS_EFFICIENCIES,
  CENSUS_SLIDER,
  EARTH_MASS_KG,
  J0529_DISC_DIAMETER_LIGHT_YEARS,
  J0529_LIGHT_TRAVEL_BILLION_YEARS,
  J0529_LUMINOSITY_SOLAR,
  J0529_PUBLISHED_SOLAR_MASSES_PER_YEAR,
  LENSED_QUASAR_ACTUAL_SOLAR,
  LENSED_QUASAR_APPARENT_SOLAR,
  MILKY_WAY_LUMINOSITY_SOLAR,
  PLANCK_UNIVERSE_AGE_BILLION_YEARS,
  censusRows,
  j0529RateCheck,
  lensingMagnification,
  massPerYearSolar,
  secondsPerEarthMass,
  trialCensus,
  universeAgeWhenLightLeftBillionYears,
} from '../physics/quasarBrightness'
import { ExternalLink } from './TidalEffectExperiment'
import { LookForList } from './WideBinariesExperiment'

// Black Holes, Experiment 11: "The Why Do Quasars Outshine Galaxies? field guide" (Step 10, 18 December 2026), shown after the tutor's explanation so that it gives
// away nothing before the learner has guessed (CLAUDE.md §12). Draft wording: docs/audit/black-holes-and-strong-gravity/11-fieldguide-draft-wording.md (owner's
// standing "approve all defaults", 15 December 2026). Every number comes from the physics module (CLAUDE.md §9). It does not teach the Eddington limit or how long a
// quasar lasts: the module leaves those to Cosmic Horizons 23.

const BASE = import.meta.env.BASE_URL
const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const note = { fontSize: '0.8125rem', margin: '0.5rem 0 0', color: 'var(--text-muted)' } as const
const cell = { padding: '0.35rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const, verticalAlign: 'top' as const }
const captionStyle = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' } as const
const fmt = (n: number, digits = 0) => n.toLocaleString('en-US', { maximumFractionDigits: digits, minimumFractionDigits: digits })
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹'
const superscript = (n: number) => `${n < 0 ? '⁻' : ''}${String(Math.abs(n)).split('').map((d) => SUP[Number(d)]).join('')}`
// A number as a power of ten when it is large or small: 5e14 -> "5 × 10¹⁴", 4.7 -> "4.7", 1408 -> "1,408".
export function sciText(x: number): string {
  if (x >= 0.01 && x < 1e5) return x >= 100 ? fmt(Math.round(x)) : String(Number(x.toPrecision(2)))
  const exponent = Math.floor(Math.log10(x))
  const mantissa = Number((x / 10 ** exponent).toPrecision(2))
  return `${mantissa} × 10${superscript(exponent)}`
}
// A luminosity in Suns: "4 trillion Suns", "500 trillion Suns", "25 billion Suns".
export function sunsText(n: number): string {
  if (n >= 1e12) return `${String(Number((n / 1e12).toPrecision(3)))} trillion Suns`
  if (n >= 1e9) return `${String(Number((n / 1e9).toPrecision(3)))} billion Suns`
  return `${sciText(n)} Suns`
}
// How often one Earth mass falls in: "every 20 seconds", "every 2.3 minutes", "every second".
export function everyText(seconds: number): string {
  if (seconds < 1) return `${String(Number((1 / seconds).toPrecision(2)))} Earth masses every second`
  if (seconds < 1.5) return 'one Earth mass every second'
  if (seconds < 120) return `one Earth mass every ${String(Number(seconds.toPrecision(2)))} seconds`
  if (seconds < 7200) return `one Earth mass every ${String(Number((seconds / 60).toPrecision(2)))} minutes`
  if (seconds < 172_800) return `one Earth mass every ${String(Number((seconds / 3600).toPrecision(2)))} hours`
  return `one Earth mass every ${String(Number((seconds / 86_400).toPrecision(2)))} days`
}

const COLORS: Record<string, string> = { fusion: '#60a5fa', 'no-spin': '#2dd4bf', 'spin-0.9': '#fbbf24', ceiling: '#f472b6' }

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

// ---- Section 2: our own picture, "How much matter must fall in to make a quasar's light?" ----
const W = { left: 70, right: 730, top: 60, bottom: 330, minLum: 10, maxLum: 15, minFuel: -1, maxFuel: 4 }
const px = (luminositySolar: number) => W.left + ((Math.log10(luminositySolar) - W.minLum) / (W.maxLum - W.minLum)) * (W.right - W.left)
const py = (solarMassesPerYear: number) => W.bottom - ((Math.log10(solarMassesPerYear) - W.minFuel) / (W.maxFuel - W.minFuel)) * (W.bottom - W.top)
const PINK = '#f472b6'

function FuelChart({ efficiencyId, luminosityExponent }: { efficiencyId: string; luminosityExponent: number }) {
  const text = '#e5e7eb'
  const muted = '#9ca3af'
  const rows = censusRows()
  const trial = trialCensus(luminosityExponent, efficiencyId as (typeof CENSUS_EFFICIENCIES)[number]['id'])
  const xTicks = [10, 11, 12, 13, 14, 15]
  const yTicks = [-1, 0, 1, 2, 3, 4]
  const alt = `A chart on logarithmic scales. Across the bottom: a quasar's brightness in Suns, from ten billion to a thousand trillion. Up the side: the mass that must fall in each year, in Suns, from a tenth to ten thousand. Four straight lines rise from lower left to upper right, one for each efficiency: hydrogen fusion needs the most fuel, falling in with no spin and with spin 0.9 need less, and the fastest spin needs the least. Teal dots mark ${rows.map((r) => `${r.object.label}, ${sunsText(r.object.luminositySolar)}`).join('; ')} on the no-spin line. An amber square marks ESO's published rate for J0529-4351, just over a Sun a day.`
  const labelAt: Record<string, { dx: number; dy: number; anchor: 'start' | 'end' }> = {
    'milky-way': { dx: 6, dy: -20, anchor: 'start' },
    euclid: { dx: -8, dy: -9, anchor: 'end' },
    '3c273': { dx: 9, dy: 15, anchor: 'start' },
    j0529: { dx: -8, dy: 16, anchor: 'end' },
  }
  return (
    <svg viewBox="0 0 760 410" style={{ width: '100%', maxWidth: '760px', display: 'block', background: '#0f172a', borderRadius: '8px' }} role="img" aria-label={alt}>
      <text x={16} y={24} fill={text} fontSize={14} fontWeight="bold">How much matter must fall in each year to make a quasar’s light?</text>
      <text x={16} y={42} fill={muted} fontSize={11}>Calculated here: mass per year = brightness ÷ (efficiency × c²). Each line on both scales is ten times the last.</text>
      {xTicks.map((e) => (
        <g key={e}>
          <line x1={px(10 ** e)} y1={W.top} x2={px(10 ** e)} y2={W.bottom} stroke="#1e293b" />
          <text x={px(10 ** e)} y={W.bottom + 15} fill={muted} fontSize={10} textAnchor="middle">10{superscript(e)}</text>
        </g>
      ))}
      {yTicks.map((e) => (
        <g key={e}>
          <line x1={W.left} y1={py(10 ** e)} x2={W.right} y2={py(10 ** e)} stroke="#1e293b" />
          <text x={W.left - 6} y={py(10 ** e) + 3} fill={muted} fontSize={10} textAnchor="end">{e === 0 ? '1' : e === -1 ? '0.1' : `10${superscript(e)}`}</text>
        </g>
      ))}
      <text x={(W.left + W.right) / 2} y={W.bottom + 34} fill={muted} fontSize={11} textAnchor="middle">the quasar’s brightness, in Suns</text>
      <text x={14} y={(W.top + W.bottom) / 2} fill={muted} fontSize={11} textAnchor="middle" transform={`rotate(-90 14 ${(W.top + W.bottom) / 2})`}>mass falling in, Suns per year</text>
      {CENSUS_EFFICIENCIES.map((e) => {
        const lo = 10 ** W.minLum
        const hi = 10 ** W.maxLum
        return <line key={e.id} x1={px(lo)} y1={py(massPerYearSolar(lo, e.efficiency))} x2={px(hi)} y2={py(massPerYearSolar(hi, e.efficiency))} stroke={COLORS[e.id]} strokeWidth={e.id === efficiencyId ? 3.5 : 2} />
      })}
      {CENSUS_EFFICIENCIES.map((e, i) => (
        <text key={e.id} x={W.left + 8} y={W.top + 14 + i * 13} fill={COLORS[e.id]} fontSize={10} fontWeight="bold">{e.label} ({fmt(e.efficiency * 100, 1)}% of the mass)</text>
      ))}
      {rows.map((r) => {
        const noSpin = r.byEfficiency.find((e) => e.id === 'no-spin')!
        const l = labelAt[r.object.id]
        return (
          <g key={r.object.id}>
            <circle cx={px(r.object.luminositySolar)} cy={py(noSpin.solarMassesPerYear)} r={5} fill="#2dd4bf" stroke="#0f172a" strokeWidth={1} />
            <text x={px(r.object.luminositySolar) + l.dx} y={py(noSpin.solarMassesPerYear) + l.dy} fill="#2dd4bf" fontSize={10} fontWeight="bold" textAnchor={l.anchor}>{r.object.label.replace('One of Euclid’s early quasars', 'Euclid’s early quasars').replace('The Milky Way’s starlight', 'Milky Way (stars)')}</text>
          </g>
        )
      })}
      <rect x={px(J0529_LUMINOSITY_SOLAR) - 5} y={py(J0529_PUBLISHED_SOLAR_MASSES_PER_YEAR) - 5} width={10} height={10} fill="#fb923c" stroke="#0f172a" strokeWidth={1} />
      <text x={px(J0529_LUMINOSITY_SOLAR) - 10} y={py(J0529_PUBLISHED_SOLAR_MASSES_PER_YEAR) - 8} fill="#fb923c" fontSize={10} fontWeight="bold" textAnchor="end">ESO’s published rate: just over a Sun a day</text>
      <line x1={px(trial.luminositySolar)} y1={W.top} x2={px(trial.luminositySolar)} y2={W.bottom} stroke={PINK} strokeDasharray="2 4" strokeWidth={1.5} />
      <circle cx={px(trial.luminositySolar)} cy={py(trial.solarMassesPerYear)} r={6} fill="none" stroke={PINK} strokeWidth={2.5} />
      <text x={px(trial.luminositySolar) + (px(trial.luminositySolar) > 520 ? -9 : 9)} y={W.bottom - 8} fill={PINK} fontSize={10} fontWeight="bold" textAnchor={px(trial.luminositySolar) > 520 ? 'end' : 'start'}>your trial quasar</text>
      <circle cx={W.left} cy={387} r={4} fill="#2dd4bf" />
      <text x={W.left + 10} y={391} fill={text} fontSize={11}>on the no-spin line, calculated</text>
      <rect x={W.left + 230} y={382} width={9} height={9} fill="#fb923c" />
      <text x={W.left + 245} y={391} fill={text} fontSize={11}>published rate (ESO)</text>
      <circle cx={W.left + 420} cy={387} r={5} fill="none" stroke={PINK} strokeWidth={2} />
      <text x={W.left + 430} y={391} fill={text} fontSize={11}>your trial value</text>
    </svg>
  )
}

function FuelSection() {
  const rows = censusRows()
  const [effId, setEffId] = useState<string>('no-spin')
  const [lumExp, setLumExp] = useState<number>(CENSUS_SLIDER.startExponent)
  const trial = trialCensus(lumExp, effId as (typeof CENSUS_EFFICIENCIES)[number]['id'])
  const c273 = rows.find((r) => r.object.id === '3c273')!
  const j = rows.find((r) => r.object.id === 'j0529')!
  const check = j0529RateCheck(0.1)
  const c273Fusion = c273.byEfficiency[0]
  const c273NoSpin = c273.byEfficiency[1]
  return (
    <>
      <p style={paragraph}>
        You found how many Suns a year must fall in to make 3C 273’s light, and that falling in makes far more light than fusion. Now put several real quasars on one picture, and see what happens to the fuel bill when the efficiency changes. (A daily-life comparison: a car and a
        truck on the same road. To drive the same distance, the car with the better fuel economy needs far less petrol. Here the “petrol” is mass, and the “economy” is the share of it that becomes light.)
      </p>
      <FuelChart efficiencyId={effId} luminosityExponent={lumExp} />
      <div style={{ ...note, color: 'inherit', fontSize: '0.875rem' }}>
        <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>How to read this picture.</strong></p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          <li><strong>Across the bottom</strong> is a quasar’s brightness in Suns (one Sun is the Sun’s own light), from ten billion to a thousand trillion. <strong>Up the side</strong> is the mass that must fall in every year, in Suns. Each line on both scales is ten times the last, so a rise of one line is ten times more.</li>
          <li><strong>The four straight lines</strong> are four ways of making light from mass: hydrogen fusion in a star (blue, {fmt(CENSUS_EFFICIENCIES[0].efficiency * 100, 2)}% of the mass), falling toward a black hole with no spin (teal), with a spin of 0.9 (amber) and with the fastest spin (pink). A line that sits lower needs less mass for the same light.</li>
          <li><strong>The teal dots</strong> are the Milky Way’s starlight (for scale, not a quasar), one of Euclid’s early quasars, 3C 273 and J0529-4351, each placed on the no-spin line. <strong>The orange square</strong> is ESO’s published feeding rate for J0529-4351, “just over a Sun per day”. <strong>The pink ring and dotted line</strong> follow the buttons and the slider below.</li>
        </ul>
        <p style={{ margin: '0.75rem 0 0.25rem' }}>
          <strong>A worked moment.</strong> 3C 273 shines with {sunsText(c273.object.luminositySolar)}. With no spin the fuel is {sciText(c273NoSpin.solarMassesPerYear)} Suns a year, which is {everyText(c273NoSpin.secondsPerEarthMass)} (a Sun is {fmt(1.98841e30 / EARTH_MASS_KG)} Earths, and a year has {fmt(365.25 * 86400)} seconds). With fusion it would be {sciText(c273Fusion.solarMassesPerYear)} Suns a year: {fmt(c273Fusion.solarMassesPerYear / c273NoSpin.solarMassesPerYear, 1)} times as much.
          For J0529-4351 ({sunsText(J0529_LUMINOSITY_SOLAR)}) a 10% efficiency gives {fmt(check.modelSolarMassesPerYear)} Suns a year; ESO’s “just over a Sun per day” is {fmt(J0529_PUBLISHED_SOLAR_MASSES_PER_YEAR)}, which means an efficiency of about {fmt(check.impliedEfficiency * 100, 1)}%.
        </p>
        <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>What to look for.</strong></p>
        <LookForList
          items={[
            { look: 'The gap between the blue line and the other three.', means: `For the same light, fusion needs about ${fmt(c273Fusion.solarMassesPerYear / c273NoSpin.solarMassesPerYear, 1)} times the fuel of a black hole with no spin, and about ${fmt(c273Fusion.solarMassesPerYear / c273.byEfficiency[3].solarMassesPerYear, 0)} times that of the fastest spin.`, matters: 'A star-fusion quasar would have to eat tens to hundreds of times more matter. That is why a feeding black hole, and not a cluster of stars, is the explanation for the brightest quasars.' },
            { look: 'The orange square against the lines.', means: `ESO’s published rate lies between the no-spin line and the spin-0.9 line, at an efficiency of about ${fmt(check.impliedEfficiency * 100, 1)}%.`, matters: 'Real numbers from a telescope sit where this page’s formulas say they should: the page’s fuel formula is consistent with what astronomers report, though the efficiency is not independently known.' },
            { look: 'The distance between the Milky Way dot and the J0529-4351 dot.', means: `J0529-4351 is ${fmt(J0529_LUMINOSITY_SOLAR / MILKY_WAY_LUMINOSITY_SOLAR, 0)} times the Milky Way’s starlight on this page’s midpoint, yet the fuel is only ${sciText(j.byEfficiency[1].solarMassesPerYear)} Suns a year at no spin.`, matters: 'A few hundred Suns a year is a large amount of matter, but tiny beside the mass of a galaxy: the light is enormous because each kilogram turns so much of itself into light.' },
          ]}
        />
      </div>
      <p style={note}>
        <strong>Where the real picture comes from.</strong> <em>Measured and published:</em> J0529-4351’s brightness and feeding rate (ESO’s release of 19 February 2024), the early quasars’ “light of a trillion Suns” (ESA/Euclid, 6 July 2026), Earth’s mass (NASA’s Earth fact sheet) and fusion’s 0.71% (OpenStax). <em>Calculated here:</em> every line, every dot’s height and the Earth-mass comparison, from this page’s fuel formula (Black Holes 8’s efficiencies). <em>Imagined for the question:</em> a quasar of any brightness on the pink trial value. <em>Not claimed:</em> that real gas gives up this share of its mass as light, which depends on the disk and on dust.
      </p>

      <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: '1px dashed var(--border-color, #ccc)', borderRadius: '8px' }}>
        <p style={{ margin: '0 0 0.5rem', fontWeight: 'bold' }}>Try a quasar (trial values)</p>
        <div role="group" aria-label="Choose how the light is made" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
          {CENSUS_EFFICIENCIES.map((e) => (
            <button key={e.id} type="button" onClick={() => setEffId(e.id)} aria-pressed={effId === e.id} className="toggle-button" style={{ padding: '0.35rem 0.8rem', fontWeight: effId === e.id ? 'bold' : 'normal', border: effId === e.id ? `2px solid ${PINK}` : '1px solid #888', borderRadius: '6px', background: 'transparent', color: 'inherit', cursor: 'pointer' }}>
              {e.label[0].toUpperCase() + e.label.slice(1)}
            </button>
          ))}
        </div>
        <label style={{ display: 'block', marginBottom: '0.5rem' }}>
          Brightness: <strong>{sunsText(trial.luminositySolar)}</strong> ({fmt(trial.timesMilkyWay, 0)} times the Milky Way’s starlight)
          <input
            type="range"
            min={CENSUS_SLIDER.minExponent}
            max={CENSUS_SLIDER.maxExponent}
            step={CENSUS_SLIDER.step}
            value={lumExp}
            onChange={(e) => setLumExp(Number(e.target.value))}
            aria-label="Trial brightness in Suns, from ten billion to a thousand trillion; each step multiplies it by the same amount"
            style={{ display: 'block', width: '100%', maxWidth: '520px' }}
          />
        </label>
        <p style={{ margin: '0 0 0.25rem' }}>
          With an efficiency of <strong>{fmt(trial.efficiency * 100, 2)}%</strong> the mass that must fall in is <strong>{sciText(trial.solarMassesPerYear)} Suns a year</strong>, which is <strong>{everyText(trial.secondsPerEarthMass)}</strong>.
        </p>
        <p style={{ ...note, margin: '0.25rem 0 0' }}>
          These are trial values for the thought experiment. They use this page’s fuel formula and Black Holes 8’s efficiencies, and leave out how the light is made and how bright it looks.
        </p>
      </div>

      <div style={{ overflowX: 'auto', maxWidth: '100%', marginTop: '1rem' }}>
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <caption style={{ textAlign: 'left', fontWeight: 'bold', padding: '0.25rem 0.6rem' }}>Four objects: the mass that must fall in each year (Suns), by how the light is made</caption>
          <thead>
            <tr>
              <th style={cell}>Object</th>
              <th style={cell}>Brightness</th>
              {CENSUS_EFFICIENCIES.map((e) => (
                <th key={e.id} style={cell}>{e.label}</th>
              ))}
              <th style={cell}>No spin: one Earth mass</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.object.id}>
                <td style={cell}>{r.object.label}</td>
                <td style={cell}>{sunsText(r.object.luminositySolar)}</td>
                {r.byEfficiency.map((e) => (
                  <td key={e.id} style={cell}>{sciText(e.solarMassesPerYear)}</td>
                ))}
                <td style={cell}>every {sciText(r.byEfficiency[1].secondsPerEarthMass)} seconds</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={note}>
        What this table tells us: <strong>what it is</strong>, the fuel each object would need under four ways of making light. <strong>What it means</strong>: the fastest spin needs about {fmt(c273.byEfficiency[0].solarMassesPerYear / c273.byEfficiency[3].solarMassesPerYear, 0)} times less fuel than fusion for the same light, and J0529-4351 needs {sciText(j.byEfficiency[1].solarMassesPerYear)} Suns a year with no spin or {sciText(j.byEfficiency[3].solarMassesPerYear)} with the fastest. <strong>Why it matters</strong>: it shows how sensitive the fuel bill is to a number that astronomers can only estimate, and it is the same sensitivity that tutor point 8 describes. These are our calculations.
      </p>
    </>
  )
}

// ---- Section 3: the ESO artist's impression of J0529-4351 ----
function EsoArtwork() {
  const check = j0529RateCheck(0.1)
  return (
    <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
      <img
        src={`${BASE}images/quasars/j0529-4351-artist-impression-eso2402a.jpg`}
        alt="An illustration of a huge swirling disk of orange, red and yellow gas, white-hot near its middle, with a small round black hole just left of centre. A dark starry background, with a faint blue glow and a bright blue-white pair of stars at the right."
        width={1280}
        height={795}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', width: '760px', height: 'auto', borderRadius: '6px' }}
      />
      <figcaption style={captionStyle}>
        <strong>The record-breaking quasar J0529-4351, drawn.</strong> ESO’s caption: “This artist’s impression shows the record-breaking quasar J059-4351, the bright core of a distant galaxy that is powered by a supermassive black hole... The supermassive black hole, seen here pulling in surrounding matter, has a mass 17 billion times that of the Sun and is growing in mass by the equivalent of another Sun per day, making it the fastest-growing black hole ever known.” (ESO’s caption misspells the name; its press release has it right.)
        <br />
        <em>Credit: ESO/M. Kornmesser. Licensed by ESO under Creative Commons Attribution 4.0 International (ESO’s copyright page); the credit is unaltered. We used ESO’s 1,280-pixel “screen” size (ESO lists a 4,186 by 2,600 original), otherwise unaltered.</em>
        <br />
        <strong>How to read this picture.</strong> <strong>The small black circle</strong> is the black hole, and <strong>the bright white-hot ring around it</strong> is the hot inner part of the disk. <strong>The wide swirl of orange and red gas</strong> is the rest of the accretion disk, which ESO says measures {J0529_DISC_DIAMETER_LIGHT_YEARS} light-years across, “about 15 000 times the distance from the Sun to the orbit of Neptune”. <strong>The blue-white pair of stars at the right</strong> is background. It is an illustration: the colours, swirls and sizes are the artist’s.
        <br />
        <strong>A worked moment.</strong> ESO says the black hole “eats just over a Sun per day”, which is {fmt(J0529_PUBLISHED_SOLAR_MASSES_PER_YEAR)} Suns a year, or about {fmt(secondsPerEarthMass(J0529_PUBLISHED_SOLAR_MASSES_PER_YEAR), 1)} seconds for each Earth mass. ESO also says its light is “over 500 trillion times” the Sun’s. Dividing the light by the matter, this page’s formula gives the share of the mass that becomes light: about {fmt(check.impliedEfficiency * 100, 1)}%, close to the 10% that a textbook says falling gas can “easily reach”.
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> how small the black hole is beside the disk. <strong>What it means:</strong> nearly all the light comes from gas, not from the black hole itself. <strong>Why it matters:</strong> this is the page’s idea: a black hole gives off no light of its own, and the matter outside it does the shining.
        <br />
        &bull; <strong>Look at</strong> the white-hot centre against the red edge. <strong>What it means:</strong> the gas is hottest nearest the black hole, where it falls fastest. <strong>Why it matters:</strong> most of the light is made close in, which fits the small size that the flicker allows (the tutor’s point 3).
        <br />
        &bull; <strong>Look at</strong> the size ESO gives for the disk, seven light-years. <strong>What it means:</strong> the whole disk is far wider than the flicker limit of a light-week. <strong>Why it matters:</strong> the two figures answer different questions: the flicker limit is for the part that brightens and fades as a whole, and the disk’s full width includes much cooler, quieter gas (section 6).
        <br />
        <strong>Where the real picture comes from.</strong> <em>Drawn by the credited artist:</em> everything you see. <em>Measured and published:</em> the mass, the feeding rate, the brightness and the disk width (ESO eso2402; Wolf and colleagues, Nature Astronomy 2024). <em>Calculated here:</em> the share of mass that becomes light. <em>Not claimed:</em> that the picture is to scale.
      </figcaption>
    </figure>
  )
}

const LINKS = [
  { href: 'https://www.eso.org/public/images/eso2402a/', label: 'ESO: the artist’s impression of J0529-4351 (image page)', what: 'the picture above, with ESO’s caption and the credit line to use with it.' },
  { href: 'https://www.esa.int/Science_Exploration/Space_Science/Planck/Planck_reveals_an_almost_perfect_Universe', label: 'ESA: “Planck reveals an almost perfect Universe”', what: 'where the opening’s 13.82 billion years comes from: “the age of the Universe is 13.82 billion years”.' },
  { href: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html', label: 'NASA: Earth fact sheet', what: 'Earth’s mass, 5.9722 × 10²⁴ kg, used for the “one Earth mass every ... seconds” comparison.' },
]

function Timeline() {
  const items: { when: string; what: string; src: string }[] = [
    { when: '1963', what: 'The first quasar is found (this page’s introduction).', src: 'this page' },
    { when: '19 Feb 2024', what: 'ESO announces J0529-4351: 17 billion Suns, “just over a Sun per day”, “over 500 trillion times” the Sun’s light.', src: 'ESO' },
    { when: '6 Jul 2026', what: 'ESA/Euclid finds 31 early quasars; the two earliest “shone with the light of a trillion Suns” when the universe was 670 million years old.', src: 'ESA' },
    { when: '24 Nov 2026', what: 'Euclid finds the most distant quasar yet, seen about 630 million years after the Big Bang, with a black hole of about 360 million Suns.', src: 'ESA' },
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

export function QuasarBrightnessFieldGuide() {
  const rows = censusRows()
  const c273 = rows.find((r) => r.object.id === '3c273')!
  const check = j0529RateCheck(0.1)
  return (
    <div style={{ marginTop: '2rem', padding: '1.25rem', border: `2px solid ${GUIDE}`, borderRadius: '10px', backgroundColor: 'rgba(124, 58, 237, 0.04)' }} data-testid="quasar-field-guide">
      <h3 style={{ marginTop: 0, color: GUIDE }}>The Why Do Quasars Outshine Galaxies? field guide</h3>
      <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
        You worked out how many times brighter a quasar is than a galaxy, how small its source must be, and how much matter it eats. This guide puts several real quasars on one chart of fuel, shows how much the fuel bill depends on how the light is made, and says where the sources and this page’s numbers differ.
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
              <td style={cell}>“A quasar is a very bright star.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>ESO: “Quasars are the bright cores of distant galaxies and they are powered by supermassive black holes.” The light comes from gas, not from the black hole.</td>
            </tr>
            <tr>
              <td style={cell}>“The black hole itself shines.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>ESO: “The matter being pulled in toward this black hole, in the form of a disc, emits so much energy”. The black hole gives off no light of its own (Black Holes 1).</td>
            </tr>
            <tr>
              <td style={cell}>“The brightest quasar we see is the brightest that exists.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>ESO’s release notes a quasar that looked “as bright as {sunsText(LENSED_QUASAR_APPARENT_SOLAR)}” but whose brightness was magnified by a lensing galaxy; its actual luminosity is about {sunsText(LENSED_QUASAR_ACTUAL_SOLAR)}, about {fmt(lensingMagnification(), 0)} times less. A lens (Black Holes 4) can make a quasar look brighter than it is.</td>
            </tr>
            <tr>
              <td style={cell}>“A quasar’s light is made by fusion, like a star’s.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>Fusion turns about {fmt(CENSUS_EFFICIENCIES[0].efficiency * 100, 2)}% of the mass into energy. For 3C 273 it would need {fmt(c273.byEfficiency[0].solarMassesPerYear / c273.byEfficiency[1].solarMassesPerYear, 1)} times the matter that a black hole with no spin needs.</td>
            </tr>
            <tr>
              <td style={cell}>“A quasar we see is shining right now.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>ESO says J0529-4351’s “light took over {J0529_LIGHT_TRAVEL_BILLION_YEARS} billion years to reach us”, so we see it as it was when the universe was under about {fmt(universeAgeWhenLightLeftBillionYears(), 1)} billion years old (ESA Planck’s {PLANCK_UNIVERSE_AGE_BILLION_YEARS} minus {J0529_LIGHT_TRAVEL_BILLION_YEARS}). ESA’s Euclid sees quasars as they were 630 to 670 million years after the Big Bang.</td>
            </tr>
            <tr>
              <td style={cell}>“We know how black holes grew so big so fast.”</td>
              <td style={cell}><strong>Still a mystery</strong></td>
              <td style={cell}>ESA on its record quasar: “how could such an enormous black hole have formed and grown so rapidly after the Big Bang?” is an open question.</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={2} title="How much matter must fall in to make a quasar’s light?">
        <Label kind="page-numbers" />
        <FuelSection />
      </Section>

      <Section n={3} title="The record-breaking quasar, drawn by ESO">
        <Label kind="measured" />
        <p style={paragraph}>
          The brightest quasar known is so far away that all astronomers can see is a point of light. ESO’s artist shows what they think is there.
        </p>
        <EsoArtwork />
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
            <tr><td style={cell}>J0529-4351 is “over 500 trillion times” the Sun’s light, with a black hole of 17 billion Suns</td><td style={cell}>ESO’s VLT (X-shooter), Wolf and colleagues, Nature Astronomy 2024</td><td style={cell}><strong>Measured</strong></td></tr>
            <tr><td style={cell}>It eats “just over a Sun per day”</td><td style={cell}>ESO’s release; the study’s own estimate</td><td style={cell}><strong>Estimated</strong>; the efficiency is not stated</td></tr>
            <tr><td style={cell}>That feeding rate means {fmt(check.impliedEfficiency * 100, 1)}% of the mass becomes light</td><td style={cell}>This page’s formula applied to two published numbers</td><td style={cell}><strong>Our calculation</strong>; close to a textbook’s 10%</td></tr>
            <tr><td style={cell}>Falling matter makes far more light than fusion</td><td style={cell}>This page’s formulas (Black Holes 8) against fusion’s 0.71%</td><td style={cell}><strong>A prediction</strong>, consistent with the real quasars above</td></tr>
          </tbody>
        </table>
      </Section>

      <Section n={6} title="Where the sources differ, and what this guide does not tell you">
        <Label kind="debated" />
        <ul style={{ margin: 0, paddingLeft: '1.25rem', lineHeight: 1.6 }}>
          <li><strong>Seven light-years or one light-week?</strong> ESO says J0529-4351’s accretion disc is seven light-years across, “about 15 000 times the distance from the Sun to the orbit of Neptune”. This page’s flicker limit is about a light-week for a brightness that changes as a whole in a week. They are not in conflict: the flicker limit is for the part that changes, and the disc’s width includes its cooler outer parts. The guide does not say what share of a quasar’s light comes from each.</li>
          <li><strong>Lensed or not.</strong> ESO’s footnote: a Hubble quasar “as bright as 600 trillion Suns” is really about 11 trillion once the lens’s magnifying is removed. Quoted brightnesses can be either, and the page’s figures are the unlensed ones.</li>
          <li><strong>“A trillion Suns”.</strong> ESA’s Euclid quasars “shone with the light of a trillion Suns”, a round figure; the chart uses exactly 10¹².</li>
          <li><strong>Which efficiency.</strong> ESO’s rate implies about {fmt(check.impliedEfficiency * 100, 1)}%, a textbook’s “easily reach” 10%, and Black Holes 8’s formulas anything from about 6% to 42%. Tutor point 8 reports two measured averages (about 10%). The guide does not choose.</li>
          <li><strong>Euclid’s dates.</strong> ESA’s “most ancient quasar” article is dated 6 July 2026 (31 quasars, the two earliest) and its “breaks own record” article 24 November 2026 (the most distant, 8.13); a helper first reported them the other way round, and the dates here are those printed on the pages.</li>
          <li><strong>Not covered:</strong> how bright a quasar can get for a given black hole (the Eddington limit, Cosmic Horizons 23), how long a quasar lasts, jets, dust, host galaxies. No plain official page was found on a quasar’s share of mass turned into light. Not read: the full papers.</li>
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
        <strong>Source note.</strong> Read on 18 December 2026 as raw text through helpers: ESO’s eso2402 release (19 February 2024), its image page and ESO’s copyright page (CC BY 4.0); ESA’s two Euclid articles (6 July and 24 November 2026); ESA’s Planck release (13.82 billion years); NASA’s Earth fact sheet.
        Read earlier (1 December 2026) and kept: the sources of the page’s news block and tutor points 8 and 9. Not read: the full text of any paper; no plain official page on a quasar’s efficiency. The fuel figures, the Earth-mass comparison and the implied efficiency are this page’s own calculations.
      </p>
    </div>
  )
}
