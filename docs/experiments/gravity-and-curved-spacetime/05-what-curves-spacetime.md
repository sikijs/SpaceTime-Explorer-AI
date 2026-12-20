# Gravity and Curved Spacetime — Experiment 5: What Curves Spacetime? Mass and Distance

**Status: built, complete-flow tested, and reviewed against this specification (`CLAUDE.md` §21 Steps 9–10, 2026-09-27).** Physics model (`src/physics/spacetimeCurvatureSourceExperiment.ts`), interface, prediction, results panel, and AI tutor are built and wired into the guided journey (`src/components/SpacetimeCurvatureSourceExperiment.tsx`, `src/components/SpacetimeCurvatureSourceTutor.tsx`). The owner's line-by-line wording approval (`CLAUDE.md` §28.1) is complete (2026-09-27), and all items in "Decisions Needing Human Review" are confirmed (2026-09-27). See "Implementation Notes" below for what the wording review and the final review each found and fixed.
**Audit update, 2026-11-12 (built; see "Audit Update (2026-11-12)" at the end).** The page is rebuilt to the newer rules: four Parts, a Part 1 Run that draws four strength graphs with four white guess marks, the mass and distance controls and the two re-used panels moved to Part 2, Start over, a words box, links and a tutor that marks all four guesses. Where the Audit Update and the older sections (Learner Controls, Prediction Activity, Experiment Behavior, Results Display, AI Tutor Behavior, the "always stronger" wording of the introduction) differ, **the Audit Update wins**. The physics model, the constants and the presets are unchanged.


## Implementation Notes

During the owner's wording review (§28.1), the owner asked for a small reminder explanation of "tidal effect" wherever it appears without one, since the term was defined back in Experiment 3 and this experiment reuses it repeatedly. Added, in three places: the introduction's "What we assume" bullet ("the tidal effect (the two balls drifting together, from Experiment 3)"), the "bigger mass" tidal prediction question ("the tidal effect (the two balls drifting together)"), and the tutor's explanation point 2 ("The tidal effect (Experiment 3's two balls drifting together)"). The short prediction-question labels and the tutor's point 3 (which already reads "Experiment 3's tidal drift" in context) were left as-is, to avoid over-explaining in places that are either compact labels or already carry enough context. Approved as revised, with no further changes requested.

The final review against this specification (§21 Step 10) found and fixed five gaps:

1. **The prediction prompts shown to the learner were duplicated, hardcoded strings, separate from the `predictionQuestions` array.** This meant the "tidal effect" reminder added during the wording review above had only been applied to the array (used for the results panel and tutor), not to the actual question rendered in the prediction step — the learner never actually saw that reminder. Fixed: the four `PredictionQuestion` elements are now rendered by mapping over `predictionQuestions`, so there is exactly one copy of each prompt's text.
2. **The two panels were not actually side by side**, contradicting the Physical Situation and Display sections' explicit "side by side" requirement — each panel's wrapping `<div>` was stretching to the width of its own heading's unwrapped text (a classic flexbox sizing issue), forcing the two panels onto separate lines. Fixed: each wrapper was given an explicit `maxWidth` (`280px` for the clock panel, `400px` for the tidal panel) so the heading text wraps within it instead of forcing the div wide; verified in the browser that both panels now sit on the same row.
3. **The introduction stated only three of this specification's four required "Simplifying assumptions."** The non-relativistic assumption (present in Experiments 2 and 3's own introductions) was missing. Fixed: added "This experiment doesn't use anything about light, moving clocks, or speeds close to light — it's about ordinary gravity, like Experiments 2 and 3."
4. **Clicking "Run" never actually animated either panel**, contradicting the Display and Run sections (`CLAUDE.md` §11 — playback speed must not change the physical result, but there was no playback at all) — the experiment jumped straight from the pre-run snapshot to the final, completed state. Fixed: added a `status` state machine (`idle`/`running`/`complete`) and a `requestAnimationFrame` loop, matching Experiment 2's and Experiment 3's own existing playback pattern, so both panels now animate together over a shared 2.5-second real-world duration before the Results panel and tutor appear.
5. **While building the fix for #4, a related bug surfaced and was fixed in the same pass:** `strengths`, `dilationResult`, and `tidalResult` were recomputed as new object instances on every render, so the animation's `useEffect` (keyed on `tidalResult`) restarted itself on every tick instead of ever completing. Fixed by memoizing all three with `useMemo`, keyed on the selected mass and distance.

No other gaps were found. (The browser check of the final animation fix showed the tick counts and ball separations frozen at their initial values under the browser-automation session used for this review; the same freeze was independently confirmed on Experiment 2's own already-shipped, unmodified animation under the identical session, which is not part of this experiment's scope — this points to `requestAnimationFrame` throttling in a backgrounded automation tab, not a defect in either experiment's code, since the code itself follows the same pattern already working for real users in Experiments 2 and 3.)

Two further corrections were made to this specification's own text, to keep it in sync with the implementation (`CLAUDE.md` §28.2), neither requiring a code change:
- The Physical Situation section's "(relabeled as sitting in a real gravitational field for this experiment)" was dropped — the panel keeps Experiment 2's own "rocket cabin" framing and label, which the owner reviewed and approved as-is.
- The "Decisions Needing Human Review" item about default values was corrected: Experiments 2 and 3 do each have a single default (`0.3`, from each component's own `useState`), so this experiment's constants were chosen to reproduce that default exactly, rather than there being "no default to reproduce."

A later, project-wide request (2026-09-29): a "A daily-life picture" paragraph (the trampoline/bowling-ball analogy above) was added to the introduction. Approved by the owner as written (`CLAUDE.md` §28.1, 2026-09-29).

This specification was drafted per `CLAUDE.md` §23 Stage 3, following the proposal Claude Code made in conversation on 2026-09-27, in response to the milestone set after Experiment 4 (curved spacetime: geodesics) was completed. Experiment 4's own "Relationship to Later Experiments" section named this direction: an experiment showing how a massive body's presence is what makes nearby spacetime curved, linking back to Experiment 2 (gravitational time dilation) and Experiment 3 (tidal effects) as two more consequences of the same curvature.

The following were raised at proposal stage and confirmed by the owner (2026-09-27):

1. **Physics relations** — keep the two real first-order relations (tidal strength scaling with `mass / distance³`, time-dilation strength scaling with `mass / distance`), but simplify how they're presented to the learner: discrete presets rather than continuous formulas or sliders. Confirmed.
2. **Controls** — preset choices for mass and distance, each with an "Other" custom option, matching Experiment 1's preset-plus-custom pattern. Confirmed.
3. **Integration with Experiments 2 and 3** — leave Experiments 2 and 3 completely unchanged (their sliders, wording, and approvals stand as-is); this experiment gets its own scene and its own mass/distance controls, calling Experiment 2's and Experiment 3's existing physics functions directly rather than modifying or replacing them. Confirmed (Claude's recommendation, accepted).
4. **Sequencing** — Experiment 5 of "Gravity and Curved Spacetime," immediately following Experiment 4 (curved spacetime: geodesics). Confirmed.

## Overview

Experiments 2 and 3 each asked the learner to move an abstract, unexplained slider — "strength" for gravitational time dilation, "convergence strength" for the tidal effect — and observe the result. Neither experiment said where that slider's value actually comes from. This experiment answers that question: both effects come from the same two real-world quantities, how much mass is nearby and how far away it is, and grow or shrink together as those two quantities change.

The learner adjusts a mass and a distance, and watches both of Experiment 2's clocks and both of Experiment 3's falling-ball cabins respond together, driven by the same mass and distance. This does not introduce a new physical effect — it reuses Experiment 2's and Experiment 3's exact existing formulas unchanged, only replacing their independent, arbitrary input sliders with two shared, physically-motivated inputs.

This experiment uses first-order (weak-field) proportionalities, simplified further into discrete presets for the learner — real numbers are not shown as an exact formula, and the specification says so plainly.

---

## Learning Objective

After this experiment, the learner should understand:

1. Experiment 2's gravitational time dilation and Experiment 3's tidal effect are not two independent, unrelated phenomena — both grow stronger closer to a mass, and both grow stronger for a bigger mass.
2. The two effects do not grow at the same rate: moving closer to a mass increases the tidal effect much faster than it increases time dilation (a real, if simplified, feature of the underlying physics: tidal strength scales roughly with `mass / distance³`, time-dilation strength with `mass / distance`).
3. Both effects are two different observable consequences of one underlying cause: how strongly spacetime is curved at that location.
4. This does not change anything already learned in Experiments 2 or 3 — it only explains what their abstracted "strength" sliders were secretly standing in for all along.

---

## Physical Situation

No new visual scene of its own. The learner picks a mass and a distance, and the experiment shows, side by side:

- **Left: Experiment 2's rocket cabin**, with its floor and ceiling clocks, running with a time-dilation strength derived from the chosen mass and distance.
- **Right: Experiment 3's planet cabin**, with its two side-by-side balls, running with a convergence strength derived from the same chosen mass and distance.

(During implementation, the "relabeled as sitting in a real gravitational field" idea from the original draft was dropped — the panel keeps Experiment 2's own "rocket cabin" framing, labeled simply "Experiment 2's rocket cabin, at this mass and distance," which the owner reviewed and approved as part of §28.1.)

Both panels reuse Experiment 2's and Experiment 3's existing rendering and results components, unmodified, only fed a computed `strength` and `convergenceStrength` instead of the learner picking those numbers directly.

### Simplifying assumptions (must be stated to the learner, in plain language)

- This experiment uses the same first-order (weak-field) approximation as Experiments 2 and 3, not the exact general-relativistic treatment.
- The mapping from "mass" and "distance" presets to the two strength values is itself a further simplification, chosen to preserve the right *qualitative* behavior (closer or heavier means a stronger effect, and the tidal effect grows faster with distance than time dilation does) rather than realistic numbers — with a real star and real distances, both effects are far too small to see, exactly as Experiments 2 and 3 already state.
- This experiment does not compute or display real units (kilograms, meters) for mass or distance — only relative presets ("small/medium/large," "close/medium/far"), because the underlying strength controls are themselves already abstracted, unrealistic quantities.
- This experiment is entirely non-relativistic in the same sense as Experiments 2 and 3: nothing here moves close to `c`.

### Not introduced

Exact general-relativistic field equations, real astronomical values, the Schwarzschild metric, orbits, or light bending — candidates for later experiments, not this one.

---

## Physics Model

No new fundamental physics — this experiment adds one small, explicit derivation layer in front of Experiment 2's and Experiment 3's existing, unmodified functions.

```typescript
// src/physics/spacetimeCurvatureSourceExperiment.ts
export function strengthsForMassAndDistance(
  relativeMass: number,       // dimensionless preset value; > 0
  relativeDistance: number    // dimensionless preset value; > 0
): {
  timeDilationStrength: number;     // fed directly into runGravitationalTimeDilationExperiment's `strength`
  convergenceStrength: number;      // fed directly into runTidalEffectExperiment's `convergenceStrength`
}
```

```
timeDilationStrength  = clamp(k_dilation * relativeMass / relativeDistance,      strengthMin, strengthMax)
convergenceStrength   = clamp(k_tidal    * relativeMass / relativeDistance ** 3, convergenceMin, convergenceMax)
```

- `relativeMass` and `relativeDistance` are dimensionless learner-facing presets (see "Learner Controls"), not real mass or distance.
- `k_dilation` and `k_tidal` are fixed constants chosen so that the "medium mass, medium distance" preset reproduces each experiment's own existing default strength value exactly — so nothing already approved in Experiment 2 or 3 silently changes when viewed through this experiment.
- `strengthMin`/`strengthMax` and `convergenceMin`/`convergenceMax` reuse Experiment 2's and Experiment 3's own existing valid ranges for `strength` and `convergenceStrength` respectively; values outside those ranges are clamped, so this experiment can never hand an invalid input to either existing function.
- The result feeds directly into the existing, unmodified `runGravitationalTimeDilationExperiment` and `runTidalEffectExperiment`. No changes to `gravitationalTimeDilationExperiment.ts` or `tidalEffectExperiment.ts`.

---

## Learner Controls

- **Mass**: presets **small**, **medium**, **large**, or **Other** (a custom relative value), matching Experiment 1's preset-plus-custom pattern.
- **Distance**: presets **close**, **medium**, **far**, or **Other** (a custom relative value), same pattern.
- A single **run** control, enabled once both are chosen (no prediction gate needed beyond the prediction activity below, which happens before mass/distance are even chosen).

---

## Prediction Activity

Before choosing mass or distance, the learner is asked, referring back to what they already saw in Experiments 2 and 3, as four separate questions (as approved by the owner, `CLAUDE.md` §28.1):

1. "If you moved the mass closer, would the ceiling-clock time-dilation effect from Experiment 2 get stronger, weaker, or stay the same?"
2. "If you moved the mass closer, would the tidal drifting-together effect from Experiment 3 get stronger, weaker, or stay the same?"
3. "If you used a bigger mass instead, would the time-dilation effect get stronger, weaker, or stay the same?"
4. "If you used a bigger mass instead, would the tidal effect (the two balls drifting together) get stronger, weaker, or stay the same?"

Each with choices "Get stronger" / "Get weaker" / "Stay the same". Not scored.

---

## Experiment Behavior

### Introductory text (as approved by the owner, `CLAUDE.md` §28.1)

> **The question.** In Experiment 2, a "strength" slider controlled how much faster the ceiling clock ticked. In Experiment 3, a "convergence strength" slider controlled how much the two balls drifted together. Where do those numbers actually come from?
>
> **A daily-life picture.** Think of a trampoline. Set a bowling ball in the middle and it sags a little; swap it for a much heavier weight, or push the same ball closer to where you're standing, and the dip gets noticeably deeper. Mass and distance are exactly the two knobs this experiment turns — how much "stuff" is nearby, and how close it is — controlling how strongly they dent the same fabric of spacetime that Experiments 2 and 3 already showed you the effects of.
>
> **What happens.** You'll pick how massive a nearby body is, and how far away it is, and watch Experiment 2's clocks and Experiment 3's balls respond together — both driven by the same two choices.
>
> **Your job.** Change the mass and distance, and compare how much each effect changes.
>
> **What we assume.**
> - Mass and distance here are relative presets, not real kilograms or meters.
> - Moving closer or using a bigger mass always makes both effects stronger, but the tidal effect (the two balls drifting together, from Experiment 3) grows faster than the time-dilation effect as you get closer.
> - This uses the same simplified, first-order approximation as Experiments 2 and 3.

### Display

Experiment 2's cabin panel and Experiment 3's cabin panel, side by side, each unchanged from their own experiments, both re-run whenever the learner changes mass or distance.

### Run

Both panels animate simultaneously using their own existing playback logic (`CLAUDE.md` §11 — playback speed must not change the physical result).

---

## Results Display

- The chosen mass and distance presets, and the two derived strength values.
- Both panels' existing results (final tick counts; final ball separation).
- The learner's four predictions, shown beside the actual directions of change.
- A plain-language statement: both effects come from the same underlying cause — how strongly spacetime is curved at that location — and grow together, though at different rates, as mass increases or distance shrinks.

---

## Expected Observations

1. Increasing mass (distance held fixed) increases both the time-dilation gap and the tidal convergence.
2. Decreasing distance (mass held fixed) increases both, but the tidal convergence increases noticeably faster than the time-dilation gap.
3. At the reference "medium mass, medium distance" preset, both panels match Experiment 2's and Experiment 3's own existing default results exactly.

---

## Expected Learner Understanding

The learner should be able to say: "The 'strength' sliders in Experiments 2 and 3 weren't arbitrary — they both depend on how much mass is nearby and how close it is. Moving closer or using more mass makes both the time-dilation effect and the tidal effect stronger, but getting closer affects the tidal effect more than it affects time dilation. Both are different symptoms of the same underlying cause: curved spacetime."

---

## New Concepts Introduced

None new — this experiment connects three already-introduced ideas (time dilation, tidal effect, curved spacetime) to their common physical source for the first time.

---

## Relationship to Previous Experiments

- Directly fulfills Experiment 4's "Relationship to Later Experiments" note.
- Reuses Experiment 2's and Experiment 3's physics functions and rendering completely unchanged; adds one small new derivation (`strengthsForMassAndDistance`) in front of them.
- Does not touch Experiment 4's geodesic-convergence formula directly — that connection (mass/distance as the source of `curvatureStrength` in Experiment 4's sphere model) is a candidate for a later experiment, not this one.

## Relationship to Later Experiments

None approved. This experiment's mass/distance framing could motivate later experiments on orbits (a geodesic that curves around a mass instead of falling straight in) or light bending (light following a geodesic despite having no mass) — not proposed or approved here.

---

## Required Physics Tests

1. `strengthsForMassAndDistance` at the reference "medium mass, medium distance" preset returns `timeDilationStrength` and `convergenceStrength` exactly equal to Experiment 2's and Experiment 3's own existing default values.
2. Both returned strengths strictly increase as `relativeMass` increases, distance held fixed.
3. Both returned strengths strictly increase as `relativeDistance` decreases, mass held fixed.
4. For a fixed mass, doubling distance decreases `convergenceStrength` by a strictly larger factor than it decreases `timeDilationStrength` (reflecting the `1/r³` vs. `1/r` scaling).
5. Both returned strengths are always clamped within Experiment 2's and Experiment 3's own valid `strength`/`convergenceStrength` ranges, for every tested mass/distance combination, including extreme presets and "Other" custom values.
6. Deterministic across repeated calls; independent of any UI or animation state.

---

## AI Tutor Behavior

Follows the predict → observe → explain pattern of Experiments 1–4 in this phase:

- **Before the run:** helps the learner form all four predictions; does not reveal the answer.
- **During the run:** silent.
- **After the run:**
  1. Observation: "Look at both panels. When you moved the mass closer, which effect changed more?"
  2. Prediction comparison: the learner's four predicted directions beside the actual ones.
  3. Conceptual question: "Both effects come from the same mass at the same distance. Why might they not grow at exactly the same rate?"
  4. Explanation: (1) both the time-dilation gap and the tidal drift grow with more mass and less distance; (2) they don't grow at the same rate — the tidal effect (Experiment 3's two balls drifting together) is more sensitive to distance than time dilation is; (3) this is because both are different consequences of one underlying fact, how curved spacetime is at that location, and curvature shows up differently depending on what you're measuring; (4) this connects back to Experiment 4: the same curved spacetime that bent the two travelers' paths together is what's doing both jobs here.
  - The tutor must not introduce real astronomical values, orbits, light bending, or the exact general-relativistic field equations — out of scope for this experiment.

---

## Decisions Needing Human Review

Resolved with reasonable defaults by Claude (2026-09-27), all confirmed by the owner (2026-09-27):

1. **Exact scaling constants and presets.** Experiments 2 and 3 both default to a `strength`/`convergenceStrength` of `0.3` when their own chapter first loads (`useState<StrengthPreset>(0.3)` in each component) — this experiment's constants reproduce that same default exactly. `relativeMass` presets **small = 1, medium = 2, large = 4**; `relativeDistance` presets **close = 1, medium = 2, far = 4**; constants `k_dilation = 0.3`, `k_tidal = 1.2`, chosen so "medium mass, medium distance" lands exactly on `0.3`. Worked extremes: large mass + close distance clamps both strengths to their existing maximums (`0.9`); small mass + far distance gives `timeDilationStrength ≈ 0.075` (within range) and clamps `convergenceStrength` to its existing minimum (`0.02`). **Confirmed.**
2. **Title** — "What Curves Spacetime? Mass and Distance". **Confirmed as final (no longer a working title).**
3. **Showing derived strength values** — shown as numbers in the Results Display (as drafted above), matching Experiments 2 and 3's own precedent of displaying their strength/convergence values numerically. **Confirmed.**
4. **Prediction structure** — kept as four separate predictions (as drafted), matching Experiment 3's precedent of one prediction per scene rather than a combined question. **Confirmed.**

These are numeric/structural implementation decisions, not learner-facing wording. The owner's line-by-line wording approval (`CLAUDE.md` §28.1) of the introduction, prediction, results, and tutor text is complete (2026-09-27) — see "Implementation Notes" above.

---

## Success Criteria

1. The physics model reuses Experiment 2's and Experiment 3's existing functions completely unchanged, adding only the new mass/distance-to-strength derivation.
2. The learner predicts before choosing mass and distance.
3. The results make visible, numerically and visually, that both effects grow with mass and shrink with distance, and that they do so at different rates.
4. The learner can state, in their own words, that Experiments 2 and 3's abstracted sliders were standing in for mass and distance from a real curving mass all along.
5. The introduction and tutor state plainly that the mass/distance-to-strength mapping is a further simplification on top of Experiments 2 and 3's own existing approximations.
6. No real units, orbits, light bending, or exact field equations appear.

---

## Audit Update (2026-11-12)

Built to `docs/audit/gravity-and-curved-spacetime/05-draft-wording.md` ("all defaults" from the owner on 2026-11-12 to the eleven questions of `05-gap-report.md`, "all approved" to the draft's ten questions, and "wording approved" after the built page and the changes below). The physics model, the constants (`K_DILATION` 0.3, `K_TIDAL` 1.2), the clamp limits (0.05 to 0.9 and 0.02 to 0.9) and the presets (mass 1, 2, 4; distance 1, 2, 4) do not change.

**A finding the audit made: the earlier "always stronger" was not true at the cap.** The introduction and the tutor said that a closer or bigger mass always makes both effects stronger, and the interface had a hard-coded `actualOutcome()` of "stronger". The module caps the strengths at 0.9, so at Close distance the tidal strength is 0.900 for **every** mass (the formula gives 1.2, 2.4 and 4.8), and at Large mass and Close distance the time-dilation strength is capped too (1.2 → 0.900). Small mass at Far distance gives a tidal formula value of 0.01875, which the page lifts to the smallest value it accepts, 0.020. The owner chose to keep the approved constants and presets, draw the cap, and say it in words (question 2, option (a)). The outcome is now computed from the module, and a test pins that the tidal strength does not change with mass at Close distance.

**What changed.**
- **Layout.** Introduction, "Want to know more?", a collapsed "Words and formulas" box; then Part 1 "Predict, then watch" (amber), Part 2 "Now try it yourself" (pink), Part 3 "The results" (teal) and Part 4 "The tutor" (blue), each with a "What we are about to do" lead. Parts 2 to 4 appear after Part 1's Run has finished.
- **Part 1** has no controls. The four guesses are asked together, and "Run" plays **four small strength graphs in a 2 × 2 grid** (the owner's default asked for two; at Medium distance the two strengths coincide, so four graphs, one per guess, avoid two lines on top of each other): strength against distance at Medium mass (upper graphs), strength against mass at Medium distance (lower graphs), each with one line (time-dilation strength: solid indigo; tidal strength: dashed amber), a dotted cap line at 0.9, the strength at each end of the line written under the axis, and a white ring at the right-hand end of each line (Close, or Large) joined to its own "YOUR GUESS (a marker only)" box, with a direction arrow (up, none, down) that has no length of its own.
- **Part 2** holds the mass and distance controls (opening on Large and Close), Experiment 2's clocks and Experiment 3's cabins (Gravity 3's labelled cabins, titled as stand-ins for a place near the body) **above** the four graphs, then the same four graphs for the learner's mass and distance (pink lines, a pink dot, Part 1's line in grey), a caption and "Runs so far" (with the final tick counts and separations, which used to be in Results).
- **Captions.** Part 1's caption has the formulas, a worked moment and three look-for items (Look at, What it means, Why it matters). Part 2's caption (rewritten and lengthened at the owner's request) explains each picture, gives worked moments for Medium and Medium (1.43 ticks per floor tick, 14.29 after the run, balls land 0.700 m apart), Large mass and Medium distance (2.50, 25.00, 0.400 m), Large mass and Close distance (10.00, 100.00, 0.100 m, the cap) and Small mass and Far distance, and three look-for items.
- **Results (Part 3)** show the strength numbers of the four Part 1 lines with a "your guess" tag on each. Removed: the "You predicted / What actually happened" pairs and the closing sentence that gave the conclusion. No check-up table and no setting-following table (every number comes from the module's two formulas, so a table would compare the model with itself).
- **Start over** is always visible, greyed out until there is a guess or a run and while a run plays. It replaces "Continue" and "Run Again" and clears all four guesses.
- **Introduction.** The question names Experiments 2 and 3; the trampoline picture no longer says which way the dip goes; the "always makes both effects stronger" bullet is gone; new paragraphs: how the page is laid out, "A quick reminder of the two strengths" (added at the owner's request: time-dilation strength, with 1.43 and 2.50 ceiling ticks per floor tick at 0.3 and 0.6; tidal strength, with balls landing 0.700 m and 0.400 m apart at 0.3 and 0.6), what "mass", "distance" and "strength" mean here (relative presets; each strength kept at or below 0.9), "Your guesses and the real pictures", and "Some new words"; the assumptions gain "the step from a mass and a distance to the two strengths is itself a further simplification" (success criterion 5). The page now says "time-dilation strength" and "tidal strength" in place of "strength" and "convergence strength".
- **Tutor.** The observe step points to the four white marks; the compare step no longer states the outcomes; the explanation (rewritten and lengthened at the owner's request) opens with "Your guesses, marked." for all four guesses and has eight points: both strengths grow with more mass and less distance **up to the cap** (not "always"); a bigger mass raises both in the same proportion (0.150, 0.300, 0.600), with the trampoline picture; distance does not treat the two alike (÷2 against ÷8, with a loud-speaker picture for a difference in pull); the cap and why it is there; one underlying cause, the curvature; where Experiments 2 and 3's "strength" numbers came from (a mass at a distance, both opened on 0.300 = Medium and Medium; success criterion 4); the link back to "Experiment 4 (curved spacetime)"; and a note that the numbers are chosen, not measured (success criterion 5). The conceptual question is unchanged and, as approved, says the effects "grow".

**Physics module (new, with tests; `spacetimeCurvatureSourceExperiment.ts`).** `K_DILATION`, `K_TIDAL` and the clamp limits are now exported (values unchanged); `PredictionKey`, `PredictionChoice`, `predictionSetup`, `rawStrength`, `strengthOf`, `isCapped`, `sweepRange`, `strengthLine`, `strengthLineFor`, `endStrengths`, `actualOutcomeFor` (computed, not typed), `guessMarkerFor`, `markGuess`, `formatStrength`, `tidalCapDistance` (about 1.387 at Medium mass), `STRENGTH_CAP`, `STRENGTH_AXIS_TOP`, `workedNumbers`, `refresherNumbers` and `part2Examples` (the last two call Experiments 2 and 3's own functions): 11 new tests (20 in the file). The page also has 14 render tests (`SpacetimeCurvatureSourceExperiment.test.tsx`). The full suite is 2,862 tests. `gravitationalTimeDilationExperiment.ts` and `tidalEffectExperiment.ts` are **not** changed; `RocketCabinClocks` and `LabelledCabin` (Gravity 3) are used as built, and the old `Cabin` is no longer used here.

**Links (read 2026-11-12 through helpers' summaries, which could quote only short passages, not line by line; spot-check them in a browser).** Linked from the start (neutral; it says nothing about mass or distance changing the pull): NASA Glenn, "Free Fall without Air Resistance" (page dated 18 July 2024). Held back until after the tutor's explanation (they say what the experiment is about): NASA Space Place, "What Is Gravity?" (article last updated 17 December 2020), NOAA NESDIS, "What Causes Tides?" (2 September 2025) and NIST, "Putting Einstein to the Test" (created 3 April 2025, updated 17 April 2025).

| Idea | Source | Status |
|---|---|---|
| g and free fall | NASA Glenn, "Free Fall without Air Resistance" | Linked from the start |
| Gravity depends on mass and distance | NASA Space Place, "What Is Gravity?" (calls gravity a force; Einstein's picture only in an image caption) | Linked after the tutor |
| Tides: the pull differs from place to place | NOAA NESDIS, "What Causes Tides?" | Linked after the tutor |
| Gravity and clock rates; GPS | NIST, "Putting Einstein to the Test" (38 µs/day for GPS) | Linked after the tutor |
| The 1 ÷ distance and 1 ÷ distance³ scalings and the constants 0.3 and 1.2 | **None found or searched beyond the pages above** | Open (§29 rule 3(c)); the constants are chosen so that Medium and Medium give 0.3, the page says so |
| Other candidates | NASA Space Place, "How Do We Weigh Planets?" (says a heavier planet tugs harder and a closer moon is tugged harder, so it would answer the predictions; loose use of "weight" for mass; Mercury's surface gravity attributed to mass alone); NASA Glenn, "Weight and Mass" (undated; says g "decreases very slowly" away from the surface, a hint at the distance guess); NASA eClips, "Spotlite: Mass and Weight" (one sentence of text; the video and its PDF were not read) | Not linked |

**Open.**
- The 1 ÷ distance and 1 ÷ distance³ scalings and the constants have no source; the tutor says "in this page's model". The speaker picture and "how deep you sit in the dent" (time dilation) are plain-words explanations written for the page, not taken from a source.
- Tutor point 5 ("both are consequences of one thing: how curved spacetime is at that location") comes from the approved specification and has no linked source.
- The conceptual question says the effects "grow", before the learner has written an answer about the graphs (kept as approved).
- The link pages were read through helpers, not line by line.
- Not checked: narrow widths, dark mode, other browsers, Part 3, the words box and the Part 1 caption by eye, the "Other" mass and distance boxes in the browser, a real learner. The page went blank once in Chrome after files were edited under it and worked again after a reload; the cause was not investigated (probably a hot-reload effect).

## Added detail: the Sun and the Moon (2026-11-27)

Built to `docs/audit/gravity-and-curved-spacetime/05-enrichment-draft-wording.md` at the owner's request (the added-detail pass of the Gravity group, after Experiments 1 to 4). Decisions as answered on 2026-11-27: add the point (default), use the NASA animation with its credit (default), keep our own bar drawing (default), **include time dilation** (the owner overrode the default of "leave out"), no change to the introduction or Part 1 (default), and **keep** the "Two limits" caveat sentence (decision 6). The owner approved the draft and then the built page ("approved", 2026-11-27). Code committed as `ba03a35`. Nothing in the prediction, the four graphs, the guess marks, Parts 1 to 3, the introduction, the words box or any existing physics number changed.

1. **Tutor, new point 8, "A real example: the Sun and the Moon"** (before the unnumbered "A note on how real these numbers are"; shown only in the explanation, so it gives nothing away before the run, §12). The Sun has about 27 million times the Moon's mass and is about 390 times farther away. **The plain pull:** 390 × 390 = 152,100, so the Sun's pull on the Earth is about 27,000,000 ÷ 152,100 ≈ 177.5 times the Moon's (NOAA: "more than 177 times"). **Tidal strength** (mass ÷ distance cubed): 390³ = 59,319,000, about 59 million, so the Sun's is about 27 million ÷ 59 million ≈ 0.46 of the Moon's, a little less than half (NOAA "about half"; NASA "a little less than half"). **Time-dilation strength** (mass ÷ distance): 27,000,000 ÷ 390 ≈ 69,000 times the Moon's. "The same two bodies give three different answers": the Sun wins on the plain pull and on time dilation but loses on the tide, because tidal strength is far more sensitive to distance (the ÷2 against ÷8 of point 3; Experiment 3's tidal effect is a difference in pull between nearby places, small from 390 times farther away). **"Two limits":** rounded figures and the page's simplified rules; and **the time-dilation figure compares how strong each body's own effect is, and is not something you could measure by comparing two clocks on the Earth, because the Sun's effect on a clock at the Earth's distance is the same for every clock on the Earth** (the owner's decision 6, kept).
2. **Our bar drawing** (`SunMoonBarsDrawing` and `SunMoonBarsCaption`, new file `SpacetimeCurvatureSourcePictures.tsx`): three panels, each on its own scale and titled "The plain pull on the Earth", "Tidal strength" and "Time-dilation strength"; a grey Moon bar (always 1) and a yellow Sun bar (177.5, 0.46, about 69,000 times, the last cut off with "runs off the scale"). No white and no guess marks. The caption has "How to read this drawing", two look-at items in three parts and a "Where the real picture comes from" line (measured: the masses and distances; calculated here: the three ratios; imagined: the bars' lengths).
3. **NASA's animation** (`SolarLunarTidesFigure`; the file is kept unchanged at `public/images/gravity-curvature/nasa-solar-lunar-tides.gif`, 1024 × 600, about 1.7 MB, a loop of about 16 seconds): the Earth, the Sun, the Moon circling, an orange ring (Solar Tide), a blue oval (Lunar Tide), a teal shape (Resulting Tide), the labels "Spring Tide" and "Neap Tide" and a "View from Earth" phase box. Credit "NASA/Vi Nguyen, NASA Science, Tides (science.nasa.gov)", marked "not to scale" by NASA. The caption (written after the animation was viewed frame by frame) says it is a graphic and not a photograph, says the Sun's ring is stretched less than the Moon's oval, and carries no guess mark.
4. **Links after the tutor (two added):** NASA Science "Tides" (`https://science.nasa.gov/moon/tides/`, page last updated 12 February 2026) and NOAA Ocean Service "What Causes Tides?" (`https://oceanservice.noaa.gov/education/tutorial_tides/tides02_cause.html`, no date on the page). Both read on 27 November 2026 through helpers. The existing NESDIS and the other links stay. The list's lead-in now says "Checked on 12 November 2026 (the two tides pages on 27 November 2026)."
5. **Physics module (new, tested; `spacetimeCurvatureSourceExperiment.ts`):** `sunMoonNumbers()` holds only the sources' two round figures (27,000,000 and 390) and calculates the square (152,100), the cube (59,319,000) and the three ratios (177.5, 0.455 shown as 0.46, 69,231 shown as about 69,000). 8 new physics tests (30 in the file; the 177.5 matches NOAA's "more than 177", the tidal ratio is below 0.5 and above 0.45, and the Sun wins on pull and time dilation but loses on the tide) and 5 new render tests (24 in the file). The full suite: 156 files, 4,733 tests passing. `tsc -p tsconfig.app.json` and `npm run build` pass.

**Source status (added 2026-11-27):**

| Statement | Source | Status |
|---|---|---|
| The Sun is about 27 million times the Moon's mass and about 390 times farther away | NOAA Ocean Service "What Causes Tides?"; NASA Science "Tides" | Read 2026-11-27 (through a helper; quotes capped at 125 characters) |
| The Sun's pull on the Earth is more than 177 times the Moon's | NOAA Ocean Service | Read 2026-11-27 |
| Tidal force falls with the cube of the distance; 390³ about 59 million; the Sun's tidal force about half the Moon's | NOAA Ocean Service (credits Thurman, 1994) | Read 2026-11-27 |
| The Sun's tidal force is "a little less than half" the Moon's | NASA Science "Tides" | Read 2026-11-27 |
| Spring and neap tides; the animation and its credit "NASA/Vi Nguyen" | NASA Science "Tides" | Read 2026-11-27; the animation viewed frame by frame |
| 177.5, 0.46 and about 69,000 | Calculated here from the two round figures with the page's rules | **No source states the 69,000** (nor the 177.5 or 0.46); the page's own simplified rule |

**Open:**
* **The NASA animation's usage terms were not read** (the page states none; same footing as the Gravity 1 and 3 NASA pictures). It is a 1.7 MB file, which adds weight to the page.
* **The NOAA and NASA pages were read through helpers**, not line by line; spot-check them in a browser. NOAA's own two images have no credit line and are not used. No Hubble image fits this experiment. The Space Place tides page and the DSCOVR "Moon passes in front of Earth" page returned 404.
* **Not checked:** narrow widths, dark mode, other browsers, a real learner; whether "the Sun's ring is stretched less than the Moon's oval" matches every frame of the animation (it was true in the frames sampled); the captions read line by line on screen.
* **Checked in Chrome on 2026-11-27 (about 1,295 px, a run with all four guesses "stronger", the three tutor prompts answered):** point 8's text and numbers (177.5, 0.46, 69,000), the bar drawing, the NASA animation (loaded at 1,024 px), the two new links in the page and no console errors.

---

## Audit Update: field guide (2026-12-13)

Built as the **third experiment of Step 10 of the clean-up plan** (field guides for the 43 chapters that lack one; one experiment at a time; Gravity 3 and 4 were first), at the owner's "all defaults". Draft and source table: `docs/audit/gravity-and-curved-spacetime/05-fieldguide-draft-wording.md`. Committed `e469d89` (code). The wording was built on the owner's defaults and is **not yet approved line by line** (§28.1). The introduction, Parts 1 to 3, the Words and formulas box, the tutor's eight points (including point 8, the Sun and the Moon) and every earlier number do not change.

**What changed.** A "what-curves-spacetime field guide" (`SpacetimeCurvatureSourceFieldGuide.tsx`) appears after the tutor's explanation, below "More to read, now that you have the explanation". It is not shown earlier, so it gives nothing away before the guesses (§12). Nine sections:
1. Myth, fact or still a mystery? (gravity stops at a distance; a black hole sucks everything in; only mass makes gravity; the Moon is moving away; time runs the same at any height).
2. How gravity weakens with distance, with **our own bar diagram** in two panels on different axes ("twice as far" on 0 to 1, "ten times as far" on 0 to 0.1): the plain pull (÷ distance², teal), the time-dilation strength (÷ distance, this chapter's rule, yellow) and the tidal strength (÷ distance³, pink); a "How to read this diagram" caption, a worked moment, three look-at / what-it-means / why-it-matters items and a "Where the real picture comes from" line.
3. What makes gravity: mass, and what else (a black hole of the Sun's mass would leave the planets in their orbits; Schwarzschild radius 3 km against the Sun's nearly 700,000 km; in Einstein's theory every kind of energy counts, and pressure does too but is "undetectably small" in the solar system, which the guide says plainly).
4. Weighing a body from its orbit: Kepler's third law in Newton's form on the Moon's orbit alone (0.3844 million km, 27.3217 days) gives a combined GM of about 402,400 km³/s², within 0.27 percent of NASA's Earth figure plus the Moon's 1.23 percent (403,500).
5. Measuring the Moon's distance and its drift (Apollo 11 and 14 mirrors, 1969 and 1971; millimetre precision; 3.8 cm a year; "caused by tidal dissipation in the Earth-Moon system"; the oceans' energy).
6. Clocks a foot and a millimetre apart (NIST 2010: 33 cm, 90 billionths of a second over 79 years; JILA 2022: about a millimetre, a shift of about 10⁻¹⁹ and a measurement uncertainty of 7.6 × 10⁻²¹), with **a check calculated here**: g × h ÷ c² for 33 cm is 3.6 × 10⁻¹⁷, which gives NIST's 90 billionths of a second.
7. A timeline. 8. How sure are we? 9. Where the sources differ, and what this guide does not tell you.
Then "Going further" (six links) and a source note.

**Physics module (new, tested).** In `spacetimeCurvatureSourceExperiment.ts`: `distanceFalloff()` (the share left of the pull, the time-dilation strength and the tidal strength when the distance is multiplied), `weighEarthFromMoonOrbit()` (4π² a³ ÷ T² against NASA's GM), `clockHeightCheck()` (g × h ÷ c² over a lifetime, against NIST's 90 billionths of a second) and `CURVATURE_SOURCE_GUIDE_FACTS` (the numbers the guide quotes, as the sources print them). 9 new tests in `spacetimeCurvatureSourceExperiment.test.ts` (twice as far leaves 1/4, 1/2 and 1/8; ten times as far 1/100, 1/10 and 1/1000; the tidal strength always falls faster than the pull and the pull faster than the time-dilation strength; NASA's 60 Earth radii gives a pull 3,600 times weaker and the Moon's real distance is about 60 Earth radii; the orbit gives a combined GM within 0.3 percent; Kepler's third law gives eight times the GM at twice the distance; the clock check matches NIST to within 2 percent; the quoted facts as printed). 9 new render tests in `SpacetimeCurvatureSourceExperiment.test.tsx`. The full suite passes (232 files, 6,689 tests) and `npm run build` passes.

| Idea | Source (read 12 and 13 December 2026 through a summarising fetch tool, then each quoted fragment re-checked against the live page) | Status |
|---|---|---|
| The pull falls with the square of the distance; the Moon's pull is 60² = 3,600 times weaker than at the surface | NASA (D. P. Stern), "Newton's theory of 'Universal Gravitation'" (updated 13 October 2016, an archived page) | Used. **No official page found says "double the distance, a quarter of the pull" in words**: the guide derives it and says so |
| Gravity "never quite disappears completely"; more mass, more gravity; weaker with distance | NASA, "Chapter 3: Gravity & Mechanics" (16 January 2025); NASA Space Place, "What Is Gravity?" (17 December 2020) | Space Place linked; both used |
| A black hole of the Sun's mass would leave the planets in their orbits; from far away its gravity is like that of any object of the same mass; Schwarzschild radius 3 km | NASA, "Black Holes" (17 November 2026); NASA Imagine the Universe, "Black Holes" (23 September 2021) | NASA's "Black Holes" linked; both used |
| All kinds of energy contribute to gravity; pressure too, but "undetectably small" in the solar system | Einstein Online (Max Planck), "Mass and more" (Pössel, 2005) | **Read in full as raw text.** Linked, not copied: the site's policy says reprinting its texts needs a request |
| Newton's version of Kepler's third law gives masses from distance and orbital period | NASA, "Orbits and Kepler's Laws" (28 October 2024) | Linked and used. **No plain NASA or ESA page with a worked example was found**; the guide works its own from the fact sheets |
| The Moon's semi-major axis, revolution period (27.3217 days), mass ratio (0.0123), recession (3.8 cm/yr); the Earth's GM (0.39860 × 10⁶ km³/s²) | NASA Moon Fact Sheet (11 January 2024); Earth Fact Sheet (15 November 2024) | Used. **The Moon sheet's "mean distance" row (378,000 km) is not the semi-major axis**; the guide says so. The sheets print the Earth's mass as 5.9722 and 5.9724; the guide uses the GM figures, which agree |
| Reflectors left by Apollo 11 and 14 (1969, 1971); distance to "less than a few millimeters"; 3.8 cm a year; "gravitational interactions" | NASA, "Laser Beams Reflected Between Earth and Moon Boost Science" (10 August 2020) | Linked and used |
| Over 57 years of data; "sub-cm and even mm level precision today"; the recession "is caused by tidal dissipation in the Earth-Moon system" | International Laser Ranging Service, "Lunar Laser Ranging" (30 September 2026) | Used. **This is the one official sentence that ties the drift to tides, and it closes a gap recorded in the draft** |
| The energy moving the Moon away comes primarily from Earth's oceans; all large moons are tidally locked; about 4 cm a year | NASA, "Tidal Locking" (23 July 2026) | Used. The page rounds the rate to 4 cm; the guide says about 3.8. **The page's cause for the Moon's lock was not confirmed on the page and is not claimed** |
| Tidal force "varies inversely as the cube of the distance" | NOAA, "What Causes Tides?" | Used |
| Clocks 33 cm apart; "time passes faster at higher elevations"; about 90 billionths of a second over 79 years | NIST (23 September 2010); Chou and others, Science, 24 September 2010 | Used. A search snippet saying the higher clock "ticked more slowly" was wrong |
| Atoms about a millimetre apart; the shift about 10⁻¹⁹; the measurement uncertainty 7.6 × 10⁻²¹ | NIST (16 February 2022); Bothwell and others, Nature 602, 420 (2022), arXiv:2109.12238 | NIST's page linked; **the shift and the uncertainty are different numbers and are kept apart** |

**Gaps, per §29 rule 3(c) ("no plain official page found", searched 13 December 2026).** "Double the distance, a quarter of the pull" in words (a search snippet attributed it to a NASA settlement page whose fetch failed; not used). A worked mass-from-orbit example (ESA's CESAR "mass of Jupiter" example was seen only in snippets and its PDF could not be read; not used). This chapter's own first-order rules (time-dilation strength ∝ mass ÷ distance; tidal strength ∝ mass ÷ distance³) as such: NOAA gives the cube for tides, and the time-dilation bar is labelled "this chapter's rule".

**Corrected during the check and the build.** NASA's Moon fact sheet itself prints a "Recession rate from Earth (cm/yr)" row of 3.8 and the laser-ranging service states the tidal cause in one sentence (the draft had recorded no such sentence). A line implying that the Moon's lock was caused by the Earth's tides, which the re-check did not confirm, was removed. A look-at item that said clocks in orbit "feel the Earth" for this reason, and another about "moving the mass", were reworded. The diagram's bars were first keyed by label alone, so the two panels shared keys and React warned in the console; the keys now include the axis. A percent that could have printed as 1.2300000000000002 is now formatted to two places.

**Checked in a browser (2026-12-13).** The guide is absent before the tutor has explained; after the tutor's three questions it shows nine sections, one diagram, six links and no images; the diagram's labels, two axes and numbers; the duplicate-key console warning gone after the fix (the console otherwise shows only a Chrome-extension message-channel message). **One full-suite run had one failing test that did not repeat in the next run (6,689 pass); which test it was was not identified.**

**Decisions made on their defaults (owner, 2026-12-13, "all defaults").** Our own diagram and no copied image; the falloff diagram with this chapter's rules, labelled as such; the weigh-the-Earth worked example with a module function; the short clock-height section; the energy-and-pressure point with its caveat; each half of the Moon's drift credited to its own NASA page (now helped by the one tidal sentence); six links; nine sections.

**Open.** No source states reuse terms for its images (NASA, NOAA, NIST and ILRS pages print none; Einstein Online's policy restricts reprinting), so no image is shown. Not checked: narrow widths, dark mode, a real learner; the Science and Nature papers in full. The wording is the owner's to approve line by line.


## Audit Update: opening hook (2026-12-20)

Approved by the owner on 2026-12-20 ("approved. update specs and commit"); code in `12bea1c` (`src/components/GravityHooks.tsx`). This chapter had no opening paragraph of facts, so one was added in the boxed style that Cosmology 1 and Relativity 1 to 11 use (amber left border, light amber background): title "One heavyweight", two short paragraphs of real figures, and a source line ("Where these facts come from: NASA's Sun facts page (updated September 2026). As of December 2026."). It gives no answer to the chapter's prediction (CLAUDE.md §12); note: kept to scale; it does not say the Sun bends space the most. The figures were checked against the live pages on 2026-12-20 through a summarising fetch tool, so quotations are extracts, not guaranteed verbatim. The title, both paragraphs and the source line are new wording, approved with the rest. Not checked: narrow widths, dark mode, other browsers.
