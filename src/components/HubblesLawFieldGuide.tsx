import { useState } from 'react'
import type { ReactNode } from 'react'
import { MEASUREMENTS } from '../physics/hubbleTension'
import {
  HUBBLE_1929,
  HUBBLE_CONSTANT_KM_PER_S_PER_MPC,
  IAU_VOTE_2018,
  LIGHT_YEARS_PER_PARSEC,
  LAW_AXES,
  LAW_LINES,
  PART1_NEAR_DISTANCE_MPC,
  PUBLISHED_COMA,
  REAL_SPEED_OF_LIGHT_KM_PER_S,
  distanceTrial,
  earlyConstantRatios,
  hubbleDistanceBillionLightYears,
  hubbleDistanceMpc,
  iauTurnoutPercent,
  lawSpeedKmPerS,
  logFraction,
} from '../physics/hubblesLawExperiment'
import { ExternalLink } from './TidalEffectExperiment'
import { LookForList } from './WideBinariesExperiment'

// Cosmology, Experiment 1: "The Hubble's Law field guide" (Step 10, 15 December 2026), shown after the tutor's explanation so that it gives away nothing before the learner has
// guessed (CLAUDE.md §12). Draft wording: docs/audit/cosmology/01-fieldguide-draft-wording.md (owner's "all defaults", 15 December 2026). Every number comes from the physics module
// (CLAUDE.md §9). The IAU pages and the NASA pages were read as raw text; Lemaître's 1927 numbers come from a secondary source (Luminet's translation). No picture is copied.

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
      ? 'Real measurements and records, as published'
      : kind === 'page-numbers'
        ? 'Figures calculated on this page'
        : kind === 'debated'
          ? 'Still debated, or still open'
          : 'What the sources say, in our words'
  const color = kind === 'measured' ? '#0f766e' : kind === 'page-numbers' ? '#7c3aed' : kind === 'debated' ? '#b45309' : '#0369a1'
  return <p style={{ margin: '0 0 0.75rem', fontSize: '0.75rem', fontWeight: 'bold', letterSpacing: '0.04em', textTransform: 'uppercase', color }}>{text}</p>
}

const LINKS = [
  { href: 'https://web.archive.org/web/20191229143529/https://www.iau.org/news/pressreleases/detail/iau1812/', label: 'International Astronomical Union (29 October 2018), “IAU members vote to recommend renaming the Hubble law as the Hubble–Lemaître law” (a web-archive copy; the IAU’s own page currently returns “not found”)', what: 'the vote, its result (78 percent for) and why Lemaître is named beside Hubble.' },
  { href: 'https://arxiv.org/abs/1305.6470', label: 'J.-P. Luminet (2013), “Editorial note to ‘A Homogeneous Universe of Constant Mass and Increasing Radius…’ by Georges Lemaître (1927)”', what: 'a historian’s account of Lemaître’s 1927 paper with a new translation, where his own value of the constant, 625 km/s per Mpc, is printed (a technical note, but the translation is readable).' },
  { href: 'https://science.nasa.gov/missions/hubble/nasas-hubble-shows-milky-way-is-destined-for-head-on-collision-with-andromeda-galaxy/', label: 'NASA Science (31 May 2012), “NASA’s Hubble Shows Milky Way is Destined for Head-on Collision with Andromeda Galaxy”', what: 'a galaxy that is moving towards us, not away: Andromeda, at about 250,000 miles an hour.' },
  { href: 'https://science.nasa.gov/missions/hubble/apocalypse-when-hubble-casts-doubt-on-certainty-of-galactic-collision/', label: 'NASA Science (2 June 2025), “Apocalypse When? Hubble Casts Doubt on Certainty of Galactic Collision”', what: 'why that collision is now thought to be about a 50-50 chance within 10 billion years, not a certainty.' },
  { href: 'https://imagine.gsfc.nasa.gov/ask_astro/cosmology.html', label: 'NASA Goddard, “Imagine the Universe!”, Ask an Astrophysicist: cosmology questions', what: 'short answers, with dates from 1996 to 2011, on whether we are at the centre of the expansion (the raisin-bread picture), why atoms do not expand and how many galaxies are blueshifted.' },
]

// ---- Section 2: our own log-log picture of the three laws (published constants; lines drawn here) ----
const PLOT = { left: 90, right: 610, top: 56, bottom: 330 }
const COLOURS = { lemaitre1927: '#a78bfa', hubble1929: '#f59e0b', today: '#2dd4bf' } as const
// Where each line's label sits: at a distance along the line, and a vertical offset (above is negative), so that the three labels do not overlap.
const LABEL_AT = {
  lemaitre1927: { d: 0.12, dy: -12 },
  hubble1929: { d: 0.12, dy: 22 },
  today: { d: 1.5, dy: 22 },
} as const

function LawPicture() {
  const text = '#e5e7eb'
  const muted = '#9ca3af'
  const { distanceMin, distanceMax, speedMin, speedMax } = LAW_AXES
  const x = (d: number) => PLOT.left + logFraction(d, distanceMin, distanceMax) * (PLOT.right - PLOT.left)
  const y = (v: number) => PLOT.bottom - logFraction(v, speedMin, speedMax) * (PLOT.bottom - PLOT.top)
  // each line v = k d, clipped to the plot's box (a straight line on log axes)
  const clip = (k: number) => {
    const dLow = Math.max(distanceMin, speedMin / k)
    const dHigh = Math.min(distanceMax, speedMax / k)
    return { dLow, dHigh }
  }
  const dTicks = [0.1, 1, 10, 100, 1000]
  const vTicks = [10, 100, 1000, 10_000, 100_000, 1_000_000]
  const hubbleD = hubbleDistanceMpc()
  const virgoD = PART1_NEAR_DISTANCE_MPC
  const comaD = PUBLISHED_COMA.distanceMpc
  return (
    <svg viewBox="0 0 760 440" style={{ width: '100%', maxWidth: '760px', display: 'block', background: '#0f172a', borderRadius: '8px' }} role="img"
      aria-label="Three straight lines on a logarithmic graph of speed against distance: Lemaître's 1927 constant of 625, Hubble's 1929 constant of 500 and this page's 70 kilometres per second per megaparsec, with the Virgo and Coma clusters marked on this page's line and the speed of light as a horizontal line.">
      <text x={16} y={24} fill={text} fontSize={14} fontWeight="bold">One law, three constants: speed against distance on a logarithmic graph</text>
      <text x={16} y={42} fill={muted} fontSize={11}>Each step along either axis is ten times the one before. A straight law (speed = constant × distance) is a straight line here.</text>
      {vTicks.map((v) => (
        <g key={v}>
          <line x1={PLOT.left} y1={y(v)} x2={PLOT.right} y2={y(v)} stroke="#1e293b" />
          <text x={PLOT.left - 8} y={y(v) + 4} fill={muted} fontSize={10} textAnchor="end">{v.toLocaleString('en-US')}</text>
        </g>
      ))}
      {dTicks.map((d) => (
        <g key={d}>
          <line x1={x(d)} y1={PLOT.top} x2={x(d)} y2={PLOT.bottom} stroke="#1e293b" />
          <text x={x(d)} y={PLOT.bottom + 16} fill={muted} fontSize={10} textAnchor="middle">{d.toLocaleString('en-US')}</text>
        </g>
      ))}
      <rect x={PLOT.left} y={PLOT.top} width={PLOT.right - PLOT.left} height={PLOT.bottom - PLOT.top} fill="none" stroke={muted} />
      <text x={PLOT.left - 62} y={(PLOT.top + PLOT.bottom) / 2} fill={muted} fontSize={11} transform={`rotate(-90 ${PLOT.left - 62} ${(PLOT.top + PLOT.bottom) / 2})`} textAnchor="middle">Recession speed (km/s)</text>
      <text x={(PLOT.left + PLOT.right) / 2} y={PLOT.bottom + 34} fill={muted} fontSize={11} textAnchor="middle">Distance (Mpc: millions of parsecs; 1 Mpc is about 3.3 million light-years)</text>
      <line x1={PLOT.left} y1={y(REAL_SPEED_OF_LIGHT_KM_PER_S)} x2={PLOT.right} y2={y(REAL_SPEED_OF_LIGHT_KM_PER_S)} stroke="#f87171" strokeDasharray="6 4" />
      <text x={PLOT.left + 6} y={y(REAL_SPEED_OF_LIGHT_KM_PER_S) - 5} fill="#f87171" fontSize={11}>the speed of light (299,792 km/s)</text>
      {LAW_LINES.map((line) => {
        const { dLow, dHigh } = clip(line.kmPerSPerMpc)
        return (
          <g key={line.id}>
            <line x1={x(dLow)} y1={y(lawSpeedKmPerS(line.kmPerSPerMpc, dLow))} x2={x(dHigh)} y2={y(lawSpeedKmPerS(line.kmPerSPerMpc, dHigh))} stroke={COLOURS[line.id]} strokeWidth={3} />
            <text x={x(LABEL_AT[line.id].d)} y={y(lawSpeedKmPerS(line.kmPerSPerMpc, LABEL_AT[line.id].d)) + LABEL_AT[line.id].dy} fill={COLOURS[line.id]} fontSize={11} fontWeight="bold">
              {line.label}: {line.kmPerSPerMpc}
            </text>
          </g>
        )
      })}
      {[{ name: 'Virgo Cluster', d: virgoD }, { name: 'Coma Cluster', d: comaD }].map((p) => (
        <g key={p.name}>
          <circle cx={x(p.d)} cy={y(lawSpeedKmPerS(HUBBLE_CONSTANT_KM_PER_S_PER_MPC, p.d))} r={5} fill="#ffffff" stroke={COLOURS.today} strokeWidth={2} />
          <text x={x(p.d) + 9} y={y(lawSpeedKmPerS(HUBBLE_CONSTANT_KM_PER_S_PER_MPC, p.d)) + 16} fill={text} fontSize={10}>{p.name}: {lawSpeedKmPerS(HUBBLE_CONSTANT_KM_PER_S_PER_MPC, p.d).toLocaleString('en-US')} km/s</text>
        </g>
      ))}
      <circle cx={x(hubbleD)} cy={y(REAL_SPEED_OF_LIGHT_KM_PER_S)} r={5} fill="#f87171" />
      <text x={x(hubbleD) + 10} y={y(REAL_SPEED_OF_LIGHT_KM_PER_S) - 2} fill="#f87171" fontSize={10}>this page’s rule</text>
      <text x={x(hubbleD) + 10} y={y(REAL_SPEED_OF_LIGHT_KM_PER_S) + 11} fill="#f87171" fontSize={10}>reaches light’s speed</text>
      <text x={x(hubbleD) + 10} y={y(REAL_SPEED_OF_LIGHT_KM_PER_S) + 24} fill="#f87171" fontSize={10}>at about {Math.round(hubbleD).toLocaleString('en-US')} Mpc</text>
      <line x1={x(HUBBLE_1929.minDistanceMpc)} y1={PLOT.bottom + 46} x2={x(HUBBLE_1929.maxDistanceMpc)} y2={PLOT.bottom + 46} stroke="#fde68a" strokeWidth={4} />
      <text x={x(HUBBLE_1929.maxDistanceMpc) + 8} y={PLOT.bottom + 50} fill="#fde68a" fontSize={10}>
        the distances Hubble had in 1929 ({HUBBLE_1929.minDistanceMpc} to {HUBBLE_1929.maxDistanceMpc} Mpc)
      </text>
      <text x={16} y={PLOT.bottom + 74} fill={muted} fontSize={11}>Lines: each law’s own constant, in km/s per Mpc. The white dots sit on this page’s line, at this page’s own two distances.</text>
    </svg>
  )
}

// ---- Section 3: how far can the simple rule go? (the page's rule at any distance) ----
function DistanceSlider() {
  const [exponent, setExponent] = useState<number>(Math.log10(PUBLISHED_COMA.distanceMpc))
  const distance = 10 ** exponent
  const trial = distanceTrial(distance)
  const f = (v: number, digits = 0) => v.toLocaleString('en-US', { maximumFractionDigits: digits, minimumFractionDigits: digits })
  const millionLightYears = distance * LIGHT_YEARS_PER_PARSEC
  const lightYears = millionLightYears >= 1000 ? `${f(millionLightYears / 1000, 1)} billion` : `${f(millionLightYears, 1)} million`
  return (
    <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: '1px dashed var(--border-color, #ccc)', borderRadius: '8px' }}>
      <p style={{ margin: '0 0 0.5rem', fontWeight: 'bold' }}>Try a distance (trial values)</p>
      <label style={{ display: 'block', marginBottom: '0.5rem' }}>
        Distance: <strong>{f(distance, distance < 10 ? 1 : 0)} Mpc</strong> (about {lightYears} light-years)
        <input
          type="range"
          min={0}
          max={3.7}
          step={0.01}
          value={exponent}
          onChange={(e) => setExponent(Number(e.target.value))}
          aria-label="Trial distance on a logarithmic scale, from 1 to about 5,000 megaparsecs"
          style={{ display: 'block', width: '100%', maxWidth: '420px' }}
        />
      </label>
      <p style={{ margin: '0 0 0.25rem' }}>
        {HUBBLE_CONSTANT_KM_PER_S_PER_MPC} × {f(distance, distance < 10 ? 1 : 0)} = <strong>{f(trial.speedKmPerS)} km/s</strong>, which is <strong>{f(trial.shareOfLightSpeed * 100, 1)} percent</strong> of the speed of light, with a redshift z of <strong>{f(trial.redshift, 4)}</strong>.
      </p>
      <p style={{ margin: '0 0 0.25rem' }}>
        {trial.atOrBeyondLightSpeed
          ? 'The simple rule now gives a speed at or above the speed of light. It cannot be right out here: it is a rule for nearby galaxies only.'
          : 'The simple rule is still below the speed of light here, but it is a rule for nearby galaxies, and it is only as good as that.'}
      </p>
      <p style={{ ...note, margin: '0.25rem 0 0' }}>These are trial values. They show what this page’s simple rule gives; they do not say what the real galaxies at those distances are doing.</p>
    </div>
  )
}

function Timeline() {
  const items: { when: string; what: string; src: string }[] = [
    { when: '1927', what: 'Georges Lemaître publishes, in French, a paper that derives the expansion of the universe and the link between redshift and distance, and uses published data to give a rate.', src: 'IAU Resolution B4' },
    { when: 'July 1928', what: 'Lemaître and Hubble both attend the IAU’s third General Assembly in Leiden and exchange views.', src: 'IAU Resolution B4' },
    { when: '15 Mar 1929', what: 'Hubble’s paper, “A relation between distance and radial velocity among extra-galactic nebulae”, appears in the Proceedings of the National Academy of Sciences (communicated 17 January).', src: 'PNAS 15(3)' },
    { when: '1931', what: 'Lemaître’s own English translation appears in the Monthly Notices of the Royal Astronomical Society, with the section giving the rate left out.', src: 'IAU Resolution B4' },
    { when: '31 May 2012', what: 'NASA says Hubble data show the Milky Way is “destined for head-on collision” with Andromeda.', src: 'NASA Science' },
    { when: '29 Oct 2018', what: 'The IAU announces its members’ vote (closed 26 October) to recommend the name “Hubble–Lemaître law”.', src: 'IAU press release' },
    { when: '2 Jun 2025', what: 'NASA reports a Hubble and Gaia study: the Milky Way–Andromeda collision is now about a 50-50 chance within 10 billion years.', src: 'NASA Science' },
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

export function HubblesLawFieldGuide() {
  const f1 = (v: number) => v.toFixed(1)
  const f2 = (v: number) => v.toFixed(2)
  const ratios = earlyConstantRatios()
  const hubbleD = hubbleDistanceMpc()
  const planck = MEASUREMENTS.find((m) => m.name === 'Planck 2018')!
  const shoes = MEASUREMENTS.find((m) => m.name === 'SH0ES 2022')!
  const h0dn = MEASUREMENTS.find((m) => m.name === 'H0DN 2026')!
  const cchp = MEASUREMENTS.find((m) => m.name === 'CCHP 2024')!
  return (
    <div style={{ marginTop: '2rem', padding: '1.25rem', border: `2px solid ${GUIDE}`, borderRadius: '10px', backgroundColor: 'rgba(124, 58, 237, 0.04)' }}>
      <h3 style={{ marginTop: 0, color: GUIDE }}>The Hubble’s Law field guide</h3>
      <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
        You have seen that the farther the galaxy, the faster it recedes, and that the Hubble constant sets the size of the pattern. This guide asks what a curious reader asks next: who found it first, how the constant has changed from 1927 to now, how far the simple rule can be pushed, and which common ideas about the expansion are wrong. Seven short sections, with
        the sources beside them. Every item is marked as a measurement, a calculation made on this page, or something still open.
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
              <td style={cell}>“Edwin Hubble found the expansion of the universe all on his own.”</td>
              <td style={cell}><strong>Half right</strong></td>
              <td style={cell}>NASA says Hubble “first found observational proof” that the “nebulae” were independent galaxies, and “realized” that they “are moving away from us as well”. The IAU adds that Lemaître in 1927 derived that redshift grows with distance and gave a rate, and in 2018 its members voted to recommend the name “Hubble–Lemaître law”.</td>
            </tr>
            <tr>
              <td style={cell}>“Galaxies are flying away from each other through space.”</td>
              <td style={cell}><strong>Half right</strong></td>
              <td style={cell}>NASA’s wording puts space first: “As space expands, galaxies move farther away from each other, and their light elongates while becoming a redder color.”</td>
            </tr>
            <tr>
              <td style={cell}>“So we must be at the centre of it.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>NASA: “We are not located at the center of the Universe, but are rather taking part in its global expansion.” In its raisin-bread picture, “no matter which raisin you choose, all other raisins appear to be moving away from you”.</td>
            </tr>
            <tr>
              <td style={cell}>“Every galaxy is moving away from us.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>NASA says about 7000 galaxies have “recorded blue-shifts”, meaning they move towards us; Andromeda “is moving toward the Milky Way at about 250,000 miles per hour”; and Hubble’s own 1929 table has speeds as low as {HUBBLE_1929.minVelocityKmPerS} km/s.</td>
            </tr>
            <tr>
              <td style={cell}>“The expansion stretches atoms too.”</td>
              <td style={cell}><strong>No, for atoms</strong></td>
              <td style={cell}>NASA: “local forces are dominant on the scale of atoms and they, rather than the large-scale structure of space-time, determine the structure of an atom.” (No plain official page we could read says the same for galaxies or the Solar System.)</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={2} title="One law, three constants, on one picture">
        <Label kind="page-numbers" />
        <p style={paragraph}>
          The picture draws the same kind of law three times, with the constant that Lemaître got in 1927, the one Hubble recommended in 1929 and this page’s 70. A <strong>logarithmic</strong> graph is used because the speeds and distances run over many powers of ten: each step along an axis is ten times the one before, so a straight law, speed = constant × distance, is a straight line.
        </p>
        <LawPicture />
        <div style={{ ...note, color: 'inherit', fontSize: '0.875rem' }}>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>How to read this picture.</strong></p>
          <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
            <li><strong>The horizontal axis</strong> is distance in Mpc (megaparsecs; one Mpc is about 3.3 million light-years), from 0.03 to 5,000. <strong>The vertical axis</strong> is recession speed in km/s, from 10 to 3 million.</li>
            <li><strong>Each coloured line</strong> is one law: violet for Lemaître’s 1927 constant (625 km/s per Mpc), amber for Hubble’s 1929 one (500) and teal for this page’s (70). They are parallel because they are the same kind of law; only the constant differs.</li>
            <li><strong>The higher a line sits</strong>, the faster it says a galaxy at the same distance is receding.</li>
            <li><strong>The white dots</strong> are the page’s two clusters, Virgo (16.5 Mpc) and Coma (100 Mpc), on the teal line.</li>
            <li><strong>The dashed red line</strong> is the speed of light. <strong>The yellow bar</strong> under the axis marks how far out Hubble’s distances went in 1929.</li>
          </ul>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>A worked moment.</strong> At the same distance of 100 Mpc, this page’s line gives 70 × 100 = {lawSpeedKmPerS(70, 100).toLocaleString('en-US')} km/s, Hubble’s gives 500 × 100 = {lawSpeedKmPerS(500, 100).toLocaleString('en-US')} and Lemaître’s 625 × 100 = {lawSpeedKmPerS(625, 100).toLocaleString('en-US')}. Hubble’s constant is 500 ÷ 70 = about {f1(ratios.hubble)} times this page’s; Lemaître’s is 625 ÷ 70 = about {f1(ratios.lemaitre)} times.</p>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>What to look for.</strong></p>
          <LookForList
            items={[
              { look: 'The three parallel lines, and how far apart they sit.', means: `Hubble’s and Lemaître’s lines lie about ${f1(ratios.hubble)} and ${f1(ratios.lemaitre)} times as high as this page’s: the early galaxies they described seemed to be receding much faster than we now think for the same distance.`, matters: 'the pattern was a straight line from the start, but the size of the constant came out far larger than today’s. The tutor’s point 6 shows how much of that comes from the distances used.' },
              { look: 'The yellow bar under the axis, and the white dots far to its right.', means: `Hubble’s distances stopped at ${HUBBLE_1929.maxDistanceMpc} Mpc; Virgo is at ${PART1_NEAR_DISTANCE_MPC} and Coma at ${PUBLISHED_COMA.distanceMpc}.`, matters: 'a law found from a small stretch of the line was then used about fifty times farther out (Coma at 100 Mpc against Hubble’s 2), and the pattern held.' },
              { look: 'Where the teal line meets the dashed red line.', means: `This page’s rule reaches the speed of light at about ${Math.round(hubbleD).toLocaleString('en-US')} Mpc, about ${f1(hubbleDistanceBillionLightYears())} billion light-years.`, matters: 'a simple speed-times-distance rule cannot go on for ever: it is a rule for nearby galaxies, as the page says, and the real law curves away from it at great distances.' },
            ]}
          />
        </div>
        <p style={note}>
          <strong>Where the real picture comes from.</strong> <em>Measured:</em> Lemaître’s 625 and 575 km/s per Mpc (from Luminet’s translation of his 1927 paper, not the 1931 text), Hubble’s recommended 500 and his distances of {HUBBLE_1929.minDistanceMpc} to {HUBBLE_1929.maxDistanceMpc} Mpc (PNAS 1929), the Virgo distance of {PART1_NEAR_DISTANCE_MPC} Mpc (Mei and others 2007). <em>Calculated here:</em> every line, every dot and the meeting point with the speed of light. <em>Imagined:</em> nothing. We copy no picture.
        </p>
      </Section>

      <Section n={3} title="How far can the simple rule go?">
        <Label kind="page-numbers" />
        <p style={paragraph}>
          This page’s rule gives a speed for any distance you choose, so you can push it past the range where it is meant to be used. Slide the distance out. The speed grows in step, and at about {Math.round(hubbleD).toLocaleString('en-US')} Mpc, which is {HUBBLE_CONSTANT_KM_PER_S_PER_MPC} km/s per Mpc taken to the speed of light, it would reach {REAL_SPEED_OF_LIGHT_KM_PER_S.toLocaleString('en-US')} km/s. That is not a discovery about
          far galaxies; it is a sign that the simple rule has been taken past where it can be trusted. (A daily-life comparison: “a car at 60 kilometres an hour travels 60 kilometres every hour” is fine for a morning’s drive, and silly for a century.)
        </p>
        <DistanceSlider />
        <p style={note}>
          <strong>Where this comes from.</strong> <em>Calculated here:</em> every number in this section, from this page’s own rule (the Hubble constant of 70 and the speed of light). <em>Not claimed:</em> what the real law does at these distances: the page’s specification says only that it “curves away” and depends on the universe’s expansion history, which later chapters take up.
        </p>
      </Section>

      <Section n={4} title="Who found it first, and what the numbers were">
        <Label kind="measured" />
        <p style={paragraph}>
          The International Astronomical Union’s Resolution B4 of 2018 says that Lemaître, “in 1927 published (in French)” a paper in which he “derives that the expansion of the universe implies the spectra of distant galaxies are redshifted by an amount proportional to their distance” and used published data “to derive the rate of expansion”; that “the limited popularity of the Journal in which Lemaître’s paper appeared and the language used made his remarkable discovery largely unperceived”;
          that Hubble in 1929 “proposed and derived the linear distance-velocity relation for galaxies”; and that in 1931 Lemaître translated his paper into English “deliberately omitting the section in which he derived the rate of expansion”. A historian’s translation of the 1927 paper prints Lemaître’s rate: <strong>625</strong> km/s per Mpc, or <strong>575</strong> “by not giving a weight to the observations”. Hubble’s two fits gave {HUBBLE_1929.kObjects.value} (24 galaxies) and {HUBBLE_1929.kGroups.value} (9 groups of galaxies), and he suggested {HUBBLE_1929.kRecommended}. Lemaître’s 625 is {f2(ratios.lemaitreOverHubble)} times Hubble’s 500.
        </p>
        <p style={paragraph}>
          The IAU’s members voted from 11,072 invited; {IAU_VOTE_2018.voted.toLocaleString('en-US')} voted ({Math.round(iauTurnoutPercent())} percent), {IAU_VOTE_2018.forPercent} percent for, {IAU_VOTE_2018.againstPercent} against and {IAU_VOTE_2018.abstainPercent} abstaining, to “recommend that from now on the expansion of the universe be referred to as the ‘Hubble-Lemaître law’”. It is a recommendation, and this chapter still says “Hubble’s Law”, the name it had when it was built.
        </p>
        <p style={note}>
          <strong>Where this comes from.</strong> <em>Measured:</em> the IAU’s press release and Resolution B4 (read as raw text from a web-archive copy and a PDF copy, since the IAU’s live page returns “not found”), Hubble’s 1929 paper (pages 168 to 170 and its typeset copy), and Luminet’s translation of Lemaître’s 1927 paper (a secondary source; we did not read the 1931 text itself). <em>Calculated here:</em> the turnout and the ratio. <em>Not claimed:</em> who “deserves” the credit beyond the IAU’s own wording.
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
            <tr><td style={cell}>Farther galaxies recede faster, in a straight-line pattern</td><td style={cell}>Hubble 1929 and a century of later work; NASA and the IAU</td><td style={cell}><strong>Established</strong></td></tr>
            <tr><td style={cell}>Lemaître’s 625 (or 575) and Hubble’s 500</td><td style={cell}>The 1927 paper (through a translation) and the 1929 paper</td><td style={cell}><strong>Published</strong>; the first through a secondary source</td></tr>
            <tr><td style={cell}>The constant today</td><td style={cell}>{f1(planck.value)} ± {f1(planck.uncertainty)} (Planck), {f2(shoes.value)} ± {f2(shoes.uncertainty)} (SH0ES), {f2(cchp.value)} ± {f1(cchp.uncertainty)} (CCHP), {f2(h0dn.value)} ± {f2(h0dn.uncertainty)} (H0DN)</td><td style={cell}><strong>Disputed</strong>: the Hubble tension (Cosmic Horizons 1)</td></tr>
            <tr><td style={cell}>The speeds and redshifts in this guide</td><td style={cell}>Calculated here from the constant 70</td><td style={cell}><strong>Arithmetic</strong>, for nearby galaxies only</td></tr>
            <tr><td style={cell}>The Milky Way–Andromeda collision</td><td style={cell}>NASA, 2025: “approximately a 50-50 chance” within 10 billion years</td><td style={cell}><strong>Open</strong>: was “destined” in 2012</td></tr>
            <tr><td style={cell}>Whether bound galaxies expand with the universe</td><td style={cell}>No plain official page read</td><td style={cell}><strong>Not settled here</strong></td></tr>
          </tbody>
        </table>
      </Section>

      <Section n={7} title="Where the sources differ, and what this guide does not tell you">
        <Label kind="debated" />
        <ul style={{ margin: 0, paddingLeft: '1.25rem', lineHeight: 1.6 }}>
          <li><strong>Lemaître’s constant.</strong> 625 km/s per Mpc, or 575 without weighting the observations, in the 1927 paper as translated; the historian’s note also mentions 670 at a different distance. These are one analysis grouped differently, not two measurements.</li>
          <li><strong>Hubble’s constant.</strong> He recommended 500, from fits of 465 ± 50 and 513 ± 60. The historian’s figure caption gives a best slope of 530 for Hubble’s diagram. Our tutor’s point 6 uses the paper’s own numbers.</li>
          <li><strong>The Andromeda collision.</strong> NASA’s 2012 release says “four billion years” and “destined”; a 2011 NASA answer says “about five billion years”; the 2025 release says “a 50-50 chance” within 10 billion years, with “a small chance of around 2%” in 4 to 5 billion. The speed of approach, about 250,000 miles an hour, is the one steady figure.</li>
          <li><strong>The constant today.</strong> This page uses 70, a round figure between Planck’s {f1(planck.value)} and SH0ES’s {f2(shoes.value)}; the nearest published values are in section 6.</li>
          <li><strong>Virgo’s distance.</strong> Hubble put it at {HUBBLE_1929.virgoDistanceMpc} Mpc, this page uses {PART1_NEAR_DISTANCE_MPC}, an astronomer’s essay about 20 (the tutor’s point 7).</li>
          <li><strong>The name.</strong> The IAU resolution “recommends” the name Hubble–Lemaître law; this chapter keeps “Hubble’s Law”, the name it was built under.</li>
          <li><strong>Not covered:</strong> why Lemaître’s data and Hubble’s differed; whether galaxies themselves expand (no plain official page read); the Hubble tension (Cosmic Horizons 1); the Big Bang (Cosmology 2); recession faster than light, which the plain pages we could read do not explain.</li>
        </ul>
      </Section>

      <div style={{ ...note, marginTop: '1.5rem', fontSize: '0.875rem', color: 'inherit' }}>
        <p style={{ margin: '0 0 0.25rem' }}>
          <strong>Going further.</strong> Five pages, each opening in a new tab. (NASA’s redshift and Hubble-constant pages, ESA/Hubble and the other pages already listed are not repeated.)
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
        <strong>Source note.</strong> Read on 15 December 2026 as raw text: the IAU press release iau1812 and announcement ann18048 (from web-archive copies, because the live pages return “not found”), IAU Resolution B4 (decoded from a PDF copy), NASA’s “Hubble Cosmological Redshift”, NASA’s 2012 and 2025 Andromeda releases, NASA’s “Imagine the Universe!” cosmology answers (the first 100,000 of 144,557 characters, through a summarising tool), Luminet’s arXiv note and its translation, and Hubble’s 1929 paper (a typeset copy, and pages 168 to 170 of the scans earlier).
        No page states how its images may be reused, so we show none. Where we could find no page we could read: the 1931 text of Lemaître’s paper (the abstract pages were blocked); a plain NASA or ESA page saying that galaxies and the Solar System do not expand; the JPL “Math of the expanding universe” page (blocked); a plain NASA or ESA page explaining km/s per Mpc. As of December 2026.
      </p>
    </div>
  )
}
