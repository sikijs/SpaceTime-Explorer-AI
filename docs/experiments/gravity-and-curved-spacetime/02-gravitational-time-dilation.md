# Gravity and Curved Spacetime — Experiment 2: Does Gravity Change Time?

**Status: built, complete-flow tested, and reviewed against this specification (`CLAUDE.md` §21 Steps 9–10).** Physics model, tests, interface, prediction, results panel, and AI tutor are built and wired into the guided journey (`src/physics/gravitationalTimeDilationExperiment.ts`, `src/physics/gravitationalTimeDilationExperiment.test.ts`, `src/components/GravitationalTimeDilationExperiment.tsx`, `src/components/GravitationalTimeDilationTutor.tsx`, `src/App.tsx`). The tutor follows the predict → observe → explain pattern used throughout the app. See "Implementation Notes" below for what the review found and fixed. The owner's line-by-line wording approval (`CLAUDE.md` §28.1) is complete (2026-09-25); the only change made during that review was to the introduction's "What we assume" explanation of "strength," which the owner found unclear in its first draft — see the updated Introductory text below.

**Gravity 7 pass, 2026-12-02 (built; see "Audit Update: Gravity 7 pass (2026-12-02)" at the end).** Adds tutor points 5 and 6, a nine-section field guide after the tutor, more links and Words entries. The 2026-11-26 added detail is recorded there as approved by the owner. Parts 1 to 3, the guess marks and the physics model's run are unchanged.

**Scope note, 2026-11-27.** The tutor now has a collapsed "Going deeper" box (see "Added detail: Going deeper box (2026-11-27)" at the end). It covers worldlines, geodesics, the metric and tidal effects. **Where it differs from "Not introduced", "AI Tutor Behavior" and Success Criterion 6 above, the owner's decision of 2026-11-27 wins**, for that box only; the rest of the page keeps those limits.

**Audit update, 2026-11-12 (built; see "Audit Update (2026-11-12)" at the end).** The page is rebuilt to the newer rules: four Parts, Part 1 fixed at strength 0.3 with the strength choice in Part 2, a white ring marker, Start over, a words box, links and a tutor that marks the guess. Where the Audit Update and the older sections (Learner Controls, Prediction Activity, Experiment Behavior, Results Display, AI Tutor Behavior) differ, **the Audit Update wins**. The physics model is unchanged.

The five open questions from the Stage 2 proposal conversation were settled by the owner and are folded into this draft (see "Decisions Confirmed" below).

## Implementation Notes

The final review against this specification (§21 Step 10) found and fixed one gap:

1. **The required tick-count-vs-time graph was missing entirely.** This specification's Display section calls for "a graph of tick count vs. floor-clock time for both clocks overlaid, drawn progressively as the run plays," but the original implementation only showed the two clocks' live tick counts, no graph. Fixed: added an SVG line chart (in the live display area, alongside the clock cards, matching Experiment 1's placement) plotting both clocks' tick counts — a solid line for the floor clock and a dashed line for the ceiling clock, drawn progressively in step with the running animation.

Two further, smaller fixes made in the same pass, not counted as spec gaps: the floor and ceiling clock cards were restyled from two side-by-side cards into one bordered container (ceiling on top, floor on bottom, divided by a dashed line) to read more like "one cabin, two positions," matching the Display section's framing of a single rocket cabin rather than two independent boxes; and the introduction's "Your job" line was written as "Watch both clocks and compare how many ticks each one registers" rather than this specification's original "Before you watch, predict: will the two clocks tick at the same rate, or different rates?" — deliberately, following the same precedent set by Experiment 1's own implementation (its "Your job" line is observation-focused, since the prediction itself is asked for explicitly in the separate "Make a prediction" section below the introduction, not duplicated in the introduction's own text).

After wording approval, the owner asked for one further fix: the tutor's explanation used "redshifted" and "redshift" without ever defining the term in plain language, contrary to `CLAUDE.md`'s header instruction that every specialized term be defined before use. Fixed: the tutor's first explanation point now defines redshift in everyday terms (a wave arriving "stretched out," with the name's origin in visible light shifting toward red) before using the term, in `src/components/GravitationalTimeDilationTutor.tsx`.

The owner then asked for the tutor's explanation to go into more detail. Added: a "A worked example" paragraph, inserted between the existing redshift explanation and the equivalence-principle paragraph, walking through a concrete 1g, 10-meter-cabin case (the cabin's speed increasing by ~9.8 m/s between two ticks sent one second apart, so the second tick arrives about 1.09×10⁻¹⁵ seconds later than the first, relative to when they were sent). This reinforces, without contradicting, the existing point that the real effect is too small to notice directly. Approved by the owner and added to `src/components/GravitationalTimeDilationTutor.tsx`.

The owner then asked whether the tutor should distinguish this effect from Experiment 4's (motion-based) time dilation, to prevent learners from conflating the two. Added: "A note on 'time dilation'" (two paragraphs), inserted between the equivalence-principle paragraph and "3. This is real," contrasting Experiment 4's effect (symmetric, from relative motion — each clock looks slow from the other's point of view) with gravitational time dilation (one-way, from position in a field that has a shared "up"/"down" direction — the floor clock genuinely runs slower for every observer). Approved by the owner and added to `src/components/GravitationalTimeDilationTutor.tsx`.

The owner then asked, after reading the explanation, why the redshift happens at all given that both clocks share the same acceleration, and asked for the answer with simple math and a daily-life example. Added: two further blocks, inserted between the existing redshift explanation and "A worked example" — "Why does the acceleration cause this stretching?" (a five-step numbered derivation of the fractional shift `a × h / c²` from light's transit time `h/c` and the speed the cabin gains during that transit, since light's speed doesn't depend on the emitter's speed) and "A daily-life picture" (a horn honked at an accelerating drone, where sound must keep catching up to a target that keeps getting faster). Approved by the owner and added to `src/components/GravitationalTimeDilationTutor.tsx`. The owner then asked for the five-step derivation verbatim as first drafted in conversation, rather than the condensed paragraph originally implemented; the paragraph was replaced with an ordered list using that exact wording.

A later, project-wide request (2026-09-29): a "Why even ask this" paragraph was added to the introduction, above, grounding the question in the everyday assumption that height doesn't affect timekeeping. Approved by the owner as written (`CLAUDE.md` §28.1, 2026-09-29).

## Overview

Experiment 1 of this phase ("The Equivalence Principle") showed the learner that a ball dropped in a cabin at rest under gravity, and a ball dropped in a cabin accelerating through deep space, move identically — so a sealed observer can't tell the two situations apart.

This experiment applies that same discovery to clocks instead of a falling ball. It reuses the Experiment 1 rocket cabin, now with one clock at the floor and one at the ceiling, and shows that the ceiling clock runs faster than the floor clock purely because the cabin is accelerating. By the equivalence principle the learner already found, the same must then be true for two clocks at different heights in a real gravitational field, with no motion or acceleration involved at all — a clock closer to a planet's surface runs slower than a clock higher up. This is **gravitational time dilation**.

This experiment uses a first-order approximation (see "Simplifying Assumptions"), not the full general-relativistic treatment, and says so explicitly to the learner.

---

## Learning Objective

After this experiment, the learner should understand:

1. Two identical clocks in the same accelerating rocket cabin, one at the floor and one at the ceiling, do not tick at the same rate — the ceiling clock runs faster.
2. This happens because a signal (light) sent from the floor to the ceiling takes time to arrive, and during that time the cabin keeps speeding up — so by the time the signal reaches the ceiling, the ceiling is moving away from where the floor was when the signal was sent. This stretches the signal to a lower frequency: a **redshift**.
3. By the equivalence principle (Experiment 1), the same effect must happen for two clocks at different heights sitting still in a real gravitational field: the lower clock runs slower, the higher clock runs faster. This is called **gravitational time dilation**.
4. This is a real, measured effect — GPS satellites have to correct for it to stay accurate.
5. This experiment only shows the first-order size of the effect, using an exaggerated abstract control, not the exact general-relativistic formula.

---

## Physical Situation

The same sealed, windowless rocket cabin from Experiment 1, in deep space with no gravity, accelerating at a constant rate. This time the cabin holds two identical clocks, fixed in place: one at the floor, one at the ceiling, separated by height `h` along the direction the rocket is accelerating.

At simulated time `t = 0`, the floor clock sends a light pulse "tick" upward to the ceiling clock, and both clocks otherwise run continuously. Because the cabin is accelerating the whole time each pulse is in transit, each pulse arrives at the ceiling more redshifted (stretched to a lower frequency) than the last — so, counted over the run, the ceiling clock registers more ticks than the floor clock in the same span of the floor clock's own time.

### Simplifying assumptions (must be stated to the learner, in plain language)

- This experiment uses only the **first-order approximation** for the effect (see Physics Model below), not the exact general-relativistic (Rindler-coordinate) treatment, which is more subtle — the exact treatment gives different proper accelerations to different points of a single "rigid" accelerating body, which is itself a non-obvious complication this experiment avoids.
- The acceleration is constant over the whole run, as in Experiment 1.
- The control the learner adjusts is an abstract, exaggerated stand-in for the real `acceleration × height / c²` combination (see "Learner Controls"), not a realistic value — with real numbers (Earth gravity, a few meters of height) the effect is far too small to show (around 1 part in 10 quadrillion).
- This experiment is non-relativistic in the sense that nothing here moves close to `c`; the effect comes from acceleration and light-signal timing, not from Experiments 1–11's velocity-based time dilation.

### Not introduced

The exact (Rindler-coordinate) formula for accelerating frames, gravitational redshift's exact general-relativistic formula, curved spacetime or geodesics, black holes, the Pound–Rebka experiment by name, or how GPS's correction is actually computed. These are candidates for later experiments in this phase, not this one.

---

## Physics Model

A single shared calculation applied to the light signal sent from floor to ceiling, using the standard first-order ("Einstein's elevator") argument: a pulse sent from the floor arrives at the ceiling redshifted because the cabin has sped up during the pulse's transit time.

```typescript
// src/physics/gravitationalTimeDilationExperiment.ts
export function runGravitationalTimeDilationExperiment(
  strength: number   // dimensionless a*h/c^2, the exaggerated learner-facing control; 0 < strength < 1
): GravitationalTimeDilationExperimentResult

export function tickCountAt(
  experiment: GravitationalTimeDilationExperimentResult,
  elapsedFloorSeconds: number,   // elapsed time as measured by the floor clock; must be >= 0
  clock: 'floor' | 'ceiling'
): number
```

```
frequencyRatio (ceiling received / floor emitted) = 1 - strength      // strength stands in for a*h/c^2
tickCount('floor', t)   = t                                            // floor clock is the reference
tickCount('ceiling', t) = t / frequencyRatio                           // ceiling ticks faster
```

`strength` is the single dimensionless input; there is exactly one formula, applied to derive both clocks' tick counts, the same "one shared formula" pattern established by Experiment 1 — the point again being that nothing here treats the ceiling clock differently in kind, only in position. `GravitationalTimeDilationExperimentResult` holds `strength` and `frequencyRatio`; tick counts are computed on demand via `tickCountAt`, following the pattern established by Experiment 3's `movingClockStateAt` and Experiment 1's `ballHeightAboveFloorAt`. Structured independently of any UI, per `CLAUDE.md` §9.

---

## Learner Controls

- **Strength**, an abstract dimensionless stand-in for `acceleration × height / c²`, presented as presets **0.1**, **0.3**, **0.6**, or **Other** (a custom value from 0.05 to 0.9). Framed to the learner as "how strong the effect is," not as a real acceleration or height — the introduction must say plainly that this is exaggerated far beyond anything a real building or rocket would produce, so the effect can be seen at all.

---

## Prediction Activity

Before the cabin runs, the learner is shown the same sealed cabin as Experiment 1, now with a clock marked at the floor and a clock marked at the ceiling, and asked:

> Two identical clocks sit in the same accelerating rocket — one at the floor, one at the ceiling. Do you think they'll tick at the same rate, or at different rates?

Choices: "The same rate" / "Different rates." Not scored. The run control is disabled until a prediction is entered, matching Experiments 1–11.

---

## Experiment Behavior

### Introductory text (as approved by the owner, `CLAUDE.md` §28.1)

> **The question.** In Experiment 1 you saw that a ball falls the same way whether you're sitting still under gravity or accelerating through empty space. Now let's ask about clocks instead of balls: if two clocks sit at different heights in that same accelerating rocket, do they tick at the same rate?
>
> **Why even ask this.** In everyday life, a clock on your kitchen counter and a clock on a high shelf are assumed to tick at exactly the same rate — height seems completely irrelevant to timekeeping. This experiment checks whether that assumption survives once we apply Experiment 1's discovery — that gravity and acceleration are indistinguishable — to clocks instead of a falling ball.
>
> **What happens.** The same rocket cabin from before, this time with one clock fixed to the floor and one fixed to the ceiling. As the rocket accelerates, we'll count how many ticks each clock registers.
>
> **Your job.** Watch both clocks and compare how many ticks each one registers.
>
> **What we assume.** "Strength" stands in for two real things combined: how hard the rocket accelerates, and how far apart the floor and ceiling clocks are. The bigger the strength, the bigger the difference between the two clocks. A real rocket or building would need a strength far too small to see, so here it's exaggerated so you can actually watch it happen. This experiment uses a simplified, first-order version of the real physics, not the full exact treatment.

### Display

The rocket cabin from Experiment 1, now showing a floor clock and a ceiling clock with running tick counters, plus a graph of tick count vs. floor-clock time for both clocks overlaid, drawn progressively as the run plays (same presentation pattern as Experiment 1's height-vs-time graph).

### Run

Both clocks animate simultaneously, using the same simulated-time-to-real-time playback approach as Experiments 1–11 (playback speed must not change the physical result, per `CLAUDE.md` §11).

---

## Results Display

- The chosen strength value and the resulting frequency ratio.
- Floor and ceiling tick counts at the end of the run (ceiling ahead).
- The learner's prediction, shown beside the actual result.
- A plain-language statement connecting the result back to the equivalence principle: since acceleration and gravity are locally indistinguishable (Experiment 1), a clock lower in a gravitational field must likewise run slower than one higher up — gravitational time dilation.
- One sentence noting this is a real, measured effect: GPS satellites correct for it to stay accurate.

---

## Expected Observations

1. For every tested strength, the ceiling clock registers more ticks than the floor clock over the same run.
2. Increasing strength increases the gap between the two clocks' tick counts.
3. At the lowest available strength, the two clocks are close but still visibly different — there is no "off" setting where they match exactly.

---

## Expected Learner Understanding

The learner should be able to say: "In an accelerating rocket, a clock at the ceiling ticks faster than a clock at the floor, because a light signal sent upward arrives redshifted — stretched to a lower frequency — since the cabin keeps speeding up while the signal is in transit. Because gravity and acceleration are locally indistinguishable, the same thing must happen in a real gravitational field: a clock closer to the ground runs slower than a clock higher up. This is gravitational time dilation, and it's real — GPS satellites have to correct for it."

---

## New Concepts Introduced

1. **Gravitational time dilation**, named and defined in plain language: clocks at different heights in a gravitational field tick at different rates, purely from gravity, with no motion involved.
2. **Redshift**, defined in plain language: a signal arriving stretched to a lower frequency than it was sent at — here, because the receiver is moving away from where the sender was at the moment of sending.

---

## Relationship to Previous Experiments

- Directly extends Experiment 1: reuses its cabin and its central conclusion (gravity and acceleration are locally indistinguishable) as the reasoning step that turns "clocks in an accelerating rocket differ" into "clocks in a gravitational field differ."
- Echoes Experiments 3–4's "compare two clocks, look at the tick-count ratio" structure, but the cause here is acceleration/gravity, not relative velocity — a different mechanism producing a similarly-shaped effect, which the tutor should distinguish explicitly so the two are not confused.
- Reuses the "abstracted, exaggerated control" pattern from Experiments 3–6 (speed as a direct fraction of `c`) rather than realistic units, for the same reason: the real effect is unobservably small at human scales.

## Relationship to Later Experiments

None approved. This experiment is expected to motivate a later experiment on curved spacetime itself (e.g., why gravitational time dilation implies spacetime is curved, not just that clocks disagree) and possibly a dedicated GPS or black-hole application experiment. Not proposed or approved yet.

---

## Required Physics Tests

1. `frequencyRatio` equals `1 - strength` exactly, for a range of `strength` values.
2. `tickCountAt(experiment, t, 'floor')` equals `t` exactly.
3. `tickCountAt(experiment, t, 'ceiling')` is greater than `tickCountAt(experiment, t, 'floor')` for every `t > 0` and every valid `strength`.
4. Increasing `strength` increases the gap between `tickCountAt(..., 'ceiling')` and `tickCountAt(..., 'floor')` at a fixed `t`.
5. `strength <= 0` or `strength >= 1` is rejected or otherwise defined as an explicit edge case — exact behavior decided during implementation and documented in the test.
6. Deterministic across repeated calls; independent of any UI or animation state.

---

## AI Tutor Behavior

Follows the predict → observe → explain pattern of Experiments 1–11:

- **Before the run:** helps the learner form a prediction; does not reveal the answer.
- **During the run:** silent.
- **After the run:**
  1. Observation: "Look at the two tick counts. Are they the same, or different?"
  2. Prediction comparison: the learner's predicted outcome beside the actual one.
  3. Conceptual question: "Why do you think the ceiling clock ran faster than the floor clock, if both clocks are identical and experience the same acceleration?"
  4. Explanation: (1) a light signal sent from the floor takes time to reach the ceiling, and the cabin keeps speeding up during that time, so each signal arrives redshifted — stretched to a lower frequency — which is why the ceiling counts more ticks; (2) by the equivalence principle from Experiment 1, the same must be true for two clocks at different heights in a real gravitational field with no acceleration at all — this is gravitational time dilation; (3) this is a real, measured effect that GPS satellites correct for.
  - The tutor must not explain the exact (Rindler-coordinate) formula, curved spacetime, geodesics, or how GPS's correction is actually computed — out of scope for this experiment.

---

## Decisions Confirmed

The following were raised at proposal stage and confirmed by the owner (2026-09-25):

1. **Physics scope** — use only the first-order weak-field approximation, stated plainly to the learner as an approximation, rather than the exact Rindler-coordinate treatment. Confirmed (Claude's recommendation, accepted).
2. **Control units** — an abstracted dimensionless `strength` control (standing in for `a·h/c²`) rather than realistic units, matching Experiments 3–6's precedent. Confirmed (Claude's recommendation, accepted).
3. **Real-world hook** — keep a single sentence noting GPS satellites correct for this effect; no further detail (no Pound–Rebka, no explanation of how the correction works). Confirmed (Claude's recommendation, accepted).
4. **Title** — "Does Gravity Change Time?", replacing the working title "Higher or Lower: Does Gravity Change Time?" which the owner found unclear. Confirmed.
5. **Terminology** — introduce "redshift" as a named, defined term. Confirmed.

---

## Success Criteria

1. The physics model uses one shared formula for both clocks, with no independent "floor version" and "ceiling version" of the calculation.
2. The learner predicts before the run; the run control requires a prediction.
3. The results make visible, numerically and visually, that the ceiling clock runs faster than the floor clock, and that the gap grows with `strength`.
4. The learner can state gravitational time dilation in their own words after the tutor conversation, connecting it back to the equivalence principle from Experiment 1.
5. The introduction and tutor state plainly that this uses an exaggerated control and a first-order approximation, not the exact theory.
6. No curved spacetime, geodesics, black holes, or general relativity's field equations appear — this experiment only extends the equivalence principle to clocks.

## Audit Update (2026-11-12)

Built to `docs/audit/gravity-and-curved-spacetime/02-draft-wording.md` ("all defaults" from the owner on 2026-11-12 to the eleven questions of `02-gap-report.md`, and "all approved" to the draft's ten questions). The physics model and its approved numbers do not change.

**What changed.**
- **Layout.** Introduction, "Want to know more?", a collapsed "Words and formulas" box; then Part 1 "Predict, then watch" (amber), Part 2 "Now try it yourself" (pink), Part 3 "The results" (teal) and Part 4 "The tutor" (blue), each with a "What we are about to do" lead. Parts 2 to 4 appear after Part 1's run has finished.
- **Part 1** is fixed at strength 0.3 (the preset the page opened on). The strength choice (0.1, 0.3, 0.6, Other 0.05 to 0.9) moved to Part 2, which opens on 0.6. ("Other" was any value above 0 and below 1; it now matches its 0.05 to 0.9 placeholder.)
- **Graph.** A legend (Floor clock: solid indigo line; Ceiling clock: dashed amber line), axis titles ("Ticks counted", "Time on the floor clock (s)"), "Floor clock" and "Ceiling clock" written beside the line ends, and a dark ground. The shared clock panel (`RocketCabinClocks`) is **unchanged**: Gravity 5 uses it, and uses `RUN_DURATION_FLOOR_SECONDS`, which is now defined in the physics module and re-exported by the component.
- **The guess mark.** After the run has finished, a white ring around the two line ends, joined to a white "YOUR GUESS (a marker only): ..." box above the plot. The ring is in the same place for either guess, since a yes or no has no size. The caption says it is only a marker.
- **Drawing A (Part 2).** The floor line (the same for every strength) in indigo, the ceiling line for the learner's strength dashed pink, and Part 1's ceiling line (strength 0.3) thin grey. The tick axis is fixed at 0 to 25 for the three presets (the largest total, at 0.6, is 25.00) and stretches in steps of 25 for a larger "Other" strength, with a note saying so. A "Runs so far" list and its own caption.
- **Captions** for the Part 1 graph and Drawing A each have a worked moment, "what to look for" items in three parts (Look at, What it means, Why it matters) and a "Where the real picture comes from" line. That line says the gap is built into one formula and is not a measurement.
- **Results (Part 3)** show the strength and frequency ratio, both tick totals after 10 s with a "your guess" tag, and "1.43 ticks for every 1". Removed: the "You predicted / What actually happened" pair and the two sentences naming gravitational time dilation and GPS (the tutor now says both). No check-up or setting-following table (the ratio would be compared with its own formula, and the strength only moves the lines).
- **Start over** is always visible, greyed out until there is a guess or a run and while the clocks run. It replaces "Run Again". Once the clocks start, the page says the guess is locked.
- **Tutor.** The observe step points to the graph and the white marker; the compare step no longer states the outcome; the explanation opens with "Your guess, marked." (matched or not, in plain words), says "In this simplified model" for the ratio, computes the 1.09×10⁻¹⁵ worked example from the module (the old "cabin speed is zero" step is dropped), refers to "Relativity Experiment 3, the moving clock" (it said "Experiment 4"), and ends with a line pointing to Part 2. The "no matter who's watching ... everyone agrees" paragraph is unchanged.
- **Introduction.** A "How this page is laid out" paragraph (before the first mention of a Part), a definition of a tick, a "Your guess and the real pictures" paragraph, a "Some new words" line and an added assumption (identical clocks, steady push). "Why even ask this" no longer says height "seems completely irrelevant". After the owner's request on 2026-11-12, a new "What 'strength' means" paragraph and a second paragraph (a volume-knob comparison; push × distance ÷ the speed of light squared; no unit, between 0 and 1; the real value for 1g with clocks 10 m apart, about 1.09×10⁻¹⁵, roughly one part in a thousand million million) replace the old first "What we assume" bullet. That bullet said "the bigger the strength, the bigger the difference between the two clocks", which hinted at the answer (§12). The words box's "Strength" entry was reworded to match.

**Physics module (new, with tests; `gravitationalTimeDilationExperiment.ts`).** `actualOutcome()` (moved in from the component), `guessMarkerFor`, `markGuess`, `ceilingTicksPerFloorTick` (moved out of the tutor), `tickAxisTop`, `worked1g10mStrength`, `workedNumbers` and `RUN_DURATION_FLOOR_SECONDS`: 8 new tests (19 in the file). The page also has 15 render tests (`GravitationalTimeDilationExperiment.test.tsx`). The full suite is 2,789 tests.

**Links (read 2026-11-12 through helpers' summaries, not line by line; spot-check them in a browser).** Linked from the start (neither says anything about gravity, height or relativity): NASA JPL, "What Is an Atomic Clock?" (19 June 2019) and NIST, "How Do Atomic Clocks Work?" (created 22 August 2024, updated 21 August 2026). Held back until after the tutor's explanation (they say what the experiment is about): NASA Chandra, "Einstein's Theory of Relativity, Critical For GPS, Seen In Distant Stars" (22 October 2020; no number for the GPS correction) and NIST, "Putting Einstein to the Test" (created 3 April 2025, updated 17 April 2025; it gives 7, 45 and 38 microseconds a day for GPS).

| Idea | Source | Status |
|---|---|---|
| How a clock keeps time | NASA JPL; NIST "How Do Atomic Clocks Work?" | Linked from the start |
| Gravity and clock rate; GPS clocks corrected for relativity | NASA Chandra (no number); NIST "Putting Einstein to the Test" | Linked after the tutor |
| Size of the GPS correction (38 µs/day) | NIST "Putting Einstein to the Test" (the page's own figure) | Sourced; **not computed here**, and the tutor gives no number. No official page with the derivation was found |
| Other candidates | NASA Goddard "Blueshift" page (HTTP 404); a NIST paper (`tf.nist.gov/general/pdf/2444.pdf`) and Ashby's paper on relativity in GPS (seen in search results, not fetched); NIST "Atomic Clocks: A Powerful Tool for Science" (leaks the answer in its image text, so not linked); NIST "Mapping the Earth" (not fetched) | Not linked |
| Original paper for the effect | none | The page uses no measured result |

**Facts that may change.** The worked example uses g = 9.8 m/s² (the rounded value) and c = 299,792,458 m/s.

**Open.** The tutor's "no matter who's watching ... everyone agrees" claim has no source check. The source pages were read through helpers and not line by line. Not checked: narrow widths, dark mode, other browsers, Gravity 5 by eye (it is covered by its tests and the type check only), and a real learner.

## Audit Update: added detail (2026-11-26)

Built at the owner's request, committed `6c56d4a`, to `docs/audit/gravity-and-curved-spacetime/02-enrichment-draft-wording.md` (the pattern of Gravity 1's `01-enrichment-draft-wording.md`). The wording is **not yet approved line by line** (§28.1). The physics model, its numbers, the guess marks, Parts 1 to 3 and the Words box do not change.

**What changed.**
- **Introduction.** A new "What Experiment 1 showed" account (the sealed box on the ground and in a rocket, both looking the same from inside, with a lift as the daily-life example); a rewritten "Why even ask this" that says why the rocket is the easy case and why what holds there must hold under gravity; a labelled setup drawing (cabin, floor clock, ceiling clock, gap, rocket flame, push arrow) with a full caption; and "Why clocks make a good test" (one NIST clock keeps time to within 1 second in about 3.7 billion years). None of it says what the clocks do (§12).
- **Tutor.** A new point 4, "A real test, one step up a staircase": NIST, 2010 (two aluminum-ion clocks, one raised 33 cm, the higher one ran slightly faster, about 90 billionths of a second over a 79-year lifetime) and JILA, 2022 (about 1 mm across one cloud of ultracold atoms, the lower atoms ticked more slowly), with a staircase drawing and a caption whose "Where the real picture comes from" line separates what was measured from what was imagined.
- **Links after the tutor.** NIST, "Pair of Aluminum Atomic Clocks Reveal Einstein's Relativity at a Personal Scale" (23 September 2010) and JILA, "JILA Atomic Clocks Measure Einstein's General Relativity at Millimeter Scale" (16 February 2022).
- **Clock box.** `RocketCabinClocks` now has a dark background with light text. This **replaces** the earlier note above that the shared clock panel is unchanged: Gravity 5 uses the same component, so its clock box is dark too.

**Tests.** Four new render tests in `GravitationalTimeDilationExperiment.test.tsx` (19 in the file): the NIST figures, the JILA result, the setup drawing's labels and caption, the staircase drawing's labels and numbers. No physics-module code was added.

| Idea | Source | Status |
|---|---|---|
| A clock raised 33 cm ticks faster; 90 billionths of a second in 79 years | NIST release, 23 September 2010 | Linked after the tutor; read through a helper on 2026-11-26 |
| Two regions about 1 mm apart tick at different rates | JILA release, 16 February 2022 | Linked after the tutor; read through a helper on 2026-11-26 |
| Pound-Rebka tower experiment (1959) | none | **No page could be read** (APS and Harvard pages returned 403). Not mentioned on the page (§29 rule 3(c)) |
| A photograph or licensed picture | none | None embedded: the NIST collage mixes in third-party photos of unknown origin, the NIST image is a small cartoon, and the other candidates are credited to Nature or the Smithsonian |

**Open.** Pound-Rebka has no source. No photograph was added; the drawings are the page's own. The two new pages were read through a helper's short quotes, not line by line. The JILA page never says "faster", so "the lower atoms ticked more slowly" rests on its sentence "a clock ticks more slowly at lower elevations". The lift example in the introduction has no source. Not checked: how the new pieces look in a browser, narrow widths, dark mode, Gravity 5's clock box by eye, a real learner.

## Added detail: Going deeper box (2026-11-27)

Built at the owner's request, from the owner's file `time-at-different-heights.md` (kept in `docs/owner-source-text/`), **the whole file**, after the owner chose that over a version cut to the in-scope parts. The owner viewed it in a browser on 2026-11-27 and asked for no changes. The physics model, its numbers, the guess marks, Parts 1 to 3 and the Words box do not change.

**What changed.**
- **Tutor (Part 4).** A collapsed box, "Going deeper: why do clocks at different heights tick at different rates?", at the end of the explanation, after point 4 and its staircase drawing. It appears only after the learner has predicted, run and answered the tutor's questions, because its first paragraph gives the answer (§12). Contents, in the owner's wording: the park-route example; events, worldlines and proper time; what Earth changes; geodesics and why a clock on a shelf is not on one; the metric, `dτ = dt × √(1 − 2GM/(rc²))`; what the people beside the clocks see; the equivalence-principle bridge; where g enters, `1 + gh/c²`; the 100 m tower worked example (about 0.94 ns a day) with a table for 1 m, 10 m, 100 m and 1 km; gravitational potential; four misunderstandings (including tidal effects and why curvature alone does not give clock rates); and the idea to take away.
- **Formulas** are written as plain text and HTML (the page does not render LaTeX).
- **Diagrams** (park, tower, spacetime sketch, shelf and release, light pulses, accelerating spacecraft, two released balls) are the file's text diagrams in dark boxes, each with an accessible label. They are **not** redrawn as labelled pictures with "How to read this diagram" captions.

**Physics module (new, with tests; `gravitationalTimeDilationExperiment.ts`).** `towerNumbers()`, `towerFractionalGain()` and `towerGainPerDaySeconds()`. Inputs: g = 9.81 m/s², h = 100 m, Earth's mean radius 6,371 km, exact c. Two physics tests (21 in the file) and one render test in `GravitationalTimeDilationExperiment.test.tsx`. The full suite passes.

**Source.** The owner's file. No external source was fetched for it. Its figures were recomputed by the module; the 0.94 ns a day agrees with the file.

**Open.** The diagrams are text. The box overlaps ideas that Experiments 3 and 4 teach (tidal effects, curved spacetime). Not checked: narrow widths and dark mode beyond the owner's look, other browsers, a real learner.

## Audit Update: Gravity 7 pass (2026-12-02)

Built to `docs/audit/gravity-and-curved-spacetime/02-gravity7-draft-wording.md` after the owner's "all defaults" to the ten questions of `02-gravity7-gap-report.md` (2026-12-02), "all defaults" to the draft's questions A to E, and the owner's go-ahead for the interface and for the commits. The pattern is Gravity 7's standard (the owner's instruction of 2026-11-28). **Question A:** the owner's "all defaults" is taken as approval of the 2026-11-26 added detail line by line, and of this pass's wording. **Question F (the wording):** approved by the owner on 2026-12-02 ("yes, commit them as you suggested", after viewing the content). Parts 1 to 3, the guess marks and the "Going deeper" box (with its text diagrams) do not change.

**What changed.**
- **Tutor.** Point 5, "How sure are we?": the Pound-Rebka tower (2.5 × 10⁻¹⁵ over 23 m, 1.09 × 10⁻¹⁶ per meter), Hafele-Keating (east 59 ± 10 against 40 ± 23 ns predicted; west 273 ± 7 against 275 ± 21; speed and height together), Gravity Probe A (ESA's 140 ppm, with NASA's 70 shown as unresolved), Galileo 5 and 6 ((+0.19 ± 2.48) × 10⁻⁵, 0.0025 percent, 5.6 times closer than Gravity Probe A) and the bench tests. Point 6, "Where next?": ACES (launched 21 April 2025, switched on 28 April, a two-year mission, no results found), the 2030 decision on the second (BIPM, page updated 13 October 2026), and pointers to Gravity 3, 4 and 9 and Cosmic Horizons 9 to 11. Both come before the "Going deeper" box.
- **Field guide** (`GravitationalTimeDilationFieldGuide.tsx`, after the tutor's explanation and the links): nine sections, each labelled "fact", "our own explanation or arithmetic" or "still open": myth, fact or still a mystery; the first tests (1959 to 1976); an interactive height slider with a clock-quality slider and NIST and JILA buttons (from the module); a two-panel chart of the tests on separate log scales; clocks you can carry (optical clocks, the redefinition of the second); clocks as a height ruler (points to Cosmic Horizons 9); GPS in one paragraph, with the NASA rendering (points to Gravity 9); still being tested; where to go next. Each picture and the slider has a full caption with a worked moment, three-part look-fors and a "Where the real picture comes from" line. A source note closes the guide.
- **Links after the tutor:** 12 more (Chou 2010 abstract on PubMed, Bothwell 2022 and Delva and Herrmann 2018 on arXiv, the NASA NTRS Gravity Probe A record, ESA's Galileo and ACES pages, NIST "Second: The Future", BIPM's FAQ, the Physics Today and Harvard Gazette obituaries of Pound, and the US Naval Observatory page).
- **Words box:** worldline, proper time, geodesic, metric, gravitational potential, optical clock, fractional uncertainty; "Some new words" names them.

**Physics module (new, with tests; `gravitationalTimeDilationExperiment.ts`).** Published figures as sourced constants (Pound-Rebka, NIST 2010, JILA 2022, Hafele-Keating, Gravity Probe A (both figures), Galileo, GPS) and `gainOverYearsSeconds`, `yearsToGainOneSecond`, `heightForFractionalShift`, `nistAluminiumClockFractionalUncertainty`, `agreesWithinUncertainty`, `galileoUncertaintyPercent`, `gravityProbeToGalileoRatio`, `gpsNetMicrosecondsPerDay`. g = 9.81 (the tower's value), not the draft's 9.8; the difference is about 0.1 percent and changes no figure shown. Tests: 8 new (29 in the file), including cross-checks (the page's formula gives Pound-Rebka's 2.5 × 10⁻¹⁵ and 1.09 × 10⁻¹⁶, 33 cm gives about 90 ns in 79 years, Galileo is 5.6 times closer than Gravity Probe A, GPS nets 38 µs a day). Five deliberate breaks (year length, a missing square, GPS adding, the uncertainty rule, ESA's ppm), each caught. Eight new render tests (28 in the file). One existing assertion changed from "not 'Experiment 4'" to "not 'Relativity Experiment 4'", because point 6 now rightly names this chapter's Experiment 4.

| Idea | Source | Status |
|---|---|---|
| Tower test | Physics Today obituary of Pound (AIP, 1 Sept 2010); Harvard Gazette (15 Oct 2012) | Read 2026-12-02 through a summarising tool; the 1960 paper (APS) returned 403, so no precision is given |
| Flying clocks | US Naval Observatory (22 Oct 2021) | Read; the 1972 Science paper returned 403 |
| Rocket | NASA NTRS record (29 Dec 1980); ESA (4 Dec 2018) | Read; **the two give different precisions (70 and 140 ppm), unresolved**; 140 is the one consistent with Delva's 5.6-fold figure (this page's inference) |
| Satellites | ESA (4 Dec 2018); ESA GSSC (10 Dec 2018); Delva and others arXiv 1812.03711; Herrmann and others arXiv 1812.09161 | Read; Herrmann's own number was not obtained |
| Bench tests | Chou and others (abstract via PubMed); Bothwell and others (abstract on arXiv); NIST and JILA releases | Abstracts read; Science and Nature pages not fetched |
| Redefinition of the second; ACES | NIST (updated 25 Sept 2023); BIPM (page updated 13 Oct 2026); ESA (20 Aug 2025) | Read; no ACES results page found |
| GPS corrections | NIST "Putting Einstein to the Test" (updated 17 Apr 2025) | Read (7, 45 and 38 µs a day) |
| Clocks as a height ruler | JILA release and Chou abstract | **No plain official page found (§29 rule 3(c))** |
| GPS picture | NASA rendering, Wikimedia Commons | Licence read on Commons only ("not protected by copyright unless noted"), not on a NASA page |
| Strontium clock photograph | nist.gov image page | **Not used**: no licence stated |

**Facts that may change.** ACES results; the 2030 timetable; the Gravity Probe A figure if the sources are corrected.

**Open.** The papers' publisher pages (Science, Nature, Physical Review Letters), the Pound-Rebka and Hafele-Keating papers and Herrmann's own number were not read; Gravity Probe A's 70 against 140 ppm is unresolved; the lift example and the "everyone agrees" paragraph have no source; every page was read through a summarising tool, so no quotation is guaranteed word for word. **Checked 2026-12-02 (agent, Chrome, about 1,300 by 595):** a full run, the tutor to its explanation (points 5 and 6 present), the guide's nine sections, the slider (100 m gives 943 ps a day; the NIST button gives about 7.85 cm), the chart and the GPS picture, and Gravity 5's clock box (dark, readable). Not checked: narrow widths, dark mode, other browsers, a real learner, following each link in a browser. The full suite has one timing flake (`ObservableUniverseExperiment.test.tsx` times out at 5 s under load; it passes alone).

## Audit Update: opening hook (2026-12-20)

Approved by the owner on 2026-12-20 ("approved. update specs and commit"); code in `12bea1c` (`src/components/GravityHooks.tsx`). This chapter had no opening paragraph of facts, so one was added in the boxed style that Cosmology 1 and Relativity 1 to 11 use (amber left border, light amber background): title "Clocks a pencil tip apart", two short paragraphs of real figures, and a source line ("Where these facts come from: NIST's 2010 news release and JILA's February 2022 release. As of December 2026."). It gives no answer to the chapter's prediction (CLAUDE.md §12); note: both releases state the result; it is left out. The figures were checked against the live pages on 2026-12-20 through a summarising fetch tool, so quotations are extracts, not guaranteed verbatim. The title, both paragraphs and the source line are new wording, approved with the rest. Not checked: narrow widths, dark mode, other browsers.
