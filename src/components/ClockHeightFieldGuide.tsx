import { useState } from 'react'
import type { ReactNode } from 'react'
import { AGE_OF_UNIVERSE_YEARS, CLOCK_TIMELINE, clockDriftRows, JILA_2022, PREDICTION_HEIGHT_M, rateDifference, SECONDS_PER_YEAR } from '../physics/clockHeight'
import { ExternalLink } from './TidalEffectExperiment'

// Cosmic Horizons, Experiment 9: "The optical-clock field guide", shown after the tutor's explanation so it gives away nothing before the learner has guessed
// (CLAUDE.md §12). Draft wording: docs/audit/cosmic-horizons/09-reaudit-draft-wording.md, section E (owner's "all defaults", 2026-12-09). Links were read on
// 2026-12-09 by a helper through a summarising tool (not word for word). The numbers come from the physics module (CLAUDE.md §9). Our own wording, not from a
// source: the quiz's readings and the "how sure" explanation. Pattern copied from Cosmic Horizons 6 to 8.

const GUIDE = '#7c3aed'
const TEAL = '#2dd4bf'
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const sup = (n: number) => String(n).replace('-', '⁻').replace(/\d/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)])
const tenTo = (x: number) => {
  const [m, e] = x.toExponential(1).split('e')
  return `${m.replace(/\.0$/, '')} × 10${sup(Number(e))}`
}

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

function Label({ kind }: { kind: 'measured' | 'page-numbers' | 'quiz' | 'summary' | 'sketch' }) {
  const text =
    kind === 'measured'
      ? 'Real measurements, as published'
      : kind === 'page-numbers'
        ? 'Real figures from this page’s own formulas'
        : kind === 'quiz'
          ? 'Statements people make, checked against the sources'
          : kind === 'summary'
            ? 'What the sources say, in our words'
            : 'A list made for this page, not data'
  const color = kind === 'measured' ? '#0f766e' : kind === 'page-numbers' ? '#7c3aed' : kind === 'quiz' ? '#b45309' : kind === 'summary' ? '#0369a1' : '#64748b'
  return (
    <span style={{ display: 'inline-block', marginBottom: '0.5rem', padding: '0.1rem 0.5rem', fontSize: '0.75rem', fontWeight: 'bold', color: '#fff', backgroundColor: color, borderRadius: '4px' }}>
      {text}
    </span>
  )
}

// ---- the links (read on 2026-12-09 through a summarising tool) ----
interface GuideLinkData {
  href: string
  label: string
  what: string
}
export const GUIDE_LINKS: Record<string, GuideLinkData> = {
  nistClocks: { href: 'https://www.nist.gov/atomic-clocks/how-atomic-clocks-work/optical-clocks-future-time', label: 'NIST: Optical clocks, the future of time', what: 'how an optical lattice clock works, in plain words.' },
  nistLattice: { href: 'https://www.nist.gov/optical-physics-and-communications/optical-lattices', label: 'NIST: Optical lattices, webs of light', what: 'what an optical lattice is, and how it is used in clocks.' },
  ptb: { href: 'https://www.ptb.de/cms/en/ptb/fachabteilungen/abt4/fb-43/ag-432.html', label: 'PTB: Optical lattice clocks', what: 'strontium atoms in a lattice, and a transportable clock for measuring heights.' },
  npl: { href: 'https://www.npl.co.uk/research/time-frequency/optical-atomic-clocks', label: 'NPL: Optical atomic clocks', what: 'trapped-ion and lattice clocks, and the international comparisons by fibre and satellite.' },
  nist2010: { href: 'https://www.nist.gov/node/406641', label: 'NIST, 28 September 2010: your head is older than your feet', what: 'two clocks a foot apart in height, in plain words.' },
  euramet: { href: 'https://euramet.org/publications-media-centre/news/news/optical-atomic-clock-used-to-measure-gravitation-for-the-first-time', label: 'Euramet, 16 October 2018', what: 'a transportable optical clock compared across about 1,000 metres of height.' },
  riken: { href: 'https://www.riken.jp/en/news_pubs/research_news/pr/2020/20200407_2', label: 'RIKEN, 9 April 2020', what: 'the Tokyo Skytree test, 450 metres.' },
  jila: { href: 'https://www.nist.gov/node/1693351', label: 'NIST and JILA, 16 February 2022', what: 'the laboratories’ own plain-language account of the millimetre-scale test.' },
  resolution: { href: 'https://www.bipm.org/en/cgpm-2026/resolution-4', label: 'BIPM: Resolution 4 of the 28th CGPM (2026)', what: 'what the general conference decided about the future definition of the second.' },
  faq: { href: 'https://www.bipm.org/faq-redefinition-second', label: 'BIPM: Questions and answers on the redefinition of the second', what: 'why the second may be redefined, the options and the timeline (last updated 13 October 2026).' },
  latitude: { href: 'https://arxiv.org/abs/2611.27588', label: 'arXiv:2611.27588: Nosske and colleagues (a preprint, November 2026)', what: 'a redshift test between optical clocks at different latitudes. A preprint; we read only the abstract summary.' },
  comparison: { href: 'https://arxiv.org/abs/2505.06763', label: 'arXiv:2505.06763: ten optical clocks compared (Optica, 2025)', what: 'ten clocks in six countries, linked by fibre and satellite. Written for scientists.' },
}

function GuideLinks({ ids }: { ids: string[] }) {
  return (
    <div style={{ marginTop: '0.75rem', fontSize: '0.875rem' }}>
      <strong>Want to know more?</strong>
      <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.25rem' }}>
        {ids.map((id) => (
          <li key={id}>
            <ExternalLink href={GUIDE_LINKS[id].href}>{GUIDE_LINKS[id].label}</ExternalLink>: {GUIDE_LINKS[id].what}
          </li>
        ))}
      </ul>
    </div>
  )
}

// ---- 1. Myth, fact or still a mystery? ----
const QUIZ: Array<{ q: string; verdict: string; answer: ReactNode }> = [
  {
    q: '“Clocks tick at the same rate wherever they are.”',
    verdict: 'No',
    answer: (
      <>
        A clock higher up ticks faster, by the fraction g × h ÷ c². On this page&rsquo;s numbers, one metre of height makes a difference of about {tenTo(rateDifference(PREDICTION_HEIGHT_M))}. That is tiny, but the best
        clocks can now see it.
      </>
    ),
  },
  {
    q: '“The effect is too small to ever matter.”',
    verdict: 'No',
    answer: (
      <>
        It already matters for GPS satellites, whose clocks are 20,000 kilometres up, and laboratory clocks have resolved it across about a millimetre, at a precision of {tenTo(JILA_2022.precision)}.
      </>
    ),
  },
  {
    q: '“The second has already been redefined with optical clocks.”',
    verdict: 'No',
    answer: (
      <>
        Not yet. At its meeting of 13 to 15 October 2026 the BIPM&rsquo;s general conference did not adopt a new definition. Its Resolution 4 asks for a proposal for 2030, and notes that there is no consensus yet on
        which atom to use.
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

// ---- 2. How long until a clock is wrong by a second? ----
function DriftPicker() {
  const rows = clockDriftRows()
  const [index, setIndex] = useState(2)
  const r = rows[index]
  const cell = { padding: '0.35rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const }
  const years = r.years >= 1e9 ? `${(r.years / 1e9).toFixed(r.years >= 1e11 ? 0 : 1)} billion years` : `${Math.round(r.years / 1e6)} million years`
  const times = r.timesAgeOfUniverse < 1 ? `${r.timesAgeOfUniverse.toFixed(3)} of the age of the universe` : `${r.timesAgeOfUniverse.toFixed(r.timesAgeOfUniverse >= 100 ? 0 : 1)} times the age of the universe`
  return (
    <div>
      <p style={paragraph}>
        Pick a clock. The table says how long it would take to be wrong by one second, if it were wrong by that fraction all the time. A year here is {SECONDS_PER_YEAR.toLocaleString('en-US')} seconds, and the age of
        the universe is {(AGE_OF_UNIVERSE_YEARS / 1e9).toFixed(1)} billion years.
      </p>
      <div>
        {rows.map((row, i) => (
          <button
            key={row.precision}
            type="button"
            className={`toggle-button${i === index ? ' is-selected' : ''}`}
            onClick={() => setIndex(i)}
            style={{ marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.4rem 0.9rem', fontSize: '0.875rem' }}
          >
            {tenTo(row.precision)}
          </button>
        ))}
      </div>
      <p style={{ ...paragraph, fontSize: '0.875rem' }}>
        <strong>{r.label.charAt(0).toUpperCase() + r.label.slice(1)}.</strong>
      </p>
      <table style={{ borderCollapse: 'collapse', fontSize: '0.875rem', width: '100%' }}>
        <tbody>
          <tr><th style={cell}>Wrong by one second after</th><td style={cell}>{years}</td></tr>
          <tr><th style={cell}>That is</th><td style={cell}>{times}</td></tr>
        </tbody>
      </table>
      <p style={{ fontSize: '0.8125rem', margin: '0.5rem 0 0', color: 'var(--text-muted)' }}>
        This is only a way to picture a tiny fraction: no real clock has run for that long. The last row is a precision (how finely two clocks were compared), and the fraction by which a clock is{' '}
        <em>accurate</em> is a different thing (see “Accuracy and precision” in “Words and formulas”).
      </p>
    </div>
  )
}

// ---- 3. The timeline ----
function Timeline() {
  return (
    <ol style={{ listStyle: 'none', margin: '0.5rem 0', padding: '0 0 0 1rem', borderLeft: `3px solid ${GUIDE}` }}>
      {CLOCK_TIMELINE.map((e) => (
        <li key={`${e.year}-${e.month}`} style={{ margin: '0 0 0.6rem', fontSize: '0.875rem' }}>
          <strong style={{ color: GUIDE }}>{e.label}.</strong> {e.what} <span style={{ color: 'var(--text-muted)' }}>({e.source})</span>
        </li>
      ))}
    </ol>
  )
}

export function ClockHeightFieldGuide() {
  return (
    <div id="clock-height-field-guide" style={{ marginTop: '3rem' }}>
      <div style={{ paddingTop: '1.5rem', borderTop: `6px solid ${GUIDE}` }}>
        <h3 style={{ margin: '0 0 0.5rem', color: GUIDE }}>The optical-clock field guide</h3>
        <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
          You have seen how a higher clock ticks faster, how a tiny fraction adds up, and how a clock&rsquo;s precision sets the smallest height it can notice. Now meet the story around it. Everything here is as of
          December 2026, and this field is still moving. A label at the top of each section says what it holds: <strong>real measurements, as published</strong>; <strong>real figures from this page&rsquo;s own
          formulas</strong>; <strong>statements people make</strong>; <strong>what the sources say, in our words</strong>; or <strong>a list made for this page</strong>. Every link opens in a new tab and was read on 9
          December 2026 through a summarising tool, not word for word.
        </p>
      </div>

      <Section n={1} title="Myth, fact or still a mystery?">
        <Label kind="quiz" />
        <p style={paragraph}>Three things people say about this question. Think first, then press the button.</p>
        <MythQuiz />
        <GuideLinks ids={['nist2010', 'jila', 'resolution']} />
      </Section>

      <Section n={2} title="How long until a clock is wrong by a second?">
        <Label kind="page-numbers" />
        <DriftPicker />
        <GuideLinks ids={['nistClocks', 'nistLattice']} />
      </Section>

      <Section n={3} title="Who measured what, and when">
        <Label kind="sketch" />
        <p style={paragraph}>The tests and decisions, oldest first and not to scale. Each line names the page it comes from. The last line is a plan, not a result.</p>
        <Timeline />
        <GuideLinks ids={['nist2010', 'euramet', 'riken', 'jila', 'comparison', 'resolution', 'latitude']} />
      </Section>

      <Section n={4} title="How sure are we?">
        <Label kind="summary" />
        <p style={paragraph}>
          <strong>Accuracy and precision.</strong> A clock can be compared very finely with another clock (precision) and still not be exactly right about the length of the second (accuracy). The BIPM says optical
          clocks are now up to 100 times more accurate than caesium clocks, which is why they are candidates for a new definition.
        </p>
        <p style={paragraph}>
          <strong>Clocks that disagree.</strong> Resolution 4 says that inconsistencies in some frequency measurements must be resolved before 2030. Two 2026 papers that we read only as abstracts report ratios between
          clocks that differ from earlier measurements. So the best clocks agree with themselves very well, but not yet with each other everywhere.
        </p>
        <p style={paragraph}>
          <strong>A preprint is not yet a result.</strong> The test between clocks at different latitudes (November 2026) is a preprint: it has been posted for other scientists to check, and we found no sign that a
          journal has confirmed it.
        </p>
        <GuideLinks ids={['resolution', 'faq', 'latitude']} />
      </Section>

      <Section n={5} title="What the bodies say">
        <Label kind="summary" />
        <p style={paragraph}>
          <strong>The BIPM</strong> (the body that looks after the units) says that optical clocks are up to 100 times more accurate than caesium, that its members have not agreed which atom to use, and that a proposal is
          wanted for 2030. <strong>NIST</strong> lists, on its page, conditions for a new definition, including that the clocks be checked by at least three institutes.
        </p>
        <p style={paragraph}>
          <strong>The laboratories</strong> (JILA, RIKEN, PTB and others) report what they measured over a millimetre, 450 metres and about 1,000 metres, and NIST and PTB say that such clocks could help to measure the shape of the
          Earth and its gravity.
        </p>
        <p style={{ fontSize: '0.8125rem', margin: '0 0 0.5rem' }}>
          <strong>About these sources.</strong> These are our summaries of pages read through a summarising tool on 9 December 2026, not word for word. NIST&rsquo;s page says that the 2022 conference &ldquo;voted to
          redefine&rdquo; the second; the BIPM&rsquo;s own Resolution 4 says less than that, so we follow the BIPM.
        </p>
        <GuideLinks ids={['faq', 'resolution', 'ptb', 'npl']} />
      </Section>

      <Section n={6} title="What this guide does not tell you">
        <p style={paragraph}>
          Whether the second will be redefined, or when; any result after December 2026; whether a clock has been launched into space (we did not check); or anything that analyses a laboratory&rsquo;s own data. It was
          written as of December 2026.
        </p>
      </Section>
    </div>
  )
}
