import { useState } from 'react'
import type { ReactNode } from 'react'
import { ALPHA_2023, ANTIMATTER_TIMELINE, combinedUncertainty, guidePrecisionRows, PAPER_CHANCE_REPULSIVE_BELOW, REVIEW_PRECISIONS_PERCENT } from '../physics/antimatterGravity'
import { ExternalLink } from './TidalEffectExperiment'

// Cosmic Horizons, Experiment 8: "The antimatter field guide", shown after the tutor's explanation so it gives away nothing before the learner has guessed
// (CLAUDE.md §12). Draft wording: docs/audit/cosmic-horizons/08-reaudit-draft-wording.md, section E (owner's "all defaults", 2026-12-09). Links were read on
// 2026-12-09 by a helper through a summarising tool (not word for word). The numbers come from the physics module (CLAUDE.md §9). Our own wording, not from a
// source: the quiz's readings and the "how sure" explanation. Pattern copied from Cosmic Horizons 6 and 7.

const GUIDE = '#7c3aed'
const TEAL = '#2dd4bf'
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const sci = (x: number) => {
  const [m, e] = x.toExponential(0).split('e')
  return `${m} × 10${String(Number(e)).replace('-', '⁻').replace(/\d/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)])}`
}
const COMBINED = combinedUncertainty(ALPHA_2023.statSys, ALPHA_2023.simulation)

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
  alpha: { href: 'https://home.cern/science/experiments/alpha', label: 'CERN: The ALPHA experiment', what: 'how ALPHA makes, traps and studies antihydrogen, and why a neutral atom needs a magnetic trap.' },
  ad: { href: 'https://home.cern/science/accelerators/antiproton-decelerator', label: 'CERN: The Antiproton Decelerator', what: 'how the antiprotons are slowed down and how antihydrogen is made.' },
  nature: { href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10533407/', label: 'Nature, 2023: the ALPHA collaboration’s paper (open-access copy)', what: 'the original measurement, (0.75 ± 0.13 ± 0.16) g. Written for scientists.' },
  cern2023: { href: 'https://home.cern/alpha-experiment-at-cern-observes-the-influence-of-gravity-on-antimatter/', label: 'CERN, 27 September 2023', what: 'CERN’s own news item on the result, in plain words.' },
  courier: { href: 'https://cerncourier.com/a/alpha-g-clocks-the-freefall-of-antihydrogen/', label: 'CERN Courier, 3 November 2023', what: 'a plain-words explainer; it says AEgIS and GBAR are complementary and that all three aim for about 1 percent.' },
  ubc: { href: 'https://science.ubc.ca/news/does-antimatter-fall-or-down-physicists-observe-first-gravitational-free-fall-antimatter', label: 'University of British Columbia news', what: 'a press page from one of the universities that built part of the experiment, including the 2.5 metre detector.' },
  review: { href: 'https://arxiv.org/abs/2503.22471', label: 'arXiv:2503.22471: the CERN antimatter programme (March 2025)', what: 'the review of ALPHA-g, GBAR and AEgIS and their plans. Written for scientists.' },
  triumf: { href: 'https://triumf.ca/2026/05/28/alpha-measures-tiny-energy-gap-in-antimatter-with-improved-precision/', label: 'TRIUMF, 28 May 2026', what: 'ALPHA’s 2026 result on the antihydrogen’s energy gap, which is not a gravity result.' },
  hilumi: { href: 'https://home.cern/all-cern-accelerators-now-on-the-road-to-hilumi/', label: 'CERN, 31 August 2026', what: 'the day the last beams were sent to the Antimatter Factory and the long shutdown began.' },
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
    q: '“Antimatter falls up, as in science fiction.”',
    verdict: 'Not what was found',
    answer: (
      <>
        The 2023 result is consistent with antihydrogen falling down. A fall upward at full strength (a ratio of −1) is {(Math.abs(ALPHA_2023.ratio + 1) / COMBINED).toFixed(1)} give-or-takes from the measured
        0.75, and the paper puts it below a chance of {sci(PAPER_CHANCE_REPULSIVE_BELOW)}. That rules out one particular idea; it does not tell us how closely antimatter matches matter.
      </>
    ),
  },
  {
    q: '“A ratio of 0.75 means antimatter falls a quarter more slowly.”',
    verdict: 'Not settled',
    answer: (
      <>
        0.75 is the value measured, with a give or take of about ±{COMBINED.toFixed(2)} (the page&rsquo;s own combination of the paper&rsquo;s two uncertainties). Falling exactly like matter, a
        ratio of 1, is only {((1 - ALPHA_2023.ratio) / COMBINED).toFixed(2)} give-or-takes away, so the measurement cannot tell the two apart.
      </>
    ),
  },
  {
    q: '“One measurement settles whether antimatter obeys the equivalence principle.”',
    verdict: 'No',
    answer: (
      <>
        At a precision of about {REVIEW_PRECISIONS_PERCENT.march2025} to {REVIEW_PRECISIONS_PERCENT.december2025} percent, a difference of a few percent would not show. The teams are aiming for 1 percent or
        better, and GBAR for one part in 100,000. Nothing yet has reached that.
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

// ---- 2. How precise is precise enough? ----
const sup = (n: number) => String(n).replace('-', '⁻').replace(/\d/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)])
const giveOrTakeLabel = (x: number) => (x < 0.001 ? `${x.toExponential(0).split('e')[0]} × 10${sup(Number(x.toExponential(0).split('e')[1]))}` : String(Number(x.toFixed(3))))
function PrecisionPicker() {
  const rows = guidePrecisionRows()
  const [index, setIndex] = useState(0)
  const r = rows[index]
  const cell = { padding: '0.35rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const }
  const fmt = (x: number) => (x < 100 ? x.toFixed(2) : Math.round(x).toLocaleString('en-US'))
  return (
    <div>
      <p style={paragraph}>
        Keep the measured value, {ALPHA_2023.ratio}, and change only the give or take. The table says how many give-or-takes away each possibility is. A bigger number means a possibility is further from what
        was measured. These are trial values, not a published result.
      </p>
      <div>
        {rows.map((row, i) => (
          <button
            key={row.sigma}
            type="button"
            className={`toggle-button${i === index ? ' is-selected' : ''}`}
            onClick={() => setIndex(i)}
            style={{ marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.4rem 0.9rem', fontSize: '0.875rem' }}
          >
            ±{giveOrTakeLabel(row.sigma)}
          </button>
        ))}
      </div>
      <p style={{ ...paragraph, fontSize: '0.875rem' }}>
        <strong>{r.label.charAt(0).toUpperCase() + r.label.slice(1)}.</strong>
      </p>
      <table style={{ borderCollapse: 'collapse', fontSize: '0.875rem', width: '100%' }}>
        <tbody>
          <tr><th style={cell}>Falls exactly like matter (ratio 1)</th><td style={cell}>{fmt(r.sigmasFromMatter)} sigma away</td></tr>
          <tr><th style={cell}>No gravity at all (ratio 0)</th><td style={cell}>{fmt(r.sigmasFromNone)} sigma away</td></tr>
          <tr><th style={cell}>Falls up at full strength (ratio −1)</th><td style={cell}>{fmt(r.sigmasFromUp)} sigma away</td></tr>
        </tbody>
      </table>
      <p style={{ fontSize: '0.8125rem', margin: '0.5rem 0 0', color: 'var(--text-muted)' }}>
        Sigma is the distance from the measured value divided by the give or take. At this measurement&rsquo;s own give or take, falling like matter is not ruled out. A measurement that reached 1 percent
        would be able to tell a ratio of 0.75 from 1, if the value stayed at 0.75.
      </p>
    </div>
  )
}

// ---- 3. The timeline ----
function Timeline() {
  return (
    <ol style={{ listStyle: 'none', margin: '0.5rem 0', padding: '0 0 0 1rem', borderLeft: `3px solid ${GUIDE}` }}>
      {ANTIMATTER_TIMELINE.map((e) => (
        <li key={`${e.year}-${e.month}`} style={{ margin: '0 0 0.6rem', fontSize: '0.875rem' }}>
          <strong style={{ color: GUIDE }}>{e.label}.</strong> {e.what} <span style={{ color: 'var(--text-muted)' }}>({e.source})</span>
        </li>
      ))}
    </ol>
  )
}

export function AntimatterGravityFieldGuide() {
  return (
    <div id="antimatter-gravity-field-guide" style={{ marginTop: '3rem' }}>
      <div style={{ paddingTop: '1.5rem', borderTop: `6px solid ${GUIDE}` }}>
        <h3 style={{ margin: '0 0 0.5rem', color: GUIDE }}>The antimatter field guide</h3>
        <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
          You have seen how ALPHA-g counted atoms leaving a trap, what its give or take means, and what a precision of about a fifth can and cannot tell. Now meet the story around it. Everything here
          is as of December 2026, and this field is still moving. A label at the top of each section says what it holds: <strong>real measurements, as published</strong>; <strong>real figures from this
          page&rsquo;s own formulas</strong>; <strong>statements people make</strong>; <strong>what the sources say, in our words</strong>; or <strong>a list made for this page</strong>. Every link opens in a
          new tab and was read on 9 December 2026 through a summarising tool, not word for word.
        </p>
      </div>

      <Section n={1} title="Myth, fact or still a mystery?">
        <Label kind="quiz" />
        <p style={paragraph}>Three things people say about this question. Think first, then press the button.</p>
        <MythQuiz />
        <GuideLinks ids={['nature', 'cern2023', 'courier']} />
      </Section>

      <Section n={2} title="How precise is precise enough?">
        <Label kind="page-numbers" />
        <PrecisionPicker />
        <GuideLinks ids={['review', 'courier']} />
      </Section>

      <Section n={3} title="Who found what, and when">
        <Label kind="sketch" />
        <p style={paragraph}>The steps, oldest first and not to scale. Each line names the page it comes from. The last line is a plan, not a result.</p>
        <Timeline />
        <GuideLinks ids={['alpha', 'nature', 'review', 'triumf', 'hilumi']} />
      </Section>

      <Section n={4} title="How sure are we?">
        <Label kind="page-numbers" />
        <p style={paragraph}>
          <strong>Two give-or-takes.</strong> ALPHA states ±{ALPHA_2023.statSys} (the counting and the equipment) and ±{ALPHA_2023.simulation} (the computer simulation that turns counts into an
          acceleration). This page combines them into about ±{COMBINED.toFixed(2)}, which is this experiment&rsquo;s own simplification, not the paper&rsquo;s.
        </p>
        <p style={paragraph}>
          <strong>Twenty or twenty-five percent?</strong> One review calls the precision &ldquo;about {REVIEW_PRECISIONS_PERCENT.march2025} percent&rdquo; and another &ldquo;about {REVIEW_PRECISIONS_PERCENT.december2025}{' '}
          percent&rdquo;. Table 3, in the results above, shows how the two fit the same numbers, so we do not repeat it here.
        </p>
        <GuideLinks ids={['nature', 'review']} />
      </Section>

      <Section n={5} title="What the sources say">
        <Label kind="summary" />
        <p style={paragraph}>
          <strong>ALPHA</strong> reports a value consistent with antihydrogen falling downward, and its team expects that a precision of 1 percent or better is possible in the existing machine, with upgrades
          planned for after the long shutdown.
        </p>
        <p style={paragraph}>
          <strong>GBAR</strong> aims for a precision of about 1 percent, with its gravity programme after the long shutdown, according to the March 2025 review (read through a search summary). <strong>AEgIS</strong>{' '}
          plans a horizontal beam of antihydrogen. We found no result from either.
        </p>
        <p style={paragraph}>
          <strong>What all of them agree on:</strong> the present precision is far from the 1 percent or better that the plans aim at.
        </p>
        <p style={{ fontSize: '0.8125rem', margin: '0 0 0.5rem' }}>
          <strong>About these sources.</strong> These are our summaries of pages read through a summarising tool on 9 December 2026, not word for word. We found no plain page from CERN, NASA or ESA on the
          weak equivalence principle for antimatter in particular. We left out a December 2025 preprint that argues the result is inconclusive, because we could not read it and it is not peer reviewed.
        </p>
        <GuideLinks ids={['review', 'courier', 'ad', 'ubc']} />
      </Section>

      <Section n={6} title="What this guide does not tell you">
        <p style={paragraph}>
          Whether antimatter falls <em>exactly</em> like matter; what any later measurement will find; and anything published after December 2026. It does not analyse ALPHA&rsquo;s data. It was written as of
          December 2026.
        </p>
      </Section>
    </div>
  )
}
