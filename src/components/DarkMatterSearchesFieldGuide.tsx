import { useState } from 'react'
import type { ReactNode } from 'react'
import {
  DARK_MATTER_TIMELINE,
  DISCOVERY_SIGMA,
  LIVE_DAYS_ANALYSES,
  LZ230616,
  LZ_DECEMBER_2025,
  LZ_LIMIT_2025,
  TRIES_FOR_LZ_GLOBAL,
} from '../physics/darkMatterSearches'
import { ExternalLink } from './TidalEffectExperiment'

// Cosmic Horizons, Experiment 6: "The dark-matter search field guide", shown after the tutor's explanation so it gives away nothing before the learner has
// guessed (CLAUDE.md §12). Draft wording: docs/audit/cosmic-horizons/06-reaudit-draft-wording.md, section D (owner's "all defaults", 2026-12-09). Every link
// was fetched on 2026-12-09 through a summarising tool, except Imperial's news article (HTTP 403) which is not in the guide; so no line is a word-for-word
// quote. The numbers (the live days, the timeline, the limit, the two sigmas, the places looked) come from the physics module (CLAUDE.md §9). Our own wording,
// not from a source: the quiz's reading of the numbers and the "how sure" explanation. Pattern copied from Cosmic Horizons 1 to 5.

const GUIDE = '#7c3aed'
const TEAL = '#2dd4bf'
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const sci = (x: number) => {
  const [m, e] = x.toExponential(1).split('e')
  return `${m} × 10${String(Number(e)).replace('-', '⁻').replace(/\d/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)])}`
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
        ? 'Real figures from this page’s own formula'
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

// ---- the links (each page was fetched on 2026-12-09, through a summarising tool) ----
interface GuideLinkData {
  href: string
  label: string
  what: string
}
export const GUIDE_LINKS: Record<string, GuideLinkData> = {
  lzSite: { href: 'https://lz.lbl.gov/', label: 'LZ: the LUX-ZEPLIN experiment', what: 'the experiment’s own site; its news item of 1 September 2026 reports the odd event and its significance.' },
  slac: {
    href: 'https://www6.slac.stanford.edu/news/2025-12-08-lz-sets-worlds-best-hunt-galactic-dark-matter-and-gets-new-look-neutrinos-suns-core',
    label: 'SLAC: LZ sets a world’s best in the hunt for galactic dark matter (8 December 2025)',
    what: 'the December 2025 results in plain words: live days, the masses searched, the solar neutrinos and the “neutrino fog”.',
  },
  lzUk: { href: 'https://lz.ac.uk/?p=3660', label: 'LZ UK: How it works', what: 'how the liquid-xenon detector sees a flash of light and a cloud of electrons.' },
  bnl: {
    href: 'https://www.bnl.gov/newsroom/news.php?a=123133',
    label: 'Brookhaven National Laboratory: the 1 September 2026 announcement',
    what: 'a plain-words news page on the odd event: its significance, how it compares with the 5 sigma bar and what mass a real particle would need.',
  },
  lzDec2025: { href: 'https://arxiv.org/abs/2512.08065', label: 'LZ Collaboration, December 2025 (arXiv:2512.08065)', what: 'the collaboration’s paper for the 417-live-day search and the solar neutrinos. It is written for scientists.' },
  lzLimit: { href: 'https://arxiv.org/abs/2410.17036', label: 'LZ Collaboration, 2025 (arXiv:2410.17036)', what: 'the 4.2 tonne-year limit this page uses. It is written for scientists.' },
  xenon: { href: 'https://arxiv.org/abs/2502.18005', label: 'XENONnT Collaboration, 2025 (arXiv:2502.18005)', what: 'the rival experiment’s 3.1 tonne-year search. It is written for scientists.' },
  lzEvent: { href: 'https://arxiv.org/abs/2609.02823', label: 'LZ Collaboration, September 2026 (arXiv:2609.02823)', what: 'the search that found the odd event, with its local and global significance. It is written for scientists.' },
  yuan: { href: 'https://arxiv.org/abs/2609.08893', label: 'Yuan and colleagues, September 2026 (arXiv:2609.08893)', what: 'a theory idea for the event; it needs a large coupling and depends strongly on how the dark matter moves in our galaxy. It is written for scientists.' },
  chattaraj: { href: 'https://arxiv.org/abs/2609.10504', label: 'Chattaraj and colleagues, September 2026 (arXiv:2609.10504)', what: 'a check of whether neutrinos bumping a nucleus could explain the event; its abstract concludes that none of the ways tried does. It is written for scientists.' },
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
    q: '“No detection means dark matter does not exist.”',
    verdict: 'No',
    answer: (
      <>
        A search that sees nothing rules out some possibilities, not all. LZ&rsquo;s limit, {sci(LZ_LIMIT_2025.crossSectionCm2)} cm² at {LZ_LIMIT_2025.massGeV} GeV/c², says that a particle of that mass that bumps a nucleus more strongly than that would very probably have
        been seen. Weaker bumps, other masses and other kinds of particle are still open.
      </>
    ),
  },
  {
    q: '“A limit is a measurement of how strongly the particle bumps an atom.”',
    verdict: 'No',
    answer: (
      <>
        A limit is a ceiling: &ldquo;no stronger than this&rdquo;. The real strength could be anything below it, or the particle may not exist in that form. That is why the page&rsquo;s sliders can go ten times below the limit and still find nothing.
      </>
    ),
  },
  {
    q: '“The odd event LZ reported in September 2026 is dark matter.”',
    verdict: 'Not settled',
    answer: (
      <>
        It is one event at about {LZ230616.energyKeV} keV. Looking only at the place where it appeared, the chance that chance alone gives so strong an excess is {LZ230616.localSigma} sigma; taking into account that the search looked in many places, it is {LZ230616.globalSigma} sigma, below the{' '}
        {DISCOVERY_SIGMA} sigma bar for a discovery. One theory paper looks at whether neutrinos could explain it and, in its abstract, concludes that none of the ways tried does; another proposes a kind of dark-matter particle that could, but needs a large coupling. We do not pick one.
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

// ---- 2. Which "live days" is which ----
function LiveDaysTable() {
  const cell = { padding: '0.35rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const, verticalAlign: 'top' as const }
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ borderCollapse: 'collapse', fontSize: '0.875rem', width: '100%' }}>
        <thead>
          <tr>
            <th style={cell}>Analysis</th>
            <th style={cell}>Live days</th>
            <th style={cell}>Exposure (tonne-years)</th>
            <th style={cell}>Data taken</th>
            <th style={cell}>Source</th>
          </tr>
        </thead>
        <tbody>
          {LIVE_DAYS_ANALYSES.map((a) => (
            <tr key={a.name}>
              <td style={cell}>{a.name}</td>
              <td style={cell}>{a.liveDays}</td>
              <td style={cell}>{a.exposureTonneYears}</td>
              <td style={cell}>{a.data === '' ? 'not given on the page read' : a.data}</td>
              <td style={cell}>{a.source}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// ---- 3. Who found what, and when ----
function Timeline() {
  return (
    <ol style={{ listStyle: 'none', margin: '0.5rem 0', padding: '0 0 0 1rem', borderLeft: `3px solid ${GUIDE}` }}>
      {DARK_MATTER_TIMELINE.map((e) => (
        <li key={`${e.year}-${e.month}`} style={{ margin: '0 0 0.6rem', fontSize: '0.875rem' }}>
          <strong style={{ color: GUIDE }}>{e.label}.</strong> {e.what} <span style={{ color: 'var(--text-muted)' }}>({e.source})</span>
        </li>
      ))}
    </ol>
  )
}

export function DarkMatterSearchesFieldGuide() {
  return (
    <div id="dark-matter-searches-field-guide" style={{ marginTop: '3rem' }}>
      <div style={{ paddingTop: '1.5rem', borderTop: `6px solid ${GUIDE}` }}>
        <h3 style={{ margin: '0 0 0.5rem', color: GUIDE }}>The dark-matter search field guide</h3>
        <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
          You have seen what a search that finds nothing rules out, how a limit improves with more data, and how local and global significance differ. Now meet the story around it. Everything here is as of December 2026, and the dates sit beside the figures, because
          this is a field that is still moving. A label at the top of each section says what it holds: <strong>real measurements, as published</strong>; <strong>real figures from this page&rsquo;s own formula</strong>; <strong>what the papers say, in our words</strong>; or{' '}
          <strong>a list made for this page</strong>. Every link opens in a new tab and was fetched on 9 December 2026, through a summarising tool, not read word for word.
        </p>
      </div>

      <Section n={1} title="Myth, fact or still a mystery?">
        <Label kind="quiz" />
        <p style={paragraph}>Three things people say about these searches. Think first, then press the button.</p>
        <MythQuiz />
        <GuideLinks ids={['slac', 'lzLimit', 'lzEvent', 'chattaraj']} />
      </Section>

      <Section n={2} title="Which “live days” is which?">
        <Label kind="measured" />
        <p style={paragraph}>
          You may meet three different numbers of live days for the same detector. They belong to three different analyses, and they should not be mixed. This page uses the first row.
        </p>
        <LiveDaysTable />
        <p style={{ fontSize: '0.8125rem', margin: '0.5rem 0 0', color: 'var(--text-muted)' }}>
          The 220 days are the figure on Brookhaven&rsquo;s news page for the 248 keV analysis; we did not find that number in the paper&rsquo;s abstract. Live days are the days the detector was taking good data; exposure is the live time multiplied by the xenon that was used.
        </p>
        <GuideLinks ids={['lzUk', 'lzLimit', 'lzDec2025', 'lzEvent', 'bnl']} />
      </Section>

      <Section n={3} title="Who found what, and when">
        <Label kind="sketch" />
        <p style={paragraph}>The searches, oldest first and not to scale. Each line names the page it comes from. The 2028 line is a plan, not a result.</p>
        <Timeline />
        <GuideLinks ids={['lzLimit', 'xenon', 'lzDec2025', 'lzEvent', 'yuan', 'chattaraj']} />
      </Section>

      <Section n={4} title="How sure are we?">
        <Label kind="page-numbers" />
        <p style={paragraph}>
          <strong>Local and global.</strong> If you pick one spot and ask how unlikely an excess there is, the odd event gives {LZ230616.localSigma} sigma. But the search looked at many energies and many models, and with that many tries some chance excess was likely to turn up somewhere. Counting
          all the places looked gives a lower number, {LZ230616.globalSigma} sigma. This page&rsquo;s own sums reproduce that drop if the search is counted as about {TRIES_FOR_LZ_GLOBAL.toFixed(0)} independent tries; that is an illustration, not LZ&rsquo;s own analysis.
        </p>
        <p style={paragraph}>
          <strong>The bar.</strong> Both numbers are below {DISCOVERY_SIGMA} sigma, the usual bar for calling something a discovery. On the other side of the ladder, LZ&rsquo;s solar neutrinos reach {LZ_DECEMBER_2025.boron8Sigma} sigma, which the SLAC release calls evidence. Our reading: the odd event is a hint worth another look, not a result.
        </p>
        <p style={paragraph}>
          <strong>More data.</strong> LZ plans to take over {LZ_DECEMBER_2025.plannedLiveDaysBy2028.toLocaleString('en-US')} live days by 2028. A real signal would grow with more data; a chance excess would fade.
        </p>
        <GuideLinks ids={['lzSite', 'bnl', 'slac']} />
      </Section>

      <Section n={5} title="What the teams themselves say">
        <Label kind="summary" />
        <p style={paragraph}>
          <strong>LZ</strong> reports one event at {LZ230616.energyKeV} keV in {LZ230616.exposureTonneYears} tonne-years of data, with {LZ230616.localSigma} sigma local and {LZ230616.globalSigma} sigma global, and says the paper was submitted to a journal. <strong>Brookhaven&rsquo;s news page</strong> says the
          result falls short of the {DISCOVERY_SIGMA} sigma discovery bar and that a real particle of this kind (a WIMP) would have a mass above 200 GeV/c².
        </p>
        <p style={paragraph}>
          <strong>Yuan and colleagues</strong> propose a kind of dark-matter particle that could cause such an event, but one that needs a large coupling and depends strongly on how the dark matter moves in our galaxy. <strong>Chattaraj and colleagues</strong> conclude, in their
          abstract, that neutrinos bumping a nucleus do not give a viable explanation.
        </p>
        <p style={{ fontSize: '0.8125rem', margin: '0 0 0.5rem' }}>
          <strong>About these sources.</strong> The descriptions above come from the pages and abstracts as read through a summarising tool on 9 December 2026, not word for word. We did not search for the other teams&rsquo; responses, and we found no official LZ follow-up or explanation of the event.
        </p>
        <GuideLinks ids={['lzEvent', 'bnl', 'yuan', 'chattaraj']} />
      </Section>

      <Section n={6} title="What this guide does not tell you">
        <p style={paragraph}>
          What the odd event is; whether it will survive more data; what dark matter is made of; what XENONnT, PandaX and other experiments will find next; and anything published after December 2026. It also does not link Imperial College&rsquo;s news article, which could not be opened again on 9
          December 2026.
        </p>
      </Section>
    </div>
  )
}
