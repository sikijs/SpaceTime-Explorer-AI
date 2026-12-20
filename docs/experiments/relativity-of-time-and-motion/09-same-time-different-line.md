# Experiment 9: Same Time, Different Line

**Status: APPROVED by the project owner.** The defaults proposed under "Decisions Needing Human Review" stand unless changed. The title is a working title.

**Implementation: complete.** Physics view function (`sameMomentLineFor` in `src/physics/spacetimeDiagramView.ts`) and its tests, interface (`src/components/Experiment9.tsx`), prediction, full results panel, and tutor (`src/components/Experiment9Tutor.tsx`) are in place, following the design below, and wired into the guided journey (`src/App.tsx`, chapter 9). Complete-flow test done in a browser (prediction → reveal → results → all three tutor steps → chapter summary), re-verified after the wording changes below. The owner's line-by-line wording approval (§28.1) is done (car example, plus the "why" explanation added afterward). Final review against this specification (§21 Step 10) is done: one wording mismatch was found and fixed (the Physics Model section and Required Physics Test 1 described `sameMomentLineFor` as extending the line itself; the implementation instead returns the two points unextended and does the visual extension in the rendering component — the spec text above now reflects that). No other gaps found.

## Overview

Experiment 7 told the learner, in numbers, something surprising: a flash released from the center of a moving block reaches both ends at the same time for someone riding along with the block — but not for someone watching from the lab. Experiment 8 turned that whole situation into a single picture (a spacetime diagram) without changing any of the numbers.

Experiment 9 does not introduce a new physical effect, and it does not compute anything new. It adds **one line** to the picture the learner already drew in Experiment 8: a line passing through the same two events the learner already saw, showing what "the same moment" looks like for someone riding with the block. The learner discovers that this line is tilted, not flat — which is the geometric picture of the exact fact Experiment 7 already gave them in numbers.

This was named as a candidate direction in Experiment 8's own specification (`08-spacetime-diagrams.md`, "Relationship to Later Experiments"): "a version of this diagram that also draws the block's own frame as tilted axes... is a candidate for a later experiment." Experiment 9 takes the lightest possible version of that idea: no labeled axes, no coordinate letters, no new physics — just the one line, and what it means.

---

## Learning Objective

After this experiment, the learner should understand:

1. "The same moment" is not automatically the same for everyone. It depends on who is doing the watching.
2. On the Experiment 8 diagram, "the same moment for the lab" is any flat, level line (a line straight across the diagram).
3. "The same moment for someone riding with the block" is a *different* line on that same page — tilted, not flat.
4. The two events from Experiment 7 (the flash reaching the back end, then the front end) sit on that tilted line. That is the picture of why the block's own passenger calls them simultaneous, while the lab does not.
5. This is the same fact as Experiment 7, seen a third way: first as two numbers (Experiment 7), then as two points reached by light (Experiment 8), now as one line connecting them (Experiment 9).

---

## Physical Situation

### Reused from Experiments 6, 7, and 8

The same block (rest length `L0 = 0.5` light-second) moving along its own length at a chosen speed `v`, with a flash released from its exact center — identical setup, no changes. The two events (`backEvent`, `frontEvent`) are exactly the points already computed and drawn by `spacetimeDiagramFor` in Experiment 8 (`src/physics/spacetimeDiagramView.ts`).

### What is new

Only the **display**: one additional line segment, drawn through `backEvent` and `frontEvent`, extended to the edges of the existing diagram.

### Simplifying assumptions (all must be stated to the learner, in plain language)

- Everything is still drawn from the lab's point of view, exactly as in Experiment 8. Only one new line is added; the block's own frame is still not drawn as a separate set of axes.
- Flat spacetime: no gravity, no acceleration, constant velocity only (same as Experiments 3–8).
- The two events being connected are exactly the ones from Experiment 7 — nothing about them is recalculated.

### Not introduced

The Lorentz transformation, `γ`, numeric primed coordinates (`t′`, `x′`), a second labeled axis or coordinate grid, the term "reference frame axes," light cones as a general concept, and any scenario beyond this same block-and-flash setup.

---

## Physics Model

No new relativistic calculation. This experiment adds one further, small **view** function that reuses values already computed by Experiment 7's physics and Experiment 8's view layer:

```typescript
function sameMomentLineFor(diagram: SpacetimeDiagramData): [WorldlinePoint, WorldlinePoint]
```

`sameMomentLineFor` takes the already-computed `backEvent` and `frontEvent` from `spacetimeDiagramFor` (`src/physics/spacetimeDiagramView.ts`, itself built from `runSimultaneityExperiment`'s `SimultaneityResult` in `src/physics/relativityOfSimultaneityExperiment.ts`) and returns them unchanged, as the two-point line through them. It performs no relativistic calculation of its own, and no extension either — only a pass-through of two already-known points, matching the pattern already established by `spacetimeDiagramFor` itself. Extending that line visually to the diagram's edges is a rendering concern, not a physics one (`AGENTS.md`, "Separation of Responsibilities"); it is done in `src/components/Experiment9.tsx`, using the slope implied by these same two points — no independent formula, no relativistic quantity computed there either.

This line is a line of *simultaneity*, not the path of a moving object, so its natural slope is time-over-position rather than the position-over-time slope used for a worldline. That time-over-position slope always equals the block's velocity `v` (in units where `c = 1`) is not assumed; it follows algebraically from the already-approved Experiment 7 physics (`backEventLabTime = halfLength / (c + v)`, `frontEventLabTime = halfLength / (c − v)`), and is confirmed by a required test below, not introduced as a new physical rule.

---

## Learner Controls

- **Speed of the block:** same presets and range as Experiments 6–8 — 0c (at rest), 0.1c, 0.3c, 0.5c, 0.8c, or Other from 0.01c to 0.9c.
- No other controls. Same as Experiment 8, the diagram is drawn complete; there is no separate playback speed for this new line (see Experiment 8 Decision 3, reused here).

---

## Prediction Activity

Before the new line is revealed, the learner is shown the plain, already-familiar Experiment 8 diagram for their chosen speed (the two block worldlines, the two light lines, and the two dots), then asked:

> You already know, from the last chapter, that someone riding along with the block would say both flashes arrived at exactly the same moment. If we draw a single straight line through those two dots, what do you expect: will that line come out flat, level across the diagram — or will it come out tilted?

Choices: "Flat, level across the diagram" / "Tilted". Not scored. START (or the equivalent reveal control) is disabled until a prediction is entered, matching Experiments 1–8.

(No second prediction part is needed — unlike Experiment 7's two-part prediction, there is only one new thing to predict here: the shape of one line.)

---

## Experiment Behavior

### Introductory text (approved by the project owner, `CLAUDE.md` §28.1 — car example, 2026)

Drafted at a true-layman reading level: short sentences, one idea per sentence, always anchored to something the learner has already directly seen in this app, no unexplained terms, and no formal notation. Uses a car analogy (two friends riding together vs. someone watching from the sidewalk) requested by the owner in place of the original, more abstract draft.

> **The question.** Imagine two friends riding together in a car — one sitting in the front seat, one in the back. Something happens at the front of the car. A little later (or maybe at the very same time — that's the question), something else happens at the back. The two friends, riding together, can compare notes and agree on whether those two things happened at the same moment.
>
> Now imagine someone standing still on the sidewalk, watching the car drive past. Would that person necessarily agree with the two friends about which things happened "at the same moment"? It seems like they should — after all, it's the same two events. But it turns out the answer is no, and you've already seen why.
>
> Here's why that can happen. You saw it, back in Experiment 7, with the block: a flash of light was released from the block's exact center. In the block's own frame, the flash has equally far to travel in each direction, so it reaches both ends at the same moment. But the block is moving — so, as seen from the lab, the back end moves toward the point where the flash started, while the front end moves away from it. That means the flash reaches the back end first, according to the lab's own clocks. Whenever two events happen in different places, and something has to travel between them to connect them, motion can shift how those events line up in time — differently, depending on who's watching.
>
> Someone riding along with the moving block says the flash reached both ends at exactly the same moment — just like the two friends in the car, comparing notes. Someone standing still in the lab, watching the block go by, does not agree. This chapter asks: can we actually see that disagreement on the diagram, instead of just being told about it in numbers?
>
> **A line for "the same moment."** Look at the diagram again — the one you built in the last chapter. Any flat, level line drawn straight across it, the kind that doesn't lean up or down at all, connects points that all happen at the same moment, according to the lab. That's what "the same moment" means on this diagram, for someone standing still and watching, like the person on the sidewalk.
>
> **But the block is moving, like the car.** The flat line above is the *lab's* way of saying "the same moment." But the block is moving, just like the car with the two friends inside, so someone riding on the block has a way of their own. Remember what they said about the flash: it reached the back end and the front end at exactly the same moment. On the diagram, those two arrivals are the two dots, one at each end of the block. So, for the rider, those two dots *do* belong together, as one "same moment."
>
> Here is a way to picture it. On the flat line, the lab says "every point on this line happens at the same moment." The rider says the same kind of thing about a line of their own: "every point on my line happens at the same moment." The two dots sit on that line. So the question this chapter asks is: **the lab's "same moment" line is drawn on this diagram as a flat line. If we draw the rider's "same moment" line on the same diagram, through the two dots, what does it look like?** Is it flat like the lab's line, or does it look different? You will make a guess before you see it.
>
> **What you're about to do.** We're going to draw one new line — a single straight line through the two dots you already saw. Before we do, make a prediction: will that line be flat, like the lab's "same moment" line? Or will it lean over?
>
> **What we assume.** Everything here is still seen from the lab's side, exactly like the last chapter — we are only adding one new line to a picture you've already seen, nothing else changes.

### Display

The Experiment 8 diagram, unchanged, plus:

- One additional straight line, in a visually distinct color/style (e.g. a solid line in a third color, to avoid confusion with the block's worldlines or the light's dashed lines), passing through `backEvent` and `frontEvent`, extended to the diagram's edges.
- The line only appears after the learner's prediction is submitted and the diagram is revealed — matching the reveal timing already used for the rest of the diagram in Experiment 8.
- At the `v = 0` preset, this line is flat/horizontal, coinciding visually with "the lab's own same-moment line" — the same baseline check pattern used in Experiment 8.

### Run

Static, like Experiment 8: the full diagram, including the new line, appears at once after the reveal control is pressed. No animation is required for the new line specifically (see Experiment 8 Decision 3); if Experiment 8's existing growth animation is still in place by the time this is implemented, the new line may either appear once the animation completes or animate in the same style — an implementation detail, not a physics decision, to be settled during implementation rather than here.

---

## Results Display

Same values as Experiment 8 (block length in the lab, both events' lab times), plus:

- The learner's prediction (flat / tilted), shown beside the actual result.
- No new numeric result is introduced — the line's existence is the "result" here, not a new number.

---

## Expected Observations

1. At `v = 0`, the new line is flat, exactly like the lab's own idea of "the same moment" — because at rest, there is no disagreement between the block's and the lab's sense of "same moment."
2. At `v > 0`, the new line is tilted — never flat — and tilts more as speed increases.
3. The line always passes exactly through the two dots the learner already saw revealed in Experiment 8, at every tested speed.

---

## Expected Learner Understanding

The learner should be able to say: "A line straight across this page shows what the lab calls 'the same moment.' But the two events that are the same moment *for the block* aren't on a flat line at all — they're on a tilted one. So 'the same moment' really does depend on who's watching. It's not a trick of measurement; it's a real, different line on the same page."

---

## New Concepts Introduced

1. That "the same moment," pictured as a line on a spacetime diagram, can point in a different direction depending on who is doing the watching — without introducing the formal idea of "an observer's own axes," "a reference frame's coordinates," or any named mathematical transformation.

No new vocabulary term is formally introduced in this experiment; the existing words **event**, **worldline**, and **spacetime diagram** (Experiment 8) are sufficient, plus the everyday phrase "the same moment."

---

## Relationship to Previous Experiments

- **Experiment 7:** established, in numbers, that the two events are simultaneous for the block but not for the lab. This experiment shows that fact as a single line rather than a pair of numbers.
- **Experiment 8:** established the diagram, the two events as points on it, and the idea of a flat line as "the lab's same moment." This experiment adds one more line to that same picture, without changing anything already drawn.

## Relationship to Later Experiments

None approved. A fuller version that labels the block's own axes formally (its own time direction and its own "same moment" direction as a genuine second coordinate grid, requiring the Lorentz transformation and numeric primed coordinates) remains a candidate for a still-later experiment, not part of this proposal.

---

## Required Physics Tests

1. `sameMomentLineFor` never recomputes a relativistic value; the two points it returns are exactly `backEvent` and `frontEvent` from the `SpacetimeDiagramData` it is given, unextended — no independent formula duplicated. (The visual extension to the diagram's edges happens separately, in the rendering component, not here — see Physics Model above.)
2. At `v = 0`: the line is horizontal (constant time), coinciding with `backEvent.time === frontEvent.time`.
3. For every tested `v > 0` (sweeping the allowed range in 0.01 steps, matching Experiments 6–8's test pattern): the line's time-over-position slope, computed from its two endpoints, equals `v` exactly (in units where `c = 1`).
4. Deterministic across repeated calls; independent of any UI or animation state.

---

## AI Tutor Behavior

Follows the pattern of Experiments 3–8: no pre-run step beyond helping with the prediction, silent during the (static) reveal, each step after needs a typed answer, plain language throughout.

- **After the line is revealed** (approved wording, `CLAUDE.md` §28.1 — car example, matching the introduction):
  1. Observation: "Look at the new purple line. Does it run flat and level, straight across the diagram — like the sidewalk-watcher's own idea of 'the same moment'? Or does it lean over?"
  2. Prediction comparison: the learner's predicted shape beside the actual one.
  3. Conceptual question: "Think back to the two friends in the car. They agreed their two events happened at the same moment; the person on the sidewalk did not. The block's two events work the same way. Just from looking at the picture — not from redoing any arithmetic — why do you think the line through those two events isn't flat?"
  4. Explanation, tied to what's on screen and to the car example: (1) a flat line is the sidewalk-watcher's (the lab's) own idea of "the same moment"; (2) the block, like the car, is moving, so it gets its own line — recapping Experiment 7's own reason why (the back end moves toward the point where the flash started, the front end moves away, so the flash reaches the back first in the lab), which is the same kind of effect that could make the two friends in the car and the sidewalk-watcher disagree — genuinely a different line, not a mistake or a trick of measurement; (3) this is the same fact Experiment 7 already gave as numbers, now just drawn as a line; (4) nothing new happened — the same two events were already there, just connected.
  - The "why" (the back-end/front-end light-travel reasoning) is given twice: once in the introduction, and again recapped in step 4 of the explanation. It is deliberately left out of the observation, prediction-comparison, and conceptual questions (steps 1–3), so the learner still reasons about *why* the line isn't flat before being reminded of the mechanism — preserving the Prediction → Experiment → Observation → Explanation sequence (`CLAUDE.md` §12).
  - The tutor must not introduce the Lorentz transformation, `γ`, primed coordinates, or the phrase "reference frame axes"; those are outside this specification.

---

## Decisions Needing Human Review

Resolved by the project owner during Stage 1/2 of this proposal (see `CLAUDE.md` §23):

1. **Title — resolved.** "Same Time, Different Line," a working title.
2. **Depth/scope — resolved.** Lightest-touch version only: one new line through the two already-known events, no labeled axes, no coordinate notation, no new vocabulary term. A fuller "two labeled axes" version was considered and explicitly declined for this experiment.
3. **Visual style of the new line — resolved.** The implemented solid purple/violet line, distinct from the block's black worldlines and the light's gold dashed lines, was reviewed in a browser and approved as-is.
4. **Introductory text — resolved (approved).** The car-example draft above (two friends riding together vs. someone on the sidewalk) was requested by the owner in place of the original, more abstract draft, and is approved.
5. **Animation — resolved.** The new line does not animate on its own; it appears once Experiment 8's existing diagram-growth animation completes, matching the "static, like Experiment 8" behavior already in the spec. Confirmed as intentional: an animation of the line being drawn would not convey any additional information (it connects two already-fixed points), so it stays static rather than being decorative.
6. **Tutor dialogue wording — resolved (approved).** The tutor's questions and explanation, quoted under "AI Tutor Behavior" above, were rewritten in the same simpler, car-example style as the introduction and are approved.

---

## Success Criteria

1. The new line is computed entirely from Experiment 7/8's existing physics results (`backEvent`, `frontEvent`), with no independently recomputed relativistic value.
2. The learner predicts before seeing the new line; the reveal control requires a prediction.
3. The diagram makes visible, without any new calculation, that "the same moment" is a different line for the block than for the lab.
4. Results are shown neutrally, then explained by the tutor after the learner responds.
5. The learner can describe, in their own words, why a flat line and a tilted line can both correctly mean "the same moment" — just for different observers.
6. No formal coordinate notation, no Lorentz transformation, and no new named term is introduced.

## Audit Update (2026-11-10)

Built to `docs/audit/relativity-of-time-and-motion/09-draft-wording.md` (approved by the owner on 2026-11-10, "all defaults" to the seventeen questions in `09-gap-report.md`). This section records what the page now does; where it differs from the text above, this section wins.

- **The page in four Parts.** Part 1 (amber): the one guess, START and the diagram, fixed at 0.5c. Part 2 (pink): the speed (0c baseline, 0.1c, 0.3c, 0.5c, 0.8c, "Other" 0.01c to 0.9c, opening at 0.8c) and a diagram that follows it, with "Runs so far" (each run's lean). Part 3 (teal): the results, with a note under each block. Part 4 (blue): the tutor. The introduction, the new sketch, a collapsed "Words and formulas" box and the "Want to know more?" list sit above Part 1.
- **Parts 2, 3 and 4 appear when the Part 1 line has been drawn**, and `onComplete` fires then (before, it fired at START).
- **The diagram** is the one of Experiment 8 (`SpacetimeDiagram` in `Experiment8Pictures.tsx`, extended): a dark ground, axis names and arrows, tick marks every 0.1, a key, and, when the drawing ends, **the block's own "same moment" line in green** (through the two events, extended across the picture and clipped to it) and **the lab's level line in pale grey dashes** (through the lower event). The block's own line was magenta; it is green so that pink stays the learner's speed and white the learner's guess.
- **The guess marker (Predictions and the Real Results).** The guess is only "flat" or "tilted", so it is a white **example bar** with arrowheads (level for "flat", leaning at a fixed example lean of 0.25 for "tilted") in a YOUR GUESS box above the picture, joined to the bar by a dashed line. The caption says its lean is only an example and never the real lean. It appears with the green line, never moves a line, and is shown again beside the results. Part 2 has no marker; the learner's speed is written in pink. The marker is not drawn on the real line, because for "tilted" it would lie on the real answer at every speed.
- **A new sketch, "What a level line means"**, in the introduction after "A line for the same moment": two pictures at one scale, a level line through two events at the same time (0.3 s) and a leaning line through two events at 0.2 s and 0.3 s (lean 0.25), with a full caption. It shows no block and no flash.
- **Start over, not Change prediction.** "Start over" is always visible and greyed until there is something to clear and while a diagram is drawing; the guess is locked after START. "Replay" redraws Part 1's diagram without touching the results or the tutor.
- **Results.** Speed; the block's length seen from the lab; the two events (times and positions); the line through them (how much it rises, how far across, and **how much it leans**, with a "your guess" tag); the guess. The old "It is actually flat/tilted" line is gone. No check-up table and no setting-following table.
- **Tutor.** Observe (names the green line and the grey line), compare (names the white marker and gives the lean), conceptual, then the explanation (the car paragraphs, steps 1 to 4, then "Your guess, marked" with no score and "Try it in Part 2" with the leans from the module). Part 1 is fixed at 0.5c, so the tutor never meets the 0c case.
- **Chapter titles replace chapter numbers** in the learner-facing text, and "frame", "event", "worldline" and "light-second" are explained where first needed.
- **Physics module** (`src/physics/spacetimeDiagramView.ts`, tested): `actualShapeFor` (moved from the component), `sameMomentLeanFor`, `sameMomentLineExtended`, `levelReferenceLineFor`, `shapeMarkerFor` (with `EXAMPLE_LEAN`), `markShapeGuess` and `levelLineSketchFor`. Components: `Experiment9.tsx`, `Experiment9Pictures.tsx` (captions), `Experiment9Sketch.tsx`, `Experiment9Tutor.tsx`; `Experiment9.test.tsx` has 15 render tests. The page reuses `useDrawing`, `WhereFrom` and the other small pieces exported from `Experiment8.tsx`.
- **Links.** Three from the start (Einstein Online, "The definition of 'now'", "Elementary Tour, part 3" and "part 4") and one after the tutor's explanation (Einstein Online, "Elementary Tour, part 5: Spacetime", held back because its diagrams may show slanted lines of simultaneity). Gaps recorded in the draft wording (section 10): no plain official page on the relativity of simultaneity from NASA, ESA, CERN, Fermilab or LIGO; none on a graph of position against time; none for the light-second; Minkowski's 1908 lecture and Einstein's 1905 paper not linked. The helpers who fetched the pages returned summaries, not raw text.

## Added detail (2026-12-07)

The same pass as Relativity 1 to 8 (`01-clock.md` §21; `02-two-clocks.md` to `08-spacetime-diagrams.md`, "Added detail"), to the Gravity and Curved Spacetime 7 standard, with the owner's rule of 2026-12-06 that **the introduction must hook the learner and make them curious and excited**. The owner answered "all defaults" to the ten questions of `docs/audit/relativity-of-time-and-motion/09-enrichment-gap-report.md` and "all defaults" to the seven questions of `09-enrichment-draft-wording.md`, then "approved" after reviewing the built page in a browser (2026-12-07). Built in two parts (physics `13ca0ac`, interface `0273c8e`). Where this section differs from the text above, this section wins.

**The rule for this page (CLAUDE.md §12).** The learner predicts whether the line through the two dots is flat or tilted. Before Part 1 nothing says the line leans, draws a leaning line or gives a lean. The hook is only about what "at the same time" means. Everything that says moving changes "now" (the lean equals the speed, the fan of lines, Andromeda) comes **after the tutor's explanation**. Tests check that the hook contains none of "lean", "tilt", "flat", "level", "slanted" or "slope" and no number, and that the page before the explanation contains none of "Andromeda", "Going further" or "field guide".

1. **Hook** (new, above "The question"; Option A): "**When does a train arrive? Einstein began with that question.** In 1905 he asked what we mean when we say 'That train arrives here at 7 o'clock.' We mean, he wrote, that 'the pointing of the small hand of my watch to 7 and the arrival of the train are simultaneous events.' Every 'when' is really an 'at the same time as'." Then: "**That is easy when both things happen in one place.** The hard part is two things in two different places… When can you say they happened at the same moment, and does everyone have to agree? This chapter asks you to guess how one picture shows the answer." (Einstein 1905, section 1, Fourmilab's English text; quoted through a summarising fetch tool, so the quotation is an extract to be checked against the live page. "Every 'when' is really an 'at the same time as'" and the second paragraph are our own words.) No image before Part 1.
2. **Wording changes from the line-by-line re-read, all by default:** **R1** the typed "about 300,000 km" and "150,000 km" (introduction, Part 2's note, the words box, the diagram's caption) now come from `lightSecondsToRoundedKm`, and the sketch's caption, its aria-label and the words-box worked example take their numbers from `levelLineSketchFor`; **R2** the three link descriptions were reworded to what the 7 December re-read found; **R3** both link lists say "Checked on 7 December 2026". The rest of the page's wording is as approved on 2026-11-10. The read was partial: the results code after line 180 and the picture captions were not re-read in full.
3. **Links.** Before Part 1, **four** (was three): Einstein 1905 section 1 (Fourmilab; new), Einstein Online "Elementary Tour, part 3" and "part 4" (kept; part 3 now described as stating plainly that simultaneity is relative), NIST "Meter" (new; "Distance is speed multiplied by time", updated 28 May 2026; no light-second on it). After the tutor, **three** in "More to read" (was one): Einstein Online "The definition of 'now'" (moved here, because it ends on the frame dependence), "Elementary Tour, part 5" (now said plainly to draw only the light cone, the "snapshots of simultaneity" being in words) and Einstein's 1916 "Relativity", chapter IX (Project Gutenberg, Lawson's translation, which states the result). Then **"Going further"** inside the tutor's explanation, **three**: NASA Science "Messier 31 (The Andromeda Galaxy)" (no date on the page), the Stanford Encyclopedia of Philosophy "Being and Becoming in Modern Physics" (revised 6 October 2021; academic, not plain; read about 79k of 97k characters) and Ashby (2003) on GPS (technical).
4. **Tutor, new after "Try it in Part 2"** (points 1 to 6 unchanged; **numbered 7 to 10, as in the draft**): **7. The lean equals the speed** (the leans of 0.1c, 0.3c, 0.5c, 0.8c and 0.9c from the module; at 0.5c, 0.289 ÷ 0.577 = 0.500; a lean of 1 is light's own line; marked as our own reading of the numbers); **8. A "now" far away shifts a lot** (0.5 s for every light-second at a lean of 0.5, 0.1 s at a lean of 0.1; the honest limit that "the same moment" for a far place is a way of labelling events, not something anyone sees, which is the Stanford Encyclopedia's caution in our words); **9. Where this question was argued** (Rietdijk 1966, Putnam 1967, Penrose 1989, the street version at 4 km/h; "Philosophers and physicists still argue about what it shows, and this page does not settle it", our own sentence; attribution from the Stanford Encyclopedia and Wikipedia, the papers and the book not read); **10. What this page did not show** (pointers to "The Block's Own Axes" and "Light Cones"). The explanation was moved into its own exported components, `Experiment9Explained` and `Experiment9Explanation`, so its wording can be tested.
5. **Field guide** ("How far apart are two 'nows'?", four stops; new file `SameMomentFieldGuide.tsx`): (1) our own drawing **"Slices of 'now'"**: one event, the lab's level line in mid-grey dashes (lean 0), the block's own "same moment" line in green for 0.1c, 0.5c and 0.9c (leans 0.1, 0.5, 0.9, from `nowSlicesFor`) and the light line in orange dashes (lean 1, "the limit"), position across and time up on equal scales, with a full caption (how to read it, a worked moment, two look-fors in the three-part form, "Where the real picture comes from": calculated here, imagined for the blocks, measured nothing); nothing in it is white; (2) the **"How far apart are two 'nows'?"** tool: a speed (a comfortable 4 km/h walk, the block at 0.5c, or a typed fraction of c) and a distance (across a room, 5 metres; the Andromeda galaxy, 2.5 million light-years; or typed light-seconds), showing the speed as a fraction of c, the shift of "now" at that distance and twice that for two people going opposite ways, with sources and "These are your own numbers"; it opens on the walk and Andromeda: **3.38 days and 6.77 days**; the block at 0.5c at Andromeda gives **1,250,000 years** (2,500,000 for two); the Moon and the Sun are **not offered** because no official page for their distances was read; (3) **"Where the question came from"**: the Andromeda photograph and the Ashby sentence (GPS, 207.4 ns round the equator) with the limit that the shift is a labelling and is argued over; (4) **"Where this goes next"**: pointers to "The Twin Paradox", "The Block's Own Axes" and "Light Cones", and the links of point 3. A closing **source note** lists the page's own words.
6. **Image** (field guide stop 3, after the tutor only): "The Andromeda Galaxy", Commons file `Andromeda Galaxy (with h-alpha).jpg`, by Adam Evans (Flickr, astroporn), 18 September 2010, **CC BY 2.0** (the Commons page's tag; the page notes the Flickr user has since stopped offering it under that licence, which does not revoke a CC licence), the 1,280 × 841 px copy that Commons serves, with no change by us; viewed in Chrome. It is a **photograph** by an amateur astronomer, **not NASA, ESA or public domain**. NASA's Hubble mosaic was not used because its licence was not read and it is a very wide strip. The caption credits the author, links the licence and Commons, says why it is there and has a "Where the real picture comes from" line.
7. **Words box.** Before the run: unchanged apart from R1. **After the explanation only:** "Slice / snapshot of simultaneity", "Lean = speed (as a fraction of c)" (at 0.5c the line leans 0.5), "Andromeda galaxy" (2.5 million light-years, NASA) and "Light-year" (31,557,600 seconds, 365.25 days, times 299,792.458 km every second, about 9.46 million million km; our conversion).
8. **Physics module** (`spacetimeDiagramView.ts`; existing functions and results unchanged). Added and tested: `nowSlicesFor` (the lean of each line comes from `sameMomentLeanFor` over the Relativity 7 run, equal to the speed; refuses a speed of c or more, below 0 or a non-positive width), `nowShiftSeconds` (the speed as a fraction of c times the distance in light-seconds; refuses a speed below 0 or above c and a negative or non-finite distance), `LIGHT_YEAR_SECONDS`, `NOW_DISTANCES` and `NOW_SPEEDS` (each with its source). 10 new tests (62 in the view file); eleven deliberate breaks tried, all caught. `Experiment9.test.tsx` has 30 render tests (15 new): the links before and after, the hook's silence, the kilometres from the module, the order of the explanation, "Going further" and the field guide, the points, the photograph's credit, the drawing's line ends, `plainShift`, the tool's opening numbers, and the words box; sixteen deliberate breaks tried, with two gaps found and closed (the Part 2 text is not on the first screen, so one assertion was wrong; removing the drawing from the guide was first not caught).
9. **Bugs found and fixed:** the "time" axis label sat on the drawing's subtitle and "one event" sat on the 0.1c line (both found in Chrome); the tool said "leans 3.71e-9" and "78,900,000,000,000 light-seconds" (found in Chrome; the sentence now says "that same fraction" and the Andromeda label carries its distance); three test mistakes of mine (a pattern that matched CSS values, an assertion for text that Part 2 only shows after the first run, a floating-point comparison).
10. **Sources (read 7 December 2026 through helper agents using a summarising fetch tool, so every quotation is an extract).**

    | Idea | Source | Date printed |
    |---|---|---|
    | "all our judgments in which time plays a part are always judgments of simultaneous events"; the train at 7 o'clock and the watch | Einstein, "On the Electrodynamics of Moving Bodies", section 1, Fourmilab's English text (the translators, Perrett and Jeffery, come from the tool's summary, second-hand) | 30 June 1905 |
    | "Events which are simultaneous with reference to the embankment are not simultaneous with respect to the train… (relativity of simultaneity)" | Einstein, "Relativity", chapter IX, Project Gutenberg #5001, Lawson | 1916 |
    | "in Einstein's theory, simultaneity is a relative concept" | Einstein Online, "Elementary Tour, part 3" | none |
    | "simultaneity is not something that is given, it is something that needs to be defined." | Einstein Online, "The definition of 'now'" (Pössel) | 2010 |
    | "Observers moving relative to one another come to different conclusions about which events happen simultaneously"; the diagram shows only the light cone | Einstein Online, "Elementary Tour, part 5: Spacetime" | none |
    | "Distance is speed multiplied by time."; light's speed fixed at 299,792,458 m/s | NIST, "Meter" | updated 28 May 2026 |
    | "2.5 million light-years"; "the nearest major galaxy to our own, the Milky Way." | NASA Science, "Messier 31 (The Andromeda Galaxy)" | none on the page |
    | The argument "endorsed in papers by the physicist Wim Rietdijk (1966, 1976) and the philosopher Hilary Putnam (1967)", on "an example found in Roger Penrose's book"; a "comfortable pace, say 4 km/hour"; "about 5 3/4 days apart" (at "about two million light years") | Stanford Encyclopedia of Philosophy, "Being and Becoming in Modern Physics" | revised 6 Oct 2021 |
    | The references (Rietdijk, *Philosophy of Science* 33(4), 1966; Putnam, *Journal of Philosophy* 64(8), 1967; Penrose, 1989, pp. 303 to 304); Stein and Savitt hold that the present "is a local concept" | Wikipedia, "Rietdijk-Putnam argument" (used for the references only) | edited 16 Oct 2025 |
    | The Sagnac effect "can be regarded as arising from the relativity of simultaneity"; 207.4 ns round the equator | Ashby, "Relativity in the Global Positioning System", *Living Reviews in Relativity* 6, PMC5253894 | 2003; revised 21 Jun 2007 |
    | The photograph: "approximately 2.5 million light-years away"; CC BY 2.0 | Wikimedia Commons, `Andromeda Galaxy (with h-alpha).jpg`, Adam Evans | 18 Sep 2010 |

    **Facts that may change:** the pages' wording and addresses; NASA's distance to Andromeda (rounded). The numbers on the page come from the geometry, from exact constants and from the sources' rounded figures.
11. **Open (§29 rule 3(c)).**
    - **Closed:** the typed distances; Einstein's 1905 section 1 is now linked; the "Elementary Tour, part 5" description (its diagram draws only the light cone).
    - **Still open:** **the three searches for a plain NASA, ESA, CERN, Fermilab or LIGO page on the relativity of simultaneity, on a graph of position against time and on the light-second were not run** (the helpers had no search tool), so they are open, not "found empty"; no official page on the Andromeda argument could be read (only the Stanford Encyclopedia, which is academic); Putnam's and Rietdijk's papers (JSTOR) and Penrose's book not read; the NASA Hubble mosaic's licence not read; the Moon's and the Sun's distances left out (no official page read); all quotations are extracts through a summarising tool and **the Einstein quotation has not been checked against the live Fourmilab page by us**; Perrett and Jeffery credited second-hand; the Gutenberg edition is lightly modernised; NASA's Messier 31 page has no date; **a NASA Glenn "How 'Fast' is the Speed of Light?" address tried by a helper returned 404 (the address was ours and may be wrong), and Relativity 7 links a page of that title, so its link needs checking**; Einstein Online "Elementary Tour, part 4" gives light's speed as "299,792,458 kilometres per second" in one sentence (a slip by 1,000; our link text uses the right figure).
    - **Our own words, not from a page:** the hook's last paragraph and "Every 'when' is really an 'at the same time as'"; "Slices of 'now'" and its sums; the "How far apart are two 'nows'?" tool, its sentences and its arithmetic (3.4 and 6.8 days, 1.25 million years, the 365.25-day year); "the lean equals the speed" and the 0.289 ÷ 0.577 = 0.500 sum; the sentence that the shift is a labelling and not something anyone sees; "Philosophers and physicists still argue about what it shows"; the words-box entries; R1 to R3.
    - **Not checked:** the drawing after the final layout fix by eye, narrow widths (the drawing is 760 px wide), dark mode (the tutor box keeps fixed light colours), other browsers, keyboard use, a real learner; the Experiment 9 chapter summary in `src/App.tsx` was not re-read; not every link was opened.


## Audit Update: opening hook style (2026-12-20)

Approved by the owner on 2026-12-20 ("approved. update specs and commit"); code in `4cd1dd1`. The hook's approved paragraphs are unchanged. It is now shown as the boxed callout that Cosmology 1 and Relativity 1 use (amber left border, light amber background), with a new title, "When does a train arrive?", and a new source line: "Where these facts come from: Einstein's 1905 paper "On the Electrodynamics of Moving Bodies", section 1. As of December 2026." Both are new wording, approved with the rest. The source line was written from the component's code comments, not from a fresh read of the pages. Not checked: narrow widths, dark mode, other browsers.
