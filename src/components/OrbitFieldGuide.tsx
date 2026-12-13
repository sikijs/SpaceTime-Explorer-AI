import type { ReactNode } from 'react'
import {
  DIAGRAM_ECCENTRICITIES,
  ORBIT_GUIDE_FACTS,
  earthEscapeCheck,
  ellipseShape,
  gravityAssistCartoon,
  halleyCheck,
  moonAreaRuleCheck,
} from '../physics/orbitExperiment'
import { ExternalLink } from './TidalEffectExperiment'
import { LookForList } from './WideBinariesExperiment'

// Gravity and Curved Spacetime, Experiment 6: "The orbits field guide" (Step 10, 13 December 2026), shown after the tutor's explanation so that it gives away nothing
// before the learner has guessed (CLAUDE.md §12). Draft wording: docs/audit/gravity-and-curved-spacetime/06-fieldguide-draft-wording.md (owner's "all defaults", 13 December
// 2026). Every number comes from the physics module (CLAUDE.md §9). All sources were read through a summarising fetch tool, and each quoted fragment was then re-checked
// against the live page. No source states reuse terms for its images, so no image is copied.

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
  { href: 'https://science.nasa.gov/solar-system/orbits-and-keplers-laws/', label: 'NASA, “Orbits and Kepler’s Laws”', what: 'Kepler’s three laws in words, with the dates of his books and the orbit times of Mercury, Earth and Saturn.' },
  { href: 'https://science.nasa.gov/learn/basics-of-space-flight/primer/', label: 'NASA, “Basics of Spaceflight: A Gravity Assist Primer”', what: 'the train-and-tennis-ball cartoon, and why Voyager 2 needed Jupiter.' },
  { href: 'https://science.nasa.gov/learn/basics-of-space-flight/chapter4-1/', label: 'NASA, “Chapter 4: Trajectories”', what: 'how a spacecraft moves between planets, and how a flyby speeds it up with no engine burn.' },
  { href: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/index.html', label: 'NASA, Planetary Fact Sheet', what: 'one table of every planet’s orbit: how squashed it is, its nearest and farthest distances, its speed and its escape velocity.' },
  { href: 'https://science.nasa.gov/mission/voyager/voyager-1/', label: 'NASA, “Voyager 1: The Farthest Spacecraft”', what: 'the mission’s dates, its flybys of Jupiter and Saturn, and where it is now.' },
  { href: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/cometfact.html', label: 'NASA, Comet Fact Sheet', what: 'a table of famous comets, including Halley’s, with their orbit times and shapes.' },
]

// ---- Section 2: our own diagram of three ovals (calculated here) ----
function EllipseDiagram() {
  const text = '#e5e7eb'
  const muted = '#9ca3af'
  const A = 85
  const cy = 190
  const panels = [
    { key: 'mercury', cx: 140, e: DIAGRAM_ECCENTRICITIES.mercury, colour: '#2dd4bf', title: 'Mercury', sub: 'real (NASA)', dash: undefined },
    { key: 'imagined', cx: 380, e: DIAGRAM_ECCENTRICITIES.imagined, colour: '#c084fc', title: 'An imagined oval', sub: 'imagined, not a real body', dash: '6 5' },
    { key: 'halley', cx: 612, e: DIAGRAM_ECCENTRICITIES.halley, colour: '#fbbf24', title: 'Halley’s comet', sub: 'real (NASA)', dash: undefined },
  ]
  const label = panels.map((p) => `${p.title}, eccentricity ${p.e}, the far point is ${ellipseShape(p.e).farOverNear.toFixed(1)} times the near point`).join('; ')
  return (
    <svg viewBox="0 0 760 360" style={{ width: '100%', maxWidth: '760px', display: 'block', background: '#0f172a', borderRadius: '8px' }} role="img"
      aria-label={`Three ovals drawn with the same long width, each with the Sun at one focus: ${label}.`}>
      {panels.map((p) => {
        const s = ellipseShape(p.e)
        const sunX = p.cx + s.focusOffset * A
        const otherX = p.cx - s.focusOffset * A
        return (
          <g key={p.key}>
            <text x={p.cx} y={24} fill={text} fontSize={14} fontWeight="bold" textAnchor="middle">{p.title}</text>
            <text x={p.cx} y={42} fill={muted} fontSize={11} textAnchor="middle">{p.sub}</text>
            <text x={p.cx} y={60} fill={text} fontSize={12} textAnchor="middle">eccentricity {p.e}</text>
            <ellipse cx={p.cx} cy={cy} rx={A} ry={s.semiMinor * A} fill="none" stroke={p.colour} strokeWidth={2.5} strokeDasharray={p.dash} />
            <circle cx={sunX} cy={cy} r={7} fill="#fde047" />
            <text x={sunX + 8} y={cy + 42} fill="#fde047" fontSize={11} textAnchor="end">Sun (at a focus)</text>
            <circle cx={otherX} cy={cy} r={3} fill="none" stroke={muted} />
            <text x={otherX} y={cy - 36} fill={muted} fontSize={10} textAnchor="middle">empty focus</text>
            <circle cx={p.cx + A} cy={cy} r={4} fill={p.colour} />
            <text x={p.cx + A + 6} y={cy - 8} fill={text} fontSize={10} textAnchor="start">near point</text>
            <circle cx={p.cx - A} cy={cy} r={4} fill={p.colour} />
            <text x={p.cx - A - 6} y={cy + 20} fill={text} fontSize={10} textAnchor="end">far point</text>
            <text x={p.cx} y={330} fill={text} fontSize={12} textAnchor="middle">far point = {s.farOverNear.toFixed(s.farOverNear < 10 ? 2 : 0)} × near point</text>
          </g>
        )
      })}
      <text x={380} y={350} fill={muted} fontSize={11} textAnchor="middle">All three are drawn with the same long width, so that their shapes can be compared. Calculated here from each eccentricity.</text>
    </svg>
  )
}

function Timeline() {
  const k = ORBIT_GUIDE_FACTS.kepler
  const v = ORBIT_GUIDE_FACTS.voyager1
  const items: { when: string; what: string; src: string }[] = [
    { when: String(k.born), what: 'Johannes Kepler is born (27 December).', src: 'NASA' },
    { when: String(k.firstTwoLaws), what: 'Kepler publishes “Astronomia Nova”, with his first two laws.', src: 'NASA' },
    { when: String(k.thirdLaw), what: 'He publishes “Harmonices Mundi”, with the third law.', src: 'NASA' },
    { when: String(k.died), what: 'Kepler dies (15 November).', src: 'NASA' },
    { when: 'later', what: 'Isaac Newton shows that Kepler’s laws follow from gravity. (No year is given on the pages we read.)', src: 'NASA' },
    { when: '1977', what: `Voyager 1 launches (${v.launch}).`, src: 'NASA' },
    { when: '1979', what: `Voyager 1 passes Jupiter (${v.jupiterFlyby}).`, src: 'NASA' },
    { when: '1980', what: `Voyager 1 passes Saturn (${v.saturnFlyby}).`, src: 'NASA' },
    { when: '1986', what: `Halley’s comet is at its nearest to the Sun (${ORBIT_GUIDE_FACTS.halley.lastPerihelion}).`, src: 'NASA' },
    { when: '2012', what: `Voyager 1 leaves the heliosphere, the Sun’s bubble of particles (${v.heliosphereExit}).`, src: 'NASA' },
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

export function OrbitFieldGuide() {
  const f = ORBIT_GUIDE_FACTS
  const mercury = ellipseShape(DIAGRAM_ECCENTRICITIES.mercury)
  const halley = halleyCheck()
  const moon = moonAreaRuleCheck()
  const escape = earthEscapeCheck()
  const train = gravityAssistCartoon()
  return (
    <div style={{ marginTop: '2rem', padding: '1.25rem', border: `2px solid ${GUIDE}`, borderRadius: '10px', backgroundColor: 'rgba(124, 58, 237, 0.04)' }}>
      <h3 style={{ marginTop: 0, color: GUIDE }}>The orbits field guide</h3>
      <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
        On the page you pushed an object and watched it fall in, fly away or go round. This guide shows what real orbits look like: they are not circles but slightly squashed ovals called ellipses; a planet speeds up as it nears the Sun;
        the size of an orbit decides how long it takes; and a spacecraft can borrow a planet’s motion to go faster. Nine short sections, with the sources beside them. Every item is marked as a measurement, a calculation made on this page,
        or something still open.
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
              <td style={cell}>“Planets go round the Sun in perfect circles.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>NASA says Kepler “realized that the orbits of the planets are not perfect circles”. The Earth’s is very close to one: its eccentricity (how squashed the oval is) is {f.eccentricity.earthRounded}, where 0 is a circle.</td>
            </tr>
            <tr>
              <td style={cell}>“A planet moves at the same speed all the way round.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>NASA says a planet “is moving fastest when it is at perihelion and slowest at aphelion”, that is, fastest when nearest the Sun. The Earth moves at {f.earthSpeedKmPerS.max} kilometres a second at its fastest and {f.earthSpeedKmPerS.min} at its slowest.</td>
            </tr>
            <tr>
              <td style={cell}>“Something must keep pushing a planet, or it would fall in.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>In orbit only gravity acts. NASA says a spacecraft with no engine firing “is in free-fall”, and that a craft that more than doubled its speed with gravity assists “would feel only a continuous sense of falling”.</td>
            </tr>
            <tr>
              <td style={cell}>“An orbit is a different kind of motion from falling.”</td>
              <td style={cell}><strong>Fact, as this page showed</strong></td>
              <td style={cell}>The same pull acts all the time; the push at the start decides which path you get (tutor point 1).</td>
            </tr>
            <tr>
              <td style={cell}>“Heavier planets take longer to go round.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>Kepler’s rule links the time to the <em>size</em> of the orbit, not the planet’s weight. NASA gives Mercury {f.yearsInDays.mercury} days, the Earth {f.yearsInDays.earth} and Saturn {thousands(f.yearsInDays.saturn)}.</td>
            </tr>
            <tr>
              <td style={cell}>“A spacecraft needs fuel to speed up at every planet.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>A gravity assist changes its speed with no engine burn (section 6). NASA: “the tiny spacecraft’s gain can be very great”.</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={2} title="What real orbits look like: ovals">
        <Label kind="measured" />
        <p style={paragraph}>
          Kepler published the first two of his laws in {f.kepler.firstTwoLaws} and the third in {f.kepler.thirdLaw} (NASA). The first says each planet’s orbit is an <em>ellipse</em>, an oval, with the Sun at one of its two special points, called{' '}
          <em>foci</em>. NASA measures how squashed an ellipse is with its <em>eccentricity</em>: zero is a circle, and the nearer to one, the flatter the oval. The Earth’s is {f.eccentricity.earthRounded}, which you could not tell from a circle by eye.
          Mercury’s is {f.eccentricity.mercury}, Mars’s {f.eccentricity.mars} and the Moon’s round the Earth {f.eccentricity.moon}. Halley’s comet has {f.eccentricity.halley}, an oval so long that the comet is {halley.nearPointAu} times the Earth’s distance from the
          Sun at its nearest and about {Math.round(halley.farPointAu)} times at its farthest (the far figure is calculated here, section 4).
        </p>
        <Label kind="page-numbers" />
        <EllipseDiagram />
        <div style={{ ...note, color: 'inherit', fontSize: '0.875rem' }}>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>How to read this diagram.</strong></p>
          <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
            <li><strong>Each oval</strong> is the path of one body round the Sun. They are all drawn with the same long width, so that only the shape changes. <strong>Teal</strong> is Mercury, <strong>yellow</strong> is Halley’s comet, and the <strong>dashed purple</strong> one is imagined: it is not a real body.</li>
            <li><strong>The yellow dot</strong> is the Sun. It sits at one of the oval’s two foci, not in the middle. The small empty circle marks the other focus, which has nothing in it.</li>
            <li><strong>Near point and far point</strong> are the two coloured dots where the body is closest to the Sun and farthest from it. The line of text under each oval says how many times farther the far point is than the near point.</li>
            <li><strong>Eccentricity</strong> is the number above each oval. 0 would be a circle; the nearer to 1, the flatter the oval.</li>
          </ul>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>A worked moment.</strong> NASA gives Mercury’s nearest distance as {f.mercury.perihelionMillionKm} million km and its farthest as {f.mercury.aphelionMillionKm} million km. Divide: {f.mercury.aphelionMillionKm} ÷ {f.mercury.perihelionMillionKm} = {(f.mercury.aphelionMillionKm / f.mercury.perihelionMillionKm).toFixed(2)}. The diagram’s own figure, worked out from the eccentricity alone, is (1 + {f.eccentricity.mercury}) ÷ (1 − {f.eccentricity.mercury}) = {mercury.farOverNear.toFixed(2)}. They agree.</p>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>What to look for.</strong></p>
          <LookForList
            items={[
              { look: 'How far the Sun sits from the middle of each oval.', means: 'For Mercury the Sun is a little off-centre; for Halley’s comet it is almost at the end of the oval.', matters: 'the more squashed the oval, the more the Sun is off to one side, and the more the distance changes during one trip.' },
              { look: 'The length of the Halley oval, and its “far point = 60 × near point” line.', means: `The comet is about ${Math.round(halley.farOverNear)} times farther from the Sun at its far point than at its near point.`, matters: 'a long, thin oval is the same kind of path as a nearly round one, only with a different push at the start, as in the page’s weak and in-between pushes.' },
              { look: 'The dashed purple oval.', means: 'It is imagined: a middle case, with the far point 3 times the near point. No planet is this shape.', matters: 'it shows that the shapes between nearly round and very long are all possible, but it is not a measurement.' },
            ]}
          />
        </div>
        <p style={note}>
          <strong>Where the real picture comes from.</strong> <em>Measured:</em> the eccentricities and Mercury’s distances, by NASA. <em>Calculated here:</em> the drawn ovals and the “far = … × near” figures, from each eccentricity. <em>Imagined:</em> the dashed purple oval.
          We copy no picture from NASA.
        </p>
      </Section>

      <Section n={3} title="Faster when near, slower when far">
        <Label kind="measured" />
        <p style={paragraph}>
          Kepler’s second law: an imaginary line from the Sun to the planet sweeps out equal areas in equal times. NASA says that to cover the same area when it is close to the Sun, the planet has to move more quickly.
        </p>
        <Label kind="page-numbers" />
        <p style={paragraph}>
          <strong>A check with the Moon.</strong> NASA’s Moon fact sheet gives the Moon’s nearest and farthest distances from the Earth, {moon.perigeeMillionKm} and {moon.apogeeMillionKm} million km, and its fastest and slowest speeds, {moon.maxSpeedKmPerS} and {moon.minSpeedKmPerS} kilometres
          a second. The area rule means that speed × distance stays the same, so the speeds’ ratio should equal the distances’ ratio. {moon.apogeeMillionKm} ÷ {moon.perigeeMillionKm} = {moon.distanceRatio.toFixed(3)}, and {moon.maxSpeedKmPerS} ÷ {moon.minSpeedKmPerS} = {moon.speedRatio.toFixed(3)}. They agree to
          about a tenth of a percent. (NASA worked out its fastest and slowest speeds from those same two distances, so this shows that the table is consistent, not that it is a fresh measurement. The sheet also says the real nearest and farthest distances range wider, from 357,000 km to 407,000 km.)
        </p>
        <p style={paragraph}>
          <strong>An everyday comparison.</strong> A skater spins faster when she pulls her arms in. A planet is the same kind of thing: the closer it is, the faster it goes round. (This is our comparison, not NASA’s.)
        </p>
        <p style={note}>
          <strong>Where this comes from.</strong> <em>Stated:</em> NASA, “Orbits and Kepler’s Laws”. <em>Calculated here:</em> the two ratios, from NASA’s Moon fact sheet.
        </p>
      </Section>

      <Section n={4} title="How long a year is: size decides the time">
        <Label kind="measured" />
        <p style={paragraph}>
          Kepler’s third law: the time for one trip, squared, goes with the size of the orbit, cubed (NASA). If the time is in years and the size is in AU (an AU is the Earth’s distance from the Sun), it is just <em>time² = size³</em>. Here the “size” is the
          semi-major axis, half the long width of the oval.
        </p>
        <Label kind="page-numbers" />
        <p style={paragraph}>
          <strong>A check with Halley’s comet.</strong> NASA gives its size as {halley.semiMajorAxisAu} AU. {halley.semiMajorAxisAu}³ = {thousands(halley.semiMajorAxisAu ** 3)}, and the square root of that is {halley.periodFromRuleYears.toFixed(2)} years. NASA prints {halley.nasaPeriodYears} years. They agree
          to about {Math.abs(halley.differencePercent).toFixed(1)} percent.
        </p>
        <p style={paragraph}>
          <strong>Where the far point comes from.</strong> The oval’s long width is 2 × {halley.semiMajorAxisAu} = {(2 * halley.semiMajorAxisAu).toFixed(2)} AU. Take away the near point, {halley.nearPointAu} AU, and the far point is about {halley.farPointAu.toFixed(1)} AU: about {Math.round(halley.farPointAu)} times the Earth’s
          distance, farther than Neptune’s distance of about {Math.round(halley.neptuneAu)} AU (NASA’s sheet gives 4,515.0 million km; ÷ 149.6 = {halley.neptuneAu.toFixed(1)}). NASA’s comet sheet does not print the far point or the speeds, so the far point is calculated here and we give no speeds.
        </p>
        <p style={note}>
          <strong>Where this comes from.</strong> <em>Measured:</em> the {halley.semiMajorAxisAu} AU, the {halley.nasaPeriodYears} years and the {halley.nearPointAu} AU (NASA’s Comet Fact Sheet; the last nearest approach was {f.halley.lastPerihelion}). <em>Calculated here:</em> the {halley.periodFromRuleYears.toFixed(2)} years and the {halley.farPointAu.toFixed(1)} AU.
        </p>
      </Section>

      <Section n={5} title="Escaping for real">
        <Label kind="measured" />
        <p style={paragraph}>
          The tutor showed that the push to escape is about 1.414 times the push for a circle. Here is a real number. NASA’s Earth fact sheet gives an escape velocity of {escape.escapeKmPerS} kilometres a second: launch faster than that from the Earth’s surface, ignoring the air, and you do
          not come back. ESA gives about {escape.lowOrbitKmPerS} kilometres a second for a craft in a low orbit, and {escape.escapeKmPerS} ÷ {escape.lowOrbitKmPerS} = {escape.ratio.toFixed(2)}, near the page’s 1.414. (The two speeds are for slightly different heights, so they need not match exactly.)
        </p>
        <p style={paragraph}>
          Voyager 1 launched on {f.voyager1.launch}. NASA says it became the first spacecraft to exit the heliosphere, the Sun’s bubble of particles and magnetic fields, on {f.voyager1.heliosphereExit}, and that on {f.voyager1.speedDate} it was moving at a velocity of 38,026.79 mph ({f.voyager1.speedKmPerS.toFixed(1)} km/second) relative to the Sun. That is a
          snapshot, not its speed today. NASA’s page speaks of the heliosphere; it does not say that Voyager has left the Sun’s gravity, and neither do we.
        </p>
        <p style={note}>
          <strong>Where this comes from.</strong> <em>Measured:</em> NASA’s Earth and Voyager 1 pages and ESA’s low-orbit speed (the tutor’s figure). <em>Calculated here:</em> the {escape.ratio.toFixed(2)}.
        </p>
      </Section>

      <Section n={6} title="Borrowing a planet’s motion (gravity assist)">
        <Label kind="measured" />
        <p style={paragraph}>
          NASA says Voyager 2’s launch rocket could provide only enough energy to get it to Jupiter, about {f.voyager2JupiterLimitAu} AU from the Sun and halfway out to Saturn. So the spacecraft flew past Jupiter and used it. NASA explains with a cartoon: a train moves at {train.trainMph} miles an hour, and a ball is thrown
          at it at {train.ballMph} miles an hour. The ball meets the train at {train.trainMph} + {train.ballMph} = {train.closingMph} miles an hour and rebounds from the front at nearly the same {train.closingMph}, which adds to the train’s {train.trainMph}. NASA’s words: “The result approaches a total of {train.reboundMph} MPH.”
        </p>
        <p style={paragraph}>
          In a real flyby NASA says “angular momentum is transferred from the orbiting planet to a spacecraft”, and that “The massive planet’s loss is too small to be measured, but the tiny spacecraft’s gain can be very great.” Because the spacecraft is falling the whole time, NASA says that
          if you were aboard Voyager 2 when it more than doubled its speed, “you would feel only a continuous sense of falling”: speeding up by gravity feels like nothing at all.
        </p>
        <p style={note}>
          <strong>Where this comes from.</strong> <em>Stated:</em> NASA, “A Gravity Assist Primer” and “Chapter 4: Trajectories”. We give no figure for Voyager’s speed gain at Jupiter, because no page we read states one.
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
              <td style={cell}>Planets move in ellipses and sweep equal areas in equal times</td>
              <td style={cell}>Kepler’s laws, from observation; Newton explained why they hold (NASA)</td>
              <td style={cell}><strong>Settled</strong></td>
            </tr>
            <tr>
              <td style={cell}>Time² goes with size³</td>
              <td style={cell}>Kepler’s third law; checked here against Halley’s comet</td>
              <td style={cell}><strong>Settled; our check agrees to about 0.2 percent</strong></td>
            </tr>
            <tr>
              <td style={cell}>An orbit is falling plus sideways speed</td>
              <td style={cell}>Newton’s cannonball, as on the page; NASA’s “free-fall”</td>
              <td style={cell}><strong>Settled, in this page’s first-order gravity</strong></td>
            </tr>
            <tr>
              <td style={cell}>The Earth’s escape velocity, {escape.escapeKmPerS} km/s</td>
              <td style={cell}>NASA’s fact sheet</td>
              <td style={cell}><strong>Worked out by NASA</strong> from the Earth’s measured mass and size</td>
            </tr>
            <tr>
              <td style={cell}>Voyager 1’s speed, {f.voyager1.speedKmPerS.toFixed(1)} km/s relative to the Sun on {f.voyager1.speedDate}</td>
              <td style={cell}>NASA’s tracking</td>
              <td style={cell}><strong>Measured; a dated snapshot</strong></td>
            </tr>
            <tr>
              <td style={cell}>Exact orbits near a very strong source</td>
              <td style={cell}>The exact theory of general relativity</td>
              <td style={cell}><strong>Not covered here</strong>: this page uses first-order gravity</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={9} title="Where the sources differ, and what this guide does not tell you">
        <Label kind="debated" />
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          <li style={{ marginBottom: '0.5rem' }}>
            <strong>Rounding.</strong> NASA’s planet comparison table rounds the Earth’s eccentricity to {f.eccentricity.earthRounded} and its escape velocity to 11.2; the Earth’s own sheet prints {f.eccentricity.earth} and {escape.escapeKmPerS}. We use the longer figures where we can and say which.
          </li>
          <li style={{ marginBottom: '0.5rem' }}>
            <strong>The Moon’s distances.</strong> NASA’s Moon sheet gives mean nearest and farthest distances, but its footnote says the real ones range from 357,000 km to 407,000 km. Section 3 uses the sheet’s means and says so.
          </li>
          <li style={{ marginBottom: '0.5rem' }}>
            <strong>Not covered:</strong> the exact theory of gravity adds small extra effects to real orbits. We found no plain official page that we could read for this, so we give no number. Also not covered: more than one body at a time, and the full reason that Kepler’s laws hold (the tutor points to Newton’s rule).
            No year for Newton’s work is given, because no page we read states one.
          </li>
        </ul>
      </Section>

      <div style={{ ...note, marginTop: '1.5rem', fontSize: '0.875rem', color: 'inherit' }}>
        <p style={{ margin: '0 0 0.25rem' }}>
          <strong>Going further.</strong> Six pages, all opening in a new tab. (The five pages shown above, after the tutor, are not repeated.)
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
        <strong>Source note.</strong> Read on 13 December 2026, each through a summarising fetch tool and then re-checked against the live page: NASA’s “Orbits and Kepler’s Laws” (updated 28 October 2024), “Chapter 3: Gravity &amp; Mechanics” and “Chapter 4: Trajectories”, “A Gravity Assist Primer”,
        NASA’s Planetary Fact Sheet (13 November 2026), Earth Fact Sheet (15 November 2024), Moon Fact Sheet (11 January 2024) and Comet Fact Sheet (4 January 2016), and NASA’s “Voyager 1: The Farthest Spacecraft” (11 December 2026). No page states how its images may be reused, so we show none.
        Where we could find no page we could read: Sputnik 1 (left out); the year of Newton’s <em>Principia</em> (left out); a NASA sentence saying Voyager 1 has left the Sun’s gravity (not claimed); Mercury’s extra turn from general relativity (no number given). As of December 2026.
      </p>
    </div>
  )
}
