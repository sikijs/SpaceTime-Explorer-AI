import { useState } from 'react'
import type { ReactNode } from 'react'
import {
  GW230529,
  MASS_GAP_SLIDER,
  PUBLISHED,
  ballAtMass,
  ballInsideHorizonMassRange,
  horizonRadiusKm,
  horizonRangeKm,
  massWhereBallIsInsideHorizon,
  objectCards,
} from '../physics/blackHoleSizeExperiment'
import { ExternalLink } from './TidalEffectExperiment'
import { LookForList } from './WideBinariesExperiment'

// Black Holes, Experiment 1: "The Smallest Black Holes field guide" (Step 10, 15 December 2026), shown after the tutor's explanation so that it gives away nothing before the learner
// has guessed (CLAUDE.md §12). Draft wording: docs/audit/black-holes-and-strong-gravity/01-fieldguide-draft-wording.md (owner's standing "approve all defaults", 15 December 2026).
// Every number comes from the physics module (CLAUDE.md §9). One LIGO picture is shown (LIGO's image-use policy, read 15 December 2026, says its images may be used for any purpose without
// prior permission with a credit line; this picture's caption credits S. Galaudage). The LIGO release and the paper's abstract were read as raw text by a helper.

const BASE = import.meta.env.BASE_URL
const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const note = { fontSize: '0.8125rem', margin: '0.5rem 0 0', color: 'var(--text-muted)' } as const
const cell = { padding: '0.35rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const, verticalAlign: 'top' as const }
const captionStyle = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' } as const
const fmt = (n: number, digits = 0) => n.toLocaleString('en-US', { maximumFractionDigits: digits, minimumFractionDigits: digits })
const LIGHTER = '#60a5fa' // blue: the lighter object, a neutron star (as LIGO's picture draws neutron stars)
const HEAVIER = '#a78bfa' // violet: the heavier object, in the gap
const HORIZON = '#fb7185' // rose: horizon radius, as on the rest of the page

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

// ---- Section 2: our own picture of the masses LIGO measured and their horizon sizes ----
const PLOT = { left: 150, right: 700, minM: 1, maxM: 6 }
const px = (m: number) => PLOT.left + ((m - PLOT.minM) / (PLOT.maxM - PLOT.minM)) * (PLOT.right - PLOT.left)

function MassGapChart() {
  const text = '#e5e7eb'
  const muted = '#9ca3af'
  const range = ballInsideHorizonMassRange()
  const lightKm = horizonRangeKm(GW230529.lighterMassMinSolarMasses, GW230529.lighterMassMaxSolarMasses)
  const heavyKm = horizonRangeKm(GW230529.heavierMassMinSolarMasses, GW230529.heavierMassMaxSolarMasses)
  const ticks = [1, 2, 3, 4, 5, 6]
  const axisY = 290
  return (
    <svg viewBox="0 0 760 380" style={{ width: '100%', maxWidth: '760px', display: 'block', background: '#0f172a', borderRadius: '8px' }} role="img"
      aria-label={`A scale of mass from 1 to 6 Suns. Blue bar: GW230529's lighter object, ${GW230529.lighterMassMinSolarMasses} to ${GW230529.lighterMassMaxSolarMasses} Suns, which would have a horizon radius of ${fmt(lightKm.lowKm, 1)} to ${fmt(lightKm.highKm, 1)} km if it were a black hole. Violet bar: the heavier object, ${GW230529.heavierMassMinSolarMasses} to ${GW230529.heavierMassMaxSolarMasses} Suns, horizon radius ${fmt(heavyKm.lowKm, 1)} to ${fmt(heavyKm.highKm, 1)} km. A rose band marks ${fmt(range.lowSolarMasses, 2)} to ${fmt(range.highSolarMasses, 2)} Suns, the masses at which a ball as wide as a neutron star would lie inside its own horizon.`}>
      <text x={16} y={24} fill={text} fontSize={14} fontWeight="bold">The masses LIGO measured for GW230529, and what they would mean</text>
      <text x={16} y={42} fill={muted} fontSize={11}>Bars: LIGO’s 90 percent ranges. Rose band: masses at which a ball as wide as a neutron star is inside its own horizon (calculated here).</text>
      <rect x={px(range.lowSolarMasses)} y={64} width={px(range.highSolarMasses) - px(range.lowSolarMasses)} height={axisY - 64} fill={HORIZON} opacity={0.18} />
      <text x={(px(range.lowSolarMasses) + px(range.highSolarMasses)) / 2} y={78} fill={HORIZON} fontSize={11} fontWeight="bold" textAnchor="middle">{fmt(range.lowSolarMasses, 2)} to {fmt(range.highSolarMasses, 2)} Suns</text>
      <text x={(px(range.lowSolarMasses) + px(range.highSolarMasses)) / 2} y={92} fill={HORIZON} fontSize={10} textAnchor="middle">11.4 to 13.7 km ball</text>
      <text x={PLOT.left - 10} y={142} fill={text} fontSize={12} fontWeight="bold" textAnchor="end">Lighter object</text>
      <text x={PLOT.left - 10} y={156} fill={muted} fontSize={10} textAnchor="end">most likely a neutron star</text>
      <rect x={px(GW230529.lighterMassMinSolarMasses)} y={128} width={px(GW230529.lighterMassMaxSolarMasses) - px(GW230529.lighterMassMinSolarMasses)} height={26} fill={LIGHTER} opacity={0.9} />
      <text x={px(GW230529.lighterMassMaxSolarMasses) + 8} y={146} fill={LIGHTER} fontSize={11} fontWeight="bold">{GW230529.lighterMassMinSolarMasses} to {fmt(GW230529.lighterMassMaxSolarMasses, 1)} Suns</text>
      <text x={PLOT.left - 10} y={208} fill={text} fontSize={12} fontWeight="bold" textAnchor="end">Heavier object</text>
      <text x={PLOT.left - 10} y={222} fill={muted} fontSize={10} textAnchor="end">in the “mass gap”</text>
      <rect x={px(GW230529.heavierMassMinSolarMasses)} y={194} width={px(GW230529.heavierMassMaxSolarMasses) - px(GW230529.heavierMassMinSolarMasses)} height={26} fill={HEAVIER} opacity={0.9} />
      <text x={px(GW230529.heavierMassMaxSolarMasses) + 8} y={212} fill={HEAVIER} fontSize={11} fontWeight="bold">{fmt(GW230529.heavierMassMinSolarMasses, 1)} to {fmt(GW230529.heavierMassMaxSolarMasses, 1)} Suns</text>
      <line x1={PLOT.left} y1={axisY} x2={PLOT.right} y2={axisY} stroke={muted} />
      {ticks.map((t) => (
        <g key={t}>
          <line x1={px(t)} y1={axisY} x2={px(t)} y2={axisY + 5} stroke={muted} />
          <text x={px(t)} y={axisY + 18} fill={muted} fontSize={10} textAnchor="middle">{t}</text>
          <text x={px(t)} y={axisY + 33} fill={HORIZON} fontSize={10} textAnchor="middle">{fmt(horizonRadiusKm(t), 1)} km</text>
        </g>
      ))}
      <text x={PLOT.left - 34} y={axisY + 18} fill={muted} fontSize={10} textAnchor="end">mass (Suns)</text>
      <text x={PLOT.left - 34} y={axisY + 33} fill={HORIZON} fontSize={10} textAnchor="end">horizon radius</text>
      <text x={16} y={axisY + 62} fill={muted} fontSize={11}>If the heavier object is a black hole, its horizon radius is {fmt(heavyKm.lowKm, 1)} to {fmt(heavyKm.highKm, 1)} km. (Calculated here: 2.95 km for each Sun.)</text>
    </svg>
  )
}

function MassSlider() {
  const { minSolarMasses, maxSolarMasses, step, startSolarMasses, ballRadiusKm } = MASS_GAP_SLIDER
  const [mass, setMass] = useState<number>(startSolarMasses)
  const b = ballAtMass(mass)
  return (
    <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: '1px dashed var(--border-color, #ccc)', borderRadius: '8px' }}>
      <p style={{ margin: '0 0 0.5rem', fontWeight: 'bold' }}>Try a mass (trial values)</p>
      <label style={{ display: 'block', marginBottom: '0.5rem' }}>
        A ball {ballRadiusKm} km in radius, with a mass of: <strong>{fmt(mass, 1)} Suns</strong>
        <input
          type="range"
          min={minSolarMasses}
          max={maxSolarMasses}
          step={step}
          value={mass}
          onChange={(e) => setMass(Number(e.target.value))}
          aria-label={`Trial mass in Suns, from ${minSolarMasses} to ${maxSolarMasses}`}
          style={{ display: 'block', width: '100%', maxWidth: '420px' }}
        />
      </label>
      <p style={{ margin: '0 0 0.25rem' }}>
        That mass has a horizon radius of <strong>{fmt(b.horizonKm, 1)} km</strong>. The ball’s {ballRadiusKm} km is <strong>{fmt(b.ballRadiusInHorizonRadii, 2)} times</strong> that horizon radius, so the ball is{' '}
        <strong>{b.insideHorizon ? 'inside its own horizon: it would be a black hole' : 'outside its horizon: it is not a black hole'}</strong>.
      </p>
      <p style={{ ...note, margin: '0.25rem 0 0' }}>
        These are trial values for a thought experiment: a ball of fixed size, with the mass changed. They are not a claim about GW230529. Real neutron stars of different masses have different radii, and no page we read gives the heaviest mass a neutron star can have.
      </p>
    </div>
  )
}

// ---- Section 3: the LIGO picture ----
function MassGapPicture() {
  return (
    <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
      <img
        src={`${BASE}images/black-holes/gw230529-filling-the-mass-gap-ligo-galaudage.png`}
        alt="A dark teal graphic headed 'Filling the mass gap with observations of compact binaries from gravitational waves'. A horizontal scale at the bottom shows the mass of a compact object from 1 to 6 Suns, with a darker band over about 3 to 5. Four labelled points sit on it with error bars: GW190425 primary at about 2 and GW230529 secondary at about 1.4, shown as light blue dots; GW230529 primary at about 3.5, shown as a dark dot with a question mark; GW190814 secondary at about 2.6, also a dark dot with a question mark; and GW200115 primary at about 6, a dark dot."
        width={1280}
        height={720}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', width: '760px', height: 'auto', borderRadius: '6px' }}
      />
      <figcaption style={captionStyle}>
        <strong>Filling the mass gap.</strong> LIGO’s caption: “An illustration showing some of the component masses of gravitational wave events that lie within or around the 3-5 solar mass region. The light blue circles represent sources that are neutron stars, the black circles represent sources that are black holes. The primary mass of GW230529 is located in this mass gap.”
        <br />
        <em>Credit: (Credit: S. Galaudage, Observatoire de la Côte d’Azur.) as printed on LIGO’s page for the 5 April 2024 release. LIGO’s image-use policy says its public images may be used for any purpose without prior permission, with a credit line, and that images owned by others are open to educational use. We used LIGO’s “large” PNG, 1,280 by 720 pixels, unaltered.</em>
        <br />
        <strong>How to read this picture.</strong> <strong>The scale along the bottom</strong> is the mass of a compact object in Suns (the symbol M⊙ means one Sun’s mass), from 1 to 6. <strong>Each point</strong> is a measured mass from one gravitational-wave event, and <strong>the line through it</strong> is the range of masses that fits the signal (the error bar). <strong>A light blue dot</strong> is an object LIGO treats as a neutron star; <strong>a dark dot</strong> is a black hole; <strong>a dark dot with a question mark</strong> is an object whose nature is not known. <strong>The darker band</strong> from 3 to 5 is the “lower mass gap” of LIGO’s caption. The names such as GW230529 are gravitational-wave events named for the date (GW, then year, month and day: 29 May 2023).
        <br />
        <strong>A worked moment.</strong> GW230529’s heavier object (“primary”) sits at about 3.5 Suns, with a range of {fmt(GW230529.heavierMassMinSolarMasses, 1)} to {fmt(GW230529.heavierMassMaxSolarMasses, 1)}; its lighter partner (“secondary”) is the light blue dot at about 1.4, with a range of {GW230529.lighterMassMinSolarMasses} to {fmt(GW230529.lighterMassMaxSolarMasses, 1)}. Horizon radius for 3.5 Suns: 3.5 × 2.95 ≈ {fmt(horizonRadiusKm(3.5), 1)} km (calculated here).
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> the point with a question mark at about 3.5 Suns, inside the darker band. <strong>What it means:</strong> a compact object whose mass is in the gap, and whose nature the signal alone cannot tell. <strong>Why it matters:</strong> LIGO says it falls “between the heaviest known neutron stars and the lightest black holes”, so it is a candidate for the lightest black hole seen.
        <br />
        &bull; <strong>Look at</strong> the light blue dots, at about 1.4 and 2 Suns. <strong>What it means:</strong> the heaviest light blue dot sits at about 2 Suns. <strong>Why it matters:</strong> the gap begins where they stop.
        <br />
        &bull; <strong>Look at</strong> the long line through the dark dot at about 6 Suns (GW200115). <strong>What it means:</strong> its mass is much less certain: the range reaches well past the picture’s right edge. <strong>Why it matters:</strong> how wide the error bars are decides whether an object is inside or outside the gap.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> the masses and ranges, from gravitational-wave signals (LIGO-Virgo-KAGRA). <em>Drawn by the credited scientist:</em> the picture, the labels and the shaded band. <em>Calculated here:</em> the horizon radius in the worked moment. <em>Not claimed:</em> that a dark dot with a question mark is a black hole.
      </figcaption>
    </figure>
  )
}

const LINKS = [
  { href: 'https://www.ligo.caltech.edu/news/ligo20240405', label: 'LIGO: “LIGO-Virgo-KAGRA (LVK) Collaboration Detected a Remarkable Gravitational-Wave Signal” (5 April 2024)', what: 'the release on GW230529: the masses, the “mass gap”, and why the signal alone cannot say what the heavier object is.' },
  { href: 'https://arxiv.org/abs/2404.04248', label: 'The paper: “Observation of Gravitational Waves from the Coalescence of a 2.5-4.5 M⊙ Compact Object and a Neutron Star” (arXiv 2404.04248; Astrophysical Journal Letters 970, L34)', what: 'the scientific paper (read through its abstract), with the 90 percent ranges and the estimated merger rate.' },
]

function Timeline() {
  const items: { when: string; what: string; src: string }[] = [
    { when: '2015', what: 'The first gravitational-wave signal from merging black holes is detected (LVK’s 2026 catalogue counts events “since the first in 2015”).', src: 'LVK' },
    { when: '29 May 2023', what: `LIGO Livingston sees GW230529, from about ${fmt(GW230529.distanceLightYears / 1e6)} million light-years away, just five days after the fourth observing run began.`, src: 'LIGO' },
    { when: '23 Nov 2023', what: 'The signal GW231123 is seen: two black holes of about 100 and 140 Suns merge into one of more than 225 (this page’s news section).', src: 'LIGO' },
    { when: '5 Apr 2024', what: 'LIGO-Virgo-KAGRA announces GW230529: a heavier object of 2.5 to 4.5 Suns, “within a possible mass-gap”.', src: 'LIGO' },
    { when: '16 Apr 2024', what: 'Gaia BH3, the heaviest stellar black hole in our galaxy, 33 Suns, is announced (this page’s news section).', src: 'ESO' },
    { when: '26 May 2026', what: 'The LIGO-Virgo-KAGRA catalogue reaches 390 merger signals (this page’s news section).', src: 'LVK' },
  ]
  return (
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
  )
}

export function BlackHoleSizeFieldGuide() {
  const heavy = horizonRangeKm(GW230529.heavierMassMinSolarMasses, GW230529.heavierMassMaxSolarMasses)
  const range = ballInsideHorizonMassRange()
  const neutron = objectCards().find((c) => c.id === 'neutron-star')
  const sunKm = horizonRadiusKm(1)
  return (
    <div style={{ marginTop: '2rem', padding: '1.25rem', border: `2px solid ${GUIDE}`, borderRadius: '10px', backgroundColor: 'rgba(124, 58, 237, 0.04)' }} data-testid="black-hole-size-field-guide">
      <h3 style={{ marginTop: 0, color: GUIDE }}>The Smallest Black Holes field guide</h3>
      <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
        You have squeezed the Sun down to its horizon. This guide goes to the lightest end of the black-hole scale: the objects at the edge of what astronomers can call a black hole. It looks at one real signal, GW230529, asks what its horizon would measure if it is a black hole, and sorts popular ideas about “small” black holes into myth, fact and open question. Seven short sections, with the sources beside them. Every item is marked as a measurement, a calculation made on this page, or something still open.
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
              <td style={cell}>“A black hole has to be enormous.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>What matters is how small the mass is squeezed, not how big it is: the horizon radius is {fmt(sunKm, 2)} km for each Sun (this page). A black hole of 2.5 to 4.5 Suns would have a horizon radius of only {fmt(heavy.lowKm, 1)} to {fmt(heavy.highKm, 1)} km (calculated here).</td>
            </tr>
            <tr>
              <td style={cell}>“A neutron star is nowhere near being a black hole.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>A typical neutron star, 1.4 Suns in about 12 km, would only need squeezing about {neutron?.horizonOverRealRadius ? fmt(1 / neutron.horizonOverRealRadius, 1) : '2.9'} times to become one (Part 3, calculated here).</td>
            </tr>
            <tr>
              <td style={cell}>“Astronomers know the lightest black hole.”</td>
              <td style={cell}><strong>Open</strong></td>
              <td style={cell}>LIGO says GW230529’s heavier object “falls within a possible mass-gap between the heaviest known neutron stars and the lightest black holes”, and that how many such objects exist “remains highly debated among astrophysicists”.</td>
            </tr>
            <tr>
              <td style={cell}>“The heavier object in GW230529 is a black hole.”</td>
              <td style={cell}><strong>Likely, not certain</strong></td>
              <td style={cell}>LIGO: “it seems likely that the lighter object is a neutron star and the heavier object a black hole”, but the signal “does not provide enough information to determine with certainty”. The paper adds that it “cannot definitively determine” it.</td>
            </tr>
            <tr>
              <td style={cell}>“Gravitational waves tell us exactly what an object is.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>LIGO: “The gravitational-wave signal alone cannot reveal the nature of this object.” It gives masses, not a picture.</td>
            </tr>
            <tr>
              <td style={cell}>“Any ball of 4 Suns is a black hole, however wide it is.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>It depends on the width. A ball 12 km in radius is inside its own horizon only above about {fmt(massWhereBallIsInsideHorizon(12), 1)} Suns (calculated here); a wider ball needs more.</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={2} title="What would the gap object’s horizon measure?">
        <Label kind="page-numbers" />
        <p style={paragraph}>
          LIGO measured two masses for GW230529: a lighter object of {GW230529.lighterMassMinSolarMasses} to {fmt(GW230529.lighterMassMaxSolarMasses, 1)} Suns and a heavier one of {fmt(GW230529.heavierMassMinSolarMasses, 1)} to {fmt(GW230529.heavierMassMaxSolarMasses, 1)}. Since a black hole’s horizon radius is just its mass times {fmt(sunKm, 2)} km per Sun, the masses can be turned into sizes at once. A second question follows: how heavy would a ball as wide as a neutron star need to be to lie inside its own horizon? The picture puts both on one scale.
          (A daily-life comparison: a lift has a weight limit. Load it with more and more and at some weight it is overloaded. A ball 12 km in radius is “overloaded”, that is, inside its own horizon, at about 4 Suns. Like any comparison it is not exact.)
        </p>
        <MassGapChart />
        <div style={{ ...note, color: 'inherit', fontSize: '0.875rem' }}>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>How to read this picture.</strong></p>
          <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
            <li><strong>The scale along the bottom</strong> is mass in Suns, from 1 to 6. <strong>The rose figures beneath it</strong> are the horizon radius for each mass, in kilometres: 2.95 km for each Sun.</li>
            <li><strong>The blue bar</strong> is the range of masses LIGO gives for the lighter object (most likely a neutron star). <strong>The violet bar</strong> is the range for the heavier object, the one in the gap. Each bar is a 90 percent range: LIGO’s paper says the true value is inside it with that probability.</li>
            <li><strong>The pale rose band</strong> marks the masses at which a ball as wide as a neutron star lies inside its own horizon, found from the published neutron-star radii of {fmt(PUBLISHED.neutronStarRadiusKmLow, 1)} to {fmt(PUBLISHED.neutronStarRadiusKmHigh, 1)} km (divided by 2.95 km per Sun). This is a thought experiment about size, not a measurement.</li>
          </ul>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>A worked moment.</strong> A ball {fmt(PUBLISHED.neutronStarRadiusKmLow, 2)} km in radius lies inside its own horizon when its horizon radius reaches {fmt(PUBLISHED.neutronStarRadiusKmLow, 2)} km: {fmt(PUBLISHED.neutronStarRadiusKmLow, 2)} ÷ {fmt(sunKm, 2)} ≈ {fmt(range.lowSolarMasses, 2)} Suns. For {fmt(PUBLISHED.neutronStarRadiusKmHigh, 1)} km it is {fmt(PUBLISHED.neutronStarRadiusKmHigh, 1)} ÷ {fmt(sunKm, 2)} ≈ {fmt(range.highSolarMasses, 2)} Suns.</p>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>What to look for.</strong></p>
          <LookForList
            items={[
              { look: 'The two bars, side by side, with no overlap.', means: `The lighter object is ${GW230529.lighterMassMinSolarMasses} to ${fmt(GW230529.lighterMassMaxSolarMasses, 1)} Suns, the heavier ${fmt(GW230529.heavierMassMinSolarMasses, 1)} to ${fmt(GW230529.heavierMassMaxSolarMasses, 1)}: a small gap lies between them.`, matters: 'The two objects are different enough that LIGO can tell which is which, even though neither is seen.' },
              { look: 'The rose figures beneath the scale.', means: `The heavier object’s range corresponds to ${fmt(heavy.lowKm, 1)} to ${fmt(heavy.highKm, 1)} km of horizon radius.`, matters: 'If it is a black hole, a few Suns of mass are packed inside a radius of only about seven to thirteen kilometres.' },
              { look: 'The pale rose band, reaching the top of the violet bar.', means: `The band runs from ${fmt(range.lowSolarMasses, 2)} to ${fmt(range.highSolarMasses, 2)} Suns, and the heavier object’s range reaches ${fmt(GW230529.heavierMassMaxSolarMasses, 1)}.`, matters: 'The top of the gap object’s range is where a neutron-star-sized ball would start to be a black hole; this is why the question of what it is cannot be settled by mass alone.' },
            ]}
          />
        </div>
        <p style={note}>
          <strong>Where the real picture comes from.</strong> <em>Measured and published:</em> the mass ranges (LIGO-Virgo-KAGRA, 2024) and the neutron-star radii (NASA NICER, Part 3). <em>Calculated here:</em> every horizon radius and the rose band, from this page’s own formula r = 2GM/c². <em>Not claimed:</em> that a real neutron star keeps a fixed radius as its mass changes, or what the largest mass of a neutron star is (no page we read gives it).
        </p>
        <MassSlider />
      </Section>

      <Section n={3} title="The mass gap, from LIGO">
        <Label kind="measured" />
        <p style={paragraph}>
          In May 2023, just five days after the fourth observing run began, the LIGO Livingston detector saw a signal from two compact objects colliding about {fmt(GW230529.distanceLightYears / 1e6)} million light-years away. LIGO says “only one gravitational-wave detector was observing at the time”, so “the direction to the source could not be determined”. “Neutron stars and black holes are both compact objects, the dense remnants of massive stellar explosions.” LIGO’s paper puts a merger rate on such events: “about 60%” of the rate for neutron-star and black-hole mergers.
          Dr. Sylvia Biscoveanu of Northwestern University says: “it’s the first gravitational-wave detection of a mass-gap object paired with a neutron star.”
        </p>
        <MassGapPicture />
      </Section>

      <Section n={4} title="A timeline">
        <Label kind="measured" />
        <Timeline />
        <p style={note}>Only dates that appear on a page we read. The other news items are above, in “Recent news from black-hole science”.</p>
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
            <tr><td style={cell}>A compact object of 2.5 to 4.5 Suns merged with a neutron star of 1.2 to 2.0 Suns</td><td style={cell}>LIGO Livingston, signal of 29 May 2023 (90 percent ranges; <em>Astrophysical Journal Letters</em>)</td><td style={cell}><strong>Measured</strong>; the heavier one is “less than 5 M⊙ at 99% credibility”</td></tr>
            <tr><td style={cell}>The heavier object is a black hole</td><td style={cell}>“the most probable interpretation” in the paper</td><td style={cell}><strong>Likely</strong>; cannot be settled by gravitational waves alone</td></tr>
            <tr><td style={cell}>Its horizon radius is 7.4 to 13.3 km</td><td style={cell}>This page’s formula applied to LIGO’s mass range</td><td style={cell}><strong>Our calculation</strong>, if it is a black hole that does not spin</td></tr>
            <tr><td style={cell}>The merger happened about 650 million light-years away</td><td style={cell}>LIGO’s release</td><td style={cell}><strong>Reported</strong></td></tr>
            <tr><td style={cell}>Where the mass gap begins and ends</td><td style={cell}>LIGO’s text says “about 2 to 5” Suns; its picture’s caption says “3-5”</td><td style={cell}><strong>Not agreed</strong> (section 6)</td></tr>
          </tbody>
        </table>
      </Section>

      <Section n={6} title="Where the sources differ, and what this guide does not tell you">
        <Label kind="debated" />
        <ul style={{ margin: 0, paddingLeft: '1.25rem', lineHeight: 1.6 }}>
          <li><strong>The edges of the gap.</strong> LIGO’s text says the gap runs “from about 2 to 5 times the mass of our Sun”; the caption of its picture says “the 3-5 solar mass region, also referred to as the ‘lower mass gap’”. The page gives no mass for the heaviest known neutron star or the lightest known black hole.</li>
          <li><strong>What the object is.</strong> LIGO’s release says “most likely a neutron star” for the lighter object and “likely” a black hole for the heavier; the paper says “cannot definitively determine”.</li>
          <li><strong>The smallest known black hole.</strong> This page’s earlier audit found no readable official page for it; nothing in this guide changes that.</li>
          <li><strong>The signal date.</strong> LIGO’s page and the paper both give 29 May 2023. (A date of 23 May that sometimes appears is not on either.)</li>
          <li><strong>Not covered:</strong> how the signal gives the masses; why a mass gap might exist; the other mass-gap events (GW190814, GW190425, GW200115 in the picture); neutron stars’ real maximum mass. No plain NASA or ESA page was found for the mass gap (searched 15 December 2026).</li>
        </ul>
      </Section>

      <Section n={7} title="Going further">
        <p style={paragraph}>Two new pages, each opening in a new tab. (The pages already listed above are not repeated.)</p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          {LINKS.map((link) => (
            <li key={link.href}>
              <ExternalLink href={link.href}>{link.label}</ExternalLink>: {link.what}
            </li>
          ))}
        </ul>
      </Section>

      <p style={{ ...note, marginTop: '1.5rem' }}>
        <strong>Source note.</strong> Read on 15 December 2026 as raw text, by helpers: LIGO’s news release of 5 April 2024 on GW230529, the abstract page of its paper (arXiv 2404.04248), and LIGO’s image-use policy (which says images “may be used for any purpose without prior permission” with a credit line, and that images owned by others are open to “journalistic, educational, and personal uses”).
        Not read: the paper’s full text, LIGO’s two videos, and any NASA or ESA page on the mass gap.
      </p>
    </div>
  )
}
