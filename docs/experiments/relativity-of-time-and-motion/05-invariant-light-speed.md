# Experiment 5: Why Can't Light Go Faster?

**Status: APPROVED by the project owner. The defaults proposed under "Decisions Needing Human Review" stand unless changed.**

**Implementation: built and reviewed.** The implementation notes below record how the specification was realised. Items still awaiting the owner's decision are listed at the end of "Decisions Needing Human Review".

**Rebuilt in the audit of 2026-11-09 (commits `6dbd5ba`, `f8bf738`):** the page now has four Parts, three tick bars, white guess marks and a changed layout and tutor. The sections "Learner Controls", "Prediction Activity", "Experiment Behavior" (Introductory text, Display, Run, Playback and the interface notes), "Results Display" and "AI Tutor Behavior" above describe the earlier page. Where they differ, "Audit Update (2026-11-09)" at the end wins. The owner approved only part of the new wording so far; see "Open / not checked" there.

## Overview

Experiment 4 explained time dilation using one assumption, stated by the tutor afterwards: light travels at the same speed `c` in the lab, whatever the light source is doing. It was assumed, not examined.

Experiment 5 examines that assumption. It asks: *what if light did not behave that way?* The learner is shown the same moving light clock from Experiment 4 under two different rules for how light behaves, and compares them:

- **Everyday rule:** the light's speed adds to the speed of the thing that emits it, like a ball thrown from a moving train.
- **Light's actual rule:** light travels at `c` in the lab regardless of how its source moves.

Under the everyday rule the moving clock ticks at the same rate as the rest clock, so there is no time dilation, but the light in the lab then travels faster than `c`. Under light's actual rule the light never exceeds `c`, and the moving clock's tick is longer, as in Experiment 3 and 4.

This follows the planned progression in `01-clock.md` §18 (Experiment 5: "Why Can't Light Go Faster? — Explore the role of the invariant speed of light") and `04-light-clock.md` ("builds on the role of the invariant speed of light introduced here").

**Scope note (see Decision 1).** This experiment shows what the constancy of the speed of light *does* and what would be different without it. It does not, and with the current model cannot, explain *why* nature has this rule beyond stating that it is the rule the project assumes (Einstein's postulate, as in Experiments 3 and 4).

---

## Learning Objective

After this experiment, the learner should understand:

1. Everyday intuition says speeds add: a ball thrown forward from a moving train is faster, in the ground's view, than the same throw from a train at rest.
2. If light behaved that way, the moving light clock's light would travel faster than `c` in the lab, and the moving clock would tick at the same rate as the rest clock. There would be no time dilation.
3. Light actually travels at `c` in the lab whether or not its source moves. This is what makes the moving clock's tick longer.
4. So time dilation (Experiments 3 and 4) is a consequence of the constancy of the speed of light. The two stand or fall together in this model.
5. The speed of light is therefore not just one speed among many: it is the fixed reference against which the clocks' behaviour is worked out.

---

## Physical Situation

The same two identical light clocks as Experiment 4: a rest clock, and a clock moving sideways through the lab at constant speed `v`, at right angles to the line joining its mirrors. Mirror separation `L = 0.5` light-second, so one rest tick is 1 second.

The moving clock is shown **twice**, under two rules, side by side with the rest clock (or as a switch; see Decision 4):

- **Everyday rule (Rule A):** light leaves the source with speed `c` relative to the clock. In the lab, the light's velocity is that motion combined with the clock's sideways velocity `v`.
- **Light's actual rule (Rule B):** light travels at speed `c` in the lab, whatever the clock's motion. This is the model already used in Experiment 4.

### Simplifying assumptions (all must be stated to the learner)

- Flat spacetime: no gravity, no acceleration, constant velocity only.
- Sideways motion at right angles to the mirrors (the transverse light clock), as in Experiment 4. The parallel orientation is not covered.
- Both clocks start together at one lab event, pulses emitted at the same moment.
- The lab has synchronized clocks at rest, so lab time can be assigned to events at different places (Experiments 2 to 4). Two reference frames are involved: the lab's and the moving clock's.
- **Rule A is a hypothetical.** It is presented as "what everyday intuition would predict", not as something that happens in nature. Rule B is presented as the rule the project assumes (Einstein's postulate), stated in the same way as in Experiment 4.
- In both rules, the moving clock's source and both mirrors move together sideways, as in Experiment 4.
- In both rules, light travels at `c` relative to the clock that emits it, and the moving clock's mirror separation is `L` (unchanged by the motion, since this experiment does not introduce length contraction).

### Not introduced

Velocity addition for objects other than light, any formula for combining relativistic speeds, acceleration, energy, momentum, mass, length contraction, relativity of simultaneity, experimental evidence for the constancy of the speed of light (unless approved; see Decision 6), formal terms such as "Lorentz factor" or "γ".

---

## Physics Model

Units: light-seconds, seconds, `c = 1`. Velocity `v` is a fraction of `c`, `0 ≤ v < 1`, as in Experiments 3 and 4.

### Rest clock (both rules)

```
path per tick       = 2L           = 1 light-second
tick duration (lab) = path / c     = 1 second
light speed (lab)   = c
```

### Moving clock, Rule B (light's actual rule)

Identical to `04-light-clock.md`. Reuse `runLightClockExperiment(v)` rather than recomputing.

```
tick duration (lab) = 2L / (c · √(1 − v²/c²))
path per tick       = c · tick duration
light speed (lab)   = c
```

### Moving clock, Rule A (everyday rule)

Light has speed `c` relative to the clock, going straight across the gap. The clock's frame is identical to the rest clock's, so one round trip takes the same time as at rest. The lab sees that motion plus the clock's sideways motion `v`:

```
tick duration (lab) = 2L / c                       = 1 second (same as rest)
sideways distance per tick = v · tick duration
path per tick (lab) = 2 · √( L² + (v · tick/2)² ) = √(1 + v²) light-seconds  (with L = 0.5, c = 1)
light speed (lab)   = path / tick = √(c² + v²) > c   for any v > 0
time dilation factor = rest tick / moving tick = 1   (no dilation)
```

Rule A gives a lab-frame light speed above `c`. That is the point of the experiment: the everyday rule lets light go faster than `c`, and it removes time dilation. Rule B keeps light at `c` and produces time dilation.

### Values at the preset speeds (rest tick = 1 s)

| Speed | Rule A: tick | Rule A: light speed in lab | Rule B: tick | Rule B: light speed in lab |
|-------|--------------|----------------------------|--------------|----------------------------|
| 0.1c  | 1.000 s      | 1.005 c                    | 1.005 s      | 1.000 c                    |
| 0.3c  | 1.000 s      | 1.044 c                    | 1.048 s      | 1.000 c                    |
| 0.5c  | 1.000 s      | 1.118 c                    | 1.155 s      | 1.000 c                    |
| 0.8c  | 1.000 s      | 1.281 c                    | 1.667 s      | 1.000 c                    |

### Result structure (proposed)

```typescript
interface InvariantLightSpeedResult {
  velocity: number                    // fraction of c
  mirrorSeparation: number            // L, light-seconds
  restTickDuration: number            // seconds (lab time)
  everydayRule: {
    movingTickDuration: number        // seconds (lab time)
    lightPath: number                 // light-seconds
    lightSpeedInLab: number           // in units of c; exceeds 1 for v > 0
    timeDilationFactor: number        // restTick / movingTick; 1
  }
  actualRule: {
    movingTickDuration: number        // seconds (lab time)
    lightPath: number                 // light-seconds
    lightSpeedInLab: number           // in units of c; exactly 1
    timeDilationFactor: number        // must equal Experiment 3's factor
  }
}
```

The physics lives in a new module, independent of React, like the other experiments (working name `src/physics/invariantLightSpeedExperiment.ts`).

### Implementation notes (physics)

- **Result structure.** In addition to the proposed fields, the result holds `restLightPath`, `lightSpeedRest` (in units of `c`), and `sidewaysDistancePerTick: { everydayRule, actualRule }`, which the drawings need.
- **Playback state.** `invariantLightSpeedStateAt(result, labTime)` in the same module returns each clock's own reading, pulse height, phase and sideways offset at a lab time. The rest clock keeps ticking; each moving clock is followed for its one tick and then held. The run lasts until the actual-rule clock finishes its tick, which is never shorter than the everyday-rule tick. It reuses `pulseHeightAtPhase`, which is now exported from `lightClockExperiment.ts`.
- **Tests.** Besides the required tests, a sweep checks every relationship at all 99 speeds the interface allows (0.01c to 0.99c in steps of 0.01c), and the playback state is checked against the Experiment 4 playback state.

---

## Learner Controls

- **Speed of the moving light clock**: presets 0.1c, 0.3c, 0.5c, 0.8c, or Other (0.01c to 0.99c), as in Experiments 3 and 4. The interface explains what `c` means, as before.
- No duration control: each run shows one tick of the moving clock under each rule.
- Animation playback speed is presentation only and must not change any result.

---

## Prediction Activity

Before running, the learner sees the scenario, with the two rules explained (see Introductory text):

> The moving clock moves sideways at [speed]. Under the everyday rule, light's speed adds to the clock's sideways motion. Under light's actual rule, light travels at `c` in the lab whatever the clock does. Which rule gives the longer tick for the moving clock, as measured in lab seconds?

Proposed form (see Decision 5): the learner first chooses one of *Everyday rule / Light's actual rule / Both the same*, then enters the tick durations, in seconds, they expect under each rule. START is disabled until the prediction is entered, as in Experiments 1 to 4.

Educational intent: many learners will expect the moving clock's tick to be the same under both rules (or affected by the speed in the obvious way). The comparison is designed to show that only one of the two rules produces time dilation.

---

## Experiment Behavior

### Introductory text

Before the learner predicts, the interface explains, in plain words:

- What the experiment is about and the learner's job (predict, then watch two versions of the moving clock).
- A reminder of how a light clock works and what a tick and a light-second are (Experiment 4).
- The **everyday rule**, defined with a familiar example before it is used: a ball thrown forward from a moving train travels faster, in the ground's view, than the same throw from a stopped train. The example must not bring in physics that a later experiment teaches.
- **Light's actual rule**, described only as the rule assumed by the project: in the lab, light always travels at `c`, whatever its source is doing. This is the same statement the tutor made in Experiment 4, now stated up front because the experiment compares it against the everyday rule.
- The simplifying assumptions listed above, including that the everyday rule is a "what if", not a claim about nature.

Exact wording is the owner's to approve (`CLAUDE.md` §28.1); it will be drafted from this specification and shown for review.

### Display

Three parts inside the experiment, in the same design language as Experiment 4:

1. **Rest clock** (as in Experiment 4).
2. **Moving clock, everyday rule** (seen from the lab): mirrors moving together, dashed "start" markers, light path traced, lab time and the clock's own readout.
3. **Moving clock, light's actual rule** (seen from the lab): as in Experiment 4.

Each moving clock shows its own tick counter. A light-speed readout (light's path ÷ tick, in units of `c`) is shown for each, revealed at the end, not during the run.

### Run

All pulses start together at one lab moment. Each moving clock completes exactly one round trip and the run ends when the last one returns. Both moving clocks run against the same lab time, so the different tick lengths are visible: under the everyday rule the pulse is back at exactly 1 s; under light's actual rule it is back later.

### Playback

Playback is slowed for viewing. The physical result is determined by the model, not by playback speed.

### Implementation notes (interface)

- **Layout.** The page shows the introduction, the speed controls, the prediction, START, and then the three clocks directly under START. When START is pressed, the page scrolls the clocks into view. The animation guard from Experiment 4 (progress kept between 0 and 1) is used.
- **Prediction.** START stays disabled until a speed, a choice (*Everyday rule*, *Light's actual rule* or *Both the same*) and both tick durations are entered. After START the inputs clear, the submitted prediction is kept for the results and tutor, and a new prediction is needed for the next run. Nothing checks that the choice agrees with the numbers.
- **Playback.** 2 real seconds per lab second, so a run at 0.99c lasts about 14.6 seconds. Playback speed never affects a result.
- **Clock readouts.** "Its own tick counter" was implemented as the own-time readout used in Experiment 4 (the moving clocks' own reading is lab time times the time dilation factor, so both read 1.0 second at the end of the run). Confirmed (2026-10-13, owner delegated the choice to Claude): keep this interpretation, so the readouts agree with Experiment 4.
- **Drawings.** All three panels share one scale so the light paths can be compared. The moving clocks show dashed "start" markers and the caption "Moving at [speed] (seen from the lab). Both mirrors move together. Dashed lines show where they started."
- **Introduction, in plain language.** At the owner's request the learner-facing text is written as if for a new student. In order it gives: the question; a reminder of the light clock, including that the mirrors are about 150,000 km apart (half a light-second, so one tick is exactly 1 second) and that this giant clock is used so the numbers are easy to read; the light source as "a small lamp"; a car-and-headlights picture that only asks the question; the two rules, with the everyday rule explained by a ball thrown from a moving train and labelled a "what if"; what the learner will see; the learner's job (guesses are not scored); and the assumptions, including the definitions of reference frame and lab time and the statement that, under both rules, someone riding along with the moving clock sees the light go straight up at speed `c`.
- **Chapter summary.** Experiment 5's "What you learned" is in the `chapters` list in `src/App.tsx`. Experiment 4's "What's next" line now leads into Experiment 5.

---

## Results Display

After the run, show the values only, neutrally (Predict → Experiment → Observe → Explain):

- Rest clock: light path (1.000 ls), tick (1.000 s), light speed (1.000 c)
- For each rule: light path, tick duration in lab seconds, light speed in the lab (path ÷ tick, in units of `c`), time dilation factor
- The learner's prediction versus the actual values

Explanation comes from the tutor, after the learner has observed and responded, not from the results panel. Values are shown to three decimal places, as in Experiments 3 and 4.

### Implementation notes (results)

- The results panel appears when the run ends and shows values only: the moving clock speed, a note that `c` is the speed of light and that a light-second is the distance light travels in one second, and the rest clock's and each rule's light path, tick duration on the lab's clocks, light speed seen from the lab, and (for the moving clocks) the time dilation factor, labelled "rest tick ÷ moving tick; 1 means no slowing". The light-speed readouts appear here, at the end of the run, not during it.
- The learner's prediction is shown as "you guessed … the real time was …" for each rule. The panel gives no verdict on which rule gave the longer tick; the tutor handles that comparison.
- The sideways distance per tick, shown in Experiment 4, is not shown here.

---

## Expected Observations

1. Under the everyday rule the moving clock's tick equals the rest tick, at every speed.
2. Under the everyday rule the light's speed in the lab is greater than `c` for any v > 0, and grows with `v`.
3. Under light's actual rule the light's speed in the lab is exactly `c` at every speed.
4. Under light's actual rule the moving clock's tick is longer than the rest tick, as in Experiment 4, with the same factor as Experiment 3.
5. At v = 0 the two rules give identical results.

---

## Expected Learner Understanding

The learner should be able to say: "If light's speed just added to the clock's speed, the moving clock would tick like the rest clock and there would be no time dilation, but light would go faster than `c`. Because light always goes at `c`, the moving clock has to tick more slowly instead."

---

## New Concepts Introduced

1. The everyday idea that speeds add, applied to light as a hypothetical.
2. The constancy of the speed of light as a rule with a consequence: it is what produces time dilation.
3. The comparison of two possible rules against the same clock.

New terms: none beyond "everyday rule" and "light's actual rule", which are working labels defined in the introduction (Decision 3).

---

## Relationship to Previous Experiments

- **Experiment 1:** a clock measures elapsed time along its own history.
- **Experiment 2:** synchronized clocks at rest agree; lab time can be assigned to distant events.
- **Experiment 3:** gave the size of time dilation.
- **Experiment 4:** gave the reason, assuming the constancy of `c`. Rule B here must equal the Experiment 4 result at every speed, and its factor must equal Experiment 3's.

## Relationship to Later Experiments

Experiment 6 (`06-length-contraction.md`) was chosen by the owner after this experiment. Otherwise none approved. Per `PROJECT.md` §7, later experiments must not be invented merely to fill out a roadmap. Candidate next topics (relativity of simultaneity, spacetime diagrams, the twin problem) are for the owner to raise or approve separately.

---

## Required Physics Tests

1. At v = 0: both rules give tick 1 s, light speed 1 c, factor 1, and paths equal to the rest path.
2. Everyday rule: moving tick equals the rest tick for every tested v.
3. Everyday rule: lab light speed equals `√(1 + v²)` in units of `c` and exceeds 1 for every v > 0. Path equals `√(1 + v²)` light-seconds.
4. Actual rule: lab light speed equals 1 for every tested v (within floating-point tolerance).
5. Actual rule: matches `runLightClockExperiment(v)` at every tested speed (tick, path, factor).
6. Actual rule's factor equals `runMovingClockExperiment(…, v).timeDilationFactor`.
7. For every v > 0, actual-rule tick > everyday-rule tick, and the difference grows with v non-linearly.
8. The right-triangle relation holds under each rule with its own tick: `(path/2)² = L² + (v · tick/2)²`.
9. Velocity outside 0 ≤ v < c is rejected.
10. Deterministic across repeated runs and independent of any UI or animation.

---

## AI Tutor Behavior

Follows the project's cycle and the pattern of Experiments 3 and 4. It has no pre-run step, no talking during the run, and each step after the run needs a typed answer before continuing.

- **After the run:**
  1. Observation: "Look at the two moving clocks. What is different between them?"
  2. Prediction comparison: the learner's choice and numbers versus the actual results.
  3. Conceptual question: "Under the everyday rule, how fast is the light travelling in the lab? How does that compare with `c`?"
  4. Explanation: under the everyday rule the light's speed adds to the clock's motion, so the light gets a faster path, the tick stays the same, and light exceeds `c`; under light's actual rule light stays at `c`, so the longer diagonal path takes longer, which is time dilation. So the constancy of the speed of light is what makes moving clocks run slow, in this model.
- The tutor must say plainly that the everyday rule is a hypothetical, and that the constancy of the speed of light is the project's stated assumption, as in Experiment 4. It must not present it as derived here.
- The tutor must not add physics beyond this specification. It must not claim experimental evidence unless the owner approves it (Decision 6).
- The tutor must not answer the title question ("why can't light go faster?") with more than this specification supports (Decision 1).

### Implementation notes (tutor)

- The tutor appears after the run finishes and moves through the four steps above, each needing a typed answer before continuing. It has no pre-run step, matching Experiments 1 to 4, and it gives no reaction to the prediction, because the specification defines none.
- Question wording: (1) "Look at the two moving clocks. What is different between them?" with a hint to look at the light's path and the tick lengths; (2) the learner's choice and guesses beside the real times, then "What do you notice…?"; (3) "Under the everyday rule, how fast was the light going… faster than c, slower than c, or exactly c?"
- The explanation is a numbered walk-through using the run's real numbers: (1) what stayed the same, since both moving clocks show 1 second per tick on their own displays; (2) the everyday rule, with the light carried sideways and travelling faster than `c`, so the tick matches the rest tick and there is no time dilation; (3) light's actual rule, where the light stays at `c`, cannot make up the longer path by going faster, so the tick takes longer, with the factor shared with Experiments 3 and 4; (4) the big idea, that in this model time dilation follows from light always travelling at `c`; (5) two things to remember, that the everyday rule is only a "what if" and that constant light speed is the assumed rule, so the experiment shows what follows from it and does not explain why light behaves this way.
- **Simple math (added 2026-09-26, at the owner's request, per `CLAUDE.md` §15).** A "Working the numbers" paragraph was inserted into step 2 (the everyday rule), between the sentence naming the everyday-rule light speed and the sentence about the tick duration. It walks through the same real-number diagonal-path arithmetic as Experiment 4 (the mirror separation, half the sideways distance, and the resulting diagonal and round-trip path lengths — all concrete numbers, no algebra), then divides that round-trip path by the unchanged tick duration to show, arithmetically, why the everyday rule's light speed exceeds `c`. This experiment's tutor already contained a daily-life example (the ball thrown from a moving train, required by the Introductory text section above) and substituted real numbers throughout its explanation, so no further addition was needed there. `everydayLightPath`, `everydaySidewaysDistancePerTick`, and `mirrorSeparation` were added to `Experiment5Tutor`'s props (already present on `InvariantLightSpeedResult`) to support this.

---

## Decisions Needing Human Review

1. **Does this answer the title question?** The title, "Why Can't Light Go Faster?", asks why light is limited to `c`. This draft shows what the *rule* does (it removes the everyday rule's faster-than-`c` light and produces time dilation), not why nature has it. Options: (a) keep the title and this framing; (b) rename to match the content (for example, "What If Light's Speed Just Added?"); (c) add a second part that shows a speed limit for objects, which needs relativistic velocity addition, which is new physics (see Decision 2).

   **Decision (owner): keep the title and this framing (option a).**
2. **Alternative directions.** (i) A speed-limit experiment that adds speeds relativistically: it needs the relativistic velocity-addition formula, not yet approved. (ii) Pushing an object faster and faster: it needs acceleration, energy and momentum, all currently excluded. This draft avoids both. Confirm that avoiding them is right.
3. **Working labels.** "Everyday rule" and "light's actual rule" are my labels. Alternatives: "speeds add" and "light stays at `c`". Owner to choose or replace.
4. **Layout.** Three clocks at once (rest, everyday, actual), or one moving clock with a rule switch and run once per rule? Three at once shows the contrast in a single run; a switch is simpler but asks the learner to remember the first result.
5. **Prediction form.** One choice plus two numbers, one choice only, or one number? The draft proposes a choice then numbers to make the learner commit to a reason first.
6. **Evidence.** Should the tutor or introduction mention that experiments support the constancy of the speed of light? The draft says no, to avoid claims the specification does not contain. Owner to decide.
7. **Physical realism of Rule A.** In the everyday rule, the light's velocity in the lab is the clock's velocity combined with `c` relative to the clock. This is a simple, explicit hypothetical. Confirm that presenting it as "what everyday intuition would predict" is acceptable, and that no historical claim (for example, a named earlier theory) is added.
8. **Mirror separation and single tick.** Reuse `L = 0.5` light-second and the one-tick run from Experiment 4. Confirm.
9. **Chapter summary.** Done: the "What's next" line for Experiment 4 in `src/App.tsx` now points to Experiment 5, and Experiment 5 has its own summary, which says these are all the experiments for now.

### Open items after implementation

- **Summary timing.** Resolved: at the owner's request, the chapter summary (for every chapter) now appears only after the learner reaches the tutor's explanation.
- **Title versus content.** Resolved: the owner decided to keep the title "Why Can't Light Go Faster?" (Decision 1). The tutor still says plainly that the experiment does not explain why light behaves this way.
- **Own-time readout.** Resolved (2026-10-13): the own-time readout stays as implemented, matching Experiment 4.
- **Layout at extremes.** Resolved: the chapter layout is responsive, and at high speeds (more than 2.5 light-seconds of sideways travel per tick, about 0.93c and above) the three clock panels stack and are drawn in a wider box so they stay readable. The shared scale is kept, so the light paths remain comparable. Experiment 4 uses the same approach. In a very narrow window at such speeds the drawing is still small.

---

## Success Criteria

1. The physics model implements both rules and matches Experiments 3 and 4 for the actual rule.
2. Learner predicts before running; START requires a prediction.
3. The display makes both moving clocks' paths, ticks and lab light speeds clearly comparable.
4. Results are shown neutrally, then explained by the tutor after the learner responds.
5. The learner can say that, without the constancy of the speed of light, there would be no time dilation in this model, and light would exceed `c`.
6. The experiment states that the everyday rule is a hypothetical and that the constancy of the speed of light is an assumption, not something derived here.

---

## Audit Update (2026-11-09)

Built to `docs/audit/relativity-of-time-and-motion/05-draft-wording.md` ("all defaults" from the owner on 2026-11-09 to the thirteen questions in `05-gap-report.md`). This section records what the page now does; where it differs from the text above, this section wins. **Approval is partial:** the owner approved the introduction before the prediction choices and the bars caption on 2026-11-09. The rest of the wording has not been approved line by line (see "Open / not checked").

**What the page now does**
- **The page in four Parts.** Part 1 (amber): the two kinds of guess, **START** (the button keeps its name here) and the three light clocks, with the moving clock fixed at 0.5c (`PART1_VELOCITY`). Part 2 (pink): the speed (0.1c, 0.3c, 0.5c, 0.8c or "Other" from 0.01c to 0.99c, opening at 0.8c; no 0c), a "Run your speed" button, a drawing that follows the speed and "Runs so far". Part 3 (teal): the results. Part 4 (blue): the tutor. The introduction, the "Want to know more?" list and a collapsed "Words and formulas" box sit above Part 1.
- **Parts 2, 3 and 4 appear when Part 1's run has finished** (`onComplete` fires then). Parts 3 and 4 also need the locked guesses.
- **Three light clocks, labelled on the canvas.** "Rest clock: at rest in the lab", "Moving clock, light's actual rule: seen from the lab" and, in violet, "IMAGINED: moving clock, everyday rule, seen from the lab", with the top and bottom mirrors, the pulse and its path drawn. All three share one scale.
- **Three tick bars (new), shown when the run ends.** One bar each for the rest tick (blue), the everyday-rule tick (violet, labelled IMAGINED) and the actual-rule tick (amber). Part 1's scale runs from 0 to twice the rest tick (2 s); Part 2's drawing uses twice the actual-rule tick, so it follows the speed.
- **White guess marks (Predictions and the Real Results).** Each tick guess is a white dot on its bar, joined by a line to a YOUR GUESS box ("(off the scale)" if it falls outside). The choice (everyday, actual or both the same) has no size, so it is a white marker tag beside the bars, and the caption says it is only a marker. The marks never move a bar. The guesses are shown again beside the results. Part 2 has no white marks.
- **Imagined rule in violet.** The everyday rule is drawn in violet and labelled "IMAGINED" on the clock and on its bar, in the results block and in the words box. Under the pictures a "Where the real picture comes from" line says it is calculated here, not measured, except the violet clock and bar, which are imagined for the question.
- **Start over, not Change prediction.** "Start over" is always visible and greyed until there is something to clear and while a run plays. The guess is locked after START ("Your prediction is locked while you try other speeds. To change it, press Start over.").
- **Captions.** The clock panels caption has a rewritten "When the run ends" item, now a short list: the rest clock keeps ticking, each moving clock makes one tick and freezes, the two moving clocks finish at different moments (two runners on tracks of different length), and the run ends when the slower one finishes. The bars caption explains the three readings, each colour and the white marks, with a worked moment from the module and "what to look for" items in the three parts.
- **Introduction.** Reworded step by step, uses the chapters' titles, keeps the specification's order and its statement of light's actual rule before the prediction, and adds the statement that guesses never change the pictures or tables and that the speed in Part 2 does.
- **Results (Part 3).** Speed, then a block each for the rest clock, the everyday rule (imagined) and light's actual rule (path, tick, light speed seen from the lab, time dilation factor), the guesses with tags, and a "What these results tell us" note. No check-up table and no setting-following table (every number comes from the geometry in this specification; there is no reference to compare with).
- **Tutor.** Three questions (observe, compare, conceptual) that point to the white marks by name and give no verdict. The explanation: what stayed the same, the everyday rule, working the numbers (from the module), light's actual rule, the big idea, two things to remember, **your guesses, marked (no score)**, then four numbered points: 1 why your guesses did not change the clocks (two kitchen timers), 2 what the bars show, 3 try it in Part 2 (0.1c, 0.8c and 0.99c numbers from the module), 4 what comes next. It still does not explain why light behaves this way.
- **Words and formulas** (collapsed): light clock, tick, mirror, light source, light pulse, light-second, lab seconds, lab time, reference frame, at rest / moving, sideways, c, everyday rule, light's actual rule, "what if" (imagined), time dilation factor, postulate, and one formula, speed = distance ÷ time. The formulas for the two rules' ticks are left out so the box gives no answer.
- **Physics module** (`src/physics/invariantLightSpeedExperiment.ts`, tested): the model is unchanged; added `tickBarsScaleEnd`, `guessPositionOnTickBars`, `choiceMarker` and `everydayHalfTripNumbers` (with the types `RuleChoice`, `Rule`, `GuessOnTickBars`, `ChoiceMarker`, `EverydayHalfTripNumbers`). The file has 32 tests (21 original plus 11 new). Components: `Experiment5.tsx`, `Experiment5Pictures.tsx` (clock panels, bars and captions), `Experiment5Tutor.tsx` (with the exported `Experiment5Explanation`); `Experiment5.test.tsx` has 16 render tests.

**Links** (read on 2026-11-09 through a helper agent, which returned summaries, not raw text; see the draft wording, section 2)
- Shown from the start: NASA Science, "Our Milky Way Galaxy: How Big is Space?" (updated April 2024); NASA Glenn, "Relative Velocity - Ground Reference" (May 2021; about wind and airspeed, not a ball thrown from a train, and says nothing about light); NASA ISTP Stargazers, "Lesson 23: Frames of Reference: The Basics" (2004).
- Held back until the tutor has explained (both pages say which rule gives the longer tick): Einstein Online, "From light clocks to time dilation" (2021) and "Elementary Tour, part 4: The speed of light" (no date found), both Max Planck Institute for Gravitational Physics.
- Gaps recorded (§29 rule 3(c)): no NASA, ESA, CERN or NIST page stating Einstein's postulate was found (a NASA page, "How to Travel at (Nearly) the Speed of Light", 2019, was fetched and does not state it); the owner's answer was not to link the 1905 paper; no official page found for a ball thrown from a moving train (a San Jose State page returned 404 and a HyperPhysics page gave a certificate error, so neither is linked); no plain official page found for the light-second; the experiment has no real result of its own, so no paper is linked.

**Facts that may change**
- The links and their dates, above.
- The light speed, about 300,000 km every second, used in the words box and results notes, and the mirror gap quoted for a real light clock (15 cm, about a billion ticks a second), which the draft wording sources to Einstein Online.
- The statement that the constancy of the speed of light is an assumption of this course; the page does not claim an experiment supports or refutes it.

**Open / not checked**
- **Wording approval.** On 2026-11-11 the owner approved the rest of the wording ("wordings approved", a blanket approval in chat, with no line-by-line re-read recorded). Before that, only the introduction before the prediction choices and the bars caption were approved by the owner (2026-11-09). The other introduction text, the other captions (including the reworded "When the run ends" list of 2026-11-10), the results notes, the tutor wording, the words box and the links' descriptions were not approved line by line (§28.1); they are now covered by the 2026-11-11 approval. The specification above is not changed to match until the owner says so (§28.2).
- **Sources not compared.** The helper returned summaries of the five link pages; the quotes were not compared with the pages in a browser by the agent. The Einstein Online pages are held to be a plain source for the postulate, but they come from a Max Planck institute, not NASA, ESA or CERN; that is the owner's call.
- **Not viewed:** the page at narrow widths (the narrow width was not checked), other browsers, keyboard use and a real learner. The browser check on 2026-11-09 (Chrome, by the agent) covered Part 1's run, Part 2 at 0.8c and 0.99c (stacked layout), the tutor flow and the after-tutor links; the owner has not reviewed the page.
- Older specification text (the speed control above START, "Both the same" as a choice label, "the inputs clear after START", the "Layout at extremes" note) is left as written above.

## Tutor Addition (2026-11-25): the two-triangle figure and a corrected sentence

Drafted in chat from the review of the Relativity chapter ("would pictures or detail help?", 2026-11-25) and approved by the owner ("go ahead as drafted"). It follows from Experiment 4's right-triangle figure (`RightTriangleFigure` in `LightClockWhy.tsx`, fixed at the 0.6c worked example), which this experiment's tutor did not have for its own two rules.

1. **A correction.** "Working the numbers" said the clock's sideways slide is "the same as under light's actual rule, since both rules move the clock the same way". That is wrong: the clock's speed is the same under both rules, but the ticks differ (1.000 s under the everyday rule, 1.155 s under light's actual rule at 0.5c), so the slide per trip up is 0.250 under the everyday rule and 0.289 under the actual rule. The sentence now reads "…0.250 light-seconds sideways (the clock's speed is the same under both rules, but this tick is shorter than the one under light's actual rule, so the clock slides a little less: 0.289 there)."
2. **A new paragraph and figure in the explanation,** after "Light's actual rule" and before "The big idea" (so after the run and the learner's guesses; nothing is shown before): "The two rules, side by side. Here are the two rules for one trip up the clock, as the lab sees it. Each makes a right triangle: a triangle with one square corner. Its long side, opposite the corner, is the diagonal, and it is the path the light follows." Then `TwoTrianglesFigure`: two right triangles on one scale, the violet one for the everyday rule (imagined) and the amber one for light's actual rule, each with the three sides labelled on the picture (the flash rises, the clock slides sideways, the diagonal), a square-corner mark, the two end points, and two lines under it with the round trip, the lab time and the light's speed in the lab. At 0.5c (Part 1's speed): rise 0.500 in both; slide 0.250 and 0.289; diagonal 0.559 and 0.577; round trip 1.118 light-seconds in 1.000 s = 1.118c, and 1.155 light-seconds in 1.155 s = 1.000c. No white is used (white means a guess only).
3. **`TwoTrianglesCaption`:** "Where the real picture comes from" (calculated here from the speed and this page's light clock; measured: nothing; imagined: the light clock and the everyday rule); "How to read this drawing" (every element named, right triangle and diagonal defined, units defined); a worked check of the rule from "Why time dilation happens" for both triangles (0.2500 + 0.0625 = 0.3125; 0.2500 + 0.0833 = 0.3333, rounded); and three "what to look for" items in Look at / What it means / Why it matters form: the rise is the same under both rules (so any difference comes from the other two sides); both diagonals are longer than a trip straight up; the speed line, where the everyday rule needs 1.118c to finish in the same tick and light's actual rule stays at 1.000c and takes longer.
4. **New tested physics functions** in `src/physics/invariantLightSpeedExperiment.ts` (the existing ones unchanged): `actualHalfTripNumbers` (with the type `HalfTripNumbers`), `triangleSquaresOf` and the interface `TriangleSquares`. Five new tests in `invariantLightSpeedExperiment.test.ts` (the 0.5c numbers; the right-triangle rule and "round trip ÷ moving tick = 1c" at every allowed speed; the same rise but a longer slide and diagonal under the actual rule; the degenerate v = 0 case; the squares at 0.5c) and five new render tests in `Experiment5.test.tsx` (placement and wording; absent from the tutor's questions; the numbers at 0.5c and the three-part look-for items; no white and no "NaN" at seven speeds; the corrected sentence). 58 tests pass in the two Experiment 5 test files.
5. **Narrow widths:** the figure carries the shared `narrow-scroll` class (a 520 px minimum width in a sideways-scrolling box); in a 400 px frame the page does not overflow and the smallest label is 8.7 px.
6. **Checked in Chrome on 2026-11-25 (agent, about 1,295 px and a 400 px frame):** Part 1's run with the guess "Light's actual rule" (1 s and 1.155 s), the tutor's three questions, and the explanation: the corrected sentence, the lead-in, the figure with the right numbers (two label clippings at the right edge and an overlap of the footer note were found and fixed), "Where the real picture comes from", and the caption. **Not checked:** the other guesses and speeds in Part 2 (the figure appears only for Part 1's run at 0.5c), the figure on screens between 400 px and 850 px, keyboard use, other browsers, a real learner.

---

## Added detail (2026-12-07)

The same pass as Relativity 1 to 4 (`01-clock.md` §21; `02-two-clocks.md`, `03-moving-clock.md` and `04-light-clock.md`, "Added detail"), to the Gravity and Curved Spacetime 7 standard, with the owner's rule of 2026-12-06 that **the introduction must hook the learner and make them curious and excited**. The owner answered "all defaults" to the ten questions of `docs/audit/relativity-of-time-and-motion/05-enrichment-gap-report.md` (including decision 3, sourced evidence points pointing to Evidence and Imagination 3, which settles this specification's Decision 6 as **yes, after the tutor's explanation only**, and decision 6, a line-by-line re-read of the page) and "all defaults" to the nine questions of `05-enrichment-draft-wording.md`, then "approved" after reviewing the built page. The earlier text, including the 2026-11-09 audit update and the 2026-11-25 tutor addition above, stands except where this section says otherwise; where they conflict, this section wins. Commits: physics `055630c`, interface `82fee90`.

**The rule for this page (CLAUDE.md §12).** The learner predicts which rule gives the longer tick and the two ticks at 0.5c. Before Part 1 nothing says which rule gives the longer tick, that the everyday rule gives 1.000 s, that light's actual rule gives 1.155 s, or the everyday rule's 1.118c. Anything that states what nature does to a moving clock, or that the rule has been tested, comes after the tutor. Tests check that the page before the run contains none of "1.155", "1.118", "1.667", "Two rules, one dial", "Going further", "Interferometer" or "Michelson", and that the hook contains none of those numbers, "longer tick" or "time dilation".

1. **Hook** (new, above "The question"): "**A ball and a beam.** Throw a ball forward from a moving train, and to someone on the platform it goes faster than the same throw from a standing train: the train's speed is added. Light is different. NIST says 'the speed limit in the universe is the speed of light', and Einstein Online says that it is 'the only speed that is … independent of the observer'. Nothing you do to a lamp makes its light any faster." Then: "**So why would a clock care?** In the last chapter a moving light clock ticked more slowly, and we took light's rule on trust. This chapter asks what would happen if we did not: if a moving lamp *could* give its light an extra push, as the train gives the ball. Same clock, two rules, and you will guess how they differ." (Option A.)
2. **Pictures in the introduction.** Our own **"How speeds add in everyday life"** drawing (metres every second, seen from the platform): a ball thrown at 20 m/s from a standing train (20 on the platform); the same throw from a train moving at 30 m/s (30 + 20 = 50); thrown backward from that train (30 − 20 = 10, so it still moves forward); and, in violet and labelled IMAGINED, a flash of light given the train's speed as well (299,792,458 + 30 = 299,792,488 m/s, only 30 more, about 1 part in 10 million). The three grey rows share one scale; the violet row is not to scale (about 6 million times longer than the longest grey row). Full caption (worked moment; two three-part look-fors; "Where the real picture comes from": the speeds are our own examples and calculated, the violet row imagined, the speed of light exact per NIST). **A photograph of Albert Einstein at the Bern patent office, 1904 or 1905** (Lucien Chavan, 1868 to 1942; Wikimedia Commons "Einstein patentoffice.jpg", tagged public domain: author died 1942, published before 1931; ETH-Bibliothek Zürich holds it; resized from 4360 × 5699 to 765 × 1000 px). The caption says the file's own embedded data reads "Copyrighted", which conflicts with the Commons tags.
3. **A correction to the approved draft.** The draft said a ball thrown backward at 20 m/s from a 30 m/s train is seen at "−10 m/s, the other way". That is wrong: it moves forward at 30 − 20 = 10 m/s. The built page, the module (`everydaySpeedExamples`) and a test use 10; a deliberate break with the old sum is caught.
4. **Wording changes from the line-by-line re-read (owner's decision 6), all by default:** **R1** Step 2's sentence on a 15 cm clock now reads "A smaller clock ticks faster: Einstein Online's example, with the mirrors only 15 centimetres apart, ticks about a billion times a second (the last chapter's drawing shows four sizes)"; **R2** the Part 2 caption's typed "1.005 s" and "1.667 s" now come from `runInvariantLightSpeedExperiment(0.1)` and `(0.8)` (CLAUDE.md §9), pinned by a test; **R3** the after-tutor links are re-read and re-dated; **R4** the NASA Stargazers link is dropped (it uses vector algebra and Newton's laws; its description as "a plain explanation" was wrong); **R5** "Two things to remember" adds "(experiments have tested it; see point 4)". R6 to R8 (the "tutor will ask you" note, the headlight scene and the "Postulate" word) are unchanged. The blanket approval of 2026-11-11 is replaced by the owner's on these sections.
5. **Links before Part 1:** six, replacing the three: NASA Science "How Big is Our Galaxy, the Milky Way?" (replaces the old "Our Milky Way Galaxy: How Big is Space?" address, **not re-fetched**), NASA Glenn "How 'Fast' is the Speed of Light?", NIST "Meet the Constants", NIST "Meter", NASA Glenn "Relative Velocity - Ground Reference" (**kept, flagged**: about wind and airspeed, "says nothing about light") and the Einstein Online dictionary page "inertial observer" (with its "reference frame" entry, **labelled more technical**). The note says no plain official page was found for a ball thrown from a moving train. **Words box:** "Metre" before the run (since 1983 the distance light goes in 1/299,792,458 of a second; NIST); "Interferometer" and "Michelson and Morley's experiment" only after the tutor has explained.
6. **Tutor points 4 and 5** after the existing three; the old point 4 "What comes next" is now **point 6**. **4. Has anyone tested this?** Michelson and Morley (1887) sent one set of light beams along the Earth's motion and another across it; AIP: "No difference could be found." That tested whether light's speed depends on the Earth's own motion; a test with light from a fast-moving *source* is the CERN experiment in "Can speeds simply be added?" (Evidence and Imagination), and the real tests of clocks are in "A moving clock". AIP: only after lasers did it become easy to show "beyond reasonable doubt that the speed of light is invariable"; NASA Goddard: "verified over and over by experiment", and "not definitive proofs … but strong indications". **5. A speed we fixed.** In 1983 the metre was defined from the speed of light; NIST: this "locked the speed of light at 299,792,458 meters per second"; "that is a fact about measuring units: it does not by itself say *why* nature has this rule".
7. **"Going further"** after the explanation: five links (Einstein Online "From light clocks to time dilation" and "Elementary Tour, part 4", NASA Goddard "Ask an Astrophysicist: Relativity", NASA Goddard's dictionary entry "special relativity", AIP "Michelson and Morley's experiment"), each saying what it states; it says the addition rule, Fizeau and the CERN test are in Evidence and Imagination 3. **Field guide "Two rules, one dial"**, four stops: (1) **a graph** of one tick against speed from 0 to 0.99c (violet flat at 1 s, amber rising, the rest clock's 1 s lying under the violet line, pink dots for the learner's speed, the pink label fixed at the top left) with a pink slider, both ticks and the light's speed under each, and a full caption; (2) a speed we fixed (NIST "Meter"; one metre takes about 3.3 billionths of a second, our sum); (3) a test that found nothing (AIP, and the 1887 apparatus photograph); (4) where this goes next. A source note lists our own words.
8. **The 1887 photograph** ("Michelson morley experiment 1887.jpg": author "Case Western Reserve University", circa 1887, source a third-party site; the Commons page says it is in the public domain in the United States and "might not be in the public domain outside of the United States"; 742 × 432 px, used unchanged). The caption says the licence is weaker, the source third-party and the picture small, and that what it shows is our reading (the Commons page does not say).
9. **Physics module** (`invariantLightSpeedExperiment.ts`; existing functions and results unchanged). Added and tested: `everydaySpeedExamples`, `lightExtraFractionOfC`, `tickCurve`, with `TRAIN_SPEED` (30) and `THROW_SPEED` (20). 12 new tests (47 in the file); of 13 deliberate breaks, 12 are caught and the survivor ("steps 0 allowed") is an equivalent mutant (zero steps still throws the same error, through a NaN speed). `Experiment5.test.tsx` now has 32 render tests (11 new and 4 updated); twenty deliberate breaks caught. Full suite: 176 files, 5,760 tests; type check and build clean.
10. **Four layout bugs found in Chrome and fixed:** in the everyday-speeds drawing the "= 50 on the platform" label clipped at the right edge, the backward row's "train 30" and "thrown back 20" labels overlapped, the "IMAGINED" label ran into its box and the footer note was cut off (the canvas is now 720 px wide); on the graph the pink speed label collided with the amber label at high speeds (it is now fixed at the top left), and the "rest clock" note sat on the axis. The tests could not see any of these.
11. **Sources (read 7 December 2026 through helper agents using a summarising fetch tool, so every quotation is an extract, not guaranteed word for word).**

   | Idea | Source | Date printed |
   |---|---|---|
   | "the speed of light from a uniformly moving source is always the same, regardless of how fast or slow the source or its observer is moving"; "nothing can go faster than the speed of light" | NASA Goddard, "Imagine the Universe!" dictionary, Q to Z page (two lines of the "special relativity" entry read) | page updated 25 Sep 2020 |
   | The rule, the result for clocks, and "verified over and over by experiment"; "not definitive proofs" | NASA Goddard, "Ask an Astrophysicist: Relativity" (only the first 39,403 characters word for word) | answers 1997 to 2005 |
   | "independent of the motion of the light source"; "the only speed that is … independent of the observer and thus absolute"; "its clocks run more slowly than mine" | Einstein Online, "Elementary Tour, part 4: The speed of light" (read through a helper; it prints "kilometres per second" for the speed of light, which is not copied) | none |
   | The metre redefined in 1983; "locked the speed of light at 299,792,458 meters per second" | NIST, "Meter" | updated 28 May 2026 |
   | "The speed limit in the universe is the speed of light"; "Nothing in the cosmos … can travel faster than c" | NIST, "Meet the Constants" | updated 10 Sep 2026 |
   | "No difference could be found"; "beyond reasonable doubt that the speed of light is invariable" | AIP, "Michelson and Morley's experiment" (the year appears only in an image credit) | © 1996 |
   | The photograph's author, date and licence | Wikimedia Commons, "Einstein patentoffice.jpg" | 1904 or 1905 |
   | The apparatus photograph's author, date and licence | Wikimedia Commons, "Michelson morley experiment 1887.jpg" | circa 1887 |
   | A ball thrown from a moving train | **No plain official page found** (§29 rule 3(c)); NASA Glenn's page is about wind and airspeed | |
   | The 1887 result on APS's page | **not read** (HTTP 403) | |

   **Facts that may change:** the pages' wording and addresses. Nothing else on the page depends on the date: the speed of light is exact.
12. **Open (§29 rule 3(c)).**
    - **Closed:** the specification's Decision 6 (evidence), as above; the hard-coded Part 2 numbers; the stale 15 cm sourcing; the blanket approval of 2026-11-11.
    - **Partly closed:** the postulate (NASA Goddard's dictionary and Q and A, only parts read, linked after the tutor).
    - **Still open:** no plain official page for a ball thrown from a moving train; "light-second" only through the NASA "light-time" page (Relativity 4); the APS page and Einstein's 1905 paper not read or linked; the old NASA "How Big is Space?" address not re-fetched; all quotations read through a summarising tool; Einstein Online's pictures are © and not copied.
    - **Weaker licences:** the Einstein photograph's embedded data says "Copyrighted" against its public-domain Commons tags; the Michelson and Morley photograph's licence is US-only, its source third-party and its resolution 742 × 432.
    - **Our own words, not from a page:** the train drawing and its rows; "nobody could tell the two rules apart at everyday speeds"; the 1/299,792,458 s sum; the "Two rules, one dial" graph and sentences; "that is a fact about measuring units"; the distinction that Michelson and Morley tested the Earth's motion and not a moving source; the interferometer definition; R1 and R5.
    - **Not checked:** narrow widths (the everyday-speeds drawing is 720 px wide), dark mode (the tutor box keeps fixed light colours), other browsers, keyboard use, a real learner; not every link was opened.


## Audit Update: opening hook style (2026-12-20)

Approved by the owner on 2026-12-20 ("approved. update specs and commit"); code in `4cd1dd1`. The hook's approved paragraphs are unchanged. It is now shown as the boxed callout that Cosmology 1 and Relativity 1 use (amber left border, light amber background), with a new title, "A ball, a beam and a speed limit", and a new source line: "Where these facts come from: NIST's and Einstein Online's pages on the speed of light. As of December 2026." Both are new wording, approved with the rest. The source line was written from the component's code comments, not from a fresh read of the pages. Not checked: narrow widths, dark mode, other browsers.
