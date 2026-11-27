import type { CSSProperties, ReactNode } from 'react'
import { towerNumbers } from '../physics/gravitationalTimeDilationExperiment'

// "Going deeper: why do clocks at different heights tick at different rates?" Added 27 November 2026 to Gravity 2's tutor (Part 4),
// after the explanation. The wording is the owner's file time-at-different-heights.md; the owner chose to add the whole file
// (this goes beyond the specification's earlier "not introduced" list, which the specification now records). It is collapsed by
// default. Every number comes from the physics module (CLAUDE.md §9). The file's text diagrams are kept as text diagrams.

const p: CSSProperties = { marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' }
const h4: CSSProperties = { margin: '1.5rem 0 0.5rem', fontSize: '1.05rem', color: '#0066cc' }
const h5: CSSProperties = { margin: '1.25rem 0 0.5rem', fontSize: '0.98rem', color: '#0b3d6e' }
const pre: CSSProperties = {
  margin: '0.5rem 0 1rem',
  padding: '0.75rem 1rem',
  background: '#0b1020',
  color: '#e2e8f0',
  borderRadius: '6px',
  overflowX: 'auto',
  fontSize: '0.8125rem',
  lineHeight: 1.4,
}
const formula: CSSProperties = {
  margin: '0.5rem 0 1rem',
  padding: '0.6rem 1rem',
  background: '#fff',
  border: '1px solid #bcd3ea',
  borderRadius: '6px',
  textAlign: 'center',
  fontSize: '1rem',
  overflowX: 'auto',
}
const quote: CSSProperties = { ...p, margin: '0.5rem 0 1rem', padding: '0.5rem 1rem', borderLeft: '4px solid #0066cc', background: '#e8f1fb' }
const li: CSSProperties = { marginBottom: '0.4rem' }
const list: CSSProperties = { ...p, paddingLeft: '1.5rem' }

function P({ children }: { children: ReactNode }) {
  return <p style={p}>{children}</p>
}
function Formula({ children }: { children: ReactNode }) {
  return <div style={formula}>{children}</div>
}
function Diagram({ children, label }: { children: string; label: string }) {
  return (
    <pre style={pre} role="img" aria-label={label}>
      {children}
    </pre>
  )
}

// 9.43e-10 s -> "0.94 nanoseconds"; 9.4e-12 s -> "9.4 picoseconds"; 9.43e-9 s -> "9.4 nanoseconds"
function shortTime(seconds: number): string {
  const ps = seconds * 1e12
  if (ps < 900) return `${ps < 10 ? ps.toFixed(1) : ps.toFixed(0)} picoseconds`
  const ns = ps / 1000
  return `${ns < 5 ? ns.toFixed(2) : ns.toFixed(1)} nanoseconds`
}
function sci(n: number): ReactNode {
  const exponent = Math.floor(Math.log10(n))
  const mantissa = (n / 10 ** exponent).toFixed(2)
  return (
    <>
      {mantissa}×10<sup>{exponent}</sup>
    </>
  )
}
function sciSeconds(n: number): ReactNode {
  return <>{sci(n)} seconds</>
}

export function TimeAtDifferentHeights() {
  const t = towerNumbers()
  const gainNs = (t.gainPerDaySeconds * 1e9).toFixed(2)
  return (
    <details
      style={{ margin: '1.5rem 0 1rem', padding: '0.75rem 1rem', border: '1px solid #bcd3ea', borderRadius: '8px', background: '#f7fbff' }}
    >
      <summary style={{ cursor: 'pointer', fontWeight: 'bold', color: '#0066cc', fontSize: '1rem' }}>
        Going deeper: why do clocks at different heights tick at different rates?
      </summary>

      <div style={{ marginTop: '1rem' }}>
        <P>
          <em>A spacetime explanation, for readers who want the idea behind what you just saw. Nothing here changes your run or its numbers.</em>
        </P>

        <h4 style={h4}>The answer in one paragraph</h4>
        <P>
          Earth changes the geometry of spacetime. That geometry determines both how freely falling objects move and how much time a clock
          records along its journey. Two clocks held at different heights above Earth follow different journeys through this geometry. When
          compared, the higher clock accumulates slightly more time than the lower clock. Neither is faulty, and neither seems unusual to
          someone beside it. The familiar gravitational acceleration, <strong>g ≈ {t.g} m/s²</strong>, is a useful approximation for calculations
          near Earth&rsquo;s surface—not the underlying cause or a constant required by Einstein&rsquo;s theory.
        </P>

        <h4 style={h4}>1. First, what does it mean for a path to have a length?</h4>
        <P>
          Imagine a rectangular park, 300 metres wide and 400 metres tall. You want to go from corner A to the opposite corner B.
        </P>
        <Diagram label="A rectangular park. A is the bottom-left corner, C the bottom-right, B the top-right and D the top-left. The bottom side is 300 metres and the right side is 400 metres. A diagonal runs from A to B.">
          {`D -------------------- B
|                    / |
|                  /   |
|                /     | 400 metres
|              /       |
|            /         |
A -------------------- C
        300 metres`}
        </Diagram>
        <P>
          <strong>Route 1: follow the edges, A → C → B.</strong>
        </P>
        <P>Add the two distances:</P>
        <Formula>
          L<sub>1</sub> = 300 + 400 = {t.parkEdgesMetres} metres.
        </Formula>
        <P>
          <strong>Route 2: go straight across, A → B.</strong>
        </P>
        <P>Pythagoras gives:</P>
        <Formula>
          L<sub>2</sub> = √(300² + 400²) = √(90,000 + 160,000) = √250,000 = {Math.round(t.parkStraightMetres)} metres.
        </Formula>
        <P>
          The endpoints are the same, but the distances travelled are different. A measuring wheel rolled along each route would record its
          particular length.
        </P>
        <P>
          <strong>Important:</strong> this example does not need curved space. Even on a flat surface, different routes can have different
          lengths. It introduces the idea that a measurement can belong to a whole path, not just its endpoints.
        </P>

        <h4 style={h4}>2. A clock measures a journey through spacetime</h4>
        <P>
          An <strong>event</strong> means something happening at a particular place and time. For example: &ldquo;the clock flashes at the top of
          the tower at noon.&rdquo;
        </P>
        <P>Spacetime combines the three dimensions of space with time into one description of events.</P>
        <P>
          Your journey through spacetime is called your <strong>worldline</strong>. You have one even while sitting still: your position stays
          the same, but your clock continues to tick.
        </P>
        <P>
          A clock measures the time accumulated along its worldline. Physicists call this <strong>proper time</strong>. &ldquo;Proper&rdquo;
          simply means the time measured by the clock itself.
        </P>
        <blockquote style={quote}>
          A measuring wheel records distance along a route through space. A clock records elapsed time along a route through spacetime.
        </blockquote>
        <P>
          This is an analogy, not an identical mathematical rule. We cannot look at a longer line on a spacetime drawing and conclude that it
          represents more elapsed time.
        </P>
        <P>
          Einstein&rsquo;s important departure from everyday thinking is this: <strong>there is no universal master clock that all other clocks
          must match.</strong> Different journeys can accumulate different amounts of time.
        </P>

        <h4 style={h4}>3. What Earth changes</h4>
        <P>
          In general relativity, mass and energy affect spacetime geometry. Earth is massive, so the geometry around it differs from that of
          empty, flat spacetime.
        </P>
        <P>This geometry determines two things that we often discuss separately:</P>
        <ol style={list}>
          <li style={li}>
            <strong>Motion:</strong> the natural paths of freely falling objects.
          </li>
          <li style={li}>
            <strong>Time:</strong> how much elapsed time clocks record along their paths.
          </li>
        </ol>
        <P>These are connected aspects of one theory—not a theory of falling objects with a separate rule for clocks added afterward.</P>
        <P>Consider two clocks fixed to a tower:</P>
        <Diagram label="A tower with clock B at the top and clock A lower down, standing on the ground, with Earth below.">
          {`       B: higher clock
       [ B ]
         |
         |   tower
         |
       [ A ]
       A: lower clock
========================= ground
         Earth below`}
        </Diagram>
        <P>The clocks stay at different distances from Earth&rsquo;s centre. As time passes, each traces its own worldline.</P>
        <P>
          <strong>Earth&rsquo;s spacetime geometry makes the higher stationary clock accumulate more time than the lower stationary clock over a
          shared comparison interval.</strong>
        </P>
        <P>
          The tower must support both clocks to keep them from falling. In Einstein&rsquo;s picture, a freely falling object follows a natural
          spacetime path, called a <em>geodesic</em>. The supported clocks are prevented from doing that.
        </P>

        <h5 style={h5}>What does &ldquo;accumulate time&rdquo; actually mean?</h5>
        <P>
          Imagine each clock has a counter that adds one every time it ticks. Its accumulated time is simply the total it records between two
          events on its own journey.
        </P>
        <P>
          For our tower experiment, choose a common starting moment and a common finishing moment using the stationary coordinates around
          Earth. These are a consistent way to pair events at the two heights—not moments announced by a universal master clock.
        </P>
        <P>
          Between those paired moments, the upper clock records slightly more ticks. For a {t.heightMetres}-metre tower, after roughly one day it
          records about <strong>{shortTime(t.gainPerDaySeconds)} more elapsed time</strong> than the lower clock.
        </P>
        <P>Neither clock has skipped or invented ticks. Each correctly measures its own elapsed time.</P>
        <Diagram label="A spacetime sketch. Two vertical lines, the lower clock's worldline on the left and the higher clock's on the right, each running from an earlier comparison moment at the bottom to a later one at the top.">
          {`        Later comparison moment
             A •                  • B
               |                  |
               | lower clock's    | higher clock's
               | worldline        | worldline
               |                  |
             A •                  • B
        Earlier comparison moment

        lower height         higher height

        Up the page: later coordinate time`}
        </Diagram>
        <P>
          The two vertical lines mean the clocks stay at fixed positions in these coordinates. <strong>Equal lengths on this drawing do not
          mean equal clock readings.</strong> A spacetime diagram needs a measuring rule—the metric—to translate its lines into elapsed time.
          Earth&rsquo;s metric gives different time factors at the two heights.
        </P>
        <P>
          An analogy is a map whose scale changes with position: the same length on the page need not represent the same measured distance
          everywhere. Here it is the relationship between coordinate time and measured time that varies with position. The analogy does not
          mean clock units are arbitrarily chosen; the difference between the clocks is measurable.
        </P>

        <h5 style={h5}>What is a &ldquo;natural spacetime path&rdquo;?</h5>
        <P>
          First imagine an object drifting through deep space, with no engine firing and nothing pushing it. It continues freely. In flat
          spacetime, its worldline is a straight line.
        </P>
        <P>
          A <strong>geodesic</strong> generalizes that idea to curved spacetime: it is the path an object follows when no nongravitational force
          pushes it off free fall. For this discussion, ignore air resistance, spin effects and the object&rsquo;s own gravity.
        </P>
        <P>
          Near Earth, a dropped clock follows such a path while it falls. Its height changes, but that does not make its path
          &ldquo;unnatural.&rdquo; The changing height is how free motion looks in coordinates attached to Earth.
        </P>
        <P>
          <strong>A geodesic is not necessarily a straight line through three-dimensional space.</strong> A satellite in orbit also follows a
          spacetime geodesic, even though its spatial orbit curves around Earth.
        </P>

        <h5 style={h5}>Why is a clock on a shelf not following a geodesic?</h5>
        <P>Let go of a clock and it falls. To keep it at a fixed height, the shelf must continuously push upward on it.</P>
        <Diagram label="Two clocks side by side. On the left a clock on a shelf with an upward arrow for the shelf's push. On the right a clock just released with a downward arrow showing it begins to fall.">
          {`Clock held on shelf          Clock just released

       [clock]                    [clock]
          ↑                          ↓
    shelf pushes up           begins to fall
    =============             no shelf contact

fixed height relative        changing height relative
to Earth's surface           to Earth's surface

not a geodesic               approximately a geodesic`}
        </Diagram>
        <P>The downward arrow on the right shows the motion as seen from the tower, not a contact force acting on the falling clock.</P>
        <P>A small accelerometer makes the distinction striking:</P>
        <ul style={list}>
          <li style={li}>
            <strong>Held on the shelf:</strong> it reads about {t.g} m/s² near Earth&rsquo;s surface, because it detects the supporting push.
          </li>
          <li style={li}>
            <strong>Falling freely:</strong> it reads approximately zero, despite gaining speed relative to the ground.
          </li>
        </ul>
        <P>
          There is no contradiction. &ldquo;Acceleration relative to the ground&rdquo; and &ldquo;acceleration measured by an instrument carried
          with you&rdquo; are different ideas. General relativity calls the second <strong>proper acceleration</strong>. A freely falling clock
          has zero proper acceleration; a supported clock does not.
        </P>
        <P>
          An astronaut in orbit feels weightless for the same reason: the astronaut and spacecraft are falling freely together, not because
          Earth&rsquo;s gravity has disappeared.
        </P>

        <h5 style={h5}>Does the supporting push cause the lower clock to lose time?</h5>
        <P>
          <strong>Not directly. The tower&rsquo;s push keeps each clock on the particular worldline we want to compare. It is not a force that
          mechanically slows the clock.</strong>
        </P>
        <P>
          The two clocks occupy different stationary worldlines in Earth&rsquo;s spacetime. The metric assigns different elapsed times to those
          worldlines. Section 4 gives the mathematical rule.
        </P>
        <P>
          Changing from a shelf to a cable or a hovering platform would not change the ideal clock&rsquo;s predicted rate at the same fixed
          location. What matters here is its worldline, not the material supporting it. We assume the clock is not disturbed by vibration,
          temperature changes or other practical effects.
        </P>
        <P>
          Nor can we use &ldquo;more support means slower time&rdquo; as a general law. Accelerated motion alone does not supply a universal
          formula for clock rates. We need the geometry and the full journey.
        </P>
        <P>
          If both clocks are released, they still measure proper time, but now their heights and velocities change. The simple comparison of{' '}
          <strong>two stationary clocks</strong> no longer describes that experiment.
        </P>
        <P>
          <strong>The connection is: Earth&rsquo;s geometry defines the natural free-fall paths; the tower holds the clocks away from those paths;
          the same geometry determines how much time their held-at-height paths accumulate.</strong>
        </P>

        <h5 style={h5}>What &ldquo;curved&rdquo; does—and does not—mean</h5>
        <P>
          Spacetime curvature is not necessarily a visible bend into some extra space. It means that the rules relating distances, times and
          freely falling paths differ from those of flat spacetime.
        </P>
        <P>
          A rubber-sheet picture can suggest bending, but it does not explain clock rates. For that, we need the rule that spacetime geometry
          gives to clocks.
        </P>

        <h4 style={h4}>4. The metric: spacetime&rsquo;s measuring rule</h4>
        <P>On the flat park, Pythagoras tells us how to calculate a straight-line distance from changes in position.</P>
        <P>
          In spacetime, the corresponding measuring rule is called the <strong>metric</strong>. It tells us how coordinate changes translate into
          readings of actual clocks and rulers.
        </P>
        <P>
          You do not need the full mathematics of general relativity here. We need only the part of the metric that applies to a clock held
          stationary outside an ideal spherical, nonrotating Earth:
        </P>
        <Formula>
          <strong>
            dτ = dt × √(1 − 2GM ÷ (r c²))
          </strong>
        </Formula>
        <P>Here is the equation in words:</P>
        <blockquote style={quote}>
          <strong>Time recorded by this clock = shared coordinate-time interval × a position-dependent factor.</strong>
        </blockquote>
        <P>The symbols mean:</P>
        <ul style={list}>
          <li style={li}>
            <strong>dτ</strong>: a small interval recorded by the local clock.
          </li>
          <li style={li}>
            <strong>dt</strong>: a small interval of a shared time coordinate used to compare locations.
          </li>
          <li style={li}>
            <strong>G</strong>: the universal gravitational constant.
          </li>
          <li style={li}>
            <strong>M</strong>: Earth&rsquo;s mass.
          </li>
          <li style={li}>
            <strong>r</strong>: distance from Earth&rsquo;s centre, not height above the ground.
          </li>
          <li style={li}>
            <strong>c</strong>: the speed of light in vacuum.
          </li>
        </ul>
        <P>
          The coordinate time is bookkeeping, not a universal physical clock. In this choice of coordinates, it matches the time of a stationary
          clock extremely far from Earth, where Earth&rsquo;s influence becomes negligible.
        </P>
        <P>
          The formula comes from the <strong>Schwarzschild solution of Einstein&rsquo;s field equations</strong>. Real Earth rotates and is not
          perfectly spherical; this model deliberately leaves those refinements out.
        </P>

        <h5 style={h5}>Why the higher clock records more time</h5>
        <P>Focus on the factor:</P>
        <Formula>√(1 − 2GM ÷ (r c²)).</Formula>
        <P>As you go higher:</P>
        <ol style={list}>
          <li style={li}>
            <strong>r increases.</strong>
          </li>
          <li style={li}>
            The fraction <strong>2GM ÷ (r c²) gets smaller</strong>.
          </li>
          <li style={li}>Subtracting a smaller number from 1 gives a larger result.</li>
          <li style={li}>Its square root is therefore larger.</li>
          <li style={li}>
            The clock records <strong>more proper time</strong> for the same coordinate-time interval.
          </li>
        </ol>
        <P>
          <strong>Notice that we did not assume a constant g. The difference follows from the spacetime measuring rule.</strong>
        </P>

        <h5 style={h5}>A simple arithmetic illustration</h5>
        <P>
          Suppose two positions in an imaginary, much stronger gravitational setting had clock factors of {t.illustration.lowerFactor.toFixed(2)} and{' '}
          {t.illustration.higherFactor.toFixed(2)}. Over {t.illustration.coordinateSeconds} seconds of shared coordinate time:
        </P>
        <Formula>
          Lower clock: {t.illustration.coordinateSeconds} × {t.illustration.lowerFactor.toFixed(2)} = {t.illustration.lowerSeconds} seconds
        </Formula>
        <Formula>
          Higher clock: {t.illustration.coordinateSeconds} × {t.illustration.higherFactor.toFixed(2)} = {t.illustration.higherSeconds} seconds.
        </Formula>
        <P>
          This is only an illustration of how the factors work—not an Earth prediction. Around Earth the factors are extremely close to 1, and
          the difference between nearby clocks is tiny.
        </P>

        <h4 style={h4}>5. What would the people beside the clocks experience?</h4>
        <P>Both people experience ordinary seconds. Neither sees their own clock behaving strangely.</P>
        <P>
          A person&rsquo;s heartbeat, chemistry and local clocks all proceed according to that person&rsquo;s local elapsed time. There is no nearby
          universal clock against which they would feel &ldquo;slow.&rdquo;
        </P>
        <P>
          The difference becomes observable <strong>when clocks at different locations are compared</strong>.
        </P>
        <P>One method is to send a light pulse upward at every tick of the lower clock:</P>
        <Diagram label="A lower clock A sending light pulses upward to a higher clock B, which compares their arrivals.">
          {`       Higher clock: compares arrivals
               [ B ]
                 ↑
                 ↑ light pulses
                 ↑
               [ A ]
       Lower clock: sends pulses at each tick`}
        </Diagram>
        <P>
          The upper observer finds that pulses arrive less frequently than the ticks of their own identical clock. This is connected to{' '}
          <strong>gravitational redshift</strong>: light travelling upward has a lower frequency when measured by a stationary observer higher up.
        </P>
        <P>
          A fixed signal-travel delay alone would not explain it. If every pulse were merely delayed by the same amount, their spacing would
          stay unchanged. Here the measured rate differs.
        </P>
        <P>
          Another method is to bring the clocks together again. Their final readings depend on their complete histories, including the
          transport, because motion also affects elapsed time.
        </P>

        <h4 style={h4}>6. Why does Einstein connect acceleration with this effect?</h4>
        <P>
          Einstein&rsquo;s <strong>equivalence principle</strong> gives an intuitive bridge. Over a sufficiently small region, being supported
          against gravity resembles being inside an accelerating spacecraft.
        </P>
        <P>Imagine a spacecraft far from planets, accelerating upward:</P>
        <Diagram label="A spacecraft accelerating upward. A receiver at the top, an emitter at the bottom, and light travelling up from the emitter to the receiver.">
          {`             acceleration ↑

       TOP       [receiver]
                      ↑
                      ↑ light
                      ↑
       BOTTOM    [emitter]`}
        </Diagram>
        <P>
          The bottom sends light upward. While the light travels, the spacecraft gains upward speed. By the time the light reaches the top, the
          receiver has gained velocity away from the emitter&rsquo;s position at emission. It measures the light as redshifted.
        </P>
        <P>For a short spacecraft and a small change in speed:</P>
        <ol style={list}>
          <li style={li}>
            The light&rsquo;s travel time is approximately <strong>h/c</strong>.
          </li>
          <li style={li}>
            With acceleration <strong>a</strong>, the receiver gains speed of approximately <strong>ah/c</strong> during that time.
          </li>
          <li style={li}>
            The small Doppler shift is of order that speed divided by <strong>c</strong>, giving <strong>ah/c²</strong>.
          </li>
        </ol>
        <P>
          The equivalence principle predicts the corresponding leading-order shift <strong>gh/c²</strong> between supported observers near
          Earth&rsquo;s surface.
        </P>
        <P>
          This thought experiment is an intuition-building, local approximation. The spacetime metric provides the precise clock comparison.
        </P>
        <P>
          <strong>A subtle but important point:</strong> accelerating observers can have different clock rates even in flat spacetime. Clock-rate
          differences alone are therefore not a direct measurement of curvature. Around Earth, both the geometry and the particular supported
          worldlines enter the prediction.
        </P>

        <h4 style={h4}>7. Where g enters—and why it is not the starting point</h4>
        <P>There are two different symbols:</P>
        <ul style={list}>
          <li style={li}>
            <strong>G</strong> is the universal gravitational constant.
          </li>
          <li style={li}>
            <strong>g</strong> is the local gravitational acceleration, about <strong>{t.g} m/s²</strong> near Earth&rsquo;s surface.
          </li>
        </ul>
        <P>For Earth&rsquo;s weak gravitational field, a useful approximation is:</P>
        <Formula>
          g(r) ≈ GM ÷ r².
        </Formula>
        <P>
          So <strong>g changes with distance from Earth&rsquo;s centre</strong>. It is not a universal constant.
        </P>
        <P>
          At the top of a {t.heightMetres}-metre tower, g is only about <strong>{t.gDropPercent.toFixed(3)}% smaller</strong> than at the bottom. Treating it as
          constant over that height is an excellent approximation.
        </P>
        <P>The Einstein clock formula can first be simplified for weak gravity:</P>
        <Formula>
          (upper clock rate) ÷ (lower clock rate) ≈ 1 + (GM ÷ c²) × (1/r<sub>lower</sub> − 1/r<sub>upper</sub>).
        </Formula>
        <P>
          For a small height <strong>h</strong> above the lower clock, write the radii as <strong>r</strong> and <strong>r + h</strong>. Then:
        </P>
        <Formula>
          1/r − 1/(r + h) = h ÷ (r (r + h)) ≈ h ÷ r², for h much smaller than r.
        </Formula>
        <P>
          Substitute this into the clock-rate expression and use <strong>GM/r² ≈ g</strong>:
        </P>
        <Formula>
          <strong>(upper clock rate) ÷ (lower clock rate) ≈ 1 + gh ÷ c²</strong>
        </Formula>
        <P>The sequence is therefore:</P>
        <blockquote style={quote}>
          <strong>Einstein&rsquo;s spacetime geometry → weak-gravity formula → small-height formula using nearly constant g.</strong>
        </blockquote>
        <P>
          We have not used constant g to explain spacetime. We have recovered a convenient g-based approximation from the spacetime description.
        </P>

        <h4 style={h4}>8. A worked Earth example: a {t.heightMetres}-metre tower</h4>
        <P>Let:</P>
        <Formula>
          h = {t.heightMetres} m, g = {t.g} m/s², c ≈ 3.00×10<sup>8</sup> m/s.
        </Formula>
        <h5 style={h5}>Step 1: Square the speed of light</h5>
        <Formula>
          c² ≈ 9.00×10<sup>16</sup> m²/s².
        </Formula>
        <h5 style={h5}>Step 2: Calculate gh</h5>
        <Formula>
          gh = {t.g} × {t.heightMetres} = {Math.round(t.gh)} m²/s².
        </Formula>
        <h5 style={h5}>Step 3: Find the fractional rate difference</h5>
        <Formula>
          gh ÷ c² = {Math.round(t.gh)} ÷ (9.00×10<sup>16</sup>) ≈ {sci(t.fractionalGain)}.
        </Formula>
        <P>The units cancel. The upper clock runs faster by this fraction.</P>
        <h5 style={h5}>Step 4: Let that difference accumulate for one day</h5>
        <P>One day has:</P>
        <Formula>24 × 60 × 60 = {t.secondsPerDay.toLocaleString('en-US')} seconds.</Formula>
        <P>The upper clock&rsquo;s gain is approximately:</P>
        <Formula>
          Δτ ≈ {t.secondsPerDay.toLocaleString('en-US')} × {sci(t.fractionalGain)} = {sciSeconds(t.gainPerDaySeconds)}.
        </Formula>
        <P>
          Because one nanosecond is <strong>10<sup>−9</sup> seconds</strong>:
        </P>
        <Formula>
          <strong>Upper clock&rsquo;s gain ≈ {gainNs} nanoseconds per day.</strong>
        </Formula>
        <P>
          This is the gravitational contribution in our simplified stationary-Earth model. Earth&rsquo;s rotation and other effects matter for
          sufficiently precise real comparisons.
        </P>
        <table style={{ borderCollapse: 'collapse', margin: '0.5rem 0 1rem', fontSize: '0.9rem', color: '#333' }}>
          <thead>
            <tr>
              <th style={{ textAlign: 'left', padding: '0.4rem 1rem', borderBottom: '2px solid #0066cc' }}>Height above the lower clock</th>
              <th style={{ textAlign: 'right', padding: '0.4rem 1rem', borderBottom: '2px solid #0066cc' }}>Approximate gain per day</th>
            </tr>
          </thead>
          <tbody>
            {t.table.map((row) => (
              <tr key={row.heightMetres}>
                <td style={{ padding: '0.4rem 1rem', borderBottom: '1px solid #d9e8f5' }}>
                  {row.heightMetres === 1000 ? '1 kilometre' : `${row.heightMetres} metre${row.heightMetres === 1 ? '' : 's'}`}
                </td>
                <td style={{ padding: '0.4rem 1rem', borderBottom: '1px solid #d9e8f5', textAlign: 'right' }}>{shortTime(row.gainPerDaySeconds)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <P>
          One picosecond is <strong>10<sup>−12</sup> seconds</strong>. These effects are tiny but measurable with modern atomic clocks.
        </P>

        <h4 style={h4}>9. What does gravitational potential add to the picture?</h4>
        <P>
          You may also hear: &ldquo;The higher clock is at a higher gravitational potential.&rdquo; This is a useful weak-gravity description of the
          same result.
        </P>
        <P>Near Earth&rsquo;s surface, lifting an object of mass m through height h requires approximately:</P>
        <Formula>ΔE = m g h.</Formula>
        <P>The potential difference is this energy difference per unit mass:</P>
        <Formula>ΔΦ = ΔE ÷ m ≈ g h.</Formula>
        <P>
          The clock-rate difference is then approximately <strong>ΔΦ/c²</strong>.
        </P>
        <P>
          This does <strong>not</strong> mean lifting energy winds up the clock or powers its faster ticking. The potential is a useful way to
          describe its location in the gravitational setting.
        </P>
        <P>
          If g varies appreciably over the height, divide the climb into small steps, calculate <strong>g × step height</strong> for each, and add
          them. In calculus notation:
        </P>
        <Formula>ΔΦ = ∫ g(h) dh, from the lower clock to the upper clock.</Formula>
        <P>
          Even if g is almost identical at two nearby heights, the accumulated potential difference between those heights is not zero.
        </P>

        <h4 style={h4}>10. Four misunderstandings to avoid</h4>
        <h5 style={h5}>&ldquo;Gravity physically damages or slows the clock mechanism.&rdquo;</h5>
        <P>
          No. Ideal clocks of different designs agree on the local elapsed time. This is a difference in elapsed time itself, not a mechanical
          defect.
        </P>
        <h5 style={h5}>&ldquo;A person downstairs feels everything happening in slow motion.&rdquo;</h5>
        <P>No. All their local processes share their local time. The difference appears in comparisons with another worldline.</P>
        <h5 style={h5}>&ldquo;More curvature always means a slower clock.&rdquo;</h5>
        <P>
          This sounds like a natural summary, but it mixes up <strong>two different questions</strong>:
        </P>
        <ol style={list}>
          <li style={li}>
            <strong>Curvature:</strong> how do nearby freely falling paths behave relative to one another?
          </li>
          <li style={li}>
            <strong>Elapsed time:</strong> how much time does a particular clock accumulate along its path?
          </li>
        </ol>
        <P>Both belong to spacetime geometry, but one is not a simple numerical substitute for the other.</P>

        <h5 style={h5}>What does curvature mean physically?</h5>
        <P>
          Imagine releasing two small balls side by side above Earth, with no sideways motion relative to each other. Ignore air resistance. Each
          falls approximately toward Earth&rsquo;s centre, so their paths gradually converge and their separation decreases.
        </P>
        <Diagram label="Two released balls whose paths slant inward toward Earth's centre, shown schematically.">
          {`       o                 o    two released balls
        \\               /
         \\             /      paths shown schematically
          \\           /
           Earth’s centre`}
        </Diagram>
        <P>
          Their changing separation is a <strong>tidal effect</strong>: neighbouring free-fall paths do not remain parallel. A ball released above
          another can instead separate from it because the lower ball falls more strongly. Such relative acceleration between freely falling
          objects reveals spacetime curvature. The diagram exaggerates the convergence; it is tiny over everyday distances.
        </P>
        <P>
          <strong>Curvature is not a local &ldquo;time-slowing substance&rdquo; with a dial reading that tells a clock how fast to tick.</strong>
        </P>

        <h5 style={h5}>Why does curvature alone not tell us the clock difference?</h5>
        <P>
          First, &ldquo;slower&rdquo; always requires a comparison: slower than <strong>which other clock</strong>, following <strong>which
          journey</strong>? Every ideal clock measures ordinary seconds locally.
        </P>
        <P>
          Second, motion matters too. Two clocks can travel differently through the same nearly flat region and record different elapsed times
          when reunited. They do not need different local curvature to disagree.
        </P>
        <P>
          Third, even in perfectly flat spacetime, clocks fixed at different positions in a suitably accelerating spacecraft can have different
          rates when compared. This is the spacecraft example from Section 6. A rate difference therefore does not, by itself, prove that
          spacetime is curved.
        </P>

        <h5 style={h5}>Then why is the lower Earth clock slower?</h5>
        <P>For our specific experiment, we know both the geometry and the journeys:</P>
        <ul style={list}>
          <li style={li}>The geometry is the spacetime outside Earth.</li>
          <li style={li}>The clocks are held stationary at different distances from Earth&rsquo;s centre.</li>
          <li style={li}>The metric gives the elapsed time along each of those stationary worldlines.</li>
        </ul>
        <P>
          That calculation predicts less elapsed time for the lower clock. In the ideal spherical-Earth model, tidal effects also become
          stronger closer to Earth, so the two trends happen to go together for these stationary clocks.{' '}
          <strong>But that does not make &ldquo;more curvature means slower time&rdquo; a general law.</strong>
        </P>
        <P>A better statement is:</P>
        <blockquote style={quote}>
          <strong>Spacetime geometry determines clock readings along specified journeys. Curvature describes tidal effects within that geometry;
          it is not a universal clock-rate scale.</strong>
        </blockquote>

        <h5 style={h5}>&ldquo;The two heights are like two park routes with identical endpoints.&rdquo;</h5>
        <P>
          Not exactly. Clocks held at different heights are at different spatial locations. The park example introduces path-dependent
          measurement. If we want clocks with the same starting and finishing events, we must separate them and reunite them, including the
          travel in the calculation.
        </P>

        <h4 style={h4}>The idea to take away</h4>
        <P>
          <strong>Earth shapes spacetime. A clock measures elapsed time along its journey through that spacetime. For clocks held at different
          heights above Earth, the higher clock accumulates slightly more time. The familiar g-based equation is a handy approximation to this
          deeper geometric result—not its cause.</strong>
        </P>
      </div>
    </details>
  )
}
