import { useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import {
  C_KM_PER_SECOND,
  MOON_DISTANCE_KM,
  REAL_TESTS,
  SECONDS_PER_YEAR,
  moonTravelSeconds,
  speedLadder,
  timeLostOver,
  timeLostPerSecond,
} from '../physics/movingClockExperiment'
import { ExternalLink } from './TidalEffectExperiment'

// Relativity of Time and Motion, Experiment 3, added detail, interface part B: "Going further" (links) and the field guide, shown after the
// tutor's explanation. Wording approved by the owner on 2026-12-06 ("all defaults"): docs/audit/relativity-of-time-and-motion/
// 03-enrichment-draft-wording.md, sections 4 and 7. Sources fetched on 2026-12-06 through a summarising fetch tool, so quotations are extracts:
// NASA Goddard "Time Dilation: Experimental Evidence", NASA Space Place "Is Time Travel Possible?", NIST's 2010 news release, arXiv:1409.7951
// (abstract page), CERN "History of the Muon", CERN Courier "Francis Farley 1920–2018", ESA "Clocks, gravity, and the limits of relativity",
// NASA "Voyager 1: What Is a Light-Day" and NASA Glenn "'Seeing' the Earth, Moon, and Sun to Scale".
// Our own wording, not from a read page: the "everyday speeds" slider and its sentences, the Moon-at-half-c sum, and the captions' description of what
// the two photographs show.
// Not read: the NIST 2010 paper (its exact speed is unconfirmed, so the page says "about 20 miles per hour" as NIST's release is extracted);
// an official page on Hafele and Keating (only HyperPhysics, not an official body, was read, so none of its figures is used); a Max Planck or GSI
// plain page on the ring test; the CERN records behind the Farley line.
// Every number comes from the physics module (CLAUDE.md §9). Nothing here is white (white is the learner's guess, §14).

const BASE = import.meta.env.BASE_URL
const paragraph: CSSProperties = { marginTop: 0, marginBottom: '0.5rem' }
const small: CSSProperties = { fontSize: '0.8125rem', marginTop: '0.25rem', marginBottom: '0.5rem' }
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }
const fmt = (n: number) => n.toLocaleString('en-US')

const L = {
  goddard: <ExternalLink href="https://imagine.gsfc.nasa.gov/ask_astro/relativity.html">NASA Goddard: “Time Dilation: Experimental Evidence”</ExternalLink>,
  spacePlace: <ExternalLink href="https://spaceplace.nasa.gov/time-travel/en/">NASA Space Place: “Is Time Travel Possible?”</ExternalLink>,
  nist: <ExternalLink href="https://www.nist.gov/news-events/news/2010/09/nist-pair-aluminum-atomic-clocks-reveal-einsteins-relativity-personal">NIST: “NIST Pair of Aluminum Atomic Clocks Reveal Einstein’s Relativity at a Personal Scale” (September 2010)</ExternalLink>,
  arxiv: <ExternalLink href="https://arxiv.org/abs/1409.7951">Botermann et al., “Test of Time Dilation Using Stored Li+ Ions as Clocks at Relativistic Speed” (abstract, arXiv:1409.7951)</ExternalLink>,
  muon: <ExternalLink href="https://muoncollider.web.cern.ch/history-muon">CERN: “History of the Muon”</ExternalLink>,
  courier: <ExternalLink href="https://cerncourier.com/a/master-of-the-muons-magnetic-moment-francis-farley-1920-2018/">CERN Courier: “Francis Farley 1920–2018”</ExternalLink>,
  esa: <ExternalLink href="https://www.esa.int/Science_Exploration/Human_and_Robotic_Exploration/Research/Clocks_gravity_and_the_limits_of_relativity">ESA: “Clocks, gravity, and the limits of relativity”</ExternalLink>,
  lightDay: <ExternalLink href="https://science.nasa.gov/mission/voyager/voyager-1/voyager-1-what-is-a-light-day/">NASA Science: “Voyager 1: What Is a Light-Day”</ExternalLink>,
  glennMoon: <ExternalLink href="https://www.grc.nasa.gov/www/k-12/Numbers/Math/Mathematical_Thinking/seeing_the_earth_moon.htm">NASA Glenn: “‘Seeing’ the Earth, Moon, and Sun to Scale”</ExternalLink>,
}

// "Going further": the links after the explanation (draft wording section 4). Each opens in a new tab.
export function MovingClockGoingFurther() {
  const items: { link: ReactNode; what: string }[] = [
    { link: L.goddard, what: 'clocks flown round the world on aircraft, and muons, in one short page (about the level of a high-school student).' },
    { link: L.spacePlace, what: 'a simpler read for the same ideas.' },
    { link: L.nist, what: 'the 2010 test with two atomic clocks, one of them moving.' },
    { link: L.arxiv, what: 'the 2014 storage-ring test: the original paper’s abstract (this is the scientists’ own page, so it is harder).' },
    { link: L.muon, what: 'why a fast muon lives longer than a slow one.' },
    { link: L.courier, what: 'a CERN magazine for physicists, on the muon-lifetime experiments. It is written for physicists, so it is hard.' },
    { link: L.esa, what: 'ESA’s page on clocks and the limits of relativity. It is advanced.' },
  ]
  return (
    <div style={{ marginTop: '1.5rem', fontSize: '0.875rem' }}>
      <p style={{ marginTop: 0, marginBottom: '0.25rem' }}>
        <strong>Going further.</strong> Pages from official sources, read on 6 December 2026. Each opens in a new tab. These pages say what the experiment
        shows, which is why they come only now. No official page was read on the clocks flown on aircraft by Hafele and Keating, so none is linked.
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

// A time in plain units: seconds, thousandths, millionths or billionths of a second.
export function plainSeconds(s: number): string {
  if (s === 0) return '0 seconds'
  if (s < 1e-9) return `less than one billionth of a second (about ${s.toExponential(1)} seconds)`
  if (s < 1e-6) return `${(s * 1e9).toPrecision(2)} billionths of a second (nanoseconds)`
  if (s < 1e-3) return `${(s * 1e6).toPrecision(2)} millionths of a second (microseconds)`
  if (s < 1) return `${(s * 1e3).toPrecision(2)} thousandths of a second (milliseconds)`
  return `${s.toPrecision(3)} seconds`
}

const PERIODS = [
  { id: 'hour', label: '1 hour', seconds: 3600 },
  { id: 'day', label: '1 day', seconds: 86400 },
  { id: 'year', label: '1 year', seconds: SECONDS_PER_YEAR },
  { id: 'decade', label: '10 years', seconds: 10 * SECONDS_PER_YEAR },
] as const

// Stop 1's interactive element: how much a clock moving steadily at an everyday speed would count less. The learner's own choices; nothing
// here is a measurement of any real flight, orbit or walk.
export function EverydaySpeeds() {
  const ladder = speedLadder()
  const [speedId, setSpeedId] = useState<string>('airliner')
  const [periodId, setPeriodId] = useState<string>('year')
  const rung = ladder.find((r) => r.id === speedId) ?? ladder[1]
  const period = PERIODS.find((p) => p.id === periodId) ?? PERIODS[2]
  const lost = timeLostOver(rung.kmPerSecond, period.seconds)
  const perSecond = timeLostPerSecond(rung.velocityFractionOfC)
  const toggle = (active: boolean): CSSProperties => ({ marginRight: '0.5rem', marginBottom: '0.4rem', padding: '0.25rem 0.75rem', fontSize: '0.8125rem', fontWeight: active ? 'bold' : 'normal', outline: active ? '2px solid #be185d' : 'none' })
  return (
    <div style={{ padding: '0.75rem 1rem', border: '1px solid #cbd5e1', borderRadius: '8px', backgroundColor: '#ffffff' }}>
      <p style={{ ...small, marginTop: 0 }}>
        <strong>Choose a speed.</strong>{' '}
        {ladder.map((r) => (
          <button key={r.id} type="button" aria-pressed={speedId === r.id} className="toggle-button" style={toggle(speedId === r.id)} onClick={() => setSpeedId(r.id)}>
            {r.label} ({fmt(r.milesPerHour)} mph)
          </button>
        ))}
      </p>
      <p style={small}>
        <strong>Choose a time.</strong>{' '}
        {PERIODS.map((p) => (
          <button key={p.id} type="button" aria-pressed={periodId === p.id} className="toggle-button" style={toggle(periodId === p.id)} onClick={() => setPeriodId(p.id)}>
            {p.label}
          </button>
        ))}
      </p>
      <p style={{ ...paragraph, fontSize: '0.875rem' }}>
        At this speed, about {rung.kmPerSecond < 0.01 ? rung.kmPerSecond.toFixed(4) : rung.kmPerSecond < 1 ? rung.kmPerSecond.toFixed(2) : rung.kmPerSecond.toFixed(1)} km every second, which is{' '}
        {rung.velocityFractionOfC.toExponential(2)} of the speed of light, a clock falls behind a clock at rest by about {perSecond.toExponential(2)} of a second every second. Over{' '}
        {period.label} that is <strong>{plainSeconds(lost)}</strong>.
      </p>
      <p style={{ ...small, marginBottom: 0 }}>
        These are your own numbers. They apply the formula to a straight, steady speed. Real vehicles turn and speed up, gravity also changes real clocks,
        and the numbers are not a measurement of any real flight, orbit or walk.
      </p>
    </div>
  )
}

function Photo({ file, alt, width, height, children }: { file: string; alt: string; width: number; height: number; children: ReactNode }) {
  return (
    <figure style={{ margin: '0.75rem 0', padding: 0 }}>
      <img
        src={`${BASE}images/relativity-moving-clock/${file}`}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 560px)' }}
      />
      <figcaption style={captionStyle}>{children}</figcaption>
    </figure>
  )
}

export function MovingClockFieldGuide() {
  const station = speedLadder().find((r) => r.id === 'station')!
  const airliner = speedLadder().find((r) => r.id === 'airliner')!
  return (
    <div style={{ marginTop: '2rem', paddingTop: '1rem', borderTop: '2px solid #0066cc', fontSize: '0.875rem', color: '#333', lineHeight: 1.6 }}>
      <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.0625rem', color: '#0066cc' }}>Everyday speeds: a field guide</h3>
      <p style={paragraph}>
        Optional. Four short stops on how big the effect is at speeds we know, how it has been tested, and how far a light-second is. The experiment itself kept to
        a steady speed in a straight line, with no gravity, and so do these stops.
      </p>

      <Section n={1} title="A clock at everyday speeds">
        <p style={paragraph}>
          Pick a speed from the ladder and a length of time, and see how much less a clock moving like that would count. For everyday speeds the answer is far
          too small to notice, which is why nobody saw it for so long.
        </p>
        <EverydaySpeeds />
        <Deeper items={[L.goddard]} />
      </Section>

      <Section n={2} title="What the real tests did">
        <ul style={{ marginTop: 0, paddingLeft: '1.25rem' }}>
          <li>
            <strong>2010, NIST.</strong> Two atomic clocks, one of them moving. NIST’s release describes speeds comparable to a car travelling about{' '}
            {REAL_TESTS.nistCarMilesPerHour} miles an hour. {L.nist}
          </li>
          <li>
            <strong>Clocks on aircraft.</strong> NASA says atomic clocks flown round the world in opposite directions came back differing by amounts consistent with the
            prediction. {L.goddard}
          </li>
          <li>
            <strong>2014, Darmstadt.</strong> Lithium ions moving at about one-third the speed of light in a storage ring, confirmed to within {REAL_TESTS.ringPartsPerBillion} parts
            per billion (Phys. Rev. Lett. 113, 120405). {L.arxiv}
          </li>
          <li>
            <strong>Muons.</strong> CERN says muons decay after about {REAL_TESTS.muonLifetimeMicroseconds} millionths of a second, and live longer when they move fast.{' '}
            CERN’s magazine describes a “muon clock” moving at {REAL_TESTS.farleyFractionOfC}c, tested to {REAL_TESTS.farleyPercent} percent. {L.muon} · {L.courier}
          </li>
        </ul>
        <p style={small}>
          These are different tests with different precisions, so the numbers are not meant to be ranked against one another. The NIST paper itself was not read, so its
          exact speed is not quoted; no official page was read on the aircraft test. <em>How Long Does a Muon Live?</em> (in Evidence and Imagination) goes deeper on the muons.
        </p>
      </Section>

      <Section n={3} title="Two photographs">
        <Photo
          file="iss-sts132.jpg"
          alt="The International Space Station seen from space against the black sky and the blue curve of the Earth, with long silver and orange solar panels on both sides of a white central truss."
          width={1600}
          height={1020}
        >
          <strong>The International Space Station.</strong>{' '}
          <em>
            Credit: NASA/Crew of STS-132, via{' '}
            <ExternalLink href="https://commons.wikimedia.org/wiki/File:International_Space_Station_after_undocking_of_STS-132.jpg">Wikimedia Commons</ExternalLink> (public
            domain in the United States because it was solely created by NASA). Photographed from the space shuttle after undocking, 23 May 2010. A resized copy
            (1600 pixels wide), with no other change.
          </em>
          <br />
          NASA says it travels at {fmt(station.milesPerHour)} mph, about {station.kmPerSecond.toFixed(1)} km every second.
          <br />
          &bull; <strong>Why it is here:</strong> it is the third rung of the ladder.
          <br />
          <strong>Where the real picture comes from.</strong> <em>Photographed</em> by the shuttle crew. The speed is NASA’s figure, converted to kilometres by us; nothing was calculated
          or imagined by us.
        </Photo>
        <Photo
          file="boeing-747sp.jpg"
          alt="A black-and-white photograph of a four-engined airliner in flight, seen from above and ahead of its left wing, over a flat landscape, with BOEING 747SP written along its side."
          width={1600}
          height={1066}
        >
          <strong>A Boeing 747SP in flight.</strong>{' '}
          <em>
            Credit: NASA, via the U.S. National Archives and Records Administration (photographer not recorded), via{' '}
            <ExternalLink href="https://commons.wikimedia.org/wiki/File:N747SP_Boeing_747SP_inflight_over_land.jpg">Wikimedia Commons</ExternalLink> (public domain in the
            United States because it was solely created by NASA). The photograph is dated 11 May 1977. A resized copy (1600 pixels wide), with no other change.
          </em>
          <br />
          A black-and-white photograph of an airliner in flight. NASA Glenn says larger airliners cruise at roughly {airliner.milesPerHour} mph, about {airliner.kmPerSecond.toFixed(2)} km every second; this
          picture is not a measurement of this aircraft’s speed.
          <br />
          &bull; <strong>Why it is here:</strong> it is the second rung of the ladder.
          <br />
          <strong>Where the real picture comes from.</strong> <em>Photographed</em> in 1977. The speed is NASA Glenn’s figure for larger airliners, converted to kilometres by us.
        </Photo>
      </Section>

      <Section n={4} title="How far is a light-second?">
        <p style={paragraph}>
          Light travels about {fmt(Math.round(C_KM_PER_SECOND / 1000) * 1000)} km every second, so that distance is one light-second. NASA Glenn says the Moon is about 1.3
          light-seconds away, and NASA gives its distance as {fmt(MOON_DISTANCE_KM)} km. At half the speed of light, the Moon would be only {moonTravelSeconds(0.5 * C_KM_PER_SECOND).toFixed(2)} seconds
          away. (That last number is this page’s arithmetic: {fmt(MOON_DISTANCE_KM)} ÷ {fmt(Math.round(0.5 * C_KM_PER_SECOND))}.)
        </p>
        <Deeper items={[L.lightDay, L.glennMoon]} />
      </Section>

      <p style={{ ...small, marginTop: '1.5rem', marginBottom: 0 }}>
        <strong>About the sources.</strong> The quotations above were read on 6 December 2026 through a tool that summarises each page, so the wording is close to the pages’ own, not
        guaranteed word for word. The “everyday speeds” slider and its sentences, the Moon-at-half-the-speed-of-light sum and the descriptions of what the photographs show are our own
        words and do not come from a page. No plain official page defining a light-second was found.
      </p>
    </div>
  )
}
