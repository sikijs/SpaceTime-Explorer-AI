import { useState } from 'react'
import type { ReactNode } from 'react'
import {
  CLOCK_TICK_SECONDS,
  ESO_GW170817,
  FERMI_GRB_090510,
  GUIDE_CLOCK_SPEEDS,
  GUIDE_OBSERVER_SPEEDS,
  GUIDE_SLIDER,
  LIGHT_SECOND_KM,
  LIGO_GW170817,
  MOON_DISTANCE_KM,
  gapOverTravelTime,
  intervalCurveTime,
  intervalSpread,
  moonDistancesForLightSeconds,
  readingsForObservers,
  runIntervalExperiment,
} from '../physics/spacetimeInterval'
import { ExternalLink } from './TidalEffectExperiment'
import { LookForList } from './WideBinariesExperiment'

// Spacetime Geometry, Experiment 1: "The interval field guide" (Step 10, 19 December 2026), shown after the tutor's explanation so that it gives away nothing before the
// learner has guessed (CLAUDE.md §12). Draft wording: docs/audit/spacetime-geometry/01-fieldguide-draft-wording.md (owner's standing "approve all defaults", 15 December 2026).
// Every number comes from the physics module (CLAUDE.md §9). It does not explain the minus sign, light cones or the zero-or-negative question (Spacetime Geometry 2 onward).
// Sources read on 19 December 2026 through helpers: ESO eso1733 (16 Oct 2017), its image page eso1733a and ESO's copyright page (CC BY 4.0); NASA's Moon Fact Sheet (11 Jan 2024);
// NIST, "The Meter" (28 May 2026); Einstein Online, "Time dilation on the road" and its glossary entry for spacetime. Earlier (1 December 2026): NASA's Fermi page, LIGO's summary,
// Wikisource's Minkowski lecture (21 September 1908).

const BASE = import.meta.env.BASE_URL
const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const note = { fontSize: '0.8125rem', margin: '0.5rem 0 0', color: 'var(--text-muted)' } as const
const cell = { padding: '0.35rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const, verticalAlign: 'top' as const }
const captionStyle = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' } as const
const two = (n: number) => n.toFixed(2)
const signed = (n: number) => (n > 0 ? `+${n}` : String(n))
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹'
const superscript = (n: number) => `${n < 0 ? '⁻' : ''}${String(Math.abs(n)).split('').map((d) => SUP[Number(d)]).join('')}`
// 4.9e-16 -> "4.9 × 10⁻¹⁶"
export function sciText(x: number): string {
  const exponent = Math.floor(Math.log10(x))
  return `${Number((x / 10 ** exponent).toPrecision(2))} × 10${superscript(exponent)}`
}

const LAB_COLOR = '#38bdf8'
const CLOCK_COLOR = '#10b981'
const PASSING_COLOR = '#fbbf24'
const CURVE_COLOR = '#a3e635'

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

// ---- Section 2: our own picture, "Every observer's readings sit on one curve" ----
const W = { left: 80, right: 680, bottom: 350, top: 50, scale: 30 } // 30 pixels per second or light-second, on both axes
const px = (distance: number) => (W.left + W.right) / 2 + distance * W.scale
const py = (time: number) => W.bottom - time * W.scale

function curvePath(): string {
  const points: string[] = []
  for (let d = -9.9; d <= 9.901; d += 0.3) points.push(`${points.length === 0 ? 'M' : 'L'}${px(d).toFixed(1)},${py(intervalCurveTime(d)).toFixed(1)}`)
  return points.join(' ')
}

function ReadingsPicture({ clockSpeed, observerSpeed }: { clockSpeed: number; observerSpeed: number }) {
  const text = '#e5e7eb'
  const muted = '#9ca3af'
  const run = runIntervalExperiment(clockSpeed, observerSpeed)
  const lab = run.lab
  const clock = run.clockFrame
  const passing = run.passing
  const ticksX = [-10, -8, -6, -4, -2, 0, 2, 4, 6, 8, 10]
  const ticksY = [0, 2, 4, 6, 8, 10]
  const alt = `A chart. Across the bottom: the distance between the clock's two ticks, from minus 10 to 10 light-seconds. Up the side: the time between the ticks, from 0 to 10 seconds. A green curve opens upward from the point at distance 0 and time 1 second. Three dots sit on it: the lab at ${two(lab.distanceBetween)} light-seconds and ${two(lab.timeBetween)} seconds, the clock itself at 0 and 1 second, and a passing observer at ${two(passing.distanceBetween)} light-seconds and ${two(passing.timeBetween)} seconds. Time squared minus distance squared is ${two(lab.intervalSquared)} at all three.`
  // Each label sits off its dot on a short line, so that dots that are close together stay readable. The trial observer's label goes to the side away from the lab.
  const passingRight = passing.distanceBetween >= lab.distanceBetween
  const dot = (r: { distanceBetween: number; timeBetween: number }) => ({ x: px(r.distanceBetween), y: py(r.timeBetween) })
  const labels = [
    { text: 'The lab', color: LAB_COLOR, ...dot(lab), tx: dot(lab).x + 30, ty: dot(lab).y + 30, anchor: 'start' as const },
    { text: 'The moving clock itself', color: CLOCK_COLOR, ...dot(clock), tx: dot(clock).x - 34, ty: dot(clock).y + 24, anchor: 'end' as const },
    { text: 'your trial observer', color: PASSING_COLOR, ...dot(passing), tx: dot(passing).x + (passingRight ? 34 : -34), ty: dot(passing).y - (passingRight ? 60 : 34), anchor: passingRight ? ('start' as const) : ('end' as const) },
  ]
  return (
    <svg viewBox="0 0 760 420" style={{ width: '100%', maxWidth: '760px', display: 'block', background: '#0f172a', borderRadius: '8px' }} role="img" aria-label={alt}>
      <text x={16} y={24} fill={text} fontSize={14} fontWeight="bold">Every observer’s two readings sit on one curve</text>
      <text x={16} y={42} fill={muted} fontSize={11}>Calculated here. Each dot is one observer’s (distance, time) between the clock’s two ticks. Both scales are in steps of 2.</text>
      {ticksX.map((d) => (
        <g key={d}>
          <line x1={px(d)} y1={W.top + 10} x2={px(d)} y2={W.bottom} stroke="#1e293b" />
          <text x={px(d)} y={W.bottom + 15} fill={muted} fontSize={10} textAnchor="middle">{d}</text>
        </g>
      ))}
      {ticksY.map((t) => (
        <g key={t}>
          <line x1={W.left} y1={py(t)} x2={W.right} y2={py(t)} stroke="#1e293b" />
          <text x={W.left - 6} y={py(t) + 3} fill={muted} fontSize={10} textAnchor="end">{t}</text>
        </g>
      ))}
      <text x={(W.left + W.right) / 2} y={W.bottom + 34} fill={muted} fontSize={11} textAnchor="middle">the distance between the two ticks, in light-seconds (a minus sign: the second tick is on the other side of the first)</text>
      <text x={16} y={(W.top + W.bottom) / 2} fill={muted} fontSize={11} textAnchor="middle" transform={`rotate(-90 16 ${(W.top + W.bottom) / 2})`}>the time between the ticks, in seconds</text>
      <path d={curvePath()} fill="none" stroke={CURVE_COLOR} strokeWidth={3} />
      <text x={px(0)} y={py(6.2)} fill={CURVE_COLOR} fontSize={11} fontWeight="bold" textAnchor="middle">every reading with time² − distance² = 1</text>
      {/* the passing observer's two readings, dropped onto the two scales */}
      <line x1={px(passing.distanceBetween)} y1={py(passing.timeBetween)} x2={px(passing.distanceBetween)} y2={W.bottom} stroke={PASSING_COLOR} strokeDasharray="3 4" />
      <line x1={px(passing.distanceBetween)} y1={py(passing.timeBetween)} x2={px(0)} y2={py(passing.timeBetween)} stroke={PASSING_COLOR} strokeDasharray="3 4" />
      <circle cx={px(lab.distanceBetween)} cy={py(lab.timeBetween)} r={7} fill={LAB_COLOR} stroke="#0f172a" strokeWidth={1.5} />
      <circle cx={px(clock.distanceBetween)} cy={py(clock.timeBetween)} r={7} fill={CLOCK_COLOR} stroke="#0f172a" strokeWidth={1.5} />
      <circle cx={px(passing.distanceBetween)} cy={py(passing.timeBetween)} r={9} fill="none" stroke={PASSING_COLOR} strokeWidth={3} />
      {labels.map((l) => (
        <g key={l.text}>
          <line x1={l.x} y1={l.y} x2={l.tx} y2={l.ty} stroke={l.color} strokeWidth={1} />
          <text x={l.tx + (l.anchor === 'start' ? 4 : -4)} y={l.ty + 3} fill={l.color} fontSize={11} fontWeight="bold" textAnchor={l.anchor}>{l.text}</text>
        </g>
      ))}
      <circle cx={W.left + 6} cy={403} r={5} fill={LAB_COLOR} />
      <text x={W.left + 16} y={407} fill={text} fontSize={11}>the lab</text>
      <circle cx={W.left + 110} cy={403} r={5} fill={CLOCK_COLOR} />
      <text x={W.left + 120} y={407} fill={text} fontSize={11}>the clock itself</text>
      <circle cx={W.left + 260} cy={403} r={6} fill="none" stroke={PASSING_COLOR} strokeWidth={2.5} />
      <text x={W.left + 272} y={407} fill={text} fontSize={11}>your trial observer (the slider)</text>
      <line x1={W.left + 470} y1={403} x2={W.left + 500} y2={403} stroke={CURVE_COLOR} strokeWidth={3} />
      <text x={W.left + 506} y={407} fill={text} fontSize={11}>the curve</text>
    </svg>
  )
}

function ReadingsSection() {
  const [clockSpeed, setClockSpeed] = useState<number>(0.6)
  const [observerSpeed, setObserverSpeed] = useState<number>(GUIDE_SLIDER.start)
  const trial = readingsForObservers(clockSpeed, [observerSpeed])[0]
  const rows = readingsForObservers(clockSpeed, GUIDE_OBSERVER_SPEEDS)
  const worked = runIntervalExperiment(0.6, 0)
  const moonLightSeconds = MOON_DISTANCE_KM / LIGHT_SECOND_KM
  return (
    <>
      <p style={paragraph}>
        On the page you saw three observers’ numbers in a table. Here are all the observers you could imagine, on one picture. Put the two ticks of the clock at a distance and a time apart, as each observer measures them,
        and plot that pair as a dot. (A daily-life comparison: a map reference. A grid reference gives a place as two numbers, and a different map, turned around, gives different numbers for the same place. Here each observer’s
        “map” is their own speed.)
      </p>
      <ReadingsPicture clockSpeed={clockSpeed} observerSpeed={observerSpeed} />
      <div style={{ ...note, color: 'inherit', fontSize: '0.875rem' }}>
        <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>How to read this picture.</strong></p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          <li><strong>Across the bottom</strong> is the distance between the clock’s two ticks, in light-seconds (one light-second is the distance light travels in one second, about {Math.round(LIGHT_SECOND_KM).toLocaleString('en-US')} kilometers). <strong>Up the side</strong> is the time between them, in seconds. A dot further up means the observer found more time between the ticks. A dot further from the middle means they found more distance.</li>
          <li><strong>The blue dot</strong> is the lab, <strong>the green dot</strong> is the clock itself (it is the dot at the bottom of the curve: no distance, one second, the clock’s own face), and <strong>the amber ring</strong> is a passing observer whose speed you choose with the slider. The dotted amber lines drop from the ring onto the two scales, to show its two readings.</li>
          <li><strong>The green curve</strong> is every pair of readings whose time² − distance² comes to exactly 1 (one second squared, the clock’s own tick squared). It is drawn from the sum, not from the dots.</li>
          <li><strong>Speeds.</strong> “{signed(0.5)}c” means half the speed of light in the same direction as the clock; a minus sign means the opposite direction. The buttons choose the clock’s speed.</li>
        </ul>
        <p style={{ margin: '0.75rem 0 0.25rem' }}>
          <strong>A worked moment.</strong> The clock moves at 0.6c. The lab finds {two(worked.lab.timeBetween)} seconds between the ticks and {two(worked.lab.distanceBetween)} light-seconds. Then {two(worked.lab.timeBetween)} × {two(worked.lab.timeBetween)} = {two(worked.lab.timeBetween ** 2)}, {two(worked.lab.distanceBetween)} × {two(worked.lab.distanceBetween)} = {two(worked.lab.distanceBetween ** 2)}, and {two(worked.lab.timeBetween ** 2)} − {two(worked.lab.distanceBetween ** 2)} = {two(worked.lab.intervalSquared)}.
          The clock itself finds {two(worked.clockFrame.timeBetween)} second and no distance: 1 × 1 − 0 × 0 = {two(worked.clockFrame.intervalSquared)}. Same number, different dots. The lab’s {two(worked.lab.distanceBetween)} light-seconds is about {two(moonDistancesForLightSeconds(worked.lab.distanceBetween))} of the Moon’s distance (the Moon is about {two(moonLightSeconds)} light-seconds away).
        </p>
        <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>What to look for.</strong></p>
        <LookForList
          items={[
            { look: 'The blue dot, the green dot and the amber ring in different places.', means: `At this clock speed the lab found ${two(rows.find((r) => r.observerSpeed === 0)!.timeBetween)} seconds and ${two(rows.find((r) => r.observerSpeed === 0)!.distanceBetween)} light-seconds, the clock found 1 second and 0, and your trial observer found ${two(trial.timeBetween)} seconds and ${two(Math.abs(trial.distanceBetween))} light-seconds.`, matters: 'This is the disagreement the page began with: observers who move differently do not agree on the time between two events, or on the distance.' },
            { look: 'The green curve passing through all three, wherever you put the slider.', means: `Each dot’s time² − distance² is ${two(trial.intervalSquared)}, to rounding, for every observer from −0.9c to +0.9c.`, matters: 'The curve is the picture of “one number everyone agrees on”: moving the slider slides the amber ring along the curve and never off it. That is the interval, seen as a shape.' },
            { look: 'The ring’s height when you push the slider to either end.', means: 'The more the observer’s motion differs from the clock’s, the further up and out the dot goes: more time and more distance between the same two ticks.', matters: 'The readings can grow a lot, yet the curve keeps them tied together, so a large distance always comes with a larger time. That tie is what the interval measures.' },
          ]}
        />
      </div>
      <p style={note}>
        <strong>Where the real picture comes from.</strong> <em>Calculated here:</em> every dot and the curve, from time dilation (Experiment 3) and the Lorentz transformation (Experiment 11), which are this page’s own model. <em>Measured and published:</em> the speed of light’s exact value, 299,792.458 km per second (NIST). <em>Imagined for the question:</em> the amber trial observer and the clock’s speed on the buttons. <em>Not claimed:</em> that these are measurements; nobody has timed a clock at 0.9c passing a lab, and the picture is the model’s numbers.
      </p>

      <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: '1px dashed var(--border-color, #ccc)', borderRadius: '8px' }}>
        <p style={{ margin: '0 0 0.5rem', fontWeight: 'bold' }}>Try an observer (trial values)</p>
        <div role="group" aria-label="Choose the clock's speed" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
          {GUIDE_CLOCK_SPEEDS.map((v) => (
            <button key={v} type="button" onClick={() => setClockSpeed(v)} aria-pressed={clockSpeed === v} className="toggle-button" style={{ padding: '0.35rem 0.8rem', fontWeight: clockSpeed === v ? 'bold' : 'normal', border: clockSpeed === v ? `2px solid ${PASSING_COLOR}` : '1px solid #888', borderRadius: '6px', background: 'transparent', color: 'inherit', cursor: 'pointer' }}>
              Clock at {v}c
            </button>
          ))}
        </div>
        <label style={{ display: 'block', marginBottom: '0.5rem' }}>
          Observer’s speed: <strong>{signed(observerSpeed)}c</strong>
          <input
            type="range"
            min={GUIDE_SLIDER.min}
            max={GUIDE_SLIDER.max}
            step={GUIDE_SLIDER.step}
            value={observerSpeed}
            onChange={(e) => setObserverSpeed(Math.round(Number(e.target.value) * 100) / 100)}
            aria-label="Trial observer speed as a fraction of the speed of light; a minus sign means the opposite direction to the clock"
            style={{ display: 'block', width: '100%', maxWidth: '520px' }}
          />
        </label>
        <p style={{ margin: '0 0 0.25rem' }}>
          This observer finds <strong>{two(trial.timeBetween)} seconds</strong> and <strong>{two(Math.abs(trial.distanceBetween))} light-seconds</strong> between the ticks ({two(trial.distanceInMoonDistances)} Moon distances), and time² − distance² = <strong>{two(trial.intervalSquared)}</strong>.
        </p>
        <p style={{ ...note, margin: '0.25rem 0 0' }}>
          These are trial values. They use this page’s own model, and do not say a real clock is moving like this.
        </p>
      </div>

      <div style={{ overflowX: 'auto', maxWidth: '100%', marginTop: '1rem' }}>
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <caption style={{ textAlign: 'left', fontWeight: 'bold', padding: '0.25rem 0.6rem' }}>Five observers, one clock at {clockSpeed}c: what each reads between the clock’s two ticks</caption>
          <thead>
            <tr>
              <th style={cell}>Observer’s speed</th>
              <th style={cell}>Time between (seconds)</th>
              <th style={cell}>Distance between (light-seconds)</th>
              <th style={cell}>That distance, in Moon distances</th>
              <th style={cell}>time² − distance²</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.observerSpeed}>
                <td style={cell}>{signed(r.observerSpeed)}c</td>
                <td style={cell}>{two(r.timeBetween)}</td>
                <td style={cell}>{two(Math.abs(r.distanceBetween))}</td>
                <td style={cell}>{two(r.distanceInMoonDistances)}</td>
                <td style={cell}><strong>{two(r.intervalSquared)}</strong></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={note}>
        What this table tells us: <strong>what it is</strong>, five observers’ readings of the same two ticks. <strong>What it means</strong>: the time runs from {two(Math.min(...rows.map((r) => r.timeBetween)))} to {two(Math.max(...rows.map((r) => r.timeBetween)))} seconds and the distance from {two(Math.min(...rows.map((r) => Math.abs(r.distanceBetween))))} to {two(Math.max(...rows.map((r) => Math.abs(r.distanceBetween))))} light-seconds, yet the last column is {two(rows[0].intervalSquared)} on every row (the biggest gap between any two rows is {intervalSpread(rows).toExponential(0)}, rounding only). <strong>Why it matters</strong>: it is the page’s one result in a single block. The Moon column only gives a feel for how far a light-second is. This is our calculation, not a measurement.
      </p>
    </>
  )
}

// ---- Section 3: ESO's artist's impression of the merging neutron stars (GW170817) ----
function EsoArtwork() {
  const fraction = gapOverTravelTime(ESO_GW170817.gapSecondsApprox, ESO_GW170817.distanceLightYears)
  const ligo = gapOverTravelTime(LIGO_GW170817.gapSeconds, ESO_GW170817.distanceLightYears)
  return (
    <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
      <img
        src={`${BASE}images/spacetime-geometry/gw170817-merging-neutron-stars-eso1733a.jpg`}
        alt="An illustration: a dazzling white-blue burst at the centre, ringed by softer blue and violet glows, with curved bands of blue light sweeping outward across a dark, starry background and a thin bright streak running sideways through the middle."
        width={1280}
        height={843}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', width: '760px', height: 'auto', borderRadius: '6px' }}
      />
      <figcaption style={captionStyle}>
        <strong>The merger of two neutron stars, drawn.</strong> ESO’s caption: “This artist’s impression shows two tiny but very dense neutron stars at the point at which they merge and explode as a kilonova. Such a very rare event is expected to produce both gravitational waves and a short gamma-ray burst, both of which were observed on 17 August 2017 by LIGO–Virgo and Fermi/INTEGRAL respectively.”
        <br />
        <em>Credit: ESO/L. Calçada/M. Kornmesser. Licensed by ESO under Creative Commons Attribution 4.0 International (ESO’s copyright page); the credit is unaltered. We used ESO’s 1,280-pixel “screen” size (ESO lists a 5,000 by 3,293 original), otherwise unaltered.</em>
        <br />
        <strong>How to read this picture.</strong> A <strong>neutron star</strong> is the tiny, very dense core left when a big star dies (ESO’s caption calls them “tiny but very dense”). <strong>The dazzling centre</strong> is the moment of the merger, which ESO calls a kilonova. <strong>The curved blue bands</strong> look like ripples spreading outward. ESO’s caption does not say what they stand for, so reading them as the ripples called gravitational waves is our own guess, not ESO’s. It is an illustration: the colours, the glow and the bands are the artist’s, and nobody could see this from 130 million light-years away.
        <br />
        <strong>A worked moment.</strong> ESO’s release says the detectors saw gravitational waves, and “about two seconds later” two space observatories saw a short burst of gamma rays from the same area. It puts the source “about {String(ESO_GW170817.distanceLightYears / 1e6)} million light-years” away. Two seconds out of {String(ESO_GW170817.distanceLightYears / 1e6)} million years of travel is a fraction of about {sciText(fraction)} (our arithmetic: seconds divided by the seconds in {String(ESO_GW170817.distanceLightYears / 1e6)} million years). With LIGO’s more exact {LIGO_GW170817.gapSeconds} seconds it is about {sciText(ligo)}.
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> the bright centre and the bands leaving it. <strong>What it means:</strong> one event, at one place and one moment, sent out two kinds of signal. <strong>Why it matters:</strong> the page’s “event” is exactly this: something at one place and one time that different observers can all measure.
        <br />
        &bull; <strong>Look at</strong> the two seconds in the caption beside the {String(ESO_GW170817.distanceLightYears / 1e6)} million years. <strong>What it means:</strong> after a journey that long, the two signals were apart by a few parts in a thousand trillion. <strong>Why it matters:</strong> if light had a different speed for different observers, the interval would not stay the same; this is a test of that starting fact.
        <br />
        &bull; <strong>Look at</strong> what the picture cannot show. <strong>What it means:</strong> it is a drawing, and what the telescopes recorded were a gravitational-wave signal, a gamma-ray burst and later a faint point of light. <strong>Why it matters:</strong> the numbers come from the records, not from the drawing.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Drawn by the credited artists:</em> everything you see. <em>Measured and published:</em> the detection date, “about two seconds” and “about 130 million light-years” (ESO eso1733), and 1.7 seconds (LIGO). <em>Calculated here:</em> the fractions. <em>Not claimed:</em> that the bands are gravitational waves, or that the picture is to scale.
      </figcaption>
    </figure>
  )
}

const LINKS = [
  { href: 'https://www.eso.org/public/news/eso1733/', label: 'ESO: “ESO Telescopes Observe First Light from Gravitational Wave Source” (16 October 2017)', what: 'the press release behind the picture: the detection on 17 August 2017, the gamma-ray burst “about two seconds later”, and the galaxy about 130 million light-years away.' },
  { href: 'https://www.eso.org/public/images/eso1733a/', label: 'ESO: the artist’s impression of merging neutron stars (image page)', what: 'the picture above, with ESO’s caption and the credit line to use with it.' },
  { href: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html', label: 'NASA: Moon fact sheet', what: 'the Moon’s distance, 384,400 km on average, and the range, about 357,000 to 407,000 km, used for the “Moon distances” column.' },
  { href: 'https://www.einstein-online.info/en/spotlight/time_dilation_road/', label: 'Einstein Online (Max Planck Institute for Gravitational Physics): “Time dilation on the road”', what: 'a plain page, with a hikers-on-roads comparison, on why observers can disagree about time and distance. It does not describe the interval; its glossary says observers “agree as to what events there are”.' },
]

function Timeline() {
  const items: { when: string; what: string; src: string }[] = [
    { when: '21 Sep 1908', what: 'Minkowski gives his lecture “Space and Time” in Cologne.', src: 'Wikisource (Saha’s translation)' },
    { when: '1983', what: 'The metre is redefined from the speed of light, “locking” it at 299,792,458 metres per second.', src: 'NIST' },
    { when: '28 Oct 2009', what: 'NASA reports that two particles of light from GRB 090510, with energies a million times apart, arrived nine-tenths of a second apart after about 7.3 billion light-years.', src: 'NASA' },
    { when: '17 Aug 2017', what: 'LIGO and Virgo detect gravitational waves from GW170817; “about two seconds later” Fermi and INTEGRAL see a gamma-ray burst.', src: 'ESO' },
    { when: '16 Oct 2017', what: 'ESO announces that its telescopes saw the light of the same merger, in a galaxy about 130 million light-years away.', src: 'ESO' },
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

export function SpacetimeIntervalFieldGuide() {
  const rows = readingsForObservers(0.6, GUIDE_OBSERVER_SPEEDS)
  const fermi = gapOverTravelTime(FERMI_GRB_090510.arrivalGapSeconds, FERMI_GRB_090510.distanceLightYears)
  return (
    <div style={{ marginTop: '2rem', padding: '1.25rem', border: `2px solid ${GUIDE}`, borderRadius: '10px', backgroundColor: 'rgba(124, 58, 237, 0.04)' }} data-testid="interval-field-guide">
      <h3 style={{ marginTop: 0, color: GUIDE }}>The interval field guide</h3>
      <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
        You found that time and distance change from observer to observer while time² − distance² does not. This guide puts every observer on one picture, sorts popular ideas into myth, fact and open question,
        and shows the real tests behind the fact the interval rests on. Seven short sections, with a picture of our own, a slider, a table and a picture from ESO. Every item is marked as a measurement,
        a calculation made on this page, or something still open.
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
              <td style={cell}>“If two observers disagree about the time and the distance, they must disagree about everything.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>In the table in section 2, five observers find times from {two(Math.min(...rows.map((r) => r.timeBetween)))} to {two(Math.max(...rows.map((r) => r.timeBetween)))} seconds, yet time² − distance² is {two(rows[0].intervalSquared)} for all of them (our calculation). Einstein Online’s glossary says observers “agree as to what events there are”.</td>
            </tr>
            <tr>
              <td style={cell}>“Space and time are just the same thing.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>Minkowski said “some sort of union of the two”, not that they are the same. The tutor’s point 3 showed one sign of the difference: the interval subtracts the distance’s square, where a stick’s length adds. Later chapters of this group go into what that means.</td>
            </tr>
            <tr>
              <td style={cell}>“The interval has been measured directly.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>The numbers on this page are calculations. The real tests below are of the speed of light, the starting fact the interval rests on. They did not measure the interval itself (tutor point 7).</td>
            </tr>
            <tr>
              <td style={cell}>“A light-second is only a rough distance.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>Since 1983 the metre is defined from the speed of light, which NIST says is “locked” at 299,792,458 m/s. So a light-second is exactly {LIGHT_SECOND_KM.toLocaleString('en-US')} km, and the Moon, at about {MOON_DISTANCE_KM.toLocaleString('en-US')} km on average, is about {two(MOON_DISTANCE_KM / LIGHT_SECOND_KM)} light-seconds away.</td>
            </tr>
            <tr>
              <td style={cell}>“Light of different energies travels at different speeds.”</td>
              <td style={cell}><strong>No difference found, to a limit</strong></td>
              <td style={cell}>NASA’s Fermi page: two particles of light whose energies differed “by a million times” arrived “just nine-tenths of a second apart” after about {String(FERMI_GRB_090510.distanceLightYears / 1e9)} billion light-years, which is about {sciText(fermi)} of the trip (our arithmetic). A test can only set a limit; it cannot show the difference is exactly zero.</td>
            </tr>
            <tr>
              <td style={cell}>“Gravitational waves are known to travel at exactly the speed of light.”</td>
              <td style={cell}><strong>Tested, not exact</strong></td>
              <td style={cell}>LIGO’s summary puts the fractional difference between the two speeds between −3 × 10⁻¹⁵ and 7 × 10⁻¹⁶: a narrow range that includes zero, not a proof that it is zero.</td>
            </tr>
            <tr>
              <td style={cell}>“Could light’s speed differ by a tiny amount for some kinds of light?”</td>
              <td style={cell}><strong>Still open, within the limits</strong></td>
              <td style={cell}>NASA says Fermi’s test “eliminates any approach to a new theory of gravity that predicts a strong energy dependent change in the speed of light”. Weaker changes, below what the test could detect, are not ruled out.</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={2} title="Every observer’s readings, on one picture">
        <Label kind="page-numbers" />
        <ReadingsSection />
      </Section>

      <Section n={3} title="The real test behind the idea, drawn by ESO">
        <Label kind="measured" />
        <p style={paragraph}>
          The opening of this page was about this event. The tutor’s point 7 described the test; here is ESO’s picture of it.
        </p>
        <EsoArtwork />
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
            <tr><td style={cell}>Observers disagree on time and distance but find the same time² − distance² for the clock’s two ticks</td><td style={cell}>This page’s model: time dilation (Experiment 3) and the Lorentz transformation (Experiment 11)</td><td style={cell}><strong>Our calculation</strong>; exact inside the model</td></tr>
            <tr><td style={cell}>Light has the same speed for every observer</td><td style={cell}>Fermi 2009 (NASA); LIGO, Virgo, Fermi and INTEGRAL 2017 (LIGO, ESO)</td><td style={cell}><strong>Tested to a limit</strong>: about one part in 10¹⁷ (NASA’s scientist), a few parts in 10¹⁵ (LIGO); not proven exact</td></tr>
            <tr><td style={cell}>A light-second is {LIGHT_SECOND_KM.toLocaleString('en-US')} km</td><td style={cell}>NIST: the metre is defined from the speed of light</td><td style={cell}><strong>Exact, by definition</strong></td></tr>
            <tr><td style={cell}>The Moon is about {two(MOON_DISTANCE_KM / LIGHT_SECOND_KM)} light-seconds away</td><td style={cell}>NASA’s Moon fact sheet: 384,400 km average</td><td style={cell}><strong>An average</strong>; the distance ranges from about 357,000 to 407,000 km</td></tr>
            <tr><td style={cell}>The interval itself has been measured</td><td style={cell}>No source read says so</td><td style={cell}><strong>Not claimed</strong></td></tr>
          </tbody>
        </table>
      </Section>

      <Section n={6} title="Where the sources differ, and what this guide does not tell you">
        <Label kind="debated" />
        <ul style={{ margin: 0, paddingLeft: '1.25rem', lineHeight: 1.6 }}>
          <li><strong>1.7 seconds or about two?</strong> LIGO’s page says the gamma rays came “only 1.7 seconds after the gravitational-wave signal”. ESO’s release says “about two seconds later”. They are the same event described to different precision; the page uses 1.7 in tutor point 7 and shows both here.</li>
          <li><strong>A hundred million or 130 million light-years?</strong> LIGO says “over a hundred million”, a lower limit; ESO says “about 130 million”. The two fractions in section 3 differ because of this and because of the gap.</li>
          <li><strong>NASA’s “one part in 100 million billion” and our 4 parts in a billion billion.</strong> They answer different questions. Our figure is the gap divided by the whole trip. NASA’s is the scientist’s statement of how alike the two speeds were found to be. We did not read how it was worked out, so the two are not compared further.</li>
          <li><strong>The Moon’s distance.</strong> NASA gives 384,400 km as the orbit’s semimajor axis and says the distance “roughly ranges from 357,000 km to 407,000 km”; the guide uses 384,400.</li>
          <li><strong>The interval and Minkowski’s wording.</strong> Translations of Minkowski’s sentence differ; the page uses Saha’s. Einstein Online’s pages on this topic do not describe the interval, so none is offered as a plain page for it. No plain official page on the interval itself has been found.</li>
          <li><strong>Not covered:</strong> why the minus sign is there, what a zero or negative interval means, and whether anything can travel between two events (Spacetime Geometry 2 onward). Not read: the original papers on GRB 090510 and GW170817, and the Minkowski lecture beyond its opening.</li>
        </ul>
      </Section>

      <Section n={7} title="Going further">
        <p style={paragraph}>Four new pages, each opening in a new tab. (The pages listed earlier on this page are not repeated.)</p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          {LINKS.map((link) => (
            <li key={link.href}>
              <ExternalLink href={link.href}>{link.label}</ExternalLink>: {link.what}
            </li>
          ))}
        </ul>
      </Section>

      <p style={{ ...note, marginTop: '1.5rem' }}>
        <strong>Source note.</strong> Read on 19 December 2026 as raw text through helpers: ESO’s eso1733 release (16 October 2017), its image page eso1733a and ESO’s copyright page (CC BY 4.0); NASA’s Moon fact sheet (last updated 11 January 2024); NIST’s “The Meter”
        (updated 28 May 2026); Einstein Online’s “Time dilation on the road” and its glossary entry for spacetime. Read earlier (1 December 2026) and kept: NASA’s Fermi page, LIGO’s summary and Wikisource’s Minkowski lecture. Not read: any paper in full. The readings, the curve,
        the Moon distances and the fractions are this page’s own calculations; “{CLOCK_TICK_SECONDS} second” is the clock’s own tick.
      </p>
    </div>
  )
}
