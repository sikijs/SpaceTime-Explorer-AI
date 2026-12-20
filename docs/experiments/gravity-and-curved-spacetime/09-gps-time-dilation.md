# Gravity and Curved Spacetime — Experiment 9: Real Clocks in Orbit (GPS and the Balance of Two Effects)

**Status: built, complete-flow tested, and reviewed against this specification (`CLAUDE.md` §21 Steps 9–10; one gap found and fixed — see "Implementation Notes"). All "Decisions Needing Human Review" items confirmed — see "Decisions Confirmed" below. Confirmed by the owner (2026-09-28) as the closing experiment of the "Gravity and Curved Spacetime" chapter and of the project's current two-chapter arc as a whole, ending with the "Closing Synthesis" section below. Physics model, tests, interface, prediction, results panel, tutor, and the closing synthesis are implemented and wired into the guided journey (`src/physics/gpsTimeDilationExperiment.ts`, `src/physics/gpsTimeDilationExperiment.test.ts`, `src/components/GpsTimeDilationExperiment.tsx`, `src/components/GpsTimeDilationTutor.tsx`, `src/App.tsx`). The owner's line-by-line wording approval (`CLAUDE.md` §28.1) is complete (2026-09-28), approved as written with no changes requested, for both the "Closing Synthesis" and the rest of the introduction, predictions, results panel, and tutor wording. Committed to git (`265488d`, `438b71a`).**

**Audit update, 2026-11-13 (built; see "Audit Update (2026-11-13)" at the end).** The page is rebuilt to the newer rules: four Parts, three Part 1 orbits with one Run and a bold "Run all three orbits" notice, a labelled orbit drawing and a new graph of the speed effect, the height effect and their sum against altitude with three white guess marks, a separate caption under each picture, the altitude slider in Part 2, two Results tables, a words box, links (one before Part 1, three after the tutor), Start over, and a tutor that marks all three guesses. Where the Audit Update and the older sections (Learner Controls, Prediction Activity, Display, Results Display, AI Tutor Behavior, the introduction's swimmer picture, the "Decisions Confirmed" and "Implementation Notes" that describe the old page) differ, **the Audit Update wins**. The physics (real Earth constants, the exact time-dilation factor for the speed effect, the first-order formula for the height effect, the balance altitude 1.5 Earth radii from the centre) is unchanged; the module gains functions (see below). The closing synthesis keeps its wording, with only its cross-references changed.

---

## Overview

Every experiment in this project so far has used abstracted, dimensionless, deliberately exaggerated numbers — because the real relativistic effects are far too small to see at human scales (Experiment 2's own strength control, for instance, stands in for an effect around 1 part in 10 quadrillion for a real rocket).

This experiment is different: it uses real numbers, for a real, currently-operating piece of technology. A GPS satellite in orbit experiences two relativistic effects on its clock at once:

- **Special relativity (motion):** the satellite moves fast, so its clock runs *slower* than a clock on the ground — the same effect as Experiments 3–4, just too small to see there without exaggeration.
- **General relativity (gravity):** the satellite sits higher up, in a weaker gravitational field, so its clock runs *faster* than a clock on the ground — the same effect as Experiment 2, just too small to see there without exaggeration.

These two effects don't just both exist — they partly cancel, and which one wins depends on how high the orbit is. This experiment lets the learner adjust orbital altitude and watch both effects, computed from real physics, compete — including the specific altitude where they exactly cancel, and the real GPS altitude, where the gravitational effect wins by a real, measured amount: about 38 millionths of a second per day.

This is the first experiment in the project to compute a genuinely real physical quantity end to end, rather than an abstracted stand-in (see "Decisions Needing Human Review" item 1).

---

## Learning Objective

After this experiment, the learner should understand:

1. A satellite's clock is affected by two separate relativistic effects at once: it runs slower because it moves fast (Experiment 3/4's effect), and faster because it sits in a weaker gravitational field (Experiment 2's effect).
2. These two effects can partly or fully cancel, depending on the orbit's altitude — there is a specific altitude where a satellite clock would exactly match a ground clock.
3. Below that altitude, the speed effect wins (the satellite clock runs slow); above it, the gravity effect wins (the satellite clock runs fast).
4. At GPS altitude, the gravity effect wins, and the satellite clock runs fast by a real, measured amount — about 38 microseconds per day — which GPS receivers must correct for to give accurate positions.
5. This is not a thought experiment: it is a correction real engineers make in a real, working system every day.

---

## Physical Situation

A satellite orbits the Earth in a circular orbit at a learner-chosen altitude. Both relativistic effects are computed from that single altitude, using real Earth constants:

- **Speed effect:** a satellite in a circular orbit moves faster the lower its altitude (closer to Earth means stronger gravity means faster orbital speed, the same relationship Experiment 6 already established). That speed produces ordinary motion-based time dilation, exactly as in Experiment 3/4, just using the real, tiny speed instead of an exaggerated fraction of `c`.
- **Gravity effect:** the satellite sits at a different height in Earth's gravitational field than a ground clock. Using the same first-order reasoning as Experiment 2 (higher means a weaker field means a faster clock), but now with the real Newtonian gravitational potential rather than an abstract "strength" control.

Both effects are computed from the same one input — orbital altitude — because a circular orbit's speed is itself determined by its altitude (Experiment 6's `sqrt(GM / r)`). The learner does not set speed and altitude independently.

### Simplifying assumptions (must be stated to the learner, in plain language)

- Both effects use the same **first-order (weak-field) approximation** as Experiments 2 and 3/4 — accurate to extremely high precision for real Earth orbits, but not the exact general-relativistic (Schwarzschild) treatment.
- The ground clock is treated as sitting still at Earth's surface, ignoring Earth's own rotation (a real GPS correction also accounts for the ground receiver's motion from Earth spinning, which this experiment leaves out).
- Earth's gravitational field is treated as if Earth were a perfect, non-rotating sphere.
- The satellite's orbit is treated as exactly circular.
- Real GPS corrections also include several smaller effects (orbital eccentricity, atmospheric delay, and others) that are out of scope here entirely — this experiment reproduces only the two dominant relativistic effects.

### Not introduced

The exact Schwarzschild metric, Earth's rotation or oblateness, orbital eccentricity, atmospheric or hardware delays, how a GPS receiver actually uses timing signals to compute position, and curved-spacetime geometry itself (candidates for a possible later experiment, not this one).

---

## Physics Model

Reuses Experiment 6's orbital mechanics (`orbitalSpeedAt` style circular-orbit relation) and Experiment 3's exact time-dilation formula (`timeDilationFactorFor`) directly. Adds one new real-unit calculation for the gravitational effect, since Experiment 2's `strength` control has no real-unit meaning.

```typescript
// src/physics/gpsTimeDilationExperiment.ts
export const EARTH_GM = 3.986004418e14        // m^3 / s^2 (standard gravitational parameter, GM)
export const EARTH_RADIUS_METERS = 6.371e6    // m (mean Earth radius)
export const REAL_SPEED_OF_LIGHT = 299_792_458 // m / s

// The altitude, in meters, at which the two effects exactly cancel for a circular orbit
// under this first-order approximation: derivable in closed form as 1.5 * EARTH_RADIUS_METERS
// (see "Required Physics Tests" item 6).
export const CROSSOVER_ORBITAL_RADIUS_METERS = 1.5 * EARTH_RADIUS_METERS

export interface GpsTimeDilationResult {
  orbitalRadiusMeters: number
  orbitalSpeedMetersPerSecond: number
  speedEffectFraction: number          // negative: satellite clock runs slow from speed
  gravityEffectFraction: number        // positive: satellite clock runs fast from altitude
  netEffectFraction: number            // gravityEffectFraction + speedEffectFraction
  netMicrosecondsPerDay: number
}

export function runGpsTimeDilationExperiment(
  orbitalRadiusMeters: number   // must be > EARTH_RADIUS_METERS
): GpsTimeDilationResult
```

```
orbitalSpeed        = sqrt(EARTH_GM / orbitalRadiusMeters)                       // circular orbit, Experiment 6's relation
speedEffectFraction  = timeDilationFactorFor(orbitalSpeed / REAL_SPEED_OF_LIGHT) - 1   // Experiment 3's exact formula, reused directly
gravityEffectFraction
  = EARTH_GM * (1 / EARTH_RADIUS_METERS - 1 / orbitalRadiusMeters)
    / REAL_SPEED_OF_LIGHT^2                                                      // weak-field Newtonian-potential difference
netEffectFraction   = gravityEffectFraction + speedEffectFraction
netMicrosecondsPerDay = netEffectFraction * 86400 * 1_000_000
```

`speedEffectFraction` reuses Experiment 3's `timeDilationFactorFor` directly (confirmed, "Decisions Confirmed" item 2), evaluated at the real (tiny) `orbitalSpeed / REAL_SPEED_OF_LIGHT` ratio, rather than writing a separate weak-field approximation formula — `movingClockExperiment.ts`'s own `SPEED_OF_LIGHT = 1` is itself just a choice of units, so passing a real `v/c` ratio in its place is valid. `gravityEffectFraction` is a new formula — the real-unit counterpart to Experiment 2's abstracted `strength` — using the Newtonian gravitational potential `Φ(r) = -GM/r` directly rather than a stand-in control.

Structured independently of any UI, per `CLAUDE.md` §9. No animation loop is required — see "Display."

---

## Learner Controls

- **Orbital altitude**, via a slider in kilometers above Earth's surface, range **300 km** (just above the International Space Station's real altitude) to **36,000 km** (geostationary orbit), with three labeled preset buttons that set the slider directly: **ISS (~400 km)**, **GPS (~20,200 km)**, **Geostationary (~35,786 km)**. The default is GPS.

---

## Prediction Activity

Before the altitude control and results are shown, the learner is asked three questions, in order:

1. "A satellite orbiting higher up moves slower than one orbiting lower down (as in Experiment 6). As altitude increases, does the *speed-based* slowing effect on the satellite's clock get stronger, weaker, or stay the same?" (More / Less / About the same)
2. "Do you think there's a specific altitude where the speed effect and the gravity effect exactly cancel, so the satellite clock matches a ground clock?" (Yes / No)
3. "At GPS altitude (about 20,200 km), do you think the satellite's clock ends up running faster than a ground clock, slower, or at the same rate?" (Faster / Slower / Same rate)

Choices are not scored. The altitude control is disabled until all three predictions are entered, matching Experiments 1–8 in this phase.

---

## Experiment Behavior

### Introductory text (draft wording — pending the owner's line-by-line approval after implementation, `CLAUDE.md` §28.1, following the pattern used for every prior experiment in this phase)

> **The question.** A GPS satellite's clock has to be extremely accurate — a tiny error becomes a real position error on the ground. But a satellite's clock experiences relativity two ways at once: Experiments 3–4 showed that motion slows a clock down; Experiment 2 showed that being higher in a gravitational field speeds a clock up. Which one wins for a real satellite?
>
> **A daily-life picture.** Think of a swimmer caught between a downstream current and a headwind blowing the opposite way — which direction they actually end up drifting depends on which push is stronger at that particular moment. A GPS satellite's clock is caught in exactly this kind of tug-of-war, between the two relativistic effects you've already met separately, in Experiments 2 and 3/4.
>
> **What happens.** You'll choose an orbital altitude. From that one number, we calculate the satellite's real orbital speed (as in Experiment 6), and from that, both relativistic effects on its clock — using real Earth numbers, not exaggerated ones.
>
> **Your job.** Try different altitudes — including the real GPS altitude — and see which effect wins, and by how much.
>
> **What we assume.** Both effects use the same first-order approximation as Experiments 2 and 3/4 — accurate to extremely high precision for a real satellite, but not the exact general-relativistic formula. The orbit is treated as exactly circular, Earth as a perfect non-rotating sphere, and a few smaller real GPS corrections (Earth's rotation, orbital eccentricity, and others) are left out entirely.
>
> **One more thing.** This is the last experiment in this two-chapter journey. Once you've run it, scroll down to "Putting It All Together" below — it steps back and explains, in full, what the two theories behind everything you've explored (special relativity and general relativity) actually claim, using only what you've already seen for yourself.

### Display

A simple orbital diagram: Earth as a circle, the satellite as a point at the chosen altitude on a circular path. No animation is required — this is a calculated comparison, not a run-to-completion process like Experiments 1–8 — but the satellite's position should visually update as the altitude slider moves, so the learner sees the orbit grow or shrink with altitude. Alongside it, a live numeric readout of orbital speed, the speed effect, the gravity effect, and the net effect, updating as the slider moves.

A labeled marker at `CROSSOVER_ORBITAL_RADIUS_METERS` (altitude ≈ 3,186 km) shows the learner where the two effects cancel.

### Run

There is no "Run" or "Launch" button — since nothing plays out over time, results update live as the learner moves the altitude slider, after all three predictions are answered. Reaching a "Results" state (for the check mark and tutor, per `App`'s `onComplete` convention) is triggered by the learner explicitly confirming a chosen altitude (a "Show results" button), so that a result and the tutor step, like every other experiment, follow an explicit learner action rather than firing on every slider tick.

---

## Results Display

- Chosen altitude and orbital radius; computed orbital speed.
- The speed effect and the gravity effect, each as a signed fraction and in human-readable microseconds/day, clearly labeled which direction each one pushes the clock.
- The net effect, in microseconds/day, with a plain-language statement of which effect wins at this altitude.
- The crossover altitude (≈ 3,186 km), named explicitly, with a note on whether the chosen altitude is above or below it.
- One paragraph of real-world grounding: GPS satellites (at ≈ 20,200 km) really do run fast by about 38 microseconds/day, and this is a correction real GPS receivers apply, not a hypothetical.
- The learner's three predictions, shown beside what's actually true at the chosen altitude.

---

## Expected Observations

1. Orbital speed decreases as altitude increases (reusing Experiment 6's own relationship).
2. The magnitude of the speed effect (clock-slowing) decreases as altitude increases.
3. The magnitude of the gravity effect (clock-speeding) increases as altitude increases.
4. Below the crossover altitude (≈ 3,186 km), the net effect is negative (satellite clock runs slow); above it, positive (satellite clock runs fast); at the ISS's real altitude (≈ 400 km), the net effect is negative — even real astronauts' clocks run very slightly slow compared to the ground.
5. At GPS altitude (≈ 20,200 km), the net effect is positive and close to the real, measured value of about +38 microseconds/day.

---

## Expected Learner Understanding

The learner should be able to say: "A satellite's clock is pulled two ways at once — its speed slows it down, the same effect as Experiments 3 and 4, and its altitude speeds it up, the same effect as Experiment 2. Which one wins depends on how high the orbit is: low orbits like the ISS lose the race to speed, and the clock runs slow; high orbits like GPS win it to altitude, and the clock runs fast. For real GPS satellites this isn't a small detail — their clocks really do run about 38 millionths of a second fast every day, and GPS receivers have to correct for exactly that, or their position calculations would drift by kilometers within a day."

---

## New Concepts Introduced

1. **Two relativistic effects acting on one clock at once, and partly cancelling** — the idea that Experiments 2 and 3/4's effects are not mutually exclusive; a single real clock can experience both simultaneously.
2. **The crossover altitude**, defined in plain language: the specific height where the two effects exactly balance.
3. A first genuinely real, non-abstracted numerical result in this project — explicitly named as a distinction from every gravity-chapter experiment before it.

---

## Relationship to Previous Experiments

- Reuses Experiment 6's circular-orbit speed relation (`sqrt(GM / r)`) directly, unchanged.
- Reuses Experiment 3's exact time-dilation reasoning (motion slows a clock), now evaluated at a real, tiny `v/c` rather than an exaggerated one.
- Reuses Experiment 2's core conclusion (altitude in a gravitational field changes clock rate) and its equivalence-principle grounding, now computed with the real Newtonian potential instead of an abstract `strength` control.
- Is the first experiment in either chapter to combine two previously-separate experiments' effects into a single computed result, rather than demonstrating one effect in isolation.

## Relationship to Later Experiments

**None. This experiment closes both the "Gravity and Curved Spacetime" chapter and the project's current two-chapter arc as a whole** (confirmed by the owner, 2026-09-28) — a capstone that shows the abstracted effects from earlier experiments are, in combination, a real correction in real use, followed immediately by the "Closing Synthesis" section below. A further chapter (e.g., gravitational waves, or a dedicated curved-spacetime geometry treatment) remains a candidate for a future milestone, but is not approved and not planned as a direct continuation of this arc.

---

## Required Physics Tests

1. `orbitalSpeedMetersPerSecond` equals `sqrt(EARTH_GM / orbitalRadiusMeters)` exactly, for several `orbitalRadiusMeters` values.
2. `orbitalSpeedMetersPerSecond` strictly decreases as `orbitalRadiusMeters` increases.
3. `speedEffectFraction` is strictly negative for every valid `orbitalRadiusMeters`, and its magnitude strictly decreases as `orbitalRadiusMeters` increases.
4. `gravityEffectFraction` is strictly positive for every valid `orbitalRadiusMeters` greater than `EARTH_RADIUS_METERS`, and strictly increases as `orbitalRadiusMeters` increases.
5. At `orbitalRadiusMeters = CROSSOVER_ORBITAL_RADIUS_METERS`, `netEffectFraction` is zero to within a small numerical tolerance.
6. `CROSSOVER_ORBITAL_RADIUS_METERS` equals `1.5 * EARTH_RADIUS_METERS` exactly — a closed-form consequence of this experiment's two formulas (confirms the derivation, not just a numerically-found value).
7. `netEffectFraction` is negative for `orbitalRadiusMeters` corresponding to the ISS's real altitude (≈ 400 km) and positive for GPS altitude (≈ 20,200 km).
8. At GPS altitude, `netMicrosecondsPerDay` is within a small tolerance of the real, published value of approximately +38 microseconds/day (decomposing to approximately −7.2 µs/day from speed and +45.7 µs/day from gravity).
9. `orbitalRadiusMeters <= EARTH_RADIUS_METERS` throws, matching the validation pattern in `orbitExperiment.ts` and `blackHoleExperiment.ts`.
10. The function is deterministic across repeated calls for the same input.

---

## AI Tutor Behavior

Follows the predict → observe → explain pattern of Experiments 1–8 in this phase:

- **Before results:** helps the learner form all three predictions; does not reveal the answer.
- **After "Show results":**
  1. Observation: "At the altitude you chose, which effect won — did the satellite's clock end up running fast, or slow, compared to the ground?"
  2. Prediction comparison: the learner's three predicted answers beside what's actually true at their chosen altitude.
  3. Conceptual question: "GPS satellites orbit much higher than the crossover altitude. Based on what you just saw, do you think that means their clocks run fast or slow — and does that match what real GPS systems have to correct for?"
  4. Explanation: (1) a satellite's clock is affected by both its speed (Experiment 3/4's effect, which slows it) and its altitude (Experiment 2's effect, which speeds it up) at the same time; (2) which one wins depends on orbital altitude, because a circular orbit's speed and altitude are linked — lower orbits move faster (Experiment 6); (3) there's a specific altitude, about 3,186 km, where the two effects exactly cancel; (4) real GPS satellites orbit far above that altitude, so the altitude effect wins, and their clocks really do run about 38 millionths of a second fast every day — a real, measured, and corrected-for effect, not a hypothetical; (5) this is the first calculation in the whole project using real numbers rather than an exaggerated stand-in, because this is the one place the effect is large enough, over a large enough distance and speed, to matter in something people actually use.
  - The tutor may name GPS's real correction and the ISS's real altitude as verifiable facts, but must not explain exactly how a GPS receiver computes position from corrected timing signals, Earth's rotation or oblateness, or orbital eccentricity — out of scope for this experiment.

---

## Closing Synthesis: "Putting It All Together"

A dedicated, non-interactive section on this same page, shown after the tutor's explanation completes (`tutorStep === 'explained'`), below it. It carries no prediction, no measurement, and no new physics — it only names and states, in full, the two theories whose effects the learner has already directly observed across both chapters, tying each claim back to the specific experiment that already demonstrated it. This is why it belongs at the very end of the journey rather than at the start of either chapter (`CLAUDE.md` §15: terms are defined once the learner needs them, after the intuition is built, not before).

The introduction's "One more thing" paragraph (above) points the learner to this section while they are still on this page, before they've necessarily reached the end.

### Wording (approved by the owner as written, `CLAUDE.md` §28.1, 2026-09-28)

> ## Putting It All Together: What Is Relativity?
>
> You've now run every experiment in this two-part journey. Everything you've seen is part of two theories, both created by Albert Einstein: **special relativity** (1905) and **general relativity** (1915). You may have met their names before, in the optional guide on the Welcome page or in passing along the way. But the experiments let you experience what these theories predict first, and only now do we set out what each one actually claims.
>
> ### Special Relativity
>
> Special relativity rests on exactly two starting assumptions. Everything in the first part of this journey (Experiments 1–11) follows logically from just these two — none of it is a separate, extra rule.
>
> **1. The Principle of Relativity.** The laws of physics work exactly the same for everyone moving at a constant speed in a straight line. There's no experiment you can run inside a sealed, smoothly-moving box that tells you whether you're "moving" or "standing still."
>
> *A daily-life picture:* sit in a train with the curtains drawn, on perfectly smooth track, moving at a steady 200 km/h. Pour a cup of coffee. It pours exactly as it would if the train were parked at the station — nothing about the physics gives away that you're moving. This is the "reference frame" idea from Experiment 2.
>
> **2. The speed of light is the same for everyone.** Light in a vacuum travels at the same speed — about 300,000 km/s — no matter how fast its source is moving, and no matter how fast the person measuring it is moving. This breaks the everyday rule that speeds add together. You saw this rule directly in Experiment 5, comparing the everyday "speeds add" rule against light's actual behavior.
>
> **Why these two are enough:** if light's speed must come out the same for every observer (rule 2), but different observers can be moving relative to each other (which rule 1 allows), then something else has to give — and what gives is time and space themselves. Time dilation (Experiments 3–4), length contraction (Experiment 6), the relativity of simultaneity (Experiment 7), and the twin paradox's asymmetry (Experiment 10) aren't independent rules you had to take on faith — they're the unavoidable consequence of holding both of the above at once. Experiment 11's Lorentz transformation is the exact mathematical machine that turns these two rules into every one of those specific effects.
>
> ### General Relativity
>
> General relativity rests on two core ideas: one is a foundational assumption, the other is the theory's central claim.
>
> **1. The Equivalence Principle.** Being in a gravitational field and being in an accelerating rocket are locally indistinguishable — no experiment done inside a small, sealed cabin can tell the two apart. This is exactly Experiment 1's result: a dropped ball behaves identically in both cabins.
>
> *A daily-life picture:* if the cable holding an elevator snapped, everyone inside would float — weightless — for the few seconds before it hit the ground. That's not gravity switching off. It's the same physics as coasting in a spaceship far from any planet, engine off. Free fall *is* weightlessness, exactly, because gravity and acceleration are the same thing locally.
>
> **2. Gravity is the curvature of spacetime, not a force pulling things together.** Massive objects bend the shape of spacetime around them, and everything — including light — simply follows the straightest possible path through that curved shape (a "geodesic"). What looks like an attractive force is really geometry.
>
> *How you built this up, piece by piece:* Experiment 1 established the equivalence principle. Experiment 3 showed gravity isn't *exactly* like acceleration — real gravity has a center, so it pulls things together, which a uniformly accelerating rocket can never reproduce. Experiment 4 showed what "curvature" concretely means: parallel paths that converge. Experiment 5 showed what determines how much curvature there is: mass and distance. Experiments 6–8 showed the consequences of that curvature — orbits, black holes, and light bending. This experiment (9) showed that gravitational time dilation isn't a rare, exotic effect confined to thought experiments — it's a real correction in a real, working system.
>
> *The same simple math, reused:* the `acceleration × height / c²`-style formulas used throughout Chapter 2 (Experiments 2 and 9) are the simplified, weak-field version of general relativity's curvature effect — not a separate rule invented for this project, but the real theory scaled down to something calculable by hand.
>
> ### Why the full explanation comes now
>
> The Welcome page has a short, optional guide to these two theories, for anyone who likes to see the map first. But the experiments themselves were built the other way round. Asking you to accept abstract statements before you had any reason to believe them would not have taught much. Instead, every one of the nine-plus-eleven experiments you ran was one small, concrete piece of evidence — and only now, with all of it in hand, do the two abstract-sounding theories turn into: "oh, that's just describing what I already watched happen."

### Display

Plain text, styled distinctly from the tutor's conversational Q&A panel above it (no text input, no "Continue" button) — this is a closing statement to read, not another round of the predict/observe/explain cycle. No `onComplete`-style callback; reaching it doesn't need to be separately tracked, since it only appears after the tutor step (already tracked via `onTutorComplete`) is reached.

---

## Decisions Confirmed

All items were confirmed by the owner in conversation on 2026-09-28.

1. **Using real SI units and real Earth constants for the first time in the project**, rather than the abstracted, exaggerated controls used by every experiment before it (Experiments 3–6's speed-as-fraction-of-`c`, Experiment 2's dimensionless `strength`, Experiments 6–8's made-up `gravitationalParameter`). Confirmed (Claude's recommendation, accepted): the introduction, results panel, and tutor must all say plainly to the learner that this is a deliberate departure from every earlier experiment's abstracted controls, since GPS is the one place in the curriculum so far where the real numbers are both checkable and large enough to matter.
2. **Reusing Experiment 3's exact `timeDilationFactorFor` formula directly** (with a real, tiny `v/c` input), rather than writing a separate weak-field approximation formula. Confirmed (Claude's recommendation, accepted) — see the updated "Physics Model" above.
3. **Requiring an explicit "Show results" confirmation step**, rather than showing fully live results as the learner drags the altitude slider. Confirmed (Claude's recommendation, accepted): the completion check mark and tutor step follow that one explicit action, consistent with every other experiment in the project.
4. **The altitude presets and slider range** (300 km–36,000 km, with ISS ~400 km / GPS ~20,200 km / Geostationary ~35,786 km presets, default GPS). Confirmed as drafted.
5. **Naming the ISS specifically** as the low-orbit example, rather than a generic "low Earth orbit" description. Confirmed (Claude's recommendation, accepted), following the real-world-grounding pattern set in Experiments 7 and 8.
6. **Title** — "Real Clocks in Orbit (GPS and the Balance of Two Effects)". Confirmed.

---

## Success Criteria

1. The physics model reuses Experiment 6's orbital-speed relation and Experiment 3's time-dilation reasoning without re-deriving either from scratch, adding only the new real-unit gravitational-potential formula.
2. The learner predicts before the altitude control and results are shown.
3. The results correctly show the crossover altitude and correctly identify, at GPS altitude, a net positive (fast-running) effect matching the real, published ≈ +38 microseconds/day figure within a small tolerance.
4. The learner can, after the tutor conversation, state that a satellite clock is affected by two competing relativistic effects, that altitude decides which one wins, and that GPS satellites really do have to correct for this.
5. The introduction, results panel, and tutor state plainly that this experiment (unlike every one before it in this project) uses real Earth numbers, not an abstracted or exaggerated stand-in — and state the specific simplifying assumptions still in play (circular orbit, non-rotating Earth, first-order approximation, and the smaller GPS corrections left out).
6. Real-world grounding is limited to named, verifiable facts (the ≈ 38 microseconds/day GPS correction, the ISS's real altitude) — never invented numbers presented as real, and never claiming this experiment reproduces every correction a real GPS system applies.
7. The introduction points the learner to the "Closing Synthesis" section while they are still on this page (before the tutor conversation), and that section appears after the tutor's explanation, naming special and general relativity's postulates/core ideas and tying each one back to the specific experiment that already demonstrated it, introducing no physics beyond what those experiments already established.

---

## Implementation Notes

Implemented per this specification: physics model and tests (`src/physics/gpsTimeDilationExperiment.ts`, `src/physics/gpsTimeDilationExperiment.test.ts`), interface, prediction, results panel, tutor, and the closing synthesis (`src/components/GpsTimeDilationExperiment.tsx`, `src/components/GpsTimeDilationTutor.tsx`), wired into the guided journey (`src/App.tsx`), including an updated "What's next" summary for Experiment 8 pointing to this experiment.

Complete-flow tested in a browser across every step (all three predictions, the live altitude slider and its three presets including the ISS and GPS sign flip, "Show results," all three tutor reflection steps, and the closing synthesis). One gap was found and fixed during that test:

1. **The third prediction question ("faster/slower/same rate") crashed the page.** It reused the generic `MoreLessSameQuestion` component (whose selectable values are hardcoded to `'more'`/`'less'`/`'same'`) but stored the learner's answer as `'faster'`/`'slower'`/`'same'` and passed it back in as `selected`, so the component's internal lookup (`choices.find(...)`) failed to match and threw when rendering the "Your prediction: ..." line. Fixed by storing the third prediction as a `MoreLessSameChoice` (`'more'`/`'less'`/`'same'`) throughout, like the first, and converting only at the point of display (a small `fasterSlowerSameLabel` helper), removing the mismatched-value bridging code entirely.

The live GPS-altitude readout was cross-checked against the physics tests during the browser session and matched exactly (orbital speed 3.873 km/s, speed effect −7.2 µs/day, gravity effect +45.7 µs/day, net +38.5 µs/day), and the ISS preset correctly showed a negative net effect (−24.7 µs/day).

The owner's line-by-line wording approval (§28.1) is complete (2026-09-28): the "Closing Synthesis" section (and its introduction pointer) was approved first, and the rest of the introduction, prediction prompts, results panel, and tutor wording was approved in a second pass — both approved as written, with no changes requested.

After that approval, the owner found and reported two further problems while running the experiment themselves, both fixed:

2. **The orbit diagram's satellite point ran off the top edge of its view box at high altitudes**, most visibly at the Geostationary preset (~35,786 km) — the diagram appeared to have no satellite at all, because `ORBIT_VIEW_SCALE` was sized against an arbitrary pixel budget (130px) rather than the view box's actual available radius (`VIEW_CENTER − EARTH_VIEW_RADIUS`, 110px), so the satellite point could land outside the visible 300×300 area. Fixed by deriving `ORBIT_VIEW_SCALE` from the view box's real available radius, minus the satellite dot's own size, so the point at `MAX_ALTITUDE_KM` always stays fully inside the box.
3. **After answering the predictions and clicking "Show results" once, the predictions (correctly) became locked, but nothing indicated that the altitude slider, presets, and "Show results" itself remained fully usable for further exploration** — read by the owner as the whole experiment having frozen. Fixed by adding a short line, shown once the predictions are locked, stating plainly that predictions are locked but altitude exploration continues: "Your predictions are locked in above. You can still try as many different altitudes as you like below — move the slider or a preset, then click 'Show results' again."

Both fixes re-verified in a browser (Geostationary now shows its satellite point inside the diagram; the new hint line appears immediately once predictions lock, and re-running "Show results" at a new altitude correctly updates the results panel). The added hint line's wording was reviewed separately and approved as written by the owner (§28.1, 2026-09-28).

After that, the owner asked to also be able to change their predictions before a further altitude exploration, not just re-explore altitude with the original predictions. Added a "Change predictions" control next to the hint line; clicking it clears the three submitted predictions (re-enabling the three prediction controls, with the learner's prior choices still shown selected) and clears the results/tutor, which are gated on the submitted predictions, without resetting the chosen altitude. Re-verified in a browser: the prediction buttons re-enable and remain editable, changing one updates it correctly, the previous results/tutor disappear, and "Show results" can be used again to produce fresh results and a fresh tutor conversation against the edited predictions.

The owner then reported that the first version of this control (an inline underlined text link within the hint paragraph) was too easy to miss. Restyled as a standalone button on its own line below the hint text, with the hint text split into its own line ending "Or, change your predictions and start over:" immediately above it. The owner then asked for it to stand out further, since a plain white `toggle-button` still blended into the page; restyled using the app's existing `secondary-button` style (purple outline and purple text). The owner reported this still read as a white button, since `secondary-button`'s background is the page's plain white surface color — only its border and text are purple. Fixed by giving the button a light purple fill (`rgba(124, 58, 237, 0.12)`, the same tint `clock-readout` elsewhere in the app uses) on top of the existing purple border and text, so the button itself is visibly colored, not just outlined. The owner then asked for the fill a little darker; increased to `rgba(124, 58, 237, 0.22)`. Re-verified in a browser (zoomed screenshot) after each change. This wording is approved by the owner as written (§28.1, 2026-09-28).

A later, project-wide request (2026-09-29): a "A daily-life picture" paragraph (the swimmer-in-a-current-and-headwind analogy above) was added to the introduction. Approved by the owner as written (`CLAUDE.md` §28.1, 2026-09-29).

---

## Audit Update (2026-11-13)

Built to `docs/audit/gravity-and-curved-spacetime/09-draft-wording.md` ("all defaults" from the owner on 2026-11-13 to the ten questions of `09-gap-report.md`, and "approved" to the draft), plus the owner's requests during the review, listed at the end of the draft. Commits: `5546380` (physics), `691610f` (interface) and `c6d0d14` (documents). The physics (Earth GM 3.986004418 × 10¹⁴ m³/s², radius 6.371 × 10⁶ m, c = 299,792,458 m/s, the exact time-dilation factor for the speed effect, the first-order formula for the height effect, the balance radius 1.5 Earth radii) does not change.

**What changed.**
- **Layout.** A neutral introduction (the swimmer picture and the hints in "Your job" and in the first guess were removed; a bank-account picture replaces the swimmer), a line saying more links come after the tutor with one plain link (NASA Space Place, "What Is an Orbit?"), a collapsed "Words and formulas" box; then Part 1 "Predict, then watch" (amber), Part 2 "Now try it yourself" (pink), Part 3 "The results" (teal), Part 4 "The tutor" (blue). Parts 2 to 4 appear after the first orbit has run.
- **Part 1.** Three guesses: (1) "A satellite's speed slows its clock down. As the satellite's orbit gets higher, does that slowing get bigger, get smaller, or stay about the same?" (reworded to remove the answer, buttons "A bigger slowing / A smaller slowing / About the same slowing"); (2) is there an altitude where the speed and gravity effects exactly cancel (yes or no, as approved); (3) at about 20,200 km is the satellite's clock faster, slower or the same rate (as approved). An always-visible **Start over** replaces "Change predictions". Three choice buttons (ISS about 400 km, GPS about 20,200 km, geostationary about 35,786 km) and one Run that selects the next unrun orbit, with a bold notice, "Run all three orbits", and three progress pills. The satellite goes once round its ring in a fixed 1.8 seconds, which changes no number.
- **Orbit drawing.** Earth, the orbit ring, the satellite, the altitude line, faint rings for orbits already run with a legend, a note that it is not to scale (a square-root scale), and, only after all three orbits have run, a dashed pale-blue ring at the balance altitude (it used to be drawn from the first frame and gave away guess 2).
- **Graph.** Altitude across (0 to 36,000 km, linear), the clock's gain or loss in µs/day up (−60 to +60), a bold zero line ("Same as a ground clock"). Each orbit run adds three dots (violet speed effect, green height effect, amber net); the third run draws the three curves from the module's sweep. White marks, each drawn only once its feature is drawn and each joined to its own YOUR GUESS box by a straight leader: guess 3 (a ring above, on or below the zero line at 20,200 km) after the GPS orbit has run; guesses 1 (a short line, tilted down to the right for "a bigger slowing", up for "a smaller slowing", flat for "about the same"; only its direction counts) and 2 (a flag on the zero line, crossed out for "no"; only a marker) after the curves. The three boxes sit in a row along the bottom of the plot.
- **Captions.** One caption under each picture, in Part 1 and in Part 2, each with three-part "Look at / What it means / Why it matters" items shown only once the feature is drawn. A worked moment at the GPS orbit appears only once the GPS orbit has run. The geostationary item says the satellite keeps pace with Earth's spin and looks fixed in the sky above the same spot on the equator, and that the drawing does not show Earth spinning (owner's request).
- **Part 2.** The altitude slider (300 to 36,000 km, step 10, opening on 20,200 km), three preset buttons, "Show my altitude", a pink ring and satellite over Part 1's faint rings, three pink dots on the graph (pink fill, outlined in the colour of each effect), the newest labelled, a note that the guesses do not change the drawings or tables but this setting does, and "Runs so far". The lead names the three numbers (owner's request).
- **Results (Part 3).** Table 1: the orbits watched (speed, speed effect, height effect, net, with "your guess" tags and no verdict). Table 2, a check-up against Ashby (2003): the net rate offset 4.458 × 10⁻¹⁰ against the published 4.4647 × 10⁻¹⁰ (0.16 percent apart); the balance orbit 9,557 km from Earth's centre against about 9,545 km (0.12 percent apart); the direction for a GPS clock (faster, the same); the direction for a low orbit (slower, the same). Each table has a "What this table tells us" note; the first note gives the size of the GPS effect as a distance (38.5 µs × 300 m ≈ 11.5 km; Ashby's 30 cm per nanosecond gives 11.6 km; NASA Space Place's "a few miles each day"), not reconciled. The learner's guesses beside the results, and a pink line for the latest altitude. Numbers for an orbit not yet run are not shown.
- **Tutor (Part 4).** Observe and compare ask without stating an outcome or a verdict; the explanation opens "Your guesses, marked." and has seven points: speed and height act together; which wins depends on altitude, because a circular orbit's speed and altitude are linked; the balance altitude (about 3,186 km, 20.05 µs/day each way); real GPS satellites are far above it, so the clock runs fast (Ashby's published offset and the set frequency 10.229 999 995 43 MHz); the size of the correction as a distance; "the first experiment in this journey that uses real numbers for Earth and the speed of light" (softened from "the whole project"); and what the page leaves out.
- **Words box.** Plain meanings for altitude, orbit and satellite, orbital speed, microsecond, µs/day, geostationary orbit, GPS and weak-field formulas. The orbital speed formula (v = √(GM ÷ r), worked at the GPS orbit: 3.873 km/s) appears after the first run. The speed-effect formula, the height-effect formula, the net and the balance altitude (all worked at the GPS orbit: −7.21, +45.72, +38.51 µs/day; 1.5 × 6,371 km = 9,557 km) appear only after the tutor's explanation, because they give away guesses 1 to 3.
- **Links.** Before Part 1: NASA Space Place, "What Is an Orbit?" (last updated 29 September 2023). After the tutor only: NASA Space Place, "Is Time Travel Possible?" (last updated 30 April 2020); ESA, "Types of orbits" (30 March 2020); N. Ashby, "Relativity in the Global Positioning System", Living Reviews in Relativity 6 (2003), 1, doi 10.12942/lrr-2003-1 (the EMIS mirror page that was read).
- **Closing synthesis.** Unchanged except its references: the groups are named ("Relativity of Time and Motion", "Gravity and Curved Spacetime"), "Chapter 2" became "this group", "two-part journey" and "nine-plus-eleven" became the two group names and "twenty". The claim that Experiments 1 to 11 "follow logically from just these two" assumptions is kept, as decided.

**Findings during the build.** (1) The page's net fraction is 4.4576 × 10⁻¹⁰, which prints as 4.458 × 10⁻¹⁰ and is 0.16 percent from Ashby's value; the draft's 4.457 and 0.17 came from the rounded 38.51 µs/day and are corrected. (2) The module's exact time-dilation factor leaves the net at the balance altitude about a millionth of a µs/day from zero. (3) The draft's "about 3 times as far out" for the drawn rings was wrong and was dropped. (4) The browser check found overlapping labels, crossing guess leaders, a guide label on a curve, a pink label across the zero line and a table too wide; all were fixed, and the white marks' positions changed from the draft (trend line below the speed curve at 6,000 to 16,000 km, flag at 26,500 km, boxes in a row, box text "yes, there is one"). (5) One link had been written as an address that was never fetched; it now points to the mirror page that was read. (6) The geostationary line and Part 2's lead were reworded at the owner's request (the "What it means" line did not say what stays over one spot; the lead did not name the three numbers). (7) The "Balance altitude" words-box entry is held back whole until after the tutor.

**Physics module (new, with tests; `gpsTimeDilationExperiment.ts`).** `ALTITUDE_MIN_KM`, `ALTITUDE_MAX_KM`, `ALTITUDE_STEP_KM`, `DEFAULT_ALTITUDE_KM`, `ORBIT_PRESETS_KM`, `altitudeToRadiusMeters`, `microsecondsPerDay`, `balanceAltitudeKm`, `orbitSummary`, `effectSweep`, `hasBalanceAltitude`, `guessMarkers` (with `GUESS_LINE_ALTITUDES_KM`, `GUESS_LINE_TILT_MICROSECONDS`, `GUESS_LINE_OFFSET_MICROSECONDS`, `GUESS_FLAG_ALTITUDE_KM`, `GUESS_RING_ALTITUDE_KM`, `GUESS_RING_HEIGHT_MICROSECONDS`), `tutorMarking`, `ASHBY_PUBLISHED`, `netFractionCheck`, `balanceRadiusCheck`, `gpsDirectionCheck`, `lowOrbitDirectionCheck`, `distanceEquivalentKm`, `ASHBY_METRES_PER_NANOSECOND`, `ashbyDistanceKm` and `workedNumbers`. 10 new tests (20 in the file; the original 10 unchanged). Interface tests: 30 render tests in `GpsTimeDilationExperiment.test.tsx`. Full suite 3,024 passing; `tsc --noEmit -p tsconfig.app.json` and `npm run build` succeed.

**Open.**
- **No plain official page gives the microseconds per day.** The NASA Space Place page has no microsecond figure (it says "a few miles each day"); a search for "38 microseconds" found only third-party pages, none of which is linked or quoted (§29 rule 3(c)). The split of the net into about −7 and +46 µs/day is not in any source that was read (Ashby's split is +2.5046 × 10⁻¹⁰ and −6.9693 × 10⁻¹⁰, a different split against the rotating geoid), so the page shows its own split as calculated here.
- **Ashby (2003) was read in part** through a helper (the landing page and Sections 1, 4, 5 and 14; Sections 2, 3 and 6 to 13 and the PDF were not read). The net offset, the balance orbit, "30 cm per nanosecond" and the set frequency are short quotations from those sections, and every quotation attributed to Ashby, NASA Space Place and ESA should be checked against the live page. The page's links note says so.
- **The "10.229 999 995 43 MHz" figure** is from Ashby's Eq. 36 as quoted through a helper.
- **The chapter summary in `src/App.tsx`** (the "What you learned" and "What's next" lines for this chapter) still says "the first calculation in the whole project using real Earth numbers" and "this two-chapter journey". It was not in the approved draft and is unchanged; the owner's decision.
- **Not checked:** Table 2 and its note by eye, the other guess answers in a browser (a crossed-out "No" flag and the "about the same" marks are covered only by render tests), the rest of the synthesis, the words box opened, dark mode, narrow widths, other browsers, keyboard use, a real learner. The owner has reviewed the page and approved the wording changes above.

## Added detail: GPS timing, two real tests, and a "Go deeper" box (2026-11-28)

Built to `docs/audit/gravity-and-curved-spacetime/09-enrichment-draft-wording.md` (the introduction, tutor and links; the owner answered "all defaults" to its nine decisions) and, for the synthesis, to `09-synthesis-go-deeper-draft-wording.md` and `09-synthesis-go-deeper-v2-plan.md` ("all defaults" to both), at the owner's request (the added-detail pass of the Gravity group, last experiment). Code committed as `74cf370` (physics module and tests) and `c2710f1` (interface); documents in the commit after them. The three guesses, the orbit drawing, the graph, the guess marks, Parts 1 to 3, the closing synthesis's approved text (apart from one sentence) and every existing physics number are unchanged. The owner asked for the commit after viewing the built page; the wording was not approved line by line in this pass.

**What changed**
1. **Introduction** (neutral, §12): "What the earlier experiments showed" (Relativity 3 and 4, Gravity 2 and 6); "Why does a GPS satellite need a clock at all?" (a signal carries the satellite's position and its clock's time; distance = speed of light × travel time; overhead at 20,200 km ≈ 0.067 s; 1 ns ≈ 30 cm, 1 µs ≈ 300 m; four or more satellites); "How big is the system?" (31 operational satellites on 3 July 2023, about 20,200 km, 12 hours, atomic clocks); a **labelled set-up drawing** (Earth, three rings on the page's square-root scale, a GPS satellite, a wavy cyan radio signal, a receiver and a reference clock; nothing white) with a full caption; "How the page is laid out"; four new words (nanosecond, atomic clock, receiver, constellation; also in the words box); three neutral links above Part 1 (NASA Space Place "How Does GPS Work?", NASA SCaN "GPS", NIST "Knowing Where We Are") with a reworded note.
2. **Tutor.** Point 5 gains **a second source for the page's own split**: NIST says about 7 µs/day behind, 45 ahead, 38 net; the page found −7.21, +45.72, +38.51, which **agree to within 1 µs/day and are not NIST's numbers rounded** (45.72 rounds to 46). New **point 8, the first real test (NTS-2, 23 June 1977):** 442.5 against a predicted 446.5 parts in 10¹², about 38.6 µs/day (4.465 × 10⁻¹⁰ × 86,400 s), 4.0 apart = 0.9 percent ("about a 1% verification", Ashby), at 4.2 Earth radii against the page's 4.17. New **point 9, two Galileo satellites in the wrong orbit (2018):** climbing and falling about 8,500 km twice a day; Delva et al. 0.19 ± 2.48 × 10⁻⁵ from 1,008 days (0.00248 percent; 70 kg × 2.48 × 10⁻⁵ ≈ 1.7 g); Herrmann et al. 4.5 ± 3.1 × 10⁻⁵ for the same effect; Gravity Probe A (1976) within 140 parts per million; with a **comparison drawing** (three bars on a log scale, shorter is closer; the 2018 result is roughly 360 times closer than 1977's) and caption. Each has "Two limits".
3. **Links after the tutor** (four added): NIST "Putting Einstein to the Test", the ESA 2018 Galileo article, Delva et al. (arXiv 1812.03711) and Ashby (2003) on PubMed Central. The note that said no page gives the microseconds per day now says NIST does.
4. **"Putting It All Together", a collapsed "Go deeper" box** after "Why the full explanation comes now". It opens with the owner's **Introduction A (the two special-relativity postulates, A1 to A8) and Introduction B (the general-relativity foundations, B1 to B9, and the field equations)** from the owner's file `einstein-relativity-illustrated .md` (lines 21 to 757), converted by a script **word for word**. Changes to the owner's wording: LaTeX written as plain Unicode, straight apostrophes made curly, three cross-references reworded ("Section 4 derives…" now "Experiment 4 of 'Relativity of Time and Motion' works it out", "Section 15 shows…" now "the picture below and exercise B show…", and the heading about "the 25 sections" replaced). Seven of the file's eight text diagrams are preformatted blocks; the chain diagram in B6 is replaced by a drawing. **All 13 of the owner's pictures** (`relativity-diagrams/`, copied to `public/images/relativity-diagrams/`) sit beside their text, each with "How to read", Look at / What it means / Why it matters and "Where the real picture comes from". **Part C** keeps what A and B do not say: mass and energy (one gram 9 × 10¹³ J; γ; E = pc = hf), a special-versus-general table, five confusion questions and three exercises with hidden answers; links to four official pages (DOE, ESA, NASA "10 Things Einstein Got Right", NASA "What Is Microgravity?"); ten extra words in the words box after the tutor's explanation.
5. **One approved sentence changed.** "General relativity rests on two core ideas: one is a foundational assumption, the other is the theory's central claim." is now "General relativity has no single agreed list of starting assumptions like special relativity's two. It is usually taught through a few guiding ideas. Here are the two you tested, and the box below this page adds the rest." (decided on the owner's "you decide"; reason: the owner's file is right that there is no standard numbered list).

**History of the box.** A first version (a selection of 11 short sections in my own wording, with the pictures) was built the same day and **replaced before it was committed**, because the owner did not find the file's initial explanation of the two theories in it. The second version is the one described above.

**Corrections found while building**
* NIST's 45 and 38 are not the page's 45.72 and 38.51 rounded; the page now says "within 1 µs/day" and a test checks it (the draft had said "round to the same").
* ESA's 2018 article says the gain is "a few tenths of a microsecond per day" and gives "around 10 km daily" in the same sentence; a few tenths of a microsecond is about 100 m, not 10 km. Only "around 10 km daily" is quoted.
* The 2018 result is 361.3 times closer than 1977's; the caption says "roughly 360" and shows the division.
* The owner's picture 04 puts flashes A and B **4** light-seconds apart; the worked example uses the picture's numbers (A at +1.5 s, B at −1.5 s, 3 s apart) and gives the 1-light-second case (−0.75 s) as a quarter of it.
* Exercise B: 2 × 0.94 is 1.88 but the exact value is 1.886; the answer says "about 1.9 (1.89 with more decimals)". The owner's file's 9.42 ns/day at 1,000 m is 9.43 with the exact speed of light.

**Physics module (new, tested; `gpsTimeDilationExperiment.ts`).** `signalTravelNumbers()`, `realTestNumbers()`, `deeperNumbers()` and `fileWorkedNumbers()`. 22 new physics tests (20 to 42 in the file; the commit message of `74cf370` says 24 new and 37, which is wrong). 20 new render tests (30 to 50 in `GpsTimeDilationExperiment.test.tsx`: 9 for the introduction, tutor and links; 11 for the box, including a sample of 13 sentences checked against the owner's wording). The figures in the owner's text are its own words; `fileWorkedNumbers()` holds the same figures computed, and tests show each one is right. Full suite: 156 files, 4,809 tests passing. `tsc --noEmit -p tsconfig.app.json` and `npm run build` pass.

**Source status (2026-11-28; all pages read through helpers, so quotations need a live check)**

| Statement | Source | Status |
|---|---|---|
| A receiver finds its position from signal travel time; about 20,200 km every 12 hours; atomic clocks; "over 30" satellites | NASA SCaN, "GPS" (updated 25 Sep 2023) | Read (extract); no relativity text |
| Four or more satellites; 30+ satellites | NASA Space Place, "How Does GPS Work?" (27 Jun 2019) | Read (extract); no clock figures |
| 31 operational satellites on 3 July 2023; "approximately 20,200 km"; at least four visible from nearly anywhere | GPS.gov, "Space Segment" | Read (extract); no update date; its picture has no credit line |
| Atomic clocks essential; satellite clocks drift and are corrected from the ground | NIST, "Knowing Where We Are" (2 Jul 2025) | Read (extract) |
| About 7, 45 and 38 µs/day; "longest-running test" | NIST, "Putting Einstein to the Test" (3 Apr 2025) | Read (extract) |
| NTS-2: 442.5 against 446.5 parts in 10¹², "about 1%", 4.2 Earth radii | Ashby 2003, Section 5 (PubMed Central copy) | Read, about 80 percent of the text; the sub-section number not found; Springer, EMIS and Living Reviews copies could not be fetched |
| One nanosecond is about 30 cm | Ashby 2003; also calculated from c | Read through the helper; calculated here |
| Galileo 5 and 6; 8,500 km; over 1,000 days; fivefold; Gravity Probe A 140 ppm; "around 10 km daily" | ESA, 4 Dec 2018 | Read in full; one slip (above) |
| 1,008 days; 0.19 ± 2.48 × 10⁻⁵; factor 5.6 | Delva et al. 2018 | Read in full (arXiv HTML) |
| 4.5 ± 3.1 × 10⁻⁵; factor 4 | Herrmann et al. 2018 | Read in full (arXiv HTML) |
| Space and time are one spacetime; the speed of light is the same for any observer; gravity is how mass warps spacetime; E = mc²; satellites' clocks run faster | DOE "DOE Explains…Relativity" (6 Nov 2026); ESA "Spacetime curvature" (2015, updated 2019); NASA "10 Things Einstein Got Right" (2019, updated 2025) | Read (extracts); the ESA page speaks of mass only |
| Things in free fall float | NASA, "What Is Microgravity?" (grades 5 to 8) | Read (extract); does not name the equivalence principle |
| **Energy, not only mass, curves spacetime; no single agreed list of general-relativity postulates; the field equations as the extra law; every statement in Introduction A and B and Part C** | The owner's file (no citations) | **No source read.** No official page was found that says energy also curves spacetime or that names the field equations; textbook relativity, unchecked |
| Hafele and Keating's airplane clocks (1971) | One US Navy item (DVIDS); the Science papers not read | **Not used** (decision 5: leave out until a second source is read) |
| A picture of the wrong orbit or of GPS | ESA ("ESA Standard Licence"), NASA, NOAA (terms not read) | **Not used**: no credit line and terms found |

**Open**
* **Nothing in the owner's file is sourced**; no official page was found for energy curving spacetime or for the field equations (§29 rule 3(c)).
* **Ashby (2003) was read through the PubMed Central copy** (about 80 percent). The "1977" details, "about 1%" and 4.2 radii are from Section 5 through a helper; the live page should be checked.
* **No photograph** (no usable credit and terms). Hafele and Keating not used.
* **The owner's picture 06** has its "Reunion" label hidden behind the legend; the caption describes the reunion without relying on the label. The picture itself was not changed.
* **A and B are above the project's "basic science" level in places** (the Lorentz transformations, the square-root metric formula, the field-equation symbols); kept as written, in a collapsed box that says it is optional.
* **The page is long when the box is open** (about 56,000 characters).
* **The chapter summary in `src/App.tsx`** still says "the first calculation in the whole project" and "this two-chapter journey" (open since 2026-11-13); not changed.
* **The original `relativity-diagrams/` folder and `einstein-relativity-illustrated .md`** are the owner's files and are not committed; the box uses copies of the pictures in `public/images/relativity-diagrams/`.
* **Not checked:** narrow widths, dark mode, other browsers, a real learner; every caption and every line of the 700 lines of A and B read on screen.
* **Checked in Chrome on 2026-11-28 (about 1,295 px):** the set-up drawing; the comparison drawing; a full run through the three guesses, three orbits and three tutor questions; the open box (all four Part headings, 13 figures, 7 preformatted blocks, the first caption, the chain drawing, the A1.2 train diagram, the A6 Lorentz section, the opening paragraphs).


## Audit Update: field guide (2026-12-13)

Built as the **sixth and last Gravity experiment of Step 10 of the clean-up plan** (field guides for the 43 chapters that lack one; one experiment at a time; Gravity 3, 4, 5, 6 and 8 were first), at the owner's "all defaults"; the owner then asked to update the specifications and commit ("update specs and commit", 2026-12-13). Draft and source table: `docs/audit/gravity-and-curved-spacetime/09-fieldguide-draft-wording.md`. Committed `5f9eef5` (code). The wording was built on the owner's defaults and is **not yet approved line by line** (§28.1). The introduction, Parts 1 to 3, the Words and formulas box, the tutor's nine points (the factory offset, NTS-2, Galileo 5 and 6, Gravity Probe A), the closing synthesis and "Go deeper" box, the seven links already on the page and every earlier number do not change.

**What changed.** A "GPS field guide" (`GpsTimeDilationFieldGuide.tsx`) appears after the tutor's explanation, below "Want to know more?". It is not shown earlier, so it gives nothing away before the guesses (§12). Nine sections:
1. Myth, fact or still a mystery? (a phone needs an atomic clock; satellites track your phone; only the United States has satellite navigation; GPS is only for maps; GPS would only be a little off without relativity; GPS is recent).
2. How a phone finds its place and its own time (NASA and ESA: signals carry position and time; travel time gives distance; the receiver re-sets its wristwatch-grade clock from at least four satellites). **The reason for four (three place numbers plus the clock error) is the guide's own and is marked as such.**
3. What a clock error costs in metres, with **our own log-scale bar diagram** (16 nanoseconds = GPS.gov's 4.9 m smartphone figure; 100 nanoseconds = 30 m; 1 microsecond = 300 m; one day of the page's gain, 38.5 microseconds = 11.5 km), a "How to read this diagram" caption, a worked moment, three look-at / what-it-means / why-it-matters items and a "Where the real picture comes from" line; and **a calculation made here**: at the page's net of 4.46 × 10⁻¹⁰, an uncorrected clock reaches 16 nanoseconds in about 37 seconds (with the honesty line that the 4.9 m includes other errors).
4. How steady are the clocks? (ESA: maser 0.45 ns and rubidium 1.8 ns over 12 hours; the 12-hour relativity shift, about 19 microseconds, is about 43,000 and 11,000 times those).
5. Not only GPS: GPS.gov's list of other systems (counts undated); Galileo at 23,222 km in three planes (ESA); **a Galileo-height clock gains about 40.7 microseconds a day by the page's formula, marked "not a published figure"**; both far above the balance altitude (about 3,185 km).
6. Beyond maps: GPS as a clock (GPS.gov: time to within 100 billionths of a second; networks, banks, markets, power grids; ≤30 nanoseconds relative to UTC(USNO), 95 percent, for a fixed time-transfer receiver).
7. A timeline (1977, 1978, 1993, 2014, 4 December 2018, 3 July 2023). 8. How sure are we? 9. Where the sources differ, and what this guide does not tell you.
Then "Going further" (six links, none repeated from the page's seven) and a source note.

**Physics module (CLAUDE.md §9, §10).** `lightDistanceMetres`, `uncorrectedClockCheck`, `galileoHeightNet`, `clockSteadinessRatios`, `logFraction`, `clockCostBars`, `CLOCK_COST_AXIS`, `SMARTPHONE_TYPICAL_ERROR_METRES` and `GPS_GUIDE_FACTS` in `src/physics/gpsTimeDilationExperiment.ts` (6 new tests); 7 new render tests in `GpsTimeDilationExperiment.test.tsx`. Full suite 6,729 tests, `tsc` and `npm run build` pass.

**Source notes.** GPS.gov's old addresses return 404; the current ones were found from its own home page, and none prints a date (the guide says "read 13 December 2026"). Every quoted fragment was re-checked against the live page (all matched; the "≤" before 2.0 m and 30 nanoseconds is kept).

**Gaps recorded (§29 rule 3(c)), searched 2026-12-13:** why four satellites are needed (no page reasons it; the guide's own reasoning, marked); GPS.gov's dates for first and full operation and improved civilian accuracy (not found; only NASA's 1978 and 1993 are used, no 1995 or 2000); Galileo's orbital period; the confidence level of the 4.9 m; a dated count of the other systems' satellites; a published Galileo relativity correction (calculated here instead).

**Not checked:** narrow widths, dark mode, other browsers. Checked in Chrome on the dev server (about 1,295 px): the whole flow to the guide, the nine sections, six links, no bad numbers; the diagram's text was checked in the page for clipping and overlap (one footnote line was shortened), not by eye.

## Audit Update: opening hook (2026-12-20)

Approved by the owner on 2026-12-20 ("approved. update specs and commit"); code in `12bea1c` (`src/components/GravityHooks.tsx`). This chapter had no opening paragraph of facts, so one was added in the boxed style that Cosmology 1 and Relativity 1 to 11 use (amber left border, light amber background): title "Two satellites in the wrong orbits", two short paragraphs of real figures, and a source line ("Where these facts come from: ESA's December 2018 page on the Galileo satellites. As of December 2026."). It gives no answer to the chapter's prediction (CLAUDE.md §12); note: these are Galileo satellites, not GPS, and the hook says so; NIST's 38 microseconds a day is not used. The figures were checked against the live pages on 2026-12-20 through a summarising fetch tool, so quotations are extracts, not guaranteed verbatim. The title, both paragraphs and the source line are new wording, approved with the rest. Not checked: narrow widths, dark mode, other browsers.
