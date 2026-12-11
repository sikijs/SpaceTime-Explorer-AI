import { useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { GW250114, radiatedSolar } from '../physics/horizonAreaLaw'
import { AREA_LAW_CONFIDENCE, AREA_LAW_TIMELINE, areaPickerRows, pickerTotals, roundedPressRatio } from '../physics/horizonAreaGuide'
import { ExternalLink } from './TidalEffectExperiment'

// Cosmic Horizons, Experiment 18 in the specification's numbering (the learner's 17): "The black hole area field guide", shown after the tutor's explanation so it gives away
// nothing before the learner has guessed (CLAUDE.md §12). Wording: docs/audit/cosmic-horizons/18-reaudit-field-guide-draft.md (owner's "all defaults", 2026-12-11). Numbers come
// from the physics modules (§9). Read on 2026-12-11: the area-law paper as raw arXiv HTML; LIGO Caltech's news release as raw page text; the 2026 papers as abstracts or search
// summaries. The two pictures were opened and looked at; the captions describe the files. LIGO's Image Use Policy was read only through a summarising tool, so no licence name is
// claimed. The distance (1.14 against LIGO's 1.3 billion light-years) is left as the owner's open decision and is shown as a "left unchanged" row. Our own wording, not from a
// source: the picture remarks marked "ours", quiz readings 1 and 4's framing, section 3's note, and section 5.

const GUIDE = '#7c3aed'
const TEAL = '#2dd4bf'
const BASE = import.meta.env.BASE_URL
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' }
const cell = { padding: '0.45rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const, verticalAlign: 'top' as const }
const thousands = (n: number) => Math.round(n).toLocaleString('en-US')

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
    picture: ['Pictures from LIGO, with their credits', '#0f766e'],
    sources: ['What the sources say, side by side', '#0369a1'],
  } as const
  const [text, color] = map[kind]
  return (
    <span style={{ display: 'inline-block', marginBottom: '0.5rem', marginRight: '0.5rem', padding: '0.1rem 0.5rem', fontSize: '0.75rem', fontWeight: 'bold', color: '#fff', backgroundColor: color, borderRadius: '4px' }}>
      {text}
    </span>
  )
}

// ---- the links (pages read on 2026-12-11) ----
interface LinkData {
  href: string
  label: string
  what: string
}
export const AREA_GUIDE_LINKS: Record<string, LinkData> = {
  release: { href: 'https://www.ligo.caltech.edu/news/ligo20250910', label: 'LIGO Caltech: Ten Years Later, LIGO is a Black-Hole Hunting Machine (10 September 2025)', what: 'the plain official release, with the plot near the top of the page and the chart in section 1.' },
  artwork: { href: 'https://www.ligo.caltech.edu/image/ligo20250910a', label: 'LIGO: “A Cosmic Symphony Revealed”', what: 'the artist’s picture in section 1, on LIGO’s image page.' },
  simulation: { href: 'https://www.ligo.caltech.edu/video/ligo20250910v2', label: 'LIGO: GW250114 numerical-relativity simulation (video)', what: 'a computer simulation of the merger, as LIGO describes it (we did not watch it).' },
  paper: { href: 'https://arxiv.org/abs/2509.08054', label: 'LIGO, Virgo and KAGRA: GW250114, testing Hawking’s area law and the Kerr nature of black holes', what: 'the paper (Physical Review Letters), for scientists.' },
  prasad: { href: 'https://arxiv.org/abs/2603.05835', label: 'Prasad (March 2026)', what: 'an independent re-analysis, 4.61 sigma, for scientists (abstract read).' },
  boson: { href: 'https://arxiv.org/abs/2610.36162', label: 'Vangstein and Moore (October 2026)', what: 'why the test depends on a model, for scientists (abstract read).' },
  birmingham: { href: 'https://www.birmingham.ac.uk/news/2025/hawking-and-kerr-black-hole-theories-confirmed-by-gravitational-wave', label: 'University of Birmingham: Hawking and Kerr black hole theories confirmed by gravitational wave', what: 'a plain news release with the areas in everyday comparisons.' },
}

function GuideLinks({ ids }: { ids: string[] }) {
  return (
    <div style={{ marginTop: '0.75rem', fontSize: '0.875rem' }}>
      <strong>Want to know more?</strong>
      <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.25rem' }}>
        {ids.map((id) => (
          <li key={id}>
            <ExternalLink href={AREA_GUIDE_LINKS[id].href}>{AREA_GUIDE_LINKS[id].label}</ExternalLink>: {AREA_GUIDE_LINKS[id].what}
          </li>
        ))}
      </ul>
    </div>
  )
}

// ---- 1. Pictures ----
function Figure({ src, alt, width, height, children }: { src: string; alt: string; width: number; height: number; children: ReactNode }) {
  return (
    <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
      <img src={`${BASE}images/cosmic-horizons-18/${src}`} alt={alt} width={width} height={height} loading="lazy" decoding="async" style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px' }} />
      <figcaption style={captionStyle}>{children}</figcaption>
    </figure>
  )
}

function Pictures() {
  return (
    <div>
      <p style={paragraph}>These pictures were kept until now. Each has its credit and a line saying what is real and what is imagined.</p>
      <Figure
        src="ligo-cosmic-symphony-artwork-simonnet.jpg"
        width={1200}
        height={1200}
        alt="A swirl of orange, blue, purple and brown threads wound round and round like a whirlpool, with a small round black dot near the centre and golden ribbons of light curling across the lower left."
      >
        <strong>What an artist imagines.</strong> An artist’s picture of a black hole and the waves that its collision sent out. The black dot is the black hole; the swirling threads stand for the waves and the twisting of space round it. No telescope can see anything like this: a black hole is far too small and far away, and the picture is <strong>imagined</strong>, though it was made for this very signal. (The reading of the dot and the threads is ours, from the look of the picture.)
        <br />
        <em>Credit: Aurore Simonnet (SSU/EdEon)/LVK/URI, from LIGO Caltech’s image page, shown here at a smaller size.</em>
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> the black dot at the centre. <strong>What it means:</strong> the artist’s black hole, drawn as a round dark spot. <strong>Why it matters:</strong> the area this experiment is about is the area of the surface of such a dot.
        <br />
        &bull; <strong>Look at</strong> the swirling threads. <strong>What it means:</strong> the artist’s idea of the gravitational waves. <strong>Why it matters:</strong> the waves are what the detectors heard; they carry the information about the masses and spins.
        <br />
        <strong>Where the picture comes from.</strong> <em>Imagined:</em> all of it. <em>Measured:</em> nothing. <em>Calculated here:</em> nothing.
      </Figure>
      <Figure
        src="ligo-10-years-of-lvk-mergers-chart.jpg"
        width={1600}
        height={900}
        alt="A black chart with four coloured panels labelled Run 1 (18 weeks), Run 2 (38 weeks), Run 3 (47 weeks) and Run 4 (about 90 weeks). The vertical axis is distance or lookback time in billions of light-years. Each circle is one detection: a handful in Run 1, many in Run 4, with hollow pale-blue circles marking unreleased data. A key gives circle size as total initial mass and colour as signal strength, from blue to orange. One large orange-yellow circle sits low in the Run 4 panel."
      >
        <strong>Ten years of black hole mergers.</strong> LIGO’s chart of every merger detected by the LIGO, Virgo and KAGRA network, panel by panel for each observing run. Each circle is one detection: bigger circles are heavier black holes, bluer circles are fainter signals and orange ones are the strongest, and the height says how far away. The hollow circles are detections from the latest run that have not been released yet. The orange circle low in the last panel is the loudest signal of all, which, according to LIGO’s page, is GW250114.
        <br />
        <em>Credit: LIGO/Caltech/MIT/R. Hurt (IPAC), from LIGO Caltech’s news release of 10 September 2025, shown here at a smaller size.</em>
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> how few circles there are in Run 1 and how many in Run 4. <strong>What it means:</strong> the detectors found a handful of mergers in their first run and hundreds in their latest. <strong>Why it matters:</strong> a loud, clean signal like GW250114 is rare, which is why one event was used for this test.
        <br />
        &bull; <strong>Look at</strong> the orange circle. <strong>What it means:</strong> the strongest signal in the chart. <strong>Why it matters:</strong> it is the one this experiment’s test rests on.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> real detections by the LVK network. <em>Calculated here:</em> nothing. <em>Imagined:</em> nothing.
      </Figure>
    </div>
  )
}

// ---- 2. Quiz ----
function quiz(): Array<{ q: string; verdict: string; answer: ReactNode }> {
  const c = AREA_LAW_CONFIDENCE
  return [
    {
      q: '“A black hole that loses mass must lose area.”',
      verdict: 'False, here',
      answer: (
        <>The merged black hole weighed about {radiatedSolar().toFixed(1)} Suns less than the two that made it, yet its horizon area was larger, not smaller. Mass and area are different things: the area also depends on the spin, and the new black hole spins (at {GW250114.finalSpin}). (Ours, from this page’s own numbers.)</>
      ),
    },
    {
      q: '“This event proved Hawking’s theorem.”',
      verdict: 'Not quite',
      answer: (
        <>Hawking’s theorem is a result of general relativity, with conditions. This event <strong>tested</strong> whether nature obeys it, at {c.mainSigma} sigma for the main analysis. A test that passes is evidence, not a proof.</>
      ),
    },
    {
      q: '“The result is certain.”',
      verdict: 'No',
      answer: (
        <>The paper gives {c.mainSigma} sigma (LIGO’s press pages say {c.pressPercent} percent), and the paper itself warns that figures out beyond about {c.tailWarningSigma} sigma in the tail are not reliable to the last digit. One event is also not many.</>
      ),
    },
    {
      q: '“Any merger of any compact objects must make a bigger area.”',
      verdict: 'False',
      answer: (
        <>The paper says the area law “relies on three conditions”: a rule about energy, that the objects are black holes, and general relativity. It adds that alternative compact objects could violate it, and a 2026 paper (abstract read) says merging boson stars, which have no horizons, can pass the test to about {c.bosonStarPercent} percent.</>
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

// ---- 3. Area picker ----
function AreaPicker() {
  const rows = areaPickerRows()
  const totals = pickerTotals()
  const [index, setIndex] = useState(0)
  const r = rows[index].steps
  const fmt = (n: number, digits = 2) => n.toLocaleString('en-US', { maximumFractionDigits: digits })
  return (
    <div>
      <p style={paragraph}>
        The paper gives one formula for the area of a black hole’s horizon: A = 16π × (G M ÷ c²)² × h, where M is its mass, G and c are two constants of nature, and h depends on the spin (h is 1 for no spin and a little smaller for a faster spin: h = (1 + √(1 − spin²)) ÷ 2). Pick a black hole to see the sum worked.
      </p>
      <div>
        {rows.map((row, i) => (
          <button key={row.id} type="button" className={`toggle-button${i === index ? ' is-selected' : ''}`} onClick={() => setIndex(i)} style={{ marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.35rem 0.8rem', fontSize: '0.8125rem' }}>
            {row.label}
          </button>
        ))}
      </div>
      <table style={{ borderCollapse: 'collapse', fontSize: '0.875rem', width: '100%' }}>
        <tbody>
          <tr><th style={cell}>Mass</th><td style={cell}>{r.massSolar} times the Sun’s mass{rows[index].id === 'merged' ? '' : ', with no spin (this page’s simplification)'}</td></tr>
          <tr><th style={cell}>Spin</th><td style={cell}>{r.spin}</td></tr>
          <tr><th style={cell}>G M ÷ c²</th><td style={cell}>{fmt(r.gmKm)} km</td></tr>
          <tr><th style={cell}>(G M ÷ c²)²</th><td style={cell}>{fmt(r.gmSquaredKm2, 0)} km²</td></tr>
          <tr><th style={cell}>16π</th><td style={cell}>{fmt(r.sixteenPi)}</td></tr>
          <tr><th style={cell}>h</th><td style={cell}>{fmt(r.h, 3)}</td></tr>
          <tr><th style={cell}>Horizon area</th><td style={cell}>about {thousands(r.areaKm2)} km²</td></tr>
        </tbody>
      </table>
      <p style={{ ...paragraph, marginTop: '0.75rem' }}>
        <strong>Added up.</strong> The two before: about {thousands(totals.beforeKm2)} km². The one after: about {thousands(totals.afterKm2)} km². The ratio is {totals.ratio.toFixed(2)}. The press figures give {thousands(GW250114.pressAreaBeforeKm2)} and {thousands(GW250114.pressAreaAfterKm2)}, which round our numbers, and their ratio is {roundedPressRatio().toFixed(2)}.
      </p>
      <p style={{ ...captionStyle, marginBottom: 0 }}>
        The paper’s initial spins are only upper limits (about 0.24 and 0.26); with them the area before would be about {totals.spinsLowerBeforeByPercent.toFixed(1)} percent lower. The paper prints no areas, only the formula (its Equation 1). These areas are our arithmetic on its masses and spins. No row is the answer, and none is your guess.
      </p>
    </div>
  )
}

// ---- 6. Where sources differ ----
const DISAGREE: Array<[string, string, string, string]> = [
  ['How much more area', 'about 57 percent (this page’s formula, from the paper’s masses)', 'about 67 percent (press figures, 400,000 over 240,000)', 'the same measurement; the press rounds; the page uses 57'],
  ['How sure', '4.4 sigma (the paper)', '99.999 percent (LIGO’s press pages)', 'the same number written two ways'],
  ['The size of the area', '“the size of the United Kingdom” for the area before (Birmingham)', 'the final area compared with Sweden (Birmingham) or California (LIGO), both near 400,000 km²', 'the page says “roughly”'],
  ['The distance', '“about 1.14 billion light-years” (this page, from a summary of the paper’s supplement)', '“about 1.3 billion light-years” for both events (LIGO’s plot caption)', 'left unchanged, pending the owner’s decision'],
]

export function HorizonAreaFieldGuide() {
  return (
    <div id="black-hole-area-field-guide" style={{ marginTop: '3rem' }}>
      <div style={{ paddingTop: '1.5rem', borderTop: `6px solid ${GUIDE}` }}>
        <h3 style={{ margin: '0 0 0.5rem', color: GUIDE }}>The black hole area field guide</h3>
        <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
          You have seen the result and talked it through. This guide is for reading on: more pictures, where the areas come from, what each source says, and how sure anyone can be. It opens after the tutor’s explanation, so nothing here gives away what you were asked to predict. Everything is as of December 2026, and this is a field that is still moving. A label on each section says what it holds. Every link opens in a new tab and was read on 11 December 2026, the paper and LIGO’s release as text and the 2026 papers as abstracts or through a summarising tool, not word for word.
        </p>
      </div>

      <Section n={1} title="Pictures">
        <Label kind="picture" />
        <Pictures />
        <GuideLinks ids={['release', 'artwork', 'simulation']} />
      </Section>

      <Section n={2} title="Myth, fact or still a mystery?">
        <Label kind="quiz" />
        <p style={paragraph}>Four things people say. Think first, then press the button.</p>
        <MythQuiz />
        <GuideLinks ids={['paper', 'prasad', 'boson']} />
      </Section>

      <Section n={3} title="Where the area comes from">
        <Label kind="page-numbers" />
        <AreaPicker />
        <GuideLinks ids={['paper', 'birmingham']} />
      </Section>

      <Section n={4} title="What has happened, and when">
        <Label kind="summary" />
        <p style={paragraph}>The theorem, the signals and the papers, oldest first. Each line names where it comes from and how we read it.</p>
        <ol style={{ listStyle: 'none', margin: '0.5rem 0', padding: '0 0 0 1rem', borderLeft: `3px solid ${GUIDE}` }}>
          {AREA_LAW_TIMELINE.map((e) => (
            <li key={e.sortKey} style={{ margin: '0 0 0.6rem', fontSize: '0.875rem' }}>
              <strong style={{ color: GUIDE }}>{e.when}.</strong> {e.what}{' '}
              <span style={{ color: 'var(--text-muted)' }}>({e.source}; read: {e.readHow})</span>
            </li>
          ))}
        </ol>
        <GuideLinks ids={['release', 'paper', 'prasad']} />
      </Section>

      <Section n={5} title="How sure are we?">
        <Label kind="ours" />
        <p style={paragraph}>
          <strong>Strong:</strong> a signal with the highest signal-to-noise ever reported (about {GW250114.signalToNoise}); masses and spins fitted with small give-or-takes; the area increase at {AREA_LAW_CONFIDENCE.mainSigma} sigma, and at least {AREA_LAW_CONFIDENCE.everyCutAtLeastSigma} sigma however the signal is cut; and {AREA_LAW_CONFIDENCE.independentSigma} sigma by an independent group (abstract).
        </p>
        <p style={paragraph}><strong>Weak links, said plainly:</strong></p>
        <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem', lineHeight: 1.6 }}>
          <li>One event.</li>
          <li>The paper’s warning about tails beyond about {AREA_LAW_CONFIDENCE.tailWarningSigma} sigma.</li>
          <li>The test assumes the objects are black holes in general relativity (the boson-star paper).</li>
          <li>The initial spins are only upper limits.</li>
          <li>This page’s areas are our arithmetic, not the paper’s numbers.</li>
          <li>The 2026 papers were read as abstracts.</li>
        </ul>
        <p style={paragraph}>
          <strong>What would settle it, as questions.</strong> Will another loud event give the same result? Will a louder event ever break it? Can a test be built that does not assume the objects are black holes? No answer is predicted here.
        </p>
      </Section>

      <Section n={6} title="Where the sources differ">
        <Label kind="sources" />
        <div style={{ overflowX: 'auto' }}>
          <table style={{ borderCollapse: 'collapse', fontSize: '0.875rem', width: '100%' }}>
            <thead>
              <tr><th style={cell}>Matter</th><th style={cell}>One source</th><th style={cell}>Another</th><th style={cell}>How this page treats it</th></tr>
            </thead>
            <tbody>
              {DISAGREE.map((row) => (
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
        <GuideLinks ids={['release', 'birmingham', 'paper']} />
      </Section>

      <Section n={7} title="What this guide does not tell you">
        <p style={paragraph}>Whether the area law holds in every case; what the 2026 papers say beyond their abstracts; the paper’s own numbers beyond what is quoted here; or any result after December 2026 (the final catalogue of this observing run was expected in December 2026).</p>
      </Section>
    </div>
  )
}
