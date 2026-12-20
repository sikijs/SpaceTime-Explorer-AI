# Experiment 8: Drawing Spacetime

**Status: APPROVED by the project owner.** The defaults proposed under "Decisions Needing Human Review" stand. The title is a working title (see Decision 5).

**Implementation: complete.** Physics view layer (`src/physics/spacetimeDiagramView.ts`), interface (`src/components/Experiment8.tsx`), prediction, results panel, and tutor (`src/components/Experiment8Tutor.tsx`) are in place, following the design below. It has had its complete-flow test and its final review against this specification (§21 Step 10; two gaps found there — a missing assumption bullet and unlabeled diagram events — were fixed). The owner's line-by-line wording approval (§28.1) was explicitly skipped, not granted.

## Overview

Experiments 3, 6, and 7 each computed a relativistic effect as a set of numbers: a moving clock's tick duration (time dilation), a block's contracted length (length contraction), and two event times that disagree between frames (relativity of simultaneity). Each experiment showed its own result on its own, separate display.

Experiment 8 does not introduce a new physical effect. It introduces a new **way of looking at** the results the learner already produced in Experiment 7: a **spacetime diagram**, with position on one axis and time on the other, where a still object is a vertical line, a moving object is a slanted line, and a flash of light is a line at a fixed slope. The learner sees the same block, the same flash, and the same two events from Experiment 7 — this time drawn as a single picture instead of two numbers.

This was raised as a candidate direction after Experiment 6 (alongside length contraction and a "twin journey" idea; see `06-length-contraction.md` Overview) and reaffirmed as a candidate after Experiment 7 (`07-relativity-of-simultaneity.md`, "Relationship to Later Experiments"). The project owner has confirmed this experiment should stay in the **lab frame only**: it does not draw the block's own reference frame as a second, tilted set of axes, and it introduces no Lorentz transformation. That remains a possible later experiment, not part of this one.

---

## Learning Objective

After this experiment, the learner should understand:

1. A spacetime diagram plots an event as a point: one axis for position, one axis for time.
2. An object that is not moving is a vertical line on the diagram (its position never changes). An object moving at a steady speed is a slanted line, called a **worldline**.
3. Because light always travels at `c` in the lab (Experiment 5), a flash of light is a worldline at a fixed slope on every diagram drawn this way — the same slope regardless of the block's speed.
4. The two events from Experiment 7 (the flash reaching the back end, then the front end) are the points where the block's worldlines cross the light's worldlines. The diagram makes it visible, without recomputing anything, why the back end is reached first: its worldline leans toward the flash, so it meets the light sooner.
5. This is the same result as Experiment 7, seen a different way — geometry and the numbers agree.

---

## Physical Situation

### Reused from Experiments 6 and 7

The same block (rest length `L0 = 0.5` light-second), moving along its own length at a chosen speed `v`, with a flash released from its exact center. No new physical setup is introduced.

### What is new

Only the **display**: instead of two side-by-side panels showing values at a moment in time (Experiment 7's approach), Experiment 8 shows one static diagram with position on the horizontal axis and time on the vertical axis (time increasing upward, the standard convention — see Decision 2), covering the whole run from the flash to the later of the two events.

### Simplifying assumptions (all must be stated to the learner)

- Everything is drawn in the **lab's** reference frame only. The block's own frame is not drawn as a separate set of axes in this experiment.
- Flat spacetime: no gravity, no acceleration, constant velocity only (same as Experiments 3–7).
- Light travels at the same speed `c` in the lab in both directions (Experiment 5), reused without re-derivation.
- The block's length, seen from the lab, is `L0 · √(1 − v²/c²)` (Experiment 6's length contraction), reused without re-derivation.
- The flash is released from the exact center of the block, as in Experiment 7.

### Not introduced

The Lorentz transformation, the block's own frame as tilted axes, the invariant spacetime interval, light cones as a general concept (only the two specific light worldlines from this block's flash are drawn), and any experiment beyond this block-and-flash scenario (e.g., a diagram of the Experiment 3/4 moving clock is not part of this proposal — see Decision 4).

---

## Physics Model

No new physical calculation. This experiment adds a small, tested **view** layer that packages Experiment 7's already-computed results into plottable lines and points — it must not recompute or duplicate any physics, only reuse it.

Proposed structure (working name `src/physics/spacetimeDiagramView.ts`):

```typescript
interface WorldlinePoint {
  position: number // light-seconds
  time: number      // seconds
}

interface SpacetimeDiagramData {
  backWorldline: [WorldlinePoint, WorldlinePoint]   // from t = 0 to the run's end
  frontWorldline: [WorldlinePoint, WorldlinePoint]
  leftLightWorldline: [WorldlinePoint, WorldlinePoint]  // flash traveling toward the back end
  rightLightWorldline: [WorldlinePoint, WorldlinePoint] // flash traveling toward the front end
  backEvent: WorldlinePoint   // where leftLightWorldline meets backWorldline
  frontEvent: WorldlinePoint  // where rightLightWorldline meets frontWorldline
}

function spacetimeDiagramFor(result: SimultaneityResult): SpacetimeDiagramData
```

`spacetimeDiagramFor` derives every value directly from `runSimultaneityExperiment`'s existing `SimultaneityResult` (`src/physics/relativityOfSimultaneityExperiment.ts`) — it takes no independent inputs and performs no relativistic calculation of its own, only geometry (straight-line endpoints from already-known positions, times, and velocity).

---

## Learner Controls

- **Speed of the block:** same presets and range as Experiments 6–7 — 0c (at rest), 0.1c, 0.3c, 0.5c, 0.8c, or Other from 0.01c to 0.9c.
- No duration or length control: the diagram always covers from the flash (`t = 0`) to the later of the two events, as in Experiment 7.
- Unlike Experiments 1–7, there is no playback/animation — the diagram is drawn complete, since the point of this experiment is to see the whole history as one picture rather than watch it unfold. (Flagged for confirmation — see Decision 3.)

---

## Prediction Activity

Before seeing the diagram, the learner sees the same scenario as Experiment 7 (reusing its wording) and this question:

> Here is a spacetime diagram: position goes across, time goes up. A line that leans over means something moving. A flash of light is released from the middle of the block and travels outward in both directions. **On the diagram, which worldline will the light cross first: the block's back end, or its front end — or will it cross both at the same time?**

Choices: "The back end's worldline" / "The front end's worldline" / "Both at the same time". Not scored. START is disabled until a prediction is entered, as in Experiments 1–7.

(This mirrors Experiment 7's Part 1 prediction, reframed geometrically. Experiment 7's Part 2, about the block's own point of view, does not apply here since that frame is not drawn — see Decision 1.)

---

## Experiment Behavior

### Introductory text

Before the learner predicts, plain-language text explains (wording to be drafted for the owner's approval, `CLAUDE.md` §28.1):

- The question: is there a way to see everything from Experiment 7 in one picture, instead of two numbers?
- What a spacetime diagram is: position across, time up; a point is an **event** (the same word introduced in Experiment 1, now given a place as well as a moment); a straight line is a **worldline**, the history of something moving at a steady speed.
- That light's worldline always has the same slope, because light always travels at `c` in the lab (Experiment 5) — so every flash in this experiment looks the same on the diagram, no matter the block's speed.
- What is being done: the same block and flash as Experiment 7, drawn instead of computed.
- The learner's job and the assumptions, including that only the lab's frame is drawn here.

### Display

One diagram: position on the horizontal axis, time on the vertical axis. Drawn on it:

- The block's back-end and front-end worldlines, from `t = 0` to the end of the run.
- The two light worldlines from the flash, drawn as straight lines at a fixed slope (the same visual slope at every block speed, since `c` is constant).
- The two events, marked where light meets each worldline, labeled with their lab times (matching Experiment 7's values exactly).
- A `v = 0` baseline (reachable via the 0c preset) where both worldlines are vertical and both events sit at the same height (same time).

Owner's decisions of 2026-11-10:

- **"Block", not "rod".** The object is called a block on this page and everywhere else in Experiments 7 to 11 (see Experiment 7).
- **An introduction sketch, "From a block to two leaning lines (a sketch, not the real diagram)",** placed after the "One block, two worldlines" paragraph. Two pictures at one scale: "ONE MOMENT" (the pale rectangle labelled BLOCK, blue back end, purple front end) and "MANY MOMENTS, STACKED" (the same block at four moments 0.2 s apart, each 0.1 light-second to the right of the one below, with the blue and purple lines joining the back ends and the front ends, and arrows marked "time" and "position"). It is fixed (block at 0.5c), does not follow the speed controls, has no flash and gives no answer to the prediction. Its caption (what is drawn, a worked moment, three "Look at / What it means / Why it matters" items, and "Where this picture comes from") was approved as drafted on 2026-11-10. The positions come from `blockSketchFor` in `src/physics/spacetimeDiagramView.ts`, tested in `spacetimeDiagramView.test.ts`, and the picture is in `src/components/Experiment8Sketch.tsx`.
- **A second introduction sketch, "From a flash to two leaning lines (a sketch, not the real diagram)",** placed after the "Light's worldline" paragraph. One picture, "FLASH OF LIGHT, AT FOUR MOMENTS": an amber dot (the release, time 0), two dots at each of 0.2, 0.4 and 0.6 s (one left, one right, each `c × t` from the release point), a blue dashed line on the left and a purple dashed line on the right forming a V, and arrows marked "time" and "position", at the same scale as the block sketch. It has no block, so it gives no answer to the prediction. Its caption was approved as drafted on 2026-11-10. The positions come from `flashSketchFor` in `src/physics/spacetimeDiagramView.ts` (tested), and the picture is `FlashToLinesSketch` in `src/components/Experiment8Sketch.tsx`.

### Run

Static: the whole diagram for the chosen speed appears at once after START. No animation or playback (see Decision 3).

---

## Results Display

After the diagram appears, show values only, neutrally (Predict → Experiment → Observe → Explain), matching Experiment 7's numbers exactly since no new calculation is introduced:

- The block's length in the lab at this speed (reused from Experiment 6).
- Both events' lab times (reused from Experiment 7).
- The learner's prediction, shown beside which worldline the diagram shows crossing first.

---

## Expected Observations

1. At `v = 0`, both worldlines are vertical and both events line up at the same height.
2. At `v > 0`, the back end's worldline leans toward the incoming light and crosses it lower on the diagram (earlier); the front end's worldline leans away and crosses higher (later).
3. Both light worldlines keep the same slope regardless of the block's speed.
4. The event times read off the diagram match the numbers already seen in Experiment 7.

---

## Expected Learner Understanding

The learner should be able to say: "A spacetime diagram shows position and time together. Something moving is a slanted line; light is always the same slant. I can see on the diagram why the back end lights up first when the block moves — its line leans toward the flash — without needing to recompute anything. It's the same answer as Experiment 7, just drawn."

---

## New Concepts Introduced

1. **Spacetime diagram**: a plot with position on one axis and time on the other.
2. **Worldline**: the path an object traces on a spacetime diagram as time passes; a straight worldline means steady motion.
3. The geometric meaning of light's constant speed: always the same slope on the diagram, whatever the block's speed — a visual restatement of Experiment 5.
4. **Event**, extended: Experiment 1 introduced an event as a moment in time; here an event is also a place — a single point on the diagram.

---

## Relationship to Previous Experiments

- **Experiment 1:** introduced the word "event" for a moment in time; this experiment extends it to a point in space and time.
- **Experiment 5:** established that light travels at `c` in the lab regardless of source motion — shown here as a fixed slope.
- **Experiment 6:** established length contraction, reused without re-derivation for the block's worldline positions.
- **Experiment 7:** established the two events and their lab-frame times; this experiment draws them rather than recomputing them.

## Relationship to Later Experiments

None approved. A version of this diagram that also draws the block's own frame as tilted axes (requiring the Lorentz transformation) is a candidate for a later experiment, not part of this proposal. A similar diagram for the Experiment 3/4 moving clock (showing time dilation geometrically) is also a candidate, not part of this proposal (see Decision 4).

---

## Required Physics Tests

1. `spacetimeDiagramFor` never recomputes a relativistic value; every position, time, and slope it returns is traceable to `runSimultaneityExperiment`'s result or to the block's velocity, with no independent formula duplicated.
2. At `v = 0`: both worldlines are vertical (constant position over time) and both events occur at equal height (equal time).
3. For every tested `v > 0`: the back worldline's slope equals `v`, the front worldline's slope equals `v`, and both light worldlines have slope exactly `1` (in units where `c = 1`) in their respective directions.
4. The two marked events match `backEventLabTime`/`frontEventLabTime` and their corresponding positions from `runSimultaneityExperiment`, at every tested speed.
5. Deterministic across repeated calls; independent of any UI or animation state; sweep over every allowed speed in 0.01 steps, matching Experiments 6–7's test coverage pattern.

---

## AI Tutor Behavior

Follows the pattern of Experiments 3–7. No pre-run step, silent during the run (there being no animation, this means silent until the diagram is shown), each step after needs a typed answer.

- **After the diagram appears:**
  1. Observation: "Look at the diagram. Which worldline does the light reach first?"
  2. Prediction comparison: the learner's predicted worldline beside the actual one, with the two event times from the diagram.
  3. Conceptual question: "Why does the back end's worldline meet the light sooner, just from looking at the picture — without recalculating anything?"
  4. Explanation, using the diagram's own numbers: (1) a worldline that leans toward the flash covers less distance to the meeting point; (2) light's worldline always has the same slope, so a leaning worldline reaches it sooner; (3) this is the same result as Experiment 7 — relativity of simultaneity — now seen as a fact about the geometry, not just a calculation; (4) this way of drawing events and motion together is called a **spacetime diagram**.
  - The tutor must not introduce the Lorentz transformation, the block's own frame's axes, or the invariant interval; those are outside this specification.

---

## Decisions Needing Human Review

All resolved by the project owner; the implementation should follow the defaults proposed above unless noted otherwise.

1. **Scope: lab frame only — resolved.** This experiment does not draw the block's own frame as tilted axes, and introduces no Lorentz transformation.
2. **Axis convention — resolved.** Position horizontal, time vertical (increasing upward), the standard convention for these diagrams.
3. **No animation/playback — resolved.** The diagram is drawn complete rather than animated.
4. **Single diagram only — resolved.** This experiment covers only the Experiment 6/7 block-and-flash scenario. A diagram for the Experiment 3/4 moving clock is not included here and would be a separate, later experiment if wanted.
5. **Title — resolved.** Kept as the working title, "Drawing Spacetime."
6. **Prediction form — resolved.** A single three-way choice (back end / front end / same time), dropping Experiment 7's second prediction part (frame agreement), since the block's own frame isn't shown here.

### Implementation notes (tutor)

- **Daily-life example (added 2026-09-26, at the owner's request, per `CLAUDE.md` §15).** A "A familiar version of this" paragraph was inserted before step 1, comparing the spacetime diagram to an ordinary distance-vs-time graph (e.g., two cars leaving the same spot at different speeds, where two lines cross tells you when and where they meet). It names the general graph-reading skill the learner is already using — a line's lean, the meeting point — before applying it to the block-and-flash case, without touching relativity itself. **Wording fixed 2026-11-25 (owner approved the draft: "go ahead with items 1 to 6"):** the paragraph said "a steeper line means faster", which is true of a graph with time across the page but the wrong way round on this diagram, where time runs up and a faster object leans further from upright. It now says so, in plain words, and warns that graphs with time across the page work the other way. The same fix was made in the tutor's step 2 ("get steeper" became "lean over further"), in the introduction's "Light's worldline" paragraph ("steeper or shallower"), in its car paragraph (which no longer says this is a graph the learner has likely seen in maths class, because those usually put time across), in the sketch caption ("steeply", "steeper or shallower") and in the Words box's "Lean" entry.

---

## Success Criteria

1. The view layer computes worldlines, light lines, and events entirely from Experiment 7's existing physics results, with no independently recomputed relativistic value.
2. The learner predicts before seeing the diagram; START requires a prediction.
3. The diagram makes visible, without new calculation, why the back event happens first when the block moves.
4. Results are shown neutrally, then explained by the tutor after the learner responds.
5. The learner can describe a spacetime diagram, a worldline, and why light is always the same slope on one.
6. The experiment introduces no Lorentz transformation, no tilted axes for the block's frame, and no invariant-interval formula.

## Audit Update (2026-11-10)

Built to `docs/audit/relativity-of-time-and-motion/08-draft-wording.md` (approved by the owner on 2026-11-10, "all defaults" to the sixteen questions in `08-gap-report.md`). This section records what the page now does; where it differs from the text above, this section wins.

- **The page in four Parts.** Part 1 (amber): the one guess, START and the diagram, fixed at 0.5c. Part 2 (pink): the speed (0c baseline, 0.1c, 0.3c, 0.5c, 0.8c, "Other" 0.01c to 0.9c, opening at 0.8c) and a diagram that follows it, with "Runs so far". Part 3 (teal): the results, with a note under each block. Part 4 (blue): the tutor. The introduction, both sketches, a collapsed "Words and formulas" box and the "Want to know more?" list sit above Part 1.
- **Parts 2, 3 and 4 appear when the Part 1 diagram has finished drawing**, not when START is pressed, and `onComplete` fires then. (Before, the results and the tutor appeared while the diagram was still drawing.)
- **The diagram** is drawn on a dark ground with axis names and arrows ("position (light-seconds)", "time (seconds)"), tick marks every 0.1, a grid, and a key naming every drawn thing (the block's back and front ends, the light going to each end, the flash release, an event). The dots say "Back end reached" and "Front end reached" with their times. Part 1 is sized to its own run; Part 2 is drawn at one scale for every speed, sized for the block at rest and the fastest run (0.9c).
- **The guess marker (Predictions and the Real Results).** The guess is a choice, so it is a white **marker**: a thick ring and a pointer on the guessed dot, joined by a dashed white line to a box "YOUR GUESS: ..." above the diagram. For "both at the same time" both dots are ringed and share one box. **No line joins the two dots**: that would be the "same moment" line that Experiment 9 asks the learner to predict. The marker appears only once the dot it points at is drawn, never moves a dot, and is shown again beside the results. Part 2 has no marker; the learner's speed is written in pink.
- **Start over, not Change prediction.** "Start over" is always visible and greyed until there is something to clear and while a diagram is drawing; the guess is locked after START. "Replay" redraws Part 1's diagram without touching the results or the tutor.
- **Results.** Speed; the block's length seen from the lab; the two events (times and positions) and their gap; the guess as a tag. The old "Actual result" line is gone. No check-up table and no setting-following table (every number comes from the same geometry a check would use).
- **Tutor.** Observe, compare (names the white marker), conceptual, then the explanation (the cars paragraph, steps 1 to 4, then "Your guess, marked" with no score and "Try it in Part 2" with the gaps from the module). Part 1 is fixed at 0.5c, so the tutor never meets the 0c case.
- **Chapter titles replace chapter numbers** in the learner-facing text ("One clock", "Why can't light go faster?", "Does motion change length?", "At the same time... for whom?").
- **Physics module** (`src/physics/spacetimeDiagramView.ts`, tested): `actualOrderFor` and `orderWording` (moved from the component), `guessMarkerFor`, `diagramTicksFor` (one diagram or several), `markOrderGuess`, and the two sketch functions `blockSketchFor` and `flashSketchFor`. Components: `Experiment8.tsx`, `Experiment8Pictures.tsx`, `Experiment8Sketch.tsx`, `Experiment8Tutor.tsx`; render tests in `Experiment8.test.tsx`.
- **Links.** Three from the start (two NASA speed-of-light pages and Einstein Online, "The speed of light") and one after the tutor's explanation (Einstein Online, "Spacetime"). Gaps recorded in the draft wording (section 10): no plain official page on worldlines (ESA, CERN and LIGO searches not run), a graph of position against time not searched, no plain official page for the light-second, Minkowski's 1908 lecture not linked, a Perimeter Institute lecture found but not watched. The helpers who fetched the pages returned summaries, not raw text.
- **Specification header.** The line near the top saying the owner's line-by-line wording approval "was explicitly skipped, not granted" is stale: the owner has since approved the wording (2026-10-13, and the audit wording on 2026-11-10). Left as written above until the owner says to change it.

## Added detail (2026-12-07)

The same pass as Relativity 1 to 7 (`01-clock.md` §21; `02-two-clocks.md` to `07-relativity-of-simultaneity.md`, "Added detail"), to the Gravity and Curved Spacetime 7 standard, with the owner's rule of 2026-12-06 that **the introduction must hook the learner and make them curious and excited**. The owner answered "all defaults" to the nine questions of `docs/audit/relativity-of-time-and-motion/08-enrichment-gap-report.md` (including decision 3, sourced points on the history and real uses of the picture with the honest limit, and decision 6, a line-by-line re-read of the page) and "all defaults" to the eight questions of `08-enrichment-draft-wording.md`, then "approved" after reviewing the built page. The earlier text, including the Audit Update of 2026-11-10 above, stands except where this section says otherwise; where they conflict, this section wins. Commits: physics `974aa3b`, interface `02ba33a`.

**The rule for this page (CLAUDE.md §12).** The learner predicts which worldline the light crosses first: the back end's, the front end's, or both at once. The learner has met the answer in Relativity 7, but the page does not assume it. Before Part 1 nothing says the back end's line is crossed first, gives 0.144 or 0.433 s, or draws the lean toward the flash, and no line joins the two dots. Tests check that the hook and the timetable contain none of "0.144", "0.433", "0.289", "0.250", "back end", "front end", "first", "earlier", "lower", "same moment", "same time", "Minkowski" or "worldline", and that the page before the explanation contains none of "Minkowski", "Feynman", "Going further", "field guide", "How far does a line lean", "World-line", "wikisource" or "plus.maths.org".

1. **Hook** (new, above "The question"; Option A): "**In the 1870s, a French scientist drew a train timetable as a picture.** Étienne-Jules Marey published it, from a design by Ibry. Along the top are the hours of the day. Down the side are the stations from Paris to Lyon. Each slanted line is a train: where two lines cross, two trains pass each other." Then: "**Could one picture like this show where a flash of light meets the two ends of a moving block?** In this chapter we draw one, with a flash of light and a block instead of trains. One thing is turned around: here, time runs up the page. You will guess where the light and the block's two ends cross."
2. **Image** (introduction): Marey and Ibry's train graph, `Ibry's Visual Train Schedule.png` on Wikimedia Commons (1908 x 1077 px; resized to 1,300 x 734; Marey, 1878, from *La Méthode graphique*, page 20 per Commons, with a sister file saying 1879; public domain because Marey died in 1904 and the work was published before 1931; viewed in Chrome). It is a **drawing**, not a photograph. What I saw when I looked at it: hours across the top and bottom, stations down the left from Paris at the top to Lyon at the bottom, and the printed caption "Fig. 7. Graphique de la marche des trains sur un chemin de fer, d'après la méthode de Ibry." Commons says only "A train schedule designed by Ibry and published by Étienne-Jules Marey in his book on data visualizations"; that each slanted line is a train and that two lines crossing are two trains meeting is **our reading of the picture**, and the caption says so. The caption tells the learner that time runs across here and up on the page's own diagram.
3. **Wording changes from the line-by-line re-read (owner's decision 6), all by default:** **R1** the typed "about 300,000 km", "150,000 km", "30,000 km" and "60,000 km" (introduction, Part 2's note, the words box, the diagram's caption and both sketches) now come from `lightSecondsToRoundedKm`; **R2** the "Want to know more?" paragraph reads "Checked on 7 December 2026… More pages appear after the tutor's explanation."; **R3** the tutor's first paragraph adds "The train timetable at the top of this page is exactly such a graph, with time drawn across instead of up."; **R4** tutor point 3 already names "At the same time... for whom?" and was left as it is. The rest of the page's wording (the sketches' captions, the worked moment, what to look for, the Part 2 note, the results notes, tutor steps 1 to 6) was read and nothing else needed changing. The words box's worked example "0.2 ÷ 1 = 0.2" is an example, not a measured number, and was left typed.
4. **Links before Part 1:** four, replacing three: NASA Glenn "How 'Fast' is the Speed of Light?" (kept), NASA Science (Hubble) "Time Travel: Observing Cosmic History" (June 2026; replaces the old "How Big is Space?" address, as in Relativity 7), Einstein Online "Elementary Tour, part 4" (kept) and Oak National Academy "Interpreting distance-time graphs" (**its standing as an official source was not checked**, and the page says so). **Words box:** "Timetable graph" and "Slope / steepness" before the run; "World-line / world-point", "Feynman diagram" and "Lean (in degrees)" only after the tutor.
5. **Tutor, new after "Try it in Part 2"** (points 1 to 6 unchanged apart from R3; **numbered 7 to 9, not 8 to 10 as in the draft, because the tutor's own "Try it in Part 2" is point 6**): **7. Where does this picture come from?** (Minkowski's 1908 sentence in Saha's 1920 translation; "the world-line" and "a world-point"; timetables had been drawn as graphs before, and "we are not saying Minkowski took the idea from them"; the limit that a spacetime diagram is a drawing of a calculation and nobody has photographed a world-line); **8. Do physicists still draw these?** (Plus magazine: a Feynman diagram has space across and time up, and "the straight and wriggly lines don't represent real trajectories of particles, but only probabilities…"; the limit that it is a related picture and no official laboratory page could be read); **9. What this page did not show** (pointers to "Same Time, Different Line", "The Twin Paradox" and "Light Cones"). Titles are the learner-facing ones.
6. **"Going further"** (after the explanation, replacing "More to read"): three links: Einstein Online "Elementary Tour, part 5: Spacetime" (kept), Minkowski's "Space and Time" in Saha's translation on Wikisource, and Plus magazine's "Quantum pictures" (a university outreach magazine, not an official laboratory). The Perimeter Institute lecture (only its abstract could be read) and the UNLV page are not linked.
7. **Field guide** ("How far does it lean?", four stops): (1) our own drawing **"How far does a line lean?"**: position across and time up on equal scales, a grey straight-up line for a parked thing with the real speeds (a brisk walk 0.00000026°, the speed of sound 0.000065°, the ISS 0.0015°, Earth round the Sun 0.0057°) listed beside it as too small to draw, a teal line for the block at 0.5c (26.6°) and an orange dashed line for light (45.0°), with a full caption (worked moment, three look-fors in the three-part form, "Where the real picture comes from": calculated here, measured by others for the four speeds, imagined for the block); (2) the **"How far does it lean?"** tool (six choices or a typed fraction of c from 0 to 1): the ISS opens at 7,778 metres a second, 1 part in 38,500 of the speed of light, leaning 0.0015°; (3) **where the picture came from**: Minkowski's portrait (`Hermann Minkowski Portrait.jpg`, public domain, the "author" field names the subject so **the photographer is unknown**; resized to 565 x 760) and his words, with the limits; (4) pointers. The flash dots keep the Part 1 colours (orange and green); the block's one line is teal, not the blue and purple of its two ends; the grey is `#9ca3af`, darkened from `#cbd5e1` because the lighter grey read as white, which is reserved for the learner's guess.
8. **Physics module** (`spacetimeDiagramView.ts`; existing functions and results unchanged). Added and tested: `leanAngleDegrees` (0 at rest, 26.565 at 0.5c, 45 for light; refuses a speed below 0 or above c), `worldlineLeanFor` (fraction of c, "1 part in N", the lean), `LEAN_EXAMPLES` (six rows with sources; mph converted with Relativity 6's 0.44704, km/h with ÷ 3.6) and, in the Relativity 7 module, `lightSecondsToRoundedKm`. 8 new tests in the view file (52), 2 in the simultaneity file (34); fourteen deliberate breaks caught plus two label breaks closed after the first test missed them; one break is equivalent (a range check made redundant by the angle function's own). `Experiment8.test.tsx` now has 29 render tests (13 new). **Forty-eight** deliberate breaks were tried on the interface (20 in part A, 28 in part B); those that first survived (the image credit, "drawing" for "photograph", light drawn twice in the grey list, the fraction wording's threshold, the Wikisource link, the "we are not saying" sentence, the drawing or the tool removed from the guide) were closed with new assertions and re-tried. Full suite: 176 files, 5,824 tests; type check clean.
9. **Bugs found and fixed:** the JSX line break lost the space in "about300,000 km" and "60,000km" after R1 (caught by the new test); the tool said "Light goes 300,000,000 metres every second… this is 1 of the speed of light" for light (found in Chrome: the speed was rounded to three digits and 1 was called a fraction; it now shows whole metres from 100 up and "That is the speed of light itself."); the grey that read as white (above). The tutor's explanation was moved into its own exported component, `Experiment8Explanation`, so its wording can be tested.
10. **Sources (read 7 December 2026 through helper agents using a summarising fetch tool, so every quotation is an extract).**

   | Idea | Source | Date printed |
   |---|---|---|
   | The train graph: "A train schedule designed by Ibry and published by Étienne-Jules Marey in his book on data visualizations" | Wikimedia Commons, `Ibry's Visual Train Schedule.png` (public domain) | 1878 (a sister file: 1879) |
   | "Henceforth, space for itself, and time for itself shall completely reduce to a mere shadow…"; "the world-line"; "a world-point" | Minkowski, "Space and Time" (1908), Wikisource, Saha's translation | 1920 (translation) |
   | The portrait: "cropped from a scan taken from Raum und Zeit (Jahresberichte der Deutschen Mathematiker-Vereinigung, Leipzig, 1909.)" | Wikimedia Commons, `Hermann Minkowski Portrait.jpg` (public domain; photographer unknown) | 1909 print; uploaded 17 Aug 2017 |
   | A Feynman diagram has space across and time up; "the straight and wriggly lines don't represent real trajectories of particles…" | Plus magazine, "Quantum pictures" (Millennium Mathematics Project, University of Cambridge) | 22 Jul 2013 |
   | "Spacetime is absolute, space and time are not."; a diagram with a vertical time axis, a horizontal space axis and light lines; no word "worldline" | Einstein Online, "Elementary Tour, part 5: Spacetime" | none |
   | "the steep the line, the faster the objects moving" (as transcribed); a flat line is a stationary object | Oak National Academy, "Interpreting distance-time graphs" (pupils aged 13 to 14) | none |
   | The ISS "travels at about 17,500 mph (28,000 kilometers per hour)" | NASA, "Spot the Station Frequently Asked Questions" | 6 May 2025 |
   | Earth goes round the Sun "at a speed ranging from 29.29 to 30.29 km/s" | NASA Science, "Basics of Space Flight", chapter 2 | 28 Jan 2026 |
   | "the speed of sound is about 761 mph or 1100 feet/second" | NASA Glenn, "Speed of Sound Interactive" | 26 Feb 2026 |
   | "A brisk walk is about 3 miles an hour" | NHS, "Walking for health" | reviewed 15 Dec 2022 |
   | The speed of light; light takes time to arrive | NASA Glenn "How 'Fast' is the Speed of Light?" (no date); Einstein Online "Elementary Tour, part 4" (no date); NASA Science (Hubble) "Time Travel" | 18 Jun 2026 for the last |

   **Facts that may change:** the pages' wording and addresses. The numbers on the page come from the geometry and from exact constants.
11. **Open (§29 rule 3(c)).**
    - **Closed:** the typed distances; the old NASA address; Minkowski's lecture (now linked, in one translation); the specification header's stale line was **not** changed, as agreed.
    - **Still open:** no plain NASA, ESA, CERN, LIGO or Fermilab page on spacetime diagrams or worldlines (searched 7 December 2026 with three queries; the hits were technical PDFs and course notes); the Perimeter Institute lecture (Richard Epp, PIRSA 08080060) found but only its abstract read, so not linked; no official laboratory page on Feynman diagrams could be read (Fermilab and Symmetry 403; CERN's page does not mention them); Minkowski read in Saha's translation, not the better-known Perrett and Jeffery one (404); Oak National Academy's standing not checked; the Marey graph's year is 1878 on one Commons page and 1879 on another; NASA's three forms of the ISS's speed disagree by about 3 percent (the page uses 28,000 km/h and says all three are rounded); no airliner or car speed from an official source; all quotations through a summarising tool.
    - **Our own words, not from a page:** "each slanted line is a train" and "where two lines cross, two trains meet"; the hook's last paragraph; "How far does a line lean?" and its sums; the "How far does it lean?" tool and its sentences; the speed conversions and the "1 part in N" values; "we are not saying Minkowski took the idea from them"; "nobody has photographed a world-line"; the words-box entries "Timetable graph" and "Slope / steepness"; R1 to R3.
    - **Not checked:** narrow widths (the new drawing is 760 px wide), dark mode (the tutor box keeps fixed light colours), other browsers, keyboard use, a real learner; the Experiment 8 chapter summary in `src/App.tsx` was not re-read; not every link was opened.


## Audit Update: opening hook style (2026-12-20)

Approved by the owner on 2026-12-20 ("approved. update specs and commit"); code in `28a73b5`. The hook's approved paragraphs are unchanged. It is now shown as the boxed callout that Cosmology 1 and Relativity 1 use (amber left border, light amber background), with a new title, "A timetable drawn as a picture", and a new source line: "Where these facts come from: Marey's "La Méthode graphique" (1878), via Wikimedia Commons. As of December 2026." Both are new wording, approved with the rest. The source line was written from the component's code comments, not from a fresh read of the pages. Not checked: narrow widths, dark mode, other browsers.
