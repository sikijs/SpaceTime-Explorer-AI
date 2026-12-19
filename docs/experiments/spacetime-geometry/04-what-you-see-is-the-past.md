# Experiment 4 (Spacetime Geometry): What You See Is the Past, Where a Moving Object Is Versus Where It Looks to Be

**Status: APPROVED by the owner on 2026-10-14, with all ten "Decisions Needing Human Review" taken on their defaults. Built, tested, complete-flow tested and finally reviewed on 2026-10-14; the owner approved the differences from this specification listed under "Implementation Notes" on 2026-10-14.** Proposed by Claude per `CLAUDE.md` §23 Stages 1 to 3 on 2026-10-14. The owner approved all learner-facing wording (§28.1) on 2026-10-14 ("wording approved"), covering the introduction, both captions, the prediction, the results, the tutor and the chapter summary, as they stand in the components; the wording drafted in this specification was superseded by it. The word "spaceship" replaced "ship" throughout at the owner's request (2026-10-14), in this specification as well as in the interface.

**Later passes.** Audit Update of 2026-11-25 and the Gravity 7 pass of 2026-12-02 (tutor points 7 to 10 with a Hubble picture of the M87 jet, a "Going further" list; see the end of this file). Where they differ from the sections above, the later passes win.\n\n**Group:** "Spacetime Geometry: What Is Real, What Is Seen". Specifications for this group live in `docs/experiments/spacetime-geometry/`. This is the fourth item of the roadmap in `01-the-interval.md`, which is approved as a direction only ("What you see is the past. What a fast object looks like versus where it is measured to be, using the light cone.").

---

## Overview

The first three experiments of this group were about what is **measured**: the times, distances and order of events as an observer works them out from their own ruler and synchronized clocks, after allowing for the time light takes to travel. Experiment 3 said so plainly in its last paragraph: "That is not what they would see with their own eyes, because light takes time to arrive: a later experiment returns to that." This is that experiment.

The new idea is one thing: **what you see is the light that reaches you now, and that light left the object earlier. So a moving object is not where it looks to be, and its image can seem to move at a different speed from the object itself.**

The situation is a spaceship flying straight toward the lab, or straight away from it, at a steady speed. An observer in the lab has a telescope. The lab can work out where the spaceship really is at every moment, using its ruler and its synchronized clocks. The telescope shows where the spaceship *looks* to be at every moment. The two are different, and the difference is not small:

- A spaceship coming **toward** the lab looks like it is moving **faster** than it really is. At 0.6 of the speed of light it looks like it is moving at 1.5 times the speed of light.
- A spaceship going **away** looks like it is moving **slower** than it really is. At 0.6 of the speed of light it looks like it is moving at 0.375 of the speed of light.

The learner picks a direction and a speed, predicts whether the spaceship's image will look faster, slower or the same, and runs the experiment. A spacetime diagram (the kind from Experiment 3, with time upward and position sideways) shows the spaceship's path. At each moment of the run, the light cone of the lab's "looking" event is drawn going **down** into the past, and the place where it crosses the spaceship's path is the spaceship's **seen** position. A second picture plots **where the spaceship is** and **where it looks to be**, against the lab's clock, so the two slopes can be compared directly.

An honest limit, stated to the learner and not hidden: **this effect comes only from light taking time to travel. It would be the same in a world with no relativity at all.** It is here because "seen versus measured" is the idea the group's later experiments (aberration, the Doppler effect, a fast object looking rotated) all depend on, and because it uses the light cone the learner already knows, now pointing into the past.

---

## Learning Objective

After this experiment, the learner should understand:

1. What an observer sees at one moment is the light that reaches them at that moment, and that light left the object **earlier**. What an observer *sees* is not what is happening to the object *now*.
2. The set of events whose light reaches an observer at one moment is the observer's **past light cone**: the same cone as in Experiment 2, but pointing back in time. The place where the past cone crosses the object's path is where the object looks to be.
3. For a spaceship coming toward the lab, light from later positions has a shorter trip, so it arrives closer together in time, and the spaceship's image looks faster than the spaceship. For a spaceship going away, the opposite: the image looks slower.
4. An image that looks faster than light does **not** break the speed limit. The spaceship's real speed, as measured by the lab, is below the speed of light. The "speed of the image" is how fast the place where the spaceship *looks* to be is changing, and nothing and no signal travels along it.
5. (A short remark, not a demonstration.) This difference between seen and measured is not the Lorentz transformation. It comes only from the travel time of light. Later experiments add effects that really are relativistic.

---

## Physical Situation

### Reused

- Flat spacetime, no gravity, constant velocities (as in the earlier experiments).
- Units: `c = 1`, time in seconds, distance in light-seconds.
- The lab, with an observer at position 0 (the "eye"), and its ruler and synchronized clocks. "Measured" means what the lab works out, as in Experiment 3.
- The spacetime diagram of Experiment 3: position sideways, time upward, the lab's clock line, event positions drawn as squares.
- The light cone from Experiment 2, now also drawn pointing down. The two edges of the cone are paths of light, at 45 degrees (1 light-second per second).
- `classifyEventPair` from `src/physics/lightCones.ts`, to check that a seen event and the looking event are linked by light (interval zero).

### What is new

- **A spaceship** moving at a steady speed `v` toward the lab or away from it, along one line.
- **A looking event** `(time T, position 0)`: the lab observer looks through the telescope at time `T` on the lab's clock.
- The **past light cone** of the looking event, and where it crosses the spaceship's path: the **seen** position, which is the position the spaceship had at the **earlier** time when it sent the light now arriving.
- The spaceship's **measured** position at time `T`: where the lab works out the spaceship is at that same moment (from the spaceship's steady motion and the lab's synchronized clocks).
- The **image's speed**: how fast the seen position changes as the looking time `T` goes on, which differs from `v`.

### Simplifying assumptions (all stated to the learner in plain language)

- One line: the spaceship flies straight toward the lab observer or straight away, so the eye looks along its path.
- Constant speed, no gravity, no acceleration.
- The telescope shows only **where** the spaceship looks to be. It shows nothing about brightness or color (a later experiment).
- Positions are measured by the lab's clocks and ruler, as in Experiment 3. The measured motion is not affected by what is seen.

### Not introduced

Brightness, color and the Doppler shift (a later experiment), aberration (the sky bunching up ahead of a fast traveler, a later experiment), motion across the line of sight (where the effect can look even stranger and the picture needs two dimensions), a fast object looking rotated, the spaceship's own clock or time dilation (the spaceship's own time is not used), the observer's own motion, and any claim that something travels faster than light.

---

## Physics Model

All of it is the straight-line motion of an object and the travel time of light. No new relativistic formula and no new physical assumption.

### The setup, in numbers

The spaceship's lab-frame path is `x(t) = x₀ + s × v × t`, where `s = −1` for approaching and `+1` for receding, and `v` is the speed (a fraction of `c`, `0 < v < 1`). The lab's eye is at position 0. Light from the spaceship at `(t, x(t))` reaches the eye at the **looking time**

`T(t) = t + |x(t)|`

(the time the light left, plus the distance it travelled in light-seconds, at 1 light-second per second).

Two runs are fixed (Decision 4): the spaceship covers 4 light-seconds of measured distance.

- **Approaching:** from `x = 5` at lab time 0 to `x = 1` at lab time `4 ÷ v`. Then `T` runs from 5 to `4 ÷ v + 1`, so the image's movement is spread over `4 ÷ v − 4` looking-seconds, and the image's speed is `4 ÷ (4 ÷ v − 4) = v ÷ (1 − v)`.
- **Receding:** from `x = 1` at lab time 0 to `x = 5` at lab time `4 ÷ v`. Then `T` runs from 1 to `4 ÷ v + 5`, so the image's movement is spread over `4 ÷ v + 4` looking-seconds, and the image's speed is `v ÷ (1 + v)`.

The image's speed (a fraction of `c`) for the four proposed speeds (computed by hand from the formulas above; a script should check them before approval):

| Measured speed `v` | Approaching: image speed `v ÷ (1 − v)` | Receding: image speed `v ÷ (1 + v)` |
|---|---|---|
| 0.3c | 0.43c | 0.23c |
| 0.5c | 1.00c | 0.33c |
| 0.6c | 1.50c | 0.38c |
| 0.9c | 9.00c | 0.47c |

Three things are visible in the table:

- Approaching is always faster than the spaceship, and receding is always slower. The image's speed is never equal to `v` for `v > 0`.
- An approaching spaceship at exactly 0.5c has an image at exactly `c`. Above 0.5c the image is faster than light. The spaceship's measured speed is below `c` in every row.
- A receding spaceship's image never reaches `c`, and never passes 0.5c (as `v` approaches 1, `v ÷ (1 + v)` approaches 0.5).

### Worked example (for the tutor, with real numbers)

Approaching at `v = 0.6`. The spaceship goes from 5 to 1 light-seconds, a distance of 4 light-seconds. By the lab's clocks, that takes `4 ÷ 0.6 = 6.67` seconds. Light from the starting point (5 light-seconds away) takes 5 seconds to reach the eye, so that image arrives at time `0 + 5 = 5.00`. Light from the end point (1 light-second away) takes 1 second, so that image arrives at time `6.67 + 1 = 7.67`. So the image moves its 4 light-seconds in `7.67 − 5.00 = 2.67` seconds, and `4 ÷ 2.67 = 1.50`. The image moved at 1.5 times the speed of light, while the spaceship moved at 0.6.

Receding at `v = 0.6`. The spaceship goes from 1 to 5 light-seconds, again 4 light-seconds in 6.67 seconds. The first image arrives at `0 + 1 = 1.00`, and the last at `6.67 + 5 = 11.67`. So the image moves 4 light-seconds in `10.67` seconds: `4 ÷ 10.67 = 0.375`.

### New: a small independent physics module

```typescript
// src/physics/seeingThePast.ts (proposed)
export type Direction = 'approaching' | 'receding'

export interface ShipSample {
  lookingTime: number         // T, on the lab's clock
  measuredPosition: number    // where the lab works out the spaceship is at lab time T
  seenPosition: number        // where the spaceship looks to be at looking time T
  emissionTime: number        // the earlier lab time at which the light now arriving left the spaceship
}

export function seenAt(direction: Direction, speed: number, lookingTime: number): ShipSample
// solves  t + |x(t)| = T  for the emission time t (a linear equation), then reads off x(t)

export function runSeeingExperiment(direction: Direction, speed: number):
  { measuredSpeed: number; imageSpeed: number; firstLooking: number; lastLooking: number; samples: ShipSample[] }
```

`imageSpeed` is `distance ÷ (lastLooking − firstLooking)`, computed from the samples, not from the closed form, so that the closed form can be a separate check in the tests (test 4). `seenAt` uses no relativistic quantity. Out-of-range inputs throw `RangeError` (`speed ≤ 0` or `speed ≥ c`; `lookingTime` outside the run).

### Sign convention and limits

- Positions: right is positive, as in Experiment 3. The spaceship is on the right of the lab in both runs.
- "Approaching" means the spaceship's position decreases with time, "receding" means it increases.
- A run never crosses the eye, so the absolute value `|x|` in `T(t)` needs no special case. This is why the runs stop at 1 light-second from the lab (Decision 4).

---

## Learner Controls

1. **Direction:** two presets, "toward the lab" and "away from the lab".
2. **The spaceship's speed:** four presets, 0.3c, 0.5c, 0.6c and 0.9c (Decision 3).
3. **Run:** gated on the prediction, as in the earlier experiments.

---

## Prediction Activity

Before running, the learner chooses a direction and a speed and answers one question. Draft wording:

> **The question.** A spaceship flies **{toward the lab / away from the lab}** at **{v}c**. This is its real speed, worked out with the lab's ruler and synchronized clocks. An observer in the lab watches it through a telescope. The picture the observer sees is made of light that reaches the telescope now, and that light left the spaceship earlier. Compared with the spaceship's real speed, how fast does its *image* seem to move across the observer's view?
>
> (a) Slower than the spaceship's real speed. (b) The same as the spaceship's real speed. (c) Faster than the spaceship's real speed.

Not scored. The Run button stays disabled until an answer is chosen. The learner is not told which answer is right before running (§12).

Answer (c) is right for approaching ships, and (a) is right for receding ships, at every speed offered. Answer (b) is never right. It is included because it is the natural guess: it is what the learner would say if they thought a telescope shows what is happening now.

---

## Experiment Behavior

### Introductory text (draft; the owner approves the wording, §28.1)

Following the structure of existing introductions (the question, what happens, the learner's job, new terms, assumptions). It must:

- Start from an everyday idea, with no relativity: postcards. A friend travels toward you and mails you one postcard at the end of every day. The cards arrive closer together than a day apart, because each later card has a shorter trip. A friend travelling away from you does the opposite: the cards arrive further apart. (Used also as the tutor's daily-life example.)
- Remind the learner that the earlier experiments of this group were about what is *measured*, and that Experiment 3 ended by saying that this is not what an observer sees. Say that this experiment is about what is seen.
- Define the terms it needs, each in plain language before use: **measured position** (where the lab works out the spaceship is, from its ruler and synchronized clocks, as before), **seen position** or **where it looks to be** (the position the spaceship had when it sent the light that is reaching the telescope right now), **looking time** (the lab's clock reading when the observer looks), and the **past light cone** (the set of events whose light reaches the observer at one moment, the cone of Experiment 2 turned to point back in time). Define "image" as "where the spaceship looks to be".
- Say that the whole experiment uses one line: the spaceship flies straight toward or straight away from the lab.
- Give a worked calculation with real numbers (§15), using numbers that are **not** among the presets and that do not show an image faster than light (§12): for example, a spaceship coming toward the lab at 0.4c, going from 5 light-seconds away to 1 light-second away; by the lab's clock this takes `4 ÷ 0.4 = 10` seconds; the first light takes 5 seconds to arrive (at time 5) and the last takes 1 second (arrives at time `10 + 1 = 11`); so the image moves 4 light-seconds in `11 − 5 = 6` seconds, `4 ÷ 6 = 0.67`, which is faster than the spaceship's 0.4. (This does show "faster" for approaching. If the owner prefers that even "faster" is not shown before the run, the example can use a spaceship at rest and a flash instead; see Decision 7.)
- State the assumption that nothing travels faster than light, as before, and say that this experiment will test it only for the spaceship and not for the image.

### Display

An animated spacetime diagram plus a second plot, following §14 "Animated Diagrams":

1. **Labeled components on the canvas:** the lab's position and time axes, the lab's eye (a labeled mark at position 0), the spaceship's path (a labeled line), the looking event (a mark on the lab's clock line that moves up as the run plays), the past light cone of the looking event (two labeled lines going down and out), **the seen spaceship** (a hollow square on the spaceship's path, where the cone crosses it, labeled "where the spaceship looks to be"), and **the real spaceship** (a solid square on the spaceship's path at the same lab time as the looking event, labeled "where the spaceship really is now").
2. **A visible contrast.** The two squares are drawn at different heights on the spaceship's path, with a label naming each, so the learner sees that the image is the spaceship at an *earlier* time. This is shown by the picture and by labels, not by colour alone.
3. **A second plot, "Where the spaceship is and where it looks to be":** position (vertical) against the lab's clock (horizontal), with two lines, the real position and the seen position. They start at different heights and have different slopes. The slopes are labeled with the two speeds in plain words, and the difference is the result.
4. **A "How to read this diagram" caption** beneath it, matching earlier experiments. To be drafted after the direction is approved.

### Run

A short playback (proposed about 10 seconds in total; the length only sets how fast the result is shown):

1. The looking event moves up the lab's clock line from the first looking time to the last.
2. At each moment, the past cone from the looking event, the seen spaceship and the real spaceship are drawn.
3. The second plot fills in as the run plays.
4. When the run ends, both lines in the second plot are complete and labeled.

Playback speed does not change the result (§11). The result is a pure function of the direction and speed.

---

## Results Display

Shown only when the run ends. Values only, with plain labels (neutral; the explanation comes from the tutor, §12):

- the chosen direction and speed;
- a table with one row for the spaceship's **real motion** and one for the **image**: the distance covered (4 light-seconds in both), the time it took on the lab's clock, and the speed (a fraction of `c`);
- the learner's prediction, as a record (not marked right or wrong).

A drawing in the style of earlier experiments shows the two speeds as bars on one scale, with a line at 1 (the speed of light), so that an image faster than light is a bar that crosses it, and the spaceship's own bar never does.

---

## Expected Observations

- For each preset, the spaceship's real speed is the chosen `v`, and its bar is always below the line at 1.
- For an approaching spaceship, the image is always faster than the spaceship (0.43c, 1.00c, 1.50c, 9.00c at 0.3c, 0.5c, 0.6c, 0.9c). For a receding spaceship, it is always slower (0.23c, 0.33c, 0.38c, 0.47c).
- At 0.5c approaching, the image is exactly at the speed of light, and at 0.6c and 0.9c approaching it is faster than light.
- In the diagram, the seen spaceship is always lower on the spaceship's path than the real spaceship (earlier), and the gap is larger the farther away the spaceship is.

---

## Expected Learner Understanding

The learner should be able to say that what an observer sees is light that left the object earlier, so a moving object is not where it looks to be; that an object coming toward the observer looks faster than it is and one going away looks slower; and that an image that looks faster than light is not a speed-limit violation. They need not yet be able to say how the sky looks in two or three dimensions.

---

## New Concepts Introduced

**Measured position versus seen position**, **looking time**, and **the past light cone** (the Experiment 2 cone pointing back in time). The image's speed is introduced as a rate of change of where the spaceship looks to be, not as the speed of anything.

---

## Relationship to Previous Experiments

- This group's Experiment 2: the light cone, now pointing into the past. The same 45-degree edges, the same "light only" meaning.
- This group's Experiment 3: ends by saying that the order of events found by an observer is measured, not seen, and that a later experiment looks at the difference. This is that experiment.
- The first chapter's Experiment 8 (drawing spacetime) and this group's Experiments 2 and 3: the same drawing of space and time, used in the same way.
- Gravitational Waves Experiment 5 and Black Holes Experiment 6: both already used the idea that a source moving away stretches the gaps between arriving pulses. This experiment is the flat-space version with the spaceship's measured positions, and the approaching case, which the earlier experiments did not cover.
- The first chapter's Experiment 5: the speed of light being a limit is the assumption here.

---

## Relationship to Later Experiments

The next roadmap experiments, aberration and the Doppler effect, add effects that are specifically relativistic: the way a moving observer's view of the sky bunches up ahead, and the way the spaceship's own clock and motion shift the color of its light. They depend on the learner already separating what is measured from what is seen, which this experiment sets up.

---

## Required Physics Tests

Tests verify the physics, not just that functions exist (§10). All are for `src/physics/seeingThePast.ts`.

1. `seenAt` returns hand-calculated results for the worked examples: approaching at 0.6c and receding at 0.6c, including the looking times 5.00, 7.67 (approaching) and 1.00, 11.67 (receding).
2. For every sample, the seen event `(emissionTime, seenPosition)` and the looking event `(lookingTime, 0)` are linked by light: `classifyEventPair` returns `light-only`, and the emission time is earlier than the looking time.
3. The measured speed of the spaceship, found from its samples' measured positions against lab time, is the chosen speed, for both directions and a spread of speeds (0.01c to 0.99c).
4. The image's speed, found from the samples, equals `v ÷ (1 − v)` for approaching and `v ÷ (1 + v)` for receding (the closed forms are in the test, not in the module), to a stated numerical tolerance.
5. For every speed in a spread, an approaching spaceship's image is faster than the spaceship and a receding spaceship's image is slower, so the test would fail if the module returned the same speed for both.
6. The image's speed is above 1 exactly when `v > 0.5` for approaching ships, and below 1 for every speed for receding ships (and below 0.5, approaching 0.5 as `v` approaches 1).
7. The seen position is never closer to the lab than the measured position at the same looking time for a spaceship approaching (and never farther for one receding), so the seen spaceship is always the earlier spaceship.
8. The looking times are in order: a later emission time always gives a later looking time.
9. At `v → 0` the image's speed approaches the spaceship's speed (the difference shrinks as `v` shrinks).
10. Out-of-range inputs throw `RangeError` (`v ≤ 0`, `v ≥ c`, looking time outside the run).
11. The result is a pure function of `(direction, speed)`, so playback speed cannot change it (§11).

---

## AI Tutor Behavior

Following the established sequence (observe, compare with the prediction, a conceptual question, then the explanation). Draft only; the owner approves the wording (§28.1).

1. **Observe.** "Look at the second plot. How fast did the spaceship really move, and how fast did its image seem to move?"
2. **Compare with the prediction.** Neutral: the learner's choice versus what the table and the plots show.
3. **Conceptual question.** "At the moment you look, you see light that left the spaceship earlier. For a spaceship coming toward you, is the trip for the later light longer or shorter than for the earlier light? What would that do to the gaps between the times the pictures arrive?" (For a receding spaceship: the same question with the answer reversed.)
4. **Explanation**, kept short and concrete:
   - **What the plots show,** in the learner's own numbers (for example, approaching at 0.6c: the spaceship covers 4 light-seconds in 6.67 s; the first image arrives at time 5.00 and the last at 7.67; so the image covers 4 light-seconds in 2.67 s, which is 1.50c).
   - **A daily-life example** (no relativity): postcards. A friend travelling toward you mails one card at the end of each day. Each later card is mailed from closer to you, so its trip is shorter, and the cards arrive closer together than a day apart. If the friend is travelling away, each trip is longer and the cards arrive further apart. The spaceship's light is the postcards.
   - **The cone, pointing back.** The light that reaches the eye at one moment lies on the eye's past light cone. Where that cone crosses the spaceship's path is where the spaceship looks to be, and it is always lower (earlier) than where the spaceship is at the moment you look. As the looking time goes up, the cone's crossing point moves along the path at a different rate from the spaceship.
   - **Why this is not a contradiction.** The spaceship's real speed, measured with the lab's ruler and clocks, is below the speed of light in every run. The image's speed is how fast the place where the spaceship *looks* to be is changing. No object and no signal moves along the image at that speed.
   - **What this effect is not.** It comes only from the travel time of light. It would be there in a world with no relativity. Later experiments add the effects that are specifically relativistic.
5. **Limits.** The tutor says what was and was not shown: one spaceship, four speeds, one direction at a time, one line. It showed where the spaceship looks to be, not its brightness or color. It did not show motion across the line of sight, where the picture is different.

The tutor must not invent physics, change results, or contradict the engine (§13).

---

## Decisions Needing Human Review

1. **Is this the right next experiment?** Default: "what you see is the past", the next item of the approved roadmap direction, and the one Experiment 3's summary and tutor already point to. Alternatives: go to the Doppler effect first (the roadmap's sixth), which connects directly to Gravitational Waves 5 but needs the spaceship's own clock; or stop the group at Experiment 3.
2. **One line only.** Default: the spaceship moves straight toward or away from the eye. This gives exact, simple formulas. Alternative: add a second picture for motion across the line of sight, where an object can appear to move even faster than here (the image seen in some astronomical jets). It needs two dimensions and is saved for a later experiment.
3. **The spaceship's speeds.** Default: four presets, 0.3c, 0.5c, 0.6c and 0.9c, so that the learner sees an image slower than light, exactly at light, and faster than light (at 0.9c, 9 times). Alternative: leave out 0.9c, to avoid a result that looks alarming (9c). The tutor's "not a contradiction" paragraph is built for this.
4. **The fixed runs.** Default: the spaceship always covers 4 light-seconds, from 5 to 1 (approaching) or from 1 to 5 (receding), so the run never crosses the eye. Alternative: a free starting distance.
5. **The picture.** Default: a spacetime diagram with the cone pointing down, and a second plot of the two positions against the lab's clock. Alternative: only the diagram, which shows the seen spaceship but makes the speeds harder to compare.
6. **Say plainly that this is not specifically relativistic.** Default: yes, in the overview, the tutor and the limits, because the effect comes only from the travel time of light and the learner should not credit it to relativity. Alternative: leave the remark out.
7. **The introduction's worked example.** Default: approaching at 0.4c, which shows "faster" before the run. Alternative: a spaceship at rest with a flash (no image speed at all), so that nothing about the answer is shown. This is a judgment about §12: the worked example shows how to work the numbers out, but also hints at the answer for approaching ships.
8. **The prediction.** Default: three answers (slower, same, faster), including (b), which is never right. Alternative: two answers, simpler but giving away that the answer is one of two.
9. **Name of the experiment.** Default: "What You See Is the Past: Where Is the Spaceship, and Where Does It Look to Be?" as the learner-facing title (the long title in this file is for the specification). Owner may prefer another.
10. **What would be left for a primary-source check.** The image-speed formulas `v ÷ (1 − v)` and `v ÷ (1 + v)` for motion along the line of sight are standard and follow from `T = t + |x|`; the tests derive them independently. The tutor's statement that an image faster than light breaks no rule, because nothing travels along it, is a standard resolution, but is a claim about what physicists conclude, and should be checked against a source before the wording is approved.

---

## Success Criteria

1. The physics model gives, for each preset, the spaceship's real speed, the image's speed, and the seen position at each looking time, and the numbers agree with the table in "Physics Model" (to a stated tolerance).
2. The learner predicts before running; Run requires a prediction.
3. The diagram shows the real spaceship and the seen spaceship as two different marks on the spaceship's path, each labeled, in a way that does not rely on colour alone, and the cone is drawn pointing into the past.
4. Results are shown neutrally, then explained by the tutor after the learner has responded.
5. The learner can say that what is seen is light that left earlier, that an approaching object looks faster and a receding one slower, and that an image faster than light is not a speed-limit violation.
6. The experiment does not claim the effect is relativistic, does not show brightness, color or motion across the line of sight, and does not show anything travelling faster than light.
7. Nothing in it contradicts the first chapter's Experiments 1 to 11, or Experiments 1 to 3 of this group.

---

## Implementation Notes

**Built (2026-10-14):** the physics model (`src/physics/seeingThePast.ts`) and its tests (`src/physics/seeingThePast.test.ts`: all eleven required tests, as 13 test cases), and the interface: the introduction, the controls, the prediction, the animated diagram with its caption, the position plot, the results panel, the tutor (`src/components/SeeingThePastTutor.tsx`) and a draft chapter summary (`learned` and `next` in `src/App.tsx`). It is wired into the guided journey as the fourth chapter of the Spacetime Geometry group (`src/components/SeeingThePastExperiment.tsx`). Committed as `4059763`.

**Testing and review (2026-10-14):** the physics tests pass, and the full suite passed (733 tests). A scripted headless Chrome ran the complete flow at all eight direction and speed presets (156 checks, no console errors, no sideways scrolling at 1000 px and 400 px). It checked that Run is disabled before a prediction, that the telescope's view is drawn only once the run starts, that the table and the plot key match the closed forms `v ÷ (1 − v)` and `v ÷ (1 + v)` and the spec table, that the tutor needs three answers, that the summary appears only after the explanation, that the completion check mark and the "explained" mark are saved, that a re-run restarts the tutor, and that changing the settings or switching chapters resets the prediction. The introduction's 0.4c example and the caption's worked moment (at clock 8 s, really 1.8 light-seconds away, looks 3 away) were checked against the model. The scripted test is not in the repository. A source search supports the general claim that apparent faster-than-light motion is a light-travel-time effect with real motion below the speed of light (about jets seen at an angle); the tutor's own sentence, "nothing travels along the image", and the formulas have no source check (Decision 10 is only partly closed). The review made one robustness fix: the playback's looking time is kept inside the run (`lookingTimeAt`), so a rounding error at the very end cannot make `seenAt` throw.

**Approved differences from this specification (owner, 2026-10-14):**
1. "Spaceship" replaces "ship" in all learner-facing wording.
2. The introduction adds a "The lab's telescope" entry (in the lab, at position 0, not on the spaceship), a "Light-second" entry, and a fifth assumption (the lab and its telescope stay at rest at position 0). The speed-limit assumption says the rule applies to the spaceship and to anything that carries a signal; it does not say that the experiment tests it only for the spaceship and not for the image.
3. The caption is longer than described: it covers both pictures, a nine-step walk-through of the animation, and a worked moment (a spaceship toward the lab at 0.4c, at clock 8 s).
4. The spaceship's path is drawn solid for the 4 light-seconds and dashed after that, because the real-spaceship square is marked at the looking time, which can be later than the end of the 4 light-seconds.
5. Only the right-hand edge of the cone is labeled; the left edge, which meets nothing, is not.
6. The position plot's key gives the two speeds as numbers (for example "0.60c") at the top, after the run, instead of plain-word labels on the slopes.
7. The results add "What each number means" and "What to look for" text, and the bars caption says a bar that goes past the line at 1 is faster than light.
8. A draft chapter summary was added, because the application requires one.
9. The axes are cut to fit each run, and the default choice is toward the lab at 0.6c. Changing the direction or the speed clears the prediction.
10. The physics module also exports `measuredPositionAt`, `lookingRange`, `RUN_DISTANCE` and `SAMPLE_COUNT`.

**Approved wording (owner, 2026-10-14):** the introduction, both captions, the prediction, the results panel, the tutor and the chapter summary, as they stand in `src/components/SeeingThePastExperiment.tsx`, `src/components/SeeingThePastTutor.tsx` and `src/App.tsx`. The components hold the verbatim text.

**Still open:** a source check of the tutor's statement that nothing travels along an image faster than light, and of the formulas (Decision 10); a check with a real learner and in a browser other than headless Chrome; keyboard use and screen readers; narrow widths at every setting. A known cosmetic overlap remains (the cone's label crosses the path's start label at 0.9c toward the lab, and the lab's clock-line label at some settings).

## Audit Update (2026-11-25)

Written on 2026-11-25 after the experiment was found built but not recorded. The draft `docs/audit/spacetime-geometry/04-draft-wording.md` was approved on 2026-11-21 ("all defaults" to its eight questions). The code was committed on 2026-11-21 (`bcb85e1` introduction, `71d8f72` physics, `e56ff21` interface and tutor, `c2f8745` gap report). **The owner's approval of the built page's wording is not recorded anywhere; it is not claimed here.** The physics of the image's speed is unchanged. The changes below supersede the earlier wording where they differ.

1. **The four Parts:** the introduction (with Figures A and B), "Some words we will use", the "Want to know more?" links and a collapsed "Words and formulas" box sit above Part 1. Part 1 (amber) is fixed on a spaceship coming toward the lab at 0.6c, with the one prediction, Run and Start over, Picture 1 (the map) and Picture 2 (the graph) with Panel B. Part 2 (pink) holds both directions and the four speeds (0.3c, 0.5c, 0.6c, 0.9c) with "Run these settings", Drawing A and Drawing B. Part 3 (teal) holds the results, and Part 4 (blue) the tutor. Parts 2 to 4 appear when the first Run has finished (checked in Chrome on 2026-11-25).
2. **Prediction, locking and Start over:** the guess locks at Run ("Your prediction is locked while you try other settings."); Start over is always visible, greyed out until there is a guess or a run and while a run plays; there is no "Change prediction" button.
3. **Guess mark:** Panel B, a strip of image speeds on one scale from 0 to 2 (as a fraction of c) joined to Picture 2, with the real speed as a tick and the image speed as a diamond, and three stretches under it, "slower", "the same" and "faster". A white ring on the stretch the guess names, with a YOUR GUESS box, says only a marker: it has no size of its own and is not a measurement. It does not change the real graph or the real speeds.
4. **Introduction:** the postcard comparison, the worked example (4 ÷ 6 = 0.67c) and the line "the hollow square sits lower than the dot" are out of the introduction and the pre-run caption (the postcards are in the tutor; a test checks that the introduction does not contain them). New: Figure A (a light trip takes time) and Figure B (the map of space and time), each with a "Where the real picture comes from" line, and the sentence that the guess never changes the real pictures or the tables.
5. **Captions:** one caption under each picture, three-part look-for items (Look at, What it means, Why it matters, with the real numbers), and a "Where the real picture comes from" line under Picture 1 and under Picture 2 with Panel B (calculated here from straight-line motion and the light's travel time; measured: nothing; imagined: the lab, the spaceship and its speed).
6. **Results (Part 3):** Table 1 (the spaceship and its image) with "What this table tells us"; Table 2, a check-up against this page's own physics (the image's speed against v ÷ (1 − v) or v ÷ (1 + v), the same distance for both), reading "the same", "more" or "less" with no invented cut-off; the guess shown beside the results. No table follows Part 2's controls.
7. **Links:** NASA Science "Cosmic Distances"; NASA Science "Time Travel: Observing Cosmic History"; NASA Space Place "What Is a Light-Year?"; and, for apparent faster-than-light motion in real jets, NRAO "Jets that Appear Faster than Light", NASA Science "Hubble Spots Ultra-Speedy Jet Blasting from Star Crash" and Chandra "Famous Black Hole Has Jet Pushing Cosmic Speed Limit", with a note that none of them states this page's formula. (Read dates are in the draft wording, section 9; they were not re-fetched on 2026-11-25.)
8. **Tutor (Part 4):** its observe prompt points to the white YOUR GUESS ring by name; its explanation compares the guess with the real speed and keeps the postcards and the learner's own working.
9. **New tested physics functions** in `src/physics/seeingThePast.ts` (none of the existing ones changed): `closedFormImageSpeed`, `imageComparedWithShip`, `stripPosition`, `guessStretch`, `checkUpRows`, with the constants `PART_ONE_DIRECTION`, `PART_ONE_SPEED` and `STRIP_MAX_C` and the types `SpeedGuess`, `CheckUpReading` and `CheckUpRow`. New files: `SeeingThePastIntro.tsx`, `SeeingThePastResults.tsx` and `SeeingThePastResults.test.tsx`. 47 tests pass in `seeingThePast.test.ts` and `SeeingThePastResults.test.tsx`.
10. **Narrow widths (2026-11-25):** the five pictures (Figures A and B, Picture 1, Picture 2 with Panel B, and the speed bars) now carry the shared `narrow-scroll` class. Below 600 px each keeps a 520 px minimum width in a sideways-scrolling box with the "Swipe sideways" hint. In a 400 px frame the smallest label is 8.7 px (it was 5.8 px at 350 px before) and the page does not overflow sideways. The bars in Part 2 were not run at narrow width.

**Still open (updated 2026-12-02: the owner's approval of the built wording is now recorded, and the source check of the tutor's statement about real jets is closed by NASA's and NRAO's pages; see the Gravity 7 pass below):** the owner's approval of the built wording (not recorded); the source check of the tutor's statement that nothing travels along an image faster than light, and of the formulas (Decision 10); the links were not re-fetched; a Part 2 run, the tutor flow, other speeds and the receding direction, keyboard use, other browsers and a real learner were not checked on 2026-11-25. The known cosmetic overlap at 0.9c toward the lab (the cone's label crossing the path's start label) was not looked at again.

## Added detail: real jets, real light delays and what is still open (Gravity 7 pass, 2026-12-02)

Built to `docs/audit/spacetime-geometry/04-enrichment-draft-wording.md` after the owner's "all defaults" (given before the gap report was written) to the decisions of `04-enrichment-gap-report.md` and to the draft's questions A to E, and "wording approve" on the built page (2026-12-02). The pattern is Spacetime Geometry 1 to 3's added-detail passes: tutor points, links and one image; **no field guide**. **The owner's "wording approve" answered question A, which asked both about this pass's wording and about the built page's wording of 2026-11-25; it is recorded as approval of both.** The introduction, the prediction, Parts 1 to 3, Panel B and the white ring, the six existing links at the end of Part 3 and tutor points 1 to 6 do not change.

**What changed** (all after the tutor's explanation; `MoreOnWhatYouSee` in `SeeingThePastTutor.tsx`, the list in `SeeingThePastExperiment.tsx`).
- **Point 7, "You already see the past":** NASA Glenn (the Moon 1.3 seconds and the Sun 8.3 minutes ago) and NASA Hubble (Andromeda 2.5 million years); a worked check (93,000,000 miles ÷ 186,000 = 500 seconds).
- **Point 8, "A real jet":** NASA's neutron-star jet (apparent seven times light speed, later four; "In reality, nothing can exceed the speed of light, so this 'superluminal' motion is an illusion"; at least 99.97 percent of light speed); NRAO 1994, GRS 1915+105 (125 percent apparent, 92 percent real); the sideways formula β sin θ ÷ (1 − β cos θ) from Marshall Cohen's essay on the NASA/IPAC Extragalactic Database, with a note that the page's own v ÷ (1 − v) is along the line of sight and shares the same denominator; a worked check (at β = 0.92 both about 6.7 and about 70.6 degrees give 1.25; the greatest value is βγ = 2.35; an apparent speed above 1 needs β above 0.707). **The ESA/Hubble picture of the M87 jet** (`opo0916h`, 17 July 2002; credit "NASA, ESA and J. Madrid (McMaster University, Canada)"; CC BY 4.0, read on esahubble.org/copyright; the copy at `public/images/spacetime-m87/m87-jet-hst1-esahubble-opo0916h.jpg`, shown at 420 pixels) with a caption: a three-part look-for, a "Where the real picture comes from" line, and the note that the blue colour is a display choice (our inference).
- **Point 9, "How sure are we, and what is still open":** the speeds of the M87 knot HST-1 **disagree between papers** (1999: 4 to 6 and 6; 2019 X-ray: 6.3 ± 0.4; 2024 Chandra: 6.6 ± 0.9; **2026 Hubble: 1.04 ± 0.04 in 2002 to 2005 and about 2.1 ± 0.05 in 2005 to 2022**) and the page does not choose; Chandra's blog says astronomers "have not been able to definitively show that matter in the jet is moving at very close to the speed of light" (it could be a wave or a shock); the formula's source is textbook-level, with its Greek letters shown as pictures.
- **Point 10, "Where next":** Spacetime Geometry 7 ("Where is the star?"), 8 ("Does the color change?"), 9 ("The traveler's whole sky") and 10 ("What does a fast cube look like?"). A source note follows.
- **Links:** a **"Going further" list of 11** after the explanation (NRAO 1994 and "Microquasars in the Milky Way"; the NED essay; Biretta, Sparks and Macchetto 1999; the Mirabel and Rodriguez abstract; the three HST-1 papers on arXiv; NASA Glenn; NASA Hubble "Messier 31"; the ESA/Hubble picture page).

**Physics module (new, with tests; `seeingThePast.ts`).** Constants with sources (NRAO 1994, NASA's Hubble jet figures, the five HST-1 measurements, NASA's Moon and Sun distances, Andromeda) and `sidewaysApparentSpeed`, `greatestApparentSpeed` (βγ), `leastSpeedForSuperluminal` (1 ÷ √2) and `anglesForApparentSpeed`; the Sun and Moon delays reuse `lightTimeMinutes` and `lightTravelSeconds` from `lightCones.ts`. 7 new tests (41 in the file), including cross-checks (the sideways speed is 1.25 at β = 0.92 for 6.738 and 70.582 degrees; no angle beats βγ; the Sun is 8.32 minutes and the Moon 1.29 seconds, within 1 percent of NASA's figures; the 2026 values differ from the 2019 value by more than their uncertainties). Six deliberate breaks (a plus for the minus, γ for βγ, a threshold of 0.5, no upper-bound check, the Sun's distance wrong by ten, NRAO's real speed 0.62), each caught. 7 new render tests (20 in `SeeingThePastResults.test.tsx`). The full suite (5,206 tests), the type check and `npm run build` passed on 2026-12-02.

| Idea | Source | Status |
|---|---|---|
| Apparent faster-than-light jets are an illusion | NASA, "Hubble Spots Ultra-Speedy Jet Blasting from Star Crash" (updated 31 March 2025); NRAO 1994 release | **Read in raw text 2026-12-02.** Closes the old open item on the tutor's "nothing travels along the image" claim |
| GRS 1915+105: 125 percent apparent, 92 percent real | NRAO, 31 August 1994 | Read in raw text. **NRAO gives no angle**; the two angles are this page's arithmetic |
| The sideways formula | Marshall Cohen, NED essay (last modified 26 February 1999) | Read; **its Greek letters are pictures**, so the structure was read and the formula checked against this page's tests. **No plain page with the formula found (§29 rule 3(c))** |
| Sun, Moon, Andromeda | NASA Glenn (no date shown); NASA Hubble "Time Travel" (updated 18 June 2026) and "Messier 31" (updated 10 November 2026) | Read in raw text. NASA gives 8.3 minutes in two places and "roughly eight" in another |
| M87 knot HST-1 speeds | Biretta and others 1999 (free article); arXiv 1905.04330, 2404.19272, 2601.18893 | Abstracts read in raw text. **The 2026 paper disagrees; unresolved** |
| M87 picture | ESA/Hubble `opo0916h` | Image downloaded and viewed; CC BY 4.0 read on esahubble.org/copyright |
| First superluminal sources (3C 273, 3C 279) | Whitney and others 1971 (Science page 403; abstract via Crossref: about ten times for **3C 279**); Cohen and others 1971 | **Not claimed on the page.** Rees 1966 and Cohen 1971 have no readable abstract |

**Facts that may change.** The HST-1 speeds (new measurements may resolve the disagreement); NASA's pages carry "updated" dates.

**Open.** Rees 1966, Cohen and others 1971, Whitney's Science page (403), Mirabel and Rodriguez's full text (paywalled; its abstract has no speeds), any plain page with the formula, any official page on 3C 273, and the reason the 2026 Hubble paper's HST-1 speeds are so much lower. The postcard comparison and the steps of points 1 to 6 remain the page's own (flagged in the source note). **Checked 2026-12-02 (agent, Chrome, about 1,300 by 594):** a Part 1 run with the guess "Faster than the spaceship's real speed", the tutor's three questions, points 7 to 10, the picture (1280 pixels natural width) with its caption, the worked check (0.92 × 0.943 ÷ (1 − 0.92 × 0.332) = 1.25) and the 11 "Going further" links. Not checked: other guesses, the receding direction, a Part 2 run, Start over, each link opened in a browser, narrow widths, dark mode, other browsers, a real learner.

### Audit Update: opening hook and field guide (2026-12-19)
Step 10 of the clean-up plan, the fourth of the group's ten experiments. Built on the owner's standing "approve all defaults" (2026-12-15), then approved by the owner after review (2026-12-19, "approved. update specs and commit"). Wording and source table: `docs/audit/spacetime-geometry/04-fieldguide-draft-wording.md`. Commit `e453419`. No change to the approved physics: existing exports and values are as before.

1. **Opening hook**, a callout above "The question": NASA's release of 26 March 2003 on the star V838 Monocerotis, "about 20,000 light-years from Earth"; its outburst's light "travels to the dust and then is reflected to Earth" and "arrives at Earth months after light coming directly toward Earth from the star itself". It says nothing about an image seeming faster or slower, or any speed (§12); a render test checks this.
2. **"The seeing the past field guide"**, seven sections after the tutor's explanation and the "Going further" list: (1) myth, fact or mystery (seven rows); (2) our own picture "How fast does the image move, for every real speed?" (real speed 0 to 0.9c across, image speed 0 to 9c up; a teal curve for a spaceship coming toward the lab, v ÷ (1 − v), a blue curve for one going away, v ÷ (1 + v), a dashed diagonal, an amber line at the speed of light and a ring where the teal curve crosses it, at a real 0.5c), with speed buttons (0.3c, 0.5c, 0.6c, 0.9c), a slider, a table, a full caption, a worked moment (0.6c: 1.5c and 0.375c; 0.9c: 9c and 0.474c) and three-part look-fors; (3) NASA's four Hubble photographs of the V838 Monocerotis light echo (frames dated 20 May, 2 September, 28 October and 17 December 2002; credit "NASA, ESA and H.E. Bond (STScI)"), with NASA's "illusion" and "not expanding at all", and a rough 2.6 times the speed of light for the ring's apparent edge (our arithmetic from NASA's rounded 4 and 7 light-years and the 211 days between the first and last frames); (4) a five-row timeline (31 Aug 1994 to Jan 2026); (5) how sure; (6) where the sources differ; (7) three new links. It does not teach aberration, colour or the fast cube (Spacetime Geometry 7 to 10) and does not derive the echo's speed from the spaceship formula.
3. **Physics module (new exports only, tested):** `GUIDE_SPEED_BUTTONS`, `GUIDE_SPEED_SLIDER`, `imageSpeedRow`, `realSpeedForImageSpeed`, `V838_MON`, `daysBetweenDates`, `apparentEdgeSpeed`, `v838ApparentEdgeSpeed`. Five new tests (46 in the file); eight new render tests (`SeeingThePastFieldGuide.test.tsx`).
4. **Picture and licence.** `public/images/spacetime-geometry/v838-mon-light-echo-nasa-esa-bond.jpg`. NASA's page prints no licence; NASA's media usage guidelines (read 2026-12-19) say its content is "generally not subject to copyright in the United States" and may be used for educational purposes if NASA is acknowledged. ESA is also credited; ESA/Hubble's licence page (CC BY 4.0, read 2026-12-02 for the M87 picture) could not be fetched again on 2026-12-19. The credit is kept in full and the caption says all this. The owner approved this position with the page.
5. **Sources (read 2026-12-19 through a helper):** NASA's release "Hubble Watches Light from Mysterious Erupting Star Reverberate Through Space" and its image page "Light Echo from Star V838 Monocerotis"; NASA's media usage guidelines. The picture was downloaded and viewed (its frames carry their dates). Earlier: the sources of tutor points 7 to 10 (2 Dec 2026).
6. **Open.** No plain official page gives this page's formula for a straight-line image. The 2.6 times is rough (rounded sizes; NASA's "first" and "last" images taken to be the 20 May and 17 December panels; NASA states no speed). No NASA page was found (helper guesses returned 404) for the Webb record galaxy, Betelgeuse's light-travel time or lunar laser ranging, so none is used. The helper's "last updated 20 March 2025" for the release came from a summary. Not checked: sections 1 and 4 to 7 by eye, narrow widths, dark mode, other browsers, whether the three new links open, the slider at its ends, a deliberate-break pass on the new render tests. Checked in Chrome on 2026-12-19: the hook, the picture with the buttons and slider, the table and the NASA photographs; no page errors.

