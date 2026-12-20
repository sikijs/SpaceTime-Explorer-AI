# Gravity and Curved Spacetime — Experiment 6: Why Do Planets Orbit Instead of Falling In?

**Status: built, complete-flow tested in a browser, finally reviewed against this specification, and line-by-line wording approved (`CLAUDE.md` §21 Steps 9–10, §28.1; 2026-09-27).** This specification was drafted per `CLAUDE.md` §23 Stage 3, following the proposal Claude Code made in conversation on 2026-09-27, in response to the milestone set after Experiment 5 (what curves spacetime? mass and distance) was completed. Experiment 5's own "Relationship to Later Experiments" section named two candidate directions — orbits, and light bending — without approving either. Claude chose orbits (see the conversation) as the more direct extension of Experiment 4's geodesic idea. All "Decisions Needing Human Review" items were confirmed by the owner (2026-09-27). Physics model (`src/physics/orbitExperiment.ts`), interface, prediction, results panel, and tutor (`src/components/OrbitExperiment.tsx`, `src/components/OrbitTutor.tsx`) are built and wired into the guided journey. Full suite: 218/218 passing. See "Implementation Notes" below for the correctness refinement, the two gaps found and fixed during the final review, and the one addition made during wording review.

## Implementation Notes

While implementing the physics model, a correctness issue was found with the escape-detection approach as originally drafted below (a fixed large-radius threshold): a real, bound elliptical orbit can have a farthest point (apoapsis) that exceeds almost any fixed radius multiple while still eventually turning back, so a naive radius threshold can misclassify a genuinely bound orbit as an escape. Fixed by classifying using the body's specific orbital energy (`E = ½v² − GM/r`), the actual conserved physical quantity that determines bound vs. unbound in real two-body gravity, together with the collision-radius check for falling in. The trajectory itself is still fully numerically integrated, exactly as drafted below — this changes only the decision rule applied to it, from an arbitrary distance threshold to the correct physical criterion. The Physics Model section below reflects this.

The final review against this specification (§21 Step 10) found and fixed two gaps, both cases where this specification's own draft text (copied into the implementation) fell short of a firmer requirement stated elsewhere in this same specification:

1. **The introduction stated only 3 of the 5 assumptions the "Physical Situation" section requires to be told to the learner.** The draft introductory text below only ever had 3 bullets; the "no friction, air resistance, or other body nearby" and "mass and distance are relative, made-up quantities, not real kilograms or meters" assumptions were missing from it. Fixed by adding both bullets to the introduction (and to the draft text below, to keep this specification in sync per `CLAUDE.md` §28.2).
2. **Success Criterion 4 requires both the introduction and the tutor to state plainly that this experiment uses first-order Newtonian gravity, not the exact general-relativistic treatment — but the "AI Tutor Behavior" section's four-point explanation draft never did.** Fixed by adding a fifth explanation point to the tutor (and to the draft text below) stating this directly.

No other gaps were found against `docs/PROJECT.md`, `AGENTS.md`, or this specification.

During the owner's line-by-line wording review (§28.1), the owner asked for the tutor's explanation point 3 (too little/too much/just right sideways motion) to be supported with a daily-life analogy, per `CLAUDE.md` §15. Added: a Newton's-cannonball-style example (throwing a ball harder and harder off a cliff; thrown hard enough, it keeps falling while the ground curves away beneath it just as fast, so it never lands). All other wording was approved as drafted, with no further changes requested.

**Revised 2026-09-27, after the owner returned to ask what "sideways speed" means:** the introduction's "What happens" line first tried a geometric definition alongside a daily-life example (a right angle to the line toward the mass, "like tossing a ball to the side"), which the owner found confusing — two descriptions competing rather than one clear picture. Replaced with a single consistent image: watching from directly above, like two marbles on a table, with "sideways" meaning a push that sends the object passing by the mass rather than toward or away from it. Per `CLAUDE.md` §15.

**Further revised 2026-09-27**, after the owner asked whether the sideways push can be at an angle: confirmed it is always exactly perpendicular to the line toward the mass — `runOrbitExperiment` always launches in the fixed +y direction (see its own comment above `OrbitPoint`); the learner's slider changes only the push's speed, never its direction. Added a new assumption bullet to the introduction (and here) stating this explicitly, since it was previously implicit in the physics model but never told to the learner.

**Further revised 2026-09-27**, after the owner said the word "sideways" itself was confusing throughout, independent of any one explanation of it: replaced it everywhere in learner-facing text with a concrete, indexical description tied to the fixed on-screen picture — the object always starts to the right of the mass and receives one push straight up on the screen at the very start, after which gravity alone acts on it. Learner-facing language now speaks of a "push" and its "strength" (weak/strong) rather than "sideways speed" or "sideways motion," in the introduction, predictions, results panel, slider label, tutor, and the chapter summary (`src/components/OrbitExperiment.tsx`, `src/components/OrbitTutor.tsx`, `src/App.tsx`). Internal, non-learner-facing physics/architecture language in this specification (e.g. "Required Physics Tests," "Relationship to Previous Experiments") still uses "sideways" as an accurate technical description of the launch direction and was left unchanged. Re-verified in a browser.

**Bug found and fixed 2026-09-27**, while re-verifying the animation after the wording pass above: the owner reported the small orbiting object wasn't visible in the animation. The object's marker in `OrbitExperiment.tsx` was gated on `isRunning`, so it vanished the instant the animation finished, leaving only the central mass and the traced path — the object was correctly drawn during playback but disappeared right when the learner would look at the final result. Fixed by rendering the marker whenever a result exists (`result && currentPosition`), regardless of running/complete status, matching the pattern already used for `BlackHoleExperiment.tsx`'s probe marker. Re-verified in a browser.

**Further bug found and fixed 2026-09-27**: the owner then noted the object still wasn't visible *before* Run is clicked — the marker was still gated on a `result` existing at all, so only the central mass showed in the idle state. Fixed by giving `currentPosition` a default value of the fixed launch point (`INITIAL_DISTANCE, 0`) when no result exists yet, and always rendering the marker (no longer conditional on `result`), so the object is visible at its starting point from the moment the scene loads, exactly as `BlackHoleExperiment.tsx`'s launch-point marker already is. Re-verified in a browser.

**Further bug found and fixed 2026-09-27**: the owner reported the Run button "always stays grey even when all predictions are made." The button was a plain `<button>` with no `className`, so it never picked up this project's `.action-button` styling (the colored, disabled-vs-enabled pill style every other experiment's run/launch button uses) — it always rendered as an unstyled default button regardless of its actual `disabled` state, which looked grey either way. Fixed by adding `className="action-button"` to `OrbitExperiment.tsx`'s Run button. The same missing class was found and fixed in `BlackHoleExperiment.tsx`'s Launch button while checking for the same bug elsewhere. Re-verified in a browser: both buttons now show the disabled grey pill before predictions are complete and the active colored pill after.

A later, project-wide request (2026-09-29): a "Why even ask this" paragraph was added to the introduction, deliberately without the Newton's-cannonball analogy already used in the tutor, to avoid spoiling the three push-strength predictions. Approved by the owner as written (`CLAUDE.md` §28.1, 2026-09-29).

## Overview

Experiment 4 showed that a geodesic — a path that is "as straight as possible" — can converge with a nearby geodesic purely because the surface it is drawn on is curved, with nothing pushing either path sideways. This experiment shows the other half of that same idea: a geodesic can also curve *around* a mass instead of falling straight into it, if it starts out moving sideways. There is no new force at work and nothing pushes the orbiting body sideways to keep it up — its path is still "as straight as spacetime allows," exactly like Experiment 4's two travelers, only now traced out by one object with sideways motion near a mass instead of two travelers on a sphere.

The learner launches a small object near a fixed central mass with some sideways speed, and watches what happens: falling straight in, flying off and never coming back, or curving around and returning — all from the same mass, the same starting distance, and only the sideways speed changed.

This experiment uses ordinary first-order (Newtonian) gravity, not the exact general-relativistic treatment, exactly as Experiments 2, 3, and 5 already do, and says so plainly.

---

## Learning Objective

After this experiment, the learner should understand:

1. An orbit is not the result of a special "centrifugal" force balancing gravity — it is a single geodesic, curving under gravity alone, that happens not to fall in or escape.
2. The same starting distance and the same mass can produce three completely different outcomes — falling in, escaping, or orbiting — depending only on how fast the object is moving sideways when it starts.
3. "Falling in a curve" and "falling straight down" (Experiment 1) are the same kind of motion; an orbit is what falling looks like when there is also sideways motion to begin with.
4. This connects back to Experiment 4: the orbiting object's path is a geodesic, curving because spacetime near the mass is curved (Experiment 4), and how strongly it is curved depends on the mass and distance (Experiment 5).

---

## Physical Situation

A single fixed central mass, drawn at the center of the scene. A small orbiting body starts at a fixed distance from the mass, moving directly sideways (perpendicular to the line joining it to the mass) at a learner-chosen speed. The learner watches the body's path unfold over time in a 2D top-down view — the first experiment in this project to show motion in two dimensions at once, rather than a single line or a fixed 1D separation.

### Simplifying assumptions (must be stated to the learner, in plain language)

- This experiment uses ordinary Newtonian gravity (the same inverse-square law used to predict real satellite and planetary motion to good accuracy), not the exact general-relativistic treatment — consistent with Experiments 2, 3, and 5's own first-order approximations.
- The central mass does not move (it is far heavier than the orbiting body, so its own motion can be ignored, as is standard for e.g. a planet orbiting the Sun).
- There is no friction, air resistance, or other body nearby — only the one mass and the one orbiting object.
- Mass and distance are relative, dimensionless quantities, as in Experiment 5, not real kilograms or meters.
- This experiment is non-relativistic in the same sense as Experiments 2, 3, and 5: nothing here moves close to `c`.

### Not introduced

Real astronomical values, elliptical-orbit geometry beyond what the simulation shows directly, orbital energy/angular-momentum formalism, general-relativistic orbital effects (e.g. perihelion precession), light bending — candidates for later experiments, not this one.

---

## Physics Model

Ordinary Newtonian gravity in two dimensions: the orbiting body accelerates toward the central mass with a magnitude proportional to the mass and inversely proportional to the square of the distance (the inverse-square law), computed by direct numerical integration of the equations of motion — not a shortcut formula, so that falling-in, escaping, and orbiting all fall out of the same single calculation rather than being special-cased.

```typescript
// src/physics/orbitExperiment.ts
export interface OrbitPoint {
  t: number
  x: number
  y: number
}

export type OrbitOutcome = 'falls-in' | 'escapes' | 'orbits'

export interface OrbitExperimentResult {
  gravitationalParameter: number   // GM, dimensionless ("how strongly the mass pulls")
  initialDistance: number          // dimensionless
  initialSpeed: number             // dimensionless, sideways
  circularSpeed: number            // sqrt(GM / initialDistance) — the exact speed for a circular orbit
  escapeSpeed: number              // sqrt(2 * GM / initialDistance)
  outcome: OrbitOutcome
  trajectory: OrbitPoint[]
}

export function runOrbitExperiment(
  gravitationalParameter: number,
  initialDistance: number,
  initialSpeed: number
): OrbitExperimentResult
```

- The body starts at `(initialDistance, 0)` moving in the `+y` direction at `initialSpeed`.
- Acceleration at position `(x, y)`: `a = -gravitationalParameter * (x, y) / r³`, where `r = sqrt(x² + y²)`.
- Integrated with a fixed-step symplectic (leapfrog / semi-implicit Euler) method, chosen because it conserves orbital energy far better than plain Euler over many steps — a plain Euler integrator would make circular orbits visibly spiral due to integration error alone, which is not a real physical effect and would misrepresent the physics.
- The simulation stops and classifies the outcome as soon as one of these is true, whichever comes first:
  - `r <= collisionRadius` (a small fixed fraction of `initialDistance`) → **`falls-in`**.
  - The body's specific orbital energy `E = ½(vx² + vy²) - gravitationalParameter / r` is positive (beyond a small numerical tolerance) **and** the body's radial velocity is outward → **`escapes`**. Energy, not a distance threshold, is what actually separates a bound orbit from an unbound one in real two-body gravity: a highly eccentric but still-bound orbit can travel arbitrarily far from the mass before turning back, so a fixed "far enough away" radius could otherwise misclassify a genuinely bound orbit as an escape.
  - A fixed maximum simulated time (`8` circular orbital periods) is reached without either → **`orbits`** (bounded — either it never satisfied the escape condition, or it did turn back before the check, and Experiment 6's own tests confirm this holds for the presets actually offered).
- `circularSpeed` and `escapeSpeed` are computed directly from the standard formulas (not simulated) and used only for the Results Display and physics tests, never revealed to the learner as an equation before they predict.
- `gravitationalParameter` and `initialDistance` are fixed per run by the learner's chosen presets (see "Learner Controls"); the physics function itself takes them as plain arguments and performs no clamping — control-level clamping, if any, happens in the calling component, matching Experiment 5's pattern of keeping arguments validated at the boundary and the physics function focused on the calculation.

---

## Learner Controls

- **Push strength**: a single slider or preset control — the strength of the one push the object gets at the start, always in the same fixed direction — expressed relative to the circular-orbit speed at the fixed starting distance and mass (e.g. "0% to 200% of circular speed"), so the same control sensibly spans all three outcomes regardless of the chosen mass/distance. This is the experiment's one primary control, matching Experiment 3's pattern of one focused variable per scene.
- Mass and starting distance are held fixed at reasonable constants for this experiment (not reusing Experiment 5's mass/distance presets as learner controls — see "Decisions Needing Human Review" item 1), so the learner's attention stays on the one variable that actually determines the outcome.

---

## Prediction Activity

Before running, the learner is asked (draft wording, pending owner review, §28.1):

1. "If the starting push is very weak, what do you think happens: does it fall into the mass, fly away and never come back, or curve around and come back to where it started?"
2. "If the starting push is very strong instead, which of those three do you expect?"
3. "Is there a push strength in between where something different happens?"

Each with the same three choices ("Falls in" / "Flies away and never returns" / "Curves around and comes back"). Not scored.

---

## Experiment Behavior

### Introductory text (draft — pending owner review, §28.1)

> **The question.** Why do planets go around the Sun instead of falling straight into it, or flying off into space?
>
> **Why even ask this.** It's easy to think of an orbit as some special, different kind of motion from just "falling" — planets seem to glide around forever, while a dropped ball simply falls straight down and stops. This experiment asks whether that apparent difference is real, or whether an orbit might just be a particular kind of falling, seen from the right angle.
>
> **What happens.** You'll watch this from directly above, like looking down at two marbles on a table. A small object starts to the right of a fixed mass, and you'll give it a single push — straight up on the screen — at the very start. After that, gravity is the only thing acting on it, constantly pulling it back toward the mass on the left. You choose how strong that starting push is, then watch what path the object follows.
>
> **Your job.** Try a weak push and a strong push, and see what happens to the path.
>
> **What we assume.**
> - This uses ordinary gravity (the same rule used to predict real satellites and planets), not the exact general relativity from Experiment 4's curved-spacetime picture — a simplification also used in Experiments 2, 3, and 5.
> - The central mass doesn't move; only the small object does.
> - The push always points the same way — straight up on the screen. Only how strong it is changes; its direction never does.
> - There's no friction, no air resistance, and no other mass nearby — just this one mass and the orbiting object.
> - The mass and distance here are relative, made-up amounts, not real kilograms or meters.
> - Nothing here moves anywhere close to the speed of light.

### Display

A top-down 2D view: the central mass at a fixed point, and the orbiting body's path traced out as it moves, in real time as the simulation runs.

### Run

The path animates over a fixed real-world duration regardless of how much simulated time it represents (`CLAUDE.md` §11 — playback speed must not change the physical result); if the outcome is reached (collision or escape) before the animation's nominal duration, the animation stops there rather than continuing to draw nothing.

---

## Results Display

- The chosen push strength, and how it compares to the circular and escape speeds at the fixed mass and distance (e.g. "you launched at 65% of circular speed").
- The final outcome (fell in / escaped / orbited), stated in plain language.
- The full traced path, left on screen after the run.
- The learner's three predictions, shown beside what actually happened.

---

## Expected Observations

1. A very weak push (well below circular speed) results in falling in.
2. A very strong push (well above escape speed) results in escaping.
3. Speeds at or near the circular speed result in a closed orbit (circular or elliptical) that returns to its starting point.
4. Exactly at the circular speed, the path is a circle at constant distance from the mass.

---

## Expected Learner Understanding

The learner should be able to say: "An orbit isn't a special force holding something up — it's just falling, curved by the one push it got at the start. The same mass and the same starting distance can make an object fall in, fly away, or orbit forever, depending only on how strong that starting push was."

---

## New Concepts Introduced

- **Orbit** as a geodesic under gravity alone, not a balance of forces.
- The idea that a single starting condition (the strength of the initial push) determines which of three qualitatively different outcomes occurs.

---

## Relationship to Previous Experiments

- Directly extends Experiment 4's geodesic idea: the orbiting body's curving path is a geodesic, just as the two travelers' converging paths were.
- Uses Experiment 5's mass/distance-drives-curvature idea conceptually (a stronger, closer mass curves spacetime more, which is why the required sideways speed to orbit depends on both), though this experiment does not reuse Experiment 5's code directly — it computes Newtonian gravity, a distinct (if related) first-order model, not a call into `strengthsForMassAndDistance`.
- First experiment requiring genuine 2D motion and a numerical trajectory simulation, rather than a 1D drop, a fixed geometric relationship, or a closed-form time-dilation factor — a real architectural step beyond Experiments 1–5, flagged for review below.

## Relationship to Later Experiments

None approved. Escape speed and orbital shape here could motivate a later experiment on light bending (the same geodesic idea, but for something that cannot fall in or slow down) or on black holes (what happens when `collisionRadius` cannot be escaped from at any speed) — not proposed or approved here.

---

## Required Physics Tests

1. At `initialSpeed = 0`, the body falls straight toward the mass along the line to it (no sideways deviation) and the outcome is `falls-in`.
2. At `initialSpeed = circularSpeed`, the distance from the mass stays within a small numerical tolerance of `initialDistance` for the full simulated duration, and the outcome is `orbits`.
3. At `initialSpeed` well above `escapeSpeed`, the outcome is `escapes`.
4. At `initialSpeed` well below `circularSpeed` but greater than 0, the outcome is `falls-in`.
5. `circularSpeed` and `escapeSpeed` match the standard closed-form formulas (`sqrt(GM/r)`, `sqrt(2GM/r)`) for several `(gravitationalParameter, initialDistance)` pairs.
6. The simulation conserves total orbital energy to within a small numerical tolerance over one full orbit at `circularSpeed` (verifying the integrator is accurate enough not to misrepresent the physics as spiraling).
7. Deterministic across repeated calls for the same inputs; independent of any UI or animation state.
8. Invalid inputs (`gravitationalParameter <= 0`, `initialDistance <= 0`, `initialSpeed < 0`) throw, matching the validation pattern in `gravitationalTimeDilationExperiment.ts` and `tidalEffectExperiment.ts`.

---

## AI Tutor Behavior

Follows the predict → observe → explain pattern of Experiments 1–5 in this phase:

- **Before the run:** helps the learner form all three predictions; does not reveal the answer.
- **During the run:** silent.
- **After the run:**
  1. Observation: "What happened to the path this time — did it fall in, fly away, or come back around?"
  2. Prediction comparison: the learner's three predicted outcomes beside what the simulation actually showed for their chosen push strength.
  3. Conceptual question: "The mass and the starting distance were the same the whole time. What was the only thing that changed between falling in, escaping, and orbiting?"
  4. Explanation: (1) the object is always just falling under gravity, exactly like Experiment 1's dropped ball — the only push it ever got was the one at the very start; (2) the only difference is how strong that starting push was; (3) too weak a push and it falls in before it can "miss" the mass; too strong and it flies past and never comes back; just the right strength and it keeps "missing" the mass forever, which is what an orbit is — illustrated with a daily-life analogy (throwing a ball harder and harder off the edge of a cliff: thrown hard enough, it keeps falling while the ground curves away beneath it just as fast, so it never lands); (4) this is the same idea as Experiment 4's geodesics — the path is as straight as spacetime allows, and it curves because spacetime near the mass is curved (Experiment 4), by an amount that depends on the mass and distance (Experiment 5); (5) this used ordinary, first-order gravity — the same rule used to predict real satellites and planets — not the exact general-relativistic calculation, the same simplification Experiments 2, 3, and 5 use.
  - The tutor must not introduce real astronomical values, elliptical-orbit mechanics beyond what the learner directly observed, light bending, black holes, or general-relativistic orbital effects — out of scope for this experiment.

---

## Decisions Needing Human Review

1. **Newtonian approximation, explicitly caveated.** Proposed: state plainly, in the introduction and tutor, that this uses ordinary (first-order) gravity, not the exact general-relativistic orbit calculation — matching Experiments 2, 3, and 5's own precedent of naming their approximation rather than presenting it as exact. Needs confirmation.
2. **2D motion and a numerical trajectory simulation are new to the project's architecture** (every prior physics model is 1D or a closed-form relationship; this one integrates equations of motion step by step). Needs confirmation that this added complexity is acceptable for this experiment.
3. **Fixed mass and distance, single learner control.** Proposed: hold mass and starting distance fixed constants and let the learner vary only sideways speed (expressed relative to circular speed), rather than reusing Experiment 5's mass/distance presets as additional controls, to keep the one variable that determines the outcome unambiguous. Needs confirmation, or a preference for also varying mass/distance.
4. **Title** — "Why Do Planets Orbit Instead of Falling In?" — working title, needs confirmation or an alternative.
5. **Exact numeric constants** (the gravitational parameter, starting distance, collision/escape radius thresholds, maximum simulated time, integrator step size) are not yet chosen. Claude proposes to pick reasonable defaults reproducing the "Expected Observations" above and present them for confirmation once implementation begins, following the pattern used for Experiment 5's constants — needs confirmation that this deferred-numeric-choice approach is acceptable, or a preference to fix them here in the specification instead.

None of the learner-facing introduction, prediction, results, or tutor wording above has been reviewed yet (`CLAUDE.md` §28.1); all of it is draft, subject to revision.

---

## Success Criteria

1. The physics model computes falling-in, escaping, and orbiting from one single simulation (no special-casing per outcome), using a real, unmodified inverse-square gravity law.
2. The learner predicts before running, for at least the slow and fast sideways-speed cases.
3. The learner can, after the experiment, correctly identify sideways speed as the one thing that turns the same fall into falling-in, escaping, or orbiting.
4. The introduction and tutor state plainly that this experiment uses first-order Newtonian gravity, not the exact general-relativistic treatment.
5. No real astronomical values, elliptical-orbit formalism beyond direct observation, light bending, black holes, or general-relativistic orbital effects appear.

---

## Audit Update (2026-11-12)

Built to `docs/audit/gravity-and-curved-spacetime/06-draft-wording.md` ("all defaults" from the owner on 2026-11-12 to the ten questions of `06-gap-report.md`, "approved" to the draft, and approval of the built page and the changes below). The physics model, its constants (mass pull 1, start distance 1, collision size 0.1 of the start distance, eight circular periods, step 0.01) and the integrator do not change. `COLLISION_RADIUS_FACTOR` is now exported (value unchanged).

**A finding the audit made: the earlier "a weak push always falls in" was not true.** The Results and the tutor said that a push well below circular speed always falls in. Run through the module, only pushes below about 43 percent of circular speed fall in; 43 to about 141 percent orbit (100 is a perfect circle, the rest are ovals that grow longer as the push grows: farthest point 1.2 times the start distance at 105, 2.6 at 120, 10 at 135, 49 at 140, from f² ÷ (2 − f²)); above about 141 percent (the square root of 2, the escape speed) the object flies away. So a learner who ran 60 percent saw an orbit with the opposite sentence beside their guess. The old tutor point 3 ("just the right strength") also suggested a single value. The page now states the three bands and says that the 43 comes from the collision size we chose (0.1 of the start distance), while the 141 is the escape speed formula and does not depend on it.

**What changed.**
- **Layout.** Introduction, "Want to know more?" (one line saying the links come after the tutor), a collapsed "Words and formulas" box; then Part 1 "Predict, then watch" (amber), Part 2 "Now try it yourself" (pink), Part 3 "The results" (teal) and Part 4 "The tutor" (blue), each with a "What we are about to do" lead. Parts 2 to 4 appear after the first push has finished; the tutor shows a note until all three Part 1 pushes have run.
- **Part 1.** The three questions are as built (weak push, strong push, "is there something different in between"). Three choice buttons (a very weak push, push strength 20; a very strong push, 200; a push in between, 100) and one Run, which selects the next unrun push; "Pushes watched: n of 3". A labelled top view on a fixed scale (the mass drawn to scale, radius 0.1 of the start distance, "Object (start)", a push arrow whose length follows the push, each path named by its push strength, "continues beyond the picture" where a path leaves the view) and an **outcome graph** (push strength across, three rows: Falls in, Orbits, Flies away). Amber dots appear as each push finishes; after all three, the heavy teal (blue-green) step line (edges at about 43 and about 141) and three white marks with YOUR GUESS boxes (rings on the chosen row at push 20 and 200; a diamond for the yes or no, a marker only). Caption "How to read this diagram" with a worked moment (push 20: closest approach 0.04 ÷ 1.96 = 0.02) and three-part look-for items that appear as each feature is drawn; "Where the real picture comes from".
- **Part 2.** The slider (0 to 200, step 5, opening on 50 so that it does not itself show the answer; label with the number only until all three Part 1 pushes have run, then "% of circular-orbit speed"), "Push with my strength", the drawing (Part 1's paths in grey, the learner's in pink, a pink arrow), the graph with pink dots, a self-contained caption (the drawing, the graph, the heavy teal line, the amber and pink dots; worked moment at push 60: closest approach 0.36 ÷ 1.64 = 0.22, outside the dot, an oval) and "Runs so far". After all three pushes have run, an explanation of push strength added at the owner's request: the circular-orbit speed as the yardstick; where it comes from (a circle needs speed × speed ÷ distance of inward pull; gravity gives pull ÷ distance²; they match at speed = the square root of pull ÷ distance, nothing pushes outward, the object is falling); what it depends on (pull 4 would give 2, distance 4 would give 0.5; this page fixes both at 1); push 100, 50, 200, 20 and 60 as starting speeds 1, 0.5, 2, 0.2 and 0.6; and why this yardstick. Before then, a visible note.
- **Results (Part 3).** Table 1: the pushes watched (sorted 20, 100, 200) with closest approach, how it ended and a "your guess" tag, and no verdict. Table 2, a check-up of the formula against the step-by-step calculation (escape edge 141.4 against 141 and 142; the circle at 100 stays at 1; the falls-in edge 42.6 against 42 and 43, with the 0.1 our choice), with "What this table tells us" (what it is, what it means, why it matters; examples for collision sizes 0.2 and 0.05 give edges 58 and 31). A line for the learner's latest Part 2 push. Removed: the three "Your prediction ... In fact ..." lines.
- **Start over** is always visible, greyed out until there is a guess or a run and while a push plays. It replaces "Change predictions" and clears the three guesses, the runs, the results and the tutor.
- **Introduction.** Question and "Why even ask this" unchanged; new paragraphs: how the page is laid out, "Your guesses and the real pictures"; "What happens" and "Your job" reworded; a "Some new words" line; the assumptions gain chapter names for the cross-references, the mass's value ("the mass's pull is set to 1, and the object's starting distance from it is set to 1", added at the owner's request), the collision size (the pale yellow dot, how wide not how heavy) and the eight-circles time limit. "Pull (of the mass)" is in the words box. Tutor point 4 (spacetime) and "Why even ask this" are kept as approved.
- **Tutor.** Observe points to the drawing and graph without stating an outcome; compare points to the three white marks without a verdict; the conceptual question is as built plus an invitation to try Part 2. The explanation opens with "Your guesses, marked." for all three guesses and has seven points: always just falling; only the push differs; the three bands with the oval numbers and the cliff-throw picture; where the 141 comes from (square root of 2 times the circular-orbit speed); where the 43 comes from (how wide the mass is, not how heavy, with push 20 and push 45 numbers, a tree comparison, and the value of the mass: a pull of 4 would make the circular-orbit speed 2, but the formulas for the two edges have no pull in them); the geodesic link to Experiment 4 (curved spacetime) and Experiment 5 (what curves spacetime); ordinary first-order gravity.

**Physics module (new, with tests; `orbitExperiment.ts`).** `ORBIT_GRAVITATIONAL_PARAMETER`, `ORBIT_INITIAL_DISTANCE`, `PART_ONE_PUSHES`, `circularSpeedFor`, `outcomeForPush`, `outcomeSweep`, `closestApproachFraction`, `farthestPointFraction`, `pushEdgeForCollisionSize`, `pushEdges`, `edgeCheck`, `partOneOutcomes`, `guessMarkers`, `tutorMarking` and `pushSummary` (22 tests in all, 14 new; the stepping's edges agree with the closed forms to within one whole push, and away from the edges the outcome does not depend on the pull or the start distance). Interface tests: 16 render tests in `OrbitExperiment.test.tsx`.

**Links (read 2026-11-12 through helpers, which could quote only short passages, not line by line).** None is linked from the start, because each says or shows that an object thrown hard enough falls round the planet, which answers the "in between" guess. After the tutor's explanation: NASA, "Chapter 3: Gravity & Mechanics" (Basics of Space Flight; page dated 16 January 2025) and ESA, "Types of orbits" (marked archive content, 30 March 2020, and updated since).

| Idea | Source | Status |
|---|---|---|
| An orbit as falling (Newton's cannonball) | NASA, "Chapter 3: Gravity & Mechanics" | Linked after the tutor |
| A thrown ball from a tower; eccentricity | ESA, "Types of orbits" | Linked after the tutor (a long page with some jargon) |
| What an orbit is (neutral, for the start) | **None found that does not give the answer** | Open (§29 rule 3(c)); NASA Space Place, "What Is an Orbit?" was read and not linked because it describes a "tug-of-war" between gravity and momentum, which the first learning objective says an orbit is not |
| Escape speed in plain words, with a number | **None found** (ESA names escape velocity once with no value; the NASA chapter does not mention it) | Open (§29 rule 3(c)); the page says the 141 is worked out from the formula |

**Open.**
- Tutor point 4's "the square root of 2 times the circular-orbit speed" is a standard result, worked here; no plain source linked.
- The explanation of why a circle needs speed × speed ÷ distance of inward pull, and the ball-on-a-string picture, are plain-words explanations written for the page, not taken from a source.
- The stepping uses one fixed time step. With a pull of 4 (not used by the page) the calculated falls-in edge lands near 41 or 42 instead of 43, because the motion is faster against the same step; the tutor's statement about a pull of 4 rests on the closed formulas, not on the stepping.
- Tutor point 6 (spacetime) and "Why even ask this" are kept as approved on 2026-09-27 and 2026-09-29 (the owner chose to keep them); they sit beside the introduction's "ordinary gravity, not general relativity" (reported, not changed).
- The link pages were read through helpers, not line by line.
- Not checked: narrow widths (the browser window would not resize), dark mode, other browsers, the path labels in Part 2 after the last label change, the "What about the mass's value?" paragraph by eye, a real learner.

## Added detail: real orbits and a real escape (2026-11-27)

Built to `docs/audit/gravity-and-curved-spacetime/06-enrichment-draft-wording.md` at the owner's request (the added-detail pass of the Gravity group, after Experiments 1 to 5). Decisions as answered on 2026-11-27, all on their defaults: add the point; use ESO's orbit chart with its credit; give both NASA speeds for ʻOumuamua; leave "falls in" without a real example and list it as open; leave out 3I/ATLAS and any NASA space-station photograph; two new words and no change to the introduction or Parts 1 to 3. Decision 7 (keep the sentence "The astronauts float because they and the station are falling all the time") was kept. The owner approved the draft and then the built page ("approved", 2026-11-27). Code committed as `61d0b06`. The prediction, the Part 1 graph, the guess marks, Parts 2 and 3 and every existing physics number are unchanged.

1. **Tutor, new point 8, "Real orbits and a real escape"** (after point 7; shown only in the explanation, so it gives nothing away before the run, §12). **The space station:** NASA says "five miles per second" (about 8 km/s), an orbit about every 90 minutes and 16 orbits in 24 hours (16 × 90 = 1,440 minutes); ESA gives about 7.8 km/s in low orbits (about 28,000 km/h, 7.8 × 3,600 = 28,080); the astronauts float because they and the station are falling all the time (point 1). **ʻOumuamua:** ESO's chart says it is "not bound by gravity to the Sun", came from interstellar space and will go back there; the path is a hyperbolic orbit, an open curve that does not close; NASA gives 87.3 km/s at its closest to the Sun (September 2017) and 38.3 km/s relative to the Sun on the way out. **Where the 141 comes from:** 1.414 × 7.8 ≈ 11 km/s for the station; ESA says reaching escape velocity gives a hyperbolic path. **"Two limits":** a circular orbit's speed depends on its height (about 7.8 km/s low down, 7.5 at 800 km, about 3 at 35,786 km), so the 11 is for the station's height only; and the 11 is calculated here from the page's rule (point 4) and the ESA speed, and no page read states it.
2. **ESO's orbit chart** (`OumuamuaOrbitFigure`, new file `OrbitRealPictures.tsx`; the image is kept unchanged at `public/images/gravity-orbits/eso1737c-oumuamua-orbit.jpg`, 1280 × 1293): "The Orbit of ʻOumuamua" (eso1737c), credit "ESO/K. Meech et al.", licensed CC BY 4.0 when the credit is clear and visible (ESO's copyright page, read 2026-11-27). The caption has "How to read this diagram", two look-at items in three parts (the open path against the planets' closed ovals; where the path crosses the inner ovals) and a "Where the real picture comes from" line. It says the white path is ESO's own colour and not a guess, and it states **no distance from the Sun** (the chart is drawn in perspective; neither NASA nor ESO's pages give one). The chart has white margins around its black panel and is shown unchanged.
3. **Links after the tutor (three added):** ESO "ʻOumuamua" release eso1737 (20 November 2017); NASA Science "ʻOumuamua" (last updated 13 November 2025); NASA "Station Facts" (last updated 16 July 2024). All read on 27 November 2026 through helpers. The existing NASA "Gravity & Mechanics" and ESA "Types of orbits" links stay. The lead-in now says "(the three new pages on 27 November 2026)". **The "Want to know more?" note above Part 1** said "This page uses no measured result, so there is no research paper to cite for it", which would now be untrue, so it says "The page itself uses no measured result… The tutor ends with two real examples, and their sources are listed after it." (a change to the introduction's note that the draft did not list).
4. **Two new words** in the words box, "Interstellar" and "Bound", in the part that appears after all three pushes have run (with the escape-speed entries). "Hyperbolic orbit" is explained in the point's own text.
5. **Two changes asked for by the owner while reviewing the built page.**
   * **The tutor's questions were hidden until all three pushes had run.** The owner could not see any question after the first push. This was already so (it dates from the audit commit `066b9ef`) and it did not follow the owner's rule of 2026-11-07 that Parts 2 to 4 appear after the first Run and are not hidden behind several runs. The tutor now shows its **first question after one push, reworded for one push** ("Look at the drawing and the graph. What happened to the push you have run so far? Say what you saw on the path.") with a text box and a note ("The other questions and the explanation come after you run the other two pushes. Pushes watched: 1 of 3. Pick the next push in Part 1 and press Run. Your answer above is kept."), and no Continue button. The typed answer is kept, and after the third push the original wording ("What happened to each of the three pushes?") and the Continue button return. The guess marking, the other questions, the explanation and the after-tutor links still wait for all three pushes. `OrbitTutor` takes a new `pushesWatched` prop (default 3).
   * **A visible instruction under Run in Part 1.** The owner did not know that Run has to be pressed three times. The small grey "Pushes watched: N of 3." line is replaced by an amber-bordered box: "You need to press Run three times, once for each push. Choose a push, press Run and watch it. Then choose the next push (one without a ✓) and press Run again, until all three have a ✓. **Pushes watched: N of 3.**", with "Choose a push without a ✓ and press Run." after the first and second push, and "All three pushes watched (3 of 3). You have seen all three paths, so the tutor's other questions and its explanation in Part 4 are now open." after the third. (A first draft said "Parts 2, 3 and 4 below are ready", which was wrong because they appear after the first Run, and was corrected.)
6. **Physics module (new, tested; `orbitExperiment.ts`):** `realOrbitNumbers()` holds only the sources' figures (5 miles a second, 90 minutes, 16 orbits, 7.8, 7.5, 3 and 35,786 km, 87.3 and 38.3) and calculates 8.05 km/s (5 × 1.609344), 1,440 minutes, 28,080 km/h, the escape ratio from the page's own `pushEdges().escapesFrom` (1.414) and 11.03 km/s. 9 new physics tests (31 in the file; 16 × 90 = 24 hours; the escape speed exceeds the station's own; the closest-approach speed exceeds the outbound speed) and 5 new render tests (22 in the file). The full suite: 156 files, 4,748 tests passing. `tsc -p tsconfig.app.json` and `npm run build` pass.

**Source status (added 2026-11-27):**

| Statement | Source | Status |
|---|---|---|
| The ISS travels at "five miles per second", about every 90 minutes, 16 orbits in 24 hours | NASA "Station Facts" | Read 2026-11-27 (a helper; the page gives no altitude and does not say "falling") |
| About 7.8 km/s in low orbits; 7.5 km/s at 800 km; about 3 km/s at 35,786 km; reaching escape velocity gives a hyperbolic trajectory | ESA "Types of orbits" | Read 2026-11-27 (archive content of 30 March 2020, text since updated) |
| The station and astronauts are "just falling" | NASA "Gravity & Mechanics" | Read 2026-11-27 (page last updated 16 January 2025); already linked |
| ʻOumuamua is "not bound by gravity to the Sun", came from interstellar space, has a hyperbolic orbit; found 19 October 2017 | ESO eso1737c and eso1737 | Read 2026-11-27; the chart was viewed and zoomed |
| 87.3 km/s at the September 2017 closest approach; 38.3 km/s relative to the Sun on the way out | NASA Science "ʻOumuamua" | Read 2026-11-27 (a helper). The page does not say what 87.3 is measured against |
| The chart's credit and Creative Commons licence | ESO image page and ESO copyright page | Read 2026-11-27 |
| The escape speed is √2 × the circular speed; Earth's escape speed as a number | Standard physics | **No source read**; no official page found states either |
| About 11 km/s for the station | Calculated here (1.414 × 7.8) | **No source states it** |
| A real example of the "falls in" kind of path | Not searched | **Open** (§29 rule 3(c)); the owner chose to leave it |

**Open:**
* **No real example of "falls in"** and no sourced escape speed or √2 relation (§29 rule 3(c)); the 11 km/s is calculated here.
* **The NASA pages' usage terms were not read** (only ESO's licence was). The NASA pages and ESA's were read through helpers (quotes capped at 125 characters), not line by line; spot-check them in a browser. NASA 3I/ATLAS was read only through a summary of the page and is not used.
* **"What you learned" box:** it shows below Part 4 after only one push, before the learner reaches the tutor's explanation, although §27 says the summary appears only after the explanation. This was already so and **was not changed**; the owner has not decided.
* **Not checked:** narrow widths, dark mode, other browsers, a real learner; the captions read line by line on screen; the tutor's explanation read to the end on screen (point 8's text and the chart were).
* **Checked in Chrome on 2026-11-27 (about 1,295 px):** the run with three pushes and the guesses "falls in", "flies away" and "yes"; point 8's text and numbers, the chart (loaded at 1,280 px), the three new links and the two new words; the tutor's first question after one and two pushes with the answer kept; the new Run box at rest and after one, two and three pushes; no console errors.

## Audit Update: field guide (2026-12-13)

Built as the **fourth experiment of Step 10 of the clean-up plan** (field guides for the 43 chapters that lack one; one experiment at a time; Gravity 3, 4 and 5 were first), at the owner's "all defaults"; the owner then reviewed the page and **approved** it ("approved", 2026-12-13). Draft and source table: `docs/audit/gravity-and-curved-spacetime/06-fieldguide-draft-wording.md`. Committed `d097e37` (code). The introduction, Parts 1 to 3, the Words and formulas box, the tutor's eight points (including point 8, the space station, 'Oumuamua and the escape speed), the five "More to read" links and every earlier number do not change.

**What changed.** An "orbits field guide" (`OrbitFieldGuide.tsx`) appears after the tutor's explanation and the "More to read" links. It is not shown earlier, so it gives nothing away before the guesses (§12). Nine sections:
1. Myth, fact or still a mystery? (planets move in circles; at a constant speed; something must keep pushing; an orbit is not falling; heavier planets take longer; spacecraft need fuel at every planet).
2. What real orbits look like: ovals, with **our own diagram** of three ovals drawn with the same long width (Mercury, eccentricity 0.206, teal; an **imagined** oval, 0.5, dashed purple and labelled "imagined, not a real body"; Halley's comet, 0.967, yellow), each with the Sun at a labelled focus, the empty focus, the near and far points and a "far point = … × near point" line (1.52, 3.00, 60); a "How to read this diagram" caption, a worked moment (Mercury's 69.8 ÷ 46.0 = 1.52 against the eccentricity's 1.52), three look-at / what-it-means / why-it-matters items and a "Where the real picture comes from" line.
3. Faster when near, slower when far, with a check calculated here on the Moon (0.4055 ÷ 0.3633 = 1.116; 1.082 ÷ 0.970 = 1.115), said to be a consistency check because NASA's speeds were themselves calculated from those distances.
4. How long a year is: Kepler's third law on Halley's comet (17.94³ = 5,774, square root 75.99 years against NASA's 76.1) and a far point of about 35.3 AU calculated here (NASA prints no aphelion).
5. Escaping for real (Earth's 11.186 km/s, 1.43 times ESA's 7.8 km/s; Voyager 1 left the heliosphere on 25 August 2012 and moved at 17.0 km/second relative to the Sun on 21 August 2024; **the guide does not say Voyager left the Sun's gravity**, because NASA's page does not).
6. Borrowing a planet's motion: NASA's train-and-ball cartoon (50 + 30 = 80, then 80 + 50 = 130 mph) and NASA's "continuous sense of falling".
7. A timeline (no year for Newton). 8. How sure are we? 9. Where the sources differ, and what this guide does not tell you.
Then "Going further" (six NASA links, none repeated from the five after the tutor) and a source note.

**Physics module (CLAUDE.md §9, §10).** `keplerPeriodYears`, `halleyCheck`, `ellipseShape`, `moonAreaRuleCheck`, `earthEscapeCheck`, `gravityAssistCartoon`, `DIAGRAM_ECCENTRICITIES` and `ORBIT_GUIDE_FACTS` in `src/physics/orbitExperiment.ts` (8 new tests); 7 new render tests in `OrbitExperiment.test.tsx`. Full suite 6,704 tests, `tsc` and `npm run build` pass.

**Gaps recorded (§29 rule 3(c)), searched 2026-12-13:** Sputnik 1 (NASA's page returned 404; left out); the year of Newton's *Principia* (no page read states it; the timeline gives no year); a NASA sentence that Voyager 1 has left the Sun's gravity (none; not claimed); Mercury's extra turn from general relativity (no plain official page read; mentioned with no number); a current Voyager 1 speed (only the dated snapshot is used); the fast-facts pages were seen but not read.

**Not checked:** narrow widths, dark mode, other browsers. Checked in Chrome on the dev server (about 1,295 px): the whole flow to the guide, the nine sections, the diagram (labels adjusted twice after the first views), the six links, no console error seen.

## Audit Update: opening hook (2026-12-20)

Approved by the owner on 2026-12-20 ("approved. update specs and commit"); code in `5c4234c` (`src/components/GravityHooks.tsx`). This chapter had no opening paragraph of facts, so one was added in the boxed style that Cosmology 1 and Relativity 1 to 11 use (amber left border, light amber background): title "Five miles every second", two short paragraphs of real figures, and a source line ("Where these facts come from: NASA's International Space Station facts and figures page (updated July 2024). As of December 2026."). It gives no answer to the chapter's prediction (CLAUDE.md §12); note: "free fall" is not used. The figures were checked against the live pages on 2026-12-20 through a summarising fetch tool, so quotations are extracts, not guaranteed verbatim. The title, both paragraphs and the source line are new wording, approved with the rest. Not checked: narrow widths, dark mode, other browsers.
