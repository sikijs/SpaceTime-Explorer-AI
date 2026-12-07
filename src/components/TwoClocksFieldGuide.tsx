import { useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { CLOCK_COMPARISON_FACTS, nanosecondsToLightFeet, twoWatchesGap } from '../physics/twoClockExperiment'
import { QUARTZ_HZ } from '../physics/clockExperiment'
import { ExternalLink } from './TidalEffectExperiment'

// Relativity of Time and Motion, Experiment 2, added detail, interface part B: "Going further" (links) and the field guide, shown after
// the tutor's explanation. Wording approved by the owner on 2026-12-06 ("all defaults"): docs/audit/relativity-of-time-and-motion/
// 02-enrichment-draft-wording.md, sections 4 and 8. Sources fetched on 2026-12-06 through a summarising fetch tool, so quotations are
// near-verbatim: BIPM "UTC" and "Circular T"; NIST "How Do We Know What Time It Is?", "Introduction to UTC(NIST)" and "How UTC(NIST) Works";
// NIST blogs "Auld Lang 'Time'" and "Keeping Time at NIST".
// Our own wording, not from a read page: the two-watches slider and its sentences, "real watches are never exactly alike", the feet-of-light
// arithmetic, and the description of the Schriever photograph (what is visible in it).
// Not read: every US Naval Observatory page (HTTP 403), so the Schriever room is described only as Wikimedia Commons describes it.
// Every number comes from the physics module (CLAUDE.md §9). Nothing here is white (white is the learner's guess, §14).
// A fifth stop on the NASA Glenn "relative velocity" pages was left out, as the owner's defaults decided (they define a reference point,
// not a frame).

const BASE = import.meta.env.BASE_URL
const paragraph: CSSProperties = { marginTop: 0, marginBottom: '0.5rem' }
const small: CSSProperties = { fontSize: '0.8125rem', marginTop: '0.25rem', marginBottom: '0.5rem' }
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }
const f = CLOCK_COMPARISON_FACTS

const L = {
  howKnow: <ExternalLink href="https://www.nist.gov/atomic-clocks/how-do-we-know-what-time-it">NIST: “How Do We Know What Time It Is?”</ExternalLink>,
  utc: <ExternalLink href="https://www.bipm.org/en/time-department/utc">BIPM: “Coordinated Universal Time (UTC)”</ExternalLink>,
  circularT: <ExternalLink href="https://www.bipm.org/time-ftp/circular-t">BIPM: “Circular T”</ExternalLink>,
  utcNist: <ExternalLink href="https://www.nist.gov/pml/time-and-frequency-division/time-realization/utcnist-time-scale/introduction-utcnist">NIST: “Introduction to UTC(NIST)”</ExternalLink>,
  howUtcNist: <ExternalLink href="https://www.nist.gov/pml/time-and-frequency-division/time-realization/utcnist-time-scale/how-utcnist-works">NIST: “How UTC(NIST) Works”</ExternalLink>,
  nanoBlog: <ExternalLink href="https://www.nist.gov/blogs/taking-measure/auld-lang-time-one-countrys-timekeepers-makes-sure-we-ring-new-year-just-right">NIST blog: “Auld Lang ‘Time’…”</ExternalLink>,
  keepingTime: <ExternalLink href="https://www.nist.gov/blogs/taking-measure/keeping-time-nist">NIST blog: “Keeping Time at NIST” (23 June 2020)</ExternalLink>,
}

// "Going further": the links after the explanation (draft wording section 4, items 6 and 7). Each opens in a new tab.
export function TwoClocksGoingFurther() {
  const items: { link: ReactNode; what: string }[] = [
    { link: L.howUtcNist, what: 'how the steadiest clocks in NIST’s group are given the most weight.' },
    { link: L.keepingTime, what: 'a short history of how NIST has kept time. A blog by NIST staff, so the voice of one author and not an official statement.' },
  ]
  return (
    <div style={{ marginTop: '1.5rem', fontSize: '0.875rem' }}>
      <p style={{ marginTop: 0, marginBottom: '0.25rem' }}>
        <strong>Going further.</strong> Plain pages from official sources, read on 6 December 2026. Each opens in a new tab. No plain official page that
        defines a “reference frame” was found, so the page explains the idea in its own words.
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

const signed = (x: number) => `${x >= 0 ? '+' : '−'}${Math.abs(x).toFixed(2)}`
const drift = (s: number) => (s === 0 ? 'neither gains nor loses' : s > 0 ? `gains ${s.toFixed(2)} seconds a day` : `loses ${Math.abs(s).toFixed(2)} seconds a day`)

// Stop 1's interactive element: two ordinary quartz watches. The learner's own settings; nothing here is a measurement of a real watch,
// and nothing here is about the two ideal clocks of the experiment.
export function TwoWatches() {
  const [errorA, setErrorA] = useState(0.1)
  const [errorB, setErrorB] = useState(0)
  const [days, setDays] = useState(7)
  const r = twoWatchesGap(errorA, errorB, days)
  return (
    <div style={{ padding: '0.75rem 1rem', border: '1px solid #cbd5e1', borderRadius: '8px', backgroundColor: '#ffffff' }}>
      <label style={{ display: 'block', fontSize: '0.8125rem', marginBottom: '0.5rem' }}>
        <strong>Watch A: how far its crystal is off, in Hz:</strong> {signed(errorA)} <span style={{ color: '#475569' }}>(plus is fast, minus is slow)</span>
        <input
          type="range"
          min={-1}
          max={1}
          step={0.05}
          value={errorA}
          onChange={(e) => setErrorA(Number(e.target.value))}
          style={{ display: 'block', width: '100%', maxWidth: 360 }}
          aria-label="Watch A: how far its crystal is off, in hertz"
        />
      </label>
      <label style={{ display: 'block', fontSize: '0.8125rem', marginBottom: '0.5rem' }}>
        <strong>Watch B: how far its crystal is off, in Hz:</strong> {signed(errorB)}
        <input
          type="range"
          min={-1}
          max={1}
          step={0.05}
          value={errorB}
          onChange={(e) => setErrorB(Number(e.target.value))}
          style={{ display: 'block', width: '100%', maxWidth: 360 }}
          aria-label="Watch B: how far its crystal is off, in hertz"
        />
      </label>
      <label style={{ display: 'block', fontSize: '0.8125rem' }}>
        <strong>Days:</strong> {days}
        <input
          type="range"
          min={1}
          max={30}
          step={1}
          value={days}
          onChange={(e) => setDays(Number(e.target.value))}
          style={{ display: 'block', width: '100%', maxWidth: 360 }}
          aria-label="Days"
        />
      </label>
      <p style={{ ...paragraph, marginTop: '0.75rem', fontSize: '0.875rem' }}>
        Both watches are set to the same time. Each still counts {QUARTZ_HZ.toLocaleString('en-US')} shakes per tick, so a crystal {Math.abs(errorA).toFixed(2)} Hz off
        changes its watch by {Math.abs(errorA).toFixed(2)} ÷ {QUARTZ_HZ.toLocaleString('en-US')} of a second every second. Watch A {drift(r.driftAPerDay)}. Watch B{' '}
        {drift(r.driftBPerDay)}. After <strong>{days} {days === 1 ? 'day' : 'days'}</strong> they are apart by{' '}
        <strong>{r.gapAfterDays.toFixed(2)} seconds</strong> ({r.gapPerDay.toFixed(2)} seconds a day).
      </p>
      <p style={{ ...small, marginBottom: 0 }}>
        These are your own numbers. They show how two ordinary watches drift apart. They say nothing about the two ideal clocks of the experiment.
      </p>
    </div>
  )
}

export function TwoClocksFieldGuide() {
  return (
    <div style={{ marginTop: '2rem', paddingTop: '1rem', borderTop: '2px solid #0066cc', fontSize: '0.875rem', color: '#333', lineHeight: 1.6 }}>
      <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.0625rem', color: '#0066cc' }}>The clock room: a field guide</h3>
      <p style={paragraph}>
        Optional. Four short stops on how real clocks in different places are kept in agreement, with the plain pages that tell the whole story. The two
        clocks of this chapter are ideal and stand still; the stops are about real ones.
      </p>

      <Section n={1} title="Two watches">
        <p style={paragraph}>
          Real watches are never exactly alike. Set two of them together, give each crystal a small error, and watch how far apart they drift. The error
          is how far a crystal runs from {QUARTZ_HZ.toLocaleString('en-US')} Hz, the figure you met in “One clock”.
        </p>
        <TwoWatches />
        <Deeper items={[L.howKnow]} />
      </Section>

      <Section n={2} title="Comparing the world’s clocks">
        <p style={paragraph}>
          Every month the BIPM publishes a report called Circular T. It gives the differences between UTC and each laboratory’s own time, “every five days,
          for about {f.laboratoriesBipm} institutes”, as BIPM puts it. The BIPM says UTC is “computed by the BIPM from clock and time-transfer data contributed by around{' '}
          {f.laboratoriesBipm} time laboratories worldwide and approximately {f.clocksInUtc} atomic clocks”. NIST’s page says “some {f.laboratoriesNist} other labs” send data from around{' '}
          {f.clocksInUtc} clocks, so the two pages differ a little on the number of laboratories. NIST and the US Naval Observatory have agreed to keep their time scales
          within {f.nistUsnoWithinNs} nanoseconds of each other and compare them regularly by satellite.
        </p>
        <figure style={{ margin: '0.75rem 0', padding: 0 }}>
          <img
            src={`${BASE}images/relativity-two-clocks/schriever-backup-clock-room.jpg`}
            alt="A close-up, at a slant, of two flat silver clock display units stacked one above the other in a rack with a blue back panel. Each has a row of red digits, a column of red lights labelled UTC, TAI, MJD, OMEGA, SID and GPS, and a keypad of sixteen buttons."
            width={1600}
            height={1064}
            loading="lazy"
            decoding="async"
            style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 560px)' }}
          />
          <figcaption style={captionStyle}>
            <strong>Two clock displays in one rack.</strong>{' '}
            <em>
              Credit: U.S. Space Force SBD1 photo by Airman 1st Class Justin Todd, 27 October 2023 (VIRIN 231027-F-JC347-1007), via{' '}
              <ExternalLink href="https://commons.wikimedia.org/wiki/File:Alternate_Master_Clock_at_Schriever_SFB_(8101930).jpg">Wikimedia Commons</ExternalLink>. A work of a US
              Space Force member, made as part of official duties, so in the public domain. A resized copy (1600 pixels wide), with no other change.
            </em>
            <br />
            Two displays stacked in a rack, each with a row of red digits and a column of lights labelled UTC, TAI, MJD, OMEGA, SID and GPS. At the moment of the photograph both
            show the same digits, 60244 300 15 47 27. We have not read a source that says what each group of digits means, so we do not explain them. Wikimedia Commons
            describes the room as the US Naval Observatory’s alternate master clock room at Schriever Space Force Base.
            <br />
            &bull; <strong>Why it is here:</strong> it is a real picture of clocks being kept in step in one room.
            <br />
            <strong>Where the real picture comes from.</strong> <em>Photographed</em> by the US Space Force. The description of the room is Wikimedia Commons’ wording;
            we could not read a Naval Observatory page to check it. Nothing was calculated or imagined by us.
          </figcaption>
        </figure>
        <Deeper items={[L.utc, L.circularT, L.howKnow]} />
      </Section>

      <Section n={3} title="One country’s time: a team of clocks">
        <p style={paragraph}>
          NIST’s time scale, UTC(NIST), is not one clock. NIST says it is kept with “an ‘ensemble’ of atomic clocks”: {f.ensembleClocksMin} to {f.ensembleClocksMax} clocks in its
          laboratories in Boulder, Colorado, combined in a weighted average in which the steadiest clocks count most. NIST says UTC(NIST) “typically differs from UTC by less
          than three billionths of a second ({f.utcNistWithinNs} ns)”. So one country’s time is already many clocks kept in agreement, and then it is compared with the rest of the world.
        </p>
        <Deeper items={[L.utcNist, L.howUtcNist]} />
      </Section>

      <Section n={4} title="How small is a nanosecond?">
        <p style={paragraph}>
          A nanosecond is one billionth of a second: {f.nanosecondsPerSecond.toLocaleString('en-US')} of them make one second. NIST’s own blog says light travels about one foot
          in a nanosecond. So {f.nistUsnoWithinNs} nanoseconds is about {nanosecondsToLightFeet(f.nistUsnoWithinNs)} feet of light’s travel, and {f.utcNistWithinNs} nanoseconds is about{' '}
          {nanosecondsToLightFeet(f.utcNistWithinNs)} feet. (The feet are this page’s arithmetic on NIST’s “about one foot”.) These are two different comparisons: the 20 is NIST against the
          Naval Observatory, the 3 is NIST against UTC.
        </p>
        <Deeper items={[L.nanoBlog]} />
      </Section>

      <p style={{ ...small, marginTop: '1.5rem', marginBottom: 0 }}>
        <strong>About the sources.</strong> The quotations above were read on 6 December 2026 through a tool that summarises each page, so the wording is close to the pages’
        own, not guaranteed word for word. The two-watches slider and its sentences, “real watches are never exactly alike”, the feet-of-light arithmetic and the description of what the
        photograph shows are our own words and do not come from a page. No plain official page defining a reference frame was found, and no US Naval Observatory page could be read.
      </p>
    </div>
  )
}
