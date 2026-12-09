import { useState } from 'react'
import type { ReactNode } from 'react'
import { DAYS_PER_YEAR, lunarGuidePlaces, LUNAR_TIMELINE, NIST_2024, predictionGainMicroseconds } from '../physics/lunarClocks'
import type { GuidePlace } from '../physics/lunarClocks'
import { ExternalLink } from './TidalEffectExperiment'

// Cosmic Horizons, Experiment 10: "The lunar-clocks field guide", shown after the tutor's explanation so it gives away nothing before the learner has guessed
// (CLAUDE.md §12). Draft wording: docs/audit/cosmic-horizons/10-reaudit-draft-wording.md, section D (owner's "all defaults", 2026-12-09). Links were read on
// 2026-12-09 by helpers through a summarising tool (not word for word). The numbers come from the physics module (CLAUDE.md §9). Our own wording, not from a
// source: the quiz's readings and the "how sure" explanation. Pattern copied from Cosmic Horizons 9.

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

function Label({ kind }: { kind: 'page-numbers' | 'quiz' | 'summary' | 'sketch' }) {
  const text =
    kind === 'page-numbers'
      ? 'Real figures from this page’s own formulas'
      : kind === 'quiz'
        ? 'Statements people make, checked against the sources'
        : kind === 'summary'
          ? 'What the sources say, in our words'
          : 'A list made for this page, not data'
  const color = kind === 'page-numbers' ? '#7c3aed' : kind === 'quiz' ? '#b45309' : kind === 'summary' ? '#0369a1' : '#64748b'
  return (
    <span style={{ display: 'inline-block', marginBottom: '0.5rem', padding: '0.1rem 0.5rem', fontSize: '0.75rem', fontWeight: 'bold', color: '#fff', backgroundColor: color, borderRadius: '4px' }}>
      {text}
    </span>
  )
}

// ---- the links (pages read on 2026-12-09 through a summarising tool; the NASA lunar-time page and the two papers were also read as whole text) ----
interface LinkData {
  href: string
  label: string
  what: string
}
export const LUNAR_LINKS: Record<string, LinkData> = {
  nasaTime: { href: 'https://www.nasa.gov/communicating-with-missions/lunar-time/', label: 'NASA: A Time Standard for the Moon', what: 'what a lunar time scale (Coordinated Lunar Time) is and why the Moon may need one; updated 28 October 2026.' },
  esaTelling: { href: 'https://www.esa.int/Applications/Satellite_navigation/Telling_time_on_the_Moon', label: 'ESA: Telling time on the Moon', what: 'why an agreed time for the Moon is wanted (February 2023, so older than the others here).' },
  bipmUtc: { href: 'https://www.bipm.org/en/time-department/utc', label: 'BIPM: Coordinated Universal Time (UTC)', what: 'what UTC is and how laboratories around the world make it.' },
  nistUtc: { href: 'https://www.nist.gov/pml/time-and-frequency-division/time-realization/utcnist-time-scale/introduction-utcnist', label: 'NIST: Introduction to UTC(NIST)', what: 'how an ensemble of atomic clocks keeps the time scale (it does not say why the world follows UTC; read it with the BIPM page).' },
  orbits: { href: 'https://science.nasa.gov/earth/earth-observatory/catalog-of-earth-satellite-orbits', label: 'NASA Earth Observatory: Catalog of Earth satellite orbits', what: 'what a geostationary orbit and a GPS orbit are, and how high they are.' },
  lunanet: { href: 'https://www.nasa.gov/communicating-with-missions/lunanet/', label: 'NASA: LunaNet', what: 'the shared communication and navigation framework that NASA, ESA and JAXA are building for the Moon (it does not explain why timing needs clocks).' },
  moonlight: { href: 'https://www.esa.int/Applications/Connectivity_and_Secure_Communications/ESA_s_Moonlight_programme_Pioneering_the_path_for_lunar_exploration', label: 'ESA: the Moonlight programme', what: 'ESA’s plan for lunar communication and navigation satellites (October 2024; its schedule was not re-checked).' },
  nistEinstein: { href: 'https://www.nist.gov/atomic-clocks/a-powerful-tool-for-science/putting-einstein-test', label: 'NIST: Putting Einstein to the test', what: 'how GPS clocks gain and lose time from gravity and speed, in plain words.' },
  cnes: { href: 'https://cnes.fr/en/news/frances-world-beating-pharao-space-clock', label: 'CNES: the PHARAO space clock (23 October 2026)', what: 'where the ACES clocks stand: the next step is the final in-orbit checkout review, and no gravity result has been published.' },
  ostp: { href: 'https://bidenwhitehouse.archives.gov/ostp/news-updates/2024/04/02/white-house-office-of-science-and-technology-policy-releases-celestial-time-standardization-policy', label: 'White House OSTP, 2 April 2024 (archived)', what: 'the request that NASA deliver a strategy for a Coordinated Lunar Time by 31 December 2026.' },
  nist: { href: 'https://www.nist.gov/news-events/news/2024/08/what-time-it-moon', label: 'NIST: What time is it on the Moon?', what: 'the laboratory’s own plain account of the 2024 study.' },
  bipm: { href: 'https://www.bipm.org/en/cgpm-2026', label: 'BIPM: the 28th CGPM (2026)', what: 'the seven resolutions of October 2026, including Resolution 6 on a lunar reference time scale.' },
  aces: { href: 'https://www.esa.int/Science_Exploration/Human_and_Robotic_Exploration/ACES_Atomic_Clock_Ensemble_in_Space', label: 'ESA: ACES, Atomic Clock Ensemble in Space', what: 'the clocks on the Space Station and what they are built to test (August 2025).' },
}

function GuideLinks({ ids }: { ids: string[] }) {
  return (
    <div style={{ marginTop: '0.75rem', fontSize: '0.875rem' }}>
      <strong>Want to know more?</strong>
      <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.25rem' }}>
        {ids.map((id) => (
          <li key={id}>
            <ExternalLink href={LUNAR_LINKS[id].href}>{LUNAR_LINKS[id].label}</ExternalLink>: {LUNAR_LINKS[id].what}
          </li>
        ))}
      </ul>
    </div>
  )
}

// ---- 1. Myth, fact or still a mystery? ----
const QUIZ: Array<{ q: string; verdict: string; answer: ReactNode }> = [
  {
    q: '“A second is a second everywhere.”',
    verdict: 'No',
    answer: (
      <>
        How fast a clock ticks depends on where it sits and how it moves. On this page’s numbers a clock on the Moon’s surface gains {predictionGainMicroseconds().toFixed(2)} microseconds a day on one on the Earth’s
        equator (NIST’s calculation gives {NIST_2024.gainMicrosecondsPerDay}). Neither clock is wrong: they are in different places.
      </>
    ),
  },
  {
    q: '“A clock on the Moon has already been compared with one on the Earth.”',
    verdict: 'No, as far as the sources we read say',
    answer: (
      <>
        The Moon’s rate is a calculation that rests on relativity tested on the Earth, in orbit and across small heights. NASA’s lunar-time page (28 October 2026) says it <em>will</em> deploy atomic clocks at the Moon,
        and we found no report of a clock there being compared with one on the Earth. ACES, the pair of clocks on the Space Station, had published no result as of CNES’s page of 23 October 2026. We did not find
        anything newer, but absence from our search is not proof.
      </>
    ),
  },
  {
    q: '“The 56 and the 58.7 microseconds a day disagree.”',
    verdict: 'No',
    answer: (
      <>
        They answer two different questions. 58.7 is how much faster a clock would tick out in space at the Moon’s distance, where the Moon’s own gravity does not slow it, than a clock on the Earth. A clock sitting
        on the Moon is slowed by the Moon’s own gravity, which takes off about 2.7 microseconds a day, so its gain is smaller: about 56.
      </>
    ),
  },
]

function MythQuiz() {
  const [open, setOpen] = useState<boolean[]>(QUIZ.map(() => false))
  return (
    <div>
      {QUIZ.map((item, i) => (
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

// ---- 2. Which clock would you pick? ----
function gainText(p: GuidePlace) {
  if (p.id === 'earthEquator') return '0 (the clock the others are compared with)'
  const g = p.gainMicrosecondsPerDay
  return `${g > 0 ? '+' : '−'}${Math.abs(g).toFixed(2)} microseconds a day (${g > 0 ? 'ticks faster' : 'ticks slower'})`
}
function yearGapText(p: GuidePlace) {
  if (p.id === 'earthEquator') return '0'
  const s = Math.abs(p.gapAfterOneYearSeconds)
  return s >= 1e-3 ? `${(s * 1e3).toFixed(1)} milliseconds` : `${(s * 1e6).toFixed(1)} microseconds`
}

function PlacePicker() {
  const places = lunarGuidePlaces()
  const [index, setIndex] = useState(1)
  const p = places[index]
  const cell = { padding: '0.35rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const }
  return (
    <div>
      <p style={paragraph}>
        Pick a place for a clock. The table says how much it gains or loses on a clock on the Earth’s equator, from the same formulas as the pictures above. A year here is {DAYS_PER_YEAR} days. These are
        calculations, not measurements.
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
          <tr><th style={cell}>The gap after one year</th><td style={cell}>{yearGapText(p)}</td></tr>
        </tbody>
      </table>
      {p.id === 'moonDistanceSpace' && (
        <p style={{ fontSize: '0.8125rem', margin: '0.5rem 0 0', color: 'var(--text-muted)' }}>
          This is the 58.7 that some sources quote. Ashby and Patla give 58.721 for such a clock. It is the Moon’s surface clock with the Moon’s own gravity taken away.
        </p>
      )}
    </div>
  )
}

// ---- 3. The timeline ----
function Timeline() {
  return (
    <ol style={{ listStyle: 'none', margin: '0.5rem 0', padding: '0 0 0 1rem', borderLeft: `3px solid ${GUIDE}` }}>
      {LUNAR_TIMELINE.map((e) => (
        <li key={e.date} style={{ margin: '0 0 0.6rem', fontSize: '0.875rem' }}>
          <strong style={{ color: e.status === 'happened' ? GUIDE : '#b45309' }}>{e.date}.</strong> {e.status === 'not yet' && <em>(Not yet.) </em>}
          {e.what} <span style={{ color: 'var(--text-muted)' }}>({e.source})</span>
        </li>
      ))}
    </ol>
  )
}

export function LunarClocksFieldGuide() {
  return (
    <div id="lunar-clocks-field-guide" style={{ marginTop: '3rem' }}>
      <div style={{ paddingTop: '1.5rem', borderTop: `6px solid ${GUIDE}` }}>
        <h3 style={{ margin: '0 0 0.5rem', color: GUIDE }}>The lunar-clocks field guide</h3>
        <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
          You have seen how gravity and motion change a clock’s rate, and how a clock on the Moon compares with one on the Earth. Now meet the story around it. Everything here is as of December 2026, and this field
          is still moving. A label at the top of each section says what it holds: <strong>real figures from this page’s own formulas</strong>; <strong>statements people make</strong>; <strong>a list made for this
          page</strong>; or <strong>what the sources say, in our words</strong>. Every link opens in a new tab and was read on 9 December 2026 through a summarising tool, not word for word.
        </p>
      </div>

      <Section n={1} title="Myth, fact or still a mystery?">
        <Label kind="quiz" />
        <p style={paragraph}>Three things people say about this question. Think first, then press the button.</p>
        <MythQuiz />
        <GuideLinks ids={['nist', 'nasaTime', 'cnes']} />
      </Section>

      <Section n={2} title="Which clock would you pick?">
        <Label kind="page-numbers" />
        <PlacePicker />
        <GuideLinks ids={['nistEinstein', 'orbits', 'nasaTime']} />
      </Section>

      <Section n={3} title="What has happened, and what has not">
        <Label kind="sketch" />
        <p style={paragraph}>The decisions, calculations and flights, oldest first and not to scale. Each line names the page it comes from. The two lines marked “Not yet” are things that have not happened, as far as we found.</p>
        <Timeline />
        <GuideLinks ids={['ostp', 'nist', 'aces', 'bipm', 'cnes']} />
      </Section>

      <Section n={4} title="How sure are we?">
        <Label kind="summary" />
        <p style={paragraph}>
          <strong>Calculation, not measurement.</strong> The Moon’s rate is worked out from relativity, which has been tested with clocks on the Earth, in orbit and across small heights. It has not been checked by a
          clock on the Moon. A clock there is what would settle it.
        </p>
        <p style={paragraph}>
          <strong>Why 55.97 and 56.02 differ.</strong> This page uses the Moon at its average distance and speed. NIST’s calculation follows the Moon’s real orbit with a full table of the planets’ positions. The two agree
          to within a tenth of a percent.
        </p>
        <p style={paragraph}>
          <strong>A preprint is not yet a result.</strong> The “Lunar Time” study (November 2025) is a preprint: it has been posted for other scientists to check, and we found no sign that a journal has published it.
        </p>
        <GuideLinks ids={['nist', 'nasaTime', 'aces']} />
      </Section>

      <Section n={5} title="What the bodies say">
        <Label kind="summary" />
        <p style={paragraph}>
          <strong>The BIPM’s general conference</strong> (October 2026, Resolution 6) supports an international lunar reference time scale tied to UTC and gives no rate difference. <strong>NASA</strong> says it is working with
          other agencies on a Coordinated Lunar Time, built from an ensemble of atomic clocks at the Moon and convertible to UTC. <strong>NIST</strong> published the calculation of about 56 microseconds a day. <strong>The
          International Astronomical Union</strong> defined Lunar Coordinate Time (TCL) in 2024 (as NASA’s page reports; we could not read the IAU’s own pages).
        </p>
        <p style={{ fontSize: '0.8125rem', margin: '0 0 0.5rem' }}>
          <strong>About these sources.</strong> These are our summaries of pages read through a summarising tool on 9 December 2026, not word for word, except that NASA’s lunar-time page and the two papers behind the
          58.7 note were also read as whole text.
        </p>
        <GuideLinks ids={['bipm', 'nasaTime', 'esaTelling', 'bipmUtc', 'nistUtc', 'lunanet', 'moonlight']} />
      </Section>

      <Section n={6} title="What this guide does not tell you">
        <p style={paragraph}>
          Which lunar time scale will be chosen; when a clock will be on the Moon; any result after December 2026; or anything that analyses a clock’s own data. It was written as of December 2026.
        </p>
      </Section>
    </div>
  )
}
