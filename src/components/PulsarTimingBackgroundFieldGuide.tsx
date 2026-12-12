import type { CSSProperties, ReactNode } from 'react'
import { PUBLISHED_RESULTS, NANOGRAV_15_YEAR } from '../physics/pulsarTimingBackground'
import { GUIDE_TIMELINE, PULSAR_COUNTS, STRENGTH_ROWS, WIDE_PAIR, shiftWorkedSum, widePairSum } from '../physics/pulsarTimingBackgroundGuide'
import { ExternalLink } from './TidalEffectExperiment'

// Cosmic Horizons, Experiment 22 in the specification's numbering (the learner's 21): the field guide, shown after the tutor's explanation so it gives away nothing before the
// learner has guessed (CLAUDE.md §12). Wording: docs/audit/cosmic-horizons/22-reaudit-draft-wording.md (owner's "all defaults", 2026-12-11). Numbers come from the physics modules (§9).
// Read as full text on 2026-12-11: the NANOGrav, EPTA, PPTA and CPTA papers, the MeerKAT first-search paper and the five-array search (version 4). Read through page summaries only: the
// criticism of the amplitude, the Fermi and Indian-array limits and the 2026 review. Our own wording, not from a source: section 3's worked sum and section 5.

const GUIDE = '#7c3aed'
const commas = (x: number): string => Math.round(x).toLocaleString('en-US')
// 1.31e-15 as "1.3 × 10⁻¹⁵", so that a learner can read it.
const SUPERSCRIPT: Record<string, string> = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' }
const sci = (x: number, digits = 1): string => {
  const [m, e] = x.toExponential(digits).split('e')
  return `${m} × 10${[...String(Number(e))].map((c) => SUPERSCRIPT[c] ?? c).join('')}`
}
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
  const wide = widePairSum()
  return (
    <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: `6px solid ${GUIDE}` }}>
      <h3 style={{ margin: '0 0 0.5rem', color: GUIDE }}>Field guide: the hum, the clocks and what we know</h3>
      <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
        <strong>What we are about to do.</strong> You have guessed, watched, read the results and heard the tutor. This guide gathers what is left in eight short sections, each marked with where its words come from. Nothing here changes the results.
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
            Strength {(sum.strain * 1e15).toFixed(1)} × 10⁻¹⁵ ({sci(NANOGRAV_15_YEAR.referenceFrequencyHz)} hertz is one cycle a year, the reference frequency the paper uses).
          </li>
          <li>
            2π × frequency = {sci(sum.twoPiF, 2)} per second, so the shift is {sci(sum.strain)} ÷ {sci(sum.twoPiF, 2)} = about <strong>{sum.shiftNanoseconds.toFixed(0)} nanoseconds</strong>.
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

      <Section n={7} title="Before a pair can hum: two black holes still far apart">
        <Label kind="summary" />
        <Label kind="ours" />
        <p style={paragraph}>The hum in this experiment comes from pairs of supermassive black holes that are close enough to circle each other in a few years. This section shows a real pair that is not close enough yet.</p>
        <figure style={{ margin: '0 0 0.75rem', padding: 0 }}>
          <img
            src={`${import.meta.env.BASE_URL}images/cosmic-horizons-22/chandra-two-black-holes.jpg`}
            alt="An artist's picture of two thick red clouds of gas and dust in space, one large at lower left and one smaller farther away at upper right. Through the middle of each, a thin white beam shoots out in two opposite directions. At lower right is a small dark box with three purple blobs, labelled X-ray and infrared."
            width={1600}
            height={1067}
            decoding="async"
            style={{ display: 'block', maxWidth: '640px', width: '100%', height: 'auto', borderRadius: '6px' }}
          />
          <figcaption style={captionStyle}>
            <strong>An artist’s picture of a real pair of black holes, {wide.separationLightYears} light-years apart.</strong> NASA’s Chandra X-ray Observatory and the European Very Large Telescope found two supermassive black holes in a system called MG B2016+112, seen when the universe
            was about {WIDE_PAIR.universeAgeBillionYears} billion years old. The drawing is an artist’s; the numbers are measured.
            <br />
            <strong>How to read it.</strong>
            <br />
            &bull; <strong>The two red shapes</strong> are thick clouds (“cocoons”) of gas and dust, one round each black hole. NASA describes them as red discs of material in the centre of a galaxy made when two galaxies merged. The black holes themselves are far too small to show at this scale.
            <br />
            &bull; <strong>The white beams</strong> are jets of material blasted outwards by each black hole.
            <br />
            &bull; <strong>The dark box at lower right</strong> is real data, not part of the drawing: X-rays (purple) and infrared light, put together. NASA says the two black holes could only be told apart because the system’s own light is magnified by gravitational lensing, a natural magnifying
            glass. The labels “ARTIST’S CONCEPT” and “X-RAY &amp; INFRARED” are NASA’s.
            <br />
            &bull; <strong>The distance</strong> between the two shapes in the drawing is not to scale: the artist cannot show {wide.separationLightYears} light-years.
            <br />
            <strong>A worked sum (ours).</strong> NASA says each black hole has at least {commas(wide.massEachSolar / 1e6)} million times the mass of the Sun. NASA also says the two are <strong>not yet bound to each other</strong>, so they are not yet orbiting. But suppose they were, with {commas(wide.massEachSolar / 1e6)} million
            Suns each and {wide.separationLightYears} light-years (about {Math.round(wide.separationPc)} parsecs) between them. One orbit would take about <strong>{Math.round(wide.orbitYears / 1e6)} million years</strong>, so one cycle of the gravitational wave about <strong>{Math.round(wide.waveCycleYears / 1e6)} million years</strong>, a
            frequency of about {sci(wide.waveFrequencyHz)} hertz. The lowest frequency a 15-year timing array can pick out is about {sci(wide.lowestArrayFrequencyHz)} hertz, roughly <strong>{(wide.belowLowestByFactor / 1e6).toFixed(1)} million times higher</strong>. With 1 billion Suns each, the wave
            would be at about {sci(wide.heavierWaveFrequencyHz)} hertz, still about {commas(Math.round(wide.heavierBelowLowestByFactor / 1e4) * 1e4)} times lower. So the 1.6 million is not exact, but the gap is huge either way. Compare this page’s own example pair, two 1-billion-Sun black holes {wide.exampleSeparationPc} parsecs apart: one orbit in about {wide.exampleOrbitYears.toFixed(1)} years,
            one wave cycle in {wide.exampleWaveCycleYears.toFixed(2)} years, inside the band.
            <br />
            <strong>What to look for.</strong>
            <br />
            &bull; <strong>Look at</strong> the two separate red clouds. <strong>What it means:</strong> two black holes, each with its own gas, left over from two galaxies that crashed together. <strong>Why it matters:</strong> a hum needs pairs like this, but only after they have drawn much closer.
            <br />
            &bull; <strong>Look at</strong> the gap between them (remembering it is not to scale). <strong>What it means:</strong> {wide.separationLightYears} light-years, about {commas(Math.round(wide.separationOverExample / 100) * 100)} times the {wide.exampleSeparationPc} parsecs of this page’s example pair. NASA says that to become bound they would need to be
            “much less than {WIDE_PAIR.boundBelowLightYears} light-years” apart, and the whole inward spiral “may take about {WIDE_PAIR.spiralInwardBillionYears === 2 ? 'two' : WIDE_PAIR.spiralInwardBillionYears} billion years”. <strong>Why it matters:</strong> it shows how long the road is from two galaxies meeting to a pair that can hum.
            <br />
            &bull; <strong>Look at</strong> the box with the three purple blobs. <strong>What it means:</strong> the real X-ray and infrared picture of the system; this page does not explain which blob is which. <strong>Why it matters:</strong> it is the evidence behind the drawing, so that the drawing is not just a guess.
            <br />
            <strong>Where the picture comes from.</strong> <em>Measured:</em> the {wide.separationLightYears} light-years, the age of the universe at the system and the masses of at least {commas(wide.massEachSolar / 1e6)} million Suns each, by the Chandra and MUSE teams (NASA’s release, read); the box is their real data.
            <em> Calculated here:</em> the orbit’s period and frequency, with this page’s own formula, for a pair that, as NASA says, is not yet orbiting. <em>Imagined:</em> the whole drawing: the clouds, the jets, the black holes’ look and their distance apart on the page.
            <br />
            <em>Credit: X-ray: NASA/CXC/SAO/D. Schwartz et al.; Infrared: NASA/ESA/STScI/Univ. of Arizona; Illustration: NASA/CXC/SAO/M.Weiss; Image Processing: NASA/CXC/SAO/N. Wolk (Chandra asserts no copyright; used in accordance with NASA guidelines).</em>
          </figcaption>
        </figure>
        <p style={paragraph}>
          For a plain account, see{' '}
          <ExternalLink href="https://science.nasa.gov/missions/chandra/nasas-chandra-confirms-record-breaking-black-hole-pair/">NASA: NASA’s Chandra Confirms Record-Breaking Black Hole Pair</ExternalLink> (9 December 2026). The two papers behind it were not read for this page.
        </p>
      </Section>

      <Section n={8} title="What this guide does not tell you">
        <p style={paragraph}>
          It does not say how the teams remove each pulsar’s own noise, how many pairs of black holes there are, or what else could make the signal (cosmic strings and early-universe events are only named in the papers). It does not say whether a fifth sigma is near.
          For the sources see the list in Part 3, and for a plain account see{' '}
          <ExternalLink href="https://nanograv.org/15yr/Summary/Background">NANOGrav’s summary of the result</ExternalLink>.
        </p>
      </Section>
    </div>
  )
}
