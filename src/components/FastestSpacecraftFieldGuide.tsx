import { useState } from 'react'
import type { ReactNode } from 'react'
import { DAYS_PER_YEAR } from '../physics/lunarClocks'
import { ASTRONOMICAL_UNIT, closestApproachTerms, earthMatchDistance, earthTerms, farOrbitDistance, lagMillisecondsPerDay, orbitTerms } from '../physics/fastestSpacecraft'
import { FASTEST_TIMELINE, fastestLadder, timesTheMoon } from '../physics/fastestGuide'
import type { LadderPlace } from '../physics/fastestGuide'
import { ExternalLink } from './TidalEffectExperiment'

// Cosmic Horizons, Experiment 11: "The fastest-spacecraft field guide", shown after the tutor's explanation so it gives away nothing before the learner has
// guessed (CLAUDE.md §12). DRAFT wording for the owner's approval: docs/audit/cosmic-horizons/11-reaudit-field-guide-draft.md (2026-12-10). Links were read on
// 2026-12-10 by helpers through a summarising tool (not word for word), except the first part of NASA/JPL's NAIF "Time" document. The numbers come from the physics
// modules (CLAUDE.md §9). Our own wording, not from a source: the quiz's readings and the "how sure" section. Pattern copied from Cosmic Horizons 9 and 10.

const GUIDE = '#7c3aed'
const TEAL = '#2dd4bf'
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const

function Section({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section
      style={{ marginTop: '1.5rem', padding: '1rem 1.25rem', border: '1px solid var(--border-color, #ddd)', borderLeft: `6px solid ${GUIDE}`, borderRadius: '8px', fontSize: '0.9375rem' }}
    >
      <h4 style={{ margin: '0 0 0.75rem', color: GUIDE, fontSize: '1.125rem' }}>
        {n}. {title}
      </h4>
      {children}
    </section>
  )
}

function Label({ kind }: { kind: 'page-numbers' | 'quiz' | 'summary' | 'sketch' | 'ours' }) {
  const text =
    kind === 'page-numbers'
      ? 'Real figures from this page’s own formulas'
      : kind === 'quiz'
        ? 'Statements people make, checked against the sources'
        : kind === 'summary'
          ? 'What the sources say, in our words'
          : kind === 'ours'
            ? 'Our own explanation, not a source’s'
            : 'A list made for this page, not data'
  const color = kind === 'page-numbers' ? '#7c3aed' : kind === 'quiz' ? '#b45309' : kind === 'summary' ? '#0369a1' : kind === 'ours' ? '#be185d' : '#64748b'
  return (
    <span style={{ display: 'inline-block', marginBottom: '0.5rem', marginRight: '0.5rem', padding: '0.1rem 0.5rem', fontSize: '0.75rem', fontWeight: 'bold', color: '#fff', backgroundColor: color, borderRadius: '4px' }}>
      {text}
    </span>
  )
}

// ---- the links (pages read on 2026-12-10 through a summarising tool; the NAIF document's first part word for word) ----
interface LinkData {
  href: string
  label: string
  what: string
}
export const FASTEST_LINKS: Record<string, LinkData> = {
  mission: { href: 'https://science.nasa.gov/mission/parker-solar-probe/', label: 'NASA: Parker Solar Probe', what: 'the mission’s launch, its shield and its science (page last updated 19 March 2026; parts of its text are older: it still says 24 orbits and 3.9 million miles).' },
  corona: { href: 'https://www.nasa.gov/feature/goddard/2021/nasa-enters-the-solar-atmosphere-for-the-first-time-bringing-new-discoveries', label: 'NASA: NASA Enters the Solar Atmosphere for the First Time', what: 'the flight through the Sun’s upper atmosphere on 28 April 2021 and its announcement on 14 December 2021.' },
  june2025: { href: 'https://science.nasa.gov/blogs/parker-solar-probe/2025/06/23/parker-solar-probe-completes-24th-close-approach-to-sun/', label: 'NASA: Parker Solar Probe completes its 24th close approach', what: 'the last pass of the baseline plan, and the temperature the shield was expected to have faced.' },
  sept2026: { href: 'https://science.nasa.gov/blogs/parker-solar-probe/2026/09/10/after-latest-swing-past-sun-nasas-parker-solar-probe-checks-in/', label: 'NASA: after its latest swing past the Sun, Parker checks in', what: 'the 29th close approach and the extension into 2029.' },
  dec2026: { href: 'https://science.nasa.gov/blogs/parker-solar-probe/2026/12/09/nasas-parker-solar-probe-marks-30th-solar-encounter/', label: 'NASA: Parker Solar Probe marks its 30th solar encounter', what: 'the pass of 1 December 2026, within 3.8 million miles of the Sun’s surface.' },
  naif: { href: 'https://naif.jpl.nasa.gov/pub/naif/toolkit_docs/C/req/time.html', label: 'NASA/JPL NAIF: SPICE Time Subsystem', what: 'a technical document for mission teams on the time scales used in navigation. It is general, not about Parker, and written for specialists.' },
  nist: { href: 'https://www.nist.gov/news-events/news/2024/08/what-time-it-moon', label: 'NIST: What time is it on the Moon?', what: 'why clocks at different heights and speeds tick at different rates, and the 56 microseconds a day on the Moon.' },
  fox: { href: 'https://doi.org/10.1007/s11214-015-0211-6', label: 'Fox and others, “The Solar Probe Plus Mission” (2016)', what: 'the mission’s own paper, for scientists; the publisher’s page may ask for a subscription.' },
}

function GuideLinks({ ids }: { ids: string[] }) {
  return (
    <div style={{ marginTop: '0.75rem', fontSize: '0.875rem' }}>
      <strong>Want to know more?</strong>
      <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.25rem' }}>
        {ids.map((id) => (
          <li key={id}>
            <ExternalLink href={FASTEST_LINKS[id].href}>{FASTEST_LINKS[id].label}</ExternalLink>: {FASTEST_LINKS[id].what}
          </li>
        ))}
      </ul>
    </div>
  )
}

// ---- 1. Myth, fact or still a mystery? ----
function quiz(): Array<{ q: string; verdict: string; answer: ReactNode }> {
  const earth = earthTerms()
  const lagAt = (m: number) => lagMillisecondsPerDay(earth, orbitTerms(m * ASTRONOMICAL_UNIT))
  const far = lagMillisecondsPerDay(earth, orbitTerms(farOrbitDistance()))
  const closest = lagMillisecondsPerDay(earth, closestApproachTerms())
  return [
    {
      q: '“The closer a clock is to the Sun, the slower it ticks, always.”',
      verdict: 'Not always',
      answer: (
        <>
          Table 2 shows the probe’s clock behind the Earth’s from the closest point out to 0.40 AU ({closest.toFixed(1)}, {lagAt(0.1).toFixed(1)}, {lagAt(0.2).toFixed(1)} and {lagAt(0.4).toFixed(1)} milliseconds a day), level with it at
          about {(earthMatchDistance() / ASTRONOMICAL_UNIT).toFixed(2)} AU, and {Math.abs(far).toFixed(2)} milliseconds a day <em>ahead</em> of it at the far end. The Earth’s clock has its own speed and its own place in the Sun’s gravity, so
          what matters is how the two compare, and that changes round the orbit.
        </>
      ),
    },
    {
      q: '“Scientists have measured the probe’s clock falling 35 milliseconds a day behind.”',
      verdict: 'No, as far as the sources we read say',
      answer: (
        <>
          The {closest.toFixed(0)} milliseconds is a calculation from NASA’s distance and speed, with a formula that has been tested with clocks on the Earth and in orbit. NASA’s mission pages and blog posts that we read describe the
          distance, the speed, the shield and the science, and none reports the probe’s clock being compared with a clock on the Earth. Our searches on 10 December 2026 found no such report either, but a search that finds nothing does
          not prove there is none.
        </>
      ),
    },
    {
      q: '“The heat shield is hit by 2,500-degree heat on every pass.”',
      verdict: 'Not quite',
      answer: (
        <>
          NASA’s mission page says the shield “can withstand” temperatures reaching nearly 2,500 degrees Fahrenheit (1,377 Celsius): that is what it is built for. NASA’s post of 23 June 2025 says operators expected it to have faced
          1,600 to 1,700 degrees Fahrenheit (870 to 930 Celsius) at that pass’s closest approach. This is about the mission, not about clocks. It is here because NASA’s two pages give different figures and you may meet either.
        </>
      ),
    },
  ]
}

function MythQuiz() {
  const items = quiz()
  const [open, setOpen] = useState<boolean[]>(items.map(() => false))
  return (
    <div>
      {items.map((item, i) => (
        <div key={item.q} style={{ marginBottom: '0.75rem' }}>
          <p style={{ margin: '0 0 0.25rem', fontWeight: 'bold' }}>{item.q}</p>
          {!open[i] ? (
            <button
              type="button"
              className="toggle-button"
              onClick={() => setOpen((o) => o.map((v, j) => (j === i ? true : v)))}
              style={{ padding: '0.35rem 0.9rem', fontSize: '0.875rem' }}
            >
              Show the answer
            </button>
          ) : (
            <p style={{ margin: 0, padding: '0.5rem 0.75rem', borderLeft: `4px solid ${TEAL}`, backgroundColor: 'rgba(45, 212, 191, 0.08)' }}>
              <strong>{item.verdict}.</strong> {item.answer}
            </p>
          )}
        </div>
      ))}
    </div>
  )
}

// ---- 2. A ladder of clocks ----
function gainText(p: LadderPlace) {
  if (p.id === 'earthEquator') return '0 (the clock the others are compared with)'
  const g = p.gainMicrosecondsPerDay
  return `${g > 0 ? '+' : '−'}${Math.abs(g).toLocaleString('en-US', { maximumFractionDigits: Math.abs(g) < 1000 ? 2 : 0 })} microseconds a day (${g > 0 ? 'ticks faster' : 'ticks slower'})`
}
function yearGapText(p: LadderPlace) {
  if (p.id === 'earthEquator') return '0'
  const s = Math.abs(p.gapAfterOneYearSeconds)
  return s >= 1 ? `${s.toFixed(1)} seconds` : s >= 1e-3 ? `${(s * 1e3).toFixed(1)} milliseconds` : `${(s * 1e6).toFixed(1)} microseconds`
}

function Ladder() {
  const places = fastestLadder()
  const [index, setIndex] = useState(places.length - 1)
  const p = places[index]
  const cell = { padding: '0.35rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const }
  const isProbe = p.id.startsWith('probe')
  return (
    <div>
      <p style={paragraph}>
        How far apart are the clocks you have met? Pick a place. The table says how much a clock there gains (+) or loses (−) against a clock on the Earth’s equator, and what that adds up to over a year of {DAYS_PER_YEAR} days. A
        microsecond is a millionth of a second; 1,000 microseconds make one millisecond. These are calculations from this page’s formulas and Experiment 10’s, not measurements.
      </p>
      <div>
        {places.map((place, i) => (
          <button
            key={place.id}
            type="button"
            className={`toggle-button${i === index ? ' is-selected' : ''}`}
            onClick={() => setIndex(i)}
            style={{ marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.4rem 0.9rem', fontSize: '0.875rem' }}
          >
            {place.name}
          </button>
        ))}
      </div>
      <table style={{ borderCollapse: 'collapse', fontSize: '0.875rem', width: '100%' }}>
        <tbody>
          <tr><th style={cell}>Its gain on the Earth’s equator</th><td style={cell}>{gainText(p)}</td></tr>
          <tr><th style={cell}>The gap after one year, at that rate</th><td style={cell}>{yearGapText(p)}</td></tr>
          {p.id !== 'earthEquator' && <tr><th style={cell}>Compared with the Moon’s gain</th><td style={cell}>{p.id === 'moonSurface' ? 'that is the Moon’s gain' : `about ${timesTheMoon(p).toLocaleString('en-US', { maximumFractionDigits: 1 })} times as much`}</td></tr>}
        </tbody>
      </table>
      {isProbe && (
        <p style={{ fontSize: '0.8125rem', margin: '0.5rem 0 0', color: 'var(--text-muted)' }}>
          A year at the probe’s rate is only a rate times a time. The real probe’s rate changes all round its orbit and it spends only a short time near the Sun, so this is not what a real year would add up to.
        </p>
      )}
    </div>
  )
}

// ---- 3. The timeline ----
function Timeline() {
  return (
    <ol style={{ listStyle: 'none', margin: '0.5rem 0', padding: '0 0 0 1rem', borderLeft: `3px solid ${GUIDE}` }}>
      {FASTEST_TIMELINE.map((e) => (
        <li key={e.date + e.what} style={{ margin: '0 0 0.6rem', fontSize: '0.875rem' }}>
          <strong style={{ color: e.status === 'happened' ? GUIDE : '#b45309' }}>{e.date}.</strong> {e.status === 'not yet' && <em>(Not yet.) </em>}
          {e.what} <span style={{ color: 'var(--text-muted)' }}>({e.source})</span>
        </li>
      ))}
    </ol>
  )
}

export function FastestSpacecraftFieldGuide() {
  return (
    <div id="fastest-spacecraft-field-guide" style={{ marginTop: '3rem' }}>
      <div style={{ paddingTop: '1.5rem', borderTop: `6px solid ${GUIDE}` }}>
        <h3 style={{ margin: '0 0 0.5rem', color: GUIDE }}>The fastest-spacecraft field guide</h3>
        <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
          For when you want more. It opens after the tutor’s explanation, so nothing here gives away what you were asked to predict. Everything here is as of December 2026, and the mission is still flying. A label at the top
          of each section says what it holds: <strong>real figures from this page’s own formulas</strong>; <strong>statements people make</strong>; <strong>a list made for this page</strong>; <strong>what the sources say, in
          our words</strong>; or <strong>our own explanation</strong>. Every link opens in a new tab and was read on 10 December 2026 through a summarising tool, not word for word.
        </p>
      </div>

      <Section n={1} title="Myth, fact or still a mystery?">
        <Label kind="quiz" />
        <p style={paragraph}>Three things people say. Think first, then press the button.</p>
        <MythQuiz />
        <GuideLinks ids={['nist', 'mission', 'june2025']} />
      </Section>

      <Section n={2} title="A ladder of clocks">
        <Label kind="page-numbers" />
        <Ladder />
        <p style={{ ...paragraph, marginTop: '0.75rem' }}>
          <strong>What to notice.</strong> The Moon’s clock gains about fifty-six microseconds a day. The probe’s, at its closest point, loses about thirty-five thousand: roughly six hundred times as much, and in the other
          direction. That is the “opposite extreme” this experiment promised.
        </p>
        <GuideLinks ids={['nist']} />
      </Section>

      <Section n={3} title="What has happened, and what has not">
        <Label kind="sketch" />
        <p style={paragraph}>The launch, the flights and the records, oldest first and not to scale. Each line names the page it comes from. The two lines marked “Not yet” are things that have not happened, as far as we found.</p>
        <Timeline />
        <GuideLinks ids={['mission', 'corona', 'june2025', 'sept2026', 'dec2026']} />
      </Section>

      <Section n={4} title="How sure are we?">
        <Label kind="ours" />
        <p style={paragraph}>
          <strong>A calculation we trust, and one we have not seen measured.</strong> The rule that gives the 35 milliseconds (a clock is slowed by GM ÷ (r × c²) plus v² ÷ (2 × c²)) is the one that has been tested with clocks on the
          Earth and in orbit, the same rule used for the height and the Moon (Gravity Experiments 2 and 9, and Experiments 9 and 10 of this group). The two inputs, the closest height (6,167,590 km) and the speed
          (192.22 km/s), are the Guinness World Records entry’s and NASA’s. So the number is only as sure as that rule and those two figures. We have not found a published comparison of the probe’s own clock with a clock on the Earth.
        </p>
        <p style={paragraph}>
          <strong>Three weak links, said plainly.</strong>
        </p>
        <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem', lineHeight: 1.6 }}>
          <li>
            The points away from the closest one come from a plain oval with a period of about 88 days. The 88 days is the figure usually given and was not read from a NASA page, and the oval’s speed at the closest point (190.7
            km/s) is 0.8 percent below NASA’s 192.22.
          </li>
          <li>The Earth’s clock here is the Earth’s equator with the Sun’s gravity at 1 AU and the Earth’s speed round the Sun added. Another choice of reference clock would change the numbers a little.</li>
          <li>The page does not say how the probe’s own clock is kept or corrected.</li>
        </ul>
      </Section>

      <Section n={5} title="What the bodies say">
        <Label kind="summary" />
        <p style={paragraph}>
          <strong>NASA’s mission pages and blog posts</strong> give the mission’s facts, as in the timeline, the shield’s design limit and the temperature operators expected in June 2025. None of the pages we read says anything about the
          probe’s clock.
        </p>
        <p style={paragraph}>
          <strong>NASA and JPL’s “SPICE Time” document</strong> is general and not about Parker. In the part we read word for word, it says that a clock on the Earth and a clock at the centre of the solar system run at different rates at
          different times of the year “due to relativistic effects”, by about 0.0017 seconds at most, and that most spacecraft carry an onboard clock whose readings are related to Earth time through a table of coefficients. It says nothing, in the
          part we read, about relativity on a spacecraft’s own clock. It is the nearest official page we found for the idea that mission teams handle clocks carefully. It is not evidence about Parker’s clock.
        </p>
        <p style={paragraph}>
          <strong>NIST</strong> says clocks at different heights and speeds tick at different rates, and that on the Moon’s surface a clock gains about 56 microseconds a day on one on the Earth (Experiment 10).{' '}
          <strong>Fox and others (2016)</strong> is the mission’s own paper; this guide uses it for the plan only.
        </p>
        <GuideLinks ids={['naif', 'nist', 'fox']} />
      </Section>

      <Section n={6} title="What this guide does not tell you">
        <p style={paragraph}>
          Whether anyone has measured the probe’s clock; how the mission keeps and corrects its clock; what any later close approach will bring; or any result after December 2026. It was written as of December 2026.
        </p>
      </Section>
    </div>
  )
}
