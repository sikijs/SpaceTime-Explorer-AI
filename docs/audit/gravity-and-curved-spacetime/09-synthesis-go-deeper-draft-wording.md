# Draft wording: Gravity and Curved Spacetime Experiment 9, "Putting It All Together", a collapsed "Go deeper" box
Date: 2026-11-28 | Status: **BUILT, then SUPERSEDED on 2026-11-28** by `09-synthesis-go-deeper-v2-plan.md` (the owner did not find the file's initial explanation of the two theories in this selection; the built selection was replaced before it was committed). Kept for the record. Its section 2.2 to 2.12 wording partly survives in the second version (Lorentz worked example, mass and energy, the table, the confusion questions, the exercises, the captions). Was: **DRAFT, not built, nothing approved.** Source: the owner's file `einstein-relativity-illustrated .md` (read in full on 2026-11-28). Asked for by the owner on 2026-11-28. Owner's answers so far: the content goes in this synthesis (see decision 1 below for the reasons), a **collapsed "Go deeper" box** is the right shape, Lorentz transformations, energy and exercises may be included, and "core ideas" is left to my judgment.

## What this change would do (and leave alone)
- **Adds** one collapsed box, "Go deeper: the ideas under the two theories", **after** the existing "Why the full explanation comes now" paragraph, inside the synthesis. It is closed until the learner opens it.
- **Changes one approved sentence** (§1 below), only if the owner approves.
- **Leaves alone** every other word of the synthesis, the tutor, Parts 1 to 3, the Welcome page and the other experiments.
- **Physics module:** one tested function that holds the box's worked numbers (§9). All formulas are written in plain Unicode (no equation library, CLAUDE.md §4).
- **The file's own GPS section (21) is not used:** the page itself now has GPS in far more detail, with sources.

## Why here and not on the Welcome page (decision 1: my recommendation, for the owner to confirm)
1. **This is where the owner's rule puts it.** The synthesis exists because "the experiments themselves were built the other way round": evidence first, then the abstract statement. The new content is abstract (field equations, metric, proper acceleration), so it belongs after the evidence.
2. **It would give answers away on Welcome.** The file says the higher clock ticks faster, light bends and GPS clocks gain 38 µs a day. Those are exactly what Gravity 2, 8 and 9 ask the learner to guess (§12). The Welcome guide has to stay neutral.
3. **It refers back to experiments** ("this is Gravity 3's tidal effect"), which a first-time reader on Welcome cannot yet follow.
4. **Welcome already has** the interval, k = 0.8, mass–energy and Einstein's equations in words, so repeating them there adds little.

## 1. The one approved sentence I propose to change (decision 3: "core ideas")
Today: "General relativity rests on two core ideas: one is a foundational assumption, the other is the theory's central claim."
**Proposed:** "General relativity has no single agreed list of starting assumptions like special relativity's two. It is usually taught through a few guiding ideas. Here are the two you tested, and the box below this page adds the rest."
Then the two numbered ideas stay exactly as approved. **Why:** the file is right that there is no standard numbered list, and "rests on two core ideas" overstates it; the box adds the field equations as the extra law. If the owner prefers, leave the sentence as it is and the box opens with the same caution.

## 2. The box, in order (collapsed; heading "Go deeper: the ideas under the two theories")

### 2.1 Lead (shown when open)
> You do not need any of this to have understood the experiments. It is for the reader who asks "but why those two?" and "what is the equation behind it?". Everything here is written in plain words, with the numbers worked out, and none of it is new physics: each piece is a name for something you already saw.

### 2.2 Why holding both postulates at once changes time (from the file's A3)
> **The conflict.** Suppose a pulse of light goes past a platform at c, and a train follows it at 0.6c. With one universal time and ordinary adding of speeds, the train would measure the pulse pulling ahead at c − 0.6c = 0.4c. But the second postulate says the train measures c too. You cannot keep all three of these ideas:
> 1. Every steadily moving observer is equal (no "true" resting frame).
> 2. Light has the same speed for every such observer.
> 3. One universal time, and the everyday rule for adding speeds.
>
> Einstein kept the first two and gave up the third. That is why it is time and space that "give", not the clock. **A moving clock is not slowing because it feels its motion; the two observers' measurements of space and time have to change together so that light has speed c for both.**

### 2.3 The Lorentz transformation, in short (from A6 and section 5)
> **What it is.** A rule for turning one observer's place and time for an event into another's. For an observer moving along x at speed v: x′ = γ × (x − vt) and t′ = γ × (t − vx ÷ c²), where γ (gamma) = 1 ÷ √(1 − v²/c²).
> **What to notice.** Each new number depends on both the old place and the old time. That mixing is what keeps the speed of light the same. At everyday speeds γ is almost 1 and the rule gives back the everyday one.
> **Worked example (relativity of simultaneity).** Two flashes are 1 light-second apart (about 300,000 km) and simultaneous for one observer. A second observer moves at 0.6c, so γ = 1 ÷ √(1 − 0.36) = 1.25. The time between the flashes for the second observer is t′ = 1.25 × (0 − 0.6 × 1) = **−0.75 seconds**: they say the farther flash happened 0.75 s earlier. This does not let effect come before cause, because flashes that far apart cannot affect each other within 0.75 s.
> **Where you met it.** "Relativity of Time and Motion", Experiments 7 and 11.

### 2.4 Mass and energy (from section 9; Welcome already says "mass is a form of energy")
> **Rest energy.** E = mc². For one gram (0.001 kg): 0.001 × (3 × 10⁸)² = **9 × 10¹³ joules**. That is the energy tied up in the mass, not a promise that all of it can be released: a nuclear reaction releases only the small part of the mass that goes missing.
> **Moving objects.** Total energy E = γ × mc². As the speed gets close to c, γ grows without limit, so reaching c would need unlimited energy. That is why no object with mass can reach light speed.
> **Light.** A photon has no rest mass but has energy and momentum: E = pc = hf (h is Planck's constant and f the frequency). It always travels at c. Special relativity does not define "what time feels like to a photon", because a photon has no rest frame.
> **Where this appears later.** The energy and momentum experiments in "Spacetime Geometry".

### 2.5 What stays the same for everyone (from A7 and section 23)
> "Relativity" does not say everything is relative. It says which things depend on the observer (lengths, durations, which events are simultaneous) and which do not. Three that do not: **the speed of light**; **the spacetime interval** between two events (the 4 seconds in the Welcome guide's fireworks example); and **the proper time** a clock records along its own path.

### 2.6 Proper acceleration, and why a tower clock is not slowed by its support (from B3 and section 12)
> A tiny accelerometer measures how much a thing is pushed away from free fall. **Resting on a shelf it reads about 9.81 m/s²; falling freely it reads 0.** A freely falling stone, an astronaut and a satellite are all on natural paths of spacetime; a clock on a tower is not, because the tower keeps pushing it. But that push is not what changes the clock's rate. It only keeps the clock at one height, and the geometry of spacetime says what a clock at that height records. This is why Gravity 1's falling lift and rocket cabin were "the same", and why Gravity 2's higher clock ticked differently without anything squeezing it.

### 2.7 Why "local" matters (from B1.5; Gravity 3)
> A small, falling cabin can make gravity vanish for the things inside it (Gravity 1). A **wide** one cannot: two balls far apart fall toward Earth's centre along slightly different lines, so they drift together, and a ball above another drifts away from it. These are the tidal effects of Gravity 3. They are what stays when you change your point of view, so they are what shows that spacetime is really curved, and that "I can fall, so gravity is not real" is wrong.

### 2.8 The extra law: Einstein's field equations (from B5; decision 3)
> Everything so far says how things move and how clocks tick **once the shape of spacetime is known**. It does not say what shape Earth or the Sun makes. For that Einstein added one more law, his field equations:
> **G + Λg = (8πG ÷ c⁴) × T**
> Read it as: *a measure of how spacetime curves (left) is tied to the energy, momentum and pressure of matter and light (right).* Here g is the "metric", the rule that turns coordinates into real distances and times (it is not the 9.81 m/s² that is also called g), G is the gravitational constant, c is the speed of light and Λ (lambda) is the cosmological constant that you meet in the Cosmology group.
> - **Not only mass.** Energy, motion and pressure also count; light has energy and so it too takes part, although a photon has no rest mass.
> - **Empty space can be curved.** The equation ties curvature to the source, not only to what is in the spot, so the empty space around Earth is curved, and gravitational waves can travel through empty space.
> - **Why believe it.** It is not proved by elegance. It has passed tests: planet orbits, the higher clock ticking faster, light bending, GPS timing and gravitational waves. The equivalence principle does not force this exact equation; it is extra content that observation tested.

### 2.9 The chain, in one picture (from B6, with a drawing)
**Drawing (new, on the dark background, labelled, no white):** four boxes down the left, joined by arrows: "matter, energy and light (the source)" → "Einstein's field equations" → "the shape of spacetime (the metric)", then three arrows to three boxes: "clocks: proper time" (with "you saw this in Gravity 2 and 9"), "free fall: orbits and tides" ("Gravity 3 to 6"), "light: bending and lensing" ("Gravity 8").
> **How to read this drawing.** It is a map of the ideas, not a measurement. Follow the arrows from the top. **Look at:** the three boxes at the bottom. **What it means:** clocks, falling things and light all follow from one shape of spacetime. **Why it matters:** gravity is not first a pull and then a separate clock effect; both come from the same geometry.
> **Where the real picture comes from.** *Imagined for explanation:* a drawing made for this page; it carries no guess mark.

### 2.10 Special versus general, side by side (from section 20)
A small table with three rows: *What is the geometry?* (special: flat spacetime; general: spacetime that can be curved and can change); *What is central?* (special: light speed is the same for all, and space and time mix; general: gravity is the shape of spacetime); *What happens in a small falling cabin?* (special: its rules hold; general: it reduces to special relativity there, with tidal effects across a wide one). Under it: "General relativity does not throw special relativity away. It contains it."

### 2.11 Questions that cause confusion (from section 23; five, short)
1. **"Does relativity mean everything is relative?"** No: see 2.5.
2. **"Is time dilation only what a distant person sees?"** No. What you see also depends on how long light takes to reach you. Relativity is about the real clock readings once that is allowed for, including the readings when clocks are brought back together (the twins).
3. **"Is gravity caused only by mass?"** Mass matters most, but energy, motion and pressure count too (2.8).
4. **"Does acceleration automatically slow a clock?"** No single rule says so. Compare whole paths.
5. **"Why does spacetime have these rules at all?"** The theories explain a great deal and predict precisely, and they have passed tests. They do not explain why the rules are what they are; every explanation ends at some starting principle.

### 2.12 Try it yourself (from section 24; answers hidden until the learner opens each)
Three questions, each with a closed "Show the answer" fold.
- **A. A moving clock.** A spacecraft moves at 0.6c for 20 seconds by laboratory clocks. How much time does its own clock record? *Answer:* √(1 − 0.36) = 0.8, and 20 × 0.8 = **16 seconds**.
- **B. A higher clock.** A clock 100 m higher gains about 0.94 nanoseconds a day. What is the gain at 200 m? *Answer:* for small heights the gain is in proportion to the height: 2 × 0.94 = **1.88 ns a day**. (The 0.94 is g × h ÷ c² × 86,400 s = 9.81 × 100 ÷ 9 × 10¹⁶ × 86,400.)
- **C. Two speeds.** A spacecraft at 0.5c sends a probe forward at 0.5c relative to itself. How fast is the probe in the original frame? *Answer:* (0.5c + 0.5c) ÷ (1 + 0.25) = **0.8c**, not 1.0c. (At 0.8c and 0.8c it would be 1.6c ÷ 1.64 = 0.976c: never c or more.)

### 2.13 Extra words (added to this page's words box, only those not already there)
Event; worldline; proper time; metric; geodesic; proper acceleration; field equations; Lorentz transformation; γ (gamma); rest energy. One line each, from the file's glossary and §2 above.

## 3. Source status (CLAUDE.md §20, §28.6)
| Statement | Source | Status |
|---|---|---|
| Every item in §2 | The owner's file (no citations) | The file has **no sources**. The worked numbers are arithmetic (checked below); the physics statements are standard textbook relativity, but **no source has been fetched or read for any of them** |
| 9 × 10¹³ J, 0.94 ns/day, 0.976c, 0.8c, 16 s, −0.75 s, γ = 1.25 | Arithmetic | Checked by hand 2026-11-28; to be tested in the module |
| "No single agreed list of general-relativity postulates"; the field equations as the extra law | The file (B, introduction) | **Unsourced.** A textbook or an official page would be needed before it is shown as fact |
| Links | None proposed yet | A plain official page for spacetime and for the field equations has **not been searched for**. Ask the owner whether to search (§29 3(c) applies if none is found) |

## 4. Physics module (planned, tested, §9, §10)
`deeperNumbers()` in `gpsTimeDilationExperiment.ts`: γ at 0.6c (1.25); the simultaneity example (−0.75 s); one gram's rest energy (9 × 10¹³ J); the exercises (16 s; 0.94 and 1.88 ns/day, computed from g, h and c; 0.8c; and 0.976c for the aside); the tower and shelf accelerometer readings (9.81 and 0). Tests: each figure; γ² × (1 − 0.36) = 1; the simultaneity result is shorter than the light-travel time between the flashes (0.75 s < 1 s), so cause and effect cannot swap; the two-speed result is below 1 for every pair below 1; deterministic.

## 5. Other points to flag
- **No images exist for the file's own drawings** (`relativity-diagrams/*.png`, 13 files). I propose only the one new SVG in 2.9, and none of the file's 13.
- **Length.** The box is long; collapsed, it costs a learner nothing, and every section can stand alone. I would put a one-line contents list at the top of the open box.
- **Not checked after building:** the box in a browser, narrow widths, dark mode.
- **The chapter summary in `App.tsx`** (open since 2026-11-13) is not part of this change.

## Decisions for the owner (defaults in bold)
1. **Where:** **this synthesis (confirmed by the owner: "collapsed Go deeper box is fine")**, not Welcome.
2. **Lorentz transformations, energy and exercises:** **included**, as short items with worked numbers (2.3, 2.4, 2.12). The only cost is length and a little overlap with Welcome.
3. **The "two core ideas" sentence (§1):** **replace with the proposed sentence**; or keep as approved.
4. **Sources:** **search for one plain official page each for spacetime and for Einstein's field equations, and link them**; or build without links.
5. **Cut anything?** Everything in §2 is in by default. Say which of 2.5 to 2.11 to drop if the box feels too long.
