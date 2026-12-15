import { useState } from 'react'
import type { ReactNode } from 'react'
import {
  AGE_ESTIMATES_BILLION_YEARS,
  COBE_DMR_BEAM_DEGREES,
  SATELLITE_SHARPNESS,
  SHARPNESS_AXIS_DEGREES,
  ageEstimateGap,
  missionYears,
  sharpnessFraction,
  sharpnessTrial,
  spotsAroundSky,
} from '../physics/cosmicMicrowaveBackgroundExperiment'
import { ExternalLink } from './TidalEffectExperiment'
import { LookForList } from './WideBinariesExperiment'

// Cosmology, Experiment 3: "The Cosmic Microwave Background field guide" (Step 10, 15 December 2026), shown after the tutor's explanation so that it gives away nothing before the
// learner has guessed (CLAUDE.md §12). Draft wording: docs/audit/cosmology/03-fieldguide-draft-wording.md (owner's standing "approve all defaults", 15 December 2026). Every number
// comes from the physics module (CLAUDE.md §9). The AIP pages, NASA LAMBDA's DMR page and NASA's WMAP page were read as raw text (by helpers). No picture is copied.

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

// ---- Section 2: our own log ruler of how sharp each satellite's map was ----
const RULER = { left: 60, right: 700, y: 180 }
const px = (degrees: number) => RULER.left + sharpnessFraction(degrees) * (RULER.right - RULER.left)
const COLOURS = { cobe: '#f59e0b', wmap: '#38bdf8', planck: '#34d399' } as const
const NAMES = { cobe: 'COBE', wmap: 'WMAP', planck: 'Planck' } as const

function SharpnessPicture() {
  const text = '#e5e7eb'
  const muted = '#9ca3af'
  const ticks = [0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10]
  const cobe = SATELLITE_SHARPNESS.find((s) => s.id === 'cobe')!
  const wmap = SATELLITE_SHARPNESS.find((s) => s.id === 'wmap')!
  const planck = SATELLITE_SHARPNESS.find((s) => s.id === 'planck')!
  return (
    <svg viewBox="0 0 760 330" style={{ width: '100%', maxWidth: '760px', display: 'block', background: '#0f172a', borderRadius: '8px' }} role="img"
      aria-label={`A logarithmic ruler of angles in degrees from 0.05 to 10, with three marks: COBE at ${cobe.degrees} degrees, WMAP at ${wmap.degrees} degrees and Planck at one-twelfth of a degree. Each mark says how many spots of that width fit around the full 360 degree circle of sky.`}>
      <text x={16} y={24} fill={text} fontSize={14} fontWeight="bold">How small a spot of sky each satellite could pick out (degrees of sky)</text>
      <text x={16} y={42} fill={muted} fontSize={11}>A smaller angle means a sharper map. Each step of ten times along the ruler is the same width (a logarithmic ruler).</text>
      <line x1={RULER.left} y1={RULER.y} x2={RULER.right} y2={RULER.y} stroke={muted} strokeWidth={2} />
      {ticks.map((t) => (
        <g key={t}>
          <line x1={px(t)} y1={RULER.y - 5} x2={px(t)} y2={RULER.y + 5} stroke={muted} />
          <text x={px(t)} y={RULER.y + 20} fill={muted} fontSize={10} textAnchor="middle">{t}</text>
        </g>
      ))}
      <text x={RULER.right} y={RULER.y + 34} fill={muted} fontSize={10} textAnchor="end">degrees of sky (a full circle round the sky is 360)</text>
      {/* Planck: label above, to the right of its line */}
      <line x1={px(planck.degrees)} y1={RULER.y + 10} x2={px(planck.degrees)} y2={104} stroke={COLOURS.planck} strokeWidth={3} />
      <text x={px(planck.degrees) + 8} y={108} fill={COLOURS.planck} fontSize={11} fontWeight="bold">Planck: one-twelfth of a degree ({planck.degrees.toFixed(2)})</text>
      <text x={px(planck.degrees) + 8} y={122} fill={COLOURS.planck} fontSize={11}>about {fmt(spotsAroundSky(planck.degrees))} spots round the circle</text>
      {/* WMAP: label below */}
      <line x1={px(wmap.degrees)} y1={RULER.y - 10} x2={px(wmap.degrees)} y2={RULER.y + 56} stroke={COLOURS.wmap} strokeWidth={3} />
      <text x={px(wmap.degrees) + 8} y={RULER.y + 74} fill={COLOURS.wmap} fontSize={11} fontWeight="bold">WMAP: {wmap.degrees} degrees</text>
      <text x={px(wmap.degrees) + 8} y={RULER.y + 88} fill={COLOURS.wmap} fontSize={11}>about {fmt(spotsAroundSky(wmap.degrees))} spots round the circle</text>
      {/* COBE: label above, to the left of its line */}
      <line x1={px(cobe.degrees)} y1={RULER.y + 10} x2={px(cobe.degrees)} y2={104} stroke={COLOURS.cobe} strokeWidth={3} />
      <text x={px(cobe.degrees) - 8} y={108} fill={COLOURS.cobe} fontSize={11} textAnchor="end" fontWeight="bold">COBE: {cobe.degrees} degrees (its antenna’s beam)</text>
      <text x={px(cobe.degrees) - 8} y={122} fill={COLOURS.cobe} fontSize={11} textAnchor="end">about {fmt(spotsAroundSky(cobe.degrees))} spots round the circle</text>
      <text x={16} y={312} fill={muted} fontSize={11}>The three figures are not measured in exactly the same way (see the caption). Calculated here: the spot counts, 360 ÷ the angle.</text>
    </svg>
  )
}

// ---- Section 3: a trial width ----
function SpotSlider() {
  const { min, max } = SHARPNESS_AXIS_DEGREES
  const [exponent, setExponent] = useState<number>(Math.log10(1))
  const degrees = 10 ** exponent
  const trial = sharpnessTrial(degrees)
  const nearestNote =
    Math.abs(trial.timesWiderThanNearest - 1) < 0.05
      ? 'about the same as'
      : trial.timesWiderThanNearest >= 1
        ? `${trial.timesWiderThanNearest.toFixed(1)} times wider than`
        : `${(1 / trial.timesWiderThanNearest).toFixed(1)} times narrower than`
  return (
    <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: '1px dashed var(--border-color, #ccc)', borderRadius: '8px' }}>
      <p style={{ margin: '0 0 0.5rem', fontWeight: 'bold' }}>Try a spot width (trial values)</p>
      <label style={{ display: 'block', marginBottom: '0.5rem' }}>
        Spot width: <strong>{fmt(degrees, degrees < 1 ? 2 : 1)} degrees</strong>
        <input
          type="range"
          min={Math.log10(min)}
          max={Math.log10(max)}
          step={0.01}
          value={exponent}
          onChange={(e) => setExponent(Number(e.target.value))}
          aria-label="Trial spot width in degrees of sky, on a logarithmic scale from 0.05 to 10"
          style={{ display: 'block', width: '100%', maxWidth: '420px' }}
        />
      </label>
      <p style={{ margin: '0 0 0.25rem' }}>
        360 ÷ {fmt(degrees, degrees < 1 ? 2 : 1)} = about <strong>{fmt(trial.spots)} spots</strong> side by side round the full circle of sky. That is {nearestNote} the width of {NAMES[trial.nearest]}’s ({fmt(SATELLITE_SHARPNESS.find((s) => s.id === trial.nearest)!.degrees, 2)} degrees), the nearest of the three.
      </p>
      <p style={{ ...note, margin: '0.25rem 0 0' }}>These are trial values. They show what a spot of that width would give; they do not say what any satellite’s map actually contained.</p>
    </div>
  )
}

const LINKS = [
  { href: 'https://history.aip.org/exhibits/cosmology/tools/tools-new.htm', label: 'American Institute of Physics, Center for History of Physics: “New Tools for Cosmology” (the section “Pigeons and Cosmology”)', what: 'the plain story of the accidental discovery, the noise nothing would remove, the pigeon traps, and the visit to Princeton.' },
  { href: 'https://history.aip.org/exhibits/cosmology/tools/tools-penzias-wilson.htm', label: 'American Institute of Physics: “Who Were Penzias and Wilson?”', what: 'who the two engineers were, what they set out to study, and their share of the 1978 Nobel Prize.' },
  { href: 'https://history.aip.org/exhibits/cosmology/ideas/bigbang.htm', label: 'American Institute of Physics: “Big Bang or Steady State?”', what: 'why the discovery was a blow to the rival steady-state idea, and Dicke’s part in explaining it.' },
  { href: 'https://lambda.gsfc.nasa.gov/product/cobe/about_dmr.html', label: 'NASA LAMBDA: “The COBE Differential Microwave Radiometers (DMR)”', what: 'how COBE’s instrument compared two spots of sky 60 degrees apart, with its 7 degree beam (technical in places).' },
]

function Timeline() {
  const years = missionYears()
  const items: { when: string; what: string; src: string }[] = [
    { when: '1961 to 1963', what: 'Penzias joins Bell Labs in 1961 and works on microwave satellite communications; Wilson is recruited in 1963 for his radio astronomy. When the satellite project closes they decide to use the antenna to search for radiation from molecules in gas clouds.', src: 'AIP' },
    { when: '1963 or 1965', what: 'The two engineers find “noise” in the antenna that persists; they suspect pigeon droppings and set pigeon traps. A physicist at Princeton, Robert Dicke, interprets it in 1965. (The AIP pages give different years for the detection; see section 7.)', src: 'AIP' },
    { when: '1978', what: 'Penzias and Wilson each receive a quarter of the Nobel Prize in Physics (the other half goes to Pyotr Kapitza, for unrelated work).', src: 'AIP' },
    { when: '18 Nov 1989', what: `COBE is launched. Its observations run for four years, ending in December 1993 (about ${missionYears().cobe.toFixed(1)} years).`, src: 'NASA LAMBDA' },
    { when: '1992', what: 'COBE discovers the tiny temperature differences “on large angular scales”.', src: 'NASA (WMAP page)' },
    { when: '30 Jun 2001', what: `WMAP is launched. It ends science data collection on 19 August 2010 (about ${years.wmap.toFixed(1)} years).`, src: 'NASA' },
    { when: '14 May 2009', what: `Planck is launched. ESA switches the spacecraft off on 23 October 2013 (about ${years.planck.toFixed(1)} years; ESA says “almost 4.5 years”).`, src: 'ESA fact sheet' },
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

export function CosmicMicrowaveBackgroundFieldGuide() {
  const gap = ageEstimateGap()
  return (
    <div style={{ marginTop: '2rem', padding: '1.25rem', border: `2px solid ${GUIDE}`, borderRadius: '10px', backgroundColor: 'rgba(124, 58, 237, 0.04)' }} data-testid="cmb-field-guide">
      <h3 style={{ marginTop: 0, color: GUIDE }}>The Cosmic Microwave Background field guide</h3>
      <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
        You have gone back to the moment the light was set free and compared the sky in different directions. This guide asks what a curious reader asks next: which common ideas about the glow are wrong, how sharp each satellite’s map really was, how the discovery
        unfolded (pigeons included), and where the sources disagree. Seven short sections, with the sources beside them. Every item is marked as a measurement, a calculation made on this page, or something still open.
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
              <td style={cell}>“It comes from one place in the sky.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>The AIP’s account says the noise “appeared to come from all directions”. NASA’s John Mather says the heat “covers the entire sky and fills the universe”.</td>
            </tr>
            <tr>
              <td style={cell}>“Penzias and Wilson set out to find the glow left by the Big Bang.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>The AIP calls it “another major (and accidental) radio discovery”. They had meant to search for radiation from molecules in clouds of gas between the stars.</td>
            </tr>
            <tr>
              <td style={cell}>“Pigeon droppings in the antenna caused the hiss.”</td>
              <td style={cell}><strong>A suspect, not the answer</strong></td>
              <td style={cell}>The AIP says they thought the droppings were the cause and set pigeon traps to get rid of the noise. The explanation that stood came from Princeton: a leftover glow from the creation of the universe.</td>
            </tr>
            <tr>
              <td style={cell}>“They understood at once what they had found.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>The AIP says the noise “persisted no matter how indefatigably they tracked down instrumental problems”. They visited Princeton, where Dicke, who had already been thinking about such a relic, is quoted as saying “Boys, we’ve been scooped!”</td>
            </tr>
            <tr>
              <td style={cell}>“The glow is exactly the same temperature everywhere.”</td>
              <td style={cell}><strong>Nearly, not exactly</strong></td>
              <td style={cell}>NASA’s WMAP page gives one part of the sky at 2.7251 K and another at 2.7249 K; COBE found differences “at a level of a part in 100,000”. This page’s tutor said the same.</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={2} title="How sharp was each satellite’s map?">
        <Label kind="page-numbers" />
        <p style={paragraph}>
          A map made of big blurry spots shows only large patterns; a map made of tiny spots shows fine detail. (A daily-life comparison: a photograph made of 51 big squares across looks like a blur, while one made of thousands of tiny dots across looks sharp.) The picture puts the three
          satellites on one ruler, using the angle of sky that each could pick out. A <strong>logarithmic</strong> ruler is used because the angles run from about 0.08 to 7 degrees.
        </p>
        <SharpnessPicture />
        <div style={{ ...note, color: 'inherit', fontSize: '0.875rem' }}>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>How to read this picture.</strong></p>
          <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
            <li><strong>The ruler</strong> shows angles in degrees of sky, from 0.05 to 10. A full circle round the sky is 360 degrees. Marks further left mean a smaller angle, so a sharper map.</li>
            <li><strong>The amber line</strong> is COBE: each of its two antennas had a beam {COBE_DMR_BEAM_DEGREES} degrees wide (NASA LAMBDA’s “7 degree (FWHM) beam”; FWHM means the width of the beam where its strength falls to half).</li>
            <li><strong>The blue line</strong> is WMAP: NASA calls its map “the first fine-resolution (0.2 degree) full-sky map of the microwave sky”.</li>
            <li><strong>The green line</strong> is Planck: NASA says it showed patterns “as small as one-twelfth of a degree” (0.08).</li>
            <li><strong>“About … spots round the circle”</strong> is 360 divided by the angle: how many spots of that width fit side by side round a full circle of sky.</li>
          </ul>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>A worked moment.</strong> For COBE, 360 ÷ 7 = about {fmt(spotsAroundSky(7))}. For WMAP, 360 ÷ 0.2 = {fmt(spotsAroundSky(0.2))}. For Planck, 360 ÷ (1 ÷ 12) = 360 × 12 = {fmt(spotsAroundSky(1 / 12))}. Going from COBE to Planck made the spots about {fmt(7 / (1 / 12))} times narrower.</p>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>What to look for.</strong></p>
          <LookForList
            items={[
              { look: 'The three coloured lines, from right to left.', means: `COBE’s ${COBE_DMR_BEAM_DEGREES} degrees, WMAP’s 0.2 and Planck’s one-twelfth of a degree: each map could pick out a much smaller spot than the one before.`, matters: 'Each satellite could see finer detail in the faint differences across the sky, which is why the three maps in the tutor look sharper and sharper.' },
              { look: 'The “spots round the circle” under each label.', means: `From about ${fmt(spotsAroundSky(7))} to ${fmt(spotsAroundSky(0.2))} to ${fmt(spotsAroundSky(1 / 12))}.`, matters: 'More spots means a finer picture, like more dots in a photograph.' },
              { look: 'The wording in the footnote about the three figures.', means: 'COBE’s is an antenna’s beam width, WMAP’s is its map’s resolution and Planck’s is the smallest patterns NASA says it showed.', matters: 'The three are close in spirit but not the same measurement, so the ruler shows the order and the rough size of the gain, not an exact like-for-like score.' },
            ]}
          />
        </div>
        <p style={note}>
          <strong>Where the real picture comes from.</strong> <em>Measured and published:</em> COBE’s 7 degree beam (NASA LAMBDA), WMAP’s 0.2 degree resolution (NASA), Planck’s one-twelfth of a degree (as the tutor’s point 6 quotes NASA). <em>Calculated here:</em> the spot counts (360 ÷ the angle), the log positions and the
          factor of about {fmt(7 / (1 / 12))}. <em>Not shown:</em> the maps themselves; NASA’s graphic of them is in the tutor’s point 6.
        </p>
      </Section>

      <Section n={3} title="What if the spots were a different size?">
        <Label kind="page-numbers" />
        <p style={paragraph}>
          The number of spots is 360 divided by the width of one spot, so halving the width doubles the count. Slide the width and watch the count, and which satellite’s width is nearest.
        </p>
        <SpotSlider />
        <p style={note}>
          <strong>Where this comes from.</strong> <em>Calculated here:</em> every number in this section, from 360 ÷ the width. <em>Not claimed:</em> that a satellite could have used these widths.
        </p>
      </Section>

      <Section n={4} title="The discovery, told in order">
        <Label kind="measured" />
        <p style={paragraph}>
          The American Institute of Physics’ history pages say that Arno Penzias joined Bell Labs in 1961 and worked on microwave satellite communications, and that Robert Wilson was recruited in 1963 for his radio astronomy. When the satellite project closed, the two decided to use their antenna to search for radiation from molecules in clouds of
          gas between the stars. First they tested it at a wavelength where they expected no radiation, but found “noise” that “persisted no matter how indefatigably they tracked down instrumental problems”.
        </p>
        <p style={paragraph}>
          At one point they thought pigeon droppings inside the horn-shaped antenna were the cause, and put pigeon traps inside it to try to get rid of the noise. The AIP says it “appeared to come from all directions”. They then visited Princeton, where the physicist Robert Dicke is quoted as saying “Boys, we’ve been scooped!” The AIP says Dicke
          “correctly interpreted it as radiation of about 3 degrees Kelvin, left over from the big bang” in 1965, and that he had set his former student James Peebles to work on calculating its nature. In 1978 Penzias and Wilson each received a quarter of the Nobel Prize in Physics.
        </p>
        <p style={note}>
          <strong>Where this comes from.</strong> <em>Measured:</em> three AIP pages (raw text, read on 15 December 2026 by a helper): “New Tools for Cosmology”, “Who Were Penzias and Wilson?” and “Big Bang or Steady State?”. None of them names the place (Holmdel), the 1965 paper or a precise date, so this guide gives none; the introduction’s photograph and its link to the discovery
          rest on Wikimedia Commons’ description (see the tutor’s links).
        </p>
      </Section>

      <Section n={5} title="A timeline">
        <Label kind="measured" />
        <Timeline />
        <p style={note}>Only dates that appear on a page we read. The durations are this page’s subtraction of the launch from the end date; COBE’s end date is taken as 1 December 1993 because the page gives only “December 1993”.</p>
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
            <tr><td style={cell}>A faint glow of microwaves fills the sky</td><td style={cell}>Detected from the ground (Bell Labs) and by three satellites</td><td style={cell}><strong>Established</strong></td></tr>
            <tr><td style={cell}>Its temperature today, 2.725 K</td><td style={cell}>COBE: “2.725 +/- 0.002 K” (another NASA page: ± 0.001)</td><td style={cell}><strong>Measured</strong>, to a few thousandths of a kelvin</td></tr>
            <tr><td style={cell}>The three sharpness figures</td><td style={cell}>NASA LAMBDA (COBE), NASA (WMAP), NASA as quoted in the tutor (Planck)</td><td style={cell}><strong>Published</strong>, but not the same kind of measurement</td></tr>
            <tr><td style={cell}>The age of the universe from these maps</td><td style={cell}>NASA’s WMAP page: {AGE_ESTIMATES_BILLION_YEARS.wmap} billion years; ESA’s 2013 Planck release: {AGE_ESTIMATES_BILLION_YEARS.planck2013}</td><td style={cell}><strong>Measured</strong>; the two differ by {gap.difference.toFixed(2)} billion years ({(gap.share * 100).toFixed(2)} percent)</td></tr>
            <tr><td style={cell}>How the pigeon story ended</td><td style={cell}>The AIP gives the traps, not the outcome of each step</td><td style={cell}><strong>Not settled here</strong></td></tr>
          </tbody>
        </table>
      </Section>

      <Section n={7} title="Where the sources differ, and what this guide does not tell you">
        <Label kind="debated" />
        <ul style={{ margin: 0, paddingLeft: '1.25rem', lineHeight: 1.6 }}>
          <li><strong>The year of the discovery.</strong> One AIP page says that “in 1963” Penzias and Wilson “realized that they had detected microwaves coming from all around the sky”, and that Dicke interpreted it in 1965. Another says the debate “was largely resolved in 1965 by another major (and accidental) radio discovery”. The introduction’s “1964 to 1965” follows ESA’s “1964”. The guide gives the years as each page gives them.</li>
          <li><strong>The temperature.</strong> The AIP says “about 3 degrees Kelvin” and “slightly under three degrees”; the satellites’ value is 2.725 K. They are the same glow described at different precision.</li>
          <li><strong>The age.</strong> NASA’s WMAP page says {AGE_ESTIMATES_BILLION_YEARS.wmap} billion years; ESA’s 2013 Planck release says {AGE_ESTIMATES_BILLION_YEARS.planck2013}. They differ by {(gap.share * 100).toFixed(2)} percent, inside the half percent NASA quotes for WMAP.</li>
          <li><strong>The release time.</strong> The tutor’s point 6 lists 370,000, 375,000 and 380,000 years; this page keeps 380,000.</li>
          <li><strong>The sharpness figures.</strong> They are different kinds of number (section 2).</li>
          <li><strong>Not covered:</strong> what the tiny differences mean for how galaxies formed (Cosmology 9); the glow’s polarization; the Princeton team beyond Dicke and Peebles (the AIP pages do not name Roll or Wilkinson); a plain NASA or ESA page on the Moon’s apparent size or on Planck’s exact angular resolution (neither was found).</li>
        </ul>
      </Section>

      <div style={{ ...note, marginTop: '1.5rem', fontSize: '0.875rem', color: 'inherit' }}>
        <p style={{ margin: '0 0 0.25rem' }}>
          <strong>Going further.</strong> Four pages, each opening in a new tab. (The pages already listed above are not repeated.)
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
        <strong>Source note.</strong> Read on 15 December 2026 as raw text, by helpers: three pages of the American Institute of Physics’ Center for History of Physics (no publication date shown), NASA LAMBDA’s COBE and DMR pages, NASA’s WMAP overview (its first 39,400 of 48,463 characters), ESA’s Planck fact sheet (marked “under review”, last updated 1 September 2019)
        and two ESA Planck pages. No page states how its images may be reused, so we show none. Not found: a plain official page for the Moon’s apparent size; any page giving Planck’s resolution in degrees or arcminutes other than NASA’s “one-twelfth of a degree”; the Nobel Prize’s own pages (blocked); the 1965 paper.
      </p>
    </div>
  )
}
