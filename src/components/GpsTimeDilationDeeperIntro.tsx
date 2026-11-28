import type { CSSProperties } from 'react'
import { ChainCaption, ChainDrawing, captionStyle, Fig01, Fig02, Fig03, Fig06, Fig08, Fig09, Fig10, Fig11, Fig12, Fig13, Formula, LorentzExample } from './GpsTimeDilationDeeperFigures'

// Gravity and Curved Spacetime, Experiment 9, "Go deeper" box: the owner's Introduction A and B, converted from the owner's file
// "einstein-relativity-illustrated .md" (lines 21 to 757) by a script, so that the text stays word for word
// (docs/audit/gravity-and-curved-spacetime/09-synthesis-go-deeper-v2-plan.md, approved by the owner on 2026-11-28 with "all defaults").
// The only changes to the wording: LaTeX equations written as plain Unicode, straight apostrophes made curly, the file's section
// headings turned into the box's headings, and three cross-references reworded to fit the page (the file's "Section 4" and "Section 15",
// and the heading that mentions "the 25 sections", which is replaced). The pictures come from the shared figures file.

const p: CSSProperties = { marginTop: 0, marginBottom: '0.75rem' }
const list: CSSProperties = { marginTop: 0, marginBottom: '0.75rem', paddingLeft: '1.25rem' }
const h3: CSSProperties = { margin: '2rem 0 0.5rem', fontSize: '1.25rem', color: '#0066cc' }
const h4: CSSProperties = { margin: '1.5rem 0 0.5rem', fontSize: '1.0625rem' }
const h5: CSSProperties = { margin: '1.25rem 0 0.4rem', fontSize: '0.95rem' }
const pre: CSSProperties = { fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace', fontSize: '0.8125rem', background: 'rgba(127, 127, 127, 0.12)', borderRadius: '6px', padding: '0.5rem 0.75rem', margin: '0.25rem 0 0.75rem', overflowX: 'auto' }
const quote: CSSProperties = { margin: '0.5rem 0 0.75rem', padding: '0.4rem 0.9rem', borderLeft: '4px solid #0066cc', background: 'rgba(0, 102, 204, 0.06)' }
const table: CSSProperties = { borderCollapse: 'collapse', width: '100%', fontSize: '0.875rem' }
const cell: CSSProperties = { border: '1px solid var(--border-color, #ccc)', padding: '0.4rem 0.6rem', textAlign: 'left', verticalAlign: 'top' }

export function PartIntro() {
  return (
    <>
      <p style={p}>Before studying the effects, we need to ask: <strong>what did Einstein assume, and how do the predictions grow from those assumptions?</strong></p>
      <p style={p}>A <strong>postulate</strong> is a starting principle of a theory. A <strong>prediction</strong> is something we work out from the principles and then test. A <strong>theorem</strong> is a result proved mathematically from stated assumptions. Special and general relativity are physical <em>theories</em>: mathematics connects their starting ideas to observations.</p>
      <p style={p}>Special relativity has a standard pair of postulates. General relativity is not normally presented as one universally agreed numbered list of postulates. We will therefore distinguish its guiding principles, its geometric description, and its central law, rather than pretend they are all consequences of one simple assumption.</p>
    </>
  )
}

export function PartA() {
  return (
    <>
      <h3 style={h3}>A. Special relativity: two postulates</h3>
      <p style={p}><strong>Our goal:</strong> understand what the two starting principles mean, why they challenge everyday thinking, and how they lead to new rules for space and time.</p>
      <p style={p}>Read this section in three passes if helpful: first the stories, then the diagrams, then the equations. You do not need to memorize formulas to understand the argument.</p>
      <h4 style={h4}>Before the postulates: what exactly are we measuring?</h4>
      <p style={p}>Suppose a light flashes beside you. The flash is an <strong>event</strong>: something that happens at a particular place and time.</p>
      <p style={p}>To describe it, you might say:</p>
      <blockquote style={quote}>“The flash occurred 3 metres to the right of my starting point, when my laboratory clock read 2 seconds.”</blockquote>
      <p style={p}>Another observer may give different position and time coordinates to that same event. The event itself has not changed; its coordinates depend on the measuring system.</p>
      <p style={p}>A <strong>reference frame</strong> is not just a pair of eyes. Imagine a whole laboratory equipped with rulers and clocks, with instructions for assigning coordinates to events.</p>
      <p style={p}>Also distinguish:</p>
      <ul style={list}><li><strong>Speed:</strong> how fast position changes.</li><li><strong>Velocity:</strong> speed together with direction.</li><li><strong>Acceleration:</strong> a change in velocity—speeding up, slowing down or turning.</li></ul>
      <p style={p}>A vehicle going around a bend is accelerating even if its speedometer reading stays constant.</p>
      <h4 style={h4}>Postulate A1 — The laws of physics are the same in every inertial frame</h4>
      <h5 style={h5}>A1.1. First understand “inertial”</h5>
      <p style={p}>An <strong>inertial frame</strong> is a nonrotating frame in which an isolated object, with no force acting on it, remains at rest or travels in a straight line at constant speed.</p>
      <p style={p}>Think of a spacecraft drifting far from significant gravity with its engine off. A loose ball beside it continues drifting rather than suddenly accelerating toward a wall.</p>
      <p style={p}>A car braking sharply is not an inertial frame. Relative to the car, a loose object appears to accelerate forward even without a forward push on it. A rotating fairground ride is not inertial either.</p>
      <p style={p}>In special relativity, we first compare inertial frames in flat spacetime. Accelerated journeys can then be analyzed using that framework; acceleration is not forbidden by the theory.</p>
      <h5 style={h5}>A1.2. The smooth-train experiment</h5>
      <p style={p}>Imagine riding in a perfectly smooth train travelling straight at steady speed. Ignore bumps, sound and external vibrations. Close the blinds.</p>
      <p style={p}>You toss a ball straight upward. It returns to your hand because it already shares the train’s forward motion.</p>
      <pre style={pre}>{`Your description inside the train:

             ball
              ↑↓
             hand

Platform description of the same toss:

          •  •  •
       •           •       ball moves forward as it rises and falls
    hand → → → → → hand`}</pre>
      <p style={p}>You can drink water, operate a pendulum or run electrical experiments. Nothing about the steady motion alone reveals a special state called “absolute movement.”</p>
      <p style={p}>You can find the train’s speed <strong>relative to the platform</strong> by looking outside. That is a different question.</p>
      <p style={p}><strong>The postulate says that no inertial frame is selected by the physical laws as the one true resting frame of the universe.</strong></p>
      <h5 style={h5}>A1.3. Same laws does not mean identical numbers</h5>
      <p style={p}>Imagine two spacecraft passing each other:</p>
      <pre style={pre}>{`In A's frame:     [A at rest]           [B] →

In B's frame:     ← [A]                 [B at rest]`}</pre>
      <p style={p}>A measures B as moving. B measures A as moving. Their numbers differ, but their descriptions must follow the same laws and translate consistently into each other.</p>
      <p style={p}>An everyday analogy: the same journey can be described in miles or kilometres. The numbers differ, but they describe one physical journey. Relativity involves a deeper change than a unit conversion, but the distinction between a description and the physical event remains useful.</p>
      <p style={p}>The postulate also does not mean that any two experiments have identical outcomes regardless of their setup. Dropping a ball and throwing it are different experiments. The claim concerns identical physical setups described in different inertial laboratories.</p>
      <h5 style={h5}>A1.4. Can motion ever be detected internally?</h5>
      <p style={p}><strong>Relative uniform motion:</strong> not as an absolute state, using only the isolated laboratory’s internal physics.</p>
      <p style={p}><strong>Acceleration or rotation:</strong> yes. An accelerometer can detect an engine’s push, and a gyroscope can reveal rotation.</p>
      <p style={p}>So the first postulate is not “all motion is undetectable.” It is a statement about the equal status of inertial frames.</p>
      <blockquote style={quote}><strong>A1 in one sentence:</strong> no inertial laboratory has a privileged claim to absolute rest, and all use the same physical laws.</blockquote>
      <h4 style={h4}>Postulate A2 — Vacuum light speed is the same for every inertial observer</h4>
      <h5 style={h5}>A2.1. What c means</h5>
      <p style={p}>The speed of light in vacuum is:</p>
      <Formula>c = 299,792,458 metres per second.</Formula>
      <p style={p}>For easy calculations, use <strong>300,000 kilometres per second</strong>.</p>
      <p style={p}>“Light” here includes all electromagnetic radiation: radio waves, infrared, visible light and X-rays. In vacuum, they share the same invariant propagation speed c.</p>
      <p style={p}>In modern units, the metre is defined using this fixed numerical value. That definition is not the experimental proof of relativity. The tested physical claim is that one consistent invariant-speed framework describes experiments in different states of motion.</p>
      <h5 style={h5}>A2.2. Why this is unlike throwing a ball</h5>
      <p style={p}>A train moves at 20 m/s relative to a platform. You throw a ball forward at 10 m/s relative to the train. The platform measures approximately:</p>
      <Formula>20 + 10 = 30 m/s.</Formula>
      <p style={p}>That approximation is extraordinarily accurate at these everyday speeds.</p>
      <p style={p}>Now replace the ball with a flash from a torch. You measure the light at c. The platform observer also measures that light at c—not c + 20 m/s.</p>
      <p style={p}>Even a source moving at a substantial fraction of c does not give its emitted light an extra dose of forward speed.</p>
      <Fig02 />
      <p style={p}><strong>What can change?</strong> The measured frequency, wavelength and energy of the light can differ. The invariant vacuum speed does not require everyone to agree on the colour of a beam.</p>
      <h5 style={h5}>A2.3. How can someone measure light speed?</h5>
      <p style={p}>A simple method uses one clock and a mirror:</p>
      <pre style={pre}>{`   clock + emitter                              mirror
         A -------------------------------------- B
           light goes out, reflects, comes back`}</pre>
      <p style={p}>If the mirror is at rest a distance L away in the laboratory and the measured round-trip time is Δt:</p>
      <Formula>c = 2L ÷ Δt.</Formula>
      <p style={p}>For L = 150 metres:</p>
      <Formula>Δt ≈ 300 ÷ (3.00 × 10⁸) = 10⁻⁶ seconds = 1 microsecond.</Formula>
      <p style={p}>To assign times to events at two different locations, the laboratory needs synchronized clocks. Einstein’s standard procedure is to send a light signal from A to B and back, and assign the reflection at B the midpoint time between sending and receiving at A.</p>
      <p style={p}>For example, if A sends at 0 microseconds and receives the reflection at 1 microsecond, it assigns the reflection event a time of 0.5 microseconds.</p>
      <p style={p}>This is called <strong>Einstein synchronization</strong>. It gives the usual equal one-way light speeds in opposite directions. Round-trip speed can be measured directly with one clock; a one-way speed assignment additionally involves a synchronization convention. Our guide uses the standard Einstein convention throughout.</p>
      <h5 style={h5}>A2.4. What the postulate does not say</h5>
      <ul style={list}><li>Light need not travel at c through glass or water. Matter changes its propagation.</li><li>c is not the speed of the source plus an emission speed.</li><li>The time for an image to reach your eyes is not the same thing as the time an event happened.</li><li>An observer cannot ride alongside a photon in a valid inertial rest frame.</li></ul>
      <blockquote style={quote}><strong>A2 in one sentence:</strong> all inertial laboratories obtain the same vacuum light speed, independent of how the source moves.</blockquote>
      <h4 style={h4}>A3. Why keeping both postulates changes our idea of time</h4>
      <p style={p}>Here is the conflict with the old picture.</p>
      <p style={p}>Suppose the platform measures a light pulse travelling at c while a train follows it at speed v. If everyone used one universal time and the old transformation of distances, the train would measure the pulse pulling ahead at c − v.</p>
      <p style={p}>For v = 0.6c, that would be 0.4c. But Postulate A2 says the train measures c too.</p>
      <p style={p}>We cannot keep all three ideas:</p>
      <ol style={list}><li>Equal-status inertial frames.</li><li>The same vacuum light speed in each frame.</li><li>Universal time combined with the old rules for space and speed addition.</li></ol>
      <p style={p}>Einstein retained the first two and replaced the third.</p>
      <p style={p}><strong>The important point is not that a clock somehow notices motion and chooses to slow down. Space and time measurements must transform together so that the same physical light propagation obeys the same laws in both frames.</strong></p>
      <h4 style={h4}>A4. A clock story that shows the new rule</h4>
      <p style={p}>Put two mirrors a distance L apart and let a light pulse bounce vertically between them.</p>
      <ul style={list}><li>In the clock’s own frame, an upward half-tick takes L/c.</li><li>In a frame where the clock moves sideways, the light takes a longer, diagonal route to reach the moving upper mirror.</li><li>The light still travels at c, so that frame assigns more time to the half-tick.</li></ul>
      <Fig03 />
      <p style={p}>This gives:</p>
      <Formula>Δτ = Δt × √(1 − v²/c²).</Formula>
      <p style={p}>Here Δτ is the clock’s own elapsed time and Δt is the duration in the frame in which it moves. Experiment 4 of “Relativity of Time and Motion” works it out.</p>
      <p style={p}>For v = 0.6c:</p>
      <Formula>√(1 − 0.6²) = √0.64 = 0.8.</Formula>
      <p style={p}>If that frame measures 10 seconds between two ticks at the clock, the moving clock records:</p>
      <Formula>10 × 0.8 = 8 seconds.</Formula>
      <p style={p}>Why must this apply to atomic clocks and bodies too? If different ideal clock designs had incompatible motion-dependent rates, comparing them internally could reveal a privileged inertial frame. The physical laws, including the laws governing clocks, must be consistent with the postulates.</p>
      <h4 style={h4}>A5. Why different observers disagree about simultaneity</h4>
      <p style={p}>Place an emitter exactly halfway between two detectors fixed to a laboratory. It emits one pulse left and one pulse right. Because the distances are equal and both pulses travel at c, the laboratory assigns the two arrival events the same time.</p>
      <p style={p}>Now describe that apparatus from a frame moving to the right relative to it. The whole apparatus moves left in the new frame. The right detector moves toward the right-going pulse, while the left detector moves in the same direction as the left-going pulse, which must catch up with it. In that frame, the right pulse arrives first.</p>
      <p style={p}>The two frames disagree about which distant events are simultaneous. They do not disagree about what happens at either detector.</p>
      <p style={p}><strong>This is not simply one observer receiving an image later. It is a disagreement in assigned event times after each frame uses its own clock network.</strong></p>
      <p style={p}>Without this relativity of simultaneity, the apparently symmetric claims that each inertial observer measures the other’s moving clock as slow would be inconsistent. Their clock comparisons pair different distant events.</p>
      <h4 style={h4}>A6. The mathematical bridge: Lorentz transformations</h4>
      <p style={p}>With the postulates and standard assumptions that empty space has no special location or direction and that frame changes are consistent, we obtain rules called the <strong>Lorentz transformations</strong>.</p>
      <p style={p}>For motion along one spatial direction:</p>
      <Formula>x′ = γ(x − vt),    t′ = γ(t − vx ÷ c²),    γ = 1 ÷ √(1 − v²/c²).</Formula>
      <p style={p}>The unprimed coordinates belong to one frame; the primed coordinates belong to the frame moving at v. Their origins coincide at t = t′ = 0.</p>
      <p style={p}>You do not need to memorize these equations. Notice their structure:</p>
      <ul style={list}><li>The new position depends on old position <strong>and time</strong>.</li><li>The new time depends on old time <strong>and position</strong>.</li><li>This mixing preserves the vacuum light speed.</li></ul>
      <p style={p}>At ordinary speeds, γ is almost 1 and the corrections are tiny. The familiar everyday rules are recovered approximately, not thrown away.</p>
      <LorentzExample />
      <h4 style={h4}>A7. What is not relative: the spacetime interval</h4>
      <p style={p}>If measurements change, is there anything solid underneath them? Yes.</p>
      <p style={p}>For two events in one spatial dimension, define:</p>
      <Formula>Δs² = c²Δt² − Δx².</Formula>
      <p style={p}>Observers using inertial frames agree on this <strong>spacetime interval</strong>, even when they disagree on Δt and Δx. The minus sign distinguishes spacetime geometry from ordinary Pythagoras.</p>
      <p style={p}><strong>Worked example.</strong> In one frame, two events on a moving clock’s worldline are separated by 5 seconds and 3 light-seconds of distance. A light-second means the distance light travels in one second.</p>
      <p style={p}>Then:</p>
      <Formula>Δs² = (5 light-seconds)² − (3 light-seconds)² = 16 (light-seconds)².</Formula>
      <p style={p}>The interval corresponds to 4 light-seconds. For the clock moving uniformly between the events, its elapsed time is:</p>
      <Formula>Δτ = √(Δs²) ÷ c = 4 seconds.</Formula>
      <p style={p}>In that clock’s rest frame, the events occur at the same position and 4 seconds apart. Both descriptions give the same interval. The interval between endpoints equals c times elapsed time for this straight, inertial worldline; a clock taking a different, accelerated route requires adding the proper-time contributions along its actual path.</p>
      <blockquote style={quote}>The theory does not say “nothing is absolute.” It identifies which quantities depend on the frame and which are invariant.</blockquote>
      <Fig01 />
<Fig06 />
      <h4 style={h4}>A8. The chain from principles to predictions</h4>
      <pre style={pre}>{`Equal-status inertial frames + invariant vacuum light speed
                             ↓
Coordinates of space and time transform together
                             ↓
Relativity of simultaneity
Time dilation and length contraction
Relativistic velocity addition
                             ↓
With conservation laws: relativistic energy and momentum`}</pre>
      <p style={p}>The light-speed postulate is a starting point. Time dilation is a consequence. Rest energy E₀ = mc² follows within relativistic dynamics using additional physical structure, including energy and momentum conservation.</p>
      <p style={p}><strong>Understanding check:</strong> a sealed spacecraft drifts steadily. Can an internal experiment determine its absolute speed through empty space? <strong>No.</strong> Can it detect an engine firing? <strong>Yes.</strong> Does a forward light pulse travel at c plus the spacecraft’s speed in another inertial frame? <strong>No.</strong></p>
    </>
  )
}

export function PartB() {
  return (
    <>
      <h3 style={h3}>B. General relativity: the foundations and the extra law</h3>
      <p style={p}><strong>Our goal:</strong> understand why a theory about clocks and motion becomes a theory of gravity, and which new physical ingredients Einstein had to add.</p>
      <p style={p}>Special relativity gives the rules of flat spacetime. General relativity keeps its local structure but allows spacetime geometry itself to vary and evolve.</p>
      <p style={p}>There is no single canonical numbered list of general-relativity postulates comparable to the usual two postulates of special relativity. The foundations below are a teaching route through the theory, not a claim that Einstein wrote these exact numbered statements or that each is logically independent.</p>
      <h4 style={h4}>Before the foundations: what was unusual about gravity?</h4>
      <p style={p}>A magnet strongly attracts an iron object but not an ordinary wooden one. An electric field accelerates objects differently depending on their electric charge and mass.</p>
      <p style={p}>Free fall has a remarkable universality. Neglect air resistance and other forces: small objects of different materials, released together with the same initial motion, follow the same fall trajectory to high precision.</p>
      <p style={p}>Newton’s equations already express this. Distinguish two roles for mass:</p>
      <ul style={list}><li><strong>Gravitational mass:</strong> how an object couples to gravity.</li><li><strong>Inertial mass:</strong> how strongly it resists acceleration by an applied force.</li></ul>
      <p style={p}>Schematically:</p>
      <Formula>F&#95;gravity = m&#95;gravitational × g,    F = m&#95;inertial × a.</Formula>
      <p style={p}>Combining them gives:</p>
      <Formula>a = (m&#95;gravitational ÷ m&#95;inertial) × g.</Formula>
      <p style={p}>Experiments show this ratio is universal to very high precision. With the conventional common mass scale, the masses are equal and a = g.</p>
      <p style={p}>Einstein asked what this universality was telling us. <strong>Perhaps free fall reflects a common geometry rather than an ordinary material-dependent force.</strong></p>
      <h4 style={h4}>Foundation B1 — Universality of free fall and the equivalence principle</h4>
      <h5 style={h5}>B1.1. What “universality of free fall” actually says</h5>
      <p style={p}>Release a small iron ball and a small wooden ball side by side, initially at rest relative to each other. In a vacuum, their different compositions do not require different gravitational accelerations at the same location.</p>
      <p style={p}>The phrase <strong>test object</strong> means we neglect the object’s own effect on the background geometry. We also neglect complications such as spin, finite size, air resistance and electromagnetic forces.</p>
      <p style={p}>The same location and initial motion matter. Two objects at different heights can accelerate differently because they sample different parts of the gravitational setting.</p>
      <p style={p}>Universality of free fall is often called the <strong>weak equivalence principle</strong>. Einstein’s equivalence principle goes further by including the local laws of nongravitational physics, such as the laws governing light and atomic clocks.</p>
      <h5 style={h5}>B1.2. The falling-elevator story</h5>
      <p style={p}>Imagine a small, windowless elevator in free fall. For this thought experiment, ignore air resistance and any eventual collision with the ground.</p>
      <p style={p}>You release a ball beside you. You, the ball and the elevator all fall together. Relative to you, the ball appears to float.</p>
      <pre style={pre}>{`Description from the ground:      Description inside the elevator:

       [you  • ball]                       you  • ball
              ↓
       elevator falls                     ball floats nearby`}</pre>
      <p style={p}>A spring scale supporting you would read approximately zero because it no longer needs to push upward to keep you at fixed height.</p>
      <p style={p}>This is <strong>weightlessness</strong>, not the absence of Earth’s gravitational influence. Astronauts in orbit are weightless for the same basic reason: they and their spacecraft are freely falling together.</p>
      <p style={p}>Locally, the freely falling laboratory resembles a freely drifting laboratory far from gravitating bodies.</p>
      <h5 style={h5}>B1.3. The accelerating-rocket story</h5>
      <p style={p}>Now imagine a rocket far from planets. Its engine accelerates the floor upward toward your feet. The floor pushes on you and you feel weight.</p>
      <p style={p}>If you release a ball, it is no longer pushed by the floor. The floor accelerates toward it, so inside the rocket the ball appears to fall downward.</p>
      <Fig08 />
      <p style={p}>With suitable acceleration, local experiments resemble those in a laboratory supported on Earth.</p>
      <p style={p}>A useful reversal of everyday thinking is:</p>
      <blockquote style={quote}>On Earth, the floor prevents your natural free fall. In the rocket, the accelerating floor prevents you from drifting freely. In both cases, the floor pushes on you.</blockquote>
      <h5 style={h5}>B1.4. The principle stated more carefully</h5>
      <p style={p}><strong>In a sufficiently small, freely falling, nonrotating laboratory, nongravitational experiments follow the laws of special relativity, independent of the laboratory’s position and time and of its uniform motion.</strong></p>
      <p style={p}>“Nongravitational experiments” includes experiments with atoms, chemistry, electrical circuits and light. It excludes an extended experiment specifically designed to detect tidal gravity.</p>
      <p style={p}>This brings together three ideas:</p>
      <ul style={list}><li>Freely falling test bodies share the same local motion.</li><li>A local freely falling laboratory has the special-relativistic laws, without a preferred uniform velocity.</li><li>Those local laws do not change just because the laboratory is at a different place or epoch.</li></ul>
      <p style={p}>These are statements about local physical laws. They do not imply that a clock held on the ground and one held high above it must accumulate equal time when compared across different locations.</p>
      <h5 style={h5}>B1.5. Why the word “local” is not a loophole</h5>
      <p style={p}>Imagine two balls floating freely inside a very wide falling elevator. Both fall toward Earth’s centre, so they gradually drift toward each other. A ball above another can instead move farther from it because the lower ball falls more strongly.</p>
      <p style={p}>These are <strong>tidal effects</strong>. They reveal differences between nearby free-fall paths.</p>
      <p style={p}>A smaller laboratory and a shorter experiment make these differences harder to detect. In the ideal limit of a sufficiently small region around a freely falling observer, special relativity gives the local description. Across a finite region, curvature can remain measurable.</p>
      <pre style={pre}>{`One tiny freely falling laboratory:
  gravity can be removed from the local inertial description

Comparison across an extended region:
  tidal differences can remain and reveal curvature`}</pre>
      <p style={p}>The equivalence principle therefore does not say that a rocket generates Earth’s curved spacetime or that all gravitational phenomena can be erased by falling.</p>
      <Fig10 />
      <h5 style={h5}>B1.6. Why light and clocks must join the story</h5>
      <p style={p}>If equivalence applied only to falling stones but failed for light or atomic transitions, an observer could use an optical or atomic experiment to distinguish the supposedly equivalent local laboratories.</p>
      <p style={p}>So the principle points toward a common description of motion, light and clocks.</p>
      <p style={p}>For example, consider an upward-accelerating rocket. During the time a light pulse travels from floor to ceiling, the ceiling gains speed. It receives the pulse redshifted. The corresponding stationary laboratory in gravity must exhibit a related gravitational frequency shift.</p>
      <p style={p}>This guides us toward gravitational time comparisons—but does not uniquely derive the full gravitational theory. We still need geometry and the field equations.</p>
      <h4 style={h4}>Foundation B2 — One spacetime metric governs clocks, rulers and light</h4>
      <h5 style={h5}>B2.1. Coordinates are addresses, not measurements by themselves</h5>
      <p style={p}>A street address tells you where a house is, but the difference between house numbers does not necessarily equal the distance between the doors.</p>
      <p style={p}>Similarly, spacetime coordinates label events. We need an additional rule to translate coordinate differences into actual readings of clocks and rulers.</p>
      <p style={p}>That rule is the <strong>metric</strong>.</p>
      <p style={p}>On a simple flat map, distance comes from Pythagoras:</p>
      <Formula>distance² = (eastward change)² + (northward change)².</Formula>
      <p style={p}>In flat spacetime, the corresponding one-dimensional interval is:</p>
      <Formula>Δs² = c²Δt² − Δx².</Formula>
      <p style={p}>The minus sign matters. Time is linked to space, but is not just a fourth ordinary spatial direction.</p>
      <h5 style={h5}>B2.2. From one flat rule to a varying geometric rule</h5>
      <p style={p}>In special relativity, we can use one global inertial coordinate system with the same flat measuring rule everywhere.</p>
      <p style={p}>In curved spacetime, we generally cannot extend that single inertial description across the whole region. The metric can depend on location and time.</p>
      <p style={p}>In suitable coordinates, part of the rule for stationary clocks can look like:</p>
      <Formula>local clock time = (position-dependent factor) × coordinate time.</Formula>
      <p style={p}>This is a teaching description of one part of the metric—not the full metric for moving objects. Motion and spatial geometry also enter the complete rule.</p>
      <p style={p}><strong>The varying factor is not a defect in the clock. It is the relationship between its physically measured time and the coordinate labels.</strong></p>
      <h5 style={h5}>B2.3. How different elapsed times can both be correct</h5>
      <p style={p}>Imagine a hypothetical static geometry with a stationary-clock factor of 0.80 at A and 0.90 at B. These large differences are not an Earth example.</p>
      <p style={p}>For a coordinate interval of 10 seconds:</p>
      <Formula>A records 10 × 0.80 = 8 seconds,</Formula>
      <Formula>B records 10 × 0.90 = 9 seconds.</Formula>
      <p style={p}>A local person at A still experiences eight ordinary seconds, and a local person at B experiences nine ordinary seconds. Neither can compare against a universal clock standing outside spacetime. The difference is established by a physical comparison between the locations.</p>
      <p style={p}>Changing time coordinates may change the written factors, but it cannot remove a properly defined comparison of clock readings or received signal frequencies.</p>
      <h5 style={h5}>B2.4. What happens around Earth?</h5>
      <p style={p}>Outside an ideal spherical, nonrotating Earth, a stationary clock obeys:</p>
      <Formula>dτ = dt × √(1 − 2GM ÷ (rc²)).</Formula>
      <p style={p}>Here r is distance from Earth’s centre, M is Earth’s mass, G is the gravitational constant and c is light speed. The clock records dτ; dt is a shared coordinate interval in the standard stationary description.</p>
      <p style={p}>At larger r, the factor is larger. The higher stationary clock therefore accumulates more time.</p>
      <p style={p}>This is where the explanation of height-dependent clock rates comes from: <strong>a metric obtained from the gravitational field equations, applied to specified stationary worldlines</strong>. The small-height formula gh/c² comes later as an approximation.</p>
      <p style={p}>You do not need to derive the square-root formula at this stage. Its full derivation requires the mathematics of Einstein’s equations. The picture below and exercise B show how it connects to the simpler near-Earth calculation.</p>
      <Fig11 />
      <h5 style={h5}>B2.5. Is spacetime a physical fabric?</h5>
      <p style={p}>Not a material cloth or an invisible fluid. “Geometry” here means the physical relationships measured by clocks, rulers, light signals and freely falling bodies.</p>
      <p style={p}>A rubber-sheet illustration can suggest curved geometry but cannot explain time by itself. It also misleadingly uses an external downward gravity to make the sheet sag.</p>
      <p style={p}>The metric lets us make predictions without assuming any such sheet or an extra external dimension.</p>
      <h4 style={h4}>Foundation B3 — Free test bodies follow geodesics</h4>
      <h5 style={h5}>B3.1. From straight-line inertia to geometric free fall</h5>
      <p style={p}>In flat spacetime, an isolated object moves at constant velocity. General relativity extends that idea: in curved spacetime, an ideal free test body follows a <strong>geodesic</strong>.</p>
      <p style={p}>A familiar geometric analogy is a great-circle route on Earth. It can look curved on a flat map, but it is locally straight along the spherical surface. This is only an analogy—spacetime uses a different metric—but it shows why “looks curved on a map” need not mean “a force is turning it away from its natural route.”</p>
      <p style={p}>Do not simply define a timelike geodesic as the shortest elapsed-time route. In a small enough region it locally maximizes proper time between nearby fixed events compared with alternative timelike paths; globally, the situation can be more complicated. For now, <strong>natural free-fall path</strong> is the useful definition.</p>
      <h5 style={h5}>B3.2. The falling stone and the orbiting astronaut</h5>
      <p style={p}>A dropped stone and an orbiting satellite both approximately follow spacetime geodesics. They have different initial velocities, so they follow different paths.</p>
      <p style={p}>The stone reaches the ground. The satellite’s sideways speed lets its falling path keep going around Earth.</p>
      <p style={p}>Neither requires a supporting surface while in ideal free fall. Air drag, thrust and other nongravitational influences would move them away from geodesic motion.</p>
      <h5 style={h5}>B3.3. Why standing still requires a push</h5>
      <p style={p}>A clock held on a tower remains at fixed height because the tower continuously pushes upward. Without that support, it would follow a falling path.</p>
      <Fig09 />
      <p style={p}>An onboard accelerometer reads approximately:</p>
      <div style={{ overflowX: "auto", marginBottom: "0.75rem" }}><table style={table}><thead><tr><th style={cell}>Situation</th><th style={cell}>Accelerometer reading near Earth</th></tr></thead><tbody><tr><td style={cell}>Resting on a shelf</td><td style={cell}>9.81 m/s²</td></tr><tr><td style={cell}>Falling freely, with negligible drag</td><td style={cell}>0 m/s²</td></tr></tbody></table></div>
      <p style={p}>That can feel backwards: the falling clock changes speed relative to the ground, while the shelf clock does not. The key is that an onboard accelerometer measures <strong>proper acceleration</strong>, the departure from free fall, not merely a change of coordinate position per second.</p>
      <p style={p}>General relativity does not deny the practical usefulness of saying “the stone accelerates downward at g.” It distinguishes that Earth-coordinate description from what an instrument travelling with the stone measures.</p>
      <h5 style={h5}>B3.4. Does the tower’s push cause the time difference?</h5>
      <p style={p}>Not as a direct clock-slowing mechanism. The push keeps a clock on a stationary worldline. The metric tells us the elapsed time along that worldline.</p>
      <p style={p}>Changing the support from a shelf to a cable would not change an ideal clock’s rate at the same stationary location. Temperature, vibration and other practical disturbances must of course be controlled in real experiments.</p>
      <p style={p}>If the clocks are released instead, their heights and velocities change. We must calculate their new worldlines; the formula for two stationary clocks no longer describes the whole experiment.</p>
      <h5 style={h5}>B3.5. What about light?</h5>
      <p style={p}>Freely propagating light follows <strong>null geodesics</strong> in the geometric-optics limit, where describing a beam as rays is appropriate. Diffraction and interference need a wave treatment.</p>
      <p style={p}>“Null” refers to zero spacetime interval along a light path. It does not imply the existence of a photon rest frame or describe a photon’s experience.</p>
      <p style={p}>A beam can therefore bend near a star without photons needing nonzero rest mass. Its natural route is determined by spacetime geometry.</p>
      <h5 style={h5}>B3.6. What this foundation gives us—and what it does not</h5>
      <p style={p}>Geodesic motion answers:</p>
      <blockquote style={quote}>If we know the geometry and an object’s initial position and motion, what free-fall path does it follow?</blockquote>
      <p style={p}>It does not answer:</p>
      <blockquote style={quote}>Which geometry does Earth produce?</blockquote>
      <p style={p}>For that, we need the field equations. In a fuller treatment, geodesic motion is connected to the matter laws and local energy–momentum conservation, rather than being a wholly unrelated extra rule.</p>
      <h4 style={h4}>Foundation B4 — Physical predictions must not depend on coordinate labels</h4>
      <h5 style={h5}>B4.1. Different maps, same physical events</h5>
      <p style={p}>A town can be mapped using a square grid, latitude and longitude, or distances and directions from its railway station. The map coordinates differ; the distance measured by a tape between two buildings does not change.</p>
      <p style={p}>Likewise, we may describe an event using coordinates attached to Earth or adapted to a falling observer. The equations must translate consistently so that observable predictions are unchanged.</p>
      <p style={p}>This requirement is called <strong>general covariance</strong>.</p>
      <pre style={pre}>{`Change the labels describing events
                 ↓
Change the coordinate form of the equations if necessary
                 ↓
Keep the same physical predictions`}</pre>
      <h5 style={h5}>B4.2. Coordinate changes are not physical changes</h5>
      <p style={p}>You can choose coordinates in which an accelerating rocket remains at fixed spatial coordinates. That does not switch its engine off. Its accelerometer still detects proper acceleration.</p>
      <p style={p}>Conversely, freely falling motion can look accelerated in Earth-based coordinates while its onboard accelerometer reads zero.</p>
      <p style={p}>A coordinate system is a description, not a force acting on an object.</p>
      <h5 style={h5}>B4.3. Can coordinates remove gravity?</h5>
      <p style={p}>They can remove the local inertial appearance of a gravitational acceleration along a freely falling observer’s path. They cannot remove genuine spacetime curvature throughout an extended region.</p>
      <p style={p}>Neighbouring free-fall paths can still exhibit measurable tidal effects. Relabelling them does not change the measured relative acceleration.</p>
      <p style={p}>This distinction is why <strong>“I can choose a falling frame” does not mean “Earth’s gravity is imaginary.”</strong></p>
      <h5 style={h5}>B4.4. Why general covariance is not the whole theory</h5>
      <p style={p}>Many mathematical descriptions can be written in a coordinate-independent form. This requirement alone does not pick out Einstein’s particular gravitational dynamics.</p>
      <p style={p}>It tells us how to express the physics consistently, but we still need a physical law relating geometry to matter and energy.</p>
      <h4 style={h4}>The central extra law — Einstein’s field equations relate geometry to energy and momentum</h4>
      <h5 style={h5}>B5.1. The missing question</h5>
      <p style={p}>So far we have a powerful structure:</p>
      <ul style={list}><li>Local free fall resembles special relativity.</li><li>A metric measures spacetime intervals.</li><li>Freely falling bodies follow natural paths of that metric.</li><li>Coordinate choices must not change physical predictions.</li></ul>
      <p style={p}>But none of these alone gives the exact geometry outside Earth, the Sun or a merging pair of black holes.</p>
      <p style={p}><strong>Einstein’s field equations provide the missing gravitational law.</strong></p>
      <h5 style={h5}>B5.2. Read the equation without being intimidated</h5>
      <Formula>G<sub>μν</sub> + Λ g<sub>μν</sub> = (8πG ÷ c⁴) × T<sub>μν</sub></Formula>
      <p style={p}>For our purposes, read it as:</p>
      <blockquote style={quote}>A particular mathematical combination describing spacetime curvature is related to the local energy, momentum, pressure and stress of matter and radiation.</blockquote>
      <p style={p}>The symbols organize several related equations, not one simple number equalling another.</p>
      <ul style={list}><li><strong>G with subscripts</strong> describes a particular combination of curvature.</li><li><strong>g with subscripts</strong> is the metric.</li><li><strong>T with subscripts</strong> describes the matter and radiation content: energy, momentum and stresses.</li><li><strong>Λ</strong> is the cosmological constant, important in cosmology.</li><li><strong>G without subscripts</strong> is the universal gravitational constant.</li><li><strong>c</strong> is vacuum light speed.</li></ul>
      <p style={p}>The same letters sometimes have different roles in physics. In particular, the metric g with subscripts is <strong>not</strong> the near-Earth acceleration g ≈ 9.81 m/s².</p>
      <h5 style={h5}>B5.3. Why not say that mass alone causes gravity?</h5>
      <p style={p}>Mass contributes rest energy, but general relativity also includes motion, momentum, pressure and stress in the source description. Electromagnetic radiation has energy and momentum even though its photons have zero rest mass.</p>
      <p style={p}>For Earth, rest-mass energy dominates the everyday gravitational setting, so “Earth’s mass shapes spacetime” is a useful first approximation. It is not the most general statement of the theory.</p>
      <h5 style={h5}>B5.4. If space outside Earth is nearly empty, why can it be curved?</h5>
      <p style={p}>The equations relate the local source to a particular combination of curvature—not every possible component of curvature separately. A source-free region need not be flat.</p>
      <p style={p}>The spacetime surrounding Earth is a solution connected to Earth’s presence and to the surrounding conditions. Likewise, gravitational waves can propagate through vacuum.</p>
      <p style={p}>A loose analogy is the electric field outside a charged object: a place can contain no local charge and still have an electric field. The gravitational equations are different, but the distinction between “no source here” and “no field here” is useful.</p>
      <Fig13 />
      <h5 style={h5}>B5.5. What do we actually do with the field equations?</h5>
      <p style={p}>For an ideal Earth-clock calculation:</p>
      <ol style={list}><li>Model Earth as spherical and nonrotating.</li><li>Use the appropriate exterior solution, with Earth’s mass and the specified surrounding conditions.</li><li>Read off the metric’s rule for stationary clocks.</li><li>Compare clocks at two radii.</li><li>For small height differences, simplify the result to the approximate gh/c² expression.</li></ol>
      <p style={p}>For a changing system such as merging black holes, the geometry evolves. Finding it generally requires numerical calculations rather than one short formula.</p>
      <p style={p}>The source description alone is not always enough: initial or boundary conditions are needed, including any relevant incoming gravitational radiation. Matter and geometry can influence each other’s evolution, so they must be solved consistently together.</p>
      <h5 style={h5}>B5.6. Why accept these equations rather than another guess?</h5>
      <p style={p}>Einstein required consistency with the geometric framework, local conservation and the successful Newtonian limit, among other considerations. But mathematical elegance does not prove a law of nature.</p>
      <p style={p}>The theory earns its place by successful tests: planetary motion, gravitational redshift, atomic-clock comparisons, light deflection, navigation timing and gravitational waves.</p>
      <p style={p}>The equivalence principle does not uniquely force this exact equation. The field equations are additional physical content tested against observation.</p>
      <h4 style={h4}>B6. The central connection: motion and time have the same geometric origin</h4>
      <p style={p}>This is the main idea to hold onto:</p>
      <ChainDrawing /><div style={captionStyle}><ChainCaption /></div>
      <p style={p}>Gravitational redshift links the clock and light descriptions: compare photon frequencies using clocks at different stationary locations.</p>
      <p style={p}><strong>The theory does not first calculate an ordinary pulling force and then add a separate mechanism that slows clocks. Both predictions come from the same spacetime structure.</strong></p>
      <Fig12 />
      <h4 style={h4}>B7. Why curvature is not a universal clock-speed dial</h4>
      <p style={p}>Curvature is revealed by tidal effects. A clock measures elapsed time along a particular worldline. These are related aspects of geometry, but not interchangeable quantities.</p>
      <p style={p}>Two differently moving clocks can accumulate different times even in flat spacetime. Clocks stationary at different positions in an accelerating rocket can also have different compared rates without genuine curvature.</p>
      <p style={p}>For the specific worldlines held stationary above Earth, the metric predicts that the lower clock accumulates less time. That statement is more precise than “more curvature always means a slower clock.”</p>
      <h4 style={h4}>B8. How special relativity survives inside general relativity</h4>
      <p style={p}>General relativity does not announce that the two special-relativity postulates were mistakes. In a sufficiently small local freely falling frame, special relativity applies.</p>
      <p style={p}>Every local vacuum measurement of light speed still gives c. Across a large curved region, however, there may be no single global inertial frame. Coordinate speeds and comparisons of distant clocks require care.</p>
      <p style={p}>An analogy is Earth’s surface: a tiny patch can be treated approximately as flat, even though one flat map cannot preserve all geometric properties of the whole globe. Spacetime is not Earth’s surface, but the local-versus-global distinction is similar.</p>
      <h4 style={h4}>B9. A final understanding check</h4>
      <p style={p}><strong>A falling astronaut feels weightless. Has gravity disappeared?</strong> No. Locally they are freely falling; tidal effects can still reveal curvature.</p>
      <p style={p}><strong>Can the equivalence principle alone calculate the exact clock difference above Earth?</strong> No. It guides the framework, but the metric from a specified gravitational solution supplies the detailed prediction.</p>
      <p style={p}><strong>Does a stationary clock tick slowly because the shelf squeezes its mechanism?</strong> No. The support selects its worldline; geometry determines its proper time.</p>
      <p style={p}><strong>Can we erase curvature by changing coordinates?</strong> No. Physical tidal measurements remain.</p>
      <p style={p}><strong>Must we assume g is constant?</strong> No. The complete geometric calculation does not require it. Constant g is only a convenient small-region approximation.</p>
      <blockquote style={quote}><strong>General relativity in one connected statement:</strong> matter and radiation participate in determining spacetime geometry through Einstein’s field equations; that geometry supplies the measuring rule for clocks and rulers and the natural free paths of matter and light.</blockquote>
    </>
  )
}

