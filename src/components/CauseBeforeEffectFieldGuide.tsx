import { useState } from 'react'
import type { ReactNode } from 'react'
import {
  ANDROMEDA_DISTANCE_LIGHT_YEARS,
  GAP_BUTTONS,
  GAP_SLIDER,
  ORDER_PLACES,
  REFERENCE_SPEEDS,
  SN_1987A_ESO,
  WALKING_SPEED_METRES_PER_SECOND,
  flipVerdict,
  flipVerdictsForGap,
  gapSliderSeconds,
  walkerNowShiftSeconds,
} from '../physics/causeBeforeEffect'
import type { FlipVerdict } from '../physics/causeBeforeEffect'
import { gapOverTravelTime } from '../physics/spacetimeInterval'
import { durationText, sciText } from './LightConesFieldGuide'
import { ExternalLink } from './TidalEffectExperiment'
import { LookForList } from './WideBinariesExperiment'

// Spacetime Geometry, Experiment 3: "The cause before effect field guide" (Step 10, 19 December 2026), shown after the tutor's explanation so that it gives away nothing before
// the learner has guessed (CLAUDE.md §12). Draft wording: docs/audit/spacetime-geometry/03-fieldguide-draft-wording.md (owner's standing "approve all defaults", 15 December 2026).
// Every number comes from the physics module (CLAUDE.md §9). It does not teach why the neutrinos of SN 1987A arrived first, entanglement, or what a picture of the sky shows
// (Spacetime Geometry 4). Sources read on 19 December 2026 through helpers or directly: ESO eso0708 (24 Feb 2007), its image page eso0708a and ESO's copyright page (CC BY 4.0);
// NASA, "Messier 31 (The Andromeda Galaxy)" (page updated 10 Nov 2026); Einstein Online, "The definition of 'now'". Earlier: the sources of tutor points 8 to 12 (2 Dec 2026),
// the NHS walking figure, NASA's ISS and Earth-orbit speeds (7 Dec 2026).

const BASE = import.meta.env.BASE_URL
const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const note = { fontSize: '0.8125rem', margin: '0.5rem 0 0', color: 'var(--text-muted)' } as const
const cell = { padding: '0.35rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const, verticalAlign: 'top' as const }
const captionStyle = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' } as const
const plain = (n: number, digits = 2) => String(Number(n.toPrecision(digits)))
const grouped = (n: number) => n.toLocaleString('en-US', { maximumFractionDigits: 0 })

// "78,000,000,000,000" is hard to read, so a very large distance is shown as a power of ten.
function distanceText(lightSeconds: number): string {
  if (lightSeconds < 10) return plain(lightSeconds, 3)
  if (lightSeconds < 1e6) return grouped(lightSeconds)
  return sciText(lightSeconds)
}
// A time from a few billionths of a second to millions of years.
export function longTimeText(seconds: number): string {
  const YEAR = 365.25 * 86_400
  if (seconds >= YEAR * 1e6) return `${plain(seconds / YEAR / 1e6)} million years`
  if (seconds >= YEAR) return `${plain(seconds / YEAR)} years`
  if (seconds >= 1) return durationText(seconds)
  const one = (n: number, unit: string) => `${plain(n)} ${unit}${plain(n) === '1' ? '' : 's'}`
  if (seconds >= 1e-3) return one(seconds * 1e3, 'millisecond')
  if (seconds >= 1e-6) return one(seconds * 1e6, 'microsecond')
  return one(seconds * 1e9, 'nanosecond')
}
// A speed in metres a second, kilometres a second, or times the speed of light.
export function speedText(metresPerSecond: number): string {
  const fraction = metresPerSecond / 299_792_458
  if (fraction >= 0.01) return `${plain(fraction)} × the speed of light`
  if (metresPerSecond >= 1000) return `${plain(metresPerSecond / 1000)} km/s`
  if (metresPerSecond < 0.01) return `${sciText(metresPerSecond)} m/s`
  return `${plain(metresPerSecond)} m/s`
}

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

// ---- Section 2: our own picture, "How slow can an observer be and still find the order flipped?" ----
// A logarithmic scale of speeds in metres a second, 10⁻⁷ to 10⁹, 32 pixels for each step of ten.
const S = { left: 200, top: 96, perStep: 32, minExp: -7, maxExp: 9, rowHeight: 46 }
const sx = (metresPerSecond: number) => S.left + (Math.log10(metresPerSecond) - S.minExp) * S.perStep
const SRIGHT = S.left + (S.maxExp - S.minExp) * S.perStep
const BAR = '#2dd4bf'
const TRIAL = '#f472b6'

function SpeedPicture({ gapSeconds, verdicts }: { gapSeconds: number; verdicts: FlipVerdict[] }) {
  const text = '#e5e7eb'
  const muted = '#9ca3af'
  const bottom = S.top + verdicts.length * S.rowHeight
  const alt = `A chart on a logarithmic scale of speed, from a ten-millionth of a metre a second to a thousand million. Five rows, one for each place: ${verdicts.map((v) => `${v.place.label}: ${v.canFlip ? `a teal bar reaching ${speedText(v.slowestMetresPerSecond!)}` : 'no bar, because no observer can find the order flipped'}`).join('; ')}. Four marks show a brisk walk, the space station, Earth round the Sun and light. The gap between the two events is ${durationText(gapSeconds)}.`
  const ticks = [-6, -4, -2, 0, 2, 4, 6, 8]
  return (
    <svg viewBox="0 0 760 446" style={{ width: '100%', maxWidth: '760px', display: 'block', background: '#0f172a', borderRadius: '8px' }} role="img" aria-label={alt}>
      <text x={16} y={24} fill={text} fontSize={14} fontWeight="bold">How slow can an observer be and still find the order flipped?</text>
      <text x={16} y={42} fill={muted} fontSize={11}>Calculated here. Gap between the two events: {durationText(gapSeconds)}. Each line on the scale is a hundred times the last.</text>
      {ticks.map((e) => (
        <g key={e}>
          <line x1={sx(10 ** e)} y1={S.top} x2={sx(10 ** e)} y2={bottom} stroke="#1e293b" />
          <text x={sx(10 ** e)} y={bottom + 14} fill={muted} fontSize={10} textAnchor="middle">{e === 0 ? '1' : `10${e < 0 ? '⁻' : ''}${String(Math.abs(e)).split('').map((d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)]).join('')}`}</text>
        </g>
      ))}
      <text x={(S.left + SRIGHT) / 2} y={bottom + 32} fill={muted} fontSize={11} textAnchor="middle">the observer’s speed, in metres a second</text>
      {REFERENCE_SPEEDS.map((r, i) => (
        <g key={r.id}>
          <line x1={sx(r.metresPerSecond)} y1={S.top - 6} x2={sx(r.metresPerSecond)} y2={bottom} stroke="#fbbf24" strokeDasharray="3 4" />
          <text x={sx(r.metresPerSecond) + (r.id === 'light' ? -4 : 3)} y={S.top - 10 - (i % 3) * 12} fill="#fbbf24" fontSize={10} fontWeight="bold" textAnchor={r.id === 'light' ? 'end' : 'start'}>{r.label}</text>
        </g>
      ))}
      {verdicts.map((v, i) => {
        const y = S.top + i * S.rowHeight
        return (
          <g key={v.place.id}>
            <text x={S.left - 10} y={y + S.rowHeight / 2 + 4} fill={text} fontSize={11} textAnchor="end">{v.place.label}</text>
            {v.canFlip ? (
              <>
                <rect x={S.left} y={y + 10} width={Math.max(sx(v.slowestMetresPerSecond!) - S.left, 2)} height={S.rowHeight - 20} fill={BAR} opacity={0.85} />
                <circle cx={sx(v.slowestMetresPerSecond!)} cy={y + S.rowHeight / 2} r={5} fill={TRIAL} stroke="#0f172a" strokeWidth={1.5} />
              </>
            ) : (
              <text x={S.left + 8} y={y + S.rowHeight / 2 + 4} fill={muted} fontSize={10}>no observer: the gap is as long as light’s trip, or longer</text>
            )}
          </g>
        )
      })}
      <rect x={S.left} y={bottom + 50} width={14} height={10} fill={BAR} opacity={0.85} />
      <text x={S.left + 20} y={bottom + 59} fill={text} fontSize={11}>the slowest observer who can find the order flipped</text>
      <line x1={S.left + 330} y1={bottom + 55} x2={S.left + 356} y2={bottom + 55} stroke="#fbbf24" strokeDasharray="3 4" />
      <text x={S.left + 362} y={bottom + 59} fill={text} fontSize={11}>a speed for scale</text>
    </svg>
  )
}

function OrderSection() {
  const [gapSeconds, setGapSeconds] = useState<number>(gapSliderSeconds(GAP_SLIDER.startExponent))
  const verdicts = flipVerdictsForGap(gapSeconds)
  const andromeda = ORDER_PLACES.find((p) => p.id === 'andromeda')!
  const voyager = ORDER_PLACES.find((p) => p.id === 'voyager-1')!
  const day = flipVerdict(andromeda, 86_400)
  const flips = verdicts.filter((v) => v.canFlip).length
  const isOn = (s: number) => Math.abs(gapSeconds - s) < 1e-6 * s
  return (
    <>
      <p style={paragraph}>
        On the page, the order of two events could flip when they were outside each other’s cone. Here is how easily. Take two events: one here and one at a faraway place, a chosen gap apart in time. For the order to flip, an observer must be fast enough. How fast?
        The page’s rule says: gap ÷ distance, as a fraction of the speed of light. (A daily-life comparison: a see-saw. A long plank turns a tiny nudge at the middle into a big swing at the end. A long distance turns a slow walk into a big shift in what counts as “at the same moment”.)
      </p>
      <SpeedPicture gapSeconds={gapSeconds} verdicts={verdicts} />
      <div style={{ ...note, color: 'inherit', fontSize: '0.875rem' }}>
        <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>How to read this picture.</strong></p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          <li><strong>Each row</strong> is a faraway place: the Moon, Mars at its closest, the Sun, Voyager 1 and the Andromeda Galaxy ({ANDROMEDA_DISTANCE_LIGHT_YEARS / 1e6} million light-years away). Event B happens there, the gap you choose after an event here, now.</li>
          <li><strong>Across the bottom</strong> is an observer’s speed in metres a second, on a scale where each line is a hundred times the last (so it runs from a crawl to light). <strong>The teal bar and the pink dot</strong> end at the slowest speed that can find the two events in the opposite order: gap ÷ distance. A longer bar means a faster observer is needed.</li>
          <li><strong>A row with no bar</strong> means no observer can find the order flipped, because the gap is as long as light’s trip, or longer: the later event is inside or on the cone.</li>
          <li><strong>The four amber dashed lines</strong> are speeds for scale: a brisk walk ({plain(WALKING_SPEED_METRES_PER_SECOND, 3)} m/s, from 3 miles an hour), the space station, Earth going round the Sun, and light. The observer is moving the right way along the line between the two places.</li>
        </ul>
        <p style={{ margin: '0.75rem 0 0.25rem' }}>
          <strong>A worked moment.</strong> Take Andromeda and a gap of one day (86,400 seconds). Andromeda is {sciText(andromeda.distanceLightSeconds)} light-seconds away (2.5 million light-years, NASA). So the slowest observer who finds the order flipped moves at 86,400 ÷ {sciText(andromeda.distanceLightSeconds)} = {sciText(day.slowestFraction!)} times the speed of light, about {plain(day.slowestMetresPerSecond!)} metres a second: slower than a brisk walk.
          Put another way, a walker’s idea of “now” at Andromeda moves by {plain(walkerNowShiftSeconds(andromeda) / 86_400)} days one way, and the same by walking the other way, about {plain((2 * walkerNowShiftSeconds(andromeda)) / 86_400, 2)} days apart (our arithmetic). For Voyager 1 the shift is only {longTimeText(walkerNowShiftSeconds(voyager))}.
        </p>
        <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>What to look for.</strong></p>
        <LookForList
          items={[
            { look: 'The bars for the five places at the gap you chose.', means: `At a gap of ${durationText(gapSeconds)}, ${flips} of the five places have a bar. The nearer the place, the longer its bar: the Moon needs the fastest observer, Andromeda the slowest.`, matters: 'For the same gap, a farther place needs a slower observer. Distance multiplies the effect of any speed, which is why the order of far-apart events is so easy to flip.' },
            { look: 'Voyager 1’s row when you press 1 day.', means: 'At exactly 86,400 seconds, its bar disappears: the gap equals light’s trip of one day, so the later event is on the cone and no observer can find the order flipped.', matters: 'This is Spacetime Geometry 2’s edge of the cone again, now as a limit on order: the order can flip only while the gap is shorter than light’s trip.' },
            { look: 'Andromeda’s bar against the “a brisk walk” line when the gap is 1 day.', means: `The bar ends at ${speedText(day.slowestMetresPerSecond!)}, to the left of a brisk walk.`, matters: 'Even a slow walker can find two events at Andromeda, a day apart, in the opposite order. It changes which events count as “at the same moment”, and nothing travels between them, so a cause is never put after its effect.' },
          ]}
        />
      </div>
      <p style={note}>
        <strong>Where the real picture comes from.</strong> <em>Measured and published:</em> the distances (NASA for the Moon, the Sun, Mars, Voyager 1 and Andromeda), the walking speed (NHS), the space station’s and Earth’s speeds (NASA). <em>Calculated here:</em> every bar, every dot and every shift, from the page’s same-moment rule. <em>Imagined for the question:</em> the gap you choose, and an observer moving at exactly the speed on the bar. <em>Not claimed:</em> that anything is sent between the places, or that anyone has timed events at Andromeda; the places move, so these are typical distances.
      </p>

      <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: '1px dashed var(--border-color, #ccc)', borderRadius: '8px' }}>
        <p style={{ margin: '0 0 0.5rem', fontWeight: 'bold' }}>Try a gap (trial values)</p>
        <div role="group" aria-label="Choose the gap in time between the two events" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
          {GAP_BUTTONS.map((b) => (
            <button key={b.id} type="button" onClick={() => setGapSeconds(b.seconds)} aria-pressed={isOn(b.seconds)} className="toggle-button" style={{ padding: '0.35rem 0.8rem', fontWeight: isOn(b.seconds) ? 'bold' : 'normal', border: isOn(b.seconds) ? `2px solid ${TRIAL}` : '1px solid #888', borderRadius: '6px', background: 'transparent', color: 'inherit', cursor: 'pointer' }}>
              {b.label}
            </button>
          ))}
        </div>
        <label style={{ display: 'block', marginBottom: '0.5rem' }}>
          Gap in time: <strong>{longTimeText(gapSeconds)}</strong>
          <input
            type="range"
            min={GAP_SLIDER.minExponent}
            max={GAP_SLIDER.maxExponent}
            step={GAP_SLIDER.step}
            value={Math.log10(gapSeconds)}
            onChange={(e) => setGapSeconds(gapSliderSeconds(Number(e.target.value)))}
            aria-label="Trial gap in time between the two events, from 1 second to about 3 years; each step multiplies it by the same amount"
            style={{ display: 'block', width: '100%', maxWidth: '520px' }}
          />
        </label>
        <p style={{ ...note, margin: '0.25rem 0 0' }}>These are trial gaps. The distances are real; the gap is chosen for the question, and no two such events are being claimed.</p>
      </div>

      <div style={{ overflowX: 'auto', maxWidth: '100%', marginTop: '1rem' }}>
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <caption style={{ textAlign: 'left', fontWeight: 'bold', padding: '0.25rem 0.6rem' }}>Two events a gap of {longTimeText(gapSeconds)} apart: one here, one at the place</caption>
          <thead>
            <tr>
              <th style={cell}>Place</th>
              <th style={cell}>Distance (light-seconds)</th>
              <th style={cell}>Light’s trip</th>
              <th style={cell}>Can the order flip?</th>
              <th style={cell}>Slowest observer who finds it flipped</th>
              <th style={cell}>A brisk walker’s “now” shifts by</th>
            </tr>
          </thead>
          <tbody>
            {verdicts.map((v) => (
              <tr key={v.place.id}>
                <td style={cell}>{v.place.label}</td>
                <td style={cell}>{distanceText(v.place.distanceLightSeconds)}</td>
                <td style={cell}>{longTimeText(v.place.distanceLightSeconds)}</td>
                <td style={{ ...cell, fontWeight: 'bold' }}>{v.canFlip ? 'Yes' : 'No'}</td>
                <td style={cell}>{v.canFlip ? speedText(v.slowestMetresPerSecond!) : 'none'}</td>
                <td style={cell}>{longTimeText(walkerNowShiftSeconds(v.place))}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={note}>
        What this table tells us: <strong>what it is</strong>, for two events a gap apart, whether the order can flip at each place and how slow the observer can be. <strong>What it means</strong>: “Yes” means the gap is shorter than light’s trip, “No” that it is as long or longer. The last column does not depend on the gap. It is distance × speed, so it grows with distance, from {longTimeText(walkerNowShiftSeconds(ORDER_PLACES[0]))} at the Moon to {longTimeText(walkerNowShiftSeconds(andromeda))} at Andromeda; at {longTimeText(gapSeconds)}, {flips} of the five can flip. <strong>Why it matters</strong>: it is the page’s one rule, set against real distances, and shows that the flip is easy when the events are far apart and the gap is short. These are our calculations.
      </p>
    </>
  )
}

// ---- Section 3: ESO's photograph of the Large Magellanic Cloud with SN 1987A ----
function EsoPhoto() {
  const hourFraction = gapOverTravelTime(3_600, SN_1987A_ESO.distanceLightYears)
  return (
    <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
      <img
        src={`${BASE}images/spacetime-geometry/sn1987a-large-magellanic-cloud-eso0708a.jpg`}
        alt="A crowded field of stars on a dark background. At the upper left is a large, glowing pink cloud of gas. At the middle right is one very bright white star with four thin spikes. Pink and blue-white stars fill the rest of the picture."
        width={1280}
        height={1751}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', width: '460px', height: 'auto', borderRadius: '6px' }}
      />
      <figcaption style={captionStyle}>
        <strong>Supernova 1987A, photographed.</strong> ESO’s caption: “Image obtained with the ESO Schmidt Telescope of the Tarantula Nebula in the Large Magellanic Cloud. Supernova 1987A is clearly visible as the very bright star in the middle right. At the time of this image, the supernova was visible with the unaided eye.”
        <br />
        <em>Credit: ESO. Licensed by ESO under Creative Commons Attribution 4.0 International (ESO’s copyright page); the credit is unaltered. We used ESO’s 1,280-pixel “screen” size (ESO lists a 2,179 by 2,980 original), otherwise unaltered.</em>
        <br />
        <strong>How to read this picture.</strong> This is a real photograph, not a drawing. <strong>The very bright star with spikes at the middle right</strong> is the exploding star, Supernova 1987A. (The spikes come from the telescope, not from the star.) <strong>The large glowing pink cloud at the upper left</strong> is the Tarantula Nebula, which ESO’s caption names. <strong>The crowd of small points</strong> are stars of the Large Magellanic Cloud, a small neighbour galaxy of ours. ESO’s release puts the supernova “at a distance of 163,000 light-years” (ESO’s image page says 170000).
        <br />
        <strong>A worked moment.</strong> ESO says two large underground detectors, in Japan and the USA, registered high-energy neutrinos “a few hours earlier, still on 23 February” 1987 than the first signs of the supernova were “noticed early on 24 February”. Each hour of gap is {sciText(hourFraction)} of the {SN_1987A_ESO.distanceLightYears.toLocaleString('en-US')}-year trip (our arithmetic: 3,600 seconds divided by the seconds in {SN_1987A_ESO.distanceLightYears.toLocaleString('en-US')} years).
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> the bright star and the dates in the caption. <strong>What it means:</strong> ESO’s page gives the order in which two signals were noticed on Earth: neutrinos, then the light. <strong>Why it matters:</strong> the order in which signals arrive is not, by itself, the order in which things happened, because each signal also has a trip to make. The page’s question starts from that.
        <br />
        &bull; <strong>Look at</strong> the size of a few hours against 163,000 years. <strong>What it means:</strong> the signals reached us within a tiny fraction of the whole trip of each other. <strong>Why it matters:</strong> a small gap over a very long trip is exactly the situation where the page’s same-moment rule gives a big shift, and where tests of the speed limit become sharp (Spacetime Geometry 1 and 2).
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured and published:</em> the photograph, the distance and the neutrinos’ and first signs’ dates (ESO eso0708, ESO’s image page). <em>Calculated here:</em> the fraction. <em>Not claimed:</em> why the neutrinos were noticed first; ESO’s page does not say, and this guide does not teach it.
      </figcaption>
    </figure>
  )
}

const LINKS = [
  { href: 'https://www.eso.org/public/news/eso0708/', label: 'ESO: “SN1987A’s Twentieth Anniversary” (24 February 2007)', what: 'the release behind the opening and the picture: the neutrinos registered “a few hours earlier, still on 23 February”, the first signs “noticed early on 24 February”, and the distance of 163,000 light-years.' },
  { href: 'https://www.eso.org/public/images/eso0708a/', label: 'ESO: “SN1987A in the Large Magellanic Cloud” (image page)', what: 'the photograph above, with ESO’s caption and the credit line to use with it.' },
  { href: 'https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-31/', label: 'NASA: “Messier 31 (The Andromeda Galaxy)”', what: 'Hubble’s page on our nearest big neighbour, 2.5 million light-years away, used for the last row of the picture, with Hubble’s 2025 panorama.' },
  { href: 'https://www.einstein-online.info/en/spotlight/now/', label: 'Einstein Online (Max Planck Institute for Gravitational Physics): “The definition of ‘now’”', what: 'a plain page on why what counts as “at the same time” depends on the observer. It does not discuss the order of events; the order-flip is on this page and in the tutor.' },
]

function Timeline() {
  const items: { when: string; what: string; src: string }[] = [
    { when: '1905', what: 'Einstein’s paper on moving bodies, whose first section asks what “at the same time” means (this page’s introduction).', src: 'Einstein 1905, 1923 translation' },
    { when: '21 Sep 1908', what: 'Minkowski gives his lecture “Space and Time” in Cologne.', src: 'Wikisource (Saha’s translation)' },
    { when: '23 Feb 1987', what: 'Two large underground detectors, in Japan and the USA, register high-energy neutrinos.', src: 'ESO' },
    { when: '24 Feb 1987', what: 'A few hours later, the first signs of Supernova 1987A are noticed.', src: 'ESO' },
    { when: '24 Feb 2007', what: 'ESO marks the twentieth anniversary with its telescopes’ images of the supernova.', src: 'ESO' },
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

export function CauseBeforeEffectFieldGuide() {
  const andromeda = ORDER_PLACES.find((p) => p.id === 'andromeda')!
  const day = flipVerdict(andromeda, 86_400)
  return (
    <div style={{ marginTop: '2rem', padding: '1.25rem', border: `2px solid ${GUIDE}`, borderRadius: '10px', backgroundColor: 'rgba(124, 58, 237, 0.04)' }} data-testid="cause-before-effect-field-guide">
      <h3 style={{ marginTop: 0, color: GUIDE }}>The cause before effect field guide</h3>
      <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
        You found that the order of two events can flip, but only for events outside each other’s cone, so a cause never comes after its effect. This guide shows how easy the flip is across real distances, sorts popular ideas into myth, fact and open question, and says where the sources and this page’s numbers differ.
        Seven short sections, with a picture of our own, a slider, a table and a photograph from ESO. Every item is marked as a measurement, a calculation made on this page, or something still open.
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
              <td style={cell}>“If observers can disagree about the order of events, a cause could come after its effect.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>The order can flip only for events with nothing able to travel between them. For an event inside or on the other’s cone, every observer finds the cause first (the page’s tutor).</td>
            </tr>
            <tr>
              <td style={cell}>“Whichever signal arrives first is the event that happened first.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>Arrival also depends on the trip. ESO reports the neutrinos of Supernova 1987A registered “a few hours earlier” than the first signs of the light; the order of arrival is not, by itself, the order of happening.</td>
            </tr>
            <tr>
              <td style={cell}>“‘Now’ is the same everywhere in the universe.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>Einstein Online: simultaneity, defined with light signals, “depends on the chosen frame of reference”. Different observers “record different results for which events are simultaneous and which aren’t”.</td>
            </tr>
            <tr>
              <td style={cell}>“A person’s walking could change which events at Andromeda are ‘now’ by days.”</td>
              <td style={cell}><strong>Fact, with a catch</strong></td>
              <td style={cell}>By the page’s rule, a brisk walker’s “now” at Andromeda (2.5 million light-years, NASA) shifts by about {plain(walkerNowShiftSecondsDays(andromeda))} days (our calculation). It is a shift in which events count as “at the same moment”; nothing travels there, and no cause is put after its effect.</td>
            </tr>
            <tr>
              <td style={cell}>“Only a very fast observer could find two events in the opposite order.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>It depends on the distance. For events at Andromeda a day apart, an observer moving at about {plain(day.slowestMetresPerSecond!)} metres a second is enough (our calculation); for events on the Moon a second apart, one at 0.78 times the speed of light is needed.</td>
            </tr>
            <tr>
              <td style={cell}>“Something faster than light has been seen, so causes can follow effects.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>The tutor’s sources say that tachyons “have never been observed” and that there are “no experiments (so far)” showing faster-than-light travel. They do not prove it impossible.</td>
            </tr>
            <tr>
              <td style={cell}>“Nothing can ever go faster than light.”</td>
              <td style={cell}><strong>Tested, not exact</strong></td>
              <td style={cell}>Tests (Spacetime Geometry 1 and 2) agree with it to a few parts in a thousand trillion; they cannot rule out a difference smaller than they can detect.</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={2} title="How slow can an observer be and still find the order flipped?">
        <Label kind="page-numbers" />
        <OrderSection />
      </Section>

      <Section n={3} title="Supernova 1987A, photographed by ESO">
        <Label kind="measured" />
        <p style={paragraph}>The opening of this page was about this supernova. Here is ESO’s photograph of it, with the numbers that go with it.</p>
        <EsoPhoto />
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
            <tr><td style={cell}>The neutrinos of SN 1987A were registered a few hours before the first signs of its light</td><td style={cell}>ESO’s release eso0708</td><td style={cell}><strong>Published by ESO</strong>; “a few hours”, not an exact figure on that page</td></tr>
            <tr><td style={cell}>The order of two events outside each other’s cone can flip, and inside or on it cannot</td><td style={cell}>This page’s model: the Lorentz transformation (Experiment 11) and the interval</td><td style={cell}><strong>Our calculation</strong>; exact inside the model</td></tr>
            <tr><td style={cell}>The slowest observer is gap ÷ distance times light’s speed</td><td style={cell}>This page’s same-moment rule applied to NASA’s distances</td><td style={cell}><strong>Our calculation</strong>; the distances are typical, not exact</td></tr>
            <tr><td style={cell}>Observers disagree about what is simultaneous</td><td style={cell}>Einstein Online; the first chapter’s experiments</td><td style={cell}><strong>Published</strong>; the order-flip itself is not stated on the page read</td></tr>
            <tr><td style={cell}>Nothing goes faster than light</td><td style={cell}>The tests behind Spacetime Geometry 1 and 2; the tutor’s sources</td><td style={cell}><strong>Tested to a limit</strong>, not proven exact</td></tr>
          </tbody>
        </table>
      </Section>

      <Section n={6} title="Where the sources differ, and what this guide does not tell you">
        <Label kind="debated" />
        <ul style={{ margin: 0, paddingLeft: '1.25rem', lineHeight: 1.6 }}>
          <li><strong>163,000 or 170,000 light-years?</strong> ESO’s release says “163,000 light-years”; ESO’s image page for the photograph says 170000. This guide uses 163,000 and says so. The difference does not change what the guide says.</li>
          <li><strong>The walker’s shift.</strong> It uses the NHS figure “about 3 miles an hour” (1.34 metres a second) and NASA’s “2.5 million light-years”, both rounded. Another walking pace or a more exact distance changes the number of days a little. The statement is our calculation; no page read gives it.</li>
          <li><strong>The order of events.</strong> Einstein Online’s “The definition of ‘now’” says what is simultaneous depends on the frame; it does not say that the order of events can flip. That is shown by this page’s own calculation. No plain official page on it has been found.</li>
          <li><strong>The neutrinos.</strong> ESO’s release reports when each was noticed. It does not say here which left the star first, and this guide does not teach why the neutrinos came first.</li>
          <li><strong>The distance to Andromeda.</strong> NASA’s page says 2.5 million light-years; this is a rounded value.</li>
          <li><strong>Not covered:</strong> why every picture of the sky shows the past (Spacetime Geometry 4), quantum entanglement (no page read says outright whether it can carry a message), the cone in three directions, and curved spacetime. Not read: any paper in full.</li>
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
        <strong>Source note.</strong> Read on 19 December 2026 as raw text through helpers or directly: ESO’s eso0708 release (24 February 2007), its image page eso0708a and ESO’s copyright page (CC BY 4.0); NASA’s “Messier 31 (The Andromeda Galaxy)” (page updated 10 November 2026); Einstein Online’s “The definition of ‘now’” (Band 4, 2010).
        Read earlier and kept: the sources of tutor points 8 to 12 (2 December 2026), the NHS walking figure and NASA’s space-station and Earth-orbit speeds (7 December 2026, not re-read today). Not read: any paper in full; the Einstein Online page on moving observers. The bars, the shifts, the fractions and the slowest speeds are this page’s own calculations.
      </p>
    </div>
  )
}

function walkerNowShiftSecondsDays(place: (typeof ORDER_PLACES)[number]): number {
  return walkerNowShiftSeconds(place) / 86_400
}
