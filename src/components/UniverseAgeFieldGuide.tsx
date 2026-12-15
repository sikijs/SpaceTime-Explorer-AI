import { useState } from 'react'
import type { ReactNode } from 'react'
import {
  ESTIMATE_HISTORY,
  estimateMidpoint,
  historyAgeFraction,
  historyYearFraction,
  latestEstimatesAtYear,
} from '../physics/universeAgeExperiment'
import type { AgeEstimate } from '../physics/universeAgeExperiment'
import { ExternalLink } from './TidalEffectExperiment'
import { LookForList } from './WideBinariesExperiment'

// Cosmology, Experiment 6: "The Age of the Universe field guide" (Step 10, 15 December 2026), shown after the tutor's explanation so that it gives away nothing before the learner has
// guessed (CLAUDE.md §12). Draft wording: docs/audit/cosmology/06-fieldguide-draft-wording.md (owner's standing "approve all defaults", 15 December 2026). Every number comes from the
// physics module (CLAUDE.md §9). Three NASA pictures are shown (NASA's media guidelines, read 15 December 2026, say NASA images are generally not subject to copyright in the United
// States and may be used for educational purposes with NASA acknowledged). The NASA pages were read as raw text by helpers; all three pictures were opened and looked at.

const BASE = import.meta.env.BASE_URL
const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const note = { fontSize: '0.8125rem', margin: '0.5rem 0 0', color: 'var(--text-muted)' } as const
const cell = { padding: '0.35rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const, verticalAlign: 'top' as const }
const captionStyle = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' } as const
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

// ---- Section 2: our own picture of how the estimates changed ----
const PLOT = { left: 56, right: 440, top: 64, bottom: 340 }
const COLOURS = { stars: '#f59e0b', cosmic: '#2dd4bf' } as const
const px = (year: number) => PLOT.left + historyYearFraction(year) * (PLOT.right - PLOT.left)
const py = (billion: number) => PLOT.bottom - historyAgeFraction(billion) * (PLOT.bottom - PLOT.top)
const SHORT: Record<string, string> = {
  hubble1929: '1929 Hubble, expansion',
  chaboyer1997: '1997 Chaboyer, oldest clusters',
  hstWhiteDwarfs2002: '2002 Hubble, white dwarfs',
  hstExpansion2002: '2002 Hubble, expansion',
  planckEsa2013: '2013 ESA Planck release',
  planck2018: '2018 Planck results',
  valcin2025: '2025 Valcin, oldest clusters',
  valcin2026: '2026 Valcin, oldest clusters',
}
const LONG: Record<string, string> = {
  hubble1929: 'Hubble’s first estimate, from the expansion (NASA)',
  chaboyer1997: 'Chaboyer and others, oldest star clusters',
  hstWhiteDwarfs2002: 'Hubble, white dwarfs in M4 (NASA)',
  hstExpansion2002: 'Hubble, from the expansion rate (NASA)',
  planckEsa2013: 'ESA’s Planck release',
  planck2018: 'Planck Collaboration results',
  valcin2025: 'Valcin and others, oldest clusters',
  valcin2026: 'Valcin and others, oldest clusters',
}
const valueText = (e: AgeEstimate) => (e.lowBillion === e.highBillion ? fmt(e.lowBillion, 2).replace(/\.?0+$/, '') : `${fmt(e.lowBillion, 2)} to ${fmt(e.highBillion, 2)}`)

function HistoryPicture() {
  const text = '#e5e7eb'
  const muted = '#9ca3af'
  const yearTicks = [1930, 1950, 1970, 1990, 2010, 2030]
  const ageTicks = [0, 4, 8, 12, 16]
  const sorted = [...ESTIMATE_HISTORY].sort((a, b) => estimateMidpoint(b) - estimateMidpoint(a))
  const labelX = 478
  return (
    <svg viewBox="0 0 760 406" style={{ width: '100%', maxWidth: '760px', display: 'block', background: '#0f172a', borderRadius: '8px' }} role="img"
      aria-label="A graph of published estimates of the age of the universe, in billions of years, from 1929 to 2026. Amber marks come from the ages of the oldest stars and clusters; teal marks come from the expansion rate or the fit to the early glow. The two kinds start far apart, in 1929 and 1997, and end close together near 13.6 to 13.8 billion years.">
      <text x={16} y={24} fill={text} fontSize={14} fontWeight="bold">Two kinds of clock, 1929 to 2026: published ages (billions of years)</text>
      <text x={16} y={42} fill={muted} fontSize={11}>Amber: from the ages of the oldest stars and clusters. Teal: from the expansion rate or the fit to the early glow. A bar is a published range.</text>
      {ageTicks.map((t) => (
        <g key={t}>
          <line x1={PLOT.left} y1={py(t)} x2={PLOT.right} y2={py(t)} stroke="#1e293b" />
          <text x={PLOT.left - 8} y={py(t) + 4} fill={muted} fontSize={10} textAnchor="end">{t}</text>
        </g>
      ))}
      {yearTicks.map((t) => (
        <g key={t}>
          <line x1={px(t)} y1={PLOT.bottom} x2={px(t)} y2={PLOT.bottom + 5} stroke={muted} />
          <text x={px(t)} y={PLOT.bottom + 18} fill={muted} fontSize={10} textAnchor="middle">{t}</text>
        </g>
      ))}
      <rect x={PLOT.left} y={PLOT.top} width={PLOT.right - PLOT.left} height={PLOT.bottom - PLOT.top} fill="none" stroke={muted} />
      <text x={PLOT.left - 40} y={(PLOT.top + PLOT.bottom) / 2} fill={muted} fontSize={11} transform={`rotate(-90 ${PLOT.left - 40} ${(PLOT.top + PLOT.bottom) / 2})`} textAnchor="middle">age (billions of years)</text>
      <text x={(PLOT.left + PLOT.right) / 2} y={PLOT.bottom + 34} fill={muted} fontSize={11} textAnchor="middle">year of the estimate</text>
      {sorted.map((e, i) => {
        const x = px(e.year)
        const ly = PLOT.top + 8 + i * 30
        return (
          <g key={e.id}>
            <line x1={x} y1={py(e.lowBillion)} x2={x} y2={py(e.highBillion)} stroke={COLOURS[e.kind]} strokeWidth={4} />
            <circle cx={x} cy={py(estimateMidpoint(e))} r={4} fill={COLOURS[e.kind]} />
            <line x1={x + 4} y1={py(estimateMidpoint(e))} x2={labelX - 4} y2={ly - 4} stroke={COLOURS[e.kind]} strokeWidth={0.75} opacity={0.6} />
            <text x={labelX} y={ly} fill={COLOURS[e.kind]} fontSize={11} fontWeight="bold">{SHORT[e.id]}</text>
            <text x={labelX} y={ly + 13} fill={COLOURS[e.kind]} fontSize={10}>{valueText(e)}</text>
          </g>
        )
      })}
      <text x={16} y={398} fill={muted} fontSize={11}>The values are as the sources print them; the Valcin bars add the statistical and systematic errors in quadrature (our arithmetic).</text>
    </svg>
  )
}

function YearSlider() {
  const [year, setYear] = useState<number>(1997)
  const { stars, cosmic, gapBillion } = latestEstimatesAtYear(year)
  return (
    <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: '1px dashed var(--border-color, #ccc)', borderRadius: '8px' }}>
      <p style={{ margin: '0 0 0.5rem', fontWeight: 'bold' }}>Try a year (what was known by then)</p>
      <label style={{ display: 'block', marginBottom: '0.5rem' }}>
        Year: <strong>{year}</strong>
        <input
          type="range"
          min={1925}
          max={2026}
          step={1}
          value={year}
          onChange={(e) => setYear(Number(e.target.value))}
          aria-label="Year, from 1925 to 2026"
          style={{ display: 'block', width: '100%', maxWidth: '420px' }}
        />
      </label>
      <p style={{ margin: '0 0 0.25rem' }}>
        Latest <strong style={{ color: COLOURS.stars }}>star clock</strong> by {year}: {stars ? <>{valueText(stars)} billion years ({LONG[stars.id]}, {stars.year})</> : 'none of the estimates on the graph yet'}.
      </p>
      <p style={{ margin: '0 0 0.25rem' }}>
        Latest <strong style={{ color: COLOURS.cosmic }}>expansion or glow clock</strong> by {year}: {cosmic ? <>{valueText(cosmic)} billion years ({LONG[cosmic.id]}, {cosmic.year})</> : 'none of the estimates on the graph yet'}.
      </p>
      <p style={{ margin: '0 0 0.25rem' }}>
        {gapBillion !== null ? <>Gap between the middles of the two: <strong>{fmt(gapBillion, 2)} billion years</strong>.</> : 'No gap yet: only one kind of clock has an estimate on the graph by this year.'}
      </p>
      <p style={{ ...note, margin: '0.25rem 0 0' }}>
        These are the estimates on this graph, not every estimate ever made; a long gap between marks means there is nothing on the graph, not that nobody was working.
      </p>
    </div>
  )
}

// ---- Section 3: the two NASA pictures about the star clock ----
function ClockPictures() {
  return (
    <div>
      <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
        <img
          src={`${BASE}images/cosmology-age/m4-white-dwarfs-hubble-stsci-01evvf9k6ee24890q6bjfe7aan.jpg`}
          alt="Three panels about the star cluster M4. The top panel is a wide ground-based view of a dense ball of thousands of stars. A small box on its left edge links to the bottom-left panel, a Hubble close-up of a sparse starfield. A box in that panel links to the bottom-right panel, a deeper black-and-white Hubble view with about twenty tiny faint dots circled in blue."
          width={1120}
          height={1400}
          loading="lazy"
          decoding="async"
          style={{ display: 'block', maxWidth: '100%', width: '560px', height: 'auto', borderRadius: '6px' }}
        />
        <figcaption style={captionStyle}>
          <strong>Catching the faintest clocks.</strong> NASA’s caption: “Peering deep inside a cluster of several hundred thousand stars, NASA’s Hubble Space Telescope uncovered the oldest burned-out stars in our Milky Way Galaxy.” The cluster, M4, is “5,600 light-years away in the constellation Scorpius”, and “The blue circles pinpoint the dwarfs.” NASA says the observations took “nearly eight days of exposure time over a 67-day period”, and that the dwarfs are “less than one-billionth the apparent brightness of the faintest stars that can be seen by the naked eye”.
          <br />
          <em>Credit: Hubble images: NASA and H. Richer (University of British Columbia); Ground-based image: NOAO/AURA/NSF (NASA’s release of 24 April 2002). We resized it to 1,120 pixels wide for the page (from NASA’s 2,399 by 2,999) and changed nothing else.</em>
          <br />
          <strong>How to read this picture.</strong> <strong>The top panel</strong> is a ground-based photograph of the whole cluster, a dense ball of stars; the small box marks the patch that Hubble examined. <strong>The bottom-left panel</strong> is Hubble’s colour view of that patch, with the box showing where the next panel looks. <strong>The bottom-right panel</strong> is a longer, deeper black-and-white exposure of the boxed region; the <strong>blue circles</strong> mark the white dwarfs. The big, spiky blobs are bright stars (the spikes are an effect of the telescope, our remark, not NASA’s).
          <br />
          <strong>What to look for</strong>
          <br />
          &bull; <strong>Look at</strong> the tiny blue-circled dots in the bottom-right panel. <strong>What it means:</strong> each is a white dwarf, a burned-out star cooling at a predictable rate; NASA says “the older the dwarf, the cooler it is”. <strong>Why it matters:</strong> the coolest, faintest dwarfs have been cooling longest, so they read the longest time: a clock that needs no measurement of the expansion.
          <br />
          &bull; <strong>Look at</strong> how faint they are against the bright stars. <strong>What it means:</strong> “less than one-billionth” of the brightness of the faintest naked-eye stars. <strong>Why it matters:</strong> finding them took more than eight days of exposure spread over 67 days, which is why this clock was hard to read.
          <br />
          <strong>Where the real picture comes from.</strong> <em>Measured:</em> real photographs, from Kitt Peak and Hubble. <em>Calculated here:</em> nothing. <em>Imagined:</em> nothing; the blue circles are NASA’s marks.
        </figcaption>
      </figure>

      <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
        <img
          src={`${BASE}images/cosmology-age/age-dating-the-universe-stsci-01evvf8wg588s2h0vyy8j5gabe.jpg`}
          alt="A black picture titled Methods of Age-Dating the Universe, with two ladders. The left ladder, labelled Traditional, has rungs reading expansion rate of the universe, distance to nearby galaxies and distance to nearby stars. The right ladder, labelled White-dwarf cooling, has rungs reading faintest white dwarf, HST globular cluster images and structure of white dwarf star."
          width={576}
          height={432}
          loading="lazy"
          decoding="async"
          style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px' }}
        />
        <figcaption style={captionStyle}>
          <strong>Two ladders to the same number.</strong> NASA’s illustration “outlines the two techniques astronomers have used to determine the universe’s age”: a “traditional method”, which starts from the expansion rate found from distances to nearby galaxies, and a “white-dwarf-cooling method”, which uses the faintest white dwarfs in a globular cluster.
          <br />
          <em>Credit: NASA and A. Feild (STScI). The file is NASA’s own 576-pixel version, shown unaltered.</em>
          <br />
          <strong>How to read this picture.</strong> Each ladder is a chain: each rung rests on the one below it (our reading of the drawing). <strong>The left ladder</strong>, “Traditional”, climbs from the distance to nearby stars, to the distance to nearby galaxies, to the expansion rate of the universe. <strong>The right ladder</strong>, “White-dwarf cooling”, climbs from the structure of a white dwarf star, to Hubble’s pictures of a globular cluster, to the faintest white dwarf.
          <br />
          <strong>What to look for</strong>
          <br />
          &bull; <strong>Look at</strong> what the bottom rung of each ladder is. <strong>What it means:</strong> the left one starts with distances to stars and galaxies; the right one starts with the physics of a white dwarf. <strong>Why it matters:</strong> they share no rung, so a result from one is not borrowed from the other.
          <br />
          &bull; <strong>Look at</strong> the top rung of each. <strong>What it means:</strong> one ends in the expansion rate, the other in the faintest white dwarf. <strong>Why it matters:</strong> NASA calls the dwarfs “a completely independent reading on the age of the universe without relying on measurements of the expansion”.
          <br />
          <strong>Where the real picture comes from.</strong> <em>Measured:</em> nothing; it is an illustration of two methods. <em>Calculated here:</em> nothing. <em>Imagined:</em> the drawing itself.
        </figcaption>
      </figure>
    </div>
  )
}

// ---- Section 4: the whole story on one NASA picture ----
function WmapPicture() {
  return (
    <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
      <img
        src={`${BASE}images/cosmology-age/wmap-timeline-of-the-universe-060915.jpg`}
        alt="A trumpet-shaped drawing of the universe's history lying on its side on black, narrow at the left where a bright flash is labelled Inflation and Quantum Fluctuations, widening to the right, with labels along it for the afterglow light pattern at 375,000 years, the dark ages, the first stars at about 400 million years, the development of galaxies and planets, and the accelerated expansion driven by dark energy. A small spacecraft labelled WMAP sits at the wide right end, with a bar beneath the whole shape reading Big Bang Expansion, 13.77 billion years."
        width={1600}
        height={1152}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px' }}
      />
      <figcaption style={captionStyle}>
        <strong>The whole history, on one picture.</strong> NASA’s caption reads “A representation of the evolution of the universe over 13.77 billion years.” The picture is from the Wilkinson Microwave Anisotropy Probe (WMAP) mission, which the page says “determined the universe to be 13.77 billion years old to within a half percent”.
        <br />
        <em>Credit: NASA/WMAP Science Team. We resized it to 1,600 pixels wide (from NASA’s 8,280 by 5,960) and changed nothing else.</em>
        <br />
        <strong>How to read this picture.</strong> Time runs from <strong>left to right</strong>. The bright flash at the left is the beginning; the labels along the shape mark stages: <strong>Inflation</strong> and <strong>Quantum Fluctuations</strong> at the very start, the <strong>Afterglow Light Pattern</strong> at 375,000 years (the glow of Cosmology 3), the <strong>Dark Ages</strong>, the <strong>1st Stars</strong> at about 400 million years, the <strong>Development of Galaxies, Planets, etc.</strong>, and <strong>Dark Energy Accelerated Expansion</strong> near the right. The spacecraft at the right marks where we are now, observing the whole history. The bar beneath, <strong>Big Bang Expansion, 13.77 billion years</strong>, is the span of time shown. The trumpet shape is the artist’s way of showing the universe growing (our reading), and its flare at the right is where the picture marks the speed-up.
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> the bar and the number beneath the shape. <strong>What it means:</strong> the whole picture spans 13.77 billion years, the age WMAP found. <strong>Why it matters:</strong> it is the answer this page’s model is compared with, and, as section 7 notes, other sources round it a little differently.
        <br />
        &bull; <strong>Look at</strong> how little of the length is the “Dark Ages” and “1st Stars” labels at the left. <strong>What it means:</strong> the first stars are labelled at about 400 million years, a small slice of 13.77 billion; NASA’s 2002 page says the first stars formed “less than 1 billion years after the universe’s birth”. <strong>Why it matters:</strong> the oldest stars are therefore almost as old as the universe itself, which is why star clocks are such a strong check.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> the 13.77 billion years and the 375,000 years are published results. <em>Imagined:</em> the shape and everything drawn on it are an artist’s representation, not a photograph.
      </figcaption>
    </figure>
  )
}

const LINKS = [
  { href: 'https://science.nasa.gov/asset/hubble/hubble-pinpoints-white-dwarfs-in-globular-cluster/', label: 'NASA Science: “Hubble Pinpoints White Dwarfs in Globular Cluster” (the M4 picture; 24 April 2002)', what: 'the picture above in full, with its caption and credit.' },
  { href: 'https://science.nasa.gov/asset/hubble/age-dating-the-universe/', label: 'NASA Science: “Age-Dating the Universe” (the two-ladder illustration; 24 April 2002)', what: 'NASA’s caption on the two methods of finding the universe’s age.' },
  { href: 'https://imagine.gsfc.nasa.gov/science/questions/age.html', label: 'NASA Goddard, Imagine the Universe!: “How do we measure the size and the age of the Universe?” (page updated 15 September 2021)', what: 'a plain page on the two routes, the oldest stars and the expansion rate, and the 1990s “crisis” (already listed above; its figures are old).' },
]

function Timeline() {
  const items: { when: string; what: string; src: string }[] = [
    { when: '1929', what: 'Edwin Hubble first estimates the universe was “only 2 billion years old”.', src: 'NASA (2002)' },
    { when: 'Late 1970s', what: 'A “spirited debate”, with estimates ranging from 8 billion to 18 billion years.', src: 'NASA (2002)' },
    { when: '1997', what: 'ESA’s Hipparcos satellite revises the distance scale: other estimates gave the oldest stars 14.6 billion years, the Hipparcos investigators 11. Chaboyer and others find 11.5 ± 1.3 billion years for the oldest globular clusters.', src: 'ESA; Chaboyer et al.' },
    { when: '24 April 2002', what: 'Hubble reports the oldest white dwarfs in M4: 12 to 13 billion years old, after nearly eight days of exposure over 67 days. NASA says the expansion gives “13 to 14 billion years”.', src: 'NASA (2002)' },
    { when: '21 March 2013', what: 'ESA’s Planck release: “The data imply that the age of the Universe is 13.82 billion years.”', src: 'ESA' },
    { when: '2018', what: 'The Planck 2018 results: 13.797 ± 0.023 billion years (Table 2).', src: 'Planck Collaboration' },
    { when: '2025 and 2026', what: 'Valcin and others date the oldest globular clusters at 13.39 and then 13.61 billion years.', src: 'arXiv 2503.19481, 2603.04872' },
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

export function UniverseAgeFieldGuide() {
  return (
    <div style={{ marginTop: '2rem', padding: '1.25rem', border: `2px solid ${GUIDE}`, borderRadius: '10px', backgroundColor: 'rgba(124, 58, 237, 0.04)' }} data-testid="universe-age-field-guide">
      <h3 style={{ marginTop: 0, color: GUIDE }}>The Age of the Universe field guide</h3>
      <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
        You have found an age by running the expansion backward. This guide is the story of the other clock, the stars, and of how two very different ways of reading time went from badly disagreeing to nearly agreeing: which popular ideas are wrong, how the published ages have moved since 1929, how astronomers caught the faintest burned-out stars in a cluster, and where the sources
        differ. Seven short sections, with the sources beside them. Every item is marked as a measurement, a calculation made on this page, or something still open.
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
              <td style={cell}>“There is only one way to measure the age of the universe.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>NASA’s Imagine page gives two: “(a) by looking for the oldest stars; and (b) by measuring the rate of expansion of the Universe and extrapolating back”. Harvey Richer, on the white-dwarf result: “a completely independent way of pinning down that value”.</td>
            </tr>
            <tr>
              <td style={cell}>“A star’s age can be read from how hot it is.”</td>
              <td style={cell}><strong>True for white dwarfs</strong></td>
              <td style={cell}>NASA: white dwarfs “cool down at a predictable rate”, which makes each one “a perfect ‘clock’”, and they are “easier to age-date because they are simply cooling”. NASA compares it to “estimating how long ago a campfire was burning by measuring the temperature of the smoldering coals”.</td>
            </tr>
            <tr>
              <td style={cell}>“Something in the universe can be older than the universe.”</td>
              <td style={cell}><strong>No</strong></td>
              <td style={cell}>NASA: “stars could not be older than the universe itself”. In the 1990s some estimates seemed to break that rule: NASA’s Imagine page says that then “the age of the Universe would be shorter than the age of its oldest stars”, and calls it a crisis that some astronomers believed would pass as measurements improved.</td>
            </tr>
            <tr>
              <td style={cell}>“The age is known exactly.”</td>
              <td style={cell}><strong>Not exactly</strong></td>
              <td style={cell}>WMAP: 13.77 billion years “to within a half percent”. ESA’s 2013 Planck release: 13.82. Planck 2018: 13.797 ± 0.023. Close, but not identical (section 7).</td>
            </tr>
            <tr>
              <td style={cell}>“Hubble’s own first estimate was close.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>NASA: “Edwin Hubble first estimated the universe was only 2 billion years old.” About a seventh of today’s value (Cosmology 2, tutor point 7).</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={2} title="Two kinds of clock, on one graph">
        <Label kind="page-numbers" />
        <p style={paragraph}>
          The graph plots published ages from two kinds of clock: the ages of the oldest stars and clusters (amber), and the ages from the expansion rate or from the fit to the early glow (teal). Slide the year below it to see what was known by then. (A daily-life comparison: two people who cannot see each other, one timing a journey by a wristwatch and one by the sun’s position, are suspicious of each other’s answers until, over the years, the two answers agree.)
        </p>
        <HistoryPicture />
        <div style={{ ...note, color: 'inherit', fontSize: '0.875rem' }}>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>How to read this picture.</strong></p>
          <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
            <li><strong>Across</strong> is the year of the estimate, from 1925 to 2030; <strong>up</strong> is the age in billions of years, from 0 to 16, on a straight scale.</li>
            <li><strong>Each bar</strong> is one published estimate: a longer bar is a wider published range, and the dot is its middle. <strong>Amber</strong> bars come from stars and clusters; <strong>teal</strong> bars come from the expansion rate or the fit to the early glow.</li>
            <li><strong>The labels</strong> on the right list each estimate, from the highest middle value to the lowest, with a thin line to its bar.</li>
          </ul>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>A worked moment.</strong> In 1997 the latest star clock on the graph is Chaboyer’s 11.5 and the latest expansion clock is Hubble’s 2 from 1929, so the gap between their middles is 11.5 − 2 = 9.5 billion years. In 2002 the two middles are 1.0 billion years apart (the 12 to 13 range of the white dwarfs and the 13 to 14 range of the expansion). By 2026 it is 13.797 − 13.61 = about 0.19.</p>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>What to look for.</strong></p>
          <LookForList
            items={[
              { look: 'The two colours, far apart on the left and together on the right.', means: 'From a gap of about 9.5 billion years in 1997 to about 0.19 by 2026, on the estimates shown.', matters: 'Two independent clocks that start far apart and end close together are strong evidence that the age is real, not an artefact of one method.' },
              { look: 'The lone teal mark at the bottom left.', means: 'Hubble’s first estimate, 2 billion years, as NASA tells it.', matters: 'The first expansion-based age was far too short, because the distances were too small (Cosmology 1, tutor point 6).' },
              { look: 'The tight cluster of marks near 13.4 to 13.8 at the right.', means: 'Four estimates from 2013 to 2026, two from the glow and two from clusters, all within about half a billion years of each other.', matters: 'They do not agree to the last digit (section 7), but they agree closely enough to be one story.' },
            ]}
          />
        </div>
        <p style={note}>
          <strong>Where the real picture comes from.</strong> <em>Measured and published:</em> every value (NASA 2002, Chaboyer et al. 1997, ESA 2013, Planck Collaboration 2018, Valcin et al. 2025 and 2026). <em>Calculated here:</em> the positions, the middles of the bars, the gaps, and the Valcin ranges (statistical and systematic errors added in quadrature). <em>Not shown:</em> every other estimate ever made.
        </p>
        <YearSlider />
      </Section>

      <Section n={3} title="Catching the faintest clocks">
        <Label kind="measured" />
        <p style={paragraph}>
          NASA’s Hubble team found the oldest white dwarfs in the globular cluster M4. NASA says they “turn out to be 12 to 13 billion years old”, and that this was “a completely independent reading on the age of the universe without relying on measurements of the expansion”. The pictures show the cluster, the faint dwarfs, and the two ladders of reasoning.
        </p>
        <ClockPictures />
      </Section>

      <Section n={4} title="The whole history on one picture">
        <Label kind="measured" />
        <WmapPicture />
      </Section>

      <Section n={5} title="The story, in order">
        <Label kind="measured" />
        <Timeline />
        <p style={note}>Only dates and values that appear on a page or paper we read. The 2002 page gives the expansion age as “13 to 14 billion years” and says it comes from “previous Hubble research”.</p>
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
            <tr><td style={cell}>The universe is about 13.8 billion years old</td><td style={cell}>WMAP 13.77, ESA 2013 13.82, Planck 2018 13.797 ± 0.023</td><td style={cell}><strong>Measured</strong>, to a fraction of a percent on the published uncertainties</td></tr>
            <tr><td style={cell}>The oldest star clusters are close to that age</td><td style={cell}>Hubble white dwarfs 12 to 13 (2002); Valcin 13.39 and 13.61 (2025, 2026)</td><td style={cell}><strong>Published</strong>, with systematic uncertainties of about 0.23 billion years</td></tr>
            <tr><td style={cell}>The two kinds of clock now agree</td><td style={cell}>The graph above: a gap of about 0.19 billion years by 2026</td><td style={cell}><strong>Agree closely</strong>; not identical</td></tr>
            <tr><td style={cell}>This page’s 13.47 billion years</td><td style={cell}>Calculated here, 70 km/s per Mpc and 70 percent</td><td style={cell}><strong>Arithmetic</strong>, a simplified model (tutor point 7)</td></tr>
            <tr><td style={cell}>Why the expansion rate measured today and the early universe’s disagree</td><td style={cell}>No answer in any source read</td><td style={cell}><strong>Open</strong> (Cosmic Horizons 1)</td></tr>
          </tbody>
        </table>
      </Section>

      <Section n={7} title="Where the sources differ, and what this guide does not tell you">
        <Label kind="debated" />
        <ul style={{ margin: 0, paddingLeft: '1.25rem', lineHeight: 1.6 }}>
          <li><strong>The age.</strong> 13.77 (WMAP, to within a half percent), 13.82 (ESA, 2013), 13.797 ± 0.023 (Planck 2018, Table 2) and “13.8” (NASA’s Hubble and Webb pages). The differences are inside what each source quotes; this page’s own 13.47 is a simpler model (tutor point 7).</li>
          <li><strong>Estimates before Hubble.</strong> NASA’s 2002 Hubble page says the late-1970s debate ran from 8 to 18 billion years; NASA’s 2025 Hubble-constant page says 9.7 to 19.5 (tutor point 9); NASA’s Imagine page says between 10 and 20. They describe different moments and methods.</li>
          <li><strong>When the glow was set free.</strong> NASA’s WMAP picture says 375,000 years; ESA’s page says 380,000 (Cosmology 3).</li>
          <li><strong>The expansion age in 2002.</strong> NASA’s page says “13 to 14 billion years” when “dark energy is factored into the universe’s expansion history”, and that this age “is now independently verified” by the white dwarfs, which were 12 to 13.</li>
          <li><strong>Not covered:</strong> how star ages are modelled in detail; why the two ways of measuring the expansion rate today disagree (Cosmic Horizons 1); the Methuselah star HD 140283 (its release could not be read); the universe’s fate (Cosmology 10); the details of NASA’s other M4 images (a graph and an illustration of the cluster’s place in the Milky Way, which we did not use).</li>
        </ul>
      </Section>

      <div style={{ ...note, marginTop: '1.5rem', fontSize: '0.875rem', color: 'inherit' }}>
        <p style={{ margin: '0 0 0.25rem' }}>
          <strong>Going further.</strong> Three pages, each opening in a new tab. (The pages already listed above are not repeated, apart from NASA’s Imagine page, which is listed again for its two-routes explanation.)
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
        <strong>Source note.</strong> Read on 15 December 2026 as raw text, by helpers: NASA’s 2002 Hubble release (the first 39,354 of 51,397 characters), its M4, “Age-Dating the Universe” and white-dwarf-graph asset pages, NASA Imagine’s age page, NASA’s WMAP overview (the first 39,406 of 48,502 characters), ESA’s 2013 Planck release and NASA’s media guidelines (updated 27 October 2026), which say NASA images “generally are not subject to copyright in the United States”, may be used for educational purposes, and that NASA should be acknowledged.
        The M4 and ladder pages print no reuse statement of their own, and the M4 picture’s credit names H. Richer (University of British Columbia) and NOAO/AURA/NSF as well as NASA. Not read: the Methuselah-star release (404 and 403), the WMAP map’s asset page (none linked), and the ESA/Hubble pages (blocked).
      </p>
    </div>
  )
}
