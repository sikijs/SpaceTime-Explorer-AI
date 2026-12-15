import { useState } from 'react'
import type { ReactNode } from 'react'
import {
  GWTC4_COMBINED_HUBBLE,
  GWTC5_COMBINED_HUBBLE,
  HUBBLE_2017_CONTEXT,
  HUBBLE_AXIS,
  HUBBLE_FORECAST,
  PUBLISHED_HUBBLE,
  distanceTrial,
  hubbleAxisFraction,
  hubbleBars,
  precisionFacts,
  sinceThenFacts,
  tullyFisherHubble,
  widthMultiples,
} from '../physics/standardSirenExperiment'
import { ExternalLink } from './TidalEffectExperiment'
import { LookForList } from './WideBinariesExperiment'

// Gravitational Waves, Experiment 7: "The standard-siren field guide" (Step 10, 15 December 2026), shown after the tutor's explanation so that it gives away nothing before the
// learner has guessed (CLAUDE.md §12). Draft wording: docs/audit/gravitational-waves/07-fieldguide-draft-wording.md (owner's "all defaults", 15 December 2026). Every number comes from the
// physics module (CLAUDE.md §9). The 2017 paper and the forecast paper's abstract were read from their texts; the LIGO pages through raw HTML. No picture is copied.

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
  { href: 'https://arxiv.org/abs/2605.27227', label: 'LIGO, Virgo, KAGRA (2026), “GWTC-5.0: Constraints on the Cosmic Expansion Rate and Modified Gravitational-wave Propagation”', what: 'the paper behind the 236-event estimate; its abstract gives 71.7 and says it improves on the earlier catalogue (a scientific abstract of about ten lines).' },
  { href: 'https://arxiv.org/abs/2509.04348', label: 'LIGO, Virgo, KAGRA (2025), “GWTC-4.0: Constraints on the Cosmic Expansion Rate and Modified Gravitational-wave Propagation”', what: 'the paper for the earlier catalogue: 142 of 218 sources, 75.4 in its latest version.' },
  { href: 'https://arxiv.org/abs/1712.06531', label: 'Chen, Fishbach and Holz (2017), “A 2 per cent Hubble constant measurement from standard sirens within 5 years”', what: 'the forecast of how fast standard sirens could sharpen the answer, if many more events with light were found (the abstract is one paragraph).' },
]

// ---- Section 2: our own picture of four Hubble-constant values (published values; bars and ruler drawn here) ----
const LEFT = 250
const RIGHT = 640
const TOP = 76
const ROW = 52
const COL = { early: '#60a5fa', ladder: '#f59e0b', siren: '#4ade80' } as const

function HubbleBars() {
  const text = '#e5e7eb'
  const muted = '#9ca3af'
  const bars = hubbleBars()
  const x = (v: number) => LEFT + hubbleAxisFraction(v) * (RIGHT - LEFT)
  const bottom = TOP + bars.length * ROW
  const ticks = [55, 60, 65, 70, 75, 80, 85, 90]
  return (
    <svg viewBox="0 0 760 380" style={{ width: '100%', maxWidth: '760px', display: 'block', background: '#0f172a', borderRadius: '8px' }} role="img"
      aria-label="Four ranges for the Hubble constant on one ruler in kilometres per second per megaparsec: Planck about 67.7 plus or minus 0.46, SHoES about 73.2 plus or minus 1.7, GW170817 alone 70.0 from 62 to 82, and GWTC-5.0 combined 71.7 from 64.2 to 81.1.">
      <text x={16} y={26} fill={text} fontSize={14} fontWeight="bold">The Hubble constant, as four published ranges (km/s/Mpc)</text>
      <text x={16} y={46} fill={muted} fontSize={11}>Each bar is the published range; the white mark is the best value. A narrow bar is a precise measurement.</text>
      {bars.map((b, i) => {
        const y = TOP + i * ROW
        return (
          <g key={b.id}>
            <text x={LEFT - 10} y={y + 17} fill={text} fontSize={12} textAnchor="end">{b.label}</text>
            <text x={LEFT - 10} y={y + 31} fill={muted} fontSize={10} textAnchor="end">{b.detail}</text>
            <rect x={x(b.low)} y={y + 6} width={Math.max(3, x(b.high) - x(b.low))} height={24} fill={COL[b.kind]} opacity={0.85} rx={2} />
            <line x1={x(b.value)} y1={y + 2} x2={x(b.value)} y2={y + 34} stroke="#ffffff" strokeWidth={3} />
            <text x={Math.max(x(b.high), x(b.value)) + 8} y={y + 23} fill={text} fontSize={12} fontWeight="bold">
              {b.value.toFixed(1)}
              <tspan fill={muted} fontWeight="normal"> ({b.low.toFixed(1)} to {b.high.toFixed(1)})</tspan>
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
      <rect x={16} y={bottom + 34} width={12} height={12} fill={COL.early} />
      <text x={34} y={bottom + 44} fill={text} fontSize={11}>early universe (cosmic microwave background)</text>
      <rect x={330} y={bottom + 34} width={12} height={12} fill={COL.ladder} />
      <text x={348} y={bottom + 44} fill={text} fontSize={11}>the distance ladder</text>
      <rect x={500} y={bottom + 34} width={12} height={12} fill={COL.siren} />
      <text x={518} y={bottom + 44} fill={text} fontSize={11}>standard sirens</text>
      <text x={16} y={bottom + 66} fill={muted} fontSize={11}>The ruler runs from {HUBBLE_AXIS.min} to {HUBBLE_AXIS.max}. Planck and SHoES are the two values the 2017 paper compared itself with; their ranges are its “±”.</text>
    </svg>
  )
}

// ---- Section 3: an interactive trial of the distance (the page's round trip, run with a different distance) ----
function DistanceTrial() {
  const [distance, setDistance] = useState<number>(PUBLISHED_HUBBLE.bestDistanceMpc)
  const trial = distanceTrial(distance)
  const f1 = (v: number) => v.toFixed(1)
  return (
    <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: '1px dashed var(--border-color, #ccc)', borderRadius: '8px' }}>
      <p style={{ margin: '0 0 0.5rem', fontWeight: 'bold' }}>Try a distance (trial values)</p>
      <label style={{ display: 'block', marginBottom: '0.5rem' }}>
        Distance to the source: <strong>{f1(distance)} Mpc</strong>
        <input
          type="range"
          min={30}
          max={60}
          step={0.1}
          value={distance}
          onChange={(e) => setDistance(Number(e.target.value))}
          aria-label="Trial distance in megaparsecs"
          style={{ display: 'block', width: '100%', maxWidth: '420px' }}
        />
      </label>
      <p style={{ margin: '0 0 0.25rem' }}>
        {PUBLISHED_HUBBLE.velocityKmPerS.toLocaleString('en-US')} km/s ÷ {f1(distance)} Mpc = <strong>{f1(trial.hubbleConstant)} km/s/Mpc</strong>.
      </p>
      <p style={{ margin: '0 0 0.25rem' }}>
        Against the 2017 published range of {PUBLISHED_HUBBLE.low} to {PUBLISHED_HUBBLE.high}: <strong>{trial.reading}</strong>. Against Planck’s {HUBBLE_2017_CONTEXT.planck.value}: <strong>{trial.vsPlanck}</strong>. Against SHoES’s {HUBBLE_2017_CONTEXT.shoes.value}: <strong>{trial.vsShoes}</strong>.
      </p>
      <p style={{ ...note, margin: '0.25rem 0 0' }}>These are trial values. They show how the answer moves with the distance; they do not say the real distance was any of them. The real paper’s own best distance is {PUBLISHED_HUBBLE.bestDistanceMpc} Mpc.</p>
    </div>
  )
}

function Timeline() {
  const items: { when: string; what: string; src: string }[] = [
    { when: '17 Aug 2017', what: 'GW170817: the wave, the gamma-ray burst 1.7 seconds later and the light in NGC 4993.', src: 'GW170817 papers' },
    { when: '16 Oct 2017', what: 'The Hubble-constant paper is first posted to arXiv (v1), giving 70.0 (+12.0, −8.0).', src: 'arXiv' },
    { when: '18 Dec 2017', what: 'The forecast paper is first posted: about 2 percent within 5 years if enough events with light are found.', src: 'arXiv' },
    { when: 'Aug 2025', what: 'The GWTC-4.0 catalogue is released; its cosmology paper is first posted on 4 Sep 2025.', src: 'LSC summary; arXiv' },
    { when: '26 May 2026', what: 'GWTC-5.0 is announced; its cosmology paper (236 events) is first posted the same day.', src: 'LIGO Lab; arXiv' },
    { when: '4 Aug 2026', what: 'The GWTC-5.0 cosmology paper is revised (v2): 71.7 (+9.4, −7.5).', src: 'arXiv' },
    { when: '20 Aug 2026', what: 'The GWTC-4.0 cosmology paper is revised (v3): 75.4 (+12.8, −9.1).', src: 'arXiv' },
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

export function GravitationalWaveStandardSirenFieldGuide() {
  const f1 = (v: number) => v.toFixed(1)
  const f2 = (v: number) => v.toFixed(2)
  const pct = (v: number) => Math.round(v * 100)
  const widths = widthMultiples()
  const prec = precisionFacts()
  const since = sinceThenFacts()
  const g4 = GWTC4_COMBINED_HUBBLE
  const g5 = GWTC5_COMBINED_HUBBLE
  const ctx = HUBBLE_2017_CONTEXT
  return (
    <div style={{ marginTop: '2rem', padding: '1.25rem', border: `2px solid ${GUIDE}`, borderRadius: '10px', backgroundColor: 'rgba(124, 58, 237, 0.04)' }}>
      <h3 style={{ marginTop: 0, color: GUIDE }}>The standard-siren field guide</h3>
      <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
        You have seen how one wave and one galaxy gave a measurement of how fast the universe is expanding. This guide asks the questions a curious reader asks next: how does that answer compare with the others, why was the 2017 range so wide, how far can you move the answer by changing the distance, and what has happened since? Seven short
        sections, with the sources beside them. Every item is marked as a measurement, a calculation made on this page, or something still open.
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
              <td style={cell}>“The Hubble constant is a speed.”</td>
              <td style={cell}><strong>Half right</strong></td>
              <td style={cell}>It is a speed <em>for every megaparsec of distance</em>. The paper writes it v = H₀ × d for nearby sources: at 70 km/s/Mpc, a galaxy 1 Mpc farther away is moving away 70 km/s faster.</td>
            </tr>
            <tr>
              <td style={cell}>“A gravitational-wave measurement needs the distance ladder.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>The paper says its approach “does not require any form of cosmic ‘distance ladder’” and that the wave gives the distance “directly, without the use of intermediate astronomical distance measurements”.</td>
            </tr>
            <tr>
              <td style={cell}>“GW170817 settled the disagreement between the early-universe and ladder values.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>The paper says: “Our measurement does not resolve this tension, and is broadly consistent with both.” Its range, {PUBLISHED_HUBBLE.low} to {PUBLISHED_HUBBLE.high}, holds both Planck’s {ctx.planck.value} and SHoES’s {ctx.shoes.value}.</td>
            </tr>
            <tr>
              <td style={cell}>“Only an event seen in light can give a Hubble constant.”</td>
              <td style={cell}><strong>Myth, now</strong></td>
              <td style={cell}>The LIGO Collaboration’s latest summary says it has “only once successfully identified the exact source of a GW signal”, GW170817, yet its newest estimate uses {g5.events} events. The others are “dark sirens”, with no light: it combines each one’s distance with the galaxies that could host it, statistically.</td>
            </tr>
            <tr>
              <td style={cell}>“The wave alone gave the answer.”</td>
              <td style={cell}><strong>Half right</strong></td>
              <td style={cell}>The wave gave the distance (43.8 Mpc); the light, through the host galaxy, gave the speed (3,017 km/s). The answer needs both, as the tutor’s point 9 says.</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={2} title="Four published answers on one picture">
        <Label kind="page-numbers" />
        <p style={paragraph}>
          The picture sets GW170817’s answer beside the two values its own paper compared itself with, and beside the newest combined estimate. Each bar is a published range, in kilometres per second for every megaparsec; the white mark is the best value. The two sirens’ bars are asymmetric because that is how the papers print them (for example, 70.0 with 8.0 below and 12.0 above).
        </p>
        <HubbleBars />
        <div style={{ ...note, color: 'inherit', fontSize: '0.875rem' }}>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>How to read this picture.</strong></p>
          <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
            <li><strong>The ruler</strong> shows the Hubble constant in km/s/Mpc, from {HUBBLE_AXIS.min} to {HUBBLE_AXIS.max}. A value further right means a faster expansion.</li>
            <li><strong>Each coloured bar</strong> is a range the authors published: blue for the early-universe measurement (Planck, from the cosmic microwave background), amber for the distance ladder (SHoES), green for the two standard-siren results.</li>
            <li><strong>The white mark</strong> is each bar’s best value. For Planck and SHoES the bar is the value plus and minus the paper’s “±”; for the sirens it is the published range around the best value.</li>
            <li><strong>The width of a bar</strong> is the uncertainty. A narrow bar is a precise measurement; a wide one leaves room for many values.</li>
            <li><strong>“Planck” and “SHoES”</strong> are the names of two big projects. The picture uses the values as the 2017 paper quotes them, not their latest analyses.</li>
          </ul>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>A worked moment.</strong> Planck’s bar spans 2 × {ctx.planck.uncertainty} = {f2(2 * ctx.planck.uncertainty)}. GW170817’s spans {PUBLISHED_HUBBLE.high} − {PUBLISHED_HUBBLE.low} = {PUBLISHED_HUBBLE.high - PUBLISHED_HUBBLE.low}. {PUBLISHED_HUBBLE.high - PUBLISHED_HUBBLE.low} ÷ {f2(2 * ctx.planck.uncertainty)} is about {f1(widths.overPlanck)}: the siren’s range is about {Math.round(widths.overPlanck)} times as wide as Planck’s, and {f1(widths.overShoes)} times as wide as SHoES’s.</p>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>What to look for.</strong></p>
          <LookForList
            items={[
              { look: 'The long green bar for GW170817 against the short blue and amber bars.', means: `GW170817’s range (${PUBLISHED_HUBBLE.low} to ${PUBLISHED_HUBBLE.high}) is about ${Math.round(widths.overPlanck)} times as wide as Planck’s.`, matters: 'one event gave a measurement that was independent but loose: it could not, by itself, say which of the two sharper values is nearer the truth.' },
              { look: 'Where the two short bars sit, and the green bars over them.', means: `Planck (${ctx.planck.value}) and SHoES (${ctx.shoes.value}) do not overlap with each other, but both fall inside GW170817’s bar.`, matters: 'the paper calls the gap between those two values a tension of about “3σ level”; a siren is a third way of measuring, with different possible errors, and that is its value even when it is loose.' },
              { look: 'The lower green bar (GWTC-5.0) against the upper one (GW170817 alone).', means: `Combining ${g5.events} events narrowed the range to ${f1(since.low)} to ${f1(since.high)}, from ${PUBLISHED_HUBBLE.low} to ${PUBLISHED_HUBBLE.high}.`, matters: 'more events do sharpen the answer, but slowly: the new range is still wide beside Planck’s and SHoES’s.' },
            ]}
          />
        </div>
        <p style={note}>
          <strong>Where the real picture comes from.</strong> <em>Measured:</em> GW170817’s 70.0 (+12.0, −8.0), and Planck’s {ctx.planck.value} ± {ctx.planck.uncertainty} and SHoES’s {ctx.shoes.value} ± {ctx.shoes.uncertainty} as the paper quotes them (arXiv 1710.05835); GWTC-5.0’s {g5.paper.value} (+{g5.paper.plus}, −{g5.paper.minus}), 68 percent, from {g5.events} events (the paper’s abstract, arXiv 2605.27227). <em>Calculated here:</em> the bar positions and the width multiples. <em>Imagined:</em> nothing. We copy no picture.
        </p>
      </Section>

      <Section n={3} title="Move the distance, watch the answer">
        <Label kind="page-numbers" />
        <p style={paragraph}>
          The page’s round trip divided the host galaxy’s speed by the distance. Here you can change the distance and see how far the answer moves. The Hubble constant goes <em>down</em> as the distance goes up: it is a speed divided by a distance, so a source that is farther for the same speed means a slower expansion. With the paper’s own best distance, {PUBLISHED_HUBBLE.bestDistanceMpc} Mpc, you get {f1(PUBLISHED_HUBBLE.velocityKmPerS / PUBLISHED_HUBBLE.bestDistanceMpc)}.
          A second, independent distance to NGC 4993, from a method called Tully–Fisher (in our words: it links how fast a galaxy spins to how bright it is), is {ctx.tullyFisherMpc.value} ± {ctx.tullyFisherMpc.uncertainty} Mpc; the paper says the wave’s distance is “consistent” with it. That distance, with the same speed, would give {f1(tullyFisherHubble())}. A daily-life comparison: if you drive at a known speed for a time you only roughly remember, the distance you think you covered moves with the time you recall.
        </p>
        <DistanceTrial />
        <p style={note}>
          <strong>Where this comes from.</strong> <em>Measured:</em> the speed of {PUBLISHED_HUBBLE.velocityKmPerS.toLocaleString('en-US')} km/s, the distances {PUBLISHED_HUBBLE.bestDistanceMpc} Mpc (+{ctx.gwDistanceMpc.plus}, −{ctx.gwDistanceMpc.minus}) and {ctx.tullyFisherMpc.value} ± {ctx.tullyFisherMpc.uncertainty} Mpc (arXiv 1710.05835). <em>Calculated here:</em> every Hubble value in this section (speed ÷ distance). <em>Not claimed:</em> that the paper itself used these divisions: it combined the whole range of possible distances and tilts of the orbit.
        </p>
      </Section>

      <Section n={4} title="Why the range is wide, and how fast it could narrow">
        <Label kind="page-numbers" />
        <p style={paragraph}>
          The paper’s distance had “an ∼15% uncertainty”, because of detector noise, calibration, and “a geometrical factor dependent upon the correlation of distance with inclination angle”: a face-on pair far away can look like an edge-on one closer in (the tutor’s point 8). The paper’s own analysis puts GW170817’s tilt between 144 and 180 degrees, that is, nearly face-on (or face-off). The result is a range about ±{pct(prec.halfWidth2017)} percent wide ((12 + 8) ÷ 2 ÷ 70 = {f2(prec.halfWidth2017)}).
          A forecast made two months later, in December 2017, said LIGO and Virgo could reach about {pct(HUBBLE_FORECAST.fiveYearShare)} percent within five years and about {pct(HUBBLE_FORECAST.tenYearShare)} percent within a decade: {f1(prec.fiveYearImprovement)} times tighter than 2017’s {pct(prec.halfWidth2017)}. The forecast assumed more events with light. The Collaboration’s latest summary says that so far it has found the exact source only once, and GWTC-5.0’s combined
          range is about ±{pct(prec.halfWidth2026)} percent. That is better than 2017’s, from many events without light, but not close to the forecast’s 2 percent.
        </p>
        <p style={note}>
          <strong>Where this comes from.</strong> <em>Measured:</em> the 15 percent and its causes (arXiv 1710.05835); the forecast (arXiv 1712.06531, abstract); the “only once” sentence (LSC summary, 2026). <em>Calculated here:</em> the ±{pct(prec.halfWidth2017)} and ±{pct(prec.halfWidth2026)} percent and the ratio. <em>Not claimed:</em> why no second event with light was found, which the sources we read do not say.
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
            <tr><td style={cell}>GW170817 alone: 70.0 (+12.0, −8.0)</td><td style={cell}>The 2017 paper, 68.3 percent range</td><td style={cell}><strong>Published</strong>, wide</td></tr>
            <tr><td style={cell}>GWTC-5.0: {f1(g5.paper.value)} (+{g5.paper.plus}, −{g5.paper.minus}) or {f1(g5.summary.value)} (+{g5.summary.plus}, −{g5.summary.minus})</td><td style={cell}>The paper’s abstract (v2); the LSC summary</td><td style={cell}><strong>Published, two versions</strong>, section 7</td></tr>
            <tr><td style={cell}>The most probable value is 70.0, but the average is {ctx.posterior.mean}</td><td style={cell}>The 2017 paper’s Methods: “The posterior mean is 78 … and the standard deviation is 15”</td><td style={cell}><strong>Published</strong>: the range leans to higher values</td></tr>
            <tr><td style={cell}>The two ranges’ widths and the trial divisions</td><td style={cell}>Calculated here</td><td style={cell}><strong>Arithmetic</strong>, not the papers’</td></tr>
            <tr><td style={cell}>Whether sirens will reach 2 percent</td><td style={cell}>A 2017 forecast</td><td style={cell}><strong>A forecast</strong>, not a result</td></tr>
            <tr><td style={cell}>Which of Planck and SHoES is nearer the truth</td><td style={cell}>No source here</td><td style={cell}><strong>Not settled here:</strong> see “Cosmic Horizons 1”</td></tr>
          </tbody>
        </table>
      </Section>

      <Section n={7} title="Where the sources differ, and what this guide does not tell you">
        <Label kind="debated" />
        <ul style={{ margin: 0, paddingLeft: '1.25rem', lineHeight: 1.6 }}>
          <li><strong>GWTC-5.0’s answer.</strong> The LIGO summary says {f1(g5.summary.value)} (+{g5.summary.plus}, −{g5.summary.minus}), “25.7% more precise than” GWTC-4.0; the paper’s abstract, revised on 4 August 2026, says {f1(g5.paper.value)} (+{g5.paper.plus}, −{g5.paper.minus}), “a reduction by 22.0% of the H0 uncertainty”. The sources do not say why; the summary is probably tied to an earlier version of the paper, which we did not check. Either way the answer is about 71 to 72, with a range of about 64 to 81.</li>
          <li><strong>The earlier catalogue.</strong> This page’s tutor used to give 76.6 for GWTC-4.0. That figure is not on any page we read on 15 December: the paper’s latest version says {g4.value} (+{g4.plus}, −{g4.minus}), from {g4.eventsUsed} of {g4.eventsTotal} sources. The tutor now gives GWTC-5.0 instead.</li>
          <li><strong>The most probable value against the average.</strong> The 2017 paper’s headline, 70.0, is the most probable value; its own average is {ctx.posterior.mean}. Both come from one curve that leans towards higher values.</li>
          <li><strong>The CMB value.</strong> The 2017 paper quotes Planck as {ctx.planck.value} ± {ctx.planck.uncertainty}; the forecast paper quotes 66.93 ± 0.62; Cosmic Horizons 1 uses 67.4 ± 0.5 (Planck 2018). They are different analyses of one kind of measurement, so the “early-universe” bar has moved a little with the date.</li>
          <li><strong>The distance.</strong> The detection paper’s 40 Mpc, the Hubble paper’s {PUBLISHED_HUBBLE.bestDistanceMpc} Mpc (this page uses 40 for the run and mentions {PUBLISHED_HUBBLE.bestDistanceMpc}) and Tully–Fisher’s {ctx.tullyFisherMpc.value}: three estimates of one distance.</li>
          <li><strong>Not covered:</strong> how dark sirens work in detail (the LIGO summary explains them at length); the “spectral siren” method that uses the spread of masses; whether the tension is new physics (Cosmic Horizons 1); the general-relativistic formula this page replaces with a toy; later bright sirens (none found in the sources read).</li>
        </ul>
      </Section>

      <div style={{ ...note, marginTop: '1.5rem', fontSize: '0.875rem', color: 'inherit' }}>
        <p style={{ margin: '0 0 0.25rem' }}>
          <strong>Going further.</strong> Three pages, each opening in a new tab. (The 2017 paper, LIGO’s GW170817 summary, NASA’s Hubble-constant page and LIGO’s latest cosmology summary are already listed above and below the tutor, so they are not repeated.)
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
        <strong>Source note.</strong> Read on 15 December 2026: the Hubble-constant paper (arXiv 1710.05835, version 1, 16 October 2017) in full from its PDF; the abstracts of the forecast paper (arXiv 1712.06531), the GWTC-4.0 cosmology paper (2509.04348, version 3) and the GWTC-5.0 cosmology paper (2605.27227, version 2); LIGO’s “Latest constraints on cosmic expansion and general relativity with gravitational waves” and its news release of 26 May 2026, from the raw pages; and LIGO’s GW170817
        summary, NASA’s Hubble-constant page and LIGO’s other pages through a summarising fetch tool. No page states how its images may be reused, so we show none. Where we could find no page we could read: a plain NASA, ESA or ESO page on standard sirens; a second event seen in light; the cause of the two GWTC-5.0 figures; a version history of the GWTC-4.0 paper. As of December 2026.
      </p>
    </div>
  )
}
