import { useState } from 'react'
import type { ReactNode } from 'react'
import { OBJECT_PRESETS, horizonRadiusKm } from '../physics/blackHoleSizeExperiment'
import {
  BLACK_HOLE_PRESETS,
  CRITICAL_AIM_IN_HORIZON_RADII,
  KM_PER_LIGHT_YEAR,
  PHOTON_SPHERE_IN_HORIZON_RADII,
  SHADOW_SLIDERS,
  shadowRows,
  trialShadow,
  weakFieldBendArcsecondsAtKm,
  weakFieldBendAtSunEdgeArcseconds,
} from '../physics/lightNearBlackHoleExperiment'
import type { ShadowRow } from '../physics/lightNearBlackHoleExperiment'
import { ExternalLink } from './TidalEffectExperiment'
import { LookForList } from './WideBinariesExperiment'

// Black Holes, Experiment 4: "The Light Near a Black Hole field guide" (Step 10, 17 December 2026), shown after the tutor's explanation so that it gives away
// nothing before the learner has guessed (CLAUDE.md §12). Draft wording: docs/audit/black-holes-and-strong-gravity/04-fieldguide-draft-wording.md
// (owner's standing "approve all defaults", 15 December 2026). Every number comes from the physics module (CLAUDE.md §9). Two NASA pictures are shown, read on
// 17 December 2026 from NASA's own pages (NASA's media guidelines allow educational use with NASA acknowledged). ESO's eso1907, eso2208 and eso2408 and the abstracts of
// two papers on arXiv were read as raw text.

const BASE = import.meta.env.BASE_URL
const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const note = { fontSize: '0.8125rem', margin: '0.5rem 0 0', color: 'var(--text-muted)' } as const
const cell = { padding: '0.35rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const, verticalAlign: 'top' as const }
const captionStyle = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' } as const
const fmt = (n: number, digits = 0) => n.toLocaleString('en-US', { maximumFractionDigits: digits, minimumFractionDigits: digits })
// A small angle written so that it reads: 49.6, 0.0055, 0.00048.
export function microarcsecondsText(v: number): string {
  if (v >= 1000) return fmt(v, 0)
  if (v >= 10) return fmt(v, 1)
  if (v >= 1) return fmt(v, 2)
  if (v >= 0.001) return fmt(v, 4)
  return v.toExponential(1).replace('e-', ' × 10⁻').replace(/⁻(\d)/, (_, d: string) => `⁻${'⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)]}`)
}
// A big count written the short way: 6,500,000,000 -> "6.5 billion", 4,000,000 -> "4 million", 27,000 -> "27,000".
export function compactCount(n: number): string {
  if (n >= 1e9) return `${fmt(n / 1e9, n / 1e9 >= 10 ? 0 : 1).replace(/\.0$/, '')} billion`
  if (n >= 1e6) return `${fmt(n / 1e6, n / 1e6 >= 10 ? 0 : 1).replace(/\.0$/, '')} million`
  return fmt(n, n < 100 ? 1 : 0).replace(/\.0$/, '')
}
// "about 9,000 times smaller" written without false precision.
export function timesText(v: number): string {
  if (v >= 100) return fmt(Number(v.toPrecision(2)))
  return fmt(v, 1)
}
// How wide something is compared with a reference, in plain words: "2.3 times as wide as", "70% as wide as", "about 1/15,000 as wide as".
export function widthComparisonText(ratio: number): string {
  if (ratio >= 1.05) return `${timesText(ratio)} times as wide as`
  if (ratio >= 0.95) return 'about the same width as'
  if (ratio >= 0.1) return `${fmt(ratio * 100, 0)}% as wide as`
  return `about 1/${timesText(1 / ratio)} as wide as`
}

const SHADOW = '#a78bfa'
const RING = '#2dd4bf'
const TRIAL = '#f472b6'
const IMAGINED = '#fbbf24'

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

// ---- Section 2: our own picture, "How big does a black hole's dark patch look from here?" ----
const C = { left: 250, right: 720, top: 70, rowStep: 50, minLog: -4, maxLog: 2 }
const cx = (microarcseconds: number) => C.left + ((Math.log10(microarcseconds) - C.minLog) / (C.maxLog - C.minLog)) * (C.right - C.left)

function SizeChart({ rows, trialMicroarcseconds }: { rows: ShadowRow[]; trialMicroarcseconds: number }) {
  const text = '#e5e7eb'
  const muted = '#9ca3af'
  const ticks = [-4, -3, -2, -1, 0, 1, 2]
  const bottom = C.top + rows.length * C.rowStep
  const alt = `A chart on a logarithmic scale. Across the bottom: the angle across a black hole's dark patch as seen from here, in millionths of an arcsecond, from one ten-thousandth to 100. One bar for each black hole: ${rows.map((r) => `${r.object.label}, ${microarcsecondsText(r.shadowMicroarcseconds)}${r.ringMicroarcseconds.length ? `, with measured ring${r.ringMicroarcseconds.length > 1 ? 's' : ''} of ${r.ringMicroarcseconds.map((m) => `${m.diameter} plus or minus ${m.uncertainty}`).join(' and ')}` : ''}`).join('; ')}.`
  return (
    <svg viewBox={`0 0 760 ${bottom + 90}`} style={{ width: '100%', maxWidth: '760px', display: 'block', background: '#0f172a', borderRadius: '8px' }} role="img" aria-label={alt}>
      <text x={16} y={24} fill={text} fontSize={14} fontWeight="bold">How big does a black hole’s dark patch look from Earth?</text>
      <text x={16} y={42} fill={muted} fontSize={11}>Violet bars: the page’s capture circle, turned into an angle (calculated here). Teal marks: the rings the Event Horizon Telescope measured.</text>
      {ticks.map((t) => (
        <g key={t}>
          <line x1={cx(10 ** t)} y1={C.top - 10} x2={cx(10 ** t)} y2={bottom} stroke="#1e293b" />
          <text x={cx(10 ** t)} y={bottom + 16} fill={muted} fontSize={10} textAnchor="middle">{t === 0 ? '1' : t > 0 ? `${10 ** t}` : `10⁻${'⁰¹²³⁴⁵⁶⁷⁸⁹'[-t]}`}</text>
        </g>
      ))}
      <line x1={C.left} y1={bottom} x2={C.right} y2={bottom} stroke={muted} />
      <text x={(C.left + C.right) / 2} y={bottom + 34} fill={muted} fontSize={11} textAnchor="middle">angle across the dark patch, in millionths of an arcsecond (each line is ten times the last)</text>
      {rows.map((r, i) => {
        const y = C.top + i * C.rowStep
        const color = r.object.real ? SHADOW : IMAGINED
        return (
          <g key={r.object.id}>
            <text x={C.left - 10} y={y + 16} fill={text} fontSize={11} fontWeight="bold" textAnchor="end">{r.object.label.length > 30 ? r.object.label.slice(0, 30) + '…' : r.object.label}</text>
            <text x={C.left - 10} y={y + 30} fill={muted} fontSize={10} textAnchor="end">{r.object.label.length > 30 ? r.object.label.slice(30) : `${compactCount(r.object.massSolarMasses)} Suns, ${compactCount(r.object.distanceLightYears)} ly`}</text>
            <rect x={C.left} y={y + 6} width={Math.max(2, cx(r.shadowMicroarcseconds) - C.left)} height={18} fill={color} opacity={0.85} />
            <text x={Math.max(cx(r.shadowMicroarcseconds), ...r.ringMicroarcseconds.map((m) => cx(m.diameter + m.uncertainty))) + 8} y={y + 20} fill={color} fontSize={11} fontWeight="bold">{microarcsecondsText(r.shadowMicroarcseconds)}</text>
            {r.ringMicroarcseconds.map((ring, k) => (
              <g key={k}>
                <line x1={cx(ring.diameter - ring.uncertainty)} y1={y + 15 + (k - (r.ringMicroarcseconds.length - 1) / 2) * 8} x2={cx(ring.diameter + ring.uncertainty)} y2={y + 15 + (k - (r.ringMicroarcseconds.length - 1) / 2) * 8} stroke={RING} strokeWidth={2} />
                <circle cx={cx(ring.diameter)} cy={y + 15 + (k - (r.ringMicroarcseconds.length - 1) / 2) * 8} r={4} fill={RING} stroke="#0f172a" strokeWidth={1} />
              </g>
            ))}
          </g>
        )
      })}
      <line x1={cx(trialMicroarcseconds)} y1={C.top - 10} x2={cx(trialMicroarcseconds)} y2={bottom} stroke={TRIAL} strokeDasharray="2 4" strokeWidth={1.5} />
      <circle cx={cx(trialMicroarcseconds)} cy={C.top - 10} r={5} fill="none" stroke={TRIAL} strokeWidth={2.5} />
      <text x={cx(trialMicroarcseconds) + (cx(trialMicroarcseconds) > 600 ? -8 : 8)} y={C.top - 14} fill={TRIAL} fontSize={10} fontWeight="bold" textAnchor={cx(trialMicroarcseconds) > 600 ? 'end' : 'start'}>your trial black hole</text>
      <rect x={C.left} y={bottom + 50} width={14} height={10} fill={SHADOW} />
      <text x={C.left + 20} y={bottom + 59} fill={text} fontSize={11}>real black hole, calculated</text>
      <rect x={C.left + 190} y={bottom + 50} width={14} height={10} fill={IMAGINED} />
      <text x={C.left + 210} y={bottom + 59} fill={text} fontSize={11}>imagined, calculated</text>
      <circle cx={C.left + 365} cy={bottom + 55} r={4} fill={RING} />
      <text x={C.left + 375} y={bottom + 59} fill={text} fontSize={11}>EHT ring, measured</text>
    </svg>
  )
}

function SizeSection() {
  const rows = shadowRows()
  const m87 = rows.find((r) => r.object.id === 'm87')!
  const sgr = rows.find((r) => r.object.id === 'sgr-a-star')!
  const bh3 = rows.find((r) => r.object.id === 'gaia-bh3')!
  const [massExp, setMassExp] = useState<number>(SHADOW_SLIDERS.mass.startExponent)
  const [distExp, setDistExp] = useState<number>(SHADOW_SLIDERS.distance.startExponent)
  const trial = trialShadow(massExp, distExp)
  const sunBend = weakFieldBendAtSunEdgeArcseconds()
  const sgrRadiusKm = horizonRadiusKm(sgr.object.massSolarMasses)
  const sgrCircleKm = 2 * CRITICAL_AIM_IN_HORIZON_RADII * sgrRadiusKm
  const sgrDistanceKm = sgr.object.distanceLightYears * KM_PER_LIGHT_YEAR
  const sunRadiusKm = OBJECT_PRESETS.find((p) => p.id === 'sun')!.realRadiusKm as number
  const pageSgrMassForTable = BLACK_HOLE_PRESETS.find((p) => p.id === 'sgr-a-star')!.massSolarMasses
  return (
    <>
      <p style={paragraph}>
        You found that light aimed within {fmt(CRITICAL_AIM_IN_HORIZON_RADII, 2)} horizon radii is captured. Seen from far away, that capture circle is the dark patch in the middle of
        the Event Horizon Telescope’s pictures. ESO calls it a “shadow”. Its size on the sky depends on two things: how big the black hole is, and how far away. The chart turns your page’s number into
        an angle, so that you can set it beside the sizes the EHT measured, and beside the black holes that no telescope can picture.
        (A daily-life comparison: a coin held at arm’s length. A big coin far away and a small coin close up can look the same size. What the eye sees is the angle across it.)
      </p>
      <SizeChart rows={rows} trialMicroarcseconds={trial.microarcseconds} />
      <div style={{ ...note, color: 'inherit', fontSize: '0.875rem' }}>
        <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>How to read this picture.</strong></p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          <li><strong>Across the bottom</strong> is an angle on the sky: how wide something looks, in <strong>millionths of an arcsecond</strong>. An arcsecond is 1/3,600 of a degree, so a millionth of one is a very small angle. Each line is ten times the one before, so the scale runs from one ten-thousandth to 100. Because of that, a bar that looks twice as long is not twice the angle: it is far more.</li>
          <li><strong>Each row</strong> is one black hole. Under its name are its mass in Suns and its distance in light-years. <strong>The violet bar</strong> is the angle across its capture circle, from this page’s formula: twice {fmt(CRITICAL_AIM_IN_HORIZON_RADII, 2)} horizon radii, divided by the distance. <strong>The amber bar</strong> is the same for an imagined black hole that no one has found.</li>
          <li><strong>The teal dots with a line</strong> are the ring diameters the EHT measured (M87* twice, in 2019 and in a later analysis; Sagittarius A* once), with their error bars, which are too short to see on this scale (the table gives them). Only these two black holes have one.</li>
          <li><strong>The pink ring and dotted line</strong> follow the two sliders below.</li>
        </ul>
        <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>A worked moment.</strong> With {fmt(sgr.object.massSolarMasses / 1e6)} million Suns, Sagittarius A*’s horizon radius is about {fmt(sgrRadiusKm / 1e6, 1)} million km. The capture circle is 2 × {fmt(CRITICAL_AIM_IN_HORIZON_RADII, 2)} × that ≈ {fmt(sgrCircleKm / 1e6)} million km across. ESO says it is “about 27 000 light-years” away, which is about {fmt(sgrDistanceKm / 1e15, 1)} × 10¹⁵ km. Dividing the width by the distance gives a tiny angle, about {microarcsecondsText(sgr.shadowMicroarcseconds)} millionths of an arcsecond (calculated here). ESO’s own picture of the size: “about the same size in the sky as a doughnut on the Moon”.</p>
        <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>What to look for.</strong></p>
        <LookForList
          items={[
            { look: 'The two teal dots against their violet bars.', means: `This page’s capture circle for M87* is ${microarcsecondsText(m87.shadowMicroarcseconds)}, and the EHT ring measured ${m87.ringMicroarcseconds[0].diameter} ± ${m87.ringMicroarcseconds[0].uncertainty} (2019) and ${m87.ringMicroarcseconds[1].diameter} ± ${m87.ringMicroarcseconds[1].uncertainty} (later). For Sagittarius A* it is ${microarcsecondsText(sgr.shadowMicroarcseconds)} against ${sgr.ringMicroarcseconds[0].diameter} ± ${sgr.ringMicroarcseconds[0].uncertainty}.`, matters: 'A number from a page about a thought experiment lands within about a tenth of what a planet-sized telescope measured. That is the strong-gravity bending of light, checked against the real thing.' },
            { look: 'That every teal dot is a little to the right of its violet bar.', means: `The measured rings are ${fmt(m87.ringAboveShadowPercent[0], 0)}% and ${fmt(m87.ringAboveShadowPercent[1], 0)}% larger than the capture circle for M87*, and ${fmt(sgr.ringAboveShadowPercent[0], 0)}% for Sagittarius A*.`, matters: 'They are not meant to match exactly: the ring is glowing gas around the dark patch, and the masses and distances are themselves only known to a few percent. The pages we read do not say how much of the gap each reason explains.' },
            { look: 'The three bars for stellar-mass black holes, far to the left.', means: `Gaia BH3 (33 Suns, 2,000 light-years) would look ${microarcsecondsText(bh3.shadowMicroarcseconds)} millionths of an arcsecond across, about ${timesText(bh3.timesSmallerThanSagittariusA)} times smaller than Sagittarius A*’s. The lensing black hole is smaller still.`, matters: 'This is why only two black holes have a picture. The nearest stellar-mass black holes are close, but they are tiny. The lensing method of section 3 is how the unseen ones are found.' },
            { look: 'The violet bar for Sagittarius A*, and the doughnut.', means: 'A doughnut on the Moon is the size of this dark patch on our sky.', matters: 'It shows how extreme the EHT’s job was: it linked radio telescopes across the Earth to make one the size of the planet, to see something this small.' },
          ]}
        />
      </div>
      <p style={note}>
        <strong>Where the real picture comes from.</strong> <em>Measured and published:</em> the masses and distances (ESO eso1907, eso2208, eso2408; NASA), and the ring diameters (the EHT’s papers, from their abstracts). <em>Calculated here:</em> every violet and amber bar, from this page’s critical aim distance. <em>Imagined for the question:</em> the amber bar. <em>Not claimed:</em> that the dark patch is exactly the capture circle (it is the standard prediction for a black hole that does not spin), or that the page’s formula was tested on these rings, which is a check, not a test.
      </p>

      <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: '1px dashed var(--border-color, #ccc)', borderRadius: '8px' }}>
        <p style={{ margin: '0 0 0.5rem', fontWeight: 'bold' }}>Try a black hole (trial values)</p>
        <label style={{ display: 'block', marginBottom: '0.5rem' }}>
          Mass: <strong>{trial.massSolarMasses < 1000 ? fmt(trial.massSolarMasses, trial.massSolarMasses < 10 ? 1 : 0) : fmt(trial.massSolarMasses)} Suns</strong>
          <input
            type="range"
            min={SHADOW_SLIDERS.mass.minExponent}
            max={SHADOW_SLIDERS.mass.maxExponent}
            step={SHADOW_SLIDERS.mass.step}
            value={massExp}
            onChange={(e) => setMassExp(Number(e.target.value))}
            aria-label="Trial mass in Suns, from 1 to ten billion; each step multiplies it by the same amount"
            style={{ display: 'block', width: '100%', maxWidth: '520px' }}
          />
        </label>
        <label style={{ display: 'block', marginBottom: '0.5rem' }}>
          Distance: <strong>{fmt(trial.distanceLightYears)} light-years</strong>
          <input
            type="range"
            min={SHADOW_SLIDERS.distance.minExponent}
            max={SHADOW_SLIDERS.distance.maxExponent}
            step={SHADOW_SLIDERS.distance.step}
            value={distExp}
            onChange={(e) => setDistExp(Number(e.target.value))}
            aria-label="Trial distance in light-years, from 100 to a hundred million; each step multiplies it by the same amount"
            style={{ display: 'block', width: '100%', maxWidth: '520px' }}
          />
        </label>
        <p style={{ margin: '0 0 0.25rem' }}>
          Its capture circle would look <strong>{microarcsecondsText(trial.microarcseconds)} millionths of an arcsecond</strong> across: <strong>{widthComparisonText(trial.comparedWithSagittariusA)}</strong> Sagittarius A*’s dark patch ({microarcsecondsText(sgr.shadowMicroarcseconds)}).
        </p>
        <p style={{ ...note, margin: '0.25rem 0 0' }}>
          These are trial values for the thought experiment: they do not say that a black hole of that mass exists at that distance. They use this page’s formula for a black hole that does not spin.
        </p>
      </div>

      <div style={{ overflowX: 'auto', maxWidth: '100%', marginTop: '1rem' }}>
      <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
        <caption style={{ textAlign: 'left', fontWeight: 'bold', padding: '0.25rem 0.6rem' }}>Five black holes, and how big their dark patches look from Earth (angles in millionths of an arcsecond)</caption>
        <thead>
          <tr>
            <th style={cell}>Black hole</th>
            <th style={cell}>Mass and distance</th>
            <th style={cell}>Capture circle (calculated)</th>
            <th style={cell}>Measured ring, and how much larger it is</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.object.id}>
              <td style={cell}>{r.object.label}{r.object.real ? '' : ' (imagined)'}</td>
              <td style={cell}>{compactCount(r.object.massSolarMasses)} Suns, {compactCount(r.object.distanceLightYears)} light-years</td>
              <td style={cell}>{microarcsecondsText(r.shadowMicroarcseconds)}</td>
              <td style={cell}>
                {r.ringMicroarcseconds.length
                  ? r.ringMicroarcseconds.map((m, k) => `${m.diameter} ± ${m.uncertainty} (${fmt(r.ringAboveShadowPercent[k], 0)}% larger)`).join(' and ')
                  : 'none (not imaged)'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
      <p style={note}>
        What this table tells us: <strong>what it is</strong>, this page’s capture circle for five black holes, with the two measured rings beside it. <strong>What it means</strong>: for both imaged black holes the ring is a few to about ten percent wider than the capture circle, and the three stellar-mass ones are thousands of times smaller. <strong>Why it matters</strong>: the page’s formula gets the size of the biggest real dark patches about right, which supports the picture of capture you built, and it explains why the black holes we know best cannot be photographed. The ring and the circle are not the same thing, so no “agreement to the digit” is claimed. Masses and distances are the ESO figures for M87* and Sagittarius A* ({fmt(sgr.object.massSolarMasses / 1e6)} million Suns, not this page’s {fmt(pageSgrMassForTable / 1e6, 1)}). A far-away bend works the same for a star and a black hole of the same mass: the Sun’s edge bends light by {fmt(sunBend, 2)} arcseconds, and {fmt(weakFieldBendArcsecondsAtKm(1, sunRadiusKm), 2)} arcseconds is what a 1-Sun black hole would bend light by at the same aim .
      </p>
      <p style={note}>
        The photon sphere sits at {fmt(PHOTON_SPHERE_IN_HORIZON_RADII, 1)} horizon radii and the capture circle’s radius at {fmt(CRITICAL_AIM_IN_HORIZON_RADII, 2)}: the capture circle is wider because light aimed to graze the photon sphere must come in from farther out (the tutor’s points 5 and 6).
      </p>
    </>
  )
}

// ---- Section 3: two NASA pictures ----
function LensIllustration() {
  return (
    <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
      <img
        src={`${BASE}images/black-holes/isolated-black-hole-lensing-illustration-nasa-olmsted.jpg`}
        alt="A dark illustration headed 'Hubble Measures Deflection of Starlight by a Foreground Black Hole'. A tilted grid forms a funnel that ends in a point labelled 'Black Hole', with the Hubble Space Telescope at the lower left. Two glowing blue lines run from the top: one curves down into the funnel and comes back out to Hubble, and a straight one runs from a star labelled 'Observed star position' to Hubble. A second star, 'Real star position', sits to the right of the first."
        width={1200}
        height={675}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', width: '760px', height: 'auto', borderRadius: '6px' }}
      />
      <figcaption style={captionStyle}>
        <strong>Starlight deflected by a black hole, drawn.</strong> NASA’s caption: “This illustration reveals how the gravity of a black hole warps space and bends the light of a distant star behind it. A black hole is the crushed remnant of a massive star that exploded as a supernova. The black hole traps light due to its intense gravitational field, hence it cannot be seen directly.” NASA adds that Hubble “goes hunting for these black holes by looking for distortion in starlight as the black hole drifts in front of background stars”.
        <br />
        <em>Credit: NASA, ESA, STScI, Joseph Olmsted. From NASA’s page for the image, release date 10 June 2022. NASA’s media guidelines say NASA content may be used for educational purposes with NASA acknowledged. We used NASA’s image service at 1,200 pixels wide (NASA lists a 1,920 by 1,080 original), otherwise unaltered.</em>
        <br />
        <strong>How to read this picture.</strong> <strong>The funnel</strong> is the artist’s way of drawing warped space around the black hole, which sits at its tip, labelled “Black Hole”. <strong>The star labelled “Real star position”</strong> is where the star truly is. <strong>The blue line that bends into the funnel and back out</strong> is the star’s light, bent as it passes the black hole on the way to Hubble (the small telescope at the lower left). <strong>The star labelled “Observed star position”</strong> is where the star seems to be: Hubble sees the light arriving along the straight blue line, so the star looks displaced. The picture is a drawing: the size of the funnel and the bend are not to scale.
        <br />
        <strong>A worked moment.</strong> The bend of light that passes far from a mass is 2 r_s ÷ b, as in this page (b is the aim distance). A light ray grazing the Sun bends {fmt(weakFieldBendAtSunEdgeArcseconds(), 2)} arcseconds. NASA’s page for the Hubble photograph says an estimated 100 million isolated black holes roam our galaxy, each a faint needle for such a search.
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> the two labelled star positions. <strong>What it means:</strong> bent light makes a star appear in a slightly different place from where it is. <strong>Why it matters:</strong> a shift that small is how the black hole is found: it is the same bending as in the pictures above, at a larger aim distance.
        <br />
        &bull; <strong>Look at</strong> the curved blue line. <strong>What it means:</strong> the light never touches the black hole. It passes at some aim distance and is bent a little, like the long-aim beams in Part 1. <strong>Why it matters:</strong> this is the weak end of the page’s graph, the part ordinary gravity gets right.
        <br />
        &bull; <strong>Look at</strong> what the picture leaves out. <strong>What it means:</strong> it shows only one bent path, and no capture. <strong>Why it matters:</strong> the capture and the swinging beams of this page are for light aimed much closer, at a few horizon radii, which no telescope has yet seen as a single beam.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Drawn by the credited artist:</em> everything you see, to illustrate the idea. <em>Measured:</em> the idea itself, the shift in the star’s position that Hubble measured over several years (Sahu and colleagues, arXiv 2201.13296). <em>Calculated here:</em> the Sun’s bend. <em>Not claimed:</em> that the funnel or the paths are to scale.
      </figcaption>
    </figure>
  )
}

function HubblePhoto() {
  return (
    <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
      <img
        src={`${BASE}images/black-holes/microlensing-black-hole-hubble-nasa-sahu.jpg`}
        alt="A dense field of thousands of stars, white, blue and gold, on black, headed 'Microlensing Black Hole'. A tiny white square near the middle is joined by thin lines to four square close-ups along the bottom, dated Aug 8, 2011, Oct 31, 2011, Sep 9, 2012 and Aug 29, 2017. In each close-up a white arrow points to one star beside a larger, brighter one."
        width={1200}
        height={959}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', width: '620px', height: 'auto', borderRadius: '6px' }}
      />
      <figcaption style={captionStyle}>
        <strong>The star that brightened, from Hubble.</strong> NASA’s caption: “The arrow points to a star that momentarily brightened, as first captured by Hubble beginning in August, 2011. This was caused by a foreground black hole drifting in front of the star, along our line-of-sight. The star brightened and then subsequently faded back to its normal brightness as the black hole passed by. Because a black hole doesn’t emit or reflect light, it cannot be directly observed. But its unique thumbprint on the fabric of space can be measured through these so-called microlensing events.”
        <br />
        <em>Credit: NASA, ESA, Kailash Sahu (STScI); Image Processing: Joseph DePasquale (STScI). NASA lists the object at about 5,000 light-years. NASA’s media guidelines say NASA content may be used for educational purposes with NASA acknowledged. We used NASA’s image service at 1,200 pixels wide (NASA lists a 1,666 by 1,332 original), otherwise unaltered.</em>
        <br />
        <strong>How to read this picture.</strong> <strong>The big field of stars</strong> is a Hubble photograph toward the centre of our galaxy, where the sky is crowded. <strong>The tiny white square</strong> marks the place that was studied, and <strong>the four boxes</strong> are close-ups of it on the dates printed above them. <strong>The white arrow</strong> in each box points to the star that was lensed. <strong>The brighter, larger dot beside it</strong> is another star nearby. The black hole itself is not in the picture: it gives off no light.
        <br />
        <strong>A worked moment.</strong> The four dates run from 8 August 2011 to 29 August 2017, about six years. NASA says the star “brightened and then subsequently faded back”, so the box where the arrowed star is brightest is the one nearest the passage. Hubble followed it for years because the black hole’s pull also shifts the star’s position slightly for a long time: the paper counts eight Hubble visits over six years.
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> the arrowed star in the four boxes. <strong>What it means:</strong> its brightness changes from date to date, though the stars around it do not. <strong>Why it matters:</strong> a change that the neighbours do not share points to something passing in front of that one star: a lens.
        <br />
        &bull; <strong>Look at</strong> the empty spot where the black hole should be. <strong>What it means:</strong> nothing is visible there at all. <strong>Why it matters:</strong> the black hole is detected only by what it does to another star’s light, which is the page’s whole subject.
        <br />
        &bull; <strong>Look at</strong> how crowded the field is. <strong>What it means:</strong> thousands of stars sit in a small piece of sky. <strong>Why it matters:</strong> NASA calls the search for such events “a needle-in-haystack search”, so each find is rare.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> the star’s changing brightness and position (Hubble, with ground-based surveys). <em>Processed by the credited scientist:</em> the colours and the layout of the boxes. <em>Not claimed:</em> that the black hole’s mass is settled; section 6 says that two teams do not agree.
      </figcaption>
    </figure>
  )
}

const LINKS = [
  { href: 'https://science.nasa.gov/asset/hubble/microlensing-black-hole/', label: 'NASA: “Microlensing Black Hole” (Hubble image page, release date 10 June 2022)', what: 'the Hubble photograph, with NASA’s caption on how a drifting black hole brightened a background star.' },
  { href: 'https://science.nasa.gov/asset/hubble/gravitational-lensing-by-a-black-hole/', label: 'NASA: “Gravitational Lensing By A Black Hole” (illustration page, release date 10 June 2022)', what: 'the drawing of starlight deflected by a foreground black hole, with NASA’s caption.' },
  { href: 'https://arxiv.org/abs/2201.13296', label: 'The paper: “An Isolated Stellar-Mass Black Hole Detected Through Astrometric Microlensing” (arXiv 2201.13296; Astrophysical Journal 933, 83)', what: 'the Hubble team’s paper, read through its abstract: a lens of 7.1 ± 1.3 Suns at about 1.58 thousand parsecs.' },
  { href: 'https://arxiv.org/abs/2202.01903', label: 'The paper: “An isolated mass gap black hole or neutron star detected with astrometric microlensing” (arXiv 2202.01903)', what: 'a second team’s paper on the same event, read through its abstract: 1.6 to 4.4 Suns, “most likely either a neutron star or a low-mass black hole”.' },
]

function Timeline() {
  const items: { when: string; what: string; src: string }[] = [
    { when: '1919', what: 'The solar eclipse that first measured starlight bent by the Sun (the tutor’s point 10).', src: 'Gravity 8, this page' },
    { when: '10 Apr 2019', what: 'ESO and the EHT show the first picture of a black hole’s shadow, M87*, 55 million light-years away.', src: 'ESO' },
    { when: '8 Aug 2011 to 29 Aug 2017', what: 'Hubble images the star that a drifting black hole brightened and shifted (the dates printed on NASA’s picture).', src: 'NASA' },
    { when: '31 Jan 2022', what: 'The Hubble team’s paper on the isolated black hole is submitted; a second team’s follows on 3 February.', src: 'arXiv' },
    { when: '12 May 2022', what: 'ESO and the EHT show the first picture of Sagittarius A*.', src: 'ESO' },
    { when: '10 Jun 2022', what: 'NASA publishes the Hubble image pages for the isolated black hole.', src: 'NASA' },
    { when: '16 Apr 2024', what: 'ESO announces Gaia BH3, 33 Suns, “a mere 2000 light-years away”.', src: 'ESO' },
    { when: '12 Nov 2026', what: 'CSIRO reports a second, independent look at the M87* picture (the page’s news block).', src: 'CSIRO' },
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

export function LightNearBlackHoleFieldGuide() {
  const rows = shadowRows()
  const sgr = rows.find((r) => r.object.id === 'sgr-a-star')!
  const m87 = rows.find((r) => r.object.id === 'm87')!
  const bh3 = rows.find((r) => r.object.id === 'gaia-bh3')!
  const sunRadiusKm = OBJECT_PRESETS.find((p) => p.id === 'sun')!.realRadiusKm as number
  const bendFarFromOneSunHole = weakFieldBendArcsecondsAtKm(1, sunRadiusKm)
  const pageSgrMass = BLACK_HOLE_PRESETS.find((p) => p.id === 'sgr-a-star')!.massSolarMasses
  return (
    <div style={{ marginTop: '2rem', padding: '1.25rem', border: `2px solid ${GUIDE}`, borderRadius: '10px', backgroundColor: 'rgba(124, 58, 237, 0.04)' }} data-testid="light-near-black-hole-field-guide">
      <h3 style={{ marginTop: 0, color: GUIDE }}>The Light Near a Black Hole field guide</h3>
      <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
        You aimed beams at a black hole and found a circle inside which light is caught. This guide asks where the real sky shows that circle, how big it looks from here, and how astronomers
        find black holes that give off no light at all. It sorts popular ideas into myth, fact and open question. Seven short sections, with two NASA pictures, a chart of its own and two sliders.
        Every item is marked as a measurement, a calculation made on this page, or something still open.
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
              <td style={cell}>“You cannot see a black hole, so you cannot find one that gives off no light.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>NASA: “Because a black hole doesn’t emit or reflect light, it cannot be directly observed. But its unique thumbprint on the fabric of space can be measured”, as a star behind it brightens and shifts. Hubble did this for one black hole about 5,000 light-years away.</td>
            </tr>
            <tr>
              <td style={cell}>“The dark patch in a black hole’s picture is the black hole itself.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>It is the capture circle: its radius is {fmt(CRITICAL_AIM_IN_HORIZON_RADII, 2)} horizon radii on this page. ESO says the shadow is caused by “the gravitational bending and capture of light by the event horizon”, and the page’s earlier note: the black hole is “around 2.5 times smaller than the shadow it casts”.</td>
            </tr>
            <tr>
              <td style={cell}>“A black hole bends distant light more than a star of the same mass.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>Far away the bend is 2 r_s ÷ b, which depends on the mass only through r_s. At the Sun’s edge it is {fmt(weakFieldBendAtSunEdgeArcseconds(), 2)} arcseconds; a 1-Sun black hole would give {fmt(bendFarFromOneSunHole, 2)} at the same aim (calculated here). The difference is that a black hole lets you aim far closer.</td>
            </tr>
            <tr>
              <td style={cell}>“Light can circle a black hole.”</td>
              <td style={cell}><strong>Fact (a prediction), and it cannot last</strong></td>
              <td style={cell}>At {fmt(PHOTON_SPHERE_IN_HORIZON_RADII, 1)} horizon radii a ray can go round in a circle, balanced like a marble on a hilltop (this page, the tutor’s point 5). No page we read reports seeing it.</td>
            </tr>
            <tr>
              <td style={cell}>“Astronomers have weighed an isolated black hole by its lensing.”</td>
              <td style={cell}><strong>Found, but the mass is debated</strong></td>
              <td style={cell}>One team finds 7.1 ± 1.3 Suns, “the first mass measurement for an isolated stellar-mass black hole” (arXiv 2201.13296). Another, on the same event, finds 1.6 to 4.4 Suns, “most likely either a neutron star or a low-mass black hole” (arXiv 2202.01903).</td>
            </tr>
            <tr>
              <td style={cell}>“Only black holes bend light.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>Any mass does: the Sun bends starlight by {fmt(weakFieldBendAtSunEdgeArcseconds(), 2)} arcseconds at its edge (Gravity 8; the 1919 eclipse). A black hole is where the effect becomes strong enough to catch light.</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={2} title="How big does a black hole’s dark patch look from Earth?">
        <Label kind="page-numbers" />
        <SizeSection />
      </Section>

      <Section n={3} title="Finding a black hole that gives off no light">
        <Label kind="measured" />
        <p style={paragraph}>
          Most of our galaxy’s black holes are thought to be like this one: alone, dark, and giving nothing away. NASA says that “an estimated 100 million isolated black holes roam our galaxy”. One of them drifted in front of a faraway star toward the centre of the Milky Way in 2011. Its gravity acted as a lens (a lens is anything that bends light to make a bigger or shifted view of what is behind it): it brightened the star for a while and pushed its apparent position slightly sideways. Hubble followed the shift for years. Two pictures from NASA show the idea and the observation.
        </p>
        <LensIllustration />
        <HubblePhoto />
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
            <tr><td style={cell}>Gravity bends starlight, by 1.75 arcseconds at the Sun’s edge</td><td style={cell}>Eclipse and radio measurements (Gravity 8, the tutor’s point 10)</td><td style={cell}><strong>Measured</strong>, many times</td></tr>
            <tr><td style={cell}>M87* and Sagittarius A* have a dark patch ringed by light, {m87.ringMicroarcseconds[0].diameter} ± {m87.ringMicroarcseconds[0].uncertainty} and {sgr.ringMicroarcseconds[0].diameter} ± {sgr.ringMicroarcseconds[0].uncertainty} millionths of an arcsecond across</td><td style={cell}>The Event Horizon Telescope (2019, 2022)</td><td style={cell}><strong>Measured</strong>; ESO says the ring size “agreed” with Einstein’s predictions (for Sagittarius A*)</td></tr>
            <tr><td style={cell}>The capture circle is {fmt(CRITICAL_AIM_IN_HORIZON_RADII, 2)} horizon radii, so the dark patch should be {microarcsecondsText(m87.shadowMicroarcseconds)} and {microarcsecondsText(sgr.shadowMicroarcseconds)} across</td><td style={cell}>General relativity, for a black hole that does not spin; our arithmetic from ESO’s masses and distances</td><td style={cell}><strong>A prediction and our calculation</strong>; the rings come out {fmt(sgr.ringAboveShadowPercent[0], 0)}% to {fmt(m87.ringAboveShadowPercent[1], 0)}% larger</td></tr>
            <tr><td style={cell}>A black hole of about 7 Suns was found by lensing, 5,000 light-years away</td><td style={cell}>Hubble and ground-based surveys; one team’s analysis</td><td style={cell}><strong>Found, mass disputed</strong>: 7.1 ± 1.3 against 1.6 to 4.4 Suns</td></tr>
            <tr><td style={cell}>Stellar-mass black holes’ dark patches are about {timesText(bh3.timesSmallerThanSagittariusA)} times smaller than Sagittarius A*’s</td><td style={cell}>Our calculation with ESO’s numbers</td><td style={cell}><strong>Our calculation</strong>, for a non-spinning black hole</td></tr>
          </tbody>
        </table>
      </Section>

      <Section n={6} title="Where the sources differ, and what this guide does not tell you">
        <Label kind="debated" />
        <ul style={{ margin: 0, paddingLeft: '1.25rem', lineHeight: 1.6 }}>
          <li><strong>The isolated black hole’s mass.</strong> Sahu and colleagues: 7.1 ± 1.3 Suns at 1.58 ± 0.18 thousand parsecs. Lam and colleagues: 1.6 to 4.4 Suns at 0.70 to 1.92 thousand parsecs, with “significant tension” between the models fitted to the brightness and to the position. The abstracts do not say why the two differ. The two mass ranges do not overlap. NASA’s page says “5,000 light-years” and “black hole”.</li>
          <li><strong>The ring and the capture circle.</strong> The EHT rings are {fmt(sgr.ringAboveShadowPercent[0], 0)}% to {fmt(m87.ringAboveShadowPercent[1], 0)}% larger than the page’s capture circle, depending on the object and the analysis. The pages we read do not give the EHT’s own relation between ring and shadow, so this guide does not either.</li>
          <li><strong>The mass of Sagittarius A*.</strong> ESO and the EHT use four million Suns; this page uses {fmt(pageSgrMass / 1e6, 1)} million (Black Holes 1). With {fmt(pageSgrMass / 1e6, 1)} million the capture circle would be about {fmt((pageSgrMass / sgr.object.massSolarMasses - 1) * 100, 0)}% wider on the sky. The chart uses ESO’s figure.</li>
          <li><strong>Two ways to measure how far.</strong> “Aim distance” on this page is how far from the black hole’s centre a beam would pass if it were not bent; the closest the light actually comes is smaller. For the critical beam the closest approach is {fmt(PHOTON_SPHERE_IN_HORIZON_RADII, 1)} horizon radii while the aim is {fmt(CRITICAL_AIM_IN_HORIZON_RADII, 2)} (the tutor’s point 6).</li>
          <li><strong>Not covered:</strong> how the EHT makes a picture; the glowing ring’s own physics; a spinning black hole’s patch; the “photon ring” of light that circles before escaping (no page we read reports it); how microlensing events are found among billions of stars. No ESA/Hubble release page could be opened (it returned an error on 17 December 2026), so NASA’s image pages stand in; NASA’s own release page on the isolated black hole was not found.</li>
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
        <strong>Source note.</strong> Read on 17 December 2026 as raw text: ESO’s releases eso1907 (10 April 2019), eso2208 (12 May 2022) and eso2408 (16 April 2024), NASA’s two Hubble image pages (release date 10 June 2022), and the arXiv abstracts of the two papers (2201.13296 and 2202.01903, the second through a helper’s summary). NASA’s media guidelines were read through a helper.
        Not read: either paper’s full text, the EHT’s own papers beyond their abstracts, NASA’s and ESA’s release pages for the isolated black hole, and any page that gives the EHT’s relation between the ring and the shadow. The Sun’s radius and the horizon radius per Sun are this page’s own constants (Black Holes 1). 4.3 million against 4 million Suns: see section 6.
      </p>
    </div>
  )
}
