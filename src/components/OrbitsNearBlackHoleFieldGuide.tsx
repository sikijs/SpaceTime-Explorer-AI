import { useState } from 'react'
import type { ReactNode } from 'react'
import {
  ALMA_HOT_SPOT_2022,
  BLACK_HOLE_PRESETS,
  GRAVITY_FLARES_2018,
  LAST_SAFE_ORBIT_IN_HORIZON_RADII,
  SPEED_OF_LIGHT_KM_PER_SECOND,
  SPEED_SLIDER,
  almaOrbitComparedWithMercury,
  exactCircularSpeedFractionOfLight,
  hotSpotRows,
  isAtOrInsideLastSafeOrbit,
  lastSafeOrbitSpeedFractionOfLight,
  ordinaryCircularSpeedFractionOfLight,
  placeForSpeed,
  radiusForCircularSpeed,
  speedFromSlider,
  speedGapPercent,
} from '../physics/orbitsNearBlackHoleExperiment'
import { ExternalLink } from './TidalEffectExperiment'
import { LookForList } from './WideBinariesExperiment'

// Black Holes, Experiment 3: "The Orbits Near a Black Hole field guide" (Step 10, 17 December 2026), shown after the tutor's explanation so that it gives away
// nothing before the learner has guessed (CLAUDE.md §12). Draft wording: docs/audit/black-holes-and-strong-gravity/03-fieldguide-draft-wording.md
// (owner's standing "approve all defaults", 15 December 2026). Every number comes from the physics module (CLAUDE.md §9). Two ESO pictures, both under ESO's CC BY 4.0
// (read 17 December 2026), unaltered. ESO's eso1835 and eso2212 and the abstracts of the two papers on arXiv were read as raw text.

const BASE = import.meta.env.BASE_URL
const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const note = { fontSize: '0.8125rem', margin: '0.5rem 0 0', color: 'var(--text-muted)' } as const
const cell = { padding: '0.35rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const, verticalAlign: 'top' as const }
const captionStyle = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' } as const
const fmt = (n: number, digits = 0) => n.toLocaleString('en-US', { maximumFractionDigits: digits, minimumFractionDigits: digits })
const pct = (v: number, digits = 0) => `${fmt(v * 100, digits)}%`
const PRESET_SGR = BLACK_HOLE_PRESETS.find((p) => p.id === 'sgr-a-star')!

const EXACT = '#22d3ee' // as on the rest of the page: the exact rule
const ORDINARY = '#facc15' // the ordinary rule
const EDGE = '#a78bfa' // the last safe orbit
const HORIZON = '#fb7185'
const MEASURED = '#2dd4bf'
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

// ---- Section 2: our own picture, "How fast is a circular orbit, and how far out?" ----
const P = { left: 72, right: 716, top: 64, bottom: 318, minD: 1, maxD: 30 }
const px = (d: number) => P.left + (Math.log10(d / P.minD) / Math.log10(P.maxD / P.minD)) * (P.right - P.left)
const py = (v: number) => P.bottom - v * (P.bottom - P.top)

function SpeedChart({ trialSpeed }: { trialSpeed: number }) {
  const text = '#e5e7eb'
  const muted = '#9ca3af'
  const N = 160
  const exactPts: string[] = []
  const ordinaryPts: string[] = []
  for (let i = 0; i <= N; i++) {
    const d = P.minD * (P.maxD / P.minD) ** (i / N)
    if (d > 1.5) exactPts.push(`${px(d).toFixed(1)},${py(exactCircularSpeedFractionOfLight(d)).toFixed(1)}`)
    ordinaryPts.push(`${px(d).toFixed(1)},${py(ordinaryCircularSpeedFractionOfLight(d)).toFixed(1)}`)
  }
  const [g, a] = hotSpotRows()
  const at30Exact = radiusForCircularSpeed('exact', GRAVITY_FLARES_2018.speedFractionOfLight)
  const at30Ordinary = radiusForCircularSpeed('ordinary', GRAVITY_FLARES_2018.speedFractionOfLight)
  const trial = placeForSpeed(trialSpeed, PRESET_SGR.massSolarMasses)
  const edgeSpeed = lastSafeOrbitSpeedFractionOfLight()
  const ticks = [1, 1.5, 2, 3, 5, 10, 20, 30]
  const alt = `A graph. Across the bottom: distance from a black hole's centre in horizon radii, from 1 to 30 on a logarithmic scale. Up the side: the speed of a circular orbit as a fraction of the speed of light, from 0 to 1. A cyan line, the exact rule, starts at speed 1 at 1.5 radii and falls to about ${fmt(exactCircularSpeedFractionOfLight(30), 2)} at 30. A yellow line, ordinary gravity, lies below it and meets it far out. The region from 1 to 1.5 radii is shaded: no circular orbit exists. The region from 1.5 to 3 is shaded lighter: a circular orbit exists but cannot last. A violet line at 3 radii marks the last safe orbit, where the exact speed is ${fmt(edgeSpeed, 2)}. A dashed line at 0.3 marks the speed ESO reports for gas circling Sagittarius A*. A teal bar from ${fmt(g.lowInHorizonRadii)} to ${fmt(g.highInHorizonRadii)} radii marks the GRAVITY 2018 fit, and a teal dot at ${fmt(a.lowInHorizonRadii)} the ALMA 2022 fit (their height has no meaning). Dots on the lines mark where a circular orbit at 30 percent of light speed is under each rule: ${fmt(at30Exact, 2)} radii (exact) and ${fmt(at30Ordinary, 2)} (ordinary).`
  return (
    <svg viewBox="0 0 760 440" style={{ width: '100%', maxWidth: '760px', display: 'block', background: '#0f172a', borderRadius: '8px' }} role="img" aria-label={alt}>
      <text x={16} y={24} fill={text} fontSize={14} fontWeight="bold">How fast is a circular orbit, and how far out? Where the gas was seen.</text>
      <text x={16} y={42} fill={muted} fontSize={11}>Speed as measured by someone hovering at that distance. Distance on a log scale: each tick is about 1.5 to 2 times the last.</text>
      <rect x={px(1)} y={P.top} width={px(1.5) - px(1)} height={P.bottom - P.top} fill={HORIZON} opacity={0.22} />
      <rect x={px(1.5)} y={P.top} width={px(3) - px(1.5)} height={P.bottom - P.top} fill={EDGE} opacity={0.14} />
      <rect x={px(g.lowInHorizonRadii)} y={P.top} width={px(g.highInHorizonRadii) - px(g.lowInHorizonRadii)} height={P.bottom - P.top} fill={MEASURED} opacity={0.16} />
      {[0, 0.25, 0.5, 0.75, 1].map((v) => (
        <g key={v}>
          <line x1={P.left} y1={py(v)} x2={P.right} y2={py(v)} stroke="#1e293b" />
          <text x={P.left - 8} y={py(v) + 4} fill={muted} fontSize={10} textAnchor="end">{pct(v)}</text>
        </g>
      ))}
      {ticks.map((t) => (
        <g key={t}>
          <line x1={px(t)} y1={P.bottom} x2={px(t)} y2={P.bottom + 5} stroke={muted} />
          <text x={px(t)} y={P.bottom + 18} fill={muted} fontSize={10} textAnchor="middle">{t}</text>
        </g>
      ))}
      <line x1={P.left} y1={P.bottom} x2={P.right} y2={P.bottom} stroke={muted} />
      <line x1={P.left} y1={P.top} x2={P.left} y2={P.bottom} stroke={muted} />
      <text x={(P.left + P.right) / 2} y={P.bottom + 36} fill={muted} fontSize={11} textAnchor="middle">distance from the black hole’s centre, in horizon radii (the horizon is at 1)</text>
      <text x={16} y={(P.top + P.bottom) / 2} fill={muted} fontSize={11} transform={`rotate(-90 16 ${(P.top + P.bottom) / 2})`} textAnchor="middle">circular-orbit speed (share of light speed)</text>
      <text x={(px(1) + px(1.5)) / 2} y={P.top + 14} fill={HORIZON} fontSize={9} textAnchor="middle">no circle</text>
      <text x={(px(1.5) + px(3)) / 2} y={P.top + 14} fill={EDGE} fontSize={9} textAnchor="middle">can’t last</text>
      <line x1={px(3)} y1={P.top} x2={px(3)} y2={P.bottom} stroke={EDGE} strokeWidth={2} />
      <text x={px(3) - 6} y={P.top + 40} fill={EDGE} fontSize={10} fontWeight="bold" textAnchor="end">last safe orbit: 3 radii,</text>
      <text x={px(3) - 6} y={P.top + 52} fill={EDGE} fontSize={10} fontWeight="bold" textAnchor="end">speed {pct(edgeSpeed)}</text>
      <line x1={P.left} y1={py(GRAVITY_FLARES_2018.speedFractionOfLight)} x2={P.right} y2={py(GRAVITY_FLARES_2018.speedFractionOfLight)} stroke={MEASURED} strokeDasharray="5 4" />
      <text x={P.right - 4} y={py(GRAVITY_FLARES_2018.speedFractionOfLight) - 5} fill={MEASURED} fontSize={10} fontWeight="bold" textAnchor="end">about 30% (ESO, GRAVITY 2018 and ALMA 2022)</text>
      <polyline points={ordinaryPts.join(' ')} fill="none" stroke={ORDINARY} strokeWidth={2} strokeDasharray="6 4" />
      <polyline points={exactPts.join(' ')} fill="none" stroke={EXACT} strokeWidth={2.5} />
      <text x={px(6.5)} y={py(0.62)} fill={EXACT} fontSize={10} fontWeight="bold">exact rule</text>
      <text x={px(1.05)} y={py(0.707) - 8} fill={ORDINARY} fontSize={10} fontWeight="bold" textAnchor="start">ordinary gravity</text>
      <circle cx={px(at30Exact)} cy={py(0.3)} r={5} fill={EXACT} stroke="#0f172a" strokeWidth={1.5} />
      <text x={px(at30Exact) + 8} y={py(0.3) + 18} fill={EXACT} fontSize={10} fontWeight="bold">exact: {fmt(at30Exact, 2)}</text>
      <circle cx={px(at30Ordinary)} cy={py(0.3)} r={5} fill={ORDINARY} stroke="#0f172a" strokeWidth={1.5} />
      <text x={px(at30Ordinary) - 8} y={py(0.3) + 28} fill={ORDINARY} fontSize={10} fontWeight="bold" textAnchor="end">ordinary: {fmt(at30Ordinary, 2)}</text>
      <rect x={px(g.lowInHorizonRadii)} y={P.bottom - 40} width={px(g.highInHorizonRadii) - px(g.lowInHorizonRadii)} height={5} fill={MEASURED} />
      <text x={px(g.highInHorizonRadii) + 8} y={P.bottom - 34} fill={MEASURED} fontSize={9} fontWeight="bold">GRAVITY 2018 fit: {fmt(g.lowInHorizonRadii)} to {fmt(g.highInHorizonRadii)} radii</text>
      <circle cx={px(a.lowInHorizonRadii)} cy={P.bottom - 20} r={5} fill={MEASURED} stroke="#0f172a" strokeWidth={1.5} />
      <text x={px(a.lowInHorizonRadii) + 9} y={P.bottom - 17} fill={MEASURED} fontSize={9} fontWeight="bold">ALMA 2022 fit: about {fmt(a.lowInHorizonRadii)} radii</text>
      <line x1={px(trial.exactInHorizonRadii)} y1={P.top} x2={px(trial.exactInHorizonRadii)} y2={P.bottom} stroke={TRIAL} strokeDasharray="2 4" />
      <circle cx={px(trial.exactInHorizonRadii)} cy={py(trialSpeed)} r={6.5} fill="none" stroke={TRIAL} strokeWidth={2.5} />
      <text x={px(trial.exactInHorizonRadii) + (px(trial.exactInHorizonRadii) > 560 ? -9 : 9)} y={P.top + 112} fill={TRIAL} fontSize={10} fontWeight="bold" textAnchor={px(trial.exactInHorizonRadii) > 560 ? 'end' : 'start'}>your trial speed</text>
      <line x1={P.left + 6} y1={382} x2={P.left + 36} y2={382} stroke={EXACT} strokeWidth={2.5} />
      <text x={P.left + 42} y={386} fill={text} fontSize={11}>exact rule (this page)</text>
      <line x1={P.left + 220} y1={382} x2={P.left + 250} y2={382} stroke={ORDINARY} strokeWidth={2} strokeDasharray="6 4" />
      <text x={P.left + 256} y={386} fill={text} fontSize={11}>ordinary gravity (Gravity 6)</text>
      <rect x={P.left + 6} y={400} width={14} height={10} fill={MEASURED} opacity={0.5} />
      <text x={P.left + 26} y={409} fill={text} fontSize={11}>from published measurements (teal)</text>
      <rect x={P.left + 250} y={400} width={14} height={10} fill={EDGE} opacity={0.4} />
      <text x={P.left + 270} y={409} fill={text} fontSize={11}>calculated here (violet, cyan, yellow)</text>
    </svg>
  )
}

function SpeedSection() {
  const [speed, setSpeed] = useState<number>(SPEED_SLIDER.start)
  const edgeSpeed = lastSafeOrbitSpeedFractionOfLight()
  const trial = placeForSpeed(speed, PRESET_SGR.massSolarMasses)
  const at30 = placeForSpeed(GRAVITY_FLARES_2018.speedFractionOfLight, PRESET_SGR.massSolarMasses)
  const [g, a] = hotSpotRows()
  const mercury = almaOrbitComparedWithMercury()
  const c = SPEED_OF_LIGHT_KM_PER_SECOND
  return (
    <>
      <p style={paragraph}>
        The page’s two rules each give a launch speed for a circular orbit at any distance. Turned the other way round, they say how far out a circle of a given speed sits. That
        is exactly the question astronomers face when they measure the speed of gas near Sagittarius A*: the speed they see tells them roughly where the gas is. The picture draws
        both rules, the edge you found, and where two real measurements put the gas.
        (A daily-life comparison: a racetrack. The faster you want to go round without sliding off, the tighter the bend you need to be near the inside. Near a black hole the inside of the track also has a last bend, 3 horizon radii out, beyond which you cannot go round at any speed and stay there. Like any comparison it is not exact.)
      </p>
      <SpeedChart trialSpeed={speed} />
      <div style={{ ...note, color: 'inherit', fontSize: '0.875rem' }}>
        <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>How to read this picture.</strong></p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          <li><strong>Along the bottom</strong> is how far the orbit is from the black hole’s centre, in horizon radii (Black Holes 1), on a scale where each step multiplies the distance. <strong>Up the side</strong> is the orbit’s speed as a share of the speed of light, measured by someone hovering at that distance (Black Holes 2’s hovering observer).</li>
          <li><strong>The cyan line</strong> is the exact rule. It starts at the speed of light at 1.5 radii, and falls as you go out. <strong>The yellow dashed line</strong> is ordinary gravity (Gravity 6). The two lie close together only far out.</li>
          <li><strong>The rose strip</strong> (1 to 1.5 radii) is where no circular orbit exists at all. <strong>The pale violet strip</strong> (1.5 to 3) is where one exists on paper but any nudge ends it. <strong>The violet line</strong> at 3 radii is the last safe orbit from this page. To its right, circles last.</li>
          <li><strong>The teal dashed line</strong> is the speed ESO reports for gas circling Sagittarius A*: about 30% of the speed of light. <strong>The teal bar</strong> (3 to 5 radii) is where the GRAVITY team’s fit put the gas in 2018, converted to this page’s units, and <strong>the teal dot</strong> (about 5) is where the ALMA team’s fit put it in 2022. Only the left-to-right position of these two marks means anything; their height does not. <strong>The cyan and yellow dots</strong> on the 30% line are where this page’s two rules put a circular orbit of that speed.</li>
          <li><strong>The pink ring and dotted line</strong> follow the slider below.</li>
        </ul>
        <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>A worked moment.</strong> The exact rule says a circular orbit’s speed is √(1 ÷ (2 × (r − 1))), with r in horizon radii. Turned round: r = 1 + 1 ÷ (2 × v²). For v = 0.30: v² = 0.09, 2 × 0.09 = 0.18, 1 ÷ 0.18 ≈ 5.56, so r ≈ {fmt(radiusForCircularSpeed('exact', 0.3), 2)} horizon radii. For Sagittarius A* (horizon radius about {fmt(at30.exactKm / at30.exactInHorizonRadii / 1e6, 1)} million km on this page) that is about {fmt(at30.exactKm / 1e6)} million km from the centre. At the last safe orbit, r = 3, so v = √(1 ÷ 4) = {fmt(edgeSpeed, 2)}: exactly half the speed of light (calculated here).</p>
        <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>What to look for.</strong></p>
        <LookForList
          items={[
            { look: 'The violet line at 3 and the cyan curve where they cross.', means: `At the last safe orbit a circle moves at ${pct(edgeSpeed)} of the speed of light. Any circle faster than that is nearer in than the edge, and is one of the orbits a nudge ends.`, matters: 'This turns the edge into a speed limit for safe circles: a circular orbit can only last if it is slower than half the speed of light. The gas seen near Sagittarius A* is at about 30%, under the limit.' },
            { look: 'The teal bar and the teal dot, against the violet line.', means: `Both published fits lie at or beyond the edge: ${fmt(g.lowInHorizonRadii)} to ${fmt(g.highInHorizonRadii)} radii (GRAVITY, 2018) and about ${fmt(a.lowInHorizonRadii)} (ALMA, 2022), where the edge is ${LAST_SAFE_ORBIT_IN_HORIZON_RADII}.`, matters: 'Real gas has been tracked round a real black hole to within a few horizon radii of the edge. It has not been seen inside it.' },
            { look: 'The cyan dot on the 30% line, to the right of the teal bar.', means: `This page’s exact rule puts a circular orbit of 30% of light speed at ${fmt(at30.exactInHorizonRadii, 1)} radii, farther out than either fit. At the fits’ radii the rule gives ${pct(g.exactSpeedAtHighFractionOfLight)} (at ${fmt(g.highInHorizonRadii)}) and ${pct(g.exactSpeedAtLowFractionOfLight)} (at ${fmt(g.lowInHorizonRadii)}).`, matters: 'The two do not match exactly. Why is not something the pages we read say. The papers’ “about 30%” is a rough figure, and their fits include more than this page’s simple model does (section 6).' },
            { look: 'The gap between the yellow dot and the cyan dot.', means: `Ordinary gravity puts the same 30% circle at ${fmt(radiusForCircularSpeed('ordinary', 0.3), 2)} radii, exactly 1 closer in than the exact rule.`, matters: 'Where a measured speed places the gas depends on which rule you trust, and by about one horizon radius here. That is why astronomers use the exact theory for this gas, not Newton’s.' },
          ]}
        />
      </div>
      <p style={note}>
        <strong>Where the real picture comes from.</strong> <em>Measured and published:</em> the 30% speeds, the 45 and 70 minute laps and the two fitted radii (GRAVITY, 2018; ALMA, 2022). <em>Calculated here:</em> both curves, the edge’s 50% speed, the 6.6 and 5.6 radii, and the conversion of GRAVITY’s “6 to 10 gravitational radii” into 3 to 5 horizon radii. <em>Not claimed:</em> that the two rules were tested on this gas, that the published 30% is measured in the same sense as the speed on the vertical axis, or that the gas was at an exact circle.
      </p>

      <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: '1px dashed var(--border-color, #ccc)', borderRadius: '8px' }}>
        <p style={{ margin: '0 0 0.5rem', fontWeight: 'bold' }}>Try a speed (trial values)</p>
        <label style={{ display: 'block', marginBottom: '0.5rem' }}>
          A circular orbit moving at <strong>{pct(speed)}</strong> of the speed of light ({fmt(speed * c)} km/s)
          <input
            type="range"
            min={SPEED_SLIDER.min}
            max={SPEED_SLIDER.max}
            step={SPEED_SLIDER.step}
            value={speed}
            onChange={(e) => setSpeed(speedFromSlider(Number(e.target.value)))}
            aria-label={`Trial circular-orbit speed, as a percent of the speed of light, from ${pct(SPEED_SLIDER.min)} to ${pct(SPEED_SLIDER.max)}`}
            style={{ display: 'block', width: '100%', maxWidth: '520px' }}
          />
        </label>
        <p style={{ margin: '0 0 0.25rem' }}>
          Under the exact rule it sits at <strong>{fmt(trial.exactInHorizonRadii, 2)} horizon radii</strong>, which is about <strong>{fmt(trial.exactKm / 1e6, 1)} million km</strong> from Sagittarius A* (this page’s {fmt(PRESET_SGR.massSolarMasses / 1e6, 1)} million Suns). {trial.ordinaryOutsideHorizon ? `Under ordinary gravity it would sit at ${fmt(trial.ordinaryInHorizonRadii, 2)}.` : `Ordinary gravity would put it at ${fmt(trial.ordinaryInHorizonRadii, 2)}, inside the horizon, where that rule has no meaning.`}{' '}
          {trial.safeToCircle
            ? `That is beyond the last safe orbit (${LAST_SAFE_ORBIT_IN_HORIZON_RADII}), so a circle there would survive a small nudge.`
            : isAtOrInsideLastSafeOrbit(trial.exactInHorizonRadii) && Math.abs(trial.exactInHorizonRadii - LAST_SAFE_ORBIT_IN_HORIZON_RADII) < 1e-9
              ? `That is exactly the last safe orbit, and at the last safe orbit a small nudge ends the circle.`
              : `That is inside the last safe orbit (${LAST_SAFE_ORBIT_IN_HORIZON_RADII}), so a small nudge would end the circle.`}
        </p>
        <p style={{ ...note, margin: '0.25rem 0 0' }}>
          These are trial values for the thought experiment: they do not say that any real gas moves at that speed. They use this page’s rules for a black hole that does not spin.
        </p>
      </div>

      <div style={{ overflowX: 'auto', maxWidth: '100%', marginTop: '1rem' }}>
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <caption style={{ textAlign: 'left', fontWeight: 'bold', padding: '0.25rem 0.6rem' }}>Two measurements of gas circling Sagittarius A*, in this page’s units</caption>
          <thead>
            <tr>
              <th style={cell}>Measurement</th>
              <th style={cell}>Published radius, and in horizon radii</th>
              <th style={cell}>Speed: this page’s exact rule there, and published</th>
              <th style={cell}>Published lap time</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={cell}>{g.label}</td>
              <td style={cell}>“approximately six to ten times the gravitational radius”: <strong>{fmt(g.lowInHorizonRadii)} to {fmt(g.highInHorizonRadii)}</strong> horizon radii</td>
              <td style={cell}>{pct(g.exactSpeedAtLowFractionOfLight)} to {pct(g.exactSpeedAtHighFractionOfLight)}; published “about 30%”</td>
              <td style={cell}>{GRAVITY_FLARES_2018.periodMinutes} ± {GRAVITY_FLARES_2018.periodMinutesPlusMinus} minutes</td>
            </tr>
            <tr>
              <td style={cell}>{a.label}</td>
              <td style={cell}>“~5 Schwarzschild radii”: about <strong>{fmt(a.lowInHorizonRadii)}</strong> horizon radii</td>
              <td style={cell}>{pct(a.exactSpeedAtLowFractionOfLight)}; published “about 30%”</td>
              <td style={cell}>around {ALMA_HOT_SPOT_2022.periodMinutes} minutes</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p style={note}>
        What this table tells us: <strong>what it is</strong>, two groups’ fitted distances for gas circling the black hole, rewritten in one unit. <strong>What it means</strong>: both put the gas just beyond the edge (3), and in both the page’s rule gives a speed above the published 30%. <strong>Why it matters</strong>: the numbers agree in kind (a few horizon radii, a fraction of light speed) without agreeing to the digit, and this guide says so. ESO adds that ALMA’s orbit is “similar in size to that of the planet Mercury”: 5 Schwarzschild radii of a {fmt(ALMA_HOT_SPOT_2022.massSolarMasses / 1e6)}-million-Sun black hole is about {fmt(mercury.almaOrbitKm / 1e6)} million km, against Mercury’s {fmt(mercury.mercuryKm / 1e6, 1)} million km from the Sun (Mercury’s figure is general knowledge, not from a page we read): within {fmt(Math.abs(mercury.ratio - 1) * 100)}%.
      </p>
    </>
  )
}

// ---- Section 3: the two ESO pictures ----
function SimulationPicture() {
  const c = SPEED_OF_LIGHT_KM_PER_SECOND
  const v = GRAVITY_FLARES_2018.speedFractionOfLight
  return (
    <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
      <img
        src={`${BASE}images/black-holes/gravity-flares-orbit-simulation-eso1835a.jpg`}
        alt="A swirling, glowing cloud on a dark background, drawn from above. Blue and white wisps and loops curl round a dark middle. A thin dotted red arc runs along part of the inner ring at the upper left, and a large soft red-orange glow fills the bottom."
        width={1280}
        height={1281}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', width: '520px', height: 'auto', borderRadius: '6px' }}
      />
      <figcaption style={captionStyle}>
        <strong>Gas swirling at about 30% of light speed (a simulation).</strong> ESO’s caption: “This visualisation uses data from simulations of orbital motions of gas swirling around at about 30% of the speed of light on a circular orbit around the black hole.” ESO’s release of 31 October 2018 says GRAVITY saw “clumps of gas swirling around at about 30% of the speed of light on a circular orbit just outside its event horizon — the first time material has been observed orbiting close to the point of no return”.
        <br />
        <em>Credit: ESO/Gravity Consortium/L. Calçada. ESO says its images are licensed under Creative Commons Attribution 4.0 (CC BY 4.0), with the credit clear and visible. We used ESO’s “screen size” JPEG, 1,280 by 1,281 pixels (the full image is 2,970 by 2,972), unaltered; ESO marks it “not AI generated”.</em>
        <br />
        <strong>How to read this picture.</strong> <strong>It is not a photograph.</strong> It is a visualisation made from simulations, by an artist, so no one has seen this scene. <strong>The dark middle</strong> is where the black hole would be. <strong>The blue and white wisps</strong> are gas drawn swirling round it. ESO’s caption does not say what the red dots, the red arc or the red glow stand for, so this guide does not guess. What the caption does say is the motion: gas going round in a circle, not falling straight in.
        <br />
        <strong>A worked moment.</strong> 30% of the speed of light is {fmt(v * c)} km/s (calculated here from {fmt(c)} km/s). The Earth is about 40,000 km round (general knowledge), so a clump at that speed would cover more than twice that distance every second.
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> the swirl round the dark middle. <strong>What it means:</strong> the gas is drawn circling. This is the picture of an orbit: sideways motion that keeps missing what it falls toward, which you saw in Gravity 6. <strong>Why it matters:</strong> it is what the learner’s two probes do, but for real gas at a real black hole’s edge.
        <br />
        &bull; <strong>Look at</strong> how irregular the gas is, not a neat ring. <strong>What it means:</strong> the real gas is clumpy. ESO speaks of “clumps of gas”. <strong>Why it matters:</strong> a single bright clump going round and round is what lets astronomers time a lap.
        <br />
        &bull; <strong>Look at</strong> what the picture cannot show: the true size. <strong>What it means:</strong> a visualisation has no scale bar, and the pages we read give none for it. <strong>Why it matters:</strong> the distances on the chart above come from the papers’ fits, not from this picture.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> the speed of about 30%, from GRAVITY’s observations of three flares (the paper’s abstract: “clockwise looped motion on the sky”). <em>Drawn by the credited artist, from simulation data:</em> everything you see, including the colours. <em>Calculated here:</em> the km per second. <em>Not claimed:</em> that any of the shapes or colours was observed.
      </figcaption>
    </figure>
  )
}

function HotSpotPicture() {
  const mercury = almaOrbitComparedWithMercury()
  return (
    <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
      <img
        src={`${BASE}images/black-holes/sgra-hot-spot-orbit-eso2212a.jpg`}
        alt="On a black background, a glowing orange ring with three brighter patches, the Event Horizon Telescope's image of Sagittarius A*. Round it, a white dashed circle much larger than the ring, with a small arrowhead pointing clockwise. On the circle at the upper right sits a yellow-orange disc, the hot spot."
        width={1280}
        height={733}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', width: '760px', height: 'auto', borderRadius: '6px' }}
      />
      <figcaption style={captionStyle}>
        <strong>The hot spot’s orbit around Sagittarius A*.</strong> ESO’s caption: “a still image of the supermassive black hole Sagittarius A*, as seen by the Event Horizon Collaboration (EHT), with an artist’s illustration indicating where the modelling of the ALMA data predicts the hot spot to be and its orbit around the black hole.” ESO’s release of 22 September 2022 says: “We think we’re looking at a hot bubble of gas zipping around Sagittarius A* on an orbit similar in size to that of the planet Mercury, but making a full loop in just around 70 minutes.”
        <br />
        <em>Credit: EHT Collaboration, ESO/M. Kornmesser (Acknowledgment: M. Wielgus). CC BY 4.0 under ESO’s image-use page, with the credit in full. We used ESO’s “screen size” JPEG, 1,280 by 733 pixels, unaltered; ESO marks it “not AI generated”.</em>
        <br />
        <strong>How to read this picture.</strong> <strong>The glowing orange ring</strong> in the middle is the Event Horizon Telescope’s radio image of Sagittarius A*. <strong>The white dashed circle</strong> is the hot spot’s path, drawn by the artist from the model of the ALMA data. <strong>The yellow-orange disc</strong> is the hot spot, a bubble of hot gas. <strong>The arrowhead</strong> shows the direction of travel, clockwise as we see it. The circle’s size relative to the ring is the artist’s drawing, and we do not claim it to scale.
        <br />
        <strong>A worked moment.</strong> The ALMA paper’s fit is about {fmt(ALMA_HOT_SPOT_2022.schwarzschildRadii)} Schwarzschild radii. A {fmt(ALMA_HOT_SPOT_2022.massSolarMasses / 1e6)}-million-Sun black hole’s horizon radius is about {fmt(mercury.almaOrbitKm / ALMA_HOT_SPOT_2022.schwarzschildRadii / 1e6, 1)} million km (this page’s formula), so the orbit is about {fmt(ALMA_HOT_SPOT_2022.schwarzschildRadii)} × {fmt(mercury.almaOrbitKm / ALMA_HOT_SPOT_2022.schwarzschildRadii / 1e6, 1)} ≈ {fmt(mercury.almaOrbitKm / 1e6)} million km. Mercury is about {fmt(mercury.mercuryKm / 1e6, 1)} million km from the Sun, which is why ESO calls the sizes similar.
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> the dashed circle. <strong>What it means:</strong> a circular path at about {fmt(ALMA_HOT_SPOT_2022.schwarzschildRadii)} horizon radii, which the model says takes around {ALMA_HOT_SPOT_2022.periodMinutes} minutes a lap. <strong>Why it matters:</strong> that is a circular orbit, a little beyond the edge at {LAST_SAFE_ORBIT_IN_HORIZON_RADII}, which is where this page says circles can last.
        <br />
        &bull; <strong>Look at</strong> the yellow disc and the arrow. <strong>What it means:</strong> the hot spot goes round the black hole one way, clockwise on the sky. <strong>Why it matters:</strong> its direction, with the shape of the signal, is how the team inferred a magnetic field and hints of the black hole’s spin (Black Holes 8’s subject).
        <br />
        &bull; <strong>Look at</strong> what is in the middle. <strong>What it means:</strong> the orange ring is the EHT’s image of the same black hole. ESO says ALMA’s data were taken during the EHT’s April 2017 campaign. <strong>Why it matters:</strong> the hot spot was found in the same observations that gave us the first image of our own galaxy’s black hole, a coincidence of timing that gave the team their chance.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> the EHT’s image of Sagittarius A*, and the ALMA radio signal whose repeating pattern (about 70 minutes) led to the hot spot idea. <em>Drawn by the credited artist, from a model:</em> the dashed circle, the disc and the arrow. <em>Calculated here:</em> the km. <em>Not claimed:</em> that the hot spot was photographed.
      </figcaption>
    </figure>
  )
}

const LINKS = [
  { href: 'https://www.eso.org/public/news/eso1835/', label: 'ESO: “Most Detailed Observations of Material Orbiting close to a Black Hole” (31 October 2018, eso1835)', what: 'ESO’s release on GRAVITY’s flares: gas at about 30% of light speed on a circular orbit near the black hole.' },
  { href: 'https://arxiv.org/abs/1810.12641', label: 'The paper: “Detection of orbital motions near the last stable circular orbit of the massive black hole SgrA*” (arXiv 1810.12641)', what: 'the GRAVITY team’s paper, read through its abstract: the 45-minute period, and a radius of “approximately six to ten times the gravitational radius”.' },
  { href: 'https://www.eso.org/public/news/eso2212/', label: 'ESO: “Astronomers detect hot gas bubble swirling around the Milky Way’s supermassive black hole” (22 September 2022, eso2212)', what: 'ESO’s release on the hot bubble of gas circling Sagittarius A* in about 70 minutes, on an orbit like Mercury’s in size.' },
  { href: 'https://arxiv.org/abs/2209.09926', label: 'The paper: “Orbital motion near Sagittarius A* — Constraints from polarimetric ALMA observations” (arXiv 2209.09926)', what: 'the ALMA team’s paper, read through its abstract: the 70-minute signal and an orbit of about 5 Schwarzschild radii.' },
]

function Timeline() {
  const items: { when: string; what: string; src: string }[] = [
    { when: '31 Oct 2018', what: 'ESO announces that GRAVITY has seen gas orbiting at about 30% of the speed of light; the paper appears the same day.', src: 'ESO, arXiv' },
    { when: '16 Apr 2020', what: 'ESO reports that the star S2’s orbit turns like a rosette, as general relativity predicts (the introduction’s real orbits).', src: 'ESO' },
    { when: '22 Sep 2022', what: 'ESO announces ALMA’s hot spot, circling Sagittarius A* in about 70 minutes.', src: 'ESO' },
    { when: '30 May 2024', what: 'NASA’s NICER pages report gas in the “plunging region” of a black hole called MAXI J1820+070 (tutor point 9).', src: 'NASA' },
    { when: '19 Aug 2026', what: 'ESO announces S301, the star that comes closest to Sagittarius A*, at 1.78 billion km.', src: 'ESO' },
    { when: '2031', what: 'S301’s next closest passage, as ESO expects.', src: 'ESO' },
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

export function OrbitsNearBlackHoleFieldGuide() {
  const [g, a] = hotSpotRows()
  const at30 = radiusForCircularSpeed('exact', 0.3)
  const edgeSpeed = lastSafeOrbitSpeedFractionOfLight()
  return (
    <div style={{ marginTop: '2rem', padding: '1.25rem', border: `2px solid ${GUIDE}`, borderRadius: '10px', backgroundColor: 'rgba(124, 58, 237, 0.04)' }} data-testid="orbits-near-black-hole-field-guide">
      <h3 style={{ marginTop: 0, color: GUIDE }}>The Orbits Near a Black Hole field guide</h3>
      <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
        You launched two probes and saw one plunge. This guide goes to the one place in the sky where real gas has been timed going round a black hole this close to its edge: the black hole at the centre of
        our galaxy. It asks what the page’s two rules would say about that gas, and sorts popular ideas about orbits near a black hole into myth, fact and open question. Seven short sections, with two ESO pictures,
        a chart of its own and a slider. Every item is marked as a measurement, a calculation made on this page, or something still open.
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
              <td style={cell}>“A black hole pulls everything in, like a drain.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>Far out, a black hole’s gravity works like any other mass’s: at 20 horizon radii this page’s two rules differ in launch speed by only {fmt(speedGapPercent(20), 1)}%, and the star S2 has circled Sagittarius A* every 16 years (ESO). ESO’s own words: “anything that gets too close is doomed to be pulled beyond the event horizon”. Too close is the point.</td>
            </tr>
            <tr>
              <td style={cell}>“Nothing can circle close to a black hole.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>ESO reports gas “swirling around at about 30% of the speed of light on a circular orbit just outside its event horizon” (2018), and a hot spot making “a full loop in just around 70 minutes” (2022).</td>
            </tr>
            <tr>
              <td style={cell}>“The closest safe orbit is the horizon itself.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>For the simplest black hole, a circle that survives a nudge needs at least {LAST_SAFE_ORBIT_IN_HORIZON_RADII} horizon radii. There the circular speed is {pct(edgeSpeed)} of light’s, and no circle at all exists at 1.5 or less (this page).</td>
            </tr>
            <tr>
              <td style={cell}>“Astronomers have measured the last safe orbit.”</td>
              <td style={cell}><strong>Close, but not exactly</strong></td>
              <td style={cell}>GRAVITY’s paper places the gas “just outside the innermost, stable, prograde circular orbit”, at {fmt(g.lowInHorizonRadii)} to {fmt(g.highInHorizonRadii)} horizon radii. It is a fitted radius for a flare’s hot spot, not a measurement of the edge’s position.</td>
            </tr>
            <tr>
              <td style={cell}>“The edge is at the same place for every black hole.”</td>
              <td style={cell}><strong>Depends on spin</strong></td>
              <td style={cell}>It is at 3 radii for one that does not spin. GRAVITY’s abstract also reads the data against a spinning (Kerr) hole, “or near the retrograde ISCO of a highly spun-up Kerr hole”, and ALMA’s paper finds “hints of a positive black hole spin”. Black Holes 8 takes up spin.</td>
            </tr>
            <tr>
              <td style={cell}>“Everyone measures distance from a black hole the same way.”</td>
              <td style={cell}><strong>Watch the units</strong></td>
              <td style={cell}>GRAVITY’s paper counts in “gravitational radii” (GM/c², half a horizon radius); ALMA’s counts in “Schwarzschild radii” (this page’s horizon radius). “6 to 10” in one is 3 to 5 in the other. NASA’s “ISCO Facto?” also says 6 times the gravitational radius for the same edge.</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={2} title="How fast is a circular orbit, and how far out?">
        <Label kind="page-numbers" />
        <SpeedSection />
      </Section>

      <Section n={3} title="Two pictures from ESO">
        <Label kind="measured" />
        <p style={paragraph}>
          Sagittarius A* is the only black hole whose surroundings astronomers can watch closely enough to time the gas going round it. Two teams have done it in different kinds of light: GRAVITY in the infrared (2018) and ALMA in radio waves (2022). Both found gas going round in tens of minutes. The first picture is a visualisation of the 2018 result and the second an illustration of the 2022 one.
        </p>
        <SimulationPicture />
        <HotSpotPicture />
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
            <tr><td style={cell}>Gas circles Sagittarius A* at about 30% of the speed of light, with laps of tens of minutes</td><td style={cell}>GRAVITY’s infrared flares (2018) and ALMA’s radio hot spot (2022)</td><td style={cell}><strong>Measured</strong>, by two teams in two kinds of light; the lap times differ ({GRAVITY_FLARES_2018.periodMinutes} ± {GRAVITY_FLARES_2018.periodMinutesPlusMinus} against about {ALMA_HOT_SPOT_2022.periodMinutes} minutes), as they were different flares</td></tr>
            <tr><td style={cell}>The gas is at {fmt(g.lowInHorizonRadii)} to {fmt(g.highInHorizonRadii)} horizon radii (GRAVITY) or about {fmt(a.lowInHorizonRadii)} (ALMA)</td><td style={cell}>Model fits to the flares (“relativistic ray tracing”) and to the polarised radio signal</td><td style={cell}><strong>Fitted, not seen directly</strong>; the two fits overlap</td></tr>
            <tr><td style={cell}>A circular orbit at 30% of light speed would be at {fmt(at30, 1)} radii on this page’s exact rule</td><td style={cell}>Our calculation from the page’s formula</td><td style={cell}><strong>Our calculation</strong>, for a black hole that does not spin; it does not match the fits exactly</td></tr>
            <tr><td style={cell}>The last safe orbit is at 3 horizon radii</td><td style={cell}>General relativity, for a black hole that does not spin</td><td style={cell}><strong>A prediction</strong>; the gas is seen near it, not at it</td></tr>
            <tr><td style={cell}>What the gas does after it crosses the edge</td><td style={cell}>NICER’s “plunging region” report (tutor point 9) is the nearest report we read</td><td style={cell}><strong>Open</strong></td></tr>
          </tbody>
        </table>
      </Section>

      <Section n={6} title="Where the sources differ, and what this guide does not tell you">
        <Label kind="debated" />
        <ul style={{ margin: 0, paddingLeft: '1.25rem', lineHeight: 1.6 }}>
          <li><strong>Units.</strong> GRAVITY’s abstract counts in gravitational radii, ALMA’s in Schwarzschild radii. This guide converts both into this page’s horizon radii: 6 to 10 becomes 3 to 5, and 5 stays 5.</li>
          <li><strong>“Just outside the event horizon”, and “just outside the innermost stable orbit”.</strong> ESO’s release says the circular orbit is “just outside its event horizon”; the paper’s abstract says “just outside the innermost, stable … circular orbit” and puts it at {fmt(g.lowInHorizonRadii)} to {fmt(g.highInHorizonRadii)} horizon radii. On this page’s scale that is a few times the horizon radius, so “just” is relative.</li>
          <li><strong>The fits against this page’s rule.</strong> The fits put the gas at {fmt(g.lowInHorizonRadii)} to {fmt(g.highInHorizonRadii)} radii (GRAVITY) and about {fmt(a.lowInHorizonRadii)} (ALMA). The page’s rule puts a circle at 30% of light speed at {fmt(at30, 1)}. The pages we read do not say whether their “30%” is measured the way the vertical axis is (by a hovering observer), or whether the difference comes from their models, which are more detailed than this page’s.</li>
          <li><strong>The black hole’s mass.</strong> The papers use 4 million Suns; this page uses {fmt(PRESET_SGR.massSolarMasses / 1e6, 1)} million (Black Holes 1). The edge is at 3 horizon radii for either.</li>
          <li><strong>Not covered:</strong> a formula for the lap time (this page does not use one); the magnetic field and polarisation that both teams used; what a “hot spot” is made of; spinning black holes; the plunge itself. No plain NASA page on these flares was found (searched 17 December 2026); NASA’s “ISCO Facto?” is linked above.</li>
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
        <strong>Source note.</strong> Read on 17 December 2026 as raw text: ESO’s releases eso1835 (31 October 2018) and eso2212 (22 September 2022) and the pages of the two pictures, and the arXiv abstracts of the two papers (1810.12641 and 2209.09926). ESO’s image-use page (images are licensed under CC BY 4.0, “provided the credit is clear and visible”) was read through a helper.
        Not read: either paper’s full text, and any page that gives a lap-time formula. Mercury’s distance from the Sun and the Earth’s circumference are general knowledge, not read on a page for this guide.
      </p>
    </div>
  )
}
