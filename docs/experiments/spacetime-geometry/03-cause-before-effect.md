# Experiment 3 (Spacetime Geometry): Cause Before Effect, Why Order Can Flip but a Cause Never Comes After Its Effect

**Status: APPROVED by the owner on 2026-10-13, with all ten "Decisions Needing Human Review" taken on their defaults.** Proposed by Claude per `CLAUDE.md` §23 Stages 1 to 3 on 2026-10-13. All learner-facing wording below is draft wording for the owner's line-by-line approval (§28.1).

**Later passes.** Audit Update of 2026-11-20 (the page in four Parts, five introduction pictures; the owner's blanket "wording approved" the same day) and the Gravity 7 pass of 2026-12-02 (an Einstein portrait and paragraph in the introduction, tutor points 8 to 12, a "Going further" list; see the end of this file). Where they differ from the sections above, the later passes win.

**Group:** "Spacetime Geometry: What Is Real, What Is Seen". Specifications for this group live in `docs/experiments/spacetime-geometry/`. This is the third item of the roadmap in `01-the-interval.md`, which is approved as a direction only.

---

## Overview

Experiment 2 drew a light cone around "here, now" and showed that every observer agrees on which events are inside it, on its edge, or outside it. It deliberately left one thing alone: **the order of events.** Its passing speeds were kept to ±0.5c so that no observer ever found the two events in a different order.

This experiment lifts that limit and asks the question it avoided: **can the order of two events depend on who is measuring? And if it can, what stops a cause from ever coming after its effect?**

The first chapter's Experiment 7 already showed that "at the same time" is not the same for everyone. This experiment goes one step further. For some pairs of events, a fast enough observer finds them in the *opposite order*. For other pairs, no observer ever does. The light cone from Experiment 2 is exactly what separates the two kinds:

- If B is **inside or on** O's light cone, something could have travelled from O to B (Experiment 2). Every observer, whatever their speed, finds O first. O can be the cause of B.
- If B is **outside** O's light cone, nothing could have travelled from O to B. Some observers find B first. This is allowed, because O could not have caused B anyway.

So relativity lets the order of events change exactly where it cannot do any harm to cause and effect. That is the point of the experiment.

The learner chooses one of the five events from Experiment 2 and a passing observer's speed (now up to ±0.9c), predicts whether any observer could find B before O, and runs the experiment. The picture is the "same-moment line" from the first chapter's Experiment 9: for each observer, a line through O showing which events they say happen at the same moment as O. Events above the line are later than O for that observer, and events below it are earlier.

---

## Learning Objective

After this experiment, the learner should understand:

1. Two observers can disagree about which of two events happened first.
2. This happens only when the two events are outside each other's light cone, so that nothing could travel from one to the other.
3. When one event is inside or on the other's light cone, every observer agrees on the order. So if one event could cause the other, every observer agrees the cause came first.
4. The disagreement about order is therefore not a contradiction. It only affects pairs of events that cannot be cause and effect.
5. (A short remark, not a demonstration.) If something could travel faster than light, it could connect two outside-the-cone events, and a fast enough observer would find it arriving before it left. Relativity's speed limit is what keeps cause before effect for everyone.

---

## Physical Situation

### Reused

- Flat spacetime, no gravity, constant velocities (as in the earlier experiments).
- Units: `c = 1`, time in seconds, distance in light-seconds.
- Event O "here, now" at position 0, time 0 in the lab, and the five preset events B from Experiment 2 (`PRESET_EVENTS` in `src/physics/lightCones.ts`).
- `lorentzTransform`, `intervalSquared` and `classifyEventPair`, from the earlier experiments of this group.
- The light cone from Experiment 2, and the tilted "same-moment line" from the first chapter's Experiment 9 (`sameMomentLineFor` in `src/physics/spacetimeDiagramView.ts` is the model for it; see Decision 4).

### What is new

- A **passing observer** now moves at a speed up to ±0.9c. In Experiment 2 the limit was ±0.5c.
- The **order** of O and B for each observer: O first, the same moment, or B first. The order is found from the sign of the time between the events.
- The idea of a **cause** and an **effect**: O is the cause if its effect is B, that is, if something starting at O and never going faster than light could reach B.

### Not introduced

Quantum mechanics and anything else about what "causes" something in general (the experiment only uses "could something travel from one event to the other"), what a fast object looks like, aberration, Doppler shifts, curved spacetime, more than one dimension of space, the past half of the cone as a separate idea (events earlier than O are not chosen), and any demonstration of faster-than-light signals (Decision 5).

---

## Physics Model

All of it is flat-spacetime special relativity, using what the app already has.

### New: a small independent physics module

```typescript
// src/physics/causeBeforeEffect.ts (proposed)
export type EventOrder = 'o-first' | 'same-moment' | 'b-first'

export function eventOrder(a: WorldlinePoint, b: WorldlinePoint): EventOrder
// from the sign of b.time − a.time, with a stated tolerance around zero

export interface OrderReading {
  timeBetween: number        // signed: positive means B is later than O
  distanceBetween: number
  intervalSquared: number
  relation: EventRelation    // from Experiment 2's classifyEventPair
  order: EventOrder
}

export function simultaneitySpeed(event: WorldlinePoint): number | null
// the passing speed at which O and B are at the same moment: t ÷ x, or null if |t ÷ x| >= 1 (reachable or light-only pairs)

export function runCauseBeforeEffectExperiment(event: WorldlinePoint, passingObserverSpeed: number):
  { lab: OrderReading; passing: OrderReading; simultaneitySpeed: number | null; sameMomentLineSlope: number }
```

`runCauseBeforeEffectExperiment` computes no relativistic quantity itself except through `lorentzTransform`, `intervalSquared` and `classifyEventPair`. `sameMomentLineSlope` is the passing observer's same-moment line through O, drawn on the lab's diagram: time over position, equal to `u` (as in the first chapter's Experiment 9).

### The setup, in numbers

The time between O and B, as the passing observer finds it, is `γ × (t − u × x)`, where `γ = 1 ÷ √(1 − u²)` (this is the `lorentzTransform`, not a new formula). For the five presets and seven proposed passing speeds, the passing observer's time between O and B in seconds (the lab's time is the `u = 0` column):

| Event B (`t`, `x`) | −0.9c | −0.6c | −0.3c | 0 | +0.3c | +0.6c | +0.9c |
|---|---|---|---|---|---|---|---|
| 5 s, 3 ls (reachable) | 17.67 | 8.50 | 6.18 | 5.00 | 4.30 | 4.00 | 5.28 |
| 5 s, −4 ls (reachable) | 3.21 | 3.25 | 3.98 | 5.00 | 6.50 | 9.25 | 19.73 |
| 3 s, 3 ls (light only) | 13.08 | 6.00 | 4.09 | 3.00 | 2.20 | 1.50 | 0.69 |
| 3 s, 5 ls (unreachable) | 17.21 | 7.50 | 4.72 | 3.00 | 1.57 | **0.00** | **−3.44** |
| 4 s, −5 ls (unreachable) | **−1.15** | 1.25 | 2.62 | 4.00 | 5.77 | 8.75 | 19.50 |

(Computed by hand from the formula above and checked by a script, to two decimals.) Three things are visible in the table:

- The reachable and light-only events keep a positive time at every speed offered. The light-only event's time shrinks toward zero as the observer's speed approaches the speed of light, but does not reach it for any speed below it.
- The unreachable event `(3 s, 5 ls)` is at exactly the same moment for an observer at +0.6c (`t ÷ x = 3 ÷ 5 = 0.6`), and in the opposite order for an observer at +0.9c.
- The unreachable event `(4 s, −5 ls)` is in the opposite order for an observer at −0.9c, and would be at the same moment at −0.8c (`4 ÷ −5`, not one of the proposed presets).

### Worked example (for the tutor, with real numbers)

For `(3 s, 5 ls)` and a passing observer at +0.9c: `γ = 1 ÷ √(1 − 0.81) = 2.294`. The time between O and B is `2.294 × (3 − 0.9 × 5) = 2.294 × (−1.5) = −3.44` seconds, so B is *before* O. The distance is `2.294 × (5 − 0.9 × 3) = 2.294 × 2.3 = 5.28` light-seconds. Check: `3.44² − 5.28² = 11.8 − 27.9 ≈ −16`, the same interval squared as the lab's `3² − 5² = −16`.

### Sign convention and limits

- Times between events are signed: positive means B is later than O, negative means B is earlier. The learner-facing wording says this plainly.
- `−c < u < c`. Out-of-range values throw `RangeError`. `t > 0` for the event (as in Experiment 2).
- "The same moment" is a floating-point comparison with a stated tolerance (proposed `1e-9`, as in Experiment 2).

---

## Learner Controls

1. **Event B**: the five presets from Experiment 2.
2. **Passing observer's speed**: seven presets (proposed: −0.9, −0.6, −0.3, 0, 0.3, 0.6, 0.9 of `c`; see Decision 3).
3. **Run:** gated on the prediction, as in the earlier experiments.

---

## Prediction Activity

Before running, the learner chooses event B and answers one question. Draft wording:

> **The question.** In the lab, event O happens first, and event B happens `t` seconds later, `x` light-seconds away. Observers who move at different speeds measure different times and distances. Could some observer, moving at some speed below the speed of light, find that B happened *before* O?
>
> (a) Yes, a fast enough observer could find B first. (b) An observer could find them at exactly the same moment, but none could find B first. (c) No, every observer finds O first.

Not scored. The Run button stays disabled until an answer is chosen. The learner is not told which answer is right before running (§12).

Answer (a) is right for the two unreachable events and (c) is right for the other three. Answer (b) is never right: wherever an observer can find the events at the same moment, a slightly faster one finds them in the opposite order. It is included because it is a natural thing to guess.

---

## Experiment Behavior

### Introductory text (wording approved by the owner on 2026-10-14; the verbatim wording is in `src/components/CauseBeforeEffectExperiment.tsx`)

Following the structure of existing introductions (the question, what happens, the learner's job, new terms, assumptions). It must:

- Start from an everyday idea, with no relativity: a flash of light is sent out, and when it reaches a light-sensitive switch, a firecracker goes off. Could anyone, anywhere, find that the firecracker went off before the flash was sent? Everyday experience says no.
- Say that earlier experiments showed that "at the same time" can depend on the observer, which raises the question: can the *order* of events depend on the observer too, and what would that do to cause and effect?
- Define **cause** and **effect** for this experiment's purposes: one event is the cause of another only if something starting at the first could reach the second (Experiment 2). Define what "an observer finds" means: from their own ruler and synchronized clocks, after allowing for the time light takes to reach them, not what they first see.
- Remind the learner of the light cone (Experiment 2) and of the same-moment line (the first chapter's Experiment 9), which it uses.
- State the assumption that nothing travels faster than light, as in Experiment 2.
- Give a worked calculation with real numbers (§15), using numbers that are **not** among the presets and that do not show an order reversal (§12). The worked example above is for the tutor, after the learner has run.

### Display

An animated spacetime diagram, following §14 "Animated Diagrams":

1. **Labeled components on the canvas:** the lab's position and time axes, event O, event B, the light cone (drawn when the run ends, as in Experiment 2), the lab's same-moment line (horizontal) and the passing observer's same-moment line (tilted), and the passing observer (an arrow showing their direction).
2. **A visible contrast.** Two lines through O in two colours, labeled "the lab's same-moment line" and "the passing observer's same-moment line". For each line, B is above it (later than O for that observer) or below it (earlier). Which side of each line B is on is the whole result, so it is shown by the picture and by a label, not by colour alone.
3. **A "How to read this diagram" caption** beneath it, matching earlier experiments. Wording approved by the owner on 2026-10-14; see Implementation Notes for its structure.

### Run

A short playback (proposed about 9 seconds in total, as in Experiment 2; the length only sets how fast the result is shown):

1. **The lab's view.** The lab's horizontal same-moment line sweeps upward from below O. It meets O first, and then B. The events are marked as it meets them ("met first", "met second").
2. **The passing observer's view.** The passing observer's tilted line sweeps upward in the same way, and the events are marked as it meets them. If B is below the tilted line through O, it meets B first.
3. When the run ends, the cone and its regions are drawn (as in Experiment 2) so that the learner can see which region B is in.

Playback speed does not change the result (§11).

---

## Results Display

Shown only when the run ends. Values only, with plain labels (neutral; the explanation comes from the tutor, §12):

- the chosen event B and the passing speed `u`;
- a table with one row for the lab and one for the passing observer: time from O to B (signed, with a note that negative means B was earlier), distance, `time² − distance²`, "Which case" (reachable, light only, unreachable, as in Experiment 2), and "Which happened first" ("O first", "the same moment", "B first");
- the learner's prediction, as a record (not marked right or wrong).

A drawing in the style of Experiment 2's results shows the two observers' times as bars on one scale (a bar to the right for later, to the left for earlier), so that a "B first" result is a bar pointing the other way.

---

## Expected Observations

- For each preset, the lab's numbers match the table in "Physics Model". O is first in the lab.
- For the three reachable and light-only events, every passing speed offered gives "O first". The case is the same for every observer.
- For the two unreachable events, some passing speeds give "O first", one gives "the same moment" (`(3 s, 5 ls)` at +0.6c), and some give "B first" (`(3 s, 5 ls)` at +0.9c, `(4 s, −5 ls)` at −0.9c). The case is still "unreachable" for every observer.
- The sign of `time² − distance²` is the same for both observers in every case (as in Experiment 2).

---

## Expected Learner Understanding

The learner should be able to say that the order of two events can differ between observers only if the events are outside each other's light cone, that for events inside or on the cone every observer agrees on the order, and that this means a cause is never found after its effect by any observer. They need not yet be able to say why the order flips.

---

## New Concepts Introduced

**Cause and effect** (as used in this experiment: could something starting at one event reach the other). The same-moment line and the light cone are reused. The standard word for "the order of events that cannot be cause and effect" is not needed.

---

## Relationship to Previous Experiments

- This group's Experiment 1: the interval is the same for every observer. Here it still is, and the learner sees the times and distances change while the case does not.
- This group's Experiment 2: the light cone, and the three cases. Here its edges decide whether order can flip. Its limit of ±0.5c was chosen in its Decision 6 to avoid this experiment.
- The first chapter's Experiment 7: the order and simultaneity of events can depend on the observer (the rod). This experiment shows exactly which pairs of events can have the order change.
- The first chapter's Experiment 9: the tilted same-moment line, reused here.
- The first chapter's Experiment 5: light's speed is a limit, used as the assumption.

---

## Relationship to Later Experiments

The next roadmap experiments, "what you see is the past", aberration and Doppler shifts, use the cone's *past* half: what an observer sees now left an event earlier, on their past cone. The order of events found here is what is *measured*, not what is *seen*, and the later experiments rely on the learner keeping those two apart.

---

## Required Physics Tests

Tests verify the physics, not just that functions exist (§10). All are for `src/physics/causeBeforeEffect.ts`.

1. `eventOrder` is `o-first`, `same-moment` and `b-first` for hand-calculated cases, including the two cells of the table (`(3 s, 5 ls)` at +0.6c and +0.9c) and the worked example.
2. For the three reachable and light-only presets, at every passing speed in a spread across `−0.999` to `0.999`, the passing observer's order is `o-first` (the time between is positive).
3. For the two unreachable presets, the passing observer's order is `b-first` when the speed is beyond `simultaneitySpeed` (above `+0.6` for `(3 s, 5 ls)`, below `−0.8` for `(4 s, −5 ls)`), `same-moment` at it, and `o-first` on the other side.
4. `simultaneitySpeed` equals `t ÷ x` for the unreachable presets, and is `null` for the reachable and light-only ones.
5. A property test over a grid of events and passing speeds: whenever the passing observer's order differs from the lab's order, the pair is unreachable (so the test would fail if order could flip for an event inside or on the cone).
6. The passing observer's `intervalSquared` and `relation` equal the lab's for every preset and every speed (as in Experiment 2).
7. The passing observer's time between the events equals `γ × (t − u × x)`, computed independently of `lorentzTransform` for a few cells of the table, so the module's use of the transformation is checked.
8. `sameMomentLineSlope` equals `u`, and an event lies above the line (`t > u × x`) exactly when the passing observer's order is `o-first`.
9. Out-of-range inputs throw `RangeError` (`|u| ≥ c`, `t ≤ 0`).
10. The result is a pure function of `(event, u)`, so playback speed cannot change it (§11).

---

## AI Tutor Behavior

Following the established sequence (observe, compare with the prediction, a conceptual question, then the explanation). Draft only; the owner approves the wording (§28.1).

1. **Observe.** "In the lab, which event happened first? And which did the passing observer find first?"
2. **Compare with the prediction.** Neutral: the learner's choice versus what the table and the drawing show.
3. **Conceptual question.** "Think about how the cone from the last experiment sorts the five events. What do the events whose order never flips have in common?"
4. **Explanation**, kept short and concrete:
   - **What the table shows,** in the learner's own numbers (for example `(3 s, 5 ls)`: the lab finds B 3.00 s after O; the observer at +0.9c finds B 3.44 s *before* O).
   - **A line that tilts but never reaches the cone's edge.** Every observer's same-moment line through O is tilted by their speed, and a speed below the speed of light means it is never steeper than 45 degrees, so never as steep as the cone's edges. So the line stays *outside* the cone. An event inside or on the cone is always on the same side of every such line as in the lab, so it always comes after O. An event outside the cone can be on the other side of a tilted line, so its order can flip.
   - **Daily-life example** (no relativity): a flash of light sent from O and a firecracker going off at B. For the flash to set off the firecracker, it must travel from O to the firecracker's place. That is just the shout across the field from Experiment 2: a signal has to make the trip. If it can, the flash comes first for everyone who measures carefully.
   - **Why we never notice.** For an observer moving at 30 meters per second, a typical car speed, which is 0.0000001 of the speed of light, two events 1 second apart could be found in the opposite order only if they were more than 10,000,000 light-seconds apart, about a third of a light-year. At everyday speeds and distances, no reversal happens.
   - **Why this is not a contradiction.** Two events outside each other's cone cannot be cause and effect, so no cause is ever found after its effect.
   - **What the speed limit does.** If something could go faster than light, it could connect two events outside each other's cone. For the observer at +0.9c in the example, an effect would be found *before* its cause. Relativity's rule that nothing outruns light is what keeps a cause before its effect for everyone. (Decision 5: a remark, with no extra control.)
5. **Limits.** The tutor says what was and was not shown: five events, one passing observer at a time, one dimension. It showed the order of events measured by each observer, not what they see with their eyes (a later experiment). It did not show anything about faster-than-light signals, only what would follow if there were any.

The tutor must not invent physics, change results, or contradict the engine (§13).

---

## Decisions Needing Human Review

1. **Is this the right next experiment?** Default: cause before effect, the next item of the approved roadmap direction, and the one Experiment 2's Decision 6 was built to lead to. Alternative: move straight to "what you see is the past", or stop the group at Experiment 2.
2. **Which events.** Default: reuse the five from Experiment 2, so the learner already knows which are reachable and which are not. Alternative: new events, with more unreachable cases at different angles.
3. **Passing speeds.** Default: seven presets from −0.9c to +0.9c in steps of 0.3, so that `(3 s, 5 ls)` at +0.6c shows the same-moment case exactly, and +0.9c and −0.9c show a reversal. Alternative: fewer presets, or a free slider (which makes the exact same-moment speed hard to hit).
4. **The picture.** Default: reuse the first chapter's same-moment line (Experiment 9), one line per observer through O, with B above or below each. Alternative: draw the passing observer's own diagram (their own axes) beside the lab's, which shows the order directly but loses the "tilted line never reaches the cone's edge" picture that explains why.
5. **Faster-than-light remark.** Default: a short remark in the tutor with the learner's own numbers, no extra control and no demonstration, so the app does not simulate physics it says is impossible. Alternative: a toggle that draws a hypothetical faster-than-light signal from O to B, which shows the reversal for the effect directly but invites the question "can I do that?". Alternative: leave the remark out.
6. **The prediction.** Default: three answers as drafted, including (b), which is never right. Alternative: two answers (yes/no), simpler but giving away that the answer is one of two.
7. **What the table shows.** Default: time (signed), distance, `time² − distance²`, which case, and which happened first. Alternative: leave out the distance and the interval, to keep the table short.
8. **The "why we never notice" example.** Default: include it, with the 30 meters per second, 10,000,000 light-seconds figures (computed from `t ÷ u`, in the tutor). Alternative: leave it out, since it is an aside from the main point.
9. **Name of the experiment.** Default: "Cause Before Effect: Can the Order of Events Change?" as the learner-facing title (the long title in this file is for the specification). Owner may prefer another.
10. **What would be left for a primary-source check.** The result (the order of events can change only for events outside each other's cone, and relativity's speed limit keeps cause before effect) is standard special relativity, and the transformation is already tested in the first chapter (Experiment 11). The tutor's remark that a faster-than-light signal would allow an effect before its cause is a standard argument, but it is a claim about what physicists conclude, and should be checked against a source before the wording is approved. The "30 meters per second" and "a third of a light-year" figures are arithmetic from the model (`1 ÷ 10⁻⁷ = 10⁷` light-seconds, about 0.32 light-years); the car's speed is a general-knowledge figure.

---

## Success Criteria

1. The physics model gives the order for each observer, and the order never differs between observers for the reachable and light-only events, at any tested speed, while for the unreachable events it does at the speeds in the table.
2. The learner predicts before running; Run requires a prediction.
3. The diagram shows each observer's same-moment line, and where B is relative to each line, in a way that does not rely on colour alone.
4. Results are shown neutrally, then explained by the tutor after the learner has responded.
5. The learner can say that the order of events can differ between observers only for events outside each other's light cone, and that this never changes whether a cause comes before its effect.
6. The experiment does not claim to explain *why* the order flips beyond the picture of the tilted line, does not show what observers *see*, and does not demonstrate faster-than-light signals.
7. Nothing in it contradicts the first chapter's Experiments 1 to 11, or Experiments 1 and 2 of this group.

---

## Implementation Notes

**Built (2026-10-14):** the physics model (`src/physics/causeBeforeEffect.ts`) and its tests (all ten required tests, plus two extra: every same-moment line stays outside the cone, and at u = 0 the passing observer agrees with the lab), and the interface: the introduction, the controls, the prediction, the animated diagram with its caption, the results panel, the tutor (`src/components/CauseBeforeEffectTutor.tsx`) and the chapter summary (`learned` and `next` in `src/App.tsx`). It is wired into the guided journey as the third chapter of the Spacetime Geometry group.

**Approved wording (owner, 2026-10-14):** the introduction, the "How to read this diagram" caption, the results panel, the tutor and the chapter summary, as they stand in `src/components/CauseBeforeEffectExperiment.tsx`. The component holds the verbatim text; this note records its structure.

*Introduction*, in this order:
1. **The question:** the flash and firecracker; "cause" and "effect" defined; the question of whether observers can disagree about which of two events came first, and whether that would break cause and effect.
2. **Some words we will use**, as a list: event, light cone (with a pond-ripple comparison), cause (the light-cone test, and why an event outside the cone cannot be caused by O), what it means for an observer to "find" the order (with a 3 light-second example), and same-moment line.
3. **What happens:** the two events, the two observers (the lab at rest and a passing observer), the predict-run-compare sequence, and the sweeping lines.
4. **Working out a possible cause:** one test (could something starting at O reach B without going faster than light?), a walking example, and the light example of an event 4 seconds after O and 1 light-second away, in three steps.
5. **Your job:** three steps, the prediction is not graded, and Run stays off until a prediction is chosen.
6. **What we assume:** four simplifications (no gravity, steady speeds, one straight line, nothing faster than light), and what "0.6c" means.

*Caption*, in this order:
1. **How to read this diagram:** place sideways, time upward, with a timetable comparison.
2. **What is really happening in the animation:** each sweeping line is an observer's "now-line", with a scanner-bar comparison, and what touching an event first or second means.
3. **Why two lines:** the lab's line is level, a mover's is tilted (right-moving rises to the right), and a mountain-range comparison.
4. **A worked example** with numbers that are not among the choices (B 6 seconds after O and 2 light-seconds right, observer at +0.5c; the tilted line is at 0.5 × 2 = 1 second at B's place, B is above it, so both find O first), in four steps.
5. **A list of what each part of the drawing is:** the ruler, the lab's clock line, O, B, the passing observer, the lab's line, the passing observer's line, the colored regions and the yellow lines.
6. **What to look for:** four steps (before, while, when it ends, then try again). It ends by saying each observer's numbers appear in the results, below the drawing.

*Results panel* (shown only when the run ends and a prediction was made; values only, no explanation, §12):
1. **What you ran:** the chosen event B and passing speed, and the learner's prediction, recorded and not marked right or wrong.
2. **A table** with one row for the lab and one for the passing observer: time from O to B (signed, minus means B was earlier), distance between O and B, time² − distance², "Could O cause B?" (reachable, light only or unreachable), and "Which event came first" (O first, the same moment or B first).
3. **"What each column means":** a list with examples, including the time² − distance² calculation (3 × 3 − 2 × 2 = 5) and its link to the light cone from Experiment 2.
4. **A bars drawing** of the signed time from O to B for each observer, on one scale around a zero line (right: B later than O; left: B earlier; a dot: the same moment), with the time and the order written beside each bar, and a "How to read this drawing" caption and "What to look for" paragraph.

*Tutor* (observe, compare with the prediction, one conceptual question, then the explanation):
1. **Observe:** which event came first in the lab, and which the passing observer found first.
2. **Compare:** the learner's prediction against this run's two findings, noting that the prediction was about any observer and the run showed one.
3. **Conceptual question:** the specification's question about what the events whose order never changes have in common.
4. **Explanation**, seven short paragraphs: the learner's own numbers plus the (3 s, 5 ls) event at +0.9c, where the order flips; why a tilted line that never reaches the cone's edge lets some events change order and not others (with the learner's own line height at B's place); the flash-and-firecracker example; why we never notice (30 meters per second, about 10,000,000 light-seconds, about 0.32 of a light-year, computed in the tutor); why this is not a contradiction; what the speed limit does (the faster-than-light remark, using the +0.9c example); and what was and was not shown.

*Chapter summary:* "What you learned" (the order changes only for events outside the cone, with the 3.00 s and 3.44 s example, the tilted-line reason and the faster-than-light remark) and "What's next" (the order found is measured, not seen, and a later experiment looks at that difference; it names no experiment, because none is approved).

**Complete-flow test (2026-10-14, headless Chrome, 500 px and 1200 px wide):** passed. The introduction shows; Run needs a prediction; results and tutor are hidden before and during the run; the results table, bars, badges and tutor step through correctly for the (3 s, 5 ls) event at +0.9c; the summary appears only after the explanation; changing the event clears the results and tutor; a second run restarts the tutor; no console errors and no horizontal overflow. Not checked: other browsers, a real learner, the check mark and "explained" saving in `localStorage`, and mid-animation visuals at other settings.

**Final review (2026-10-14) against this specification, `docs/PROJECT.md` and `AGENTS.md`:** all required tests, learner controls, the prediction gate, neutral results before the tutor's explanation, and the tutor sequence match the specification. Findings reported to the owner, not changed:
- "Light-second" was used in the "Some words we will use" list before the "Working out a possible cause" paragraph defined it. Fixed on 2026-10-14 at the owner's request: it is now defined in that list item (the distance light travels in one second, about 300,000 kilometers), and the later paragraph only reminds the learner.
- The diagram does not write "above" or "below" for B next to each line. The side is shown by B's position and by the order badges, and the caption explains it. Success Criterion 3 asks for a way that does not rely on colour alone, which the labels, dashing and badges meet.
- The tutor's faster-than-light remark is a standard argument but has not been checked against a source (Decision 10).

**Differences from the specification as written: APPROVED by the owner on 2026-11-02** ("approved, all three differences approved"; the list that follows is what was approved). Earlier wording: none had been approved yet. The results panel's column "Could O cause B?" is Claude's plain-language name for the "Which case" column the specification describes, and the results show the order as a bar drawing of signed times only (the specification's "bars" description). Other items to report to the owner for approval: the tutor's use of the (3 s, 5 ls) event at +0.9c as a fixed example in paragraphs 1 and 6, the tutor's "line height at B's place" sentence, the drafted chapter summary, the pond-ripple, walking, scanner-bar, timetable and mountain-range comparisons, the "try again" step in "Your job" and "What to look for", and the worked example's closing line "Both observers agree on the order here", are Claude's additions to the draft wording.

## Audit Update (2026-11-20)

Built to `docs/audit/spacetime-geometry/03-draft-wording.md` ("all defaults" to the seven questions of `03-gap-report.md`, with the owner's addition of a much fuller introduction with pictures and links, because "it will be difficult to understand effect before cause"; the owner then said "wording approved" in chat on 2026-11-20 after the changes listed below). **This Audit Update supersedes the interface described in "Learner Controls", "Prediction Activity", "Display", "Run", "Results Display", "AI Tutor Behavior" and "Implementation Notes" above.** The approved physics (`runCauseBeforeEffectExperiment` and the five preset events) does not change; new functions were added after it.

**What changed.**
- **Layout.** Above Part 1, with no Part heading: the introduction with five pictures (Figure A, a chain of cause and effect; Figure B, the expected order beside an imagined "effect before cause" order; Figure C, seeing an event versus finding when it happened; Figure D, the light cone; Figure E, same-moment lines), a "Want to know more?" list (seven pages read, and one recorded gap where no plain NASA, ESA or CERN page was found, §29 rule 3(c)) and a collapsed "Words and formulas" box. Then Part 1 (amber), Part 2 (pink), Part 3 (teal) and Part 4 (blue); Parts 2 to 4 appear when the first Run has finished and stay. "Start over" is always visible, greyed out until there is a guess or a run and while a run plays; the guess locks once Run is pressed.
- **Part 1** is fixed on event B = 3 s after O and 5 light-seconds to the right, and a +0.3c passing observer (`PART1_EVENT_INDEX`, `PART1_PASSING_SPEED`); all five events and seven speeds are in Part 2. The diagram shows two sweeping "now-lines" (sky-blue for the lab, purple and tilted for the passing observer) with numbered badges. After the run it draws the light cone and the settled lines, and a **strip of observer speeds** below the diagram (its own panel and scale) carries a white ring with a YOUR GUESS box in the stretch each answer names. The worked moment and the look-fors under the diagram appear only after the run.
- **Clock readings on the diagram (added 2026-11-20 at the owner's request).** When each line reaches B, a label under B gives that observer's own clock reading since O: "lab clock: 3.00 s" in sky-blue and "passing clock: 1.57 s" in purple (the Part 1 numbers, from the physics module). The caption has a puzzle step explaining that both lines meet B at the same 3-second mark of the side scale because that scale is the lab's clock and B is one point, while each observer's own clock reads a different number. The pre-run caption gives no number for the passing observer.
- **Introduction wording changed 2026-11-20:** the sentence "Imagine playing a film of the firecracker backwards" was replaced by "Imagine the firecracker going off first", because a backwards film would put the flash's arrival before its sending, which is not the order Figure B draws (bang, flash sent, flash arrives). The paragraph "What is really happening in the animation" was rewritten at the owner's request as an opening line and six numbered steps (what "now" means, the now-line, why it climbs, how it tells the order, the puzzle of the shared height, why there are two lines, the badges and clock labels).
- **Part 2** has the five events, the seven speeds and "Run your event"; its drawing and strip have a pink frame, and "Runs so far" lists each run.
- **Part 3:** the Part 1 table with a "your guess" tag, a check-up of the passing observer against the lab, "What this table tells us", and the bars picture. No table follows the settings. The old "only recorded here" line is gone; the white ring replaces it.
- **Part 4:** the tutor marks the guess in its explanation and adds the "try the other four events" sentence.

**Physics module (new functions only).** `StripRegion`, `OrderStretch`, `OrderStrip`, `orderStripForEvent`, `orderFromStrip`, `PredictionAnswer`, `guessRegion`, `guessMarkerSpeed`, `regionsOnStrip`, `guessMatchesStrip`, `CheckUpRow`, `checkUpRows`. The physics file has 24 tests (12 new) and the page 14 render tests (`CauseBeforeEffectExperiment.test.tsx`), one of which checks that the clock labels are absent at rest and match the module's numbers at the end. No deliberate breaks of the new functions were recorded. The type check, the full suite (4,194 tests) and `npm run build` passed on 2026-11-20 (the build gives only the usual chunk-size warning).

**Open.**
- **Browser:** the owner looked at the page in their own browser on 2026-11-20 and their feedback produced the changes above. The agent did not check the page in a browser. The clock labels' position under B (the vertical dashed guide line runs through them, and at B = ±5 ls they sit near the edge of the drawing) was chosen from the geometry and not viewed by the agent.
- **Wording approved by the owner on 2026-11-20 ("wording approved", in chat, after the changes above),** a blanket approval, not a line-by-line reading of the whole page.
- **Sources.** See the draft's section 10 and its recorded gap. The tutor's faster-than-light remark is still not checked against a source. Not checked: browsers other than the owner's, narrow widths, dark mode, a screen reader and a real learner.
- The chapter summary in `src/App.tsx` was not changed in this update.

## Added detail: sources for the speed limit, a portrait and real examples (Gravity 7 pass, 2026-12-02)

Built to `docs/audit/spacetime-geometry/03-enrichment-draft-wording.md` after the owner's "all defaults" to the nine questions of `03-enrichment-gap-report.md` and to the draft's questions A to E, and "wordings approved" on the built page (2026-12-02). The pattern is Spacetime Geometry 1 and 2's added-detail passes: tutor points, links and one image; **no field guide**. The prediction, Parts 1 to 3, the five pictures A to E, the guess ring, the words box, tutor points 1 to 7 and the existing 7 links do not change.

**What changed.**
- **Introduction** (`CauseBeforeEffectExperiment.tsx`, before "Some words we will use"): a "Where the question comes from" paragraph (Einstein's 1905 paper and its Section 1 sentence "all our judgments in which time plays a part are always judgments of simultaneous events", from the 1923 English translation on Norton's course site) and a **portrait of Einstein, 1904 or 1905** (Wikimedia Commons `File:Einstein_patentoffice.jpg`; the copy at `public/images/spacetime-einstein/einstein-1904-05-portrait.jpg`, 960 pixels wide, shown at 320). Its caption has a three-part look-for and a "Where the real picture comes from" line naming **both attributions**: Commons credits Lucien Chavan (1868–1942) from the Albert Einstein Archives, The Hebrew University of Jerusalem; the copy's embedded metadata names the ETH-Bibliothek Zürich, Bildarchiv, photographer unknown. Commons marks it public domain (author died 1942, published before 1931; a Swiss copyright note says it expired at the end of 1992). **The licence was read on Commons, not on either archive's page.**
- **Tutor** (`MoreOnTheLimit` in `CauseBeforeEffectTutor.tsx`, after point 7, shown with the explanation): **8, "A sharper test, with years"** (UNSW "Einstein Light": the order can be reversed "only if L is greater than cΔt"; an 80-year life; a worked check with this page's rule at 79, 80 and 81 light-years and 80 ÷ 81 = 0.988c); **9, "How sure are we that nothing goes faster than light?"** (Pittsburgh: "tachyons have never been observed"; Illinois Physics Van, 27 February 2011: "no experiments (so far)"; OPERA pointed to Spacetime Geometry 2's point 8); **10, "Looks faster than light, but is not"** (NASA Goddard's 1997 and 2003 answers on expanding space, dated and called archive answers); **11, "A real place where 'at the same time' needs a rule"** (NIST: at least 3.3 microseconds per kilometer; the Sagnac delay up to 200 ns; a worked check, 1 ÷ 299,792.458 = 3.3 millionths); **12, "Where next?"** (Spacetime Geometry 4). A source note follows.
- **Links:** a **"Going further" list of 5** after the explanation (UNSW "Einstein Light"; NIST "One Way GNSS Time Transfer"; NASA Goddard's cosmology answers; Illinois Physics Van 16708, marked as volunteer-answered; Ashby and Nelson 2009, hosted by NIST, marked technical). The "Want to know more?" paragraph is not changed.

**Physics module (new, with tests; `causeBeforeEffect.ts`).** `NIST_PATH_DELAY_MICROSECONDS_PER_KILOMETRE`, `NIST_SAGNAC_DELAY_MAX_NANOSECONDS`, `UNSW_LIFETIME_YEARS`, `orderCanFlip` (built on the existing `simultaneitySpeed`), `lightDelayMicrosecondsPerKilometre` and `pathDelayMicroseconds`. 5 new tests (29 in the file), including cross-checks (light takes 3.3356 µs per kilometer, within 2 percent of NIST's 3.3; the order cannot flip at 79 or exactly 80 light-years but can at 81, at 80 ÷ 81 = 0.988c). Five deliberate breaks (milli for micro, adding for multiplying, counting the cone's edge as flippable, an inverted flip test, a Sagnac figure of 20), each caught. 7 new render tests (21 in the file). The full suite (5,192 tests), the type check and `npm run build` passed on 2026-12-02.

| Idea | Source | Status |
|---|---|---|
| Order can flip only if L is greater than cΔt; the 80-year example | UNSW "Einstein Light" (University of New South Wales physics outreach; no date shown) | **Read in raw text 2026-12-02** |
| Tachyons never observed | Norton, University of Pittsburgh (revised 22 September 2024); Illinois Physics Van (27 February 2011) | Read in raw text. Norton cites no search or bound |
| Distant galaxies and the speed limit | NASA Goddard, "Ask an Astrophysicist" (answers of 1997 and 2003) | Read in raw text. **An archive, not a modern explainer** |
| Clock comparison needs a path-delay rule | NIST "One Way GNSS Time Transfer" (no date shown); Ashby and Nelson 2009 | Read in raw text; the paper's text decoded by a helper, not read by the agent. **Neither says in plain words that simultaneity depends on the observer** |
| Einstein's Section 1 sentence | Einstein 1905, 1923 translation on Norton's course site | Read in raw text |
| Portrait | Wikimedia Commons `File:Einstein_patentoffice.jpg` | Licence read on Commons only; **attributions differ** (Chavan; ETH, photographer unknown) |
| Entanglement cannot send a message | none | **Not discussed.** The Nobel 2022 page says only that no signal seems to be needed; no official page read says outright that it cannot send a message |
| Relativity of simultaneity and causality, plain official page | none | **No plain page from NASA, ESA, CERN, NIST or LIGO found (§29 rule 3(c)), searched 2026-11-20 and 2026-12-02.** Fermilab's pages returned 403 and are unread |

**Facts that may change.** None of the pages is dated for a figure that moves; NIST's page has no date.

**Open.** Fermilab's pages (403), the journals' own pages, any official page on entanglement, the original photographer of the portrait, and the Ashby and Nelson text read directly are not done. The flash-and-firecracker example, the car in point 4 and the steps of points 2 to 6 remain the page's own (flagged in the source note). The Illinois answer's sentence that a cause preceding its effect is something "we believe" is deliberately not used as a source for the page's claim. **Checked 2026-12-02 (agent, Chrome, about 1,300 by 594):** the introduction paragraph and the portrait (960 pixels natural width, caption), a Part 1 run with the guess "No, every observer finds O first", the tutor's three questions, points 8 to 12 rendered, the 5 "Going further" links. Not checked: other guesses, Start over, the opened words box, each link opened in a browser, narrow widths, dark mode, other browsers, a real learner.

### Audit Update: opening hook and field guide (2026-12-19)
Step 10 of the clean-up plan, the third of the group's ten experiments. Built on the owner's standing "approve all defaults" (2026-12-15), then approved by the owner after review (2026-12-19, "approved. update specs and commit"). Wording and source table: `docs/audit/spacetime-geometry/03-fieldguide-draft-wording.md`. Commit `611b3e0`. No change to the approved physics: existing exports and values are as before.

1. **Opening hook**, a callout above "The question": ESO's release eso0708 (24 February 2007) on Supernova 1987A, "at a distance of 163,000 light-years"; the first signs "noticed early on 24 February" 1987; "A few hours earlier, still on 23 February, two large underground detectors - in Japan and the USA - had registered the passage of high-energy neutrinos." It says nothing about whether observers can disagree about order or about the cone (§12); a render test checks this.
2. **"The cause before effect field guide"**, seven sections after the tutor's explanation and the "Going further" list: (1) myth, fact or mystery (seven rows); (2) our own picture "How slow can an observer be and still find the order flipped?" (for the Moon, Mars at its closest, the Sun, Voyager 1 and the Andromeda Galaxy and a chosen gap, a bar on a logarithmic speed scale ending at the slowest observer who can find the order flipped, gap ÷ distance times light's speed; no bar where the gap is as long as light's trip or longer; marks for a brisk walk, the space station, Earth round the Sun and light), with gap buttons (1 second, 1 minute, 1 hour, 1 day, 1 year), a log slider, a table, a full caption, a worked moment (Andromeda at one day: 1.1 × 10⁻⁹ times light's speed, about 0.33 metres a second; a brisk walker's "now" there shifts by about 4.1 days each way, our arithmetic) and three-part look-fors; (3) ESO's photograph of SN 1987A (eso0708a, credit ESO, CC BY 4.0, the 1,280-pixel size, shown at 460 pixels wide); (4) a five-row timeline (1905 to 24 Feb 2007); (5) how sure; (6) where the sources differ (163,000 against 170000 light-years; the walker's shift rests on rounded inputs; Einstein Online does not say the order flips); (7) four new links. It does not teach why the neutrinos were noticed first, entanglement, or what the sky shows (Spacetime Geometry 4).
3. **Physics module (new exports only, tested):** `ANDROMEDA_DISTANCE_LIGHT_YEARS`, `SN_1987A_ESO`, `WALKING_SPEED_MILES_PER_HOUR`, `WALKING_SPEED_METRES_PER_SECOND`, `metresPerSecondToFractionOfLight`, `OrderPlace`, `ORDER_PLACES`, `GAP_BUTTONS`, `GAP_SLIDER`, `flipVerdict`, `flipVerdictsForGap`, `gapSliderSeconds`, `nowShiftSeconds`, `walkerNowShiftSeconds`, `REFERENCE_SPEEDS`. Nine new tests (37 in the file); ten new render tests (`CauseBeforeEffectFieldGuide.test.tsx`).
4. **Sources (read 2026-12-19):** ESO eso0708 (through a helper), ESO's image page eso0708a and copyright page (raw HTML), NASA's "Messier 31 (The Andromeda Galaxy)" (page updated 10 November 2026, through a summarising tool), Einstein Online's "The definition of 'now'". Earlier: the sources of tutor points 8 to 12 (2 Dec 2026); the NHS walking figure and NASA's space-station and Earth-orbit speeds (7 Dec 2026, not re-read).
5. **Open.** No plain official page says that the order of events can differ between observers (Einstein Online's page says only that simultaneity depends on the frame); ESA/Hubble pages returned 403 and were not used; no official page read gives detector names or neutrino counts for SN 1987A, so none is stated. The walker's "now" shift is our own calculation from the page's rule and two rounded figures. Not checked: sections 1 and 4 to 7 by eye, narrow widths, dark mode, other browsers, whether the four new links open, the slider at its extremes, a deliberate-break pass on the new render tests. Checked in Chrome on 2026-12-19: the hook, the picture with the buttons, the table and the ESO photograph; no page errors.

