import type { ReactNode } from 'react'
import {
  ENERGY_BAR_AXIS_MAX,
  PULSAR_PAIR_FACTS,
  REAL_GW150914_ENERGY,
  energyBars,
  gw150914Bookkeeping,
  pulsarShrinkNumbers,
} from '../physics/gravitationalWaveEnergyExperiment'
import { ExternalLink } from './TidalEffectExperiment'
import { LookForList } from './WideBinariesExperiment'

// Gravitational Waves, Experiment 3: "The energy field guide" (Step 10, 14 December 2026), shown after the tutor's explanation so that it gives away nothing before the learner has
// guessed (CLAUDE.md §12). Draft wording: docs/audit/gravitational-waves/03-fieldguide-draft-wording.md (owner's "all defaults", 14 December 2026). Every number comes from the physics
// module (CLAUDE.md §9). Sources were read through a summarising fetch tool; the quoted fragments are verbatim from that read. No source states reuse terms for its images, so none is copied.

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
  { href: 'https://arxiv.org/abs/1606.02744', label: 'Weisberg and Huang (2016), “Relativistic Measurements from Timing the Binary Pulsar PSR B1913+16”', what: 'the 2016 paper: 35 years of timing the pulsar pair, its masses and the check against general relativity (the abstract is a few lines).' },
  { href: 'https://imagine.gsfc.nasa.gov/educators/programs/cosmictimes/online_edition/1993/nobel.html', label: 'NASA, Cosmic Times 1993: “Pulsar Gravitational Waves Win Nobel Prize”', what: 'the plain-language story of the shrinking orbit, as told in 1993 (page last updated December 2017).' },
  { href: 'https://imagine.gsfc.nasa.gov/educators/programs/cosmictimes/educators/guide/1993/gravitational_waves.html', label: 'NASA, Cosmic Times educator guide, 1993: “Pulsar Gravitational Waves Win Nobel Prize”', what: 'the orbit numbers in more detail. It was written before 2015, so it says gravitational waves had not yet been seen directly.' },
]

// ---- Section 3: our own two-bar picture (numbers from the discovery paper, bars drawn here) ----
const BAR_LEFT = 150
const BAR_RIGHT = 720
const BAR_H = 44

function EnergyBars() {
  const { before, after } = energyBars()
  const g = gw150914Bookkeeping()
  const text = '#e5e7eb'
  const muted = '#9ca3af'
  const x = (fraction: number) => BAR_LEFT + fraction * (BAR_RIGHT - BAR_LEFT)
  const colours = ['#2dd4bf', '#0ea5e9', '#2dd4bf', '#f97316']
  const rows = [
    { title: 'Before the merger', y: 70, segs: before, c: [colours[0], colours[1]] },
    { title: 'After the merger', y: 170, segs: after, c: [colours[2], colours[3]] },
  ]
  const ticks = [0, 10, 20, 30, 40, 50, 60, 70]
  return (
    <svg viewBox="0 0 760 330" style={{ width: '100%', maxWidth: '760px', display: 'block', background: '#0f172a', borderRadius: '8px' }} role="img"
      aria-label="Two bars on one scale in Suns. Before the merger: black holes of 36 and 29 Suns, 65 in all. After: a final black hole of 62 Suns and 3 Suns that left as gravitational waves.">
      <text x={16} y={26} fill={text} fontSize={14} fontWeight="bold">GW150914: where the mass went (in Suns; one Sun is the mass of our Sun)</text>
      {rows.map((row) => (
        <g key={row.title}>
          <text x={BAR_LEFT - 10} y={row.y + BAR_H / 2 + 4} fill={text} fontSize={12} textAnchor="end">{row.title}</text>
          {row.segs.map((s, i) => (
            <g key={s.label}>
              <rect x={x(s.start)} y={row.y} width={x(s.end) - x(s.start)} height={BAR_H} fill={row.c[i]} fillOpacity={0.85} stroke="#0f172a" strokeWidth={2} />
              <text x={(x(s.start) + x(s.end)) / 2} y={row.y + BAR_H / 2 + 4} fill="#0f172a" fontSize={11} fontWeight="bold" textAnchor="middle">{s.solarMasses}</text>
            </g>
          ))}
        </g>
      ))}
      <text x={x(before[0].end / 2 + before[0].start / 2)} y={64} fill={muted} fontSize={11} textAnchor="middle">first black hole</text>
      <text x={x((before[1].start + before[1].end) / 2)} y={64} fill={muted} fontSize={11} textAnchor="middle">second black hole</text>
      <text x={x(after[0].end / 2)} y={164} fill={muted} fontSize={11} textAnchor="middle">final black hole</text>
      <line x1={x(after[1].start + (after[1].end - after[1].start) / 2)} y1={218} x2={x(after[1].start + (after[1].end - after[1].start) / 2)} y2={246} stroke="#f97316" strokeWidth={2} />
      <text x={x(after[1].start + (after[1].end - after[1].start) / 2)} y={262} fill="#f97316" fontSize={12} textAnchor="end">left as gravitational waves: about {g.radiatedSolarMasses} Suns</text>
      <line x1={BAR_LEFT} y1={290} x2={BAR_RIGHT} y2={290} stroke={muted} strokeWidth={1} />
      {ticks.map((t) => (
        <g key={t}>
          <line x1={x(t / ENERGY_BAR_AXIS_MAX)} y1={290} x2={x(t / ENERGY_BAR_AXIS_MAX)} y2={295} stroke={muted} />
          <text x={x(t / ENERGY_BAR_AXIS_MAX)} y={310} fill={muted} fontSize={11} textAnchor="middle">{t}</text>
        </g>
      ))}
      <text x={BAR_RIGHT} y={326} fill={muted} fontSize={11} textAnchor="end">Suns (the mass of the Sun)</text>
    </svg>
  )
}

function Timeline() {
  const f = PULSAR_PAIR_FACTS
  const items: { when: string; what: string; src: string }[] = [
    { when: String(f.discoveredYear), what: 'Hulse and Taylor find the pulsar and its companion.', src: 'NASA' },
    { when: 'about four years later', what: 'Their timing shows the two stars moving closer, by about three millimetres per orbit.', src: 'NASA' },
    { when: '1982', what: 'Taylor and Weisberg report the shrinking orbit in a paper (the tutor’s point 6).', src: 'LIGO Lab' },
    { when: String(f.nobelYear), what: 'Hulse and Taylor receive the Nobel Prize in Physics.', src: 'NASA' },
    { when: '14 Sep 2015', what: 'GW150914: LIGO senses the waves directly for the first time.', src: 'LIGO' },
    { when: '11 Feb 2016', what: 'LIGO announces it.', src: 'LIGO' },
    { when: '3 Jun 2016', what: `Weisberg and Huang submit their paper: ${f.measurements2016.toLocaleString('en-US')} timing measurements over ${f.yearsOfTiming2016} years.`, src: 'arXiv' },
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

export function GravitationalWaveEnergyFieldGuide() {
  const f = PULSAR_PAIR_FACTS
  const p = pulsarShrinkNumbers()
  const g = gw150914Bookkeeping()
  const [m1, m2] = REAL_GW150914_ENERGY.initialSolarMasses
  const n0 = (v: number) => Math.round(v).toLocaleString('en-US')
  return (
    <div style={{ marginTop: '2rem', padding: '1.25rem', border: `2px solid ${GUIDE}`, borderRadius: '10px', backgroundColor: 'rgba(124, 58, 237, 0.04)' }}>
      <h3 style={{ marginTop: 0, color: GUIDE }}>The energy field guide</h3>
      <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
        On the page you watched a pair lose orbital energy as its wave carried energy away. This guide puts real numbers on that: a pair of stars whose orbit has been measured to shrink by a few millimetres per orbit, the energy bookkeeping of the first black-hole
        merger LIGO heard, and a side-by-side of the two. Seven short sections, with the sources beside them. Every item is marked as a measurement, a calculation made on this page, or something still open.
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
              <td style={cell}>“Gravitational waves were first seen by LIGO in 2015.”</td>
              <td style={cell}><strong>Half right</strong></td>
              <td style={cell}>LIGO was the first to sense the waves directly. The first evidence came earlier, from a pair of stars found in {f.discoveredYear}, whose shrinking orbit NASA calls “the first indirect evidence for the existence of gravitational waves”.</td>
            </tr>
            <tr>
              <td style={cell}>“A pair that sends out waves loses energy for free.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>NASA: “In order for the orbit to shrink, energy had to be leaving the binary system.”</td>
            </tr>
            <tr>
              <td style={cell}>“The shrinking of that pair was big and obvious.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>It was about “three millimeters per orbit”, on an orbit about {n0(f.semiMajorAxisKm)} km across.</td>
            </tr>
            <tr>
              <td style={cell}>“That pair will merge soon.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>NASA (in 1993): “it will take {f.millionYearsToMerge} million years for the stars to collide”.</td>
            </tr>
            <tr>
              <td style={cell}>“Only a tiny part of a pair’s mass turns into waves.”</td>
              <td style={cell}><strong>Fact for GW150914: about {g.sharePercent.toFixed(1)} percent</strong></td>
              <td style={cell}>About {g.radiatedSolarMasses} of the {g.beforeSolarMasses} Suns (the discovery paper; the share is calculated here). Small, but three Suns is a great deal of energy.</td>
            </tr>
            <tr>
              <td style={cell}>“The pulsar result agrees with Einstein to a small fraction of a percent.”</td>
              <td style={cell}><strong>Fact</strong></td>
              <td style={cell}>“within {f.agreementIn1993Percent} percent” in 1993 (NASA), and a ratio of {f.decayRatio} ± {f.decayRatioUncertainty} with {f.yearsOfTiming2016} years of data (Weisberg and Huang).</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={2} title="The pair of stars that is slowly shrinking">
        <Label kind="measured" />
        <p style={paragraph}>
          In {f.discoveredYear} Hulse and Taylor found a pulsar orbiting another star (the tutor’s point 6 tells the story). NASA says the two orbit each other “every eight hours”, more exactly {f.periodHours} hours, on an orbit with a semi-major axis (half its longest width) of
          {' '}{n0(f.semiMajorAxisKm)} km, and that the orbit shrinks by “about three millimeters per orbit” (3.1 mm in the educator guide).
        </p>
        <Label kind="page-numbers" />
        <p style={paragraph}>
          Three millimetres sounds like nothing. Here is what it adds up to. {f.periodHours} hours is {n0(p.periodSeconds)} seconds, so the pair makes about {n0(p.orbitsPerYear)} orbits a year, and the orbit shrinks by about {f.shrinkMillimetresPerOrbit} mm × {n0(p.orbitsPerYear)} ≈ {p.metresShrunkPerYear.toFixed(1)} metres
          a year. That is about 6 parts in a trillion of the orbit’s size with each orbit ({f.shrinkMillimetresPerOrbit} mm out of {n0(f.semiMajorAxisKm * 1_000_000)} mm). The pulsar is a very exact clock, so the shrinking shows up as time: NASA says “the 8-hour orbit should be {f.periodShrinkMicrosecondsPerYear} microseconds shorter every year”, which is
          about 3 parts in a billion of one orbit ({f.periodShrinkMicrosecondsPerYear} millionths of a second out of {n0(p.periodSeconds)} seconds).
        </p>
        <Label kind="measured" />
        <p style={paragraph}>
          In 1993, after {f.yearsOfTimingIn1993} years of timing, Taylor had found the orbital periods to be “within {f.agreementIn1993Percent} percent of general relativity’s predictions”. Thirty-five years of timing, {f.measurements2016.toLocaleString('en-US')} measurements, gave a ratio of “observed orbital period decrease due to gravitational wave damping”
          to the prediction of {f.decayRatio} ± {f.decayRatioUncertainty}, “thereby confirming the existence and strength of gravitational radiation as predicted by general relativity”. That ratio is {p.ratioOffsetPercent.toFixed(2)} percent below 1, about the size of its own uncertainty of {p.ratioUncertaintyPercent.toFixed(2)} percent (calculated here).
        </p>
        <p style={note}>
          <strong>Where this comes from.</strong> <em>Measured:</em> the period, the 3.1 mm, the 75 microseconds and the 0.3 percent (NASA, from Taylor’s timing) and the ratio (Weisberg and Huang, 2016). <em>Calculated here:</em> the orbits a year, the metres a year and the two small fractions, all from NASA’s rounded numbers.
          <em> Not claimed:</em> the pair’s distance and the power of its waves (no official page we could read gives them).
        </p>
      </Section>

      <Section n={3} title="The energy bookkeeping of GW150914, with a picture">
        <Label kind="page-numbers" />
        <p style={paragraph}>
          The discovery paper gives the two black holes’ masses before the merger as about {m1} and {m2} Suns, the final black hole as about {g.afterSolarMasses}, and the energy radiated as “3.0 M⊙c²”. Check the bookkeeping: {m1} + {m2} = {g.beforeSolarMasses}; {g.beforeSolarMasses} − {g.afterSolarMasses} = {g.missingSolarMasses};
          and {g.radiatedSolarMasses} ÷ {g.beforeSolarMasses} is about {g.sharePercent.toFixed(1)} percent, one part in {Math.round(g.onePartIn)}. The {g.missingSolarMasses} Suns that are missing from the final black hole are the {g.radiatedSolarMasses} Suns’ worth of energy that left in the waves (the tutor’s point 7 says what “worth of mass” means).
          So the energy in the wave did not come from nowhere: it came out of the total mass-energy of the pair. (The paper’s masses carry uncertainties, so this is a round-number check, not an exact one.)
        </p>
        <EnergyBars />
        <div style={{ ...note, color: 'inherit', fontSize: '0.875rem' }}>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>How to read this picture.</strong></p>
          <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
            <li><strong>Each bar</strong> is an amount of mass, measured along the scale at the bottom in Suns. One Sun is the mass of our Sun. A longer piece means more mass.</li>
            <li><strong>The top bar</strong> is the pair before the merger: the first black hole (about 36 Suns, teal) and the second (about 29 Suns, blue), end to end.</li>
            <li><strong>The bottom bar</strong> is what is left after the merger: the final black hole (about 62 Suns, teal) and a short <strong>orange piece of about 3 Suns</strong>, the mass-energy that left as gravitational waves.</li>
          </ul>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>A worked moment.</strong> The top bar ends at 65. In the bottom bar the teal piece ends at 62 and the orange piece fills the gap from 62 to 65. 65 − 62 = 3.</p>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>What to look for.</strong></p>
          <LookForList
            items={[
              { look: 'The two bars ending at the same place, 65.', means: 'Once the orange piece is counted, the mass after the merger adds up to the mass before it.', matters: 'the energy carried by the wave is accounted for: it came out of the pair, not from somewhere new.' },
              { look: 'The size of the orange piece against the whole bar.', means: `About ${g.radiatedSolarMasses} Suns out of ${g.beforeSolarMasses}, one part in ${Math.round(g.onePartIn)}.`, matters: 'a small share of the mass is still an enormous amount of energy, which is why LIGO could sense a wave from over a billion light years away.' },
              { look: 'The orange colour of the gap.', means: 'It is the only piece that is not a black hole.', matters: 'it is the energy that left the orbit, the thing the tutor’s points 1 and 2 describe.' },
            ]}
          />
        </div>
        <p style={note}>
          <strong>Where the real picture comes from.</strong> <em>Measured:</em> the masses and the 3.0 Suns’ worth, by LIGO (the discovery paper). <em>Calculated here:</em> the sums, the {g.sharePercent.toFixed(1)} percent and the bars’ lengths. <em>Imagined:</em> nothing. We copy no picture from LIGO.
        </p>
      </Section>

      <Section n={4} title="Two pairs, one process">
        <Label kind="summary" />
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <thead>
            <tr>
              <th style={cell} />
              <th style={cell}>Pulsar pair ({f.name})</th>
              <th style={cell}>GW150914</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={cell}><strong>What it is</strong></td>
              <td style={cell}>a pulsar and a neutron star, about {f.pulsarSolarMasses} and {f.companionSolarMasses} Suns (Weisberg and Huang); {p.totalSolarMasses.toFixed(2)} Suns in all (calculated here)</td>
              <td style={cell}>two black holes, about 36 and 29 Suns (the discovery paper)</td>
            </tr>
            <tr>
              <td style={cell}><strong>How big the orbit is</strong></td>
              <td style={cell}>about {n0(f.semiMajorAxisKm)} km across (NASA)</td>
              <td style={cell}>a few hundred km apart at the end (LIGO)</td>
            </tr>
            <tr>
              <td style={cell}><strong>How fast it loses energy</strong></td>
              <td style={cell}>about 3 mm of orbit per orbit; {f.periodShrinkMicrosecondsPerYear} microseconds shorter a year (NASA)</td>
              <td style={cell}>about {g.radiatedSolarMasses} Suns’ worth in a fraction of a second (LIGO)</td>
            </tr>
            <tr>
              <td style={cell}><strong>Time until the merger</strong></td>
              <td style={cell}>about {f.millionYearsToMerge} million years (NASA, 1993)</td>
              <td style={cell}>merged, and was detected on 14 September 2015</td>
            </tr>
            <tr>
              <td style={cell}><strong>How the loss was found</strong></td>
              <td style={cell}><strong>Indirectly</strong>, from the timing of the pulses</td>
              <td style={cell}><strong>Directly</strong>, as a wave</td>
            </tr>
          </tbody>
        </table>
        <p style={{ ...paragraph, marginTop: '0.75rem' }}>
          It is the same process, losing orbital energy to gravitational waves, at two very different speeds. The slow pair lets us watch the effect add up over decades, with a clock. The fast pair gives all of it in the time of a blink. This is the tutor’s points 1 and 2 on real systems.
          (The page’s energy line is straight; the tutor’s point 4 says a real inspiral loses energy faster as it closes in. The two real pairs fit that, but this guide does not derive it.)
        </p>
      </Section>

      <Section n={5} title="A timeline">
        <Label kind="measured" />
        <Timeline />
        <p style={note}>Only dates that appear on a page we read. “About four years later” is NASA’s own wording.</p>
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
            <tr><td style={cell}>The pulsar pair’s orbit shrinks, at the rate general relativity gives</td><td style={cell}>Pulse timing, {f.yearsOfTiming2016} years</td><td style={cell}><strong>Measured:</strong> ratio {f.decayRatio} ± {f.decayRatioUncertainty}</td></tr>
            <tr><td style={cell}>3.1 mm per orbit; {f.periodShrinkMicrosecondsPerYear} microseconds a year</td><td style={cell}>NASA, from Taylor’s timing</td><td style={cell}><strong>Measured</strong> (rounded figures, from the 1990s)</td></tr>
            <tr><td style={cell}>About {p.metresShrunkPerYear.toFixed(1)} metres a year</td><td style={cell}>Calculated here</td><td style={cell}><strong>A calculation on a rounded number</strong></td></tr>
            <tr><td style={cell}>About {g.radiatedSolarMasses} Suns left GW150914</td><td style={cell}>The discovery paper</td><td style={cell}><strong>Measured</strong> (3.0, ± 0.5 at 90 percent)</td></tr>
            <tr><td style={cell}>The pulsar pair merges in {f.millionYearsToMerge} million years</td><td style={cell}>NASA, 1993</td><td style={cell}><strong>Predicted, and an old figure</strong></td></tr>
            <tr><td style={cell}>The energy leaves as gravitational waves</td><td style={cell}>Both systems above</td><td style={cell}><strong>Settled:</strong> both fit</td></tr>
          </tbody>
        </table>
      </Section>

      <Section n={7} title="Where the sources differ, and what this guide does not tell you">
        <Label kind="debated" />
        <ul style={{ margin: 0, paddingLeft: '1.25rem', lineHeight: 1.6 }}>
          <li>
            <strong>The pair’s size.</strong> NASA’s educator guide says a semi-major axis of “500,000 km”; NASA’s online edition says the stars are “about a million miles apart”, about 1.6 million km. They may be different measures of the orbit. We show the first and do not choose between them.
          </li>
          <li>
            <strong>The period.</strong> {f.periodHours} hours (educator guide) against “every eight hours” (online edition): the second is a rounding.
          </li>
          <li>
            <strong>How well it agrees.</strong> “within {f.agreementIn1993Percent} percent” (1993, {f.yearsOfTimingIn1993} years) against {f.decayRatio} ± {f.decayRatioUncertainty} (2016, {f.yearsOfTiming2016} years): different data sets, both consistent with agreement.
          </li>
          <li>
            <strong>The educator guide’s date.</strong> It was written before 2015 (it says gravitational waves had not been directly observed), so we use only its 1974-era numbers.
          </li>
          <li>
            <strong>Not covered:</strong> the pulsar pair’s distance and wave power (no official page we could read gives them); the real energy-flux equations; other known pulsar pairs; why a smaller orbit has less energy (the tutor’s point 2). The Nobel Prize’s own 1993 page could not be read, so it is not linked.
          </li>
        </ul>
      </Section>

      <div style={{ ...note, marginTop: '1.5rem', fontSize: '0.875rem', color: 'inherit' }}>
        <p style={{ margin: '0 0 0.25rem' }}>
          <strong>Going further.</strong> Three pages, all opening in a new tab. (LIGO’s pages and the discovery paper are already listed above and below the tutor, so they are not repeated.)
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
        <strong>Source note.</strong> Read on 14 December 2026 through a summarising fetch tool: the abstract of Weisberg and Huang’s paper (submitted 3 June 2016), and NASA Goddard’s Cosmic Times 1993 online edition (page last updated December 2017) and educator guide (page last updated May 2019, but written before 2015).
        The GW150914 figures are from the discovery paper and LIGO’s summary, read earlier. No page states how its images may be reused, so we show none. Where we could find no page we could read: the Nobel Prize’s 1993 press release (access refused); the pulsar pair’s distance and wave power; a plain official explainer of an orbit’s energy
        (not claimed). As of December 2026.
      </p>
    </div>
  )
}
