import type { ReactNode } from 'react'
import {
  ARRIVAL_AXIS,
  LIGHT_ARRIVALS,
  MULTI_MESSENGER_FACTS,
  arrivalLogFraction,
  arrivalMultipleOfGamma,
  speedGapEstimate,
} from '../physics/gravitationalWaveRealEventsExperiment'
import { ExternalLink } from './TidalEffectExperiment'
import { LookForList } from './WideBinariesExperiment'

// Gravitational Waves, Experiment 4: "The multi-messenger field guide" (Step 10, 14 December 2026), shown after the tutor's explanation so that it gives away nothing before the learner has
// guessed (CLAUDE.md §12). Draft wording: docs/audit/gravitational-waves/04-fieldguide-draft-wording.md (owner's "all defaults", 14 December 2026). Every number comes from the physics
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
  { href: 'https://arxiv.org/abs/1710.05834', label: 'LIGO, Virgo, Fermi GBM and INTEGRAL (2017), “Gravitational Waves and Gamma-rays from a Binary Neutron Star Merger: GW170817 and GRB 170817A”', what: 'the gamma-ray paper: the 1.74-second delay and what it says about the speed of gravity (the abstract is a few lines).' },
]

// 5.37e47 -> "5.4 × 10⁴⁷"; 3e-15 -> "3 × 10⁻¹⁵"
const superscripts: Record<string, string> = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' }
function scientific(value: number, digits = 0): string {
  const exponent = Math.floor(Math.log10(Math.abs(value)))
  const mantissa = value / 10 ** exponent
  return `${mantissa.toFixed(digits)} × 10${String(exponent).split('').map((d) => superscripts[d]).join('')}`
}

// ---- Section 2: our own log-ruler of arrival times (published times; ruler drawn here) ----
const LEFT = 60
const RIGHT = 700
const RULER_Y = 160

const COLOURS: Record<string, string> = { gamma: '#a78bfa', optical: '#facc15', ultraviolet: '#38bdf8', xray: '#2dd4bf', radio: '#f97316' }
// Alternate labels above and below the ruler so that close marks (visible light and ultraviolet; X-rays and radio) do not overlap.
const PLACEMENT: Record<string, { above: boolean; anchor: 'start' | 'end' }> = {
  gamma: { above: true, anchor: 'start' },
  optical: { above: true, anchor: 'end' },
  ultraviolet: { above: false, anchor: 'end' },
  xray: { above: true, anchor: 'end' },
  radio: { above: false, anchor: 'end' },
}

function ArrivalRuler() {
  const text = '#e5e7eb'
  const muted = '#9ca3af'
  const x = (seconds: number) => LEFT + arrivalLogFraction(seconds) * (RIGHT - LEFT)
  const ticks: { s: number; label: string }[] = [
    { s: 1, label: '1 s' },
    { s: 10, label: '10 s' },
    { s: 100, label: '100 s' },
    { s: 1_000, label: '1,000 s' },
    { s: 10_000, label: '10,000 s' },
    { s: 100_000, label: '100,000 s' },
    { s: 1_000_000, label: '1,000,000 s' },
  ]
  return (
    <svg viewBox="0 0 760 340" style={{ width: '100%', maxWidth: '760px', display: 'block', background: '#0f172a', borderRadius: '8px' }} role="img"
      aria-label="A logarithmic ruler of time after the merger of GW170817, from 1 second to about 20 days, with five marks: gamma rays at 1.7 seconds, visible light at 10.9 hours, ultraviolet at about 15 hours, X-rays at 9 days and radio waves at 16 days.">
      <text x={16} y={26} fill={text} fontSize={14} fontWeight="bold">GW170817: when each kind of light was first seen (time after the merger)</text>
      <line x1={LEFT} y1={RULER_Y} x2={RIGHT} y2={RULER_Y} stroke={muted} strokeWidth={2} />
      <text x={x(1)} y={RULER_Y + 38} fill={muted} fontSize={10} textAnchor="start">(1 hour = 3,600 s; 1 day = 86,400 s)</text>
      {LIGHT_ARRIVALS.map((a) => {
        const place = PLACEMENT[a.id]
        const stemEnd = place.above ? RULER_Y - 48 : RULER_Y + 70
        const labelY1 = place.above ? stemEnd - 38 : stemEnd + 16
        return (
          <g key={a.id}>
            <line x1={x(a.seconds)} y1={RULER_Y} x2={x(a.seconds)} y2={stemEnd} stroke={COLOURS[a.id]} strokeWidth={2} />
            <circle cx={x(a.seconds)} cy={RULER_Y} r={6} fill={COLOURS[a.id]} />
            <text x={x(a.seconds) + (place.anchor === 'start' ? -4 : 4)} y={labelY1} fill={COLOURS[a.id]} fontSize={12} fontWeight="bold" textAnchor={place.anchor}>{a.kind}</text>
            <text x={x(a.seconds) + (place.anchor === 'start' ? -4 : 4)} y={labelY1 + 14} fill={text} fontSize={11} textAnchor={place.anchor}>{a.instrument}</text>
            <text x={x(a.seconds) + (place.anchor === 'start' ? -4 : 4)} y={labelY1 + 28} fill={text} fontSize={11} textAnchor={place.anchor}>{a.text}</text>
          </g>
        )
      })}
      {ticks.map((t) => (
        <g key={t.s}>
          <line x1={x(t.s)} y1={RULER_Y - 5} x2={x(t.s)} y2={RULER_Y + 5} stroke={muted} />
          <rect x={x(t.s) - 34} y={RULER_Y + 11} width={68} height={14} fill="#0f172a" />
          <text x={x(t.s)} y={RULER_Y + 22} fill={muted} fontSize={10} textAnchor="middle">{t.label}</text>
        </g>
      ))}
      <text x={16} y={296} fill={muted} fontSize={11}>Each step to the right is ten times longer than the one before (a logarithmic ruler).</text>
      <text x={16} y={312} fill={muted} fontSize={11}>The wave itself arrives at time zero, which cannot be drawn on this ruler.</text>
      <text x={16} y={328} fill={muted} fontSize={11}>Times are as published (rounded); the ruler and its marks are drawn here. It runs from {ARRIVAL_AXIS.minSeconds} second to about 23 days.</text>
    </svg>
  )
}

function Timeline() {
  const items: { when: string; what: string; src: string }[] = [
    { when: '14 Sep 2015', what: 'GW150914. (A flash 0.4 seconds later reported by Fermi was never confirmed; see the tutor.)', src: 'LIGO' },
    { when: '17 Aug 2017', what: `GW170817, at ${MULTI_MESSENGER_FACTS.mergerTimeUtc}; the gamma-ray burst 1.7 seconds later; the light over the following weeks.`, src: 'arXiv, LIGO, NASA' },
    { when: '16 Oct 2017', what: 'The announcements (NASA, ESO), and the two papers are submitted to arXiv.', src: 'NASA, ESO, arXiv' },
    { when: '20 Oct 2017', what: 'The gamma-ray paper is published in The Astrophysical Journal Letters.', src: 'arXiv' },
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

export function GravitationalWaveRealEventsFieldGuide() {
  const f = MULTI_MESSENGER_FACTS
  const e = speedGapEstimate()
  const optical = LIGHT_ARRIVALS[1]
  const n0 = (v: number) => Math.round(v).toLocaleString('en-US')
  return (
    <div style={{ marginTop: '2rem', padding: '1.25rem', border: `2px solid ${GUIDE}`, borderRadius: '10px', backgroundColor: 'rgba(124, 58, 237, 0.04)' }}>
      <h3 style={{ marginTop: 0, color: GUIDE }}>The multi-messenger field guide</h3>
      <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
        On the page you saw that the neutron-star merger GW170817 gave light as well as a gravitational wave. This guide follows the hunt for that light, hour by hour and day by day, asks what a gap of less than two seconds between the wave and the first light can tell us about gravity, and shows where the
        sources give slightly different numbers. Seven short sections, with the sources beside them. Every item is marked as a measurement, a calculation made on this page, or something still open.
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
              <td style={cell}>“The light and the wave arrived at the same moment.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>The gamma-ray burst came “(+{f.gammaDelaySeconds} ± {f.gammaDelayUncertaintySeconds}) s” after the wave. Close, but not the same moment.</td>
            </tr>
            <tr>
              <td style={cell}>“Gravitational waves travel slower than light.”</td>
              <td style={cell}><strong>Not found</strong></td>
              <td style={cell}>The published test puts any difference between their speeds between {scientific(f.speedLimitLower)} and +{scientific(f.speedLimitUpper)} times the speed of light: at most a few parts in a thousand trillion.</td>
            </tr>
            <tr>
              <td style={cell}>“One telescope found the light.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>One telescope, the 1 m Swope in Chile, was first, “less than 11 hours” after the merger, but “multiple teams” found it “within an hour”, and ESO says “about {f.observatoriesEso} observatories” took part.</td>
            </tr>
            <tr>
              <td style={cell}>“All the light arrived at once.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>Gamma rays after 1.7 seconds; visible light within hours; ultraviolet about 15 hours; X-rays about 9 days; radio about 16 days.</td>
            </tr>
            <tr>
              <td style={cell}>“The gravitational-wave detectors pointed at the galaxy.”</td>
              <td style={cell}><strong>Half right</strong></td>
              <td style={cell}>They gave a patch of sky of about {f.localisationSquareDegrees} square degrees. The light found the galaxy, NGC 4993.</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={2} title="How the hunt for the light unfolded, with a picture">
        <Label kind="measured" />
        <p style={paragraph}>
          The merger time was {f.mergerTimeUtc} on 17 August 2017. About {f.automatedAnalysisMinutes} minutes later, LIGO’s automated analysis found the wave’s candidate signal, and “within minutes” telescopes around the world began a search. The wave had arrived first, and then, 1.7 seconds after it, Fermi’s Gamma-ray Burst Monitor
          saw a burst of gamma rays (INTEGRAL’s shield saw it too). The wave’s first estimate of the source’s place was a patch of about {f.localisationSquareDegrees} square degrees at {f.distanceMegaparsecs} megaparsecs. Then, “less than 11 hours” after the merger, the Swope telescope in Chile reported a bright new point of light in the galaxy NGC 4993, and
          “multiple teams” saw the same thing “within an hour”. About 15 hours after the merger NASA’s Swift saw it “unexpectedly bright in ultraviolet light”, and it “faded rapidly”; on {f.hubbleStartDate} Hubble began imaging it. X-rays were first seen about 9 days after the merger by NASA’s Chandra, and radio waves about 16 days after it by the Very Large Array. The
          picture puts the five arrivals on one ruler. The gaps run from under two seconds to over two weeks, so the ruler is <strong>logarithmic</strong>: each step to the right is ten times longer than the one before.
        </p>
        <ArrivalRuler />
        <div style={{ ...note, color: 'inherit', fontSize: '0.875rem' }}>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>How to read this picture.</strong></p>
          <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
            <li><strong>The ruler</strong> shows time after the merger, in seconds. “1 hour” is 3,600 seconds and “1 day” is 86,400 seconds. Time zero, when the wave arrived, is just off the left-hand end.</li>
            <li><strong>It is logarithmic.</strong> Each tick is ten times the one before. That lets 1.7 seconds and 16 days share one picture, which a straight ruler could not do.</li>
            <li><strong>Each coloured dot</strong> is the first time one kind of light was seen: violet for gamma rays, yellow for visible light, blue for ultraviolet, teal for X-rays and orange for radio waves. Under each name is the instrument that is credited with it and its time.</li>
            <li><strong>The labels</strong> are placed above and below the ruler only so that dots that are close together do not overlap. Above or below means nothing.</li>
          </ul>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>A worked moment.</strong> The visible light came {optical.text} after the merger, which is {n0(optical.seconds)} seconds (10.9 × 3,600). The gamma rays came 1.7 seconds after it. {n0(optical.seconds)} ÷ 1.7 is about {n0(Math.round(arrivalMultipleOfGamma('optical') / 1000) * 1000)}: the visible light came about {n0(Math.round(arrivalMultipleOfGamma('optical') / 1000) * 1000)} times later than the gamma rays.</p>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>What to look for.</strong></p>
          <LookForList
            items={[
              { look: 'The spread from the violet dot to the orange dot.', means: 'The first signal came 1.7 seconds after the merger and the last, in radio waves, about 16 days after it.', matters: 'one event gave news over a span of more than a million seconds, so telescopes had to keep watching for weeks, not just for a night.' },
              { look: 'The order of the dots, left to right: gamma, visible, ultraviolet, X-ray, radio.', means: 'Each kind of light was seen later than the one before.', matters: 'the order is part of what astronomers use to work out what was happening. The tutor and the page’s points 4 and 10 say what the light showed.' },
              { look: 'The two dots close together, yellow and blue (visible and ultraviolet).', means: 'They are only about 4 hours apart (10.9 and about 15 hours).', matters: 'the first optical sighting and the first ultraviolet look came within the same night and the next morning, so the source was caught early, while it was still bright and changing.' },
            ]}
          />
        </div>
        <p style={note}>
          <strong>Where the real picture comes from.</strong> <em>Measured:</em> all five times, by Fermi, the Swope telescope, Swift, Chandra and the Very Large Array (as published, rounded). <em>Calculated here:</em> the seconds and the ruler’s positions. <em>Imagined:</em> nothing. We copy no picture from NASA, ESO or LIGO.
        </p>
      </Section>

      <Section n={3} title="What a gap of 1.7 seconds says about gravity">
        <Label kind="page-numbers" />
        <p style={paragraph}>
          The wave and the gamma rays travelled for about {n0(f.tripYears / 1e6)} million years (ESO and NASA: about 130 million light-years) and arrived {f.gammaDelaySeconds} seconds apart. That is a very small gap for a very long trip. Calculated here: {n0(f.tripYears / 1e6)} million years is about {scientific(e.tripSeconds, 1)} seconds
          ({n0(f.tripYears / 1e6)} million × 31.6 million seconds in a year), so {f.gammaDelaySeconds} seconds out of {scientific(e.tripSeconds, 1)} is about <strong>{scientific(e.fractionOfTrip)}</strong> of the trip. If gravitational waves went even a little faster or slower than light, the gap would have grown to be far more than that. The
          published test turns the gap into a limit on the difference between the speed of gravity and the speed of light: between <strong>{scientific(f.speedLimitLower)}</strong> and <strong>+{scientific(f.speedLimitUpper)}</strong> times the speed of light. That is about the same size as the number we just found: the upper end is about {e.upperLimitOverFraction.toFixed(1)} times it
          and the lower end about {e.lowerLimitOverFraction.toFixed(0)} times it. (The paper also allows for the wave and the light leaving the merger at slightly different moments, so its limit is not just this division, and we do not reproduce that part.)
        </p>
        <p style={note}>
          <strong>Where this comes from.</strong> <em>Measured:</em> the delay and the limit (the gamma-ray paper, arXiv 1710.05834), the distance (ESO, NASA). <em>Calculated here:</em> the trip time in seconds and the {scientific(e.fractionOfTrip)}. <em>Not claimed:</em> the paper’s assumption about when each signal left (its abstract does not give it).
        </p>
      </Section>

      <Section n={4} title="How big was the search?">
        <Label kind="measured" />
        <p style={paragraph}>
          From the waves alone, LIGO and Virgo placed the source in a patch of sky of about {f.localisationSquareDegrees} square degrees (the multi-messenger paper’s abstract, “initially”); ESO says about {f.localisationEsoSquareDegrees}. That is the “large region of the southern sky” within which telescopes had to find one new point of light. The light was found in under 11 hours, in
          the galaxy NGC 4993. The distance from the waves ({f.distanceMegaparsecs} megaparsecs, give or take {f.distanceUncertaintyMegaparsecs}) and the distance of NGC 4993 (about {f.distanceMegaparsecs} megaparsecs) agreed, and ESO says the estimates “agree that GW170817 was at the same distance as NGC 4993, about 130 million light-years”. That agreement is how astronomers knew they had the right galaxy.
        </p>
        <p style={note}><strong>Where this comes from.</strong> <em>Measured:</em> the patch, the distances. No calculation. We make no comparison with the Moon or the whole sky, because no page we read gives a number we could use for one.</p>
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
            <tr><td style={cell}>The gamma-ray burst came {f.gammaDelaySeconds} ± {f.gammaDelayUncertaintySeconds} s after the wave</td><td style={cell}>Fermi, INTEGRAL, LIGO, Virgo</td><td style={cell}><strong>Measured</strong></td></tr>
            <tr><td style={cell}>The speed of gravity differs from the speed of light by between {scientific(f.speedLimitLower)} and +{scientific(f.speedLimitUpper)}</td><td style={cell}>The gamma-ray paper</td><td style={cell}><strong>A published limit</strong>, with assumptions we did not read</td></tr>
            <tr><td style={cell}>About {scientific(e.fractionOfTrip)} of the trip</td><td style={cell}>Calculated here</td><td style={cell}><strong>A rough calculation</strong>, not the paper’s</td></tr>
            <tr><td style={cell}>Visible light within 11 hours; X-rays about 9 days; radio about 16 days</td><td style={cell}>Swope, Chandra, the Very Large Array</td><td style={cell}><strong>Measured</strong>, rounded</td></tr>
            <tr><td style={cell}>Why the X-rays were late</td><td style={cell}>NASA’s one sentence</td><td style={cell}><strong>Not settled here:</strong> left to the tutor</td></tr>
          </tbody>
        </table>
      </Section>

      <Section n={7} title="Where the sources differ, and what this guide does not tell you">
        <Label kind="debated" />
        <ul style={{ margin: 0, paddingLeft: '1.25rem', lineHeight: 1.6 }}>
          <li><strong>The gap.</strong> “(+{f.gammaDelaySeconds} ± {f.gammaDelayUncertaintySeconds}) s” (the gamma-ray paper), “~1.7 s” (the multi-messenger paper), “Just 1.7 seconds” (NASA), “About two seconds” (ESO), “Less than two seconds” (LIGO): roundings of one measurement.</li>
          <li><strong>The search area.</strong> {f.localisationSquareDegrees} square degrees (the multi-messenger paper) against about {f.localisationEsoSquareDegrees} (ESO). The sources do not say why; the paper’s abstract says “initially”.</li>
          <li><strong>The first visible light.</strong> “less than 11 hours” (the paper), “10.9 hours” (LIGO’s image caption), “Within 12 hours” (NASA).</li>
          <li><strong>The X-rays.</strong> “~9 days after the merger” (the paper, LIGO) against NASA’s “nine days after the source was discovered”, and a first detection dated {f.chandraFirstDetectionDate} (NASA’s visualisation page). The first and the last agree on nine days after 17 August; NASA’s phrase counts from a different starting point.</li>
          <li><strong>The ultraviolet.</strong> Swift’s first look at “about 15 hours” (NASA) against the paper’s “a blue transient that faded within 48 hours”: two different statements, not a clash.</li>
          <li><strong>How many observatories.</strong> “About {f.observatoriesEso}” (ESO) against “dozens” (NASA).</li>
          <li><strong>Not covered:</strong> why the X-rays came late (the tutor and NASA’s one sentence, “because we viewed it from the side”); the kilonova and gold (the page’s point 10); the derivation of the speed limit (the paper’s body was not read); the paper’s other tests (Lorentz invariance and the equivalence principle); the distance from the waves as a way to measure the Universe (Gravitational Waves 7); later events.</li>
        </ul>
      </Section>

      <div style={{ ...note, marginTop: '1.5rem', fontSize: '0.875rem', color: 'inherit' }}>
        <p style={{ margin: '0 0 0.25rem' }}>
          <strong>Going further.</strong> One page, opening in a new tab. (LIGO’s press release and science summaries, the multi-messenger paper, NASA’s Chandra release and visualisation and ESO’s release are already listed above and below the tutor, so they are not repeated.)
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
        <strong>Source note.</strong> Read on 14 December 2026 through a summarising fetch tool: the abstracts of the gamma-ray paper (arXiv 1710.05834, submitted 16 October 2017) and the multi-messenger paper (arXiv 1710.05833), LIGO’s science summary “The dawn of multi-messenger astrophysics” (no date printed), NASA’s “NASA Missions Catch First Light from a
        Gravitational-Wave Event” and its visualisation page “Doomed Neutron Stars Create Blast of Light and Gravitational Waves” (both 16 October 2017), and ESO’s press release eso1733 (16 October 2017). No page states how its images may be reused, so we show none. Where we could find no page we could read: the distance and the emission-delay assumption behind the speed limit (the paper’s body was not read);
        a plain official explainer of why the X-rays were late beyond NASA’s one sentence; a plain official page on the speed of gravity (not claimed). As of December 2026.
      </p>
    </div>
  )
}
