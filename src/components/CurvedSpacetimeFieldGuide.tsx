import type { ReactNode } from 'react'
import { CURVED_SPACETIME_GUIDE_FACTS, greatCircleExample, gravityProbeBFrameDragging, gravityProbeBNumbers } from '../physics/curvedSpacetimeExperiment'
import { ExternalLink } from './TidalEffectExperiment'
import { LookForList } from './WideBinariesExperiment'

// Gravity and Curved Spacetime, Experiment 4: "The curved spacetime field guide" (Step 10, 13 December 2026), shown after the tutor's explanation so that it gives
// away nothing before the learner has guessed (CLAUDE.md §12). Draft wording: docs/audit/gravity-and-curved-spacetime/04-fieldguide-draft-wording.md (owner's "use all
// defaults", 13 December 2026). Every number comes from the physics module (CLAUDE.md §9). Sources G1 to G12 are those of the draft; all were read through a summarising
// fetch tool and each quoted fragment was then re-checked against the live page. Claims that rested only on pages that were not re-checked are not made here. No source
// states reuse terms for its images, so none is copied.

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

const thousands = (x: number, digits = 0) => x.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits })

const LINKS = [
  { href: 'https://www.einstein-online.info/en/GeomGravity/', label: 'Einstein Online (Max Planck Institute for Gravitational Physics), “Elementary Tour part 1”', what: 'a plain account of gravity as the shape of spacetime, using a flat and a curved surface as an analogy, as this chapter does.' },
  { href: 'https://science.gsfc.nasa.gov/attic/cosmicopia.gsfc.nasa.gov/qa_sp_pr.html', label: 'NASA Cosmicopia, “Properties of the Universe” (an archived copy, last changed 2010)', what: 'the answer on “the fabric of space”, which says the rubber-sheet picture should not be taken too literally.' },
  { href: 'https://www.eso.org/public/news/eso2006/', label: 'ESO, “ESO Telescope Sees Star Dance Around Supermassive Black Hole, Proves Einstein Right”', what: 'the star S2 and its rosette-shaped orbit, with an artist’s picture of it.' },
  { href: 'https://science.nasa.gov/astrophysics/programs/physics-of-the-cosmos/general-relativity-and-the-nature-of-spacetime/', label: 'NASA, “General Relativity and the Nature of Spacetime”', what: 'where tests of the theory have been made, and where they are still missing.' },
  { href: 'https://www.nasa.gov/learning-resources/microgravity/what-is-microgravity/', label: 'NASA, “What is Microgravity?”', what: 'why astronauts float: they and the station are falling together.' },
]

// ---- Section 2: our own diagram (calculated here) ----
function GreatCircleDiagram() {
  const g = greatCircleExample()
  const cx = 380
  const cy = 190
  const R = 165
  const X = (p: { x: number }) => cx + p.x * R
  const Y = (p: { y: number }) => cy - p.y * R
  const px = (p: { x: number; y: number }) => `${X(p).toFixed(1)},${Y(p).toFixed(1)}`
  const text = '#e5e7eb'
  const muted = '#9ca3af'
  const amber = '#fbbf24'
  const teal = '#2dd4bf'
  const mid = g.greatCirclePoints[Math.floor(g.greatCirclePoints.length / 2)]
  const parMid = g.parallelPoints[Math.floor(g.parallelPoints.length / 2)]
  const rLat = (deg: number) => Math.cos((deg * Math.PI) / 180) * R
  return (
    <svg viewBox="0 0 760 470" style={{ width: '100%', maxWidth: '760px', display: 'block', background: '#0f172a', borderRadius: '8px' }} role="img"
      aria-label={`The northern half of the Earth seen from above the North Pole. Two imagined cities, A and B, at 45 degrees north and 90 degrees of longitude apart, near the bottom. An amber path follows the circle of latitude between them, ${thousands(g.parallelKm)} kilometres. A teal path, the great circle, bows toward the pole and is ${thousands(g.greatCircleKm)} kilometres.`}>
      <text x={16} y={24} fill={text} fontSize={15} fontWeight="bold">Two imagined cities, seen from above the North Pole (calculated here)</text>
      <circle cx={cx} cy={cy} r={R} fill="#13294b" stroke="#38bdf8" strokeWidth={2} />
      {[60, 45, 30].map((d) => (
        <g key={d}>
          <circle cx={cx} cy={cy} r={rLat(d)} fill="none" stroke={d === 45 ? '#64748b' : muted} strokeDasharray="3 5" />
          <text x={cx + 5} y={cy - rLat(d) + 12} fill={muted} fontSize={11}>{d}° N</text>
        </g>
      ))}
      <text x={cx + R + 10} y={cy + 4} fill={muted} fontSize={11}>equator</text>
      <text x={cx + R + 10} y={cy + 18} fill={muted} fontSize={11}>(edge of the</text>
      <text x={cx + R + 10} y={cy + 32} fill={muted} fontSize={11}>picture)</text>
      <circle cx={cx} cy={cy} r={4} fill={text} />
      <text x={cx + 8} y={cy + 4} fill={text} fontSize={12}>North Pole</text>
      <polyline points={g.parallelPoints.map(px).join(' ')} fill="none" stroke={amber} strokeWidth={3} />
      <polyline points={g.greatCirclePoints.map(px).join(' ')} fill="none" stroke={teal} strokeWidth={3} />
      <circle cx={X(g.cityA)} cy={Y(g.cityA)} r={6} fill={text} />
      <circle cx={X(g.cityB)} cy={Y(g.cityB)} r={6} fill={text} />
      <text x={X(g.cityA) - 12} y={Y(g.cityA) + 4} fill={text} fontSize={13} textAnchor="end" fontWeight="bold">City A (imagined)</text>
      <text x={X(g.cityB) + 12} y={Y(g.cityB) + 4} fill={text} fontSize={13} fontWeight="bold">City B (imagined)</text>
      <text x={cx} y={Y(mid) - 16} fill={teal} fontSize={12} textAnchor="middle">path 2 climbs to {g.maxLatitudeDegrees.toFixed(1)}° N</text>
      <text x={cx} y={Y(parMid) + 20} fill={amber} fontSize={12} textAnchor="middle">path 1 stays at {g.latitudeDegrees}° N</text>
      <line x1={16} y1={398} x2={52} y2={398} stroke={amber} strokeWidth={3} />
      <text x={60} y={402} fill={text} fontSize={13}>Path 1: follow the circle of latitude, never turning north or south: {thousands(g.parallelKm)} km</text>
      <line x1={16} y1={422} x2={52} y2={422} stroke={teal} strokeWidth={3} />
      <text x={60} y={426} fill={text} fontSize={13}>Path 2: the great circle, the straightest path on a sphere: {thousands(g.greatCircleKm)} km</text>
      <text x={16} y={452} fill={muted} fontSize={11}>The Earth’s mean radius is taken as {thousands(g.radiusKm)} km. The picture shows only the northern half, flattened as seen from above.</text>
    </svg>
  )
}

function Timeline() {
  const items: { when: string; what: string; src: string }[] = [
    { when: '2004', what: 'Gravity Probe B is launched (20 April), with four gyroscopes.', src: 'NASA' },
    { when: '2005', what: 'Its data-taking ends (14 August).', src: 'Stanford' },
    { when: '2011', what: 'Its final results are published: the geodetic effect and frame dragging (4 May).', src: 'Stanford; Physical Review Letters' },
    { when: '2020', what: 'The GRAVITY team reports that the star S2’s orbit turns each time round, as general relativity says (16 April).', src: 'ESO; arXiv' },
    { when: '2024', what: 'The same team strengthens the detection to about 10 sigma, using several stars (18 September).', src: 'arXiv' },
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

export function CurvedSpacetimeFieldGuide() {
  const g = greatCircleExample()
  const gpb = gravityProbeBNumbers()
  const fd = gravityProbeBFrameDragging()
  const f = CURVED_SPACETIME_GUIDE_FACTS
  return (
    <div style={{ marginTop: '2rem', padding: '1.25rem', border: `2px solid ${GUIDE}`, borderRadius: '10px', backgroundColor: 'rgba(124, 58, 237, 0.04)' }}>
      <h3 style={{ marginTop: 0, color: GUIDE }}>The curved spacetime field guide</h3>
      <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
        You have seen two travelers who walk as straight as they can still end up closer together on a sphere. This guide shows where that idea turns up outside the page: on the Earth, in orbit and in real
        measurements. It also says where it stops being an exact description. Nine short sections, with the sources beside them. Every item is marked as a measurement, a calculation made on this page, or something
        still open.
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
              <td style={cell}>“Gravity is a force that bends the path of things.”</td>
              <td style={cell}><strong>Depends on the picture</strong></td>
              <td style={cell}>Einstein Online says that in general relativity gravity is “not an ordinary force, but rather a property of spacetime geometry”. In that picture, things that are only falling follow the straightest paths there are.</td>
            </tr>
            <tr>
              <td style={cell}>“Space is bent like a stretched rubber sheet.”</td>
              <td style={cell}><strong>Only an analogy</strong></td>
              <td style={cell}>NASA says the picture “should not be taken too literally”. It is a two-dimensional view, and the sheet’s “tension” is not part of the idea.</td>
            </tr>
            <tr>
              <td style={cell}>“Only space is curved.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>The theory curves <em>spacetime</em>: ESA says it “is not ‘flat’ but is curved by the presence of massive bodies”.</td>
            </tr>
            <tr>
              <td style={cell}>“Astronauts float because there is no gravity up there.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>NASA says they float because “they’re all falling together: the apple, the astronaut and the station”.</td>
            </tr>
            <tr>
              <td style={cell}>“Einstein’s theory has been tested everywhere.”</td>
              <td style={cell}><strong>Still being tested</strong></td>
              <td style={cell}>NASA says most tests have been in weak gravity, and that the best tests would be near black holes.</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={2} title="Straight paths on a curved surface">
        <Label kind="measured" />
        <p style={paragraph}>
          The two travelers on the sphere are following <em>great circles</em>. USGS says: “The shortest path between two points on the surface of a sphere lies along a great circle.” NASA says all lines of longitude are
          great circles. Every great circle on the Earth is as long as the equator, about {thousands(f.greatCircleCircumferenceKm)} km round (NASA). Here is an example with numbers.
        </p>
        <Label kind="page-numbers" />
        <p style={paragraph}>
          Imagine two cities, A and B, both at latitude {g.latitudeDegrees} degrees north, a quarter of the way round the world from each other ({g.longitudeSeparationDegrees} degrees of longitude apart). They are{' '}
          <strong>imagined</strong>: they are not real places. One way to go from A to B is to follow the {g.latitudeDegrees}th parallel, the circle of latitude, a path that never turns north or south. That is{' '}
          {thousands(g.parallelKm)} km, on an Earth of mean radius {thousands(g.radiusKm)} km. The <em>straightest</em> path is the great circle through A and B: {thousands(g.greatCircleKm)} km, which is{' '}
          {thousands(g.savingKm)} km or {g.savingPercent.toFixed(1)} percent shorter. It bows toward the pole and climbs to {g.maxLatitudeDegrees.toFixed(1)} degrees north, farther north than either city. On a flat map it looks
          curved. On the globe it is as straight as a path on a sphere can be.
        </p>
        <GreatCircleDiagram />
        <div style={{ ...note, color: 'inherit', fontSize: '0.875rem' }}>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>How to read this diagram.</strong></p>
          <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
            <li><strong>The picture</strong> looks down on the Earth from above the North Pole. The pole is the white dot in the middle. The big circle is the equator, the edge of the half we show. The dashed circles are lines of latitude (30, 45 and 60 degrees north).</li>
            <li><strong>City A and City B</strong> are two imagined cities on the 45-degree line, a quarter of the way round the world apart.</li>
            <li><strong>The amber path</strong> follows the 45-degree line from A to B. It never turns north or south, and it is the longer of the two.</li>
            <li><strong>The teal path</strong> is the great circle through A and B. It is shorter. It bows toward the pole, the middle of the picture, and its highest point is marked.</li>
          </ul>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>A worked moment.</strong> Along the amber path, 90 degrees is a quarter of the way round a circle of latitude, and a circle at 45 degrees north is only about 71 percent as long as the equator (the cosine of 45 degrees). So the path is {thousands(g.parallelKm)} km. For the teal path, the two cities are 60 degrees apart as seen from the Earth’s centre (worked out from their positions), which is one sixth of the way round a great circle: one sixth of 2π × {thousands(g.radiusKm)} km, or {thousands(g.greatCircleKm)} km.</p>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>What to look for.</strong></p>
          <LookForList
            items={[
              { look: 'The two paths between the same two cities.', means: `The amber path is ${thousands(g.parallelKm)} km and the teal path ${thousands(g.greatCircleKm)} km, about ${thousands(g.savingKm)} km shorter.`, matters: 'two ways of going “straight ahead” can be different lengths on a sphere.' },
              { look: 'Where the teal path bows.', means: `It climbs to ${g.maxLatitudeDegrees.toFixed(1)} degrees north, nearer the pole than either city.`, matters: 'on a sphere the straightest path between two places is not the one that keeps to a line of latitude.' },
              { look: 'How the teal path leaves each city.', means: 'It heads a little toward the pole, not due east or west.', matters: 'a traveler who walks straight ahead on a sphere does not keep to a line of latitude. This is the same fact the page shows: two paths that start side by side, each as straight as it can be, do not stay the same distance apart.' },
            ]}
          />
        </div>
        <p style={note}>
          <strong>Where the real picture comes from.</strong> <em>Calculated here:</em> both paths and every number, by spherical geometry on the Earth’s mean radius (NASA’s Earth Fact Sheet). <em>Imagined for the question:</em> the two
          cities. <em>Measured:</em> nothing. We found no official page with a real airline route as an example, so we do not use one. USGS’s and NASA’s great-circle pages carry pictures, but we do not copy them.
        </p>
      </Section>

      <Section n={3} title="Free fall is a straight path too">
        <Label kind="measured" />
        <p style={paragraph}>
          In general relativity, something that is only falling, with nothing pushing it, follows the straightest possible path in curved spacetime. ESA calls these paths <em>geodesics</em>:{' '}
          “the equivalent of straight lines in curved geometry”. The International Space Station is such a case. NASA says the apple, the astronaut and the station are “all falling together”, at {thousands(f.station.milesPerHour)}{' '}
          miles an hour ({thousands(f.station.kilometresPerHourNasa)} km an hour). Gravity is not missing up there: NASA says that about 250 miles up it is {f.station.gravityAt250MilesPercent} percent of its strength on the
          ground. The astronaut floats because nothing is holding the astronaut up. The equivalence principle chapter has the same idea in a sealed cabin.
        </p>
        <p style={note}>
          <strong>Where this comes from.</strong> <em>Measured:</em> the station’s speed and the astronauts floating, as NASA states them. <em>Interpretation:</em> reading free fall as a “straightest path” is ESA’s and Einstein
          Online’s, not the microgravity page’s; “nothing is holding the astronaut up” is this page’s wording.
        </p>
      </Section>

      <Section n={4} title="A star that follows a curved path">
        <Label kind="measured" />
        <p style={paragraph}>
          A star called S2 circles the black hole at the centre of our galaxy, {thousands(f.s2.distanceLightYears)} light-years from the Sun (ESO). It takes {f.s2.orbitYears} years for one orbit, and at its closest it comes within {thousands(f.s2.closestApproachBelowKm / 1e9)} billion kilometres (about {f.s2.closestApproachInEarthSunDistances} times the distance between the Sun and the Earth), moving at almost {f.s2.speedPercentOfLightAlmost} percent of the speed of light (ESO). In Newton’s gravity an orbit like this
          would close up, tracing the same oval each time. ESO says that in general relativity the orbit is “shaped like a rosette”: the closest point moves a little each time round. In 2020 the GRAVITY team reported that this
          turn is there: {f.s2Precession2020.arcminutesPerOrbit} arcminutes for each orbit. In 2024 the same team reported the detection at an “approximately 10 σ confidence level”, using several stars.
        </p>
        <p style={paragraph}>
          <strong>What “sigma” means.</strong> Sigma is a way of saying how unlikely it is that a result is a fluke. About 5 is the usual bar for a discovery in physics, and 10 is far past it. (This is our wording; the papers
          do not explain it.)
        </p>
        <p style={paragraph}>
          <strong>An everyday comparison.</strong> Walk along a great circle in section 2 and you come back to where you began: on a sphere the straightest paths close up. S2’s orbit does not close. That is the sign that the
          space it moves through is curved in a way Newton’s gravity does not describe. (This is our comparison, not ESO’s.)
        </p>
        <p style={note}>
          <strong>Where this comes from.</strong> <em>Measured:</em> by the GRAVITY collaboration, with ESO’s telescopes (the 2020 paper, arXiv:2004.07187; the 2024 paper, arXiv:2409.12261, <em>Astronomy &amp; Astrophysics</em> 692,
          A242). ESO’s artist’s picture of the orbit is not copied. The 2020 abstract states no sigma; “robustly detect” is its word.
        </p>
      </Section>

      <Section n={5} title="A second result from Gravity Probe B">
        <Label kind="measured" />
        <p style={paragraph}>
          The tutor’s point 6 gave Gravity Probe B’s first result, the geodetic effect: −{thousands(gpb.measuredMasPerYear, 1)} ± {thousands(gpb.uncertaintyMasPerYear, 1)} milliarcseconds a year, against −{thousands(gpb.predictedMasPerYear, 1)}{' '}
          predicted (Stanford). The same team measured a second, smaller effect that the theory also predicts: −{fd.measuredMasPerYear} ± {fd.uncertaintyMasPerYear} against −{fd.predictedMasPerYear} predicted (Stanford calls the
          uncertainties “statistical”). The give-or-take is about {fd.uncertaintyPercent.toFixed(0)} percent of the value, much looser than the first result’s {gpb.uncertaintyPercent.toFixed(1)} percent, so it is a weaker test. This guide says what
          was measured and not what the second effect is, because we read no plain official page that explains it.
        </p>
        <p style={note}>
          <strong>Where this comes from.</strong> <em>Measured:</em> the Gravity Probe B team (Stanford, 4 May 2011; Everitt and others, <em>Physical Review Letters</em> 106, 221101, 2011, arXiv:1105.3456). <em>Calculated here:</em> the two
          percentages, from the printed numbers. Stanford’s page prints the second value once as “37:2”, a typing slip; its table and the paper give 37.2.
        </p>
      </Section>

      <Section n={6} title="Where the theory is least tested">
        <Label kind="debated" />
        <p style={paragraph}>
          NASA says most tests of general relativity have been done in weak gravity, such as within the Solar System, and that the best tests would be near the event horizons of black holes. It adds that the most stringent tests so far
          are of binary pulsars, and that the theory is “widely expected to be incomplete” because it has no quantum part. S2 is a test near a black hole, but a distant one: at its closest it is still less than {thousands(f.s2.closestApproachBelowKm / 1e9)} billion kilometres away, about{' '}
          {f.s2.closestApproachInEarthSunDistances} times the distance between the Sun and the Earth (ESO). We did not find, and so do not report, a plain official page on tests with gravitational waves.
        </p>
      </Section>

      <Section n={7} title="A timeline">
        <Label kind="measured" />
        <Timeline />
        <p style={note}>Only dates that appear on a page that was read are used.</p>
      </Section>

      <Section n={8} title="How sure are we?">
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
              <td style={cell}>Straight paths on a sphere are great circles</td>
              <td style={cell}>Geometry (USGS, NASA)</td>
              <td style={cell}><strong>Settled</strong></td>
            </tr>
            <tr>
              <td style={cell}>Free fall is a straight path in curved spacetime</td>
              <td style={cell}>The theory, as Einstein Online and ESA state it</td>
              <td style={cell}><strong>The theory’s description</strong>, tested in the cases below</td>
            </tr>
            <tr>
              <td style={cell}>The geodetic effect</td>
              <td style={cell}>Gravity Probe B, about {gpb.uncertaintyPercent.toFixed(1)} percent</td>
              <td style={cell}><strong>Measured</strong></td>
            </tr>
            <tr>
              <td style={cell}>Frame dragging</td>
              <td style={cell}>Gravity Probe B, about {fd.uncertaintyPercent.toFixed(0)} percent</td>
              <td style={cell}><strong>Measured, but loosely</strong></td>
            </tr>
            <tr>
              <td style={cell}>S2’s orbit turns each time round</td>
              <td style={cell}>GRAVITY team, 2020 and 2024</td>
              <td style={cell}><strong>Measured</strong>, about {f.s2Detection2024Sigma} sigma in 2024</td>
            </tr>
            <tr>
              <td style={cell}>Gravity close to black holes; gravity with a quantum part</td>
              <td style={cell}>NASA: most tests are in weak gravity</td>
              <td style={cell}><strong>Open</strong></td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={9} title="Where the sources differ, and what this guide does not tell you">
        <Label kind="debated" />
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          <li style={{ marginBottom: '0.5rem' }}>
            <strong>The rubber sheet.</strong> We found one official page that states a limit of it: NASA’s archived Cosmicopia answer (written in 2003, last changed in 2010), which says it is a two-dimensional view and that its
            “tension” does not matter. We found no official page that states the other two limits, that the sheet needs gravity to pull the ball down and that it shows space and not time. So we do not state them as sourced facts.
          </li>
          <li style={{ marginBottom: '0.5rem' }}>
            <strong>S2’s significance.</strong> The 2020 paper reports a detection; the 2024 paper strengthens it to about 10 sigma. Any earlier figure for the detection is out of date.
          </li>
          <li style={{ marginBottom: '0.5rem' }}>
            <strong>ESA’s page about geodesics</strong> was last updated on 1 September 2019 and says its website is under review and not being updated.
          </li>
          <li>
            <strong>Not covered here:</strong> the field equations; light bending (Gravity 8); clocks in orbit (Gravity 9); gravitational waves (the Gravitational Waves group); Mercury’s orbit, because we found no plain official
            page that gives its number.
          </li>
        </ul>
      </Section>

      <div style={{ ...note, marginTop: '1.5rem', fontSize: '0.875rem', color: 'inherit' }}>
        <p style={{ margin: '0 0 0.25rem' }}>
          <strong>Going further.</strong> Five pages, all opening in a new tab.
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
        <strong>Source note.</strong> Read on 12 and 13 December 2026, each through a summarising fetch tool and then re-checked sentence by sentence against the live page: USGS “Great Circle”, NASA’s archived great-circle page, NASA
        “What is Microgravity?”, two Einstein Online pages, NASA Cosmicopia (archived), ESA “100 Years of General Relativity”, Stanford’s Gravity Probe B results page, the abstracts of Everitt and others 2011 and of the GRAVITY team’s
        2020 and 2024 papers, ESO’s release eso2006 and NASA’s “General Relativity and the Nature of Spacetime”. Not read in full: any of these papers. No page states how its images may be reused, so we show none. Where we could
        find no plain official page: an airline route as a great-circle example, Mercury’s orbit, the rubber sheet’s other two limits, and tests with gravitational waves. As of December 2026.
      </p>
    </div>
  )
}
