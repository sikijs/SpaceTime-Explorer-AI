# Experiment 3 Proposal: Moving Clock

## Executive Summary

After learning that (1) a clock measures elapsed time along its own history, and (2) multiple clocks at rest in the same reference frame measure time identically, the learner should now investigate what happens when a clock moves relative to a stationary observer.

**Experiment 3** introduces the relationship between motion and time measurement, setting up the learner's understanding of time dilation — one of the most counterintuitive ideas in relativity.

---

## Learning Objective

After completing Experiment 3, the learner should understand:

1. When a clock moves relative to an observer, the observer and the clock measure elapsed time differently.
2. A moving clock measures less elapsed time than a stationary observer measures for the same event pair.
3. This effect is **not** a malfunction of the moving clock — it is a fundamental property of time itself in relativity.
4. The asymmetry (moving clock reads less) is real and measurable, not a measurement error or illusion.
5. The ratio of elapsed times depends on the speed of the moving clock.

---

## Physical Situation

### Reference Frames

Two inertial reference frames are involved.

- **The lab frame.** An observer and the observer's clock are stationary in it, along with the lab's other synchronized clocks, all at rest relative to one another (as in Experiment 2).
- **The moving clock's frame.** The moving clock is at rest in a reference frame of its own. This frame moves at constant velocity relative to the lab frame.

A second clock is moving through the lab at a constant velocity. It is not at rest relative to the lab clocks, so it is not part of the lab frame.

The physics model and the results are expressed in the lab frame (lab time and distance travelled). The moving clock's reading is the time measured by that clock itself, in its own frame.

This experiment does not describe how the lab looks from the moving clock's frame. That belongs to later work.

### Initial State

- **Observer's Clock**: Located at a fixed position in the lab, initially reading 00:00:00
- **Moving Clock**: Located at some position, initially synchronized with the observer's clock at the start event (both read 00:00:00)
- **Moving Clock Speed**: A controllable parameter (the learner can adjust the speed)

### Events

**Start Event (t = 0)**:
- The moving clock and observer's clock are at the same location
- Both clocks read 00:00:00
- The moving clock begins moving at the selected velocity

**End Event**:
- A specified amount of **lab time** has elapsed (chosen by the learner)
- The moving clock has traveled some distance and is now at a different location
- Both clocks are read at this moment

### Key Assumption

This experiment introduces special relativity without curved spacetime or gravitational effects. We assume:

- Flat spacetime (no gravity)
- No acceleration (constant velocity motion)
- Einstein's postulates apply (constancy of light speed, equivalence of inertial frames)
- **Crucially**: Time is not universal; it depends on the reference frame and relative motion

---

## Physics Model

### Conceptual Picture

In the lab frame:
- The observer's clock advances at its normal rate: 1 second per second
- The moving clock advances **more slowly** due to time dilation

### Time Dilation Formula

If the moving clock travels at velocity *v* relative to the lab frame, and the observer measures a lab time interval Δt_lab, then the moving clock measures:

```
Δt_moving = Δt_lab × √(1 - v²/c²)
```

where c is the speed of light.

The factor √(1 - v²/c²) is the **time dilation factor** (it equals 1/γ, where γ is the Lorentz factor). We do not introduce γ in this experiment, to keep terminology simple.

### Computational Approach

To make the experiment educational:

1. The learner selects an observable lab time duration (5s, 10s, 20s, 30s, or custom)
2. The learner selects a velocity as a fraction of light speed (e.g., 0.1c, 0.3c, 0.5c, 0.8c, etc.)
3. The physics model calculates:
   - Lab time elapsed: Δt_lab (as selected)
   - Time dilation factor: √(1 - v²/c²)
   - Moving clock elapsed time: Δt_moving = Δt_lab × √(1 - v²/c²)
4. Both values are displayed so the learner can see the difference

### Result Structure

```typescript
interface MovingClockExperimentResult {
  labTimeDuration: number          // seconds (what observer measures)
  velocity: number                  // fraction of c (e.g., 0.5 for half light speed)
  speedOfLight: number             // for reference (299,792,458 m/s or we normalize to 1)
  
  // Observer's measurements
  observerElapsedTime: number      // same as labTimeDuration
  
  // Moving clock's reading
  movingClockElapsedTime: number   // less than labTimeDuration
  
  // The effect
  timeDilationFactor: number       // √(1 - v²/c²)
  timeDifferential: number         // how much less the moving clock measured
  distanceTravelled: number        // light-seconds, in the lab frame: velocity × lab time (added for the diagram)
}
```

---

## Learner Controls

### Lab Time Duration

The learner selects how long the experiment runs in the lab frame.

Presets:
- 5 seconds
- 10 seconds
- 20 seconds
- 30 seconds

Custom option: 1–120 seconds

### Moving Clock Velocity

The learner selects the speed of the moving clock as a percentage or fraction of light speed.

Presets:
- 0.1c (10% light speed)
- 0.3c (30% light speed)
- 0.5c (50% light speed)
- 0.8c (80% light speed)

Custom option: 0.01c to 0.99c

**Note**: We deliberately avoid v = c (light speed) because photons don't have a reference frame and the math breaks down. The learner cannot select v ≥ c.

### Animation Speed

The visual playback can be accelerated, but **the physical result must not change**.

If the learner adjusts animation speed, the lab time and moving clock readings remain the same; only the visual playback rate changes.

---

## Prediction Activity

### Before the Experiment

The learner sees the scenario:

> You have a moving clock traveling at [velocity] relative to the lab. The observer measures [lab duration] seconds elapsing. How much time do you think the moving clock will read?

The learner makes a **numerical prediction** of the moving clock's elapsed time (in seconds).

### Educational Intent

Most learners will intuitively predict that both clocks measure the same time (based on Exp 1 & 2). This incorrect prediction is valuable because it creates cognitive dissonance when the result shows the moving clock measured less time. The learner's surprise is a teaching opportunity.

---

## Experiment Behavior

### Visual Display

The screen displays:

```
┌─────────────────────────────────────────────────────┐
│ Experiment 3 — Moving Clock                         │
├─────────────────────────────────────────────────────┤
│                                                     │
│  Lab Time Elapsed:     00:00:10                    │
│  Moving Clock Reading: 00:00:08                    │
│  Moving Clock Speed:   0.6c                        │
│                                                     │
│  [Diagram showing observer at fixed location,      │
│   moving clock passing by at high speed]           │
│                                                     │
│  Prediction: 10 seconds                            │
│  Actual:     8 seconds                             │
│  Difference: -2 seconds (moving clock measured     │
│              2 seconds less)                        │
│                                                     │
└─────────────────────────────────────────────────────┘
```

### Animation

During the experiment:
1. A diagram shows the lab observer and the moving clock
2. The moving clock animates across the screen at the selected velocity
3. Both clock readings animate upward (but at different rates)
4. The lab clock advances normally
5. The moving clock advances more slowly

The visual ratio of advancing should match the calculated time dilation factor.

### Implementation notes (display and controls)

- **Diagram:** a horizontal track shows the lab clock fixed at the start and the moving clock sliding away from it. The moving clock's position and the distance label (in light-seconds) come from the physics model at each lab time. The track is scaled to each run so the moving clock reaches the far end when the run finishes, because distances range from a fraction of a light-second to over a hundred.
- **Introductory text:** before the learner predicts, the interface explains what the experiment is about and states the assumptions: no gravity and constant speed, both clocks starting together at the same place, synchronized lab clocks (with lab time defined), and what a light-second is. Einstein's postulates are not stated here: Experiment 4 is where the constancy of the speed of light is introduced.
- **Zero-speed baseline:** a `0c` preset is offered so the learner can see that with no motion the two clocks agree (Expected Observation 5). A custom speed must still be between 0.01c and 0.99c.
- **Custom duration:** 1 to 120 seconds, as specified under Learner Controls.
- **Clock readings** are shown as `MM:SS.s` rather than `HH:MM:SS`, so that both clocks fit side by side and small differences remain visible.
- **Emphasising the asymmetry** (Success Criterion 5) is done by the tutor's explanation, not the neutral results panel.

### Key Insight Display

When the experiment completes, emphasize:

> **The moving clock measured less time than the observer measured for the same event pair.**
>
> This is not a malfunction. It is a fundamental property of relativity: the measurement of elapsed time depends on the observer's reference frame and motion relative to the events being measured.

---

## Results Display

### Structured Results

```
Duration (Lab Frame):        10 seconds
Moving Clock Speed:          0.6c (60% of light speed)

Lab Observer's Measurement:  10.0 seconds
Moving Clock's Reading:      8.0 seconds

Time Dilation Factor:        0.80
                             (√(1 - 0.6²) = √(0.64) = 0.80)

Difference:                  -2.0 seconds
                             (The moving clock measured 2 seconds less)
```

### Prediction Comparison

```
Your Prediction:             [Learner's prediction]
Actual Moving Clock Reading: 8.0 seconds

Were you surprised?
```

### Implementation notes (results panel)

- The results panel shows the values only, so it stays neutral in the Predict → Experiment → Observe → Explain cycle. The "Were you surprised?" question and the emphasised key-insight statement belong to the AI tutor step, after the learner has observed and responded.
- Values are shown to three decimal places (for example 8.660 seconds) so that small effects at low speeds remain visible.
- The time dilation factor is shown with the speed substituted into the expression, `√(1 − v²)` with speeds in units of c. The intermediate arithmetic step from the example above is not shown, because the interface displays results from the physics model rather than calculating them.
- The "Difference" is shown as the moving clock minus the lab clock, and reads `0.000` when the effect is below the displayed precision.
- The distance the moving clock travelled (in light-seconds) is also shown, matching the diagram.

---

## Expected Observations

The learner should observe:

1. For any velocity > 0, the moving clock measures less time than the lab observer
2. As velocity increases (approaches light speed), the effect increases dramatically
3. At very low speeds, the difference is tiny (hard to notice)
4. At high speeds (0.8c+), the moving clock measures only a fraction of the lab time
5. At v = 0 (no motion), both measure the same time (consistent with Exp 2)
6. The relationship between velocity and time dilation is non-linear (not simply proportional)

---

## Expected Learner Understanding

After this experiment, the learner should be able to:

1. Explain that moving clocks and stationary observers measure different elapsed times
2. Predict (qualitatively) that a faster-moving clock will show a larger time difference
3. Recognize that this effect grows dramatically at high speeds
4. Begin to grasp that "elapsed time" is not absolute — it depends on reference frame and motion
5. See why Einstein's postulates (constancy of light speed) lead to time dilation

---

## New Concepts Introduced

1. **Motion and Time**: The relationship between an object's velocity and how it measures time
2. **Time Dilation**: Moving clocks run slower (measure less time) relative to stationary observers
3. **Reference Frame Dependence**: The measurement of elapsed time is frame-dependent, not universal
4. **Speed of Light as Limit**: Why velocities are expressed as fractions of c; why c is special
5. **Non-Linearity of Relativistic Effects**: Why doubling velocity doesn't double the time dilation effect

---

## Connection to Previous Experiments

**Experiment 1** taught:
> A clock measures elapsed time along its own history.

**Experiment 2** extended this:
> Multiple clocks at rest in the same reference frame measure time identically.

**Experiment 3** complicates it:
> When a clock moves relative to an observer, they measure time differently. The moving clock measures less time — not because it's broken, but because time itself is relative to reference frame and motion.

---

## Relationship to Future Experiments

This experiment establishes the foundation for:

1. **Time Dilation Revisited** (future): Exploring time dilation at different speeds, and understanding why it happens
2. **Relativity of Simultaneity** (future): Showing that events simultaneous in one frame are not simultaneous in another
3. **Light Clocks and Proper Time** (future): Understanding why time dilation occurs through the light-speed constraint
4. **Spacetime Diagrams** (future): Visualizing the geometry of spacetime and how it explains relativistic effects
5. **The Twin Paradox** (future): A famous thought experiment that relies on understanding time dilation

---

## Required Physics Tests

The physics model should be tested to verify:

1. At v = 0 (stationary clock), elapsed time equals lab time (consistent with Exp 2)
2. For v > 0, moving clock elapsed time < lab elapsed time
3. For v approaching c, moving clock elapsed time approaches 0
4. Time dilation factor √(1 - v²/c²) is correctly computed
5. For a given v and lab time, the result is deterministic and repeatable
6. Velocity constraints are enforced (0 ≤ v < c)
7. Different lab durations and velocities produce physically correct results

**Example tests:**

```typescript
it("stationary clock measures same time as observer", () => {
  const result = runMovingClockExperiment(10, 0);  // 10s, v=0
  expect(result.movingClockElapsedTime).toBe(result.observerElapsedTime);
});

it("moving clock at 0.6c measures 0.8 of lab time", () => {
  const result = runMovingClockExperiment(10, 0.6);
  expect(result.movingClockElapsedTime).toBeCloseTo(8, 1);  // 10 * 0.8 = 8
});

it("faster velocity produces greater time dilation", () => {
  const slow = runMovingClockExperiment(10, 0.3);
  const fast = runMovingClockExperiment(10, 0.7);
  expect(fast.movingClockElapsedTime).toBeLessThan(slow.movingClockElapsedTime);
});

it("time dilation approaches zero as velocity approaches c", () => {
  // 10 s × √(1 − 0.99²) ≈ 1.41 s, so the bound is 1.5 (an earlier draft wrongly said 1).
  const nearLight = runMovingClockExperiment(10, 0.99);
  expect(nearLight.movingClockElapsedTime).toBeLessThan(1.5);
});
```

---

## AI Tutor Behavior

### Before the Experiment

The tutor prepares the learner:

> "So far, you've learned that a clock measures elapsed time along its own history, and that multiple clocks at rest measure time the same way. Now let's ask a new question: What if one of the clocks is moving?"
>
> "I want you to predict: if this clock is moving at [velocity], and the lab observer measures [duration] seconds, how many seconds will the moving clock read?"

The tutor listens to the learner's reasoning and may ask:

> "What makes you think the moving clock will read [their answer]?"

### During the Experiment

The tutor remains silent while the experiment runs.

### After the Experiment

The tutor follows the observe-predict-compare-explain cycle:

1. **Observation**: "What did you observe? Look at the two clock readings. Did the moving clock measure the same time as the observer?"

2. **Prediction Comparison**: "You predicted the moving clock would read [prediction]. It actually read [actual]. Were you surprised?"

3. **Conceptual Question**: "Why do you think the moving clock measured a different amount of time? What could be different between a clock that's moving and a clock that's stationary?"

4. **Gentle Explanation** (if learner struggles): "This is one of the most counterintuitive ideas in relativity. A moving clock — a perfectly good clock — actually measures less time than a stationary observer measures for the same event pair. It's not broken. It's how time works when things move fast relative to each other."

### Tutor Adjustments

**If prediction was accurate**: "Great! You intuited that motion and time are connected. Let's explore why that happens."

**If prediction was very wrong**: "That's really interesting. Most people intuitively think both clocks measure the same time — you're not alone. But this experiment suggests something surprising about the nature of time itself."

### Implementation notes (tutor)

- The tutor appears after the run finishes and moves through the four steps above, each needing a typed answer before continuing. It has no pre-run step, matching Experiments 1, 2 and 4.
- The spec does not define "accurate" or "very wrong". The implementation uses the size of the effect as the margin: if the prediction is within half the difference between the lab clock and the moving clock of the moving clock's actual reading, the "Great!" reaction is shown; if it is within that margin of the lab clock's reading (the learner expected no difference), the "you're not alone" reaction is shown; otherwise no reaction line is shown. This rule needs the project owner's confirmation.
- The explanation is always shown at the end. The tutor cannot tell whether the learner "struggled".
- The phrase "the same event pair" is worded as "between the same two events: the start and the end of the run", because the lab clock is not at the location of the run's end event; lab time at that event is read from synchronized lab clocks.
- The explanation also states the key insight (elapsed time between events depends on the observer's reference frame and motion) and points to Experiment 4.
- **Naming the effect.** The term **time dilation** is introduced after the learner has observed the effect, so nothing is given away before the prediction: the results panel shows the "Time dilation factor", the tutor's explanation opens with "This effect is called time dilation" (the 0c baseline text names it as the difference the learner will see at a speed above 0c), and the chapter summary repeats the name. The experiment's heading and introduction stay neutral.
- At the `0c` baseline there is no effect to explain, so the tutor does not say the moving clock reads less. It says the clocks agree, as in Experiment 2, and invites the learner to try a speed above 0c.
- **Simple math (added 2026-09-26, at the owner's request, per `CLAUDE.md` §15).** After the "At {velocity}c..." summary, the non-baseline explanation adds three short paragraphs: "About the formula" (what `Δt_moving = Δt_lab × √(1 − v²)` means in plain words, and why `v` is written as a fraction of light speed), an explanation of the "shrinking factor" `√(1 − v²)` as a dial running from 1 (at `v = 0`, matching Experiment 2) down toward but never reaching 0 (as `v` approaches 1), and "Your numbers" (the learner's own `v`, `1 − v²`, and the square root worked out arithmetically, ending at the moving clock's actual reading). This shows the formula is self-consistent with real numbers but does not explain *why* the formula is true — that derivation (the light-clock geometry) stays reserved for Experiment 4, per this specification's "Key Design Decisions" above.

---

## Key Design Decisions

### Why Start with Moving Clock Before Light Clocks

A traditional relativity course often uses "light clocks" to derive time dilation (showing photons bouncing inside a moving box). While elegant, light clocks are abstract and hard to visualize.

This experiment uses a simpler conceptual model: a moving clock in the lab frame, without explaining *why* it runs slow yet. The explanation comes in a future experiment.

### Why We Don't Show Spatial Separation Initially

Relativity of simultaneity (events simultaneous in one frame but not another) is a separate, equally mind-bending concept. Mixing both time dilation *and* relativity of simultaneity in one experiment would overload the learner.

Experiment 3 focuses on time dilation. Relativity of simultaneity deserves its own experiment.

### Why Velocity is Expressed as Fraction of c

Using c (light speed) as a reference makes it clear that light speed is special. Later, the learner will learn *why* c is special (it's the same in all reference frames).

Expressing velocity as 0.6c is more intuitive than saying "180,000 km/s" and invites questions like "Why is light speed the limit?"

---

## Success Criteria

Experiment 3 is successful when:

1. ✅ The physics model correctly implements time dilation: Δt_moving = Δt_lab √(1 - v²/c²)
2. ✅ The moving clock elapsed time is always ≤ lab time (equality only at v = 0)
3. ✅ The UI clearly displays both the lab observer's measurement and the moving clock's reading
4. ✅ The learner can adjust both duration and velocity before the experiment
5. ✅ The results clearly show the time difference and emphasize the asymmetry
6. ✅ The AI tutor guides the learner through observation → prediction comparison → conceptual reasoning
7. ✅ The learner can articulate (in tutor conversation) that moving clocks measure less time
8. ✅ All physics tests pass, including edge cases (v=0, high velocity, various durations)
9. ✅ The experiment integrates visually with Experiments 1 & 2 (same design language, layout, styling)

---

## Notes for Implementation

1. **Physics First**: Implement and test the time dilation calculation independently before building the UI
2. **No Magic Numbers**: The speed of light c should be defined as a constant; velocity inputs should be validated
3. **Careful Animation Syncing**: The moving clock visual animation must display a time dilation factor that matches the calculated result
4. **Edge Cases**: Test v = 0 (should equal Exp 2), v → c (should approach 0), and intermediate speeds
5. **Educational Tone**: Emphasize in results that this is a *feature* of relativity, not a bug in the clock
6. **Avoid Confusion**: Make clear that "the observer measures" and "the moving clock reads" are different things

---

## Audit update (2026-11-08)

Brought to the newer rules of CLAUDE.md §14, §15 and §28 (`docs/AUDIT-PLAN.md`, Rule E and the owner's rules of 2026-11-07), with the owner's choices of 2026-11-08 ("all defaults" to the ten questions of `docs/audit/relativity-of-time-and-motion/03-gap-report.md`): fix every gap, Part 1 fixed at 10 seconds and 0.5c with the duration and the speed (and the 0c baseline) in Part 2, two time bars with a white YOUR GUESS mark on the moving clock's bar, the tutor marks the guess with no score, the tutor's classification and arithmetic in the module, the "friends meet for dinner" example replaced, no check-up or setting-following table, a source search with recorded gaps, the shared button class. Wording was drafted in `docs/audit/relativity-of-time-and-motion/03-draft-wording.md` (with two addenda) and approved by the owner on 2026-11-08 ("all defaults", with the draft's ten questions and the owner's later requests for more explanation). It follows the pattern of Experiments 1 and 2 (`01-clock.md` and `02-two-clocks.md`, "Audit update"). The earlier text of this specification stands except where this note says otherwise; where it conflicts, this section wins.

1. **The page in four Parts** (replaces the single column of "Experiment Behavior"). Above Part 1, with no heading: the introduction, a collapsed "Words and formulas" box and a "Want to know more?" list. Part 1 "Predict, then watch" (the guess, START, the track, the two clocks, the two bars), Part 2 "Now try it yourself" (duration and speed, Drawing A, "Runs so far"), Part 3 "The results" and Part 4 "The tutor", each with a lead. Parts 2 to 4 appear when the first run finishes. The page was already 900 px wide.
2. **Settings move to Part 2** (changes "Learner Controls"). Part 1 always uses 10 seconds at 0.5c (a specification preset). Part 2 offers 5, 10, 20 and 30 seconds and "Other" (a whole number from 1 to 120), and 0c, 0.1c, 0.3c, 0.5c, 0.8c and "Other" (0.01c to 0.99c), with "Run your settings". It opens at 20 seconds and 0.8c, so its first run differs from Part 1's. The note that explains c moves to the speed buttons, and Part 1's 0.5c is explained in the introduction.
3. **The prediction** ("Prediction Activity") is unchanged, except that it is about the fixed Part 1 run. START stays disabled until a number is typed. After START the guess is locked; there is no "Change prediction". An always-visible **Start over** (greyed out until there is a guess or a run, and while a run plays) clears the guess, the runs, the results and the tutor's progress.
4. **The track** ("Visual Display") is labelled: "Lab clock", "Moving clock: N light-seconds from the lab clock", "Track (the moving clock's path)", "End of run" and a key for the amber "Distance travelled so far". It is still redrawn to fit each run.
5. **The two time bars** (new; appear when the run ends). One scale in seconds from 0 to twice the lab duration (ticks at 0, the duration and twice the duration). A blue "Lab clock" bar and an amber "Moving clock" bar, each from 0 to that clock's elapsed time with the number under its end, joined by a dashed line where both clocks start together. The guess is a **white mark** at the guessed number of seconds on the moving clock's bar, in a box "YOUR GUESS: N seconds" joined by a line; a guess beyond the scale is a white arrow at the edge and the box says "(off the scale)". The mark shows the guess only and never moves a bar. Part 2's **Drawing A** is the track and the same bars for the learner's settings with the moving clock's bar and its number in pink (the guess is not redrawn there), followed by "Runs so far" (for example "0.8c, 10 s: lab clock 10.000 s, moving clock 6.000 s"). Each picture has a "Where the real picture comes from" line (calculated here, not measured, nothing imagined) and a caption: "How to read the track and the clocks" (always shown), and "How to read the two time bars" or "How to read Drawing A" (after a run), each with a worked moment and "Look at / What it means / Why it matters" items (three for Part 1, one for Drawing A).
6. **Introduction.** Kept: the question, the assumptions, "How this differs from 'The light clock'" (reworded). Replaced: the "friends meet up for dinner" example, with a fast-train rider and a friend on the platform, so that no clock returns (§15; the twin paradox is Experiment 10). Added at the owner's request (2026-11-08): "What is a light clock?" (two mirrors, a bouncing flash, a tick; the 15 cm example), an expanded "What's really being tested" (the question; what an event and elapsed time are; the everyday assumption; "neither clock is broken") and an expanded "What happens" (a steady-speed comparison, four numbered steps, the size of 0.5c). Also added: "Your guess and the real pictures", the definition of c, "Some new words". "Experiment 2" and "Experiment 4" became the chapters' titles.
7. **Words and links.** A "Words and formulas" box (clock reading, event, elapsed time, lab, lab time, reference frame, at rest / moving, speed, c, light-second, duration, light clock, tick). Time dilation, the time dilation factor and the formula, with the worked example 10 × 0.866 = 8.660 and the difference 1.340, appear only after the Part 1 run (§12). A "Want to know more?" list of one NASA Science page. No time-dilation page is linked from the introduction (it would answer the question before the learner predicts).
8. **Results** ("Results Display"). The same lines, with a "your guess" tag and a pointer to the white mark on "What the moving clock measured", "You guessed" beside "The real time the moving clock measured", and a note "What these results tell us" (the two clock lines, the difference and the time dilation factor: what each is, what it means with the real numbers, why it matters, with no mechanism) and a "Where this comes from" line. No table: the real value is computed from the same formula a check would use, so a check-up would be circular (CLAUDE.md §14 "Reading the Results" applies only where a real reference exists).
9. **Tutor** (changes "AI Tutor Behavior"). The prompts point to the two clocks, the two bars and the white mark, and give no verdict. The explanation keeps the specification's paragraphs (the reaction line, time dilation, "At {v}c...", the formula, the shrinking-factor dial, "Your numbers" and the closing paragraph), then "Your guess, marked" (the same as, or N seconds more or less than, the moving clock's reading, and than the lab clock's; no score), then four points: (1) why the guess did not change the clocks (two kitchen timers), (2) what the bars show, (3) try it in Part 2 (0c, 0.8c, and the same speed for twice the length: the gap grows from 1.340 to 2.679 seconds but the factor stays at 0.866), (4) what comes next ("The light clock"). The reaction lines ("Great!" and "you're not alone") keep the margin of half the size of the effect; **that margin is still awaiting the owner's confirmation** (see "Implementation notes (tutor)" above). At the 0c baseline the explanation says the clocks agree; Part 1 can no longer reach it, since Part 1 is fixed at 0.5c, but the text is kept because this specification describes it.
10. **Physics module.** The model is unchanged. Added and tested: `movingClockStripScaleEnd` (twice the lab duration), `guessPositionOnBars` (the guess's position as a fraction 0 to 1, which edge it is off, and the guess minus each clock's real elapsed time), `classifyMovingClockGuess` (the tutor's close-to-actual / close-to-lab / other rule, moved out of the component) and `timeDilationWorkedNumbers` (`v²`, `1 − v²` and the factor, for "Your numbers"), with 16 new physics tests and 13 render tests (`src/components/Experiment3.test.tsx`). Tests 2,463 pass; the type check passes.
11. **Sources (fetched and read 8 November 2026, through a helper that reported their content; the agent did not read the pages itself).**

    | Idea | Source | Checked |
    |---|---|---|
    | How fast light travels (186,000 miles, 300,000 kilometers, every second) and how far it goes in a minute and a year | NASA Science, "Our Milky Way Galaxy: How Big is Space?" (published April 2019, updated April 2024). Its last line jokes that time slows down in gravity (about gravity, not moving clocks) | 2026-11-08 |
    | What a light-second is, in a plain official page | **No plain official page found** (§29 rule 3(c)). Searched 2026-11-08 (NASA, ESA, NIST). The NASA article above explains the light-year and the speed of light but not the light-second. NASA Glenn, "How 'Fast' is the Speed of Light?" was fetched and read (one undated paragraph, no light-second, no kilometres) and **not linked**. The introduction defines the light-second in its own words | 2026-11-08 |
    | What a reference frame is, in a plain official page | **No plain official page found** (§29 rule 3(c)); the gap recorded for Experiment 2 (`02-two-clocks.md`, sources) still stands | 2026-11-08 |
    | The exact speed of light (299,792,458 m/s), "the fastest speed in the universe" | NIST, "Meter" (updated May 2026). **Considered and not linked:** a 2,500-word history of measurement, harder than a first-time learner's page | 2026-11-08 |
    | A real experimental result to cite | None: the numbers come from the formula this specification gives, not from a measurement, so there is no paper to link. (Real tests of time dilation exist but are not used on this page and are not proposed here.) | 2026-11-08 |
    | The light clock's 15 cm example (30 cm per tick, about a billionth of a second) | Einstein-Online, "From light clocks to time dilation" (Max Planck Institute for Gravitational Physics; vol. 13, 2021): "at a mirror distance of only 15 centimeters... our clock would tick every billionth of a second". Read 2026-11-08 through a helper for Relativity 4 (the agent did not read it itself); added to this table on 2026-11-08 at the owner's request | 2026-11-08 |
    | 0.5c as 150,000 km every second and about 600,000 times an airliner (taken as 900 km/h) | **No source: the agent's own arithmetic** (0.5 × 300,000 = 150,000 km/s; 150,000 ÷ 0.25 km/s = 600,000). Please check | |

12. **Browser check (agent, 2026-11-08).** Part 1 and two Part 2 runs (20 s at 0.8c, then 10 s at 0c) with no console errors; the edge arrow with a guess of 25; the locked-guess note and Start over; the tutor's three questions and the explanation (the guess marked as 16.340 seconds more and 15.000 seconds more, points 1 to 4, no verdict before it); a 400 px wide frame (no horizontal overflow, the Part 2 buttons wrap). **One bug found by the owner and fixed:** the run timer could compute a slightly negative time (an animation frame's timestamp can be earlier than the moment the run began), the physics module rejected it, and the page went blank; progress is now clamped at 0.
13. **Not done, and open.**
    - The owner has not reviewed the finished page.
    - **The tutor's margin** for the reaction lines (half the size of the effect) is still awaiting the owner's confirmation. At 10 s and 0.5c the two margins meet, so only a guess outside both gets no reaction line.
    - **No plain official page found for "light-second" or "reference frame"** (see the source table; §29 rule 3(c)).
    - The airliner comparison is unsourced arithmetic (the 15 cm light-clock figure is now sourced; see the source table).
    - The closing paragraph's last sentence ("The light clock, the next chapter, shows why it happens") and tutor point 4 say nearly the same; kept as approved.
    - At 400 px the text inside the drawings is about 6 to 7 px (the drawings are 580 px wide and scale down), as in Experiment 2.
    - Not checked: other browsers, keyboard use, every guess answer and Part 2 combination, the "Other" boxes, the words box and link by eye, a real learner. The app has no dark-mode styles, so none was checked.
    - Differences from the approved draft: the track caption is a separate caption shown from the start (the draft had one caption), Part 2 opens at 20 seconds and 0.8c, and the words box's last three entries appear only after the run.

## Added detail (2026-12-06)

The same pass as Relativity 1 and 2 (`01-clock.md` §21; `02-two-clocks.md`, "Added detail"), Gravity 1 to 9, Gravitational Waves 1 to 7, Cosmology 1 to 10 and Black Holes 1 to 11, to the Gravity and Curved Spacetime 7 standard, with the owner's rule of 2026-12-06 that **the introduction must hook the learner and make them curious and excited**. The owner answered "all defaults" to the nine questions of `docs/audit/relativity-of-time-and-motion/03-enrichment-gap-report.md` and to the seven questions of `03-enrichment-draft-wording.md` (hook A with C's last sentence, the Parker picture and our ladder in the introduction and the two photographs in the guide, two new tutor points, the ladder caption's sentence kept, the CERN Courier and ESA links kept and flagged, walking as the bottom rung, the words-box entries after the run), then "yes" for part A, "go ahead with part B" and "update and commit". The earlier text, including the 2026-11-08 audit update above, stands except where this section says otherwise; where they conflict, this section wins. Commits: physics `58e19fe`, interface `abafa6b`.

**The rule for this chapter (CLAUDE.md §12).** The prediction asks how much time the moving clock will show, and the answer is the discovery. So nothing before Part 1 says or shows that a moving clock runs slow: the hook, the picture, the ladder and the seven introduction links are about **speed and scale only**. Real clock tests, which state the effect, appear only after the tutor's explanation. Tests guard this.

1. **Hook** (new, above "The question"): "**430,000 miles an hour.** That is how fast NASA's Parker Solar Probe was moving on 24 December 2024, 'faster than any human-made object has ever moved', NASA says. In kilometres, about 192 every second. Now look at the speed this experiment uses: half the speed of light, about 150,000 kilometres every second. That is about 780 times faster than the fastest spacecraft ever built." Then: it is far beyond anything we can build, send an ordinary clock off at that speed and leave an identical one behind, "Will they still show the same time? In the last chapter, two clocks that stood still did." It does not say what a moving clock does. (Option C's draft ended "a clock that does not", which would have given the answer away and was not used.)
2. **Pictures in the introduction.** NASA's **artist's concept of the Parker Solar Probe** (credit "NASA/Johns Hopkins APL/Steve Gribben", Wikimedia Commons, "NASA material is not protected by copyright unless noted"; the caption says "It is a drawing, not a photograph"). Our own **"How fast is fast?" ladder** on a "times ten" scale from 0.001 to 1,000,000 km/s: brisk walking (2.5 mph), a large airliner (roughly 600 mph), the space station (17,500 mph) and Parker's record pass (430,000 mph) in grey, this experiment's Part 1 speed in green (not amber, pink or white, which already mean something), each real mark with how many times slower it is than half the speed of light. Caption with a worked moment and two Look at / What it means / Why it matters items; "Where the real picture comes from" says the speeds are NASA's, NASA Glenn's and CDC's figures converted to kilometres by us, and that the walking speed is **a threshold for brisk walking, not a typical speed**.
3. **The airliner paragraph is re-sourced.** The 2026-11-08 text ("about a quarter of a kilometre every second ... roughly 600,000 times faster than an airliner") was the agent's own arithmetic and sat in the open items. It now says NASA says larger airliners cruise at roughly 600 miles an hour, and "about 560,000 times faster" (the module gives about 559,000). **That open item is closed.**
4. **Links before Part 1:** seven, all about speed (the existing NASA "How Big is Space?", NASA "What is a Light-Year?", NIST "Meet the Constants", NASA "Voyager 1: What Is a Light-Day", and the three pages the ladder's speeds come from), re-dated 6 December 2026. The sentence "This page has no real experimental result, so there is no paper to link" is replaced: the pages are about speed and none says what the experiment shows; real tests come after the tutor.
5. **Tutor points 4 and 5** after the existing three, and the old point 4 "What comes next" is now **point 6**. The 0c baseline explanation returns early and does not show them. **4. "Has anyone really seen this?"**: NIST's 2010 test (speeds comparable to a car at about 20 miles an hour), NASA on clocks flown round the world in opposite directions ("consistent with" the prediction), the 2014 Darmstadt ring (about one-third the speed of light, within 2.3 parts per billion), CERN on muons (about 2.2 millionths of a second, living longer when fast), with a pointer to "How Long Does a Muon Live?". **5. "Why nobody notices"**: an airliner at 600 mph is about 0.0000009 of the speed of light; half its square is about 0.0000000000004; over a year that is about 13 millionths of a second; it is a straight steady speed and leaves out gravity; "Real clocks in orbit" shows satellites. **This changes the 2026-11-08 decision that this page uses no real result**: the real tests are named in the tutor, after the explanation, and linked.
6. **"Going further"** after the explanation: seven links (NASA Goddard "Time Dilation: Experimental Evidence", NASA Space Place, NIST's 2010 release, the Darmstadt paper's arXiv abstract, CERN "History of the Muon", the CERN Courier's Farley obituary **flagged as written for physicists**, ESA's "Clocks, gravity, and the limits of relativity" **flagged as advanced**). It says no official page was read on the aircraft test, so none is linked.
7. **Field guide "Everyday speeds"**, four stops: (1) **a clock at everyday speeds**, an interactive slider (the four speeds; 1 hour, 1 day, 1 year, 10 years), with the loss in plain units ("less than one billionth of a second" for the smallest) and "your own numbers ... gravity also changes real clocks ... not a measurement of any real flight, orbit or walk"; (2) what the real tests did (the four tests, the gaps, "not meant to be ranked"); (3) two photographs, the space station (NASA/Crew of STS-132, 23 May 2010) and a Boeing 747SP (NASA via the National Archives, dated 11 May 1977, black and white), each with credit, "solely created by NASA" wording and a "where it comes from" line, the caption saying the photograph is not a measurement of that aircraft's speed; (4) how far a light-second is (the Moon about 1.3 light-seconds, 384,400 km, and 2.56 seconds at half the speed of light, **our arithmetic**). A source note flags our own words.
8. **Physics module.** Added and tested, nothing existing changed: `C_KM_PER_SECOND`, `KM_PER_MILE`, `SECONDS_PER_YEAR`, `MOON_DISTANCE_KM`, `mphToKmPerSecond`, `speedFractionOfC`, `speedRatioToHalfC`, `moonTravelSeconds`, `speedLadder()` (four rungs with sources), `timeLostPerSecond` and `timeLostOver` (written as v² ÷ (1 + √(1 − v²)), exactly equal to 1 − √(1 − v²) but keeping its digits at tiny speeds, where the plain formula is badly wrong; a test shows both), and `REAL_TESTS`. 52 tests in the file (31 new); twelve deliberate breaks, one of which first survived (the airliner's speed changed to 700 mph, because no test pinned the ladder's figures) and was fixed by a test that pins every rung. 35 render tests in `Experiment3.test.tsx` (22 new, one updated for the airliner sentence and one for the point order); thirteen deliberate interface breaks all caught, and the tiny-number threshold broken afterwards and caught. Full suite 5,715 passing in 176 files; the type check passes; the build exits 0.
9. **Sources (fetched 6 December 2026 through helper agents using a summarising fetch tool, so every quotation is an extract, not guaranteed word for word).**

   | Idea | Source | Date printed |
   |---|---|---|
   | Parker's record: "430,000 miles per hour — faster than any human-made object has ever moved" (NASA gives miles an hour only; the kilometres are our conversion) | NASA Science, "NASA's Parker Solar Probe Makes History With Closest Pass to Sun" | 27 Dec 2024 |
   | The space station, 17,500 mph | NASA, "What Is the International Space Station?" | 20 May 2025 |
   | Larger airliners "roughly 600 mph" (no airliner is named) | NASA Glenn, "Is a Mach 4 Passenger Jet Possible?" | 22 Aug 2023 |
   | "Walking briskly (2.5 miles per hour or faster)" (a threshold, not a typical speed) | CDC, "How to Measure Physical Activity Intensity" | 4 Dec 2025 |
   | The speed of light, 299,792,458 m/s; 186,000 miles (300,000 km) a second | NIST, "Meet the Constants"; NASA Science, "What is a Light-Year?" | 10 Sep 2026; 6 Apr 2026 |
   | The Moon, 384,400 km, "about 1.3 light-seconds" | NASA, "Voyager 1: What Is a Light-Day"; NASA Glenn, "'Seeing' the Earth, Moon, and Sun to Scale" | 24 Nov 2026; undated |
   | NIST's two clocks, "a car travelling about 20 miles per hour" | NIST news, 2010 | 23 Sep 2010 |
   | Lithium ions at "approximately one-third the speed of light", "within 2.3 ppb" | arXiv:1409.7951, Botermann et al., Phys. Rev. Lett. 113, 120405 (abstract page) | 2014 |
   | Clocks flown on aircraft, and muons, "consistent with" the prediction | NASA Goddard, "Time Dilation: Experimental Evidence" | 25 Feb 2005 |
   | Muons "decay after just 2.2 µs", longer when fast; "0.9994c", "0.1%" | CERN, "History of the Muon" (undated); CERN Courier, "Francis Farley 1920–2018" | 28 Sep 2018 |
   | A plain light-second page, and a reference-frame page | **No plain official page found** (§29 rule 3(c)); searched 2026-11-08 and 2026-12-06 | |
   | A real experimental result to cite | the page's own numbers still come from the formula; the real tests are named and linked in the tutor's new point 4 and "Going further" | 2026-12-06 |

   **Facts that may change:** none of these figures is expected to; NASA's Parker record may be broken by a later pass.
10. **Open (§29 rule 3(c)).**
    - **Closed:** the airliner comparison (now NASA Glenn's 600 mph); **the tutor's margin** for the "Great!" and "you're not alone" reaction lines (half the size of the effect) was confirmed by the owner's "all defaults" to question 6 of the gap report on 2026-12-06.
    - **Not read:** the NIST 2010 paper (its exact speed is unconfirmed, so the page says "about 20 miles per hour"); an official page on Hafele and Keating (only HyperPhysics, not official, was read, and none of its figures is used); a Max Planck or GSI plain page on the ring test; the CERN records behind the Farley line; the exact wording of every quotation (summarising tool).
    - **No plain official page for** "light-second", "reference frame" or a typical walking speed (CDC gives only a brisk-walking threshold).
    - **Unsourced, our own:** the ladder drawing, its ratios and "each step is ten times bigger"; the 13 millionths-of-a-second arithmetic and the small-speed rule of thumb; "everyday speeds are tiny beside the speed of light, so ordinary experience tells us very little"; the Moon-at-2.56-seconds sum; the kilometre conversions; the captions' descriptions of what the photographs show.
    - **Weaker licences:** the Parker image is an artist's concept; the two photographs' licences were read from Wikimedia Commons, which quotes NASA's policy; the 747SP photograph is a 1977 scan.
    - **Not checked:** narrow widths and dark mode (the tutor box keeps fixed light colours); keyboard use; tutor points 4 to 6 and stops 2 to 4 were confirmed in the page text but not read by eye; the new links were not opened in a second pass; the strip, bars and Part 2 code was not re-read in this pass. Sign-off of the whole audit is not recorded.


## Audit Update: opening hook style (2026-12-20)

Approved by the owner on 2026-12-20 ("approved. update specs and commit"); code in `4cd1dd1`. The hook's approved paragraphs are unchanged. It is now shown as the boxed callout that Cosmology 1 and Relativity 1 use (amber left border, light amber background), with a new title, "Faster than anything we have built", and a new source line: "Where these facts come from: NASA's Parker Solar Probe record-speed announcement (24 December 2024); our own arithmetic from the speed of light. As of December 2026." Both are new wording, approved with the rest. The source line was written from the component's code comments, not from a fresh read of the pages. Not checked: narrow widths, dark mode, other browsers.
