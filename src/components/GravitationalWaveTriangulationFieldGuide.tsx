import type { ReactNode } from 'react'
import {
  GW150914_TIMING,
  GW170814_FULL_TWO_LIGO_SQUARE_DEGREES,
  LIGO_SITE_SEPARATION_KM,
  SKY_AREAS,
  SKY_AXIS,
  WHOLE_SKY_SQUARE_DEGREES,
  gw150914Ring,
  shrinkFactor,
  skyLogFraction,
  skySharePercent,
} from '../physics/gravitationalWaveTriangulationExperiment'
import { ExternalLink } from './TidalEffectExperiment'
import { LookForList } from './WideBinariesExperiment'

// Gravitational Waves, Experiment 6: "The sky-localisation field guide" (Step 10, 15 December 2026), shown after the tutor's explanation so that it gives away nothing before the
// learner has guessed (CLAUDE.md §12). Draft wording: docs/audit/gravitational-waves/06-fieldguide-draft-wording.md (owner's "all defaults", 15 December 2026). Every number comes from the
// physics module (CLAUDE.md §9). Papers were read from their PDFs; the official pages through a summarising fetch tool, so those quoted fragments are as that tool returned them. No picture is copied.

const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const note = { fontSize: '0.8125rem', margin: '0.5rem 0 0', color: 'var(--text-muted)' } as const
const cell = { padding: '0.35rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const, verticalAlign: 'top' as const }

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

function Label({ kind }: { kind: 'measured' | 'page-numbers' | 'summary' | 'debated' }) {
  const text =
    kind === 'measured'
      ? 'Real measurements and observations, as published'
      : kind === 'page-numbers'
        ? 'Figures calculated on this page'
        : kind === 'debated'
          ? 'Still debated, or still open'
          : 'What the sources say, in our words'
  const color = kind === 'measured' ? '#0f766e' : kind === 'page-numbers' ? '#7c3aed' : kind === 'debated' ? '#b45309' : '#0369a1'
  return <p style={{ margin: '0 0 0.75rem', fontSize: '0.75rem', fontWeight: 'bold', letterSpacing: '0.04em', textTransform: 'uppercase', color }}>{text}</p>
}

const LINKS = [
  { href: 'https://arxiv.org/abs/1709.09660', label: 'LIGO, Virgo (2017), “GW170814: A Three-Detector Observation of Gravitational Waves from a Binary Black Hole Coalescence”', what: 'the paper behind the three-detector event: its abstract gives the 1,160 and 60 square degrees and the body gives the rapid and full results (the journal copy is open access).' },
  { href: 'https://arxiv.org/abs/1602.03837', label: 'LIGO, Virgo (2016), “Observation of Gravitational Waves from a Binary Black Hole Merger” (GW150914)', what: 'the first detection: its figure caption gives the 6.9 millisecond gap between the two LIGO sites and its text the 600 square degrees from two detectors.' },
  { href: 'https://www.ligo.caltech.edu/page/ligo-india', label: 'LIGO Lab, “LIGO-India: A Planned Joint India-US Detector”', what: 'what a fourth LIGO-class detector in India is for, and why four comparable detectors are wanted for localising a source anywhere in the sky.' },
  { href: 'https://www.ligo.caltech.edu/news/ligo20230417', label: 'LIGO Lab news (17 April 2023), “India Approves Construction of Its Own LIGO”', what: 'the approval of LIGO-India and how much better it is expected to localise sources (a status of April 2023).' },
  { href: 'https://ligo.caltech.edu/page/ligo-sister-facilities', label: 'LIGO Lab, “Our Sister Facilities”', what: 'a short page on Virgo in Italy and KAGRA in Japan, the other two big interferometers in the network.' },
]

// ---- Section 2: our own log-scale ladder of sky areas (published areas; bars drawn here) ----
const LEFT = 220
const RIGHT = 560
const TOP = 70
const ROW = 40
const COL = { 2: '#f59e0b', 3: '#2dd4bf' } as const

function SkyLadder() {
  const text = '#e5e7eb'
  const muted = '#9ca3af'
  const x = (a: number) => LEFT + skyLogFraction(a) * (RIGHT - LEFT)
  const bottom = TOP + SKY_AREAS.length * ROW
  const ticks = [1, 10, 100, 1000]
  return (
    <svg viewBox="0 0 760 400" style={{ width: '100%', maxWidth: '760px', display: 'block', background: '#0f172a', borderRadius: '8px' }} role="img"
      aria-label="Six bars on a logarithmic ruler of sky area in square degrees: GW150914 600 with two detectors, GW170814 rapid 1,160 with two and 100 with three, GW170814 full 60, GW170817 28 and GW240615 6.">
      <text x={16} y={26} fill={text} fontSize={14} fontWeight="bold">How small a patch of sky each event was narrowed to (90% credible area)</text>
      <text x={16} y={46} fill={muted} fontSize={11}>Shorter bar = a smaller patch = an easier hunt for telescopes. The whole sky is about {Math.round(WHOLE_SKY_SQUARE_DEGREES).toLocaleString('en-US')} square degrees.</text>
      {SKY_AREAS.map((a, i) => {
        const y = TOP + i * ROW
        return (
          <g key={a.id}>
            <text x={LEFT - 10} y={y + 15} fill={text} fontSize={12} textAnchor="end">{a.label}</text>
            <text x={LEFT - 10} y={y + 28} fill={muted} fontSize={10} textAnchor="end">{a.detectors} detectors: {a.analysis}</text>
            <rect x={LEFT} y={y + 4} width={Math.max(2, x(a.squareDegrees) - LEFT)} height={24} fill={COL[a.detectors]} opacity={0.85} />
            <text x={x(a.squareDegrees) + 8} y={y + 20} fill={text} fontSize={12} fontWeight="bold">
              {a.squareDegrees.toLocaleString('en-US')} sq deg
              <tspan fill={muted} fontWeight="normal"> ({skySharePercent(a.squareDegrees) >= 1 ? skySharePercent(a.squareDegrees).toFixed(1) : skySharePercent(a.squareDegrees).toFixed(2)}% of the sky)</tspan>
            </text>
          </g>
        )
      })}
      <line x1={LEFT} y1={bottom} x2={RIGHT} y2={bottom} stroke={muted} />
      {ticks.map((t) => (
        <g key={t}>
          <line x1={x(t)} y1={bottom} x2={x(t)} y2={bottom + 5} stroke={muted} />
          <text x={x(t)} y={bottom + 18} fill={muted} fontSize={10} textAnchor="middle">{t.toLocaleString('en-US')}</text>
        </g>
      ))}
      <rect x={16} y={bottom + 36} width={12} height={12} fill={COL[2]} />
      <text x={34} y={bottom + 46} fill={text} fontSize={11}>two detectors (the two LIGO sites)</text>
      <rect x={270} y={bottom + 36} width={12} height={12} fill={COL[3]} />
      <text x={288} y={bottom + 46} fill={text} fontSize={11}>three detectors (LIGO and Virgo)</text>
      <text x={16} y={bottom + 66} fill={muted} fontSize={11}>The ruler is logarithmic: each step to the right is ten times more sky ({SKY_AXIS.min} to {SKY_AXIS.max.toLocaleString('en-US')} square degrees).</text>
    </svg>
  )
}

function Timeline() {
  const items: { when: string; what: string; src: string }[] = [
    { when: '14 Sep 2015', what: 'GW150914 seen by the two LIGO detectors alone, placed within about 600 square degrees.', src: 'GW150914 paper' },
    { when: '1 Aug 2017', what: 'Advanced Virgo joins the second observing run.', src: 'GW170814 paper and summary' },
    { when: '14 Aug 2017', what: 'GW170814, at 10:30:43 UTC: the first confirmed event seen by three detectors.', src: 'GW170814 paper and summary' },
    { when: '27 Sep 2017', what: 'The GW170814 paper is first posted to arXiv (PRL 119, 141101).', src: 'arXiv' },
    { when: 'Oct 2019', what: 'KAGRA, in Japan, joins the network (the LIGO Collaboration’s summary; NASA’s alert page says 2020).', src: 'LSC summary' },
    { when: '17 Apr 2023', what: 'India approves construction of LIGO-India.', src: 'LIGO Lab' },
    { when: 'Apr 2024', what: 'Virgo rejoins the observing campaign (the start of O4b).', src: 'LIGO Lab' },
    { when: '15 Jun 2024', what: 'GW240615, placed within 6 square degrees by two LIGO detectors and Virgo.', src: 'LIGO Lab' },
    { when: '26 May 2026', what: 'GWTC-5.0 announced, with GW240615 the most precise sky localisation to date.', src: 'LIGO Lab' },
  ]
  return (
    <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
      <tbody>
        {items.map((t) => (
          <tr key={t.when + t.what}>
            <td style={{ ...cell, fontWeight: 'bold', whiteSpace: 'nowrap' }}>{t.when}</td>
            <td style={cell}>{t.what}</td>
            <td style={{ ...cell, color: 'var(--text-muted)' }}>{t.src}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export function GravitationalWaveTriangulationFieldGuide() {
  const ring = gw150914Ring()
  const f1 = (v: number) => v.toFixed(1)
  const f2 = (v: number) => v.toFixed(2)
  const sky = (id: string) => SKY_AREAS.find((a) => a.id === id)!.squareDegrees
  const n0 = (v: number) => Math.round(v).toLocaleString('en-US')
  const rapidFactor = shrinkFactor(sky('gw170814RapidTwo'), sky('gw170814RapidThree'))
  const abstractFactor = shrinkFactor(sky('gw170814RapidTwo'), sky('gw170814Full'))
  const fullFactor = shrinkFactor(GW170814_FULL_TWO_LIGO_SQUARE_DEGREES, sky('gw170814Full'))
  const ladderFactor = shrinkFactor(sky('gw150914'), sky('gw240615'))
  return (
    <div style={{ marginTop: '2rem', padding: '1.25rem', border: `2px solid ${GUIDE}`, borderRadius: '10px', backgroundColor: 'rgba(124, 58, 237, 0.04)' }}>
      <h3 style={{ marginTop: 0, color: GUIDE }}>The sky-localisation field guide</h3>
      <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
        On the page you saw that the gaps between arrival times point to a direction, and that GW170814 and GW240615 were placed in small patches of sky. This guide puts the real patches on one picture, from the 600 square degrees of the first detection to the 6 of GW240615, works out what the real 6.9 millisecond gap of GW150914 means for the ring on the sky,
        asks how much a third detector really bought, looks at the detectors still to come, and shows where the sources give different numbers. Seven short sections, with the sources beside them. Every item is marked as a measurement, a calculation made on this page, or something still open.
      </p>

      <Section n={1} title="Myth, fact or still a mystery?">
        <Label kind="summary" />
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <thead>
            <tr>
              <th style={cell}>Claim</th>
              <th style={cell}>Verdict</th>
              <th style={cell}>In plain words</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={cell}>“A single detector can tell you which way a signal came from.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>The GW170814 paper says “any single detector provides only minimal position information”.</td>
            </tr>
            <tr>
              <td style={cell}>“The wave reaches every detector at the same moment.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>GW170814 reached Livingston first, Hanford about 8 ms later and Virgo about 14 ms after Livingston. GW150914 reached Livingston first and Hanford {GW150914_TIMING.hanfordAfterLivingstonMs} ms later.</td>
            </tr>
            <tr>
              <td style={cell}>“Two detectors can point at the source.”</td>
              <td style={cell}><strong>Half right</strong></td>
              <td style={cell}>LIGO Lab: two “can begin to narrow-down the region of sky”. With only the two LIGO detectors, GW150914 was placed within “approximately {sky('gw150914')} deg²”, about {f1(skySharePercent(sky('gw150914')))} percent of the whole sky: a start, not a pointer.</td>
            </tr>
            <tr>
              <td style={cell}>“Adding Virgo made only a small difference.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>The first quick map shrank from {sky('gw170814RapidTwo').toLocaleString('en-US')} to {sky('gw170814RapidThree')} square degrees: about {f1(rapidFactor)} times smaller. LIGO’s summary calls it “more than one order of magnitude smaller”.</td>
            </tr>
            <tr>
              <td style={cell}>“Three detectors give a single point.”</td>
              <td style={cell}><strong>Not yet</strong></td>
              <td style={cell}>Even the full three-detector analysis left {sky('gw170814Full')} square degrees. LIGO Lab’s LIGO-India page says that to localise a source anywhere in the sky “at least four comparable detectors need to be operating simultaneously”.</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={2} title="How small a patch of sky? Six real results on one picture">
        <Label kind="page-numbers" />
        <p style={paragraph}>
          The picture puts the published sky areas of four real events side by side. An <strong>area on the sky</strong> is measured in square degrees: a patch roughly ten degrees on each side is roughly 100 square degrees. The areas are the “90 percent credible” ones: the papers say there is a 90 percent chance the source lies inside. The picture has one bar for GW150914, three for GW170814 (its quick two-detector map,
          its quick map with Virgo added, and its full analysis), and one each for GW170817 and GW240615. The ruler is <strong>logarithmic</strong>, so that 6 and 1,160 can share one picture.
        </p>
        <SkyLadder />
        <div style={{ ...note, color: 'inherit', fontSize: '0.875rem' }}>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>How to read this picture.</strong></p>
          <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
            <li><strong>Each bar</strong> is one result: its length is the area of sky the source was narrowed to, and the number at its tip is the area in square degrees, with the share of the whole sky beside it (calculated here).</li>
            <li><strong>Amber bars</strong> used only the two LIGO detectors; <strong>teal bars</strong> used LIGO and Virgo together.</li>
            <li><strong>The ruler</strong> is logarithmic. Each tick is ten times the one before it, so the gap between two bars shows how many <em>times</em> smaller one patch is, not how many degrees.</li>
            <li><strong>“Rapid”</strong> means the quick analysis made soon after the detection. <strong>“Full”</strong> means the slower, more careful analysis. They are different calculations, so compare rapid with rapid.</li>
            <li><strong>A square degree</strong> is a patch of sky one degree on each side. The whole sky is about {n0(WHOLE_SKY_SQUARE_DEGREES)} square degrees.</li>
          </ul>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>A worked moment.</strong> GW170814’s quick map with two detectors was {sky('gw170814RapidTwo').toLocaleString('en-US')} square degrees. Adding Virgo made the quick map {sky('gw170814RapidThree')}. {sky('gw170814RapidTwo').toLocaleString('en-US')} ÷ {sky('gw170814RapidThree')} = {f1(rapidFactor)}: the patch became about {f1(rapidFactor)} times smaller. And from GW150914’s {sky('gw150914')} to GW240615’s {sky('gw240615')}: {sky('gw150914')} ÷ {sky('gw240615')} = {n0(ladderFactor)}, a patch one hundred times smaller.</p>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>What to look for.</strong></p>
          <LookForList
            items={[
              { look: 'The top bar (GW150914) and the bottom bar (GW240615).', means: `The first detection was placed within ${sky('gw150914')} square degrees, about ${f1(skySharePercent(sky('gw150914')))} percent of the sky; GW240615 within ${sky('gw240615')}, about ${f2(skySharePercent(sky('gw240615')))} percent.`, matters: 'a telescope has to search the whole patch for a new point of light, so a patch a hundred times smaller leaves far less sky to search.' },
              { look: 'The long amber bar (GW170814, rapid, two detectors) beside the first teal bar below it.', means: `Adding Virgo to the quick map shrank it from ${sky('gw170814RapidTwo').toLocaleString('en-US')} to ${sky('gw170814RapidThree')} square degrees.`, matters: 'a third detector, far from the other two, adds a third arrival time, and the quick map got more than ten times smaller.' },
              { look: 'The two GW170814 teal bars, quick and full.', means: `The careful analysis narrowed the quick ${sky('gw170814RapidThree')} to ${sky('gw170814Full')} square degrees.`, matters: 'the first answer is a good guide but not the last word; a patch can shrink further once the full analysis is done.' },
            ]}
          />
        </div>
        <p style={note}>
          <strong>Where the real picture comes from.</strong> <em>Measured:</em> {sky('gw150914')} (the GW150914 paper), {sky('gw170814RapidTwo').toLocaleString('en-US')}, {sky('gw170814RapidThree')} and {sky('gw170814Full')} (the GW170814 paper’s Section IV), {sky('gw170817')} (final analysis, as on the page’s tutor) and {sky('gw240615')} (LIGO Lab’s GWTC-5.0 release), all 90 percent credible areas. <em>Calculated here:</em> the bar lengths, the shares of the whole sky (the whole sky is 4π × (180 ÷ π)² square degrees) and the shrink factors. <em>Imagined:</em> nothing. We copy no picture.
        </p>
      </Section>

      <Section n={3} title="What a real gap of 6.9 milliseconds means: a ring, with a width">
        <Label kind="page-numbers" />
        <p style={paragraph}>
          The page’s toy model showed that one gap fits a whole set of directions. Here is the real case. GW150914 reached Livingston first and Hanford “{GW150914_TIMING.hanfordAfterLivingstonMs} (+{GW150914_TIMING.plus}, −{GW150914_TIMING.minus}) ms later”. The two sites are {LIGO_SITE_SEPARATION_KM.toLocaleString('en-US')} km apart, so the longest possible gap is {LIGO_SITE_SEPARATION_KM.toLocaleString('en-US')} ÷ 299,792 = {f2(ring.limitMs / 1000)} s, about {f1(ring.limitMs)} ms (the “10 ms intersite propagation time” of the paper).
          A gap is the longest gap times the cosine of the angle between the wave’s direction and the line joining the sites, so cos(angle) = {GW150914_TIMING.hanfordAfterLivingstonMs} ÷ {f2(ring.limitMs)} = {f2(ring.gapMs / ring.limitMs)}, and the angle is about <strong>{f1(ring.angleDegrees)} degrees</strong>. Every direction in the sky that makes that angle with the line between Hanford and Livingston fits: a circle on the sky, as the page’s point 8 says.
          The measured gap has an uncertainty. At {f1(ring.gapMs - GW150914_TIMING.minus)} ms the angle would be {f1(ring.angleAtLowGapDegrees)} degrees; at {f1(ring.gapMs + GW150914_TIMING.plus)} ms, {f1(ring.angleAtHighGapDegrees)} degrees. So the ring is really a band about <strong>{f1(ring.bandWidthDegrees)} degrees wide</strong>. A daily-life comparison: hearing a sound and knowing only that it came from {f1(ring.angleDegrees)} degrees off the line between your two ears leaves a whole circle of places it could be, and the angle itself has a little give.
        </p>
        <p style={note}>
          <strong>Where this comes from.</strong> <em>Measured:</em> the gap, with its uncertainty, and the 10 ms (the GW150914 paper’s Fig. 1 caption and Section II); the 3,002 km (LIGO Lab). <em>Calculated here:</em> the angle and the band’s width, from the same cosine rule as the page’s map. <em>Not claimed:</em> that the band’s width is the patch of sky the paper reports. The paper says that with two detectors the position “is primarily determined by the relative arrival time” and localises it to about {sky('gw150914')} square degrees; the GW170814 paper adds that phase differences and amplitude ratios also help, which this page does not model.
        </p>
      </Section>

      <Section n={4} title="More detectors: Virgo, KAGRA and the one still to come">
        <Label kind="measured" />
        <p style={paragraph}>
          Advanced Virgo, near Pisa in Italy, “joined O2 on August 1, 2017”, and GW170814, on 14 August, was “the first confirmed gravitational-wave event to be observed by three detectors”. Its paper says that “with a network of detectors, sky position can be inferred by triangulation employing the time differences, phase differences, and amplitude ratios on arrival at the sites”:
          this page models only the timing. KAGRA, a 3 km detector built underground in a mine in Japan, “joined the international network of detectors” as of October 2019, according to the LIGO Collaboration’s summary of its first run. LIGO-India, a planned detector in the state of Maharashtra, was approved in April 2023, with “first observations expected by the end of the decade”, and
          LIGO Lab says it will “increase the precision with which we can localize the gravitational-wave events by an order of magnitude”. Its page says that to localise a source anywhere in the sky “at least four comparable detectors need to be operating simultaneously”.
          LIGO Lab’s detector page puts it simply: “The more GW detectors there are operating in unison around the world, the narrower the ‘localized’ patch of sky will be.”
        </p>
        <p style={note}>
          <strong>Where this comes from.</strong> <em>Measured:</em> the dates and quotations (the GW170814 paper and LSC summary, LIGO Lab’s pages, the LSC’s KAGRA summary). <em>Not claimed:</em> the current status of LIGO-India (the page read dates from April 2023); Virgo’s distances from the LIGO sites, which we found on no official page (this page’s map uses illustrative positions); an official plain account of what the fourth detector removes.
        </p>
      </Section>

      <Section n={5} title="A timeline">
        <Label kind="measured" />
        <Timeline />
        <p style={note}>Only dates that appear on a page we read.</p>
      </Section>

      <Section n={6} title="How sure are we?">
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <thead>
            <tr>
              <th style={cell}>Finding</th>
              <th style={cell}>How it is known</th>
              <th style={cell}>How sure</th>
            </tr>
          </thead>
          <tbody>
            <tr><td style={cell}>GW150914 reached Hanford {GW150914_TIMING.hanfordAfterLivingstonMs} (+{GW150914_TIMING.plus}, −{GW150914_TIMING.minus}) ms after Livingston</td><td style={cell}>The GW150914 paper</td><td style={cell}><strong>Measured</strong></td></tr>
            <tr><td style={cell}>The sky areas ({sky('gw150914')}, {sky('gw170814RapidTwo').toLocaleString('en-US')}, {sky('gw170814RapidThree')}, {sky('gw170814Full')}, {sky('gw170817')}, {sky('gw240615')} square degrees)</td><td style={cell}>The papers and LIGO Lab</td><td style={cell}><strong>Published</strong>, 90 percent credible</td></tr>
            <tr><td style={cell}>A ring {f1(ring.angleDegrees)}° from the line, {f1(ring.bandWidthDegrees)}° wide</td><td style={cell}>Calculated here</td><td style={cell}><strong>A rough calculation</strong>, timing alone</td></tr>
            <tr><td style={cell}>Virgo made the quick map about {f1(rapidFactor)} times smaller</td><td style={cell}>Calculated here from two published areas</td><td style={cell}><strong>Calculated</strong>; the areas are published</td></tr>
            <tr><td style={cell}>The share of the sky each patch covers</td><td style={cell}>Calculated here</td><td style={cell}><strong>Geometry</strong>, not from a source</td></tr>
            <tr><td style={cell}>LIGO-India’s timing and its effect</td><td style={cell}>LIGO Lab, April 2023</td><td style={cell}><strong>An expectation</strong>, not a result</td></tr>
          </tbody>
        </table>
      </Section>

      <Section n={7} title="Where the sources differ, and what this guide does not tell you">
        <Label kind="debated" />
        <ul style={{ margin: 0, paddingLeft: '1.25rem', lineHeight: 1.6 }}>
          <li><strong>GW170814’s two-detector area.</strong> The paper’s abstract says the area shrank “from 1160 deg² using only the two LIGO detectors to 60 deg² using all three”, which is a {f1(abstractFactor)}-fold shrink. Its Section IV and LIGO’s summary compare like with like: quick map {sky('gw170814RapidTwo').toLocaleString('en-US')} to {sky('gw170814RapidThree')} ({f1(rapidFactor)} times), and, in LIGO’s summary, full analysis {GW170814_FULL_TWO_LIGO_SQUARE_DEGREES} to {sky('gw170814Full')} ({f1(fullFactor)} times). The abstract mixes a quick two-detector area with a full three-detector one. Both are right; they answer different questions.</li>
          <li><strong>GW170817’s area.</strong> The page elsewhere gives about 30 (28 in the final analysis); the multi-messenger paper says 31 and ESO says about 35 (see Gravitational Waves 4). The sources do not say why.</li>
          <li><strong>GW170814’s delays.</strong> LIGO’s summary says Hanford 8 ms and Virgo “6 ms after that”; the paper says delays of “∼8 ms and ∼14 ms”. These agree (8 + 6 = 14); they are counted from different starting points. Neither source gives an uncertainty.</li>
          <li><strong>When KAGRA joined.</strong> “as of October 2019” (LIGO Collaboration’s summary); NASA’s alert-system page says 2020. We use the first and mark the difference.</li>
          <li><strong>“Rapid” against “full”.</strong> The page’s tutor says GW170814 was placed in “100 square degrees from the rapid analysis (60 in the full analysis)”. The picture draws both; they are different analyses of the same event.</li>
          <li><strong>Not covered:</strong> how the full analysis works; why phase and amplitude help as well as timing; the exact number of detectors that gives a single point (no plain official page read); Virgo’s distances from the LIGO sites; LIGO-India’s current status; how a telescope uses a patch of sky (Gravitational Waves 4).</li>
        </ul>
      </Section>

      <div style={{ ...note, marginTop: '1.5rem', fontSize: '0.875rem', color: 'inherit' }}>
        <p style={{ margin: '0 0 0.25rem' }}>
          <strong>Going further.</strong> Five pages, each opening in a new tab. (LIGO’s “Hearing the Wave” video, its detector page, its GWTC-5.0 release, the GW170814 summary and the GW170817 papers are already listed above, so they are not repeated.)
        </p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          {LINKS.map((link) => (
            <li key={link.href}>
              <ExternalLink href={link.href}>{link.label}</ExternalLink>: {link.what}
            </li>
          ))}
        </ul>
      </div>

      <p style={{ ...note, marginTop: '1.5rem' }}>
        <strong>Source note.</strong> Read on 15 December 2026: the GW150914 paper (arXiv 1602.03837) and the GW170814 paper (arXiv 1709.09660, whose journal copy carries a Creative Commons Attribution 4.0 licence), both from their PDFs; LIGO Lab’s “LIGO’s Dual Detectors”, “LIGO-India”, “India Approves Construction of Its Own LIGO”, “Our Sister Facilities” and GWTC-5.0 release, the LIGO Collaboration’s GW170814 and KAGRA summaries and NASA’s alert-system page, through a summarising fetch tool (quotes as it returned them).
        No page states how its images may be reused, so we show none. Where we could find no page we could read: a plain official explanation of what a fourth detector removes; Virgo’s distances from the LIGO sites; a current LIGO-India status; the GW170814 delays with uncertainties. As of December 2026.
      </p>
    </div>
  )
}
