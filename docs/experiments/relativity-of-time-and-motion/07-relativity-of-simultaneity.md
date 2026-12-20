# Experiment 7: At the Same Time... For Whom?

**Status: APPROVED by the project owner. The defaults proposed under "Decisions Needing Human Review" stand unless changed.**

**Implementation: complete.** Physics model (`src/physics/relativityOfSimultaneityExperiment.ts`), interface (`src/components/Experiment7.tsx`), prediction, results panel, and tutor (`src/components/Experiment7Tutor.tsx`) are in place, following the design below. It has had its complete-flow test, its final review against this specification (§21 Step 10), and the owner's line-by-line wording approval (§28.1), including the "point of view" clarification added to the introduction after that review. **The page was rebuilt in the audit of 2026-11-10 (commits `fe2fee0`, with the earlier `66c2d02` and `aea9b31` for "block" instead of "rod"): see "Audit Update (2026-11-10)" at the end, which wins where it differs from the text above. In particular the one-column page, the speed buttons above the guesses, the introduction's early reveal and the tutor's "the lab's clocks say it arrived at the back end first" for every speed are superseded.**

The title is a working title.

## Overview

Experiments 3 through 6 compared measurements of the *same* clock made from two reference frames: the lab and the moving clock. Experiment 6 built a light clock with its mirrors in a line along the direction of motion, and showed that its length, seen from the lab, must be shorter than its own rest length for time dilation to hold with light fixed at `c`.

Experiment 7 uses that same moving block, but asks a new question. Instead of one event (a full round trip), it looks at **two** events: a flash of light, released from the exact center of the block, reaching the back end and reaching the front end. In the block's own reference frame, by symmetry, both events happen at the same time — the flash has equally far to travel each way, at the same speed. Seen from the lab, the two events do **not** happen at the same time: the back of the block moves toward the point where the flash was released, and the front moves away from it, so the light reaches the back first.

The lesson is that "at the same time" is not an absolute statement. It depends on which reference frame is asking.

This is a new experiment beyond the progression planned in `01-clock.md` §18, which ends at Experiment 5. It was chosen by the project owner as the direction for Experiment 7, from the candidates raised after Experiment 6 (relativity of simultaneity, spacetime diagrams).

---

## Learning Objective

After this experiment, the learner should understand:

1. Two events can happen at the same time in one reference frame and at different times in another.
2. This is not a trick of light delay or communication lag — it is a real disagreement about which events are simultaneous, once each frame's own reference clocks are used (Experiment 2's synchronized lab clocks).
3. The disagreement follows directly from two things already established: light travels at `c` in the lab regardless of the source's motion (Experiment 5), and a moving block's length, seen from the lab, is shorter than its rest length (Experiment 6).
4. Only order/simultaneity of events **separated along the direction of motion** is affected this way; this experiment does not address events separated across the motion.

---

## Physical Situation

### One block, two reference frames

Reuse the moving light clock's block from Experiment 6, oriented along the direction of motion, with a rest length `L0 = 0.5` light-second (the same value as Experiments 4–6, so results stay comparable).

A flash of light is released at the exact center of the block at one instant. It travels outward in both directions at `c` in the lab (Experiment 5's rule) and reaches the two ends of the block. This defines two events:

- **Event B ("back"):** the flash reaches the back end of the block.
- **Event F ("front"):** the flash reaches the front end of the block.

The block is shown at rest (`v = 0`, both events happen together, as a baseline) and in motion at a chosen speed `v` along its own length.

### Two reference frames again

As in Experiments 3–6, two reference frames are involved: the lab's and the moving block's. The lab has synchronized clocks at rest (Experiment 2), so lab time can be assigned to events happening at different places. The block also carries its own (imagined) synchronized clocks, at rest relative to the block, one at each end.

### Simplifying assumptions (all must be stated to the learner)

- Flat spacetime: no gravity, no acceleration, constant velocity only.
- Light travels at the same speed `c` in the lab in both directions, as in Experiments 4–6.
- The block's length, seen from the lab, is `L0 · √(1 − v²/c²)` (Experiment 6's length contraction), reused without re-deriving it.
- The flash is released from the exact center of the block, as measured in the block's own frame.
- Only motion along the block's own length is considered; no sideways motion.

### Not introduced

Formal Lorentz transformations, spacetime diagrams (candidate for a later experiment), the general relativity-of-simultaneity formula `Δt' = -vΔx/c²` in symbolic form (the experiment demonstrates the effect numerically, from the two events' actual times, rather than presenting the formula), causality/light-cone arguments, and any real-world evidence (consistent with Experiment 6's approach; see Decision 6).

---

## Physics Model

Units: light-seconds, seconds, `c = 1` (consistent with Experiments 3–6). Velocity `v` is a fraction of `c`, `0 <= v < c`.

### Block length in the lab

Reuse `REST_LENGTH` and length contraction from `src/physics/lengthContractionExperiment.ts`:

```
L(v) = L0 · √(1 − v²/c²)          (L0 = 0.5 light-second, from lengthContractionExperiment.REST_LENGTH)
```

### Event times, lab frame

At the instant of the flash (`t = 0` in the lab), the block's center is at lab position `0`, the back end at `-L(v)/2`, and the front end at `+L(v)/2`. Both ends move forward at `v`.

```
t_back(v)  = (L(v)/2) / (c + v)       back end moves toward the flash
t_front(v) = (L(v)/2) / (c − v)       front end moves away from the flash
```

For `v > 0`: `t_back < t_front` — the back event happens first, in the lab frame.

### Event times, block's own frame

By symmetry (the flash is released at the exact center, and light travels at `c` in both directions in every frame per Experiment 5):

```
t_back' = t_front' = (L0/2) / c
```

Both events are simultaneous in the block's own frame, for every `v`, including `v = 0`.

### Time gap between the two lab-frame events

```
Δt_lab(v) = t_front(v) − t_back(v)
```

`Δt_lab(0) = 0` (baseline: at rest, both events are simultaneous in both frames). `Δt_lab(v)` grows with `v`.

### Values at the preset speeds (`L0 = 0.5` light-second)

| Speed | L(v) (lab length) | t_back  | t_front | Δt_lab  |
|-------|--------------------|---------|---------|---------|
| 0c    | 0.500 ls           | 0.250 s | 0.250 s | 0.000 s |
| 0.1c  | 0.497 ls           | 0.226 s | 0.276 s | 0.050 s |
| 0.3c  | 0.477 ls           | 0.183 s | 0.341 s | 0.157 s |
| 0.5c  | 0.433 ls           | 0.144 s | 0.433 s | 0.289 s |
| 0.8c  | 0.300 ls           | 0.083 s | 0.750 s | 0.667 s |
| 0.9c  | 0.218 ls           | 0.057 s | 1.090 s | 1.032 s |

Confirmed in `src/physics/relativityOfSimultaneityExperiment.test.ts`, which checks these values to five decimal places.

### Result structure (proposed)

```typescript
interface SimultaneityResult {
  velocity: number                 // fraction of c
  restLength: number                // L0, light-seconds, reused from lengthContractionExperiment
  labLength: number                 // L(v), light-seconds, reused from lengthContractionExperiment
  backEventLabTime: number          // t_back(v), seconds
  frontEventLabTime: number         // t_front(v), seconds
  labTimeGap: number                 // Δt_lab(v), seconds
  rodFrameEventTime: number         // t_back' = t_front', seconds, same for both events
}
```

The physics lives in a new module independent of React (working name `src/physics/relativityOfSimultaneityExperiment.ts`), reusing `REST_LENGTH` and the length-contraction calculation from `src/physics/lengthContractionExperiment.ts` rather than recomputing it, plus a playback-state function following the pattern of Experiments 4–6.

---

## Learner Controls

- **Speed of the block:** presets and custom range to match Experiment 6 — 0.1c, 0.3c, 0.5c, 0.8c, or Other from 0.01c to 0.9c. A `v = 0` baseline run (or a static baseline display) shows both events coinciding in both frames.
- No duration or length control: each run shows one flash and its two arrival events.
- Animation playback speed is a presentation choice only and must not change any result (Experiment 1's rule, still in force).

---

## Prediction Activity

Before running, the learner sees the scenario and the assumption:

> A block is 0.5 light-seconds long. A flash of light is released from its exact center. If the block is standing still, the flash reaches both ends at the same time. Now the block moves at [speed] along its own length. Light still travels at c in the lab, in both directions. **Will the flash reach the two ends of the moving block at the same time, as measured by the lab's clocks? If not, which end does it reach first?**

Proposed prediction form (see Decision 4): a choice among *same time*, *back end first*, *front end first*, plus a follow-up choice for whether the block's own point of view agrees or disagrees with the lab. Not scored. START is disabled until both parts are entered, as in Experiments 1–6.

---

## Experiment Behavior

### Introductory text

Before the learner predicts, the interface explains in plain words (wording to be drafted for the owner's approval, `CLAUDE.md` §28.1):

- The question: if two things happen "at the same time," is that a fact everyone agrees on?
- A reminder of the moving block from Experiment 6 and its length as seen from the lab.
- What is being done: a flash released from the exact middle of the block, reaching both ends.
- What "point of view" means here: it grounds the phrase in the reference frame concept already defined in Experiment 2, spelling out concretely what it means to measure the flash's arrival from the block's own frame versus from the lab's frame, added after a learner found the two panel titles unclear without it.
- What the learner will see and their job (guesses are not scored), then the simplifying assumptions, with "reference frame" and "lab time" already familiar from Experiments 2–6.
- The term **simultaneity** / **relativity of simultaneity** is defined in plain language at first use here (e.g., "happening at the same time" and "different observers can disagree about which events happen at the same time").

### Display

Two panels, following the visual language of Experiments 4–6:

1. **The block's own point of view:** the flash reaches both ends together.
2. **The lab's point of view:** the flash reaches the back end first, then the front end, with a visible time gap.

Each panel shows the block, the flash traveling outward from the center, and markers for the two events with their times. A `v = 0` baseline (or a toggle) lets the learner compare against the case where both frames agree.

Owner's decisions of 2026-11-10 (from reviewing the page):

- **"Block", not "rod".** The object is called a block everywhere, because "rod" suggested an upright pole with a top and bottom. It is drawn as a pale, flat rectangle labelled BLOCK, with the back end (blue line) and front end (purple line) as its two ends, and is described as like a train car or a long box lying on the ground.
- **The block's centre.** A small dark triangle under the block, labelled "block's centre", moves with the block. The dashed line is where the flash was released ("Flash released here (at the block's centre at the start)"). They coincide at the start; in the lab picture the triangle leaves the dashed line as the block moves on. The flash dots are drawn larger.
- **One scale.** Both panels use the same scale (pixels per light-second), so a shorter block in the lab picture is the real length contraction, not a difference in zoom. Part 1's scale is set by its own run; Part 2's scale is fixed by its fastest run (0.9c), so it does not change with the speed chosen. The contraction stays drawn (the owner chose this over drawing equal sizes).

### Run

The flash starts at the center. The run ends when the later of the two events (front, in the lab panel) occurs. The own-frame panel finishes when both (simultaneous) events occur.

### Playback

Playback slowed for viewing, chosen so no run lasts more than about 15 real seconds, consistent with Experiment 6's approach. The physical result is determined by the model, not the playback speed.

---

## Results Display

After the run, show values only, neutrally (Predict → Experiment → Observe → Explain):

- The block's length in the lab at this speed (reused from Experiment 6).
- Both events' times in the lab frame, and the time gap between them.
- Both events' times in the block's own frame (equal).
- The learner's prediction, shown beside the actual order and gap.

Neutral presentation first; interpretation comes from the tutor after the learner responds. Values to three decimal places, consistent with prior experiments.

---

## Expected Observations

1. At `v = 0`, both events happen at the same lab time and the same block-frame time.
2. At `v > 0`, the back event happens before the front event in the lab frame, while the two events remain simultaneous in the block's own frame.
3. The lab-frame time gap between the two events grows with speed.
4. Light still travels at `c` in the lab on each leg (consistent with Experiment 5).

---

## Expected Learner Understanding

The learner should be able to say: "Whether two events happen 'at the same time' depends on who is asking. The block's own clocks say the flash reached both ends together. The lab's clocks say it reached the back end first. Both are correct, in their own reference frame."

---

## New Concepts Introduced

1. **Relativity of simultaneity**: events simultaneous in one reference frame need not be simultaneous in another.
2. That "at the same time" is a frame-dependent statement, not an absolute one — extending the pattern already seen for elapsed time (Experiment 3) and length (Experiment 6) to a third quantity: order/simultaneity of separated events.

---

## Relationship to Previous Experiments

- **Experiment 2:** established synchronized lab clocks, letting lab time be assigned to events at different places — reused directly here.
- **Experiment 5:** established that light travels at `c` in the lab regardless of source motion — used for both event-time calculations.
- **Experiment 6:** established length contraction, reused without re-derivation for the block's lab-frame length.

## Relationship to Later Experiments

None approved. Spacetime diagrams remain a candidate follow-up, now with genuine content to depict (two frames disagreeing about which events are simultaneous). Per `PROJECT.md` §7, later experiments must not be invented merely to fill out a roadmap.

---

## Required Physics Tests

1. At `v = 0`: both events occur at the same lab time and the same block-frame time (both equal `L0/(2c)`).
2. `t_back(v) < t_front(v)` for every tested `v > 0`.
3. `t_back(v)` and `t_front(v)` formulas match the worked values in the preset table.
4. Block-frame event time is independent of `v` and equal for both events, at every tested speed.
5. `labTimeGap(v)` is strictly increasing in `v` over the tested range.
6. `labLength(v)` matches `lengthContractionExperiment`'s length-contraction result at every tested speed (no independent recomputation drifting from Experiment 6).
7. Deterministic across repeated runs; independent of any UI or animation; sweep over every allowed speed in 0.01 steps, matching Experiment 6's test coverage pattern.
8. Velocity outside `0 <= v < c` (and above the interface's cap, if adopted) is rejected or capped as specified.

---

## AI Tutor Behavior

Follows the pattern of Experiments 3–6. No pre-run step, silent during the run, each step after the run needs a typed answer.

- **After the run:**
  1. Observation: "Look at the two panels. In the block's own view, did the flash reach both ends together? In the lab's view?"
  2. Prediction comparison: the learner's predicted order beside the actual order and the two times, in both frames. No verdict.
  3. Conceptual question: "The block's own clocks say the flash arrived at both ends at the same moment. The lab's clocks say it arrived at the back first. Both used a working light clock and light traveling at c. How can both be right?"
  4. Explanation, a numbered walk-through using the run's numbers: (1) in the block's own frame, the flash has equal distance to travel each way, at the same speed, so the two arrivals are simultaneous there; (2) in the lab frame, the back end moves toward the point of the flash and the front end moves away, so light reaches the back first; (3) this is not a delay or a communication lag — both frames use their own working clocks and light at `c`; (4) this effect is called **relativity of simultaneity**; (5) it extends what Experiments 3 and 6 already showed for elapsed time and length: many quantities that feel absolute in everyday life are frame-dependent in relativity.
- The tutor must not introduce spacetime diagrams, the Lorentz transformation, or causality/light-cone reasoning; those are outside this specification.

---

## Decisions Needing Human Review

All resolved by the project owner; the built implementation reflects the defaults proposed above unless noted otherwise.

1. **Physical setup — resolved.** The flash-from-center thought experiment was confirmed as proposed; no alternative setup was requested.
2. **Reuse of Experiment 6's length contraction — resolved.** Confirmed acceptable; `runSimultaneityExperiment` calls `runLengthContractionExperiment` directly rather than recomputing the contracted length (see `src/physics/relativityOfSimultaneityExperiment.ts`).
3. **Prediction form — resolved.** The proposed order choice plus frame-agreement follow-up was adopted, unchanged (`Experiment7.tsx`, "Make a prediction").
4. **Panel design — resolved.** The proposed two-panel layout (block's own view, lab's view) with a `v = 0` baseline reachable via preset was adopted; no single-panel toggle was requested.
5. **Title — resolved.** Kept as "At the Same Time... For Whom?" (styled "At the same time... for whom?" in the chapter sidebar, matching the lowercase style of the other chapter titles).
6. **Evidence and scope — resolved.** Confirmed out of scope, consistent with Experiment 6; the implementation makes no claims about experimental evidence.
7. **Speed range — resolved.** Confirmed to match Experiment 6: presets 0.1c/0.3c/0.5c/0.8c, custom range 0.01c–0.9c.

### Implementation notes (tutor)

- **Daily-life example (added 2026-09-26, at the owner's request, per `CLAUDE.md` §15).** A "A familiar version of this" paragraph was inserted into step 2 (the lab's view), after the sentence stating the lab-frame gap. It compares the back/front asymmetry to two friends running at equal speed from the middle of a moving train car toward its two ends — the one running toward the back arrives sooner because the back wall approaches them, the one running toward the front arrives later because the front wall recedes. This matches the mechanism already stated in step 2 (the back end moves toward the flash's release point, the front end moves away) and introduces no physics beyond this specification. The tutor already substituted real numbers throughout its explanation, so no further math addition was needed.

---

## Success Criteria

1. The physics model computes both events' lab-frame times and block-frame times, correctly reusing Experiment 6's length contraction.
2. The learner predicts before running; START requires a prediction.
3. The display makes the disagreement between the two frames about event order clearly visible.
4. Results are shown neutrally, then explained by the tutor after the learner responds.
5. The learner can say that simultaneity is frame-dependent, and explain why, using the run's own numbers.
6. The experiment does not introduce spacetime diagrams, the Lorentz transformation, or causality arguments.

---

## Audit Update (2026-11-10)

Built to `docs/audit/relativity-of-time-and-motion/07-draft-wording.md` (approved by the owner on 2026-11-10, "all defaults" to the fourteen questions in `07-gap-report.md`; the 1905 paper stays a gap). This section records what the page now does; where it differs from the text above, this section wins.

**What the page now does**
- **The page in four Parts.** Part 1 (amber): the two guesses, **START**, and the two panels ("The block's own point of view", "The lab's point of view"), fixed at **0.5c** (`PART1_VELOCITY`). Part 2 (pink): the speed (0c baseline, 0.1c, 0.3c, 0.5c, 0.8c, "Other" 0.01c to 0.9c, opening at 0.8c; the 0.9c cap is kept and explained) with a drawing that follows it and "Runs so far". Part 3 (teal): the results. Part 4 (blue): the tutor. The introduction, a collapsed "Words and formulas" box and the "Want to know more?" list sit above Part 1.
- **Parts 2, 3 and 4 appear when the first Part 1 run has finished**, and `onComplete` fires then. Part 2 shows "Not run yet" until the learner runs a speed.
- **Labels on the canvas.** Each picture now names its title, the block (BLOCK, between its back and front ends), the block's centre marker, the dashed "Flash released here" line, the flash and the "reached" readouts. Both panels use one scale, so the shorter lab block is the real contraction (owner's decisions of 2026-11-10, above).
- **The strip of event times (new; the specification above had no such picture).** A dark strip titled "When was each end reached?", shown when the run ends, on a 0 to 0.5 s scale in Part 1 and 0 to 1.2 s in Part 2 (`PART1_STRIP_SCALE_END`, `PART2_STRIP_SCALE_END`). Two rows: the lab's clocks (back end, front end, a gap arrow) and the block's own clocks (both ends on one dot). Part 2's strip shows the speed in pink and has no white marker.
- **The guesses (Predictions and the Real Results).** Neither guess has a size, so each is **one white marker** in a YOUR GUESS box joined by a line: the order guess at the guessed end's dot on the lab row (a bracket over both dots for "at the same time"), the agreement guess between the two rows. The caption says each is only a marker. They appear when the run ends and never move a dot. The guesses are shown again beside the results as tags.
- **Playback time.** The counter is renamed "Playback time"; the caption says each panel's own times are in its readouts. Playback speed never changes a result.
- **The early reveal is removed.** The introduction no longer says that the block's view sees both ends together and that the lab sees something different. It says what will be asked, in three steps (a block and a flash; two events; who is asking, with which clocks), and uses the chapters' titles ("A moving clock", "Why can't light go faster?", "Does motion change length?") instead of experiment numbers. "Light-second" is defined here.
- **Part 2 at the 0c baseline.** The speed left the prediction, so a guess can no longer sit beside results from another speed. The 0c run puts both rows on top of each other with a gap of 0.000 s.
- **Start over, not Change prediction.** "Start over" is always visible, greyed until there is a guess or a run and while a run plays; after START the guesses are locked and the page says so.
- **Results.** Values come from the module, with a note under each block and a guess tag. The old "Actual result, in the lab's frame" line was removed (the table gives it). No check-up and no setting-following table (every number comes from the same geometry a check would use, and the speed only moves marks).
- **Captions.** Three "How to read" captions (the panels, the strip, Part 2's drawing), each with sections, a worked moment at 0.5c from the module and three-part look-fors, and a "Where the real picture comes from" line (calculated here; nothing measured; nothing imagined).
- **Tutor** (`Experiment7Tutor.tsx`, `Experiment7Explanation`). Observe, compare (names the white markers on the strip), conceptual, then the explanation: 1 the block's own view, 2 the lab's view, the train-car comparison, 3 not a delay, 4 a name (relativity of simultaneity), 5 familiar territory, 6 your guesses, marked (which choice, what the run showed, no score, no "right" or "wrong"), 7 try it in Part 2 (0c, 0.1c, 0.8c, 0.9c, numbers from the module). **The 0c fault is gone:** the old text said the back end was reached first for every run, including the baseline.
- **Words and formulas** (collapsed): block, rest length, length seen from the lab, back end and front end, flash, light-second, c, event, simultaneity, relativity of simultaneity, lab and lab clocks, and one formula (time = distance ÷ speed). The lab's arrival-time formulas are withheld, because they would give away the guess.
- **Links** (checked 2026-11-10 by helper agents, who returned summaries of the pages, not their full text). From the start: NASA Science "Our Milky Way Galaxy: How Big is Space?" (speed of light), NASA Glenn "How 'Fast' is the Speed of Light?", and NASA ISTP Stargazers "Frames of Reference: The Basics" (2004, archival). **Held back until after the tutor's explanation** because they say simultaneity is relative: Einstein Online "The definition of 'now'" and "Elementary Tour, part 3: The relativity of space and time" (Max Planck Institute for Gravitational Physics). **Gaps recorded (§29 rule 3(c)):** Einstein's 1905 paper, "On the Electrodynamics of Moving Bodies", is **not linked**; a free full text (Fourmilab, a private site, 1923 translation) was fetched and left to the owner, who kept the gap; no plain official page on the relativity of simultaneity from NASA, ESA, CERN or Fermilab was found (Fermilab Today returned HTTP 403 and was not read); no plain official page found for the light-second (the three NASA pages never use the term); the only reference-frame page from NASA is the 2004 archival one. The experiment has no real result of its own, so no paper is linked for a result.
- **Shared classes.** The card, toggle buttons and action button use `exp-card`, `toggle-button` and `action-button`.
- **Physics module** (`src/physics/relativityOfSimultaneityExperiment.ts`, tested): the model is unchanged. Added `actualOrderFor` (moved in from the tutor file, returns "same" at 0c), `eventStripPositions`, `orderMarkerTarget`, `agreementMarkerTarget`, `markGuesses` and the two strip scales. The test file has 23 tests (14 before, 9 new). Components: `Experiment7.tsx`, `Experiment7Pictures.tsx` (the panels, the strip and the captions), `Experiment7Tutor.tsx`; `Experiment7.test.tsx` has 18 render tests.
- **"Block" for "rod"** (`66c2d02`, `aea9b31`): the wording on the page, in the tutor, in the chapter summary and in this specification says block. The introduction also has two sketches from the Spacetime Diagrams commit (`aea9b31`), "From a block to two leaning lines" and "From a flash to two leaning lines"; their positions come from the module.

**Where the approved wording lives.** `docs/audit/relativity-of-time-and-motion/07-draft-wording.md` (approved on 2026-11-10 as above). The page's text, `07-gap-report.md` and `docs/audit/PROGRESS.md` (row "Relativity 7") agree with it.

**Facts that may change.** The NASA and Einstein Online addresses and dates above (the NASA Science address already changed once and the old one gives a 404); the "as of 10 November 2026" date shown on the links list.

**Open / not checked**
- Narrow widths (below 850 px), other browsers, keyboard use and a real learner were not checked; the page was viewed in Chrome at wide width only (Part 1, the strip with both markers, Part 2 at 0c, the tutor to the explanation).
- The helpers' summaries of the Einstein Online pages were not compared with the pages by the agent; the "Elementary Tour, part 3" page was seen only as a quote and a summary, and the owner was asked to open it once (no reply is recorded here).
- The 1905 paper and the plain official simultaneity, light-second and reference-frame pages stay recorded gaps.
- The stale line in the header, "Success Criteria" and "Display" text above (for example "Two panels" with no strip, "a `v = 0` baseline (or a toggle)", "wording to be drafted") is left as written until the owner says to change it.
- The chapter summary in `src/App.tsx` was not re-read for this section beyond the "block" wording.

## Added detail (2026-12-07)

The same pass as Relativity 1 to 6 (`01-clock.md` §21; `02-two-clocks.md` to `06-length-contraction.md`, "Added detail"), to the Gravity and Curved Spacetime 7 standard, with the owner's rule of 2026-12-06 that **the introduction must hook the learner and make them curious and excited**. The owner answered "all defaults" to the nine questions of `docs/audit/relativity-of-time-and-motion/07-enrichment-gap-report.md` (including decision 3, sourced points on real uses with the honest limit, which settles this specification's Decision 10 on real-world evidence as **yes, after the tutor's explanation only**, and decision 6, a line-by-line re-read of the page) and "all defaults" to the eight questions of `07-enrichment-draft-wording.md`, then "approved" after reviewing the built page. The earlier text, including the Audit Update of 2026-11-10 above, stands except where this section says otherwise; where they conflict, this section wins. Commits: physics `35fa326`, interface `addba57`.

**The rule for this page (CLAUDE.md §12).** The learner predicts which end of the moving block the flash reaches first by the lab's clocks and whether the block's own view agrees. Before Part 1 nothing says that the ends are reached at different times, that the back end is first, that the block's clocks put both together, or gives 0.144, 0.433 or 0.289 s. Tests check that the hook and photograph contain none of "0.144", "0.433", "0.289", "0.250", "back end", "front end", "different times", "earlier", "later than" or "simultaneity is relative", and that the page before the explanation contains none of "Sagnac", "Going further", "field guide", "relativity of synchronization" or "The flash and the two walls".

1. **Hook** (new, above "The question"; Option A): "**One English city had two times.** Until the railways came, almost every town kept its own time, set by the Sun. Royal Museums Greenwich says Bristol's was ten minutes behind Greenwich's. Then trains began to run on one time, so Bristol put a second minute hand on a clock: one for London, one for Bristol." Then: "**How do far-apart places agree on 'now'?** You cannot just look at a faraway clock, because light and every other signal takes time to arrive. This chapter asks something stranger: when two things happen in two places at the same moment, is that a fact that everyone agrees on, however they are moving? You will guess." **Difference from the draft:** the draft began "In 1841"; that year is the Great Western Railway's adoption of Railway Time (Science Museum Group), not the date of Bristol's clock or of the ten-minute figure, so it was dropped when the two railway pages were re-read in full sentences.
2. **Photograph** (introduction, with the hook): "The clock on the Exchange in Bristol, with an extra minute hand for 'Bristol Time'", credit Rodw via Wikimedia Commons (`Exchangeclock.JPG`, uploaded 20 April 2007, released into the public domain by its author; 960 x 716 px, viewed in Chrome). The file's embedded data says "Copyright 2003-2004", which conflicts with the Commons declaration; the caption says so and calls it "most likely the camera's default" (**our guess, not from a page**). Commons says only "Showing extra hand for 'Bristol Time'"; why the hand is there is from RMG and the Science Museum. No time is read off the picture. The alternative, `Corn Exchange clock in Bristol.jpg` (CC BY-SA 4.0), was not used (share-alike; its page wrongly says Bristol time was "10 minutes later").
3. **Wording changes from the line-by-line re-read (owner's decision 6), all by default:** **R1** "necessarily" removed from the daily-life picture; **R2** the typed "about 300,000 km" and "about 150,000 km" (Step 1, the words box, Part 2's note) now come from the module (`LIGHT_SECOND_KM`, `restLengthKm()`); **R3** the tutor's third question now reads "Both used clocks that work, set to agree, and light traveling at c" (it said "a working light clock"; this page's clocks are not light clocks); **R4** tutor point 5 now ends "The next chapter, 'Drawing Spacetime', draws this same run on one picture."; **R5** point 3 now says the lab's clocks "stand still and are set to agree, as in 'Two clocks at rest'"; **R6** a new paragraph, "The sums", after point 2 works through 0.2165 ÷ 1.5 = 0.144 s and 0.2165 ÷ 0.5 = 0.433 s.
4. **Links before Part 1:** seven, replacing three: NASA Glenn "How 'Fast' is the Speed of Light?" (kept), NASA Science (Hubble) "Time Travel: Observing Cosmic History" (June 2026; replaces the old "How Big is Space?" address, which was not found), NIST "Meter" and "Second: Introduction", Royal Museums Greenwich "What is Greenwich Mean Time (GMT)", Science Museum Group "'Railway Time' clock" and GPS.gov "Timing Applications" (archive address; the non-archive addresses return 404). NASA Stargazers "Frames of Reference" is dropped (it does not mention light or simultaneity). **Words box:** "Local time", "Railway time", "Signal" and "Clocks set to agree (synchronised)" (Einstein's 1905 rule with a worked example, ours) before the run; "Relativity of synchronisation", "Sagnac effect" and "207.4 ns" only after the tutor.
5. **Tutor, new after "Try it in Part 2"** (points 1 to 7 unchanged apart from R4 and R5): **8. How do real clocks far apart agree?** (GPS.gov and NIST; "equal both ways" is the rule Einstein used in 1905, **our reading**; the limit that nobody has built this block and flash); **9. Does the relativity of simultaneity matter in GPS?** (Ashby: "relativity of synchronization" among the effects GPS must handle; the Sagnac effect "can be regarded as arising from the relativity of simultaneity"; 207.4 ns round the equator eastward, about 62 m of light travel, **our sum**; the limit that this is a rotating Earth, not a block with a flash; "Real Clocks in Orbit" is pointed to, not repeated); **10. What this page did not show** (pointers to "Drawing Spacetime", "Same Time, Different Line" and "The Twin Paradox"). Titles are the learner-facing ones.
6. **"Going further"** (after the explanation, replacing "More to read"): six links: Einstein Online "The definition of 'now'" and "Elementary Tour, part 3" (kept), Einstein's 1905 section 1 on Fourmilab (**new; the owner had left the 1905 paper as a gap, and this approval adds it**), Einstein's 1916 chapter 9 on Project Gutenberg, NIST "Two-Way Satellite Time and Frequency Transfer", and Ashby's "Relativity in the Global Positioning System" (for the curious, not plain). The University of Pittsburgh page (Norton) is not linked: it was not read in full.
7. **Field guide** ("How big is the gap?", four stops): (1) our own drawing **"The flash and the two walls"**, the lab's view of the Part 1 run in three stills (the start, 0.144 s, 0.433 s) from `wallSnapshots`, with a full caption (worked moment; three look-fors in the three-part form; "Where the real picture comes from": calculated here, imagined for the question, measured nothing); the flash dots use the Part 1 pictures' orange and green, **a deliberate difference from the draft's "no amber"**, for consistency; (2) the **"How big is the gap?"** tool (a 1 m stick, a 20 m train car or this page's block; 0.1c, 0.5c, 0.9c or a typed speed): the stick at 0.5c shows 866 millimetres, 0.963 and 2.89 nanoseconds and a gap of 1.93 nanoseconds; (3) real clocks (GPS.gov, NIST, Ashby, 62 m); (4) pointers. The tool mixes units in one sentence at some settings (for example "7.65 nanoseconds … 0.145 microseconds" for the car at 0.9c); it is correct and left as it is.
8. **Physics module** (`relativityOfSimultaneityExperiment.ts`; existing functions and results unchanged). Added and tested: `SPEED_OF_LIGHT_METRES_PER_SECOND` (299,792,458), `LIGHT_SECOND_KM`, `restLengthKm`, `lightDistanceMetres`, `simultaneityForBlock` (times scale in step with the block's length; the gap equals L0 v / sqrt(1 - v^2) / c) and `wallSnapshots`. 9 new tests (32 in the file), twelve deliberate breaks caught; the first version double-scaled the lab length in metres and the tests caught it. `Experiment7.test.tsx` now has 30 render tests (12 new). Thirty-nine deliberate breaks were tried on the interface; the gaps that the first round exposed (the drawing's geometry and row order, the tool's three times, the tutor mounting the guide and the links, the "ns" in the guide) were closed with new assertions and re-tried; one rename of a look-for key is caught by the type check, not by a render test. Full suite: 176 files, 5,801 tests; type check clean.
9. **Bugs found in Chrome and fixed:** the drawing's row titles collided with the wall labels and the back wall's label was clipped at the left edge; the geometry was reworked (origin 330, 900 px per light-second, rows 112 px apart) and a caption line says a green dot stays where its end was when reached.
10. **Sources (read 7 December 2026 through helper agents using a summarising fetch tool, so every quotation is an extract; the two railway pages were then read again in full sentences).**

   | Idea | Source | Date printed |
   |---|---|---|
   | "almost every town kept its own local time"; "Bristol Mean Time (10 minutes behind GMT)"; GMT "adopted across Great Britain by the Railway Clearing House in December 1847" | Royal Museums Greenwich, "What is Greenwich Mean Time (GMT) - and why does it matter?" | none |
   | "In November 1841, the Great Western Railway announced that it would observe 'Railway Time'"; "the sun rises in Plymouth 20 minutes later than it does in London" | Science Museum Group, "'Railway Time' clock" | none (object 1840 to 1880) |
   | "GPS receivers decode these signals, effectively synchronizing each receiver to the atomic clocks." | GPS.gov (archive), "Timing Applications" | last modified 5 Apr 2022 |
   | "A full duplex two-way system does not depend on the actual length of the path, provided that the inbound and outbound delays are equal." | NIST, "Two-Way Satellite Time and Frequency Transfer" | updated 15 Jun 2026 |
   | The Sagnac effect "can be regarded as arising from the relativity of simultaneity…"; "lag the first clock by 207.4 ns" (one loop of the equator, eastward; not GPS's accuracy) | Ashby, Living Reviews in Relativity 6 (PubMed Central PMC5253894; read to about 100,000 of 124,218 characters) | 2003, revised 21 Jun 2007 |
   | The definition of simultaneity with light signals out and back (section 1) | Einstein 1905, Fourmilab (Perrett and Jeffery translation of the 1923 Methuen edition) | 1905 |
   | The train and the lightning (states the result; the strokes hit the two ends) | Einstein 1916, chapter 9, Project Gutenberg #5001 (Lawson; read to the first 100,000 of 228,357 characters) | 1916 |
   | "Simultaneity is not something that is given, it is something that needs to be defined." | Einstein Online, "The definition of 'now'" | 2010 |
   | Simultaneity is relative (firecracker example) | Einstein Online, "Elementary Tour, part 3" | none |
   | The metre from light; the second from caesium | NIST "Meter" (updated 28 May 2026), "Second: Introduction" (27 May 2026) | as shown |
   | The speed of light; light takes time to arrive | NASA Glenn "How 'Fast' is the Speed of Light?" (no date); NASA Science (Hubble) "Time Travel" (18 Jun 2026) | as shown |
   | The photograph `Exchangeclock.JPG` (Rodw; public domain by the author) | Wikimedia Commons | uploaded 20 Apr 2007 |

   **Facts that may change:** the pages' wording and addresses (GPS.gov loads only at its `archive` address). The numbers on the page come from the geometry and from exact constants.
11. **Open (§29 rule 3(c)).**
    - **Closed:** the specification's Decision 10 (real-world evidence), as above; the typed 150,000 and 300,000 km; the 1905 paper (now linked, section 1 read); the old NASA and Stargazers links.
    - **Still open:** no plain NASA, ESA or CERN page on the relativity of simultaneity, and none that states it matters in real systems (searched 7 December 2026; PhET and HyperPhysics not searched directly; Ashby is technical); the Norton page (Pittsburgh) and others found but not read (National Geographic, a Wolfram demonstration, LibreTexts, Network Rail, a NIST "How do you measure a second" page, two `tf.nist.gov` PDFs, Physics Today); Einstein's 1916 chapter and Ashby read in part; the Smithsonian GPS page (403) and Springer's copy of Ashby (login) not read; all quotations through a summarising tool; the Einstein Online pages read through a helper.
    - **Our own words, not from a page:** the "Clocks set to agree" worked example; the equal-trip reading of Einstein's rule and of NIST's sentence; "The flash and the two walls" and its sums; the "How big is the gap?" tool; the 62-metre sum; "most likely the camera's default"; "nobody has built this block and flash"; R2 to R6.
    - **Weaker licence:** the Bristol photograph is public domain by the author's own declaration, with a conflicting embedded "Copyright" string.
    - **Not checked:** narrow widths (the new drawing is 760 px wide), dark mode (the tutor box keeps fixed light colours), other browsers, keyboard use, a real learner; the Experiment 7 chapter summary was not re-read; not every link was opened.

## Audit Update: opening hook style (2026-12-20)

Approved by the owner on 2026-12-20 ("approved. update specs and commit"); code in `28a73b5`. The hook's approved paragraphs are unchanged. It is now shown as the boxed callout that Cosmology 1 and Relativity 1 use (amber left border, light amber background), with a new title, "A city with two times", and a new source line: "Where these facts come from: Royal Museums Greenwich's page on railway time and Bristol. As of December 2026." Both are new wording, approved with the rest. The source line was written from the component's code comments, not from a fresh read of the pages. Not checked: narrow widths, dark mode, other browsers.
