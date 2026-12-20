# Gravity and Curved Spacetime — Experiment 4: Curved Spacetime — Why Parallel Paths Don't Stay Parallel

**Status: built, complete-flow tested, and reviewed against this specification (`CLAUDE.md` §21 Steps 9–10, 2026-09-26).** Physics model, tests, interface, prediction, results panel, and AI tutor are built and wired into the guided journey (`src/physics/curvedSpacetimeExperiment.ts`, `src/physics/curvedSpacetimeExperiment.test.ts`, `src/components/CurvedSpacetimeExperiment.tsx`, `src/components/CurvedSpacetimeTutor.tsx`, `src/App.tsx`). The tutor follows the predict → observe → explain pattern used throughout the app. See "Implementation Notes" below for what the review found and fixed. The owner's line-by-line wording approval (`CLAUDE.md` §28.1) is complete (2026-09-26); two lines were revised during that review (see "Implementation Notes").
**Audit update, 2026-11-12 (built; see "Audit Update (2026-11-12)" at the end).** The page is rebuilt to the newer rules: four Parts, Part 1 fixed at curvature strength 0.5 with the strength control in Part 2, two white guess marks with arrows, Start over, a words box, links and a tutor that marks both guesses. Where the Audit Update and the older sections (Learner Controls, Prediction Activity, Experiment Behavior, Results Display, AI Tutor Behavior) differ, **the Audit Update wins**. The physics model is unchanged.


This specification was drafted per `CLAUDE.md` §23 Stage 3, following the proposal Claude Code made in conversation on 2026-09-26, in response to the milestone set after Experiment 3 (tidal effects) was completed. Experiment 3's own "Relationship to Later Experiments" section named this direction: an experiment that names and explains curved spacetime itself, building on its tidal-convergence result. All eight items in "Decisions Needing Human Review" below were confirmed by the owner (2026-09-26).

## Implementation Notes

The final review against this specification (§21 Step 10) found and fixed one gap:

1. **The curved scene did not visually show curvature.** This specification's Physical Situation section requires the curved scene be "viewed from an angle that shows its curvature (or an equivalent clear 3D-on-2D rendering)," but the original implementation rendered both the flat and curved scenes as identical plain boxes, distinguished only by the numeric separation readout — nothing in the visual itself showed a sphere or curvature. Fixed: `Scene` in `CurvedSpacetimeExperiment.tsx` now draws each traveler's full guide path as an SVG curve (straight and parallel for the flat surface; bending together toward a single labeled point, "the pole," for the curved surface), with the curved scene additionally framed inside an ellipse suggestive of a globe viewed at an angle. Verified in the browser: the flat surface's two dashed guide lines stay parallel and its dots stay level, while the curved surface's guide lines visibly curve inward and its dots converge and meet exactly at "the pole" by the end of the run.

No other gaps were found. The separation-vs-distance graph (added during the tutor step, since the tutor's observation question refers to it) was cross-checked against the Experiment Behavior section's requirement for "a live-updating graph plots separation vs. distance traveled" and matches.

The owner's line-by-line wording approval (§28.1) is complete (2026-09-26). Two lines were revised during that review, both in `CurvedSpacetimeExperiment.tsx`:

1. **"What happens"** was rewritten for clarity, from "Two travelers start a fixed small distance apart and both walk dead straight ahead — never turning — at the same speed. We try this on a flat surface, and on a curved surface (a sphere, like the Earth)." to "Picture two travelers standing side by side, a fixed small distance apart, both facing the same direction. Each one walks straight ahead — never turning, always at the same walking speed — and we watch how far apart they end up. We run this twice: once on a flat surface, and once on a curved surface (a sphere, like the Earth)."
2. **"Your job"** was reworded to lead with "distance apart," from "Watch both surfaces and compare whether the two travelers' distance apart changes on each one." to "Watch both surfaces and compare whether the distance apart between the two travelers changes on each one."

All other learner-facing text (the remaining introduction bullets, prediction prompts, results panel, and all four tutor steps including the five-point explanation and the analogy note) was approved as drafted, with no changes.

A later, project-wide request (2026-09-29): a "Why even ask this" paragraph was added to the introduction (`src/components/CurvedSpacetimeExperiment.tsx`), framing the experiment's geometric question — deliberately without describing how the two travelers actually behave on the sphere, to avoid spoiling the prediction. Approved by the owner as written (`CLAUDE.md` §28.1, 2026-09-29).

## Overview

Experiment 3 showed that two balls dropped side by side in a real planet's gravity drift together (a **tidal effect**), while two balls in an accelerating rocket cabin never do — because a rocket's push has no center to pull toward, but a planet's gravity does. That experiment stopped short of naming why: it held back the words "curvature" and "curved spacetime" deliberately.

This experiment picks that up. It uses a different, purely geometric situation — not gravity, not a falling ball — to give the learner direct, hands-on experience of the same underlying pattern: two paths that start out exactly parallel, moving as "straight" as each can, either stay parallel forever, or drift together, depending only on the shape of the surface they move on.

The situation: two travelers start at two nearby points on a surface, a fixed small distance apart, and both walk "straight ahead" (as straight as they can — never turning) at the same constant speed. On a **flat surface** (a plane), they stay exactly the same distance apart forever. On a **curved surface** (a sphere, like the Earth), walking "straight ahead" means following a great circle, and two great circles that start parallel are not actually parallel — they converge, and if extended far enough, cross.

The experiment then draws the connection explicitly: Experiment 3's converging balls are doing the same kind of thing as the two travelers on the sphere. Their paths are each "as straight as possible" given the physics involved (free-fall, in Experiment 3's case), and they still converge — not because anything is pulling them sideways, but because the space (in that case, spacetime) they are moving through is curved. This is what physicists mean by **curved spacetime**: gravity's tidal pulling-together is not evidence of an extra sideways force, but evidence that spacetime itself is shaped like the sphere in this experiment, not the flat plane.

This experiment uses ordinary, well-established spherical geometry as an explicit **analogy** for spacetime curvature, not a claim about the literal shape of spacetime. Actual spacetime curvature is four-dimensional and its precise geometry (general relativity's field equations) is out of scope; the specification says so plainly to the learner and the tutor, per `CLAUDE.md` §8 (do not invent physics) and the project's practice of flagging simplified/abstracted models explicitly.

---

## Learning Objective

After this experiment, the learner should understand:

1. Two paths that start out exactly parallel, and each stay "as straight as possible," can still converge or diverge — but only if the surface (or spacetime) they move through is curved. On a flat surface this never happens.
2. Experiment 3's tidal effect (two falling balls drifting together) is an example of exactly this: the balls' paths are each "as straight as possible" under gravity, and they converge — which is only possible because spacetime itself is curved near a planet, not flat.
3. This is what "curved spacetime" means: not a mysterious extra force, but a geometric fact about the space (or spacetime) two free-falling paths move through.
4. A uniformly accelerating rocket cabin (flat spacetime) can never reproduce this convergence, no matter how it accelerates — matching Experiment 3's finding, now explained geometrically rather than merely observed.
5. This experiment uses an ordinary curved surface (a sphere) purely as an analogy for spacetime curvature — real spacetime curvature is four-dimensional and more complex, and this experiment does not attempt to model it exactly.

---

## Physical Situation

Two scenes, shown one at a time or side by side (interface decision, see below):

- **Flat scene:** an infinite flat plane, viewed from above. Two travelers start at two points a fixed small distance apart, both facing the same direction, and both move forward at the same constant speed, never turning.
- **Curved scene:** the surface of a sphere, viewed from an angle that shows its curvature (or an equivalent clear 3D-on-2D rendering). Two travelers start at two nearby points on a reference circle (analogous to the equator), both facing "north" (perpendicular to the reference circle), and both move forward along a great circle at the same constant speed, never turning.

Both travelers, in both scenes, are moving "as straight as possible" given the surface they are on — this is the plain-language definition of a **geodesic**, introduced here for the first time.

---

## Physics Model

This is spatial (2D-surface) geometry, not spacetime physics — a deliberate simplification, stated explicitly to the learner (see Learning Objective #5).

- **Flat plane:** two parallel lines. Separation between the two travelers is constant for all traveled distance `d`, equal to the fixed `initialSeparation`.
- **Sphere:** two great circles beginning parallel at the reference circle, separated by a small initial angular separation `θ₀ = initialSeparation / R`, where `R` is the sphere's radius (the learner-facing **curvature strength** control, inversely — a smaller `R` means a more sharply curved sphere and faster convergence). Using standard spherical geometry, the angular separation between the two travelers after each has traveled arc-distance `d` (measured from the reference circle) is:

  `θ(d) = θ₀ · cos(d / R)`

  (This is the standard result for the separation of two geodesics that start parallel on a sphere of radius `R`, an application of the Jacobi equation / geodesic deviation for constant positive curvature `1/R²` — well-established differential geometry, not a new derivation.)

  Linear separation is `R · θ(d)`, which starts at `initialSeparation`, shrinks to zero when `d = πR/2` (the travelers meet at the "pole"), and would formally go negative (paths crossing) beyond that — the experiment should stop the run at or before that point.

- **Shared control:** `curvatureStrength`, an abstracted dimensionless learner control (like Experiment 2's `strength` and Experiment 3's `convergenceStrength`) standing in for `1/R` (a smaller sphere / larger `curvatureStrength` converges faster). Exact mapping to be finalized during implementation, following the precedent of the other abstracted controls.

---

## Initial Conditions

- `initialSeparation`: a fixed small value (not a learner control), consistent with Experiment 3's fixed 1-meter separation, for direct visual comparability.
- Both travelers start facing the same direction, at the same constant traveling speed.
- `curvatureStrength`: a learner control (see below); flat scene has no curvature and needs no control.

---

## Learner Controls

- A toggle or selector: **flat surface** / **curved surface**.
- On the curved surface only: a **curvature strength** slider or preset choices (mirroring Experiment 2/3's abstracted-control pattern).
- A **run** control, enabled only after both predictions (see below) are entered.

---

## Prediction Activity

Before running, for both scenes:

1. "Two travelers start the same fixed distance apart, both walking dead straight ahead, on a **flat surface**. After they've walked a long way, are they closer together, farther apart, or the same distance apart as when they started?"
2. "Now the same two travelers walk dead straight ahead, the same fixed starting distance apart, but on a **curved surface** (a sphere). After they've walked a long way, are they closer together, farther apart, or the same distance apart as when they started?"

The learner is not told the sphere answer will differ from the flat answer before predicting.

---

## Experiment Behavior

The learner selects a scene and (for the curved scene) a curvature strength, then runs it. The two travelers' paths animate progressively (their separation is what's measured — a top-down/exterior view rather than each traveler's own point of view, consistent with Experiment 3's external framing). A live-updating graph plots separation vs. distance traveled, matching Experiment 3's separation-graph pattern. Playback speed must not change the physical result (`CLAUDE.md` §11), consistent with every other experiment.

The learner should be able to run both scenes (flat and curved) and compare, similar to how Experiment 3 shows both cabins.

---

## Expected Observations

- Flat scene: the graph is a flat horizontal line at `initialSeparation` — never changes.
- Curved scene: the graph decreases monotonically from `initialSeparation`, faster for higher curvature strength, and would reach zero if the run continued far enough (the run should stop at or before that point, per the Physics Model section).

---

## Expected Learner Understanding

The learner should be able to state, in their own words:

- Parallel, dead-straight paths only ever stay parallel on a flat surface.
- On a curved surface, dead-straight (geodesic) paths that start parallel can still converge — not because anything pushes them sideways, but because the surface itself is curved.
- Experiment 3's converging balls are the same phenomenon: their free-fall paths are "as straight as possible" given gravity, and they converge because spacetime near a planet is curved, not flat — this is what "curved spacetime" means.
- A rocket's uniform acceleration cannot reproduce this because flat spacetime cannot produce path convergence, no matter how it accelerates.

---

## New Concepts Being Introduced

- **Curved spacetime** — named explicitly for the first time in this phase (Experiments 1–3 avoided the word by design).
- **Geodesic** — a path that is "as straight as possible" given the surface (or spacetime) it moves through; introduced here as plain language, without requiring the learner to understand curvature mathematically.

---

## Relationship to Previous Experiments

- Directly answers the question Experiment 3's specification raised in its own "Relationship to Later Experiments" section.
- Reuses Experiment 3's tidal-convergence result by direct reference (no recomputation) — the tutor should point back at Experiment 3's actual observed graphs rather than re-deriving the claim.
- Reuses the abstracted-control pattern (`strength`, `convergenceStrength`, now `curvatureStrength`) established in Experiments 2 and 3, for the same stated reason: real curvature effects are unobservably subtle at everyday scales, or in this case, the connection between 2D-surface geometry and 4D-spacetime geometry is illustrative rather than literal.
- Does not reuse Experiment 1's rocket/cabin visual scene — this experiment's situation (travelers on a surface) is deliberately a different, more abstract register, since the point being taught is about geometry itself, not about a specific physical setup.

## Relationship to Later Experiments

None approved. This experiment's analogy (curved surfaces, geodesics) could motivate a later experiment that returns to an explicit relativistic setting — for example, showing how a massive body's presence is what makes nearby spacetime curved (linking back to Experiment 2's gravitational time dilation and Experiment 3's tidal effect as two more consequences of the same curvature) — but that is not proposed or approved here.

---

## Required Physics Tests

1. Flat-plane separation is exactly `initialSeparation` for every traveled distance `d`.
2. Sphere separation strictly decreases as `d` increases, for every `curvatureStrength > 0`, up to the point the paths meet.
3. Sphere separation, for a fixed `d`, strictly decreases as `curvatureStrength` increases (a smaller effective radius converges faster).
4. Sphere separation matches the closed-form `R · θ₀ · cos(d/R)` (or the implementation's exact mapping from `curvatureStrength` to `R`) to floating-point precision.
5. `curvatureStrength <= 0` is rejected or defined as an explicit edge case (matching Experiment 3's precedent for its own abstracted control).
6. The run stops at or before the travelers meet (`d = πR/2`), not after — behavior beyond that point is undefined and must not be computed or displayed.
7. Deterministic across repeated calls; independent of any UI or animation state.

---

## AI Tutor Behavior

Follows the predict → observe → explain pattern of every prior experiment:

- **Before the run:** helps the learner form both predictions (flat and curved); does not reveal the answer.
- **During the run:** silent.
- **After the run:**
  1. Observation: "Look at both graphs. On which surface did the distance between the travelers change?"
  2. Prediction comparison: the learner's predicted outcomes beside the actual ones, for both surfaces.
  3. Conceptual question: "Neither traveler ever turned — both walked as straight as they possibly could. What does it mean that they still ended up closer together?"
  4. Explanation:
     - On a flat surface, dead-straight paths that start parallel always stay parallel — this matches everyday intuition.
     - On a curved surface, dead-straight (geodesic) paths that start parallel can still converge, purely because the surface itself is curved — nothing pushed them sideways.
     - Recall Experiment 3: two falling balls, each moving as straight as gravity allows, also converged — for the same reason: the spacetime they move through is curved, not flat.
     - This is what physicists mean by **curved spacetime**: gravity's pulling-together isn't a sideways force bending the balls' paths — it's evidence that the space (spacetime) itself is shaped like the sphere in this experiment, not the flat plane.
     - A rocket's uniform acceleration, however hard it pushes, moves through flat spacetime, and flat spacetime can never make dead-straight paths converge — which is exactly why Experiment 3's rocket balls never drifted together.
  - The tutor should explicitly flag that the sphere is an analogy, not a literal claim about spacetime's shape — real spacetime curvature is four-dimensional and this experiment does not attempt to model it exactly.

---

## Decisions Needing Human Review

1. **Direction** — using ordinary spherical geometry (geodesic convergence) as the analogy for spacetime curvature, rather than some other approach. **Confirmed by the owner (2026-09-26).**
2. **Title** — "Curved Spacetime: Why Parallel Paths Don't Stay Parallel" (working title). **Confirmed as-is by the owner (2026-09-26).**
3. **Visual situation** — "two travelers on a surface" (abstract, geometric) rather than reusing the rocket-cabin visual language of Experiments 1–3. **Confirmed by the owner (2026-09-26).**
4. **Physics model** — the closed-form `R · θ₀ · cos(d/R)` sphere-geodesic-separation formula, with a single abstracted `curvatureStrength` control standing in for `1/R`. **Confirmed by the owner (2026-09-26)** — the exact closed form, not a first-order approximation.
5. **Run stopping point** — stopping the animation at or before the travelers meet (`d = πR/2`), rather than continuing further (which would require defining crossed-path behavior, out of scope). **Confirmed by the owner (2026-09-26).**
6. **Sequencing** — proposed as Experiment 4 of "Gravity and Curved Spacetime," immediately following Experiment 3 (tidal effects). **Confirmed by the owner (2026-09-26).**
7. **Scope of "spacetime" vs. "space"** — this experiment's analogy uses ordinary 2D spatial curvature (a sphere), while real spacetime curvature involves time as well as space. **Confirmed by the owner (2026-09-26)** — the one explicit caveat in the tutor explanation is sufficient.
8. **New terms** — introducing "geodesic" as a named term (defined in plain language) versus only using descriptive phrasing ("as straight as possible") without ever naming it. **Confirmed by the owner (2026-09-26)** — introduce "geodesic" as a named term.

---

## Success Criteria

1. The physics model uses real, verifiable spherical geometry for the curved scene and simple constant-separation geometry for the flat scene — no invented physics.
2. The learner predicts before running, for both scenes.
3. The results make visible, numerically and visually, that separation is constant on the flat surface and shrinks on the curved surface.
4. The learner can state, in their own words, that curved spacetime means free-falling ("as straight as possible") paths that start parallel can converge, and that this is why Experiment 3's balls drifted together.
5. The tutor explicitly names the sphere as an analogy, not a literal model of spacetime's shape.
6. No general-relativistic field equations, tensors, or exact 4D curvature mathematics — this experiment only builds geometric intuition for what "curved" means.

---

## Audit Update (2026-11-12)

Built to `docs/audit/gravity-and-curved-spacetime/04-draft-wording.md` ("all defaults" from the owner on 2026-11-12 to the eleven questions of `04-gap-report.md`, and "all approved" to the draft's eleven questions). The physics model and its approved numbers do not change. After the owner's review of the built page, three changes were made at the owner's request (see "After the owner's review").

**What changed.**
- **Layout.** Introduction, "Want to know more?", a collapsed "Words and formulas" box; then Part 1 "Predict, then watch" (amber), Part 2 "Now try it yourself" (pink), Part 3 "The results" (teal) and Part 4 "The tutor" (blue), each with a "What we are about to do" lead. Parts 2 to 4 appear after Part 1's run has finished.
- **Part 1** is fixed at curvature strength 0.5 (a sphere of radius 20 m, the pole 31.4 m away). The strength control (0.2, 0.5, 0.8, Other 0.01 to 0.99) moved to Part 2, which opens on 0.8. There is no flat/curved selector: both surfaces are always shown.
- **Surfaces.** Each is labelled ("left traveler", "right traveler", "start", "the pole", "sphere (outline)") and a note says they are simple sketches, not to scale. The sphere sketch is described as "drawn as they would look from outside" (the owner approved the draft wording; I could not confirm the intended view from the code). The sketch is the same size for every strength, so each sphere shows "The pole is X m from the start (radius R m)".
- **Graph.** A legend (curved surface: solid indigo; flat surface: dashed amber), axis titles ("Separation between the travelers (m)", "Distance each traveler has walked (m)"), end labels, and a vertical axis from 0 to 1.2 m with a dotted line at the 1 m start (a change of scale only).
- **The guess marks.** After both lines are drawn, a white ring at the end of each line, each joined to its own white "YOUR GUESS, flat surface (or curved surface) (a marker only): ..." box, with a short direction arrow (down for "closer together", a flat bar for "the same distance", up for "farther apart"). The ring is in the same place for any guess and the arrow has no length of its own; the caption says so.
- **Drawing A (Part 2).** The graph on a fixed 0 to 80 m distance scale (the pole is 78.5 m away at strength 0.2), growing in steps of 20 m for a smaller "Other" strength: the learner's curved line pink, the flat line light pink and dashed, Part 1's curved line thin grey; "Runs so far"; its own caption and "Where the real picture comes from" line. Before this change the strength control altered only two numbers and left both pictures identical (both axes were stretched to each run's own length).
- **Captions** for the Part 1 graph and Drawing A each have the formulas, a worked moment (0.878 m after 10 m and 0.707 m halfway at strength 0.5, with a globe-and-longitude picture; 0.980, 0.878 and 0.697 m after 10 m at strengths 0.2, 0.5 and 0.8), "what to look for" items in three parts (Look at, What it means, Why it matters) and a "Where the real picture comes from" line (measured: nothing; calculated here; imagined for the question).
- **Results (Part 3)** show the strength and radius, the distance walked (to the pole), and both final separations (1.000 m and 0.000 m, "the two travelers have met at the pole") with a "your guess" tag on each. Removed: the "You predicted / What actually happened" pairs. No check-up table and no setting-following table (the flat row compares a number with itself and the curved row with its own formula).
- **Start over** is always visible, greyed out until there is a guess or a run and while the travelers walk. It replaces "Walk Again", clears both guesses, and the page says the guesses are locked once the run starts.
- **Introduction.** The question is reworded ("Does the distance between them change?") and the "walking as straight as you possibly can" hint and "that convergence" are gone. New paragraphs: how the page is laid out, what "curvature strength" means, and "Your guesses and the real pictures"; plus a "Some new words" line and an added assumption (both travelers start side by side, 1 m apart, at the same steady speed).
- **Tutor.** The observe step points to the graph and the white marks; the compare step no longer states the outcomes; the explanation opens with "Your guesses, marked." for both surfaces, adds the worked 1 × cos(10 ÷ 20) = 0.878 m and the globe picture to point 2, says "Experiment 3 (tidal effects)", and ends with a line pointing to Part 2. The conceptual question is unchanged and, as approved, states that the travelers "ended up closer together" (after the learner has seen the graph and written two answers).

**After the owner's review (2026-11-12).**
- **"Curvature strength" paragraph rewritten.** The first version ("a strength of 0.5 means a sphere with a radius of 20 metres (the radius is 10 metres divided by the strength); ...") was confusing. It now opens with a basketball and the Earth, says a bigger number means a smaller, more sharply curved sphere, lists the three radii (50, 20 and 12.5 m), and compares with the Earth: radius about 6,371,000 m, more than 300,000 times Part 1's 20 m, and "on this page's scale" a curvature strength of about 0.0000016, far below the smallest value that can be chosen (0.01). The 10 ÷ strength rule is not in the introduction; it is in the words box, labelled "only a size picked so that you can watch a sphere this small, not a real value". The 10 m is `REFERENCE_RADIUS_METERS`, an implementation choice of the original build (this specification left the "exact mapping" to implementation).
- **Links from the start.** The owner asked for resource links in the introduction as well. Two neutral pages were added (below).

**Physics module (new, with tests; `curvedSpacetimeExperiment.ts`).** `actualOutcomeFor` and `PredictionChoice` (moved in from the component), `finalSeparationMeters` (moved out of the tutor), `guessMarkerFor`, `markGuess`, `SEPARATION_AXIS_TOP_METERS` (1.2), `FIXED_DISTANCE_AXIS_METERS` and `distanceAxisEndMeters`, `workedNumbers` (including the Earth comparison), `EARTH_RADIUS_METERS` and `SMALLEST_CHOOSABLE_STRENGTH`: 7 new tests (21 in the file). The page also has 14 render tests (`CurvedSpacetimeExperiment.test.tsx`). The full suite is 2,835 tests. Nothing else imports this component or module (checked), but `TidalEffectExperiment.tsx` now exports several of its helpers (blocks, caption box, legend, guess arrow) for this page; their behaviour is unchanged.

**Links (read 2026-11-12 through helpers' summaries, which could quote only short passages, not line by line; spot-check them in a browser).** Linked from the start (neutral; neither says anything about paths coming together or about curved spacetime): NASA Science, "Facts About Earth" (page last updated 5 December 2025; it gives an equatorial diameter of 12,756 km, a radius of about 6,378 km, and no mean radius, so the introduction's 6,371 km is a standard value within about 0.1%) and USGS, "Great Circle" (an image page dated about 2021, with one sentence of text). Held back until after the tutor's explanation (it names geodesics and curved spacetime): ESA, "Measuring spacetime curvature" (7 September 2015).

| Idea | Source | Status |
|---|---|---|
| The Earth's size | NASA Science, "Facts About Earth" | Linked from the start. The page gives a diameter, not the mean radius used here |
| Shortest path on a sphere is a great circle | USGS, "Great Circle" (image page, one sentence) | Linked from the start |
| Geodesics; curved spacetime | ESA, "Measuring spacetime curvature" | Linked after the tutor |
| Straight paths on a sphere that start side by side meet at a pole (the experiment's result) | **No plain official page found** | Open (§29 rule 3(c)): a NASA eclipse page on great circles redirected (HTTP 302) to a general page and could not be read; searched 2026-11-12 on nasa.gov, esa.int, noaa.gov and usgs.gov |
| Other candidates | NOAA, "What is Geodesy?" (read, neutral, not about shortest paths, and "geodesy" could be mistaken for "geodesic"); NASA Space Place, "What Is Gravity?" (calls gravity a force, no geodesic, spacetime, straight or parallel); NASA Goddard "Ask an Astrophysicist: Relativity" (calls free fall "the shortest path in curved spacetime", garbled statements) | Not linked |

**Open.**
- No plain official page for the experiment's own result (above).
- Tutor points 3 and 5 ("for the same reason: the spacetime they move through is curved"; "a rocket's uniform acceleration moves through flat spacetime ...") come from the approved specification and have no linked source.
- The sphere sketch's description ("drawn as they would look from outside") was drafted from the code, not confirmed against the intended view.
- The 10 m reference radius and the three presets (0.2, 0.5, 0.8) are choices of the original build, with no physical meaning.
- Not checked: narrow widths, dark mode, other browsers, the introduction's words box, the Part 1 captions and Part 3 by eye, a strength other than 0.5 and 0.8, a real learner.

## Audit Update: added detail (2026-11-26)

Built at the owner's request ("start the audit for exp 4"), to `docs/audit/gravity-and-curved-spacetime/04-enrichment-draft-wording.md`. The owner answered "all defaults" to its six decisions and approved the built page the same day. Committed `a9090dd` (code). The prediction, the graph, the guess marks, Parts 2 and 3 and every existing physics number do not change.

**What changed.**
- **Introduction.** A new "What Experiment 3 showed" recap; a sharper "The question" and "Why even ask this" (the falling balls were not steered, a traveler who never turns is doing the same, so can the shape of the ground change the distance?); and a labelled setup drawing (flat surface and sphere, the teal and red travelers, "1 m apart", "each walks straight ahead") with a full caption in the four-part form. The drawing shows only the starting line, with no path and no pole, so it does not show the answer (§12).
- **Tutor.** A new point 6, "A real test of curved spacetime: Gravity Probe B": launched 20 April 2004; four gyroscopes; a polar orbit about 642 km up; Stanford's description of the effect, "the amount by which the Earth warps the local spacetime in which it resides" (quoted, with no explanation of the mechanism added); a predicted turn of 6,606.1 milliarcseconds a year (0.0018 degrees, 6,606.1 ÷ 3,600,000 = 0.001835); a measured 6,601.8 ± 18.3 between 28 August 2004 and 14 August 2005; a difference of 4.3, smaller than the 18.3; and 18.3 is about 0.28 percent of 6,601.8, **calculated here, because the paper states no percent** (the text says so). Under it a labelled drawing made for the page (the Earth, the dashed polar orbit, the satellite, a cyan arrow for the gyroscope direction at the start, an amber arrow a year later, a distant star), with the turn drawn about 14,000 times too big and labelled so, and a caption in the four-part form with a "Where the real picture comes from" line. **Cyan and amber, not white**, because white is the learner's guess (§14). Frame-dragging is left out.
- **Links after the tutor.** Four added ahead of the ESA link: Stanford's mission overview, Stanford's final-results page, the paper (Everitt and 26 others, *Physical Review Letters* 106, 221101, 2011, free on arXiv:1105.3456) and NASA's short mission page. The lead-in says they name geodesics, curved spacetime and a real test of it, so they are held back until the explanation; the introduction's "Want to know more?" paragraph now says the one measured result appears after the tutor and its paper is listed there.
- **Words box.** Four entries: gyroscope, milliarcsecond (with the worked 6,606.1 ÷ 3,600,000 = 0.001835 degrees), orbit, Gravity Probe B. The "Some new words" line names them.
- **Pictures.** The flat and sphere surface pictures now have the dark picture background, with lighter outline and labels.

**Physics module (new, tested; `curvedSpacetimeExperiment.ts`).** `gravityProbeBNumbers()` and `MILLIARCSECONDS_PER_DEGREE`: the source numbers, the difference (4.3), the uncertainty as a percent (0.28), the prediction in degrees, the orbit as a share of the Earth's radius (642 ÷ 6,371 = 0.10) and the drawing's angle (25 degrees, about 14,000 times the real turn): 6 new tests (27 in the file). The page has 5 new render tests (`CurvedSpacetimeExperiment.test.tsx`, which pass with the existing ones). New file `CurvedSpacetimePictures.tsx` holds the three new pictures and captions. The full suite (156 files, 4,717 tests) and the build pass.

| Idea | Source | Status |
|---|---|---|
| Launch 20 April 2004; four gyroscopes; polar orbit; "geodetic and frame-dragging effects" | NASA Science, "Gravity Probe B" (updated 23 October 2026) | Linked after the tutor; read through a helper 2026-11-26. A short page with no measured values |
| Orbit 642 km; predicted 6,606 milliarcseconds (0.0018 degrees); "warps" wording | Stanford, mission overview (no date shown) | Linked after the tutor; read through a helper |
| Measured -6,601.8 ± 18.3 and predicted -6,606.1 (geodetic); data 28 August 2004 to 14 August 2005 | Stanford results page (4 May 2011); Everitt et al., arXiv:1105.3456 (17 May 2011), PRL 106, 221101 | Linked after the tutor; the arXiv abstract read through a helper. **The paper states no percent; 0.28 is calculated here.** The journal page (APS) returned 403 and was not read |
| A photograph or picture of the satellite | NASA's mission-page image: a computer-rendered artist's concept, 640×480, **no credit line or reuse terms stated** | **Not used.** Own drawing only. Stanford's gallery (about 95 images) has no credit lines |
| Why a gyroscope's direction turns (an arrow carried along a straight path on a sphere) | **No source found** | Not stated on the page (the owner chose to quote Stanford only) |
| Straight paths on a sphere that start side by side meet at a pole | **No plain official page found** | Open from the first audit (§29 rule 3(c)); no NOAA, NASA or USGS page read says it |
| The ESA link and NASA "Facts About Earth" | | Both load (HTTP 200) on 2026-11-26. The USGS "Great Circle" page returned 403 to a command-line request; not confirmed in a browser |

**Decided (owner, 2026-11-26).** "A metre is a little more than a big stride" kept; Stanford quoted only; frame-dragging left out; "smaller than the give-or-take" kept; no photograph; the NASA stub page in the links.

**Checked in a browser (2026-11-26).** The setup drawing and caption (the "1 m apart" label that sat on the sphere's outline was fixed), the dark surface pictures, tutor point 6 with its drawing and caption (the "satellite" label that crossed the orbit ring was moved), and all five links' addresses and new-tab behaviour.

**Open.** Not checked: narrow widths, dark mode, the Part 2 pictures by eye, the APS journal page, whether the USGS link opens in a browser, a real learner. No plain official page for the experiment's own result, and tutor points 3 and 5 still have no linked source.

---

## Audit Update: field guide (2026-12-13)

Built as the **second experiment of Step 10 of the clean-up plan** (field guides for the 43 chapters that lack one; one experiment at a time; Gravity 3 was the pilot), at the owner's "use all defaults and build the guide". Draft and source table: `docs/audit/gravity-and-curved-spacetime/04-fieldguide-draft-wording.md`. Committed `069b35a` (code). The wording was built on the owner's defaults and is **not yet approved line by line** (§28.1). The introduction, Parts 1 to 3, the Words and formulas box, the tutor's six points (including point 6, Gravity Probe B's geodetic result) and every earlier number do not change.

**What changed.** A "curved spacetime field guide" (`CurvedSpacetimeFieldGuide.tsx`) appears after the tutor's explanation, below "More to read, now that you have the explanation". It is not shown earlier, so it gives nothing away before the guesses (§12). Nine sections:
1. Myth, fact or still a mystery? (five claims with verdicts: gravity as a force, the rubber sheet as "only an analogy", "only space is curved", astronauts and gravity, "tested everywhere").
2. Straight paths on a curved surface: great circles (USGS, NASA), then a worked example with **our own labelled diagram**: two **imagined** cities at 45 degrees north, 90 degrees of longitude apart, seen from above the North Pole; the amber path along the circle of latitude, 7,076 km, and the teal great circle, 6,672 km (405 km or 5.7 percent shorter, climbing to 54.7 degrees north). The diagram has a "How to read this diagram" caption, a worked moment, three look-at / what-it-means / why-it-matters items and a "Where the real picture comes from" line.
3. Free fall is a straight path too (ESA's "geodesics"; NASA: the apple, the astronaut and the station "all falling together", 17,500 miles an hour, gravity 88.8 percent of its surface strength about 250 miles up).
4. A star that follows a curved path: S2 around the black hole at the galaxy's centre (ESO, 16 April 2020: 26,000 light-years, a 16-year orbit, less than 20 billion km at closest, almost 3 percent of light speed, an orbit "shaped like a rosette"); the GRAVITY team's 2020 result (12 arcminutes an orbit, f_SP 1.10 ± 0.19) and 2024 result (about 10 sigma); a plain definition of "sigma" and an everyday comparison, both marked as this page's own.
5. A second Gravity Probe B result: frame dragging, -37.2 ± 7.2 against -39.2 predicted (about 19 percent uncertain, against 0.3 percent for the geodetic result), with no mechanism explained.
6. Where the theory is least tested (NASA, 16 September 2025). 7. A timeline. 8. How sure are we? 9. Where the sources differ, and what this guide does not tell you.
Then "Going further" (five links) and a source note.

**Physics module (new, tested).** In `curvedSpacetimeExperiment.ts`: `greatCircleExample()` (the two paths' lengths and points, the saving, the highest latitude; spherical geometry on the Earth's mean radius, 6,371 km), `gravityProbeBFrameDragging()` and `CURVED_SPACETIME_GUIDE_FACTS` (the numbers the guide quotes, as the sources print them). 10 new tests in `curvedSpacetimeExperiment.test.ts` (hand-worked 7,076.4 and 6,671.7 km; the great circle is shorter and peaks at 54.74 degrees; its ends are the two cities; its middle is nearer the pole; on the equator nothing is saved; the saving grows with latitude; a quarter of 40,000 km; frame dragging about 19 percent against about 0.3 percent; 17,500 miles an hour is about 28,000 km an hour; 120 Earth-Sun distances is under 20 billion km; S2's numbers and the 2024 detection being stronger). 7 new render tests in `CurvedSpacetimeExperiment.test.tsx`. The full suite passes (232 files, 6,671 tests) and `npm run build` passes.

| Idea | Source (read 12 and 13 December 2026 through a summarising fetch tool, then each quoted fragment re-checked against the live page) | Status |
|---|---|---|
| The shortest path on a sphere is a great circle; lines of longitude are great circles; a great circle is as long as the equator, 40,000 km | USGS, "Great Circle" (credit "Earthquake Hazards Program", "Public Domain"); NASA Goddard, archived "As the Crow Flies on a Spherical Planet" | Used; not linked. USGS's page returned 403 to a command-line request in an earlier check |
| Free fall; 17,500 miles an hour; gravity 88.8 percent at 250 miles | NASA, "What is Microgravity?" (updated 25 July 2023) | Linked and used |
| Gravity as "a property of spacetime geometry", "straightest possible lines", a two-dimensional analogy | Einstein Online (Max Planck Institute), "Elementary Tour part 1" | Linked and used. Reuse terms not read (the page links a copyright policy) |
| Geodesics, "the equivalent of straight lines in curved geometry"; spacetime "curved by the presence of massive bodies" | ESA, "100 Years of General Relativity" | Used; not linked. **Page dated "Last Update: 1 September 2019", with a notice that the site is under review** |
| The rubber sheet "should not be taken too literally", a two-dimensional view, "tension" not pertinent | NASA Cosmicopia, "Properties of the Universe" (archived; written March 2003, last changed 19 March 2010) | Linked and used. The only official page found that states a limit of it |
| Geodetic -6,601.8 ± 18.3 against -6,606.1; frame dragging -37.2 ± 7.2 against -39.2 (milliarcseconds a year) | Stanford, "Gravity Probe B Final Results" (4 May 2011); Everitt and others, PRL 106, 221101, arXiv:1105.3456 | Used. **Stanford's abstract prints "37:2" once (a typing slip); its table and the paper give 37.2.** It calls the uncertainties "statistical" |
| S2's rosette orbit; 16-year orbit; under 20 billion km; almost 3 percent of light speed; 26,000 light-years | ESO, release eso2006 (16 April 2020) | Linked and used. Credit "ESO/L. Calçada" (artist's impression), not copied; ESO's usage page not read |
| 12 arcminutes per orbit, f_SP = 1.10 ± 0.19; the 2024 strengthening to "approximately 10 σ" | GRAVITY collaboration, arXiv:2004.07187 (15 April 2020) and arXiv:2409.12261 (18 September 2024; A&A 692, A242) | Used; abstracts read. **The 2020 abstract states no sigma (the fetch tool's "about 1.1 sigma" was wrong, and is not used)** |
| Most tests in weak gravity; the best tests near event horizons; the theory expected to be incomplete | NASA, "General Relativity and the Nature of Spacetime" (updated 16 September 2025) | Linked and used |

**Gaps, per §29 rule 3(c) ("no plain official page found", searched 13 December 2026).** An airline route as a great-circle example (a New York to Tokyo claim appeared only in a search summary that could not be tied to a page, so the guide uses two imagined cities and says so). Mercury's orbit (no plain NASA, ESA or MESSENGER page prints the 43 arcseconds per century; left out). Official plain pages that say general relativity "has passed every test" or report tests with gravitational waves (a March 2026 LIGO-Virgo-KAGRA paper, arXiv:2603.19019, was seen only as a title; not used). The rubber sheet's other two limits (it needs gravity to pull the ball down; it shows only space): not stated as sourced facts. A page that says time itself is curved (the guide says "spacetime", as ESA and Einstein Online do).

**Removed after a check (do not put back).** The 2020 S2 result as "about 1.1 sigma" (the paper's parameter and its error were mistaken for a significance). Claims that rested only on pages that were not re-checked: NASA Imagine's rubber-sheet comparison, ESA's 2004 "warps space" page and a GRACE-FO page's physicist quote.

**Corrected during the build.** The diagram's first layout had the Earth circle running into its legend, the latitude labels colliding and the city and path labels overlapping; it was laid out again and re-checked. A garbled sentence in the worked moment (the 60-degree angle) and a look-at item that implied the amber path "does not turn" were rewritten. "S2 is a strong-gravity test, but not the strongest" became "a test near a black hole, but a distant one", the closest approach's wording following ESO's.

**Checked in a browser (2026-12-13).** The guide is absent before the tutor has explained; after the tutor's three questions it shows nine sections, one diagram, five links and no images; the diagram labels and numbers; no application console error (only a Chrome-extension message-channel message).

**Decisions made on their defaults (owner, 2026-12-13, "use all defaults").** Our own diagram and no copied image; two imagined cities; Mercury left out; a tested module function; frame dragging as numbers only, with no mechanism; "sigma" kept with a plain definition marked as this page's own; the S2 closed-orbit comparison kept, marked as this page's own; nine sections.

**Open.** No source states reuse terms (Einstein Online's copyright policy and ESO's usage page were not read), so no image is shown. The sideways-squeeze-type gap of Gravity 3 does not apply here, but the experiment's own result (straight paths on a sphere that start side by side meet at a pole) still has no plain official page (unchanged), and tutor points 3 and 5 still have no linked source. Not checked: narrow widths, dark mode, a real learner. The wording is the owner's to approve line by line.


## Audit Update: opening hook (2026-12-20)

Approved by the owner on 2026-12-20 ("approved. update specs and commit"); code in `5c4234c` (`src/components/GravityHooks.tsx`). This chapter had no opening paragraph of facts, so one was added in the boxed style that Cosmology 1 and Relativity 1 to 11 use (amber left border, light amber background): title "Spheres smoother than anything", two short paragraphs of real figures, and a source line ("Where these facts come from: the Stanford Gravity Probe B mission page. As of December 2026."). It gives no answer to the chapter's prediction (CLAUDE.md §12); note: the weakest hook: no better safe official fact was found (Eddington belongs to chapter 8; airline routes give away the answer). The figures were checked against the live pages on 2026-12-20 through a summarising fetch tool, so quotations are extracts, not guaranteed verbatim. The title, both paragraphs and the source line are new wording, approved with the rest. Not checked: narrow widths, dark mode, other browsers.
