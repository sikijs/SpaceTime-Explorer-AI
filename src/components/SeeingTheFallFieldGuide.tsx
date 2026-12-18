import { useState } from 'react'
import type { ReactNode } from 'react'
import {
  BLACK_HOLE_PRESETS,
  ONE_LIGHT_DAY_KM,
  SECONDS_PER_YEAR,
  WAIT_SLIDER,
  horizonLightTimeSeconds,
  lastFlashReached,
  lastFlashRows,
  trialWait,
} from '../physics/seeingTheFallExperiment'
import { ExternalLink } from './TidalEffectExperiment'
import { LookForList } from './WideBinariesExperiment'

// Black Holes, Experiment 6: "The Seeing the Fall field guide" (Step 10, 18 December 2026), shown after the tutor's explanation so that it gives away
// nothing before the learner has guessed (CLAUDE.md §12). Draft wording: docs/audit/black-holes-and-strong-gravity/06-fieldguide-draft-wording.md
// (owner's standing "approve all defaults", 15 December 2026). Every number comes from the physics module (CLAUDE.md §9). It keeps clear of what real light
// looks like (colour, brightness), which is Black Holes 7's question.

const BASE = import.meta.env.BASE_URL
const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const note = { fontSize: '0.8125rem', margin: '0.5rem 0 0', color: 'var(--text-muted)' } as const
const cell = { padding: '0.35rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const, verticalAlign: 'top' as const }
const captionStyle = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' } as const
const fmt = (n: number, digits = 0) => n.toLocaleString('en-US', { maximumFractionDigits: digits, minimumFractionDigits: digits })

// A time in seconds written in the unit that fits it: "1 second", "1 hour", "1 year", "a million years".
export function waitText(seconds: number): string {
  if (seconds < 60) return `${fmt(seconds, seconds < 10 ? 1 : 0).replace(/\.0$/, '')} second${seconds === 1 ? '' : 's'}`
  if (seconds < 3600) return `${fmt(seconds / 60, 0)} minutes`
  if (seconds < 86_400) return seconds === 3600 ? '1 hour' : `${fmt(seconds / 3600, 1).replace(/\.0$/, '')} hours`
  if (seconds < SECONDS_PER_YEAR) return seconds === 86_400 ? '1 day' : `${fmt(seconds / 86_400, 1).replace(/\.0$/, '')} days`
  const years = seconds / SECONDS_PER_YEAR
  if (years < 1000) return `${fmt(years, years < 10 ? 1 : 0).replace(/\.0$/, '')} year${Math.abs(years - 1) < 0.05 ? '' : 's'}`
  if (years < 1e6) return `${fmt(years)} years`
  if (years < 1e9) return `${fmt(years / 1e6, years / 1e6 < 10 ? 1 : 0).replace(/\.0$/, '')} million years`
  return `${fmt(years / 1e9, years / 1e9 < 10 ? 1 : 0).replace(/\.0$/, '')} billion years`
}
// "10 to the minus 93" for a gap, in words a learner can read: "a gap of 1 divided by 1 followed by 93 zeros".
export function zerosText(exponent: number): string {
  if (exponent < 0) return `${fmt(10 ** -exponent, 1)} horizon radii away: the observer has heard only from the first part of the fall`
  if (exponent < 1) return `${fmt(10 ** -exponent, 2)} horizon radii`
  if (exponent < 1e6) return `1 divided by 1 followed by ${fmt(Math.round(exponent))} zeros`
  if (exponent < 1e9) return `1 divided by 1 followed by about ${fmt(exponent / 1e6, 1)} million zeros`
  if (exponent < 1e12) return `1 divided by 1 followed by about ${fmt(exponent / 1e9, 1)} billion zeros`
  return `1 divided by 1 followed by about ${fmt(exponent / 1e12, 1)} trillion zeros`
}
const superscript = (n: number) => `10${n < 0 ? '⁻' : ''}${String(Math.abs(n)).split('').map((d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)]).join('')}`

const LINE_COLORS: Record<string, string> = { 'stellar-black-hole': '#a78bfa', 'sgr-a-star': '#2dd4bf', 'm87-star': '#fbbf24' }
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

// ---- Section 2: our own picture, "How close to the edge was the traveler when the last flash you can receive was sent?" ----
const W = { left: 70, right: 730, top: 60, bottom: 330, minX: 0, maxX: 17.5, minY: 0, maxY: 21 }
const px = (waitExponent: number) => W.left + ((waitExponent - W.minX) / (W.maxX - W.minX)) * (W.right - W.left)
const py = (gapExponent: number) => W.bottom - ((Math.log10(Math.max(gapExponent, 1)) - W.minY) / (W.maxY - W.minY)) * (W.bottom - W.top)
const WAIT_TICKS = [
  { e: 0, label: '1 second' },
  { e: Math.log10(3600), label: '1 hour' },
  { e: Math.log10(86_400), label: '1 day' },
  { e: Math.log10(SECONDS_PER_YEAR), label: '1 year' },
  { e: Math.log10(1e6 * SECONDS_PER_YEAR), label: '1 million years' },
  { e: Math.log10(1e10 * SECONDS_PER_YEAR), label: '10 billion years' },
]

// The three lines are the same every time, so they are worked out once.
let curveCache: { p: (typeof BLACK_HOLE_PRESETS)[number]; points: string }[] | null = null
function chartCurves() {
  if (!curveCache) {
    curveCache = BLACK_HOLE_PRESETS.map((p) => {
      const pts: string[] = []
      for (let e = W.minX; e <= W.maxX + 1e-9; e += 0.25) pts.push(`${px(e).toFixed(1)},${py(trialWait(p.id, e).gapExponent).toFixed(1)}`)
      return { p, points: pts.join(' ') }
    })
  }
  return curveCache
}

function WaitChart({ holeId, waitExponent }: { holeId: string; waitExponent: number }) {
  const text = '#e5e7eb'
  const muted = '#9ca3af'
  const yTicks = [0, 3, 6, 9, 12, 15, 18, 21]
  const curves = chartCurves()
  const trial = trialWait(holeId as (typeof BLACK_HOLE_PRESETS)[number]['id'], waitExponent)
  const alt = `A chart on logarithmic scales. Across the bottom: how long the observer waits, from 1 second to 10 billion years. Up the side: the number of zeros in the gap above the horizon from which the last flash they could receive was sent, from 1 to a thousand billion billion. Three lines climb to the right, one for each black hole: the smaller the black hole, the higher the line. For a wait of one year they read about ${BLACK_HOLE_PRESETS.map((p) => `${p.label}, ${fmt(lastFlashReached(p.id, SECONDS_PER_YEAR).gapExponent)}`).join('; ')}.`
  return (
    <svg viewBox="0 0 760 410" style={{ width: '100%', maxWidth: '760px', display: 'block', background: '#0f172a', borderRadius: '8px' }} role="img" aria-label={alt}>
      <text x={16} y={24} fill={text} fontSize={14} fontWeight="bold">How close to the edge was the traveler when the last flash you can receive was sent?</text>
      <text x={16} y={42} fill={muted} fontSize={11}>Calculated here from this page’s arrival times. Height = zeros in the gap (a gap of 1 divided by 1 followed by 93 zeros has height 93).</text>
      {WAIT_TICKS.map((t) => (
        <g key={t.label}>
          <line x1={px(t.e)} y1={W.top} x2={px(t.e)} y2={W.bottom} stroke="#1e293b" />
          <text x={px(t.e)} y={W.bottom + 15} fill={muted} fontSize={9} textAnchor={t.e > 16 ? 'end' : 'middle'}>{t.label}</text>
        </g>
      ))}
      {yTicks.map((e) => (
        <g key={e}>
          <line x1={W.left} y1={py(10 ** e)} x2={W.right} y2={py(10 ** e)} stroke="#1e293b" />
          <text x={W.left - 6} y={py(10 ** e) + 3} fill={muted} fontSize={10} textAnchor="end">{e === 0 ? '1' : superscript(e)}</text>
        </g>
      ))}
      <text x={(W.left + W.right) / 2} y={W.bottom + 34} fill={muted} fontSize={11} textAnchor="middle">how long the observer waits (equal distances across mean equal multiples of the time)</text>
      <text x={14} y={(W.top + W.bottom) / 2} fill={muted} fontSize={11} textAnchor="middle" transform={`rotate(-90 14 ${(W.top + W.bottom) / 2})`}>zeros in the gap above the horizon</text>
      {curves.map(({ p, points }) => (
        <g key={p.id}>
          <polyline points={points} fill="none" stroke={LINE_COLORS[p.id]} strokeWidth={2.5} />
        </g>
      ))}
      <text x={px(1.5)} y={py(1e19) + 0} fill={LINE_COLORS['stellar-black-hole']} fontSize={10} fontWeight="bold">A stellar black hole (10 Suns)</text>
      <text x={px(6)} y={py(1e12) - 10} fill={LINE_COLORS['sgr-a-star']} fontSize={10} fontWeight="bold" transform={`rotate(0)`}>Sagittarius A*</text>
      <text x={px(10.2)} y={py(1e11) + 22} fill={LINE_COLORS['m87-star']} fontSize={10} fontWeight="bold">M87*</text>
      <line x1={px(waitExponent)} y1={W.top} x2={px(waitExponent)} y2={W.bottom} stroke={TRIAL} strokeDasharray="2 4" strokeWidth={1.5} />
      <circle cx={px(waitExponent)} cy={py(trial.gapExponent)} r={6} fill="none" stroke={TRIAL} strokeWidth={2.5} />
      <text x={px(waitExponent) + (px(waitExponent) > 560 ? -9 : 9)} y={W.top + 12} fill={TRIAL} fontSize={10} fontWeight="bold" textAnchor={px(waitExponent) > 560 ? 'end' : 'start'}>your trial wait</text>
      {curves.map(({ p }, i) => (
        <g key={p.id}>
          <line x1={W.left + i * 190} y1={387} x2={W.left + i * 190 + 18} y2={387} stroke={LINE_COLORS[p.id]} strokeWidth={3} />
          <text x={W.left + i * 190 + 24} y={391} fill={text} fontSize={11}>{p.label}</text>
        </g>
      ))}
    </svg>
  )
}

function WaitSection() {
  const rows = lastFlashRows()
  const sgrLight = horizonLightTimeSeconds('sgr-a-star')
  const m87Year = lastFlashReached('m87-star', SECONDS_PER_YEAR)
  const stellarYear = lastFlashReached('stellar-black-hole', SECONDS_PER_YEAR)
  const [holeId, setHoleId] = useState<string>('m87-star')
  const [waitExp, setWaitExp] = useState<number>(WAIT_SLIDER.startExponent)
  const trial = trialWait(holeId as (typeof BLACK_HOLE_PRESETS)[number]['id'], waitExp)
  return (
    <>
      <p style={paragraph}>
        You found that the flash sent as the traveler crosses the edge never arrives, and that flashes sent closer and closer to the edge arrive later and later. Here is the other side of that: suppose the
        observer is patient. If they wait a year, how close to the edge was the traveler when the last flash they can receive was sent? The chart answers it for the three black holes. (A daily-life comparison: a
        letter sent to a ship that keeps sailing away. The longer you wait at the mailbox, the later the letter you can still hope to read was written. Here the “ship” is the traveler, and the wait pushes the last readable flash ever closer to the edge.)
      </p>
      <WaitChart holeId={holeId} waitExponent={waitExp} />
      <div style={{ ...note, color: 'inherit', fontSize: '0.875rem' }}>
        <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>How to read this picture.</strong></p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          <li><strong>Across the bottom</strong> is how long the observer waits, from 1 second to 10 billion years. Each tick is a bigger unit of time, so the scale is stretched on purpose (a “log scale”).</li>
          <li><strong>Up the side</strong> is how many zeros there are in the gap between the traveler and the edge when the last flash that the observer could receive was sent. A height of 93 means the gap was 1 divided by 1 followed by 93 zeros, measured in horizon radii. This scale is stretched the same way, so the lines are far apart on it.</li>
          <li><strong>The three lines</strong> are this page’s three black holes (the same fall as Part 1, released from 10 horizon radii). Each is calculated from the page’s arrival time. The line for the smallest black hole is highest.</li>
          <li><strong>Where a line lies flat along the bottom</strong>, the wait is too short to have heard from anywhere near the edge: the observer has received only flashes sent when the traveler was still far out (the table says how far).</li>
          <li><strong>The pink ring and dotted line</strong> follow the black hole buttons and the slider below.</li>
        </ul>
        <p style={{ margin: '0.75rem 0 0.25rem' }}>
          <strong>A worked moment.</strong> For Sagittarius A* one horizon light-time is {fmt(sgrLight, 1)} seconds. Close to the edge each tenfold closing of the gap adds 2 × ln 10 ≈ 4.6 light-times to the arrival time (the tutor’s point 4), so one more zero in the gap costs about {fmt(2 * Math.LN10 * sgrLight, 0)} more seconds of waiting. After one year the observer has waited {fmt(SECONDS_PER_YEAR / sgrLight, 0)} light-times, which reaches a gap with about {fmt(lastFlashReached('sgr-a-star', SECONDS_PER_YEAR).gapExponent)} zeros.
        </p>
        <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>What to look for.</strong></p>
        <LookForList
          items={[
            { look: 'Where each line is at “1 year”.', means: `M87* reaches ${zerosText(m87Year.gapExponent)}; the 10-Sun black hole reaches ${zerosText(stellarYear.gapExponent)}.`, matters: 'After a year of waiting, the observer has heard from every part of the fall except a sliver so thin that it has no meaning in everyday terms. The traveler’s crossing is still never received, but the last flash received comes from absurdly close to it.' },
            { look: 'Why the smaller black hole’s line sits higher.', means: 'A smaller black hole has a smaller light-time (the time light takes to cross one horizon radius), so the same wait is many more light-times, and each light-time pushes the last flash a little closer to the edge.', matters: 'Waiting is measured in this page’s own unit, the horizon light-time. A black hole with a 10-Sun mass runs through its fall in thousandths of a second, so the observer’s wait is huge by its clock.' },
            { look: 'That every line is nearly straight on this chart.', means: 'Each tenfold closing of the gap costs the same extra waiting (about 4.6 light-times), so doubling the wait roughly doubles the number of zeros.', matters: 'The wait grows only in proportion to the number of zeros, but the gap shrinks tenfold with each zero. That is why no wait, however long, receives the crossing itself.' },
          ]}
        />
      </div>
      <p style={note}>
        <strong>Where the real picture comes from.</strong> <em>Calculated here:</em> every line, from this page’s arrival times (the fall of Part 1, released from 10 horizon radii, a black hole that does not spin). <em>Imagined for the question:</em> the observer who waits a million years; the pink trial wait. <em>Not claimed:</em> that a flash can be sent or received from a gap that small. At such distances this page’s classical equations are far beyond anything that has been tested, and the page does not say what really happens there.
      </p>

      <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: '1px dashed var(--border-color, #ccc)', borderRadius: '8px' }}>
        <p style={{ margin: '0 0 0.5rem', fontWeight: 'bold' }}>Try a wait (trial values)</p>
        <div role="group" aria-label="Choose a black hole" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
          {BLACK_HOLE_PRESETS.map((p) => (
            <button key={p.id} type="button" onClick={() => setHoleId(p.id)} aria-pressed={holeId === p.id} className="toggle-button" style={{ padding: '0.35rem 0.8rem', fontWeight: holeId === p.id ? 'bold' : 'normal', border: holeId === p.id ? `2px solid ${TRIAL}` : '1px solid #888', borderRadius: '6px', background: 'transparent', color: 'inherit', cursor: 'pointer' }}>
              {p.label}
            </button>
          ))}
        </div>
        <label style={{ display: 'block', marginBottom: '0.5rem' }}>
          Wait: <strong>{waitText(trial.waitSeconds)}</strong>
          <input
            type="range"
            min={WAIT_SLIDER.minExponent}
            max={WAIT_SLIDER.maxExponent}
            step={WAIT_SLIDER.step}
            value={waitExp}
            onChange={(e) => setWaitExp(Number(e.target.value))}
            aria-label="Trial wait, from 1 second to 10 billion years; each step multiplies it by the same amount"
            style={{ display: 'block', width: '100%', maxWidth: '520px' }}
          />
        </label>
        <p style={{ margin: '0 0 0.25rem' }}>
          That is <strong>{fmt(trial.waitLightTimes, trial.waitLightTimes < 100 ? 2 : 0)} horizon light-times</strong>. The last flash the observer can receive was sent when the traveler was <strong>{zerosText(trial.gapExponent)}</strong>{trial.gapExponent >= 1 ? ' horizon radii above the edge.' : '.'}
        </p>
        <p style={{ ...note, margin: '0.25rem 0 0' }}>
          These are trial values for the thought experiment: no one has waited this long, and the numbers use this page’s equations for a black hole that does not spin, with thin flashes sent straight outward.
        </p>
      </div>

      <div style={{ overflowX: 'auto', maxWidth: '100%', marginTop: '1rem' }}>
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <caption style={{ textAlign: 'left', fontWeight: 'bold', padding: '0.25rem 0.6rem' }}>Zeros in the gap above the edge when the last flash you can receive was sent</caption>
          <thead>
            <tr>
              <th style={cell}>The observer waits</th>
              {BLACK_HOLE_PRESETS.map((p) => (
                <th key={p.id} style={cell}>{p.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.wait.label}>
                <td style={cell}>{r.wait.label}</td>
                {r.byHole.map((h) => (
                  <td key={h.presetId} style={cell}>{h.gapExponent < 1 ? zerosText(h.gapExponent) : `${fmt(Math.round(h.gapExponent))} zeros`}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={note}>
        What this table tells us: <strong>what it is</strong>, the number of zeros in the gap when the last receivable flash was sent, for five waits and the page’s three black holes. <strong>What it means</strong>: a wait of a year gets M87* to {fmt(Math.round(m87Year.gapExponent))} zeros and the 10-Sun black hole to about {fmt(stellarYear.gapExponent / 1e9, 0)} billion zeros; a second is already enough, for the 10-Sun hole, for thousands. <strong>Why it matters</strong>: it turns “the last flash never arrives” into a number: the observer can hear from closer and closer to the edge for as long as they wait, but never from the edge itself. These are our calculations, not measurements.
      </p>
      <p style={note}>
        For scale: a light-day is {fmt(ONE_LIGHT_DAY_KM / 1e9, 1)} billion km, so the Voyager 1 message of the hook takes a day. The flashes here wait for a very different reason: the light is climbing out of gravity.
      </p>
    </>
  )
}

function EsaInfographic() {
  return (
    <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
      <img
        src={`${BASE}images/black-holes/xmm-newton-light-echoes-infographic-esa.jpg`}
        alt="A dark blue infographic headed 'Light echoes from behind a black hole'. A black dome sits at the bottom inside glowing rings of gas, with a tall blue cone of light rising above it. Labels read: Flare, extremely bright flash of X-rays lasting 2.5 hours; Corona, 60 million km high above black hole, producing X-rays; Black hole, diameter 30 million km, 10 million times the mass of our Sun; Light echoes. Four small panels on the right are numbered 1 to 4: a hot spinning disk of gas, the corona producing flares, X-rays reflecting off the disk, and X-ray echoes from behind the black hole bent around it by extreme gravity."
        width={1200}
        height={675}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', width: '760px', height: 'auto', borderRadius: '6px' }}
      />
      <figcaption style={captionStyle}>
        <strong>Light echoes from behind a black hole, from ESA.</strong> ESA’s page says XMM-Newton “has for the first time singled out light coming from behind a black hole”: the black hole in I Zwicky 1, with 10 million times the mass of the Sun, a diameter of 30 million km and a flare of X-rays lasting 2.5 hours. ESA’s page says the echoes arrived at the telescopes with a delay.
        <br />
        <em>Credit: ©ESA. ESA Standard Licence: ESA allows its images to be used for educational purposes free of charge, with the ESA copyright credited. ESA’s page does not print an illustrator’s name. We used the picture scaled to 1,200 pixels wide (ESA lists 4,000 by 2,250), otherwise unaltered.</em>
        <br />
        <strong>How to read this picture.</strong> <strong>The black dome at the bottom</strong> is the black hole. <strong>The rings around it</strong> are the hot, spinning disk of gas falling in. <strong>The tall blue cone</strong> is the corona: a cloud of very hot particles above the black hole that produces the flare. <strong>“Light echoes”</strong> marks X-rays from the flare that bounced off the disk and reached the telescope later than the direct flash. <strong>The four small panels</strong> tell the story in order: the disk, the flare, the reflection, and the echo from behind the black hole, bent around it by its gravity. It is an infographic: the sizes and shapes are drawn to explain, not to scale.
        <br />
        <strong>A worked moment.</strong> ESA’s flare lasts 2.5 hours. The echo from behind the black hole arrives after the direct light because it travels a longer, bent path. The NuSTAR release says the flashes arrive “with a delay of several minutes”. Light takes about {fmt(horizonLightTimeSeconds('m87-star') / 3600, 1)} hours to cross one horizon radius of M87* (this page’s number), so “several minutes” is a small part of that: the delay here is much shorter than the page’s waits, because the light comes from well outside the edge.
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> the tall blue cone and the rings. <strong>What it means:</strong> there are two sources of X-rays, the flare above and the disk below, at different distances from us. <strong>Why it matters:</strong> a flash and its echo take different routes, so they arrive at different times: that gap is a delay we can measure.
        <br />
        &bull; <strong>Look at</strong> panel 4. <strong>What it means:</strong> some echoes come from the far side of the black hole, and gravity bends their path around it. <strong>Why it matters:</strong> it is a measured case of strong gravity changing the route and the timing of light, though from outside the edge.
        <br />
        &bull; <strong>Look at</strong> what is missing: nothing in the picture is inside the black hole. <strong>What it means:</strong> every ray drawn left the black hole’s surroundings, not its inside. <strong>Why it matters:</strong> this is why the page’s claim about the crossing flash is a prediction, not an observation.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Drawn by ESA:</em> everything you see, to explain the finding. <em>Measured:</em> the flare, the delay of the echoes, the mass and distance of the black hole (ESA’s and NuSTAR’s pages on the Wilkins and colleagues paper). <em>Calculated here:</em> the light-time of M87*. <em>Not claimed:</em> that the shapes or sizes are to scale.
      </figcaption>
    </figure>
  )
}

const LINKS = [
  { href: 'https://www.nasa.gov/news-release/nasas-voyager-1-makes-history-reaching-one-light-day-from-earth/', label: 'NASA: “NASA’s Voyager 1 Makes History Reaching One Light-Day From Earth” (19 November 2026)', what: 'the news behind the opening: a spacecraft whose signals take a full day to reach us.' },
]

function Timeline() {
  const items: { when: string; what: string; src: string }[] = [
    { when: '2 Feb 1995 (page header)', what: 'NASA’s black-hole FAQ (a page dated 1995) answers what a distant observer would see of a fall.', src: 'NASA FAQ' },
    { when: '2 Oct 2003', what: 'NASA JPL reports that Cassini measured the delay of a radio signal passing the Sun to “an accuracy of 20 parts per million”.', src: 'NASA JPL' },
    { when: '2018', what: 'ESO’s GRAVITY instrument sees infrared flares from gas orbiting just outside Sagittarius A*’s edge.', src: 'ESO eso1835' },
    { when: '28 Jul 2021', what: 'ESA reports X-ray echoes from behind a black hole in I Zwicky 1, arriving “with a delay of several minutes”.', src: 'ESA, NuSTAR' },
    { when: '6 May 2024', what: 'NASA publishes a visualization of a fall toward a black hole.', src: 'NASA (this page’s links)' },
    { when: '18 Nov 2026', what: 'Voyager 1 reaches one light-day from Earth.', src: 'NASA' },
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

export function SeeingTheFallFieldGuide() {
  const m87Year = lastFlashReached('m87-star', SECONDS_PER_YEAR)
  return (
    <div style={{ marginTop: '2rem', padding: '1.25rem', border: `2px solid ${GUIDE}`, borderRadius: '10px', backgroundColor: 'rgba(124, 58, 237, 0.04)' }} data-testid="seeing-the-fall-field-guide">
      <h3 style={{ marginTop: 0, color: GUIDE }}>The Seeing the Fall field guide</h3>
      <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
        You watched the flashes arrive further and further apart, and found that the last one never comes. This guide asks what that means for a patient observer, what has really been measured of light delayed by gravity, and
        where popular accounts and this page’s numbers differ. It sorts popular ideas into myth, fact and open question. Seven short sections, with a chart of its own, a slider and a table. Every item is marked as a measurement, a calculation made on this page, or something still open.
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
              <td style={cell}>“Because the observer never sees the traveler cross, the traveler never crosses.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>The traveler’s own watch reaches the edge in a finite time (Black Holes 5). What never arrives is the flash sent at the crossing. “Never seen” and “never happens” are different statements.</td>
            </tr>
            <tr>
              <td style={cell}>“Gravity delays light.”</td>
              <td style={cell}><strong>Fact, measured</strong></td>
              <td style={cell}>NASA JPL: Cassini “precisely measured the change in the round-trip light time of the radio signal as it traveled close to the Sun”, confirming Einstein’s theory to “an accuracy of 20 parts per million”.</td>
            </tr>
            <tr>
              <td style={cell}>“Light from right beside a black hole has actually been caught arriving late.”</td>
              <td style={cell}><strong>Fact, from outside the edge</strong></td>
              <td style={cell}>ESA and NuSTAR: X-ray flashes bent around the black hole in I Zwicky 1 arrived “with a delay of several minutes”. ESO’s GRAVITY saw flares from gas orbiting just outside Sagittarius A*. None of it is light from inside the edge.</td>
            </tr>
            <tr>
              <td style={cell}>“It is just like the drop in pitch of a passing siren.”</td>
              <td style={cell}><strong>Half true</strong></td>
              <td style={cell}>The motion part of the stretch is the same idea as a receding source (Gravitational Waves 5): each flash starts a little farther away than the last. Gravity adds a second, separate factor, and the two multiply (the tutor’s point 3).</td>
            </tr>
            <tr>
              <td style={cell}>“Astronomers have watched something cross a black hole’s edge.”</td>
              <td style={cell}><strong>Still a mystery</strong></td>
              <td style={cell}>No. NASA says: “There is much we don’t know about black holes, like what matter looks like inside their event horizons.” “The observer never sees the traveler cross” is what the equations give, not something anyone has watched.</td>
            </tr>
            <tr>
              <td style={cell}>“The patient observer eventually receives everything.”</td>
              <td style={cell}><strong>Myth, on this page’s equations</strong></td>
              <td style={cell}>After a year, an observer of M87* has reached a gap with about {fmt(Math.round(m87Year.gapExponent))} zeros, but never the crossing. Waiting longer only adds zeros.</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={2} title="How close to the edge was the traveler when the last flash you can receive was sent?">
        <Label kind="page-numbers" />
        <WaitSection />
      </Section>

      <Section n={3} title="Real light, delayed by gravity">
        <Label kind="measured" />
        <p style={paragraph}>
          Light from outside a black hole’s edge has been caught arriving late. One example is the flare and its echoes in I Zwicky 1, where gravity bent some of the light around the black hole. It is light from outside the edge, as the page’s tutor point 8 says; ESA’s infographic shows how it was read.
        </p>
        <EsaInfographic />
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
            <tr><td style={cell}>Gravity delays light that passes a mass</td><td style={cell}>Cassini’s radio signals past the Sun (2003)</td><td style={cell}><strong>Measured</strong>, to 20 parts per million</td></tr>
            <tr><td style={cell}>Light from just outside a black hole arrives late, and bent paths add minutes</td><td style={cell}>NuSTAR and XMM-Newton on I Zwicky 1 (2021); GRAVITY on Sagittarius A* (2018)</td><td style={cell}><strong>Observed</strong>, from outside the edge</td></tr>
            <tr><td style={cell}>Flashes arrive further apart without limit, and the crossing flash never arrives</td><td style={cell}>This page’s equations (Einstein’s theory, a black hole that does not spin, thin flashes straight outward)</td><td style={cell}><strong>A prediction</strong>; nobody has watched it</td></tr>
            <tr><td style={cell}>A wait of one year reaches {fmt(Math.round(m87Year.gapExponent))} zeros for M87*</td><td style={cell}>This page’s arrival time, turned around</td><td style={cell}><strong>Our calculation</strong>, far beyond anything tested</td></tr>
          </tbody>
        </table>
      </Section>

      <Section n={6} title="Where the sources differ, and what this guide does not tell you">
        <Label kind="debated" />
        <ul style={{ margin: 0, paddingLeft: '1.25rem', lineHeight: 1.6 }}>
          <li><strong>“Hover” or “freeze”?</strong> NASA Goddard’s page says the explorer seems to “hover just above” the edge “for infinite time”; NASA’s 2024 page says the image would “slow and then seem to freeze”. The two phrasings do not describe the same thing, and NASA’s 1995 FAQ goes on to say more about the light itself than its timing. This page’s “the last flash never arrives” is about thin flashes whose timing alone is modelled. What real light does besides timing is Black Holes 7’s question, so this guide does not decide between them.</li>
          <li><strong>One flash, or the last one you can see?</strong> This page’s flash is a mathematical pulse. A real observer would need enough light to detect it, which is not modelled.</li>
          <li><strong>Waiting a very long time.</strong> The chart reaches gaps of 1 divided by 1 followed by billions of zeros. No one has tested Einstein’s theory at anything like that scale; the figures are what the page’s equations give if they hold, and the guide does not say they do.</li>
          <li><strong>Not covered:</strong> what the traveler would see, how bright or what colour the light is (Black Holes 7), a spinning black hole (Black Holes 8), anything inside the edge. No plain NASA, ESA or ESO page says that flashes arrive further and further apart; none gives the gravitational delay of light very near an edge. Not read: the full papers, NASA’s Scientific Visualization Studio pages.</li>
        </ul>
      </Section>

      <Section n={7} title="Going further">
        <p style={paragraph}>One new page, opening in a new tab. (The pages already listed above are not repeated.)</p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          {LINKS.map((link) => (
            <li key={link.href}>
              <ExternalLink href={link.href}>{link.label}</ExternalLink>: {link.what}
            </li>
          ))}
        </ul>
      </Section>

      <p style={{ ...note, marginTop: '1.5rem' }}>
        <strong>Source note.</strong> Read on 18 December 2026 as raw text through helpers: NASA’s Voyager 1 release (19 November 2026). Read earlier (1 December 2026) and kept: NASA JPL’s Cassini page, ESA’s XMM-Newton echo page, ESO eso1835, NuSTAR news 129, NASA Goddard “Anatomy of Black Holes”, NASA’s 2024 visualization page, the 1995 FAQ.
        Not read: the full text of any paper. The horizon light-times and the arrival times are this page’s own. The chart’s waits beyond the age of anything tested are our calculations.
      </p>
    </div>
  )
}
