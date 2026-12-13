import type { ReactNode } from 'react'
import { moonPullAcrossEarth, tidalForceReductionFromDistance, SUN_TO_MOON_DISTANCE_RATIO, STANDARD_GRAVITY_M_PER_S2, TIDAL_GUIDE_FACTS } from '../physics/tidalEffectExperiment'
import { ExternalLink } from './TidalEffectExperiment'
import { LookForList } from './WideBinariesExperiment'

// Gravity and Curved Spacetime, Experiment 3: "The tidal effects field guide" (Step 10 pilot, 13 December 2026), shown after the tutor's explanation so that it
// gives away nothing before the learner has guessed (CLAUDE.md §12). Draft wording: docs/audit/gravity-and-curved-spacetime/03-fieldguide-draft-wording.md
// (owner's "use all defaults", 13 December 2026; the seven decisions on their defaults: NASA's far-side wording, our own diagram and no copied image, the worked example
// with a tested module function, three star-tearing events, nine sections, no blood-cell comparison, the star-tearing pages re-checked). Every number comes from the
// physics module (CLAUDE.md §9). Sources S1 to S14 are those of the draft; all were read through a summarising fetch tool, and the papers behind S11 and S12 were not
// read in full. No source states reuse terms, so no image from any of them is shown.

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
          ? 'Still debated, or a recent result'
          : 'What the sources say, in our words'
  const color = kind === 'measured' ? '#0f766e' : kind === 'page-numbers' ? '#7c3aed' : kind === 'debated' ? '#b45309' : '#0369a1'
  return <p style={{ margin: '0 0 0.75rem', fontSize: '0.75rem', fontWeight: 'bold', letterSpacing: '0.04em', textTransform: 'uppercase', color }}>{text}</p>
}

const millionths = (x: number) => (x * 1e6).toFixed(2)
const oneInMillions = (x: number) => (x / 1e6).toFixed(1)

const LINKS = {
  nasaTides: { href: 'https://science.nasa.gov/moon/tides/', label: 'NASA Science, “Tides”', what: 'NASA’s plain account of why there are two bulges and two high tides a day, with spring and neap tides and a diagram.' },
  noaaBulges: { href: 'https://oceanservice.noaa.gov/education/tutorial_tides/tides03_gravity.html', label: 'NOAA, “Gravity, Inertia, and the Two Bulges”', what: 'NOAA’s tutorial page. It explains the far-side bulge with inertia, which is a different wording from NASA’s.' },
  esaPayload: { href: 'https://www.esa.int/Applications/Observing_the_Earth/FutureEO/GOCE/Instruments', label: 'ESA, “GOCE’s Payload”', what: 'the gradiometer on the GOCE satellite: pairs of sensors 50 cm apart that measure the difference in pull between their two ends.' },
  graceGravity: { href: 'https://grace.jpl.nasa.gov/mission/gravity-101/', label: 'NASA JPL, “Gravity 101” (GRACE)', what: 'how two satellites flying one behind the other feel the pull of the ground below them differently.' },
  nasaRoaming: { href: 'https://science.nasa.gov/missions/hubble/nasas-hubble-pinpoints-roaming-massive-black-hole/', label: 'NASA Hubble, “NASA’s Hubble Pinpoints Roaming Massive Black Hole”', what: 'a star stretched and torn apart by a black hole, with a Hubble image and an artist’s picture of each stage.' },
}

// ---- Section 2: our own diagram (calculated here) ----
const SCALE_PX_PER_MILLIONTH = 5
const MAGNIFY = 20

function PullDiagram() {
  const m = moonPullAcrossEarth()
  const near = m.nearPull * 1e6 * SCALE_PX_PER_MILLIONTH
  const centre = m.centrePull * 1e6 * SCALE_PX_PER_MILLIONTH
  const far = m.farPull * 1e6 * SCALE_PX_PER_MILLIONTH
  const nearLeft = m.nearMinusCentre * 1e6 * SCALE_PX_PER_MILLIONTH * MAGNIFY
  const farRight = m.centreMinusFar * 1e6 * SCALE_PX_PER_MILLIONTH * MAGNIFY
  const xs = { near: 340, centre: 420, far: 500 }
  const text = '#e5e7eb'
  const muted = '#9ca3af'
  const teal = '#2dd4bf'
  const amber = '#fbbf24'
  const arrow = (x: number, y: number, len: number, dir: 'left' | 'right', colour: string) => {
    const x2 = dir === 'left' ? x - len : x + len
    const head = dir === 'left' ? [[x2, y], [x2 + 9, y - 5], [x2 + 9, y + 5]] : [[x2, y], [x2 - 9, y - 5], [x2 - 9, y + 5]]
    return (
      <g>
        <line x1={x} y1={y} x2={dir === 'left' ? x2 + 8 : x2 - 8} y2={y} stroke={colour} strokeWidth={3} />
        <polygon points={head.map((p) => p.join(',')).join(' ')} fill={colour} />
      </g>
    )
  }
  return (
    <svg viewBox="0 0 760 400" style={{ width: '100%', maxWidth: '760px', display: 'block', background: '#0f172a', borderRadius: '8px' }} role="img"
      aria-label="The Moon on the left and the Earth on the right. Below the Earth, three arrows show the Moon's pull at the near side, the centre and the far side, almost equal. Below them, the leftover difference after taking away the centre's pull: an arrow toward the Moon on the near side and an arrow away from the Moon on the far side, drawn 20 times larger.">
      <text x={16} y={24} fill={text} fontSize={15} fontWeight="bold">Where the Moon’s pull differs across the Earth (calculated here, not to scale)</text>
      <circle cx={80} cy={115} r={26} fill="#6b7280" />
      <text x={80} y={165} fill={text} fontSize={13} textAnchor="middle">Moon</text>
      <text x={80} y={181} fill={muted} fontSize={11} textAnchor="middle">(far away: not to scale)</text>
      <circle cx={xs.centre} cy={115} r={80} fill="#1e3a5f" stroke="#38bdf8" strokeWidth={2} />
      <text x={xs.centre} y={90} fill={text} fontSize={14} textAnchor="middle" fontWeight="bold">Earth</text>
      {(['near', 'centre', 'far'] as const).map((k) => (
        <g key={k}>
          <circle cx={xs[k]} cy={115} r={5} fill={amber} />
          <line x1={xs[k]} y1={120} x2={xs[k]} y2={k === 'near' ? 214 : k === 'centre' ? 244 : 274} stroke={muted} strokeDasharray="3 4" />
          <text x={k === 'near' ? xs[k] - 10 : k === 'far' ? xs[k] + 10 : xs[k]} y={k === 'centre' ? 140 : 119} fill={text} fontSize={12} textAnchor={k === 'near' ? 'end' : k === 'far' ? 'start' : 'middle'}>{k === 'near' ? 'near side' : k === 'centre' ? 'centre' : 'far side'}</text>
        </g>
      ))}
      <text x={16} y={206} fill={teal} fontSize={13} fontWeight="bold">Row A: the Moon’s pull at each point (true scale: 1 millionth = {SCALE_PX_PER_MILLIONTH} pixels)</text>
      {arrow(xs.near, 220, near, 'left', teal)}
      <text x={xs.near + 8} y={224} fill={text} fontSize={12}>{millionths(m.nearPull)}</text>
      {arrow(xs.centre, 250, centre, 'left', teal)}
      <text x={xs.centre + 8} y={254} fill={text} fontSize={12}>{millionths(m.centrePull)}</text>
      {arrow(xs.far, 280, far, 'left', teal)}
      <text x={xs.far + 8} y={284} fill={text} fontSize={12}>{millionths(m.farPull)}</text>
      <text x={16} y={318} fill={amber} fontSize={13} fontWeight="bold">Row B: what is left after taking away the centre’s pull (drawn {MAGNIFY} times larger than row A)</text>
      {arrow(xs.near, 338, nearLeft, 'left', amber)}
      <text x={xs.near + 8} y={342} fill={text} fontSize={12}>+{millionths(m.nearMinusCentre)} toward the Moon</text>
      {arrow(xs.far, 372, farRight, 'right', amber)}
      <text x={xs.far + 8} y={364} fill={text} fontSize={12}>{millionths(m.centreMinusFar)} away from the Moon</text>
      <text x={16} y={390} fill={muted} fontSize={11}>Numbers: millionths of a metre per second squared.</text>
    </svg>
  )
}

function Timeline() {
  const items: { when: string; what: string; src: string }[] = [
    { when: '1992', what: 'Jupiter’s tides tear Comet Shoemaker-Levy 9 apart (the tutor’s point 8).', src: 'NASA' },
    { when: '2002', what: `The twin GRACE satellites are launched, on ${TIDAL_GUIDE_FACTS.grace.launched}.`, src: 'S8' },
    { when: '2009', what: `ESA launches GOCE, with a gradiometer, on ${TIDAL_GUIDE_FACTS.goce.launched}.`, src: 'S7' },
    { when: '2013', what: `GOCE’s mission comes to an end, on ${TIDAL_GUIDE_FACTS.goce.ended}.`, src: 'S7' },
    { when: '2019', what: 'NASA’s TESS satellite watches a star torn apart by a black hole from start to finish (ASASSN-19bt).', src: 'S10' },
    { when: '2020', what: 'ESO reports a star torn apart by a black hole just over 215 million light-years away (AT2019qiz).', src: 'S11' },
    { when: '2023', what: 'NASA reports simulations in which Saturn’s rings come from two icy moons that collided.', src: 'S13' },
    { when: '2024', what: 'NASA’s Juno team reports that Io’s volcanoes seem to have separate magma chambers.', src: 'S14' },
    { when: '2025', what: 'Hubble finds a star torn apart by a black hole that is not at the centre of its galaxy (AT2024tvd).', src: 'S12' },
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

export function TidalEffectFieldGuide() {
  const m = moonPullAcrossEarth()
  const f = TIDAL_GUIDE_FACTS
  const cube = tidalForceReductionFromDistance(SUN_TO_MOON_DISTANCE_RATIO)
  return (
    <div style={{ marginTop: '2rem', padding: '1.25rem', border: `2px solid ${GUIDE}`, borderRadius: '10px', backgroundColor: 'rgba(124, 58, 237, 0.04)' }}>
      <h3 style={{ marginTop: 0, color: GUIDE }}>The tidal effects field guide</h3>
      <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
        You have seen that two balls falling toward a planet drift toward each other. Scientists call that kind of difference in pull a <em>tidal effect</em>. This guide shows where you can see it, how it is
        measured, and what it does at its most extreme: nine short sections, with the sources beside them. Open any of them in any order. Every item is marked as a measurement, a calculation made on this page, or
        something still debated.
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
              <td style={cell}>“Tides are the Moon pulling the ocean toward it.”</td>
              <td style={cell}><strong>Half right</strong></td>
              <td style={cell}>The Moon’s pull is stronger on the side of the Earth nearest it and weaker on the side farthest away (NASA). It is the difference across the Earth, not one pull, that makes the tides.</td>
            </tr>
            <tr>
              <td style={cell}>“There is one bulge of water, under the Moon.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>There are two bulges, so most shorelines have two high tides a day (NASA, NOAA).</td>
            </tr>
            <tr>
              <td style={cell}>“Only the Moon makes tides.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>The Sun makes tides too. Its tide-making force is a little less than half the Moon’s (NASA), about half (NOAA).</td>
            </tr>
            <tr>
              <td style={cell}>“Tidal forces only matter near a black hole.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>Ocean tides are the everyday case. The differences in pull are small, but real.</td>
            </tr>
            <tr>
              <td style={cell}>“Where did Saturn’s rings come from?”</td>
              <td style={cell}><strong>Still a mystery</strong></td>
              <td style={cell}>NASA’s 2023 page says the rings “could have” come from two icy moons that collided. It gives no settled answer.</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={2} title="Tides you already know">
        <Label kind="measured" />
        <p style={paragraph}>
          Twice a day, on most shorelines, the sea rises and falls. That is the tidal effect on a planet-sized scale. When the Sun, Moon and Earth line up (at the full or new Moon), the high tides are a little
          higher: these are <em>spring tides</em>. When the Moon is at a right angle to the Sun, the Sun’s bulge partly cancels the Moon’s and the tides are a little lower: <em>neap tides</em> (NOAA). The size
          depends a great deal on the shape of the coast. NOAA says the highest tides in the world are in Canada’s Bay of Fundy, and the highest in the United States are near Anchorage, Alaska, where the tidal range
          averages around {f.anchorageRangeFeet} feet.
        </p>
        <Label kind="page-numbers" />
        <PullDiagram />
        <div style={{ ...note, color: 'inherit', fontSize: '0.875rem' }}>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>How to read this diagram.</strong></p>
          <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
            <li><strong>The Moon and the Earth</strong> are drawn close together so that they fit. In real life the Moon is about 60 Earth-widths away (384,400 km), so nothing here is to scale except the arrows.</li>
            <li><strong>The three yellow dots</strong> are three places on a line from the Moon through the Earth: the side facing the Moon (near side), the centre, and the side facing away (far side).</li>
            <li><strong>Row A (teal arrows)</strong> shows how hard the Moon pulls at each place, drawn to a true scale: a longer arrow is a stronger pull. The numbers are in millionths of a metre per second squared (a way of measuring a pull).</li>
            <li><strong>Row B (yellow arrows)</strong> shows only what is left of the pull when the centre’s pull is taken away, because the whole Earth is being pulled along by that much. These are drawn {MAGNIFY} times larger than row A, or they would be too small to see. The near-side arrow points toward the Moon, the far-side arrow away from it, and the centre has none because it is the thing we took away.</li>
          </ul>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>A worked moment.</strong> The near side is pulled {millionths(m.nearPull)} and the centre {millionths(m.centrePull)}. Taking one from the other leaves {millionths(m.nearMinusCentre)}, pointing toward the Moon. On the far side the pull is {millionths(m.farPull)}, which leaves {millionths(m.centreMinusFar)} <em>less</em> than the centre’s, so the leftover points away from the Moon. Both leftovers stretch the Earth along the line to the Moon.</p>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>What to look for.</strong></p>
          <LookForList
            items={[
              { look: 'The three teal arrows in row A.', means: `They are almost the same length: ${millionths(m.nearPull)}, ${millionths(m.centrePull)} and ${millionths(m.farPull)}. The Moon pulls on the whole Earth at once, and nearly equally.`, matters: 'a difference of about 3 percent is all that is left to make a tide.' },
              { look: 'The two yellow arrows in row B, one on each side.', means: 'The leftover points toward the Moon on the near side and away from it on the far side, so the Earth is stretched along the line to the Moon.', matters: 'this is why there are two bulges of water and two high tides a day, and not one.' },
              { look: 'How short the yellow arrows are even after being drawn 20 times larger.', means: `The leftover is only about one part in ${oneInMillions(m.nearMinusCentreOneInG)} million of the Earth’s own pull on you (${STANDARD_GRAVITY_M_PER_S2} m/s²).`, matters: 'a tiny difference can still move an ocean, because it acts on the whole ocean for hours.' },
            ]}
          />
        </div>
        <p style={note}>
          <strong>Where the real picture comes from.</strong> <em>Calculated here:</em> every arrow, from the Moon’s gravitational constant (NASA’s Moon Fact Sheet), the Moon’s average distance and the Earth’s
          mean radius (NASA’s Earth Fact Sheet); the real Moon–Earth distance varies from about 357,000 to 407,000 km. <em>Measured:</em> the tides themselves, as NASA and NOAA describe them. <em>Imagined:</em> nothing.
          We do not copy NASA’s or NOAA’s diagrams, since neither page states how its images may be reused.
        </p>
      </Section>

      <Section n={3} title="How big is the difference?">
        <Label kind="page-numbers" />
        <p style={paragraph}>
          The Moon is about 384,400 km from the Earth’s centre. A point on the side facing the Moon is about 6,371 km closer. That small change of distance changes the Moon’s pull by about 3 percent: about{' '}
          {millionths(m.nearPull)} millionths of a metre per second squared on the near side, {millionths(m.centrePull)} at the centre and {millionths(m.farPull)} on the far side. The difference from the centre is about{' '}
          {millionths(m.nearMinusCentre)} on the near side and {millionths(m.centreMinusFar)} on the far side. Beside the Earth’s own pull on you ({STANDARD_GRAVITY_M_PER_S2} m/s²), that is about one part in{' '}
          {oneInMillions(m.nearMinusCentreOneInG)} million.
        </p>
        <p style={paragraph}>
          <strong>Why the Sun matters less than you would think.</strong> NOAA gives the rule that makes the difference in pull fall off fast: tidal force varies as the <strong>cube</strong> of the distance, but the
          ordinary pull only as its square. The Sun is about {SUN_TO_MOON_DISTANCE_RATIO} times farther away than the Moon, and {SUN_TO_MOON_DISTANCE_RATIO} × {SUN_TO_MOON_DISTANCE_RATIO} × {SUN_TO_MOON_DISTANCE_RATIO}{' '}
          = {cube.toLocaleString('en-US')}, about 59 million. That cuts its tide-making force a great deal, even though the Sun is about 27 million times as massive. What is left is a little less than half the Moon’s
          (NASA) or about half (NOAA).
        </p>
        <p style={paragraph}>
          <strong>An everyday comparison.</strong> Picture a long rope with a car pulling much harder on one end than on the other. The rope stretches, even though the whole rope is being pulled the same way. The Earth is the rope.
          (This is an everyday comparison, not a model of the Earth.)
        </p>
        <p style={note}>
          <strong>Where this comes from.</strong> <em>Calculated here</em> with the pull GM ÷ r² from NASA’s fact-sheet constants (the Moon’s gravitational constant is printed to three digits, so the figures are good to about
          two or three). <em>Measured:</em> the cube rule and the 390 times, as NOAA prints them.
        </p>
      </Section>

      <Section n={4} title="Measuring the difference from space">
        <Label kind="measured" />
        <p style={paragraph}>
          A real instrument does what your two balls do. ESA’s GOCE satellite carried a <em>gravity gradiometer</em>: six very sensitive sensors in three pairs, each pair measuring the <em>difference</em> in
          gravitational pull between its two ends. The arm of each pair was {f.goce.armCm} cm long (ESA). GOCE flew at about {f.goce.altitudeKm} km, was launched on {f.goce.launched}, and its mission came to an end on{' '}
          {f.goce.ended} (ESA’s Facts and figures page). ESA says its gradiometer was {f.goce.sensitivityFactor} times more sensitive than any sensor of the same type flown in space before. It was used to map the geoid, the shape the
          ocean surface would take if only gravity acted on it, to {f.goce.geoidCm[0]} to {f.goce.geoidCm[1]} centimetres vertically, with a resolution of {f.goce.geoidResolutionKm} km along the ground (ESA).
        </p>
        <p style={paragraph}>
          NASA’s twin GRACE satellites feel the pull another way. They fly about {f.grace.separationKm} km apart, one behind the other, and measure the distance between themselves to within {f.grace.separationPrecisionMicrons}{' '}
          micron (a millionth of a metre). That distance changes as the leading satellite passes over a heavier or lighter part of the Earth (NASA JPL).
        </p>
        <p style={note}>
          <strong>Where the real picture comes from.</strong> <em>Measured</em> by ESA’s GOCE and NASA’s GRACE. We show no picture of either, because neither page states how its images may be reused; the links go to the
          pages that have them.
        </p>
      </Section>

      <Section n={5} title="When tides tear things apart">
        <Label kind="measured" />
        <p style={paragraph}>
          Tidal force grows as the cube of the distance shrinks, so it becomes huge very close to a heavy object. There is a distance called the <strong>Roche limit</strong>, inside which a planet’s pull is strong enough
          to break up a large body of rock or ice (NASA). Saturn’s rings lie inside it. In 1992 Jupiter’s tides tore Comet Shoemaker-Levy 9 apart (the tutor’s point 8).
        </p>
        <p style={paragraph}>
          The most extreme cases are stars. NASA describes it like this: the side of the star nearest the black hole is pulled harder than the far side, stretching the star into a long noodle of hot gas. The word for it is{' '}
          <em>spaghettification</em>. Astronomers have now seen this many times: NASA says about {f.opticalSurveyTidalDisruptionCount} such events have been recorded by optical sky surveys. Three examples:
        </p>
        <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem' }}>
          {f.starTearingEvents.map((e) => (
            <li key={e.key}>
              <strong>{e.key} ({e.year}):</strong>{' '}
              {e.key === 'ASASSN-19bt' && `NASA’s TESS satellite watched it from start to finish, in a galaxy about ${e.distanceMillionLightYears} million light-years away whose black hole weighs about 6 million Suns (S10).`}
              {e.key === 'AT2019qiz' && `ESO reported it in 2020, just over ${e.distanceMillionLightYears} million light-years away: a star about the mass of the Sun lost about half of it (S11).`}
              {e.key === 'AT2024tvd' && `Hubble found it in 2025, ${e.distanceMillionLightYears} million light-years away, around a black hole of about a million Suns that is not at the centre of its galaxy but about ${f.offsetEventDistanceLightYears.toLocaleString('en-US')} light-years from a much bigger black hole that is (S12). Of the roughly ${f.opticalSurveyTidalDisruptionCount}, it is the first of its kind.`}
            </li>
          ))}
        </ul>
        <p style={paragraph}>
          Tides also heat. Jupiter’s moon Io circles Jupiter on an oval orbit once every {f.ioOrbitHours} hours. NASA calls the result tidal flexing: friction from tidal forces that makes internal heat. In December 2024
          NASA’s Juno team reported that Io’s volcanoes seem to have their own chambers of hot magma, and that its tides fit it <em>not</em> having a shallow global ocean of magma.
        </p>
        <Label kind="debated" />
        <p style={paragraph}>Where Saturn’s rings came from is still debated (see section 8).</p>
        <p style={note}>
          <strong>Where the real picture comes from.</strong> <em>Observed:</em> the star-tearing events, by NASA, ESO and the teams in their releases. <em>Measured:</em> Io’s orbit and tides, by Juno. We show none of their
          images, because none of the pages states how its images may be reused.
        </p>
      </Section>

      <Section n={6} title="A timeline">
        <Label kind="measured" />
        <Timeline />
        <p style={note}>Only dates that appear on a page that was read are used. S numbers are the source numbers in the source note below.</p>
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
              <td style={cell}>Two ocean tides a day, from the Moon’s and the Sun’s pull</td>
              <td style={cell}>Centuries of measurement, and the same physics as this page</td>
              <td style={cell}><strong>Settled</strong></td>
            </tr>
            <tr>
              <td style={cell}>A gradiometer can measure the difference in pull</td>
              <td style={cell}>A flown instrument (GOCE)</td>
              <td style={cell}><strong>Measured</strong></td>
            </tr>
            <tr>
              <td style={cell}>A star can be torn apart by a black hole’s tides</td>
              <td style={cell}>Seen in many events</td>
              <td style={cell}><strong>Observed</strong>; the details of each event are still being worked out</td>
            </tr>
            <tr>
              <td style={cell}>Saturn’s rings came from a break-up of moons</td>
              <td style={cell}>Simulations; one of several ideas</td>
              <td style={cell}><strong>Debated</strong></td>
            </tr>
            <tr>
              <td style={cell}>Io has no shallow global magma ocean</td>
              <td style={cell}>Juno’s 2023 and 2024 flybys</td>
              <td style={cell}><strong>A recent result</strong></td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={8} title="Where the sources differ">
        <Label kind="debated" />
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          <li style={{ marginBottom: '0.5rem' }}>
            <strong>The far-side bulge.</strong> NASA says the Moon’s pull is weakest on the far side. NOAA says that on the far side the water’s inertia exceeds the Moon’s pull. This guide uses NASA’s wording, because it
            matches the idea of this chapter: a difference in pull. Both say there are two bulges.
          </li>
          <li style={{ marginBottom: '0.5rem' }}>
            <strong>Neap tides.</strong> NASA says they come at the first and last quarter Moon, NOAA at the first and third quarter. These mean the same two half-Moon phases.
          </li>
          <li>
            <strong>The origin of Saturn’s rings.</strong> Older accounts say a moon was torn up by tides. The 2023 NASA page describes a collision of two moons. Neither is settled.
          </li>
        </ul>
      </Section>

      <Section n={9} title="What this guide does not tell you">
        <p style={paragraph}>
          This guide does not explain tides with Einstein’s theory. In this experiment tides are shown as a difference in pull, with no relativity. How curved spacetime describes the same effect is the subject of the next
          experiment, Curved Spacetime.
        </p>
      </Section>

      <div style={{ ...note, marginTop: '1.5rem', fontSize: '0.875rem', color: 'inherit' }}>
        <p style={{ margin: '0 0 0.25rem' }}>
          <strong>Going further.</strong> Five pages, all opening in a new tab. They are the plainest official pages we found for each idea in the guide.
        </p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          {Object.values(LINKS).map((link) => (
            <li key={link.href}>
              <ExternalLink href={link.href}>{link.label}</ExternalLink>: {link.what}
            </li>
          ))}
        </ul>
      </div>

      <p style={{ ...note, marginTop: '1.5rem' }}>
        <strong>Source note.</strong> Read on 12 and 13 December 2026, all through a summarising fetch tool: NASA Science “Tides” (S1), three NOAA pages (S2 to S5), two ESA GOCE pages (S6, S7), NASA JPL’s GRACE pages (S8),
        NASA’s black-hole page (S9), NASA’s TESS page (S10), ESO’s release (S11), NASA’s and Chandra’s Hubble release (S12), NASA’s Saturn page (S13), NASA’s Juno page (S14), the NASA Moon and Earth fact sheets, and the abstracts
        of Holoien and others 2019 and Yao and others 2025. Not read in full: the papers behind S11 and S12. No page states how its images may be reused, so we show none. Where sources disagree: the far-side bulge, the neap-tide
        phases, GOCE’s height (250 km on one ESA page, 260 km on two others) and the origin of Saturn’s rings. As of December 2026.
      </p>
    </div>
  )
}
