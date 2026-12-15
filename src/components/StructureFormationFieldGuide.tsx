import { useState } from 'react'
import type { ReactNode } from 'react'
import {
  ESO_FILAMENT,
  GROWTH_TIME_SLIDER_BILLION_YEARS,
  WEBB_FILAMENT,
  growthAtTimeAfterBigBang,
  growthMoments,
  lateShareOfGrowth,
  startFacts,
} from '../physics/structureFormationExperiment'
import { ExternalLink } from './TidalEffectExperiment'
import { LookForList } from './WideBinariesExperiment'
import { ORDINARY_COLOR } from './StructureFormationPictures'

// Cosmology, Experiment 9: "The Cosmic Web field guide" (Step 10, 15 December 2026), shown after the tutor's explanation so that it gives away nothing before the learner has
// guessed (CLAUDE.md §12). Draft wording: docs/audit/cosmology/09-fieldguide-draft-wording.md (owner's standing "approve all defaults", 15 December 2026). Every number comes from the
// physics module (CLAUDE.md §9). One ESO picture is shown (ESO's usage page, read 15 December 2026, says its images are licensed under Creative Commons Attribution 4.0 and may be
// reproduced provided the credit is clear and visible and unaltered). NASA's Webb page, ESO's picture page and usage page and NASA/JPL's dark-matter pages were read as raw text by helpers.

const BASE = import.meta.env.BASE_URL
const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const note = { fontSize: '0.8125rem', margin: '0.5rem 0 0', color: 'var(--text-muted)' } as const
const cell = { padding: '0.35rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const, verticalAlign: 'top' as const }
const captionStyle = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' } as const
const fmt = (n: number, digits = 0) => n.toLocaleString('en-US', { maximumFractionDigits: digits, minimumFractionDigits: digits })
const percent = (share: number, digits = 0) => fmt(share * 100, digits)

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

// ---- Section 2: our own picture of how much of a ripple's growing was done by when ----
const PLOT = { left: 236, right: 690, top: 80, rowH: 58 }
const px = (share: number) => PLOT.left + share * (PLOT.right - PLOT.left)
const MOMENT_NAMES: Record<string, { name: string; note: string }> = {
  webbThread: { name: 'Webb’s thread of galaxies', note: '830 million years after the Big Bang' },
  esoFilament: { name: 'ESO’s filament', note: 'when its light left (calculated here)' },
  halfAge: { name: 'Half of today’s age', note: 'about 6.7 billion years (calculated here)' },
  today: { name: 'Today', note: '13.47 billion years in this model' },
}

function ShareChart() {
  const moments = growthMoments()
  const text = '#e5e7eb'
  const muted = '#9ca3af'
  const axisY = PLOT.top + moments.length * PLOT.rowH + 2
  const ticks = [0, 0.25, 0.5, 0.75, 1]
  return (
    <svg viewBox="0 0 760 360" style={{ width: '100%', maxWidth: '760px', display: 'block', background: '#0f172a', borderRadius: '8px' }} role="img"
      aria-label={`Four bars showing how much of a ripple's growth since the oldest light had happened by each moment, as a share of the growth to today: ${moments.map((m) => `${MOMENT_NAMES[m.id].name}, ${percent(m.shareOfGrowthToToday)} percent`).join('; ')}.`}>
      <text x={16} y={24} fill={text} fontSize={14} fontWeight="bold">How much of the growing was done by then?</text>
      <text x={16} y={42} fill={muted} fontSize={11}>Amber bar: the share of a ripple’s growth since the oldest light (ordinary matter, this page’s model).</text>
      <text x={16} y={58} fill={muted} fontSize={11}>Full width is today’s growth of about {fmt(startFacts('ordinary').growthSinceStart)} times.</text>
      {moments.map((m, i) => {
        const y = PLOT.top + i * PLOT.rowH
        return (
          <g key={m.id}>
            <text x={PLOT.left - 10} y={y + 14} fill={text} fontSize={12} fontWeight="bold" textAnchor="end">{MOMENT_NAMES[m.id].name}</text>
            <text x={PLOT.left - 10} y={y + 29} fill={muted} fontSize={10} textAnchor="end">{MOMENT_NAMES[m.id].note}</text>
            <rect x={PLOT.left} y={y} width={PLOT.right - PLOT.left} height={26} fill="#1e293b" />
            <rect x={PLOT.left} y={y} width={px(m.shareOfGrowthToToday) - PLOT.left} height={26} fill={ORDINARY_COLOR} opacity={0.9} />
            <text x={Math.min(px(m.shareOfGrowthToToday) + 8, PLOT.right - 150)} y={y + 18} fill={m.shareOfGrowthToToday > 0.8 ? '#0f172a' : text} fontSize={12} fontWeight="bold">
              ×{fmt(m.growthSinceOldestLight)} ({percent(m.shareOfGrowthToToday)}%)
            </text>
          </g>
        )
      })}
      <line x1={PLOT.left} y1={axisY} x2={PLOT.right} y2={axisY} stroke={muted} />
      {ticks.map((t) => (
        <g key={t}>
          <line x1={px(t)} y1={axisY} x2={px(t)} y2={axisY + 5} stroke={muted} />
          <text x={px(t)} y={axisY + 18} fill={muted} fontSize={10} textAnchor="middle">{percent(t)}%</text>
        </g>
      ))}
      <text x={(PLOT.left + PLOT.right) / 2} y={axisY + 34} fill={muted} fontSize={11} textAnchor="middle">share of the growth from the oldest light to today</text>
      <text x={16} y={axisY + 56} fill={muted} fontSize={11}>“×146” means a ripple has grown 146 times since the oldest light was released.</text>
    </svg>
  )
}

function TimeSlider() {
  const { min, max, step, start } = GROWTH_TIME_SLIDER_BILLION_YEARS
  const [billion, setBillion] = useState<number>(start)
  const m = growthAtTimeAfterBigBang(billion * 1e9)
  return (
    <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: '1px dashed var(--border-color, #ccc)', borderRadius: '8px' }}>
      <p style={{ margin: '0 0 0.5rem', fontWeight: 'bold' }}>Try a moment in cosmic history (trial values)</p>
      <label style={{ display: 'block', marginBottom: '0.5rem' }}>
        Years since the Big Bang: <strong>{fmt(billion, 1)} billion</strong>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={billion}
          onChange={(e) => setBillion(Number(e.target.value))}
          aria-label={`Trial time since the Big Bang in billions of years, from ${min} to ${max}`}
          style={{ display: 'block', width: '100%', maxWidth: '420px' }}
        />
      </label>
      <p style={{ margin: '0 0 0.25rem' }}>
        In this page’s model, a ripple of ordinary matter has by then grown <strong>{fmt(m.growthSinceOldestLight)} times</strong> since the oldest light. That is <strong>{percent(m.shareOfGrowthToToday, 1)} percent</strong> of the growth to today. The model’s redshift for that moment is <strong>{fmt(m.redshift, 2)}</strong>.
      </p>
      <p style={{ ...note, margin: '0.25rem 0 0' }}>
        These are trial values from this page’s model, which leaves radiation out and uses a Hubble constant of 70, so they are rough for the earliest times. They describe a small ripple still in its first stage of growth, not a real galaxy. The slider starts at 0.8 billion years, close to Webb’s thread.
      </p>
    </div>
  )
}

// ---- Section 3: the ESO picture ----
function FilamentPicture() {
  return (
    <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
      <img
        src={`${BASE}images/cosmology-structure/eso-potw2504a-cosmic-web-filament.jpg`}
        alt="A black field of small coloured galaxies and a few bright stars. On the right, a large purple, cloud-like glow forms two bright blobs, one near the top and one near the bottom, joined by a thinner narrow neck between them, with ragged purple arms. Small galaxies and stars sit inside and around the glow."
        width={1945}
        height={1915}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', width: '560px', height: 'auto', borderRadius: '6px' }}
      />
      <figcaption style={captionStyle}>
        <strong>The clearest picture yet of a thread of the cosmic web.</strong> ESO’s caption says the filament was imaged with the Very Large Telescope, “is shown here in purple overlaid on a background image from the NASA/ESA Hubble Space Telescope”, is “made of gas clumped together by the influence of dark matter”, and “stretches out for 3 million light-years, connecting two distant galaxies in the early Universe”. The light “took 11 billion years to reach us”, and it took “about 150 hours of observations”.
        <br />
        <em>Credit: ESO/D. Tornotti et al./Hubble: M. Revalski, P. Francis et al. (ESO’s picture of the week, 29 January 2025). Licence: Creative Commons Attribution 4.0 (ESO’s usage page). ESO’s “large” JPEG, 1,945 by 1,915 pixels, unaltered.</em>
        <br />
        <strong>How to read this picture.</strong> <strong>The black background with small coloured specks</strong> is a Hubble picture of a patch of sky: each speck is a galaxy or a star. <strong>The purple glow</strong> is not a photograph of anything you could see by eye: it is faint light from gas (ESO’s table says “Ly-alpha (redshifted)”, 513 nanometres; our reading: Lyman-alpha is light from hydrogen) caught by the VLT’s MUSE instrument and shown in purple. <strong>The two bright purple blobs</strong>, one near the top and one near the bottom, sit around two galaxies, and <strong>the thin neck between them</strong> is the filament joining them (our reading of ESO’s caption).
        <br />
        <strong>A worked moment.</strong> ESO says the light took 11 billion years to arrive. This page’s model puts today’s age at 13.47 billion years, so the light left when the universe was 13.47 − 11 = {fmt(growthMoments()[1].yearsAfterBigBang / 1e9, 2)} billion years old (calculated here; with NASA’s 13.8 it would be 2.8).
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> the neck between the two big blobs. <strong>What it means:</strong> gas stretching between two galaxies for 3 million light-years. <strong>Why it matters:</strong> it is a piece of the “cosmic web” that your page’s ripples grow into: matter gathered into threads, not spread evenly.
        <br />
        &bull; <strong>Look at</strong> the black gaps either side of the glow. <strong>What it means:</strong> little or no gas was caught there. <strong>Why it matters:</strong> NASA’s words for the web are “gigantic barren voids in between”: the empty regions are part of the pattern.
        <br />
        &bull; <strong>Look at</strong> the small galaxies sitting inside the glow. <strong>What it means:</strong> they lie along or near the filament. <strong>Why it matters:</strong> galaxies are found where the matter has gathered, not scattered at random (section 1).
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> the VLT’s MUSE observation (about 150 hours) and the Hubble background image. <em>Added by ESO:</em> the purple colour. <em>Calculated here:</em> the {fmt(growthMoments()[1].yearsAfterBigBang / 1e9, 2)} billion years in the worked moment. <em>Not claimed:</em> that this filament is typical, or that its gas shows how fast any ripple grew.
      </figcaption>
    </figure>
  )
}

const LINKS = [
  { href: 'https://www.eso.org/public/images/potw2504a/', label: 'ESO: “Revealing a filament from the cosmic web” (picture of the week, 29 January 2025)', what: 'the picture above, with ESO’s caption, its colours and filters and the link to the research paper.' },
  { href: 'https://science.nasa.gov/missions/webb/nasas-webb-identifies-the-earliest-strands-of-the-cosmic-web/', label: 'NASA Science: “NASA’s Webb Identifies the Earliest Strands of the Cosmic Web” (29 June 2023)', what: 'the thread of 10 galaxies 830 million years after the Big Bang, anchored by a quasar, and the questions it raises about the first black holes.' },
]

function Timeline() {
  const items: { when: string; what: string; src: string }[] = [
    { when: '7 Jan 2007', what: 'ESA/Hubble releases the COSMOS map of normal and dark matter (tutor point 9).', src: 'ESA/Hubble' },
    { when: '5 Feb 2015', what: 'NASA/JPL’s Planck release: the oldest light shows “where matter had just begun to clump together into the seeds of the galaxies we see around us today”.', src: 'NASA/JPL' },
    { when: '2018', what: 'Planck’s final results: the oldest light’s redshift is 1089.80 ± 0.21 (Table 1).', src: 'Planck paper' },
    { when: '29 Jun 2023', what: `NASA announces Webb’s thread of ${WEBB_FILAMENT.galaxies} galaxies, ${fmt(WEBB_FILAMENT.yearsAfterBigBang / 1e6)} million years after the Big Bang and ${fmt(WEBB_FILAMENT.lengthLightYears / 1e6)} million light-years long, anchored by a quasar called J0305-3150.`, src: 'NASA' },
    { when: '29 Jan 2025', what: `ESO shows “the clearest image yet of a filament”: ${fmt(ESO_FILAMENT.lengthLightYears / 1e6)} million light-years of gas joining two galaxies, after about ${fmt(ESO_FILAMENT.hoursObserved)} hours of observations.`, src: 'ESO' },
    { when: '26 Jan 2026', what: 'NASA/JPL publishes a Webb map of dark matter containing nearly 800,000 galaxies, “twice as sharp as any dark matter map made by other observatories” (tutor point 4).', src: 'NASA/JPL' },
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

export function StructureFormationFieldGuide() {
  const moments = growthMoments()
  const webb = moments[0]
  const half = moments[2]
  const total = startFacts('ordinary').growthSinceStart
  return (
    <div style={{ marginTop: '2rem', padding: '1.25rem', border: `2px solid ${GUIDE}`, borderRadius: '10px', backgroundColor: 'rgba(124, 58, 237, 0.04)' }} data-testid="structure-field-guide">
      <h3 style={{ marginTop: 0, color: GUIDE }}>The Cosmic Web field guide</h3>
      <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
        You have followed one small region as it grew. This guide is about what many such regions add up to: the threads and voids of the cosmic web. It looks at two real filaments, asks how much of a ripple’s growing was done by the time we see them, and sorts popular ideas about the web into myth, fact and open question. Seven short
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
              <td style={cell}>“Galaxies are scattered across the sky at random.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>NASA: “Galaxies are not scattered randomly across the universe.” They gather “into vast interconnected filamentary structures with gigantic barren voids in between”.</td>
            </tr>
            <tr>
              <td style={cell}>“The cosmic web is only a computer picture; nobody has seen it.”</td>
              <td style={cell}><strong>Partly myth</strong></td>
              <td style={cell}>ESO says its 2025 picture is “the clearest image yet of a filament from this cosmic web”: gas, imaged with the Very Large Telescope after about 150 hours. “Clearest yet” is not “the first”, and the colour is added.</td>
            </tr>
            <tr>
              <td style={cell}>“A filament is a long string of stars.”</td>
              <td style={cell}><strong>Not quite</strong></td>
              <td style={cell}>ESO’s filament is “made of gas clumped together by the influence of dark matter”; NASA’s Webb thread is “a thread-like arrangement of 10 galaxies”. Both are 3 million light-years long, a coincidence: they are different objects.</td>
            </tr>
            <tr>
              <td style={cell}>“Most of the growing happens late, once galaxies are easy to see.”</td>
              <td style={cell}><strong>Myth</strong>, in this page’s model</td>
              <td style={cell}>By half of today’s age a ripple has already grown about {fmt(half.growthSinceOldestLight)} times, {percent(half.shareOfGrowthToToday)} percent of its growth to today; the second half adds the other {percent(lateShareOfGrowth())} percent (calculated here, tutor point 5 says why it slows).</td>
            </tr>
            <tr>
              <td style={cell}>“Dark matter clumped first and pulled ordinary matter in after it.”</td>
              <td style={cell}><strong>Thought so; not timed here</strong></td>
              <td style={cell}>NASA/JPL: “Scientists think dark matter began to clump together first”, and Richard Massey: “They grew up together.” Tutor point 4 gives what this page’s model assumes.</td>
            </tr>
            <tr>
              <td style={cell}>“The web has finished forming.”</td>
              <td style={cell}><strong>Not in NASA’s words</strong></td>
              <td style={cell}>NASA says the “cosmic web” “started out tenuous and became more distinct over time”, and that the team “believes the filament will eventually evolve into a massive cluster of galaxies”. Dark energy slows the growth (tutor point 5); it does not stop all change.</td>
            </tr>
            <tr>
              <td style={cell}>“How did the first quasars’ black holes get so big so soon?”</td>
              <td style={cell}><strong>Open</strong></td>
              <td style={cell}>NASA’s Feige Wang: “you need to start growing from a massive ‘seed’ black hole”, and even then it “still needs to accrete a million times more matter at the maximum possible rate for its entire lifetime”. No page we read settles it.</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={2} title="How much of the growing was done by then?">
        <Label kind="page-numbers" />
        <p style={paragraph}>
          Your page followed a small ripple of ordinary matter from the oldest light to today and found it grows about {fmt(total)} times. Here is how that growing is spread over time. Four moments, each with a bar: when Webb’s thread of galaxies is seen, when the light of ESO’s filament left, half of today’s age, and today.
          (A daily-life comparison: a plant grows fastest while it is young and bushy; by the time you notice it tower over the fence, much of its growing may be behind it.)
        </p>
        <ShareChart />
        <div style={{ ...note, color: 'inherit', fontSize: '0.875rem' }}>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>How to read this picture.</strong></p>
          <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
            <li><strong>Each row</strong> is a moment in cosmic history, named on the left. The two filaments’ moments come from NASA (830 million years after the Big Bang) and from ESO (light that travelled 11 billion years).</li>
            <li><strong>The amber bar</strong> shows how much of the growth is done: its full width, the dark track behind it, is today’s growth of about {fmt(total)} times, the figure from Part 1.</li>
            <li><strong>The label “×146 (17%)”</strong> means a ripple has by then grown 146 times since the oldest light, which is 17 percent of the way to today’s {fmt(total)} times.</li>
            <li><strong>A ripple of ordinary matter</strong> is the only kind drawn, and radiation is left out, as on the rest of the page. The earliest times are rough.</li>
          </ul>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>A worked moment.</strong> At 830 million years the model gives a growth of {fmt(webb.growthSinceOldestLight)}. As a share of today’s {fmt(total)}: {fmt(webb.growthSinceOldestLight)} ÷ {fmt(total)} = {percent(webb.shareOfGrowthToToday, 1)} percent.</p>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>What to look for.</strong></p>
          <LookForList
            items={[
              { look: 'The top bar, Webb’s thread at 830 million years.', means: `By then a ripple has grown about ${fmt(webb.growthSinceOldestLight)} times, ${percent(webb.shareOfGrowthToToday)} percent of its growth to today.`, matters: 'Webb sees a thread already in place when most of the growing is still to come; structure was beginning early in the story.' },
              { look: 'The third bar, half of today’s age.', means: `A ripple has grown about ${fmt(half.growthSinceOldestLight)} times, ${percent(half.shareOfGrowthToToday)} percent of its growth to today.`, matters: 'Two thirds of the growing is done in the first half of history, so most of a ripple’s growth comes early, not late.' },
              { look: 'The gap between the third bar and the full bar.', means: `The second half of history, 6.7 billion years, adds only the other ${percent(lateShareOfGrowth())} percent.`, matters: 'The growth slows late on, which is the dark energy of Cosmology 5 at work (tutor point 5).' },
            ]}
          />
        </div>
        <p style={note}>
          <strong>Where the real picture comes from.</strong> <em>Measured and published:</em> the 830 million years (NASA, Webb, 2023) and the 11 billion years of light travel (ESO, 2025). <em>Calculated here:</em> every bar, label and percentage, and ESO’s filament’s age, from this page’s model. <em>Not claimed:</em> that either filament’s own gas or galaxies grew by exactly these amounts: the model follows one small ripple in its first stage of growth, not a real filament.
        </p>
        <TimeSlider />
      </Section>

      <Section n={3} title="A thread of the cosmic web, photographed">
        <Label kind="measured" />
        <p style={paragraph}>
          In January 2025 ESO showed what it calls the clearest image yet of a filament of the cosmic web: not a computer simulation but the faint glow of real gas, between two galaxies in the early universe. It was caught by ESO’s Very Large Telescope in about 150 hours, and the team was led by Davide Tornotti, a PhD student at the University of Milano-Bicocca in Italy.
        </p>
        <FilamentPicture />
      </Section>

      <Section n={4} title="A timeline">
        <Label kind="measured" />
        <Timeline />
        <p style={note}>Only dates that appear on a page we read. The oldest-light story (COBE, Planck) is in the introduction, and the dark-matter evidence is in Cosmology 4.</p>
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
            <tr><td style={cell}>A thread of 10 galaxies existed 830 million years after the Big Bang</td><td style={cell}>Webb’s observations of the quasar J0305-3150’s field (NASA, 2023; two papers in <em>The Astrophysical Journal Letters</em>)</td><td style={cell}><strong>Reported</strong>; NASA says Wang: “one of the earliest filamentary structures that people have ever found associated with a distant quasar”</td></tr>
            <tr><td style={cell}>A filament of gas 3 million light-years long joins two early galaxies</td><td style={cell}>The VLT’s MUSE instrument, about 150 hours (ESO, 2025; <em>Nature Astronomy</em>)</td><td style={cell}><strong>Reported</strong>; ESO says “clearest image yet”</td></tr>
            <tr><td style={cell}>The filament in NASA’s page “will eventually evolve into a massive cluster of galaxies”</td><td style={cell}>The team’s belief, in NASA’s words</td><td style={cell}><strong>A belief</strong>, not an observation</td></tr>
            <tr><td style={cell}>The bars in section 2 (growth by 830 million years, and so on)</td><td style={cell}>This page’s simplified model, with radiation left out</td><td style={cell}><strong>Our calculation</strong>; the model agrees with a published approximation to about 0.1 percent for the whole growth since the oldest light (tutor point 10), and is rougher at early times</td></tr>
            <tr><td style={cell}>Dark matter began to clump first</td><td style={cell}>“Scientists think”, says NASA/JPL (2026)</td><td style={cell}><strong>Thought so</strong></td></tr>
            <tr><td style={cell}>How the first quasars’ black holes grew so fast</td><td style={cell}>No source read settles it</td><td style={cell}><strong>Open</strong></td></tr>
          </tbody>
        </table>
      </Section>

      <Section n={6} title="Where the sources differ, and what this guide does not tell you">
        <Label kind="debated" />
        <ul style={{ margin: 0, paddingLeft: '1.25rem', lineHeight: 1.6 }}>
          <li><strong>The date of Webb’s thread.</strong> NASA says “830 million years after the big bang” but gives no redshift on the page, so the model’s redshift ({fmt(webb.redshift, 1)}) is calculated here, and it would shift if radiation or a different Hubble constant were used.</li>
          <li><strong>The age of ESO’s filament.</strong> ESO gives only that the light took 11 billion years. The model’s 13.47-billion-year age gives {fmt(growthMoments()[1].yearsAfterBigBang / 1e9, 2)} billion years after the Big Bang; NASA’s 13.8 would give 2.8.</li>
          <li><strong>What the web is made of.</strong> ESO’s caption names gas “clumped together by the influence of dark matter”; NASA’s Webb page does not mention dark matter. NASA/JPL says what scientists think about dark matter, and the Webb page is about galaxies.</li>
          <li><strong>Pictures not used.</strong> NASA’s Webb pictures of the thread do not mark the filament, so a learner could not find it; NASA/JPL’s dark-matter map page prints no credit line and no reuse statement, so it is linked, not shown.</li>
          <li><strong>Not covered:</strong> how a clump becomes a galaxy; how filaments feed galaxies with gas; simulations of the cosmic web (the Illustris project’s images have no standard licence); the numbers of filaments or voids; how the first stars lit up. No plain NASA or ESA page was found for how a quasar can mark a filament (searched 15 December 2026).</li>
        </ul>
      </Section>

      <Section n={7} title="Going further">
        <p style={paragraph}>Two new pages, each opening in a new tab. (The pages already listed above are not repeated.)</p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          {LINKS.map((link) => (
            <li key={link.href}>
              <ExternalLink href={link.href}>{link.label}</ExternalLink>: {link.what}
            </li>
          ))}
        </ul>
      </Section>

      <p style={{ ...note, marginTop: '1.5rem' }}>
        <strong>Source note.</strong> Read on 15 December 2026 as raw text, by helpers: NASA’s Webb page on the earliest strands of the cosmic web (published 29 June 2023; shows “Last Updated Sep 21, 2026”), ESO’s picture-of-the-week page and ESO’s usage page (which says its images are licensed under Creative Commons Attribution 4.0 “provided the credit is clear and visible”), and NASA/JPL’s 26 January 2026 news page and image page for the Webb dark-matter map.
        Not read: the research papers behind the Webb thread and the ESO filament, JPL’s image-use policy, and any ESA or NOIRLab page on filaments.
      </p>
    </div>
  )
}
