import type { ReactNode } from 'react'
import {
  CURVATURE_SOURCE_GUIDE_FACTS,
  clockHeightCheck,
  distanceFalloff,
  weighEarthFromMoonOrbit,
  MOON_SEMIMAJOR_AXIS_KM,
  MOON_REVOLUTION_PERIOD_DAYS,
  MOON_TO_EARTH_MASS_RATIO,
} from '../physics/spacetimeCurvatureSourceExperiment'
import { ExternalLink } from './TidalEffectExperiment'
import { LookForList } from './WideBinariesExperiment'

// Gravity and Curved Spacetime, Experiment 5: "The what-curves-spacetime field guide" (Step 10, 13 December 2026), shown after the tutor's explanation so that it gives
// away nothing before the learner has guessed (CLAUDE.md §12). Draft wording: docs/audit/gravity-and-curved-spacetime/05-fieldguide-draft-wording.md (owner's "all defaults",
// 13 December 2026). Every number comes from the physics module (CLAUDE.md §9). All sources were read through a summarising fetch tool, and each quoted fragment was then
// re-checked against the live page; the Einstein Online article was read in full as raw text. No source states reuse terms for its images, and Einstein Online's policy says
// reprinting its texts needs a request, so no image or text is copied: only short quoted fragments, with links.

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
const share = (x: number) => (x >= 0.01 ? String(Number(x.toPrecision(3))) : x.toFixed(3))

const LINKS = [
  { href: 'https://spaceplace.nasa.gov/what-is-gravity/en/', label: 'NASA Space Place, “What Is Gravity?”', what: 'a short, plain page: more mass means more gravity, and gravity gets weaker with distance.' },
  { href: 'https://science.nasa.gov/universe/black-holes/', label: 'NASA, “Black Holes”', what: 'including the fact that a black hole of the Sun’s mass would leave the planets in their orbits.' },
  { href: 'https://www.einstein-online.info/en/spotlight/mass_and_more/', label: 'Einstein Online (Max Planck), “Mass and more”', what: 'which properties of matter act as sources of gravity: mass, every kind of energy and pressure. (We link to it and do not copy it.)' },
  { href: 'https://science.nasa.gov/solar-system/orbits-and-keplers-laws/', label: 'NASA, “Orbits and Kepler’s Laws”', what: 'how Newton’s version of Kepler’s third law gives the masses of bodies from their orbits.' },
  { href: 'https://www.nasa.gov/missions/lro/laser-beams-reflected-between-earth-and-moon-boost-science/', label: 'NASA, “Laser Beams Reflected Between Earth and Moon Boost Science”', what: 'the mirrors left by Apollo crews, how laser pulses measure the Moon’s distance, and the Moon drifting away.' },
  { href: 'https://www.nist.gov/news-events/news/2022/02/jila-atomic-clocks-measure-einsteins-general-relativity-millimeter-scale', label: 'NIST, “JILA Atomic Clocks Measure Einstein’s General Relativity at Millimeter Scale”', what: 'two clocks a millimetre apart ticking at different rates, with a diagram.' },
]

// ---- Section 2: our own diagram (calculated here) ----
function FalloffDiagram() {
  const two = distanceFalloff(2)
  const ten = distanceFalloff(10)
  const text = '#e5e7eb'
  const muted = '#9ca3af'
  const colours = { pull: '#2dd4bf', dilation: '#fbbf24', tidal: '#f472b6' }
  const x0 = 250
  const W = 400
  const bar = (y: number, value: number, axisMax: number, colour: string, label: string) => (
    <g key={`${label}-${axisMax}`}>
      <text x={16} y={y + 16} fill={text} fontSize={13}>{label}</text>
      <rect x={x0} y={y} width={Math.max(2, (value / axisMax) * W)} height={22} fill={colour} rx={2} />
      <text x={x0 + Math.max(2, (value / axisMax) * W) + 8} y={y + 16} fill={text} fontSize={13}>{share(value)}</text>
    </g>
  )
  return (
    <svg viewBox="0 0 760 400" style={{ width: '100%', maxWidth: '760px', display: 'block', background: '#0f172a', borderRadius: '8px' }} role="img"
      aria-label={`Two panels of bars showing how much of each effect is left when the distance grows. Twice as far: the plain pull ${share(two.pull)}, the time-dilation strength ${share(two.timeDilation)}, the tidal strength ${share(two.tidal)}. Ten times as far: ${share(ten.pull)}, ${share(ten.timeDilation)} and ${share(ten.tidal)}, on a different scale.`}>
      <text x={16} y={22} fill={text} fontSize={15} fontWeight="bold">How much of each effect is left as the distance grows (calculated here)</text>
      <text x={16} y={50} fill={text} fontSize={13} fontWeight="bold">Twice as far (the axis runs from 0 to 1; each effect starts at 1)</text>
      <line x1={x0} y1={58} x2={x0} y2={152} stroke={muted} strokeDasharray="3 4" />
      <line x1={x0 + W} y1={58} x2={x0 + W} y2={152} stroke={muted} strokeDasharray="3 4" />
      <text x={x0 + W} y={166} fill={muted} fontSize={11} textAnchor="middle">1 (all of it)</text>
      {bar(62, two.pull, 1, colours.pull, 'Plain pull (÷ distance²)')}
      {bar(92, two.timeDilation, 1, colours.dilation, 'Time dilation (÷ distance)')}
      {bar(122, two.tidal, 1, colours.tidal, 'Tidal strength (÷ distance³)')}
      <text x={16} y={198} fill={text} fontSize={13} fontWeight="bold">Ten times as far (a different axis: 0 to 0.1, so that the bars can be seen)</text>
      <line x1={x0} y1={206} x2={x0} y2={300} stroke={muted} strokeDasharray="3 4" />
      <line x1={x0 + W} y1={206} x2={x0 + W} y2={300} stroke={muted} strokeDasharray="3 4" />
      <text x={x0 + W} y={314} fill={muted} fontSize={11} textAnchor="middle">0.1 (full width)</text>
      {bar(210, ten.pull, 0.1, colours.pull, 'Plain pull (÷ distance²)')}
      {bar(240, ten.timeDilation, 0.1, colours.dilation, 'Time dilation (÷ distance)')}
      {bar(270, ten.tidal, 0.1, colours.tidal, 'Tidal strength (÷ distance³)')}
      <text x={16} y={346} fill={muted} fontSize={11}>The tidal bar in the lower panel is only a sliver: one thousandth of its starting value.</text>
      <text x={16} y={364} fill={muted} fontSize={11}>The two panels use different axes. Compare the bars within a panel, and read the numbers beside them.</text>
      <text x={16} y={382} fill={muted} fontSize={11}>The time-dilation bar uses this chapter’s own simple rule; the other two are the rules of NASA and NOAA.</text>
    </svg>
  )
}

function Timeline() {
  const f = CURVATURE_SOURCE_GUIDE_FACTS
  const items: { when: string; what: string; src: string }[] = [
    { when: String(f.laser.apollo11Year), what: 'Apollo 11 astronauts leave a laser reflector on the Moon.', src: 'NASA' },
    { when: String(f.laser.apollo14Year), what: 'Apollo 14 astronauts leave another.', src: 'NASA' },
    { when: '2010', what: `NIST measures the effect of height on clocks ${f.nist2010.heightCm} centimetres apart (23 September).`, src: 'NIST' },
    { when: '2020', what: 'NASA reports what lunar laser ranging has shown, including the Moon’s drift (10 August).', src: 'NASA' },
    { when: '2022', what: 'JILA measures the effect across a cloud of atoms about a millimetre tall (16 February).', src: 'NIST, Nature' },
    { when: '2026', what: `The International Laser Ranging Service reports over ${f.laser.yearsOfData} years of lunar data (30 September).`, src: 'ILRS' },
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

export function SpacetimeCurvatureSourceFieldGuide() {
  const f = CURVATURE_SOURCE_GUIDE_FACTS
  const two = distanceFalloff(2)
  const ten = distanceFalloff(10)
  const w = weighEarthFromMoonOrbit()
  const clock = clockHeightCheck()
  const round100 = (x: number) => thousands(Math.round(x / 100) * 100)
  return (
    <div style={{ marginTop: '2rem', padding: '1.25rem', border: `2px solid ${GUIDE}`, borderRadius: '10px', backgroundColor: 'rgba(124, 58, 237, 0.04)' }}>
      <h3 style={{ marginTop: 0, color: GUIDE }}>The what-curves-spacetime field guide</h3>
      <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
        You have seen that how strong gravity’s effects are depends on two things: how much mass is nearby and how far away it is. This guide shows where that rule turns up outside the page: in the Moon’s orbit, in laser
        beams sent to the Moon and in clocks a millimetre apart. It also says what else, besides mass, can make gravity, and what has not been measured. Nine short sections, with the sources beside them. Every item is marked
        as a measurement, a calculation made on this page, or something still open.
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
              <td style={cell}>“Gravity stops at some distance.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>NASA says an effect that decreases with the square of the distance “never quite disappears completely”.</td>
            </tr>
            <tr>
              <td style={cell}>“A black hole pulls harder than a star of the same mass, so it sucks everything in.”</td>
              <td style={cell}><strong>Myth, at a distance</strong></td>
              <td style={cell}>NASA says that from far enough away a black hole’s gravity is just like that of any object of the same mass. Replace the Sun with a black hole of the same mass and “the planets would stay in their orbits”.</td>
            </tr>
            <tr>
              <td style={cell}>“Only mass makes gravity.”</td>
              <td style={cell}><strong>Half right</strong></td>
              <td style={cell}>In Einstein’s theory “all kinds of energy contribute equally to an object’s gravity” (Einstein Online). Pressure does too, but its effect is “undetectably small” in the solar system.</td>
            </tr>
            <tr>
              <td style={cell}>“The Moon is moving away from the Earth.”</td>
              <td style={cell}><strong>Fact</strong></td>
              <td style={cell}>NASA’s Moon fact sheet and the International Laser Ranging Service give {f.moonRecessionCmPerYear} centimetres a year.</td>
            </tr>
            <tr>
              <td style={cell}>“Time runs at the same speed at any height.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>NIST says “time passes faster at higher elevations”, and in 2010 showed it with two clocks {f.nist2010.heightCm} centimetres apart.</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={2} title="How gravity weakens with distance">
        <Label kind="measured" />
        <p style={paragraph}>
          NASA’s Space Place says gravity “gets weaker with distance”. NASA’s Stern page gives the rule and a number: the pull falls with the <em>square</em> of the distance, so at the Moon’s distance, about{' '}
          {f.moonDistanceInEarthRadii} Earth radii, the pull is {thousands(f.moonPullWeakerByFactor)} times weaker than at the Earth’s surface. From that rule you can work out that doubling the distance leaves a quarter of the pull, and ten
          times as far leaves a hundredth. (NASA’s page does not say the “double it” version in words; this is a calculation.) NOAA says tidal force falls with the <em>cube</em> of the distance, so doubling the distance leaves an
          eighth.
        </p>
        <Label kind="page-numbers" />
        <FalloffDiagram />
        <div style={{ ...note, color: 'inherit', fontSize: '0.875rem' }}>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>How to read this diagram.</strong></p>
          <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
            <li><strong>Each bar</strong> shows how much of an effect is left after the distance has grown. Every effect starts at 1, which means “all of it”. A shorter bar means a weaker effect.</li>
            <li><strong>Teal</strong> is the plain pull of gravity, which falls with the square of the distance. <strong>Yellow</strong> is the time-dilation strength, which this chapter’s rule makes fall with the distance. <strong>Pink</strong> is the tidal strength, which falls with the cube of the distance.</li>
            <li><strong>The upper panel</strong> is for twice the distance; <strong>the lower panel</strong> is for ten times the distance and has a different axis (0 to 0.1), because otherwise two of its bars could not be seen.</li>
          </ul>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>A worked moment.</strong> Twice as far: the pull is 1 ÷ 2² = {share(two.pull)}, the time-dilation strength 1 ÷ 2 = {share(two.timeDilation)} and the tidal strength 1 ÷ 2³ = {share(two.tidal)}. Ten times as far: 1 ÷ 10² = {share(ten.pull)}, 1 ÷ 10 = {share(ten.timeDilation)} and 1 ÷ 10³ = {share(ten.tidal)}.</p>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>What to look for.</strong></p>
          <LookForList
            items={[
              { look: 'The pink tidal bar in each panel.', means: `It is the shortest: ${share(two.tidal)} when the distance doubles and ${share(ten.tidal)} when it grows ten times.`, matters: 'a body can pull hard and still make only a small tide when it is far away.' },
              { look: 'The yellow time-dilation bar in each panel.', means: `It is the longest: ${share(two.timeDilation)} and ${share(ten.timeDilation)}.`, matters: 'the effect of gravity on clocks fades more slowly with distance than the pull or the tide does.' },
              { look: 'The order of the three bars staying the same in both panels.', means: 'The farther you go, the further apart the three effects are.', matters: 'this is why the chapter’s two clocks and two balls respond differently when you change the distance.' },
            ]}
          />
        </div>
        <p style={note}>
          <strong>Where the real picture comes from.</strong> <em>Calculated here:</em> every bar, from the three rules. <em>Measured and stated:</em> NASA’s {thousands(f.moonPullWeakerByFactor)} for the Moon and NOAA’s cube rule. <em>This chapter’s rule:</em> the
          time-dilation bar (we found no official page that states it as such). <em>Imagined:</em> nothing. We copy no picture from NASA or NOAA.
        </p>
      </Section>

      <Section n={3} title="What makes gravity: mass, and what else">
        <Label kind="measured" />
        <p style={paragraph}>
          NASA says that if the Sun were suddenly replaced by a black hole of the same mass, the Earth’s orbit would be unchanged. The mass is the same, so the pull at a distance is the same. What is different is how close you can
          get: NASA says that a black hole with the Sun’s mass would have a Schwarzschild radius of {f.sunBlackHoleRadiusKm} km, compared with the Sun’s radius of nearly {thousands(f.sunRadiusKmNasa)} km.
        </p>
        <Label kind="summary" />
        <p style={paragraph}>
          Einstein’s theory adds something to Newton’s picture. In Newton’s, mass is the “charge” of gravity. In Einstein’s, <em>all kinds of energy</em> count: the heat in an object, and light trapped inside it, add a little to its gravity
          (Einstein Online). The theory has a second source too, the pressure inside matter. But Einstein Online says its effect is “undetectably small” throughout the solar system, and matters only for the most compact stars and for dark
          energy. We do not suggest it matters for ordinary orbits.
        </p>
      </Section>

      <Section n={4} title="Weighing a body from its orbit">
        <Label kind="page-numbers" />
        <p style={paragraph}>
          You cannot put the Earth on a scale. NASA says that Newton’s version of Kepler’s third law lets us find the masses of two objects if we know the distance between them and how long they take to orbit each other. Here is a check,
          using only the Moon’s orbit. The Moon is {MOON_SEMIMAJOR_AXIS_KM.toLocaleString('en-US')} km away (the semi-major axis of its orbit) and takes {MOON_REVOLUTION_PERIOD_DAYS} days to go once round (NASA’s Moon fact sheet, whose “revolution period” row
          this is). The third law gives the two bodies’ combined “GM”, a way of recording mass in units that need no extra constant: 4π² × (distance)³ ÷ (time)². That comes to about {round100(w.combinedGmFromOrbit)} km³/s². NASA’s own figure for the
          Earth is {thousands(w.earthGm)} km³/s²; add the Moon’s {(MOON_TO_EARTH_MASS_RATIO * 100).toFixed(2)} percent and it is {round100(w.earthPlusMoonGm)}. The Moon’s orbit alone gets within {Math.abs(w.differencePercent).toFixed(2)} percent of that.
        </p>
        <p style={paragraph}>
          <strong>An everyday comparison.</strong> It is like judging how hard a swing is being pulled from how fast it swings: you never touch the mass; you watch what it does. (This is our comparison, not NASA’s.)
        </p>
        <p style={note}>
          <strong>Where this comes from.</strong> <em>Calculated here</em> from NASA’s fact-sheet numbers (the Moon’s semi-major axis, revolution period and mass ratio; the Earth’s GM). The formula is Kepler’s third law in Newton’s form; NASA’s page
          states the law in words. The Moon’s own pull is why the orbit’s figure is the Earth’s plus the Moon’s. No plain NASA or ESA page with a worked example of this kind was found.
        </p>
      </Section>

      <Section n={5} title="Measuring the Moon’s distance, and its drift">
        <Label kind="measured" />
        <p style={paragraph}>
          Apollo 11 and Apollo 14 crews left mirrors on the Moon, in {f.laser.apollo11Year} and {f.laser.apollo14Year} (NASA). Scientists fire a laser at a mirror and time how long the light takes to come back, about {f.laser.roundTripSeconds} seconds on average;
          from that they work out the distance. NASA says this gives the distance to “less than a few millimeters”, and the International Laser Ranging Service says its data have run for over {f.laser.yearsOfData} years and now reach “sub-cm and even mm
          level precision”.
        </p>
        <p style={paragraph}>
          It shows that the Moon is drifting away from the Earth by {f.moonRecessionCmPerYear} centimetres a year, about the rate that fingernails grow (NASA; also NASA’s Moon fact sheet). The International Laser Ranging Service says this recession is
          “caused by tidal dissipation in the Earth-Moon system”, and NASA’s Tidal Locking page says the energy that moves the Moon away comes primarily from Earth’s oceans, which bulge out in response to the Moon’s gravity. That page rounds the rate to
          about 4 cm a year. The same page says we have only ever seen half of the Moon, and that all the large moons of the solar system are tidally locked with their planets.
        </p>
        <p style={paragraph}>
          <strong>Why this belongs here.</strong> The tidal strength falls as the cube of the distance (section 2), so how far away the Moon is decides how big the tides are.
        </p>
        <p style={note}>
          <strong>Where this comes from.</strong> <em>Measured:</em> by lunar laser ranging (NASA, the International Laser Ranging Service). We copy no picture of the reflectors or the lasers.
        </p>
      </Section>

      <Section n={6} title="Clocks a foot and a millimetre apart">
        <Label kind="measured" />
        <p style={paragraph}>
          Gravity’s effect on time has been measured at heights you can walk. In 2010 NIST put two atomic clocks {f.nist2010.heightCm} centimetres apart, and the higher clock ran slightly faster. NIST says the difference adds up to about{' '}
          {f.nist2010.billionthsOfASecondOver79Years} billionths of a second over a 79-year lifetime. In 2022 the JILA team measured the same effect across a cloud of about {thousands(f.jila2022.atoms)} atoms only about a millimetre tall, where the shift was
          about one part in 10¹⁹. The paper’s measurement uncertainty is smaller still, 7.6 parts in 10²¹. The first number is the effect; the second is how well they could measure it.
        </p>
        <Label kind="page-numbers" />
        <p style={paragraph}>
          <strong>A check.</strong> A simple rule says a clock raised by a height h runs faster by the fraction g × h ÷ c², with g = 9.80665 m/s² and c the speed of light. For h = {clock.heightMeters} m that is{' '}
          {(clock.fractionalRate * 1e17).toFixed(1)} × 10⁻¹⁷. Over {clock.lifetimeYears} years it adds up to {(clock.gainedSeconds * 1e9).toFixed(0)} billionths of a second, which is NIST’s figure. (The rule and the arithmetic are ours; NIST’s page does not print them.)
          Cosmic Horizons 9, the clock-height chapter, goes further.
        </p>
        <p style={note}>
          <strong>Where this comes from.</strong> <em>Measured:</em> NIST (Chou and others, <em>Science</em>, 24 September 2010) and JILA (Bothwell and others, <em>Nature</em> 602, 420, 2022). <em>Calculated here:</em> the check.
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
              <td style={cell}>The pull falls with the square of the distance</td>
              <td style={cell}>Newton’s law, checked against the Moon’s orbit (NASA)</td>
              <td style={cell}><strong>Settled</strong></td>
            </tr>
            <tr>
              <td style={cell}>A black hole pulls like a star of the same mass, from far away</td>
              <td style={cell}>NASA states it; it follows from the theory</td>
              <td style={cell}><strong>Stated by NASA</strong>; we found no separate test cited</td>
            </tr>
            <tr>
              <td style={cell}>Energy, as well as mass, makes gravity</td>
              <td style={cell}>Einstein’s theory (Einstein Online)</td>
              <td style={cell}><strong>The theory’s statement</strong>; the pressure effect is too small to measure in the solar system</td>
            </tr>
            <tr>
              <td style={cell}>The Moon’s distance and drift</td>
              <td style={cell}>Lunar laser ranging, over {f.laser.yearsOfData} years</td>
              <td style={cell}><strong>Measured</strong></td>
            </tr>
            <tr>
              <td style={cell}>A clock’s rate depends on its height</td>
              <td style={cell}>NIST 2010; JILA 2022</td>
              <td style={cell}><strong>Measured</strong>, down to a millimetre</td>
            </tr>
            <tr>
              <td style={cell}>This chapter’s rules: mass ÷ distance for time dilation, mass ÷ distance³ for tides</td>
              <td style={cell}>The chapter’s own simplification</td>
              <td style={cell}><strong>A simple, weak-field rule</strong>, good far from a very heavy body</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={9} title="Where the sources differ, and what this guide does not tell you">
        <Label kind="debated" />
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          <li style={{ marginBottom: '0.5rem' }}>
            <strong>The Moon’s drift.</strong> {f.moonRecessionCmPerYear} cm a year (NASA’s laser-ranging article, the International Laser Ranging Service and NASA’s Moon fact sheet) or “about 4 cm” (NASA’s Tidal Locking page, a rounding). We say about {f.moonRecessionCmPerYear}.
          </li>
          <li style={{ marginBottom: '0.5rem' }}>
            <strong>The Moon’s “distance”.</strong> NASA’s Moon fact sheet gives a 378,000 km row (a mean value at opposition) and a 0.3844 million km semi-major axis. They are not the same thing; section 4 uses the second.
          </li>
          <li style={{ marginBottom: '0.5rem' }}>
            <strong>The Earth’s mass.</strong> The Earth fact sheet prints 5.9722 and the Moon fact sheet’s comparison table 5.9724 (× 10²⁴ kg). We use the sheets’ GM figures, which agree.
          </li>
          <li>
            <strong>Not covered:</strong> the exact field equations; the Schwarzschild solution; orbits near black holes (Black Holes 3); real units in this chapter’s presets, which are abstract, as the chapter says.
          </li>
        </ul>
      </Section>

      <div style={{ ...note, marginTop: '1.5rem', fontSize: '0.875rem', color: 'inherit' }}>
        <p style={{ margin: '0 0 0.25rem' }}>
          <strong>Going further.</strong> Six pages, all opening in a new tab.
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
        <strong>Source note.</strong> Read on 12 and 13 December 2026, each through a summarising fetch tool and then re-checked sentence by sentence against the live page: NASA’s Stern page (archived, updated 2016), NASA’s “Chapter 3: Gravity &amp; Mechanics”,
        NASA Space Place, two NASA black-hole pages, NASA’s “Orbits and Kepler’s Laws”, NASA’s Moon and Earth fact sheets, NASA’s laser-ranging article, the International Laser Ranging Service’s lunar page, NASA’s Tidal Locking page, NOAA’s “What Causes Tides?”,
        NIST’s 2010 and 2022 news pages and the abstract of Bothwell and others. The Einstein Online article was read in full as raw text. Not read in full: the Science and Nature papers. No page states how its images may be reused, so we show none; Einstein
        Online’s policy says reprinting its texts needs a request, so we only link to it. Where we could find no plain official page: “double the distance, a quarter of the pull” in words; a worked mass-from-orbit example; this chapter’s time-dilation rule
        as such. As of December 2026.
      </p>
    </div>
  )
}
