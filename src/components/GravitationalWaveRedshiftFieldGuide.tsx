import type { ReactNode } from 'react'
import {
  GW150914_REDSHIFT,
  GW190521_FACTS,
  REDSHIFT_PART1_SPEED,
  equivalentSpeeds,
  gw190521Facts,
  realRedshiftFacts,
  realStretchFor,
  redshiftRunSummary,
  stretchBars,
} from '../physics/gravitationalWaveRedshiftExperiment'
import { ExternalLink } from './TidalEffectExperiment'
import { LookForList } from './WideBinariesExperiment'

// Gravitational Waves, Experiment 5: "The redshift field guide" (Step 10, 15 December 2026), shown after the tutor's explanation so that it gives away nothing before the learner has
// guessed (CLAUDE.md §12). Draft wording: docs/audit/gravitational-waves/05-fieldguide-draft-wording.md (owner's "all defaults", 15 December 2026). Every number comes from the physics
// module (CLAUDE.md §9). Sources were read through summarising fetch tools and a local PDF extraction; the quoted fragments are verbatim from those reads. No picture is copied.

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

function Label({ kind }: { kind: 'measured' | 'page-numbers' | 'summary' | 'debated' | 'imagined' }) {
  const text =
    kind === 'measured'
      ? 'Real measurements, as published'
      : kind === 'page-numbers'
        ? 'Figures calculated on this page'
        : kind === 'debated'
          ? 'Still debated, or still open'
          : kind === 'imagined'
            ? 'Imagined for the question, not what happened'
            : 'What the sources say, in our words'
  const color = kind === 'measured' ? '#0f766e' : kind === 'page-numbers' ? '#7c3aed' : kind === 'debated' ? '#b45309' : kind === 'imagined' ? '#be185d' : '#0369a1'
  return <p style={{ margin: '0 0 0.75rem', fontSize: '0.75rem', fontWeight: 'bold', letterSpacing: '0.04em', textTransform: 'uppercase', color }}>{text}</p>
}

const LINKS = [
  { href: 'https://ned.ipac.caltech.edu/help/zdef.html', label: 'NASA/IPAC Extragalactic Database (Caltech), J. Huchra, “Extragalactic Redshifts”', what: 'how astronomers define the redshift number z from wavelengths, and why a redshift can come from motion, from the expansion of space, or from both (more technical than the rest).' },
  { href: 'https://science.nasa.gov/wp-content/uploads/2024/08/7page45.pdf', label: 'NASA Webb education, “The Cosmological Redshift: Changing the light from a galaxy” (Space Math problem 45, a PDF)', what: 'a short worked example of the (1 + z) rule: at z = 3 a wavelength of 0.5 microns becomes 2.0 microns.' },
  { href: 'https://www.esa.int/Science_Exploration/Space_Science/What_is_red_shift', label: 'European Space Agency, “What is “red shift”?” (28 April 2003)', what: 'a plain page on why the redshifts of distant objects are expansion redshifts, not Doppler shifts, with a raisin-bread picture.' },
  { href: 'https://arxiv.org/abs/2009.01075', label: 'LIGO, Virgo (2020), “GW190521: A Binary Black Hole Merger with a Total Mass of 150 Solar Masses”', what: 'the paper behind the second real event on this page; its abstract gives the masses, the distance and the redshift of 0.82.' },
]

// ---- Section 2: our own bar picture of stretches (published z; bars and ruler drawn here) ----
const LEFT = 250
const RIGHT = 540
const SCALE_MAX = 2.2
const TOP = 90
const ROW = 58
const COLOURS = { toyEveryday: '#f59e0b', toyReal: '#67e8f9', gw150914: '#4ade80', gw190521: '#4ade80' } as const

function StretchBars() {
  const text = '#e5e7eb'
  const muted = '#9ca3af'
  const bars = stretchBars()
  const x = (s: number) => LEFT + (s / SCALE_MAX) * (RIGHT - LEFT)
  const ticks = [0, 0.5, 1, 1.5, 2]
  const bottom = TOP + bars.length * ROW
  const toyFar = realStretchFor(0.9)
  return (
    <svg viewBox="0 0 760 400" style={{ width: '100%', maxWidth: '760px', display: 'block', background: '#0f172a', borderRadius: '8px' }} role="img"
      aria-label="Four bars of stretch, how many times longer each wave arrives than it was sent: this page's run at 0.5c, everyday 1.50 and real 1.73, and two real events, GW150914 at about 1.09 and GW190521 at about 1.82, each with a range.">
      <text x={16} y={26} fill={text} fontSize={14} fontWeight="bold">The stretch of this page’s run beside two real events</text>
      <text x={16} y={46} fill={muted} fontSize={11}>Stretch = how many times longer each wave arrives than it was sent. A stretch of 1 is no stretch at all.</text>
      <line x1={x(1)} y1={TOP - 12} x2={x(1)} y2={bottom} stroke={muted} strokeDasharray="4 4" />
      <text x={x(1)} y={TOP - 16} fill={muted} fontSize={10} textAnchor="middle">1 = no stretch</text>
      {bars.map((b, i) => {
        const y = TOP + i * ROW
        const colour = COLOURS[b.id]
        return (
          <g key={b.id}>
            <text x={LEFT - 10} y={y + 20} fill={text} fontSize={12} textAnchor="end">{b.label}</text>
            <text x={LEFT - 10} y={y + 35} fill={muted} fontSize={10} textAnchor="end">{b.kind === 'toy' ? 'calculated on this page (toy run)' : 'real event: published z, stretch = 1 + z'}</text>
            <rect x={LEFT} y={y + 6} width={x(b.stretch) - LEFT} height={26} fill={colour} opacity={b.kind === 'toy' ? 0.9 : 0.8} />
            {b.low !== null && b.high !== null && (
              <g stroke={text} strokeWidth={2}>
                <line x1={x(b.low)} y1={y + 19} x2={x(b.high)} y2={y + 19} />
                <line x1={x(b.low)} y1={y + 12} x2={x(b.low)} y2={y + 26} />
                <line x1={x(b.high)} y1={y + 12} x2={x(b.high)} y2={y + 26} />
              </g>
            )}
            <text x={x(b.high ?? b.stretch) + 8} y={y + 24} fill={text} fontSize={12} fontWeight="bold">
              {b.stretch.toFixed(2)}
              {b.low !== null && b.high !== null ? ` (range ${b.low.toFixed(2)} to ${b.high.toFixed(2)})` : ''}
            </text>
          </g>
        )
      })}
      <line x1={LEFT} y1={bottom} x2={RIGHT} y2={bottom} stroke={muted} />
      {ticks.map((t) => (
        <g key={t}>
          <line x1={x(t)} y1={bottom} x2={x(t)} y2={bottom + 5} stroke={muted} />
          <text x={x(t)} y={bottom + 18} fill={muted} fontSize={10} textAnchor="middle">{t}</text>
        </g>
      ))}
      <text x={16} y={bottom + 42} fill={muted} fontSize={11}>The white line on a green bar is the published range (90% credible interval) of z, turned into a stretch here.</text>
      <text x={16} y={bottom + 58} fill={muted} fontSize={11}>This page’s toy run at 0.9c would be {toyFar.toFixed(2)}, off the right-hand edge of this picture.</text>
    </svg>
  )
}

function Timeline() {
  const items: { when: string; what: string; src: string }[] = [
    { when: '14 Sep 2015', what: 'GW150914 observed, at 09:50:45 UTC.', src: 'GW150914 paper' },
    { when: '21 Jan 2016', what: 'The GW150914 paper is received by Physical Review Letters.', src: 'GW150914 paper' },
    { when: '11 Feb 2016', what: 'The GW150914 paper is published (PRL 116, 061102).', src: 'GW150914 paper (arXiv copy)' },
    { when: '21 May 2019', what: 'GW190521 observed, at 03:02:29 UTC.', src: 'GW190521 paper' },
    { when: '2 Sep 2020', what: 'The GW190521 discovery paper and its properties paper are posted to arXiv (PRL 125, 101102 and ApJL 900, L13).', src: 'arXiv' },
    { when: '26 May 2026', what: 'LIGO’s catalogue reaches 390 events (already on this page).', src: 'LIGO Lab' },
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

export function GravitationalWaveRedshiftFieldGuide() {
  const run = redshiftRunSummary(REDSHIFT_PART1_SPEED)
  const first = realRedshiftFacts()
  const second = gw190521Facts()
  const speeds = equivalentSpeeds()
  const f1 = (v: number) => v.toFixed(1)
  const f2 = (v: number) => v.toFixed(2)
  const f3 = (v: number) => v.toFixed(3)
  const n0 = (v: number) => Math.round(v).toLocaleString('en-US')
  return (
    <div style={{ marginTop: '2rem', padding: '1.25rem', border: `2px solid ${GUIDE}`, borderRadius: '10px', backgroundColor: 'rgba(124, 58, 237, 0.04)' }}>
      <h3 style={{ marginTop: 0, color: GUIDE }}>The redshift field guide</h3>
      <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
        On the page you saw that a receding source’s wave arrives stretched, and that the real stretch of GW150914 was small. This guide asks what the redshift number z really means, puts a second real event beside it whose stretch is bigger than the toy run’s, works out what a stretch does to a black hole’s measured mass, and shows where the sources
        are loose or differ. Seven short sections, with the sources beside them. Every item is marked as a measurement, a calculation made on this page, something imagined for the question, or something still open.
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
              <td style={cell}>“A redshift always means the source is moving away.”</td>
              <td style={cell}><strong>Half right</strong></td>
              <td style={cell}>ESA: the redshifts of distant objects are “not exactly due to the Doppler phenomenon, but are rather a result of the expansion of the Universe”. NED says a galaxy’s redshift comes “primarily due to the combination of Doppler motions and the general expansion of the Universe”, and that outside the nearby Universe it is “dominated by the cosmological expansion”.</td>
            </tr>
            <tr>
              <td style={cell}>“Only light is stretched on its way to us.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>LIGO, Virgo and KAGRA say the black-hole masses they measure “are redshifted by the cosmic expansion”: “the BBH masses appear to be larger than they really are”.</td>
            </tr>
            <tr>
              <td style={cell}>“The mass first read off a signal is the black hole’s true mass.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>The GW150914 paper gives masses “in the source frame” and says “to convert to the detector frame multiply by (1 + z)”. The detector sees the larger number.</td>
            </tr>
            <tr>
              <td style={cell}>“Real gravitational waves are always stretched only a little.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>GW150914’s stretch is about {f2(first.stretch)}, small. GW190521 is reported at z = {GW190521_FACTS.redshift.z}, a stretch of about {f2(second.stretch)}, <em>more</em> than this page’s toy run gives at 0.5c ({f2(run.realStretch)}).</td>
            </tr>
            <tr>
              <td style={cell}>“z = 0.82 means the wave is 82 percent longer.”</td>
              <td style={cell}><strong>Fact, by definition</strong></td>
              <td style={cell}>NED defines z from wavelengths as (observed − emitted) ÷ emitted. So the observed wavelength is (1 + z) times the emitted one: 1.82 times as long, which is 82 percent longer.</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={2} title="Four stretches on one picture">
        <Label kind="page-numbers" />
        <p style={paragraph}>
          The picture puts this page’s toy run beside the two real events whose figures we have read. A stretch is how many times longer each wave arrives than it was sent, the same unit as in Panel B of the page. For a real event the stretch is 1 + z, using the definition in section 1 (NED). The redshifts are the papers’
          own, with their published ranges.
        </p>
        <StretchBars />
        <div style={{ ...note, color: 'inherit', fontSize: '0.875rem' }}>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>How to read this picture.</strong></p>
          <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
            <li><strong>Each bar</strong> is one stretch. Its length is the number printed at its tip: a bar twice as long means each wave arrives twice as long compared with how it was sent.</li>
            <li><strong>The dashed line at 1</strong> marks “no stretch”. A bar that ends at the dashed line would mean the wave arrived exactly as it was sent.</li>
            <li><strong>The amber and pale-cyan bars</strong> are this page’s toy run at 0.5c, in the same colours as Panel B: amber is the everyday stretch ({f2(run.classicalStretch)}) and pale cyan the real one ({f2(run.realStretch)}). The toy is a stand-in; nothing real was measured.</li>
            <li><strong>The green bars</strong> are the two real events. Each has a white line, the published range of z (90 percent credible interval) turned into a stretch. The papers give z with its uncertainty, and the guide shows it.</li>
            <li><strong>“0.5c”</strong> means half the speed of light.</li>
          </ul>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>A worked moment.</strong> GW150914: z = {first.z}, so the stretch is 1 + {first.z} = {f2(first.stretch)}: each wave arrives about 9 percent longer. GW190521: z = {GW190521_FACTS.redshift.z}, so the stretch is 1 + {GW190521_FACTS.redshift.z} = {f2(second.stretch)}: each wave arrives 82 percent longer. {f2(second.stretch)} ÷ {f2(first.stretch)} is about {f1(second.stretch / first.stretch)}.</p>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>What to look for.</strong></p>
          <LookForList
            items={[
              { look: 'The short green bar for GW150914, beside the toy bars.', means: `GW150914’s stretch (${f2(first.stretch)}) is far shorter than the toy’s (${f2(run.classicalStretch)} and ${f2(run.realStretch)}).`, matters: 'a real source this close to the start of gravitational-wave astronomy was stretched only slightly, so the toy exaggerates on purpose, as the page says.' },
              { look: 'The long green bar for GW190521.', means: `GW190521’s stretch (${f2(second.stretch)}) is longer than the toy’s real stretch (${f2(run.realStretch)}), with a range from ${f2(second.stretchLow)} to ${f2(second.stretchHigh)}.`, matters: 'the toy’s big stretch is not out of reach for real events: a more distant source reaches it. So the stretch cannot be ignored in real measurements.' },
              { look: 'The white range lines on the green bars.', means: `GW190521’s range is wide: from ${f2(second.stretchLow)} to ${f2(second.stretchHigh)}, while GW150914’s runs from ${f2(first.stretchLow)} to ${f2(first.stretchHigh)}.`, matters: 'a real stretch comes with an uncertainty, and the farther event has the larger one. Any number built on it, like a mass, inherits that uncertainty.' },
            ]}
          />
        </div>
        <p style={note}>
          <strong>Where the real picture comes from.</strong> <em>Measured:</em> GW150914’s z of {GW150914_REDSHIFT.z} (range {GW150914_REDSHIFT.zLow} to {GW150914_REDSHIFT.zHigh}; arXiv 1602.03837) and GW190521’s z of {GW190521_FACTS.redshift.z} (range {GW190521_FACTS.redshift.zLow} to {GW190521_FACTS.redshift.zHigh}; arXiv 2009.01075), both 90 percent credible intervals, both assuming a standard cosmology. <em>Calculated here:</em> the stretches (1 + z), the toy run’s bars and the bar lengths. <em>Imagined:</em> the toy run itself. We copy no picture.
        </p>
      </Section>

      <Section n={3} title="What a stretch does to a measured mass">
        <Label kind="page-numbers" />
        <p style={paragraph}>
          The page’s point 9 did this for GW150914 (36 and 29 Suns read as about {n0(first.detectorFrameMasses.primary)} and {n0(first.detectorFrameMasses.secondary)}). GW190521 shows it with a bigger stretch. Its abstract gives the black holes’ masses as {GW190521_FACTS.sourceFrameMasses.primary} and {GW190521_FACTS.sourceFrameMasses.secondary} Suns (we take them as source-frame values, as the properties paper’s body gives them; we read that only through a summary)
          and its remnant as {GW190521_FACTS.remnantMass} Suns. Calculated here with the (1 + z) rule: {GW190521_FACTS.sourceFrameMasses.primary} × {f2(second.stretch)} ≈ <strong>{n0(second.detectorFrameMasses.primary)}</strong> and {GW190521_FACTS.sourceFrameMasses.secondary} × {f2(second.stretch)} ≈ <strong>{n0(second.detectorFrameMasses.secondary)}</strong> Suns in the detector’s frame. Someone who forgot the stretch would read the primary as
          about {n0(second.detectorFrameMasses.primary)} Suns instead of {GW190521_FACTS.sourceFrameMasses.primary}: about {f2(second.massMisreadFactor)} times too heavy. (These are rough: they multiply the published medians, and z itself has the wide range of section 2.) A daily-life comparison, as on the page: a recording played from a slower reel makes a voice sound deeper, and you would misjudge the singer unless you knew how much slower the reel was.
        </p>
        <p style={note}>
          <strong>Where this comes from.</strong> <em>Measured:</em> the masses and z (arXiv 2009.01075 abstract), the (1 + z) rule (the GW150914 paper’s Table I note). <em>Calculated here:</em> the two detector-frame masses. The paper’s own body gives detector-frame values; we did not verify them and do not quote them, so ours may differ a little from theirs. We show no total mass, because the two medians do not add to the paper’s own total.
        </p>
      </Section>

      <Section n={4} title="What speed would make that stretch? (imagined)">
        <Label kind="imagined" />
        <p style={paragraph}>
          The page’s formula turns a speed into a stretch. It can be run backwards: for a stretch s, the speed (as a fraction of c) that gives it by motion alone is (s² − 1) ÷ (s² + 1). Check on the toy run: s = {f3(run.realStretch)} gives ({f3(run.realStretch ** 2)} − 1) ÷ ({f3(run.realStretch ** 2)} + 1) = {f2(speeds.toy)}, the 0.5c we started with. Now for the real stretches, <em>imagined</em>: GW150914’s {f2(first.stretch)} would need about <strong>{f3(speeds.gw150914)}c</strong> (about {n0(speeds.gw150914 * 299_792)} km a second), and GW190521’s {f2(second.stretch)} about <strong>{f2(speeds.gw190521)}c</strong>.
          This is <strong>not how it happened</strong>. As the page said of GW150914, the larger part of the stretch of a far-away source comes from the expansion of space, and NED notes that outside the nearby Universe the two causes cannot generally be separated. The numbers only show that a stretch the size of the real ones is the size a fast-moving source could make: it is a way to feel the numbers, not a measurement of any speed.
        </p>
        <p style={note}>
          <strong>Where this comes from.</strong> <em>Calculated here:</em> the backwards formula and the three speeds (from this experiment’s own tested formula). <em>Imagined:</em> a source moving at those speeds. <em>Not claimed:</em> that either event moved at them; the sources do not give such speeds.
        </p>
      </Section>

      <Section n={5} title="A timeline">
        <Label kind="measured" />
        <Timeline />
        <p style={note}>Only dates that appear on a page we read. The dates of the GW150914 paper come from its first page; “published” is from the arXiv copy.</p>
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
            <tr><td style={cell}>GW150914: z = 0.09 (+0.03, −0.04)</td><td style={cell}>The discovery paper’s Table I; it “assumes standard cosmology”</td><td style={cell}><strong>A published estimate</strong>, 90 percent credible interval</td></tr>
            <tr><td style={cell}>GW190521: z = 0.82 (+0.28, −0.34)</td><td style={cell}>The discovery paper’s abstract</td><td style={cell}><strong>A published estimate</strong>, with a much wider range</td></tr>
            <tr><td style={cell}>A stretch of 1 + z</td><td style={cell}>NED’s definition of z from wavelengths</td><td style={cell}><strong>A definition</strong> (not a measurement)</td></tr>
            <tr><td style={cell}>Detector-frame masses of about 155 and 120 Suns</td><td style={cell}>Calculated here from medians</td><td style={cell}><strong>A rough calculation</strong>, not the paper’s</td></tr>
            <tr><td style={cell}>The imagined speeds (0.086c and 0.54c)</td><td style={cell}>Calculated here by running the formula backwards</td><td style={cell}><strong>Imagined</strong>: not a finding about either event</td></tr>
            <tr><td style={cell}>How z is worked out from the signal</td><td style={cell}>Not stated in the papers’ pages we read</td><td style={cell}><strong>Not settled here</strong></td></tr>
          </tbody>
        </table>
      </Section>

      <Section n={7} title="Where the sources differ, and what this guide does not tell you">
        <Label kind="debated" />
        <ul style={{ margin: 0, paddingLeft: '1.25rem', lineHeight: 1.6 }}>
          <li><strong>What “redshift” means.</strong> LIGO, Virgo and KAGRA’s glossary calls it an “increase in wavelength … due to motion of the source with respect to the observer” and then adds the cosmic expansion; ESA says expansion redshifts are “not exactly due to the Doppler phenomenon”; NASA’s Space Math page calls the cosmological effect “Doppler-like” but says it “has nothing to do with the speed of the galaxy or star”. The words differ; the sources agree that expansion is a different cause from motion.</li>
          <li><strong>How big GW150914’s stretch is.</strong> The page’s earlier point says “about 9 percent longer”; the paper’s range of z (0.05 to 0.12) makes it 5 to 12 percent. Both are right: one is the middle, the other the range.</li>
          <li><strong>GW190521’s z.</strong> The abstract’s 0.82 (+0.28, −0.34) is one of several fits; the companion paper’s abstract says “redshift 0.8”. Its body reports other values for other waveform models (we saw this only through a summary, so we give no numbers).</li>
          <li><strong>GW150914’s distance.</strong> 410 megaparsecs in the paper; “about 1.3 billion light-years” on the page (410 × 3.26 million light-years is about 1.34 billion): the same figure in two units.</li>
          <li><strong>Not covered:</strong> how z is found from a signal (the papers’ pages we read do not say); the distance-and-redshift link used to measure the Universe’s expansion (Gravitational Waves 7); redshifts of other events in the catalogue (not read); the paper’s cosmology numbers (the Planck 2015 reference was not read); the relativistic Doppler formula’s derivation (see the Relativity of Time and Motion chapter).</li>
        </ul>
      </Section>

      <div style={{ ...note, marginTop: '1.5rem', fontSize: '0.875rem', color: 'inherit' }}>
        <p style={{ margin: '0 0 0.25rem' }}>
          <strong>Going further.</strong> Four pages, each opening in a new tab. (NASA’s Doppler and redshift pages, LIGO’s cosmology summary and the GW150914 paper are already listed above, so they are not repeated.)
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
        <strong>Source note.</strong> Read on 15 December 2026: the full GW150914 paper (arXiv 1602.03837, from its PDF), the abstracts of the GW190521 discovery and properties papers (arXiv 2009.01075, whose abstract page prints a CC BY 4.0 licence, and 2009.01190), NED’s “Extragalactic Redshifts” (raw page), ESA’s “What is red shift” (a summary), NASA’s Space Math problem 45 (extracted text) and the LIGO–Virgo–KAGRA flyer on measuring the Hubble constant with black-hole mergers (extracted text).
        Where we could find no page we could read: a plain official page that says “z = 1 means the wave is twice as long” (we work z = 0.82 ourselves from NED’s definition); a plain official page that says gravitational waves themselves are stretched by the expansion (we use the masses, which LIGO, Virgo and KAGRA do say); how the papers get z from a signal. As of December 2026.
      </p>
    </div>
  )
}
