# Gravitational Waves — Experiment 1: Ripples in Spacetime

**Status: built, complete-flow tested, and reviewed against this specification (`CLAUDE.md` §21 Steps 9–10, 2026-09-29; two gaps found and fixed — see "Implementation Notes"). Physics model, tests, interface, prediction, results panel, and tutor are implemented and wired into the guided journey (`src/physics/gravitationalWaveExperiment.ts`, `src/physics/gravitationalWaveExperiment.test.ts`, `src/components/GravitationalWaveExperiment.tsx`, `src/components/GravitationalWaveTutor.tsx`, `src/App.tsx`). The owner's line-by-line wording approval (`CLAUDE.md` §28.1) is complete (2026-09-29), approved as written, including two further introduction paragraphs added after an owner request for deeper theory and a daily-life picture — see "Implementation Notes."** Numbering restarts within this new phase, following the pattern already used when "Gravity and Curved Spacetime" began (`CLAUDE.md` §27).

**Audit update 2026-11-04:** this experiment was brought to the newer rules of `CLAUDE.md` §14 and §29's reading standard by the audit in `docs/AUDIT-PLAN.md`. Where the sections below (the introductory text, Display, Run, Results Display, AI Tutor Behavior) differ from the last Implementation Note ("Audit update"), that note governs. The physics model and its approved results are unchanged.


This specification was drafted per `CLAUDE.md` §23 Stage 3, following the proposal Claude Code made in conversation on 2026-09-29, in response to the milestone set after Gravity and Curved Spacetime's Experiment 9 (the project's confirmed closing experiment of its current two-chapter arc). All items under "Decisions Confirmed" below were settled with the owner in that conversation, before this file was written.

---

## Overview

Experiment 4 (Curved Spacetime) showed that two paths, each "as straight as possible," can still converge if the space they move through is curved — and that a planet's real gravity does exactly this to falling objects (Experiment 3's tidal effect). Both of those experiments treated curvature as *static*: a fixed shape, present because a mass sits there.

This experiment shows that spacetime's curvature isn't always static. A sufficiently violent event — two black holes or two neutron stars spiraling into each other — sends a ripple of curvature outward through spacetime itself, at the speed of light. As that ripple passes any given point, it does the same kind of thing Experiment 4's curved surface did to the two travelers: it changes the distance between free-floating objects that aren't pushing on each other at all. The difference is that this time the effect oscillates — stretching one direction while squeezing the perpendicular direction, then swapping back — rather than pulling steadily toward a center.

This is not a thought experiment. On September 14, 2015, the LIGO detectors measured exactly this kind of ripple, arriving from two black holes that collided roughly 1.3 billion light-years away — the first direct detection of a gravitational wave, and one of the most demanding measurements ever made.

---

## Learning Objective

After this experiment, the learner should understand:

1. Spacetime curvature can travel — a violently accelerating mass sends a ripple of curvature outward at the speed of light, called a **gravitational wave**.
2. As a gravitational wave passes, it stretches space in one direction while squeezing it in the perpendicular direction, then reverses, over and over — changing the distance between free-floating objects with nothing pushing on them.
3. This is the same underlying idea as Experiment 4's converging travelers (paths that are each "as straight as possible" still moving relative to each other because the space itself is curved) — except the curvature here oscillates in time instead of staying fixed.
4. LIGO directly detected a real gravitational wave in 2015 (event GW150914, from two colliding black holes), confirming a 100-year-old prediction of general relativity, and has detected many more since, including from colliding neutron stars (GW170817).
5. Measuring this effect on Earth is extraordinarily hard, because the real stretching is unimaginably small — which is why LIGO's detectors use multi-kilometer arms and extremely precise instruments, and why this experiment must exaggerate the effect enormously to make it visible at all.

---

## Physical Situation

An L-shaped arrangement of free-floating test masses in otherwise empty, flat spacetime — deliberately mirroring the real shape of a LIGO detector: two perpendicular "arms," each starting at the same fixed rest length. Nothing is pushing or pulling the test masses directly; they simply sit still relative to each other, as in Experiment 4's flat surface, until a wave passes.

When a gravitational wave passes through (arriving face-on, the simplest case, matching a real "plus-polarized" wave), one arm's length oscillates slightly longer while the perpendicular arm oscillates slightly shorter, and then they swap — over and over, at the wave's frequency — before settling back to the original rest length once the wave has passed.

### Simplifying assumptions (must be stated to the learner, in plain language)

- The wave's effect is shown hugely exaggerated. A real gravitational wave from a real black-hole collision changes a distance by about 1 part in 10²¹ — for the ~4 km arms of a real LIGO detector, about one-thousandth the width of a proton. This experiment's control is a dimensionless, exaggerated stand-in, the same kind of abstraction used by Experiments 2, 3, and most of this project's controls (a deliberate departure from Experiment 9's real-number approach, appropriate here because the real values are not just small but genuinely unshowable at any visual scale).
- The wave arrives "face-on" to the detector arms (the simplest, most visible orientation) and at a single, constant frequency and amplitude for the whole run — real waves from a real spiraling collision actually grow in both frequency and amplitude right up until the moment of collision (called a "chirp"), which this experiment does not model.
- Only the simplest wave shape ("plus polarization," stretching along one arm while squeezing the perpendicular arm) is shown; a second, rotated pattern ("cross polarization") that also exists in general relativity is left out entirely.
- The two arms are treated as one-dimensional line segments with test masses at each end; no attempt is made to model an actual laser-interferometer measurement.

### Not introduced

The Einstein field equations, wave polarization beyond the single "plus" pattern, the chirp/inspiral waveform shape, how a real laser interferometer measures the length change, and the general concept of "energy carried away by radiation" (candidates for a possible later experiment, not this one).

---

## Physics Model

A new, self-contained oscillation model — this experiment does not reuse a previous experiment's core formula (unlike most of this phase), since no earlier experiment modeled a time-varying wave. It does reuse Experiment 4's underlying idea (geodesic deviation: free-floating separations changing because of curvature, not force) as its conceptual grounding, stated explicitly in the introduction and tutor text.

```typescript
// src/physics/gravitationalWaveExperiment.ts
export const BASE_ARM_LENGTH = 1 // dimensionless rest length, matches this project's other abstracted-unit experiments

export interface GravitationalWaveState {
  time: number
  strain: number             // dimensionless, oscillates between -amplitude and +amplitude
  armXLength: number
  armYLength: number
}

export function gravitationalWaveStateAt(
  time: number,               // >= 0
  amplitude: number,          // dimensionless strain amplitude, > 0
  frequency: number           // oscillations per unit time, > 0
): GravitationalWaveState
```

```
strain      = amplitude * sin(2 * PI * frequency * time)
armXLength  = BASE_ARM_LENGTH * (1 + strain / 2)
armYLength  = BASE_ARM_LENGTH * (1 - strain / 2)
```

Structured independently of any UI, per `CLAUDE.md` §9. An animation loop is required (see "Display") — this is the first experiment in the Gravity and Curved Spacetime lineage to show a periodic process over simulated time rather than a single run-to-completion or live-slider comparison, so `CLAUDE.md` §11 (simulation time separate from wall-clock time and playback speed) applies directly: playback speed must not change `frequency`, `amplitude`, or the resulting `strain` values, only how quickly simulated time advances on screen.

---

## Learner Controls

- **Wave amplitude**, a dimensionless slider (exaggerated, e.g. 0 to 0.4) controlling how strongly the arms stretch and squeeze.
- **Wave frequency**, a dimensionless slider controlling how fast the oscillation repeats.
- Three labeled source presets that set amplitude and frequency together, framed as relative comparisons (not real physical units, consistent with the "exaggerated, abstracted" decision above): **Distant / weak source**, **Typical detected event (e.g., GW150914-like)**, **Strong / nearby source** — giving the learner a felt sense that real events vary enormously in how strong a signal they produce, without claiming these are real numbers.
- **Run**, which plays the oscillation forward over a fixed number of cycles (e.g., 4–6) and then stops, matching the run-to-completion pattern used by Experiments 1–8 in the previous chapter (unlike Experiment 9's live-slider pattern, since this experiment's whole point is watching a *process over time*, not comparing static states).

The amplitude, frequency, and preset controls are disabled until all predictions are entered (see below), matching the rest of the project.

---

## Prediction Activity

Before the controls and results are shown, the learner is asked two questions, in order:

1. "When a gravitational wave passes through the two perpendicular arms, do you think both arms stretch and squeeze together (the same way, at the same time), or do they do opposite things?" (Same way / Opposite ways)
2. "After the wave has completely passed, do you think the arms end up longer than they started, shorter, or back to their original length?" (Longer / Shorter / Back to original)

Choices are not scored. The controls are disabled until both predictions are entered.

---

## Experiment Behavior

### Introductory text (as approved by the owner, `CLAUDE.md` §28.1)

> **The question.** Experiment 4 showed that curved space can make two straight-as-possible paths drift together. But can spacetime's curvature itself move — can it travel somewhere, like a ripple on a pond? And if it did, could we ever actually detect it?
>
> **What "a ripple in spacetime" actually means.** Every experiment in the "Gravity and Curved Spacetime" chapter showed spacetime curving around a mass that just sits there — the curvature was always fixed in place, like a bowling ball resting in the middle of a stretched sheet. But if that mass suddenly moves — especially something as violent as two black holes spiraling into each other — the dent it makes in spacetime has to change too. And that change can't happen everywhere at once: Experiment 5 showed that nothing, including a change in spacetime's own shape, can spread faster than the speed of light. So the change ripples outward from the source at exactly that speed, carrying a real, physical distortion of space along with it — squeezing space in one direction while stretching it in the perpendicular direction, then swapping back and forth, over and over, as it passes by. That traveling distortion is a gravitational wave.
>
> **A daily-life picture.** Drop a stone into a still pond. The ripple that spreads outward isn't water traveling all the way across the pond — it's a changing shape traveling, while each bit of water mostly just bobs up and down in place as the ripple passes under it. A gravitational wave works the same way for space itself: nothing physically flies outward from the source, but the shape of space at any given point stretches and squeezes as the ripple washes through it — which is exactly what you're about to watch happen to the two arms below.
>
> **What happens.** You'll watch two perpendicular "arms" of free-floating points, set up the same way a real gravitational-wave detector is built. When a wave passes through, you'll see one arm stretch while the other squeezes, over and over, before both settle back to normal.
>
> **Your job.** Try different wave strengths and speeds — including a strength modeled on a real detected event — and watch what the two arms do, together and compared to each other.
>
> **What we assume.** The effect here is hugely exaggerated — a real gravitational wave changes a real detector's arms by about one-thousandth the width of a single proton, far too small to show at any visible scale. The wave here also arrives at one constant strength and speed for simplicity; real events (like two black holes spiraling together) actually build up in both strength and speed right until the moment of collision. This also shows only one pattern a gravitational wave can stretch and squeeze in (called a "polarization") — real gravitational waves can also stretch and squeeze along a second, diagonal pair of directions at the same time, which this experiment leaves out. And it shows the effect on two arms directly, not how a real detector actually measures such a tiny change (LIGO uses lasers bounced down each arm) — that measurement process itself isn't modeled here.
>
> **A real detection.** On September 14, 2015, two detectors called LIGO — built in the shape you're about to see, with arms 4 kilometers long — measured a real gravitational wave arriving from two black holes that had collided 1.3 billion light-years away. It was the first time anyone had directly detected one, confirming a prediction Einstein made a century earlier. LIGO has since detected dozens more, including one from two colliding neutron stars in 2017 that was also seen by ordinary telescopes moments later.

### Display

Two perpendicular line segments (the "arms"), drawn from a shared corner point, each with a marker at its far end showing its current length. As the wave passes (during "Run"), the two arm-length markers visibly move — one arm's marker moving outward as the other moves inward, then reversing — with a live numeric readout of both arm lengths and the current strain value. A graph plots both arm lengths against simulated time as the run plays.

### Run

Matches the run-to-completion pattern of Experiments 1–8 in the previous chapter: pressing "Run" (enabled only after both predictions are entered) plays the oscillation forward through several full cycles and stops, triggering the "Results" state (for the check mark and tutor, per `App`'s `onComplete` convention). The learner can press "Run" again, at a newly chosen amplitude/frequency, to see another run — matching the "explore further after results" pattern added to Experiment 9 (see its "Implementation Notes").

---

## Results Display

- The chosen amplitude and frequency (or preset name, if a preset was used).
- Both arms' minimum and maximum lengths during the run, and by how much each stretched/squeezed relative to the rest length.
- A plain-language statement confirming the two arms move in opposite ways (one stretches while the other squeezes) and that both return to their original length once the wave passes.
- One paragraph of real-world grounding: LIGO's 2015 detection (GW150914) and its real ~4 km arm length, with the real strain magnitude (~1 part in 10²¹) named explicitly and contrasted with this experiment's deliberately exaggerated version.
- The learner's two predictions, shown beside what actually happened in the run.

---

## Expected Observations

1. While the wave passes, one arm's length increases while the other's decreases, and they swap repeatedly — never both stretching or both squeezing at once.
2. The two arms' deviations from the rest length are equal and opposite at every moment (the same |strain|/2 deviation, opposite sign).
3. After the run completes, both arms return to exactly the original rest length.
4. A larger amplitude produces a bigger swing in both arms; a higher frequency produces faster swings, without changing how large the swings are.
5. The "typical detected event" preset produces a visibly noticeable effect in this exaggerated model, in clear contrast with the real-world-grounding paragraph's stated real magnitude, which is unshowably small.

---

## Expected Learner Understanding

The learner should be able to say: "A gravitational wave is a ripple of curvature traveling through spacetime itself, caused by a violently accelerating mass like two colliding black holes. As it passes a point, it stretches space one way while squeezing it the perpendicular way, then swaps back and forth, before things return to normal — the same kind of curvature effect as Experiment 4's converging travelers, just moving instead of fixed in place. This isn't hypothetical: LIGO actually detected one in 2015, using detectors built in exactly this L-shape, even though the real effect is almost unbelievably small — about a thousandth the width of a proton over a 4-kilometer arm."

---

## New Concepts Introduced

1. **Gravitational wave** — a traveling ripple of spacetime curvature, as opposed to the static curvature of Experiments 3–9.
2. **Strain** — the dimensionless fractional stretch/squeeze a gravitational wave produces, named explicitly as the same kind of quantity real detectors measure.
3. **LIGO and a real detected event (GW150914)** — the project's second use of real, named, verifiable facts (after Experiment 9), now for an event rather than a continuously operating system.

---

## Relationship to Previous Experiments

- Reuses Experiment 4's core idea (geodesic deviation: free-floating separations change because of curvature, not a force) directly, now applied to a curvature that changes over time instead of staying fixed.
- Reuses Experiment 3's "tidal effect" framing (things drift together or apart without anything touching them) as the intuition for why a wave passing through can change a distance with nothing pushing on it.
- Follows Experiment 9's real-world-grounding practice (a named, verifiable, real event and real numbers, clearly distinguished from the experiment's own exaggerated model) and its precedent for departing from earlier chapters' pure abstraction when a real detection is directly relevant and checkable.
- Is the first experiment in the project to model an oscillating process over simulated time in this phase, applying `CLAUDE.md` §11 (simulation time vs. wall-clock/playback speed) in a new way: playback speed must not change the frequency or amplitude of the physical oscillation itself.

## Relationship to Later Experiments

None currently proposed. This is the first (and, unless the owner asks otherwise, likely only) experiment in a new "Gravitational Waves" phase — plausible as a short, self-contained coda to the project's two existing chapters rather than the start of another multi-experiment build-up, matching the recommendation confirmed with the owner (2026-09-29). A deeper treatment (detection method, wave polarization, the chirp waveform, multiple real events in more depth) remains a candidate for a future milestone, not approved or planned here.

---

## Required Physics Tests

1. `strain` at `time = 0` is `0` for any valid `amplitude`/`frequency` (since `sin(0) = 0`).
2. `strain` oscillates strictly between `-amplitude` and `+amplitude` over a full period.
3. `armXLength` and `armYLength` deviate from `BASE_ARM_LENGTH` by exactly equal and opposite amounts at every `time` (`armXLength - BASE_ARM_LENGTH === -(armYLength - BASE_ARM_LENGTH)`, to within floating-point tolerance).
4. Doubling `frequency` exactly halves the oscillation's period (time to return to the same `strain` value moving in the same direction).
5. Scaling `amplitude` scales the peak deviation of both arm lengths proportionally.
6. At `amplitude = 0`, `armXLength` and `armYLength` equal `BASE_ARM_LENGTH` for all `time`.
7. At `time` equal to one full period (`1 / frequency`), `strain` returns to its `time = 0` value (periodicity), within a small numerical tolerance.
8. The function is deterministic across repeated calls for the same inputs.
9. `amplitude <= 0` or `frequency <= 0` throws, matching the validation pattern in `orbitExperiment.ts`, `blackHoleExperiment.ts`, and `gpsTimeDilationExperiment.ts`.
10. `time < 0` throws.

---

## AI Tutor Behavior

Follows the predict → observe → explain pattern of Experiments 1–9 in the previous chapter:

- **Before results:** helps the learner form both predictions; does not reveal the answer.
- **After "Run" completes:**
  1. Observation: "What did you notice about the two arms while the wave was passing — did they do the same thing at the same time, or opposite things?"
  2. Prediction comparison: the learner's two predicted answers beside what actually happened.
  3. Conceptual question: "Experiment 4 showed that curvature can make straight-as-possible paths drift together, even with nothing pushing on them. How is what you just saw similar — and how is it different?"
  4. Explanation: (1) a gravitational wave is a ripple of spacetime curvature that travels, caused by a violently accelerating mass; (2) as it passes, it stretches one direction while squeezing the perpendicular direction, then swaps, because that's the specific shape ("polarization") this kind of curvature ripple takes; (3) this is the same underlying idea as Experiment 4's converging travelers — a changing separation between free-floating objects caused by curvature, not a force — except now the curvature itself is moving and oscillating rather than fixed; (4) this experiment exaggerates the effect enormously, because the real effect is astonishingly small — about a thousandth of a proton's width over a real 4-kilometer detector arm; (5) LIGO actually measured this in 2015, from two colliding black holes 1.3 billion light-years away, confirming a prediction Einstein made in 1916, and has detected many more collisions since, including one seen by ordinary telescopes at the same time.
  - The tutor may name LIGO, GW150914, and GW170817 as verifiable real facts, but must not explain the details of laser interferometry, wave polarization beyond the single pattern shown, or the chirp waveform shape — out of scope for this experiment.

---

## Decisions Confirmed

All items were confirmed by the owner in conversation on 2026-09-29.

1. **Using an abstracted, exaggerated dimensionless strain control**, rather than attempting to show real relative magnitudes even in a "zoomed in" view. Confirmed (Claude's recommendation, accepted): the real effect (~1 part in 10²¹) is not just small but genuinely unshowable at any visual scale, unlike Experiment 9's real-but-correctable GPS numbers — so this experiment returns to the project's more common abstracted-control pattern, with the exaggeration stated plainly to the learner.
2. **A constant-frequency, constant-amplitude wave for this first pass**, rather than modeling the "chirp" (frequency/amplitude increasing as an orbiting source spirals in). Confirmed (Claude's recommendation, accepted): keeps the physics model to one new oscillation formula; the chirp is mentioned to the learner as a stated real fact, not modeled.
3. **A new named phase, "Gravitational Waves,"** in the sidebar, rather than an addendum appended to the already-closed "Gravity and Curved Spacetime" chapter. Confirmed (Claude's recommendation, accepted): keeps Experiment 9's "Closing Synthesis" intact as that chapter's true ending, and matches how `CLAUDE.md` already refers to gravitational waves as a candidate "further chapter."
4. **Title** — "Ripples in Spacetime: Gravitational Waves". Confirmed.
5. **A deeper real-world-grounding treatment** than Experiments 7–9 used: naming LIGO's real ~4 km arm length, the real strain magnitude, and a second real event (GW170817, the neutron-star merger also seen by telescopes), rather than a single light-touch sentence. Confirmed (owner's explicit choice, overriding Claude's "moderate" recommendation).

---

## Success Criteria

1. The physics model is a new, self-contained oscillation formula (per "Physics Model" above), explicitly grounded in Experiment 4's geodesic-deviation idea in the learner-facing text, without re-deriving or duplicating Experiment 4's own geometry code.
2. The learner predicts before the controls and results are shown.
3. The results correctly show the two arms deviating equally and oppositely from the rest length, and returning to the rest length once the run completes.
4. The learner can, after the tutor conversation, state that a gravitational wave is a traveling ripple of spacetime curvature that stretches and squeezes free-floating separations, that this is the same underlying idea as Experiment 4 applied to a moving curvature, and that LIGO has really detected this.
5. The introduction, results panel, and tutor state plainly that this experiment's effect is deliberately, enormously exaggerated compared to the real value, and name the specific simplifying assumptions still in play (constant frequency/amplitude, single "plus" polarization, no real detection-hardware modeling).
6. Real-world grounding is limited to named, verifiable facts (LIGO's real arm length, the real strain magnitude, GW150914, GW170817) — never invented numbers presented as real.
7. `CLAUDE.md` §11 (simulation time vs. wall-clock/playback speed) holds: changing animation playback speed does not change `frequency`, `amplitude`, or any computed `strain`/arm-length value.

---

## Implementation Notes

Implemented per this specification: physics model and tests (`src/physics/gravitationalWaveExperiment.ts`, `src/physics/gravitationalWaveExperiment.test.ts`), interface, prediction, results panel, and tutor (`src/components/GravitationalWaveExperiment.tsx`, `src/components/GravitationalWaveTutor.tsx`), wired into the guided journey as a new "Gravitational Waves" phase (`src/App.tsx`).

Complete-flow tested in a browser across every step (both predictions, the amplitude/frequency sliders and three presets, "Run" playing 5 oscillation cycles, the live readout and arm diagram, the results panel, and all three tutor reflection steps plus the explanation). One display bug was found and fixed during that test:

1. **The live strain readout could show "-0.000."** Floating-point rounding sometimes left `strain` at a tiny negative value (e.g. `-2.4e-17`) instead of exactly `0` when simulated time landed near a multiple of a full period, which `toFixed(3)` then rendered as "-0.000." Fixed by rounding any `Math.abs(strain) < 1e-9` to `0` before display.

The final review (§21 Step 10) against this specification, `docs/PROJECT.md`, `AGENTS.md`, and `CLAUDE.md` found two further gaps, both fixed:

2. **The required "graph plots both arm lengths against simulated time as the run plays" (Experiment Behavior → Display) was missing entirely.** Added a live-updating SVG line graph below the arm diagram, tracking both arm lengths against simulated time as the run plays, with a dashed rest-length reference line and a color-keyed legend.
3. **Two of the specification's four simplifying assumptions (Success Criterion 5) were missing from the introduction** — only the exaggeration and constant-frequency/amplitude assumptions were stated; the single-polarization and no-detection-hardware-modeling assumptions were absent from all learner-facing text. Added both as further bullets under "What we assume" in the introduction.

Also added, as a minor polish following the same review: the results panel now states each arm's stretch/squeeze amount explicitly (e.g. "stretching by up to 0.099"), not just its min/max length, matching the Results Display section's "by how much each stretched/squeezed" requirement more literally.

**A wording inconsistency in this specification's own "Required Physics Tests," found during the review:** item 6 asks for a test "at `amplitude = 0`," but `amplitude <= 0` is required to throw (item 9, matching the physics model's own validation) — so a literal `amplitude = 0` test is impossible to write. The implementation substitutes a reasonable equivalent instead (arm lengths equal `BASE_ARM_LENGTH` when `strain` is exactly zero, via a full-period return), which is tested and passing, but does not literally match item 6's wording. Flagging this rather than silently reinterpreting it; the owner may want to adjust the specification's wording to match.

Following the review, the owner reported the prediction choice buttons' background was too faint to distinguish from the page's white card background. Fixed globally, not just for this experiment, since the affected style (`.toggle-button` in `src/index.css`) is shared by every experiment's choice buttons: the background was changed from `var(--surface)` (pure white) to a distinct light-lavender tint, darkened once more after the owner's follow-up ("a little more darker will be better") to `#e4e8f5` with a `#c9cee0` border. The owner then asked whether hovering over these buttons showed a hand cursor; it didn't, since `.toggle-button` never set `cursor: pointer` and browsers default `<button>` to an arrow cursor. Fixed globally, in the same rule: `cursor: pointer` when enabled, `cursor: not-allowed` when disabled.

The owner then asked for more explanation of "ripples in spacetime" and some detailed theory at the top of the introduction. Added two paragraphs to the introduction, above — "What 'a ripple in spacetime' actually means" (explaining that a moving mass's changing curvature can't update everywhere at once, so it spreads outward at the speed of light, established in Experiment 5) and "A daily-life picture" (a stone dropped in a pond, where the ripple is a traveling shape, not traveling water) — approved by the owner ("that looks good") on first draft.

The owner then asked for this same kind of deeper-theory/daily-life material to be added across every other experiment in the project. Both chapters ("Relativity of Time and Motion," 7 of 11 experiments touched, and "Gravity and Curved Spacetime," 6 of 9 experiments touched) were updated in the same session; each already-approved experiment's own specification records its own addition and approval individually. See `CLAUDE.md`'s per-experiment status entries for the full list.

The owner's line-by-line wording approval (§28.1) — including the two new introduction paragraphs above — is complete (2026-09-29), approved as written.

- **Audit update (2026-11-04, the first experiment of the Gravitational Waves group in the audit of `docs/AUDIT-PLAN.md`; owner-approved wording, reviewed line by line in conversation; record `docs/audit/gravitational-waves/01-draft-wording.md`; uncommitted at the time of writing):** brought to §14's "Predictions and the Real Results", "Reading the Results" (in part) and "The Page in Four Parts", and given the introduction aids of §29 although this group is not Cosmic Horizons. The physics model (`gravitationalWaveStateAt`) and its ten required tests are unchanged.
  1. **Page in four Parts.** Part 1 "Predict, then watch" (amber): both predictions, Run at the fixed "Typical detected event" wave (strength 0.20, speed 1.00), Picture 1 (the arms) and Picture 2 (the graph). Part 2 "Now try it yourself" (pink), shown after the Part 1 run: the strength and speed sliders, the three presets, "Run your wave", Drawing A (the arms) and Drawing B (the graph), each with its own caption. Part 3 "The results" (teal): the guesses beside the results, Table 1, "What this table tells us", "A real detection" and the papers. Part 4 "The tutor" (blue). **The sliders are no longer used before the first run** (they were); this follows the owner's choice of layout (i) on 2026-11-04.
  2. **Predictions.** Both guesses are choices, so each is drawn as a marker. Picture 2 carries white YOUR GUESS boxes: guess 1 as two white arrows beside the two lines at the first peak (time 0.25), once the lines reach it; guess 2 as a white diamond at the right-hand edge, a fixed 0.05 above, on or below the rest line, once the run ends. The real values never read the guesses. "Where the real picture comes from" lines sit under each picture. The introduction says the guesses never change the pictures or tables and are drawn in white. A "Start over" button (shown once Run has been pressed) clears the predictions, both runs, Part 2's settings and the tutor.
  3. **Early reveal removed (§12).** The introduction's "What happens" and "ripple" paragraphs no longer give either answer; the Results "In fact" lines are gone; the tutor's compare step names the white marks and gives no verdict. The tutor's explanation starts with "Your guesses, marked" (matched or did not match, from the physics module).
  4. **Pictures and captions.** Picture 1 now has labels (Corner, Arm X in violet, Arm Y in cyan, the free-floating masses) and an amber dashed rest outline with ticks, drawn on top of the arms. Picture 2 has axes, tick numbers, a legend row and an amber rest line. Pictures use a dark background so that white means a guess. Each picture has a "How to read" caption (what it is, every element, what appears when, a worked moment, three-part look-for items). Part 2's pink marks (YOUR STRENGTH: highest and lowest lines; YOUR SPEED: a bracket under the axis) follow the sliders.
  5. **Playback.** The run now plays over 8 seconds (it was 3.5) so that the dots and the lines can be followed. This changes only the display (`CLAUDE.md` §11), not any result.
  6. **Table 1** replaces the sentence in "Results Display" that gave each arm's range. It uses exact values from the module (0.900 to 1.100; stretched and squeezed by 0.100; end length 1.000). The earlier sentence used values sampled from animation frames, so it could read 0.099. Rows carry "guess 1" and "guess 2" tags.
  7. **Introduction aids.** A "Some new words" paragraph, a collapsed "Words and formulas" box (the arm-length formulas appear only after the Part 1 run, §12) and a "Want to know more?" list: three plain pages in the introduction and the two original papers at the end of Part 3 (checked 4 November 2026: LIGO Lab "What are Gravitational Waves?", NASA Space Place, LIGO Lab "LIGO's Dual Detectors", arXiv 1602.03837 and 1710.05832). Not linked: `science.nasa.gov/universe/gravitational-waves/` (404) and the journal page of the discovery paper (403, not read).
  8. **Source gaps and a changed claim (§29 rule 3(c) applied by analogy).** No plain official page defining "strain" was found among the six pages read (searched 2026-11-04), so the page defines it. The wording "roughly one-thousandth the width of a single proton" is **replaced** by "roughly 10,000 times smaller than the nucleus of an atom", which is LIGO's own comparison on its "What are Gravitational Waves?" page (the arithmetic 4 km × 10⁻²¹ = 4 × 10⁻¹⁸ m gave nearer one 400th of a proton). The 1.3 billion light-years and the peak strain of 1.0 × 10⁻²¹ are supported by that page and by the discovery paper's abstract.
  9. **Cross-references.** "Experiment 4" now reads "the Curved Spacetime experiment (in the Gravity and Curved Spacetime chapter)". The sentence that said "Experiment 5 showed that nothing ... can spread faster than the speed of light" now names "Why can't light go faster?" in the Relativity of Time and Motion chapter, because the Gravity chapter's Experiment 5 ("What Curves Spacetime?") does not cover light speed. The chapter summary in `src/App.tsx` uses the same wording.
  10. **Physics module.** New tested functions (19 new test cases; 29 in the file): `armLengthRange`, `periodOf`, `runDuration`, `firstPeakTime`, `firstPeakState`, `armLengthsAfterRun`, `directionOutcome`, `afterOutcome`, `directionGuessMatches`, `afterGuessMatches`, `directionGuessArrows`, `afterGuessMarkLength`, `changeInMetres`, `powersOfTenAboveReal` and the constants `RUN_CYCLES`, `TYPICAL_EVENT`, `AFTER_GUESS_STEP`, `REAL_STRAIN`, `LIGO_ARM_KM`. The real answers are now computed from the model; `ACTUAL_DIRECTION` and `ACTUAL_AFTER` no longer exist in the component.
  11. **Not done.** No check-up table (no real reference that can be compared with the toy numbers), no table that follows the sliders (§14, optional), and no check at narrow widths, in other browsers, with the extreme slider settings, with a wrong guess, or with a real learner.

## Added detail: how LIGO measures, the first detection, and a field guide (2026-11-28)

Built to `docs/audit/gravitational-waves/01-enrichment-draft-wording.md` (the introduction, tutor and links; the owner answered "all defaults" to its nine decisions) and `docs/audit/gravitational-waves/01-field-guide-draft-wording.md` ("all defaults" to its ten decisions), at the owner's request. This is the same added-detail pass as Gravity 1 to 9, and the first built to the owner's standard of 2026-11-28: **"use exp 7 of Gravity as the standard for all audits and changes going forward"** (a rich introduction, credited pictures, a caption under each picture, a long link list and a field guide after the tutor, as Gravity 7 has). Code committed as `1b3bb81` (physics module and tests) and `c752e27` (interface); documents in the commit after them. The two predictions, the arms and graph, the guess marks, Parts 1 to 3, tutor points 1 to 5 and every existing physics number are unchanged. The owner asked for this commit after viewing the built page; the wording was not approved line by line in this pass.

**What changed**
1. **Introduction** (neutral, §12; new files `GravitationalWaveIntroPictures.tsx`): "What the earlier experiments showed" (Relativity 5, Gravity 3, 4 and 5); "Why even ask this?" (Einstein, 1916, and his own estimate that the waves would never matter, from the MIT science page by Rainer Weiss); "A real detector, for scale" (two 4 km arms, laser, mirrors, steel tubes about 1.2 m wide, vacuum about one-trillionth of an atmosphere, 40 kg mirrors); a **labelled set-up drawing** (an L seen from above, Arm X and Arm Y, mirrors, cyan laser arrows, the corner station; no wave and no change in any length; nothing white) with a caption; **a photograph, "LIGO Hanford from the air"** (LIGO Lab's 2023 aerial, with LIGO's own labels "Corner Station", "Mid Station @2km" and "End Station @4km"; credit "Courtesy Caltech/MIT/LIGO Laboratory"; LIGO's image-use policy says its images may be used for any purpose without prior permission; viewed before its caption was written) with a caption; "How the page is laid out"; four new words (laser, interferometer, vacuum, proton; "Solar mass" and "Beam splitter" join the words box only after the tutor's explanation); and two neutral links above Part 1 (LIGO Lab "What is LIGO?" and "LIGO Key Facts").
2. **Tutor** (after point 5, shown only in the explanation): **point 6, how LIGO measures it** in five steps (split a 1064 nm beam, bounce about 300 times, so a trip of about 1,200 km instead of 4 km, return, cancel so the detector stays dark, compare), with the real change 4 km × 10⁻²¹ = 4 × 10⁻¹⁸ m, which is **40 times** LIGO's stated limit of 10⁻¹⁹ m and about **4 trillionths of the laser's wavelength**, and the reminder that the two arms differ by exactly the strain; a **two-panel drawing** (no wave: both arms 1.000 and the detector dark; a wave passing, hugely exaggerated: 1.100 and 0.900 and the detector lit) with a caption; **point 7, the first detection** (09:50:45 UTC on 14 September 2015, about 0.2 s; 36 and 29 solar masses made one of 62, so 3 solar masses became waves; 410 million parsecs, about 1.3 billion light-years; less than once in 203,000 years, more than 5.1 standard deviations; announced 11 February 2016; each with its limit); **point 8** (1916 to 2015 is 99 years; the 2017 Nobel Prize in Physics to Weiss, Barish and Thorne, as facts in the page's own words with a link, because the Nobel Prize's terms forbid copying its text and images).
3. **Links after the tutor** (five): LIGO Lab "What is an Interferometer?", "LIGO's Interferometer" and the GW150914 press release; the Nobel Prize press release (to read only); MIT "100 Years of Gravitational Waves".
4. **The field guide** (`GravitationalWaveFieldGuide.tsx` and `GravitationalWaveGuideCharts.tsx`; opens after the tutor's explanation; 41 links, five credited pictures, six drawings and two interactive elements, in the pattern of Gravity 7's field guide): (1) myth, fact or still a mystery, with LIGO's "Spiral Dance of Black Holes" (LIGO/T. Pyle); (2) a 99-year wait, LIGO's history from 1980 to 2015 from Thorne and Weiss (Caltech, 16 February 2016), with a timeline drawing; (3) the detectors of the world (a table, an arm-length chart drawn to scale, and photographs of Virgo (EGO/Virgo) and GEO600 (Harald Lück/AEI) as hosted by LIGO Lab; GEO600 "will cease operations at the end of 2026"; LIGO-India "first observations expected by the end of the decade"); (4) the four kinds of wave; (5) **how small is small, interactive:** pick a length (LIGO's arm, Earth's width, a LISA arm, the nearest star) and see what a strain of 10⁻²¹ does to it, with a pink dot on a log scale against LIGO's limit and a proton's width; (6) how scientists know it is not noise, with **the 10 millisecond rule to try** (3,002 km ÷ 299,792 km/s = 10.01 ms) and the 2010 "Big Dog" blind injection (16 September 2010; opened 14 March 2011; "once in 7,000 years"); (7) Gravity Spy (about 6.25 million classifications by about 40,000 volunteers on 28 November 2026); (8) the network grows (390 confirmed events in GWTC-5.0 on 26 May 2026; the sky patch from 100 to 1,000 square degrees with two detectors to 6 with three, in a chart against the whole sky of 41,253); (9) the future and three kinds of "pitch" (a frequency chart; LISA about 2035 with ESA's artwork under the ESA Standard Licence; NANOGrav's June 2023 **evidence**, not a detection, with Aurore Simonnet's illustration under CC BY 4.0; Einstein Telescope; Cosmic Explorer). A source note at the end flags what is the page's own reading.
5. **Physics module (new, tested; `gravitationalWaveExperiment.ts`):** `ligoDetectorFacts()`, `firstDetectionNumbers()`, `lightTravelMilliseconds()`, `tenMillisecondRule()`, `sizeLadder()`, `skyPatches()`, `detectionCounts()`, `frequencyBands()`, `ligoHistory()` and `detectorTable()`. 18 new physics tests (29 to 47 in the file) and **24 render tests in the new file `GravitationalWaveExperiment.test.tsx`** (the first for this experiment). Full suite: 157 files, 4,851 tests passing. `tsc --noEmit -p tsconfig.app.json` and `npm run build` pass.

**Corrections found while building.** The draft's "roughly 10³⁰" for a pair of black holes against a person was wrong (65 solar masses against 70 kg is about 2 × 10²⁹); the page computes it. A stray, unsourced "full moons" comparison in the sky chart's footer was removed before the page was viewed. The Gravity 7 standard was not yet in the draft's first version of the introduction (it was added as the field guide).

**Source status (2026-11-28; every page was read through a helper, most from the raw page text with `curl`, so quotations need a live check)**

| Statement | Source | Status |
|---|---|---|
| Two 4 km (2.5 mi) tubes about 1.2 m wide in an L; sites 3,002 km apart; vacuum about one-trillionth of an atmosphere | LIGO Lab "What is LIGO?", "Key Facts", "Dual Detectors" | Read (no dates on the pages) |
| 1064 nm laser; 40 kg mirrors; about 300 bounces; about 1,200 km | LIGO Lab "LIGO's Laser", "Technology", "LIGO's Interferometer", "Optics" | Read; "over 1,000 km" on one page, "about 1200 km" on another |
| Smallest detectable change below one ten-thousandth of a proton's diameter (10⁻¹⁹ m) | LIGO press release, 11 February 2016 | Read; LIGO's "What is an Interferometer?" says "1/1,000th" and "Key Facts" "1/10,000th", so only the press release is quoted |
| 14 Sep 2015, 09:50:45 UTC; 36, 29 and 62 solar masses; 3.0 ± 0.5; 410 Mpc; 5.1 σ; once in 203,000 years; about 0.2 s | Abbott et al., PRL 116, 061102, arXiv:1602.03837 | Abstract verbatim; body through a decoded PDF (the peak luminosity's number was lost and is not used) |
| Einstein predicted waves in 1916 and wrote they would never matter | LIGO Lab "What are Gravitational Waves?"; MIT "100 Years of Gravitational Waves" (Weiss); the paper | Read |
| Nobel Prize in Physics 2017 to Weiss, Barish and Thorne | nobelprize.org press release (3 Oct 2017) | Read; the site's terms forbid copying text or images, so facts only |
| LIGO history 1980 to 2015 | Caltech "A Brief History of LIGO" (16 Feb 2016) | Read |
| Detector table; Virgo, KAGRA, GEO600, LIGO-India | LIGO Lab, Virgo, EGO, KAGRA (19 Nov 2025), AEI (9 Apr 2026), LIGO news (17 Apr 2023) | Read |
| The 10 ms rule; known noise filtered; "more than 99.9999% sure" | LIGO Lab "Dual Detectors", FAQ | Read |
| The Big Dog (16 Sep 2010; opened 14 Mar 2011; once in 7,000 years) | LIGO Scientific Collaboration "Blind injection…" | Read; no date shown |
| Gravity Spy counts (6,251,456 and 40,237 on 28 Nov 2026) | Zooniverse's public API | **Read from the API**, not prose |
| 390 events; 161 new; 100–1,000, 10 and 6 square degrees; "four" and "fifth" detectors | LIGO Lab GWTC-5.0 (26 May 2026), LIGO-India page and news | Read |
| LISA 2.5 million km, about 2035; pulsar timing "evidence", 15 years, 68 pulsars | ESA (factsheet, FAQ mid 2026), NASA, NANOGrav and NSF (June 2023); the σ from the paper's abstract | Read; ESA's and NASA's launch dates differ |
| Ground detectors 10 to 2,000 Hz | A LIGO educators' guide (PDF, text extracted by script) | Read; approximate |
| The five field-guide pictures and the Hanford photograph | LIGO Lab image-use policy; ESA's terms; NANOGrav's press page | Terms read; pictures viewed |
| A gravitational wave needs no material; a proton about 10⁻¹⁵ m; the Sun's mass; Earth's width; the nearest star's distance | | **No source read** (flagged in the guide's source note) |
| Einstein's "1918" papers; the peak power; the Earth's curve over 4 km | | **Not used** (not verified) |

**Open**
* **The page's existing "about 10,000 times smaller than the nucleus of an atom"** (Part 3 and tutor point 4; the audit of 2026-11-04 replaced "one-thousandth of a proton" with it, sourced to LIGO's "What are Gravitational Waves?") **is stronger than the Nobel Prize's "thousands of times smaller than an atomic nucleus"** (the signal, 4 × 10⁻¹⁸ m, against a nucleus of about 10⁻¹⁴ m, is about 2,500 times smaller). **Not changed;** the owner's decision.
* **No official page** says a gravitational wave "needs no medium" or "is not sound"; that sentence is the page's own reading, flagged.
* **No KAGRA picture** (its terms require emailed permission for a web page); the Virgo and GEO600 pictures are third-party pictures hosted by LIGO Lab, whose own sites state no terms.
* **Not found on any official page:** GEO600's first observing year, KAGRA's mirror temperature, the original construction years of the LIGO sites, an Indian-government date for LIGO-India; none is given. `et-gw.eu` (the Einstein Telescope collaboration) could not be read; its regional bid page is linked.
* **Plans and counts change** (LISA's date, GEO600's closure, LIGO-India's start, the detection count); each is dated on the page.
* **The Gravity 7 standard is the owner's spoken instruction;** it is not written in `CLAUDE.md` or `docs/AUDIT-PLAN.md`, which were not edited.
* **Not checked:** the 10 ms slider and the Virgo, GEO600, LISA and NANOGrav pictures by eye; sections 3, 4, 7 and 8 read on screen; the arm-length chart by eye; narrow widths, dark mode, other browsers, a real learner.
* **Checked in Chrome on 2026-11-28 (about 1,295 px):** the set-up drawing (twice, after two label fixes), the Hanford photograph and its credit, a run with the guesses "opposite things" and "back to their original length", the three tutor questions, point 6 and its two-panel drawing (after two label fixes), the field guide appearing after the tutor (5 figures, 6 drawings, 49 links on the page), the timeline, the size ladder (nearest star, after a label fix), the sky chart (after a label fix) and the frequency chart (after a caption fix).


## Audit Update: opening hook (2026-12-20)

Approved by the owner on 2026-12-20 ("approved. update specs and commit"); code in `50e525d` (`src/components/GravitationalWaveHooks.tsx`). This chapter had no opening paragraph of facts, so one was added in the boxed style of Cosmology 1, Relativity 1 to 11, Gravity 1 to 9 and Gravitational Waves 7: title "A measurement a ten-thousandth of a proton wide", two short paragraphs of real figures, and a source line ("Where these facts come from: LIGO's pages "What are gravitational waves?", "What is LIGO?" and the GW150914 press release, and the discovery paper (arXiv 1602.03837). As of December 2026."). It gives no answer to the chapter's prediction (CLAUDE.md §12); note: "a change in length" lightly hints that something changes length. The figures were checked against the live pages on 2026-12-20 through a summarising fetch tool, so quotations are extracts, not guaranteed verbatim. Title, paragraphs and source line are new wording, approved with the rest. Not checked: narrow widths, dark mode, other browsers.
