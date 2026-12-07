import { useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import {
  LIGHT_YEAR_SECONDS,
  NOW_DISTANCES,
  NOW_SPEEDS,
  nowShiftSeconds,
  nowSlicesFor,
  worldlineLeanFor,
} from '../physics/spacetimeDiagramView'
import { SPEED_OF_LIGHT_METRES_PER_SECOND } from '../physics/relativityOfSimultaneityExperiment'
import { SPEED_OF_LIGHT } from '../physics/movingClockExperiment'
import { ExternalLink } from './TidalEffectExperiment'
import { MUTED_COLOR, TEXT_COLOR, svgStyle } from './GravitationalWaveExperiment'
import { LookForList } from './WideBinariesExperiment'
import { fractionText } from './SpacetimeFieldGuide'
import { SAGNAC_EQUATOR_NS } from './SimultaneityFieldGuide'

// Relativity of Time and Motion, Experiment 9, added detail, interface part B: our own drawing "Slices of 'now'", "Going further" (links) and the field guide,
// shown after the tutor's explanation. Wording approved by the owner on 2026-12-07 ("all defaults"): docs/audit/relativity-of-time-and-motion/
// 09-enrichment-draft-wording.md, sections 3, 4, 6, 8 and 10. Sources read on 2026-12-07 through summarising fetch tools, so quotations are extracts:
// NASA Science, "Messier 31 (The Andromeda Galaxy)" (Hubble Messier catalog; no date on the page): "2.5 million light-years"; "the nearest major galaxy to our own,
// the Milky Way." Stanford Encyclopedia of Philosophy, "Being and Becoming in Modern Physics" (first published 11 July 2001; substantive revision 6 October 2021;
// read about 79k of 97k characters): the argument is "endorsed in papers by the physicist Wim Rietdijk (1966, 1976) and the philosopher Hilary Putnam (1967)", based
// "on an example found in Roger Penrose's book, The Emperor's New Mind"; two people walking at "a comfortable pace, say 4 km/hour"; their planes of simultaneity
// "intersect the history or world line of Andromeda about 5 3/4 days apart" (it uses "about two million light years"). Wikipedia, "Rietdijk-Putnam argument" (edited
// 16 October 2025): Rietdijk, Philosophy of Science 33(4), 1966; Putnam, Journal of Philosophy 64(8), 1967; Penrose, The Emperor's New Mind, 1989, pp. 303 to 304; it
// notes that Stein and Savitt hold that the present "is a local concept". Ashby, "Relativity in the Global Positioning System", Living Reviews in Relativity 6
// (2003; revised 21 June 2007), PMC5253894: the Sagnac effect "can be regarded as arising from the relativity of simultaneity"; "Traversing the equator once eastward,
// the last clock in the synchronization path would lag the first clock by 207.4 ns." Einstein 1916, chapter IX (Project Gutenberg #5001, Lawson translation). Einstein
// Online, "The definition of 'now'" (2010) and "Elementary Tour, part 5: Spacetime" (no date).
// Picture (downloaded 2026-12-07 and viewed): andromeda-galaxy.jpg, "Andromeda Galaxy (with h-alpha).jpg" on Wikimedia Commons, by Adam Evans (Flickr, astroporn),
// 18 September 2010, CC BY 2.0 (the Commons page's own tag; the Commons page says the Flickr user has since stopped offering it under that licence, which does not
// revoke a CC licence), the 1280 x 841 px copy that Commons serves, with no change by us.
// Our own words, not from a read page: the drawing "Slices of 'now'" and its sums; the "How far apart are two 'nows'?" tool and its sentences; the arithmetic (3.4 days,
// 6.8 days, 1.25 million years); the 365.25-day year; "the shift is the lean times the distance"; "paraphrase" of SEP's caution that the shift is a labelling of
// events, not something anyone sees; "Philosophers and physicists still argue about what it shows".
// Not linked: Putnam's and Rietdijk's papers (JSTOR, not read), Penrose's book (not read), Wikipedia (used for the references only).
// Every number comes from the physics module (CLAUDE.md §9). White is only the learner's guess (§14), so nothing here is white.

const BASE = import.meta.env.BASE_URL
const paragraph: CSSProperties = { marginTop: 0, marginBottom: '0.5rem' }
const small: CSSProperties = { fontSize: '0.8125rem', marginTop: '0.25rem', marginBottom: '0.5rem' }
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }

const SLICE_COLOR = '#34d399' // green: the block's own "same moment" line, as in Part 1's diagram
const LIGHT_COLOR = '#e6a700' // the light line, as in Part 1's diagram
const LEVEL_COLOR = '#9ca3af' // mid grey (clearly not white, which is the learner's guess): the lab's level line
const SLICE_SPEEDS = [0.1, 0.5, 0.9]

const L = {
  nasa: <ExternalLink href="https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-31/">NASA Science: “Messier 31 (The Andromeda Galaxy)”</ExternalLink>,
  sep: <ExternalLink href="https://plato.stanford.edu/entries/spacetime-bebecome/">Stanford Encyclopedia of Philosophy: “Being and Becoming in Modern Physics”</ExternalLink>,
  ashby: <ExternalLink href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5253894">Ashby: “Relativity in the Global Positioning System” (Living Reviews in Relativity)</ExternalLink>,
  tour5: <ExternalLink href="https://www.einstein-online.info/en/spacetime/">Einstein Online: “Elementary Tour, part 5: Spacetime”</ExternalLink>,
  now: <ExternalLink href="https://www.einstein-online.info/en/spotlight/now/">Einstein Online: “The definition of ‘now’”</ExternalLink>,
  ch9: <ExternalLink href="https://www.gutenberg.org/files/5001/5001-h/5001-h.htm">Einstein, “Relativity”, chapter IX (Project Gutenberg)</ExternalLink>,
  commons: <ExternalLink href="https://commons.wikimedia.org/wiki/File:Andromeda_Galaxy_(with_h-alpha).jpg">Wikimedia Commons</ExternalLink>,
  licence: <ExternalLink href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</ExternalLink>,
}

// "Going further": the links after the explanation (draft wording section 4). Each opens in a new tab.
export function SameMomentGoingFurther() {
  const items: { link: ReactNode; what: string }[] = [
    { link: L.nasa, what: 'NASA’s page on the Andromeda galaxy, the nearest major galaxy to ours, with its distance, 2.5 million light-years, and Hubble’s pictures of it. (NASA Science; the page shows no date.)' },
    { link: L.sep, what: 'for the curious: section 3 sets out the Andromeda argument with these numbers and says why it is argued over. Academic, not plain; it is about how we label events, not about anything anyone can see. (Stanford Encyclopedia of Philosophy, revised 2021.)' },
    { link: L.ashby, what: 'for the curious: where the relativity of simultaneity shows up in a real system, the clocks of GPS. Technical, not plain. (Living Reviews in Relativity, 2003, revised 2007.)' },
  ]
  return (
    <div style={{ marginTop: '1.5rem', fontSize: '0.875rem' }}>
      <p style={{ marginTop: 0, marginBottom: '0.25rem' }}>
        <strong>Going further.</strong> Pages read on 7 December 2026. Each opens in a new tab. They say outright that “now” depends on how you move, or use a far-away place to show it, which is why they come only now. No plain NASA, ESA, CERN or LIGO page on the
        relativity of simultaneity was found (those searches were not run).
      </p>
      <ul style={{ marginTop: 0, marginBottom: 0, paddingLeft: '1.25rem' }}>
        {items.map((item, i) => (
          <li key={i}>
            {item.link} — {item.what}
          </li>
        ))}
      </ul>
    </div>
  )
}

// ---- Our own drawing: "Slices of 'now'" ----
const W = 760
const H = 420
const OX = 120
const OY = 350
const SCALE = 280 // pixels for one light-second across and one second up

export function SlicesDrawing() {
  const slices = nowSlicesFor(SLICE_SPEEDS, 1)
  const px = (position: number) => OX + position * SCALE
  const py = (time: number) => OY - time * SCALE
  const label = `A spacetime diagram with position across and time up, on the same scale. A grey dashed level line along the bottom is the lab's same-moment line, leaning 0. From one dot at its left end rise three green lines, ${slices
    .map((s) => `one for a block at ${s.velocity}c, leaning ${s.lean.toFixed(1)}`)
    .join(', ')}, and above them an orange dashed line for light, leaning ${SPEED_OF_LIGHT}.`
  return (
    <figure style={{ margin: '1rem 0 1.5rem', padding: 0 }}>
      <svg className="narrow-scroll" width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={svgStyle} role="img" aria-label={label}>
        <text x={14} y={20} fill={TEXT_COLOR} fontSize="13" fontWeight="bold">
          Slices of &lsquo;now&rsquo; (position across, time up, equal scales)
        </text>
        <text x={14} y={38} fill={MUTED_COLOR} fontSize="11">
          Every line goes through the same event. The faster the block, the more its &ldquo;same moment&rdquo; line leans.
        </text>
        {/* axes */}
        <line x1={OX} y1={OY} x2={OX} y2={py(1.04)} stroke={MUTED_COLOR} strokeWidth={1} />
        <text x={OX + 6} y={py(1.04) + 4} fill={MUTED_COLOR} fontSize="11">
          time (seconds) &uarr;
        </text>
        {[0.5, 1].map((t) => (
          <g key={`t${t}`}>
            <line x1={OX - 4} y1={py(t)} x2={OX} y2={py(t)} stroke={MUTED_COLOR} />
            <text x={OX - 8} y={py(t) + 4} fill={MUTED_COLOR} fontSize="10" textAnchor="end">
              {t}
            </text>
          </g>
        ))}
        {[0.5, 1].map((x) => (
          <g key={`x${x}`}>
            <line x1={px(x)} y1={OY} x2={px(x)} y2={OY + 4} stroke={MUTED_COLOR} />
            <text x={px(x)} y={OY + 16} fill={MUTED_COLOR} fontSize="10" textAnchor="middle">
              {x}
            </text>
          </g>
        ))}
        <text x={px(1.2)} y={OY + 32} fill={MUTED_COLOR} fontSize="11" textAnchor="end">
          position (light-seconds) &rarr;
        </text>
        {/* the lab's level line */}
        <line x1={OX} y1={OY} x2={px(1.2)} y2={OY} stroke={LEVEL_COLOR} strokeWidth={2} strokeDasharray="6 4" />
        <text x={px(1.2) + 8} y={OY + 4} fill={LEVEL_COLOR} fontSize="11" fontWeight="bold">
          The lab: level, leans 0
        </text>
        {/* light */}
        <line x1={OX} y1={OY} x2={px(1)} y2={py(SPEED_OF_LIGHT)} stroke={LIGHT_COLOR} strokeWidth={3} strokeDasharray="6 4" />
        <text x={px(1) + 8} y={py(SPEED_OF_LIGHT) + 4} fill={LIGHT_COLOR} fontSize="11" fontWeight="bold">
          Light: leans {SPEED_OF_LIGHT} (the limit)
        </text>
        {/* the blocks' own lines */}
        {slices.map((s) => (
          <g key={s.velocity}>
            <line x1={px(s.points[0].position)} y1={py(s.points[0].time)} x2={px(s.points[1].position)} y2={py(s.points[1].time)} stroke={SLICE_COLOR} strokeWidth={3} />
            <text x={px(s.points[1].position) + 8} y={py(s.points[1].time) + 4} fill={SLICE_COLOR} fontSize="11" fontWeight="bold">
              {s.velocity}c: leans {s.lean.toFixed(1)}
            </text>
          </g>
        ))}
        <circle cx={OX} cy={OY} r={6} fill={LEVEL_COLOR} />
        <text x={OX - 12} y={OY + 4} fill={LEVEL_COLOR} fontSize="11" fontWeight="bold" textAnchor="end">
          one event
        </text>
        <text x={W - 14} y={H - 8} fill={MUTED_COLOR} fontSize="10" textAnchor="end">
          grey dashed: the lab &middot; green: a block&rsquo;s own &ldquo;same moment&rdquo; line, imagined &middot; orange dashed: light
        </text>
      </svg>
      <figcaption style={captionStyle}>
        <p style={{ margin: '0 0 0.5rem' }}>
          <strong>How to read this drawing.</strong> It uses the same picture as Part 1: <strong>position</strong> runs across in light-seconds and <strong>time</strong> runs up in seconds, on the same scale. Every line goes through <strong>one event</strong>, the dot at the left. The{' '}
          <span style={{ color: LEVEL_COLOR, fontWeight: 'bold' }}>grey dashed line</span> along the bottom is the lab&rsquo;s &ldquo;same moment&rdquo; line: level, lean 0. Each{' '}
          <span style={{ color: SLICE_COLOR, fontWeight: 'bold' }}>green line</span> is &ldquo;the same moment&rdquo; for a block moving at the speed written beside it. The{' '}
          <span style={{ color: LIGHT_COLOR, fontWeight: 'bold' }}>orange dashed line</span> is the path of light, the steepest lean anything can have. Only the right-hand side of each line is drawn.
        </p>
        <p style={{ margin: '0 0 0.5rem' }}>
          <strong>A worked moment.</strong> The {slices[1].velocity}c line rises {slices[1].lean.toFixed(1)} s for every light-second it goes across, so its lean is {slices[1].lean.toFixed(1)} &divide; 1 = {slices[1].lean.toFixed(1)}. The {slices[2].velocity}c line rises{' '}
          {slices[2].lean.toFixed(1)} s for every light-second: lean {slices[2].lean.toFixed(1)}, close to light&rsquo;s {SPEED_OF_LIGHT}.
        </p>
        <p style={{ margin: '0 0 0.25rem' }}>
          <strong>What to look for.</strong>
        </p>
        <LookForList
          items={[
            {
              look: 'how the green lines fan out from the grey one as the speed goes up',
              means: `a faster block leans further: ${slices.map((s) => s.lean.toFixed(1)).join(', ')}`,
              matters: 'the more you move, the more your “same moment” differs from the lab’s',
            },
            {
              look: `the ${slices[2].velocity}c line and the orange line`,
              means: 'the line gets close to the light line but does not reach it',
              matters: 'light’s own path is the limit that no “same moment” line passes',
            },
          ]}
        />
        <p style={{ margin: '0.5rem 0 0' }}>
          <strong>Where the real picture comes from.</strong> <strong>Calculated here</strong>, from the same module as Part 1 (the lean at each speed). <strong>Imagined for the question:</strong> the three blocks. <strong>Measured:</strong> nothing.
        </p>
      </figcaption>
    </figure>
  )
}

// A shift in time, in plain units, to three significant figures; very small ones in powers of ten.
const SUPERSCRIPT: Record<string, string> = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' }
export function plainShift(seconds: number): string {
  const unit = (n: number, one: string, many: string) => `${n.toLocaleString('en-US')} ${n === 1 ? one : many}`
  const sig = (n: number) => parseFloat(n.toPrecision(3))
  if (seconds === 0) return '0 seconds'
  if (seconds < 1e-3) {
    const [mantissa, exponent] = seconds.toExponential(2).split('e')
    const power = String(Number(exponent)).split('').map((ch) => SUPERSCRIPT[ch]).join('')
    return `${parseFloat(mantissa)} × 10${power} seconds`
  }
  if (seconds < 60) return unit(sig(seconds), 'second', 'seconds')
  if (seconds < 3600) return unit(sig(seconds / 60), 'minute', 'minutes')
  if (seconds < 86400) return unit(sig(seconds / 3600), 'hour', 'hours')
  if (seconds < LIGHT_YEAR_SECONDS) return unit(sig(seconds / 86400), 'day', 'days')
  return unit(sig(seconds / LIGHT_YEAR_SECONDS), 'year', 'years')
}

type SpeedChoice = (typeof NOW_SPEEDS)[number]['id'] | 'typed'
type DistanceChoice = (typeof NOW_DISTANCES)[number]['id'] | 'typed'

// Stop 2's interactive element: how far "now" at a far place moves. The learner's own choices; nothing here is a measurement of any real thing.
export function HowFarApartAreTwoNows() {
  const [speedChoice, setSpeedChoice] = useState<SpeedChoice>('walk')
  const [distanceChoice, setDistanceChoice] = useState<DistanceChoice>('andromeda')
  const [typedSpeed, setTypedSpeed] = useState('0.1')
  const [typedDistance, setTypedDistance] = useState('1')
  const speedRow = NOW_SPEEDS.find((s) => s.id === speedChoice)
  const distanceRow = NOW_DISTANCES.find((d) => d.id === distanceChoice)
  const typedFraction = typedSpeed.trim() === '' ? NaN : Number(typedSpeed)
  const typedLightSeconds = typedDistance.trim() === '' ? NaN : Number(typedDistance)
  const fraction = speedRow ? speedRow.metresPerSecond / SPEED_OF_LIGHT_METRES_PER_SECOND : typedFraction
  const lightSeconds = distanceRow ? distanceRow.lightSeconds : typedLightSeconds
  const valid = Number.isFinite(fraction) && fraction >= 0 && fraction <= SPEED_OF_LIGHT && Number.isFinite(lightSeconds) && lightSeconds >= 0
  const shift = valid ? nowShiftSeconds(fraction, lightSeconds) : null
  const lean = valid ? worldlineLeanFor(fraction * SPEED_OF_LIGHT_METRES_PER_SECOND) : null
  const toggle = (active: boolean): CSSProperties => ({ marginRight: '0.5rem', marginBottom: '0.4rem', padding: '0.25rem 0.75rem', fontSize: '0.8125rem', fontWeight: active ? 'bold' : 'normal', outline: active ? '2px solid #be185d' : 'none' })
  return (
    <div style={{ padding: '0.75rem 1rem', border: '1px solid #cbd5e1', borderRadius: '8px', backgroundColor: '#ffffff' }}>
      <p style={{ ...small, marginTop: 0 }}>
        <strong>Choose a speed.</strong>{' '}
        {NOW_SPEEDS.map((s) => (
          <button key={s.id} type="button" aria-pressed={speedChoice === s.id} className="toggle-button" style={toggle(speedChoice === s.id)} onClick={() => setSpeedChoice(s.id)}>
            {s.label}
          </button>
        ))}
        <button type="button" aria-pressed={speedChoice === 'typed'} className="toggle-button" style={toggle(speedChoice === 'typed')} onClick={() => setSpeedChoice('typed')}>
          Type a speed
        </button>
      </p>
      {speedChoice === 'typed' && (
        <p style={small}>
          <label>
            Speed as a fraction of the speed of light (0 up to and including 1):{' '}
            <input type="number" step="any" min={0} max={1} value={typedSpeed} onChange={(e) => setTypedSpeed(e.target.value)} aria-label="Speed as a fraction of the speed of light" style={{ width: '6rem' }} />
          </label>
        </p>
      )}
      <p style={small}>
        <strong>Choose a distance.</strong>{' '}
        {NOW_DISTANCES.map((d) => (
          <button key={d.id} type="button" aria-pressed={distanceChoice === d.id} className="toggle-button" style={toggle(distanceChoice === d.id)} onClick={() => setDistanceChoice(d.id)}>
            {d.label}
          </button>
        ))}
        <button type="button" aria-pressed={distanceChoice === 'typed'} className="toggle-button" style={toggle(distanceChoice === 'typed')} onClick={() => setDistanceChoice('typed')}>
          Type a distance
        </button>
      </p>
      {distanceChoice === 'typed' && (
        <p style={small}>
          <label>
            Distance in light-seconds (0 or more):{' '}
            <input type="number" step="any" min={0} value={typedDistance} onChange={(e) => setTypedDistance(e.target.value)} aria-label="Distance in light-seconds" style={{ width: '8rem' }} />
          </label>
        </p>
      )}
      {shift !== null && lean !== null ? (
        <p style={{ ...paragraph, fontSize: '0.875rem' }}>
          {speedRow ? <strong>{speedRow.label}</strong> : <strong>Your speed</strong>} is <strong>{fractionText(lean.fractionOfC, lean.oneInN)}</strong>, and the lean of the line of &ldquo;the same moment&rdquo; for someone moving this fast is that same fraction.{' '}
          {distanceRow ? <strong>{distanceRow.label}</strong> : <><strong>Your distance</strong>, {Number(lightSeconds.toPrecision(3)).toLocaleString('en-US')} light-seconds,</>} is the far place. The &ldquo;now&rdquo; there moves by{' '}
          <strong>{plainShift(shift)}</strong>. Two people moving at this speed in opposite directions would differ by <strong>{plainShift(2 * shift)}</strong>.
          <span style={{ display: 'block', ...small, marginBottom: 0 }}>
            The shift is the lean times the distance in light-seconds. A year here is 365.25 days.
            {speedRow && <> Speed from: {speedRow.source}.</>}
            {distanceRow && <> Distance from: {distanceRow.source}.</>}
          </span>
        </p>
      ) : (
        <p style={{ ...paragraph, fontSize: '0.875rem' }}>Type a speed from 0 up to and including 1 (for example 0.1) and a distance of 0 or more light-seconds.</p>
      )}
      <p style={{ ...small, marginBottom: 0 }}>
        These are your own numbers. The shift is how we label events at the far place, not a change in anything there, and not something anyone sees. The Moon and the Sun are not offered because no official page for their distances was read.
      </p>
    </div>
  )
}

function AndromedaFigure() {
  return (
    <figure style={{ margin: '0.75rem 0', padding: 0 }}>
      <img
        src={`${BASE}images/relativity-simultaneity/andromeda-galaxy.jpg`}
        alt="A bright, tilted spiral galaxy with a glowing yellow-white centre and dusty brown lanes, surrounded by a dense field of stars on a black sky, with a smaller fuzzy galaxy below it."
        width={1280}
        height={841}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 560px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>The Andromeda Galaxy, about 2.5 million light-years away (NASA&rsquo;s distance).</strong>{' '}
        <em>
          Photo: Adam Evans, {L.licence}, via {L.commons}. The copy Commons serves (1,280 pixels wide), with no change by us.
        </em>
        <br />
        &bull; <strong>Why it is here:</strong> it is the far-away place of the Andromeda argument, which the tool above uses for its distance.
        <br />
        <strong>Where the real picture comes from.</strong> A <em>photograph</em> by an amateur astronomer. The distance is <strong>NASA&rsquo;s</strong> (Messier 31 page). Nothing in the picture is a result of this page.
      </figcaption>
    </figure>
  )
}

function Section({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section style={{ marginTop: '1.5rem' }}>
      <h4 style={{ margin: '0 0 0.5rem', fontSize: '1rem' }}>
        {n}. {title}
      </h4>
      {children}
    </section>
  )
}

function Deeper({ items }: { items: ReactNode[] }) {
  return (
    <p style={{ ...small, color: '#475569' }}>
      <strong>Look further:</strong>{' '}
      {items.map((item, i) => (
        <span key={i}>
          {i > 0 && ' · '}
          {item}
        </span>
      ))}
    </p>
  )
}

export function SameMomentFieldGuide() {
  return (
    <div style={{ marginTop: '2rem', paddingTop: '1rem', borderTop: '2px solid #0066cc', fontSize: '0.875rem', color: '#333', lineHeight: 1.6 }}>
      <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.0625rem', color: '#0066cc' }}>How far apart are two &lsquo;nows&rsquo;? A field guide</h3>
      <p style={paragraph}>
        Optional. Four short stops: how the &ldquo;same moment&rdquo; line leans for different speeds, a tool for how far a far-away &ldquo;now&rdquo; moves, where the question came from, and where this goes next. Like the experiment, these stops keep to a steady speed in a straight line,
        with no gravity.
      </p>

      <Section n={1} title="Slices of ‘now’">
        <p style={paragraph}>One event, and the &ldquo;same moment&rdquo; line of the lab and of blocks at three speeds, so you can see how the line leans more as the speed goes up.</p>
        <SlicesDrawing />
        <Deeper items={[L.tour5, L.ch9]} />
      </Section>

      <Section n={2} title="How far apart are two ‘nows’?">
        <p style={paragraph}>Pick a speed and a distance. The tool shows how far the &ldquo;now&rdquo; at that distance moves for someone moving at that speed.</p>
        <HowFarApartAreTwoNows />
        <Deeper items={[L.nasa, L.sep]} />
      </Section>

      <Section n={3} title="Where the question came from">
        <p style={paragraph}>
          The far-away place in the argument of point 9 is the Andromeda galaxy. A real use of the relativity of simultaneity is in GPS: Ashby (2003) says the Sagnac effect &ldquo;can be regarded as arising from the relativity of simultaneity&rdquo;, and that going once round the equator the last clock in a chain
          of synchronised clocks &ldquo;would lag the first clock by {SAGNAC_EQUATOR_NS} ns&rdquo;. <strong>A limit worth saying:</strong> the Andromeda shift is a way of labelling events, not something anyone sees, and it is argued over. Ashby is technical, so it is a link for the curious.
        </p>
        <AndromedaFigure />
        <Deeper items={[L.nasa, L.sep, L.ashby]} />
      </Section>

      <Section n={4} title="Where this goes next">
        <p style={paragraph}>
          The &ldquo;same moment&rdquo; line you drew leans from level. How the two twins&rsquo; worldlines differ is &ldquo;The Twin Paradox&rdquo;. How the block&rsquo;s own time line leans the other way is &ldquo;The Block&rsquo;s Own Axes&rdquo;.
          How a flash spreading in every direction splits the diagram into past, future and &ldquo;elsewhere&rdquo; is &ldquo;Light Cones&rdquo; (Spacetime Geometry).
        </p>
        <Deeper items={[L.now, L.tour5, L.ch9]} />
      </Section>

      <p style={{ ...small, marginTop: '1.5rem', marginBottom: 0 }}>
        <strong>About the sources.</strong> The quotations above were read on 7 December 2026 through tools that summarise each page, so the wording is close to the pages&rsquo; own, not guaranteed word for word. The Andromeda argument&rsquo;s attribution (Rietdijk 1966, Putnam 1967, Penrose 1989) is from the Stanford
        Encyclopedia of Philosophy and Wikipedia; the papers and Penrose&rsquo;s book were not read. The drawing &ldquo;Slices of &lsquo;now&rsquo;&rdquo; and its sums, the &ldquo;How far apart are two &lsquo;nows&rsquo;?&rdquo; tool and its sentences, the arithmetic behind its numbers (a year of 365.25 days; the walking
        pace of 4 km/h is the Stanford Encyclopedia&rsquo;s), the sentence that the shift is a labelling and not something anyone sees, and &ldquo;it is argued over&rdquo; are our own words and do not come from a page. No plain NASA, ESA, CERN or LIGO page on the relativity of simultaneity was found, but those searches were not run. No
        official page on the Andromeda argument could be read. The Moon&rsquo;s and the Sun&rsquo;s distances are left out until an official page is read.
      </p>
    </div>
  )
}
