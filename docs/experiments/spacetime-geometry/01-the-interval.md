# Experiment 1 (Spacetime Geometry): The Interval, One Number Everyone Agrees On

**Status: APPROVED by the owner on 2026-10-13, with all ten "Decisions Needing Human Review" taken on their defaults.** Proposed by Claude per `CLAUDE.md` §23 Stages 1 to 3 on 2026-10-13. The owner chose this group on 2026-10-13 by merging two candidate groups ("Spacetime Geometry" and "Seeing Relativity") into one. The introduction, prediction, caption and tutor wording drafted here is still subject to the owner's line-by-line approval (§28.1). The roadmap is approved as a direction only (Decision 9).

**Group:** "Spacetime Geometry: What Is Real, What Is Seen" (working name, Decision 1). Specifications for this group live in `docs/experiments/spacetime-geometry/`.

---

## Overview

The first chapter taught that time and distance are not the same for everyone. Two observers can disagree about how much time passed between two events, and about how far apart they happened. Experiments 3, 6, 7 and 11 each showed one such disagreement.

This experiment asks the opposite question: **is there anything the observers do agree on?**

There is, and it is a single number built from the time and the distance between two events, called the **spacetime interval** (or just the **interval**). Two observers moving at different speeds will measure different times and different distances, but when each one combines their own two numbers the same way, they get the same result.

The experiment uses a situation the learner already knows: a moving clock ticking (Experiments 3 to 5). The learner chooses the clock's speed and a second observer's speed, and sees three observers' numbers side by side. The time and the distance change from observer to observer. The interval does not.

This is the first experiment of a group about **what is real and what is seen**. The interval is what is the same for everyone. Later experiments in the group ask what each observer actually *sees*, which depends on the light that reaches them (see "Proposed group roadmap").

---

## Learning Objective

After this experiment, the learner should understand:

1. Two events can have different times between them and different distances between them for different observers.
2. Combining the time and the distance in one specific way, `time² − distance²` (distance in light-seconds, so both are in the same units), gives a number that is the same for every observer.
3. For two ticks of one clock, that number is simply the time on the clock's own face between the ticks, squared. So the interval is what a clock traveling from the first event to the second would read.
4. This ties the whole project together: Experiment 1 said a clock measures elapsed time along its own history. The interval is that same idea, now stated for any two events.
5. Space and time are not separate things that happen to disagree. Motion trades some of one for some of the other, and the interval is what stays fixed in the trade.

---

## Physical Situation

### Reused

- A clock moving at a constant speed `v` (a fraction of `c`) in the lab, ticking once per second of its own time. This is the moving clock of Experiments 3 to 5.
- Flat spacetime, constant velocity, no gravity (as in Experiments 3 to 11).
- Units: `c = 1`, time in seconds, distance in light-seconds (as everywhere else in the app).

### What is new

1. **Two events** are marked: the clock's tick 0 (at the lab's origin, at time zero) and its tick 1 (one second later by the clock's own face).
2. **Three observers** each report the time between the two events and the distance between them:
   - the **lab**, in which the clock moves at `v`;
   - the **clock's own frame**, in which the clock is at rest;
   - a **passing observer**, moving at a speed `u` the learner chooses, relative to the lab.
3. **The interval**, `time² − distance²`, computed by each observer from their own two numbers.

### Simplifying assumptions (all stated to the learner in plain language)

- Flat spacetime, constant velocities, no gravity (as in Experiments 3 to 11).
- Everything moves along one line (the same line for the clock, the lab and the passing observer).
- Distances are measured in light-seconds, so time and distance can be combined in the same units. (This is why `c = 1` is explained in the introduction, if it is not already known from earlier experiments.)

### Not introduced

Light cones, the words "timelike" and "spacelike", the Lorentz transformation as a formula shown to the learner, `γ` as a named symbol (the project keeps Experiment 3's "time dilation factor"), two events that are not ticks of one clock (the rod's length case is a candidate for a later experiment, see the roadmap), and anything about gravity or curved spacetime.

---

## Physics Model

All of it is flat-spacetime special relativity, using what the app already has.

### Reused, unchanged

- `timeDilationFactorFor(velocity)` in `src/physics/movingClockExperiment.ts`: `√(1 − v²)`. Between two ticks of the moving clock, lab time = clock time ÷ this factor.
- `lorentzTransform(event, velocity)` in `src/physics/lorentzTransform.ts`: converts an event's lab `(position, time)` into the `(position, time)` a frame moving at `velocity` would assign to it. It already has interval-invariance tests (Experiment 11).

### New: a small independent physics module

```typescript
// src/physics/spacetimeInterval.ts (proposed)
export function intervalSquared(a: WorldlinePoint, b: WorldlinePoint): number
// (b.time − a.time)² − (b.position − a.position)²   [seconds², with c = 1]

export interface ObserverReading { timeBetween: number; distanceBetween: number; intervalSquared: number }
export function runIntervalExperiment(clockSpeed: number, passingObserverSpeed: number):
  { lab: ObserverReading; clockFrame: ObserverReading; passing: ObserverReading }
```

### The setup, in numbers

Event A is `(position 0, time 0)`. Event B is the clock's tick 1:

- lab time between the events = `1 ÷ timeDilationFactorFor(v)` seconds;
- distance between them in the lab = `v ×` that time.

The clock's own frame and the passing observer's frame are found by passing both events through `lorentzTransform` (with `v` and `u` respectively). `runIntervalExperiment` does not compute any relativistic quantity itself except through those two functions.

### Worked example (for the introduction and tutor, with real numbers)

At `v = 0.6c`: the time-dilation factor is `√(1 − 0.36) = 0.8`, so lab time between ticks = `1 ÷ 0.8 = 1.25 s`, and the distance is `0.6 × 1.25 = 0.75` light-seconds.

- Lab: `1.25² − 0.75² = 1.5625 − 0.5625 = 1.0`.
- Clock's own frame: time `1 s`, distance `0`, so `1² − 0² = 1.0`.
- Passing observer (any speed): different time and distance, same `1.0`.

### Sign convention and limits

- The interval is reported as `time² − distance²`. For two ticks of one clock it is positive and equals `(the clock's own time)²`. Any other sign is not needed in this experiment (see "Not introduced").
- `0 ≤ v < c` for the clock. The passing observer's speed `u` satisfies `−c < u < c` (negative means moving the other way). Out-of-range values throw `RangeError`, as in the other experiments.

---

## Learner Controls

1. **Clock speed `v`**: presets (for example 0, 0.3, 0.6, 0.9, 0.99 of `c`) plus an optional free value. Preset list is Decision 5.
2. **Passing observer speed `u`**: presets (for example −0.8, −0.5, 0, 0.5, 0.8 of `c`; for example: moving the same way as the clock, the opposite way, or at rest in the lab).
3. **START / Run:** gated on the prediction (see below), as in earlier experiments.

---

## Prediction Activity

Before running, the learner chooses a clock speed and answers one question. Wording is a draft for the owner (§28.1):

> **What "time² − distance²" means.** Take the time between two events, in seconds. Take the distance between them, in light-seconds. Multiply each number by itself, then subtract the distance result from the time result. For example, if two events are 3 seconds apart in time and 2 light-seconds apart in space, then 3 × 3 = 9, 2 × 2 = 4, and 9 − 4 = 5. Each observer can work out this number for the same two events from their own measurements.
>
> If the clock is moving, the lab sees its two ticks farther apart in time and in space than the clock's own face shows. What do you expect the number "time² − distance²" to be for the lab, compared with the clock's own frame?
>
> (a) Bigger in the lab, (b) The same in both, (c) Smaller in the lab.

Not scored. The Run button (the label used by the other experiments) stays disabled until an answer is chosen; the speeds always have a value. The submitted answer is kept for the results and the tutor. The learner is not told which answer is right before running (§12).

---

## Experiment Behavior

### Introductory text (plain-language draft, for the owner's approval, §28.1)

Following the structure of existing introductions (the question, what happens, the learner's job, new terms, assumptions). To be drafted in full once the owner approves the direction. It must:

- Start from the everyday idea that "two events have one time between them and one distance between them", and note that earlier experiments showed this isn't true for everyone.
- Define **event** (a place and a moment), **interval** (defined only after the learner has seen the numbers), and why distance is measured in light-seconds.
- Say plainly that this experiment does not explain *why* the interval is the same, only shows that it is, and that the tutor will help with the why afterward.
- Offer one daily-life anchor and one worked calculation, per §15. As approved by the owner (2026-10-13): the introduction's anchor is the train-and-ball example; the stick-on-a-table example and its worked 3-4-5 calculation are in the tutor's explanation, and the explanation of `time² − distance²` with a 3 and 2 example sits above the prediction. The `v = 0.6c` example is not used in the introduction, because it would show the result before the learner has observed it (§12).

**Approved wording for "The question" and "What happens" (owner, 2026-10-13):**

> **The question.** Imagine you are on a train and drop a ball. You see it fall straight down, so for you it landed in the same spot it was dropped. Someone on the platform sees the train carry the ball forward as it falls, so for them it landed many meters from where it was dropped. You and the platform observer disagree about how far apart those two events were: the dropping and the landing. Earlier experiments showed that moving observers can also disagree about how much time passed between two events. So observers can differ on both the time and the distance. That raises the question this experiment explores: when two observers disagree on both numbers, is there still some way of combining their own two numbers that gives the same answer for everyone? Or is everything about two events up to each observer's point of view?
>
> **What happens.** A clock moves past the lab at a steady speed. It ticks once every second of its own face, as the moving clock did in Experiments 3 to 5. Two of its ticks are our two events: tick 0, and tick 1 one second later by the clock's own face. Three observers will each measure the same two events. The first is the lab, which sees the clock move. The second is the clock itself, for which the clock is simply at rest. The third is a passing observer who moves past the lab at a speed you choose. Each observer reports two numbers: the time between the two ticks and the distance between them. You will predict how a certain combination of those two numbers compares between the lab and the clock, then run the experiment and look at what all three observers find.

The train-and-ball example is the daily-life anchor for the idea that observers can disagree about distance (§15); it uses no relativity. The remaining introduction paragraphs ("Some words we will use", "Your job", "What we assume") are still draft wording.

### Display

An animated diagram, following §14 "Animated Diagrams":

1. **Labeled components on the canvas:** the lab ruler and clock, the moving clock with its two tick events ("tick 0" and "tick 1"), and the passing observer.
2. **A visible contrast** between the three observers' time and distance (three small bars or rulers side by side, drawn to scale), so the learner sees time and distance grow and shrink, while a fourth element, the interval, is drawn as one bar of constant length across all three.
3. **A "How to read this diagram" caption** beneath it, matching earlier experiments.

**Approved wording for the setup diagram's "How to read this diagram" caption (owner, 2026-10-13).** It describes the diagram as it is built so far (setup and playback); the contrast of the three observers' numbers (item 2) and the caption text for it come with the results (Step 6).

> **How to read this diagram.** The drawing is from the lab's point of view. Everything is placed using the lab's own ruler.
>
> - **The grey line** is the lab's ruler. Its numbers are distances in light-seconds, measured from the start of the ruler. If a mark says 2, it is 2 light-seconds, about 600,000 kilometers, from the start.
> - **Blue square (tick 0):** the first event. The moving clock ticks for the first time at the start of the ruler.
> - **Orange square (tick 1):** the second event. It sits where the lab finds the clock when the clock's own face shows that one second has passed since tick 0. The orange line along the ruler is the distance the clock has covered between the two events, as the lab measures it. For example, at 0.6c the orange square lands 0.75 light-seconds along the ruler. At 0c the clock does not move, so there is no orange line, and tick 1 is at the same spot as tick 0.
> - **Green square (the moving clock):** appears when you press Run. It travels along the ruler from tick 0 to tick 1. The line beneath the drawing shows the number on the clock's own face as it goes, counting up to one second.
> - **Purple square (the passing observer):** the third observer. The arrow shows which way they move relative to the lab, and no arrow means they are at rest in the lab. In this drawing they are only shown, not moved.
>
> **What to look for.** Change the clock's speed and watch where tick 1 lands: the faster the clock, the farther along the ruler it is. Change the passing observer's speed and watch the purple arrow change direction. The drawing only sets up the two events. The measurements each observer makes of them appear after you run the experiment.

The 0.75 light-seconds at 0.6c is 0.6 times the lab's 1.25 seconds, from Experiment 3's time dilation; it was checked by calculation. It states only a distance, so it does not reveal the interval (§12).

A table lists each observer's time between, distance between, and `time² − distance²`.

**Approved wording for the results drawing's "How to read this drawing" caption (owner, 2026-10-13).** The table and the drawing's other text are still draft.

> **How to read this drawing.** Three observers each measured the same two ticks of the clock. Each observer gets one row, and the rows are in the same order as the table above. The drawing shows the same numbers as the table, as lengths.
>
> - **Blue bar (time):** how much time that observer found between the two ticks. The label at the end of the bar gives it in seconds ("s"). A longer bar means more time passed, according to that observer.
> - **Pink bar (distance):** how far apart that observer found the two ticks, as a number of light-seconds ("ls"). A pink bar with no length means the observer found both ticks at the same place. That is what an observer finds if the clock is at rest for them.
> - **The blue and pink bars share one scale.** A light-second and a second are the same kind of length here, because of how we measure distance. So you can compare a blue bar and a pink bar directly. The scale is set by the longest bar in the drawing, which is named at the bottom. Bars from different observers can be compared the same way. This means that a very long bar for one observer can make the others look short, but their labels still give the exact numbers.
> - **Green block (time² − distance²):** the number you predicted about. It is worked out for each observer from their own two numbers: multiply the time by itself, multiply the distance by itself, and subtract. For example, a row with time 3.00 s and distance 2.00 ls would give 3 × 3 − 2 × 2 = 9 − 4 = 5.00. The block is drawn at the same length in every row on purpose, so its length does not stand for the size of the number. Read the number written inside it.
>
> **What to look for.** Compare how the blue and pink bars change from one row to the next. Then compare the numbers inside the green blocks. Next, change the clock's speed or the passing observer's speed, run again, and see whether what you noticed still holds. A good test is to try the passing observer at rest in the lab (0c), then at −0.8c.

The worked example uses 3 and 2, the same numbers as the prediction's explanation and not the experiment's, so it does not reveal the result (§12).

### Run

A short playback: the clock ticks, the two events are marked, then, when the playback ends, the three observers' numbers appear together in the results. Playback speed does not change the result (§11).

---

## Results Display

Shown only when the run ends. Values only, with plain labels:

- the clock's speed and the passing observer's speed;
- for each of the three observers: time between, distance between, `time² − distance²`;
- (not shown as its own line, as approved by the owner on 2026-10-13: the clock's own frame row already gives 1.00, and a separate line would point at the explanation before the tutor).

Results are neutral. The explanation comes from the tutor, after the learner has responded (§12).

---

## Expected Observations

- The lab's time between the ticks is longer than the clock's own 1 second, and the lab sees a distance (as in Experiment 3).
- The passing observer's time and distance are different again, and change as `u` changes.
- All three observers get `time² − distance² = 1.0`.
- At `v = 0`, the lab and the clock's own frame agree on everything, and the passing observer is the only one who disagrees on time and distance.

---

## Expected Learner Understanding

The learner should be able to say that two observers can disagree about time and distance but agree about the interval, and that the interval is the clock's own elapsed time for two ticks of one clock. They need not yet understand why it works, nor have the formula for a general pair of events.

---

## New Concepts Introduced

**Event**, **spacetime interval**. (Light-seconds as a unit of distance is assumed from earlier experiments.)

---

## Relationship to Previous Experiments

- Experiment 1 (one clock): a clock measures time along its own history. The interval is that, for any two events.
- Experiment 3: time dilation. Here the same lab-time-versus-clock-time difference is shown to be one half of a pair.
- Experiments 6, 7: length contraction and simultaneity, each a case where observers disagree.
- Experiment 11: the Lorentz transformation, already tested for interval invariance. This experiment is the first time the learner sees the invariance itself.

---

## Relationship to Later Experiments

Light cones, and the idea that some pairs of events can influence each other and some cannot, depend on the sign of the interval. The "seen" half of the group (aberration, Doppler shift, the rotated look of a fast object) depends on light from the learner's past light cone reaching them.

---

## Proposed group roadmap (not approved; each experiment needs its own specification)

1. **The interval.** One number everyone agrees on (this specification).
2. **Light cones.** Which events can influence which, and the third sign of the interval.
3. **Cause before effect.** Why the order of some pairs of events can flip but a cause never comes after its effect.
4. **What you see is the past.** What a fast object looks like versus where it is measured to be, using the light cone.
5. **Aberration.** Why the sky bunches up ahead of a fast traveler.
6. **Relativistic Doppler effect.** Color shifts in both directions, connecting to the redshift in Gravitational Waves 5.
7. **A fast object looks rotated, not squashed.** The group's closing synthesis, if the owner wants it.

The roadmap is a proposal only (`docs/PROJECT.md`: "Future experiments must not be invented merely to fill out a roadmap"). The owner may cut, reorder or replace any of them.

---

## Required Physics Tests

Tests verify the physics, not just that functions exist (§10). All are for `src/physics/spacetimeInterval.ts`.

1. `intervalSquared` of two events equals `(Δtime)² − (Δposition)²`, for hand-calculated cases (including the `v = 0.6c` example: 1.5625 − 0.5625 = 1).
2. For `v = 0`, the lab's reading equals the clock frame's reading, and `intervalSquared = 1`.
3. For every speed in a spread (including 0.01c, 0.5c, 0.9c, 0.999c), the lab's, the clock frame's and the passing observer's `intervalSquared` are all `1`, to a stated numerical tolerance.
4. Invariance for passing speeds across `−0.99c` to `0.99c`, including `u = v` (the passing observer is the clock's frame), where the two readings must be identical.
5. The lab's time between the ticks equals `1 ÷ timeDilationFactorFor(v)`, and the distance equals `v` times that, so the experiment's lab numbers agree with Experiment 3.
6. The clock frame's reading is `(time 1, distance 0)`, to tolerance.
7. Time between and distance between each differ from observer to observer where speeds differ (so the test would fail if the module returned the same numbers for every observer).
8. Out-of-range inputs throw `RangeError` (`v < 0`, `v ≥ c`, `|u| ≥ c`).
9. Playback speed does not change the result (§11), tested at the physics level by the result being a pure function of `(v, u)`.

---

## AI Tutor Behavior

Following the established sequence (observe, compare with the prediction, a conceptual question, then the explanation). Draft only; the owner approves the wording (§28.1).

1. **Observe.** "What happened to the time between the ticks as seen from the lab? What happened to the distance?"
2. **Compare with the prediction.** Neutral: the learner's choice versus what the table shows.
3. **Conceptual question.** "The time and the distance can differ from one observer to the next. Why might one combination of them stay the same?"
4. **Explanation**, kept short and concrete:
   - **Daily-life example** (no relativity): a stick lying on a table. Look at it from different angles and its east-west extent and north-south extent change, but its length does not. Distance is the same kind of quantity: the parts change, the whole stays.
   - Motion plays a similar role for time and space: it moves some of one into the other, and the interval is what stays put. State plainly that the analogy is not exact, because the interval subtracts (`time² − distance²`) where a stick's length adds (`east² + north²`), and that this minus sign is what makes spacetime different from ordinary space. The experiment does not explain why there is a minus sign.
   - **Tie to Experiment 1:** for the clock, the interval is its own elapsed time. Everyone agrees on what the clock reads, whatever they think about the time and distance.
5. **Limits.** The tutor says what was and was not shown: it showed the interval is the same for these three observers and this pair of events (two ticks of one clock). It did not show that this holds for any pair of events (the next experiments return to that), and it did not derive the minus sign.

The tutor must not invent physics, change results, or contradict the engine (§13).

---

## Decisions Needing Human Review

**All ten were taken on their defaults when the owner approved the specification (2026-10-13).**

The group name (Decision 1) was confirmed on 2026-10-13 as "Spacetime Geometry: What Is Real, What Is Seen".

1. **Group name.** "Spacetime Geometry: What Is Real, What Is Seen" is a working name. Alternatives: "Spacetime Geometry and Appearance", "Real Versus Seen". Owner to choose.
2. **Which pair of events to start with.** Default: two ticks of one clock, because the interval then equals the clock's own time, tying it to Experiment 1, and it reuses Experiments 3 to 5. Alternative: start with the rod's two flash-arrival events (Experiment 7), where the interval equals the rod's own length. That case needs the "spacelike" idea and is better as a later experiment.
3. **The word "interval" and its squared form.** Default: show `time² − distance²` and call it "the interval squared", and call its square root "the interval" once the learner has seen the number, so no square roots are needed to see the invariance. Alternative: show the square root directly (`√(time² − distance²)`), which for ticks is just "1 second" and is easier to read but hides the minus sign. Owner to choose.
4. **Number of observers.** Default: three (lab, the clock's own frame, one passing observer), so the learner sees the interval is the same for a third, unrelated observer too. Alternative: two (lab and clock only), which is simpler but lets the learner think it is a special feature of the clock's own frame.
5. **Control presets.** Default: five clock speeds (0, 0.3, 0.6, 0.9, 0.99 of `c`) and five passing speeds (−0.8, −0.5, 0, 0.5, 0.8 of `c`). Alternative: free sliders.
6. **A single choice versus a two-part prediction.** Default: one three-way choice, as drafted. Earlier experiments sometimes also asked for a number; a number would need a unit convention (seconds squared) that is not natural for a first-time learner.
7. **Minus-sign analogy.** Default: use the stick-on-a-table analogy and say plainly where it fails (the minus sign). Alternative: leave the analogy out and show only the numbers. The owner may prefer fewer words.
8. **Distance in light-seconds.** Default: continue the app's convention (`c = 1`), and explain it in the introduction. Alternative: convert the distance to a "time-equivalent" ("how long light would take to cover it"), a plainer way to say the same thing; might be a better first explanation for a learner new to light-seconds.
9. **The roadmap.** Default: approve the seven-experiment sketch as a direction, not a commitment. Alternative: approve this experiment alone and decide the rest after it is built.
10. **What would be left for a primary-source check.** The interval and its invariance are standard special relativity, already tested in Experiment 11. If real-world claims are added to the tutor, they should be checked before approval. None are drafted here.

---

## Success Criteria

1. The physics model returns the lab's, the clock frame's and the passing observer's readings, and the interval squared is 1 for all three at every tested speed, to a stated tolerance.
2. The learner predicts before running; START requires a prediction.
3. The display makes it clear that time and distance differ between observers while the interval does not.
4. Results are shown neutrally, then explained by the tutor after the learner responds.
5. The learner can say that observers disagree on time and distance but agree on the interval, and that for a clock's two ticks the interval is the clock's own time.
6. The experiment does not claim to explain why the interval is invariant, or why it has a minus sign.
7. Nothing in it contradicts Experiments 1 to 11.

---

## Implementation Notes

- **Step 1, physics model and tests (2026-10-13):** `src/physics/spacetimeInterval.ts` (`intervalSquared`, `runIntervalExperiment`) and `src/physics/spacetimeInterval.test.ts` (10 tests covering the nine in "Required Physics Tests"; the experiment 3 agreement test also cross-checks `runMovingClockExperiment`). The module computes no relativistic quantity itself: the lab's numbers come from `timeDilationFactorFor` and the other two observers' from `lorentzTransform`. Full Vitest run: 695 passed. Not started: interface, prediction, results, tutor.
- **Step 2, basic interface (2026-10-13):** `src/components/SpacetimeIntervalExperiment.tsx`, wired into `src/App.tsx` as the first chapter of the new group (heading added to `groupOrder`; its `learned` and `next` strings are empty placeholders, never shown until the tutor exists). It has the introduction (draft wording, awaiting the owner's approval, §28.1), the two sets of speed presets (Decision 5), and a labeled setup diagram with its "How to read this diagram" caption, drawn from `runIntervalExperiment`. The diagram uses the dark canvas (`#0b1020`, light text) of the newer experiments, after the owner pointed out the first version used the lighter style of Experiments 3 and 11. Checked in headless Chrome at 1100 and 390 pixels; two label overlaps found and fixed. Differences from this specification, for the owner to approve: (1) the introduction leaves out the worked 0.6c example and the stick-on-a-table anchor, which the "Introductory text" section asked for, because both show that the interval is the same for everyone and §12 says not to explain before the learner has observed; both are kept for the tutor. (2) The diagram shows only the setup, not the three observers' time, distance and interval side by side, which would reveal the answer before the prediction; that contrast is added with the run and results (Steps 5 to 7), and the diagram is not "done" under `CLAUDE.md` §14 until then. Not built: the prediction, the run, the results, the tutor.
- **Step 3, prediction (2026-10-13):** added to `src/components/SpacetimeIntervalExperiment.tsx`, below the setup diagram and its caption. It is the question and three answers of "Prediction Activity", not scored, changeable, with a "Your prediction: ..." line; the answer is kept in state for the results and tutor. Two differences from this specification, the first approved by the owner on 2026-10-13: (1) a short explanation of "time² − distance²" (a recipe and a worked example with the numbers 3 and 2, not the experiment's own) sits above the question, because the question uses the expression before the learner has seen it defined; its wording is now in "Prediction Activity", and the owner chose the longer four-sentence version. (2) There is no START button yet, so the gate "START stays disabled until a speed and an answer are chosen" is not built; it arrives with the run (Step 5), because a button that does nothing would mislead. Not checked in a browser. Wording still awaits the owner's line-by-line approval (§28.1). Not built: the run, the results, the tutor.
- **Step 4, run gate and run state (2026-10-13):** the START gate from "Prediction Activity" is built in `src/components/SpacetimeIntervalExperiment.tsx` as a "Run" button (the label used by the other experiments), disabled until a prediction is chosen (the speeds always have a value, so the prediction is the only gate). Clicking it sets the run state; the physics result comes from `runIntervalExperiment` through `useMemo`. Changing either speed or the prediction returns to the idle state, as in the other experiments, so a result is never shown for different settings. The only thing shown after a run is a neutral line naming the two speeds, a placeholder for the playback (Step 5) and results (Step 6); the result's numbers are not shown. No new physics, so no new tests (full Vitest run: 695 passed). Not checked in a browser. Not built: the playback, the results, the tutor.
- **Step 5, playback (2026-10-13):** `src/components/SpacetimeIntervalExperiment.tsx` now plays the run. Pressing Run (disabled while running) moves a green square, the moving clock, along the lab's ruler from tick 0 to tick 1 over 6 seconds of real time while a line under the diagram shows the clock's own face counting from 0 to 1 second. The tick 1 square, its label and its distance are hidden until the clock arrives, so the "two events are marked" in turn; while idle, the setup diagram shows both as before. The duration only sets presentation speed; the end position comes from `runIntervalExperiment` (§11). At 0c the clock stays at tick 0 while its face counts. The playback ends in a "complete" state and calls the new optional `onComplete` prop, so `App` now puts a check mark on the chapter once a run reaches the end, as for the other experiments; the other changes are the "Run" caption sentence in "How to read this diagram" and a taller drawing (290 units, to fit the readout line). The "Run with ..." placeholder line of Step 4 is removed. Differences from this specification, for the owner to approve: (1) the playback does not yet show "each observer's numbers appear in turn"; that, the three-bar contrast and the table are Step 6, so the diagram is still not "done" under `CLAUDE.md` §14. (2) The passing observer stays still and drawn as in the setup; it is not animated moving at its speed. No new physics, so no new tests (full Vitest run: 695 passed). NOT viewed in a browser: the Chrome extension was not connected, so the animation, the label positions and the narrow-window layout are unchecked. Not built: the results, the tutor.
- **Layout change after Step 5 (2026-10-13, owner's request):** the prediction and the Run button now sit above the diagram (controls, then prediction, then Run, then diagram and its caption), instead of below it. Not viewed in a browser by Claude; the owner can check it at the local address.
- **Introduction, "The question" and "What happens" (2026-10-13, owner's request and approval):** both paragraphs in `src/components/SpacetimeIntervalExperiment.tsx` were rewritten in more detail and the approved wording is recorded under "Introductory text". "The question" now opens with a train-and-ball example of observers disagreeing about distance, and asks whether any combination of the two numbers is agreed on, without saying it is. "What happens" now says what each of the three observers reports and that the learner predicts how a combination compares. Not viewed in a browser by Claude.
- **Setup diagram caption (2026-10-13, owner's request and approval):** the "How to read this diagram" caption in `src/components/SpacetimeIntervalExperiment.tsx` was rewritten as an opening line, one bullet per shape (ruler, blue, orange, green, purple), and a "What to look for" paragraph; the approved wording is recorded under "Display". The caption's `<p>` became a `<div>` with a list. It says plainly that the passing observer is not animated. Not viewed in a browser by Claude.
- **Step 6, results (2026-10-13):** `src/components/SpacetimeIntervalExperiment.tsx` shows a "Results" section below the diagram when the playback has ended. It has (1) a line naming the two speeds and the learner's prediction (a record only; it does not say whether it was right, §12); (2) a table of the three observers (the lab, the moving clock itself, the passing observer) with the time between the ticks, the distance between them and `time² − distance²`, all from `runIntervalExperiment`, to two decimals; (3) a dark-canvas drawing with one row per observer: a blue time bar and a pink distance bar on one shared scale, with a green block for `time² − distance²` drawn at the same fixed length for every observer, so the contrast the specification asks for (Display item 2) is visible; and (4) a "How to read this drawing" caption with one bullet per bar and a "What to look for" paragraph. Distances are shown without a sign. The tutor's explanation is not given. Differences from this specification, for the owner to approve: (1) all three rows appear together when the playback ends; the "Run" section says each observer's numbers "appear in turn". (2) The "Results Display" line "the interval, as the clock's own elapsed time (1 second)" is not shown as its own line, because the clock's own frame row already gives that 1.00 and a separate line would point at the explanation before the tutor (§12). (3) The three "bars side by side" are three rows, not three columns. (4) The green block is a fixed length, so its length is not a scale for the number; the caption says to compare the numbers. All Step 6 wording (the heading, the column names, the caption) is draft and awaits the owner's approval (§28.1). No new physics, so no new tests (full Vitest run: 695 passed). NOT viewed in a browser (the Chrome extension was not connected), so the layout and the bar drawing are unchecked. Not built: the tutor.
- **Results drawing caption (2026-10-13, owner's request and approval):** the "How to read this drawing" caption under the results drawing in `src/components/SpacetimeIntervalExperiment.tsx` was elaborated: it now explains the labels and units ("s", "ls"), what a missing pink bar means, the shared scale and why one long bar can make others look short, how the green number is worked out (with a 3 and 2 example), and why the green block is a fixed length. The approved wording is under "Run". Not viewed in a browser by Claude.
- **Step 7, AI tutor (2026-10-13):** `src/components/SpacetimeIntervalTutor.tsx`, shown below the experiment card once the results are, and started again after each run (keyed by the run count). It follows "AI Tutor Behavior": (1) observe, the specification's question about the lab's time and distance; (2) compare with the prediction, neutral, giving the learner's choice and the three numbers from the table, with no right or wrong verdict; (3) the conceptual question from the specification; (4) the explanation, in five numbered points: the numbers for the three observers, named "interval squared" and "interval" only now (Decision 3); the stick on a table as the daily-life example, with a worked 3-4-5 calculation (§15); where the analogy stops (the minus sign, not explained); for a clock, the interval is its own elapsed time, tied to Experiment 1 of the first chapter; and what was and was not shown (§5, "Limits"). Every number in the explanation comes from `runIntervalExperiment`. `onTutorComplete` is wired through the experiment so `App` records the chapter as explained. All tutor wording is draft and awaits the owner's approval (§28.1). One change outside this experiment, in `src/App.tsx`: the chapter summary card and the hint line above it are hidden while a chapter's "learned" text is empty, because this experiment's summary wording (its `learned` and `next` strings) is not written yet; without the guard an empty "What you learned" card would appear once the tutor finished. The summary wording is a later step for the owner to approve. Differences from this specification, for the owner to approve: (1) the stick example gives numbers (a 5 cm stick, 3 and 4 cm parts) that the specification did not. (2) Point 1 says what the interval and the interval squared are called, which the specification left to the tutor. No new physics, so no new tests (full Vitest run: 695 passed). NOT viewed in a browser (the Chrome extension was not connected). Not built: the chapter summary wording, the complete-flow test, the final review.
- **Wording approval (2026-10-13):** after Step 7 the owner said "wording approved". Claude took this to cover the learner-facing wording drafted for Steps 2 to 7 (introduction, prediction, results text, tutor), but the owner should confirm that reading. The differences from this specification listed in the notes above (Steps 2, 5, 6 and 7) were not separately approved.
- **Complete-flow test and final review (2026-10-13):** run by a scripted headless Chrome against the dev server, not by hand and not by the Chrome extension (which was not connected); the script is not in the repository. Flows run: (A) 0.6c, passing observer +0.5c, prediction "the same": Run is disabled until a prediction is chosen; during the run the clock readout counts up, tick 1 is hidden until arrival, the button reads "Running...", and no results show; after the run the table reads lab 1.25 s / 0.75 ls / 1.00, clock 1.00 / 0.00 / 1.00, passing 1.01 / 0.14 / 1.00; the chapter is marked complete; the tutor's three questions appear in order, the compare step shows the choice and the three numbers, the explanation appears after the third answer, and the chapter is then saved as explained. Changing a speed afterwards returns to idle and removes the results and the tutor. (B) 0c and 0c: all three rows read 1.00 / 0.00 / 1.00. (C) 0.99c and −0.8c: lab 7.09 / 7.02, passing 21.17 / 21.15, all 1.00; the bars stay readable. At a 390-pixel width there was no sideways scrolling, and the setup and results drawings were inspected for case C. The browser console showed no errors or warnings. Full Vitest run: 695 passed. Against the Success Criteria: 1 to 4 and 6 met as built; 5 and 7 are about what the learner understands and consistency with Experiments 1 to 11 and were not tested with a learner. Findings for the owner: (1) the prediction question says the lab sees the ticks "farther apart in time and in space", and the tutor's conceptual question and explanation point 1 say the time and distance "changed" for the lab, but at a clock speed of 0c (a preset) the lab's time and distance equal the clock's own (1.00 s, 0.00 ls), so those sentences are untrue for that preset; the wording needs a decision (for example, remove the 0c clock preset, or word the sentences so they hold at 0c). (2) The summary strings `learned` and `next` for this chapter in `src/App.tsx` are still empty, so no "What you learned" card shows after the tutor; they are for the owner to approve. (3) `CLAUDE.md` section 27 and `docs/STATUS.md` do not yet mention the Spacetime Geometry group. (4) Not checked: other browsers, keyboard use and screen readers, the other presets one by one, a real learner.
- **Finding 1 of the final review resolved (2026-10-13, owner's instruction to handle it as required):** the 0c clock preset is kept (the specification's "Expected Observations" relies on it) and the sentences that did not hold at 0c were reworded so that they do. The prediction question now begins "If the clock is moving, the lab sees its two ticks farther apart in time and in space than the clock's own face shows." The tutor's conceptual question now reads "The time and the distance can differ from one observer to the next. Why might one combination of them stay the same?", its explanation point 1 now says the time and distance "can change from observer to observer", and point 2 says "they can change". The specification's "Prediction Activity" and "AI Tutor Behavior" sections were updated to match. Not re-run in a browser; the type check and Vitest were re-run. The owner has not yet seen this exact wording.
- **Chapter summary (2026-10-13, owner's approval):** the `learned` and `next` strings for this chapter in `src/App.tsx` now hold the approved wording, so the "What you learned / What's next" card shows once the learner reaches the tutor's explanation. "What you learned" restates the experiment and the tutor's points 1 to 4 (three observers, the interval squared and the interval, the stick on a table, the minus sign left unexplained). "What's next" is version A: it says the result was seen for one pair of events, and that later we ask whether the same number can be found for other pairs of events and how what an observer sees differs from what they measure. It points to the group's approved direction (Decision 9), not to a specified experiment. The guard added to `App.tsx` in Step 7, which hides the summary card while a chapter's `learned` text is empty, is left in as a harmless safeguard; it no longer hides anything for this chapter. Item 2 of the final review's findings is therefore closed. Not viewed in a browser after this change; the type check and Vitest were re-run.

**Approved wording for the chapter summary (owner, 2026-10-13):**

> **What you learned.** Two observers who move differently can measure different times and different distances between the same two events. But there is one number they agree on. Square the time, square the distance, and subtract. For two ticks of one clock, the answer came out the same for the lab, for the clock itself and for the passing observer, however fast each was moving. It is called the interval squared, and its square root, the interval, is the time the clock's own face shows between the two ticks. It is a little like a stick on a table. As you turn the stick, its east-west and north-south parts change, but its length does not. The comparison is not exact, though. A stick's length comes from adding the squares of its parts, while the interval comes from subtracting them, and this experiment did not explain why.
>
> **What's next.** You saw this for one pair of events: two ticks of one clock, measured by three observers. Next, we ask whether the same number can be found for other pairs of events, and how what an observer actually sees, because of the light that reaches them, differs from what they measure.
- **Differences from this specification approved (2026-10-13, owner's instruction "approve the differences from the spec"):** (1) the introduction leaves out the worked `v = 0.6c` example and the stick anchor, which are in the tutor (Step 2). (2) The setup diagram shows only the setup before the run, and the three observers' contrast appears in the results (Step 2). (3) The button is labeled "Run", not "START" (Step 4). (4) The three observers' numbers appear together when the playback ends, not one at a time (Step 6). (5) The passing observer is drawn still, not moving at its speed (Step 5). (6) The results omit the separate "interval = 1 second" line (Step 6). (7) The time, distance and `time² − distance²` bars are three rows, not three columns, and the `time² − distance²` block is a fixed length (Step 6). (8) The tutor's stick example uses the numbers 5, 3 and 4 and the tutor names "interval squared" and "interval" (Step 7). (9) The explanation of `time² − distance²` above the prediction (Step 3). The "Prediction Activity", "Introductory text", "Run" and "Results Display" sections above were edited to say so. This closes the open item about these differences in the final review.

## Audit Update (2026-11-19)

Built to `docs/audit/spacetime-geometry/01-draft-wording.md` ("all defaults" to the seven questions of `01-gap-report.md`, answered by the owner on 2026-11-19). **This Audit Update supersedes the interface described in "Learner Controls", "Prediction Activity", "Display", "Run", "Results Display", "AI Tutor Behavior" and "Implementation Notes" above.** The approved physics (`intervalSquared`, `runIntervalExperiment`) does not change; new functions were added after it. The owner approved the introduction wording on 2026-11-19 after three expansions at their request (below). The wording of the rest of the page (leads, captions, check-up, tutor) is recorded in the draft file; **the owner then said "wording approved" (2026-11-19, after the browser check), a blanket approval in chat of the built page's wording, not a line-by-line reading.**

**What changed.**
- **Layout.** Above Part 1, with no Part heading: the introduction, a "Want to know more?" list (the Minkowski lecture of 1908 in Saha's translation, Crowell's textbook section 8.2 and NIST's "The Meter") and a collapsed "Words and formulas" box. Then Part 1 (amber), Part 2 (pink), Part 3 (teal) and Part 4 (blue). **"Start over"** replaces the old behaviour of wiping the run when a speed or the prediction changed; the guess is locked once Run is pressed.
- **Part 1** is fixed on a 0.6c clock and a +0.5c passing observer; both speed controls moved to Part 2. The prediction question no longer leaks the answer. The results picture has a side scale from 0 to 2 (`INTERVAL_SCALE_END`) with the real values and a white YOUR GUESS marker (at 1.5, 1.0 or 0.5 times the clock's own value; only a marker).
- **Introduction, expanded at the owner's request on 2026-11-19 (all three approved the same day).** (1) "What happens" now explains "0.6c", states the recipe (square the time, square the distance, subtract the second from the first), gives a neutral worked example (5 s and 3 light-seconds give 25 − 9 = 16, chosen so as not to reveal the lab's answer) and names the three answer choices. (2) "Space and time as one thing" is now three paragraphs: where and when, Minkowski's 1908 quotation read in plain words (the shadow comparison, spacetime), and what this experiment asks. (3) A "Why this recipe?" note in the prediction block gives three reasons: the same units, squaring (removes the direction), and subtracting (distances in a walk would have their squares added; time and distance are different kinds of thing, so the experiment tries subtracting; physicists have used it since Minkowski's time; the experiment does not prove here it is the right one). **The reason for the minus sign is deliberately withheld for the tutor (§12).**
- **Part 3:** the table without "Your prediction was ...", a "your guess" tag, a check-up (expected 1.00, found, "the same"), "What this table tells us" and a "Where this comes from" line. No table follows the speeds in Part 2 (the speeds only move the same number).
- **Part 4:** the tutor's compare step names the white mark; its explanation marks the guess first (no score) and has a new point 6, "Space and time as one thing".

**Physics module (new functions only).** `IntervalGuess`, `INTERVAL_SCALE_END`, `CLOCK_TICK_SECONDS`, `guessMarkerOnScale`, `intervalFractionOnScale`, `checkUpRows`. The physics file has 17 tests and the page 11 render tests (`SpacetimeIntervalExperiment.test.tsx`). **No deliberate-break checks were recorded for the new functions.**

**Open.**
- **Checked 2026-11-19 (agent, Chrome, dev server, normal width about 1,300 by 595):** the introduction (all three expansions), one Part 1 run with the guess "The same in both" (the results picture shows 1.25 s and 0.75 ls, 1.00 s and 0 ls, and 1.01 s and 0.14 ls, three green blocks reading 1.00, the side scale and the white YOUR GUESS box on the lab's dot), the check-up (1.00 expected, 1.00 found, "the same", three rows), Parts 2 to 4 appearing as soon as the first Run finished, one Part 2 run (0.99c clock, -0.5c observer: the pink "your speeds" frame and the drawing) and the tutor's first question; no console errors or warnings (the console tracker started partway through, so page-load messages were not captured). **One bug found and fixed (`4add4a5`):** JSX dropped the space after `<em>where</em>` in "Space and time as one thing", so the page read "wheresomething". **Not viewed:** the other two guesses, the other Part 2 speeds, the tutor past its first question and its marking of the guess, Start over, the words box opened, the links opened, narrow widths, dark mode, other browsers, a screen reader and a real learner. The "What you learned" card showed from the start only because the browser's saved progress already marked the chapter as explained. A Part 2 caption line ("the green number for each of them is what it is") reads awkwardly; it is left for the owner. The type check and the two test files pass; the full suite and `npm run build` were not run.
- **Wording approved by the owner on 2026-11-19 ("wording approved", a blanket approval in chat).** The awkward Part 2 caption line noted above was not changed and is covered by that approval unless the owner says otherwise.
- **Sources.** "Used since Minkowski's time", and the Minkowski details (the 1908 date, Einstein's first paper three years earlier, Einstein's former teacher, the word "spacetime") are from general knowledge; no source was fetched. The quotation was fetched through a helper (2026-11-19) and should be re-checked on the page. The three links were read through a helper, not by the agent. No plain official page for the spacetime interval was found (§29 rule 3(c)); the Oregon State candidate is not linked (short, student level, opposite sign).
- The chapter summary in `src/App.tsx` was not changed in this update.

### Added detail (2026-12-01)
Added detail to the Gravity 7 standard, as for Black Holes 1 to 11. "All defaults" to the ten decisions of `docs/audit/spacetime-geometry/01-enrichment-gap-report.md`, then "get the portrait. all defaults for others" to the six decisions of `01-enrichment-draft-wording.md`; after the portrait was obtained and viewed the owner said "i dont think we need the minkowski photo", so **no image was added**; then "all defaults" to the build report. No change to the approved physics: the existing exports and values are as before.

1. **Tutor points 7 and 8** after "6. Space and time as one thing". **7, how sure are we that this is how nature works:** the interval is the same for everyone because light travels at the same speed for every observer; two real tests of that fact, NASA's Fermi 2009 (the short burst GRB 090510 in a galaxy about 7.3 billion light-years away; two photons whose energies differed by a million times arrived about nine-tenths of a second apart; "to one part in 100 million billion … the same speed"; our own arithmetic, 0.9 seconds out of 7.3 billion years is about 4 parts in a billion billion) and LIGO's 2017 neutron-star merger (gamma rays 1.7 seconds after the gravitational waves; the speeds differ by at most a few parts in a thousand trillion); a two-runners comparison; and the plain statements that neither test found a difference, that the tests are about the speed of light and did not measure the interval itself, that the page's own numbers are calculations, and that the tests cannot rule out a difference smaller than they could measure. **8, where next:** a pointer to Spacetime Geometry 2 (what it means when the number is zero or negative, and whether anything could travel from one event to the other), without its answer.
2. **A "Going further" list** after the explanation (hidden until then and by Start over): NASA's Imagine the Universe page on the Fermi test (28 October 2009), LIGO's public summary of GW170817 and GRB 170817A, and MacTutor's biography of Minkowski, each marked as read, with a line saying no plain page from NASA, ESA, CERN or an observatory was found on the spacetime interval itself.
3. **One clause in the "Want to know more?" paragraph:** "This page has no real experimental result of its own… After your run, the tutor's last points name two real tests of the idea behind it, and a short list of pages about them appears after the explanation." The "Checked on 19 November 2026" date is unchanged (it refers to the original three links).
4. **Physics module (new exports only, tested):** `FERMI_GRB_090510`, `LIGO_GW170817` and `gapOverTravelTime(gapSeconds, distanceLightYears)` (about 3.9 × 10⁻¹⁸ for Fermi, inside NASA's 1 × 10⁻¹⁷; about 5.4 × 10⁻¹⁶ for LIGO, inside its published range). The physics file now has 22 tests (17 before) and the new render tests are in `SpacetimeIntervalAddedDetail.test.tsx` (7).
5. **Left unchanged under the defaults:** the Minkowski paragraph (including "He had been Einstein's mathematics teacher"), the awkward Part 2 caption line ("the green number for each of them is what it is"), tutor points 1 to 6 and the chapter summary. **A finding of the gap report closed:** the page's Minkowski quotation ("Henceforth, the old conception of space for itself, and time for itself shall reduce to a mere shadow, and some sort of union of the two will be found consistent with facts.") is exactly the sentence on Saha's own Wikisource page (read directly on 2026-12-01), which also gives the lecture as delivered "at Cologne — (21st September, 1908)" and the work as public domain (published before 1931); the *revised* Wikisource edition and other translations word it differently, and the page says it is Saha's.
6. **The portrait.** The Smithsonian Libraries and Archives "Portrait of Hermann Minkowski" (image SIL-SIL14-m004-04, "No Copyright - United States"; its FAQ says images may be downloaded and used under the Smithsonian's terms) was fetched in the browser (the image server rejected scripted requests, which were not worked around), viewed and cropped, then **not used** at the owner's decision; the project copy was deleted. A copy of the original file remains in the owner's Downloads folder.
7. **Tests.** Deliberate breaks on the new physics (each published figure, the division, the year, a range check, NASA's fraction) and on the new interface (the new component removed, "did not measure" changed to "measured", the pointer's experiment number, a typed-in figure, a changed rounding, "Neither test found a difference" reversed, a link address, a link's "The page was read.", the links clause) were all caught, except the explanation-gating, which a static render cannot reach and which was checked in Chrome (absent before the explanation, present after, hidden again by Start over). The type check is clean, the build passes and the full suite passed (5,151 tests in 162 files).
8. **Source status (1 December 2026).** Saha's Wikisource page: read directly. NASA's Imagine the Universe page (page updated 30 April 2015), LIGO's summary (no visible date, "© LIGO 2024"; the old address redirects), MacTutor (last update August 2015) and NIST's "The Meter" (updated 28 May 2026; the metre defined in 1983 via 1/299,792,458 of a second, c locked at 299,792,458 m/s): read in full through helper fetch tools, so quotations are as relayed.
9. **Open (§29 rule 3(c), searched 1 December 2026).**
   - **No plain official page** on the spacetime interval itself (NASA's home page search was not run; a CERN Standard Model page had nothing on relativity tests).
   - **"Mathematics teacher"** is not in MacTutor in those words (it says Einstein "was a student in several of the courses he gave"); "the first to see that Einstein's results could be described as a single space and time" has no source. Recorded, not changed.
   - **Not re-read:** Crowell's textbook page (the 13² − 11² = 48 and 8² − 4² = 48 example, read through a helper on 2026-11-19). The LIGO page has no visible publication date. NASA's page says the burst was on "May 10, 2009" while other sources say May 9 (UTC); not resolved, and the page does not state a date for it.
   - **The awkward Part 2 caption line** is left, covered by the blanket approval of 2026-11-19.
   - **Checked in Chrome at about 1,300 by 594 pixels:** the new links paragraph, a Part 1 run with the guess "The same in both", the tutor through its three questions to the explanation (points 7 and 8 after point 6), "Going further" with three new-tab links read from the page, no console errors, no sideways scroll, no NaN, and Start over clearing the tutor and the list. **Not checked:** a phone width, dark mode, the other two guesses, Part 2, the tutor's marking of the guess, the words box opened, the new links opened, other browsers, a real learner. The owner has not reviewed the whole audit; its sign-off is not recorded.

### Audit Update: opening hook and field guide (2026-12-19)
Step 10 of the clean-up plan, the first of the group's ten experiments. Built on the owner's standing "approve all defaults" (2026-12-15), then approved by the owner after review (2026-12-19, "approved. update specs and commit"). Wording and source table: `docs/audit/spacetime-geometry/01-fieldguide-draft-wording.md`. Commit `01d8dcf`. No change to the approved physics: existing exports and values are as before.

1. **Opening hook**, a callout above "The question": ESO's release eso1733 says gravitational waves were detected on 17 August 2017 and "about two seconds later" two space observatories saw a gamma-ray burst from the same area, from a source "about 130 million light-years from Earth". It says the signals "reached Earth about two seconds apart", not that they set out together (ESO does not say so). It says nothing about what stays the same, the interval or any reason (§12); a render test checks this.
2. **"The interval field guide"**, seven sections after the tutor's explanation and the "Going further" list: (1) myth, fact or mystery (seven rows); (2) our own picture "Every observer's two readings sit on one curve" (time against distance between the clock's two ticks, the curve time² − distance² = 1, dots for the lab, the clock itself and a trial observer), with clock-speed buttons (0.3c, 0.6c, 0.9c), an observer-speed slider (−0.9c to +0.9c), a table of five observers with a "Moon distances" column, a full caption, a worked moment and three-part look-fors; (3) ESO's artist's impression of the merger (eso1733a, credit ESO/L. Calçada/M. Kornmesser, CC BY 4.0, ESO's 1,280-pixel size); (4) a five-row timeline (21 Sep 1908 to 16 Oct 2017); (5) how sure; (6) where the sources differ (1.7 s against "about two seconds"; over 100 against about 130 million light-years; NASA's 10⁻¹⁷ against our arithmetic; the Moon's range; translations); (7) four new links. It does not explain the minus sign, light cones or the zero-or-negative question (Spacetime Geometry 2 onward).
3. **Physics module (new exports only, tested):** `LIGHT_SECOND_KM`, `MOON_DISTANCE_KM`, `ESO_GW170817`, `lightSecondsToKm`, `moonDistancesForLightSeconds`, `intervalCurveTime`, `readingsForObservers`, `GUIDE_OBSERVER_SPEEDS`, `GUIDE_CLOCK_SPEEDS`, `GUIDE_SLIDER`, `intervalSpread`. Six new tests (28 in the file); eight new render tests (`SpacetimeIntervalFieldGuide.test.tsx`).
4. **Sources (read 2026-12-19, raw text through helpers):** ESO eso1733, its image page and copyright page; NASA's Moon Fact Sheet (updated 11 Jan 2024); NIST's "The Meter" (updated 28 May 2026); Einstein Online, "Time dilation on the road" and its glossary entry for spacetime. Earlier (1 Dec 2026): NASA's Fermi page, LIGO's summary, Wikisource's Minkowski lecture.
5. **Open.** No plain official page on the spacetime interval itself (Einstein Online's pages do not describe it; NASA Science's and CERN's search not tried). The original papers on GRB 090510 and GW170817 were not read. ESO's "about two seconds" and LIGO's 1.7 s are both shown. The "mathematics teacher" sentence is still unchanged (see the added detail above). Not checked: sections 1 and 4 to 7 by eye, narrow widths, dark mode, other browsers, whether the four new links open, the 0.9c button, a deliberate-break pass on the new render tests. Checked in Chrome on 2026-12-19: the hook, the picture with the slider, the table and the ESO image; no page errors.

