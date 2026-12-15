import { useState } from 'react'
import type { ReactNode } from 'react'
import {
  GROWTH_SIZE_SLIDER,
  MILKY_WAY_ANDROMEDA,
  growthTimeForSize,
  growthTimeRows,
  milkyWayDiameterLightYears,
  realUniverse,
  realYearsPerTenfold,
} from '../physics/fateOfTheUniverseExperiment'
import { ExternalLink } from './TidalEffectExperiment'
import { LookForList } from './WideBinariesExperiment'

// Cosmology, Experiment 10: "The Fate of the Universe field guide" (Step 10, 15 December 2026), shown after the tutor's explanation so that it gives away nothing before the learner
// has guessed (CLAUDE.md §12). Draft wording: docs/audit/cosmology/10-fieldguide-draft-wording.md (owner's standing "approve all defaults", 15 December 2026). Every number comes from
// the physics module (CLAUDE.md §9). One NASA picture is shown (NASA's media guidelines, read 15 December 2026, say NASA images are generally not subject to copyright in the United
// States and may be used for educational purposes with NASA acknowledged). NASA's "Apocalypse When?" page was read as raw text by a helper; the picture was opened and looked at.

const BASE = import.meta.env.BASE_URL
const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const note = { fontSize: '0.8125rem', margin: '0.5rem 0 0', color: 'var(--text-muted)' } as const
const cell = { padding: '0.35rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const, verticalAlign: 'top' as const }
const captionStyle = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' } as const
const fmt = (n: number, digits = 0) => n.toLocaleString('en-US', { maximumFractionDigits: digits, minimumFractionDigits: digits })
const bil = (years: number, digits = 1) => fmt(years / 1e9, digits)
const REAL_COLOR = '#fbbf24' // gold, as the real universe elsewhere on the page
const NONE_COLOR = '#60a5fa' // blue, as the no-dark-energy universe elsewhere on the page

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
      ? 'Real measurements and records, as published'
      : kind === 'page-numbers'
        ? 'Figures calculated on this page'
        : kind === 'debated'
          ? 'Still debated, or still open'
          : 'What the sources say, in our words'
  const color = kind === 'measured' ? '#0f766e' : kind === 'page-numbers' ? '#7c3aed' : kind === 'debated' ? '#b45309' : '#0369a1'
  return <p style={{ margin: '0 0 0.75rem', fontSize: '0.75rem', fontWeight: 'bold', letterSpacing: '0.04em', textTransform: 'uppercase', color }}>{text}</p>
}

// ---- Section 2: our own picture of how long it takes to grow ----
const PLOT = { left: 170, right: 700, top: 84, rowH: 84, minLog: 0, maxLog: 6 }
// Years in billions on a logarithmic axis from 1 to 1,000,000 billion years.
const px = (billionYears: number) => PLOT.left + ((Math.log10(Math.max(billionYears, 1)) - PLOT.minLog) / (PLOT.maxLog - PLOT.minLog)) * (PLOT.right - PLOT.left)

function GrowthTimeChart() {
  const rows = growthTimeRows()
  const text = '#e5e7eb'
  const muted = '#9ca3af'
  const axisY = PLOT.top + rows.length * PLOT.rowH + 2
  const ticks = [1, 10, 100, 1000, 10000, 100000, 1000000]
  return (
    <svg viewBox="0 0 760 492" style={{ width: '100%', maxWidth: '760px', display: 'block', background: '#0f172a', borderRadius: '8px' }} role="img"
      aria-label={`Four groups of two bars on a logarithmic scale of billions of years from now. Years for the universe to grow to 2, 10, 100 and 1,000 times today's size: with the real dark energy ${rows.map((r) => bil(r.realYears)).join(', ')} billion years; with no dark energy ${rows.map((r) => bil(r.matterOnlyYears)).join(', ')} billion years.`}>
      <text x={16} y={24} fill={text} fontSize={14} fontWeight="bold">How long to grow N times bigger than today?</text>
      <text x={16} y={42} fill={muted} fontSize={11}>Gold: the real universe (70 percent dark energy). Blue: a universe with no dark energy. Years counted from today.</text>
      <text x={16} y={58} fill={muted} fontSize={11}>Each tick on the bottom scale is ten times the one before (a logarithmic scale).</text>
      {rows.map((r, i) => {
        const y = PLOT.top + i * PLOT.rowH
        return (
          <g key={r.size}>
            <text x={PLOT.left - 10} y={y + 24} fill={text} fontSize={12} fontWeight="bold" textAnchor="end">{fmt(r.size)} times today’s size</text>
            <rect x={PLOT.left} y={y} width={px(r.realYears / 1e9) - PLOT.left} height={22} fill={REAL_COLOR} opacity={0.9} />
            <text x={px(r.realYears / 1e9) + 6} y={y + 16} fill={REAL_COLOR} fontSize={11} fontWeight="bold">{bil(r.realYears)}</text>
            <rect x={PLOT.left} y={y + 28} width={px(r.matterOnlyYears / 1e9) - PLOT.left} height={22} fill={NONE_COLOR} opacity={0.9} />
            <text x={r.matterOnlyYears / 1e9 > 100000 ? px(r.matterOnlyYears / 1e9) - 6 : px(r.matterOnlyYears / 1e9) + 6} y={y + 44} fill={r.matterOnlyYears / 1e9 > 100000 ? '#0f172a' : NONE_COLOR} fontSize={11} fontWeight="bold" textAnchor={r.matterOnlyYears / 1e9 > 100000 ? 'end' : 'start'}>{bil(r.matterOnlyYears, r.matterOnlyYears / 1e9 >= 100 ? 0 : 1)}</text>
          </g>
        )
      })}
      <line x1={PLOT.left} y1={axisY} x2={PLOT.right} y2={axisY} stroke={muted} />
      {ticks.map((t) => (
        <g key={t}>
          <line x1={px(t)} y1={axisY} x2={px(t)} y2={axisY + 5} stroke={muted} />
          <text x={px(t)} y={axisY + 18} fill={muted} fontSize={10} textAnchor="middle">{fmt(t)}</text>
        </g>
      ))}
      <text x={(PLOT.left + PLOT.right) / 2} y={axisY + 34} fill={muted} fontSize={11} textAnchor="middle">billions of years from today (logarithmic scale)</text>
      <text x={16} y={axisY + 56} fill={muted} fontSize={11}>Both universes are matched to the real one today: the same size and expansion rate now (as in Part 2).</text>
    </svg>
  )
}

function SizeSlider() {
  const { minExponent, maxExponent, step, startExponent } = GROWTH_SIZE_SLIDER
  const [exponent, setExponent] = useState<number>(startExponent)
  const size = 10 ** exponent
  const row = growthTimeForSize(size)
  return (
    <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: '1px dashed var(--border-color, #ccc)', borderRadius: '8px' }}>
      <p style={{ margin: '0 0 0.5rem', fontWeight: 'bold' }}>Try a size (trial values)</p>
      <label style={{ display: 'block', marginBottom: '0.5rem' }}>
        The universe has grown to: <strong>{fmt(size, size < 10 ? 1 : 0)} times today’s size</strong>
        <input
          type="range"
          min={minExponent}
          max={maxExponent}
          step={step}
          value={exponent}
          onChange={(e) => setExponent(Number(e.target.value))}
          aria-label={`Trial size as a power of ten, from ${minExponent} to ${maxExponent}`}
          style={{ display: 'block', width: '100%', maxWidth: '420px' }}
        />
      </label>
      <p style={{ margin: '0 0 0.25rem' }}>
        In the real universe (70 percent dark energy) that takes <strong>{bil(row.realYears)} billion years</strong> from today. With no dark energy it would take <strong>{bil(row.matterOnlyYears, row.matterOnlyYears / 1e9 >= 100 ? 0 : 1)} billion years</strong>, which is <strong>{fmt(row.matterOnlyOverReal, 1)} times</strong> as long.
      </p>
      <p style={{ ...note, margin: '0.25rem 0 0' }}>
        These are trial values from this page’s model (a Hubble constant of 70, a flat universe, dark energy that never changes). They are what the model gives, not a forecast of the real future. The slider moves in powers of ten, so each step to the right is a bigger jump in size.
      </p>
    </div>
  )
}

// ---- Section 3: the NASA picture ----
function ThreeScenariosPicture() {
  const diameter = milkyWayDiameterLightYears()
  return (
    <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
      <img
        src={`${BASE}images/cosmology-fate/milky-way-andromeda-three-scenarios-hubble-stsci-01jv7n7e5277azx3x4hy9x68ct.jpg`}
        alt="A tall black picture headed 'Three Future Scenarios for Milky Way and Andromeda Encounter', with three panels. Panel 1, top left: a large tilted spiral galaxy and a smaller edge-on galaxy far apart on a dark starry field, labelled 'Galaxies bypass at 1 million light-year separation'. Panel 2, top right: two spiral galaxies side by side with slightly stretched arms, labelled 'At 500,000 light-years, dark matter provides friction that brings galaxies to a close encounter'. Panel 3, bottom: one large glowing galaxy with a dark orange dust lane, two merging galaxies, labelled 'A 100,000 light-year separation leads to a collision'."
        width={1400}
        height={1600}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', width: '560px', height: 'auto', borderRadius: '6px' }}
      />
      <figcaption style={captionStyle}>
        <strong>Three possible futures for our own galaxy.</strong> NASA’s page for the 2 June 2025 study calls this “Three Future Scenarios for Milky Way and Andromeda Encounter.” NASA’s caption: “Top left: Galaxies M81 and M82. Top right: NGC 6786, a pair of interacting galaxies. Bottom: NGC 520, two merging galaxies.” These are other galaxies, standing in for ours.
        <br />
        <em>Credit: Science: NASA, ESA, STScI, DSS, Till Sawala (University of Helsinki); Image Processing: Joseph DePasquale (STScI) (NASA’s release of 2 June 2025). We converted NASA’s 1,400 by 1,600 picture to a JPEG and changed nothing else. The page prints no reuse statement of its own.</em>
        <br />
        <strong>How to read this picture.</strong> <strong>Three panels</strong>, each a real Hubble photograph of a different pair of galaxies, picked to show what each outcome might look like. <strong>The words on each panel</strong> are NASA’s labels: panel 1, the galaxies “bypass at 1 million light-year separation”; panel 2, at 500,000 light-years “dark matter provides friction that brings galaxies to a close encounter”; panel 3, “a 100,000 light-year separation leads to a collision”. <strong>A light-year</strong> is the distance light travels in a year. <strong>For scale:</strong> NASA says 500,000 light-years is “five times the Milky Way’s diameter”, so the Milky Way is about 500,000 ÷ 5 = {fmt(diameter)} light-years across.
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> panel 1, two galaxies far apart and untouched. <strong>What it means:</strong> the two galaxies pass each other with no collision. <strong>Why it matters:</strong> NASA says that in about half of its simulations they do just that, so the old certainty is gone.
        <br />
        &bull; <strong>Look at</strong> panel 2, two spirals with slightly stretched arms. <strong>What it means:</strong> at about 500,000 light-years the pull of their dark-matter halos slows them, “friction that brings galaxies to a close encounter”. <strong>Why it matters:</strong> a flyby can still end in a merger later, which is why the outcome is so hard to call.
        <br />
        &bull; <strong>Look at</strong> panel 3, one tangled galaxy with a dark dust lane. <strong>What it means:</strong> two galaxies that have collided and are merging. <strong>Why it matters:</strong> this is the outcome NASA used to call almost certain; its 2025 study gives it a {fmt(MILKY_WAY_ANDROMEDA.collisionChanceWithinTenBillionYears * 100)} percent chance within {fmt(MILKY_WAY_ANDROMEDA.tenBillionYears / 1e9)} billion years.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> the three Hubble photographs, of other galaxies. <em>Calculated by NASA’s team:</em> the three outcomes, from {fmt(MILKY_WAY_ANDROMEDA.simulations)} simulations with {fmt(MILKY_WAY_ANDROMEDA.variablesConsidered)} uncertain variables (the pictures illustrate them; they are not simulation output). <em>Added by NASA:</em> the title, the numbers and the labels. <em>Calculated here:</em> the Milky Way’s size from NASA’s own two numbers.
      </figcaption>
    </figure>
  )
}

const LINKS = [
  { href: 'https://science.nasa.gov/missions/hubble/apocalypse-when-hubble-casts-doubt-on-certainty-of-galactic-collision/', label: 'NASA Science: “Apocalypse When? Hubble Casts Doubt on Certainty of Galactic Collision” (2 June 2025)', what: 'the new coin-flip odds for our galaxy and Andromeda, the three outcomes, and why astronomers are now less sure.' },
]

function Timeline() {
  const items: { when: string; what: string; src: string }[] = [
    { when: '16 Nov 2006', what: 'NASA’s Hubble release gives the start of the speed-up as “about five to six billion years ago” (Cosmology 5; tutor point 8).', src: 'NASA' },
    { when: '2012', what: 'NASA publishes a detailed analysis of Hubble observations, titled “Hubble Shows Milky Way is Destined for Head-on Collision with Andromeda Galaxy”, indicating “a direct impact in no more than 5 billion years”.', src: 'NASA' },
    { when: '2018', what: 'Planck’s final results: matter 0.315 ± 0.007 of the universe (Table 1).', src: 'Planck paper' },
    { when: '19 Mar 2025', what: 'DESI’s data “strengthen hints that dark energy is evolving” (tutor point 6).', src: 'DESI' },
    { when: '2 Jun 2025', what: `NASA and ESA report “approximately a 50-50 chance” that the Milky Way and Andromeda collide within ${fmt(MILKY_WAY_ANDROMEDA.tenBillionYears / 1e9)} billion years, from ${fmt(MILKY_WAY_ANDROMEDA.simulations)} simulations.`, src: 'NASA' },
    { when: '22 Jan 2026', what: 'The Dark Energy Survey’s final analysis fits the changing-dark-energy model “but no better” than the standard one (tutor point 6).', src: 'DES' },
    { when: '30 Jul 2026', what: 'DESI’s Lyman-alpha results agree with the standard model; the hints “may fade away” (tutor point 6).', src: 'DESI' },
  ]
  return (
    <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
      <tbody>
        {items.map((t) => (
          <tr key={t.when}>
            <td style={{ ...cell, fontWeight: 'bold', whiteSpace: 'nowrap' }}>{t.when}</td>
            <td style={cell}>{t.what}</td>
            <td style={{ ...cell, color: 'var(--text-muted)' }}>{t.src}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export function FateOfTheUniverseFieldGuide() {
  const rows = growthTimeRows()
  const real = realUniverse()
  const hundred = rows[2]
  const thousand = rows[3]
  return (
    <div style={{ marginTop: '2rem', padding: '1.25rem', border: `2px solid ${GUIDE}`, borderRadius: '10px', backgroundColor: 'rgba(124, 58, 237, 0.04)' }} data-testid="fate-field-guide">
      <h3 style={{ marginTop: 0, color: GUIDE }}>The Fate of the Universe field guide</h3>
      <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
        You have followed the model’s universe forward. This guide asks the same question about something closer to home, the future of our own galaxy, then turns the doubling times of the page into one more way of seeing how different the endings are. It sorts popular ideas about “the end” into myth, fact and open question. Seven short sections, with the sources beside them. Every item is marked as a measurement, a calculation made on this page, or something still open.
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
              <td style={cell}>“The Milky Way is certain to collide with Andromeda in a few billion years.”</td>
              <td style={cell}><strong>Myth</strong>, now</td>
              <td style={cell}>NASA’s 2025 page says its 2012 analysis indicated “a direct impact in no more than 5 billion years”. NASA in 2025: it “is far less inevitable than astronomers had previously suspected”; “approximately a 50-50 chance” within 10 billion years, and only “around 2%” for a head-on one in 4 to 5 billion.</td>
            </tr>
            <tr>
              <td style={cell}>“Expansion will tear apart our galaxy, the Solar System and us.”</td>
              <td style={cell}><strong>Not in this model</strong></td>
              <td style={cell}>Tutor point 5: things held together by their own gravity do not expand; what grows is the space between groups. A “big rip” needs dark energy that gets stronger, which this page’s constant dark energy does not give (tutor point 7).</td>
            </tr>
            <tr>
              <td style={cell}>“The universe will end in a big crunch.”</td>
              <td style={cell}><strong>Not what this model gives</strong></td>
              <td style={cell}>ESO names it as one of three endings, needing dark energy to decrease. NASA says it is “likely the universe will continue to expand forever” (tutor point 7). Even with no dark energy, this page’s flat model never reverses: it slows for ever.</td>
            </tr>
            <tr>
              <td style={cell}>“Scientists have shown that dark energy is weakening.”</td>
              <td style={cell}><strong>Not settled</strong></td>
              <td style={cell}>DESI’s 2025 data gave “hints”, at 3.1σ with the oldest light alone, short of a discovery; the 2026 results (the Dark Energy Survey in January, DESI’s Lyman-alpha in July) have neither confirmed nor ruled it out (tutor point 6).</td>
            </tr>
            <tr>
              <td style={cell}>“Some galaxies we can see now will one day vanish from view.”</td>
              <td style={cell}><strong>Fact, in the model</strong></td>
              <td style={cell}>NASA (2011): “light emitted from galaxies a certain distance from us will never be able to reach us due to the accelerating expansion”. See Cosmology 8, tutor point 10.</td>
            </tr>
            <tr>
              <td style={cell}>“Each tenfold of growth takes ever longer.”</td>
              <td style={cell}><strong>Depends</strong></td>
              <td style={cell}>With this page’s real dark energy each tenfold takes about the same time, about {bil(realYearsPerTenfold())} billion years; with none, each takes more than thirty times as long as the last (section 2, calculated here).</td>
            </tr>
            <tr>
              <td style={cell}>“What is dark energy?”</td>
              <td style={cell}><strong>Open</strong></td>
              <td style={cell}>NASA’s plain answer is “The short answer is: We don’t know” (tutor, “Not covered here”).</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={2} title="How long to grow ten times, a hundred times, a thousand times?">
        <Label kind="page-numbers" />
        <p style={paragraph}>
          The page’s doublings are one way to compare the two futures. Here is another: how long, from today, until the universe has grown to 2, 10, 100 and 1,000 times its present size, for the real universe and for one with no dark energy. (A daily-life comparison: two cars start together; one keeps driving at a steady speed and the other eases off the pedal. Asked how long to reach the 10th, 100th and 1,000th kilometre, the steady car’s times grow evenly and the slowing car’s explode.)
        </p>
        <GrowthTimeChart />
        <div style={{ ...note, color: 'inherit', fontSize: '0.875rem' }}>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>How to read this picture.</strong></p>
          <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
            <li><strong>Each pair of bars</strong> is one target size: 2, 10, 100 or 1,000 times today’s size (named on the left). A longer bar means a longer wait.</li>
            <li><strong>The gold bar</strong> is the real universe (70 percent dark energy); <strong>the blue bar</strong> is a universe with no dark energy. Both are counted in billions of years from today.</li>
            <li><strong>The scale along the bottom is logarithmic:</strong> each tick is ten times the one before, so a bar twice as long on the picture is not twice as many years but far more.</li>
          </ul>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>A worked moment.</strong> The real universe reaches 100 times today’s size after {bil(hundred.realYears)} billion years and 1,000 times after {bil(thousand.realYears)}, so the extra tenfold takes {bil(thousand.realYears)} − {bil(hundred.realYears)} ≈ {bil(realYearsPerTenfold())} billion years (worked from the unrounded figures). That is {fmt(realYearsPerTenfold() / real.longTermDoublingTimeYears, 2)} doublings of the settled {bil(real.longTermDoublingTimeYears, 2)} billion years (a tenfold is about 3.32 doublings: three doublings give 2 × 2 × 2 = 8, a little short of 10).</p>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>What to look for.</strong></p>
          <LookForList
            items={[
              { look: 'The gold bars, growing in even steps on a log scale.', means: `The real universe takes ${bil(rows[1].realYears)}, ${bil(hundred.realYears)} and ${bil(thousand.realYears)} billion years for 10, 100 and 1,000 times: each extra tenfold costs about ${bil(realYearsPerTenfold())} billion years.`, matters: 'A steady cost for each tenfold is the signature of steady, endless growth: the same doubling time, over and over.' },
              { look: 'The blue bars, running off the scale to the right.', means: `With no dark energy, 100 times takes ${bil(hundred.matterOnlyYears, 0)} billion years and 1,000 times ${bil(thousand.matterOnlyYears, 0)}.`, matters: 'Without dark energy the growth slows more and more, so each tenfold takes more than thirty times as long as the one before: the universe still grows, but ever more slowly.' },
              { look: 'The top pair, 2 times today’s size.', means: `The two waits are ${bil(rows[0].realYears)} and ${bil(rows[0].matterOnlyYears)} billion years, not far apart.`, matters: 'In the near future the two universes are almost alike; the huge difference is in the far future, which is why the question needs time to answer.' },
            ]}
          />
        </div>
        <p style={note}>
          <strong>Where the real picture comes from.</strong> <em>Measured and published:</em> nothing in the chart (the universe’s shares and expansion rate are the page’s given values, Table 1). <em>Calculated here:</em> every bar and ratio, from the page’s model. <em>Not claimed:</em> that the real universe will follow either column; the gold bars hold only if dark energy stays constant (tutor point 6).
        </p>
        <SizeSlider />
      </Section>

      <Section n={3} title="A coin flip for our own galaxy">
        <Label kind="measured" />
        <p style={paragraph}>
          On 2 June 2025 NASA reported that Hubble and ESA’s Gaia telescope had re-examined the long-held prediction of a Milky Way and Andromeda collision. NASA says a study led by Till Sawala of the University of Helsinki, using “22 different variables” and “100,000 simulations”, found “approximately a 50-50 chance” that the two galaxies collide within 10 billion years. Sawala’s own words: “Even using the latest and most precise observational data available, the future of the Local Group of several dozen galaxies is uncertain.” Two things pull on the outcome, says NASA: Andromeda’s satellite galaxy M33 pulls the Milky Way “a little bit more towards it”, while our own satellite, the Large Magellanic Cloud, “pulls the Milky Way off the orbital plane and away from Andromeda”.
        </p>
        <ThreeScenariosPicture />
      </Section>

      <Section n={4} title="A timeline">
        <Label kind="measured" />
        <Timeline />
        <p style={note}>Only dates that appear on a page we read. The expansion’s discovery is in Cosmology 5; the oldest light is Cosmology 3.</p>
      </Section>

      <Section n={5} title="How sure are we?">
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <thead>
            <tr>
              <th style={cell}>Finding</th>
              <th style={cell}>How it is known</th>
              <th style={cell}>How sure</th>
            </tr>
          </thead>
          <tbody>
            <tr><td style={cell}>The doublings take about 10.7, 11.4 and 11.6 billion years</td><td style={cell}>This page’s model: exact arithmetic given a flat universe with constant dark energy</td><td style={cell}><strong>Exact in the model</strong>; the model is an assumption (tutor point 8)</td></tr>
            <tr><td style={cell}>The bars in section 2</td><td style={cell}>The same model, asked a different question</td><td style={cell}><strong>Our calculation</strong>; the real future may differ if dark energy changes</td></tr>
            <tr><td style={cell}>The Milky Way and Andromeda collide within 10 billion years</td><td style={cell}>{fmt(MILKY_WAY_ANDROMEDA.simulations)} simulations over {fmt(MILKY_WAY_ANDROMEDA.variablesConsidered)} uncertain variables (NASA, 2025; <em>Nature Astronomy</em>)</td><td style={cell}><strong>About 50-50</strong>; Sawala: “we are now less certain about the outcome”</td></tr>
            <tr><td style={cell}>The universe “will continue to expand forever”</td><td style={cell}>NASA: “it’s likely the universe will continue to expand forever”</td><td style={cell}><strong>Likely</strong>, if dark energy stays as it is</td></tr>
            <tr><td style={cell}>Dark energy is changing</td><td style={cell}>DESI’s hints (3.1σ with the oldest light) and 2026 results</td><td style={cell}><strong>Not settled</strong></td></tr>
            <tr><td style={cell}>What dark energy is</td><td style={cell}>NASA: “We don’t know”</td><td style={cell}><strong>Open</strong></td></tr>
          </tbody>
        </table>
      </Section>

      <Section n={6} title="Where the sources differ, and what this guide does not tell you">
        <Label kind="debated" />
        <ul style={{ margin: 0, paddingLeft: '1.25rem', lineHeight: 1.6 }}>
          <li><strong>2012 and 2025.</strong> The same NASA mission team that titled a 2012 page “Destined for Head-on Collision” now says the chance is about even. NASA’s 2025 page does not give the often-quoted “4.5 billion years”; it says the 2012 analysis indicated an impact “in no more than 5 billion years”.</li>
          <li><strong>Which galaxies are in the pictures.</strong> NASA’s three panels show other galaxies (M81 and M82, NGC 6786, NGC 520) as stand-ins; they are not simulations of ours.</li>
          <li><strong>The three “endings”.</strong> ESO, NASA’s Hubble page and NASA’s Dark Energy page word them differently (tutor point 7); the model gives only the first.</li>
          <li><strong>ESA/Hubble’s own release on the Milky Way and Andromeda</strong> could not be read (its address returned “forbidden”), so this guide uses NASA’s page alone and quotes nothing from ESA.</li>
          <li><strong>Not covered:</strong> what happens to stars, black holes and the Sun (NASA’s page says the Sun will likely burn out in about 5 billion years); how the Local Group’s other galaxies behave; any figure beyond what the model gives for the far future of the whole universe. No plain NASA or ESA page was found for how likely a “big rip” is (searched 15 December 2026).</li>
        </ul>
      </Section>

      <Section n={7} title="Going further">
        <p style={paragraph}>One new page, opening in a new tab. (The pages already listed above are not repeated.)</p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          {LINKS.map((link) => (
            <li key={link.href}>
              <ExternalLink href={link.href}>{link.label}</ExternalLink>: {link.what}
            </li>
          ))}
        </ul>
      </Section>

      <p style={{ ...note, marginTop: '1.5rem' }}>
        <strong>Source note.</strong> Read on 15 December 2026 as raw text, by a helper: NASA’s “Apocalypse When?” page (2 June 2025; shows “Last Updated May 27, 2026”). NASA’s media guidelines (read 15 December 2026) say NASA images “generally are not subject to copyright in the United States”, may be used for educational purposes, and that NASA should be acknowledged.
        Not read: ESA/Hubble’s release (heic2508) and its licence page (both returned “forbidden”), the <em>Nature Astronomy</em> paper, NASA’s 2012 page itself (only its title and a sentence about it appear on the 2025 page), and any ESA page on the far future.
      </p>
    </div>
  )
}
