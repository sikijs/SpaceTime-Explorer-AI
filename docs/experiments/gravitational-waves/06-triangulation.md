# Gravitational Waves — Experiment 6: Triangulation (Finding Where a Signal Came From)

**Status: implemented. Physics model, physics tests, interface, prediction interaction, results panel, and AI tutor are built and wired into the guided journey. It has had two complete-flow tests and two final reviews against this specification, `docs/PROJECT.md`, and `AGENTS.md` (`CLAUDE.md` §21 Step 10), the second following a caption fix and a GW170817-reference gap found and fixed in that second review — see "Implementation Notes" for details. The owner's full line-by-line wording approval (`CLAUDE.md` §28.1) is not yet done, except for the "How to read this diagram" wedge-overlap paragraph, approved as written (2026-10-05).**

This specification was drafted in direct response to a thread left open twice before: when Experiment 3 of this chapter was proposed, the owner considered and declined combining it with triangulation, to keep that experiment to one idea; and Experiment 4 introduced multi-messenger follow-up (GW170817) without explaining how a signal's sky position is actually found in the first place.

---

## Overview

Experiments 1–5 modeled a single detector only. None of them asked a question real gravitational-wave astronomy depends on: *where in the sky did this signal come from?*

This experiment introduces one new, self-contained idea: because a gravitational wave travels at the same finite, fixed speed already established as invariant (`c`, Relativity of Time and Motion, Experiment 5), and because real detectors sit far apart on Earth, the same wave reaches each detector at a very slightly different time. Comparing those tiny arrival-time differences across a network of detectors — the same reasoning a person uses to tell which direction a sound came from because it reaches one ear before the other — is how real gravitational-wave astronomy narrows down a signal's direction.

No chirp, strain, or energy-loss physics is touched. This experiment is entirely about *when* an already-arriving wave reaches each detector, not what the wave looks like when it does.

---

## Learning Objective

After this experiment, the learner should understand:

1. A detector only tells you a signal arrived — not where it came from.
2. Because the wave travels at a fixed, finite speed, and real detectors are far apart, the signal reaches the nearer detector first and the farther ones slightly later.
3. The pattern of arrival-time differences across three or more detectors narrows down the direction the wave came from — this is triangulation.
4. This is why real discoveries like GW170817 (already named in Experiment 4) could be followed up by telescopes: the detector network's timing pattern pointed astronomers toward the right patch of sky.

---

## Physical Situation

Three real gravitational-wave detectors — LIGO Hanford (H1), LIGO Livingston (L1), and Virgo (V1) — shown on a simple flat schematic diagram (not a real map; positions are illustrative, loosely preserving their real relative separations). A gravitational wave sweeps across them as a flat wavefront, arriving from one of a few preset directions chosen by the learner.

### Simplifying assumptions (must be stated to the learner, in plain language)

- The wave is treated as a flat front traveling in a straight line at exactly `c`, arriving from one fixed direction — not a real 3D geometry on a curved Earth.
- The three detectors are shown on a flat, schematic diagram at illustrative positions, not a real map or real 3D coordinates. Real approximate separations are used only to compute believable millisecond-scale delays (Hanford–Livingston ≈ 3,000 km; Hanford–Virgo ≈ 8,700 km; Livingston–Virgo ≈ 7,500 km).
- Only arrival *timing* is modeled — not signal strength, detector orientation sensitivity, or noise. A real detector's sensitivity to a wave also depends on direction and polarization; this experiment ignores that entirely.
- The sky-narrowing picture shown for each direction (two illustrative arcs) is a fixed diagram per preset, not a computed geometric intersection — it is included to build intuition for *why* three detectors narrow things down further than two, not to compute an exact sky position.

### Not introduced

Real 3D Earth geometry, detector antenna-pattern sensitivity, noise/false-alarm statistics, an exact computed sky-localization region, and any change to the chirp/strain/energy physics of Experiments 1–5 — all out of scope, consistent with keeping this experiment to one new idea (`CLAUDE.md` §16).

---

## Physics Model

New, self-contained, and independent of every other experiment's physics (`CLAUDE.md` §9):

```typescript
// src/physics/gravitationalWaveTriangulationExperiment.ts

export interface DetectorPosition {
  name: string // 'Hanford' | 'Livingston' | 'Virgo'
  x: number // km, schematic flat-plane coordinates
  y: number // km
}

export const SPEED_OF_LIGHT_KM_PER_S = 299_792 // reuses the same real constant already
  // used in src/physics/blackHoleExperiment.ts and lightBendingExperiment.ts, restated
  // here in km/s to match this experiment's distance unit

export const DETECTORS: DetectorPosition[] // three fixed schematic positions, chosen so that
  // pairwise straight-line distances approximate the real separations stated above

export interface DirectionPreset {
  label: string
  directionDegrees: number // angle, schematic plane, the direction the wave travels FROM
}

export const DIRECTION_PRESETS: DirectionPreset[] // three presets, chosen so each produces
  // a different full arrival order across the three detectors

// Time at which the wavefront reaches a given detector, relative to the detector array's
// centroid (t = 0 at the centroid). A detector further toward the incoming direction is
// reached earlier (a negative delay); one further away is reached later (a positive delay).
export function arrivalTimeSeconds(
  detector: DetectorPosition,
  directionDegrees: number,
): number

// Convenience: arrival times for all three fixed detectors under one direction preset,
// sorted earliest to latest.
export function arrivalOrderFor(
  directionDegrees: number,
): Array<{ detector: DetectorPosition; arrivalTimeSeconds: number }>
```

`arrivalTimeSeconds` is the only physics formula introduced: the standard plane-wave arrival-time relationship, `-(detectorPosition · directionVector) / c`, where `directionVector` is the unit vector pointing from the array's centroid toward the incoming wave's origin. No existing experiment's physics is modified or recomputed.

Structured independently of the UI, per `CLAUDE.md` §9 — a pure function of detector position and direction, testable with no browser.

---

## Learner Controls

- **Direction**, a choice of three labeled presets (e.g. "Direction A," "Direction B," "Direction C," each shown as an arrow on the schematic diagram pointing toward where the wave is coming from). Not a continuous angle control, to keep the geometry legible, per the owner's confirmed decision to use a simple schematic.
- **Run**, plays the wavefront sweeping across the schematic from the chosen direction, arriving at each detector in turn with a visible, labeled pulse.
- No mass, chirp, or strain controls — this experiment reuses none of that physics.

---

## Prediction Activity

Before the control and results are shown, the learner is asked two questions in sequence, for their chosen direction:

1. "Which detector do you think the wave will reach first?" (Hanford / Livingston / Virgo)
2. "Do you think the three detectors will all register the wave at essentially the same instant, or at measurably different times?" (Essentially the same instant / Measurably different times)

Choices are not scored. The control is disabled until both predictions are entered, consistent with the rest of the project.

---

## Experiment Behavior

### Display

- The schematic diagram: three labeled detector points and an arrow showing the chosen incoming direction.
- "Run" animates the wavefront (a simple expanding or sweeping line) crossing the diagram, triggering a labeled pulse at each detector at its computed arrival time.
- A millisecond-scale timeline or readout listing each detector's arrival time relative to the first one to receive it (e.g., "Hanford: 0.0 ms (first) · Livingston: 6.4 ms later · Virgo: 11.2 ms later").

### Results

States the chosen direction, the actual arrival order and the measured time gaps, and compares both of the learner's predictions (first detector, and same-instant-vs-different) to what actually happened. Then shows the sky-narrowing illustration: two arcs (one per detector pair) consistent with the measured gaps, explicitly labeled as an illustrative diagram, not a computed position — stating in plain language that a real detector network uses exactly this kind of timing comparison, across three or more detectors, to narrow a real signal's sky position, which is how events like GW170817 (Experiment 4) could be matched to a location telescopes could point at.

### Introductory text

To be drafted during implementation, covering: the question (can one detector alone tell you where a signal came from?), what happens, the learner's job (both predictions), what to look for, and the assumptions above — subject to the owner's line-by-line wording review per `CLAUDE.md` §28.1.

---

## AI Tutor Behavior

Follows the predict → observe → explain pattern of the prior experiments:

- **Before results:** helps the learner form both predictions; does not reveal the answer.
- **After "Run" completes:**
  1. Observation: "What did you notice about the order and timing of the three pulses?"
  2. Prediction comparison: the learner's two predicted answers beside what actually happened.
  3. Conceptual question: "If you only had one detector, could you have known which direction the wave came from? What does having three give you that one doesn't?"
  4. Explanation: (1) a single detector can tell you a wave arrived, but not which direction it came from; (2) because the wave travels at a fixed, finite speed (`c`, already established in the Relativity chapter) and the detectors are far apart, the arrival-time differences carry directional information, the same way arrival-time differences between your two ears tell you which direction a sound came from; (3) comparing the gaps across pairs of detectors narrows the possible sky region, and a third detector narrows it further than two alone could; (4) this is how real discoveries like GW170817 were matched to a specific patch of sky that telescopes could then point at and observe the matching light (Experiment 4).

---

## Required Physics Tests

1. `arrivalTimeSeconds` returns `0` for a detector placed exactly at the array's centroid, for any direction (sanity check on the reference point).
2. For a direction aligned exactly along the line between two detectors, the arrival-time difference between that pair equals their straight-line separation divided by `c`, to within floating-point tolerance (the maximum-delay case).
3. For a direction perpendicular to the line between two detectors, their arrival-time difference is `0` (the simultaneous case for that pair).
4. `arrivalOrderFor` returns a different full ordering of the three detectors for each of the three `DIRECTION_PRESETS` (confirms the presets were chosen to be genuinely distinguishable, the premise the prediction activity depends on).
5. No arrival-time gap between any two detectors ever exceeds their straight-line separation divided by `c` (a wave cannot arrive at one detector before it could physically have traveled from the other, for any direction).

---

## Decisions Confirmed

Confirmed by the owner in conversation on 2026-10-04:

1. **Three detectors** (Hanford, Livingston, Virgo), not two — closer to the real GW170817 case already named in Experiment 4, and needed to show the sky-narrowing payoff of a third detector.
2. **A simple schematic diagram**, not a real Earth map, consistent with every prior experiment's abstracted visual style.
3. **The sky-narrowing illustration is included** (two illustrative arcs per direction), not omitted, as the payoff of using three detectors instead of two.
4. **Title accepted as proposed:** "Triangulation: Finding Where a Signal Came From."

---

## Decisions Needing Human Review

None open. All four items were confirmed in conversation on 2026-10-04, and the specification as a whole was then approved as written. Exact numeric constants not called out above (the three direction-preset angles, the schematic detector coordinates, the animation's playback timing) are left to implementation judgment, following this project's existing conventions for similar presentational constants in prior experiments.

---

## Success Criteria

1. No existing experiment's physics (chirp, strain, energy loss, Doppler, or `c`'s value itself) is modified or recomputed; this experiment's only new formula is the arrival-time relationship above.
2. The learner makes both predictions before the control and results are shown.
3. The three direction presets produce visibly different, clearly labeled arrival orders and gaps when run.
4. The Results panel compares both of the learner's predictions to what actually happened.
5. The sky-narrowing illustration is clearly labeled as illustrative, not a precisely computed position, consistent with `CLAUDE.md` §9 (a visualization must never imply a physical effect, or a precision, that is not actually part of the underlying model).
6. The learner can, after the tutor conversation, state in their own words why a single detector cannot reveal a signal's direction, and why comparing arrival times across several detectors can.
7. The introduction and results panel both tie this experiment back to Experiment 4's GW170817 multi-messenger example, without restating or recomputing that experiment's own physics.

---

## Implementation Notes

Per `CLAUDE.md` §21/§23 Stage 5 and §6 (one step at a time), the physics model has been implemented (`src/physics/gravitationalWaveTriangulationExperiment.ts`): `DetectorPosition`, `DETECTORS` (three schematic positions whose pairwise straight-line separations approximate the real ones — Hanford-Livingston ≈3,002 km, Hanford-Virgo ≈8,700 km, Livingston-Virgo ≈7,500 km), `DirectionPreset`, `DIRECTION_PRESETS` (three presets at 0°, 250°, 280°), `arrivalTimeSeconds`, and `arrivalOrderFor`. The real speed of light is named `REAL_SPEED_OF_LIGHT_KM_PER_S` (the draft's `SPEED_OF_LIGHT_KM_PER_S` was renamed to match this project's existing `REAL_SPEED_OF_LIGHT` naming convention from `gpsTimeDilationExperiment.ts`, an implementation-judgment naming choice, not a physics change).

`tsc --noEmit` is clean. The three direction presets were spot-checked outside the test suite: they produce three distinct full arrival orders, each with a different detector reached first (Virgo/Livingston/Hanford at 0°; Hanford/Livingston/Virgo at 250°; Livingston/Hanford/Virgo at 280°), with delays in the realistic millisecond range (max ≈28 ms, consistent with the Hanford-Virgo separation) — confirming the premise the prediction activity depends on (Required Physics Test 4). Physics tests are now written and passing (`src/physics/gravitationalWaveTriangulationExperiment.test.ts`), covering all 5 items from "Required Physics Tests": arrival time is 0 at the array centroid for any direction; a detector pair aligned exactly with the chosen direction has an arrival-time gap of exactly its separation / c (checked for Hanford-Livingston at 0°); a perpendicular pair has a gap of exactly 0 (checked for the same pair at 90°); the three `DIRECTION_PRESETS` give three distinct full arrival orders; and no pair's arrival-time gap, sampled across 24 directions spanning the full circle, ever exceeds its separation / c. Full suite (294/294) and `tsc --noEmit` are clean.

Basic UI is also built (`src/components/GravitationalWaveTriangulationExperiment.tsx`): the three direction presets as toggle buttons, an SVG schematic drawing the three detectors and an arrow for the chosen incoming direction, "Run" (animates each detector flashing at its computed arrival time, visually exaggerated per the specification's assumptions, driven directly by `arrivalOrderFor`), and an "Arrival order" readout listing each detector's real arrival-time gap in milliseconds. Wired into the guided journey (`src/App.tsx`, as "Triangulation" under the "Gravitational Waves" group, with the prior experiment's "next" text updated to point to it); a draft introduction (question, what happens, what to look for, assumptions) is included, not yet given the owner's line-by-line review per `CLAUDE.md` §28.1. This step deliberately has no prediction gating, results panel, or tutor yet.

Verified in a browser (`npx vite`, `http://localhost:5183/`): Direction A correctly flashes Virgo first (0.00 ms), then Livingston (5.80 ms), then Hanford (15.81 ms); Direction B correctly flashes Hanford first (0.00 ms), then Livingston (3.42 ms), then Virgo (28.27 ms) — both match the physics tests' hand-verified orderings, and the arrow and readout update correctly when switching presets. `onComplete` fires correctly (the sidebar shows a checkmark on "6. Triangulation" after one run). No console errors. Full suite (294/294) and `tsc --noEmit` remain clean.

The learner prediction interaction is also built: both required questions (per "Prediction Activity") gate the direction presets and Run button until answered, matching the project's established pattern — predictions lock in on first "Run" and a "Change predictions" control reopens both without resetting the chosen direction. Verified in a browser: direction presets and Run are disabled before both questions are answered (clicking a disabled preset has no effect); answering both unlocks them; running locks both predictions in and shows "Your predictions are locked in above..."; "Change predictions" correctly reopens both questions, resets the diagram's flashed state, and preserves the chosen direction (Direction A before and after). No console errors. Full suite (294/294) and `tsc --noEmit` clean.

The Results panel is also built, per the specification's "Results" section: states the chosen direction, the actual arrival order with each gap in milliseconds, compares both submitted predictions (first detector; same-instant vs. measurably-different) to the actual outcome, and closes with the required real-world-grounding paragraph tying the comparison back to GW170817 (Experiment 4). The two "sky-narrowing" arcs are drawn on the diagram only once the run completes, each centered near the chosen direction but deliberately offset from it and from each other (not derived from the actual timing geometry), and the paragraph beneath them explicitly calls them "an illustration, not a computed position" per `CLAUDE.md` §9. Verified in a browser with a deliberately wrong pair of predictions (predicted "Hanford" first and "essentially the same instant" for Direction C): the Results panel correctly showed Livingston arriving first (0.00 ms), then Hanford (1.74 ms), then Virgo (22.96 ms), correctly flagged the first-detector prediction as "off this time," and correctly flagged the timing prediction as "not what you predicted" against the measured 22.96 ms spread. Both arcs rendered on the diagram. No console errors. Full suite (294/294) and `tsc --noEmit` clean.

The AI tutor is also built (`src/components/GravitationalWaveTriangulationTutor.tsx`), following the predict → observe → explain pattern of the prior experiments exactly as specified: an observation question, a prediction-comparison step (restating both submitted predictions against the actual first detector and measured max gap), a conceptual question, then the four-point explanation from "AI Tutor Behavior" (a single detector carries no directional information; the arrival-time differences carry directional information via the invariant `c`, with the two-ears-and-a-sound analogy; comparing gaps across pairs narrows the sky region, referencing the diagram's own illustrative arcs; and the GW170817/Experiment 4 real-world tie-in). Wired with `onExplained`/`onTutorComplete` and a `key={runCount}` reset exactly as the Redshift experiment's tutor is. Verified in a browser: completed all three reflection steps after a Direction A run with both predictions correct (Virgo first, measurably different times); each step showed the correct, prediction-specific text; the four-point explanation displayed correctly; and the App-level "What you learned"/"What's next" chapter summary appeared immediately after, confirming `onTutorComplete` fires correctly. No console errors. Full suite (294/294) and `tsc --noEmit` clean.

After the AI tutor was built, the owner tried the experiment in a browser and reported the diagram was hard to understand: no labels on the two arcs, no explanation of what they represented, and confusion about why only two arcs appear when there are three detectors (and so three possible pairs); the owner also asked whether the animation could be slowed down so the flashes and arcs could be watched developing rather than appearing instantly. Addressed: `VISUAL_DURATION_MS` (the pulse-flash playback length) was increased from 2400ms to 5000ms; the two arcs now sweep into view over a new 1800ms reveal animation (`ARC_REVEAL_DURATION_MS`, a second `requestAnimationFrame` loop keyed on `runCount` so it replays on every run) instead of appearing all at once, with on-canvas labels ("pair 1 (illustrative)", "pair 2 (illustrative)") shown once the sweep finishes; and a persistent "How to read this diagram" caption was added below the diagram (visible even before the first run) explaining the detector dots, the arrow, and explicitly naming why only two of the three possible pairs (Hanford–Livingston, Hanford–Virgo, Livingston–Virgo) are drawn — to keep the picture simple, noting a real localization effort would use all three. A real wording bug was also found and fixed while addressing this: the introduction's assumption bullet said the animation "is sped up," which was backwards (a millisecond-scale real event is being slowed down, not sped up, to become watchable); corrected to "slowed way down." The Results panel's own arc-explanation paragraph was trimmed since the persistent caption now covers it, avoiding duplication. Verified in a browser: the caption renders before any run; after running, both arcs sweep in visibly over the diagram and are correctly labeled; the Results panel reads correctly with no duplicated explanation. No console errors. Full suite (294/294) and `tsc --noEmit` clean.

The owner then reported still not understanding the two dashed curves even after the labels and caption above, asking for a simpler, more detailed explanation and "what are these lines, by the way." Re-examining the design: thin dashed-curve fragments, labeled only "pair 1"/"pair 2," don't visually read as "a range of possible directions," which is the actual idea being illustrated (comparing two detectors' timing narrows the source to a range of directions, not one exact direction — the same idea as a timing gap between your two ears only narrowing a sound to "somewhere on your right," not an exact spot). Redesigned: the two thin arcs became two filled, semi-transparent wedges (pie-slice sectors fanning out from the detector array's center, using the same sweep-reveal animation and angular spans as before, just filled rather than outlined), relabeled "possible directions (A)" and "possible directions (B)" instead of the more jargon-y "pair 1"/"pair 2," and the caption was rewritten from one dense paragraph into three short, concrete paragraphs: what the dots and arrow are; what the two wedges mean, anchored in the same ears/sound analogy now given here as well as in the tutor; and why only two of the three possible pairs are shown. A real display bug was found and fixed while verifying this: at some direction angles a wedge's label point landed at or past the SVG view box's edge and was clipped; fixed by giving labels their own fixed, smaller radius (not the wedge's own radius) and clamping the result inside the view box with margin (`clampToViewBox`). Verified in a browser at two different directions (A and C): both wedges render as clearly visible shaded triangles fanning from the center, both labels stay fully inside the diagram and legible, and the Results panel and arrival order remained correct in both cases. No console errors. Full suite (294/294) and `tsc --noEmit` clean.

The owner then reported still not understanding, this time across the board: the underlying principle, the diagram's caption, and the Results panel wording. Asked to narrow it down, the owner confirmed the wedges specifically were not the problem, but three other things were: why timing reveals direction at all, the Results panel's wording, and what the animation itself was showing. This indicated the introduction had never actually grounded the mechanism before asking the learner to use it. Rewritten from the ground up: the introduction now opens with a new "everyday version of this idea" paragraph (three friends in a field, a shout, working out direction from who-heard-it-when-and-by-how-much) before any mention of detectors, then a "What happens here" paragraph mapping detectors onto that analogy, then a new "A quick worked example" paragraph with real numbers (Hanford-Livingston's ~3,000 km separation, light's ~300,000 km/s speed, and the resulting 10 ms maximum gap) per `CLAUDE.md` §15's simple-math/daily-life guidance — addressing "why timing reveals direction" directly, with a concrete calculation rather than an assertion. "What to look for" was rewritten to explicitly tie the flashing order and gaps back to the shout analogy, addressing "what the animation shows." The Results panel was substantially rewritten: it now states what each number *means* ("Hanford registered the wave before the other two... tells us the wave came from somewhat closer to Hanford's side"), explicitly calls out the last-arriving detector as the one farthest from the source's direction (mirroring the friend who heard the shout last), and restructures the two prediction checks as explicit "Checking your first/second prediction" paragraphs instead of terse one-liners. The two previously separate analogies (the shout, and an ears-and-sound comparison in the "How to read this diagram" caption and the tutor's explanation) were unified into the single shout/field analogy throughout the diagram caption and the tutor, so the learner encounters one consistent mental model across the introduction, the diagram, the Results panel, and the tutor, rather than two different analogies for the same idea. Verified in a browser: the new introduction renders correctly; running Direction B with "Hanford" and "measurably different times" produced a Results panel that states the actual arrival order, explains what it means in plain language tied to the shout analogy, and clearly checks both predictions. No console errors. Full suite (294/294) and `tsc --noEmit` clean.

Its complete-flow test (2026-10-04) covered the full learner path in a fresh browser profile (a new origin, so `localStorage` started empty — confirmed no sidebar checkmarks anywhere beforehand): sidebar navigation into the chapter (`Gravitational Waves` expanded, then "6. Triangulation" selected) reached the experiment from a cold start; the full introduction rendered (question, what happens, your job, what to look for, all three assumptions); the direction presets and Run were confirmed disabled before any prediction was entered; answering both predictions (Livingston / measurably different times) correctly unlocked them; selecting Direction B and running produced the correct arrival order (Hanford 0.00 ms, Livingston 3.42 ms, Virgo 28.27 ms) and a Results panel that correctly flagged the first-detector prediction as wrong and the timing prediction as matching; all three tutor reflection steps displayed correctly, the four-point explanation appeared, and the App-level chapter summary and sidebar checkmark appeared immediately after. "Change predictions" was then exercised: it correctly cleared the Results panel and tutor while leaving the already-completed chapter's "What you learned" summary in place (confirming completion persists independently of trying further directions), and re-answering with new predictions (Virgo / essentially the same instant) and running Direction C produced the correct new Results (Livingston first, 22.96 ms max gap, both predictions correctly flagged as wrong) with no stale data from the first run. The tutor's observe and compare steps were confirmed to use the new run's own data (not the prior run's), driven by the `key={runCount}` reset. A further round of interaction (a third run, triggered while re-verifying the tutor's step transitions) exercised selecting a new direction and prediction mid-session, running again, and completing the tutor a third time — this is allowed by design (`CLAUDE.md` precedent: a learner may try as many directions as they like after their first submitted prediction) and completed correctly with internally consistent results (Direction A, Virgo prediction correct) and no console errors or exceptions at any point across all three runs. Full suite (294/294) and `tsc --noEmit` remain clean. No gaps found.

After this, in a separate conversation, the owner questioned the "How to read this diagram" caption directly: if the two wedges' overlap is still a shaded area with angular extent, how does the learner know the one true direction from it? This was a real gap, not just a wording-clarity issue — the caption said the overlap was "roughly where the true direction must be," which reads as if the overlap pins down the direction, when in fact the overlap itself still spans a range of directions (the wedges are illustrative, hand-offset around the known answer, not a computed intersection — see "Simplifying assumptions" above). Fixed, at the owner's explicit direction, by splitting that paragraph and adding a new one stating plainly that the overlap is a *smaller* range, not one exact direction, and that even real detector networks usually only narrow a source to a patch of sky, not a single point.

A second complete-flow test and final review against this specification, `docs/PROJECT.md`, and `AGENTS.md` (`CLAUDE.md` §21 Step 10, 2026-10-05) was then run to confirm the experiment still holds up end to end with that change in place, in a fresh browser profile with `localStorage` cleared: the full flow (cold start → sidebar navigation → introduction → prediction gating → Direction A run → Results panel → all three tutor steps → four-point explanation → chapter summary → sidebar checkmark) was re-verified, with a deliberately mixed prediction (Virgo correct, "essentially the same instant" incorrect against the actual 15.81 ms spread) to re-confirm the Results panel and tutor both report partial-match predictions correctly. `localStorage` confirmed `{"completed":[25],"explained":[25]}` after the run. No console errors (the three `[EXCEPTION]` messages observed were a Chrome-extension messaging artifact unrelated to the app, not app code). One real gap was found against this specification's Success Criterion 7 ("The introduction and results panel both tie this experiment back to Experiment 4's GW170817 multi-messenger example"): the Results panel and the tutor's explanation both already named GW170817, but the introduction never did. Fixed by adding one sentence to the introduction's opening "The question" paragraph, tying the motivating question directly to GW170817 without restating or recomputing Experiment 4's own physics. Re-verified in a browser: renders correctly. Full suite (294/294) and `tsc --noEmit` remain clean. No further gaps found.

The owner's line-by-line wording approval (`CLAUDE.md` §28.1) for this experiment as a whole has not yet been done — only the "How to read this diagram" wedge-overlap paragraph has been explicitly approved, as written, by the owner (2026-10-05).

### Audit update (2026-11-07)

Brought to the newer rules of CLAUDE.md §14 and §28 (`docs/AUDIT-PLAN.md`, Rule E). The owner answered "all defaults" to the six questions of `docs/audit/gravitational-waves/06-gap-report.md` and "approve with defaults" to the wording in `docs/audit/gravitational-waves/06-draft-wording.md` (2026-11-07). The earlier text of this specification, including its note that the wording approval had not been done, stands except where this note says otherwise. In particular, the "Learner Controls", "Prediction Activity" and "Experiment Behavior" sections are replaced by items 1 to 3 below.

  1. **The page in four Parts.** Part 1 "Predict, then watch" (the two predictions, one Run at a fixed Direction A, one picture), Part 2 "Now try it yourself" (the three direction buttons, A, B and C, "Run at your direction", Drawing A and Drawing B with pink marks for the learner's direction), Part 3 "The results" and Part 4 "The tutor". Parts 2 to 4 appear after the Part 1 run has finished. A "Start over" button, always visible and greyed out until there is something to clear, replaces "Change predictions"; once Run is pressed the guesses are locked until Start over.
  2. **The two predictions.** (1) For a wave from Direction A, which detector will it reach first (Hanford, Livingston, Virgo); (2) will the three detectors register it at essentially the same instant or at measurably different times. The first question used to be asked before any direction existed, so its answer depended on a button pressed afterwards; Part 1 now fixes the direction. At Direction A the answers are "Virgo" and "different" (computed by the module, never typed in the component). No preset gives "same": the smallest largest-gap is 15.81 ms.
  3. **The numbers.** Arrival times after the first detector: Direction A (0°): Virgo 0.00, Livingston 5.80, Hanford 15.81 ms; Direction B (250°): Hanford 0.00, Livingston 3.42, Virgo 28.27 ms; Direction C (280°): Livingston 0.00, Hanford 1.74, Virgo 22.96 ms. The most a gap can be, separation ÷ c, on this map: Hanford to Livingston 10.01 ms, Hanford to Virgo 29.02 ms, Livingston to Virgo 25.02 ms. In Direction A the pair gaps are 10.01, 15.81 and 5.80 ms: Hanford to Livingston is exactly at its limit, because Direction A points along the line between them.
  4. **The picture.** One picture, two panels, on a dark background. Panel A: the three detectors (cyan, turning white-violet at the moment the wave reaches them), an arrow "the wave arrives from here" (amber; pink in Part 2) and, after the run, two sketched wedges. Panel B: a timeline with one row per detector (a dot, a delay line from 0 and the number in milliseconds) on a fixed axis of 0 to 30 ms, drawn when the run has finished. The wedges are recoloured violet and green (pink now means only the learner's own choice) and labelled "possible directions (A)" and "(B)"; they are an illustration, not a computed position, and are listed under "Imagined for the question". Their labels sit to the sides of the wedges so they do not cover the arrow's text.
  5. **The guess marks.** White. Guess 1 (which detector first): a thick ring round the detector chosen and a box "YOUR GUESS: Hanford will be reached first", joined by a line, drawn from the start of the run (the detectors are always drawn); a different guess puts the ring on a different dot. Guess 2 (same instant or different times): a white outline round the Part 1 rows of the timeline, joined to a box "YOUR GUESS: ..." with an equals sign (same) or a "not equal" sign (different), drawn when the timeline is drawn; a marker only, with no size of its own. Neither changes a dot or a row. Guess 1 is also drawn on Drawing A, labelled "for Direction A", and guess 2 on Drawing B beside the pink rows.
  6. **Part 2.** Drawing A is the map at the learner's direction (a pink arrow and a pink "YOUR DIRECTION" tag); Drawing B is the timeline with the Part 1 rows (cyan) and pink rows for the learner's direction on the same 0 to 30 ms scale. A note says that the guesses do not change the drawings or the tables but the buttons do, and that Table 2 says "the same" while the buttons are on Direction A.
  7. **Captions and sources.** Every picture has labels on the canvas and a full caption. The Part 1 picture's caption has a separate section for Panel A and for Panel B (at the owner's request after the first build), each with what it shows, each part in its own bullet, what you see and when, a worked moment and "What to look for" as Look at / What it means / Why it matters (shown once the feature is drawn); Drawings A and B have the single-panel version. Every picture has "Where the real picture comes from". The introduction asks the question and leaves the answer to the tutor: the "friends in a field" example no longer says the nearest friend hears first, and the "only a few milliseconds" line and the 3,000 ÷ 300,000 worked example are moved under the picture, shown after the run. The introduction gains "Your predictions and the real pictures" and "Some new words", a "Words and formulas" box (the formulas held back until after the run) and a "Want to know more?" list (checked 7 November 2026): LIGO Lab "Hearing the Wave", "LIGO's Dual Detectors" and the GWTC-5.0 news page; the LIGO Scientific Collaboration summaries of GW170814 and GW170817; and the abstracts of arXiv 1710.05832 and 1710.05833. The pages were read by a helper through a summariser, not by the agent. The link descriptions give no timing figures before the learner predicts (the GW170814 delays and the 10 ms limit are not stated there). No plain official page gives the Virgo distances to Hanford or Livingston (§29 rule 3(c)): the page calls only the Hanford to Livingston distance real (3,002 km, drawn as 3,000) and does not call 8,700 or 7,500 km real, so the two Virgo limits are limits for this map.
  8. **Part 3.** "Your guesses, beside the results" (no verdict), "How to read these results", a three-row check-up (the most it could be, separation ÷ c, beside the gap found in Part 1, with readings "at the limit: the wave came from along the line between them" and "less than the limit"), Table 1 (the Part 1 run: first, second, third, largest gap, with tags on the rows each guess relates to), Table 2 (the learner's direction beside Direction A, with "How yours compares" saying only "the same", "different", "more" or "less", and "What your numbers show" that updates with the buttons), each with "What this table tells us", and "What about a real network?" (GW170814: adding Virgo cut the area from 1,160 to 100 square degrees, 60 after the final analysis; GW170817: about 30 square degrees, 28 in the final analysis, and the galaxy NGC 4993 found about 11 hours after the wave).
  9. **Tutor.** Three questions available after the run: what did you notice about the order and timing; compare, naming the white ring and the white box beside the timeline, Part 3's check-up and Drawings A and B; one detector against three. Then a seven-point explanation: your guesses marked (from the module), a single detector carries no direction, the principle (the nearest detector first, the shout and an ear comparison that is the agent's own), the wedges, GW170817's sky region, the limit (the check-up's Hanford to Livingston gap at its limit), and the toy-model caveat. The old tutor's phrase "invariant c" is replaced by "the same for everyone".
  10. **Physics module.** New tested functions and constants: `TRIANGULATION_PART1_DIRECTION_INDEX`, `TIMELINE_MAX_MS`, `pairLimitMs`, `DETECTOR_PAIRS`, `arrivalSummary`, `firstDetectorOutcome`, `firstDetectorGuessMatches`, `timingOutcome`, `timingGuessMatches`, `timingGuessMarker`, `gapVersusLimitWord`, `compareWord` and `yourDirectionComparison`, with 10 new physics tests and 10 render tests. The arrival-time formula is unchanged.
  11. **Browser check (agent, 2026-11-07).** Covered the guesses "Hanford" and "Measurably different times", the map mid-run, the finished timeline and its guess mark, the wedges, Part 2 at Direction B (Drawing B and Table 2), the Panel A caption section and the tutor's questions and explanation. Commits `d4173bb`, `3edd70c`, `128c1a2`.
  12. **Not done, and open.** The owner has not reviewed the finished page. Not viewed: Drawing A by eye, the other guess answers, Direction C, "Run again", Start over, the Panel B caption's worked moment and look-at items on the page, narrow widths, other browsers, keyboard use, a real learner. The shout analogy and the ear comparison are the agent's own, not from a source. The two shaded wedges are a sketch (stated on the page).

## Added detail: a real event beside the toy one, why two detectors leave a ring, and since then (2026-11-29)

Built to `docs/audit/gravitational-waves/06-enrichment-draft-wording.md` at the owner's request (the same added-detail pass as Gravitational Waves 1 to 5, to the standard of 2026-11-28: "use exp 7 of Gravity as the standard for all audits and changes going forward"). The owner answered "all defaults" to the eight decisions of `06-enrichment-gap-report.md`, approved the draft wording and its five decisions ("wording approved, defaults accepted"), and then, after viewing the finished page, said it "looks right". The prediction, Parts 1 and 2, the picture and its captions, the check-up, Tables 1 and 2, tutor points 0 to 6 (apart from one added sentence in point 2) and the arrival-time formula are unchanged.

**What was added**
* **Introduction:** a neutral "What this page builds on" paragraph (the arms of the first page, the fixed speed c, GW170817; it gives no timing or answer, which a render test checks) and LIGO Lab's aerial photograph of LIGO Hanford (the large rendition, 1,280 x 853, of "LHO Aerial 2023", in `public/images/gw-triangulation/`), after "What happens". Credit "Caltech/MIT/LIGO Lab", with a link to LIGO's image-use policy and a line saying the page is not endorsed. The caption was written after the picture was viewed: the corner station, the two arms, LIGO's own yellow labels ("4km (2.5mi)", "Mid Station", "End Station"), one look-for item, and "Where the real picture comes from" (measured: a photograph; nothing calculated or imagined; no guess mark).
* **Tutor:** point 2 gains one sentence crediting the ear comparison to LIGO's video ("analogous to listening to the source and turning to face it", with the two LIGO detectors as the ears); the shout stays the agent's own. New point 7: GW170814 reached Livingston first, then 8 ms later Hanford and 6 ms after that Virgo (the LSC summary's figures, rounded to the millisecond), about 14 ms after Livingston (the page's own sum), beside the map's 10.01 ms limit and the real "up to 10 ms"; the real order is Direction C's order with different gaps (1.74 and 22.96 ms on the map). New point 8: each time difference gives "a circle in the sky" (the LSC summary), two detectors one circle, three detectors three circles meeting in two points, in practice bands; a toy mirror example from the module (250 and 110 degrees give the same 3.42 ms Hanford to Livingston gap; Virgo is last at 28.27 ms in one and first in the other, with Hanford and Livingston 17.46 and 20.88 ms after it). New point 9: GW240615, two black holes of about 26 and 30 Suns, placed within 6 square degrees, "the most precise sky localization among all gravitational wave events observed to date", by the two LIGO detectors and Virgo; Virgo rejoined in April 2024. The three points are the exported component `GravitationalWaveTriangulationRealPoints`.
* **Links:** three descriptions changed, no new link: the "Hearing the Wave" description now says "listening to it and turning to face it"; the GWTC-5.0 description no longer says that page describes two detectors placing a source on a ring (it does not; it says Virgo lets scientists "triangulate sources across the sky" and gives GW240615's 6 square degrees); the GW170814 summary's description adds that each time difference gives a circle on the sky.
* **Physics module:** `GW170814_DELAYS_MS`, `LIGO_SITE_SEPARATION_KM`, `realTriangulationFacts`, `mirrorDirection` and `mirrorExample`; 9 new tests (23 in the file). 4 new render tests (14 in the file). The full suite, the type check and the build pass (4,912 tests).

**Corrections and findings**
* **The gap report was wrong about where the ring is.** It said the GWTC-5.0 news page; the page read has no ring wording. The circle is on the GW170814 LSC summary, which also gives the three-circle and band explanation and a footnote that four or more detectors give a single point. The existing GWTC-5.0 link description had repeated the error and was corrected.
* **The real event is GW170814, not GW170817.** No page read gives GW170817's arrival order or delays (the GW170817 page's captions mention "triangulation annuli" only).
* **Virgo's delay after Livingston (14 ms)** is the page's own sum of 8 and 6, marked as such on the page. No uncertainties are given on the source page.
* **The sky areas for GW170814 on the LSC page:** 1,160 square degrees with the two LIGO detectors and 100 with Virgo added (rapid localisation, 90% credible regions); 700 with the two LIGO detectors and 60 with all three in the full analysis. The page's existing text ("1,160 to 100, 60 after the final analysis") agrees.
* **The ring is not in the GWTC-5.0 page, and "two can begin to narrow-down the region" is the LIGO "Dual Detectors" page's wording** (it says "at least 3 detectors are needed to 'triangulate' a signal").

**Source status (read 2026-11-29)**

| Claim | Source | Status |
|---|---|---|
| Livingston first, Hanford 8 ms later, Virgo 6 ms after that; "up to 10 ms" for the two LIGO detectors; "each time difference will be associated with a circle in the sky"; 1,160 / 100 / 60 / 700 square degrees | LSC science summary "GW170814" | Read through a helper |
| "analogous to listening to the source and turning to face it"; "your ears are the two LIGO detectors" | LIGO Lab, "Hearing the Wave" | Read through a helper |
| 3,002 km; about 10 ms; the Hanford photograph and its credit | LIGO Lab, "LIGO's Dual Detectors" | Read through a helper; the photograph was viewed by the agent |
| Photographs may be used for any purpose without prior permission, with the credit; no endorsement | LIGO Lab, "Image Use Policy" | Read through a helper |
| GW240615: 6 square degrees; "the most precise sky localization among all gravitational wave events observed to date"; three detectors; Virgo rejoined April 2024; about 26 and 30 Suns | LIGO Lab news release, 26 May 2026 (GWTC-5.0) | Read through a helper |
| The shout | | **No source**; the agent's own |
| The mirror example | | Built from this module's own formula; flagged on the page as this page's own |
| Virgo to Hanford and Livingston distances; any Virgo photograph's reuse terms | | **Not found** on the LIGO or Virgo pages read |

**Open**
* **Rereading:** every quotation came through a helper and must be checked against the live pages. The GW170814 paper (arXiv:1709.09660) was not read (its PDF was unreadable and its licence is unconfirmed).
* **Not stated by the pages read:** GW170817's delays; Virgo's distances; KAGRA's part in the fourth run and the number of detectors in it. No new link was added; no plain official page was found for a four-detector network (§29 rule 3(c)).
* **Left as approved:** point 8 says "You can see a small version on this page's map", but the map shows the two wedges, not the mirror example.
* **No field guide** (Gravitational Waves 1's covers the field).
* **Not checked by the agent:** the page in a browser (the owner viewed it and said it looks right); the photograph at narrow widths; dark mode; other browsers; keyboard use; a real learner.

## Audit Update: field guide (2026-12-15)

Built as the **fifth experiment of Step 10 of the clean-up plan** (field guides for the chapters that lack one; one experiment at a time; the Gravity chapters and Gravitational Waves 2 to 5 are done), at the owner's "all defaults", completing the audit and content without waiting; the owner then asked to update the specifications and commit (2026-12-15). Draft and source table: `docs/audit/gravitational-waves/06-fieldguide-draft-wording.md`. Committed `0425b9c` (code). The wording was built on the owner's defaults and was **approved by the owner on 2026-12-15** (§28.1). The introduction, Parts 1 to 3, the Words and formulas box, the tutor's points 0 to 9, the links, the toy map and every earlier number do not change. **No new physics is introduced:** the ring angle uses the page's own cosine rule, and the whole sky is 4π × (180 ÷ π)² square degrees.

**What changed.** A "sky-localisation field guide" (`GravitationalWaveTriangulationFieldGuide.tsx`) appears after the tutor's explanation (rendered inside the tutor, after point 9). It is not shown earlier, so it gives nothing away before the guesses (§12). Seven sections:
1. Myth, fact or still a mystery? (five rows: a single detector; the same moment; two detectors, "half right"; Virgo made a small difference; three detectors give a single point, "not yet").
2. Six real sky areas on one picture: **our own log-scale bars** of GW150914 (600 square degrees, two detectors), GW170814 (rapid two-detector 1,160; rapid with Virgo 100; full 60), GW170817 (28) and GW240615 (6), each with its share of the whole sky (1.5 percent down to 0.01 percent), a "How to read this picture" caption, a worked moment (1,160 ÷ 100 = 11.6; 600 ÷ 6 = 100), three look-at / what-it-means / why-it-matters items and a "Where the real picture comes from" line.
3. What a real gap of 6.9 milliseconds means: GW150914's 6.9 (+0.5, −0.4) ms of a 10.01 ms limit gives cos(angle) = 0.69, an angle of about 46.4 degrees (49.5 to 42.4), a band about 7.2 degrees wide; marked calculated here, and not the paper's patch.
4. More detectors: Virgo joined on 1 August 2017; KAGRA "as of October 2019"; LIGO-India approved April 2023 ("first observations expected by the end of the decade", a status of that date); "at least four comparable detectors" to localise a source anywhere.
5. A timeline. 6. How sure are we? 7. Where the sources differ (the GW170814 abstract's 1160 to 60 mixes a rapid with a full analysis, a 19.3-fold shrink, against 11.6 and 11.7 times like with like; GW170817's 28, 31 and 35; the delays "8 and 6" against "∼8 and ∼14"; KAGRA 2019 against 2020; rapid against full), and what the guide does not tell you.
Then "Going further" (five new links: the GW170814 paper, the GW150914 paper, LIGO-India, India's approval, Our Sister Facilities) and a source note.

**Physics module (CLAUDE.md §9, §10).** `GW150914_TIMING`, `WHOLE_SKY_SQUARE_DEGREES`, `ringAngleDegrees`, `gw150914Ring`, `SKY_AREAS`, `SKY_AXIS`, `skyLogFraction`, `skySharePercent`, `shrinkFactor` and `GW170814_FULL_TWO_LIGO_SQUARE_DEGREES` in `src/physics/gravitationalWaveTriangulationExperiment.ts` (6 new tests, 29 in the file); 6 new render tests (20 in the file). Full suite 6,794 tests, `tsc` and `npm run build` pass.

**Corrections made on the way.** Three unsourced claims were removed or softened (Virgo "did more than any improvement in a month"; "a hundred times easier"; that the 600 square degrees "also uses" strength and phase); the ring angle is 46.4 degrees and the band 7.2; the picture's footnote was fitted into its frame after the browser view.

**Gaps recorded (§29 rule 3(c)), searched 2026-12-15:** a plain official page on what a fourth detector removes; Virgo's distances from the LIGO sites; LIGO-India's status after April 2023; GW170814's delays with uncertainties.

**Not checked:** narrow widths, dark mode, other browsers, keyboard use; sections other than the opening and the picture were not viewed by eye; the official pages came through a summarising fetch tool and were not re-read a second time; the two papers were read from their PDFs. Checked in Chrome on the dev server (about 1,295 px): the flow to the tutor's explanation, the picture (one cut-off footnote fixed and re-viewed), no horizontal overflow, all seven headings and five links present.

## Audit Update: opening hook (2026-12-20)

Approved by the owner on 2026-12-20 ("approved. update specs and commit"); code in `fc0c50b` (`src/components/GravitationalWaveHooks.tsx`). This chapter had no opening paragraph of facts, so one was added in the boxed style of Cosmology 1, Relativity 1 to 11, Gravity 1 to 9 and Gravitational Waves 7: title "A patch of sky 130 Moons wide", two short paragraphs of real figures, and a source line ("Where these facts come from: the LIGO science summary "GW170817 and the gamma-ray burst" (the paper, arXiv 1710.05832, gives the 28 square degrees); the Moon comparison is our own arithmetic (a full Moon of 0.52 degrees is about 0.21 square degrees, so about 130 Moons). As of December 2026."). It gives no answer to the chapter's prediction (CLAUDE.md §12); note: the 7-millisecond Hanford-Livingston delay is left out, because it answers the prediction. The figures were checked against the live pages on 2026-12-20 through a summarising fetch tool, so quotations are extracts, not guaranteed verbatim. Title, paragraphs and source line are new wording, approved with the rest. Not checked: narrow widths, dark mode, other browsers.
