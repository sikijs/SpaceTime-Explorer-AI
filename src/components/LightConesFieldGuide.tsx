import { useState } from 'react'
import type { ReactNode } from 'react'
import {
  ICARUS_2012,
  OPERA_2012,
  PLACES,
  REACH_SLIDER,
  REACH_TIME_BUTTONS,
  VOYAGER_1_LIGHT_DAY_SECONDS,
  VOYAGER_1_SPEED_KM_PER_HOUR,
  reachForAllPlaces,
  reachSliderSeconds,
  speedAsFractionOfLight,
} from '../physics/lightCones'
import type { EventRelation, PlaceReach } from '../physics/lightCones'
import { ExternalLink } from './TidalEffectExperiment'
import { LookForList } from './WideBinariesExperiment'

// Spacetime Geometry, Experiment 2: "The light cone field guide" (Step 10, 19 December 2026), shown after the tutor's explanation so that it gives away nothing before the learner
// has guessed (CLAUDE.md §12). Draft wording: docs/audit/spacetime-geometry/02-fieldguide-draft-wording.md (owner's standing "approve all defaults", 15 December 2026).
// Every number comes from the physics module (CLAUDE.md §9). It does not teach the order of events (Spacetime Geometry 3), seeing the past (4) or the cone in three directions.
// Sources read on 19 December 2026 through helpers: NASA, "NASA's Voyager 1 Makes History Reaching One Light-Day From Earth" (19 Nov 2026) and "What Is a Light-Day?" (updated 24 Nov
// 2026); NASA's Sun Fact Sheet (9 May 2024); NASA's media usage guidelines (27 Oct 2026). Earlier (2 December 2026): CERN, OPERA, ICARUS and the two NASA Mars pages (tutor points 8 and 9).

const BASE = import.meta.env.BASE_URL
const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const note = { fontSize: '0.8125rem', margin: '0.5rem 0 0', color: 'var(--text-muted)' } as const
const cell = { padding: '0.35rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const, verticalAlign: 'top' as const }
const captionStyle = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' } as const
const plain = (n: number, digits = 2) => String(Number(n.toPrecision(digits)))
const grouped = (n: number) => n.toLocaleString('en-US', { maximumFractionDigits: 0 })
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹'
const superscript = (n: number) => `${n < 0 ? '⁻' : ''}${String(Math.abs(n)).split('').map((d) => SUP[Number(d)]).join('')}`
export function sciText(x: number): string {
  const exponent = Math.floor(Math.log10(x))
  return `${Number((x / 10 ** exponent).toPrecision(2))} × 10${superscript(exponent)}`
}
// "1.3 seconds", "8.3 minutes", "24 hours", "2 days".
export function durationText(seconds: number): string {
  const one = (n: number, unit: string) => `${plain(n)} ${unit}${plain(n) === '1' ? '' : 's'}`
  if (seconds < 60) return one(seconds, 'second')
  if (seconds < 3_600) return one(seconds / 60, 'minute')
  if (seconds < 86_400) return one(seconds / 3_600, 'hour')
  return one(seconds / 86_400, 'day')
}
const timesLight = (n: number) => (n >= 100 ? `${grouped(n)} × c` : `${plain(n)} × c`)

const REACH_COLOR: Record<EventRelation, string> = { reachable: '#34d399', 'light-only': '#fbbf24', unreachable: '#f87171' }
const REACH_WORDS: Record<EventRelation, string> = {
  reachable: 'Reachable: a signal slower than light could do it',
  'light-only': 'Light only: nothing slower than light could do it',
  unreachable: 'Unreachable: nothing could do it',
}
const TRIAL_COLOR = '#f472b6'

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

// ---- Section 2: our own picture, "Real places on the light cone" ----
// Both scales are logarithmic with the same length per step of ten (70 pixels), so the "only light" line is drawn at exactly 45 degrees.
const G = { left: 90, top: 72, perStep: 70, timeSteps: 6, distanceSteps: 5 }
const gx = (seconds: number) => G.left + Math.log10(seconds) * G.perStep
const gy = (lightSeconds: number) => G.top + (G.distanceSteps - Math.log10(lightSeconds)) * G.perStep
const GRIGHT = G.left + G.timeSteps * G.perStep
const GBOTTOM = G.top + G.distanceSteps * G.perStep

function PlacesPicture({ timeSeconds, reach }: { timeSeconds: number; reach: PlaceReach[] }) {
  const text = '#e5e7eb'
  const muted = '#9ca3af'
  const alt = `A chart on logarithmic scales. Across the bottom: the time available, from 1 second to 1,000,000 seconds. Up the side: the distance, from 1 to 100,000 light-seconds. A slanted amber line marks where the distance in light-seconds equals the time in seconds. Below it is the reachable region, above it the unreachable one. Five horizontal dashed lines mark the Moon, Mars at its closest, the Sun, Mars at its farthest and Voyager 1. A pink vertical line at ${durationText(timeSeconds)} crosses them, and a dot on each line is green, amber or red for reachable, light only or unreachable: ${reach.map((r) => `${r.place.label} ${r.relation}`).join('; ')}.`
  const xTicks = [0, 1, 2, 3, 4, 5, 6]
  const yTicks = [0, 1, 2, 3, 4, 5]
  const marks = [{ s: 60, t: '1 min' }, { s: 3_600, t: '1 hour' }, { s: 86_400, t: '1 day' }]
  return (
    <svg viewBox="0 0 760 560" style={{ width: '100%', maxWidth: '760px', display: 'block', background: '#0f172a', borderRadius: '8px' }} role="img" aria-label={alt}>
      <text x={16} y={24} fill={text} fontSize={14} fontWeight="bold">Real places on the light cone</text>
      <text x={16} y={42} fill={muted} fontSize={11}>Calculated here. Each line on both scales is ten times the last, and the two scales are drawn the same size.</text>
      <polygon points={`${G.left},${GBOTTOM} ${GRIGHT},${GBOTTOM} ${GRIGHT},${G.top} ${gx(10 ** G.distanceSteps)},${G.top}`} fill="#34d399" opacity={0.1} />
      <polygon points={`${G.left},${G.top} ${G.left},${GBOTTOM} ${gx(10 ** G.distanceSteps)},${G.top}`} fill="#f87171" opacity={0.1} />
      {xTicks.map((e) => (
        <g key={`x${e}`}>
          <line x1={gx(10 ** e)} y1={G.top} x2={gx(10 ** e)} y2={GBOTTOM} stroke="#1e293b" />
          <text x={gx(10 ** e)} y={GBOTTOM + 14} fill={muted} fontSize={10} textAnchor="middle">{grouped(10 ** e)}</text>
        </g>
      ))}
      {yTicks.map((e) => (
        <g key={`y${e}`}>
          <line x1={G.left} y1={gy(10 ** e)} x2={GRIGHT} y2={gy(10 ** e)} stroke="#1e293b" />
          <text x={G.left - 6} y={gy(10 ** e) + 3} fill={muted} fontSize={10} textAnchor="end">{grouped(10 ** e)}</text>
        </g>
      ))}
      {marks.map((m) => (
        <g key={m.t}>
          <line x1={gx(m.s)} y1={GBOTTOM} x2={gx(m.s)} y2={GBOTTOM + 30} stroke={muted} />
          <text x={gx(m.s)} y={GBOTTOM + 42} fill={text} fontSize={10} textAnchor="middle">{m.t}</text>
        </g>
      ))}
      <text x={(G.left + GRIGHT) / 2} y={GBOTTOM + 62} fill={muted} fontSize={11} textAnchor="middle">the time available, in seconds</text>
      <text x={16} y={(G.top + GBOTTOM) / 2} fill={muted} fontSize={11} textAnchor="middle" transform={`rotate(-90 16 ${(G.top + GBOTTOM) / 2})`}>the distance, in light-seconds</text>
      <line x1={gx(1)} y1={gy(1)} x2={gx(10 ** G.distanceSteps)} y2={gy(10 ** G.distanceSteps)} stroke="#fbbf24" strokeWidth={3} />
      <text x={gx(10 ** 3.4)} y={gy(10 ** 3.4) + 20} fill="#fbbf24" fontSize={11} fontWeight="bold" transform={`rotate(-45 ${gx(10 ** 3.4)} ${gy(10 ** 3.4) + 20})`} textAnchor="middle">only light: distance = time</text>
      {PLACES.map((p) => (
        <g key={p.id}>
          <line x1={G.left} y1={gy(p.distanceLightSeconds)} x2={GRIGHT} y2={gy(p.distanceLightSeconds)} stroke={muted} strokeDasharray="3 5" />
          <text x={GRIGHT + 8} y={gy(p.distanceLightSeconds) + 3} fill={text} fontSize={11}>{p.label}</text>
        </g>
      ))}
      <line x1={gx(timeSeconds)} y1={G.top} x2={gx(timeSeconds)} y2={GBOTTOM} stroke={TRIAL_COLOR} strokeWidth={2} strokeDasharray="2 4" />
      <text x={gx(timeSeconds)} y={G.top - 10} fill={TRIAL_COLOR} fontSize={11} fontWeight="bold" textAnchor="middle">your trial time: {durationText(timeSeconds)}</text>
      {reach.map((r) => (
        <circle key={r.place.id} cx={gx(timeSeconds)} cy={gy(r.place.distanceLightSeconds)} r={6} fill={REACH_COLOR[r.relation]} stroke="#0f172a" strokeWidth={1.5} />
      ))}
      <circle cx={G.left + 4} cy={GBOTTOM + 92} r={5} fill={REACH_COLOR.reachable} />
      <text x={G.left + 14} y={GBOTTOM + 96} fill={text} fontSize={11}>reachable</text>
      <circle cx={G.left + 110} cy={GBOTTOM + 92} r={5} fill={REACH_COLOR['light-only']} />
      <text x={G.left + 120} y={GBOTTOM + 96} fill={text} fontSize={11}>light only</text>
      <circle cx={G.left + 210} cy={GBOTTOM + 92} r={5} fill={REACH_COLOR.unreachable} />
      <text x={G.left + 220} y={GBOTTOM + 96} fill={text} fontSize={11}>unreachable</text>
      <line x1={G.left + 330} y1={GBOTTOM + 92} x2={G.left + 360} y2={GBOTTOM + 92} stroke={TRIAL_COLOR} strokeWidth={2} strokeDasharray="2 4" />
      <text x={G.left + 366} y={GBOTTOM + 96} fill={text} fontSize={11}>your trial time (the slider)</text>
      <rect x={G.left} y={GBOTTOM + 108} width={12} height={12} fill="#34d399" opacity={0.35} />
      <text x={G.left + 18} y={GBOTTOM + 118} fill={text} fontSize={11}>green tint: a signal slower than light could get there</text>
      <rect x={G.left + 340} y={GBOTTOM + 108} width={12} height={12} fill="#f87171" opacity={0.35} />
      <text x={G.left + 358} y={GBOTTOM + 118} fill={text} fontSize={11}>red tint: nothing could</text>
    </svg>
  )
}

function PlacesSection() {
  // The time is kept in seconds, not as a power of ten, so that the "1 day" button gives exactly 86,400 seconds (Voyager 1's light-only case).
  const [timeSeconds, setTimeSeconds] = useState<number>(reachSliderSeconds(REACH_SLIDER.startExponent))
  const reach = reachForAllPlaces(timeSeconds)
  const voyagerAt = (seconds: number) => reachForAllPlaces(seconds).find((r) => r.place.id === 'voyager-1')!
  const hour = voyagerAt(3_600)
  const day = voyagerAt(VOYAGER_1_LIGHT_DAY_SECONDS)
  const twoDays = voyagerAt(172_800)
  const moonOneSecond = reachForAllPlaces(1).find((r) => r.place.id === 'moon')!
  const moonOneMinute = reachForAllPlaces(60).find((r) => r.place.id === 'moon')!
  return (
    <>
      <p style={paragraph}>
        On the page you drew a flash of light as a cone, in seconds and light-seconds. Here the cone meets real places. Pick a place and a time from now. The event “that place, that many seconds from now” is event B.
        If a signal sent from here, now could get there by then, it is reachable. (A daily-life comparison: a flight. A plane that needs six hours cannot get you to a city for a meeting in four, whatever you do. Here the “fastest
        plane” is light.)
      </p>
      <PlacesPicture timeSeconds={timeSeconds} reach={reach} />
      <div style={{ ...note, color: 'inherit', fontSize: '0.875rem' }}>
        <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>How to read this picture.</strong></p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          <li><strong>Across the bottom</strong> is the time from now, in seconds (the small marks underneath show one minute, one hour and one day). <strong>Up the side</strong> is the distance, in light-seconds. Each line on both scales is ten times the last, so one step across is ten times as much time.</li>
          <li><strong>The slanted amber line</strong> is where the distance in light-seconds equals the time in seconds: a flash of light from here, now, just arrives. It is the cone’s edge, drawn as a graph. <strong>Below it</strong> (green tint) a slower signal could get there in time. <strong>Above it</strong> (red tint) nothing could.</li>
          <li><strong>The five dashed horizontal lines</strong> are places: the Moon ({plain(PLACES[0].distanceLightSeconds)} light-seconds away), Mars at its closest and at its farthest, the Sun, and Voyager 1 ({grouped(VOYAGER_1_LIGHT_DAY_SECONDS)} light-seconds, one light-day). <strong>The pink dotted line</strong> is the time you choose; <strong>the dot</strong> where it crosses each place is green, amber or red.</li>
        </ul>
        <p style={{ margin: '0.75rem 0 0.25rem' }}>
          <strong>A worked moment.</strong> Voyager 1 is {grouped(VOYAGER_1_LIGHT_DAY_SECONDS)} light-seconds away. In 1 hour (3,600 seconds) a signal would need {grouped(VOYAGER_1_LIGHT_DAY_SECONDS)} ÷ 3,600 = {plain(hour.speedNeeded)} times the speed of light: unreachable. In exactly 1 day
          (86,400 seconds) it needs {grouped(VOYAGER_1_LIGHT_DAY_SECONDS)} ÷ 86,400 = {plain(day.speedNeeded)}: only light itself could. In 2 days it needs {plain(twoDays.speedNeeded)}: reachable. So a command takes at least 24 hours to reach it, which is what NASA says, and a reply another 24 (our sum: 48 hours).
        </p>
        <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>What to look for.</strong></p>
        <LookForList
          items={[
            { look: 'The slanted amber line, and which dots sit above or below it.', means: `At your trial time of ${durationText(timeSeconds)}, ${reach.filter((r) => r.relation === 'reachable').length} of the five places are reachable (green), ${reach.filter((r) => r.relation === 'light-only').length} light only and ${reach.filter((r) => r.relation === 'unreachable').length} unreachable.`, matters: 'This is the cone you drew, as a graph: the line is its edge, and “inside” is the green side. A place’s colour depends on its distance and the time together, never on the distance alone.' },
            { look: 'Voyager 1’s dot as you move the slider to 1 day (the button does it exactly).', means: `At exactly 86,400 seconds Voyager 1’s dot sits on the amber line and turns amber: the speed needed is ${plain(day.speedNeeded)} times light, so only light itself could arrive.`, matters: 'NASA’s “24 hours” is this line. For one day the edge of the cone and Voyager 1 meet; before it, nothing we send can have reached it.' },
            { look: 'The Moon’s dot between 1 second and 1 minute.', means: `At 1 second the Moon (${plain(moonOneSecond.place.distanceLightSeconds)} light-seconds away) is unreachable: it needs ${plain(moonOneSecond.speedNeeded)} times light. At 1 minute it needs only ${plain(moonOneMinute.speedNeeded, 1)} times: reachable.`, matters: 'Even the nearest place we know lies outside the cone if the time is short enough. The cone is about time and distance together.' },
          ]}
        />
      </div>
      <p style={note}>
        <strong>Where the real picture comes from.</strong> <em>Measured and published:</em> the Moon’s mean distance (NASA’s Moon Fact Sheet), the Sun’s (NASA’s Sun Fact Sheet, 149.6 million km), Mars’s 35 and 250 million miles (NASA), Voyager 1’s one light-day on 18 November 2026 (NASA).
        <em> Calculated here:</em> every distance in light-seconds, every verdict and every speed needed, from the page’s own cone rule. <em>Imagined for the question:</em> the trial time and the idea of a signal sent “now” to each place. <em>Not claimed:</em> that anything is actually sent; Mars and the Sun move, and the Moon’s distance varies, so these are typical distances.
      </p>

      <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: '1px dashed var(--border-color, #ccc)', borderRadius: '8px' }}>
        <p style={{ margin: '0 0 0.5rem', fontWeight: 'bold' }}>Try a time (trial values)</p>
        <div role="group" aria-label="Choose a time from now" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
          {REACH_TIME_BUTTONS.map((b) => (
            <button key={b.id} type="button" onClick={() => setTimeSeconds(b.seconds)} aria-pressed={Math.abs(timeSeconds - b.seconds) < 1e-6 * b.seconds} className="toggle-button" style={{ padding: '0.35rem 0.8rem', fontWeight: Math.abs(timeSeconds - b.seconds) < 1e-6 * b.seconds ? 'bold' : 'normal', border: Math.abs(timeSeconds - b.seconds) < 1e-6 * b.seconds ? `2px solid ${TRIAL_COLOR}` : '1px solid #888', borderRadius: '6px', background: 'transparent', color: 'inherit', cursor: 'pointer' }}>
              {b.label}
            </button>
          ))}
        </div>
        <label style={{ display: 'block', marginBottom: '0.5rem' }}>
          Time from now: <strong>{durationText(timeSeconds)}</strong> ({grouped(timeSeconds)} seconds)
          <input
            type="range"
            min={REACH_SLIDER.minExponent}
            max={REACH_SLIDER.maxExponent}
            step={REACH_SLIDER.step}
            value={Math.log10(timeSeconds)}
            onChange={(e) => setTimeSeconds(reachSliderSeconds(Number(e.target.value)))}
            aria-label="Trial time from now, from 1 second to about 12 days; each step multiplies it by the same amount"
            style={{ display: 'block', width: '100%', maxWidth: '520px' }}
          />
        </label>
        <p style={{ ...note, margin: '0.25rem 0 0' }}>These are trial times. The distances are real; the times are chosen for the question, and nothing is being sent.</p>
      </div>

      <div style={{ overflowX: 'auto', maxWidth: '100%', marginTop: '1rem' }}>
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <caption style={{ textAlign: 'left', fontWeight: 'bold', padding: '0.25rem 0.6rem' }}>Five places, {durationText(timeSeconds)} from now: could a signal sent here, now, get there?</caption>
          <thead>
            <tr>
              <th style={cell}>Place</th>
              <th style={cell}>Distance (light-seconds)</th>
              <th style={cell}>Light needs</th>
              <th style={cell}>Speed needed</th>
              <th style={cell}>Case</th>
            </tr>
          </thead>
          <tbody>
            {reach.map((r) => (
              <tr key={r.place.id}>
                <td style={cell}>{r.place.label}</td>
                <td style={cell}>{r.place.distanceLightSeconds < 10 ? plain(r.place.distanceLightSeconds, 3) : grouped(r.place.distanceLightSeconds)}</td>
                <td style={cell}>{durationText(r.place.distanceLightSeconds)}</td>
                <td style={cell}>{timesLight(r.speedNeeded)}</td>
                <td style={{ ...cell, color: REACH_COLOR[r.relation], fontWeight: 'bold' }}>{REACH_WORDS[r.relation]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={note}>
        What this table tells us: <strong>what it is</strong>, each place’s distance, the time light needs and the speed a signal would need to get there in your chosen time. <strong>What it means</strong>: a speed needed above 1 times c is unreachable, exactly 1 is light only, below 1 is reachable; at {durationText(timeSeconds)}, {reach.filter((r) => r.relation !== 'unreachable').length} of the five can be reached. <strong>Why it matters</strong>: the same one test, speed needed against 1, that the page used for event B, now sorts real places. These are our calculations from NASA’s distances.
      </p>
    </>
  )
}

// ---- Section 3: NASA's artist's concept of Voyager 1 ----
function NasaArtwork() {
  const fraction = speedAsFractionOfLight(VOYAGER_1_SPEED_KM_PER_HOUR)
  return (
    <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
      <img
        src={`${BASE}images/spacetime-geometry/voyager-1-light-day-nasa-jpl-caltech.jpg`}
        alt="An illustration in dark space with faint stars. A small spacecraft with a long thin boom stands at the right. From it a narrow beam, made of orange, red and yellow bands, runs left across the picture and widens as it goes."
        width={1280}
        height={720}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', width: '760px', height: 'auto', borderRadius: '6px' }}
      />
      <figcaption style={captionStyle}>
        <strong>Voyager 1, drawn.</strong> NASA’s caption: “Voyager 1, depicted in this artist’s concept, reached one light-day from Earth on Nov. 18, 2026.”
        <br />
        <em>Credit: NASA/JPL-Caltech. NASA’s media usage guidelines say its content is “generally not subject to copyright in the United States” and may be used for educational purposes if NASA is acknowledged as the source. We used the 1,280-pixel version, converted from PNG to JPEG, otherwise unaltered.</em>
        <br />
        <strong>How to read this picture.</strong> <strong>The small spacecraft at the right</strong> is Voyager 1, launched in 1977. <strong>The banded orange, red and yellow beam</strong> running left from it is the artist’s own touch: NASA’s caption does not say what it stands for, so reading it as the craft’s radio signal travelling toward Earth is our guess. It is an illustration: the beam, the colours and the starry dark are the artist’s, and nobody can photograph a spacecraft at that distance.
        <br />
        <strong>A worked moment.</strong> NASA says Voyager 1 travels “about 38,000 mph (61,155 kph)”. That is about {plain(61_155 / 3_600, 3)} kilometers a second, or {sciText(fraction)} of the speed of light (our arithmetic: 61,155 ÷ 3,600 ÷ 299,792). Even so, it took 49 years, two months and 11 days to travel the distance light covers in 24 hours (NASA’s “What Is a Light-Day?”).
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> the tiny craft against the whole picture. <strong>What it means:</strong> the fastest thing humans have sent that far moves at about {sciText(fraction)} of light’s speed. <strong>Why it matters:</strong> its whole path lies deep inside the cone of events leaving Earth, far from the edge: reachable, not light only.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Drawn by the credited artist:</em> everything you see. <em>Measured and published:</em> the milestone on 18 November 2026, the 24-hour signal time and the 38,000 mph (NASA). <em>Calculated here:</em> the fraction of light’s speed. <em>Not claimed:</em> that the beam is its signal, or that the picture is to scale.
      </figcaption>
    </figure>
  )
}

const LINKS = [
  { href: 'https://www.nasa.gov/news-release/nasas-voyager-1-makes-history-reaching-one-light-day-from-earth/', label: 'NASA: “NASA’s Voyager 1 Makes History Reaching One Light-Day From Earth” (19 November 2026)', what: 'the release behind the opening and the picture: the milestone on 18 November, “24 hours to reach the spacecraft and 24 hours to reach us”, and the artist’s concept with its credit.' },
  { href: 'https://science.nasa.gov/mission/voyager/voyager-1/voyager-1-what-is-a-light-day/', label: 'NASA: “What Is a Light-Day?” (Voyager 1)', what: 'a plain NASA page on light-minutes and light-days, with the Sun at “about eight minutes and 20 seconds” and Voyager 1’s exact distance.' },
  { href: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html', label: 'NASA: Sun fact sheet', what: 'the Sun’s mean distance from Earth, 149.6 million km, used for the chart’s Sun line.' },
  { href: 'https://www.nasa.gov/nasa-brand-center/images-and-media/', label: 'NASA: media usage guidelines', what: 'the rules for reusing NASA’s pictures, including the credit; the picture above follows them.' },
]

function Timeline() {
  const items: { when: string; what: string; src: string }[] = [
    { when: '21 Sep 1908', what: 'Minkowski gives his lecture “Space and Time” in Cologne.', src: 'Wikisource (Saha’s translation)' },
    { when: '23 Sep 2011', what: 'CERN announces OPERA’s result: neutrinos that seemed to arrive about 60.7 billionths of a second early over 730 km.', src: 'CERN; OPERA' },
    { when: '8 Jun 2012', what: 'CERN’s update says the original result can be attributed to a faulty element of the timing system that uses optical fibers.', src: 'CERN' },
    { when: '17 Aug 2017', what: 'A gravitational wave and, “about two seconds later”, a gamma-ray burst from one neutron-star merger (see The Interval).', src: 'ESO' },
    { when: '18 Nov 2026', what: 'Voyager 1 becomes the first human-made object one light-day from Earth, confirmed from its carrier signal and trajectory calculations.', src: 'NASA' },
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

export function LightConesFieldGuide() {
  const voyagerHour = reachForAllPlaces(3_600).find((r) => r.place.id === 'voyager-1')!
  return (
    <div style={{ marginTop: '2rem', padding: '1.25rem', border: `2px solid ${GUIDE}`, borderRadius: '10px', backgroundColor: 'rgba(124, 58, 237, 0.04)' }} data-testid="light-cone-field-guide">
      <h3 style={{ marginTop: 0, color: GUIDE }}>The light cone field guide</h3>
      <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
        You found which events a flash from here, now can reach, and that every observer agrees on the answer. This guide sets real places on the cone, sorts popular ideas into myth, fact and open question, and says where the sources and this page’s numbers differ.
        Seven short sections, with a picture of our own, a slider, a table and a picture from NASA. Every item is marked as a measurement, a calculation made on this page, or something still open.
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
              <td style={cell}>“The light cone is a real cone-shaped thing out in space.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>It is a way of drawing: a graph of position against time on which a flash from here, now spreads as two slanted edges. The page’s Figure C built it from snapshots.</td>
            </tr>
            <tr>
              <td style={cell}>“A fast enough rocket could still reach an event outside the cone.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>“Outside” means the speed needed is more than light’s. To reach Voyager 1 within an hour, a signal would need {plain(voyagerHour.speedNeeded)} times the speed of light (our calculation).</td>
            </tr>
            <tr>
              <td style={cell}>“Nothing we do now can change what Voyager 1 does for the next day.”</td>
              <td style={cell}><strong>Fact</strong></td>
              <td style={cell}>NASA: “signals now take 24 hours to reach the spacecraft and 24 hours to reach us.” A command sent today cannot arrive for a day: Voyager 1 is one light-day away.</td>
            </tr>
            <tr>
              <td style={cell}>“At a light-day away, we can no longer talk to Voyager 1.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>NASA’s project manager: “We listen to Voyager 1 every day and send commands to the spacecraft weekly. It just takes a little longer to communicate than it used to.”</td>
            </tr>
            <tr>
              <td style={cell}>“Different observers draw different cones for the same event.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>The cone’s edges are the paths of light, and the page’s check-up found the same case for the passing observer as for the lab. The interval squared is the same for everyone (The Interval).</td>
            </tr>
            <tr>
              <td style={cell}>“In 2011 neutrinos beat light.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>CERN’s update of 8 June 2012 says the original OPERA result can be attributed to a faulty element of the timing system. Re-measurements found times consistent with light’s (tutor point 8).</td>
            </tr>
            <tr>
              <td style={cell}>“The speed limit is known to be exactly light’s speed.”</td>
              <td style={cell}><strong>Tested, not exact</strong></td>
              <td style={cell}>OPERA’s 2012 bound on (v − c) ÷ c runs from {sciText(-OPERA_2012.lowerBound).replace(/^/, '−')} to {sciText(OPERA_2012.upperBound)} at 90% confidence, and ICARUS found {ICARUS_2012.delayNanoseconds.toFixed(2)} ± {ICARUS_2012.stat} ± {ICARUS_2012.sys} billionths of a second. A small difference below what these tests could detect is not ruled out.</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={2} title="Real places on the cone">
        <Label kind="page-numbers" />
        <PlacesSection />
      </Section>

      <Section n={3} title="Voyager 1, drawn by NASA">
        <Label kind="measured" />
        <p style={paragraph}>The opening of this page was about this spacecraft. Here is NASA’s picture of it, with the numbers that go with it.</p>
        <NasaArtwork />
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
            <tr><td style={cell}>Voyager 1 reached one light-day on 18 November 2026</td><td style={cell}>NASA: confirmed with the carrier signal and trajectory calculations</td><td style={cell}><strong>Published by NASA</strong>; a trajectory figure, not a data readout</td></tr>
            <tr><td style={cell}>Light needs about 8 minutes 20 seconds from the Sun</td><td style={cell}>NASA’s “What Is a Light-Day?”; the Sun fact sheet’s 149.6 million km</td><td style={cell}><strong>Published</strong>; the distance varies through the year</td></tr>
            <tr><td style={cell}>Each place’s case at a chosen time</td><td style={cell}>This page’s cone rule applied to NASA’s distances</td><td style={cell}><strong>Our calculation</strong>; exact inside the model</td></tr>
            <tr><td style={cell}>Nothing carries an effect faster than light</td><td style={cell}>OPERA 2012, ICARUS, and the other experiments CERN lists</td><td style={cell}><strong>Tested to a limit</strong>, not proven exact</td></tr>
            <tr><td style={cell}>The beam in the picture is Voyager’s signal</td><td style={cell}>Not in NASA’s caption</td><td style={cell}><strong>Not claimed</strong></td></tr>
          </tbody>
        </table>
      </Section>

      <Section n={6} title="Where the sources differ, and what this guide does not tell you">
        <Label kind="debated" />
        <ul style={{ margin: 0, paddingLeft: '1.25rem', lineHeight: 1.6 }}>
          <li><strong>Mars: 3 to 22 minutes, or about 4 to 24?</strong> NASA’s “Speaking Percy’s Language” says 3 to 22; its “7 Things You Need to Know” says about 4 to 24. This page’s arithmetic on NASA’s two distances gives {plain(PLACES[1].distanceLightSeconds / 60)} and {plain(PLACES[3].distanceLightSeconds / 60)} minutes, so it follows the first.</li>
          <li><strong>The light-day.</strong> NASA’s release says “about 16.1 billion miles (25.9 billion kilometers)”; its explainer gives 16,094,799,096 miles. Both agree with 86,400 light-seconds times 299,792 km a second, about 25.9 billion km.</li>
          <li><strong>The Sun’s light time.</strong> NASA says “about eight minutes and 20 seconds”; the chart uses 149.6 million km, which gives {plain(PLACES[2].distanceLightSeconds / 60)} minutes, the same thing at a different rounding.</li>
          <li><strong>Voyager 1’s health.</strong> NASA’s release of 19 November 2026 says no science data had come since 14 November, only a carrier signal. A teaser on NASA’s Voyager page says engineering data resumed on 8 December; we did not read that post. This guide makes no claim about the spacecraft’s condition.</li>
          <li><strong>The neutrino result.</strong> CERN’s release says “20 parts per million”; the team’s paper (version 1) gives 2.48 × 10⁻⁵; the page uses the paper.</li>
          <li><strong>Not covered:</strong> why two observers can disagree about the order of events outside the cone (Spacetime Geometry 3), why every view of the sky shows the past (4), the cone in three directions of space, and cones in curved spacetime. No plain official page on the light cone itself has been found. Not read: any paper in full.</li>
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
        <strong>Source note.</strong> Read on 19 December 2026 as raw text through helpers: NASA’s Voyager 1 release (19 November 2026) and “What Is a Light-Day?” (updated 24 November 2026), NASA’s Sun fact sheet (updated 9 May 2024) and NASA’s media usage guidelines (updated 27 October 2026).
        Read earlier (2 December 2026) and kept: CERN, OPERA, ICARUS and the two NASA Mars pages. Not read: the blog post on Voyager 1’s data, any paper in full, a plain official page on the light cone. The chart’s distances in light-seconds, every verdict, the speeds needed and the fraction of light’s speed are this page’s own calculations.
      </p>
    </div>
  )
}
