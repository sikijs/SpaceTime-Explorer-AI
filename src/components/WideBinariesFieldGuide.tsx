import { useState } from 'react'
import type { ReactNode } from 'react'
import { guideCalculator, HIDDEN_TRIPLE_SHARES, PREDICTION_PAIR, WIDE_BINARY_TIMELINE } from '../physics/wideBinaries'
import { ExternalLink } from './TidalEffectExperiment'

// Cosmic Horizons, Experiment 7: "The wide-binary field guide", shown after the tutor's explanation so it gives away nothing before the learner has guessed
// (CLAUDE.md §12). Draft wording: docs/audit/cosmic-horizons/07-reaudit-draft-wording.md, section D (owner's "all defaults", 2026-12-09). Links were read on
// 2026-12-09 by a helper through a summarising tool (not word for word); the two university pages and the new papers are listed in the draft. The numbers come
// from the physics module (CLAUDE.md §9). Our own wording, not from a source: the quiz's readings and the "how sure" explanation. Pattern copied from Cosmic
// Horizons 6.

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

function Label({ kind }: { kind: 'measured' | 'page-numbers' | 'quiz' | 'summary' | 'sketch' }) {
  const text =
    kind === 'measured'
      ? 'Real measurements, as published'
      : kind === 'page-numbers'
        ? 'Real figures from this page’s own formulas'
        : kind === 'quiz'
          ? 'Statements people make, checked against the sources'
          : kind === 'summary'
            ? 'What the papers say, in our words'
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
  dr4: { href: 'https://www.cosmos.esa.int/web/gaia/dr4', label: 'ESA: Gaia Data Release 4', what: 'the release of 2 December 2026: what Gaia measured, over what period, and how many stars.' },
  dr3nss: { href: 'https://www.cosmos.esa.int/web/gaia/dr3-non-single-stars', label: 'ESA: Gaia DR3 non-single stars', what: 'the catalogue of more than 800,000 double and multiple stars, with drawings of binary orbits.' },
  banik: { href: 'https://arxiv.org/abs/2311.03436', label: 'Banik and colleagues, 2024 (arXiv:2311.03436)', what: 'the study of 8,611 wide binaries that prefers Newton’s law. Written for scientists.' },
  chae2026: { href: 'https://arxiv.org/abs/2601.21728', label: 'Chae and colleagues, 2026 (arXiv:2601.21728)', what: 'the 36 binaries with three-dimensional velocities (revised in November 2026). Written for scientists.' },
  cookson: { href: 'https://arxiv.org/abs/2602.24035', label: 'Cookson and colleagues, 2026 (arXiv:2602.24035)', what: 'a high-purity sample that reports no evidence for a boost. Written for scientists.' },
  saad: { href: 'https://arxiv.org/abs/2603.11015', label: 'Saad and Ting, 2026 (arXiv:2603.11015)', what: 'the same 36 binaries, orbits modelled forward; found no boost (revised September 2026). Written for scientists.' },
  chaeYoon: { href: 'https://arxiv.org/abs/2607.14450', label: 'Chae and Yoon, July 2026 (arXiv:2607.14450)', what: 'a reply: the boost survives quality checks and triple-star modelling. Written for scientists.' },
  shepherd: { href: 'https://arxiv.org/abs/2612.01848', label: 'Shepherd, Sutherland and Pittordis, December 2026 (arXiv:2612.01848)', what: 'how undetected triple stars can mimic a modified-gravity signal. Written for scientists.' },
  stAndrews: {
    href: 'https://pandamagazine.wp.st-andrews.ac.uk/the-death-of-mond/',
    label: 'University of St Andrews student magazine: “The death of MOND?” (February 2024)',
    what: 'a plain-words account written with Dr Banik, one of the authors on the Newton side. It gives that side’s view.',
  },
  sejong: {
    href: 'https://www.eurekalert.org/news-releases/1085227',
    label: 'Sejong University press release (May 2025)',
    what: 'a plain-words account from the other side, Chae’s group, of what wide binaries are and why they think gravity is stronger than Newton’s. It gives that side’s view.',
  },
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
    q: '“If the stars move faster than Newton says, it must be MOND.”',
    verdict: 'No',
    answer: (
      <>
        A speed-up in a wide pair has more than one possible cause. A hidden third star can make a “pair” move faster, and so can errors in distance, mass or viewing angle. That is why the
        teams argue: they are not only asking whether the stars are faster, but whether the speed-up is real.
      </>
    ),
  },
  {
    q: '“Dark matter and modified gravity are the same idea.”',
    verdict: 'No',
    answer: (
      <>
        Dark matter adds unseen material whose gravity we feel. Modified gravity leaves the matter alone and changes the law that says how hard it pulls. For a pair of stars, hardly any dark
        matter fits inside the pair, so a speed-up there would point to the law and not to hidden mass.
      </>
    ),
  },
  {
    q: '“A bigger sigma means the analysis is more correct.”',
    verdict: 'No',
    answer: (
      <>
        Sigma says how sure a result is <em>given the analysis&rsquo;s own assumptions</em>. One team reports 19 sigma for Newton and another about 10 sigma for a boost, and they point opposite
        ways. If an assumption is wrong, such as how many hidden triples there are, a large sigma can still be wrong.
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

// ---- 2. The calculator ----
const SEPARATION_CHOICES = [100, 1000, 10000, 30000]
function Calculator() {
  const [separation, setSeparation] = useState(PREDICTION_PAIR.separationAu)
  const r = guideCalculator(PREDICTION_PAIR.massSuns, separation)
  const cell = { padding: '0.35rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const }
  return (
    <div>
      <p style={paragraph}>Pick a separation for the page&rsquo;s 1.5-Sun pair.</p>
      <div>
        {SEPARATION_CHOICES.map((s) => (
          <button
            key={s}
            type="button"
            className={`toggle-button${s === separation ? ' is-selected' : ''}`}
            onClick={() => setSeparation(s)}
            style={{ marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.4rem 0.9rem', fontSize: '0.875rem' }}
          >
            {s.toLocaleString('en-US')} AU
          </button>
        ))}
      </div>
      <table style={{ borderCollapse: 'collapse', fontSize: '0.875rem', width: '100%' }}>
        <tbody>
          <tr><th style={cell}>Light takes to cross the gap</th><td style={cell}>{r.lightDays < 1 ? `${(r.lightDays * 24).toFixed(1)} hours` : `${r.lightDays.toFixed(1)} days`}</td></tr>
          <tr><th style={cell}>One lap takes</th><td style={cell}>{Math.round(r.periodYears).toLocaleString('en-US')} years</td></tr>
          <tr><th style={cell}>Each star moves at about</th><td style={cell}>{Math.round(r.speed).toLocaleString('en-US')} m/s (Newton&rsquo;s law)</td></tr>
          <tr><th style={cell}>The pull is</th><td style={cell}>{r.pullInA0.toFixed(2)} a₀</td></tr>
        </tbody>
      </table>
      <p style={{ fontSize: '0.8125rem', margin: '0.5rem 0 0', color: 'var(--text-muted)' }}>
        Light time is the separation divided by the speed of light. A lap is the circumference of a circle of that radius divided by the speed. The mass is the page&rsquo;s choice of 1.5 Suns,
        not a measured pair.
      </p>
    </div>
  )
}

// ---- 3. The timeline ----
function Timeline() {
  return (
    <ol style={{ listStyle: 'none', margin: '0.5rem 0', padding: '0 0 0 1rem', borderLeft: `3px solid ${GUIDE}` }}>
      {WIDE_BINARY_TIMELINE.map((e) => (
        <li key={`${e.year}-${e.month}-${e.day}`} style={{ margin: '0 0 0.6rem', fontSize: '0.875rem' }}>
          <strong style={{ color: GUIDE }}>{e.label}.</strong> {e.what} <span style={{ color: 'var(--text-muted)' }}>({e.source})</span>
        </li>
      ))}
    </ol>
  )
}

export function WideBinariesFieldGuide() {
  return (
    <div id="wide-binaries-field-guide" style={{ marginTop: '3rem' }}>
      <div style={{ paddingTop: '1.5rem', borderTop: `6px solid ${GUIDE}` }}>
        <h3 style={{ margin: '0 0 0.5rem', color: GUIDE }}>The wide-binary field guide</h3>
        <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
          You have seen how fast two stars orbit, how hidden stars can fake a speed-up, and why careful teams disagree. Now meet the story around it. Everything here is as of December 2026,
          and this is a field that is still moving. A label at the top of each section says what it holds: <strong>real measurements, as published</strong>; <strong>real figures from this
          page&rsquo;s own formulas</strong>; <strong>statements people make</strong>; <strong>what the papers say, in our words</strong>; or <strong>a list made for this page</strong>. Every
          link opens in a new tab and was read on 9 December 2026 through a summarising tool, not word for word.
        </p>
      </div>

      <Section n={1} title="Myth, fact or still a mystery?">
        <Label kind="quiz" />
        <p style={paragraph}>Three things people say about this question. Think first, then press the button.</p>
        <MythQuiz />
        <GuideLinks ids={['banik', 'saad', 'shepherd']} />
      </Section>

      <Section n={2} title="Why “wide” means slow and weak">
        <Label kind="page-numbers" />
        <Calculator />
        <GuideLinks ids={['dr3nss', 'dr4']} />
      </Section>

      <Section n={3} title="Who said what, and when">
        <Label kind="sketch" />
        <p style={paragraph}>The posts and releases, oldest first and not to scale. Each line names the page it comes from, and the dates are those of the first version of each paper.</p>
        <Timeline />
        <GuideLinks ids={['banik', 'chae2026', 'cookson', 'saad', 'chaeYoon', 'shepherd', 'dr4']} />
      </Section>

      <Section n={4} title="How sure are we?">
        <Label kind="summary" />
        <p style={paragraph}>
          <strong>What sigma tells you, and what it does not.</strong> Sigma measures how unlikely the result would be by chance <em>if the analysis&rsquo;s assumptions are right</em>. It
          cannot tell you whether an assumption is wrong. That is why 19 sigma for Newton&rsquo;s law and about 10 sigma for a boost can both appear.
        </p>
        <p style={paragraph}>
          <strong>Hidden triples are the sticking point.</strong> From the abstract of the December 2026 paper by Shepherd, Sutherland and Pittordis (read through a summarising tool, to be
          read again before we rely on it): about {HIDDEN_TRIPLE_SHARES.undetectedPercentOfTriples} percent of triples go undetected, and triples make up about{' '}
          {HIDDEN_TRIPLE_SHARES.pittordis2025Percent} percent of one 2025 sample and about {HIDDEN_TRIPLE_SHARES.hernandez2023Percent} percent of a 2023 one. Part 2&rsquo;s drawing shows
          what a share like that can do to an average speed.
        </p>
        <p style={paragraph}>
          <strong>What would help.</strong> Gaia&rsquo;s fourth data release came out on 2 December 2026, with tables for double and multiple stars. We have not found a wide-binary result from
          it yet.
        </p>
        <GuideLinks ids={['shepherd', 'dr4', 'saad']} />
      </Section>

      <Section n={5} title="What the teams say">
        <Label kind="summary" />
        <p style={paragraph}>
          <strong>The boost side</strong> (Chae and colleagues) reports a gravity boost factor of about 1.6 from 36 binaries with three-dimensional velocities, and says in July 2026 that it
          survives their quality checks and triple-star modelling.
        </p>
        <p style={paragraph}>
          <strong>The Newton side</strong> (Banik, Cookson, Saad and Ting, and others) reports that Newton&rsquo;s law fits. Saad and Ting say that when they reproduce the other side&rsquo;s way of
          working out the orbits, the boost appears.
        </p>
        <p style={paragraph}>
          <strong>What both sides agree on:</strong> the effect being looked for is only about a fifth in the speed, and hidden triple stars matter. They disagree about how to handle them.
        </p>
        <p style={{ fontSize: '0.8125rem', margin: '0 0 0.5rem' }}>
          <strong>About these sources.</strong> The descriptions above are our summaries of abstracts, read through a summarising tool on 9 December 2026, not word for word. The two
          university pages each give one side&rsquo;s view. We found no plain-language page from NASA, ESA or an observatory on MOND or on the wide-binary test.
        </p>
        <GuideLinks ids={['stAndrews', 'sejong', 'chaeYoon', 'saad']} />
      </Section>

      <Section n={6} title="What this guide does not tell you">
        <p style={paragraph}>
          Who is right; whether gravity changes; what dark matter is; what Gaia&rsquo;s new data will show for wide binaries; and anything published after December 2026. It does not analyse any
          Gaia data. It was written as of December 2026.
        </p>
      </Section>
    </div>
  )
}
