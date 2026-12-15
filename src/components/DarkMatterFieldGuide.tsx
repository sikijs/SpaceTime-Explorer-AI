import { useState } from 'react'
import type { ReactNode } from 'react'
import { ZWICKY_1933, ZWICKY_TRIAL_AXIS_KM_PER_S, massFactorFromSpeed, zwickyBarFraction, zwickySpeedRatio } from '../physics/darkMatterExperiment'
import { ExternalLink } from './TidalEffectExperiment'
import { LookForList } from './WideBinariesExperiment'

// Cosmology, Experiment 4: "The Dark Matter field guide" (Step 10, 15 December 2026), shown after the tutor's explanation so that it gives away nothing before the learner has
// guessed (CLAUDE.md §12). Draft wording: docs/audit/cosmology/04-fieldguide-draft-wording.md (owner's standing "approve all defaults", 15 December 2026). Every number comes from the
// physics module (CLAUDE.md §9). The picture of Andromeda is the file already on the site for Cosmic Horizons 16 (NASA Space Place, credit NASA/JPL-Caltech; the page stated no
// licence, so none is claimed). The Rubin Observatory, NED and NASA pages were read as raw text by helpers on 15 December 2026.

const BASE = import.meta.env.BASE_URL
const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const note = { fontSize: '0.8125rem', margin: '0.5rem 0 0', color: 'var(--text-muted)' } as const
const cell = { padding: '0.35rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const, verticalAlign: 'top' as const }
const fmt = (n: number, digits = 0) => n.toLocaleString('en-US', { maximumFractionDigits: digits, minimumFractionDigits: digits })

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

// ---- Section 2: the photograph (a file already on the site) ----
function AndromedaPicture() {
  return (
    <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
      <img
        src={`${BASE}images/cosmic-horizons-17/andromeda-galaxy-galex-nasa-jpl-caltech.jpg`}
        alt="A tilted spiral galaxy, blue-white along its arms with a yellowish glowing core, running from lower left to upper right across a black field. A small yellow-orange oval galaxy lies below and to the right of it. Many small yellow dots and a few larger blue ones are scattered over the black, and the top corners have a scalloped dark edge."
        width={800}
        height={600}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px' }}
      />
      <figcaption style={{ marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' }}>
        <strong>The galaxy where it began.</strong> A photograph of the Andromeda galaxy, the nearest large galaxy to ours, taken by NASA’s GALEX observatory. Carnegie Science says Rubin and Ford’s first measurements were of the speed of gas clouds in this galaxy (tutor point 6).
        The blue-white swirl is its disc of stars; the yellow glow is its core. (GALEX looked in ultraviolet light, and the colours are chosen for display. That remark is ours, not from the page.)
        <br />
        <em>Credit: NASA/JPL-Caltech, from NASA Space Place, “What is a light-year?”. The page states no licence for the picture, so we claim none; we show it unaltered.</em>
        <br />
        <strong>How to read this picture.</strong> The bright yellow dot at the middle is the core, where most of the starlight comes from. The blue-white arms spiral out from it, getting fainter towards the edge. The small oval below is a smaller galaxy beside it. The yellow and blue dots scattered over the black are stars of our own galaxy, in front. (That last remark is ours.)
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> how the light is brightest at the middle and thins out towards the edge. <strong>What it means:</strong> the stars and glowing gas that give off the light are packed towards the centre. <strong>Why it matters:</strong> a mass count from the light (the page’s “lit windows”) therefore puts most of the mass near the middle, which is what the page’s blue line used. (This explanation is ours.)
        <br />
        &bull; <strong>Look at</strong> the faint arms near the edge. <strong>What it means:</strong> there is little light out there, but stars and gas clouds still circle out there, and their speeds can be measured. <strong>Why it matters:</strong> those outer speeds are what Rubin and Ford went after.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> a real photograph. <em>Calculated here:</em> nothing. <em>Imagined:</em> nothing.
      </figcaption>
    </figure>
  )
}

// ---- Section 3: our own picture of Zwicky's mismatch (linear bars) ----
const PLOT = { left: 160, right: 690, top: 80, rowH: 56 }
const COLOURS = { expected: '#f59e0b', observed: '#2dd4bf' } as const

function ZwickyPicture() {
  const text = '#e5e7eb'
  const muted = '#9ca3af'
  const w = PLOT.right - PLOT.left
  const rows = [
    { id: 'expected' as const, label: 'Expected from the light', value: ZWICKY_1933.expectedSpeedKmPerS },
    { id: 'observed' as const, label: 'Observed', value: ZWICKY_1933.observedSpeedKmPerS },
  ]
  const ticks = [0, 200, 400, 600, 800, 1000, 1200]
  const axisY = PLOT.top + rows.length * PLOT.rowH + 6
  return (
    <svg viewBox="0 0 760 300" style={{ width: '100%', maxWidth: '760px', display: 'block', background: '#0f172a', borderRadius: '8px' }} role="img"
      aria-label={`Two bars for the Coma Cluster in 1933: the galaxy speed expected from the visible matter, about ${ZWICKY_1933.expectedSpeedKmPerS} kilometres per second, and the speed Zwicky observed, about ${ZWICKY_1933.observedSpeedKmPerS} kilometres per second, which is ${zwickySpeedRatio()} times larger.`}>
      <text x={16} y={24} fill={text} fontSize={14} fontWeight="bold">The Coma Cluster, 1933: the spread of galaxy speeds, expected and observed (km/s)</text>
      <text x={16} y={42} fill={muted} fontSize={11}>Both bars use the same straight scale, from 0 to {fmt(ZWICKY_TRIAL_AXIS_KM_PER_S.max)} km/s.</text>
      {rows.map((r, i) => {
        const y = PLOT.top + i * PLOT.rowH
        return (
          <g key={r.id}>
            <text x={PLOT.left - 8} y={y + 22} fill={text} fontSize={11} textAnchor="end">{r.label}</text>
            <rect x={PLOT.left} y={y} width={zwickyBarFraction(r.value) * w} height={30} fill={COLOURS[r.id]} opacity={0.85} />
            <text x={PLOT.left + zwickyBarFraction(r.value) * w + 8} y={y + 20} fill={COLOURS[r.id]} fontSize={12} fontWeight="bold">about {fmt(r.value)} km/s</text>
          </g>
        )
      })}
      <line x1={PLOT.left} y1={axisY} x2={PLOT.right} y2={axisY} stroke={muted} />
      {ticks.map((t) => (
        <g key={t}>
          <line x1={PLOT.left + (t / ZWICKY_TRIAL_AXIS_KM_PER_S.max) * w} y1={axisY} x2={PLOT.left + (t / ZWICKY_TRIAL_AXIS_KM_PER_S.max) * w} y2={axisY + 5} stroke={muted} />
          <text x={PLOT.left + (t / ZWICKY_TRIAL_AXIS_KM_PER_S.max) * w} y={axisY + 18} fill={muted} fontSize={10} textAnchor="middle">{fmt(t)}</text>
        </g>
      ))}
      <text x={PLOT.left + w / 2} y={axisY + 34} fill={muted} fontSize={11} textAnchor="middle">speed spread of the galaxies (km/s)</text>
      <text x={16} y={PLOT.top + 2 * PLOT.rowH + 70} fill={text} fontSize={12} fontWeight="bold">The observed spread is {fmt(zwickySpeedRatio(), 1)} times the expected one (our division: 1,000 ÷ 80).</text>
      <text x={16} y={PLOT.top + 2 * PLOT.rowH + 88} fill={muted} fontSize={11}>Both figures are as Bertone and Hooper print them for Zwicky’s eight Coma galaxies; the ratio is our own arithmetic.</text>
    </svg>
  )
}

// ---- Section 3 (cont.): the trial slider ----
function SpeedSlider() {
  const { min, max } = ZWICKY_TRIAL_AXIS_KM_PER_S
  const [speed, setSpeed] = useState<number>(ZWICKY_1933.observedSpeedKmPerS)
  const factor = massFactorFromSpeed(speed)
  const times = speed / ZWICKY_1933.expectedSpeedKmPerS
  return (
    <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: '1px dashed var(--border-color, #ccc)', borderRadius: '8px' }}>
      <p style={{ margin: '0 0 0.5rem', fontWeight: 'bold' }}>Try a speed (trial values)</p>
      <label style={{ display: 'block', marginBottom: '0.5rem' }}>
        Speed of the galaxies: <strong>{fmt(speed)} km/s</strong>
        <input
          type="range"
          min={min}
          max={max}
          step={10}
          value={speed}
          onChange={(e) => setSpeed(Number(e.target.value))}
          aria-label="Trial galaxy speed in kilometres per second, from 80 to 1,200"
          style={{ display: 'block', width: '100%', maxWidth: '420px' }}
        />
      </label>
      <p style={{ margin: '0 0 0.25rem' }}>
        {fmt(speed)} ÷ {ZWICKY_1933.expectedSpeedKmPerS} = {fmt(times, 1)} times the expected speed. If speed grows with the square root of the mass (the page’s own rule, step 3), the mass has to be {fmt(times, 1)} × {fmt(times, 1)} = about <strong>{fmt(factor)} times</strong> as large to hold such speeds.
      </p>
      <p style={{ ...note, margin: '0.25rem 0 0' }}>
        These are trial values and a rough scaling at one size. They are not Zwicky’s own result: his mass figures came from his own method, and Bertone and Hooper say his 1937 value was overestimated by a factor of about 8.3.
      </p>
    </div>
  )
}

const LINKS = [
  { href: 'https://ned.ipac.caltech.edu/level5/Sept16/Bertone/Bertone3.html', label: 'Caltech/IPAC NED: Bertone and Hooper, “A History of Dark Matter”, chapter III', what: 'Zwicky’s 1933 and 1937 work on the Coma Cluster, with the numbers and the discussion of whether the phrase was new (a review; readable, with some technical parts).' },
  { href: 'https://imagine.gsfc.nasa.gov/educators/programs/cosmictimes/educators/guide/1965/misbehaving.html', label: 'NASA Goddard, Cosmic Times: “Galaxies Still Misbehaving” (page updated 19 October 2023)', what: 'a short, plain page on the 1930s clue and how it looked from 1965.' },
  { href: 'https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-dark-matter/', label: 'NASA Science: “Hubble Dark Matter” (updated 22 October 2024)', what: 'Rubin as “the mother of dark matter”, and a simulation of how galaxies are expected to rotate and how they do.' },
  { href: 'https://rubinobservatory.org/news/first-imagery-rubin', label: 'Rubin Observatory: “Ever-changing Universe Revealed in First Imagery” (23 June 2025)', what: 'the first pictures from the observatory that carries her name: millions of galaxies in about ten hours.' },
  { href: 'https://rubinobservatory.org/gallery/image-releases/rubin-first-look', label: 'Rubin Observatory: the “First Look” gallery', what: 'the four first images, including a Virgo Cluster view with galaxies that Rubin herself studied.' },
]

function Timeline() {
  const items: { when: string; what: string; src: string }[] = [
    { when: '1933', what: `Fritz Zwicky studies the redshifts of galaxy clusters. In the Coma Cluster he finds “a large scatter in the apparent velocities of eight galaxies”: about ${fmt(ZWICKY_1933.observedSpeedKmPerS)} km/s observed, where about ${ZWICKY_1933.expectedSpeedKmPerS} km/s was expected from the visible matter.`, src: 'NED (Bertone and Hooper)' },
    { when: '1937', what: 'Zwicky publishes a new article in English in the Astrophysical Journal, with a mass-to-light ratio of about 500 (Bertone and Hooper say it was too high by a factor of about 8.3).', src: 'NED' },
    { when: '1965', what: 'At the Carnegie Institution’s Department of Terrestrial Magnetism in Washington, Vera Rubin meets Kent Ford, who has built “the most sensitive spectrometer in existence”.', src: 'Rubin Observatory' },
    { when: '1970', what: 'Rubin and Ford publish their measurements of the speed of gas clouds in the Andromeda galaxy (tutor point 6, from Carnegie Science).', src: 'Carnegie Science' },
    { when: 'Later', what: 'They go on to study more than 60 galaxies.', src: 'Rubin Observatory' },
    { when: '23 June 2025', what: 'The observatory named in her honour releases its first images: in just over 10 hours of test observations it captures millions of galaxies and Milky Way stars and thousands of asteroids. Each of its images covers an area of sky as big as 45 full Moons.', src: 'Rubin Observatory' },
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

export function DarkMatterFieldGuide() {
  return (
    <div style={{ marginTop: '2rem', padding: '1.25rem', border: `2px solid ${GUIDE}`, borderRadius: '10px', backgroundColor: 'rgba(124, 58, 237, 0.04)' }} data-testid="dark-matter-field-guide">
      <h3 style={{ marginTop: 0, color: GUIDE }}>The Dark Matter field guide</h3>
      <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
        You have weighed a galaxy by the speed of its stars and found that the light does not tell the whole story. This guide is the detective story behind that: the astronomer who noticed it decades before Vera Rubin, the galaxy she turned to, how the idea went from “not taken seriously” to a pillar of
        cosmology, and the telescope that now carries her name. Seven short sections, with the sources beside them. Every item is marked as a measurement, a calculation made on this page, or something still open.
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
              <td style={cell}>“Vera Rubin was the first to find a sign of unseen matter.”</td>
              <td style={cell}><strong>Half right</strong></td>
              <td style={cell}>NASA’s Cosmic Times page says “The earlier discovery was published by Fritz Zwicky in 1933”. The Rubin Observatory says Rubin “provided the first convincing evidence for the existence of dark matter”.</td>
            </tr>
            <tr>
              <td style={cell}>“Zwicky invented the words ‘dark matter’ in 1933.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>Bertone and Hooper say that his 1933 sentence “is sometimes cited in the literature as the first usage of the phrase ‘dark matter’. It is not”: he used it earlier that year in an article on cosmic rays.</td>
            </tr>
            <tr>
              <td style={cell}>“Astronomers believed it straight away.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>The Rubin Observatory: “Prior to her work, dark matter was a concept that had been introduced but not taken seriously.” NED’s history: the hypothesis “was not commonly accepted, nor was it disregarded.”</td>
            </tr>
            <tr>
              <td style={cell}>“Dark matter is matter we have not yet looked at hard enough.”</td>
              <td style={cell}><strong>No</strong></td>
              <td style={cell}>NASA describes it as “an invisible form of matter that doesn’t emit, absorb or reflect light”, so a better telescope on its own does not show it.</td>
            </tr>
            <tr>
              <td style={cell}>“We know what it is made of.”</td>
              <td style={cell}><strong>Still a mystery</strong></td>
              <td style={cell}>The Rubin Observatory says Rubin “was convinced that physicists would figure out what this invisible matter was within ten years of her observations, but dark matter has proven much more elusive than that.”</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={2} title="The galaxy where it began">
        <Label kind="measured" />
        <p style={paragraph}>
          Vera Rubin and Kent Ford’s first target was the Andromeda galaxy, our nearest large neighbour. Here it is, in a photograph from NASA’s GALEX observatory. Everything the page’s blue line assumed, that the mass sits where the light is, is something you can test by looking at a picture like this one.
        </p>
        <AndromedaPicture />
      </Section>

      <Section n={3} title="Zwicky’s mismatch, on one picture">
        <Label kind="page-numbers" />
        <p style={paragraph}>
          In 1933, decades before Rubin and Ford’s paper, the Swiss-American astronomer Fritz Zwicky measured the speeds of galaxies in the Coma Cluster, a huge crowd of galaxies. Bertone and Hooper’s history says he found “a large scatter in the apparent velocities of eight galaxies”. NASA’s Cosmic Times page says the speeds were “too great for the amount of mass he could account for”,
          and that the galaxies “should have been flung free of the cluster”. The picture sets his two numbers side by side. (A daily-life comparison, ours: spin a playground roundabout much faster than its grip can bear and the riders fly off; galaxies moving this fast should have been flung out of the cluster unless something held them in.)
        </p>
        <ZwickyPicture />
        <div style={{ ...note, color: 'inherit', fontSize: '0.875rem' }}>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>How to read this picture.</strong></p>
          <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
            <li><strong>The amber bar</strong> is the spread of galaxy speeds expected if the visible matter were all the mass: about {ZWICKY_1933.expectedSpeedKmPerS} km/s. <strong>The teal bar</strong> is the spread Zwicky observed: about {fmt(ZWICKY_1933.observedSpeedKmPerS)} km/s.</li>
            <li><strong>The scale</strong> is a straight one from 0 to {fmt(ZWICKY_TRIAL_AXIS_KM_PER_S.max)} km/s, the same for both bars, so a bar twice as long is twice the speed.</li>
            <li><strong>km/s</strong> means kilometres per second. 1,000 km/s is about 2.2 million miles an hour.</li>
          </ul>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>A worked moment.</strong> {fmt(ZWICKY_1933.observedSpeedKmPerS)} ÷ {ZWICKY_1933.expectedSpeedKmPerS} = {fmt(zwickySpeedRatio(), 1)}. The observed spread is {fmt(zwickySpeedRatio(), 1)} times the expected one. By the page’s own rule (the speed grows with the square root of the mass), that needs about {fmt(zwickySpeedRatio(), 1)} × {fmt(zwickySpeedRatio(), 1)} = {fmt(massFactorFromSpeed(ZWICKY_1933.observedSpeedKmPerS))} times the mass.</p>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>What to look for.</strong></p>
          <LookForList
            items={[
              { look: 'The two bars, one short and one very long.', means: `About ${ZWICKY_1933.expectedSpeedKmPerS} km/s expected against about ${fmt(ZWICKY_1933.observedSpeedKmPerS)} km/s observed: ${fmt(zwickySpeedRatio(), 1)} times.`, matters: 'A gap this big could not be explained by a slight error in counting stars. Something with a lot of mass seemed to be missing from the count.' },
              { look: 'The number of galaxies, eight.', means: 'Zwicky had only eight galaxies’ speeds to go on.', matters: 'The clue was real, but thin, which is part of why it was not taken as proof for decades.' },
              { look: 'The note under the picture about the ratio.', means: 'The sources print the two speeds, and the ratio is our own division.', matters: 'It is a fair way to see the size of the puzzle, not a result anyone published.' },
            ]}
          />
        </div>
        <p style={note}>
          <strong>Where the real picture comes from.</strong> <em>Measured and published:</em> the eight galaxies, the 80 km/s and the 1000 km/s (Bertone and Hooper, Caltech/IPAC NED, section III.A; read 15 December 2026). <em>Calculated here:</em> the bar lengths and the ratio 12.5. <em>Not shown:</em> Zwicky’s own mass ratio, which NED says was overestimated.
        </p>
        <SpeedSlider />
      </Section>

      <Section n={4} title="Two detectives, a generation apart">
        <Label kind="measured" />
        <p style={paragraph}>
          The Rubin Observatory’s page on its namesake says that in 1965 Vera Rubin was working at the Carnegie Institution in Washington, where she met Kent Ford, who “had built the most sensitive spectrometer in existence”. The instrument was attached to a 2.1-metre telescope at Kitt Peak, near Tucson, and some of the work was done at Lowell Observatory. The two “flew back and forth across the country” and analysed data from
          punch cards. The page says that Rubin, whose career began in the 1960s, “faced a lot of barriers simply because she was a woman”, and that she insisted on observing at facilities that had never allowed women to observe there before. They went on to study more than 60 galaxies.
        </p>
        <p style={paragraph}>
          One more fact the observatory is happy to tell: “our original name was the Dark Matter Telescope!” On 23 June 2025 the observatory, now named for her, released its first pictures, and one of them shows galaxies that were part of her research.
        </p>
        <p style={note}>
          <strong>Where this comes from.</strong> <em>Measured:</em> the Rubin Observatory’s “Who was Vera Rubin?” and its 23 June 2025 release, NED’s history, and NASA’s Cosmic Times page (all raw text, read by helpers on 15 December 2026). The Rubin Observatory pages give no date for the 1970 paper and say nothing about Andromeda; that part comes from Carnegie Science through tutor point 6.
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
            <tr><td style={cell}>Stars and gas in galaxies move faster than their light can account for</td><td style={cell}>Rubin and Ford’s galaxies (more than 60), NASA’s Hubble pages, a century of later work</td><td style={cell}><strong>Established</strong></td></tr>
            <tr><td style={cell}>Zwicky’s Coma numbers, 80 and 1000 km/s</td><td style={cell}>Bertone and Hooper’s review of his 1933 paper</td><td style={cell}><strong>Published</strong>; from eight galaxies</td></tr>
            <tr><td style={cell}>Zwicky’s mass-to-light ratio</td><td style={cell}>NED: about 500 in 1937, overestimated by a factor of about 8.3</td><td style={cell}><strong>Not reliable</strong>; not used on this page</td></tr>
            <tr><td style={cell}>This page’s 220 km/s, 229 and 240 km/s</td><td style={cell}>Tutor point 7</td><td style={cell}><strong>Measured</strong>, a few percent apart</td></tr>
            <tr><td style={cell}>What dark matter is made of</td><td style={cell}>No answer in any source read</td><td style={cell}><strong>Open</strong></td></tr>
          </tbody>
        </table>
      </Section>

      <Section n={7} title="Where the sources differ, and what this guide does not tell you">
        <Label kind="debated" />
        <ul style={{ margin: 0, paddingLeft: '1.25rem', lineHeight: 1.6 }}>
          <li><strong>Who found it.</strong> NASA’s Cosmic Times page says astronomers “had discovered evidence of dark matter” in the 1930s; the Rubin Observatory says Rubin “provided the first convincing evidence”. Both can be true: a clue in the 1930s, convincing evidence in the 1970s. This guide uses both.</li>
          <li><strong>The phrase “dark matter”.</strong> It is often credited to Zwicky’s 1933 sentence; NED says he used it earlier that year in a cosmic-ray article.</li>
          <li><strong>Acceptance.</strong> NED: “not commonly accepted, nor was it disregarded.” Rubin Observatory: “not taken seriously”. They describe the same decades in different words.</li>
          <li><strong>Zwicky’s ratio.</strong> About 500 in 1937 on NED’s account, and too high by about 8.3 times. The guide’s own 12.5 is a ratio of speeds, not of masses.</li>
          <li><strong>Not covered:</strong> what dark matter is made of and the searches (“Where is the dark matter?”); whether gravity itself might differ (“Do we need dark matter, or does gravity change?”); lensing and clusters as further evidence (Cosmology 7); why Rubin chose the outskirts of galaxies, her early career and the Palomar story (no page read gave them); Zwicky’s paper itself and Rubin and Ford’s 1970 paper (not read).</li>
        </ul>
      </Section>

      <div style={{ ...note, marginTop: '1.5rem', fontSize: '0.875rem', color: 'inherit' }}>
        <p style={{ margin: '0 0 0.25rem' }}>
          <strong>Going further.</strong> Five pages, each opening in a new tab. (The pages already listed above are not repeated.)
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
        <strong>Source note.</strong> Read on 15 December 2026 as raw text, by helpers: the Rubin Observatory’s “Who was Vera Rubin?” and its 23 June 2025 release (the release only to 39,405 of 50,471 characters), NED’s chapter III (Bertone and Hooper; the page shows no date), NASA Goddard’s Cosmic Times page (updated 19 October 2023) and NASA’s “Hubble Dark Matter”
        (updated 22 October 2024). Not read: Zwicky’s 1933 and 1937 papers; the ESA/Hubble pages (the fetch tool was refused, so no new ESA/Hubble picture was added); the Carnegie Science pages (not fetchable); the Rubin Observatory’s “Cosmic Treasure Chest” page and image.
      </p>
    </div>
  )
}
