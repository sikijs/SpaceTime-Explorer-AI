import { useState } from 'react'
import type { ReactNode } from 'react'
import {
  EHT_OBSERVING_WAVELENGTH_NM,
  EYE_RANGE_NM_NASA,
  LAMP_GAP_SLIDER,
  LAMP_WAVELENGTH_NM,
  RECEIVED_COLORS,
  XRAY_RANGE_NM,
  lampNeededRows,
  nearHorizonReadings,
  timesLongerThanGreen,
  trialLamp,
} from '../physics/colorOfTheFallExperiment'
import type { LampBand } from '../physics/colorOfTheFallExperiment'
import { ExternalLink } from './TidalEffectExperiment'
import { LookForList } from './WideBinariesExperiment'

// Black Holes, Experiment 7: "The Color of the Fall field guide" (Step 10, 18 December 2026), shown after the tutor's explanation so that it gives away
// nothing before the learner has guessed (CLAUDE.md §12). Draft wording: docs/audit/black-holes-and-strong-gravity/07-fieldguide-draft-wording.md
// (owner's standing "approve all defaults", 15 December 2026). Every number comes from the physics module (CLAUDE.md §9). Brightness is not modelled on this
// page; the guide says what its sources say about it and keeps it labelled as outside the model.

const BASE = import.meta.env.BASE_URL
const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const note = { fontSize: '0.8125rem', margin: '0.5rem 0 0', color: 'var(--text-muted)' } as const
const cell = { padding: '0.35rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const, verticalAlign: 'top' as const }
const captionStyle = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' } as const
const fmt = (n: number, digits = 0) => n.toLocaleString('en-US', { maximumFractionDigits: digits, minimumFractionDigits: digits })

// A wavelength in nm written with the unit that fits it: "348 nm", "0.19 nm", "0.00029 nm", "1.3 mm".
export function nmText(nm: number): string {
  if (nm >= 1e6) return `${fmt(nm / 1e6, 1).replace(/\.0$/, '')} mm`
  if (nm >= 1000) return `${fmt(nm / 1000, 1).replace(/\.0$/, '')} µm`
  if (nm >= 10) return `${fmt(nm, 0)} nm`
  if (nm >= 1) return `${fmt(nm, 1)} nm`
  if (nm >= 0.001) return `${Number(nm.toPrecision(2))} nm`
  return `${Number(nm.toPrecision(2)).toExponential(1).replace('e-', ' × 10⁻').replace(/⁻(\d)/, (_, d: string) => `⁻${'⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)]}`)} nm`
}
export function bandText(band: LampBand): string {
  switch (band) {
    case 'visible-or-longer':
      return 'visible light'
    case 'ultraviolet':
      return 'ultraviolet'
    case 'between-ultraviolet-and-x-ray':
      return 'between ultraviolet and X-rays (sources draw the line differently)'
    case 'x-ray':
      return 'X-rays'
    case 'shorter-than-x-ray':
      return 'shorter than X-rays (gamma rays)'
  }
}
const superscript = (n: number) => `10${n < 0 ? '⁻' : ''}${String(Math.abs(n)).split('').map((d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)]).join('')}`

const CURVE = '#2dd4bf'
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

// ---- Section 2: our own picture, "Which lamp would look green from far away?" ----
const W = { left: 70, right: 730, top: 60, bottom: 330, minX: -6, maxX: 1, minY: -4, maxY: 3 }
const px = (gapExponent: number) => W.right - ((gapExponent - W.minX) / (W.maxX - W.minX)) * (W.right - W.left)
const py = (nm: number) => W.bottom - ((Math.log10(nm) - W.minY) / (W.maxY - W.minY)) * (W.bottom - W.top)
const X_TICKS = [
  { e: 1, label: '10' },
  { e: 0, label: '1' },
  { e: -1, label: '0.1' },
  { e: -2, label: '0.01' },
  { e: -3, label: '0.001' },
  { e: -4, label: '0.0001' },
  { e: -5, label: '10⁻⁵' },
  { e: -6, label: '10⁻⁶' },
]

const curveCache = new Map<number, string>()
function curveFor(receivedNm: number): string {
  const cached = curveCache.get(receivedNm)
  if (cached) return cached
  const pts: string[] = []
  for (let e = LAMP_GAP_SLIDER.minExponent; e <= LAMP_GAP_SLIDER.maxExponent + 1e-9; e += 0.1) pts.push(`${px(e).toFixed(1)},${py(trialLamp(e, receivedNm).lampNm).toFixed(1)}`)
  const points = pts.join(' ')
  curveCache.set(receivedNm, points)
  return points
}

function LampChart({ receivedNm, receivedLabel, gapExponent }: { receivedNm: number; receivedLabel: string; gapExponent: number }) {
  const text = '#e5e7eb'
  const muted = '#9ca3af'
  const trial = trialLamp(gapExponent, receivedNm)
  const yTicks = [-4, -3, -2, -1, 0, 1, 2, 3]
  const alt = `A chart on logarithmic scales. Across the bottom: how far above the black hole's edge the traveler is, in horizon radii, from 10 on the left down to a millionth on the right. Up the side: the wavelength the traveler's lamp must have, from ten thousandths of a nanometer to a thousand. One line falls from the left to the right: for the observer to receive ${receivedLabel} light, the lamp must start in the ultraviolet when the traveler is a few radii out, and be as short as ${nmText(lampNeededRows(receivedNm)[6].lampNm)} when the traveler is a millionth of a radius from the edge. Bands are shaded: visible light, ultraviolet, and X-rays.`
  const band = (fromNm: number, toNm: number, color: string, label: string, textY: number, atRight = false) => (
    <g>
      <rect x={W.left} y={py(toNm)} width={W.right - W.left} height={py(fromNm) - py(toNm)} fill={color} opacity={0.18} />
      <text x={atRight ? W.right - 6 : W.left + 6} y={textY} fill={color} fontSize={10} fontWeight="bold" textAnchor={atRight ? 'end' : 'start'}>{label}</text>
    </g>
  )
  return (
    <svg viewBox="0 0 760 410" style={{ width: '100%', maxWidth: '760px', display: 'block', background: '#0f172a', borderRadius: '8px' }} role="img" aria-label={alt}>
      <text x={16} y={24} fill={text} fontSize={14} fontWeight="bold">Which lamp would the observer receive as {receivedLabel} light?</text>
      <text x={16} y={42} fill={muted} fontSize={11}>Calculated here (the fall of Part 1): lamp wavelength = {receivedLabel} wavelength ÷ stretch factor.</text>
      {band(EYE_RANGE_NM_NASA.fromNm, EYE_RANGE_NM_NASA.toNm, '#fbbf24', 'visible light (NASA: 380 to 700 nm)', py(EYE_RANGE_NM_NASA.fromNm) - 1, true)}
      {band(10, EYE_RANGE_NM_NASA.fromNm, '#a78bfa', 'ultraviolet (this page’s range: 10 to 380 nm)', py(EYE_RANGE_NM_NASA.fromNm) + 14)}
      {band(XRAY_RANGE_NM.fromNm, XRAY_RANGE_NM.toNm, '#2dd4bf', 'X-rays (NASA: 0.03 to 3 nm)', py(XRAY_RANGE_NM.toNm) + 12)}
      {X_TICKS.map((t) => (
        <g key={t.label}>
          <line x1={px(t.e)} y1={W.top} x2={px(t.e)} y2={W.bottom} stroke="#1e293b" />
          <text x={px(t.e)} y={W.bottom + 15} fill={muted} fontSize={10} textAnchor="middle">{t.label}</text>
        </g>
      ))}
      {yTicks.map((e) => (
        <g key={e}>
          <line x1={W.left} y1={py(10 ** e)} x2={W.right} y2={py(10 ** e)} stroke="#1e293b" />
          <text x={W.left - 6} y={py(10 ** e) + 3} fill={muted} fontSize={10} textAnchor="end">{e === 0 ? '1' : superscript(e)}</text>
        </g>
      ))}
      <text x={(W.left + W.right) / 2} y={W.bottom + 34} fill={muted} fontSize={11} textAnchor="middle">how far the traveler is above the edge, in horizon radii (closer to the right)</text>
      <text x={14} y={(W.top + W.bottom) / 2} fill={muted} fontSize={11} textAnchor="middle" transform={`rotate(-90 14 ${(W.top + W.bottom) / 2})`}>wavelength the lamp must have, in nm</text>
      <polyline points={curveFor(receivedNm)} fill="none" stroke={CURVE} strokeWidth={2.5} />
      <line x1={px(gapExponent)} y1={W.top} x2={px(gapExponent)} y2={W.bottom} stroke={TRIAL} strokeDasharray="2 4" strokeWidth={1.5} />
      <circle cx={px(gapExponent)} cy={py(trial.lampNm)} r={6} fill="none" stroke={TRIAL} strokeWidth={2.5} />
      <text x={px(gapExponent) + (px(gapExponent) > 560 ? -9 : 9)} y={W.bottom - 8} fill={TRIAL} fontSize={10} fontWeight="bold" textAnchor={px(gapExponent) > 560 ? 'end' : 'start'}>your trial distance</text>
      <line x1={W.left} y1={387} x2={W.left + 18} y2={387} stroke={CURVE} strokeWidth={3} />
      <text x={W.left + 24} y={391} fill={text} fontSize={11}>the lamp that arrives as {receivedLabel} light</text>
      <circle cx={W.left + 290} cy={387} r={5} fill="none" stroke={TRIAL} strokeWidth={2} />
      <text x={W.left + 300} y={391} fill={text} fontSize={11}>your trial value</text>
    </svg>
  )
}

function LampSection() {
  const [colorId, setColorId] = useState<'violet' | 'green' | 'red'>('green')
  const [gapExp, setGapExp] = useState<number>(LAMP_GAP_SLIDER.startExponent)
  const received = RECEIVED_COLORS.find((c) => c.id === colorId)!
  const trial = trialLamp(gapExp, received.wavelengthNm)
  const rows = lampNeededRows(LAMP_WAVELENGTH_NM)
  const near = nearHorizonReadings(10)
  return (
    <>
      <p style={paragraph}>
        You found that a green lamp is received redder and redder, and leaves visible light well before the edge. Turn the question around: if you wanted the observer to receive green light from the falling traveler, what lamp would
        the traveler need? The chart answers it. (A daily-life comparison: a rubber band with a wave drawn on it. Stretch the band and the wave gets longer. To end with a wave of a given length after the stretch, you must start with a shorter wave, and the more the band is stretched, the shorter the start must be.)
      </p>
      <LampChart receivedNm={received.wavelengthNm} receivedLabel={received.label} gapExponent={gapExp} />
      <div style={{ ...note, color: 'inherit', fontSize: '0.875rem' }}>
        <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>How to read this picture.</strong></p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          <li><strong>Across the bottom</strong> is how far above the black hole’s edge the traveler is, in horizon radii (the fall of Part 1, released from 10). The left side is early in the fall, the right side is very close to the edge. Each line is ten times closer than the last.</li>
          <li><strong>Up the side</strong> is the wavelength that the lamp must have as it is sent, in nanometers (billionths of a meter). Each line is ten times the one below, so the scale runs from ten-thousandths of a nanometer to a thousand.</li>
          <li><strong>The teal line</strong> is the lamp that the observer would receive as the color you choose below ({received.label}, {received.wavelengthNm} nm). It falls steadily: the nearer the edge, the shorter the lamp must be.</li>
          <li><strong>The shaded bands</strong> are kinds of light: visible light (NASA’s 380 to 700 nm), ultraviolet (this page’s range, 10 to 380 nm) and X-rays (NASA’s 0.03 to 3 nm). Between 3 and 10 nm sources draw the line differently, and below 0.03 nm is shorter than X-rays: gamma rays.</li>
          <li><strong>The pink ring and dotted line</strong> follow the color buttons and the slider below.</li>
        </ul>
        <p style={{ margin: '0.75rem 0 0.25rem' }}>
          <strong>A worked moment.</strong> At {fmt(rows[0].gapInHorizonRadii + 1, 0)} horizon radii from the center the stretch factor is {fmt(rows[0].stretch, 2)}. To arrive as {LAMP_WAVELENGTH_NM} nm green light, the lamp must send {LAMP_WAVELENGTH_NM} ÷ {fmt(rows[0].stretch, 2)} = {nmText(rows[0].lampNm)}: ultraviolet.
          At 0.01 horizon radii above the edge the stretch factor is {fmt(near[0].stretch, 0)}, so the lamp must send {LAMP_WAVELENGTH_NM} ÷ {fmt(near[0].stretch, 0)} = {nmText(rows[3].lampNm)}: X-rays.
        </p>
        <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>What to look for.</strong></p>
        <LookForList
          items={[
            { look: 'Where the teal line crosses the top of the ultraviolet band.', means: `Green arrives as green from a lamp that is already ultraviolet when the traveler is ${fmt(rows[0].gapInHorizonRadii + 1, 0)} radii from the center (${nmText(rows[0].lampNm)}).`, matters: 'The page’s green lamp left visible light early. Here is the same fact from the other side: only a lamp already beyond violet could be received as green.' },
            { look: 'Where the line passes through the X-ray band.', means: `At 0.01 horizon radii above the edge the lamp must be ${nmText(rows[3].lampNm)}, an X-ray; at 0.0001 it must be ${nmText(rows[5].lampNm)}, shorter than any X-ray NASA lists.`, matters: 'Each tenfold closing of the gap needs a tenfold shorter lamp. No ordinary lamp could keep up, which is another way of saying that the wavelength has no limit.' },
            { look: 'That the line has the same shape for violet, green and red.', means: `Only its height changes: a violet ${RECEIVED_COLORS[0].wavelengthNm} nm needs a lamp ${fmt(RECEIVED_COLORS[1].wavelengthNm / RECEIVED_COLORS[0].wavelengthNm, 1)} times shorter than green, and red ${RECEIVED_COLORS[2].wavelengthNm} nm needs one ${fmt(RECEIVED_COLORS[2].wavelengthNm / RECEIVED_COLORS[1].wavelengthNm, 1)} times longer, at every distance.`, matters: 'The stretch factor does not depend on the color of the light. Every color is stretched by the same number, so the whole rainbow shifts together.' },
          ]}
        />
      </div>
      <p style={note}>
        <strong>Where the real picture comes from.</strong> <em>Measured and published:</em> NASA’s ranges for visible light and X-rays (NASA’s electromagnetic-spectrum pages). <em>Calculated here:</em> the teal line, every lamp wavelength and the stretch factors, from this page’s equations for a black hole that does not spin. <em>Imagined for the question:</em> a lamp that sends exactly one wavelength, and the pink trial values. <em>Not claimed:</em> that any real lamp could be built at these wavelengths, or how bright the light would be: brightness is not modelled here.
      </p>

      <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: '1px dashed var(--border-color, #ccc)', borderRadius: '8px' }}>
        <p style={{ margin: '0 0 0.5rem', fontWeight: 'bold' }}>Try a distance (trial values)</p>
        <div role="group" aria-label="Choose the color the observer receives" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
          {RECEIVED_COLORS.map((c) => (
            <button key={c.id} type="button" onClick={() => setColorId(c.id)} aria-pressed={colorId === c.id} className="toggle-button" style={{ padding: '0.35rem 0.8rem', fontWeight: colorId === c.id ? 'bold' : 'normal', border: colorId === c.id ? `2px solid ${TRIAL}` : '1px solid #888', borderRadius: '6px', background: 'transparent', color: 'inherit', cursor: 'pointer' }}>
              Received as {c.label} ({c.wavelengthNm} nm)
            </button>
          ))}
        </div>
        <label style={{ display: 'block', marginBottom: '0.5rem' }}>
          Traveler’s distance above the edge: <strong>{trial.gapInHorizonRadii >= 0.01 ? fmt(trial.gapInHorizonRadii, trial.gapInHorizonRadii < 1 ? 3 : 1).replace(/0+$/, '').replace(/\.$/, '') : trial.gapInHorizonRadii.toExponential(1)} horizon radii</strong>
          <input
            type="range"
            min={LAMP_GAP_SLIDER.minExponent}
            max={LAMP_GAP_SLIDER.maxExponent}
            step={LAMP_GAP_SLIDER.step}
            value={gapExp}
            onChange={(e) => setGapExp(Number(e.target.value))}
            aria-label="Trial distance above the edge, in horizon radii, from about 8 down to a millionth; each step multiplies it by the same amount"
            style={{ display: 'block', width: '100%', maxWidth: '520px' }}
          />
        </label>
        <p style={{ margin: '0 0 0.25rem' }}>
          The stretch factor is <strong>{fmt(trial.stretch, trial.stretch < 100 ? 2 : 0)}</strong>, so the lamp must send <strong>{nmText(trial.lampNm)}</strong>, which is <strong>{bandText(trial.band)}</strong>.
        </p>
        <p style={{ ...note, margin: '0.25rem 0 0' }}>
          These are trial values for the thought experiment: no such lamp exists, and the numbers use this page’s equations for a black hole that does not spin.
        </p>
      </div>

      <div style={{ overflowX: 'auto', maxWidth: '100%', marginTop: '1rem' }}>
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <caption style={{ textAlign: 'left', fontWeight: 'bold', padding: '0.25rem 0.6rem' }}>The lamp needed for the observer to receive {LAMP_WAVELENGTH_NM} nm green light (the fall of Part 1)</caption>
          <thead>
            <tr>
              <th style={cell}>Distance above the edge (horizon radii)</th>
              <th style={cell}>Stretch factor</th>
              <th style={cell}>Lamp wavelength</th>
              <th style={cell}>Kind of light</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.gapInHorizonRadii}>
                <td style={cell}>{r.gapInHorizonRadii >= 0.001 ? r.gapInHorizonRadii : '0.000001'}</td>
                <td style={cell}>{fmt(r.stretch, r.stretch < 100 ? 2 : 0)}</td>
                <td style={cell}>{nmText(r.lampNm)}</td>
                <td style={cell}>{bandText(r.band)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={note}>
        What this table tells us: <strong>what it is</strong>, the lamp a traveler would have to carry for the observer to receive green light, at seven distances. <strong>What it means</strong>: it starts in the ultraviolet at {fmt(rows[0].gapInHorizonRadii + 1, 0)} radii from the center, is an X-ray by 0.01 above the edge and is {nmText(rows[6].lampNm)} by a millionth. <strong>Why it matters</strong>: it shows how large the stretching is in a way that no color name can: you would have to shorten the lamp a hundredfold to keep the observer’s green for each hundredfold closer. These are our calculations; no lamp has been dropped into a black hole.
      </p>
    </>
  )
}

// ---- Section 3: two pictures ----
function EmsDiagram() {
  return (
    <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
      <img
        src={`${BASE}images/black-holes/electromagnetic-spectrum-diagram-nasa.jpg`}
        alt="A diagram titled 'The electromagnetic spectrum' over a landscape. A wave gets shorter from left to right across labelled bands: radio waves, microwaves, infrared, ultraviolet, X-rays and gamma waves. A narrow rainbow beam marks visible light near one millionth of a meter. Round icons below show examples: AM and FM radio, a cell phone, a microwave oven, human bodies radiating heat, a remote control, the eye, a bottle of sunscreen, medical X-rays and nuclear power."
        width={1200}
        height={674}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', width: '760px', height: 'auto', borderRadius: '6px' }}
      />
      <figcaption style={captionStyle}>
        <strong>The whole range of light, from NASA.</strong> NASA’s page says: “Electromagnetic energy travels in waves and spans a broad spectrum from very long radio waves to very short gamma rays.”
        <br />
        <em>Credit: NASA (the “Diagram of the Electromagnetic Spectrum” on NASA Science’s spectrum page; the page prints no separate credit line). NASA’s media guidelines say NASA content generally is not subject to copyright in the United States and may be used for educational or informational purposes, with NASA acknowledged. We used NASA’s image service at 1,200 pixels wide, otherwise unaltered.</em>
        <br />
        <strong>How to read this picture.</strong> <strong>The wavy line</strong> is a light wave that gets shorter from left to right: the distance between crests shrinks. <strong>The black bar with names</strong> marks the kinds of light along the way: radio waves, microwaves, infrared, ultraviolet, X-rays and gamma waves. <strong>The numbers under the bar</strong> are wavelengths in meters: 10² m on the left, 10⁻¹² m on the right, and each step is a factor of ten. <strong>The narrow rainbow beam</strong> is visible light: only a thin slice, near 10⁻⁶ m. <strong>The round icons</strong> show what each kind of light is used for. <strong>The pale shapes behind the wave</strong> show which kinds the Earth’s air lets through.
        <br />
        <strong>A worked moment.</strong> Green light, {LAMP_WAVELENGTH_NM} nm, is 5.5 × 10⁻⁷ m, just left of the rainbow beam’s centre. The page’s lamp, after being stretched {fmt(near[2].stretch, 0)} times (at 0.0001 horizon radii above the edge), would be {nmText(LAMP_WAVELENGTH_NM * near[2].stretch)}: in the microwave band, where the picture shows the microwave oven.
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> how thin the rainbow beam is. <strong>What it means:</strong> visible light is a very narrow slice of all light. <strong>Why it matters:</strong> a lamp stretched by a thousand times leaves it and ends up in a part of the picture that eyes are blind to.
        <br />
        &bull; <strong>Look at</strong> the order of the bands. <strong>What it means:</strong> a stretched wave moves to the left: from green to infrared, microwaves, then radio. <strong>Why it matters:</strong> this is the path the page’s lamp takes in the fall, from visible light to ever longer waves.
        <br />
        &bull; <strong>Look at</strong> the pale “atmosphere opaque” shapes. <strong>What it means:</strong> the air blocks most kinds of light. <strong>Why it matters:</strong> real telescopes on the ground can only watch through the “optical” and “radio” windows, so many kinds of light must be caught from space.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Drawn by NASA:</em> the diagram. <em>Measured:</em> the bands and wavelengths it shows. <em>Calculated here:</em> the stretched wavelength in the worked moment. <em>Not claimed:</em> that the band edges are exact: sources draw them slightly differently (section 6).
      </figcaption>
    </figure>
  )
}
const near = nearHorizonReadings(10)

function EhtPicture() {
  return (
    <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
      <img
        src={`${BASE}images/black-holes/m87-eht-eso1907a.jpg`}
        alt="A blurry ring of glowing orange and yellow light, brightest at the lower left, around a dark round patch in the middle, on a black background."
        width={1280}
        height={746}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', width: '620px', height: 'auto', borderRadius: '6px' }}
      />
      <figcaption style={captionStyle}>
        <strong>M87*, from light that no eye can see.</strong> ESO says the Event Horizon Telescope took its data “at a wavelength of 1.3mm”, during a 2017 campaign.
        <br />
        <em>Credit: EHT Collaboration (CC BY 4.0), via ESO.</em>
        <br />
        <strong>How to read this picture.</strong> <strong>The ring of orange glow</strong> is hot gas around the black hole; <strong>the dark patch</strong> in the middle is where the light is missing. The colors are not the colors of the light itself: 1.3 mm is {fmt(timesLongerThanGreen(EHT_OBSERVING_WAVELENGTH_NM), 0)} times green light’s wavelength, far beyond what the eye can see, so the picture needs some choice of colors to show it. The pages we read do not say how the colors were chosen.
        <br />
        <strong>A worked moment.</strong> 1.3 mm is 1,300,000 nm. Divided by {LAMP_WAVELENGTH_NM} nm that is about {fmt(timesLongerThanGreen(EHT_OBSERVING_WAVELENGTH_NM), 0)}. Compare the page’s lamp: after being stretched {fmt(near[2].stretch, 0)} times, at 0.0001 horizon radii above the edge, green light arrives at {nmText(LAMP_WAVELENGTH_NM * near[2].stretch)}, in the same band of the spectrum, though the EHT’s picture is not of a falling lamp.
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> the colors. <strong>What it means:</strong> they are a way to show brightness in light we cannot see. <strong>Why it matters:</strong> a black hole’s picture is a translation, not a photograph in the ordinary sense.
        <br />
        &bull; <strong>Look at</strong> the dark patch. <strong>What it means:</strong> it is where no light reached the telescopes. <strong>Why it matters:</strong> it is the capture circle you met in Black Holes 4, not the black hole itself.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> the data (the EHT Collaboration, observing at 1.3 mm). <em>Processed:</em> the colors, by the credited team. <em>Calculated here:</em> the ratio 1.3 mm to green light and the stretched wavelength. <em>Not claimed:</em> that the picture’s light was shifted by falling: it comes from gas near the black hole, and how its wavelength is related to the gas’s own is not covered here.
      </figcaption>
    </figure>
  )
}

const LINKS = [
  { href: 'https://science.nasa.gov/ems/11_xrays/', label: 'NASA: “X-rays”', what: 'the electromagnetic-spectrum page for X-rays: wavelengths “between 0.03 and 3 nanometers”.' },
  { href: 'https://science.nasa.gov/ems/12_gammarays/', label: 'NASA: “Gamma Rays”', what: 'the page for the shortest waves, which names “regions around black holes” among their sources.' },
  { href: 'https://www.esa.int/Science_Exploration/Space_Science/Planck/Planck_and_the_cosmic_microwave_background', label: 'ESA: “Planck and the cosmic microwave background”', what: 'the oldest light in the universe, whose wavelengths “have grown” to roughly 1 millimetre.' },
]

function Timeline() {
  const items: { when: string; what: string; src: string }[] = [
    { when: '13 Dec 2005', what: 'ESA/Hubble reports light from the white dwarf Sirius B “stretched to longer, redder wavelengths of light”.', src: 'ESA/Hubble heic0516' },
    { when: '2018', what: 'ESO’s GRAVITY measures the shift of light from the star S2 passing Sagittarius A*.', src: 'ESO eso1825' },
    { when: '10 Apr 2019', what: 'ESO and the EHT show M87*, taken at a wavelength of 1.3 mm.', src: 'ESO eso1907' },
    { when: '22 Oct 2020', what: 'NASA’s Chandra page reports X-ray signatures shifted to redder wavelengths in a neutron-star double system.', src: 'NASA Chandra' },
    { when: '28 Jan 2026', what: 'XRISM reports light close to a black hole whose wavelengths are altered by intense gravity.', src: 'XRISM (JAXA)' },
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

export function ColorOfTheFallFieldGuide() {
  const rows = lampNeededRows(LAMP_WAVELENGTH_NM)
  return (
    <div style={{ marginTop: '2rem', padding: '1.25rem', border: `2px solid ${GUIDE}`, borderRadius: '10px', backgroundColor: 'rgba(124, 58, 237, 0.04)' }} data-testid="color-of-the-fall-field-guide">
      <h3 style={{ marginTop: 0, color: GUIDE }}>The Color of the Fall field guide</h3>
      <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
        You watched a green lamp turn redder and redder as the traveler fell. This guide asks what lamp would be needed to keep the observer’s color, what real black-hole pictures and real measurements show about the colors of light, and where the sources and this page’s numbers differ.
        It sorts popular ideas into myth, fact and open question. Seven short sections, with a chart of its own, a slider, a table and two pictures. Every item is marked as a measurement, a calculation made on this page, or something still open.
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
              <td style={cell}>“A lamp falling toward you would look bluer, like something rushing at you.”</td>
              <td style={cell}><strong>Myth, here</strong></td>
              <td style={cell}>The traveler is falling <em>away</em> from the observer, and gravity also slows their clock, so the light arrives redder (the tutor’s points 2 to 4). A source moving toward you would be bluer; that is a different case.</td>
            </tr>
            <tr>
              <td style={cell}>“Pictures of black holes show their true colors.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>ESO says the EHT picture was made “at a wavelength of 1.3mm”, about {fmt(timesLongerThanGreen(EHT_OBSERVING_WAVELENGTH_NM), 0)} times green light’s. The eye detects 380 to 700 nm (NASA), so the colors in the picture cannot be the light’s own.</td>
            </tr>
            <tr>
              <td style={cell}>“Gravity can change the color of light.”</td>
              <td style={cell}><strong>Fact, measured</strong></td>
              <td style={cell}>ESA/Hubble: light from the white dwarf Sirius B “stretched to longer, redder wavelengths of light”. ESO’s GRAVITY measured the shift of the star S2 near Sagittarius A*. NASA’s Chandra reported shifted X-ray lines in a neutron-star pair. These are small shifts, measured from outside the edge.</td>
            </tr>
            <tr>
              <td style={cell}>“It is the same redshift as distant galaxies.”</td>
              <td style={cell}><strong>Related, not the same</strong></td>
              <td style={cell}>ESA says the oldest light’s wavelengths have grown to roughly 1 millimetre “due to the expansion of space”. On this page the stretch has two other causes: gravity and the traveler’s motion (the tutor’s point 3). Same word, different mechanisms.</td>
            </tr>
            <tr>
              <td style={cell}>“Light from just above the edge would be extremely red and dim.”</td>
              <td style={cell}><strong>Partly outside this page</strong></td>
              <td style={cell}>NASA Goddard’s page says “extremely red and dim”. This page models the wavelength, not the brightness, so it supports “red, then beyond red” and says nothing about “dim” (section 6).</td>
            </tr>
            <tr>
              <td style={cell}>“Someone has watched a lamp fall toward a black hole’s edge.”</td>
              <td style={cell}><strong>Still a mystery</strong></td>
              <td style={cell}>No. The measured shifts are small, or from gas moving fast and far outside the edge. The page’s near-edge wavelengths are what the equations give.</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={2} title="Which lamp would the observer receive as green light?">
        <Label kind="page-numbers" />
        <LampSection />
      </Section>

      <Section n={3} title="The range of light, and a black hole seen in light we cannot see">
        <Label kind="measured" />
        <p style={paragraph}>
          Two pictures: NASA’s diagram of every kind of light, and the EHT’s picture of M87*, made at 1.3 mm. Together they show how small a slice of light the eye uses.
        </p>
        <EmsDiagram />
        <EhtPicture />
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
            <tr><td style={cell}>Gravity stretches the wavelength of light that climbs out of it</td><td style={cell}>Sirius B (Hubble, 2005), S2 (GRAVITY, 2018), a neutron-star pair (Chandra, 2020)</td><td style={cell}><strong>Measured</strong>, as small shifts</td></tr>
            <tr><td style={cell}>The EHT’s M87* picture was made at 1.3 mm</td><td style={cell}>ESO’s release (2019)</td><td style={cell}><strong>Measured</strong></td></tr>
            <tr><td style={cell}>A lamp’s wavelength is stretched without limit near the edge, so the needed lamp is {nmText(rows[5].lampNm)} at 0.0001 above it</td><td style={cell}>This page’s equations (Einstein’s theory, a black hole that does not spin, a lamp sending one wavelength straight outward)</td><td style={cell}><strong>A prediction and our calculation</strong>; nobody has watched it</td></tr>
            <tr><td style={cell}>How bright the stretched light is</td><td style={cell}>Not modelled here</td><td style={cell}><strong>Not covered</strong></td></tr>
          </tbody>
        </table>
      </Section>

      <Section n={6} title="Where the sources differ, and what this guide does not tell you">
        <Label kind="debated" />
        <ul style={{ margin: 0, paddingLeft: '1.25rem', lineHeight: 1.6 }}>
          <li><strong>Where visible light ends.</strong> This page’s range ends at 750 nm; NASA’s spectrum page says the eye detects “from 380 to 700 nanometers”. With NASA’s edge the page’s green lamp leaves visible light a little earlier than the page says. The page’s own tutor already notes that 750 is a convention.</li>
          <li><strong>X-ray and ultraviolet edges.</strong> NASA gives X-rays as 0.03 to 3 nm and gives no number for gamma rays; this page’s ultraviolet range runs down to 10 nm. Between 3 and 10 nm the sources do not join up, so the guide says so and does not choose.</li>
          <li><strong>“Dim”.</strong> NASA Goddard’s page says light from just above the edge looks “extremely red and dim”; NASA’s 2024 page says the image would “slow and then seem to freeze”; the 1995 FAQ says more about the light itself than its timing. This page models only the wavelength, so it can neither support nor dispute the word “dim”.</li>
          <li><strong>One wavelength.</strong> A real lamp sends many wavelengths at once; the page’s lamp sends one.</li>
          <li><strong>The EHT’s own colors.</strong> The pages we read do not say how the colors in the picture were chosen, so the guide only says they cannot be the light’s own.</li>
          <li><strong>Not covered:</strong> brightness, a camera’s view, a spinning black hole (Black Holes 8), anything inside the edge. No plain NASA, ESA or ESO page says the stretching has no limit toward the edge. Not read: the full papers, NASA’s Scientific Visualization Studio pages, the EHT’s own colour notes.</li>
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
        <strong>Source note.</strong> Read on 18 December 2026 as raw text through helpers: NASA’s electromagnetic-spectrum pages for visible light, X-rays, gamma rays and the overview (and its diagram); ESO’s eso1907 (10 April 2019); ESA’s Planck page; NASA’s media guidelines. Read earlier (1 December 2026) and kept: ESA/Hubble heic0516, ESO eso1825, NASA Chandra’s 2020 page, XRISM’s January 2026 page, NASA Goddard “Anatomy of Black Holes”, NASA’s 2024 visualization page, the 1995 FAQ.
        Not read: the full text of any paper; NASA’s ultraviolet page gives no wavelength range, so this page’s 10 to 380 nm is its own convention. The stretch factors and lamp wavelengths are this page’s own calculations.
      </p>
    </div>
  )
}
