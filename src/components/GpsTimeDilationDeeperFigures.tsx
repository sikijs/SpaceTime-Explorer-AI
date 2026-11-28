import type { CSSProperties, ReactNode } from 'react'
import { deeperNumbers } from '../physics/gpsTimeDilationExperiment'
import { MUTED_COLOR, TEXT_COLOR, svgStyle } from './GravitationalWaveExperiment'

// Gravity and Curved Spacetime, Experiment 9, "Go deeper" box: the thirteen pictures with their captions, the chain drawing and the small
// shared pieces (docs/audit/gravity-and-curved-spacetime/09-synthesis-go-deeper-draft-wording.md and 09-synthesis-go-deeper-v2-plan.md,
// approved by the owner on 2026-11-28 with "all defaults"). The pictures are the owner's, from the repository's relativity-diagrams folder; all
// 13 were viewed before their captions were written. Every number comes from the physics module (CLAUDE.md §9).

const BASE = import.meta.env.BASE_URL
const IMG = `${BASE}images/relativity-diagrams/`
export const pStyle: CSSProperties = { marginTop: 0, marginBottom: '0.75rem' }
export const headStyle: CSSProperties = { margin: '1.5rem 0 0.5rem', fontSize: '1.0625rem' }
export const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }
const imgStyle: CSSProperties = { display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', background: '#ffffff' }
export const WHERE = (
  <>
    <strong>Where the real picture comes from.</strong> <em>Imagined for explanation:</em> a teaching illustration from the project&rsquo;s illustrated guide. It is not a photograph and not a measurement, the numbers in it are chosen for the example, and it carries no
    guess mark.
  </>
)

export function Figure({ file, alt, width, height, maxWidth, children }: { file: string; alt: string; width: number; height: number; maxWidth: number; children: ReactNode }) {
  return (
    <figure style={{ margin: '1rem 0', padding: 0 }}>
      <img src={`${IMG}${file}`} alt={alt} width={width} height={height} loading="lazy" decoding="async" style={{ ...imgStyle, width: `min(100%, ${maxWidth}px)` }} />
      <figcaption style={captionStyle}>{children}</figcaption>
    </figure>
  )
}

export function Formula({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
        background: 'rgba(127, 127, 127, 0.12)',
        borderRadius: '6px',
        padding: '0.5rem 0.75rem',
        margin: '0.25rem 0 0.75rem',
        overflowX: 'auto',
        whiteSpace: 'pre-wrap',
      }}
    >
      {children}
    </div>
  )
}

export function Look({ at, means, matters }: { at: ReactNode; means: ReactNode; matters: ReactNode }) {
  return (
    <>
      <strong>Look at:</strong> {at} <strong>What it means:</strong> {means} <strong>Why it matters:</strong> {matters}
      <br />
    </>
  )
}

// The chain drawing (section 2.9): a map of the ideas, not a measurement. Nothing in it is white.
const BOX = '#1e293b'
function ChainBox({ x, y, w, h, title, sub, color }: { x: number; y: number; w: number; h: number; title: string; sub?: string; color: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={8} fill={BOX} stroke={color} strokeWidth={2} />
      <text x={x + w / 2} y={y + (sub ? h / 2 - 2 : h / 2 + 5)} fontSize="14" fontWeight="bold" fill={TEXT_COLOR} textAnchor="middle">
        {title}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + h / 2 + 16} fontSize="12" fill={MUTED_COLOR} textAnchor="middle">
          {sub}
        </text>
      )}
    </g>
  )
}

export function ChainDrawing() {
  const arrow = (x1: number, y1: number, x2: number, y2: number) => <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={MUTED_COLOR} strokeWidth={2} markerEnd="url(#chain-arrow)" />
  return (
    <svg
      viewBox="0 0 640 430"
      role="img"
      aria-label="A map of the ideas. At the top, a box: matter, energy and light, the source. An arrow down to a box: Einstein's field equations. An arrow down to a box: the shape of spacetime, called the metric. From it three arrows go down to three boxes: clocks, with proper time (Gravity 2 and 9); free fall, with orbits and tides (Gravity 3 to 6); and light, with bending and lensing (Gravity 8)."
      style={{ ...svgStyle, maxWidth: '640px' }}
    >
      <defs>
        <marker id="chain-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill={MUTED_COLOR} />
        </marker>
      </defs>
      <rect x={0} y={0} width={640} height={430} fill="#0b1020" rx={8} />
      <text x={16} y={24} fontSize="15" fontWeight="bold" fill={TEXT_COLOR}>
        One chain of ideas: from matter to clocks, falling things and light
      </text>
      <ChainBox x={170} y={42} w={300} h={50} title="matter, energy and light" sub="the source" color="#facc15" />
      {arrow(320, 92, 320, 120)}
      <ChainBox x={170} y={122} w={300} h={50} title="Einstein’s field equations" sub="the extra law" color="#f87171" />
      {arrow(320, 172, 320, 200)}
      <ChainBox x={170} y={202} w={300} h={50} title="the shape of spacetime" sub="called the metric" color="#38bdf8" />
      {arrow(260, 252, 110, 310)}
      {arrow(320, 252, 320, 310)}
      {arrow(380, 252, 530, 310)}
      <ChainBox x={20} y={312} w={180} h={72} title="clocks" sub="proper time" color="#a78bfa" />
      <ChainBox x={230} y={312} w={180} h={72} title="free fall" sub="orbits and tides" color="#34d399" />
      <ChainBox x={440} y={312} w={180} h={72} title="light" sub="bending and lensing" color="#f59e0b" />
      <text x={110} y={406} fontSize="12" fill={MUTED_COLOR} textAnchor="middle">
        you saw this in Gravity 2 and 9
      </text>
      <text x={320} y={406} fontSize="12" fill={MUTED_COLOR} textAnchor="middle">
        Gravity 3 to 6
      </text>
      <text x={530} y={406} fontSize="12" fill={MUTED_COLOR} textAnchor="middle">
        Gravity 8
      </text>
    </svg>
  )
}

export function Answer({ children }: { children: ReactNode }) {
  return (
    <details style={{ marginTop: '0.25rem' }}>
      <summary style={{ cursor: 'pointer', fontWeight: 'bold' }}>Show the answer</summary>
      <div style={{ marginTop: '0.25rem' }}>{children}</div>
    </details>
  )
}


export function Fig01() {
  return (
    <>
<Figure
          file="01-worldlines.png"
          alt="A graph. The horizontal axis is position in one chosen frame, from minus 4 to 5. The vertical axis is time in that frame, from 0 to 10. A blue vertical line at position 0 is labelled Stays at one position. An orange straight line rises from the origin, marked Starting event, to the upper right, ending at about position 4 and time 9, labelled Moves at constant velocity."
          width={1047}
          height={831}
          maxWidth={520}
        >
          <strong>How to read this picture.</strong> It is a graph of one thing&rsquo;s history. <strong>Across</strong> is where it is; <strong>up</strong> is when. <strong>The blue line</strong> is something that stays put while time passes. <strong>The orange line</strong> is something moving at a steady speed: it is at a new place at each later time. Both start at the same
          event, at position 0 and time 0. The numbers on the axes are only for scale.
          <br />
          <Look
            at="the two lines, both rising."
            means="both things move forward in time. Upward means later, not a direction in space. A worldline is the whole history, not just a route across the ground."
            matters="a clock records time along its own worldline, and different worldlines between the same two events can record different amounts of time. The next picture is the famous case."
          />
          {WHERE}
        </Figure>
    </>
  )
}

export function Fig02() {
  return (
    <>
<Figure
          file="02-speed-of-light.png"
          alt="Two panels, one above the other. The top panel is headed Measurements in the platform frame: an emitter box with an orange arrow pointing left and one pointing right, each labelled light: c, and a blue arrow below labelled train velocity v. The bottom panel is headed Measurements in the train frame: the same emitter with the same two orange arrows, each labelled light: c, and the words Train at rest; platform moves left."
          width={1326}
          height={1032}
          maxWidth={520}
        >
          <strong>How to read this picture.</strong> It shows the same emitter of light described by two observers. <strong>The top panel</strong> is the platform&rsquo;s view, in which the train and the emitter move right (the blue arrow, v). <strong>The bottom panel</strong> is the train&rsquo;s view, in
          which the train is at rest and the platform moves left. <strong>The orange arrows</strong> are the light going left and right, each labelled c.
          <br />
          <Look
            at="the four orange arrows."
            means="both observers measure the same speed, c, in both directions, even though the emitter is moving in one view and at rest in the other."
            matters="this is the second postulate, and it is what breaks the everyday rule that speeds add."
          />
          {WHERE}
        </Figure>
    </>
  )
}

export function Fig03() {
  const d = deeperNumbers()
  const s = d.simultaneity
  const k = (1 / s.gamma).toFixed(1)
  return (
    <>
<Figure
          file="03-light-clock.png"
          alt="Two panels. On the left, headed Clock's own frame: two horizontal bars, one above the other, with an orange arrow straight up between them labelled L, and the words Half-tick: delta tau equals L over c. On the right, headed Frame in which clock moves right: the upper bar has moved to the right, the orange arrow slants up to it and is labelled light path equals c delta t, a dashed blue line runs along the bottom labelled v delta t and a dashed blue line runs up the right labelled L. The words Longer path, same light speed sit above."
          width={1626}
          height={738}
          maxWidth={680}
        >
          <strong>How to read this picture.</strong> It follows one &ldquo;half-tick&rdquo; of a light clock: a pulse of light going from the lower mirror (bar) to the upper one. <strong>Left:</strong> in the clock&rsquo;s own frame the pulse goes straight up a distance L, so the half-tick is L &divide; c.{' '}
          <strong>Right:</strong> in a frame where the clock moves right, the upper mirror has moved on by v&Delta;t while the light travels, so the pulse follows the slanted orange path, of length c&Delta;t. <strong>The dashed blue lines</strong> are the two sides of the triangle: the sideways distance v&Delta;t and the height L.
          <br />
          <Look
            at="the slanted arrow beside the straight one."
            means={`the slanted path is longer, and light still goes at c, so that frame counts more time for the half-tick. At 0.6c the clock's own count is ${k} of the other frame's: 10 seconds there is 8 seconds on the clock.`}
            matters="this is why a moving clock records less time (Experiment 4 of &ldquo;Relativity of Time and Motion&rdquo;): it follows directly from light having speed c for both."
          />
          {WHERE}
        </Figure>
    </>
  )
}

export function Fig04() {
  return (
    <>
<Figure
          file="04-simultaneity.png"
          alt="A graph. The horizontal axis is position x in light-seconds, from minus 3 to 3. The vertical axis is c t in light-seconds, from minus 2 to 2. A blue horizontal line along zero is labelled Simultaneous in frame S: t equals 0, with points A at x equals minus 2 and B at x equals 2. An orange line slopes upward to the right through the origin, labelled Simultaneous in frame S prime: t prime equals 0 (v equals 0.6 c)."
          width={1052}
          height={831}
          maxWidth={520}
        >
          <strong>How to read this picture.</strong> It is a graph of place (across) against time (up, as c &times; t, so both are in light-seconds). <strong>The blue line</strong> joins all the events that are simultaneous for the first observer (frame S): A and B sit on it, at x = &minus;2 and x = +2.{' '}
          <strong>The orange line</strong> joins all the events that are simultaneous for the second observer (frame S&prime;, moving at 0.6c).
          <br />
          <Look
            at="the orange line, which tilts, against the blue one, which is flat."
            means="the two observers cut spacetime into &ldquo;nows&rdquo; along different lines. A and B are on the same flat line, but not on the same tilted one: B is below the orange line, so for the second observer it happened earlier."
            matters="&ldquo;at the same time&rdquo; for far-apart events is not the same for everyone, which is Experiment 7 of &ldquo;Relativity of Time and Motion&rdquo; and what the sum above works out."
          />
          {WHERE}
        </Figure>
    </>
  )
}

export function Fig05() {
  const d = deeperNumbers()
  return (
    <>
<Figure
          file="05-length-contraction.png"
          alt="Two bars. The top bar is blue and long, headed Rod at rest in its own frame with Proper length L zero equals 10 m. The bottom bar is orange and shorter, headed Same rod moving at 0.8 c in the laboratory frame with Measured length L equals 6 m, and a blue arrow to its right pointing right. Each has a note that both endpoints are measured at the same time."
          width={1326}
          height={726}
          maxWidth={520}
        >
          <strong>How to read this picture.</strong> <strong>The blue bar</strong> is a rod in its own frame: 10 m, its &ldquo;proper length&rdquo;. <strong>The orange bar</strong> is the same rod as a laboratory measures it while it flies past at 0.8c (the arrow shows the direction): {d.lengthContraction.measuredLengthMetres.toFixed(0)} m, which is 10 &times; &radic;(1 &minus; 0.64) = 10 &times; 0.6.
          <br />
          <Look
            at="the two bar lengths."
            means="the moving rod is measured shorter along its direction of motion. The rod is not squashed: it is still 10 m in its own frame."
            matters="it comes from the same mixing of space and time, because measuring a length means noting both ends at the same time, and &ldquo;the same time&rdquo; depends on the observer (Experiment 6 of &ldquo;Relativity of Time and Motion&rdquo;)."
          />
          {WHERE}
        </Figure>
    </>
  )
}

export function Fig06() {
  const d = deeperNumbers()
  return (
    <>
<Figure
          file="06-twin-journeys.png"
          alt="A graph. The horizontal axis is distance from Earth in light-years, from 0 to 5. The vertical axis is Earth-frame time in years, from 0 to 10. A blue vertical line at 0 is labelled Earth clock: 10 years. An orange line goes from Departure at the origin up and right to Turnaround, 4 light-years away at 5 years, labelled 0.8 c outward, then back up and left to the top of the blue line, labelled 0.8 c homeward, with the legend Travelling clock: 6 years. The word Reunion is at the top of the blue line."
          width={1039}
          height={946}
          maxWidth={520}
        >
          <strong>How to read this picture.</strong> It draws two worldlines that start together and meet again. <strong>The blue line</strong> is the clock that stays on Earth: 10 years pass on it. <strong>The orange path</strong> is the clock that travels out at 0.8c for 5 Earth years to a turnaround 4 light-years away (0.8 &times; 5), then home at 0.8c for 5 more. At the top, where the two meet again,
          is the reunion. On each leg the travelling clock counts 5 &times; &radic;(1 &minus; 0.64) = 3 years, so it records {d.twins.travellerYears.toFixed(0)} in all.
          <br />
          <Look
            at="the two clocks&rsquo; totals in the legend, 10 years and 6."
            means="same start, same end, different elapsed times, because the paths are different: the traveller turns round and changes from one steady-motion frame to another, the stay-at-home clock does not."
            matters="this is the twin paradox of Experiment 10 of &ldquo;Relativity of Time and Motion&rdquo;, and it shows that proper time depends on the whole path, not on a single speed."
          />
          {WHERE}
        </Figure>
    </>
  )
}

export function Fig07() {
  const d = deeperNumbers()
  const e = d.energy
  return (
    <>
<Figure
          file="07-energy-and-speed.png"
          alt="A graph. The horizontal axis is speed divided by c, from 0 to 1. The vertical axis is total energy divided by rest energy, which equals gamma, from 0 to 6. A blue curve starts at 1, rises slowly, and shoots upward near 1, ending near 5. Orange dots mark the curve at 0.6 and 0.8. An orange dashed vertical line at 1.0 is labelled c."
          width={1025}
          height={715}
          maxWidth={520}
        >
          <strong>How to read this picture.</strong> <strong>Across</strong> is the object&rsquo;s speed as a fraction of c; <strong>up</strong> is its total energy as a multiple of its rest energy, which is &gamma;. <strong>The blue curve</strong> is &gamma; at each speed. <strong>The two orange dots</strong> are 0.6c (&gamma; = {e.gammaAt06.toFixed(2)}) and 0.8c (&gamma; = {e.gammaAt08.toFixed(2)}).{' '}
          <strong>The dashed line</strong> is c.
          <br />
          <Look
            at="the curve as it nears the dashed line."
            means={`the energy climbs slowly at first (1.25 times the rest energy at 0.6c) and then shoots up: at 0.98c it is already over ${Math.floor(e.gammaAt098)} times.`}
            matters="the curve never reaches the dashed line, so an object with mass can get closer and closer to c but never to c."
          />
          {WHERE}
        </Figure>
    </>
  )
}

export function Fig08() {
  return (
    <>
<Figure
          file="08-equivalence-principle.png"
          alt="Two boxes side by side under the title Locally equivalent experiments: ignore tidal differences. The left box is headed Laboratory supported on Earth, with the words Released ball falls toward floor: a ball with an orange arrow pointing down and a green arrow pointing up under the floor labelled Ground pushes laboratory upward. The right box is headed Rocket accelerating in deep space, with the words Released ball drifts; floor catches up: the same ball and orange arrow, and a green arrow labelled Engine pushes laboratory upward."
          width={1476}
          height={885}
          maxWidth={680}
        >
          <strong>How to read this picture.</strong> It sets two sealed laboratories side by side. <strong>Left:</strong> a laboratory resting on Earth, pushed up by the ground (green arrow); a released ball falls to the floor (orange arrow). <strong>Right:</strong> a rocket far from any planet, pushed up by its engine (green arrow); a released ball is left behind, drifting, and the
          floor catches up, so inside it looks the same as falling.
          <br />
          <Look
            at="the matching arrows in the two boxes."
            means="in a small enough box, the ball&rsquo;s behaviour is the same in both. The green arrow in each case is a push that keeps the box from falling freely."
            matters="this is the equivalence principle you tested in Gravity 1. The title&rsquo;s warning, &ldquo;ignore tidal differences&rdquo;, is the point of B1.5."
          />
          {WHERE}
        </Figure>
    </>
  )
}

export function Fig09() {
  const d = deeperNumbers()
  return (
    <>
<Figure
          file="09-supported-and-falling.png"
          alt="Two panels. The left panel is headed Held stationary: a clock on a support, with the words Not a free-fall worldline, a green arrow pointing up from the support, and the words Support force acts, Accelerometer: about 1g. The right panel is headed Freely falling: a clock with no support, the words Approximately a geodesic, an orange arrow pointing down, and the words No support force, Accelerometer: about 0g."
          width={1476}
          height={726}
          maxWidth={680}
        >
          <strong>How to read this picture.</strong> <strong>Left:</strong> a clock held on a support. The green arrow is the support pushing up; an accelerometer riding with it reads about 1g (the {d.accelerometer.shelfMetresPerSecondSquared} m/s² above). <strong>Right:</strong> a clock falling with nothing under it. There is no push, so the accelerometer reads about 0.
          <br />
          <Look
            at="the words under each clock."
            means="the held clock is not on a natural free-fall path, because something pushes it; the falling clock is, approximately."
            matters="what separates the two is the push, and the push only chooses the path. It does not by itself slow the clock."
          />
          {WHERE}
        </Figure>
    </>
  )
}

export function Fig10() {
  return (
    <>
<Figure
          file="10-tidal-effects.png"
          alt="Two panels under the title Tidal effects reveal spacetime curvature (exaggerated), each with part of the Earth at the bottom. The left panel, Side-by-side free-fall paths, has two orange dots high up, each with an orange arrow slanting down and inward toward the other, and the words Paths converge. The right panel, One object above another, has one dot above another with orange arrows pointing down, the lower arrow much longer, and the words Stronger downward acceleration below and Radial separation tends to grow."
          width={1476}
          height={885}
          maxWidth={680}
        >
          <strong>How to read this picture.</strong> It is exaggerated, and shows two things dropped near Earth (the blue part below). <strong>Left:</strong> two things side by side fall toward Earth&rsquo;s centre, so their paths lean inward and the gap shrinks. <strong>Right:</strong> two things one above the other: the lower one is pulled harder, so the gap grows (its arrow is longer).
          <br />
          <Look
            at="the leaning arrows on the left and the unequal arrows on the right."
            means="over a wide enough region, falling things do not all fall the same way: sideways they squeeze together and up-and-down they stretch apart."
            matters="these differences are what a change of viewpoint cannot remove, which is how we know that gravity is real curvature and not only a push we have relabelled."
          />
          {WHERE}
        </Figure>
    </>
  )
}

export function Fig11() {
  const d = deeperNumbers()
  return (
    <>
<Figure
          file="11-height-and-time.png"
          alt="Two panels. The left panel is headed Two supported clocks: a vertical pole 100 m tall standing on the ground, with the lower clock A at the bottom and the higher clock B at the top, and the words B gains about 0.94 ns per day. The right panel is headed Near-Earth approximation: a graph of height above the lower clock in metres, from 0 to 1000, against the upper clock's gain in nanoseconds per day, from 0 to about 9.4. A straight blue line rises from the origin to the upper right."
          width={1619}
          height={875}
          maxWidth={720}
        >
          <strong>How to read this picture.</strong> <strong>Left:</strong> two clocks held still on a pole, A at the bottom and B 100 m higher. B ticks faster, and gains about {d.height.nanosecondsPerDayAt100m.toFixed(2)} nanoseconds (billionths of a second) a day. <strong>Right:</strong> the gain against height. The straight line means that twice the height gives twice the gain, for small heights near Earth.
          <br />
          <Look
            at="the straight line."
            means={`the gain is in proportion to height: ${d.height.nanosecondsPerDayAt100m.toFixed(2)} ns a day at 100 m, ${d.height.nanosecondsPerDayAt200m.toFixed(2)} at 200 m and about ${d.height.nanosecondsPerDayAt1000m.toFixed(1)} at 1,000 m (g × h ÷ c² × 86,400 s).`}
            matters="the effect is real but tiny near the ground. A satellite thousands of kilometres up gains tens of microseconds a day (thousands of times more), which is why GPS needs the correction you studied on this page."
          />
          {WHERE}
        </Figure>
    </>
  )
}

export function Fig12() {
  return (
    <>
<Figure
          file="12-bending-light.png"
          alt="A diagram under the title Curved spacetime changes the path of light. A distant star at the left, an observer at the right, and the Sun, a yellow disc, below the middle. A dashed grey line, labelled Unbent reference direction, runs level from the star to the right. An orange line starts along it, bends slightly downward past the Sun and ends at the observer, slightly below the dashed line. The words Light follows a null geodesic sit above, and the note says the deflection is enormously exaggerated, not to scale."
          width={1192}
          height={643}
          maxWidth={680}
        >
          <strong>How to read this picture.</strong> It is the &ldquo;light&rdquo; box of the chain above, drawn out. <strong>The dashed grey line</strong> is the straight line the light would follow if the Sun were not there. <strong>The orange line</strong> is the path light takes from a distant star past the Sun to an observer: it bends toward the Sun. The bend is enormously exaggerated.
          &ldquo;Null geodesic&rdquo; is just the name for the natural path of light.
          <br />
          <Look
            at="the gap between the orange and the dashed lines."
            means="the starlight arrives from a slightly different direction than it would without the Sun. For a ray grazing the real Sun the angle is only about 1.75 arcseconds (Gravity 8)."
            matters="light has no rest mass, yet it still follows the curved geometry, which is why the same equations that give the clock effect also give the bending."
          />
          {WHERE}
        </Figure>
    </>
  )
}

export function Fig13() {
  return (
    <>
<Figure
          file="13-gravitational-waves.png"
          alt="Three rings of small blue dots under the title A passing gravitational wave changes relative separations. The left ring, Before / between distortions, is a circle. The middle ring, One phase, is squashed into an ellipse that is wider than tall. The right ring, Opposite phase, is stretched into an ellipse that is taller than wide. The note says: ring of freely falling test objects; effect hugely exaggerated."
          width={1646}
          height={612}
          maxWidth={720}
        >
          <strong>How to read this picture.</strong> Each ring is a circle of free-floating test objects (the blue dots). <strong>Left:</strong> no wave, a circle. <strong>Middle:</strong> one moment of a passing gravitational wave, with the ring stretched sideways and squeezed up and down. <strong>Right:</strong> the opposite moment, stretched up and down and squeezed sideways. The effect is hugely
          exaggerated; a real wave changes the distances by far less than the width of an atom.
          <br />
          <Look
            at="how the ring changes shape from one moment to the next."
            means="the distances between free things go up and down in a pattern, with no push on any one of them. The geometry itself is changing."
            matters="a gravitational wave is spacetime&rsquo;s shape travelling, one of the field equations&rsquo; predictions, which you can explore in the Gravitational Waves group."
          />
          {WHERE}
        </Figure>
    </>
  )
}

// The worked Lorentz example that follows A6 (picture 04, whose A and B are 4 light-seconds apart), then the length-contraction picture.
export function LorentzExample() {
  const d = deeperNumbers()
  const s = d.simultaneity
  return (
    <>
      <p style={pStyle}>
        <strong>Worked example (relativity of simultaneity).</strong> Two flashes, A and B, happen at the same time for one observer, {s.separationLightSeconds} light-seconds apart (a light-second is the distance light goes in one second, about 300,000 km). A second observer moves at 0.6c, so &gamma; = 1
        &divide; &radic;(1 &minus; 0.36) = {s.gamma.toFixed(2)}. For the second observer, A happens at t&prime; = {s.gamma.toFixed(2)} &times; (0 &minus; 0.6 &times; (&minus;2)) = <strong>+{s.timeOfAInSPrime.toFixed(1)} s</strong> and B at {s.gamma.toFixed(2)} &times; (0 &minus; 0.6
        &times; 2) = <strong>&minus;{Math.abs(s.timeOfBInSPrime).toFixed(1)} s</strong>: they say B happened {Math.abs(s.differenceSeconds).toFixed(0)} seconds before A. (Flashes only 1 light-second apart would differ by {Math.abs(s.oneLightSecondDifferenceSeconds)} s, a quarter as much.) This does not let
        an effect come before its cause: the flashes are {s.separationLightSeconds} light-seconds apart, so light would need {s.separationLightSeconds} seconds to get from one to the other, which is longer than the {Math.abs(s.differenceSeconds).toFixed(0)}-second difference, and nothing can connect them.
      </p>
      <Fig04 />
      <Fig05 />
    </>
  )
}

export function ChainCaption() {
  return (
    <>
      <strong>How to read this drawing.</strong> It is a map of the ideas, not a measurement. Follow the arrows from the top: matter, energy and light are the source; the field equations turn them into the shape of spacetime (the metric); and that one shape decides three things at once: how clocks tick, how things
      fall, and how light travels.
      <br />
      <Look at="the three boxes at the bottom." means="clocks, falling things and light all follow from one shape of spacetime." matters="gravity is not first a pull and then a separate clock effect; both come from the same geometry." />
      <strong>Where the real picture comes from.</strong> <em>Imagined for explanation:</em> a drawing made for this page. It carries no guess mark.
    </>
  )
}
