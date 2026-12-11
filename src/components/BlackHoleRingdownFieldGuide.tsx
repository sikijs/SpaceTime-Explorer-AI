import { useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { GW250114_RINGDOWN } from '../physics/blackHoleRingdown'
import { RINGDOWN_CONFIDENCE, RINGDOWN_TIMELINE, ringdownPickerRows, ringdownSourcesDiffer } from '../physics/blackHoleRingdownGuide'
import { ExternalLink } from './TidalEffectExperiment'

// Cosmic Horizons, Experiment 19 in the specification's numbering (the learner's 18): "The ringing field guide", shown after the tutor's explanation so it gives away nothing before
// the learner has guessed (CLAUDE.md §12). Wording: docs/audit/cosmic-horizons/19-reaudit-draft-wording.md (owner's "all defaults", 2026-12-11). Numbers come from the physics modules
// (§9). Read on 2026-12-11: arXiv:2509.08099 and arXiv:2605.03576 (both versions) as raw arXiv HTML; Berti, Cardoso and Will's Table 8 as raw HTML; LIGO Caltech's news release and image
// page as raw page text; the later 2026 papers as abstracts only. The two pictures were opened and looked at (the overtone plot by the assistant); the captions describe the files. Our
// own wording, not from a source: section 3 and section 5.

const GUIDE = '#7c3aed'
const TEAL = '#2dd4bf'
const BASE = import.meta.env.BASE_URL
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

function Label({ kind }: { kind: 'page-numbers' | 'quiz' | 'summary' | 'ours' | 'picture' | 'sources' }) {
  const map = {
    'page-numbers': ['Figures from this page’s own formula and the papers it uses', '#7c3aed'],
    quiz: ['Statements people make, checked against the sources', '#b45309'],
    summary: ['What the sources say, in our words', '#0369a1'],
    ours: ['Our own explanation, not a source’s', '#be185d'],
    picture: ['Picture from LIGO, with its credit', '#0f766e'],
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
export const RINGDOWN_GUIDE_LINKS: Record<string, LinkData> = {
  release: { href: 'https://www.ligo.caltech.edu/news/ligo20250910', label: 'LIGO Caltech: Ten Years Later, LIGO is a Black-Hole Hunting Machine (10 September 2025)', what: 'the plain official release; it says the final black hole “vibrates like a struck bell” and describes the two tones.' },
  overtones: { href: 'https://www.ligo.caltech.edu/image/ligo20250910d', label: 'LIGO: “GW250114 Overtones”', what: 'the image page for the plot in section 1.' },
  caltech: { href: 'https://pma.caltech.edu/news/physicists-to-listen-closely-to-black-holes-ring', label: 'Caltech: Physicists to Listen Closely to Black Holes Ring (May 2023)', what: 'a short plain account of why a ringing black hole has several tones, written before GW250114.' },
  paper: { href: 'https://arxiv.org/abs/2509.08099', label: 'LIGO, Virgo and KAGRA: Black hole spectroscopy and tests of general relativity with GW250114 (Physical Review Letters 136, 041403)', what: 'the paper, for scientists.' },
  berti: { href: 'https://arxiv.org/abs/gr-qc/0512160', label: 'Berti, Cardoso and Will (2006)', what: 'the paper whose Table 8 gives this page’s formula, for scientists.' },
  reanalysis: { href: 'https://arxiv.org/abs/2605.03576', label: 'Suzuki and others: Ringdown analysis of GW250114 with orthonormal modes (Physical Review D 114, 044099)', what: 'the 2026 re-analysis, for scientists; read in both versions.' },
  freely: { href: 'https://arxiv.org/abs/2611.26591', label: '“Which black hole modes ring freely?” (19 November 2026)', what: 'a new paper questioning whether the second tone is a free ringing, for scientists (abstract read).' },
}

function GuideLinks({ ids }: { ids: string[] }) {
  return (
    <div style={{ marginTop: '0.75rem', fontSize: '0.875rem' }}>
      <strong>Want to know more?</strong>
      <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.25rem' }}>
        {ids.map((id) => (
          <li key={id}>
            <ExternalLink href={RINGDOWN_GUIDE_LINKS[id].href}>{RINGDOWN_GUIDE_LINKS[id].label}</ExternalLink>: {RINGDOWN_GUIDE_LINKS[id].what}
          </li>
        ))}
      </ul>
    </div>
  )
}

function Figure({ src, alt, width, height, children }: { src: string; alt: string; width: number; height: number; children: ReactNode }) {
  return (
    <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
      <img src={`${BASE}images/cosmic-horizons-19/${src}`} alt={alt} width={width} height={height} loading="lazy" decoding="async" style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px' }} />
      <figcaption style={captionStyle}>{children}</figcaption>
    </figure>
  )
}

// ---- 1. Pictures ----
function Pictures() {
  return (
    <div>
      <p style={paragraph}>This picture was kept until now, because it shows how the ringing fades. It has its credit and a line saying what is real and what is imagined. (The artist’s picture is at the top of the page.)</p>
      <Figure
        src="ligo-gw250114-overtones-plot.jpg"
        width={1396}
        height={1088}
        alt="A dark blue chart with a white frame. A blue wavy line labelled Fundamental tone rises to a peak and then swings up and down with smaller and smaller swings. A yellow line labelled Overtone starts higher, drops quickly and flattens out after about one swing. The frame has tick marks but no numbers."
      >
        <strong>Two tones, drawn side by side.</strong> A drawing from LIGO that shows the ringing of the black hole as two tones added together. The blue line is the main tone (LIGO calls it the “fundamental tone”). The yellow line is the second tone (the “overtone”).
        <br />
        <em>Credit: LIGO Caltech’s image page “GW250114 Overtones” (credit line: Courtesy Caltech/MIT/LIGO Laboratory, under LIGO’s Image Use Policy). Its own page labels it “artwork”, and the frame carries no numbers.</em>
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> the blue line. <strong>What it means:</strong> the main tone keeps swinging, with each swing a little smaller than the one before. <strong>Why it matters:</strong> this is the tone that the experiment measured to a few percent.
        <br />
        &bull; <strong>Look at</strong> the yellow line. <strong>What it means:</strong> the second tone starts stronger but dies away within about one swing. <strong>Why it matters:</strong> it is over so fast that it is hard to measure, which is why the second tone is the weaker evidence.
        <br />
        &bull; <strong>Look at</strong> the empty frame. <strong>What it means:</strong> the drawing has no numbers on its axes. <strong>Why it matters:</strong> it shows the idea only. The measured numbers are in Part 3.
        <br />
        <strong>Where the picture comes from.</strong> <em>Imagined (drawn to show an idea):</em> all of it. <em>Measured:</em> nothing is read from it. <em>Calculated here:</em> nothing.
      </Figure>
    </div>
  )
}

// ---- 2. Quiz ----
function quiz(): Array<{ q: string; verdict: string; answer: ReactNode }> {
  const d = ringdownSourcesDiffer()
  const c = RINGDOWN_CONFIDENCE
  return [
    {
      q: '“The pitch the detectors recorded is the pitch the black hole rang at.”',
      verdict: 'Not quite',
      answer: (
        <>The detectors recorded about {fmt(GW250114_RINGDOWN.measuredFrequencyHz)} Hz. This page’s formula gives about {fmt(d.ownFrameHz)} Hz in the black hole’s own frame. The signal crossed the expanding universe and arrived stretched by a factor of {fmt(d.ratio, 2)}, so its pitch was lower: {fmt(d.ownFrameHz)} ÷ {fmt(d.ratio, 2)} is about {fmt(d.detectorHz)} Hz. They agree once the stretch is allowed for.</>
      ),
    },
    {
      q: '“Two tones were heard, so the second is as certain as the first.”',
      verdict: 'No',
      answer: (
        <>The main tone matches the prediction to within a few percent. The second tone is non-zero at {c.secondToneSigma} sigma at {c.secondToneStartTM} light-crossing times after the peak, and the paper notes that the model “may be fitting other content” at some times. Two analyses put its significance at {c.secondToneEarlierPercent} percent and {c.secondToneLaterPercent} percent, which are not the same kind of number as sigma. “Sigma” is a measure of how far a result is from “nothing there”: the bigger, the harder it is to explain by chance.</>
      ),
    },
    {
      q: '“The ringing proved that a black hole has no features beyond mass and spin.”',
      verdict: 'Not proved',
      answer: (
        <>It <strong>tested</strong> a prediction of general relativity, for one black hole, and the prediction passed at the precision the data allow: a few percent for the main tone, tens of percent for the second. Differences smaller than that could still hide. A November 2026 paper also questions whether the second tone is a free ringing at all.</>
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

// ---- 4. Pitch picker ----
function PitchPicker() {
  const rows = ringdownPickerRows()
  const [index, setIndex] = useState(0)
  const row = rows[index]
  const r = row.ringing
  return (
    <div>
      <p style={paragraph}>
        The pitch of a black hole’s main tone is f = (1.5251 − 1.1568 × (1 − spin)<sup>0.1292</sup>) ÷ (2π × G M ÷ c³). Here M is the mass, G and c are two constants of nature, and G M ÷ c³ is the time light takes to cross a distance of G M ÷ c². Choose a black hole to see each step. All three have GW250114’s spin.
      </p>
      <div>
        {rows.map((x, i) => (
          <button key={x.id} type="button" className={`toggle-button${i === index ? ' is-selected' : ''}`} onClick={() => setIndex(i)} style={{ marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.4rem 0.9rem', fontSize: '0.875rem' }}>
            {x.label}
          </button>
        ))}
      </div>
      <table style={{ borderCollapse: 'collapse', fontSize: '0.875rem', width: '100%' }}>
        <tbody>
          <tr><th style={cell}>Mass</th><td style={cell}>{fmt(r.massSolar)} times the Sun’s mass</td></tr>
          <tr><th style={cell}>Spin</th><td style={cell}>{r.spin}</td></tr>
          <tr><th style={cell}>G M ÷ c³</th><td style={cell}>{fmt(row.lightCrossingTimeMs, 4)} ms</td></tr>
          <tr><th style={cell}>1.5251 − 1.1568 × (1 − spin)<sup>0.1292</sup></th><td style={cell}>{fmt(row.dimensionlessPitch, 4)}</td></tr>
          <tr><th style={cell}>Pitch, in the black hole’s own frame</th><td style={cell}>about {fmt(r.frequencyHz)} Hz</td></tr>
          <tr><th style={cell}>Fade time (to 1/e), own frame</th><td style={cell}>about {fmt(r.dampingTimeMs, 2)} ms, which is {fmt(r.swingsToFade, 2)} swings</td></tr>
          <tr><th style={cell}>At the detectors (stretched by {fmt(1 + GW250114_RINGDOWN.redshift, 2)})</th><td style={cell}>about {fmt(row.detectedFrequencyHz)} Hz and {fmt(row.detectedDampingTimeMs, 2)} ms</td></tr>
        </tbody>
      </table>
      <p style={{ ...captionStyle, marginBottom: 0 }}>
        Doubling the mass halves the pitch and doubles the fade time, but the number of swings stays the same: that is why the 10-Sun and 100-Sun rows have different pitches and the same {fmt(r.swingsToFade, 2)} swings. The two other rows are imagined for the question; only the first was recorded.
      </p>
    </div>
  )
}

// ---- 5. Where sources differ ----
function differRows(): Array<[string, string, string, string]> {
  const d = ringdownSourcesDiffer()
  return [
    ['The second tone’s earlier figure', `${d.earlierV1} percent (version 1 of the re-analysis, and the arXiv listing’s abstract)`, `${d.earlierV2} percent (version 2, 28 August 2026, and the published version)`, 'this page uses the later version; the arXiv listing’s abstract was not updated.'],
    ['How sure the second tone is', `${RINGDOWN_CONFIDENCE.secondToneSigma} sigma at ${RINGDOWN_CONFIDENCE.secondToneStartTM} light-crossing times (the LIGO paper)`, `${RINGDOWN_CONFIDENCE.secondToneLaterPercent} percent (the re-analysis, a different method and prior)`, 'two kinds of number, so they are not compared; the 99.9 percent depends on the method’s own choices.'],
    ['The pitch', `about ${fmt(d.ownFrameHz)} Hz (the black hole’s own frame; this page’s formula)`, `about ${fmt(GW250114_RINGDOWN.measuredFrequencyHz)} Hz (at the detectors; the paper)`, `the same black hole; one is stretched by ${fmt(d.ratio, 2)}.`],
  ]
}

export function BlackHoleRingdownFieldGuide() {
  const c = RINGDOWN_CONFIDENCE
  return (
    <div id="black-hole-ringing-field-guide" style={{ marginTop: '3rem' }}>
      <div style={{ paddingTop: '1.5rem', borderTop: `6px solid ${GUIDE}` }}>
        <h3 style={{ margin: '0 0 0.5rem', color: GUIDE }}>The ringing field guide</h3>
        <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
          You have seen the result and talked it through. This guide is for reading on: more pictures, what the second tone is, how the pitch is worked out, what each source says, and how sure anyone can be. It opens after the tutor’s explanation so that it gives nothing away before you have guessed.
        </p>
      </div>

      <Section n={1} title="Picture">
        <Label kind="picture" />
        <Pictures />
        <GuideLinks ids={['release', 'overtones']} />
      </Section>

      <Section n={2} title="Myth, fact or still a mystery?">
        <Label kind="quiz" />
        <p style={paragraph}>Three things people say. Think first, then press the button.</p>
        <MythQuiz />
        <GuideLinks ids={['paper', 'reanalysis']} />
      </Section>

      <Section n={3} title="What is a second tone?">
        <Label kind="ours" />
        <p style={paragraph}>
          A struck bell rings with a low main note and, above it, quieter notes that fade sooner. A black hole’s ringing works the same way: a main tone, and a second tone, the “overtone”, that is stronger at the start but fades faster. The picture in section 1 shows the idea. In GW250114 the main tone lasts only about one swing (Part 3), and the second tone fades faster still, which is why it is so hard to measure: there is almost nothing left to measure by the time it can be told apart from noise.
        </p>
        <p style={paragraph}>
          The second tone is useful because general relativity says its pitch and fade also depend only on the same two numbers, the mass and the spin. So it is a second, independent check on them. The catch is the one just described: it is weaker evidence.
        </p>
        <GuideLinks ids={['caltech', 'freely']} />
      </Section>

      <Section n={4} title="How the pitch is worked out">
        <Label kind="page-numbers" />
        <PitchPicker />
        <p style={{ ...captionStyle, marginBottom: 0 }}>
          The formula is a fit to numerical results (Berti, Cardoso and Will, 2006, Table 8). Its largest error is {c.fitMaxErrorPitchPercent} percent for the pitch and {c.fitMaxErrorQualityPercent} percent for the fade, for spins from 0 to 0.99.
        </p>
        <GuideLinks ids={['berti']} />
      </Section>

      <Section n={5} title="What has happened, and when">
        <Label kind="summary" />
        <p style={paragraph}>The theory, the signal and the papers, oldest first. Each line names where it comes from and how we read it.</p>
        <ol style={{ listStyle: 'none', margin: '0.5rem 0', padding: '0 0 0 1rem', borderLeft: `3px solid ${GUIDE}` }}>
          {RINGDOWN_TIMELINE.map((e) => (
            <li key={e.sortKey} style={{ margin: '0 0 0.6rem', fontSize: '0.875rem' }}>
              <strong style={{ color: GUIDE }}>{e.when}.</strong> {e.what}{' '}
              <span style={{ color: 'var(--text-muted)' }}>({e.source}; read: {e.readHow})</span>
            </li>
          ))}
        </ol>
        <GuideLinks ids={['release', 'paper', 'reanalysis']} />
      </Section>

      <Section n={6} title="How sure are we?">
        <Label kind="ours" />
        <p style={paragraph}>
          <strong>Strong:</strong> a very clear signal, a main tone whose pitch and fade match the prediction to within a few percent, and a published paper. A second independent analysis (October 2026) agrees about the main tone.
        </p>
        <p style={paragraph}><strong>Weak links, said plainly:</strong></p>
        <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem', lineHeight: 1.6 }}>
          <li>One event.</li>
          <li>The second tone is only {c.secondToneSigma} sigma at {c.secondToneStartTM} light-crossing times, and a paper from 19 November 2026 questions what it is.</li>
          <li>The {c.secondToneLaterPercent} percent figure comes from one method and its own choices, not a sigma.</li>
          <li>This page’s formula is a fit with a small error of its own ({c.fitMaxErrorPitchPercent} and {c.fitMaxErrorQualityPercent} percent at most).</li>
          <li>The full published text of the LIGO paper (only its abstract page at the journal) and of the 2026 re-analysis was not read; the arXiv text of both was. The November paper and the October analysis were read only as abstracts.</li>
        </ul>
        <p style={paragraph}>
          <strong>What would settle it, as questions.</strong> Will another loud event give the same match? Will a model of the second tone that includes the infalling matter agree with the free-ringing model? Will a better measurement of the second tone appear?
        </p>
      </Section>

      <Section n={7} title="Where the sources differ">
        <Label kind="sources" />
        <div style={{ overflowX: 'auto' }}>
          <table style={{ borderCollapse: 'collapse', fontSize: '0.875rem', width: '100%' }}>
            <thead>
              <tr><th style={cell}>Matter</th><th style={cell}>One source</th><th style={cell}>Another</th><th style={cell}>How this page treats it</th></tr>
            </thead>
            <tbody>
              {differRows().map((row) => (
                <tr key={row[0]}>
                  <th style={cell}>{row[0]}</th>
                  <td style={cell}>{row[1]}</td>
                  <td style={cell}>{row[2]}</td>
                  <td style={cell}>{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <GuideLinks ids={['reanalysis', 'paper']} />
      </Section>

      <Section n={8} title="What this guide does not tell you">
        <p style={paragraph}>Whether the second tone is a free ringing; the published numbers of the LIGO paper’s final text; any ringing of a black hole other than the one GW250114 made; or any result after December 2026.</p>
      </Section>
    </div>
  )
}
