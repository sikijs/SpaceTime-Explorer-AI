# Gravity and Curved Spacetime — Experiment 3: Why Gravity Isn't Just Acceleration

**Status: built, complete-flow tested in a browser, and reviewed against this specification (`CLAUDE.md` §21 Steps 9–10).** Physics model, tests, interface, prediction, results panel, and AI tutor are built and wired into the guided journey (`src/physics/tidalEffectExperiment.ts`, `src/physics/tidalEffectExperiment.test.ts`, `src/components/TidalEffectExperiment.tsx`, `src/components/TidalEffectTutor.tsx`, `src/App.tsx`). See "Implementation Notes" below for what the review found and fixed. The owner's line-by-line wording approval (`CLAUDE.md` §28.1) is complete (2026-09-26), approved as written with no changes requested.
**Audit update, 2026-11-12 (built; see "Audit Update (2026-11-12)" at the end).** The page is rebuilt to the newer rules: four Parts, Part 1 fixed at 1g and strength 0.3 with both controls in Part 2, two white guess marks with arrows, Start over, a words box, links and a tutor that marks both guesses. Where the Audit Update and the older sections (Learner Controls, Prediction Activity, Experiment Behavior, Results Display, AI Tutor Behavior, Decision 7) differ, **the Audit Update wins**. The physics model is unchanged.


The direction (tidal effects, as the next step after gravitational time dilation) and the terminology decision (hold back "curvature"/"curved spacetime," name only "tidal effect" here) were confirmed by the owner during the Stage 1/2 proposal conversation on 2026-09-26, and the full draft specification was approved as-is on the same day.

## Implementation Notes

The final review against this specification (§21 Step 10) found and fixed three gaps:

1. **The introduction was missing a "Your job" paragraph.** This specification's own approved Introductory text (below) includes one, and `CLAUDE.md` §28.3 requires every experiment's introduction to state the learner's job. The original implementation jumped from "What happens" straight to "What we assume." Fixed: added "Watch both cabins and compare whether the two balls' distance changes in each one" — observation-focused rather than duplicating the prediction question, following the precedent set by Experiment 1's and Experiment 2's own "Your job" lines (the prediction itself is asked for explicitly in the separate "Make a prediction" section below).
2. **The introduction's "What we assume" list stated only two of this specification's four required assumptions** (Physical Situation section): idealization and the exaggerated control were present, but the first-order (tidal) approximation and the non-relativistic assumption were both missing, unlike Experiments 1 and 2's own introductions, which state their equivalent assumptions explicitly. Fixed: added "The convergence you'll see uses a simplified, first-order approximation, not the exact calculation" and "This experiment doesn't use anything about light, moving clocks, or speeds close to light from earlier chapters — it's about ordinary gravity and acceleration, like Experiment 1." The exaggerated-control bullet was also reworded to name "Convergence strength" directly, matching how Experiment 2's introduction names "strength" directly rather than describing the control only in general terms.
3. **The tutor's final explanation mentioned ocean tides twice, the second time with an added mechanism ("where the Moon's gravity pulls slightly differently on the near side and far side of the Earth"), exceeding Decision 7's "no mention of ocean tides beyond the single naming sentence."** Fixed: trimmed the tutor's point 4 to the bare naming sentence, matching the Results panel's own single mention.

The introduction and tutor text below reflect these fixes and are what is currently implemented. The owner reviewed this wording line by line and approved it as written (2026-09-26), with no changes requested.

A later, project-wide request (2026-09-29): a "Why even ask this" paragraph was added to the introduction, above, framing the question as testing the limits of Experiment 1's idealization. Approved by the owner as written (`CLAUDE.md` §28.1, 2026-09-29).

## Overview

Experiment 1 of this phase showed that a ball dropped in a cabin at rest on a planet, and a ball dropped in a cabin accelerating through deep space, move identically — the equivalence principle. Experiment 2 extended that same idea to clocks, showing gravitational time dilation.

Both of those experiments used a *small* sealed cabin, where the equivalence principle holds exactly. This experiment asks what happens if the cabin is wide enough that the difference between "gravity" and "acceleration" starts to show up even from inside the sealed box — without opening a window or leaving the cabin.

Two balls are dropped side by side, some distance apart, in each of the two Experiment 1 cabins. On the planet, the two balls drift slightly toward each other as they fall, because real gravity points toward the planet's center, and "toward the center" is a slightly different direction from each ball's own position. In the accelerating rocket, the two balls stay exactly the same distance apart, because the rocket's push is the same direction everywhere in the cabin. This convergence — called a **tidal effect** — is something a real gravitational field does that uniform acceleration cannot reproduce, no matter how the rocket accelerates. It is the first crack in the equivalence principle: proof that gravity is not *simply* acceleration in disguise, over a large enough region. This experiment does not yet say what gravity actually is; it only shows that something more than "acceleration" must be going on, which a later experiment will take up.

This experiment reuses Experiment 1's plain Newtonian kinematics — no relativity, no light, no clocks — and only adds one new idea: gravity's pull converges toward a center, while uniform acceleration does not.

---

## Learning Objective

After this experiment, the learner should understand:

1. Two balls dropped side by side in a cabin at rest on a planet slowly move toward each other as they fall, because gravity pulls each ball toward the planet's center, and the direction "toward the center" is not quite the same from two different horizontal positions.
2. Two balls dropped side by side in a cabin accelerating through deep space stay exactly the same distance apart, because the rocket pushes every part of the cabin in the same direction, with no "center" for it to point toward.
3. This means the equivalence principle from Experiment 1 only holds exactly for a cabin small enough (or a time short enough) that this convergence is too small to notice. A big enough cabin, or a long enough fall, can tell gravity and acceleration apart after all.
4. This convergence is called a **tidal effect** — the same kind of effect that raises ocean tides, caused by gravity pulling different parts of an object very slightly differently.
5. This experiment shows that something more than plain acceleration must be going on with real gravity, but it does not yet say what that something is — that is for a later experiment.

---

## Physical Situation

The two sealed, windowless cabins from Experiment 1, widened. Each cabin holds two identical balls, released from rest at the same height `y0` above the cabin floor, at simulated time `t = 0`, separated by a fixed horizontal distance `Δx` (one at `-Δx/2`, one at `+Δx/2` from the cabin's center line).

**Scene A — Gravity:** the cabin sits at rest on the surface of a planet. The planet's center is directly below the cabin, far enough away that the field is very nearly uniform — but not perfectly uniform. Each ball is pulled toward the planet's center, not straight "down" in one shared direction, so the two balls' fall lines converge very slightly as they drop.

**Scene B — Acceleration:** the cabin is in deep space, accelerated by a rocket engine at the same rate as Scene A's gravity. The push is exactly the same direction at every point in the cabin, so the two balls fall exactly parallel, staying `Δx` apart the whole time.

In both scenes, the learner watches the two balls' horizontal separation and their shared height above the floor.

### Simplifying assumptions (must be stated to the learner, in plain language)

- Both scenes are idealized: no air resistance, no friction, point-like balls, exactly as in Experiment 1.
- The convergence in Scene A is treated as a **first-order (tidal) approximation**: each ball's inward pull is computed once, from its starting position, and held constant over the short fall — not recomputed continuously as the ball's position changes. This mirrors the first-order approximation already used for gravitational time dilation in Experiment 2.
- The control the learner adjusts (see "Learner Controls") is an abstract, exaggerated stand-in for how large the cabin is compared to the planet's size, not a realistic ratio — with a real planet the size of Earth and a room-sized cabin, this convergence is far too small to see.
- This experiment is entirely non-relativistic, exactly like Experiment 1: no speeds approach `c`, and nothing here uses light, clocks, or any result from Experiments 1–11 of "Relativity of Time and Motion."

### Not introduced

The word "curvature" or "curved spacetime," geodesics, the exact (non-first-order) tidal formula, general relativity's field equations, or any connection to gravitational time dilation (Experiment 2) beyond both being consequences of real gravity. These are candidates for later experiments in this phase, not this one.

---

## Physics Model

Both scenes reuse Experiment 1's exact vertical fall formula for height above the floor (same `g`, same `y0`, identical in both scenes, for the same reason as Experiment 1 — nothing distinguishes the two scenes' vertical motion). The only new calculation is each ball's horizontal position, which is unchanged from its start in Scene B and drifts inward in Scene A.

```typescript
// src/physics/tidalEffectExperiment.ts
export function runTidalEffectExperiment(
  accelerationMetersPerSecondSquared: number,   // magnitude of g (Scene A) and a (Scene B); must be > 0
  initialHeightMeters: number,                  // y0, shared with Experiment 1's fixed value
  initialSeparationMeters: number,              // Δx, fixed cabin-width value, not a learner control
  convergenceStrength: number                   // dimensionless, exaggerated stand-in for Δx/(2·planetDistance); 0 < convergenceStrength < 1
): TidalEffectExperimentResult

export function ballPositionsAt(
  experiment: TidalEffectExperimentResult,
  elapsedSeconds: number,   // 0 <= elapsedSeconds <= experiment.timeToFloorSeconds
  scene: 'planet' | 'rocket'
): { heightAboveFloor: number; leftBallOffset: number; rightBallOffset: number }
```

```
heightAboveFloor(t)     = initialHeight - 0.5 * acceleration * t^2      (identical in both scenes; same formula as Experiment 1)
timeToFloor              = sqrt(2 * initialHeight / acceleration)        (identical to Experiment 1)

separation('rocket', t)  = initialSeparation                                                    (constant — no convergence)
separation('planet', t)  = initialSeparation * (1 - convergenceStrength * (t / timeToFloor)^2)  (shrinks toward 0)

leftBallOffset(scene, t)  = -separation(scene, t) / 2
rightBallOffset(scene, t) = +separation(scene, t) / 2
```

The planet scene's convergence is a first-order (tidal) approximation: `convergenceStrength` plays the role of the real, physical ratio `Δx / (2 · distance to planet's center)`, exaggerated to a visible size exactly as Experiment 2 exaggerated its `strength` control — the point again being honesty about the approximation, not a realistic ratio. `TidalEffectExperimentResult` holds `timeToFloorSeconds`, `initialSeparationMeters`, and `convergenceStrength`; positions are computed on demand via `ballPositionsAt`, following the pattern established by Experiment 1's `ballHeightAboveFloorAt` and Experiment 2's `tickCountAt`. Structured independently of any UI, per `CLAUDE.md` §9.

---

## Learner Controls

- **Acceleration**, in multiples of `g`, reusing Experiment 1's presets: **0.5g**, **1g**, **2g**, or **Other** (0.1g to 5g). Applies identically to both scenes' vertical fall, as in Experiment 1.
- **Convergence strength**, a new dimensionless control (same presentation pattern as Experiment 2's `strength`): presets **0.1**, **0.3**, **0.6**, or **Other** (0.02 to 0.9). Framed to the learner as "how much the planet's pull curves inward across the cabin," not as a real physical ratio — the introduction must say plainly this is exaggerated far beyond any real planet and cabin, so the effect can be seen at all.
- Initial height `y0` and initial separation `Δx` are fixed (proposed: 2 meters and 1 meter respectively, matching Experiment 1's fixed height), not learner controls, to keep the two new ideas (comparing scenes, and varying convergence strength) from being crowded by a third control — open for the owner's review below.

---

## Prediction Activity

Before the cabins run, the learner is shown both sealed cabins, each now containing two balls held apart at the same height, and asked:

> Two balls are dropped side by side in each cabin, the same distance apart. As they fall, do you think the two balls in either cabin will drift closer together, drift farther apart, or stay exactly the same distance apart?

Choices: "They'll drift together" / "They'll stay the same distance apart" / "They'll drift apart," asked once per cabin (or once for "the planet cabin" and once for "the rocket cabin" — see Decisions below). Not scored. The run control is disabled until both predictions are entered, matching Experiments 1–11.

---

## Experiment Behavior

### Introductory text (as implemented; not yet owner-approved line by line, `CLAUDE.md` §28.1)

> **The question.** In Experiment 1, you saw that a ball falls the same way whether your cabin sits still under gravity or accelerates through space. Does that stay true no matter how big the cabin is?
>
> **Why even ask this.** It's tempting to assume Experiment 1's result — that gravity and acceleration are indistinguishable — must hold no matter how big your sealed cabin is. But "idealized and small" was quietly doing a lot of work in that experiment. This experiment puts that assumption under more strain: two balls, dropped side by side instead of just one, watched closely for any change in how far apart they are.
>
> **What happens.** The same two cabins as before — one on the ground, one in deep space with a rocket — but now each cabin drops two balls side by side, the same distance apart, at the same time. We'll watch whether that distance changes as they fall.
>
> **Your job.** Watch both cabins and compare whether the two balls' distance changes in each one.
>
> **What we assume.**
> - Both cabins are idealized, just like Experiment 1.
> - The convergence you'll see uses a simplified, first-order approximation, not the exact calculation.
> - "Convergence strength" is an exaggerated stand-in for how big the cabin is compared to the planet — a real planet is so much bigger than any cabin that this effect is normally far too small to see, so here it's exaggerated so you can actually watch it happen.
> - This experiment doesn't use anything about light, moving clocks, or speeds close to light from earlier chapters — it's about ordinary gravity and acceleration, like Experiment 1.

### Display

Two cabins side by side, each showing two balls falling toward the floor with their horizontal separation visible, plus a shared graph of ball separation vs. time with both scenes' curves overlaid, drawn progressively as the run plays (same presentation pattern as Experiment 1's height-vs-time graph and Experiment 2's tick-count graph).

### Run

Both scenes animate simultaneously, using the same simulated-time-to-real-time playback approach as Experiments 1–11 (playback speed must not change the physical result, per `CLAUDE.md` §11).

---

## Results Display

- The chosen acceleration and convergence strength.
- Final separation in each scene (planet: shrunk; rocket: unchanged).
- The separation-vs-time graph for both scenes, confirming the planet's curve bends inward while the rocket's stays flat.
- The learner's predictions, shown beside the actual results, for both cabins.
- A plain-language statement: unlike Experiment 1's single ball, two balls spread apart reveal a difference between the two cabins after all — a real gravitational field pulls slightly differently from different places, something uniform acceleration cannot do.
- One sentence naming the effect: this convergence is called a tidal effect, the same kind of effect responsible for ocean tides.

---

## Expected Observations

1. In the rocket scene, the two balls' separation never changes, for every tested acceleration and convergence strength.
2. In the planet scene, the two balls' separation shrinks over the fall, for every convergence strength greater than 0.
3. Increasing convergence strength increases how much the planet scene's balls converge by the time they land.
4. The two scenes' height-above-floor curves remain identical throughout, exactly as in Experiment 1 — only the horizontal separation differs.

---

## Expected Learner Understanding

The learner should be able to say: "Two balls dropped side by side in a cabin resting on a planet drift slightly toward each other, because gravity pulls each one toward the planet's center, and that's a slightly different direction from two different spots. The same two balls dropped in an accelerating rocket stay exactly the same distance apart, because the rocket pushes every part of the cabin the same way. So a big enough cabin, or two balls far enough apart, actually can tell gravity and acceleration apart — the equivalence principle only holds exactly for a small enough cabin. This convergence is called a tidal effect, and it means something more than plain acceleration is going on with real gravity."

---

## New Concepts Introduced

1. **Tidal effect**, named and defined in plain language: gravity pulling slightly differently on different parts of an object because it points toward a center, not in one shared direction — the same effect behind ocean tides.
2. A refinement of the equivalence principle from Experiment 1: it holds only locally (a small enough cabin, or a short enough time), not for an arbitrarily large region.

---

## Relationship to Previous Experiments

- Directly extends Experiment 1: reuses its two cabins and its exact vertical-fall formula unchanged, adding only a horizontal-separation calculation.
- Revisits Experiment 1's central claim (gravity and acceleration are locally indistinguishable) and sharpens it: "locally" is now shown to be doing real work, not a throwaway qualifier.
- Reuses the "abstracted, exaggerated control" pattern from Experiment 2's `strength` (and Experiments 3–6's velocity controls) for `convergenceStrength`, for the same stated reason: the real effect is unobservably small at human scales.
- Does not build on Experiment 2 (gravitational time dilation) directly — this experiment's tidal effect and Experiment 2's redshift are two separate consequences of real gravity, not one derived from the other. The tutor should not imply a dependency that isn't there.

## Relationship to Later Experiments

None approved. This experiment is expected to motivate a later experiment that names and explains **curved spacetime** itself — the idea that this tidal "pulling apart/together" is what it means for spacetime to be curved, and that a uniformly accelerating (flat-spacetime) frame can never fully reproduce it. Not proposed or approved yet.

---

## Required Physics Tests

1. `separation('rocket', t)` equals `initialSeparation` exactly, for every `t` and every `convergenceStrength`.
2. `separation('planet', t)` is strictly less than `initialSeparation` for every `t > 0` and every `convergenceStrength > 0`.
3. `separation('planet', experiment.timeToFloorSeconds)` decreases (converges more) as `convergenceStrength` increases, for a fixed `t`.
4. `heightAboveFloor(t)` is identical between `'planet'` and `'rocket'` for every `t`, matching Experiment 1's formula exactly.
5. `convergenceStrength <= 0` or `convergenceStrength >= 1` is rejected or otherwise defined as an explicit edge case — exact behavior decided during implementation and documented in the test.
6. Deterministic across repeated calls; independent of any UI or animation state.

---

## AI Tutor Behavior

Follows the predict → observe → explain pattern of Experiments 1–11:

- **Before the run:** helps the learner form both predictions; does not reveal the answer.
- **During the run:** silent.
- **After the run:**
  1. Observation: "Look at the two separation graphs. In which cabin did the balls' distance change?"
  2. Prediction comparison: the learner's predicted outcomes beside the actual ones, for both cabins.
  3. Conceptual question: "The rocket pushes every part of the cabin the same way. Why might a real planet not do that?"
  4. Explanation: (1) a real planet's gravity points toward its center, so two separated balls are pulled in very slightly different directions, and drift together as they fall; (2) a rocket's push has no center to point toward, so it can never do this, no matter how it accelerates; (3) this means the equivalence principle from Experiment 1 only holds exactly for a small enough cabin — a big enough one reveals the difference; (4) this convergence is called a tidal effect — the same kind of effect responsible for ocean tides (a bare naming sentence only, per Decision 7 — no further mechanism explanation).
  5. **Added by the owner, 2026-11-12 (replaces the "bare naming sentence only" limit of Decision 7 for the tutor's explanation):** (5) the tidal effect has two sides, the sideways squeeze seen here and a stretch along the line toward the center; (6) real tides: the Moon's pull on the near side of the Earth is (390,771 ÷ 378,029)² = 1.069 times its pull on the far side (Moon 384,400 km away, Earth radius 6,371 km), so the oceans rise in two bulges and most coasts see two high tides a day; (7) why a cabin does not show it: the difference in pull across a few meters is far too small to notice. The numbers come from `moonTidalNumbers()` in the physics module, with a test.
  - The tutor must not use the words "curvature" or "curved spacetime," or connect this effect to Experiment 2's gravitational time dilation — out of scope for this experiment.

---

## Decisions Needing Human Review

All eight items below have been confirmed by the owner (2026-09-26).

1. **Direction** — tidal effects (two balls converging vs. staying parallel) as the mechanism for showing the equivalence principle's limits. Confirmed.
2. **Terminology** — hold back "curvature"/"curved spacetime," name only "tidal effect" here. Confirmed.
3. **Title** — "Why Gravity Isn't Just Acceleration" (working title). Confirmed as-is.
4. **Physics model** — the first-order (fixed-at-start-position) tidal approximation, with `convergenceStrength` as a single abstracted dimensionless control standing in for `Δx / (2 · planetDistance)`, rather than a full continuously-recomputed radial-gravity simulation. Confirmed.
5. **Fixed initial height and separation** — 2 meters and 1 meter, neither a learner control. Confirmed.
6. **Prediction structure** — one prediction per cabin (two total), rather than a single combined "which cabin, if any, changes" question. Confirmed.
7. **Scope** — no connection drawn to Experiment 2's gravitational time dilation, and no mention of ocean tides beyond the single naming sentence. Confirmed.
8. **Sequencing** — Experiment 3 of "Gravity and Curved Spacetime," following gravitational time dilation. Confirmed.

---

## Success Criteria

1. The physics model reuses Experiment 1's vertical-fall formula unchanged in both scenes, with exactly one new calculation (horizontal separation) distinguishing them.
2. The learner predicts before the run, for both cabins; the run control requires both predictions.
3. The results make visible, numerically and visually, that the rocket scene's separation never changes while the planet scene's does.
4. The learner can state, in their own words, that the equivalence principle only holds for a small enough cabin, and name the tidal effect as the reason.
5. The introduction and tutor state plainly that `convergenceStrength` is an exaggerated stand-in, not a realistic ratio.
6. No mention of "curvature," "curved spacetime," geodesics, or general relativity's field equations — this experiment only shows the equivalence principle's limit.

---

## Audit Update (2026-11-12)

Built to `docs/audit/gravity-and-curved-spacetime/03-draft-wording.md` ("all defaults" from the owner on 2026-11-12 to the eleven questions of `03-gap-report.md`, and "all approved" to the draft's eleven questions). The physics model and its approved numbers do not change.

**What changed.**
- **Layout.** Introduction, "Want to know more?", a collapsed "Words and formulas" box; then Part 1 "Predict, then watch" (amber), Part 2 "Now try it yourself" (pink), Part 3 "The results" (teal) and Part 4 "The tutor" (blue), each with a "What we are about to do" lead. Parts 2 to 4 appear after Part 1's run has finished.
- **Part 1** is fixed at 1g and strength 0.3. Both controls (acceleration 0.5g, 1g, 2g, Other 0.1g to 5g; strength 0.1, 0.3, 0.6, Other 0.02 to 0.9) moved to Part 2. On the page the control is called "strength", not "convergence strength" (the old name says what the balls do); the module keeps `convergenceStrength`.
- **Cabins.** Each cabin is labelled ("left ball", "right ball", "floor") and carries the Gravity 1 arrow (green down for the planet, red up for the rocket, length following g). Nothing slanted or inward is drawn. A note says the cabins are drawn as someone inside would see them.
- **Graph.** A legend (planet cabin: solid indigo; rocket cabin: dashed amber), axis titles, end labels, and a vertical axis from 0 to 1.2 m with a dotted line at the 1 m start (a change of scale only).
- **The guess marks.** After both lines are drawn, a white ring at the end of each line, each joined to its own white "YOUR GUESS, planet cabin (or rocket cabin) (a marker only)" box, with a short direction arrow (down for "together", a flat bar for "the same distance", up for "apart"). The ring is in the same place for any guess and the arrow has no length of its own; the caption says so.
- **Drawing A (Part 2).** The graph on a fixed 0 to 2.1 s time scale (the longest fall is 2.02 s at 0.1g): the learner's planet line pink, the rocket line light pink and dashed, Part 1's planet line thin grey; "Runs so far"; its own caption and "Where the real picture comes from" line.
- **Captions** for the Part 1 graph and Drawing A each have the formulas, a worked moment (0.925 m halfway and 0.700 m at the end at 1g and 0.3; 0.400 m at 2g and 0.6), "what to look for" items in three parts (Look at, What it means, Why it matters) and a "Where the real picture comes from" line (measured: nothing; calculated here; imagined for the question).
- **Results (Part 3)** show both final separations (0.700 m and 1.000 m) with a "your guess" tag on each. Removed: the "You predicted / What actually happened" pairs and the two paragraphs that named the tidal effect (the tutor now says it). No check-up table and no setting-following table (the planet row would be compared with its own formula, and the rocket row with its start value).
- **Start over** is always visible, greyed out until there is a guess or a run and while the balls fall. It replaces "Run Again", clears both guesses, and the page says the guesses are locked once the run starts.
- **Introduction.** The question is reworded, "Why even ask this" no longer says the earlier experiment was "quietly doing a lot of work", and there are new paragraphs: how the page is laid out, what "strength" means (exaggerated, no unit, 0 to 1), and "Your guesses and the real pictures"; plus a "Some new words" line and an added assumption (both balls start at rest, 1 m apart, 2 m up).
- **Tutor.** The observe step points to the graph and the white marks; the compare step no longer states the outcomes; the explanation opens with "Your guesses, marked." for both cabins, adds the lamp-post picture and the worked 1 × (1 − 0.3) = 0.700 m to point 1, names the tidal effect in point 4, and ends with a line pointing to Part 2. **Added at the owner's request on 2026-11-12:** points 5 to 7 (see "AI Tutor Behavior" item 5, which replaces Decision 7's bare-naming limit for the tutor's explanation).

**Physics module (new, with tests; `tidalEffectExperiment.ts`).** `actualOutcomeFor`, `separationAt`, `finalSeparationMeters` (moved in from the components), `guessMarkerFor`, `markGuess`, `SEPARATION_AXIS_TOP_METERS`, `workedNumbers`, and, for tutor point 6, `moonTidalNumbers` (near side 378,029 km, far side 390,771 km, pull ratio 1.069). The file now has 26 tests (16 before) and the page has 15 render tests (`TidalEffectExperiment.test.tsx`). The full suite is 2,814 tests.

**Gravity 5** re-uses this module's `Cabin` and constants, and `Arrow` is now exported from `EquivalencePrincipleExperiment.tsx` for the cabins here. The type check, the full suite and the build pass; Gravity 5 was **not** looked at in a browser after the change.

**Links (read 2026-11-12 through helpers' summaries, not line by line; spot-check them in a browser).** Linked from the start (neutral): NASA Glenn, "Free Fall without Air Resistance" (page dated 18 July 2024; read for Gravity 1 on 2026-11-11). Held back until after the tutor's explanation (they name tides, which the tutor names first, §12): NOAA NESDIS, "What Causes Tides?" (2 September 2025; for grades 5 to 8).

| Idea | Source | Status |
|---|---|---|
| Free fall: every object falls at the same rate with no air | NASA Glenn, "Free Fall without Air Resistance" | Linked from the start |
| Tides as a difference in the Moon's pull from place to place | NOAA NESDIS, "What Causes Tides?" | Linked after the tutor |
| The sideways squeeze (the balls drifting together) | **No plain official page found.** Both tides pages describe ocean bulges along the line to the Moon, not the squeeze | Open (§29 rule 3(c)): the tutor's "the same kind of effect" rests on the NOAA page's "stretching and squashing" wording only |
| Moon distance 384,400 km and Earth radius 6,371 km (tutor point 6) | Standard values, **no page fetched or linked for them** | Open: add a source if the owner wants one |
| Other candidates | NASA Science, "Tides" (updated 12 February 2026): read, not linked (it calls the solid Earth "football-shaped, elongated at the equator and shortened at the poles", an odd simplification, and says nothing plain about the squeeze) | Not linked |

## Audit Update: added detail (2026-11-26)

Built at the owner's request ("audit exp 3 the same way"), to `docs/audit/gravity-and-curved-spacetime/03-enrichment-draft-wording.md`. Committed `e9986b4` (code) and `d683c04` (docs). The owner answered "keep" to both open wording decisions on 2026-11-26; the rest of the wording is not yet approved line by line (§28.1). The prediction, graph, guess marks, Parts 2 and 3, the Words box and every existing physics number do not change.

**What changed.**
- **Introduction.** A new "What Experiment 1 showed" (the sealed box, one ball, both boxes looking the same); a sharper "The question" and "Why even ask this" (two balls sit in two places, and the distance between them is what a single ball cannot show); and a labelled setup drawing (both cabins, the teal and red balls, "1 m apart", "2 m above the floor") with a full caption. No arrows are drawn on the balls, so the drawing does not show the answer (§12).
- **Tutor.** A new point 8, "A planet that pulled a comet apart": Comet Shoemaker-Levy 9, torn apart by Jupiter's tidal forces after a close approach in July 1992 (NASA); 21 fragments spanning about 114,000 km on 17 May 1994, about 9 Earth widths (module-computed); with NASA's Hubble photograph (credit NASA/ESA, H. Weaver and E. Smith, STScI), a caption in the four-part form, and a "Where the real picture comes from" line.
- **Links after the tutor.** NASA, "Comet Shoemaker-Levy 9" and NASA, "Comet Shoemaker-Levy 9 Fragments (1994)", ahead of NOAA.
- **Cabins.** `LabelledCabin` now has the dark picture background with lighter arrows and a light floor label. This also darkens **Gravity 5's** cabins, which use the same component.

**Physics module (new, tested).** `shoemakerLevy9Numbers()` in `tidalEffectExperiment.ts` (21 fragments, 114,000 km, Earth width 12,742 km, 8.9 Earth widths): one new test (the file's tests: see the run). The page also has 3 new render tests in `TidalEffectExperiment.test.tsx` (intro sketch and caption, dark cabin, the comet point). The full suite passes (156 files, 4,706 tests).

| Idea | Source | Status |
|---|---|---|
| A planet's tidal forces can tear a body apart; the 1992 close approach; 1994 impacts | NASA Science, "Comet Shoemaker-Levy 9" | Linked after the tutor; read through a helper on 2026-11-26 |
| 21 fragments, about 114,000 km; the Hubble photograph | NASA Science, "Comet Shoemaker-Levy 9 Fragments (1994)" | Linked after the tutor and shown in it; image viewed. **Reuse terms not stated on the page** |
| The sideways squeeze | still none | Unchanged: the comet shows the stretching side (point 5), not the squeeze. §29 rule 3(c) gap stays open |

**Decided (owner, 2026-11-26): keep both.** The explanation that the near side was pulled harder is the page's wording, not NASA's. "A metre is a little more than a big stride" has no source.

**Checked in a browser (2026-11-26).** The intro drawing and caption, the dark cabins, the tutor's point 8 with the photograph, its caption and credit, both NASA links, and Gravity 5's Part 1 cabins. The caption's "grey line on the left" was changed to "the thin grey line down the left side of each box", because the line is drawn in both boxes. Seen and not changed: the photo's alt text says "red-orange" (the visible caption makes no colour claim); in Gravity 5's planet cabin the label "gravity" touches the teal ball at one moment.

**Open.** The two NASA pages were read through a helper's short quotes. NASA's reuse terms were not read. Not checked: narrow widths, dark mode, a real learner.

---

## Audit Update: field guide (2026-12-13)

Built as the **pilot of Step 10 of the clean-up plan** (field guides for the 43 chapters that lack one; one experiment at a time), at the owner's "use all defaults and build the guide". Draft and source table: `docs/audit/gravity-and-curved-spacetime/03-fieldguide-draft-wording.md`. Committed `470a2ec` (code). The wording was built on the owner's defaults and is **not yet approved line by line** (§28.1). The introduction, Parts 1 to 3, the Words and formulas box, the tutor's eight points and every earlier number do not change.

**What changed.** A "tidal effects field guide" (`TidalEffectFieldGuide.tsx`) appears after the tutor's explanation, below "More to read, now that you have the explanation". It is not shown earlier, so it gives nothing away before the guesses (§12). Nine sections:
1. Myth, fact or still a mystery? (five claims with verdicts; Saturn's rings are "still a mystery").
2. Tides you already know (spring and neap tides, the highest tides in the world), with **our own labelled diagram** (the Moon's pull at the near side, centre and far side in row A at true scale, and what is left after taking away the centre's pull in row B, drawn 20 times larger), a "How to read this diagram" caption, a worked moment, three look-at / what-it-means / why-it-matters items and a "Where the real picture comes from" line.
3. How big is the difference? A worked example from NASA's fact-sheet constants, the cube rule and 390 cubed.
4. Measuring the difference from space: ESA's GOCE gradiometer and NASA's GRACE.
5. When tides tear things apart: the Roche limit, three star-tearing events (ASASSN-19bt, AT2019qiz, AT2024tvd) and Io.
6. A timeline. 7. How sure are we? 8. Where the sources differ. 9. What this guide does not tell you.
Then "Going further" (five links) and a source note.

**Physics module (new, tested).** In `tidalEffectExperiment.ts`: `moonPullAcrossEarth()` (the Moon's pull GM ÷ r² at the near side, the centre and the far side, the two differences, as percents and as one part in so many of standard gravity), `tidalForceReductionFromDistance()` (390 cubed = 59,319,000) and `TIDAL_GUIDE_FACTS` (the numbers the guide quotes, as the sources print them). Constants as NASA prints them: the Moon's GM 0.00490 × 10⁶ km³/s² (three digits only), mean distance 0.3844 × 10⁶ km, the Earth's mean radius 6371.000 km, standard gravity 9.80665 m/s². Results: 34.29, 33.16 and 32.09 millionths of a metre per second squared; differences 1.13 and 1.07 millionths, about 3 percent, about one part in nine million of standard gravity. 9 new tests in `tidalEffectExperiment.test.ts` (hand-worked values; near larger than far; the cube law, doubling the distance cuts the difference about eightfold; a closer Moon gives a larger difference; 390 cubed; the sources agree with each other: 115 Mpc is about 375 million light-years and 0.808 kpc is about 2,600 light-years). 9 new render tests in `TidalEffectExperiment.test.tsx`. The full suite passes (232 files, 6,654 tests) and `npm run build` passes.

| Idea | Source (all read on 12 and 13 December 2026 through a summarising fetch tool, quotes then re-checked as printed) | Status |
|---|---|---|
| Two bulges; the pull strongest on the near side and weakest on the far side; spring and neap tides | NASA Science, "Tides"; NOAA tutorial pages and "What are spring and neap tides?" | Linked and used. **The two agencies explain the far-side bulge differently** (NASA: weakest pull; NOAA: inertia exceeds the pull). The guide uses NASA's and says so in section 8 |
| Tidal force falls as the cube of the distance; the Sun 390 times farther | NOAA, "What Causes Tides?"; NASA "Tides" | Used in section 3 |
| The Moon's GM, distance, the Earth's radius, standard gravity | NASA Moon and Earth Fact Sheets | Used in the module; the GM is printed to three digits |
| The GOCE gradiometer, 50 cm arm, about 260 km, 17 March 2009 to 11 November 2013, geoid 1 to 2 cm at 100 km resolution | ESA, "GOCE's Payload" and "Facts and figures" | Linked ("GOCE's Payload") and used. **ESA's own pages differ on the altitude (250 km on one, 260 km on two)** |
| GRACE: twin satellites about 220 km apart, separation to within one micron | NASA JPL, "Gravity 101" | Linked and used. NASA's "blood cell" comparison is **not used** (a micron is smaller than a red blood cell) |
| Three star-tearing events | NASA SVS (TESS, ASASSN-19bt); ESO eso2018 (AT2019qiz); NASA Hubble and Chandra, May 2025 (AT2024tvd) | The Hubble page linked; the others used and named. **The papers behind ESO's and Hubble's releases were not read in full** (only the Yao 2025 abstract and the Holoien 2019 abstract) |
| The Roche limit; Saturn's rings; Io's tidal flexing | NASA, 26 September 2023 (rings); NASA, 12 December 2024 (Juno, Io) | Used; the rings' origin is marked debated |

**Removed after a check (do not put back).** ESO's artist's impression as "CC BY 4.0" (the page does not print it). The "ApJL 985, L48" reference for the 2025 paper (it came from a search result; the arXiv page says only "ApJL accepted"). NASA's "blood cell" comparison for one micron. GOCE's "21 October 2013, out of fuel" date (seen only in a summary).

**Corrected during the build.** The first draft gave the pulls as "3.43, 3.32 and 3.21 millionths"; they are 34.29, 33.16 and 32.09 millionths (the differences and the 3 percent were right). The diagram's title was hidden behind the Earth, a label was clipped and one label sat apart from its arrow; all fixed and re-checked in Chrome.

**Checked in a browser (2026-12-13).** The guide is absent before the tutor has explained; after the tutor's three questions it shows nine sections, one diagram, five links, no images; the diagram labels and numbers; no application console error (only a Chrome-extension message-channel message from the page reload).

**Decisions made on their defaults (owner, 2026-12-13, "use all defaults").** NASA's far-side wording; our own diagram and no copied image; the worked example with a module function; three star-tearing events; nine sections; the blood-cell comparison dropped; the star-tearing pages re-checked.

**Open.** No source states reuse terms (NASA, NOAA, ESA, ESO, Chandra usage pages were not read), so no image is shown. The sideways squeeze still has no plain official page (§29 rule 3(c), unchanged). Not checked: narrow widths, dark mode, a real learner. The wording is the owner's to approve line by line.

## Audit Update: opening hook (2026-12-20)

Approved by the owner on 2026-12-20 ("approved. update specs and commit"); code in `12bea1c` (`src/components/GravityHooks.tsx`). This chapter had no opening paragraph of facts, so one was added in the boxed style that Cosmology 1 and Relativity 1 to 11 use (amber left border, light amber background): title "A comet that came back in pieces", two short paragraphs of real figures, and a source line ("Where these facts come from: NASA's page on Comet Shoemaker-Levy 9. As of December 2026."). It gives no answer to the chapter's prediction (CLAUDE.md §12); note: NASA's "torn apart by tidal forces" is not used, because the chapter names the effect only after the run. The figures were checked against the live pages on 2026-12-20 through a summarising fetch tool, so quotations are extracts, not guaranteed verbatim. The title, both paragraphs and the source line are new wording, approved with the rest. Not checked: narrow widths, dark mode, other browsers.
