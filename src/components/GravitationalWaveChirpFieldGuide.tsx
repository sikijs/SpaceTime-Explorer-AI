import type { ReactNode } from 'react'
import {
  CHIRP_GRAPH_AXES,
  CHIRP_GUIDE_FACTS,
  chirpCurve,
  chirpLogFraction,
  gw150914Check,
  gw170817Check,
  lisaArmInEarthDiameters,
  pitchAtTimeLeft,
} from '../physics/gravitationalWaveChirpExperiment'
import { ExternalLink } from './TidalEffectExperiment'
import { LookForList } from './WideBinariesExperiment'

// Gravitational Waves, Experiment 2: "The chirp field guide" (Step 10, 13 December 2026), shown after the tutor's explanation so that it gives away nothing before the learner has
// guessed (CLAUDE.md §12). Draft wording: docs/audit/gravitational-waves/02-fieldguide-draft-wording.md (owner's "all defaults", 13 December 2026). Every number comes from the physics
// module (CLAUDE.md §9). All sources were read through a summarising fetch tool, and each quoted fragment was then re-checked against the live page. No source states reuse terms for
// its images, so no image is copied. The first-order rule used here is NOT the page's own toy formula; it is used only by this guide, as a labelled calculation.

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
  { href: 'http://www.ligo.org/science-summaries/GW170817BNS/', label: 'LIGO, “GW170817: Observation of gravitational waves from a binary neutron star inspiral”', what: 'LIGO’s plain summary of the neutron-star chirp: the masses, the distance, the 12 orbits a second and the flash of light 1.7 seconds later.' },
  { href: 'https://www.esa.int/Science_Exploration/Space_Science/LISA_factsheet', label: 'ESA, “LISA factsheet”', what: 'the first gravitational-wave detector in space: its three spacecraft, its arms and its schedule (28 April 2022).' },
  { href: 'https://science.nasa.gov/mission/lisa/', label: 'NASA, “LISA”', what: 'NASA’s page on the mission it shares with ESA, and what it will find.' },
  { href: 'https://lisa.nasa.gov/', label: 'NASA, LISA site', what: 'news and announcements about LISA, including its adoption by ESA in January 2024.' },
]

// ---- Section 2: our own graph on logarithmic axes (calculated here) ----
const LEFT = 90
const RIGHT = 720
const TOP = 56
const BOTTOM = 330

function ChirpGraph() {
  const { minSeconds, maxSeconds, minHz, maxHz } = CHIRP_GRAPH_AXES
  const bh = chirpCurve(30, 35, 150)
  const ns = chirpCurve(gw170817Check().chirpMass, 24, 150)
  // Time before the merger runs from large (left) to small (right), so that time flows to the right and the pitch rises.
  const x = (seconds: number) => LEFT + (1 - chirpLogFraction(seconds, minSeconds, maxSeconds)) * (RIGHT - LEFT)
  const y = (hz: number) => BOTTOM - chirpLogFraction(hz, minHz, maxHz) * (BOTTOM - TOP)
  const text = '#e5e7eb'
  const muted = '#9ca3af'
  const line = (pts: { secondsBeforeMerger: number; pitchHz: number }[]) => pts.map((p) => `${x(p.secondsBeforeMerger).toFixed(1)},${y(p.pitchHz).toFixed(1)}`).join(' ')
  const xTicks = [1000, 100, 10, 1, 0.1, 0.01, 0.001]
  const yTicks = [10, 100, 1000]
  return (
    <svg viewBox="0 0 760 430" style={{ width: '100%', maxWidth: '760px', display: 'block', background: '#0f172a', borderRadius: '8px' }} role="img"
      aria-label="A graph on logarithmic axes of a wave's pitch in hertz against the time left before the merger in seconds, for two real events. Both rise as straight, parallel lines. The black holes of GW150914 rise from 35 to 150 hertz in a fraction of a second. The neutron stars of GW170817 rise from 24 to 150 hertz over about 100 seconds. Calculated here.">
      <text x={16} y={24} fill={text} fontSize={15} fontWeight="bold">Pitch of the wave against the time left before the merger (calculated here)</text>
      {xTicks.map((t) => (
        <g key={t}>
          <line x1={x(t)} y1={TOP} x2={x(t)} y2={BOTTOM} stroke={muted} strokeDasharray="3 4" />
          <text x={x(t)} y={BOTTOM + 24} fill={muted} fontSize={11} textAnchor="middle">{t.toLocaleString('en-US')}</text>
        </g>
      ))}
      {yTicks.map((t) => (
        <g key={t}>
          <line x1={LEFT} y1={y(t)} x2={RIGHT} y2={y(t)} stroke={muted} strokeDasharray="3 4" />
          <text x={LEFT - 8} y={y(t) + 4} fill={muted} fontSize={11} textAnchor="end">{t.toLocaleString('en-US')}</text>
        </g>
      ))}
      <polyline points={line(ns)} fill="none" stroke="#fbbf24" strokeWidth={3} />
      <polyline points={line(bh)} fill="none" stroke="#2dd4bf" strokeWidth={3} />
      <text x={100} y={y(24) - 85} fill="#fbbf24" fontSize={12} textAnchor="start">GW170817: two neutron stars</text>
      <text x={100} y={y(24) - 70} fill="#fbbf24" fontSize={11} textAnchor="start">(chirp mass about 1.19 Suns)</text>
      <text x={630} y={y(35) + 36} fill="#2dd4bf" fontSize={12} textAnchor="middle">GW150914: two black holes</text>
      <text x={630} y={y(35) + 51} fill="#2dd4bf" fontSize={11} textAnchor="middle">(chirp mass about 30 Suns)</text>
      <polygon points={`${x(100)},${y(24) - 8} ${x(100) + 7},${y(24)} ${x(100)},${y(24) + 8} ${x(100) - 7},${y(24)}`} fill="#f97316" />
      <text x={x(100) + 12} y={y(24) + 22} fill="#f97316" fontSize={11} textAnchor="start">published: about 100 s, about 24 Hz</text>
      <polygon points={`${x(0.2)},${y(35) - 8} ${x(0.2) + 7},${y(35)} ${x(0.2)},${y(35) + 8} ${x(0.2) - 7},${y(35)}`} fill="#f97316" />
      <text x={x(0.2) - 12} y={y(35) + 22} fill="#f97316" fontSize={11} textAnchor="end">published: 0.2 s, 35 Hz</text>
      <text x={(LEFT + RIGHT) / 2} y={BOTTOM + 46} fill={muted} fontSize={11} textAnchor="middle">seconds left before the merger (time runs to the right; each step is ten times less)</text>
      <text x={16} y={(TOP + BOTTOM) / 2} fill={muted} fontSize={11} textAnchor="middle" transform={`rotate(-90 16 ${(TOP + BOTTOM) / 2})`}>pitch of the wave, hertz</text>
      <text x={16} y={400} fill={muted} fontSize={11}>Both axes are logarithmic, so each curve is a straight line, and the two lines are parallel. The orange marks are published values.</text>
      <text x={16} y={418} fill={muted} fontSize={11}>The curves come from the standard first-order rule, not from this page’s own simulation, and they stop at 150 hertz.</text>
    </svg>
  )
}

function Timeline() {
  const f = CHIRP_GUIDE_FACTS
  const items: { when: string; what: string; src: string }[] = [
    { when: f.gw150914.published, what: 'GW150914, the first detection: two black holes, a chirp of a fifth of a second.', src: 'LIGO' },
    { when: '11 Feb 2016', what: 'The discovery paper is submitted, and LIGO shares the sound of the chirp.', src: 'arXiv, LIGO' },
    { when: f.lisa.selected.replace(' June', ' Jun'), what: 'ESA selects LISA as a large mission.', src: 'ESA' },
    { when: f.gw170817.published.replace(' August', ' Aug'), what: 'GW170817, the first neutron-star chirp, is detected.', src: 'LIGO' },
    { when: f.lisa.adopted.replace(' January', ' Jan'), what: 'ESA adopts LISA as a flight project.', src: 'ESA, NASA' },
    { when: f.lisa.launch, what: 'LISA’s planned launch.', src: 'ESA, NASA' },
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

export function GravitationalWaveChirpFieldGuide() {
  const f = CHIRP_GUIDE_FACTS
  const g1 = gw150914Check()
  const g2 = gw170817Check()
  const bhNearEnd = pitchAtTimeLeft(30, 0.01)
  const nsEarly = pitchAtTimeLeft(g2.chirpMass, 100)
  return (
    <div style={{ marginTop: '2rem', padding: '1.25rem', border: `2px solid ${GUIDE}`, borderRadius: '10px', backgroundColor: 'rgba(124, 58, 237, 0.04)' }}>
      <h3 style={{ marginTop: 0, color: GUIDE }}>The chirp field guide</h3>
      <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
        On the page you watched a gravitational wave rise in pitch and loudness, faster for a heavier pair. This guide shows the real rule behind that, checks it against the first two real chirps (a pair of black holes that lasted a fifth of a second, and a
        pair of neutron stars that lasted about 100 seconds), and looks ahead to LISA, a detector in space that will hear much slower chirps. Eight short sections, with the sources beside them. Every item is marked as a measurement, a calculation made on
        this page, or something still open.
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
              <td style={cell}>“Every merger chirps for the same length of time.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>LIGO says GW150914 gave “a signal just two-tenths of a second long”, and the first neutron-star merger was detectable “for over 100 seconds”.</td>
            </tr>
            <tr>
              <td style={cell}>“A heavier pair chirps for longer.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>LIGO: heavy objects, like black holes, “move through their final inspiral phase in LIGO’s sensitive band much more rapidly” than lighter ones, like neutron stars. This is what the page’s heavy and light pairs showed.</td>
            </tr>
            <tr>
              <td style={cell}>“A chirp is something you hear.”</td>
              <td style={cell}><strong>Half right</strong></td>
              <td style={cell}>LIGO turns the signal into sound, and replays it at higher frequencies “that better fit the human hearing range”. The wave itself is a ripple in space, not a sound.</td>
            </tr>
            <tr>
              <td style={cell}>“A neutron-star chirp is just a quieter black-hole chirp.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>The pitch of GW170817 rose over about 100 seconds, and LIGO says the stars were about {f.gw170817.separationKm} km apart when there were about 100 seconds left.</td>
            </tr>
            <tr>
              <td style={cell}>“Only detectors on the ground can catch a chirp.”</td>
              <td style={cell}><strong>Myth, soon</strong></td>
              <td style={cell}>ESA’s LISA will be the first gravitational-wave detector in space; its launch is planned for about 2035.</td>
            </tr>
            <tr>
              <td style={cell}>“A chirp has been heard only once.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>GW150914 (14 September 2015) was followed by the neutron-star chirp GW170817 on 17 August 2017.</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={2} title="The rule behind “heavier means a shorter chirp”, with a picture">
        <Label kind="page-numbers" />
        <p style={paragraph}>
          On the page the heavier pair’s chirp runs faster because the page’s model is a simple formula that says so. Real gravity has a rule that does the same. At the first level of approximation, the time a pair has left before it merges, when the wave’s
          pitch is f, depends on a single number called the chirp mass (the tutor’s point 6): time left = (5 ÷ 256) × (π f)<sup>−8/3</sup> × (G × chirp mass ÷ c³)<sup>−5/3</sup>. The important part is the last one: the time left goes as the chirp mass to the power −5/3, so
          a pair with a chirp mass about {g2.chirpMassRatioToGw150914.toFixed(0)} times bigger ({g1.usedChirpMass} against {g2.chirpMass.toFixed(2)}) has a time left about {Math.round(g2.timeLeftRatioAtSamePitch)} times shorter at the same pitch. The rule also fixes the shape: the pitch rises
          slowly at first and then faster and faster, right up to the merger.
        </p>
        <p style={paragraph}>
          This is the standard first-order result. We found no plain official page that states it, so it is a calculation made on this page, and sections 3 and 4 check it against LIGO’s numbers. This page’s own simulation does not use it: its formula is a labelled
          toy.
        </p>
        <ChirpGraph />
        <div style={{ ...note, color: 'inherit', fontSize: '0.875rem' }}>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>How to read this graph.</strong></p>
          <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
            <li><strong>The horizontal axis</strong> is the time left before the two objects merge, in seconds. “1” means one second before the end. Time runs from left to right, so the merger is at the right-hand edge.</li>
            <li><strong>The vertical axis</strong> is the pitch of the wave in hertz (waves per second). Higher means a higher pitch.</li>
            <li><strong>Both axes are logarithmic.</strong> Each dashed line is ten times the one before. That lets a few hundredths of a second and a hundred seconds share one picture. A curve that looks straight on these axes is a power law.</li>
            <li><strong>Teal</strong> is the black holes of GW150914. <strong>Yellow</strong> is the neutron stars of GW170817. <strong>The orange diamonds</strong> are published values: GW150914’s 35 hertz about 0.2 seconds before the end, and GW170817’s about 24 hertz about 100 seconds before it.</li>
          </ul>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>A worked moment.</strong> The rule gives the black holes a pitch of about {Math.round(bhNearEnd)} hertz 10 milliseconds before the merger. It gives the neutron stars about {Math.round(nsEarly)} hertz 100 seconds before it.</p>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>What to look for.</strong></p>
          <LookForList
            items={[
              { look: 'The two lines being parallel.', means: 'Both pairs follow the same rise in pitch. The neutron stars’ line is just shifted far to the left, to earlier times.', matters: 'a lighter pair does the same thing as a heavier pair, only much more slowly: the same shape, stretched in time.' },
              { look: 'The orange diamonds at the start of each line.', means: `The calculated lines pass through, or close to, the published values: ${g1.timeLeftFrom35HzSeconds.toFixed(2)} seconds against 0.2, and ${Math.round(g2.timeLeftSeconds)} seconds against about 100.`, matters: 'a rule worked out on paper agrees with what LIGO’s detectors saw, so we can trust it for the time scales.' },
              { look: 'The distance between the two lines.', means: `At the same pitch the neutron stars have about ${Math.round(g2.timeLeftRatioAtSamePitch)} times longer to go.`, matters: 'this is why a detector hears a black-hole chirp for a fraction of a second and a neutron-star chirp for a minute or more.' },
            ]}
          />
        </div>
        <p style={note}>
          <strong>Where the real picture comes from.</strong> <em>Measured:</em> the masses, the 0.2 seconds and the 100 seconds, by LIGO. <em>Calculated here:</em> both curves, from the first-order rule. <em>Imagined:</em> nothing. We copy no picture from LIGO.
        </p>
      </Section>

      <Section n={3} title="A check on GW150914">
        <Label kind="page-numbers" />
        <p style={paragraph}>
          LIGO says the two black holes had masses of about 36 and 29 Suns. Their chirp mass, (36 × 29)<sup>3/5</sup> ÷ (36 + 29)<sup>1/5</sup>, is about {g1.sourceFrameChirpMass.toFixed(0)} Suns in the source’s own frame, and about {g1.detectorFrameChirpMass.toFixed(0)} once the stretching of the wave on its way to us
          is allowed for (a redshift of {f.gw150914.redshift}, from the discovery paper). The tutor’s “about 30” is that detector-frame figure, and the check uses {g1.usedChirpMass}. With it the rule gives {g1.timeLeftFrom35HzSeconds.toFixed(2)} seconds from 35 hertz to the merger, close to the 0.2 seconds LIGO
          states, and between 35 and 150 hertz it counts about {g1.cyclesFrom35To150Hz.toFixed(1)} wave cycles, close to the paper’s “about 8” (the tutor’s point 7).
        </p>
        <p style={note}>
          <strong>Where this comes from.</strong> <em>Measured:</em> LIGO (the science summary and the discovery paper’s abstract). <em>Calculated here:</em> the chirp mass, the {g1.timeLeftFrom35HzSeconds.toFixed(2)} seconds and the {g1.cyclesFrom35To150Hz.toFixed(1)} cycles. This is a calculation with simplified physics, so
          a match to a few hundredths of a second or one cycle is what to expect, not an exact one.
        </p>
      </Section>

      <Section n={4} title="A check on GW170817, the neutron stars">
        <Label kind="page-numbers" />
        <p style={paragraph}>
          On {f.gw170817.published} LIGO and Virgo detected a pair of neutron stars about {f.gw170817.distanceMegaparsecs} megaparsecs, {f.gw170817.distanceMillionLightYears} million light years, away. LIGO’s summary gives masses between {f.gw170817.massesSunsLowSpin[0]} and {f.gw170817.massesSunsLowSpin[1].toFixed(2)} Suns (if the stars spin slowly), and says that about 100 seconds before the merger
          the two stars were about {f.gw170817.separationKm} km apart but orbiting about {g2.orbitsPerSecond} times a second. A wave’s pitch is twice the orbit’s, so that is about {g2.pitchHz} hertz. The chirp mass from the two masses is about {g2.chirpMass.toFixed(2)} Suns. The rule gives {Math.round(g2.timeLeftSeconds)} seconds from {g2.pitchHz} hertz: LIGO’s
          “about 100 seconds”. This chirp mass is about {g2.chirpMassRatioToGw150914.toFixed(0)} times smaller than GW150914’s, so at the same pitch the time left is about {Math.round(g2.timeLeftRatioAtSamePitch)} times longer (section 2). LIGO says that the first neutron-star merger was detectable “for over 100 seconds”,
          where GW150914 was “two-tenths of a second long”. The wave was followed {f.gw170817.gammaRayBurstSeconds} seconds later by a gamma-ray burst, which later chapters pick up.
        </p>
        <p style={note}>
          <strong>Where this comes from.</strong> <em>Measured:</em> the masses, distance, “about 12 orbits every second” and the {f.gw170817.gammaRayBurstSeconds} seconds, by LIGO. <em>Calculated here:</em> the {g2.chirpMass.toFixed(2)}, the {g2.pitchHz} hertz and the {Math.round(g2.timeLeftSeconds)} seconds. LIGO’s summary prints neither a chirp mass nor a pitch, so we give both as ours.
        </p>
      </Section>

      <Section n={5} title="Chirps from space: LISA">
        <Label kind="measured" />
        <p style={paragraph}>
          ESA says that detectors on the ground can only detect high-frequency gravitational waves, from sources such as merging stellar-mass black holes and neutron stars, and that to detect lower-frequency waves an observatory must span millions of kilometres, which can only be achieved in space. That is LISA: three
          spacecraft in a triangle with about 2.5 million km between each, trailing the Earth round the Sun, with a planned launch of {f.lisa.launch}. ESA says it was selected on {f.lisa.selected} and adopted on {f.lisa.adopted}. It is meant to study waves from compact star systems in our own galaxy and from merging supermassive black holes at the cores of galaxies,
          on timescales “from seconds to several hours”; NASA says LISA will detect “milliHertz” waves.
        </p>
        <Label kind="page-numbers" />
        <p style={paragraph}>
          2.5 million km is about {Math.round(lisaArmInEarthDiameters())} times the Earth’s diameter (2.5 million ÷ 12,742). We give no numeric frequency band and no signal length in months or years, because no page we read gives them.
        </p>
        <p style={note}>
          <strong>Where this comes from.</strong> <em>Stated:</em> ESA (“LISA factsheet”, 28 April 2022) and NASA (lisa.nasa.gov; science.nasa.gov/mission/lisa/, updated 12 November 2026). <em>Calculated here:</em> the {Math.round(lisaArmInEarthDiameters())}.
        </p>
      </Section>

      <Section n={6} title="A timeline">
        <Label kind="measured" />
        <Timeline />
        <p style={note}>Only dates that appear on a page that was read are used.</p>
      </Section>

      <Section n={7} title="How sure are we?">
        <Label kind="summary" />
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <thead>
            <tr>
              <th style={cell}>Finding</th>
              <th style={cell}>How it is known</th>
              <th style={cell}>How sure</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={cell}>GW150914 lasted a fraction of a second; GW170817 over 100 seconds</td>
              <td style={cell}>LIGO</td>
              <td style={cell}><strong>Measured</strong></td>
            </tr>
            <tr>
              <td style={cell}>Heavier pairs cross the band faster</td>
              <td style={cell}>LIGO; the first-order rule</td>
              <td style={cell}><strong>Settled in the theory</strong>; our checks agree to a few percent</td>
            </tr>
            <tr>
              <td style={cell}>The rule gives {g1.timeLeftFrom35HzSeconds.toFixed(2)} seconds and {g1.cyclesFrom35To150Hz.toFixed(1)} cycles for GW150914 and {Math.round(g2.timeLeftSeconds)} seconds for GW170817</td>
              <td style={cell}>Calculated here</td>
              <td style={cell}><strong>A calculation with simplified physics</strong>, matched to LIGO’s rounded numbers</td>
            </tr>
            <tr>
              <td style={cell}>The neutron stars’ chirp mass is about {g2.chirpMass.toFixed(2)} Suns</td>
              <td style={cell}>Calculated here from LIGO’s two masses</td>
              <td style={cell}><strong>A calculation, not a figure from the page</strong></td>
            </tr>
            <tr>
              <td style={cell}>LISA will launch about 2035</td>
              <td style={cell}>ESA, NASA</td>
              <td style={cell}><strong>Planned</strong>; one NASA page says “mid-2030s”</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={8} title="Where the sources differ, and what this guide does not tell you">
        <Label kind="debated" />
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          <li style={{ marginBottom: '0.5rem' }}>
            <strong>How high GW150914’s pitch went.</strong> LIGO’s summary says 35 hertz to “about 150 Hz over two tenths of a second”; the discovery paper’s abstract says the signal sweeps “from 35 to 250 Hz”. They describe different stretches (the tutor says so too). The curves here stop at {f.gw150914.summaryEndHz} hertz.
          </li>
          <li style={{ marginBottom: '0.5rem' }}>
            <strong>How long chirps last.</strong> LIGO’s page says chirps typically last “a fraction of a second to tens of seconds”, and also gives over 100 seconds for the neutron stars. The 100 seconds is the exception that the rule in section 2 explains.
          </li>
          <li style={{ marginBottom: '0.5rem' }}>
            <strong>The neutron stars’ masses.</strong> {f.gw170817.massesSunsLowSpin[0]} to {f.gw170817.massesSunsLowSpin[1].toFixed(2)} Suns if they spin slowly, or {f.gw170817.massesSunsAnySpin[0]} to {f.gw170817.massesSunsAnySpin[1]} allowing any spin (LIGO). The guide uses the first.
          </li>
          <li style={{ marginBottom: '0.5rem' }}>
            <strong>LISA’s launch.</strong> ESA says “~2035”, lisa.nasa.gov says 2035 and NASA’s mission page says “Mid-2030s”.
          </li>
          <li>
            <strong>Not covered:</strong> the merger itself and the ringdown after it; corrections of higher order that change the rule’s numbers a little; how chirp masses are measured from real data (the tutor’s point 6); why a heavier pair loses energy faster; LIGO’s exact frequency band (we found no page that gives it).
          </li>
        </ul>
      </Section>

      <div style={{ ...note, marginTop: '1.5rem', fontSize: '0.875rem', color: 'inherit' }}>
        <p style={{ margin: '0 0 0.25rem' }}>
          <strong>Going further.</strong> Four pages, all opening in a new tab. (LIGO’s sources page, its GW150914 summary, video and paper, and the NASA explainers are already listed above and below the tutor, so they are not repeated.)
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
        <strong>Source note.</strong> Read on 13 December 2026, each through a summarising fetch tool and then re-checked against the live page: LIGO Lab’s “Sources and Types of Gravitational Waves”, the LIGO science summaries of GW150914 and GW170817 (neither prints a date), the abstract of the GW150914 discovery
        paper (submitted 11 February 2016), LIGO’s “The Sound of Two Black Holes Colliding” (11 February 2016), ESA’s “LISA factsheet” (28 April 2022), and NASA’s two LISA pages. No page states how its images may be reused, so we show none. Where we could find no page we could read: the first-order rule for the time left (calculated here and checked);
        GW170817’s chirp mass and pitch (calculated); LIGO’s numeric frequency band; LISA’s frequency band in numbers and signal lengths; any statement that heavier pairs end at a lower pitch (not claimed). As of December 2026.
      </p>
    </div>
  )
}
