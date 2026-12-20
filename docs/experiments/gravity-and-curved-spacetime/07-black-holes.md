# Gravity and Curved Spacetime — Experiment 7: What Is a Black Hole?

**Status: approved (2026-09-27).** This specification was drafted per `CLAUDE.md` §23 Stage 3, following the proposal Claude Code made in conversation on 2026-09-27, in response to the milestone set after Experiment 6 (why do planets orbit instead of falling in?) was completed. Experiment 6's own "Relationship to Later Experiments" section named two candidate directions — light bending, and black holes — without approving either. Claude recommended black holes over light bending, and the owner confirmed it, because it builds directly on Experiment 6's own escape-speed machinery without requiring a new photon-trajectory physics model. All "Decisions Needing Human Review" items are confirmed (2026-09-27); see each item's resolution below. Not yet implemented.

**Audit update, 2026-11-13 (built; see "Audit Update (2026-11-13)" at the end).** The page is rebuilt to the newer rules: four Parts, three Part 1 launches with one Run, a labelled top view and a graph of escape speed against mass with three white guess marks, the mass slider in Part 2, two Results tables, a words box, links, Start over, a tutor that marks all three guesses, and, after the tutor, a nine-section "black hole field guide". Where the Audit Update and the older sections (Learner Controls, Prediction Activity, Display, Results Display, AI Tutor Behavior) differ, **the Audit Update wins**. The escape-speed model and its constants are unchanged; the module gains functions (see below).

## Overview

Experiment 6 showed that a fast enough sideways launch lets an object escape a mass forever, and defined the escape speed for a given mass and distance. This experiment asks: what if the mass were so concentrated that the escape speed at some distance reached the speed of light itself? Since nothing can travel faster than light ("Relativity of Time and Motion," Experiment 5), the answer is that nothing — not even light — could escape from within that distance. That boundary is called the **event horizon**, and the object inside it is a **black hole**.

The learner watches a probe launched straight outward (not sideways, unlike Experiment 6) from a fixed distance, at the fastest speed anything can ever travel — the speed of light — as the mass is increased. At small mass, the probe escapes easily. Past a specific mass, even a probe moving at the speed of light no longer has enough energy to escape, and falls back — meaning nothing, not even light, could get out from there. That is the event horizon.

This is not a new physical idea layered on top of Experiment 6 — it is the same escape-speed formula, asked what happens as it is pushed toward its known physical limit, `c`. This experiment reuses Experiment 6's escape-speed relationship directly, adds one new fixed reference quantity (the speed of light, in the same dimensionless units already used throughout this chapter), and adds one new small trajectory calculation for purely radial (straight-line) motion, alongside — not replacing — Experiment 6's own sideways-launch trajectory calculation.

---

## Learning Objective

After this experiment, the learner should understand:

1. A black hole is not a mysterious, qualitatively different kind of object — it is what a large enough mass, packed closely enough, becomes once its escape speed would need to exceed the speed of light.
2. Since nothing can exceed the speed of light, once escape speed reaches `c` at some distance, nothing — not even light — can escape from within that distance. That boundary is the event horizon.
3. This is the exact same escape-speed idea from Experiment 6, pushed to its physical limit — not a new kind of physics.
4. This reasoning — ordinary gravity's escape speed reaching the speed of light — is genuinely how astronomers first imagined objects like this in the 1700s (John Michell, 1783), long before Einstein's general relativity gave the full, correct picture.

---

## Physical Situation

Reuses Experiment 6's central mass and fixed launch point, but launches the probe straight outward (radially) instead of sideways, always at the same maximum speed: the speed of light. The learner adjusts the mass; each launch attempt at that mass either escapes (drifting away, slowing but never turning back) or falls back (rising, slowing, stopping, and falling back down toward the mass) — exactly as Experiment 1's dropped ball falls, just run in reverse for the "rising" part. The event horizon — the boundary distance at which even a light-speed launch can no longer escape — is shown alongside each attempt.

### Simplifying assumptions (must be stated to the learner, in plain language)

- This experiment uses the same ordinary (first-order, Newtonian) gravity as Experiments 2, 3, 5, and 6 — not the exact general-relativistic treatment. The real, exact description of a black hole requires general relativity; this experiment only shows why the idea of "nothing can escape past some boundary" arises naturally, using the tools already built in this chapter.
- The mass, distance, and speed-of-light value here are relative, made-up quantities in the same units as Experiment 6, not real kilograms, meters, or the real speed of light.
- The probe is launched straight outward, not sideways — this experiment does not show orbits (Experiment 6 already covered that); it only asks whether something can escape at all.
- The central mass does not move.

### Not introduced

The exact general-relativistic description of a black hole (the Schwarzschild metric, spacetime diagrams near a horizon), what actually happens to an object that falls past the horizon, orbital motion, and light bending remain out of scope — candidates for later experiments, not this one.

**Revised 2026-09-27, at the owner's request:** real black holes, the Event Horizon Telescope's images, and light-touch mentions of singularities and Hawking radiation are now referenced by name, as real ideas beyond this simple model — but always as named, verifiable facts (who imaged what, and when), never as invented numbers, and never derived, computed, or presented as something this experiment's physics actually models.

---

## Physics Model

This experiment adds one small derivation in front of the same escape-speed relationship Experiment 6 already defines and tests (`escapeSpeed = sqrt(2 * gravitationalParameter / distance)`), plus one new fixed reference constant for the speed of light, plus one new trajectory calculation for purely radial (straight-line) motion — a genuinely new addition, since Experiment 6's `runOrbitExperiment` only ever launches sideways and cannot represent a radial launch.

```typescript
// src/physics/blackHoleExperiment.ts
export const SPEED_OF_LIGHT = 2 // dimensionless, in Experiment 6's own units — see "Decisions Needing Human Review" item 3

export interface BlackHoleResult {
  gravitationalParameter: number
  distance: number
  escapeSpeed: number
  escapeSpeedFractionOfC: number
  eventHorizonRadius: number
  isInsideHorizon: boolean
}

export function evaluateBlackHole(
  gravitationalParameter: number,
  distance: number
): BlackHoleResult

export interface RadialLaunchPoint {
  t: number
  distance: number
}

export type RadialLaunchOutcome = 'escapes' | 'falls-back'

export interface RadialLaunchResult {
  outcome: RadialLaunchOutcome
  trajectory: RadialLaunchPoint[]
}

// Launches a probe straight outward from startDistance at exactly SPEED_OF_LIGHT — the fastest
// speed anything can ever travel — and reports whether it escapes or falls back.
export function runRadialLightSpeedLaunch(
  gravitationalParameter: number,
  startDistance: number
): RadialLaunchResult
```

- `escapeSpeed = sqrt(2 * gravitationalParameter / distance)` — the exact same formula Experiment 6 already defines and tests, evaluated at the given distance rather than as part of a simulated launch.
- `escapeSpeedFractionOfC = escapeSpeed / SPEED_OF_LIGHT`.
- `eventHorizonRadius = 2 * gravitationalParameter / SPEED_OF_LIGHT ** 2` — the distance at which `escapeSpeed` exactly equals `SPEED_OF_LIGHT`, found by solving `escapeSpeed = c` for distance. (This happens to be numerically identical in form to the real Schwarzschild radius formula, `r_s = 2GM/c²` — confirmed to mention, framed as a curious historical fact, not a derivation; see "Decisions Needing Human Review" item 2.)
- `isInsideHorizon = distance <= eventHorizonRadius` (equivalently, `escapeSpeedFractionOfC >= 1`).
- `runRadialLightSpeedLaunch` integrates one-dimensional radial motion under the same inverse-square law as `orbitExperiment.ts` (`d²r/dt² = -gravitationalParameter / r²`), starting at `startDistance` with outward velocity exactly `SPEED_OF_LIGHT`, using the same fixed-step symplectic integration approach as `orbitExperiment.ts`, for the same reason (energy accuracy over many steps). Because the launch is purely radial (zero sideways component), the probe can only ever move directly away or directly back — there is no possibility of an orbit forming, which is what makes this launch a safe way to test "can anything escape from here," without the Newtonian toy model's usual risk of implying a stable orbit could exist inside a real event horizon (a real one cannot; see "Decisions Needing Human Review" item 5).
  - The simulation classifies `escapes` once distance is increasing and comfortably larger than the start distance (confirming a positive-energy, truly unbound trajectory rather than a large but still-bound excursion), and `falls-back` once distance returns to (or below) the original `startDistance`, whichever happens first, up to a fixed maximum simulated time.
  - This outcome is fully determined by `isInsideHorizon` for the same `(gravitationalParameter, startDistance)` (escapes if `false`, falls back if `true`) — the simulation isn't guessing; it is expected to always agree, and a physics test verifies this agreement directly, providing a second, independent confirmation of the same physical conclusion Experiment 6's escape-speed formula already gives.
- Both inputs to each function must be strictly greater than 0, matching the validation pattern in `orbitExperiment.ts`; otherwise the function throws `RangeError`.
- Deterministic, and performs no clamping — the calling component is responsible for the learner-facing mass range (see "Learner Controls").

---

## Learner Controls

- **Mass**: a single slider, matching Experiment 6's one-control-at-a-time pattern. The launch distance is held fixed at Experiment 6's own `INITIAL_DISTANCE` reference value, so the mass slider alone carries the entire experiment. The launch speed is always exactly `SPEED_OF_LIGHT` — not a learner control — since the entire point is testing the one speed nothing can exceed.
- A **Launch** control, matching Experiment 6's Run button, re-runs the radial launch at the currently chosen mass.

---

## Prediction Activity

Before revealing the interactive mass control, the learner is asked (draft wording, pending owner review, §28.1), mirroring Experiment 6's three-question structure:

1. "If the mass is very small, what do you expect the escape speed to be, compared to the speed of light: much slower, faster, or about the same?"
2. "If the mass is very large instead, what do you expect: much slower than light, faster than light, or that nothing can escape at all?"
3. "Is there a mass in between where something special happens?" (Yes / No)

Choices for questions 1–2: "Much slower than light" / "Faster than light" / "Nothing can escape at all". Not scored.

---

## Experiment Behavior

### Introductory text (draft — pending owner review, §28.1)

> **The question.** Could a mass ever be packed so densely — so concentrated — into a small space that nothing, not even light, could escape it? ("Concentrated" just means how much mass is squeezed into a given amount of space: a golf-ball-sized lump of lead is far more concentrated than a foam ball the same size, because it has much more mass packed into the same volume.)
>
> **What happens.** You'll adjust how massive a central object is. Each time, a probe launches straight outward from the same starting point near it — always the same distance away, so only the mass changes — at the fastest speed anything can ever travel: the speed of light. You'll watch whether it escapes or falls back.
>
> **Your job.** Try small and large masses, and see what happens to the launch.
>
> **Real black holes.** These aren't just a thought experiment — astronomers have directly imaged the glowing region around two real black holes, using a global network of radio telescopes called the Event Horizon Telescope: one at the center of the galaxy M87 (2019), and Sagittarius A*, the black hole at the center of our own Milky Way (2022). This experiment uses a simplified version of the reasoning that first predicted such objects could exist.
>
> **What we assume.**
> - This uses the same ordinary gravity as Experiments 2, 3, 5, and 6, not the exact general relativity a real black hole needs.
> - The mass, distance, and speed of light here are relative, made-up amounts, not real numbers.
> - The probe is launched straight outward, not sideways — this isn't about orbits, which Experiment 6 already covered.
> - The central mass doesn't move.

### Display

The central mass at a fixed point, the probe's launch point marked at a fixed distance from it, and the event horizon (a boundary circle) shown at its current size for the chosen mass, each identified by a labeled legend below the drawing (since the event horizon can grow to overlap or exceed the other markers, on-drawing labels aren't reliable at every mass). The probe's position along the straight outward line is animated as it rises and either keeps going or slows, stops, and falls back. While the probe is moving, a live readout below the drawing states its current distance from the mass and whether it is currently moving away or falling back, updated as the animation plays — not only after it finishes.

### Run

Answering all three predictions reveals the mass slider and the Launch control. Clicking Launch animates the probe's radial path over a fixed real-world duration, regardless of how much simulated time it represents (`CLAUDE.md` §11 — playback speed must not change the physical result); the learner can change the mass and launch again to explore.

---

## Results Display

- The chosen mass, the resulting escape speed as a percentage of the speed of light, and the event horizon's size compared to the fixed launch distance.
- Whether the launch point is currently inside or outside the horizon, stated in plain language.
- **When the launch point started inside the horizon and the probe fell back:** two additional paragraphs explaining (1) that the probe fell back because of the same gravity that was always acting, just strong enough here that even light-speed isn't enough to get away, and crossed the horizon line a second time on the way back down; and (2) that a real black hole's horizon works differently from this — not a speed limit but a boundary past which "moving away" stops being a possible direction at all, using a sink-drain analogy (a droplet above the drain can still skim away; once close enough to the drain, every direction curves into it). See "Implementation Notes."
- The launch outcome (escaped / fell back), stated in plain language.
- A single sentence noting that a real black hole's event horizon is defined exactly this way — the boundary where escape speed would equal the speed of light — though the real calculation needs general relativity, not this simplified version.
- The learner's three predictions, shown beside what's actually true.

---

## Expected Observations

1. A small mass gives an escape speed well below the speed of light, and the light-speed launch escapes easily.
2. As mass increases, escape speed rises toward the speed of light, and the launch's escape becomes more gradual (slowing more before it gets away).
3. Past a specific mass, escape speed would need to exceed the speed of light — which is impossible — so instead, the light-speed launch falls back. That mass (equivalently, that distance) is the event horizon.
4. Once the launch point is inside the horizon (mass large enough that the horizon has grown past it), even the fastest possible launch falls back — nothing, not even light, could escape from there.

---

## Expected Learner Understanding

The learner should be able to say: "A black hole isn't some totally different kind of object — it's just what happens when a mass is packed closely enough that its escape speed would need to be faster than light. Since nothing can go faster than light, nothing can escape from inside that boundary — the event horizon. It's the same escape-speed idea from Experiment 6, taken to its limit."

---

## New Concepts Introduced

- **Black hole** — a mass concentrated enough that its escape speed at some distance reaches the speed of light.
- **Event horizon** — the boundary distance at which escape speed exactly equals the speed of light; nothing inside it can escape.

---

## Relationship to Previous Experiments

- Directly reuses Experiment 6's escape-speed formula and validated physics, unchanged.
- Adds a new radial-launch trajectory calculation, using the same inverse-square gravity law and the same integration approach as Experiment 6's `orbitExperiment.ts`, but for straight-line motion, which Experiment 6 itself cannot represent (its launches are always sideways).
- Reuses "Relativity of Time and Motion" Experiment 5's invariant speed of light — the reason exceeding `c` is impossible, rather than merely difficult — as the key fact that turns "very high escape speed" into "nothing can escape."
- Does not reuse Experiment 4's or Experiment 5's (this chapter's) curvature/mass-distance code directly; the event horizon here is derived purely from Experiment 6's escape-speed relationship.

## Relationship to Later Experiments

None approved. This could motivate a later experiment on light bending (a geodesic followed by something with no mass) or on what a spacetime diagram looks like near an event horizon — not proposed or approved here. This may also be a reasonable closing point for the "Gravity and Curved Spacetime" chapter if the owner prefers not to continue further.

---

## Required Physics Tests

1. At the mass where `escapeSpeed` exactly equals `SPEED_OF_LIGHT` for the fixed launch distance, `escapeSpeedFractionOfC` is `1` (within a small numerical tolerance) and `isInsideHorizon` is `false` just below that mass and `true` just above it.
2. `escapeSpeedFractionOfC` strictly increases as `gravitationalParameter` increases, distance held fixed.
3. `eventHorizonRadius` strictly increases as `gravitationalParameter` increases.
4. `eventHorizonRadius` matches the closed-form `2 * gravitationalParameter / SPEED_OF_LIGHT ** 2` for several `gravitationalParameter` values.
5. `escapeSpeed` matches the same `sqrt(2 * gravitationalParameter / distance)` formula Experiment 6's own tests already verify, for several `(gravitationalParameter, distance)` pairs — a direct consistency check between the two experiments.
6. `isInsideHorizon` is `true` exactly when `distance <= eventHorizonRadius`, equivalently exactly when `escapeSpeedFractionOfC >= 1`, for several combinations.
7. `runRadialLightSpeedLaunch` returns `outcome: 'escapes'` whenever `evaluateBlackHole(gravitationalParameter, startDistance).isInsideHorizon` is `false`, and `outcome: 'falls-back'` whenever it is `true`, for several `(gravitationalParameter, startDistance)` pairs — confirming the two independent calculations (closed-form energy criterion and numerically integrated trajectory) always agree.
8. In the `falls-back` case, the trajectory's distance strictly increases at first, reaches a maximum, then strictly decreases back toward `startDistance` (a genuine rise-and-fall, not an immediate turnaround or a stall).
9. In the `escapes` case, the trajectory's distance is still strictly increasing at the last recorded point (confirming it is a genuine, ongoing escape, not a coincidental snapshot mid-turnaround).
10. Both functions are deterministic across repeated calls for the same inputs.
11. Invalid inputs (`gravitationalParameter <= 0`, `distance <= 0` or `startDistance <= 0`) throw for both functions, matching the validation pattern in `orbitExperiment.ts`.

---

## AI Tutor Behavior

Follows the predict → observe → explain pattern of Experiments 1–6 in this phase:

- **Before the run:** helps the learner form all three predictions; does not reveal the answer.
- **During the launch animation:** silent.
- **After the launch:**
  1. Observation: "What happened to the probe this time — did it escape, or fall back?"
  2. Prediction comparison: the learner's three predicted outcomes beside what actually happens as mass increases.
  3. Conceptual question: "The escape-speed formula says a big enough mass would need an escape speed faster than light. But nothing can go faster than light. So what actually happens instead?"
  4. Explanation: (1) escape speed grows with mass, exactly as in Experiment 6; (2) past some mass, the formula would require exceeding the speed of light, which Experiment 5 (in "Relativity of Time and Motion") already showed is impossible; (3) so instead, nothing — not even light — can escape from within the corresponding distance; that boundary is the event horizon, and the object inside it is a black hole; (4) this is not new physics — it's Experiment 6's escape speed, taken to its limit; (5) a historical note that this reasoning is genuinely how an 18th-century astronomer, John Michell, first imagined such objects in 1783, long before general relativity gave the correct full picture; (6) this used ordinary, first-order gravity, not the exact general-relativistic treatment a real black hole requires; (7) real black holes are real, and astronomers have directly imaged the region around two of them (M87's black hole in 2019, and Sagittarius A* in 2022, both via the Event Horizon Telescope); (8) this simple model stops well short of the real thing — real event horizons are described exactly by general relativity, and physicists also study a black hole's singularity (its very center) and a real but astronomically tiny effect called Hawking radiation, none of which this experiment's escape-speed picture covers.
  - The tutor may name real black holes, the Event Horizon Telescope, singularities, and Hawking radiation as real ideas beyond this model (point 7–8 above), but only as named facts, never as something this experiment's physics derives or computes. The exact general-relativistic description of a black hole, what happens after falling past the horizon, orbital motion, and light bending remain out of scope for this experiment.

---

## Decisions Needing Human Review

All items below were confirmed by the owner (2026-09-27).

1. **Choice of black holes over light bending.** Confirmed, on Claude's recommendation: it keeps the chapter's momentum most directly, reusing Experiment 6's own escape-speed machinery rather than requiring a new photon-trajectory physics model, which light bending would need.
2. **The Schwarzschild-radius "coincidence."** Confirmed to mention it — explicitly framed as a curious fact and a piece of real history (Michell's 1783 "dark star" reasoning), not as a proof or a claim that this experiment is deriving the real thing.
3. **Introducing a fixed numeric "speed of light" (`SPEED_OF_LIGHT = 2`) into Experiment 6's dimensionless units.** Confirmed. The exact placeholder value will be finalized at implementation time so the event horizon crosses the fixed launch distance within a reasonable, learner-explorable mass range, following the pattern already used for Experiment 5's and Experiment 6's own constants.
4. **Animated launch, not an instant readout.** Confirmed. Revised from the original instant-readout draft: the learner now watches an animated radial (straight-outward) launch at light speed, reusing Experiment 6's animated-playback pattern (`CLAUDE.md` §11), rather than a live, instantly-recalculated display. See "Physics Model" and "Experiment Behavior" above for the resulting design.
5. **Scope: no "launch from inside the horizon" demonstration using a sideways (orbital) launch.** Resolved by Claude, as invited by the owner: rather than omitting a launch demonstration entirely, the launch is restricted to purely radial (straight-outward) motion, which can never form an orbit — it can only escape or fall back — so the "stable orbit inside a real horizon" misconception this chapter must avoid never arises, while still giving the learner a real, animated, physically accurate demonstration of "even light-speed can't get out from here."
6. **Title** — "What Is a Black Hole?" — confirmed as final.

None of the learner-facing introduction, prediction, results, or tutor wording above has been reviewed yet (`CLAUDE.md` §28.1); all of it is draft, subject to revision.

---

## Success Criteria

1. The physics model reuses Experiment 6's escape-speed formula exactly, unchanged, adding only the event-horizon derivation, the fixed speed-of-light constant, and the new purely-radial trajectory calculation.
2. The learner predicts before the mass control and Launch button are revealed.
3. The launch is animated (`CLAUDE.md` §11), and its outcome always agrees with the closed-form `isInsideHorizon` result for the same mass.
4. The learner can, after the experiment, correctly explain that a black hole is what happens when escape speed would need to exceed the speed of light, and that this is why nothing — not even a light-speed launch — can escape past the event horizon.
5. The introduction and tutor state plainly that this uses the same first-order Newtonian gravity as Experiments 2, 3, 5, and 6, not the exact general-relativistic treatment a real black hole requires.
6. Real-world grounding is limited to named, verifiable facts (the Event Horizon Telescope's images of M87's black hole and Sagittarius A*, and light-touch, clearly-flagged mentions of singularities and Hawking radiation as real ideas this simple model does not attempt to model) — never invented numbers, and never presented as something this experiment's physics derives or computes. The exact general-relativistic description of a black hole, what happens after falling past the horizon, orbital motion, and light bending do not appear.

---

## Implementation Notes

Implemented per this specification: physics model and tests (`src/physics/blackHoleExperiment.ts`, `src/physics/blackHoleExperiment.test.ts`), interface, prediction, results panel, and tutor (`src/components/BlackHoleExperiment.tsx`, `src/components/BlackHoleTutor.tsx`), wired into the guided journey. Complete-flow tested in a browser for both outcomes (a small mass escaping and a large mass — inside the event horizon — falling back).

Final review against this specification (§21 Step 10) found one gap, fixed before completion: the tutor's explanation did not state the first-order-Newtonian-gravity caveat that Success Criterion 5 requires (the introduction had it; the tutor did not) — the same category of gap found and fixed in Experiment 6's own review. Fixed by adding a sixth explanation point to `BlackHoleTutor.tsx` stating this uses ordinary, first-order gravity, not the exact general-relativistic treatment a real black hole requires.

The owner's line-by-line wording approval (§28.1) is complete (2026-09-27). Two lines were revised early in the review (the introduction's "The question" now defines "concentrated" with a lead-vs-foam-ball example, and "What happens" now explains that the probe always launches from the same fixed point). The owner then asked, mid-review, for real-world grounding to be added throughout, "as much detail as possible," including real black-hole facts — a scope change from this specification's original "Not introduced" list, addressed above and reflected in the "Not introduced," Display, Results Display, AI Tutor Behavior, and Success Criteria sections. Implemented: a "Real black holes" paragraph in the introduction (the Event Horizon Telescope's 2019 and 2022 images), a real-world-grounding sentence in the results panel, tutor explanation points 7–8 (the same facts, plus a light-touch, clearly-flagged mention of singularities and Hawking radiation as real ideas beyond this model), a labeled legend plus a live distance/direction readout under the animation (the on-canvas approach from the original "Display" text was dropped in favor of a legend, since the event horizon circle can grow to overlap or exceed the other markers at high mass, making fixed on-drawing label positions unreliable), and a matching real-world sentence added to the chapter summary in `src/App.tsx`. Re-verified in a browser after these additions. The remainder of the review (predictions, remaining results/tutor wording, and the chapter summary) was then approved as written, with no further changes requested.

**Bug found and fixed 2026-09-27**, while fixing the same issue in Experiment 6: the Launch button in `BlackHoleExperiment.tsx` was a plain `<button>` with no `className`, so it never picked up this project's `.action-button` styling and always looked the same disabled grey regardless of its actual state. Fixed by adding `className="action-button"`. Re-verified in a browser.

**Addition, 2026-09-28, at the owner's request:** the owner tried mass 2.9, where the launch point starts inside the event horizon, and observed the probe's distance rise past the horizon line before falling back, and asked whether this was being explained anywhere. It wasn't, and the behavior is a known limitation of this experiment's ordinary-gravity model (§ "Simplifying assumptions"): a real black hole's horizon is a strict one-way boundary, which this Newtonian model does not reproduce. Claude drafted results-panel wording explaining both (1) why the probe's path does this in this simplified model, and (2) how a real black hole's horizon differs, going through several revisions after owner feedback — the first two drafts used "inside/outside" and "inward/outward" language the owner found confusing; a version invoking "the flow of space moving faster than light" (as an analogy for why nothing can return once past a real horizon) was raised, questioned by the owner ("how can anything be faster than light"), and dropped, since it would have contradicted the invariant-speed-of-light result this project already establishes in "Relativity of Time and Motion" Experiment 5, and needed more setup than this experiment's scope allows; the final wording instead uses a sink-drain analogy that avoids any speed comparison. The owner's line-by-line approval (§28.1) of this addition is complete (2026-09-28). Implemented in `BlackHoleExperiment.tsx` as two paragraphs in the results panel, shown only when `evaluation.isInsideHorizon && result.outcome === 'falls-back'`, placed directly after the existing "launch point is currently inside/outside the event horizon" line. Verified in a browser at mass 2.9 (`npx tsc --noEmit` and the existing physics test suite were also re-run; unaffected, since this is a display-only change with no physics-model changes).

## Audit Update (2026-11-13)

Built to `docs/audit/gravity-and-curved-spacetime/07-draft-wording.md`, under the owner's special brief for this experiment only (2026-11-13): the most detailed, illustrated page in the project, with many links. The brief is not a rule for other experiments and does not override §8, §12, §14, §15, §28.1 or §29. The escape-speed model (escape speed = the square root of 2 × mass ÷ distance; speed of light 2; launch distance 1; event horizon radius = mass ÷ 2; special mass 2) is unchanged. Commits: `c76bfb7` (the field guide's Hawking radiation lines), `8f1efb1` (physics), `835f17d` (interface), `dc6d2f8` (the draft wording) and `7fb4988` (this specification and DEVELOPMENT-STATE). `c76bfb7` alone does not build, because the field guide imports from `8f1efb1` and `835f17d`; from `8f1efb1` onward each commit builds (checked on a clean checkout of `dc6d2f8`).

**What changed.**
- **Layout.** Introduction (with pictures, including two embedded EHT images credited "EHT Collaboration (CC BY 4.0), via ESO"), "Want to know more?", a collapsed "Words and formulas" box; then Part 1 "Predict, then watch" (amber), Part 2 "Now try it yourself" (pink), Part 3 "The results" (teal) and Part 4 "The tutor" (blue). Parts 2 to 4 appear after the first launch has finished. After the tutor's explanation, "The black hole field guide" opens.
- **Part 1.** Three guesses (a very light mass, a very heavy mass, "is there something special in between"), an always-visible **Start over** (replacing "Change prediction"), three launches (mass 0.2, mass 6 and a slow raise from 0.2 to 6) with one Run, a labelled top view and a new **graph of escape speed against mass** (amber dots and curve; a dashed speed-of-light line) with three white YOUR GUESS marks that appear only once the amber feature beside each is drawn. Where a guess has no height (faster, nothing can escape, "no") the ring is only a marker and the caption says so.
- **Captions (owner's request, 2026-11-13): a separate caption under each picture**, in Part 1 and Part 2: "How to read the drawing" and "How to read the graph", each with its own "Look at / What it means / Why it matters" items. The worked moment (mass 0.8: escape speed 1.26, 63 percent of the speed of light; mass 3: 2.45, 122 percent) is with the graph; "Where the real picture comes from" stays as one block below both pictures. Added to the drawing captions: why a horizon circle is sometimes missing (none before the first launch; for a very light mass it is smaller than the pale yellow dot and hidden behind it, for example mass 0.2 has radius 0.1, a tenth of the launch distance), and "Can the circle be inside the mass?" (the yellow dot is only a marker, drawn the same size for every mass; **this experiment gives the mass no size at all**, confirmed as the owner's intent on 2026-11-13; for a real object such as the Earth the horizon radius would be about 9 millimetres, deep inside it, and an object is a black hole only when all its mass is squeezed inside its own horizon).
- **Grey ring.** The grey ring marking the launch point was drawn at 5 px, under the 6 px probe, and could not be seen; it is now 12 px with a thicker line, in both drawings.
- **Part 2.** The mass slider, "Launch with my mass", the drawing (Part 1's launches in grey, the learner's in pink with a pink dashed horizon circle) and a graph with pink dots, with their own captions and "Runs so far".
- **Results (Part 3).** Table 1: the launches watched with a "your guess" tag and no verdict. Table 2: a check-up of the page against itself, with "What this table tells us".
- **Introduction additions (owner's questions, 2026-11-13).** "Does the squeezed ball pull harder?" (from far away the two balls pull alike; the difference is how near you can stand; halving the distance makes the pull four times stronger) and a drawing of the hill around one mass of 4 with three places marked.
- **Tutor.** Observe and compare prompts point to the white marks and the amber curve without a verdict; the explanation opens with "Your guesses, marked." for all three guesses. The caveat that this uses ordinary, first-order gravity stays. Michell's letter is "printed in 1784" (the draft's "read in 1783" is dropped).
- **Field guide** (`BlackHoleFieldGuide.tsx`, opens after the tutor): nine sections (myth, fact or still a mystery; a 240-year-old idea; how small would it have to be, an interactive size ladder from the module; where black holes come from; pictures of the invisible; hearing black holes collide; our neighbours; the oldest, the biggest and the smallest; do black holes last for ever?), with links beside each. Section 9 now says what Hawking radiation is (2026-11-13, owner's request): in 1974 Hawking worked out that quantum physics makes a black hole give off a faint glow and slowly shrink; for a Sun-mass black hole the glow would be about 0.00000006 kelvin, colder than space at about 2.7 kelvin, so it does not shrink yet; it has never been measured. **These two paragraphs are my own plain-words summary of the standard theory, not taken from a page that was read**, and are flagged as such in the section's source note. The earlier test that forbade the word "particle" and the clause "not been seen directly" was changed to check the new heading and "has never been measured".

**Physics module (new, with tests; `blackHoleExperiment.ts`).** `LAUNCH_DISTANCE`, `MASS_MIN`, `MASS_MAX`, `PART_ONE_MASSES`, `specialMass`, `escapeSpeedSweep`, `outcomeForMass`, `launchSummary`, `partOneOutcomes`, `checkUp`, `guessMarkers` and `GUESS_MARK_HEIGHTS`, `tutorMarking`, `REAL_G`, `REAL_C`, `SOLAR_MASS_KG`, `realSchwarzschildRadiusMeters`, `sizeLadder`, `pullAt`, `hillDepthAt`, `launchPointPosition`, `resultsTable`, `horizonCheckUp` and `outcomeCheckUp`. 22 new physics tests (34 in the file). Interface tests: 23 in `BlackHoleExperiment.test.tsx`, 6 in `BlackHoleTutor.test.tsx` and 9 in `BlackHoleFieldGuide.test.tsx`. Full suite 2952 passing; `npm run build` succeeds.

**Open.**
- Michell and Laplace: no plain official page found (§29 rule 3(c)); a university history site is linked as a labelled secondary source.
- Hawking radiation: no dedicated plain official page; NASA's question-and-answer page is the only source, and the added paragraphs are not from a page that was read (see above).
- The oldest black hole: the sources disagree (NASA 2024, GN-z11, 430 million years after the Big Bang; McDonald Observatory 2025, CAPERS-LRD-z9, 500 million years). The guide shows both and does not settle it.
- The link pages were read through helpers whose fetch tools return summaries; figures marked "recheck" in the draft should be compared with the live pages.
- Not used, because not read word for word: the "Holmberg 15A" mass and Michell's "500 times the Sun's diameter".
- Not checked: narrow widths, dark mode, other browsers, a real learner; the horizon-circle and ring changes were looked at by the owner (the ring: "I see the grey ring now"), the rest of the finished page is not recorded here as reviewed line by line by the owner.

## Added detail (2026-11-27): considered and skipped, at the owner's decision

The owner chose on 2026-11-27 to skip the added-detail pass for this experiment. The page already carries the owner's special brief of 2026-11-13 (see "Audit Update (2026-11-13)"): a nine-section field guide after the tutor, two credited Event Horizon Telescope images and a NASA visualization, and about 24 links to official sources. A further pass would repeat the Black Holes chapter. **Nothing was changed.**

## Audit Update: opening hook (2026-12-20)

Approved by the owner on 2026-12-20 ("approved. update specs and commit"); code in `5c4234c` (`src/components/GravityHooks.tsx`). This chapter had no opening paragraph of facts, so one was added in the boxed style that Cosmology 1 and Relativity 1 to 11 use (amber left border, light amber background): title "A shadow 40 billion kilometres wide", two short paragraphs of real figures, and a source line ("Where these facts come from: ESO's releases eso1907 (April 2019) and eso2208 (May 2022). As of December 2026."). It gives no answer to the chapter's prediction (CLAUDE.md §12); note: NASA's "not even light can escape" line is not used. The figures were checked against the live pages on 2026-12-20 through a summarising fetch tool, so quotations are extracts, not guaranteed verbatim. The title, both paragraphs and the source line are new wording, approved with the rest. Not checked: narrow widths, dark mode, other browsers.
