# Einstein’s relativity: space, time and gravity

## An illustrated guide for the Frontier and Beyond

**Level:** high school. No calculus is required for the main explanations. Optional equations show how the ideas become measurable predictions.

**How to read this guide:** read the explanations and diagrams first. Then work through the numbered calculations. The drawings are teaching illustrations, not photographs; effects and sizes are often exaggerated.

---

## The whole story in two sentences

**Special relativity:** space and time are linked, and observers moving relative to one another can disagree about distances, durations and simultaneity while agreeing on the laws of physics and the speed of light in vacuum.

**General relativity:** mass and energy shape spacetime geometry, and that geometry determines both free-fall motion and how much time clocks record along their journeys.

Neither theory says that reality is whatever an observer wishes. They give precise rules connecting different observers’ measurements.

# Introduction — The starting ideas behind the 25 sections

Before studying the effects, we need to ask: **what did Einstein assume, and how do the predictions grow from those assumptions?**

A **postulate** is a starting principle of a theory. A **prediction** is something we work out from the principles and then test. A **theorem** is a result proved mathematically from stated assumptions. Special and general relativity are physical *theories*: mathematics connects their starting ideas to observations.

Special relativity has a standard pair of postulates. General relativity is not normally presented as one universally agreed numbered list of postulates. We will therefore distinguish its guiding principles, its geometric description, and its central law, rather than pretend they are all consequences of one simple assumption.

## A. Special relativity: two postulates

**Our goal:** understand what the two starting principles mean, why they challenge everyday thinking, and how they lead to new rules for space and time.

Read this section in three passes if helpful: first the stories, then the diagrams, then the equations. You do not need to memorize formulas to understand the argument.

### Before the postulates: what exactly are we measuring?

Suppose a light flashes beside you. The flash is an **event**: something that happens at a particular place and time.

To describe it, you might say:

> “The flash occurred 3 metres to the right of my starting point, when my laboratory clock read 2 seconds.”

Another observer may give different position and time coordinates to that same event. The event itself has not changed; its coordinates depend on the measuring system.

A **reference frame** is not just a pair of eyes. Imagine a whole laboratory equipped with rulers and clocks, with instructions for assigning coordinates to events.

Also distinguish:

- **Speed:** how fast position changes.
- **Velocity:** speed together with direction.
- **Acceleration:** a change in velocity—speeding up, slowing down or turning.

A vehicle going around a bend is accelerating even if its speedometer reading stays constant.

### Postulate A1 — The laws of physics are the same in every inertial frame

#### A1.1. First understand “inertial”

An **inertial frame** is a nonrotating frame in which an isolated object, with no force acting on it, remains at rest or travels in a straight line at constant speed.

Think of a spacecraft drifting far from significant gravity with its engine off. A loose ball beside it continues drifting rather than suddenly accelerating toward a wall.

A car braking sharply is not an inertial frame. Relative to the car, a loose object appears to accelerate forward even without a forward push on it. A rotating fairground ride is not inertial either.

In special relativity, we first compare inertial frames in flat spacetime. Accelerated journeys can then be analyzed using that framework; acceleration is not forbidden by the theory.

#### A1.2. The smooth-train experiment

Imagine riding in a perfectly smooth train travelling straight at steady speed. Ignore bumps, sound and external vibrations. Close the blinds.

You toss a ball straight upward. It returns to your hand because it already shares the train's forward motion.

```text
Your description inside the train:

             ball
              ↑↓
             hand

Platform description of the same toss:

          •  •  •
       •           •       ball moves forward as it rises and falls
    hand → → → → → hand
```

You can drink water, operate a pendulum or run electrical experiments. Nothing about the steady motion alone reveals a special state called “absolute movement.”

You can find the train's speed **relative to the platform** by looking outside. That is a different question.

**The postulate says that no inertial frame is selected by the physical laws as the one true resting frame of the universe.**

#### A1.3. Same laws does not mean identical numbers

Imagine two spacecraft passing each other:

```text
In A's frame:     [A at rest]           [B] →

In B's frame:     ← [A]                 [B at rest]
```

A measures B as moving. B measures A as moving. Their numbers differ, but their descriptions must follow the same laws and translate consistently into each other.

An everyday analogy: the same journey can be described in miles or kilometres. The numbers differ, but they describe one physical journey. Relativity involves a deeper change than a unit conversion, but the distinction between a description and the physical event remains useful.

The postulate also does not mean that any two experiments have identical outcomes regardless of their setup. Dropping a ball and throwing it are different experiments. The claim concerns identical physical setups described in different inertial laboratories.

#### A1.4. Can motion ever be detected internally?

**Relative uniform motion:** not as an absolute state, using only the isolated laboratory's internal physics.

**Acceleration or rotation:** yes. An accelerometer can detect an engine's push, and a gyroscope can reveal rotation.

So the first postulate is not “all motion is undetectable.” It is a statement about the equal status of inertial frames.

> **A1 in one sentence:** no inertial laboratory has a privileged claim to absolute rest, and all use the same physical laws.

### Postulate A2 — Vacuum light speed is the same for every inertial observer

#### A2.1. What c means

The speed of light in vacuum is:

\[
c=299{,}792{,}458\text{ metres per second}.
\]

For easy calculations, use **300,000 kilometres per second**.

“Light” here includes all electromagnetic radiation: radio waves, infrared, visible light and X-rays. In vacuum, they share the same invariant propagation speed c.

In modern units, the metre is defined using this fixed numerical value. That definition is not the experimental proof of relativity. The tested physical claim is that one consistent invariant-speed framework describes experiments in different states of motion.

#### A2.2. Why this is unlike throwing a ball

A train moves at 20 m/s relative to a platform. You throw a ball forward at 10 m/s relative to the train. The platform measures approximately:

\[
20+10=30\text{ m/s}.
\]

That approximation is extraordinarily accurate at these everyday speeds.

Now replace the ball with a flash from a torch. You measure the light at c. The platform observer also measures that light at c—not c + 20 m/s.

Even a source moving at a substantial fraction of c does not give its emitted light an extra dose of forward speed.

![Train and platform measurements of the same vacuum light speed.](relativity-diagrams/02-speed-of-light.png)

**What can change?** The measured frequency, wavelength and energy of the light can differ. The invariant vacuum speed does not require everyone to agree on the colour of a beam.

#### A2.3. How can someone measure light speed?

A simple method uses one clock and a mirror:

```text
   clock + emitter                              mirror
         A -------------------------------------- B
           light goes out, reflects, comes back
```

If the mirror is at rest a distance L away in the laboratory and the measured round-trip time is Δt:

\[
c=\frac{2L}{\Delta t}.
\]

For L = 150 metres:

\[
\Delta t\approx\frac{300}{3.00\times10^8}
=10^{-6}\text{ seconds}=1\text{ microsecond}.
\]

To assign times to events at two different locations, the laboratory needs synchronized clocks. Einstein's standard procedure is to send a light signal from A to B and back, and assign the reflection at B the midpoint time between sending and receiving at A.

For example, if A sends at 0 microseconds and receives the reflection at 1 microsecond, it assigns the reflection event a time of 0.5 microseconds.

This is called **Einstein synchronization**. It gives the usual equal one-way light speeds in opposite directions. Round-trip speed can be measured directly with one clock; a one-way speed assignment additionally involves a synchronization convention. Our guide uses the standard Einstein convention throughout.

#### A2.4. What the postulate does not say

- Light need not travel at c through glass or water. Matter changes its propagation.
- c is not the speed of the source plus an emission speed.
- The time for an image to reach your eyes is not the same thing as the time an event happened.
- An observer cannot ride alongside a photon in a valid inertial rest frame.

> **A2 in one sentence:** all inertial laboratories obtain the same vacuum light speed, independent of how the source moves.

### A3. Why keeping both postulates changes our idea of time

Here is the conflict with the old picture.

Suppose the platform measures a light pulse travelling at c while a train follows it at speed v. If everyone used one universal time and the old transformation of distances, the train would measure the pulse pulling ahead at c − v.

For v = 0.6c, that would be 0.4c. But Postulate A2 says the train measures c too.

We cannot keep all three ideas:

1. Equal-status inertial frames.
2. The same vacuum light speed in each frame.
3. Universal time combined with the old rules for space and speed addition.

Einstein retained the first two and replaced the third.

**The important point is not that a clock somehow notices motion and chooses to slow down. Space and time measurements must transform together so that the same physical light propagation obeys the same laws in both frames.**

### A4. A clock story that shows the new rule

Put two mirrors a distance L apart and let a light pulse bounce vertically between them.

- In the clock's own frame, an upward half-tick takes L/c.
- In a frame where the clock moves sideways, the light takes a longer, diagonal route to reach the moving upper mirror.
- The light still travels at c, so that frame assigns more time to the half-tick.

![The same half-tick described by a vertical and a diagonal light path.](relativity-diagrams/03-light-clock.png)

This gives:

\[
\Delta\tau=\Delta t\sqrt{1-v^2/c^2}.
\]

Here Δτ is the clock's own elapsed time and Δt is the duration in the frame in which it moves. Section 4 derives the equation using Pythagoras.

For v = 0.6c:

\[
\sqrt{1-0.6^2}=\sqrt{0.64}=0.8.
\]

If that frame measures 10 seconds between two ticks at the clock, the moving clock records:

\[
10\times0.8=8\text{ seconds}.
\]

Why must this apply to atomic clocks and bodies too? If different ideal clock designs had incompatible motion-dependent rates, comparing them internally could reveal a privileged inertial frame. The physical laws, including the laws governing clocks, must be consistent with the postulates.

### A5. Why different observers disagree about simultaneity

Place an emitter exactly halfway between two detectors fixed to a laboratory. It emits one pulse left and one pulse right. Because the distances are equal and both pulses travel at c, the laboratory assigns the two arrival events the same time.

Now describe that apparatus from a frame moving to the right relative to it. The whole apparatus moves left in the new frame. The right detector moves toward the right-going pulse, while the left detector moves in the same direction as the left-going pulse, which must catch up with it. In that frame, the right pulse arrives first.

The two frames disagree about which distant events are simultaneous. They do not disagree about what happens at either detector.

**This is not simply one observer receiving an image later. It is a disagreement in assigned event times after each frame uses its own clock network.**

Without this relativity of simultaneity, the apparently symmetric claims that each inertial observer measures the other's moving clock as slow would be inconsistent. Their clock comparisons pair different distant events.

### A6. The mathematical bridge: Lorentz transformations

With the postulates and standard assumptions that empty space has no special location or direction and that frame changes are consistent, we obtain rules called the **Lorentz transformations**.

For motion along one spatial direction:

\[
x'=\gamma(x-vt),\qquad
 t'=\gamma\left(t-\frac{vx}{c^2}\right),
\qquad
\gamma=\frac{1}{\sqrt{1-v^2/c^2}}.
\]

The unprimed coordinates belong to one frame; the primed coordinates belong to the frame moving at v. Their origins coincide at t = t′ = 0.

You do not need to memorize these equations. Notice their structure:

- The new position depends on old position **and time**.
- The new time depends on old time **and position**.
- This mixing preserves the vacuum light speed.

At ordinary speeds, γ is almost 1 and the corrections are tiny. The familiar everyday rules are recovered approximately, not thrown away.

### A7. What is not relative: the spacetime interval

If measurements change, is there anything solid underneath them? Yes.

For two events in one spatial dimension, define:

\[
\Delta s^2=c^2\Delta t^2-\Delta x^2.
\]

Observers using inertial frames agree on this **spacetime interval**, even when they disagree on Δt and Δx. The minus sign distinguishes spacetime geometry from ordinary Pythagoras.

**Worked example.** In one frame, two events on a moving clock's worldline are separated by 5 seconds and 3 light-seconds of distance. A light-second means the distance light travels in one second.

Then:

\[
\Delta s^2=(5\text{ light-seconds})^2-(3\text{ light-seconds})^2
=16\text{ (light-seconds)}^2.
\]

The interval corresponds to 4 light-seconds. For the clock moving uniformly between the events, its elapsed time is:

\[
\Delta\tau=\frac{\sqrt{\Delta s^2}}{c}=4\text{ seconds}.
\]

In that clock's rest frame, the events occur at the same position and 4 seconds apart. Both descriptions give the same interval. The interval between endpoints equals c times elapsed time for this straight, inertial worldline; a clock taking a different, accelerated route requires adding the proper-time contributions along its actual path.

> The theory does not say “nothing is absolute.” It identifies which quantities depend on the frame and which are invariant.

### A8. The chain from principles to predictions

```text
Equal-status inertial frames + invariant vacuum light speed
                             ↓
Coordinates of space and time transform together
                             ↓
Relativity of simultaneity
Time dilation and length contraction
Relativistic velocity addition
                             ↓
With conservation laws: relativistic energy and momentum
```

The light-speed postulate is a starting point. Time dilation is a consequence. Rest energy E₀ = mc² follows within relativistic dynamics using additional physical structure, including energy and momentum conservation.

**Understanding check:** a sealed spacecraft drifts steadily. Can an internal experiment determine its absolute speed through empty space? **No.** Can it detect an engine firing? **Yes.** Does a forward light pulse travel at c plus the spacecraft's speed in another inertial frame? **No.**

## B. General relativity: the foundations and the extra law

**Our goal:** understand why a theory about clocks and motion becomes a theory of gravity, and which new physical ingredients Einstein had to add.

Special relativity gives the rules of flat spacetime. General relativity keeps its local structure but allows spacetime geometry itself to vary and evolve.

There is no single canonical numbered list of general-relativity postulates comparable to the usual two postulates of special relativity. The foundations below are a teaching route through the theory, not a claim that Einstein wrote these exact numbered statements or that each is logically independent.

### Before the foundations: what was unusual about gravity?

A magnet strongly attracts an iron object but not an ordinary wooden one. An electric field accelerates objects differently depending on their electric charge and mass.

Free fall has a remarkable universality. Neglect air resistance and other forces: small objects of different materials, released together with the same initial motion, follow the same fall trajectory to high precision.

Newton's equations already express this. Distinguish two roles for mass:

- **Gravitational mass:** how an object couples to gravity.
- **Inertial mass:** how strongly it resists acceleration by an applied force.

Schematically:

\[
F_{\rm gravity}=m_{\rm gravitational}g,
\qquad F=m_{\rm inertial}a.
\]

Combining them gives:

\[
a=\frac{m_{\rm gravitational}}{m_{\rm inertial}}g.
\]

Experiments show this ratio is universal to very high precision. With the conventional common mass scale, the masses are equal and a = g.

Einstein asked what this universality was telling us. **Perhaps free fall reflects a common geometry rather than an ordinary material-dependent force.**

### Foundation B1 — Universality of free fall and the equivalence principle

#### B1.1. What “universality of free fall” actually says

Release a small iron ball and a small wooden ball side by side, initially at rest relative to each other. In a vacuum, their different compositions do not require different gravitational accelerations at the same location.

The phrase **test object** means we neglect the object's own effect on the background geometry. We also neglect complications such as spin, finite size, air resistance and electromagnetic forces.

The same location and initial motion matter. Two objects at different heights can accelerate differently because they sample different parts of the gravitational setting.

Universality of free fall is often called the **weak equivalence principle**. Einstein's equivalence principle goes further by including the local laws of nongravitational physics, such as the laws governing light and atomic clocks.

#### B1.2. The falling-elevator story

Imagine a small, windowless elevator in free fall. For this thought experiment, ignore air resistance and any eventual collision with the ground.

You release a ball beside you. You, the ball and the elevator all fall together. Relative to you, the ball appears to float.

```text
Description from the ground:      Description inside the elevator:

       [you  • ball]                       you  • ball
              ↓
       elevator falls                     ball floats nearby
```

A spring scale supporting you would read approximately zero because it no longer needs to push upward to keep you at fixed height.

This is **weightlessness**, not the absence of Earth's gravitational influence. Astronauts in orbit are weightless for the same basic reason: they and their spacecraft are freely falling together.

Locally, the freely falling laboratory resembles a freely drifting laboratory far from gravitating bodies.

#### B1.3. The accelerating-rocket story

Now imagine a rocket far from planets. Its engine accelerates the floor upward toward your feet. The floor pushes on you and you feel weight.

If you release a ball, it is no longer pushed by the floor. The floor accelerates toward it, so inside the rocket the ball appears to fall downward.

![Local correspondence between a supported Earth laboratory and an accelerating rocket.](relativity-diagrams/08-equivalence-principle.png)

With suitable acceleration, local experiments resemble those in a laboratory supported on Earth.

A useful reversal of everyday thinking is:

> On Earth, the floor prevents your natural free fall. In the rocket, the accelerating floor prevents you from drifting freely. In both cases, the floor pushes on you.

#### B1.4. The principle stated more carefully

**In a sufficiently small, freely falling, nonrotating laboratory, nongravitational experiments follow the laws of special relativity, independent of the laboratory's position and time and of its uniform motion.**

“Nongravitational experiments” includes experiments with atoms, chemistry, electrical circuits and light. It excludes an extended experiment specifically designed to detect tidal gravity.

This brings together three ideas:

- Freely falling test bodies share the same local motion.
- A local freely falling laboratory has the special-relativistic laws, without a preferred uniform velocity.
- Those local laws do not change just because the laboratory is at a different place or epoch.

These are statements about local physical laws. They do not imply that a clock held on the ground and one held high above it must accumulate equal time when compared across different locations.

#### B1.5. Why the word “local” is not a loophole

Imagine two balls floating freely inside a very wide falling elevator. Both fall toward Earth's centre, so they gradually drift toward each other. A ball above another can instead move farther from it because the lower ball falls more strongly.

These are **tidal effects**. They reveal differences between nearby free-fall paths.

A smaller laboratory and a shorter experiment make these differences harder to detect. In the ideal limit of a sufficiently small region around a freely falling observer, special relativity gives the local description. Across a finite region, curvature can remain measurable.

```text
One tiny freely falling laboratory:
  gravity can be removed from the local inertial description

Comparison across an extended region:
  tidal differences can remain and reveal curvature
```

The equivalence principle therefore does not say that a rocket generates Earth's curved spacetime or that all gravitational phenomena can be erased by falling.

#### B1.6. Why light and clocks must join the story

If equivalence applied only to falling stones but failed for light or atomic transitions, an observer could use an optical or atomic experiment to distinguish the supposedly equivalent local laboratories.

So the principle points toward a common description of motion, light and clocks.

For example, consider an upward-accelerating rocket. During the time a light pulse travels from floor to ceiling, the ceiling gains speed. It receives the pulse redshifted. The corresponding stationary laboratory in gravity must exhibit a related gravitational frequency shift.

This guides us toward gravitational time comparisons—but does not uniquely derive the full gravitational theory. We still need geometry and the field equations.

### Foundation B2 — One spacetime metric governs clocks, rulers and light

#### B2.1. Coordinates are addresses, not measurements by themselves

A street address tells you where a house is, but the difference between house numbers does not necessarily equal the distance between the doors.

Similarly, spacetime coordinates label events. We need an additional rule to translate coordinate differences into actual readings of clocks and rulers.

That rule is the **metric**.

On a simple flat map, distance comes from Pythagoras:

\[
\text{distance}^2=(\text{eastward change})^2+(\text{northward change})^2.
\]

In flat spacetime, the corresponding one-dimensional interval is:

\[
\Delta s^2=c^2\Delta t^2-\Delta x^2.
\]

The minus sign matters. Time is linked to space, but is not just a fourth ordinary spatial direction.

#### B2.2. From one flat rule to a varying geometric rule

In special relativity, we can use one global inertial coordinate system with the same flat measuring rule everywhere.

In curved spacetime, we generally cannot extend that single inertial description across the whole region. The metric can depend on location and time.

In suitable coordinates, part of the rule for stationary clocks can look like:

\[
\text{local clock time}=(\text{position-dependent factor})
\times\text{coordinate time}.
\]

This is a teaching description of one part of the metric—not the full metric for moving objects. Motion and spatial geometry also enter the complete rule.

**The varying factor is not a defect in the clock. It is the relationship between its physically measured time and the coordinate labels.**

#### B2.3. How different elapsed times can both be correct

Imagine a hypothetical static geometry with a stationary-clock factor of 0.80 at A and 0.90 at B. These large differences are not an Earth example.

For a coordinate interval of 10 seconds:

\[
\text{A records }10(0.80)=8\text{ seconds},
\]

\[
\text{B records }10(0.90)=9\text{ seconds}.
\]

A local person at A still experiences eight ordinary seconds, and a local person at B experiences nine ordinary seconds. Neither can compare against a universal clock standing outside spacetime. The difference is established by a physical comparison between the locations.

Changing time coordinates may change the written factors, but it cannot remove a properly defined comparison of clock readings or received signal frequencies.

#### B2.4. What happens around Earth?

Outside an ideal spherical, nonrotating Earth, a stationary clock obeys:

\[
d\tau=dt\sqrt{1-\frac{2GM}{rc^2}}.
\]

Here r is distance from Earth's centre, M is Earth's mass, G is the gravitational constant and c is light speed. The clock records dτ; dt is a shared coordinate interval in the standard stationary description.

At larger r, the factor is larger. The higher stationary clock therefore accumulates more time.

This is where the explanation of height-dependent clock rates comes from: **a metric obtained from the gravitational field equations, applied to specified stationary worldlines**. The small-height formula gh/c² comes later as an approximation.

You do not need to derive the square-root formula at this stage. Its full derivation requires the mathematics of Einstein's equations. Section 15 shows how to use it and how it connects to the simpler near-Earth calculation.

#### B2.5. Is spacetime a physical fabric?

Not a material cloth or an invisible fluid. “Geometry” here means the physical relationships measured by clocks, rulers, light signals and freely falling bodies.

A rubber-sheet illustration can suggest curved geometry but cannot explain time by itself. It also misleadingly uses an external downward gravity to make the sheet sag.

The metric lets us make predictions without assuming any such sheet or an extra external dimension.

### Foundation B3 — Free test bodies follow geodesics

#### B3.1. From straight-line inertia to geometric free fall

In flat spacetime, an isolated object moves at constant velocity. General relativity extends that idea: in curved spacetime, an ideal free test body follows a **geodesic**.

A familiar geometric analogy is a great-circle route on Earth. It can look curved on a flat map, but it is locally straight along the spherical surface. This is only an analogy—spacetime uses a different metric—but it shows why “looks curved on a map” need not mean “a force is turning it away from its natural route.”

Do not simply define a timelike geodesic as the shortest elapsed-time route. In a small enough region it locally maximizes proper time between nearby fixed events compared with alternative timelike paths; globally, the situation can be more complicated. For now, **natural free-fall path** is the useful definition.

#### B3.2. The falling stone and the orbiting astronaut

A dropped stone and an orbiting satellite both approximately follow spacetime geodesics. They have different initial velocities, so they follow different paths.

The stone reaches the ground. The satellite's sideways speed lets its falling path keep going around Earth.

Neither requires a supporting surface while in ideal free fall. Air drag, thrust and other nongravitational influences would move them away from geodesic motion.

#### B3.3. Why standing still requires a push

A clock held on a tower remains at fixed height because the tower continuously pushes upward. Without that support, it would follow a falling path.

![Supported and freely falling clocks have different accelerometer readings.](relativity-diagrams/09-supported-and-falling.png)

An onboard accelerometer reads approximately:

| Situation | Accelerometer reading near Earth |
|---|---:|
| Resting on a shelf | 9.81 m/s² |
| Falling freely, with negligible drag | 0 m/s² |

That can feel backwards: the falling clock changes speed relative to the ground, while the shelf clock does not. The key is that an onboard accelerometer measures **proper acceleration**, the departure from free fall, not merely a change of coordinate position per second.

General relativity does not deny the practical usefulness of saying “the stone accelerates downward at g.” It distinguishes that Earth-coordinate description from what an instrument travelling with the stone measures.

#### B3.4. Does the tower's push cause the time difference?

Not as a direct clock-slowing mechanism. The push keeps a clock on a stationary worldline. The metric tells us the elapsed time along that worldline.

Changing the support from a shelf to a cable would not change an ideal clock's rate at the same stationary location. Temperature, vibration and other practical disturbances must of course be controlled in real experiments.

If the clocks are released instead, their heights and velocities change. We must calculate their new worldlines; the formula for two stationary clocks no longer describes the whole experiment.

#### B3.5. What about light?

Freely propagating light follows **null geodesics** in the geometric-optics limit, where describing a beam as rays is appropriate. Diffraction and interference need a wave treatment.

“Null” refers to zero spacetime interval along a light path. It does not imply the existence of a photon rest frame or describe a photon's experience.

A beam can therefore bend near a star without photons needing nonzero rest mass. Its natural route is determined by spacetime geometry.

#### B3.6. What this foundation gives us—and what it does not

Geodesic motion answers:

> If we know the geometry and an object's initial position and motion, what free-fall path does it follow?

It does not answer:

> Which geometry does Earth produce?

For that, we need the field equations. In a fuller treatment, geodesic motion is connected to the matter laws and local energy–momentum conservation, rather than being a wholly unrelated extra rule.

### Foundation B4 — Physical predictions must not depend on coordinate labels

#### B4.1. Different maps, same physical events

A town can be mapped using a square grid, latitude and longitude, or distances and directions from its railway station. The map coordinates differ; the distance measured by a tape between two buildings does not change.

Likewise, we may describe an event using coordinates attached to Earth or adapted to a falling observer. The equations must translate consistently so that observable predictions are unchanged.

This requirement is called **general covariance**.

```text
Change the labels describing events
                 ↓
Change the coordinate form of the equations if necessary
                 ↓
Keep the same physical predictions
```

#### B4.2. Coordinate changes are not physical changes

You can choose coordinates in which an accelerating rocket remains at fixed spatial coordinates. That does not switch its engine off. Its accelerometer still detects proper acceleration.

Conversely, freely falling motion can look accelerated in Earth-based coordinates while its onboard accelerometer reads zero.

A coordinate system is a description, not a force acting on an object.

#### B4.3. Can coordinates remove gravity?

They can remove the local inertial appearance of a gravitational acceleration along a freely falling observer's path. They cannot remove genuine spacetime curvature throughout an extended region.

Neighbouring free-fall paths can still exhibit measurable tidal effects. Relabelling them does not change the measured relative acceleration.

This distinction is why **“I can choose a falling frame” does not mean “Earth's gravity is imaginary.”**

#### B4.4. Why general covariance is not the whole theory

Many mathematical descriptions can be written in a coordinate-independent form. This requirement alone does not pick out Einstein's particular gravitational dynamics.

It tells us how to express the physics consistently, but we still need a physical law relating geometry to matter and energy.

### The central extra law — Einstein's field equations relate geometry to energy and momentum

#### B5.1. The missing question

So far we have a powerful structure:

- Local free fall resembles special relativity.
- A metric measures spacetime intervals.
- Freely falling bodies follow natural paths of that metric.
- Coordinate choices must not change physical predictions.

But none of these alone gives the exact geometry outside Earth, the Sun or a merging pair of black holes.

**Einstein's field equations provide the missing gravitational law.**

#### B5.2. Read the equation without being intimidated

\[
G_{\mu\nu}+\Lambda g_{\mu\nu}
=\frac{8\pi G}{c^4}T_{\mu\nu}.
\]

For our purposes, read it as:

> A particular mathematical combination describing spacetime curvature is related to the local energy, momentum, pressure and stress of matter and radiation.

The symbols organize several related equations, not one simple number equalling another.

- **G with subscripts** describes a particular combination of curvature.
- **g with subscripts** is the metric.
- **T with subscripts** describes the matter and radiation content: energy, momentum and stresses.
- **Λ** is the cosmological constant, important in cosmology.
- **G without subscripts** is the universal gravitational constant.
- **c** is vacuum light speed.

The same letters sometimes have different roles in physics. In particular, the metric g with subscripts is **not** the near-Earth acceleration g ≈ 9.81 m/s².

#### B5.3. Why not say that mass alone causes gravity?

Mass contributes rest energy, but general relativity also includes motion, momentum, pressure and stress in the source description. Electromagnetic radiation has energy and momentum even though its photons have zero rest mass.

For Earth, rest-mass energy dominates the everyday gravitational setting, so “Earth's mass shapes spacetime” is a useful first approximation. It is not the most general statement of the theory.

#### B5.4. If space outside Earth is nearly empty, why can it be curved?

The equations relate the local source to a particular combination of curvature—not every possible component of curvature separately. A source-free region need not be flat.

The spacetime surrounding Earth is a solution connected to Earth's presence and to the surrounding conditions. Likewise, gravitational waves can propagate through vacuum.

A loose analogy is the electric field outside a charged object: a place can contain no local charge and still have an electric field. The gravitational equations are different, but the distinction between “no source here” and “no field here” is useful.

#### B5.5. What do we actually do with the field equations?

For an ideal Earth-clock calculation:

1. Model Earth as spherical and nonrotating.
2. Use the appropriate exterior solution, with Earth's mass and the specified surrounding conditions.
3. Read off the metric's rule for stationary clocks.
4. Compare clocks at two radii.
5. For small height differences, simplify the result to the approximate gh/c² expression.

For a changing system such as merging black holes, the geometry evolves. Finding it generally requires numerical calculations rather than one short formula.

The source description alone is not always enough: initial or boundary conditions are needed, including any relevant incoming gravitational radiation. Matter and geometry can influence each other's evolution, so they must be solved consistently together.

#### B5.6. Why accept these equations rather than another guess?

Einstein required consistency with the geometric framework, local conservation and the successful Newtonian limit, among other considerations. But mathematical elegance does not prove a law of nature.

The theory earns its place by successful tests: planetary motion, gravitational redshift, atomic-clock comparisons, light deflection, navigation timing and gravitational waves.

The equivalence principle does not uniquely force this exact equation. The field equations are additional physical content tested against observation.

### B6. The central connection: motion and time have the same geometric origin

This is the main idea to hold onto:

```text
A physical source and appropriate surrounding/initial conditions
                               ↓
        Einstein's field equations determine the geometry
                               ↓
                The metric describes that geometry
                               ↓
      ┌────────────────────────┼────────────────────────┐
      ↓                        ↓                        ↓
Proper time along        Natural free-fall        Natural light-ray
clock worldlines             paths                     paths
      ↓                        ↓                        ↓
Clock comparisons        Orbits and tides       Bending and signal timing
```

Gravitational redshift links the clock and light descriptions: compare photon frequencies using clocks at different stationary locations.

**The theory does not first calculate an ordinary pulling force and then add a separate mechanism that slows clocks. Both predictions come from the same spacetime structure.**

### B7. Why curvature is not a universal clock-speed dial

Curvature is revealed by tidal effects. A clock measures elapsed time along a particular worldline. These are related aspects of geometry, but not interchangeable quantities.

Two differently moving clocks can accumulate different times even in flat spacetime. Clocks stationary at different positions in an accelerating rocket can also have different compared rates without genuine curvature.

For the specific worldlines held stationary above Earth, the metric predicts that the lower clock accumulates less time. That statement is more precise than “more curvature always means a slower clock.”

### B8. How special relativity survives inside general relativity

General relativity does not announce that the two special-relativity postulates were mistakes. In a sufficiently small local freely falling frame, special relativity applies.

Every local vacuum measurement of light speed still gives c. Across a large curved region, however, there may be no single global inertial frame. Coordinate speeds and comparisons of distant clocks require care.

An analogy is Earth's surface: a tiny patch can be treated approximately as flat, even though one flat map cannot preserve all geometric properties of the whole globe. Spacetime is not Earth's surface, but the local-versus-global distinction is similar.

### B9. A final understanding check

**A falling astronaut feels weightless. Has gravity disappeared?** No. Locally they are freely falling; tidal effects can still reveal curvature.

**Can the equivalence principle alone calculate the exact clock difference above Earth?** No. It guides the framework, but the metric from a specified gravitational solution supplies the detailed prediction.

**Does a stationary clock tick slowly because the shelf squeezes its mechanism?** No. The support selects its worldline; geometry determines its proper time.

**Can we erase curvature by changing coordinates?** No. Physical tidal measurements remain.

**Must we assume g is constant?** No. The complete geometric calculation does not require it. Constant g is only a convenient small-region approximation.

> **General relativity in one connected statement:** matter and radiation participate in determining spacetime geometry through Einstein's field equations; that geometry supplies the measuring rule for clocks and rulers and the natural free paths of matter and light.

## C. How this introduction connects to the rest of the guide

| Sections | What you will learn | Starting ideas behind it |
|---|---|---|
| 1–2 | Events, observers, spacetime and proper time | The language needed to state either theory precisely |
| 3–8 | Light speed, moving clocks, simultaneity, lengths, twins and velocity addition | The two special-relativity postulates and their coordinate transformations |
| 9 | Rest energy, momentum and the speed limit for massive objects | Special relativity combined with energy–momentum conservation |
| 10–14 | Equivalence, free fall, curvature and the field equations | The general-relativity foundations and the additional gravitational law |
| 15–17 | Clocks at different heights, redshift and light bending | The metric around a mass, applied to clocks and light |
| 18–19 | Black holes and gravitational waves | Strong-field and dynamical solutions of Einstein's equations |
| 20–25 | Comparison, applications, misconceptions, exercises and vocabulary | Bringing the preceding ideas together |

**Keep this distinction in mind:** the postulates and physical laws are the starting points; time dilation, light bending and the other effects are predictions worked out from them. The rest of the guide now follows that chain in detail.

# Part I — The building blocks

## 1. What is an observer?

In physics, an observer does not have to be a person looking through a telescope. Think of a network of rulers and synchronized clocks used to assign positions and times to events.

An **event** is something happening at a particular place and time: a flash, a collision, or a clock’s thousandth tick.

A **reference frame** is the system used to give those events coordinates.

For example:

- A passenger describes a cup as resting on a train table.
- Someone on the platform describes the cup as moving with the train.

Both descriptions can be correct. “At rest” needs a reference frame.

An **inertial frame** is a nonrotating, freely drifting frame in flat spacetime: an isolated object keeps moving at constant velocity. A smooth train travelling straight at steady speed is an approximate everyday example.

## 2. What is spacetime?

To describe an event, we need three position coordinates and one time coordinate. Spacetime combines these into one four-dimensional description.

This does not mean time is interchangeable with an ordinary spatial direction. Its mathematical role is different. It means that changing an observer’s motion mixes their measurements of space and time.

A clock’s history is its **worldline**.

![Worldlines of a stationary and a uniformly moving object.](relativity-diagrams/01-worldlines.png)

**Reading the diagram:** upward means later time, not a direction in physical space. The vertical worldline stays at one position. The slanted worldline changes position as time passes. Both objects move forward through time.

The time recorded by a clock along its worldline is its **proper time**. This is the actual elapsed time on that clock, not a mistaken appearance.

# Part II — Special relativity

## 3. Einstein’s two starting principles

Einstein introduced special relativity in 1905. Its starting principles are:

1. **The laws of physics are the same in all inertial frames.** No internal experiment reveals a privileged state of uniform motion.
2. **Every inertial observer measures the same speed of light in vacuum:**

\[
c=299{,}792{,}458\text{ metres per second}.
\]

For calculations here, use approximately **300,000 kilometres per second**.

The second principle is surprising. If you throw a ball forward from a moving train, its speed relative to the platform is approximately the train’s speed plus its speed relative to you. Light does not follow that everyday addition rule.

![Both train and platform observers measure emitted light at c in either direction.](relativity-diagrams/02-speed-of-light.png)

A train passenger measuring a light beam obtains c. A platform observer measuring the same beam also obtains c—not c plus the train’s speed.

**Measuring is not simply watching an image arrive.** Observers account for signal travel time using their own frame’s clocks and rulers.

### How can both measure the same light speed?

Speed is distance divided by time. If everyone had to agree on distance, duration and simultaneity, the result would be impossible.

Einstein’s solution is that those measurements are not all universal. They transform together so that vacuum light speed is the same for every inertial observer.

At walking and driving speeds, the differences are too small to notice. Near light speed, they become substantial.

## 4. Why a moving clock records less time: the light clock

Imagine two mirrors, one directly above the other. A light pulse bounces between them. One full round trip is a tick.

In the clock’s own frame, light travels vertically. In a frame where the clock moves sideways, the pulse follows a diagonal path to meet the moving upper mirror.

![A vertical light path in the clock frame and a longer diagonal path in the laboratory frame.](relativity-diagrams/03-light-clock.png)

The diagonal path is longer, but the light still travels at c. Therefore the laboratory assigns more time to that half-tick than the clock itself does.

**This is not just a delay in seeing the clock. It is a difference in the time assigned to the same two events: emission and arrival at the upper mirror.**

### Deriving the time-dilation equation with Pythagoras

Let:

- L be the mirror separation, perpendicular to the motion.
- Δτ be the half-tick duration in the clock’s own frame.
- Δt be the half-tick duration in the laboratory.
- v be the clock’s laboratory speed.

In the clock’s own frame:

\[
L=c\Delta\tau.
\]

In the laboratory, the light’s diagonal distance is cΔt, the horizontal distance is vΔt, and the vertical distance is L. Thus:

\[
(c\Delta t)^2=L^2+(v\Delta t)^2.
\]

Replace L by cΔτ and rearrange:

\[
(c^2-v^2)(\Delta t)^2=c^2(\Delta\tau)^2.
\]

Therefore:

\[
\boxed{\Delta\tau=\Delta t\sqrt{1-\frac{v^2}{c^2}}}.
\]

The same factor applies to a full tick. It applies to other ideal clocks too—not just light clocks. Otherwise, comparing different clock designs could identify a preferred inertial frame.

### Worked example: a spacecraft at 0.8c

Suppose a laboratory measures a spacecraft travelling at 80% of light speed for 10 seconds:

\[
\sqrt{1-0.8^2}=\sqrt{0.36}=0.6.
\]

So the spacecraft clock records:

\[
\Delta\tau=10\times0.6=\boxed{6\text{ seconds}}.
\]

The traveller experiences six normal seconds. Their body and onboard clocks do not seem slowed to them.

### Don’t both observers say the other clock runs slowly?

For two inertial observers passing each other, yes—when each uses clocks synchronized in their own frame.

There is no contradiction because **they disagree about which distant events are simultaneous**. They are not applying the two claims to an identical set of paired events.

If the clocks separate and later reunite, their complete worldlines decide the final readings. We will calculate an example shortly.

## 5. “At the same time” is not universal

Suppose two flashes occur at different places. Observers at rest relative to one another can synchronize clocks and decide whether those flashes happened simultaneously.

An observer moving relative to them can disagree, even after allowing for the time light takes to reach them.

![Different simultaneity lines in a spacetime diagram.](relativity-diagrams/04-simultaneity.png)

The blue line connects events simultaneous in frame S. The orange line connects events simultaneous in a frame S′ moving to the right. Events A and B share a time in S, but not in S′.

### A small calculation

The time-coordinate transformation is:

\[
t'=\gamma\left(t-\frac{vx}{c^2}\right),
\qquad
\gamma=\frac{1}{\sqrt{1-v^2/c^2}}.
\]

For two events:

\[
\Delta t'=\gamma\left(\Delta t-\frac{v\Delta x}{c^2}\right).
\]

Suppose S says the flashes are simultaneous, so Δt = 0, and they are 300,000 km apart—approximately one light-second. Let S′ move at 0.6c, for which γ = 1.25.

Then:

\[
\Delta t'\approx1.25(0-0.6\text{ seconds})
=\boxed{-0.75\text{ seconds}}.
\]

If event B is farther in the positive x direction, S′ assigns B a time about 0.75 seconds earlier than A.

**This does not allow cause and effect to reverse.** These two flashes are too far apart to influence one another at light speed or slower within their time separation. All inertial observers agree on the order of events connected by an ordinary causal signal.

## 6. Length contraction: moving objects have different measured lengths

A rod’s **proper length**, L₀, is its length in its rest frame.

A frame in which it moves measures its length along the direction of motion as:

\[
\boxed{L=L_0\sqrt{1-\frac{v^2}{c^2}}=\frac{L_0}{\gamma}}.
\]

To measure a moving rod’s length, record both endpoint positions **at the same time in your frame**. The relativity of simultaneity is essential here.

![A 10-metre rod at rest and its 6-metre measured length at 0.8c.](relativity-diagrams/05-length-contraction.png)

### Worked example

For a 10-metre rod moving lengthwise at 0.8c:

\[
L=10\times0.6=\boxed{6\text{ metres}}.
\]

The rod is still 10 metres long in its own frame. It is not being mechanically crushed. Its width perpendicular to the motion is not contracted by this formula.

A photograph is another matter: it combines light emitted at different times and can show additional optical distortions. “Measured length” does not simply mean “what a photograph looks like.”

## 7. Why reunited clocks can disagree: the twin journey

Imagine two people starting together on Earth. Ignore gravity for this example.

- One remains in the same inertial frame as Earth.
- The other travels outward at 0.8c for 5 Earth-frame years.
- The traveller turns around and returns at 0.8c for another 5 Earth-frame years.

![Spacetime paths for the stay-at-home clock and travelling clock.](relativity-diagrams/06-twin-journeys.png)

Earth’s clock records:

\[
5+5=10\text{ years}.
\]

On each constant-speed leg, the traveller records:

\[
5\sqrt{1-0.8^2}=5\times0.6=3\text{ years}.
\]

So the travelling clock records:

\[
3+3=\boxed{6\text{ years}}.
\]

When reunited, the traveller has aged four years less.

The outbound distance in the Earth frame is:

\[
0.8c\times5\text{ years}=4\text{ light-years}.
\]

A light-year is a distance, not a time: the distance light travels in one year.

### Why isn’t this perfectly symmetric?

The traveller changes velocity and switches inertial frames to come home. The Earth observer does not. Their histories between departure and reunion are different.

Acceleration is not a magical agent that directly removes years. Its role here is to change the traveller’s worldline. The elapsed times are calculated along the whole paths.

The diagram idealizes the turnaround as instantaneous. A real spacecraft needs a finite turning interval, which must be included in a precise calculation.

**Special relativity can describe acceleration.** Its restriction is flat spacetime, not an absolute ban on accelerated objects or observers.

## 8. Why you cannot simply add speeds near c

If a spacecraft moves at speed v and launches something forward at speed u′ relative to itself, the launch speed in the laboratory is:

\[
\boxed{u=\frac{u'+v}{1+u'v/c^2}}.
\]

For a spacecraft at 0.8c launching a probe at 0.8c relative to the spacecraft:

\[
u=\frac{0.8c+0.8c}{1+0.64}
=\frac{1.6c}{1.64}
\approx\boxed{0.976c}.
\]

Not 1.6c.

If the launched signal is light, put u′ = c:

\[
u=\frac{c+v}{1+v/c}=c.
\]

The formula preserves the invariant speed of light.

## 9. Mass, energy and the light-speed limit

The famous equation:

\[
\boxed{E_0=mc^2}
\]

gives an object’s **rest energy**. Its mass is associated with energy even when it is at rest.

For a massive object moving at speed v:

\[
E=\gamma mc^2,
\qquad K=(\gamma-1)mc^2,
\]

where E is total energy and K is kinetic energy.

![Total energy rises increasingly rapidly as a massive object approaches light speed.](relativity-diagrams/07-energy-and-speed.png)

As v approaches c, γ grows without limit. Accelerating a massive object to c would require unbounded energy.

### Worked example: one gram of rest mass

For m = 0.001 kg:

\[
E_0=0.001(3.00\times10^8)^2
=\boxed{9.00\times10^{13}\text{ joules}}.
\]

That is the rest energy associated with one gram of mass—not a promise that all of it is easily extractable. Nuclear reactions release energy when the total rest mass of their products is smaller than that of their initial system.

### What about photons?

Photons have zero rest mass but nonzero energy and momentum. The general energy relation is:

\[
E^2=p^2c^2+m^2c^4.
\]

For a photon, m = 0, so:

\[
E=pc=hf.
\]

A photon in vacuum travels at c. There is no valid inertial rest frame for a photon, so “what does time feel like to a photon?” is not a question special relativity defines.

# Part III — General relativity

## 10. Why go beyond special relativity?

Special relativity describes physics in flat spacetime. It does not by itself give Einstein’s theory of gravity.

Newton’s theory describes gravitational attraction between masses extremely well in many everyday and astronomical situations. But it does not describe gravity as spacetime geometry.

Einstein’s general relativity, published in 1915, makes the geometry itself part of the physical story. It predicts Newton’s results approximately in weak fields at low speeds, while also predicting effects such as gravitational time dilation, light deflection and gravitational waves.

## 11. The elevator idea: gravity and acceleration

Imagine two closed laboratories:

1. One rests on Earth’s surface.
2. One is far from planets, propelled upward by a rocket.

In the Earth laboratory, release a ball and it falls toward the floor. In the rocket, release a ball and it drifts freely while the accelerating floor catches up to it. Inside, the ball appears to fall toward the floor.

![A supported Earth laboratory and an accelerating rocket give matching local falling-ball experiments.](relativity-diagrams/08-equivalence-principle.png)

If the acceleration is chosen appropriately, small, local experiments give the same results. This is the intuition behind the **equivalence principle**.

### Why “local” matters

Across a large Earth laboratory, free-fall directions converge toward Earth’s centre, and gravity varies with height. A suitably designed tidal experiment detects those differences.

A rocket accelerating through flat spacetime does not create Earth’s spacetime curvature. The equivalence is local—not a claim that all gravitational fields are globally identical to rocket motion.

## 12. Why free fall is the natural motion

Think of an astronaut orbiting Earth. The astronaut is not beyond gravity. They and the spacecraft are falling together, continuously missing the ground because of their sideways motion.

An accelerometer carried in ideal free fall reads zero. An accelerometer resting on a table reads about 1g because the table pushes it away from free fall.

![A supported clock has a support force; a falling clock approximately follows a geodesic.](relativity-diagrams/09-supported-and-falling.png)

General relativity calls the natural free-fall worldline a **geodesic**.

- A freely falling stone approximately follows a geodesic.
- An orbiting satellite approximately follows a geodesic.
- A clock held on a tower does not: the tower pushes on it.

The approximation neglects air resistance and other nongravitational influences.

**A geodesic need not be a straight spatial line.** An orbit can curve through space while being a natural path through spacetime.

The support force does not mechanically slow a tower clock. It keeps the clock on the fixed-height worldline whose elapsed time we want to compare.

## 13. What does “curved spacetime” actually mean?

On a flat sheet, ordinary geometry applies. On Earth’s curved surface, geometry is different: two people travelling north on different meridians can approach one another, even though neither turns sideways relative to their local northward path.

This analogy concerns geometry. Earth’s two-dimensional surface is not spacetime, but it illustrates how natural paths behave differently in a curved setting.

In spacetime, curvature is revealed by **relative acceleration between nearby freely falling objects**, called tidal effects.

![Sideways convergence and radial stretching of nearby free-fall paths near Earth.](relativity-diagrams/10-tidal-effects.png)

Examples:

- Two balls released side by side tend to move closer together because their fall directions converge toward Earth’s centre.
- Two balls released one above the other tend to separate radially because the lower ball falls more strongly.

An observer freely falling in a tiny laboratory can make local gravity seem to disappear, but cannot remove tidal effects over an extended region simply by changing coordinates.

### Why not rely on the rubber-sheet picture?

A heavy ball denting a rubber sheet suggests altered geometry, but the model has limitations:

- It uses an external downward gravity to explain something meant to represent gravity.
- It mainly pictures space, not the time part of spacetime.
- It can misleadingly suggest spacetime must bend into an extra visible dimension.

The real theory specifies relationships among measurable distances, times and free-fall paths. It does not require a literal fabric sagging downward.

## 14. How does matter determine that geometry?

Einstein’s field equations connect spacetime geometry with the distribution of energy, momentum, pressure and stress.

A symbolic version is:

\[
G_{\mu\nu}+\Lambda g_{\mu\nu}
=\frac{8\pi G}{c^4}T_{\mu\nu}.
\]

You do not need to manipulate this equation to follow the guide. Read its structure as:

> **Geometry on the left is related to energy, momentum and stresses on the right.**

The subscripts organize information about different space and time directions. The symbol g with subscripts is the **metric**, not the near-Earth acceleration g. Likewise, G with subscripts is a geometric quantity, not the standalone gravitational constant G.

The practical sequence is:

1. Describe the physical system, such as an approximately spherical Earth.
2. Find an appropriate spacetime geometry by solving Einstein’s equations with suitable conditions.
3. Use that geometry to calculate free-fall paths, light paths and clock readings.

Spacetime outside Earth can be curved even where there is almost no local matter. The geometry is part of the global gravitational solution, not simply a reading of the local matter density.

## 15. Why does the higher clock tick faster?

A clock measures proper time along its worldline. The metric is the rule that converts changes in coordinates into actual time and distance readings.

For clocks held stationary outside an ideal spherical, nonrotating Earth, that rule includes:

\[
\boxed{d\tau=dt\sqrt{1-\frac{2GM}{rc^2}}}.
\]

The symbols mean:

- dτ: elapsed time on the local clock.
- dt: a shared coordinate-time interval used for comparison.
- r: distance from Earth’s centre.
- M: Earth’s mass.
- G: universal gravitational constant.
- c: speed of light.

This is part of the **Schwarzschild metric**. The coordinate time is chosen to match a stationary clock very far away; it is not a universal physical time.

As r increases, the fraction being subtracted becomes smaller. The square-root factor gets larger. Therefore a higher stationary clock records more elapsed time for the same coordinate interval.

**This is a prediction from spacetime geometry, without assuming a constant gravitational acceleration.**

![Higher stationary clocks accumulate more time; the difference grows approximately linearly with small height differences.](relativity-diagrams/11-height-and-time.png)

### How do we compare clocks without a universal clock?

For this stationary situation, the spacetime has a time-translation symmetry: its gravitational setting does not change from one moment to the next. This supplies a consistent coordinate system for comparing the two stationary worldlines.

Operationally, send light signals between the clocks and compare their frequencies, or reunite clocks while accounting for their transport. The predictions are measurable, not merely coordinate labels.

### Why does g appear in simpler formulas?

For Earth’s weak field and a small height difference h, the metric result simplifies to:

\[
\boxed{\frac{\text{upper rate}-\text{lower rate}}{\text{lower rate}}
\approx\frac{gh}{c^2}}.
\]

Here g ≈ GM/r² is a useful local approximation. It varies with height; over a building-sized distance the variation is tiny.

The logic is **spacetime geometry first, approximate g-based formula second**.

### Worked example: 100 metres higher

Use g = 9.81 m/s², h = 100 m and c ≈ 3.00 × 10⁸ m/s:

\[
\frac{gh}{c^2}
=\frac{9.81\times100}{9.00\times10^{16}}
\approx1.09\times10^{-14}.
\]

Over 86,400 seconds, approximately one day:

\[
\Delta\tau\approx86{,}400\times1.09\times10^{-14}
=9.42\times10^{-10}\text{ seconds}.
\]

So the higher clock gains about:

\[
\boxed{0.94\text{ nanoseconds per day}}.
\]

Neither person feels their own time behaving strangely. Differences appear when their clocks are compared.

### Does more curvature always mean slower time?

No. Curvature concerns tidal effects; clock readings depend on entire worldlines and the geometry along them. Moving clocks can disagree even in flat spacetime, and accelerating observers in flat spacetime can compare clocks with different rates.

For the particular case of stationary clocks outside Earth, the metric predicts that lower clocks accumulate less time. That is more precise than saying “curvature slows everything.”

## 16. Why light changes frequency with height

Let a lower stationary clock send light upward. An upper stationary observer measures a lower frequency: **gravitational redshift**.

For small height differences near Earth:

\[
\frac{f_{\rm upper}}{f_{\rm lower}}
\approx1-\frac{gh}{c^2}.
\]

This is another way to compare clock rates. The upper observer receives the lower clock’s regularly emitted pulses at a rate below the ticking rate of their own identical clock.

Because photon energy is E = hf, the upper observer also assigns a lower energy to each photon than the lower emitter did.

This does not mean light slows below c locally in vacuum. Local vacuum measurements still give c. **Frequency and energy change between these observers, not the locally measured vacuum light speed.**

Nor is this just a fixed travel delay. Equal delays added to every pulse would not change their spacing.

## 17. Why light bends if photons have no rest mass

A common question is: “If photons have zero rest mass, how can gravity affect them?”

General relativity does not require a Newtonian force pulling a massive particle to explain light’s trajectory. Light follows the geometry too: its free path is a **null geodesic**.

![Schematic bending of a light path near the Sun.](relativity-diagrams/12-bending-light.png)

“Null” means the spacetime interval along an infinitesimal light path is zero. It does not mean the photon has a rest frame or an experience of time.

A light ray can look bent in a spatial map because its natural spacetime path passes through curved geometry.

### A real scale: light grazing the Sun

For a weak field, the total deflection is approximately:

\[
\alpha\approx\frac{4GM}{bc^2},
\]

where b is the ray’s impact parameter—approximately its closest distance from the Sun’s centre for this estimate.

For a grazing ray, b is about the Sun’s radius, 6.96 × 10⁸ m. Using GM ≈ 1.327 × 10²⁰ m³/s²:

\[
\alpha\approx
\frac{4(1.327\times10^{20})}
{(6.96\times10^8)(9.00\times10^{16})}
\approx8.47\times10^{-6}\text{ radians}.
\]

One radian is about 206,265 arcseconds, giving:

\[
\alpha\approx\boxed{1.75\text{ arcseconds}}.
\]

This is a tiny angle: one degree contains 3,600 arcseconds. The drawing is enormously exaggerated.

A galaxy or galaxy cluster can similarly bend background light, producing **gravitational lensing**: distorted arcs, magnification or multiple images of a source.

## 18. Black holes: when the geometry becomes extreme

For an ideal nonrotating black hole, the event horizon has radius:

\[
\boxed{r_s=\frac{2GM}{c^2}}.
\]

For one solar mass:

\[
r_s\approx
\frac{2(1.327\times10^{20})}{9.00\times10^{16}}
\approx2.95\times10^3\text{ m}
=\boxed{2.95\text{ km}}.
\]

This does not mean the Sun is a black hole. Its actual radius is vastly larger. It says that a nonrotating black hole with the Sun’s mass would have an approximately 3-kilometre horizon radius.

The horizon is a causal boundary: once inside, future-directed light paths cannot reach the distant exterior.

### Does time stop at the horizon?

Not on an infalling person’s own clock. For a sufficiently large black hole, they can cross the horizon after a finite amount of proper time without a local clock malfunction.

Signals from the infaller become increasingly delayed, redshifted and faint for a distant observer. Popular descriptions of a person “frozen forever” leave out that fading signal.

A clock held stationary closer and closer to the horizon has a smaller rate relative to the distant time coordinate. But **no physical observer can remain stationary exactly at the horizon** in this nonrotating model; the required supporting acceleration grows without bound as the horizon is approached.

Do not interpret the stationary-clock formula as a description of a stationary person inside the horizon.

## 19. Gravitational waves: changing geometry that travels

General relativity predicts propagating disturbances in spacetime geometry: **gravitational waves**. In vacuum they travel at c.

A passing wave changes the relative separations of freely falling test objects in a characteristic pattern.

![An exaggerated ring of free test objects alternately stretched in perpendicular directions.](relativity-diagrams/13-gravitational-waves.png)

In the illustrated polarization, the ring stretches horizontally while squeezing vertically, then the pattern reverses. The test objects are not being pushed by sound or electromagnetic radiation.

Merging black holes and neutron stars can generate strong gravitational waves. Detectors such as LIGO and Virgo measure extraordinarily small changes in the relative lengths of perpendicular arms.

### How small is small?

A wave’s strain is roughly:

\[
h\sim\frac{\Delta L}{L}.
\]

Here h means **strain**, not height as in our tower calculation. Symbols have different meanings in different contexts.

For a strain of 10⁻²¹ and an arm length of 4,000 m, the characteristic length-change scale is:

\[
\Delta L\sim hL
=10^{-21}\times4{,}000
=\boxed{4\times10^{-18}\text{ m}}.
\]

This is an order-of-magnitude illustration; the exact detector response depends on wave direction and polarization.

# Part IV — Putting both theories together

## 20. Special versus general: a comparison

| Question | Special relativity | General relativity |
|---|---|---|
| What geometry is used? | Flat spacetime | Spacetime can be curved and dynamical |
| What is central? | Invariant light speed and relations between space/time measurements | Gravity as spacetime geometry |
| Can it describe moving clocks? | Yes | Yes |
| Can it describe accelerated objects? | Yes, in flat spacetime | Yes |
| Does it predict gravitational time dilation? | Acceleration-related clock effects can be described in flat spacetime; Earth’s gravitational geometry requires GR | Yes |
| What happens locally in free fall? | Its laws apply in an ideal local inertial frame | It reduces locally to special relativity, with tidal effects appearing across a finite region |

General relativity does not discard special relativity. It contains its local spacetime structure.

## 21. A practical example: navigation satellites

Satellite clocks are affected by both motion and gravitational position.

For GPS satellites, approximate contributions relative to a standard Earth-surface reference are:

- **Orbital motion:** about 7 microseconds per day slower.
- **Higher gravitational position:** about 46 microseconds per day faster.
- **Net:** about 38 microseconds per day faster, using more precise unrounded values.

One microsecond is one millionth of a second. These are much larger differences than the tower example because satellites are thousands of kilometres above Earth and move rapidly.

Real navigation systems account for these effects, along with Earth’s rotation and other corrections. Relativity is part of the engineering, not just a philosophical interpretation.

## 22. How this connects to colliding galaxies

The same framework extends from tiny differences between laboratory clocks to cosmic phenomena.

- **Stars orbit within galaxies:** weak-field, low-speed gravity is often calculated accurately with Newtonian approximations.
- **Gas clouds collide and heat up:** they emit electromagnetic radiation, including photons outside the visible band.
- **Mass bends background light:** galaxy and cluster lensing can reveal how mass is distributed.
- **Central black holes may eventually form a binary and merge:** the strong-field stages require general relativity and can emit gravitational waves.

Galaxy mergers and black-hole mergers are not the same event on the same timescale. A galaxy merger can take hundreds of millions to billions of years; the later evolution of its central black holes is a separate problem.

Gravitational waves are not light and are not electromagnetic photons. They are disturbances of spacetime geometry. This guide uses classical general relativity; a complete experimentally established quantum theory of gravity remains an open problem.

## 23. Questions that often cause confusion

### “Does relativity mean everything is relative?”

No. Proper time along a specified worldline, the spacetime interval, and vacuum light speed are examples of invariant physical quantities. Different coordinates do not mean different realities.

### “Is time dilation only what a distant person sees?”

No. Raw visual signals include travel-time and Doppler effects. Relativity predicts actual clock readings after those effects are accounted for, including differences when clocks are reunited.

### “Is gravity caused only by mass?”

Mass is important, but general relativity includes energy, momentum, pressure and stress in the source description. Radiation also participates gravitationally.

### “Does acceleration automatically slow a clock?”

No universal formula says that greater acceleration alone means less elapsed time. Compare complete worldlines in the appropriate geometry.

### “Why does spacetime have these rules at all?”

Einstein’s theories give a deeply connected mathematical framework that explains many observations and makes precise, tested predictions. They do not derive the existence of those laws from something more fundamental. At some point an explanation reaches its physical starting principles.

## 24. Try it yourself

### A. A moving clock

A laboratory measures a spacecraft moving at 0.6c for 20 seconds. How much time does the onboard clock record?

**Solution:**

\[
\Delta\tau=20\sqrt{1-0.6^2}
=20\sqrt{0.64}
=20(0.8)
=\boxed{16\text{ seconds}}.
\]

### B. A higher clock

Near Earth, a clock 100 metres higher gains about 0.94 ns per day. What is the approximate gain at 200 metres?

For small heights, the gain is proportional to h:

\[
2\times0.94=\boxed{1.88\text{ ns per day}}.
\]

### C. Two velocities

A spacecraft moves at 0.5c. It sends a probe forward at 0.5c relative to itself. How fast is the probe in the original frame?

\[
u=\frac{0.5c+0.5c}{1+0.25}
=\frac{c}{1.25}
=\boxed{0.8c}.
\]

## 25. Pocket glossary

- **Event:** a happening at a particular place and time.
- **Reference frame:** a system for assigning positions and times to events.
- **Inertial frame:** a nonrotating, freely drifting frame in flat spacetime.
- **Worldline:** an object’s history through spacetime.
- **Proper time:** elapsed time measured by a clock along its own worldline.
- **Metric:** the mathematical measuring rule for spacetime intervals.
- **Geodesic:** a natural free-fall path through spacetime.
- **Curvature:** geometric structure revealed physically by tidal relative acceleration.
- **Time dilation:** differences in clock rates or accumulated time in a specified comparison.
- **Gravitational redshift:** lower measured light frequency at a higher stationary position in the setting discussed here.
- **Event horizon:** a causal boundary beyond which signals cannot escape to the distant exterior.
- **Gravitational wave:** a propagating disturbance of spacetime geometry.

---

## The central picture

**Special relativity replaces separate, universal space and time with a connected spacetime in which different journeys can accumulate different elapsed times.**

**General relativity makes that spacetime geometry responsive to mass and energy. The geometry then determines free-fall motion, light paths and clock readings.**

A tower clock, an orbiting astronaut, a beam passing a star and a pair of merging black holes are different applications of the same underlying framework.

*Calculation assumptions: special-relativity examples use ideal clocks and flat spacetime; gravity examples use stated weak-field approximations or an ideal spherical, nonrotating source. Real Earth requires rotation, shape and other corrections for high-precision work. Diagram proportions are illustrative unless numerical axes are provided.*
