import type { CSSProperties, ReactNode } from 'react'
import { PUBLISHED_RESULTS, NANOGRAV_15_YEAR } from '../physics/pulsarTimingBackground'
import { GUIDE_TIMELINE, PULSAR_COUNTS, STRENGTH_ROWS, shiftWorkedSum } from '../physics/pulsarTimingBackgroundGuide'
import { ExternalLink } from './TidalEffectExperiment'

// Cosmic Horizons, Experiment 22 in the specification's numbering (the learner's 21): the field guide, shown after the tutor's explanation so it gives away nothing before the
// learner has guessed (CLAUDE.md §12). Wording: docs/audit/cosmic-horizons/22-reaudit-draft-wording.md (owner's "all defaults", 2026-12-11). Numbers come from the physics modules (§9).
// Read as full text on 2026-12-11: the NANOGrav, EPTA, PPTA and CPTA papers, the MeerKAT first-search paper and the five-array search (version 4). Read through page summaries only: the
// criticism of the amplitude, the Fermi and Indian-array limits and the 2026 review. Our own wording, not from a source: section 3's worked sum and section 5.

const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' }
const cell = { padding: '0.45rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const, verticalAlign: 'top' as const }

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

function Label({ kind }: { kind: 'sources' | 'quiz' | 'ours' | 'summary' }) {
  const map = {
    sources: ['What the sources say, side by side', '#0369a1'],
    quiz: ['Statements people make, checked against the sources', '#b45309'],
    ours: ['Our own explanation, not a source’s', '#be185d'],
    summary: ['What the sources say, in our words', '#0369a1'],
  } as const
  const [text, color] = map[kind]
  return (
    <span style={{ display: 'inline-block', marginBottom: '0.5rem', marginRight: '0.5rem', padding: '0.1rem 0.5rem', fontSize: '0.75rem', fontWeight: 'bold', color: '#fff', backgroundColor: color, borderRadius: '4px' }}>
      {text}
    </span>
  )
}

function Table({ head, rows, minWidth }: { head: string[]; rows: ReactNode[][]; minWidth: number }) {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ borderCollapse: 'collapse', width: '100%', minWidth, fontSize: '0.875rem' }}>
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} style={{ ...cell, fontWeight: 'bold' }}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j} style={cell}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function statements(): Array<{ q: string; verdict: string; answer: ReactNode }> {
  const low = Math.min(...PUBLISHED_RESULTS.map((r) => r.sigmaLow))
  const high = Math.max(...PUBLISHED_RESULTS.map((r) => r.sigmaHigh))
  return [
    {
      q: 'A pulsar timing array is a telescope that sees gravitational waves directly.',
      verdict: 'No.',
      answer: <>It times radio pulses from pulsars. A wave shows up only as a pattern shared between many pulsars, which depends on the angle between each pair in the sky (the Hellings–Downs pattern in Table 3). No single pulsar can show it.</>,
    },
    {
      q: 'The 2023 result was a discovery.',
      verdict: 'No, it was evidence.',
      answer: (
        <>
          The six searches on this page report between about {low} and {high} sigma, and none reaches the 5 sigma that is the usual bar. Each team’s papers describe it in cautious words, for example NANOGrav’s “approx. 3σ” and “approx. 3.5–4σ”.
        </>
      ),
    },
    {
      q: 'The hum comes from one pair of black holes.',
      verdict: 'Not found.',
      answer: <>The signal looks like a background, the sum of very many pairs, in which no single pair stands out. A forecast gives a 10 to 27 percent chance that the MeerKAT array could pick out one pair within nine years (one paper, read through a page summary).</>,
    },
    {
      q: 'The strength of the hum is settled.',
      verdict: 'No.',
      answer: <>The arrays report different strengths (see section 6). One team argues that the usual statistical settings make the background look stronger than it is, by more than 2 sigma, and that other methods bring it in line with what black holes would give (October 2026, one paper, read through a page summary).</>,
    },
  ]
}

export function PulsarTimingBackgroundFieldGuide() {
  const sum = shiftWorkedSum()
  return (
    <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: `6px solid ${GUIDE}` }}>
      <h3 style={{ margin: '0 0 0.5rem', color: GUIDE }}>Field guide: the hum, the clocks and what we know</h3>
      <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
        <strong>What we are about to do.</strong> You have guessed, watched, read the results and heard the tutor. This guide gathers what is left in seven short sections, each marked with where its words come from. Nothing here changes the results.
      </p>

      <Section n={1} title="Where the pulses are timed">
        <figure style={{ margin: '0 0 0.75rem', padding: 0 }}>
          <img
            src={`${import.meta.env.BASE_URL}images/cosmic-horizons-22/green-bank-telescope.jpg`}
            alt="An aerial photograph at dusk of a huge white radio dish and its tall feed tower, standing over forested hills under a clear sky."
            width={1600}
            height={1066}
            decoding="async"
            style={{ display: 'block', maxWidth: '640px', width: '100%', height: 'auto', borderRadius: '6px' }}
          />
          <figcaption style={captionStyle}>
            <strong>How to read this picture.</strong> This is the Green Bank Telescope in West Virginia, one of the radio telescopes whose timing feeds NANOGrav. NANOGrav’s gallery calls it “the largest human-made movable object on land”. It is a photograph, not a
            drawing. (The description below is ours; only the words in quotation marks are NANOGrav’s.)
            <br />
            <strong>What to look for</strong>
            <br />
            &bull; <strong>Look at</strong> the size of the dish against the hills. <strong>What it means:</strong> a dish 100 metres across collects very faint radio waves. <strong>Why it matters:</strong> each pulsar’s flash is faint, and it takes a big dish to time it to
            billionths of a second.
            <br />
            &bull; <strong>Look at</strong> the tower in front of the dish. <strong>What it means:</strong> a dish brings radio waves to a focus in front of it, where a receiver is held, and the tower and arm hold it up. <strong>Why it matters:</strong> every flash is recorded by a receiver like that, then
            compared with a model of when it should have come, for years.
            <br />
            <strong>Where the picture comes from.</strong> <em>Measured:</em> nothing (it is a photograph of a telescope). <em>Calculated here:</em> nothing. <em>Imagined:</em> nothing.
            <br />
            <em>Credit: Jay Young for Green Bank Observatory, from NANOGrav’s image gallery (used with credit).</em>
          </figcaption>
        </figure>
      </Section>

      <Section n={2} title="Myth, fact or still open?">
        <Label kind="quiz" />
        <p style={paragraph}>Four things people say. Open each to see what the sources say.</p>
        {statements().map((s) => (
          <details key={s.q} style={{ marginBottom: '0.5rem' }}>
            <summary style={{ cursor: 'pointer', fontWeight: 'bold' }}>{s.q}</summary>
            <p style={{ ...paragraph, marginTop: '0.5rem' }}>
              <strong>{s.verdict}</strong> {s.answer}
            </p>
          </details>
        ))}
      </Section>

      <Section n={3} title="The size of the shift: a worked sum">
        <Label kind="ours" />
        <p style={paragraph}>
          The papers give the strength of the background, not a timing shift. This page turns one into the other with a rough rule of its own: the shift is about the strength divided by 2π times the frequency.
        </p>
        <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem' }}>
          <li>
            Strength {(sum.strain * 1e15).toFixed(1)} × 10⁻¹⁵ ({NANOGRAV_15_YEAR.referenceFrequencyHz.toExponential(1)} hertz is one cycle a year, the reference frequency the paper uses).
          </li>
          <li>
            2π × frequency = {sum.twoPiF.toExponential(2)} per second, so the shift is {(sum.strain).toExponential(1)} ÷ {sum.twoPiF.toExponential(2)} = about <strong>{sum.shiftNanoseconds.toFixed(0)} nanoseconds</strong>.
          </li>
          <li>The European team’s press release says the pulses arrive “less than {sum.epta.lessThanNanoseconds} nanoseconds” off. That describes the total scatter of the timing, a different quantity, so the two are not in conflict, but treat our figure as good to within a few times.</li>
        </ul>
      </Section>

      <Section n={4} title="What has happened, and when">
        <Label kind="summary" />
        <Table head={['When', 'What', 'How it was read']} minWidth={520} rows={GUIDE_TIMELINE.map((r) => [r.when, r.what, r.how])} />
      </Section>

      <Section n={5} title="How sure are we?">
        <Label kind="ours" />
        <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem' }}>
          <li>
            <strong>Strong:</strong> the four 2023 arrays, MeerKAT and the five-array search all see something at about 2 to 4.8 sigma and none sees 5, and the pattern between pairs of pulsars is the one general relativity predicts.
          </li>
          <li>
            <strong>Weak links:</strong> each team’s sigma is its own kind of test; the strength depends on analysis settings (one paper argues they inflate it); the shift is our own rough estimate; the later items were read through summaries; and no plain page from NSF, ESA
            or the MeerKAT and FAST teams was found for this guide.
          </li>
        </ul>
      </Section>

      <Section n={6} title="Where the sources differ">
        <Label kind="sources" />
        <p style={paragraph}>
          <strong>The strength</strong> (at one cycle a year, in units of 10⁻¹⁵):
        </p>
        <Table head={['Array', 'What the paper states', 'How it was read']} minWidth={520} rows={STRENGTH_ROWS.map((r) => [r.array, r.value, r.how])} />
        <p style={{ ...paragraph, marginTop: '1rem' }}>
          <strong>How many pulsars, and for how long:</strong>
        </p>
        <Table head={['Array', 'Pulsars', 'Span']} minWidth={480} rows={PULSAR_COUNTS.map((r) => [r.array, r.pulsars, r.span])} />
        <p style={{ ...paragraph, marginTop: '1rem' }}>
          <strong>Two more differences.</strong> The shift: this page’s 12 nanoseconds against the European team’s “less than 100” (different quantities, section 3). LIGO’s first event: its own summary says the signal climbs from 35 to about 150 hertz in two tenths of a second, and the
          discovery paper’s abstract gives 35 to 250 hertz. The two ranges end at different points in the signal.
        </p>
      </Section>

      <Section n={7} title="What this guide does not tell you">
        <p style={paragraph}>
          It does not say how the teams remove each pulsar’s own noise, how many pairs of black holes there are, or what else could make the signal (cosmic strings and early-universe events are only named in the papers). It does not say whether a fifth sigma is near.
          For the sources see the list in Part 3, and for a plain account see{' '}
          <ExternalLink href="https://nanograv.org/15yr/Summary/Background">NANOGrav’s summary of the result</ExternalLink>.
        </p>
      </Section>
    </div>
  )
}
