# Gravity and Curved Spacetime — Experiment 1: The Equivalence Principle

**Status: APPROVED by the project owner.** This is the first experiment of Phase 2, "Gravity and Curved Spacetime." Numbering restarts within each phase, so this is Experiment 1 of this phase — not a continuation of Phase 1's Experiments 1–11 (see `docs/experiments/` for those, and `docs/experiments/gravity-and-curved-spacetime/` for this phase).

**Implementation: built, complete-flow tested, and reviewed against this specification (`CLAUDE.md` §21 Steps 9–10).** Physics model, tests, interface, prediction, results panel, and AI tutor are built and wired into the guided journey (`src/physics/equivalencePrincipleExperiment.ts`, `src/physics/equivalencePrincipleExperiment.test.ts`, `src/components/EquivalencePrincipleExperiment.tsx`, `src/components/EquivalencePrincipleTutor.tsx`, `src/App.tsx`). The tutor follows the predict → observe → explain pattern used throughout the app. See "Implementation Notes" below for what the review found and fixed. The owner's line-by-line wording approval (`CLAUDE.md` §28.1) and all six "Decisions Needing Human Review" items further down are now complete (2026-09-25).

**Audit update, 2026-11-11 (built; see "Audit Update (2026-11-11)" at the end).** The page is rebuilt to the newer rules: four Parts, Part 1 fixed at 1g with the acceleration choice in Part 2, a white ring marker, Start over, a words box, links and a tutor that marks the guess. Where the Audit Update and the older sections (Learner Controls, Prediction Activity, Display, Results Display, AI Tutor Behavior) differ, **the Audit Update wins**. The physics model is unchanged.

## Implementation Notes

The final review against this specification (§21 Step 10) found and fixed three gaps:

1. **The cabins were labeled with which scene they were** (e.g. "On the ground (gravity)" under Cabin A), contradicting this specification's Prediction Activity section ("unlabeled interiors — just 'Cabin A' and 'Cabin B'"). Fixed: the cabins now show only their letter; which is which is explained once, in the introduction, not repeated as a running caption.
2. **The required height-vs-time graph was missing entirely.** This specification's Display and Results Display sections both call for "a shared graph of ball-height-above-floor vs. time with both scenes' curves overlaid," but the original implementation only showed the two cabin animations and final numbers. Fixed: added an SVG line chart (in the Results panel) plotting both cabins' curves — drawn as a solid line and a dashed line on top of it, so the learner can see directly that they coincide exactly, not just read a sentence saying so.
3. **The page's own heading repeated the group heading** already shown above it by `App.tsx` ("Gravity and Curved Spacetime — Experiment 1: ..." directly under a "Gravity and Curved Spacetime" heading). Fixed: shortened to "Experiment 1 — The Equivalence Principle," matching how other experiments' headings don't repeat their group name.

One naming note, not a behavior gap: this specification's Physics Model section illustrates the result type as `EquivalencePrincipleResult` with the curve "included" in it. The actual implementation names it `EquivalencePrincipleExperimentResult` and computes the curve on demand via a separate `ballHeightAboveFloorAt(experiment, elapsedSeconds)` function, rather than storing a samples array — the same pattern already established by Experiment 3's `movingClockStateAt`. This is a deliberate, precedent-following choice, not a gap; the code block below reflects it.

After that review, the owner asked for four further fixes, made in the same pass: the page's content container was narrower than every other experiment's (700px vs. the established 900px) — widened to match; the sidebar numbered this chapter "12" (continuing the global count) instead of "1" (its own position within "Gravity and Curved Spacetime") — `src/App.tsx` now numbers each group from its own start; opening one sidebar group's chapter list also force-opened every other group, because `src/App.tsx` tracked a single shared open/closed flag — it now tracks one per group; and the tutor's first explanation point was thin — expanded with a concrete number from the learner's own run (the tutor now takes the run `result` as a prop) and a plain-language analogy (a recipe that never mentions which kitchen it's cooked in).

A further owner request: the height-vs-time graph appeared only after the run finished, fully drawn, giving no sense of motion even though the cabin balls were (confirmed by direct DOM sampling) already animating smoothly. Fixed: the graph now draws progressively, in step with the falling ball, with a moving marker at the current point, and moved from the Results panel to the live display area (visible from the moment the ball is dropped, not just after landing) — closer to this specification's original Display section wording than the "Results panel only" choice made during the earlier review.

A later, project-wide request (2026-09-29, following the addition of similar material to the Gravitational Waves experiment's introduction): a "daily-life picture" paragraph (the car-acceleration/seat-push analogy above) was added to this introduction, deepening the everyday intuition behind the equivalence principle before the cabins are shown. Approved by the owner as written (`CLAUDE.md` §28.1, 2026-09-29).

## Overview

Phase 1, "Relativity of Time and Motion" (Experiments 1–11), built up special relativity — proper time, reference frames, time dilation, the invariant speed of light, length contraction, relativity of simultaneity, spacetime diagrams, and the Lorentz transformation — entirely without gravity or acceleration.

This experiment opens Phase 2 with Einstein's own starting point for general relativity: the **equivalence principle**. A person sealed inside a windowless cabin drops a ball. In one scene, the cabin sits on Earth's surface, and real gravity pulls the ball down. In the other, the cabin is in deep space, far from any planet, being pushed by a rocket engine so that it accelerates at the same rate. Watching only the ball, the person inside cannot tell which situation they're in — the two scenes produce identical local motion.

This experiment deliberately uses only plain Newtonian kinematics — no relativity, no light, no curved spacetime. Its job is to let the learner discover, first-hand, that gravity and acceleration are locally indistinguishable, which motivates (but does not yet explain) later experiments connecting gravity to the geometry of spacetime.

---

## Learning Objective

After this experiment, the learner should understand:

1. A ball dropped in a cabin at rest on the ground, and a ball dropped in a cabin accelerating through empty space at the same rate, move relative to their cabin's floor in exactly the same way.
2. This means that, using only a local experiment (one confined inside a sealed box, with no window to the outside), there is no way to tell whether you are sitting still in a gravitational field or accelerating through space with no gravity at all.
3. This is called the equivalence principle, and it is the idea that started Einstein toward general relativity: if gravity and acceleration are locally indistinguishable, gravity might not be a force in the usual sense at all.
4. This experiment does not yet explain what gravity actually is — it only establishes the puzzle that later experiments will address.

---

## Physical Situation

Two sealed, windowless cabins, each containing a person who releases a ball from rest at height `y0` above the cabin floor, at simulated time `t = 0`.

**Scene A — Gravity:** the cabin sits at rest on the surface of a planet with gravitational acceleration `g`. The ball is pulled toward the floor by gravity.

**Scene B — Acceleration:** the cabin is in deep space, far from any mass, with no gravity acting on it. A rocket engine accelerates the cabin (and its floor) "upward," toward the ball, at the same rate `a = g`. The ball itself feels no force and does not accelerate in the inertial frame outside the cabin; the floor accelerates up to meet it.

In both scenes, the learner watches the ball's height **above the cabin floor** — that is, its position relative to the cabin, which is what the person inside would actually observe.

### Simplifying assumptions (must be stated to the learner, in plain language)

- Both scenes are idealized: no air resistance, no friction, a single point-like ball.
- Scene A's gravity is uniform (does not change with height) — a valid approximation for a small cabin near a planet's surface, not full general relativity.
- Scene B's acceleration is constant over the whole run.
- The ball starts at rest relative to its own cabin in both scenes.
- This experiment is entirely non-relativistic: no speeds approach `c`, and nothing here uses the Lorentz transformation, time dilation, or any result from Experiments 1–11.

### Not introduced

Curved spacetime, geodesics, gravitational time dilation, gravitational redshift, tidal effects (the difference between a truly uniform field and a real planet's field, which varies with position), general relativity's field equations, or any numerical value of `c`. These are candidates for later experiments in this phase, not this one.

---

## Physics Model

A single shared kinematic calculation, applied identically to both scenes (the point being that the *same* formula governs both, for different physical reasons):

```typescript
// src/physics/equivalencePrincipleExperiment.ts
export function runEquivalencePrincipleExperiment(
  accelerationMetersPerSecondSquared: number,   // magnitude of g (Scene A) and a (Scene B); must be > 0
  initialHeightMeters: number                   // y0, ball's starting height above the floor; must be > 0
): EquivalencePrincipleExperimentResult

export function ballHeightAboveFloorAt(
  experiment: EquivalencePrincipleExperimentResult,
  elapsedSeconds: number   // 0 <= elapsedSeconds <= experiment.timeToFloorSeconds
): number
```

```
heightAboveFloor(t) = initialHeight - 0.5 * acceleration * t^2   (until it reaches 0)
timeToFloor         = sqrt(2 * initialHeight / acceleration)
```

The same functions compute the ball-above-floor curve for both scenes, called with the same `EquivalencePrincipleExperimentResult` — there is exactly one formula, not two, which is itself the point being demonstrated: nothing in the mathematics distinguishes "gravity" from "acceleration." The narrative difference (a force pulling the ball vs. no force on the ball but an accelerating floor) is explanatory framing for the tutor, not a second calculation.

`EquivalencePrincipleExperimentResult` holds `timeToFloorSeconds` and the acceleration (in both m/s² and g-multiples); the height-vs-time curve is computed on demand via `ballHeightAboveFloorAt` rather than stored as samples, following the pattern already established by Experiment 3's `movingClockStateAt`. Both are structured independently of any UI, per `CLAUDE.md` §9.

---

## Learner Controls

- **Acceleration**, presented in multiples of Earth's gravity `g` (≈ 9.8 m/s²) for intuitive units: presets **0.5g**, **1g**, **2g**, or **Other** (a custom value from 0.1g to 5g). The same value is used for both Scene A's gravity and Scene B's rocket acceleration.
- Initial ball height is fixed (proposed: 2 meters) and not a learner control, to keep the first experiment of this phase simple — open for the owner's review below.

---

## Prediction Activity

Before the cabins run, the learner is shown both sealed cabins (unlabeled interiors — just "Cabin A" and "Cabin B," with their difference described in the introduction, not visually revealed yet) and asked:

> If you were sealed inside each cabin and dropped a ball, do you think the ball would move differently in the two cabins, or exactly the same way?

Choices: "Differently" / "The same way." Not scored. The run control is disabled until a prediction is entered, matching Experiments 1–11.

---

## Experiment Behavior

### Introductory text (plain-language draft — for the owner's approval, `CLAUDE.md` §28.1)

> **The question.** Imagine you're sealed inside a windowless cabin — no windows, no way to look outside. You drop a ball. Could you tell, just from watching the ball fall, whether your cabin is sitting still on a planet, or racing through empty space with a rocket pushing it?
>
> **A daily-life picture.** When a car accelerates forward, you feel pressed back into your seat — almost as if an invisible hand were pushing you backward. If that car were a windowless cabin, that push would feel exactly like a weak sideways gravity, not like acceleration at all. This experiment sets up that same substitution more carefully — not for the feeling in your own body, but for a dropped ball, watched inside two sealed cabins side by side.
>
> **What happens.** We'll show you two cabins side by side. Cabin A sits on the ground, where gravity pulls the ball down. Cabin B is in deep space, far from any planet — nothing is pulling on it — but a rocket engine is pushing the cabin (and its floor) forward at a steady rate. In both cabins, someone drops a ball and we watch how it moves relative to the floor.
>
> **Your job.** Before you watch, predict: will the ball behave differently in the two cabins, or the same way?
>
> **What we assume.** Both cabins are idealized — no air, a single small ball, and a steady push or pull the whole time. This experiment doesn't use anything about light or moving clocks from earlier chapters; it's about gravity and acceleration, a fresh starting point.

### Display

Two cabins side by side, each showing the ball falling toward the floor, plus a shared graph of ball-height-above-floor vs. time with both scenes' curves overlaid. The graph draws progressively as the run plays, in step with the falling ball, with a marker at the current point; it stays on screen, fully drawn, after the run completes.

### Run

Both scenes animate simultaneously, using the same simulated-time-to-real-time playback approach as Experiments 1–11 (playback speed must not change the physical result, per `CLAUDE.md` §11).

---

## Results Display

- The chosen acceleration (shown in both `g`-multiples and m/s²).
- Time for the ball to reach the floor (identical in both scenes).
- The two height-vs-time curves, confirmed numerically identical.
- The learner's prediction, shown beside the actual result.
- A plain-language statement: from inside either cabin, watching only the ball, there is no experiment that tells you which cabin you're in.

---

## Expected Observations

1. For every tested acceleration, both scenes produce the same height-above-floor curve and the same time-to-floor.
2. Changing the acceleration changes both scenes' results identically and simultaneously.

---

## Expected Learner Understanding

The learner should be able to say: "A ball dropped in a cabin at rest under gravity, and a ball dropped in a cabin accelerating through space at the same rate, move in exactly the same way relative to their own cabin. Sealed inside, I couldn't tell the two situations apart using this experiment. This is the equivalence principle — it's the idea that first led Einstein to think gravity might not be an ordinary force, but something about the geometry of space and time itself."

---

## New Concepts Introduced

1. **The equivalence principle**, named and defined in plain language: being at rest in a gravitational field and accelerating with no gravity at all produce the same local effects, so a local experiment can't distinguish them.
2. **Local experiment**, defined in plain language: an experiment confined entirely inside the box, with no way to look outside and check directly.
3. **`g`**, Earth's gravitational acceleration, as a familiar unit for describing acceleration.

---

## Relationship to Previous Experiments

- Reuses the established predict → observe → explain structure and the "two scenarios shown side by side" presentation pattern from Experiments 3–11, now comparing gravity vs. acceleration instead of rest vs. motion.
- Deliberately introduces **no** special-relativity machinery (no `c`, no time dilation, no Lorentz transformation) — it is a fresh foundation for Phase 2, playing the same role for this phase that Experiment 1 played for "Relativity of Time and Motion."

## Relationship to Later Experiments

None approved. This experiment is expected to motivate a future experiment on gravitational time dilation (plausibly reusing this cabin setup with an Experiment-4-style light clock inside an accelerating cabin) and, eventually, curved spacetime. Those are not proposed or approved yet.

---

## Required Physics Tests

1. For a given `acceleration`, both scenes' `heightAboveFloor(t)` curves are identical at every sampled time (since both come from the same formula call).
2. `timeToFloor` matches `sqrt(2 * initialHeight / acceleration)` exactly.
3. Increasing `acceleration` decreases `timeToFloor`, and does so identically regardless of which "scene" the result is framed as.
4. `acceleration <= 0` is rejected or otherwise defined as an explicit edge case (the ball never reaches the floor) — the exact behavior should be decided during implementation and documented in the test.
5. Deterministic across repeated calls; independent of any UI or animation state.

---

## AI Tutor Behavior

Follows the predict → observe → explain pattern of Experiments 1–11:

- **Before the run:** helps the learner form a prediction; does not reveal the answer.
- **During the run:** silent.
- **After the run:**
  1. Observation: "Look at the two graphs. Are they the same, or different?"
  2. Prediction comparison: the learner's predicted outcome beside the actual one.
  3. Conceptual question: "If you were sealed inside one of these cabins with no windows, could you have figured out which one you were in, just from the ball?"
  4. Explanation: (1) the two scenes use the exact same formula — nothing in the math distinguishes gravity from acceleration; (2) this is the equivalence principle; (3) it is the observation that first led Einstein to suspect gravity is not an ordinary force but something about the shape of space and time — a question later experiments in this phase will take up. **As built (2026-11-11 to 2026-12-12) the explanation has seven points:** 1 the same formula; 2 the equivalence principle; 3 free fall (the space station, NASA's figures with ours beside them, and a NASA photograph); 4 where Einstein started; 5 a word of care (what you saw is a calculation, and the real test, MICROSCOPE); 6 how sure we are; 7 where next. See "Added Detail and Re-audit" below.
  - The tutor must not explain *why* gravity and acceleration are equivalent in relativistic terms (curved spacetime, geodesics) — that is out of scope for this experiment and belongs to a later one.

---

## Decisions Needing Human Review

All six items below have been confirmed by the owner (2026-09-25).

1. **Title** — "The Equivalence Principle." Confirmed.
2. **Framing** — a sealed cabin with a rocket, following Einstein's classic thought experiment. Confirmed over the elevator alternative: the rocket-in-deep-space framing makes "no gravity acting at all" unambiguous, which is the exact contrast the experiment needs to isolate.
3. **Initial ball height** — fixed at 2 meters, not a learner control. Confirmed.
4. **Acceleration units** — multiples of `g` (0.5g/1g/2g/Other) rather than raw m/s². Confirmed.
5. **Scope** — **revised 2026-12-12 (owner-approved, "all defaults"):** the experiment stays strictly to the ball-drop comparison until the learner has made a guess and watched the run. Free fall, the space station and weightlessness appear only after that, in the tutor's explanation (point 3) and in the field guide, because they come close to the answer the learner is asked to predict (§12). *Originally confirmed on 2026-09-25 as "no mention of orbit, weightlessness, or free fall as a separate idea", before the added-detail build of 2026-11-26 and the re-audit of 2026-12-12.*
6. **Sequencing** — Experiment 1 of "Gravity and Curved Spacetime," the opening experiment of that phase. Confirmed.

---

## Success Criteria

1. The physics model uses one shared formula for both scenes, with no independent "gravity version" and "acceleration version" of the calculation.
2. The learner predicts before the run; the run control requires a prediction.
3. The results make visible, numerically and visually, that both scenes produce identical motion.
4. The learner can state the equivalence principle in their own words after the tutor conversation.
5. No curved spacetime, geodesics, gravitational time dilation, or general relativity content appears — this experiment only establishes the puzzle.

---

## Audit Update (2026-11-11)

Built to `docs/audit/gravity-and-curved-spacetime/01-draft-wording.md` ("all defaults" from the owner on 2026-11-11 to the eight questions of `01-gap-report.md`, and "approve defaults" to the draft's eleven questions). The physics model and its approved numbers do not change.

**What changed.**
- **Layout.** Introduction, a "Want to know more?" list, a collapsed "Words and formulas" box; then Part 1 "Predict, then watch" (amber), Part 2 "Now try it yourself" (pink), Part 3 "The results" (teal) and Part 4 "The tutor" (blue), each with a "What we are about to do" lead. Parts 2 to 4 appear after Part 1's drop has finished.
- **Part 1** is fixed at 1g (9.80 m/s², the preset the page opened on). The acceleration choice (0.5g, 1g, 2g, Other 0.1g to 5g) moved to Part 2, which opens on 2g so that it differs from Part 1.
- **Labels and arrows on the pictures (changed after the owner's review of the built page, same day).** Each cabin shows "ball" and "floor", a coloured line under its name (green "Gravity pulls the ball down" for Cabin A, red "A rocket pushes the cabin up" for Cabin B) and an arrow: a green arrow beside the ball in Cabin A pointing down (it moves with the ball), a red arrow at the floor of Cabin B pointing up, on the cabin and not on the ball. The arrow's length follows g, in Part 1 and Part 2. **This sets aside this specification's earlier reason for leaving the cabins as plain "Cabin A" and "Cabin B"** (that the picture should not give away that the two are the same): by the owner's decision the learner already knows which is which, and the puzzle is about the person sealed inside. The graph has a legend (Cabin A: solid indigo line; Cabin B: dashed amber line), axis titles and a dark ground. No planet or rocket is drawn.
- **Both cabins are drawn from inside (the owner chose "Option B").** A note under each pair of cabins and in the caption says each floor stays still on the screen and that in Cabin B the floor is really rising to meet the ball. "Option A" (Cabin B seen from outside, the floor rising and the ball hanging still) was not built: it would need a tested function for the floor's rise, a fixed background and a reworded prediction, and it stays a possible later extra.
- **The guess mark.** After the ball has landed, a white ring at the end of the two lines, joined to a white "YOUR GUESS (a marker only): ..." box above the plot; the ring is in the same place for either guess, since a yes or no has no size. The caption says it is only a marker.
- **Drawing A (Part 2)** is a graph on a fixed 0 to 2.1 s time scale (so different accelerations look different), with the learner's acceleration in pink and Part 1's 1g line in grey, a "Runs so far" list, and its own caption.
- **Captions** for the Part 1 graph and Drawing A each have a worked moment and "what to look for" items in three parts (Look at, What it means, Why it matters), and a "Where the real picture comes from" line. That line says the agreement of the two cabins is built into one formula and is not a measurement.
- **Results (Part 3)** keep the acceleration and time-to-the-floor lines, with a tag on the time line. The "You predicted / What actually happened" pair and the closing sentence ("there is no experiment here that would tell you which cabin you were in") are removed; the closing sentence's content is now the tutor's third question. No check-up or setting-following table (both cabins' numbers come from one call, so a table would compare a number with itself).
- **Start over** is always visible, greyed out until there is a guess or a drop and while the ball falls. It replaces "Run Again". Once the ball is dropped, the page says the guess is locked.
- **Tutor.** The observe step points to the graph and the white marker; the compare step no longer states the outcome; the explanation opens with "Your guess, marked." (no score), keeps points 1 to 3 (point 1 gains the worked number), and adds a point 4, "A word of care", saying the result is a calculation with the agreement built in and that real experiments, including the MICROSCOPE satellite, have tested it.
- **Introduction.** The car picture no longer says that the push "would feel exactly like a weak sideways gravity" (it gave the answer). A "How this page is laid out" paragraph (what the four Parts are, before the first mention of one), a "What 1g means" paragraph (which also defines acceleration), a "Your guess and the real pictures" paragraph, a "Some new words" line and two further assumptions (uniform gravity over a small cabin; the ball starts at rest 2 m up) were added. "What happens" says that in Part 1 the strength is 1g, as the pull of Earth's gravity in Cabin A and a rocket push of the same strength in Cabin B, and that Part 2 chooses another strength for both cabins. The rocket pushes the cabin "upward, toward the ceiling" (the old wording said "forward"), and the prediction text restates which cabin is where and says the rocket does not touch the ball.
- **Narrow widths.** The two graphs use the shared `narrow-scroll` class (a 520 px minimum inside a sideways-scrolling box below 600 px).

**Physics module (new, with tests; `equivalencePrincipleExperiment.ts`).** `actualOutcome()` (moved in from the component), `guessMarkerFor`, `markGuess`, `fixedTimeScaleEndSeconds` (2.1 s), `heightOnFixedScaleAt` and `fallTimeWorkedNumbers`: 10 new tests (26 in the file). The page also has 17 render tests (`EquivalencePrincipleExperiment.test.tsx`).

**Links (read 2026-11-11 through a helper's summaries, not line by line; spot-check the quoted numbers in a browser).** Linked from the start: NASA Glenn, "Free Fall without Air Resistance". Held back until after the tutor's explanation (they say what the experiment is about and what real experiments found): Einstein Online, "The elevator, the rocket, and gravity: the equivalence principle"; the MICROSCOPE paper (arXiv 2209.15487, Physical Review Letters 129, 121102, 2022; read as an abstract page only); Imperial College London's plain account of MICROSCOPE; NASA's "Apollo 15 Hammer-Feather Drop".

| Idea | Source | Status |
|---|---|---|
| Real test of the equivalence principle | arXiv 2209.15487 (MICROSCOPE) | Linked after the tutor; abstract page only |
| Cabin-and-rocket idea | Einstein Online | Linked after the tutor |
| g | NASA Glenn | Linked from the start |
| Standard value of g | NIST CODATA constants page (9.80665 m/s², exact) | Read, **not linked** (the page uses the rounded 9.8) |
| A plain page from ESA or CNES | none found | **Gap (§29 rule 3(c)).** An ESA and a NASA "What is gravity?" page returned HTTP 404; no CNES or ESA MICROSCOPE page was tried |
| A falling person feels no weight | Lumen Learning (reuses OpenStax) | Read, **not linked** (not an official body) |
| Einstein's "happiest thought" | none | No official plain page found; not linked |

**Facts that may change.** The page uses g = 9.8 m/s², the rounded value; the standard value is 9.80665 m/s². The MICROSCOPE result is reported as of the 2022 paper.

**Open / not checked.** The owner reviewed the built page on 2026-11-11 and gave the observations recorded above; the final wording is approved ("wording approved also"). Not checked: other browsers, dark mode, keyboard use, a real learner, and widths between 420 and 600 px (the cabins are wider since the 420 px check, and the arrows were added after it). The link pages were read through summaries, and the MICROSCOPE PDF was not opened. The tutor's later steps were clicked through by script, not read by eye. Part 2's cabins show the learner's acceleration only after a first Part 2 drop.

---

## Added Detail (2026-11-26) and Re-audit (2026-12-12)

Built to `docs/audit/gravity-and-curved-spacetime/01-enrichment-draft-wording.md` (2026-11-26) and `01-reaudit-draft-wording.md` (2026-12-12, "all defaults" and "approved" from the owner at the gap report, the source re-check and the draft), with the sources in `01-reaudit-source-recheck.md`. The physics model and its approved numbers do not change. The page was brought up to the Gravity 7 standard (a hook, credited pictures with captions, plain links, a field guide after the tutor).

**The 2026-11-26 added detail** (`83f8589`; recorded here on 2026-12-12 because no document had recorded it). Tutor point 3 ("The same idea, the other way round: free fall") with NASA's water-bubble photograph (ID iss036e018295, embedded, 83 KB, credit "NASA (Johnson Space Center)") and a three-part caption; two NASA microgravity links after the tutor; black cabin boxes with a bright cyan ball and lighter arrow and label colours. Recorded **as built**, because the commit answered the draft's four questions without a recorded reply: the astronaut is **named** (Karen Nyberg; NASA's record spells it "Nyberger", NASA's own news page "Nyberg"); the photograph is **embedded**; the sentence "in free fall, gravity can seem to disappear" was **cut**; the cabin restyle was not in the draft. The owner was asked on 2026-12-12 to say if any should be undone ("all defaults" kept them).

**The 2026-12-12 re-audit.**
- **Hook.** "A room with no windows" opens the introduction, before "The question". It ends with the 2016 satellite launch and says nothing of what the satellite found.
- **Links.** Three plain pages before the guess (NASA Glenn "Free Fall without Air Resistance", kept; NASA Space Place "What Is Gravity?" and NASA Glenn "Weight and Mass", new). Eight after the tutor's explanation (six kept or corrected; CNES "MICROSCOPE" and NASA Space Place "What Is an Orbit?" new). All dated "Checked on 12 December 2026". The Apollo 15 link no longer says "in 1971" (the page has no date); the MICROSCOPE link says "a few parts in 10^15".
- **The photograph.** Alt text corrected (the image is refracted, not reflected); "photographed by astronauts" replaced by "the NASA record names no photographer"; the round shape is explained as surface tension (NASA).
- **Tutor.** Point 3 gives NASA's "about 90 percent" and 17,500 mph beside the page's own 88.5 percent and about 17,160 mph; point 5 says "a few parts in a thousand million million (about 2.7 in 10^15, CNES)" and "about 5 months of the measurements that count"; **new point 6** "How sure are we?" (the ladder of tests, MICROSCOPE's −1.5 ± 2.3 ± 1.5 and the same-metal check 0.0 ± 1.1 ± 2.3 parts in 10^15, "roughly ten million times tighter than Eötvös's (between about 4 and 19 million…)", the 2026 tests and the published critique, and what is not covered: tides and antimatter); **new point 7** "Where next?".
- **Words** shown only after the explanation (the Words box above Part 1 is unchanged, §12): Free fall, Weightless, Orbit, Surface tension, Eötvös parameter.
- **A field guide** (`EquivalencePrincipleFieldGuide.tsx`), after the tutor's explanation: seven sections (a true/false quiz; a gravity-at-height slider with NASA's crew photograph, ID s132e009140, credit "NASA"; Apollo 15; MICROSCOPE in plain words; a sourced timeline; how sure we are; where next) and a source note saying what was read in full, through a summary, or not at all.
- **Physics module (new, with tests).** `gravityShareAtHeight`, `circularOrbitSpeedAtHeight`, `metersPerSecondToMilesPerHour`, `GRAVITY_SHARE_STOPS` (six stops; the station, GPS and geostationary heights are Gravity 9's), NASA's rounded figures kept beside the calculation, `MICROSCOPE_RESULT`, `microscopeTotalUncertainty`, `EOTVOS_PRECISION_SOURCES`, `EQUIVALENCE_TEST_LADDER`, `timesTighterThan` and `EQUIVALENCE_TIMELINE`. 17 new tests (43 in the file); eight deliberate breaks tried, all caught. The page has 35 render tests in all (17 new: 5 in the experiment's test file and 12 in a new file for the field guide).

**Differences from the draft, as built.** (1) The draft gave the geostationary orbital speed as 3.08 km/s; the module gives 3.0749, which rounds to **3.07**. (2) The draft's section 7 listed two functions; the module also holds the published figures (MICROSCOPE's result, the ladder, the timeline) so that no number is typed in the interface (§9). (3) The words box after the explanation is a collapsed `<details>` under the links, not a second "Words and formulas" box. (4) Tutor point 6 computes "between about 4 and 19 million" from the module (1 × 10⁻⁸ and 5 × 10⁻⁸, the two Eötvös figures from arXiv:1709.02768), not the 2 million that MacTutor's 5 × 10⁻⁹ would give; the field-guide ladder and source note say the sources disagree. (5) The China Space Station figure carries a warning in the ladder and the source note: a search snippet gave a figure in 10⁻⁷ where phys.org says about 5 parts in 10⁸, and the paper was not read.

**Sources (read 2026-12-12; see `01-reaudit-source-recheck.md`).** Read in full: the NASA STEM page and the NASA Science Apollo page (raw text), the MICROSCOPE paper (arXiv:2209.15487, through ar5iv), the NASA media guidelines and ESA's image terms (raw HTML), the Einstein Online article (in a browser). Read through a summarising tool only: the two NASA Glenn pages, the NSSDCA Apollo page, the NASA Image Library records, CNES, Imperial, NASA Space Place, phys.org, MacTutor, Physics World. Not read: the PRL page, the *Science Advances* 2026 paper, the Eöt-Wash 2026 paper (a summary), Nobili and Anselmi (2025) in full, the Einstein Papers Project's own pages.

| Idea | Source | Status |
|---|---|---|
| Plain page on acceleration | none found; NASA Glenn "Displacement, Velocity, Acceleration" (updated 13 May 2021) gives only a calculus form | **Gap (§29 rule 3(c)).** The introduction defines acceleration in plain words. |
| MICROSCOPE at ESA | none found (two searches); the ESA launch photograph page exists, with standard ESA copyright | **Gap (§29 rule 3(c)).** CNES's English page is linked instead (no date on the page). |
| Einstein's "happiest thought" (date and wording) | no primary source read; likely a 1920 manuscript (*Collected Papers* vol. 7, Doc. 31, from search summaries) | **Gap.** Not quoted anywhere on the page. |
| A free-falling person feels no weight | NASA STEM, NASA Glenn "What is Microgravity?" | Linked after the tutor. |
| Weight and mass; gravity | NASA Glenn "Weight and Mass" (no date); NASA Space Place "What Is Gravity?" (17 December 2020) | Linked before the guess; neither says "falls alike". |

**Facts that may change.** NASA's "about 90 percent" (88.8 percent at about 250 miles) and "17,500 miles an hour" are NASA's roundings; the page's own figures are 88.5 percent and about 17,160 mph at 400 km. MICROSCOPE (2022) is the tightest test found as of December 2026; two 2026 tests (Eöt-Wash towards the Sun, 2.1 × 10⁻¹³; atoms on the China Space Station, about 5 × 10⁻⁸) are less precise; one published critique of MICROSCOPE's data processing exists (Nobili and Anselmi, 2025). Space tests aiming at about 10⁻¹⁷ are proposed (ESA's Voyage 2050 white paper) and none was found approved. The Einstein Online site returns a server error (HTTP 500) to scripts and shows a WordPress "critical error" notice in its sidebar, but the article reads normally in a browser (checked 2026-12-12).

**Open / not checked.** Not viewed in a browser: widths below 600 px, dark mode, other browsers, keyboard use, a real learner; the field guide's sections 3 to 7 by eye (sections 1 and 2 and the photograph were viewed in Chrome on 2026-12-12). Most link pages were read through a summarising tool, not word for word. The NASA "Interesting Fact of the Month" page's raw text (the source of the surface-tension sentence) was not read, only a summary. Chapter summary and "What's next" in `src/App.tsx` were re-read and left unchanged: they describe the idealised cabins ("there was no experiment that told you which cabin you were in") and Einstein's starting point, both consistent with the tutor.

## Audit Update: opening hook (2026-12-20)

Approved by the owner on 2026-12-20 ("approved. update specs and commit"); code in `5c4234c` (`src/components/GravityHooks.tsx`). This chapter had no opening paragraph of facts, so one was added in the boxed style that Cosmology 1 and Relativity 1 to 11 use (amber left border, light amber background): title "A hammer, a feather and a TV camera", two short paragraphs of real figures, and a source line ("Where these facts come from: NASA's Apollo 15 feather-drop page (NSSDC) and CNES's MICROSCOPE page. As of December 2026."). It gives no answer to the chapter's prediction (CLAUDE.md §12); note: the Apollo outcome is left out; "years later" is our wording. The figures were checked against the live pages on 2026-12-20 through a summarising fetch tool, so quotations are extracts, not guaranteed verbatim. The title, both paragraphs and the source line are new wording, approved with the rest. Not checked: narrow widths, dark mode, other browsers.
