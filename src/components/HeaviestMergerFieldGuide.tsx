import { useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { GAP_THEORY_SOLAR, GW231123, RADIATED_SHARE } from '../physics/heaviestMerger'
import { GUIDE_FIGURES, GUIDE_TIMELINE, VERSION_ROWS, climbPickerRows, gapEdgeRows } from '../physics/heaviestMergerGuide'
import { ExternalLink } from './TidalEffectExperiment'

// Cosmic Horizons, Experiment 20 in the specification's numbering (the learner's 19): "The heaviest merger field guide", shown after the tutor's explanation so it gives away
// nothing before the learner has guessed (CLAUDE.md §12). Wording: docs/audit/cosmic-horizons/20-reaudit-draft-wording.md (owner's "all defaults", 2026-12-11). Numbers come from
// the physics modules (§9). Read on 2026-12-11: the discovery paper (all three versions), the catalogue population paper and the hierarchical-merger paper as raw arXiv HTML; the
// lensing and other origin papers as abstracts and conclusions; ligo.org (summary and detection pages) only through a summarising tool, because it refuses script fetches. This guide
// has no picture section: no safe, viewed picture exists yet for after the results. Our own wording, not from a source: section 2 and section 4.

const GUIDE = '#7c3aed'
const TEAL = '#2dd4bf'
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' }
const cell = { padding: '0.45rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const, verticalAlign: 'top' as const }
const fmt = (n: number, digits = 1) => n.toLocaleString('en-US', { maximumFractionDigits: digits })

function Section({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section style={{ marginTop: '1.5rem', padding: '1rem 1.25rem', border: '1px solid var(--border-color, #ddd)', borderLeft: `6px solid ${GUIDE}`, borderRadius: '8px', fontSize: '0.9375rem' }}>
      <h4 style={{ margin: '0 0 0.75rem', color: GUIDE, fontSize: '1.125rem' }}>
        {n}. {title}
      </h4>
      {children}
    </section>
  )
}

function Label({ kind }: { kind: 'page-numbers' | 'quiz' | 'summary' | 'ours' | 'sources' }) {
  const map = {
    'page-numbers': ['Figures from this page’s own sum and the papers it uses', '#7c3aed'],
    quiz: ['Statements people make, checked against the sources', '#b45309'],
    summary: ['What the sources say, in our words', '#0369a1'],
    ours: ['Our own explanation, not a source’s', '#be185d'],
    sources: ['What the sources say, side by side', '#0369a1'],
  } as const
  const [text, color] = map[kind]
  return (
    <span style={{ display: 'inline-block', marginBottom: '0.5rem', marginRight: '0.5rem', padding: '0.1rem 0.5rem', fontSize: '0.75rem', fontWeight: 'bold', color: '#fff', backgroundColor: color, borderRadius: '4px' }}>
      {text}
    </span>
  )
}

interface LinkData {
  href: string
  label: string
  what: string
}
export const MERGER_GUIDE_LINKS: Record<string, LinkData> = {
  release: { href: 'https://www.ligo.caltech.edu/news/ligo20250715', label: 'LIGO Caltech: the news release of 15 July 2025', what: 'the plain official story of the detection.' },
  paper: { href: 'https://arxiv.org/abs/2507.08219', label: 'LIGO, Virgo and KAGRA: GW231123, a binary black hole merger with total mass 190–265 M☉ (Astrophysical Journal Letters 993, L25)', what: 'the discovery paper, for scientists; read in all three of its versions.' },
  tong: { href: 'https://arxiv.org/abs/2509.04151', label: 'Tong, Fishbach and Thrane (Nature, 1 April 2026)', what: 'the measurement of the gap’s lower edge, for scientists (abstract read).' },
  hier: { href: 'https://arxiv.org/abs/2510.14363', label: '“Is GW231123 a hierarchical merger?”', what: 'the paper behind the 5 percent figure and its caveat, for scientists.' },
  lensing: { href: 'https://arxiv.org/abs/2611.31389', label: '“On the evidence of lensing in GW231123” (November 2026)', what: 'the latest look at the lensing idea, for scientists (abstract and conclusion read).' },
  population: { href: 'https://arxiv.org/abs/2508.18083', label: 'LIGO, Virgo and KAGRA: GWTC-4.0 population properties', what: 'LIGO’s own catalogue paper, for scientists; it gives the gap as predicted to begin at about 45 to 50 Suns.' },
}

function GuideLinks({ ids }: { ids: string[] }) {
  return (
    <div style={{ marginTop: '0.75rem', fontSize: '0.875rem' }}>
      <strong>Want to know more?</strong>
      <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.25rem' }}>
        {ids.map((id) => (
          <li key={id}>
            <ExternalLink href={MERGER_GUIDE_LINKS[id].href}>{MERGER_GUIDE_LINKS[id].label}</ExternalLink>: {MERGER_GUIDE_LINKS[id].what}
          </li>
        ))}
      </ul>
    </div>
  )
}

// ---- 1. Quiz ----
function quiz(): Array<{ q: string; verdict: string; answer: ReactNode }> {
  const g = GUIDE_FIGURES
  return [
    {
      q: '“GW231123 is the heaviest black hole ever found.”',
      verdict: 'No',
      answer: (
        <>It is the heaviest <strong>merger</strong> heard in gravitational waves: the black hole it made weighed about {GW231123.finalBestFitSolar} Suns. Supermassive black holes, at the centres of galaxies, weigh millions to billions of Suns. What is unusual is that these black holes were <em>made by a merger</em> and that they sit in or above the range single stars should not leave.</>
      ),
    },
    {
      q: '“The heavier black hole is certainly inside the forbidden gap.”',
      verdict: 'Not certainly',
      answer: (
        <>The paper gives the heavier black hole a {g.heavierInGapPercent} percent chance of lying in the gap ({GAP_THEORY_SOLAR.low} to {GAP_THEORY_SOLAR.high} Suns) and a {g.heavierAboveGapPercent} percent chance of lying above it. The lighter one has a {g.lighterInGapPercent} percent chance of lying in the gap. Either way, both are at least as heavy as single stars should leave.</>
      ),
    },
    {
      q: '“Gravitational lensing explains it, so there is no puzzle.”',
      verdict: 'Not settled',
      answer: (
        <>One paper, now published, favours a lensed reading, which would make the masses lower. Two other analyses are more cautious: one puts the case at about {g.lensingLaterSigma} sigma and calls that insufficient for a claim, and another finds the event cannot be claimed as lensed (below {g.lensingDingoBelowSigma} sigma). So it is a candidate, not an answer.</>
      ),
    },
    {
      q: '“Earlier mergers have been shown to explain it.”',
      verdict: 'Possible, not shown',
      answer: (
        <>One paper finds it possible, at about {g.hierarchicalPercentOneModel} percent, that a star cluster makes a pair like this, but that holds for one of its two computer models of the signal. With the other model the same paper finds it well under {g.hierarchicalBelowPercentOtherModel} percent. Another paper favours earlier mergers over other routes. The sources disagree.</>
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
            <button type="button" className="toggle-button" onClick={() => setOpen((o) => o.map((v, j) => (j === i ? true : v)))} style={{ padding: '0.35rem 0.9rem', fontSize: '0.875rem' }}>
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

// ---- 2. Climb picker ----
function ClimbPicker() {
  const rows = climbPickerRows()
  const [index, setIndex] = useState(2)
  const row = rows[index]
  const zoneWord = { below: 'below the gap', in: 'in the gap', above: 'above the gap' } as const
  return (
    <div>
      <p style={paragraph}>
        The page’s own climb: two black holes of the same mass merge, a share ({Math.round(RADIATED_SHARE * 100)} percent) of their total mass leaves as gravitational waves, and the new black hole then merges with another of its own kind, and so on. Choose a starting mass to see each round. These black holes are imagined for the question; only GW231123’s were observed.
      </p>
      <div>
        {rows.map((r, i) => (
          <button key={r.startSolar} type="button" className={`toggle-button${i === index ? ' is-selected' : ''}`} onClick={() => setIndex(i)} style={{ marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.4rem 0.9rem', fontSize: '0.875rem' }}>
            Start with {r.startSolar} Suns
          </button>
        ))}
      </div>
      <table style={{ borderCollapse: 'collapse', fontSize: '0.875rem', width: '100%' }}>
        <thead>
          <tr><th style={cell}>Round</th><th style={cell}>Mass</th><th style={cell}>Where it sits</th></tr>
        </thead>
        <tbody>
          {row.trial.steps.map((st) => (
            <tr key={st.generation}>
              <th style={cell}>{st.generation}</th>
              <td style={cell}>{fmt(st.massSolar, 1)} Suns</td>
              <td style={cell}>{zoneWord[st.zone]}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p style={{ ...captionStyle, marginBottom: 0 }}>
        {row.trial.firstInGapGeneration === null
          ? 'This climb does not land in the gap in four rounds.'
          : `This climb first lands in the gap in round ${row.trial.firstInGapGeneration}, at ${fmt(row.trial.steps[row.trial.firstInGapGeneration - 1].massSolar, 1)} Suns.`}{' '}
        The point of the sum is that small black holes can add up to one in the gap, by repeated mergers. Whether that is what happened to GW231123 is the question that is not settled.
      </p>
    </div>
  )
}

// ---- 5. Where sources differ ----
function SourcesDiffer() {
  const edges = gapEdgeRows()
  return (
    <div>
      <p style={paragraph}><strong>The discovery paper, version 1 against the published version 3.</strong> This page used version 1’s numbers until December 2026 and now uses version 3’s.</p>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ borderCollapse: 'collapse', fontSize: '0.875rem', width: '100%' }}>
          <thead>
            <tr><th style={cell}>Quantity</th><th style={cell}>Version 1</th><th style={cell}>Published (version 3)</th></tr>
          </thead>
          <tbody>
            {VERSION_ROWS.map((r) => (
              <tr key={r.what}><th style={cell}>{r.what}</th><td style={cell}>{r.v1}</td><td style={cell}>{r.v3}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={{ ...paragraph, marginTop: '1rem' }}><strong>Three statements of where the gap begins.</strong> They are different kinds of statement and are not in conflict.</p>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ borderCollapse: 'collapse', fontSize: '0.875rem', width: '100%' }}>
          <thead>
            <tr><th style={cell}>Source</th><th style={cell}>What kind of statement</th><th style={cell}>Lower edge, in Suns</th></tr>
          </thead>
          <tbody>
            {edges.map((e) => (
              <tr key={e.source}><th style={cell}>{e.source}</th><td style={cell}>{e.kind}</td><td style={cell}>{e.lowSolar}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={{ ...captionStyle, marginBottom: 0 }}>LIGO’s own summary page still quotes the version 1 figures (such as a final mass of 182 to 251 Suns). It was read only through a summarising tool, because the site refuses automatic fetches.</p>
    </div>
  )
}

export function HeaviestMergerFieldGuide() {
  return (
    <div id="heaviest-merger-field-guide" style={{ marginTop: '3rem' }}>
      <div style={{ paddingTop: '1.5rem', borderTop: `6px solid ${GUIDE}` }}>
        <h3 style={{ margin: '0 0 0.5rem', color: GUIDE }}>The heaviest merger field guide</h3>
        <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
          You have seen the result and talked it through. This guide is for reading on: what people say about it, how a climb of mergers works, what has happened and when, how sure anyone can be, and where the sources differ. It opens after the tutor’s explanation so that it gives nothing away before you have guessed. It has no picture, because no suitable one has been found that is safe to show after the results.
        </p>
      </div>

      <Section n={1} title="Myth, fact or still a mystery?">
        <Label kind="quiz" />
        <p style={paragraph}>Four things people say. Think first, then press the button.</p>
        <MythQuiz />
        <GuideLinks ids={['paper', 'hier', 'lensing']} />
      </Section>

      <Section n={2} title="How small black holes can climb into the gap">
        <Label kind="page-numbers" />
        <ClimbPicker />
        <GuideLinks ids={['hier']} />
      </Section>

      <Section n={3} title="What has happened, and when">
        <Label kind="summary" />
        <p style={paragraph}>The signal, the papers and the new results, oldest first. Each line names where it comes from and how we read it.</p>
        <ol style={{ listStyle: 'none', margin: '0.5rem 0', padding: '0 0 0 1rem', borderLeft: `3px solid ${GUIDE}` }}>
          {GUIDE_TIMELINE.map((e) => (
            <li key={e.sortKey} style={{ margin: '0 0 0.6rem', fontSize: '0.875rem' }}>
              <strong style={{ color: GUIDE }}>{e.when}.</strong> {e.what}{' '}
              <span style={{ color: 'var(--text-muted)' }}>({e.source}; read: {e.readHow})</span>
            </li>
          ))}
        </ol>
        <GuideLinks ids={['release', 'paper', 'tong']} />
      </Section>

      <Section n={4} title="How sure are we?">
        <Label kind="ours" />
        <p style={paragraph}>
          <strong>Strong:</strong> this was a very heavy merger, heavier than any heard before, and the black hole it made weighed about {GW231123.finalBestFitSolar} Suns. The lighter black hole has an {GUIDE_FIGURES.lighterInGapPercent} percent chance of lying in the gap.
        </p>
        <p style={paragraph}><strong>Weak links, said plainly:</strong></p>
        <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem', lineHeight: 1.6 }}>
          <li>The computer models of the signal disagree with one another for a signal this short and this heavy, and none is tested against spins above about {GUIDE_FIGURES.spinCalibratedUpTo}. The real uncertainties may be larger than the ranges.</li>
          <li>The gap’s edges depend on the source: theory, LIGO’s catalogue paper and an outside measurement give different lower edges (section 5).</li>
          <li>The figure of about {GUIDE_FIGURES.hierarchicalPercentOneModel} percent for earlier mergers depends on which model of the signal is used.</li>
          <li>The newest analyses put the lensing case at about {GUIDE_FIGURES.lensingLaterSigma} sigma, and another at below {GUIDE_FIGURES.lensingDingoBelowSigma}; both call that insufficient for a claim.</li>
          <li>The origin is open: several explanations remain, and this page does not choose between them.</li>
          <li>LIGO’s own summary and detection pages were read through a summarising tool only. The 2026 papers were read as abstracts and conclusions.</li>
        </ul>
        <p style={paragraph}>
          <strong>What would settle it, as questions.</strong> Will more events in the gap show what they have in common? Will better models of the signal agree about the masses and spins? Will a second image of the signal turn up, as the lensing idea predicts?
        </p>
      </Section>

      <Section n={5} title="Where the sources differ">
        <Label kind="sources" />
        <SourcesDiffer />
        <GuideLinks ids={['paper', 'population', 'tong']} />
      </Section>

      <Section n={6} title="What this guide does not tell you">
        <p style={paragraph}>Which explanation is right; the discovery paper’s sections on eccentricity and lensing, which were not read in full; the full text of the 2026 origin papers; or any result after December 2026.</p>
      </Section>
    </div>
  )
}
