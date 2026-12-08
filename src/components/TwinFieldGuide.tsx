import { useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import {
  TWIN_TRIPS,
  TWIN_TRIP_SPEEDS,
  spaceStationYearGapSeconds,
  twinPathsFor,
  twinTripFor,
  twinWorkedNumbers,
} from '../physics/twinParadoxExperiment'
import type { TwinParadoxResult } from '../physics/twinParadoxExperiment'
import { LIGHT_YEAR_SECONDS } from '../physics/spacetimeDiagramView'
import { ExternalLink } from './TidalEffectExperiment'
import { MUTED_COLOR, TEXT_COLOR, svgStyle } from './GravitationalWaveExperiment'
import { LookForList } from './WideBinariesExperiment'
import { EARTH_COLOR, TRAVELER_COLOR } from './Experiment10Pictures'
import { plainShift } from './SameMomentFieldGuide'

// Relativity of Time and Motion, Experiment 10, added detail, interface part B: our own drawing "Two paths, two readings", "Going further" (links) and the field
// guide, shown after the tutor's explanation. Wording approved by the owner on 2026-12-07 ("all defaults"): docs/audit/relativity-of-time-and-motion/
// 10-enrichment-draft-wording.md, sections 3.2, 4, 6, 8 and 10. Sources read on 2026-12-07 through summarising fetch tools, so quotations are extracts:
// NASA Goddard, "Ask an Astrophysicist" (Relativity; two 1997 answers on the twin paradox): "It is this changing of frames, rather than the physical effects of
// acceleration"; NIST, "Putting Einstein to the Test" (created 3 April 2025; updated 17 April 2025): moving clocks tick more slowly, clocks "on airplanes,
// satellites and skyscrapers"; NASA Space Place, "Is Time Travel Possible?" (article updated 30 April 2020): "The clock on the fast-moving airplane was slightly
// behind the clock on the ground."; CERN Courier, "Francis Farley 1920-2018" (28 September 2018): muon storage rings tested time dilation "for a 'muon clock' moving
// at a speed of 0.9994c and the most accurate test of the 'twin paradox'."; Einstein 1905, end of section 4 (Fourmilab's English text, no translator named by the
// fetched text); Langevin, "The Evolution of Space and Time" (1911), Wikisource translation (CC BY-SA 3.0); NASA Goddard, "The Nearest Neighbor Star" (updated
// 8 December 2020): "Proxima Centauri is slightly closer at 4.25 light years."; NASA Science, "Messier 31": 2.5 million light-years.
// Not linked: Fermilab's "The twin paradox" (HTTP 403), the CERN Document Server (bot check), Hafele and Keating's papers (403).
// Our own words, not from a read page: the drawing "Two paths, two readings", its sums and ticks; "How far is a trip?" ("Trips to real places") and its sentences and
// numbers; "Langevin's star (about 100 light-years)" (our derivation); "muons in a ring turn all the time"; the 0.0099 s for a year on the station (special
// relativity only); "we do not repeat" Langevin's view of acceleration.
// Every number comes from the physics module (CLAUDE.md §9). White is only the learner's guess (§14), so nothing here is white.

const paragraph: CSSProperties = { marginTop: 0, marginBottom: '0.5rem' }
const small: CSSProperties = { fontSize: '0.8125rem', marginTop: '0.25rem', marginBottom: '0.5rem' }
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }

export const L = {
  qa: <ExternalLink href="https://imagine.gsfc.nasa.gov/ask_astro/relativity.html">NASA Goddard: “Ask an Astrophysicist”, Relativity</ExternalLink>,
  nist: <ExternalLink href="https://www.nist.gov/atomic-clocks/a-powerful-tool-for-science/putting-einstein-test">NIST: “Putting Einstein to the Test”</ExternalLink>,
  spaceplace: <ExternalLink href="https://spaceplace.nasa.gov/time-travel/en/">NASA Space Place: “Is Time Travel Possible?”</ExternalLink>,
  courier: <ExternalLink href="https://cerncourier.com/a/master-of-the-muons-magnetic-moment-francis-farley-1920-2018/">CERN Courier: “Francis Farley 1920–2018”</ExternalLink>,
  einstein: <ExternalLink href="https://www.fourmilab.ch/etexts/einstein/specrel/www/">Einstein, 1905, section 4 (Fourmilab)</ExternalLink>,
  langevin: <ExternalLink href="https://en.wikisource.org/wiki/Translation:The_Evolution_of_Space_and_Time">Langevin: “The Evolution of Space and Time” (1911), on Wikisource</ExternalLink>,
  twins: <ExternalLink href="https://www.nasa.gov/humans-in-space/twins-study/about/">NASA: “Twins Study | About”</ExternalLink>,
  nearest: <ExternalLink href="https://imagine.gsfc.nasa.gov/features/cosmic/nearest_star_info.html">NASA Goddard: “The Nearest Neighbor Star”</ExternalLink>,
  m31: <ExternalLink href="https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-31/">NASA Science: “Messier 31 (The Andromeda Galaxy)”</ExternalLink>,
}

// "Going further": the links after the explanation (draft wording section 4). Each opens in a new tab.
export function TwinGoingFurther() {
  const items: { link: ReactNode; what: string }[] = [
    { link: L.qa, what: 'two short answers on the twin paradox from 1997. The first, with twins named Remus and Romulus, is plain; the second is less so. (NASA Goddard.)' },
    { link: L.nist, what: 'a plain page that says moving clocks tick more slowly, on aeroplanes, satellites and skyscrapers, and mentions the twin who goes on a spaceship. (NIST, 2025.)' },
    { link: L.spaceplace, what: 'the story of a clock flown round the world on a plane and compared with one left on the ground. (NASA Space Place.)' },
    { link: L.courier, what: 'one sentence about muons in storage rings as “the most accurate test of the twin paradox”; an obituary, short on detail. (CERN Courier, 2018.)' },
    { link: L.einstein, what: 'the last paragraph of section 4 is where Einstein first wrote that a clock taken round a closed path and brought back would be behind. Hard going; read the last paragraph. (English text on Fourmilab.)' },
    { link: L.langevin, what: 'the traveller in a projectile who ages two years while the Earth ages two hundred. A community translation, advanced. (Wikisource.)' },
  ]
  return (
    <div style={{ marginTop: '1.5rem', fontSize: '0.875rem' }}>
      <p style={{ marginTop: 0, marginBottom: '0.25rem' }}>
        <strong>Going further.</strong> Pages read on 7 December 2026. Each opens in a new tab. They say who is younger, or state the result, which is why they come only now.
        No plain page defining the light-second was found, and three pages could not be read (Fermilab, the CERN Document Server and Hafele and Keating&rsquo;s papers), so
        they are not linked.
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

// ---- Our own drawing: "Two paths, two readings" ----
const W = 760
const H = 450
const AXIS_X = 70 // the time axis sits at the far left, clear of the labels beside the Earth twin's line
const OX = 250
const OY = 392
const SCALE = 40 // pixels for one light-second across and one second up (the same scale on both axes)

export function PathsDrawing({ result }: { result: TwinParadoxResult }) {
  const paths = twinPathsFor(result, 1)
  const w = twinWorkedNumbers(result.distance, result.velocity)
  const px = (position: number) => OX + position * SCALE
  const py = (time: number) => OY - time * SCALE
  const total = result.labElapsedTime
  const gap = result.ageDifference
  const label = `A spacetime diagram of the trip at ${result.velocity}c, position across and time up on the same scale. In blue, the Earth twin's straight line up, with ${paths.earthTicks.length} ticks, reading ${total.toFixed(3)} seconds. In purple, the traveling twin's path out to ${result.distance} light-seconds and back, with ${paths.travelerTicks.length} whole ticks, reading ${result.travelerElapsedTime.toFixed(3)} seconds. The gap is ${gap.toFixed(3)} seconds.`
  const turn = paths.travelerPath[1]
  return (
    <figure style={{ margin: '1rem 0 1.5rem', padding: 0 }}>
      <svg className="narrow-scroll" width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={svgStyle} role="img" aria-label={label}>
        <text x={14} y={20} fill={TEXT_COLOR} fontSize="13" fontWeight="bold">
          Two paths, two readings (position across, time up, equal scales)
        </text>
        <text x={14} y={38} fill={MUTED_COLOR} fontSize="11">
          Each tick is one more second on that twin&rsquo;s own clock. The twins start together and meet again.
        </text>
        {/* axes */}
        <line x1={OX - 40} y1={OY} x2={px(result.distance) + 50} y2={OY} stroke={MUTED_COLOR} strokeWidth={1} />
        <text x={px(result.distance) + 50} y={OY + 34} fill={MUTED_COLOR} fontSize="11" textAnchor="end">
          position (light-seconds) &rarr;
        </text>
        {[0, 1, result.distance].map((x) => (
          <g key={`x${x}`}>
            <line x1={px(x)} y1={OY} x2={px(x)} y2={OY + 4} stroke={MUTED_COLOR} />
            <text x={px(x)} y={OY + 16} fill={MUTED_COLOR} fontSize="10" textAnchor="middle">
              {x}
            </text>
          </g>
        ))}
        <line x1={AXIS_X} y1={OY} x2={AXIS_X} y2={py(total) - 6} stroke={MUTED_COLOR} strokeWidth={1} />
        <text x={AXIS_X - 10} y={py(total) - 14} fill={MUTED_COLOR} fontSize="11">
          time (seconds) &uarr;
        </text>
        {[0, 2, 4, 6, 8].filter((t) => t <= total + 1e-9).map((t) => (
          <g key={`t${t}`}>
            <line x1={AXIS_X - 4} y1={py(t)} x2={AXIS_X} y2={py(t)} stroke={MUTED_COLOR} />
            <text x={AXIS_X - 8} y={py(t) + 4} fill={MUTED_COLOR} fontSize="10" textAnchor="end">
              {t}
            </text>
          </g>
        ))}
        {/* the Earth twin */}
        <line x1={px(0)} y1={py(0)} x2={px(0)} y2={py(total)} stroke={EARTH_COLOR} strokeWidth={3} />
        {paths.earthTicks.map((t, i) => (
          <circle key={`e${i}`} cx={px(t.position)} cy={py(t.time)} r={4} fill={EARTH_COLOR} stroke="#0b1020" strokeWidth={1} />
        ))}
        <text x={px(0) - 14} y={py(total / 2) - 20} fill={EARTH_COLOR} fontSize="12" fontWeight="bold" textAnchor="end">
          The Earth twin
        </text>
        <text x={px(0) - 14} y={py(total / 2) - 4} fill={EARTH_COLOR} fontSize="11" textAnchor="end">
          stays at position 0:
        </text>
        <text x={px(0) - 14} y={py(total / 2) + 10} fill={EARTH_COLOR} fontSize="11" textAnchor="end">
          {paths.earthTicks.length} ticks
        </text>
        {/* the traveling twin */}
        <polyline points={paths.travelerPath.map((p) => `${px(p.position)},${py(p.time)}`).join(' ')} fill="none" stroke={TRAVELER_COLOR} strokeWidth={3} />
        {paths.travelerTicks.map((t, i) => (
          <circle key={`t${i}`} cx={px(t.position)} cy={py(t.time)} r={4} fill={TRAVELER_COLOR} stroke="#0b1020" strokeWidth={1} />
        ))}
        <text x={px(turn.position) + 16} y={py(turn.time) - 24} fill={TRAVELER_COLOR} fontSize="12" fontWeight="bold">
          The traveling twin
        </text>
        <text x={px(turn.position) + 16} y={py(turn.time) - 8} fill={TRAVELER_COLOR} fontSize="11">
          goes out {result.distance} light-seconds, turns, comes back:
        </text>
        <text x={px(turn.position) + 16} y={py(turn.time) + 6} fill={TRAVELER_COLOR} fontSize="11">
          {paths.travelerTicks.length} whole ticks, and part of another
        </text>
        <text x={px(turn.position) + 16} y={py(turn.time) + 28} fill={MUTED_COLOR} fontSize="11">
          the corner is an instant turn (the page&rsquo;s simplification)
        </text>
        {/* the two readings, where the twins meet again */}
        <text x={px(0) - 14} y={py(total) + 4} fill={EARTH_COLOR} fontSize="12" fontWeight="bold" textAnchor="end">
          Earth twin&rsquo;s clock: {total.toFixed(3)} s
        </text>
        <text x={px(0) + 14} y={py(total) + 4} fill={TRAVELER_COLOR} fontSize="12" fontWeight="bold">
          Traveling twin&rsquo;s clock: {result.travelerElapsedTime.toFixed(3)} s
        </text>
        <text x={px(0) + 14} y={py(total) + 20} fill={MUTED_COLOR} fontSize="11">
          The gap: {gap.toFixed(3)} s
        </text>
        <text x={W - 14} y={H - 8} fill={MUTED_COLOR} fontSize="10" textAnchor="end">
          blue: the Earth twin &middot; purple: the traveling twin &middot; each dot: one tick of that twin&rsquo;s own clock
        </text>
      </svg>
      <figcaption style={captionStyle}>
        <p style={{ margin: '0 0 0.5rem' }}>
          <strong>How to read this drawing.</strong> It is the Part 1 trip drawn as a picture of space and time: <strong>position</strong> runs across in light-seconds and <strong>time</strong> runs up in seconds, on the same scale as the pictures of
          &ldquo;Drawing Spacetime&rdquo;. The <span style={{ color: EARTH_COLOR, fontWeight: 'bold' }}>blue line</span> is the Earth twin, who stays at position 0, so the line goes straight up. The{' '}
          <span style={{ color: TRAVELER_COLOR, fontWeight: 'bold' }}>purple line</span> is the traveling twin: out to {result.distance} light-seconds, then back. Each <strong>dot</strong> marks one more second on that twin&rsquo;s own clock.
        </p>
        <p style={{ margin: '0 0 0.5rem' }}>
          <strong>A worked moment.</strong> The trip takes {result.distance} &divide; {result.velocity} = {w.oneWayLabTime.toFixed(3)} s out and the same back, so {total.toFixed(3)} s on the Earth twin&rsquo;s clock, and the blue line has {paths.earthTicks.length} dots. The traveling twin&rsquo;s
          clock ticks {w.factor.toFixed(3)} as fast, so one of their seconds takes 1 &divide; {w.factor.toFixed(3)} = {(1 / w.factor).toFixed(3)} s on the Earth twin&rsquo;s clock. Over the trip they get {total.toFixed(3)} &times; {w.factor.toFixed(3)} = {result.travelerElapsedTime.toFixed(3)} seconds,
          which is {paths.travelerTicks.length} whole dots and part of another.
        </p>
        <p style={{ margin: '0 0 0.25rem' }}>
          <strong>What to look for.</strong>
        </p>
        <LookForList
          items={[
            {
              look: 'the dots on the two lines',
              means: `the purple line is longer on the page than the blue one, yet it has fewer dots (${result.travelerElapsedTime.toFixed(3)} against ${total.toFixed(3)})`,
              matters: 'a clock counts the time along its own path, so the longer-looking path on this picture gives the smaller reading, as in the two drivers of step 3',
            },
            {
              look: 'the corner of the purple line',
              means: 'the page draws the turn as instant, with the same speed on both sides',
              matters: 'the dots are counted on the two straight legs; the turn adds none of its own',
            },
          ]}
        />
        <p style={{ margin: '0.5rem 0 0' }}>
          <strong>Where the real picture comes from.</strong> <strong>Calculated here</strong>, from the same module as Part 1 (the speed, the distance and the time dilation of &ldquo;The moving clock&rdquo;). <strong>Imagined for the question:</strong> the trip.{' '}
          <strong>Measured:</strong> nothing. The dot counts are the module&rsquo;s, and the instant turn is the page&rsquo;s simplification, not a claim about a real ship.
        </p>
      </figcaption>
    </figure>
  )
}

// Years to four significant figures (10.63, 6.375, 4.25), so that the page's own 10.625 and 6.375 are not rounded to a misleading 6.37; under a year, plain units.
export function plainYears(y: number): string {
  if (y < 1) return plainShift(y * LIGHT_YEAR_SECONDS)
  const n = Number(y.toPrecision(4))
  return `${n.toLocaleString('en-US')} ${n === 1 ? 'year' : 'years'}`
}

type PlaceChoice = (typeof TWIN_TRIPS)[number]['id'] | 'typed'
type SpeedChoice = number | 'typed'

// Stop 2's interactive element: a there-and-back trip of any length, with the two clocks. The learner's own choices; nothing here is a measurement of any real trip.
export function TripsToRealPlaces() {
  const [place, setPlace] = useState<PlaceChoice>('proxima')
  const [speed, setSpeed] = useState<SpeedChoice>(0.8)
  const [typedLightYears, setTypedLightYears] = useState('10')
  const [typedSpeed, setTypedSpeed] = useState('0.6')
  const placeRow = TWIN_TRIPS.find((p) => p.id === place)
  const speedRow = TWIN_TRIP_SPEEDS.find((s) => s.velocity === speed)
  const lightYears = placeRow ? placeRow.lightYears : typedLightYears.trim() === '' ? NaN : Number(typedLightYears)
  const velocity = speed === 'typed' ? (typedSpeed.trim() === '' ? NaN : Number(typedSpeed)) : speed
  const valid = Number.isFinite(lightYears) && lightYears > 0 && Number.isFinite(velocity) && velocity > 0 && velocity < 1
  const trip = valid ? twinTripFor(lightYears, velocity) : null
  const years = plainYears
  const toggle = (active: boolean): CSSProperties => ({ marginRight: '0.5rem', marginBottom: '0.4rem', padding: '0.25rem 0.75rem', fontSize: '0.8125rem', fontWeight: active ? 'bold' : 'normal', outline: active ? '2px solid #be185d' : 'none' })
  return (
    <div style={{ padding: '0.75rem 1rem', border: '1px solid #cbd5e1', borderRadius: '8px', backgroundColor: '#ffffff' }}>
      <p style={{ ...small, marginTop: 0 }}>
        <strong>Choose a place.</strong>{' '}
        {TWIN_TRIPS.map((p) => (
          <button key={p.id} type="button" aria-pressed={place === p.id} className="toggle-button" style={toggle(place === p.id)} onClick={() => setPlace(p.id)}>
            {p.label}
          </button>
        ))}
        <button type="button" aria-pressed={place === 'typed'} className="toggle-button" style={toggle(place === 'typed')} onClick={() => setPlace('typed')}>
          Type a distance
        </button>
      </p>
      {place === 'typed' && (
        <p style={small}>
          <label>
            One-way distance in light-years (more than 0):{' '}
            <input type="number" step="any" min={0} value={typedLightYears} onChange={(e) => setTypedLightYears(e.target.value)} aria-label="One-way distance in light-years" style={{ width: '8rem' }} />
          </label>
        </p>
      )}
      <p style={small}>
        <strong>Choose a speed.</strong>{' '}
        {TWIN_TRIP_SPEEDS.map((s) => (
          <button key={s.velocity} type="button" aria-pressed={speed === s.velocity} className="toggle-button" style={toggle(speed === s.velocity)} onClick={() => setSpeed(s.velocity)}>
            {s.label}
          </button>
        ))}
        <button type="button" aria-pressed={speed === 'typed'} className="toggle-button" style={toggle(speed === 'typed')} onClick={() => setSpeed('typed')}>
          Type a speed
        </button>
      </p>
      {speed === 'typed' && (
        <p style={small}>
          <label>
            Speed as a fraction of the speed of light (more than 0 and less than 1):{' '}
            <input type="number" step="any" min={0} max={0.999999} value={typedSpeed} onChange={(e) => setTypedSpeed(e.target.value)} aria-label="Speed as a fraction of the speed of light" style={{ width: '8rem' }} />
          </label>
        </p>
      )}
      {trip !== null ? (
        <p style={{ ...paragraph, fontSize: '0.875rem' }}>
          A there-and-back trip to {placeRow ? <strong>{placeRow.label}</strong> : <><strong>your distance</strong>, {Number(lightYears.toPrecision(3)).toLocaleString('en-US')} light-years away,</>} at <strong>{Number(velocity.toPrecision(6))}c</strong>:
          the Earth twin&rsquo;s clock reads <strong>{years(trip.earthYears)}</strong>, the traveling twin&rsquo;s clock reads <strong>{years(trip.travelerYears)}</strong>, and the gap is{' '}
          <strong>{years(trip.gapYears)}</strong>.
          <span style={{ display: 'block', ...small, marginBottom: 0 }}>
            A year here is 365.25 days.
            {placeRow && <> Distance from: {placeRow.source}.</>}
            {speedRow && <> Speed from: {speedRow.source}.</>}
          </span>
        </p>
      ) : (
        <p style={{ ...paragraph, fontSize: '0.875rem' }}>Type a distance of more than 0 light-years and a speed of more than 0 and less than 1, for example 0.6.</p>
      )}
      <p style={{ ...small, marginBottom: 0 }}>
        These are your own numbers. Like this page, the tool ignores the speeding up and slowing down, and says nothing about how any ship could make such a trip. No one has.
      </p>
    </div>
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

export function TwinFieldGuide({ result }: { result: TwinParadoxResult }) {
  return (
    <div style={{ marginTop: '2rem', paddingTop: '1rem', borderTop: '2px solid #0066cc', fontSize: '0.875rem', color: '#333', lineHeight: 1.6 }}>
      <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.0625rem', color: '#0066cc' }}>Trips to real places: a field guide</h3>
      <p style={paragraph}>
        Optional. Four short stops: the two paths as a picture, a tool for trips to real places, how we know, and where the idea came from. Like the experiment, these stops keep to a steady speed
        on the two legs, with an instant turn and no gravity.
      </p>

      <Section n={1} title="Two paths, two readings">
        <p style={paragraph}>The Part 1 trip as a picture of space and time, with one dot for every second of each twin&rsquo;s own clock.</p>
        <PathsDrawing result={result} />
        <Deeper items={[L.qa]} />
      </Section>

      <Section n={2} title="Trips to real places">
        <p style={paragraph}>Pick a place and a speed. The tool shows what each twin&rsquo;s clock reads when the traveler is back.</p>
        <TripsToRealPlaces />
        <Deeper items={[L.nearest, L.m31]} />
      </Section>

      <Section n={3} title="How do we know?">
        <p style={paragraph}>
          Not with people at near light speed. The real tests are of clocks and of particles: clocks on planes, satellites and skyscrapers (NIST), a clock flown on a plane (NASA Space Place) and muons in storage rings at CERN (CERN Courier). The Kelly brothers&rsquo; year on the station is in
          the tutor&rsquo;s point 12. <strong>A limit worth saying:</strong> the effect for any trip a person has made is tiny.
        </p>
        <Deeper items={[L.nist, L.spaceplace, L.courier, L.twins]} />
      </Section>

      <Section n={4} title="Where the idea came from">
        <p style={paragraph}>
          Einstein wrote the first version in 1905 and Langevin told the story with a traveller in 1911 (the tutor&rsquo;s point 10). Where this goes next: how a clock counts its own path as a formal quantity is &ldquo;The Interval&rdquo; (Spacetime Geometry); how the traveling twin&rsquo;s own sense of
          &ldquo;now&rdquo; changes at the turn is &ldquo;The Block&rsquo;s Own Axes&rdquo;; muons that cross a ring or a mountain are in &ldquo;Do fast muons live longer?&rdquo;; real clocks in orbit, with gravity, are in &ldquo;Real clocks in orbit: GPS&rdquo;.
        </p>
        <Deeper items={[L.einstein, L.langevin]} />
      </Section>

      <p style={{ ...small, marginTop: '1.5rem', marginBottom: 0 }}>
        <strong>About the sources.</strong> The quotations above were read on 7 December 2026 through tools that summarise each page, so the wording is close to the pages&rsquo; own, not guaranteed word for word. The Fourmilab text names no translator; Langevin&rsquo;s is a community translation on
        Wikisource. The drawing &ldquo;Two paths, two readings&rdquo; and its sums, the &ldquo;Trips to real places&rdquo; tool, its sentences and numbers, &ldquo;Langevin&rsquo;s star (about 100 light-years)&rdquo; (our derivation from his story), the sentence that muons in a ring turn all the time, and
        the {spaceStationYearGapSeconds().toFixed(4)} s for a year on the station (special relativity only) are our own and do not come from a page. NASA&rsquo;s Twins Study pages do not mention relativity or clocks. No plain page defining the light-second was found. Fermilab&rsquo;s twin-paradox page, the CERN Document Server and Hafele and
        Keating&rsquo;s papers could not be read.
      </p>
    </div>
  )
}
