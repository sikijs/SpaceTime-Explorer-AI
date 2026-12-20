# Experiment 4: The Light Clock

**Status: APPROVED by the project owner. The defaults proposed under "Decisions Needing Human Review" stand unless changed.**

**Audit update, 2026-11-08 (recorded here 2026-11-11).** The page was rebuilt to the newer rules. The section "Audit Update (2026-11-08)" at the end records what it now does, and **it wins** where the text below differs. In particular it supersedes: the Learner Controls (the speed is chosen in Part 2, Part 1 is fixed at 0.5c), the Display and the single-page layout (now four Parts), the results as a plain list, the guess shown as text only, the tutor sections and Decision 6 (layout). The physics is unchanged. The approved wording is in `docs/audit/relativity-of-time-and-motion/04-draft-wording.md`.

## Overview

Experiment 3 showed that a moving clock measures less elapsed time than the lab observer: the moving clock reads `lab time × √(1 − v²/c²)`. It did not explain *why*.

Experiment 4 explains why, using the simplest clock that makes the reason visible: a **light clock**. A light clock ticks each time a pulse of light travels from one mirror to another and back. When the light clock is moving, the lab observer sees the light travel a longer, diagonal path. If light travels at the same speed `c` in the lab, the longer path must take longer. That extra lab time per tick is time dilation.

This follows the progression already planned in `01-clock.md` §18 (Experiment 4: "The Light Clock — explore why the speed of light leads to time dilation").

---

## Learning Objective

After this experiment, the learner should understand:

1. A light clock measures time by counting round trips of a light pulse between two mirrors.
2. When the light clock moves sideways, the lab observer sees the pulse travel a longer, diagonal path per tick.
3. Light travels at the same speed `c` for both clocks, so the longer path takes more lab time.
4. Therefore the moving clock's ticks are further apart in lab time, which is the time dilation seen in Experiment 3.
5. The size of the effect depends on the speed, and the geometry (a right triangle) gives the same factor as Experiment 3.

---

## Physical Situation

### Two identical light clocks

- **Rest clock**: at rest in the lab.
- **Moving clock**: identical in construction, moving at constant speed `v` through the lab, perpendicular to the line joining its mirrors.

Each clock has two mirrors separated by a distance `L`. A light pulse starts at the bottom mirror, travels to the top mirror, and returns. One round trip is one **tick**.

### Simplifying assumptions (all must be stated to the learner)

- Flat spacetime: no gravity, no acceleration, constant velocity only.
- Mirrors are perpendicular to the direction of motion (the "transverse" light clock). The parallel orientation is not covered.
- **Light travels at the same speed `c` in the lab frame for both clocks.** This is presented as an established physical fact (Einstein's postulate), not derived here. It is the key assumption of the experiment.
- Both clocks start together at one lab event: same place, pulses emitted at the same moment.
- The lab has synchronized clocks at rest (as established in Experiment 2), so lab time can be assigned to events at different places. The lab is a reference frame: its clocks and observers are all at rest relative to one another.
- The moving clock is not at rest relative to the lab clocks, so it is not part of the lab's reference frame. It has a reference frame of its own, in which it is at rest, and that frame moves relative to the lab. Two reference frames are involved: the lab's and the moving clock's.
- The moving clock's light source and both of its mirrors are part of the moving clock. Seen from the lab, they always move together, sideways, at the same speed. None of them moves before or after the others.

### Not introduced

Length contraction, relativity of simultaneity, the parallel light clock, gravity, acceleration, formal terms such as "Lorentz factor" or "γ".

---

## Physics Model

### Units

Distances in light-seconds, times in seconds, `c = 1`. Velocity is a fraction of `c`, as in Experiment 3.

Mirror separation `L = 0.5` light-second, so that one round trip at rest takes exactly 1 second. This is an idealised, deliberately large clock chosen so the numbers are easy to read.

### Rest clock

```
path per tick         = 2L                    = 1 light-second
tick duration (lab)   = path / c              = 1 second
```

### Moving clock, as seen in the lab

During one tick (lab duration `Δt`) the clock moves sideways by `v·Δt`. The pulse goes up half of the tick and down the other half, so each leg has horizontal displacement `v·Δt/2` and vertical displacement `L`:

```
path per tick = 2 · √( L² + (v·Δt/2)² )
```

Light travels at `c` in the lab, so `path = c · Δt`. Solving:

```
Δt = 2L / (c · √(1 − v²/c²))  =  (rest tick duration) / √(1 − v²/c²)
```

So the lab-frame duration of one moving-clock tick is longer than one rest tick by the factor `1 / √(1 − v²/c²)`. Equivalently, the ratio `rest tick / moving tick = √(1 − v²/c²)` is exactly the time dilation factor from Experiment 3.

### Values at the preset speeds (rest tick = 1 s)

| Speed | Moving-clock tick, lab time | Light path per tick | Sideways distance per tick |
|-------|-----------------------------|---------------------|-----------------------------|
| 0.1c  | 1.005 s                     | 1.005 ls            | 0.101 ls                    |
| 0.3c  | 1.048 s                     | 1.048 ls            | 0.314 ls                    |
| 0.5c  | 1.155 s                     | 1.155 ls            | 0.577 ls                    |
| 0.8c  | 1.667 s                     | 1.667 ls            | 1.333 ls                    |

### Result structure (proposed)

```typescript
interface LightClockExperimentResult {
  velocity: number                  // fraction of c
  mirrorSeparation: number          // L, light-seconds
  restTickDuration: number          // seconds (lab time)
  movingTickDuration: number        // seconds (lab time)
  restLightPath: number             // light-seconds
  movingLightPath: number           // light-seconds
  sidewaysDistancePerTick: number   // light-seconds
  lightSpeedRest: number            // restLightPath / restTickDuration
  lightSpeedMoving: number          // movingLightPath / movingTickDuration
  timeDilationFactor: number        // restTickDuration / movingTickDuration
}
```

---

## Learner Controls

- **Speed of the moving light clock**: presets 0.1c, 0.3c, 0.5c, 0.8c, or Other (0.01c to 0.99c), the same as Experiment 3. The interface must explain what `c` means, as in Experiment 3.
- No duration control: each run shows exactly one tick of each clock.
- Animation playback speed is a presentation choice only and must not change any result.

---

## Prediction Activity

Before running, the learner sees the scenario:

> Two identical light clocks. The rest clock ticks once every 1 second. The other clock moves sideways at [speed]. The lab observer watches the light pulse in each clock. How long, in lab seconds, will one tick of the moving clock take?

The learner enters a number of seconds. START is disabled until a prediction is entered, as in Experiments 1–3.

Many learners will predict 1 second (same as the rest clock). That is a valuable prediction because it sets up the observation.

---

## Experiment Behavior

### Display

Two panels side by side inside the experiment: **Rest clock** and **Moving clock (seen from the lab)**. Each shows two mirrors and a light pulse.

- Rest clock: the pulse travels straight up and down, and repeats every tick.
- Moving clock: the clock slides sideways while the pulse follows a diagonal path up and then down (a "V" shape when tracing the path).
- The path of each pulse is traced on screen so the learner can compare path lengths.
- A lab time readout is shown.
- Each clock has a digital readout in the same style as Experiment 3, showing that clock's own elapsed time: the rest clock's equals lab time, and the moving clock's equals lab time × the time dilation factor.

### Introductory text

Before the learner predicts, the interface explains, in plain words:

- How a light clock works, that one round trip is one **tick**, what a **light-second** is, and the mirror separation.
- The simplifying assumptions: no gravity and constant speed, sideways motion at right angles to the mirrors, both clocks starting together, and synchronized lab clocks (with **lab time** defined).

The constancy of the speed of light is deliberately *not* stated before the run, because the tutor's conceptual question depends on the learner reasoning about it. The tutor states it explicitly afterwards, as this specification requires.

### Run

Both pulses start at the same lab moment. The rest pulse keeps ticking (finishing its first round trip first). The moving pulse completes exactly one round trip, and when it returns the run ends. At that moment the rest clock reads the lab time and the moving clock reads exactly one rest tick (1 s).

### Playback

Playback is slowed for viewing. The physical result is determined by the model, not by the playback speed.

### Implementation notes (display and layout)

- **Title and term.** The experiment is displayed as "Experiment 4 — The Light Clock: Why Time Dilation Happens", with the sidebar title "Why time dilation happens". The introduction question names the effect from Experiment 3 ("This effect is called time dilation"), and the tutor's explanation calls the factor time dilation.

- **Placement:** the two clocks are placed directly under the START button, below the speed and prediction controls, so the run is on screen the moment it begins. When START is pressed, the page scrolls the clocks into view, so this also holds on small windows.
- **Moving-clock drawing:** both mirrors are drawn moving together with the clock. Dashed lines mark where the two mirrors were at the start, each labelled "start". The moving clock's caption reads: "Moving at [speed]c (seen from the lab). Both mirrors move together. Dashed lines show where they started." This clears up that the light's path begins at the starting position of the bottom mirror, not at a mirror that stayed still.
- **Animation guard:** progress through the run is kept between 0 and 1, because the frame timestamp of the browser can fall slightly before the recorded start time, which would otherwise give a negative lab time and stop the page.
- **Drawing titles (2026-11-09).** The title above each light-path drawing is split at its colon onto two lines ("Moving clock at 0.5c:" / "seen from the lab"), because the one-line title was wider than the narrow drawing and its first letter was cut off ("oving clock"). The accessible label keeps the full one-line title.

---

## Results Display

After the run, show:

- Rest clock: light path (1.000 ls), tick duration (1.000 s)
- Moving clock: light path, tick duration, sideways distance per tick
- Light speed for each clock (path ÷ duration), showing both equal `c`
- The learner's prediction versus the actual moving-tick duration
- Neutral presentation first: values only, no explanation, per the project's Predict → Experiment → Observe → Explain cycle

The explanation is given by the tutor after the learner has observed and responded, not in the results panel. It uses the right-triangle geometry and states the resulting time dilation factor for the chosen speed. The algebraic formula itself is not shown in this experiment, in keeping with introducing mathematics gradually.

---

## Expected Observations

1. The moving pulse follows a longer path than the rest pulse.
2. Both pulses move at the same speed, `c`.
3. The moving clock's tick takes more lab time than the rest clock's tick.
4. Faster clock: longer diagonal path and longer tick. The effect is tiny at 0.1c and large at 0.8c.

---

## Expected Learner Understanding

The learner should be able to say: "The moving clock's light has farther to go, light can't go faster, so each tick takes longer. That is why the moving clock runs slow."

---

## New Concepts Introduced

1. Light clock as a way to measure time.
2. Light path geometry in different frames (right triangle).
3. The constancy of the speed of light in the lab frame, as the cause of time dilation.
4. Connecting a formula to a picture: the Experiment 3 factor `√(1 − v²/c²)` comes from the triangle.

---

## Relationship to Previous Experiments

- **Experiment 1**: a clock measures time along its own history. A light clock is one concrete kind of clock.
- **Experiment 2**: synchronized clocks at rest agree. The lab's synchronized clocks are what allow lab time to be assigned to the moving clock's events.
- **Experiment 3**: gave the size of the effect. Experiment 4 gives the reason. The timing ratio here must equal the factor in Experiment 3 for the same speed.

## Relationship to Later Experiments

- **Experiment 5** ("Why Can't Light Go Faster?", per `01-clock.md` §18) builds on the role of the invariant speed of light introduced here.

---

## Required Physics Tests

1. At v = 0: moving tick equals rest tick (1 s) and paths are equal.
2. At 0.6c: moving tick = 1.25 s. At 0.8c: 5/3 s. At 0.5c: 1/√0.75 s.
3. Moving light path is longer than rest light path for any v > 0.
4. Light speed (path ÷ duration) equals `c` for both clocks at every tested speed.
5. The right-triangle relation holds: `(c·Δt/2)² = L² + (v·Δt/2)²`.
6. Consistency with Experiment 3: `restTick / movingTick` equals `runMovingClockExperiment(…, v).timeDilationFactor`.
7. Larger v gives a longer moving tick; the increase is non-linear in v.
8. Velocity outside 0 ≤ v < c is rejected.
9. Deterministic across repeated runs; independent of any UI or animation.

---

## AI Tutor Behavior

- **Before**: encourage a prediction. Ask what makes the learner think the tick will be the same or different.
- **During**: silent.
- **After**:
  1. Observation: "What did you notice about the two light paths?"
  2. Prediction comparison: learner's prediction versus actual.
  3. Conceptual question: "Both pulses travel at the same speed. One has farther to go. What does that mean for the time it takes?"
  4. Explanation: the diagonal path is the hypotenuse of a right triangle; because light's speed is the same, the longer path means a longer tick; this is the same factor as in Experiment 3.
- The tutor must state that constancy of light speed is the assumption on which this experiment rests, and must not present the result as derived without it.
- The tutor must not add physics beyond this specification.

### Implementation notes (tutor)

The explanation (step 4) is shown in this order, in plain words, so the learner sees the view they watched before the contrasting view:

1. **The clock itself:** the source and both mirrors are part of the same moving clock, so, seen from the lab, they always move together, side by side, at the same speed.
2. **The lab's reference frame** (the view the learner just watched): the whole moving clock slides sideways. One tick is followed in steps: the pulse leaves the source; crossing the gap takes time, during which the source and the top mirror both keep moving sideways; so when the pulse reaches the top mirror, that mirror has moved and is no longer above the spot where the pulse started; the pulse must travel on a slant to reach it, which is why its path is diagonal; the same happens on the way back down.
3. **The moving clock's own reference frame** (the view of someone riding along with the clock): the source and both mirrors are at rest next to that observer, so nothing slides sideways, and the pulse goes straight up and straight back down, like the rest clock.
4. **Summary:** one pulse, one clock, two views, and both are correct. The lab's diagonal path is the long side of a right triangle, longer than the rest clock's straight path.
5. The constancy-of-light-speed statement and the time dilation factor for the chosen speed follow, as specified above.
6. **What this means for a traveller:** a spaceship coasting at a steady speed close to the speed of light has, as measured in the lab, a slow clock, and so does everything else on board, including the traveller's own aging. The closer the speed is to c, the bigger the gap, so a traveller who ages one year on the ship could find that many years have gone by on the lab's clocks. This deliberately does not describe a return trip: turning around involves acceleration, which this experiment excludes. The step from a slow light clock to slow aging goes beyond the clock-only physics above, and was approved by the project owner.
7. **Daily-life example and simple math (added 2026-09-26, at the owner's request, per `CLAUDE.md` §15).** Before the "In the lab's reference frame..." paragraph, a short analogy ("A familiar version of this") compares the two views to tossing a ball straight up while riding a train: straight up and down to the rider, a diagonal path to a platform observer, both correct. After the "So: one pulse, one clock, two views..." paragraph, a "Working out the diagonal, with real numbers" paragraph walks through the actual arithmetic for the learner's chosen speed — the mirror separation, the sideways distance per half-tick, and the resulting diagonal and round-trip path lengths — using only concrete numbers, never algebraic notation, so it does not show "the algebraic formula itself" that this specification's Results Display section reserves against. `mirrorSeparation`, `sidewaysDistancePerTick`, and `movingLightPath` were added to `Experiment4Tutor`'s props (already present on `LightClockExperimentResult`) to support this.
8. **The formula and the worked numbers (added 2026-11-09, at the owner's request, wording approved).** The explanation's old paragraph "At [v]c, one tick of the moving clock took..." is replaced by the content of Experiment 3's "Let's reflect" explanation, adapted to one tick: (a) "This effect is called time dilation..." (a moving clock counts less time than the lab's clocks between the same two events, here the start and end of one tick; it is not broken); (b) the run's numbers (at 0.5c, one tick took 1.155 s on the lab's clocks and the moving clock counted 1.000 s, which is 0.866 of the lab time, the same factor as in "A moving clock", which here comes from the right triangle); (c) "About the formula": Δt_moving = Δt_lab × √(1 − v²), with v as a fraction of light speed; (d) the "dial" paragraph (factor 1 at v = 0, shrinking toward but never reaching 0, with the link back to "Two clocks at rest"); (e) "Your numbers": 1 − v² = 1 − 0.25 = 0.750, √0.750 = 0.866, 1.155 × 0.866 = 1.000 second; (f) a closing line (the time between two events depends on who measures it; this chapter showed why: light's speed is the same, so the longer slanted path takes longer). The numbers come from `timeDilationWorkedNumbers` (the Experiment 3 module) and `runLightClockExperiment`. The printed arithmetic uses numbers rounded to three decimals, so at some speeds the last digit may differ by one, as in Experiment 3. "What this means for a traveller" and points 1 to 4 are unchanged.

---

## Decisions Needing Human Review

1. **Constancy of `c` as a stated postulate.** The experiment assumes it rather than testing it. Is this the right framing for a first-time learner, given Experiment 5 will explore it further?
2. **Mirror separation `L = 0.5` light-second** so a rest tick is 1 s. Idealised and physically enormous. Alternative: dimensionless units with no stated size.
3. **Single-tick run.** No duration control; one tick of each clock. Alternative: run a fixed lab duration and count ticks, which ties more directly to Experiment 3 but is harder to animate.
4. **Prediction is one number** (moving tick duration in lab seconds). Alternative: a qualitative choice (same / longer / shorter) first, then the number.
5. **Terminology.** This spec avoids "proper time" and "γ". Introduce either here or defer?
6. **Layout.** Because Experiment 4 explains Experiment 3 and uses the same speed controls, placing 3 and 4 side by side on the page is appropriate. Should they stay independent (separate speed selections) or share one speed control?
7. **Transverse orientation only.** Confirm the parallel light clock is out of scope.

---

## Success Criteria

1. The physics model implements the light-clock geometry and matches Experiment 3's factor.
2. Learner predicts before running; START requires a prediction.
3. The display makes the longer diagonal path clearly visible.
4. Results are shown neutrally, then explained by the tutor after the learner responds.
5. All physics tests pass.

---

## Audit Update (2026-11-08)

Built to `docs/audit/relativity-of-time-and-motion/04-draft-wording.md`. `docs/audit/PROGRESS.md` records the owner's "all defaults" to the eleven questions of the gap report (2026-11-08) and "all defaults" to the twelve questions of the draft. It also records that the seven-step "Why does time dilation happen?" section and the "Reading the clocks and the bars together" box were added at the owner's request. This section records what the page now does; where it differs from the text above, this section wins. Built in `a4be7c7` and the commits before it. The owner has not reviewed the page in a browser (the PROGRESS row records only the agent's Chrome check).

**What the page now does**
- **The page in four Parts.** Above Part 1 (no heading): the introduction, a collapsed "Words and formulas" box and the "Want to know more?" list. Part 1 (amber), "Predict, then watch": the one guess (seconds for one moving tick), **START**, **Start over**, the two light-clock panels and the two tick bars. Part 2 (pink), "Now try it yourself": speed buttons 0.1c, 0.3c, 0.5c, 0.8c or "other" (0.01c to 0.99c; opens on 0.8c; no 0c), **Run your speed**, a live pair of panels, a pink Drawing A and "Runs so far". Part 3 (teal): the results. Part 4 (blue): the tutor. Parts 2, 3 and 4 appear when the Part 1 run has finished (`onComplete` fires then).
- **Part 1 is fixed at 0.5c** (`PART1_VELOCITY`); the speed moved to Part 2.
- **Labels and captions.** Every drawn part is labelled on the canvas, and each picture has a "How to read" caption with three-part look-for items.
- **The two tick bars.** Under the panels, one bar for the rest clock's tick and one for the moving clock's tick, on one scale from 0 to twice the rest tick. Drawing A uses a scale of 0 to twice the moving tick, with the moving bar in pink.
- **The guess marker.** A white mark in a YOUR GUESS box on the moving bar, placed on the scale (with an edge arrow if off the scale). It appears only once the bars have stopped, never moves a bar, and is shown again beside the results. There is **no** white "guessed V" on the panels. Part 2 has no guess mark.
- **Where the real picture comes from** is written under the pictures: nothing measured; calculated here from the speed; the giant light clock is imagined.
- **Start over, not Change prediction.** "Start over" is always visible, greyed until there is something to clear and while a run plays. The guess is locked after START, and the page says so.
- **Introduction.** The two "light clock" paragraphs are merged, and a seven-step "Why does time dilation happen?" section (`LightClockWhy.tsx`) has a 0.6c worked triangle (3-4-5). A "Reading the clocks and the bars together" box explains why the clocks and the bars give different numbers. Each clock readout has a "reading ..." note, the bars' end numbers read "one tick: ... s", and the bars carry a dashed "run stopped" line. Lab time is shown to 3 decimals. The sentence on the constancy of light's speed stays and is sourced by the Einstein Online page below.
- **Results (Part 3).** The speed, the guess (with a tag), the real tick of each clock, and "What these results tell us" notes under the rest clock, the moving clock and light's speed seen from the lab. No check-up table and no setting-following table (the only reference is the same physics, so a comparison would be circular, gap report B1).
- **Tutor (Part 4).** Observe ("Look at the two light paths and at the two bars..."), compare (names the white mark and gives both real ticks), conceptual (unchanged), then the explanation: the clock itself, a ball tossed in a train, the lab's and the clock's own view, working out the diagonal (half-trip numbers, now from the module), the formula, "your numbers", what it means for a traveller, **your guess, marked (no score)**, then 1 why the guess did not change the clocks (two kitchen timers), 2 what the bars show, 3 try it in Part 2 (0.1c, 0.8c, 0.99c from the module), 4 what comes next (the next chapter, "Why can't light go faster?").
- **Words and formulas** (collapsed): light clock, tick, mirror, light pulse, light-second, lab seconds, lab time and the other terms in `REFERENCE_ENTRIES`. It holds terms only; the algebra stays in the introduction and tutor.
- **Physics module** (`src/physics/lightClockExperiment.ts`, tested). The model is unchanged. Added `tickBarsScaleEnd`, `guessPositionOnTickBars`, `halfTripNumbers`, `triangleSquares`, `trialTickCheck` and `restClockAtRunEnd`. `lightClockExperiment.test.ts` has 43 tests (the gap report counted 23 before the audit). `Experiment4.test.tsx` has 21 render tests. The components are `Experiment4.tsx`, `Experiment4Tutor.tsx` (with the exported `Experiment4Explanation`) and `LightClockWhy.tsx`.

**Where the approved wording lives.** `docs/audit/relativity-of-time-and-motion/04-draft-wording.md` (with the gap report `04-gap-report.md`). Wording added afterwards at the owner's request (the "Why" section, the clocks-and-bars box) is in the components; its line-by-line approval is not separately recorded in `PROGRESS.md`.

**Links** (checked 2026-11-08; the Einstein Online page was read through a helper, not by the agent)

| Source | Used for | Status |
|---|---|---|
| NASA Science, "Our Milky Way Galaxy: How Big is Space?" (updated April 2024) | the speed of light and how far light goes | fetched and read; linked from the start |
| Einstein Online, "From light clocks to time dilation" (Markus Pössel, Max Planck Institute for Gravitational Physics, 2021) | the light clock, light's constant speed as a postulate (299,792,458 m/s), the 15 cm and 150,000 km clock examples | read through a helper; linked from the start, because the introduction now explains the whole reason, so the page gives nothing away |
| (none) | light-second, reference frame, time dilation, the light clock | no plain official page found (§29 rule 3(c)); the introduction defines them |

The experiment has no real result of its own, so no paper is linked.

**Facts that may change.** The two link pages (their wording and addresses). Nothing else on the page depends on the date: the speed of light is exact by definition.

**Open / not checked**
- The owner has not reviewed the page. The agent's Chrome check covered Part 1 and Part 2 runs, the 0.99c stacked layout, the tutor flow with the after-tutor link, Start over and a 400 px width; two layout bugs were found and fixed. Dark mode, other browsers, keyboard use and a real learner were not checked.
- The after-tutor link block mentioned in that check was removed when the Einstein Online link moved to the start (draft, "Link" decision); the check was not repeated since.
- The Einstein Online summary was not compared with the page by the agent.
- Relativity 3's source table still needs updating to cite the 15 cm example (draft question 12 approved; not verified as done).
- The wording added after the draft (the "Why" section and the clocks-and-bars box) was approved by the owner on 2026-11-11 ("wordings approved", a blanket approval in chat, with no line-by-line re-read recorded).

---

## Added detail (2026-12-07)

The same pass as Relativity 1 to 3 (`01-clock.md` §21; `02-two-clocks.md` and `03-moving-clock.md`, "Added detail"), to the Gravity and Curved Spacetime 7 standard, with the owner's rule of 2026-12-06 that **the introduction must hook the learner and make them curious and excited**. The owner answered "all defaults" to the nine questions of `docs/audit/relativity-of-time-and-motion/04-enrichment-gap-report.md` (including decision 6, a line-by-line re-read of the "Why" section and the clocks-and-bars box) and "all defaults" to the nine questions of `04-enrichment-draft-wording.md`, then "approved" after reviewing the built page. The earlier text, including the 2026-11-08 audit update above, stands except where this section says otherwise; where they conflict, this section wins. Commits: physics `8f7ec43`, interface `117efab`.

**The rule for this page (CLAUDE.md §12).** The prediction is the moving tick at 0.5c (1.155 s). Before Part 1 nothing prints that number, the 0.866 factor or any worked 0.5c case: the new material is about the rest clock, the size of a light clock and what real clocks tick on. A test checks that the page before the run contains neither "1.155" nor "0.866" nor the field guide.

1. **Hook** (new, above "The question"): "**A clock you could watch tick.** Imagine a clock whose tick is a flash of light bouncing between two mirrors. Put the mirrors 150,000 kilometres apart, more than a third of the way to the Moon, and the flash needs exactly one second to go up and back: *tick*. Move the mirrors to just 15 centimetres apart and the same clock ticks about a billion times every second." Then: "Either way it is only two mirrors and a flash of light. A clock is only a steady beat and something that counts it. In the last chapter a clock that moved counted less time than the clocks in the lab. **So what could such a machine possibly do to count less time just because it moves?** We open one up to find out." (Option A with Option C's last sentences.) "The question" is shortened to its first three sentences.
2. **Pictures in the introduction.** Our own **"From a giant clock to a small one"** drawing on a "times ten" scale of the mirror gap: half a light-second (green, this experiment: 1 tick a second), 1,000 km (about 150 ticks a second), 1 metre (about 150 million) and 15 centimetres (about a billion; one tick is 1.0 billionths of a second), with a full caption (worked moment: 0.3 m ÷ 299,792,458 m/s ≈ a billionth of a second; two three-part look-fors; "Where the real picture comes from": the 150,000 km and 15 cm figures are Einstein Online's, the rest is calculated, the clocks are imagined). The unsourced "1,000 km is about London to Rome" comparison was dropped. **NIST's ytterbium lattice atomic clock photograph** (credit "Burrus/NIST", created 22 August 2013; resized from 2700 to 1600 px) after a new paragraph "Is there a real clock like this?" (NIST: a clock is "a marriage of two components: a mechanism that oscillates … and a device that counts those beats"; "what ticks in an atomic clock are the light waves used to energize atoms"; a 2010 NIST clock vibrated "over a million billion times per second"; our own sum: a mirror clock with that tick would need mirrors about 0.00015 mm apart). The caption says it is **not** a mirror light clock.
3. **The 15 cm sentence is sourced.** "Real light clocks are much smaller: with the mirrors only 15 cm apart, a clock would tick about a billion times a second" (the 2026-11-08 text, read through a helper only) now reads as Einstein Online's example and points to the drawing. Einstein Online's text, re-read on 2026-12-07 through a helper, confirms "would tick every billionth of a second". **That open item is closed.**
4. **Links before Part 1:** seven, replacing the two: NASA Science "How Big is Our Galaxy, the Milky Way?" (replaces the old "Our Milky Way Galaxy: How Big is Space?" address, **not re-fetched**), NASA Glenn "How 'Fast' is the Speed of Light?", NIST "Meet the Constants", NIST "How do atomic clocks work?", NIST "Optical Clocks: The Future of Time", Einstein Online "From light clocks to time dilation" (kept, with a note that its animations are the authors' own and not copied) and the Einstein Online dictionary page "inertial observer" (with its "reference frame" entry, labelled **more technical**). The note under the list says no plain official page defining a "light-second" was found. **"Reference frame" is now partly covered.**
5. **Words box** (all before the run, none gives the effect away): frequency, ticks per second (formula: ticks per second = c ÷ (2 × the mirror gap); worked: 0.15 m gives 299,792,458 ÷ 0.3, about a billion), nanosecond, atomic clock, optical clock. The "Some new words" line names them.
6. **The "Why" section, re-read line by line (owner's decision 6).** Arithmetic in all seven steps checks. Three wording changes, all approved by default: **W1** Step 2 now says "both trips carrying the flash forward" (not "leaning the same way", which an upside-down V contradicts on the page); **W2** Step 7 adds "If they could disagree, someone riding with them could tell that they were moving just by comparing the two, without looking outside"; **W3** the tutor's "the clock never quite reaches light speed" adds "(the next chapter looks at why)". The traveller paragraph and the clocks-and-bars box are **unchanged**.
7. **Tutor points 4 to 6** after the existing three; the old point 4 "What comes next" is now **point 7**. **4. Real clocks tick on light too** (NIST; the 0.00015 mm sum). **5. A tick exactly twice as long**: the speed is √0.75 ≈ 0.866c, the slant is 1 light-second against a rise of 0.5 (numbers from `speedForTickFactor` and `runLightClockExperiment`); "try 0.866 in Part 2: the tick is 2.000 seconds". **6. How do we know?** NIST's "each test confirmed Einstein's predictions that moving clocks tick more slowly than stationary ones"; the real tests are in "A moving clock", "How long does a muon live?" and "Real Clocks in Orbit", none repeated; "those tests show *that*, this chapter's light clock shows *why*".
8. **"Going further"** after the explanation: five links (NIST "Putting Einstein to the Test", NIST's 2010 release, Einstein Online, NASA Space Place, ESA **flagged advanced**). **Field guide "Build a light clock"**, four stops: (1) **an interactive tool** (the four gaps; speeds 0, 0.5, 0.866, 0.99 or a typed one) showing ticks a second at rest, one tick at rest and moving, and how many times longer, which does not change with the gap; "your own numbers … not a measurement of any real clock"; (2) real clocks that tick on light (NIST photograph again, with credit); (3) a tick exactly twice as long, with a **captioned** triangle (sides 0.5, 0.866, 1) drawn from the module and the note that Einstein Online says "about 86.7 percent" while the exact value is 0.8660…; (4) where this has been tested (pointers, not repeated). A closing source note lists our own words. The triangle's full caption was added during the build; the draft did not ask for it.
9. **Physics module** (`lightClockExperiment.ts`; existing functions and results unchanged). Added and tested: `SPEED_OF_LIGHT_M_PER_S` (299,792,458), `lightClockAtGap`, `GAP_LADDER`, `speedForTickFactor`, `mirrorGapForTickRate`. 12 new tests (55 in the file), twelve deliberate breaks caught. `Experiment4.test.tsx` now has 31 render tests (12 new), sixteen deliberate breaks caught. Full suite: 176 files, 5,739 tests; type check and build clean.
10. **A bug found in Chrome and fixed.** The tool said "last 1 second" for a tick of 1.155 s (a whole-number rounding) and "2 second" for 2 s. Fixed in `oneTickText` and pinned by tests; the deliberate break (the old rounding) is caught.
11. **Sources (read 7 December 2026 through helper agents using a summarising fetch tool, so every quotation is an extract, not guaranteed word for word; NIST "Meet the Constants", NASA Space Place and ESA were read on 6 December 2026).**

   | Idea | Source | Date printed |
   |---|---|---|
   | Light-clock sizes: 150,000 km ticks once a second; 15 cm "would tick every billionth of a second"; the speed of light postulate, 299,792,458 m/s; an example at "about 86.7 percent" with a path "exactly twice as long" | Einstein Online, Markus Pössel, "From light clocks to time dilation", Band 13 (2021), 1004 | 2021 |
   | A clock is a beat and a counter; "what ticks in an atomic clock are the light waves used to energize atoms" | NIST, "How do atomic clocks work?" | updated 21 Aug 2026 |
   | Optical clocks use visible light; microwaves "nearly 10 billion times per second" | NIST, "Optical Clocks: The Future of Time" | updated 20 Jul 2026 |
   | A clock vibrating "over a million billion times per second"; a clock moving at "about 20 miles per hour" | NIST news, "NIST Pair of Aluminum Atomic Clocks…" | 23 Sep 2010 |
   | The photograph: "NIST's ultra-stable ytterbium lattice atomic clock", credit Burrus/NIST | NIST image page 13PML032 | 22 Aug 2013 |
   | Reuse: "information presented on NIST sites are considered public information", credit requested | NIST, "Copyrights & Disclaimers" | updated 2 Jun 2026 |
   | "Each test confirmed Einstein's predictions that moving clocks tick more slowly than stationary ones" | NIST, "Putting Einstein to the Test" | 3 Apr 2025 |
   | Light goes 186,000 miles (300,000 km) in a second; "light-time" | NASA Science, "How Big is Our Galaxy, the Milky Way?" | updated 13 Nov 2026 |
   | "Light travels at a constant, finite speed of 186,000 mi/sec" | NASA Glenn, "How 'Fast' is the Speed of Light?" | none |
   | The Moon "about 1.3 light-seconds away" (used for "more than a third of the way to the Moon": our 0.5 ÷ 1.3) | NASA Glenn (read 6 Dec 2026) | undated |
   | "Reference frame": "An object together with a recipe to determine locations relative to that object and to measure time" | Einstein Online dictionary, "inertial observer" | none |
   | A plain "light-second" page | **No plain official page found** (§29 rule 3(c)); the NASA "light-time" page shows the word only in a graphic; searched 2026-11-08, 2026-12-06 and 2026-12-07 | |

   **Facts that may change:** the pages' wording and addresses; NIST's planned relativity tests (Mount Blue Sky, the space station) were "planned" on the April 2025 page and are not used.
12. **Open (§29 rule 3(c)).**
    - **Closed:** the 15 cm and "billion ticks a second" figure (Einstein Online); the blanket approval of the "Why" section and the clocks-and-bars box (decision 6).
    - **Partly closed:** "reference frame" (a more technical dictionary entry; NASA Goddard's archival page was read and rejected as technical).
    - **Still open:** no plain official definition of a "light-second"; the NIST 2010 paper itself not read; the Einstein Online page, NIST and NASA pages read only through a summarising tool; the old NASA "How Big is Space?" address not re-fetched; Relativity 3's source table may still lack the 15 cm example.
    - **Weaker licences:** the NIST image page states no licence, so reuse rests on NIST's general copyright page; Einstein Online's animations are © Leitner and Pössel with no licence stated, so they are linked, not copied.
    - **Our own words, not from a page:** the size drawing and its 1,000 km and 1 m rows; "more than a third of the way to the Moon"; the 0.00015 mm sum; the 0.866 triangle and its sums; "the size only sets how fast it ticks"; "*that* … *why*"; W1 to W3.
    - **Not checked:** narrow widths and dark mode (the tutor box keeps fixed light colours); other browsers; keyboard use; a real learner; the tutor's points 4 to 6 and stops 2 to 4 were read in Chrome but not every link was opened; the NIST photograph's licence.


## Audit Update: opening hook style (2026-12-20)

Approved by the owner on 2026-12-20 ("approved. update specs and commit"); code in `4cd1dd1`. The hook's approved paragraphs are unchanged. It is now shown as the boxed callout that Cosmology 1 and Relativity 1 use (amber left border, light amber background), with a new title, "A clock made of light and two mirrors", and a new source line: "Where these facts come from: our own arithmetic from the speed of light (299,792.458 km a second). As of December 2026." Both are new wording, approved with the rest. The source line was written from the component's code comments, not from a fresh read of the pages. Not checked: narrow widths, dark mode, other browsers.
