# Experiment 9 (Spacetime Geometry): The Traveler's Whole Sky, Direction, Color and Brightness Together

**Status: APPROVED by the owner on 2026-10-16 ("approve", read as approving the specification with all twelve "Decisions Needing Human Review" on their defaults, including the one-line edit of Experiment 8's "What's next", not yet made; Claude should say so if the owner meant otherwise). Proposed by Claude per `CLAUDE.md` §23 Stages 1 to 3 on 2026-10-16, at the owner's direction. Implementation has begun (see "Implementation Notes"). The owner chose this plan on 2026-10-16: Experiment 9 (this one, the whole sky, which includes brightness), then Experiment 10 (a fast object looks rotated, not squashed), then a closing "putting it all together" section on Experiment 10's page that recaps the whole group (not an experiment, no predictions, no new physics). The pushing-harder-gives-less-speed idea was left to that recap, at most a sentence or two. All learner-facing wording below is draft wording for the owner's line-by-line approval (§28.1). Every number marked "computed" was computed by script on 2026-10-16 and must be re-checked by the physics tests before the build is approved.**

**Group:** "Spacetime Geometry: What Is Real, What Is Seen". This is the ninth experiment of the group. It finishes the thread of Experiments 7 and 8 (what a fast traveler sees when looking out at the stars: where the stars are, then what color) with the missing third property, **brightness**, and puts the three together in one picture. Experiment 7's "What's next" promised "colour and brightness"; Experiment 8 delivered the colour and left brightness for here (its Decision 1).

---

## Overview

Experiment 7 showed that a fast traveler sees the stars **crowded ahead**. Experiment 8 showed that their light is **shifted toward blue ahead and toward red behind**, and, surprisingly, even a star the lab sees sideways is shifted toward blue. This experiment asks the last question about the same ring of stars: **how bright does each star look?**

> **A traveler flying through the ring of stars sees the stars ahead brighter than the lab does, and the stars behind dimmer. And, as with the color, even the star the lab sees exactly sideways looks brighter.**

The situation is the one of Experiments 7 and 8: a ring of 24 distant stars at rest in the lab, evenly spaced, each sending out the same single color (550 nanometres) and the same brightness as far as the lab is concerned; a traveler flies through the middle at a steady speed. The new idea is one number per star, the **brightness factor** `B' ÷ B`: the brightness the traveler measures divided by the brightness the lab measures for the same star. Above 1 means brighter for the traveler; below 1 means dimmer.

The result is the **square** of the color's shift factor of Experiment 8:

`B' ÷ B = (f' ÷ f)² = ((1 + β cos θ) ÷ D)²`

The learner is given the reason in plain terms: light arrives as a stream of tiny packets (photons). A traveler flying toward a star meets the packets **more often** (by the factor `f' ÷ f`) and each packet carries **more energy** (by the same factor, because a bluer light's packets carry more energy), so the energy arriving each second goes up by that factor **twice over**. Flying away does the opposite twice over.

The run builds the traveler's whole sky **in three layers**, each one a property the learner has already met or is about to meet: first the **direction** (Experiment 7), then the **color** (Experiment 8), then the **brightness** (new). At the end the learner has one picture in which each star has the direction, the color (or UV/IR marker) and the brightness the traveler measures.

A neat connection that the experiment makes visible: **a star is brighter for the traveler exactly when it is bluer** (the factor is above 1 for both), and **dimmer exactly when it is redder**. The line where blue turns to red (Experiment 8's crossing line) is also the line where brighter turns to dimmer.

Honest limits, stated to the learner and not hidden:

- **Every star is a single point sending out one pure color.** Real stars send out a mixture of colors; the real sky would change in a more complicated way.
- **"Brightness" means the energy of light arriving each second on a surface that faces the star, as measured by each observer's instrument.** It is not what an eye would report: an eye cannot see ultraviolet or infrared, and it does not respond to brightness in a simple proportional way. Where light has shifted outside the visible range, it still has a brightness for an instrument, but the picture marks it with UV or IR as in Experiment 8.
- **Only each star's own brightness is shown.** Nothing is said about the total light of the whole sky, the glow between the stars, or the brightness of extended objects (these change differently).
- **A flat slice of the sky** (the ring), as in Experiments 7 and 8, and **the stars are very far away and at rest in the lab**.
- **The formula is used, not derived.** One sentence says where it comes from, with a worked example.

---

## Learning Objective

After this experiment, the learner should understand:

1. **The brightness of a star depends on how the observer moves**, not only on the star. A traveler sees a star it is flying toward **brighter** than the lab does, and a star it is flying away from **dimmer**. Nothing about the star has changed.
2. **The size of the change depends on speed and direction, and is larger than the color's change.** The brightness factor is the **square** of the color's shift factor: `((1 + β cos θ) ÷ D)²`. It is largest straight ahead (`(1 + β) ÷ (1 − β)`, 4.00 at 0.6c) and smallest straight behind (`(1 − β) ÷ (1 + β)`, 0.25 at 0.6c).
3. **Even the star the lab sees exactly sideways looks brighter** (by `1 ÷ D²`, 1.56 at 0.6c). The reason is the same as for the color (time dilation, Experiment 3), applied twice.
4. **The reason for the square:** two things change at once. The traveler meets the packets of light **more often**, and each packet carries **more energy**. Each is changed by the same factor, so the energy arriving each second is changed by that factor twice. (For a star behind, both go the other way.)
5. **Direction, color and brightness are three properties of one ray of light, and one calculation gives all three.** The ray's energy and direction change together (Experiments 5 and 7). A star shifted toward blue is brighter; a star shifted toward red is dimmer; the line between them is the same line.
6. **The stars have not changed.** Neither the lab's view nor the traveler's is "the real sky". Each observer measures the light that reaches them.

---

## Physical Situation

### Reused

- Flat spacetime, constant velocities, `c = 1`; the traveler's speed `β` and the time dilation factor `D = √(1 − β²)` (Experiment 3).
- **The ring of 24 stars, the lab's angle `θ`, the traveler's angle `θ'`, the direction of travel, the two pictures, the star we follow, the wedges, the four speed presets** (Experiment 7, `src/physics/aberration.ts`).
- **The shift factor `f' ÷ f`, the wavelength, the visible range, the UV and IR markers, the spectrum bar and the crossing line** (Experiment 8, `src/physics/dopplerShift.ts`).
- **The energy of a pulse of light** and `E = h f` (Experiment 5, Experiment 8). A beam of light is a stream of photons, each of energy `h f`; the word "photon" is already used in this project (Experiment 5).

### What is new

- **Brightness** of a star as an observer measures it: the energy of light arriving each second on a surface that faces the star. It is the number of photons arriving each second multiplied by the energy of each.
- **The brightness factor `B' ÷ B`:** the traveler's brightness divided by the lab's for the same star. Above 1 is brighter, below 1 is dimmer.
- **Why it is the square:** the photons arrive `f' ÷ f` times as often, and each carries `f' ÷ f` times the energy.
- **The "whole sky" picture:** each star drawn with its direction, its color and its brightness, together.

### Simplifying assumptions (all stated to the learner in plain language)

- All the stars are very far away, at rest in the lab, on one ring in the plane of the traveler's motion; each sends out one pure color of 550 nanometres, and each has the same brightness for the lab (the lab's brightness for any star is taken as 1, so the factor is the traveler's brightness in lab-star units).
- The traveler moves at a steady speed through the centre of the ring; only that moment is looked at.
- Brightness means what an instrument facing the star measures, not what an eye reports.
- Only the brightness of each star is shown, not that of any extended object or of the whole sky.

### Not introduced

The "headlight effect" as the name of a moving *source's* beaming (the formula for a moving source differs from this one, and the learner is not told it), the brightness of extended objects (surface brightness), the total light of the sky, the cosmic microwave background's directional warmth, the magnitude scale astronomers use, and the fast object looking rotated (Experiment 10).

---

## Physics Model

### The rule

From Experiment 8, the traveler measures a star's light at the frequency factor `f' ÷ f = (1 + β cos θ) ÷ D`. A beam of light is a stream of photons. The traveler meets photons `f' ÷ f` times as often as the lab, and each photon has energy `h f' = (f' ÷ f) h f`. The energy arriving each second on a surface facing the star therefore changes by the product:

`B' ÷ B = (f' ÷ f)² = ((1 + β cos θ) ÷ D)²`

Written with the traveler's own angle `θ'` for the same star (the same number):

`B' ÷ B = (D ÷ (1 − β cos θ'))²`

The everyday (non-relativistic) result for the same two effects, for an observer moving toward the star, is `(1 + β cos θ)²`, so the relativistic factor is the everyday one divided by `D²`.

(The derivation of "the photons arrive `f' ÷ f` times as often" is not given to the learner, and has **no source check** yet; see "Real-World Facts Used". It is the standard transformation of a plane light wave, and the tests check that the energy route and the angle route agree.)

### Worked example (also for the tutor, with real numbers)

`β = 0.6`, so `D = 0.8`.

- **Straight ahead, `θ = 0°`:** `f' ÷ f = 2.00`, so photons arrive twice as often and each has twice the energy: `B' ÷ B = 2.00 × 2.00 = 4.00`. The star looks four times as bright.
- **The star the lab sees sideways, `θ = 90°`:** `f' ÷ f = 1.25`, `B' ÷ B = 1.25² = 1.5625`, about 1.56. The everyday answer would be 1.00.
- **Straight behind, `θ = 180°`:** `f' ÷ f = 0.50`, `B' ÷ B = 0.25`. The star looks a quarter as bright.
- **The crossing line:** `B' ÷ B = 1` exactly where `f' ÷ f = 1`, so at the same lab angle, `θ = 109.5°` (traveler's angle `70.5°`) at 0.6c, the line of Experiment 8.

### Numbers (computed 2026-10-16; the tests recompute them)

`B' ÷ B` for a lab angle `θ`:

| lab `θ` | `β = 0.3` | `β = 0.6` | `β = 0.9` | `β = 0.99` |
|---|---|---|---|---|
| 0 | 1.857 | 4.000 | 19.000 | 199.0 |
| 30 | 1.744 | 3.608 | 16.665 | 173.4 |
| 60 | 1.453 | 2.641 | 11.066 | 112.3 |
| 90 | 1.099 | 1.563 | 5.263 | 50.25 |
| 120 | 0.794 | 0.766 | 1.592 | 12.82 |
| 150 | 0.602 | 0.361 | 0.256 | 1.022 |
| 180 | 0.538 | 0.250 | 0.053 | 0.005 |

The number of the 24 stars that are brighter for the traveler (`B' ÷ B > 1`) is 13, 15, 17 and 21 at the four speeds, and dimmer 11, 9, 7 and 3: the same counts as the stars shifted toward blue and toward red in Experiment 8, because a factor above 1 for the color is above 1 for the brightness.

The everyday comparison for the tutor (computed): for the lab-sideways star the everyday brightness factor is 1.00 at every speed; the relativistic factor is 1.099, 1.563, 5.263 and 50.25.

### New: a small independent physics module

```typescript
// src/physics/travelerSky.ts (proposed)
export function brightnessFactorOf(labAngleDegrees: number, speed: number): number
// (frequencyFactorOf)², with exact values on the line of travel
export function brightnessFactorFromTravelerAngle(travelerAngleDegrees: number, speed: number): number
// (D ÷ (1 − β cos θ'))², the second form
export function everydayBrightnessFactorOf(labAngleDegrees: number, speed: number): number
// (1 + β cos θ)², for the tutor's comparison
export function runTravelerSky(speed: number, sourceNm = 550): TravelerSkyResult
// the 24 stars, each with lab angle, traveler angle, color factor, wavelength, range, brightness factor;
// counts brighter and dimmer; the crossing angles in both skies; D
```

It reuses `runSky`, `travelerAngleOf` and `rayAsMeasuredByTraveler` from `aberration.ts`, and `frequencyFactorOf`, `wavelengthNm`, `rangeOf`, `runDoppler` and the crossing angles from `dopplerShift.ts`, and invents no new physical assumption. Out-of-range inputs throw `RangeError` (as those modules do).

---

## Learner Controls

1. **The traveler's speed:** four presets, 0.3c, 0.6c, 0.9c, 0.99c (as Experiments 7 and 8).
2. **Run:** gated on both predictions.

Changing the speed clears the predictions (the size of the change depends on it).

---

## Prediction Activity

Draft wording (§28.1). Two questions, in this order, both answered before Run is enabled (the pattern of Experiment 8). Not scored while the learner is predicting; the tutor's explanation marks each as matched or not matched (the pattern the owner chose for Experiment 8).

> **Question 1.** Every star has the same brightness for the lab. The traveler flies through the middle of the ring at the speed you chose. The star straight ahead of the traveler is the one the traveler is flying toward. Compared with the lab's view of that star, does the traveler see it **brighter**, **the same brightness**, or **dimmer**?
>
> **Question 2.** Now take the star that the lab sees exactly sideways: it is neither ahead of the traveler's path nor behind it. Does the traveler see it **brighter**, **the same brightness**, or **dimmer** than the lab sees it?

Right answers: Question 1, brighter; Question 2, brighter, at every speed offered. Question 1 follows from the idea of Experiment 8. Question 2 is the surprise, and tests whether the learner can carry the lesson of Experiment 8 (the color of the sideways star shifted) to brightness. The wording gives no hint of the answer, and both questions ask about direction of change only, not a number.

---

## Experiment Behavior

### Introduction (draft; the owner approves the wording, §28.1)

The rules are those of Experiments 5 to 8 (`CLAUDE.md` §15, §12): every term defined in plain language before it is used, a concept before its formula, a worked example with real numbers after the run, a daily-life example for an idea that is not obvious, nothing the learner is asked to predict revealed in advance, and a collapsed "Words and formulas" panel that gains the formula only after the run.

- **The question.** In Experiment 7 we saw that a traveler and the lab see the same stars in different directions. In Experiment 8 we saw that the colors can differ too. Does the **brightness** of a star differ as well? And what would the traveler's sky look like with all three differences at once?
- **New words, each with an example.**
  - **Brightness:** how much energy the light from a star brings to a surface facing it each second. A brighter star brings more. (Also repeated: frequency, wavelength, nanometres, UV and IR, the shift factor `f' ÷ f`, from Experiment 8, each in one line.)
  - **Photon:** a tiny packet of light. Light from a star reaches you as a stream of photons. A bluer light's photons carry more energy each than a redder light's. (The word was met in Experiment 5; it is repeated here in one sentence.)
  - **The brightness factor `B' ÷ B`:** the brightness the traveler measures divided by the brightness the lab measures for the same star. 2.00 means twice as bright; 0.50 means half as bright.
- **An everyday example that does not reveal the answer** (Decision 5, wording to approve): "How hard it rains on you can depend on whether you stand still, run into the rain or run away from it. The rain has not changed. What reaches you has." The direction of the change is not said.
- **What happens.** The ring of 24 stars is shown as the lab sees it. Then the traveler's sky is built in **three layers**: first where each star is (the direction, as in Experiment 7), then the color of each star (as in Experiment 8), then how bright each star is. When all three layers are on, you are looking at the traveler's whole sky.
- **Your job.** Choose the traveler's speed. Predict the brightness of two stars, as asked. Press Run. You are not graded while predicting; the tutor will compare your predictions with the result afterwards.
- **What we assume.** Every star is a single point sending out one pure color; the stars are very far away and at rest in the lab; the traveler moves at a steady speed; we show a flat slice of the sky; "brightness" is what an instrument facing the star measures, not what an eye reports; and we show each star's own brightness, not the glow of the whole sky.

### Display

Two pictures of the sky, side by side (stacked on a narrow window), on the dark-canvas style of Experiments 7 and 8 and on the same scale: **The lab's sky** (sky blue outline) and **The traveler's sky** (purple outline), with the ring, the traveler at the centre, the direction of travel, the labeled stars, the star we follow, the star straight ahead, the wedges, the UV and IR markers and the crossing line, all as in Experiments 7 and 8. The new element is **brightness, drawn as the size and strength of a soft glow around each star**:

- In the lab's sky every star has the same glow (the lab's brightness, taken as 1).
- In the traveler's sky each star's glow is scaled by its brightness factor: a brighter star has a bigger, stronger glow, a dimmer star a smaller, fainter one. The glow's scale is the same in both pictures, so the learner can compare any two stars. Because the factor ranges from 0.005 to 199 across the speeds, the glow uses a compressed scale, and **the number is always written on the labeled stars** (straight ahead, the star we follow, straight behind) as `×4.00`, so the picture never has to be read by eye alone (§14.2).
- A star shown as a UV or IR marker keeps its marker and has its glow drawn around it, since its brightness is still measured by an instrument.

A **brightness bar** under the pictures (beside the spectrum bar of Experiment 8): a scale of `B' ÷ B` on a logarithmic axis from 0.1 to 100 (a worked reading in the caption explains why a log scale is used), with the lab's mark at 1, and, after the run, marks for the three labeled stars with their factor and the label "off the end" where one lies past either end.

A **"How to read this diagram"** caption beneath, written to the standard of `CLAUDE.md` §14 and in the picture-by-picture style the owner asked for on Experiment 8 (a sentence on who the lab observer and traveler are and what "at the moment the traveler passes through the centre" means; each picture in turn; every drawn element; each term; what appears when, in the order of the three layers; a worked moment with real numbers; and "what to look for"). The caption does not say which way any brightness changes before the run.

### Run

Staged, at a pace the learner can follow (the physics result does not depend on playback speed, §11):

1. The lab's sky appears: 24 stars, one color, one brightness.
2. **Layer 1, direction.** The traveler's sky is built a pair of stars at a time, from straight ahead around to straight behind, in the lab's color and brightness, as in Experiment 7. A label says "Layer 1: direction".
3. **Layer 2, color.** Each star takes the color (or UV/IR marker) the traveler measures, as in Experiment 8. A label says "Layer 2: color".
4. **Layer 3, brightness.** Each star's glow grows or shrinks to its brightness factor, starting from straight ahead. A label says "Layer 3: brightness". The brightness bar's marks, the wedge counts and the crossing line appear.
5. The results table, and then the tutor.

### Results (neutral, then explained by the tutor after the learner has responded)

For the chosen speed: a table of the seven stars of Experiment 7 (lab angle 0° to 180° in steps of 30°) with the traveler's angle, the shift factor `f' ÷ f`, the wavelength and range, and the brightness factor `B' ÷ B`; the number of stars brighter and dimmer than the lab sees them (of the 24); the crossing angle in the traveler's sky; the time dilation factor `D`; and the learner's two predictions, recorded and not marked. Nothing says why.

---

## Expected Observations

- The traveler's sky is **bright ahead and dim behind**, with the brightest star straight ahead and the dimmest straight behind.
- The star the lab sees sideways is **brighter** for the traveler, at every speed, and more so at higher speed (1.10, 1.56, 5.26 and 50.25 times).
- The brightness changes **more than the color**: at 0.6c the star straight ahead has twice the frequency but four times the brightness.
- A star is brighter exactly when it is bluer: the 13, 15, 17 and 21 brighter stars are the same stars as the blueshifted ones of Experiment 8, and the dividing line is the same line.
- The faster the traveler, the more extreme the brightness: at 0.99c the star straight ahead is 199 times as bright, and the star straight behind is about 1/200 as bright.

## Expected Learner Understanding

The learner should be able to say that the brightness of starlight measured by a moving observer depends on the observer's direction of motion: brighter ahead, dimmer behind, and, surprisingly, brighter even at "sideways"; that it changes by the square of the color's factor because the photons arrive more often and each carries more energy; that the stars have not changed; and that direction, color and brightness are three properties of one ray that change together. They should not leave thinking that the picture shows what an eye would see, or that real stars are single points of one pure color.

---

## New Concepts Introduced

**Brightness of a star as an observer measures it**, **the brightness factor `B' ÷ B`**, the idea that **the energy arriving each second depends on two things (how often photons arrive and how much energy each carries)**, and the idea that **the direction, the color and the brightness of a ray are three observer-dependent measurements of one thing**.

## Relationship to Previous Experiments

- **Experiment 7 (aberration):** the same ring, angles and ray; layer 1 of the run is Experiment 7.
- **Experiment 8 (the Doppler effect):** the same factor `f' ÷ f` and the same colors and crossing line; layer 2 of the run is Experiment 8. This experiment squares the factor for brightness (Experiment 8's Decision 1 deferred brightness to here).
- **Experiment 5 (energy, momentum and mass):** the energy of a pulse of light, `E = h f`, and photons.
- **Experiment 3 of the first chapter (time dilation):** the extra factor `1 ÷ D²` in the sideways case is the time dilation factor, applied twice.
- **Experiment 4 (what you see is the past):** unchanged; the stars are far away and at rest, so light travel time does not enter.

## Relationship to Later Experiments

- **Experiment 10 (a fast object looks rotated, proposed):** it uses the directions of Experiment 7 and the light travel time of Experiment 4, together with the shortening of a moving object; it does not need color or brightness.
- **The closing recap** (a section on Experiment 10's page, not an experiment): recaps the group, including seen versus measured.

---

## Required Physics Tests

(For `src/physics/travelerSky.test.ts`; the numbers are recomputed in the tests.)

1. At `β = 0`, `brightnessFactorOf(θ, 0) = 1` for every `θ`.
2. The brightness factor is the square of Experiment 8's `frequencyFactorOf`, at several `θ` and `β`.
3. The two forms agree: `brightnessFactorOf(θ, β)` equals `brightnessFactorFromTravelerAngle(θ', β)` with `θ' = travelerAngleOf(θ, β)`.
4. The energy route agrees: `brightnessFactorOf(θ, β)` equals the square of the `energy` returned by `rayAsMeasuredByTraveler(θ, β)` (for `E = 1`).
5. Straight ahead, `(1 + β) ÷ (1 − β)`; straight behind, `(1 − β) ÷ (1 + β)` (the table's values).
6. At `θ = 90°`, the factor is `1 ÷ D²` (1.099, 1.563, 5.263, 50.25), and the everyday factor is exactly 1.
7. The factor falls steadily as `θ` rises from 0° to 180°, at every `β > 0`.
8. The table of factors above, to a stated tolerance.
9. The counts of stars brighter and dimmer (13/11, 15/9, 17/7, 21/3) equal Experiment 8's counts toward blue and toward red, and the factor equals 1 at Experiment 8's crossing angles.
10. Relativistic factor = everyday factor ÷ `D²`, at every `θ` and `β`.
11. A star is brighter exactly when its color factor is above 1, dimmer exactly when below 1, at every star of the ring and every speed.
12. The symmetry between the stars above and below the line of travel (`θ` and `360° − θ` give the same factor).
13. `RangeError` for `speed < 0` and `speed ≥ 1`, and for a non-finite angle.

---

## AI Tutor Behavior

The same pattern as Experiments 3 to 8 (`CLAUDE.md` §13): **observe, compare with the predictions, a conceptual question, then the explanation**, after the learner has responded. The tutor does not invent physics and reports only what the physics module produced. The explanation begins by marking each prediction as matched or not matched (the owner's choice for Experiment 8).

1. **Observe.** "Look at the two pictures, the bars and the table. What do you notice about the brightness of the stars in the lab's sky and in the traveler's sky? Compare it with the colors."
2. **Compare with the predictions.** "You predicted that the star straight ahead would look [brighter / the same / dimmer] and the sideways star [brighter / the same / dimmer]. In this run, the straight-ahead star's brightness factor was [factor] and the sideways star's was [factor]. Comparing that with your predictions, what do you notice?"
3. **Conceptual question.** "The stars have not changed. So why would a star that is neither ahead nor behind look brighter? And why would the brightness change by more than the color did?"
4. **Explanation**, after the learner has responded (the owner's wording to approve):
   0. **Your predictions, marked,** each beside the result.
   1. **What the results show,** in the learner's own numbers (the factors of the three labeled stars; the counts; the crossing angle).
   2. **A daily-life example: rain.** Running into the rain you are hit more often by drops, and each drop hits harder. The rain has not changed. The two effects add up to much more rain on you than from either alone (in the same way, but with different numbers, as the two effects on light).
   3. **The two effects, with simple math.** Light arrives as photons. If the traveler flies toward a star, the photons arrive more often by the factor `f' ÷ f`, and each carries more energy by the factor `f' ÷ f`. At 0.6c, for the star straight ahead, `f' ÷ f = 2.00`: twice as often and twice the energy each, `2.00 × 2.00 = 4.00` times the energy each second. For the star straight behind, `0.50 × 0.50 = 0.25`.
   4. **Why the sideways star is brighter: time dilation twice.** The sideways star has the everyday factor 1.00 for both, and the real factor is `1 ÷ D` for each (`D = 0.8`, so `1.25`), so `1.25 × 1.25 = 1.56`.
   5. **The worked formula,** with the learner's own speed and the sideways star: `B' ÷ B = ((1 + β cos θ) ÷ D)² = (1 ÷ D)²`.
   6. **Direction, color and brightness are one calculation.** The same change of a ray's energy that gave the angle (Experiment 7) gave the color (Experiment 8) and now the brightness. A star is brighter exactly when it is bluer, and the line where blue turns to red is also where brighter turns to dimmer (the dashed line of the picture).
   7. **What was shown and not shown.** Single points of one pure color, a flat slice of the sky, brightness as an instrument measures it and not an eye, no glow of the whole sky and no extended objects.

### Chapter summary (draft, for the owner's review)

Shown below the experiment only after the tutor's explanation. "What you learned": a traveler's whole sky differs from the lab's in three linked ways: the stars are crowded ahead, shifted toward blue ahead and toward red behind, and brighter ahead and dimmer behind, by `((1 + β cos θ) ÷ D)²`: at 0.6c, 4.00 times as bright straight ahead and 0.25 times straight behind. Even the star the lab sees sideways is brighter, by `1 ÷ D²` (1.56 at 0.6c). A star is brighter exactly when it is bluer. The stars have not changed. "What's next": a pointer to Experiment 10 (a fast object looks rotated, not squashed), if the owner approves that experiment's direction (Decision 7).

---

## Real-World Facts Used, and Source Status

| Statement | Source | Status |
|---|---|---|
| The energy of light is proportional to its frequency, `E = h f`; light arrives as photons | Standard physics; already in Experiments 5 and 8 | Not checked in this session |
| A distant star's brightness measured by an observer moving toward it changes by the square of the Doppler factor (photons arrive more often, each has more energy) | Derived here from the transformation of a plane light wave; checked on 2026-10-16 against two secondary sources: Oikofuge's "The Celestial View From A Relativistic Starship, Part 3" (the energy received varies as η², from the photon energy and the photon rate each changing by η, for point sources) and John Baez's Physics FAQ page on the relativistic spaceship (qualitative: stars in front get brighter, from the rear fainter, because photons arrive more often toward the source) | Checked against secondary sources only; no original paper or textbook |
| The visible range is about 400 to 700 nanometres | Experiment 8's table | Unchecked there too |
| Rain hits you more often and harder when you run into it | General knowledge | Widely stated; used only as a qualitative picture |
| Everything in "Not introduced" (moving-source beaming, the cosmic microwave background's directional warmth) | Not used | Left out because it has no source check |

---

## Decisions Needing Human Review

Each has a default; the owner may change any of them.

1. **One experiment with three layers, or three experiments.** Default: one experiment, with the run in three layers (direction, then color, then brightness) and brightness as the only new idea. Alternative: a brightness-only experiment and leave the combined picture to the recap.
2. **Predictions about brightness only, or about all three.** Default: two questions about brightness only (straight ahead, then sideways), because direction and color were predicted in Experiments 7 and 8. Alternative: also ask for a prediction about the sideways star's direction or color.
3. **How brightness is drawn.** Default: the size and strength of a glow around each star on a compressed scale, with the number written on the labeled stars, plus a logarithmic brightness bar. Alternative: the size of the dot itself, or a plain number next to every star.
4. **The brightness bar's scale.** Default: logarithmic from 0.1 to 100, with "off the end" for the rest (at 0.99c the factor reaches 199 and 0.005). Alternative: a table only, no bar.
5. **An everyday example in the introduction.** Default: rain on a person who stands still, runs into it or runs away, with the direction of the change not stated. Alternative: none in the introduction, only in the tutor. (Risk: it previews the answer to Question 1.)
6. **Layer toggles after the run.** Default: none; the layers are shown in order during the run only. Alternative: three on/off buttons after the run, to turn color and brightness on and off and compare.
7. **The chapter summary's "What's next".** Default: points to Experiment 10 (a fast object looks rotated, not squashed), now that the owner has chosen the order. Alternative: no pointer. A one-line edit of Experiment 8's "What's next" (now "This group has no further experiment yet.") is also needed, with the owner's approval.
8. **Total light of the sky.** Default: not shown or mentioned (the sum of the stars' factors, 27.6, 44.3, 177 and 1,797 at the four speeds, is a separate idea). Alternative: add it as a result line.
9. **Speed presets.** Default: 0.3c, 0.6c, 0.9c and 0.99c, as in Experiments 7 and 8. Alternative: add 0.1c.
10. **A real example in the tutor.** Default: none (the examples considered have no source check or use a different formula; see "Real-World Facts Used"). Alternative: one, after a source check.
11. **The name "headlight effect".** Default: not used (it names a moving source's beaming, whose formula differs). Alternative: use it after the run, with that caution.
12. **Spacetime diagrams.** Default: none; this experiment is about light arriving at an observer, not events.

---

## Success Criteria

1. The physics module gives, for each speed and lab angle, the brightness factor, and the numbers agree with the table above (to a stated tolerance), with the square of Experiment 8's factor, and with the independent energy route and the traveler-angle form.
2. The learner predicts both questions before the run; Run requires both.
3. The two pictures show the same 24 stars, labeled, with the lab's single brightness and color and the traveler's measured direction, color (or UV and IR marker) and brightness clearly different, and never rely on size or color alone (the numbers are written on the labeled stars).
4. The brightness bar and the crossing line show the contrast between the two pictures and between "sideways" and "where brighter turns to dimmer".
5. The run shows the three layers in order and names each.
6. The results are neutral; the explanation comes only after the learner has responded; the predictions are marked only in the explanation.
7. The introduction and caption define every term and formula, with a worked example and a note of what the formula does not mean, and neither says which way any brightness changes before the learner has predicted and observed (any worked example appears after the run).
8. The experiment never says or draws that the stars change, and says plainly that brightness is what an instrument measures, not an eye.
9. The "Words and formulas" panel lists every term and formula (the formula after the run).
10. A star is brighter exactly when it is bluer, and nothing contradicts Experiments 1 to 8 of this group or the earlier chapters.

---

## Implementation Notes

**Built (2026-10-16), §21 Steps 2 and 3 only:** the physics model (`src/physics/travelerSky.ts`) and its tests (`src/physics/travelerSky.test.ts`: all thirteen required tests, as 16 test cases, with the specification's table written out by hand). Exports: `brightnessFactorOf`, `brightnessFactorFromTravelerAngle`, `everydayBrightnessFactorOf` and `runTravelerSky`, with the types `TravelerSkyStar` and `TravelerSkyResult`. It reuses `frequencyFactorOf`, `frequencyFactorFromTravelerAngle`, `everydayFrequencyFactorOf` and `runDoppler` from `dopplerShift.ts` (which in turn reuse `aberration.ts`), so the three routes to the factor (the lab angle, the traveler's angle, and the energy of the ray from Experiment 5) agree. A mutation check (eight deliberate breaks: a cube instead of a square, no square, the traveler-angle form off by 1%, the everyday factor not squared, counting factor 1 as brighter, counting factor 1 as dimmer, halving the factor, and inverting the factor) was caught by at least one test each (three of them by one test only). **Not built yet:** the interface, introduction, "Words and formulas" panel, pictures, the brightness bar, the two predictions, the three-layer run, results, tutor and chapter summary, and the one-line edit of Experiment 8's "What's next".

Differences from the specification so far: none.

**Step 4, the basic interface (2026-10-16), draft wording for the owner's review:** `src/components/TravelerSkyExperiment.tsx`, registered as chapter 9 of the group in `src/App.tsx` (with the chapter summary from this specification, not yet shown because there is no tutor). It has the introduction, the "Words and formulas" panel (terms only), the speed control (0.3c, 0.6c, 0.9c, 0.99c), the lab's sky (24 stars from `runSky`, each in the 550 nm color with the lab's one glow; the labeled stars, the yellow ring on the star we follow, a dashed white ring on the star straight ahead, and the striped and dotted wedges with their counts), a held place for the traveler's sky, the logarithmic brightness bar (0.1 to 100) with the lab's mark at 1, and the picture-by-picture "How to read this diagram" caption (the style the owner asked for on Experiment 8). The glow scale (`glowRadius`, `glowOpacity`) is already in place for the run. Experiment 8's "What's next" now points to this experiment (Decision 7, approved with the specification). Not built yet: the two predictions, Run, the three-layer traveler's sky, the numbers on the labeled stars, the bar's marks for the traveler's stars, the crossing line, the results, the tutor, the formula with its worked example, progress marks.

Differences from the specification in Step 4, for the owner's approval:
1. **The formula and its worked example are left out of the introduction and the caption** until after the run, as in Experiments 7 and 8: any worked example shows which way a brightness changes, which the predictions ask (§12). The caption's worked moment is a neutral one (reading the bar).
2. **The caption's description of the run and the traveler's sky is written now**, for the later steps (the three layers, the numbers on the labeled stars, the crossing lines), so it describes things that appear only after the run; each is introduced as appearing after Run.
3. **The glow's scale** is a compressed (logarithmic) one, as the specification says, with the exact choice (a factor of 1 gives a middling glow, each factor of ten adds a fixed step) made here; the numbers on the labeled stars give the exact values.
4. **The lab's star color** is drawn as in Experiment 8 (a bright green, a little greener than the yellow-green the text calls it).

**Step 5 and 6, the learner interaction (2026-10-16), draft wording for the owner's review:** the two predictions (the specification's wording, each with Brighter / The same brightness / Dimmer; changing the speed clears both), Run (off until both are made), and the staged run (12 seconds) in three layers, each built in 13 steps from straight ahead to straight behind and named in the picture: Layer 1 puts the stars at the traveler's directions in the lab's color and glow, Layer 2 gives each its measured color (or a hollow UV or IR marker), Layer 3 gives each its measured brightness (the glow). Then the numbers appear on the three labeled stars (such as "×4.00"), the bar gets three marks (straight ahead, the star we follow, straight behind; a factor past either end is drawn just inside that end and says so), and the wedge counts and the crossing lines (with the 90° line) appear. `onComplete` is called when the run ends. Not built yet: the results table, the formula and its worked example, the tutor, the explained mark.

Differences from the specification in Steps 5 and 6, for the owner's approval:
5. **The run lasts 12 seconds**, longer than Experiments 7 and 8's 9, because it has three layers.
6. **The layer name is written in the bottom-left of the traveler's picture** while the run is shown ("Layer 1: direction", and so on) and reads "All three layers on" at the end.
7. **At 0.99c the glow of the star straight ahead is large** (a factor of 199 on the compressed scale) and covers its UV marker; the number written beside it gives the exact value.

**Results (2026-10-16), draft wording for the owner's review:** the neutral results panel after the run (the predictions recorded and not marked there, with a pointer that the tutor's explanation compares them with the result; the seven-star table with the traveler's angle, the color shift factor, the wavelength, the range and the brightness factor; the brighter and dimmer counts beside the blue and red counts; the angle where both factors are exactly 1, in both skies; and `D`), and the formula entry ("The brightness factor formula", with the worked example for 0.6c) in "Words and formulas", added only after the run (checked in Chrome: absent before the run, present after). Factors below 0.1 are written with three decimals so that 0.005 does not show as 0.01. Not built yet: the tutor, the explained mark, and the chapter summary's display.

Difference from the specification, for the owner's approval:
8. **The results panel shows the color shift factor, wavelength and range beside the brightness factor** (the specification lists them as part of the table), and a line repeating Experiment 8's blue and red counts beside the brighter and dimmer counts, so the equal counts can be seen.

**Tutor (2026-10-16), draft wording for the owner's review:** `src/components/TravelerSkyTutor.tsx`, wired into `TravelerSkyExperiment.tsx` (restarting at its first question after each run, and calling `onTutorComplete` at the explanation). Observe, compare with both predictions (the brightness factors of the straight-ahead and sideways stars), the conceptual question, then the explanation: the predictions marked as matched or not matched (at the start, and nowhere earlier), the learner's numbers, the rain example, the two effects with simple math (photons more often, each with more energy, so the factor twice), why the sideways star is brighter (time dilation twice, with the everyday 1.00 beside it), the worked formula, direction, color and brightness as one calculation (brighter exactly when bluer, and the same dividing line), and what was and was not shown. Every number comes from the physics module. No real-world example is used (Decision 10's default). The chapter summary is wired to show after the tutor's explanation (checked in Chrome: it is absent before, and the tutor's three questions reach the explanation and its first paragraph; that the summary itself then appears was not directly confirmed, and is left to the complete-flow test). Not done yet: the complete-flow test across all speeds and predictions, and the final review.

Difference from the specification, for the owner's approval:
9. **The tutor's explanation ends its second part with a remark that the numbers for light are not the rain's** ("the idea of two effects at once is the same"), because the specification's rain example would otherwise suggest the two effects add or multiply exactly as for rain, which was not checked.

**Complete-flow test (2026-10-16), in Chrome:** all four speeds with all nine prediction pairs (36 full runs, from a cleared saved state), each driven end to end through the page. Checked per run: Run is off with no prediction and with one, and on with both; the "Running..." state; the three layers appear in order and are named ("Layer 1: direction", "Layer 2: color", "Layer 3: brightness", then "All three layers on"); the formula entry is absent before the run and present after; the traveler's sky has the right number of UV and IR markers (recomputed independently from the formula); the numbers written on the three labeled stars are right; the seven table rows' color and brightness factors match the formula; the brighter and dimmer counts in the results text; the learner's predictions are recorded and not marked in the results; all three marks are on the brightness bar; nothing is marked and no summary shows before the tutor's explanation; the three tutor steps require a non-empty answer; the explanation marks each prediction correctly as matched or not matched against the real factors; the chapter summary (with its pointer to the next experiment) shows after the explanation; changing the speed clears the predictions and the tutor. All 36 runs passed. The test script reported 18 differences, all at 0.9c, between the table's two-decimal brightness factors (such as 0.26) and the exact values (0.256); each is rounding to two decimals and within 0.0051, so they are a too-tight tolerance in the test script and not a defect, and the script's other checks found nothing. No console errors were looked for in this run. Not checked: narrow windows, browsers other than Chrome, a real learner, and the final review against the specification.

**Final review (2026-10-16), §21 Step 10:** compared with the Success Criteria, the Learning Objectives and the Required Physics Tests. All thirteen required tests are in `travelerSky.test.ts` (16 test cases, checked by eight deliberate breaks of the module); the full suite passes (852 of 852, 55 files). Against the criteria: the module's numbers agree with the table, with the square of Experiment 8's factor and with the energy and traveler-angle routes (1); Run requires both predictions (2); the two pictures show the same 24 stars with the direction, color or UV and IR marker, and glow clearly different, with the numbers written on the labeled stars so size is never the only cue (3); the brightness bar and the crossing line show the contrasts (4); the run shows and names the three layers (5); the results are neutral, the explanation comes after the learner's answers, and the predictions are marked only in the explanation (6); the introduction and caption say nothing about which way a brightness changes before the run, and the formula and its worked example appear only after it (7, 9); no text says the stars change, and the text says brightness is what an instrument measures, not an eye (8); a star is brighter exactly when it is bluer, in the physics tests and in the tutor (10). The only change made in the review: tidying the imports of `travelerSky.ts` (a duplicated import and an unused re-export removed; no change in behavior). Open items: (1) the owner's approval of all learner-facing wording (§28.1), and of differences 1 to 9 above; (2) the brightness formula was checked only against two secondary sources (the table above); (3) the claim, in the tutor's fourth part, that counting per tick of the slower clock raises each effect by `1 ÷ D`, and the rain remark, have no source check; (4) not checked at narrow widths (an attempt to resize the browser window did not take effect, so the layout was not seen narrow), in browsers other than Chrome, or with a real learner; (5) `npm run build` still fails on 25 existing TypeScript errors in other files (none in this experiment's); (6) not committed, and `CLAUDE.md` does not yet describe this experiment.

**Wording approved (2026-10-16):** the owner approved all learner-facing wording (§28.1), including the introduction, both captions, the predictions, the results, the tutor (with its marking of the predictions as matched or not matched) and the chapter summary. The owner has not yet approved differences 1 to 9 above.

**Differences approved (2026-10-16):** the owner approved all nine differences from the specification listed above ("approved"). The specification's header paragraph above still reads as written at approval and is left as it was.

---

## Audit Update (2026-11-25)

Written after the owner's "wording approved" (2026-11-25), given after the draft `docs/audit/spacetime-geometry/09-draft-wording.md` ("all defaults" to its questions, 2026-11-24) and after the additions below that were drafted and shown in chat. Committed as `1ccb923` (code) and `ae86b31` (docs). The physics of the brightness factor is unchanged. The changes below supersede the earlier wording where they differ.

1. **The four Parts:** the introduction, the "Words and formulas" box and the "Want to know more?" links sit above Part 1. Part 1 (amber) is fixed on 0.6c with both predictions; Part 2 (pink) holds the speed buttons; Part 3 (teal) the results; Part 4 (blue) the tutor. Parts 2 to 4 appear when the first Run has finished.
2. **Predictions, locking and Start over:** the guesses lock at Run ("Your predictions are locked while you try other settings."); "Start over" is always visible, greyed out until there is a guess or a run and while a run plays. There is no "Change prediction" button. Changing the speed no longer clears the guesses.
3. **Guess marks:** two white "YOUR GUESS" boxes joined by lines to the brightness bar: one step (a factor of ten) to the right of the lab's line for "brighter", on the line for "the same", one step to the left for "dimmer". They show a direction only. The white ring on the star ahead was removed from the picture (white means only a guess).
4. **Introduction:** neutral opening question (the old "differ as well?" hint and the rain example were moved to the tutor), drawings A to D, and a longer "First, what is a photon?" section. Its "Where they come from" item, expanded on 2026-11-25 at the owner's request, now explains in steps how hot gas makes photons: heat as fast jostling atoms; electrons on fixed energy "steps"; a collision lifts an electron; the excited atom drops back and gives out one photon; **what a photon is, really** (no parts and no container; one packet of the light's own wave; energy = h × frequency, h = 6.626 × 10⁻³⁴ joule-seconds); **what "carries away" really means** (energy bookkeeping, no energy lost); the size of the drop sets the color (hydrogen: red 656 nm, blue-green 486 nm, blue 434 nm, violet 410 nm); **a worked check with hydrogen's two lines** (red about 3.0 × 10⁻¹⁹ J, violet about 4.8 × 10⁻¹⁹ J, a ratio of about 1.6; 1.9 and 3.0 electron-volts); **where this explanation stops** (how the atom makes the photon is for quantum physics); loose electrons that glow (bremsstrahlung), stated without a claim about how much of a star's light it makes; and why a star sends out so many photons, with NASA's temperature and color examples (3,000 °C reddish, 5,500 °C yellow, 12,000 °C blue). The Sun's surface is given as 5,500 °C (NASA; the draft's 5,800 was a mistake for kelvin).
5. **Words and formulas:** a new always-visible entry "Photon energy: energy = h × frequency" with the red and violet worked example, and a matching item in "Some new words". The brightness-formula entry stays hidden until after the run.
6. **Captions:** a caption per picture, look-for items in three parts, and a "Where the real picture comes from" line under pictures that carry a guess mark.
7. **Results (Part 3):** a check-up against Einstein's 1905 formula (`checkUpRows`), a "What this table tells us" note under each of the two tables, and the guesses shown again beside the results.
8. **Tutor (Part 4):** the explanation still marks each prediction as matched or not matched, in the explanation only. Item 4 ("Why the sideways star is brighter: time dilation, twice"), expanded on 2026-11-25 at the owner's request, is now four steps: **A** the everyday rule gives 1.00 for each effect at 90°; **B** the traveler's slow clock, with the working D = √(1 − β²) = √(1 − 0.36) = √0.64 = 0.80 and a slow-watch comparison with a dripping tap; **C** the slow clock raises both effects (photons arrive 1.25 times as often; the light's frequency, and so each photon's energy, is 1.25 times higher); **D** made-up numbers (100 photons of 1 unit become 125 photons of 1.25 units, 156.25 units, 1.56 times the lab's), then "What this tells us". Every number comes from the physics module.
9. **Links list (read dates in the source rows below):** NASA "Electromagnetic Spectrum: Introduction"; NASA "Understanding the Atom"; NASA Webb "Spectroscopy 101"; NASA "Spectral Analysis" (a harder page); NASA "Anatomy of an Electromagnetic Wave"; NASA "Visible Light"; NASA "Doppler Shift"; Einstein 1905 (Fourmilab). Eight links; the "Not linked" note records the gaps.
10. **New tested physics functions** in `src/physics/travelerSky.ts` (none of the existing ones changed): `guessMarkerFactor`, `outcomeOfFactor`, `waveStrengthRatioOf`, `checkUpRows`, with the types `BrightnessGuess` and `CheckUpRow`. `travelerSky.test.ts` and `TravelerSkyExperiment.test.tsx` (18 render tests) pass: 42 tests. New files: `TravelerSkyIntro.tsx`, `TravelerSkyPictures.tsx`, `TravelerSkyCaption.tsx`, `TravelerSkyResults.tsx`. On 2026-11-25 the full suite had 154 of 155 files passing in one run, with timeouts (5 s) in unrelated experiments that differ from run to run; the three that failed in one run passed alone (74 of 74). `tsc -p tsconfig.app.json` and `npm run build` pass.

**Source-status rows added (2026-11-25):**

| Statement | Source | Status |
|---|---|---|
| The Sun's surface (photosphere) is about 5,500 °C; a 3,000 °C star looks reddish and a 12,000 °C star blue | NASA Science "Sun Facts" and "Visible Light" | Read 2026-11-25 (through a fetch helper; "Sun Facts" returned only partly verbatim) |
| An electron sits in orbitals of set energy; a collision can excite it; it soon falls back and gives out a photon | NASA Imagine the Universe "Understanding the Atom" | Read 2026-11-25 |
| The farther an electron drops, the shorter the wavelength and the higher the energy of the photon; hydrogen lines at 410, 434, 486 and 656 nm | NASA Webb "Spectroscopy 101" | Read 2026-11-25 (full text). It does not say "higher energy means bluer" in words |
| An electron passing close to a positive ion is pulled off course and gives out light (bremsstrahlung) | NASA Imagine the Universe "Spectral Analysis" | Read 2026-11-25; a harder, X-ray-focused page |
| A photon has no parts or container; its energy is energy = h × frequency; h = 6.626 × 10⁻³⁴ J s; frequency = speed of light ÷ wavelength | Standard physics | **No source read** (no NASA page fetched states the equation) |
| Heat and collisions in a star's hot gas excite its atoms, which is where a star's light comes from; the stove-ring comparison | General physics | **No source read** (the atom page mentions collisions in general; no page found links them to stars) |
| The Sun sends out an enormous number of photons each second | General knowledge | **No source read**; the exact figure was removed |
| A plain official page for "brightness is photons per second times energy each" and for "stars ahead of a fast traveler look brighter" | Searched 2026-11-24 and 2026-11-25 | **None found** (§29 rule 3(c)) |

**Open (§29 rule 3(c) and §28.6):**
* **Narrow widths (fixed 2026-11-25):** at 462 px the three pictures' labels were small (the bar's about 5 px, the sky pictures' 7 to 9 px). The lab's sky, the traveler's sky and the brightness bar now carry the shared `narrow-scroll` class (as in Experiment 3): at 600 px and below each keeps a 520 px minimum width in a sideways-scrolling box with the hint "Swipe sideways to see the whole drawing". Checked in Chrome in a 420 px frame: smallest labels 14.5, 11.2 and 10.4 px, no sideways overflow of the page. As in Experiment 3, a white guess mark and the right end of the bar can be off-screen until the learner swipes. Part 2's copies of the pictures use the same components and were not run at narrow width.
* **Not checked:** the tutor and the other Parts at widths under 420 px; keyboard use; other browsers; a real learner; the links opened in a browser; Part 2's speed buttons and Start over's reset; the tutor with other prediction pairs (only one pair was run, with the star ahead guessed right and the sideways star guessed wrong); the tutor's narrow-width layout; the caption and Part 3 wording read line by line on screen.
* **Checked in Chrome on 2026-11-25 (about 1,295 px):** the new introduction text, the words box entry, the four Parts and their leads, Start over greyed out before a guess and enabled after, Parts 2 to 4 appearing after the first Run, the locked-guess note, the two white guess boxes on the bar, no "Change prediction" button, no console errors. **Tutor, checked in Chrome on 2026-11-25 (about 1,295 px, a run at 0.6c with the guesses "brighter" and "dimmer"):** the three questions were answered and the explanation opened; item 4 (the opening, Steps A to D, the working D = √(1 − β²) = √0.64 = 0.80, the tap comparison, the 100, 125, 1.25 and 156.25 numbers and "What this tells us") and items 5 and 6 were read on screen, with correct numbers, no overlaps and no console errors. Items 1 to 3 and 7 and the "Your predictions" paragraph were not read on screen.
* **No source read** for the rows marked above, and no plain official page for brightness as photons per second times energy each.
* **Source for the brightness formula:** Einstein 1905, sections 7 and 8 (read 2026-11-24 through a fetch helper that returned a summary); the specification's original two secondary sources remain.
* **Visible range:** the page uses a round 400 nm; NASA gives 380 to 700 nm, and the links list says so.
* **Wording approval:** "wording approved" on 2026-11-25. The owner reviewed the chat-drafted additions listed in items 4, 5 and 8 and the links; the owner did not separately list every line of the draft file.

## Added detail: more on photons (2026-11-27)

Added at the owner's request from the owner's own text in `photon-creation.md` (kept in `docs/owner-source-text/`). The owner looked at the built page in a browser and said "everything looks good now" (2026-11-27). Code committed as `686def8`. Only `TravelerSkyIntro.tsx` changed; the physics, the tutor, the results and the tests did not. The type check and the 18 render tests pass.

1. **In the "First, what is a photon?" box** (the owner's wording, lightly edited to fit the page and to skip what it already said):
   * **A packet of the electromagnetic field**, under "What the photon is, really": the field fills space and is not a substance carrying photons; a photon is a quantum of the field; it has no rest mass but carries energy and momentum; it can spread and interfere like a wave yet be absorbed at one spot; "EMF" means electromotive force, so the page says "electromagnetic field".
   * **Under "What 'carries away' really means":** the electron does not turn into the photon; the field gains one excitation; the photon takes almost all the energy of an atom that starts at rest and alone, with a little going into recoil.
   * **After "Every photon has a color":** "Photons are not only visible light" (radio and microwaves, infrared, visible, ultraviolet, X-rays and gamma rays; free photons are not tied to an atom's steps), and "A stronger beam means more photons, not bigger ones".
   * **In the "Where they come from" list:** thermal radiation (skin gives out mostly infrared; a glowing heating element gives out infrared and visible light); "A photon and heat are not the same thing" (heat is energy moving because of a temperature difference; conduction and convection).
   * **Before "You have seen them":** "Is every change in the field a photon?" (a still charge, a still magnet and radiation; the note that this is a simple first split).
   * **A caution under "It goes in a straight line":** a single photon generally has no definite path between being made and being caught; "a straight line" is the right picture for the direction a star's light arrives from. **Added by Claude to reconcile the owner's text with the page's "straight line"; the owner saw it on the built page and did not change it.**
2. **A collapsed box**, "Two everyday comparisons: feeling and seeing a fire, and a ripple on a pond", the last item of "Where they come from" (the owner's request to collapse them; the first title said "pictures" and was renamed because the box then held none).
   * **Drawing E, "one fire, two kinds of photon":** a fire; red infrared photons to a hand ("skin warms up"); yellow visible photons to an eye ("you see light"). No numbers are drawn.
   * **Drawing F, "a ripple, and light across empty space":** the pond with rings spreading through water, beside an atom sending separate photon dots across empty space to an eye or skin; a bottom line "energy leaves one place → travels → arrives somewhere else".
   * **Each has a caption** with "How to read this diagram" (every shape, dot and colour named), a worked moment (the 656 nm red photon of about 3.0 × 10⁻¹⁹ J from the page's own check), two look-for items in the three parts (Look at, What it means, Why it matters) and a "Where this drawing comes from" line saying it is an illustration, nothing measured, nothing to scale. The captions say nothing that a prediction asks (§12).
3. **Two new words**, "Electromagnetic field" and "Thermal radiation", in "Some new words", in the always-visible "Words and formulas" entries (`REFERENCE_ENTRIES`) and in the introduction's word list.

**Source status (added 2026-11-27):**

| Statement | Source | Status |
|---|---|---|
| Items 1 and 2 above: the photon as a quantum of the field, recoil, the spectrum, thermal radiation, photon versus heat, conduction and convection, static fields versus radiation, no definite path, the fire and the pond | The owner's own text in `docs/owner-source-text/photon-creation.md` | **No source read.** The owner supplied it; no page was fetched and no link added |
| The infrared photon has less energy than the 656 nm red photon because its wavelength is longer | Standard physics (E = h × frequency, frequency = speed of light ÷ wavelength) | **No source read**; follows from the formula already on the page |

**Open:**
* **No new links.** The "Want to know more?" list was not extended for this material. A plain official page for each new idea (the electromagnetic field, thermal radiation, photon versus heat) has **not been searched for** (§29 rule 3(c) applies if none is found).
* **Not checked:** the new text at narrow widths (the two drawings were drawn for a 640-unit width and were not looked at below about 420 px); other browsers; keyboard use of the collapsed box; a real learner. The owner's approval is of the page as seen, and is not a line-by-line approval of the captions.
* **Page length:** the introduction is longer again; the fire and pond material was collapsed to help.

## Added detail: Einstein's own words, a real star and jet, and the real sky (Gravity 7 pass, 2026-12-02)

Built to `docs/audit/spacetime-geometry/09-enrichment-draft-wording.md` after the owner's "all defaults" to the questions of `09-enrichment-gap-report.md`, "approved" on the draft wording, "go ahead" for the interface and "update and commit" after the interface step. **The owner's "all defaults" also answered gap-report Question A, so the wording of 2026-11-25 and the page as seen on 2026-11-27 are recorded as approved.** The owner was given the dev-server address for a browser review; no separate review of the built page is recorded. The owner's "approved" also settled the draft's questions B (point 9's caution that a moving star is not this page's moving traveler) and C (point 11's one sentence applying the chapter to the Gaia map, marked as our wording). No field guide; the introduction (already very long) is unchanged.

**What changed** (all after the tutor's explanation; the title, introduction, the two predictions, Parts 1 to 3, the white guess marks, tutor points 0 to 7, the eight earlier links and the words box are unchanged; `TravelerSkyMore.tsx`).
- **Point 8, "Einstein, in his own words":** the end of section 7 ("to an observer approaching a source of light with the velocity c, this source of light must appear of infinite intensity") and section 8 ("the energy and the frequency of a light complex vary with the state of motion of the observer in accordance with the same law"), read by me in raw text in Fourmilab's copy; a worked check: at 0.6c straight ahead ((1 + beta) / D)^2 = 4.00 = (1 + beta) / (1 - beta), straight behind 0.25, above 100,000 at 0.99999c (**our arithmetic; his equations are pictures in that copy and none is copied**).
- **Point 9, "A real star that brightens as it comes toward us":** van Kerkwijk and others 2010 (KOI 74 in Kepler data, "due to Doppler boosting", a radial velocity "accurate to 1 km/s", "the first time a radial-velocity curve has been measured photometrically"); Faigler and Mazeh 2011 ("the increase (decrease) of the brightness of any light source approaching (receding from) the observer"; "as small as one part in 10,000"); Zucker, Mazeh and Alexander 2007; **a caution that a moving star is not this page's moving traveler, so the formula differs** (Loeb and Gaudi 2003: (3 - alpha) K / c, against this page's 2 beta; the reason is our explanation, not in the abstracts); a worked check with (3 - alpha) assumed to be 3: 10 km/s gives 1.0 x 10^-4 (**our arithmetic and our assumption**).
- **Point 10, "A real jet pointed at us":** NASA Fermi: "AGN with jets that are coincidentally pointed at the Earth are extremely bright at all wavelengths from radio to gamma rays, due to Doppler beaming" (no number; no explanation of the beaming); this page's 199 times at 0.99c for comparison, with the note that a jet is a moving source.
- **Point 11, "The real sky, from the lab", with the Gaia all-sky map** (`public/images/spacetime-traveler-sky/gaia-edr3-all-sky-colour-esa.jpg`, **resized from a 2000 x 1000 PNG to a 1400 x 700 JPEG, 237 KB, which the caption says; nothing else changed**; downloaded and viewed): ESA's "The colour of the sky from Gaia's Early Data Release 3" (3 December 2020), credit "ESA/Gaia/DPAC; CC BY-SA 3.0 IGO. Acknowledgement: A. Moitinho"; two three-part look-fors and a "Where the real picture comes from" line (measured: the stars' light by Gaia, combined into the map by the Gaia team; calculated here: nothing; imagined: nothing).
- **Points 12 and 13:** how sure we are (firm; our arithmetic; not read) and where next (Spacetime Geometry 10, "What does a fast cube look like?"). A source note, and a **"Going further" list of ten**: the four beaming papers on arXiv (van Kerkwijk; Faigler and Mazeh; Zucker, Mazeh and Alexander; Loeb and Gaudi), NASA Fermi "Exploring Active Galactic Nuclei", DOE "Photons", NASA Imagine "The Electromagnetic Spectrum" (advanced), NASA "Infrared Waves", NIST's Planck constant, and ESA's Gaia page.
- **Physics module (`travelerSky.ts`, 8 new tests M1 to M8, 32 in the file):** sourced constants (the 1 km/s, the 1 x 10^-4 and an assumed spectral slope of 0, labelled an assumption), `movingStarBrightnessChange` and `travelerSmallSpeedBrightnessChange`. Two deliberate breaks ((3 - alpha) written as (2 - alpha); 2 beta written as beta) failed 2 tests each and were restored. Render tests: `TravelerSkyMore.test.tsx` (11 tests). The full suite (5,301 tests), `npm run build` and the type check passed. A slip fixed while building: the first version of point 8 would have printed "above 200,000" (199,999 rounded up); it now rounds down to the approved "above 100,000".
- **Closed:** the open item "Einstein 1905, sections 7 and 8, read 2026-11-24 through a fetch helper that returned a summary" (read in raw text by me on 2026-12-02); the "no source read" rows for E = h x frequency and Planck's constant (NASA Imagine "The Electromagnetic Spectrum", advanced, and NIST CODATA 2022 now support them; **NASA's page gives h in CGS units, so the page's SI value is NIST's**); the "no source read" for "the photon has no mass", "photons are absorbed and their energy becomes heat" and the fire-and-skin picture (DOE "Photons"; NASA "Infrared Waves"). The earlier open items in Spacetime Geometry 7 and 8 ("no page for a fast source's light squeezed forward") are **partly** answered: NASA Fermi names "Doppler beaming" but does not explain the squeezing, so the explanation stays ours.

**Source status (read 2026-12-02; abstracts only for the papers).**
| Idea | Source | Status |
|---|---|---|
| "infinite intensity"; "the same law" for energy and frequency | Einstein 1905, sections 7 and 8, Fourmilab's copy | **Read by me in raw text**; equations are pictures |
| KOI 74 brightness "due to Doppler boosting"; speed accurate to 1 km/s | van Kerkwijk and others, arXiv 1001.4539 (ApJ 715, 51, 2010) | **Abstract only** (read by me through arXiv) |
| The beaming effect; "as small as one part in 10,000" | Faigler and Mazeh, arXiv 1106.2713 | **Abstract only** |
| "beaming binaries"; amplitude (3 - alpha) K / c | Zucker, Mazeh and Alexander, arXiv 0708.2100 (ApJ 670, 1326, 2007); Loeb and Gaudi, arXiv astro-ph/0303212 | **Abstracts only** (Loeb and Gaudi's by a helper) |
| Blazars brighten by Doppler beaming | NASA Fermi, "Exploring Active Galactic Nuclei" (page last updated 17 February 2016) | Read (helper); no number |
| E = h x nu; h = 6.626 070 15 x 10^-34 J Hz^-1 (exact); intensity tied to photon number, color to each photon's energy; warm objects give off infrared, hot ones visible light | NASA Imagine (advanced); NIST CODATA 2022; DOE "Photons" (31 January 2024); NASA "Infrared Waves" (3 August 2023) | Read (helper) |
| The Gaia map, its credit and ESA's description | ESA, 3 December 2020 | Read and viewed by me; **ESA's general terms are more restrictive than the CC BY-SA 3.0 IGO stated on the page (see Spacetime Geometry 7); the owner may wish to confirm with ESA** |

**Still open (added to the list above):**
- **No plain official page found** for "brightness is the number of photons each second times the energy of each" in general (DOE's sentence is about the photoelectric effect), for the electromagnetic field as a field, for photon versus heat, conduction and convection, or for what a fast traveler sees (the Real Time Relativity hosts did not resolve).
- **Not read:** the full texts of the Kepler and Loeb and Gaudi papers, NASA's blackbody pages.
- **Not checked:** a browser view by the agent (the owner was given the address), narrow widths, dark mode, a real learner; the eight older links were not read again.

### Audit Update: opening hook and field guide (2026-12-19)
Step 10 of the clean-up plan, the ninth of the group's ten experiments. Built on the owner's standing "approve all defaults" (2026-12-15), then approved by the owner after review (2026-12-19, "approved. update specs and commit"), including the one picture and its stated licence position. Wording and source table: `docs/audit/spacetime-geometry/09-fieldguide-draft-wording.md`. Commit `ed2a51e`. No change to the approved physics: existing exports and values are as before. The hook sits at the top of the introduction (above "The question") and the guide after the tutor's added detail (point 13). The guide picks up the tutor's own line that the learner "did not see the glow of the whole sky ... which change[s] differently".

1. **Opening hook:** Alexis Brandeker, "What would a relativistic interstellar traveller see?" (Physics FAQ, math.ucr.edu, 2002): in a science-fiction scene "we see the stars turn into lines sweeping by the ship"; to see stars fly by like that "she would have to travel much faster, on the order of light years per experienced ship second", "0.9999999999999994c"; "Not exactly as seen on TV (surprise!)". It ends with "where would the stars be, what colour ... how bright? Guess first." It says nothing about which stars are brighter, dimmer, bluer or redder, or about any direction, "10 degrees" or "almost all" (§12); a render test checks this.
2. **"The whole-sky glow field guide"**, seven sections: (1) myth, fact or mystery (seven rows, including "Every star ahead looks bluer" as true on this page and not for real stars, and the Local Group's 600 km/s as still a mystery); (2) our own picture, two stacked bars (the lab's and the traveler's) splitting an even glow's energy among four rings of the sky (0 to 10, 10 to 30, 30 to 90 and 90 to 180 degrees), with five real-speed buttons (the Sun through the microwave glow, 369 km/s; the Local Group, NASA's 600 km/s; 0.6c; 0.9c; Brandeker's 0.99c), a slider (1 km/s to c), a readout of the 2.728 K glow's temperature straight ahead, in the lab's sideways direction and straight behind, a table, a full caption with a worked moment (at 0.6c the frequency factor ahead is 2, so energy per patch is 2⁴ = 16 times, behind 0.5⁴ = 1/16) and three-part look-fors; (3) published figures checked, and NASA's COBE map; (4) a five-row timeline; (5) how sure; (6) where the sources differ; (7) four new links.
3. **The new physics.** An even glow's energy per patch of the traveler's sky is (f' ÷ f)⁴ times the lab's; integrating over a cone of half-angle α gives the share ((1 − β)⁻³ − (1 − β cos α)⁻³) ÷ ((1 − β)⁻³ − (1 + β)⁻³), which is (1 − cos α) ÷ 2 at β = 0. **An independent numerical sum in the tests agrees (0.3c, 0.6c, 0.9c; cones of 10, 45 and 120 degrees).** At the Sun's speed the back half's share falls from 50 to 49.88 percent and the forward 10-degree cone's rises from 0.7596 to 0.7633 percent; at 0.6c the cone's share is 6.64 percent; at 0.99c, 93.63 percent.
4. **What the checking found (stated in the guide).** The Sun's 369 km/s (Planck, on this page) is 0.123 percent of c, a dipole of 3.36 millikelvin on 2.728 K (our calculation; NASA's pages read give no figure in kelvin): NASA LAMBDA's "only one thousandth the brightness of the sky" and "about a hundred times stronger" than the fluctuations of "a part in one hundred thousand" check out (ratio 123). Straight ahead is warmer and straight behind cooler, the direction NASA APOD states ("blueshifted and hence hotter"). At 0.99c, 93.63 percent of an even glow's energy is within 10 degrees of straight ahead: close to Brandeker's "almost all visible radiation", **and the guide says his measure and ours are not the same measure.** Brandeker's film speed covers about 0.91 light-years for each second of ship time, the same order as his "light years per ship second". **Sources differ in kind:** the Sun's 369 km/s (Planck) against the Local Group's 600 km/s (NASA); each is given as stated.
5. **One picture, in section 3:** NASA's COBE map of the microwave dipole, from NASA's Astronomy Picture of the Day of 3 April 2022, "CMB Dipole: Speeding Through the Universe", credit "DMR, COBE, NASA, Four-Year Sky Map" (the mark "COBE, NASA" is in the corner); 960 x 640, unaltered; viewed before its caption was written. **The page gives no colour key**; the caption says that "orange is warmer" is our reading, taken from NASA LAMBDA's caption for similar COBE maps ("relatively warm (bright)" upper right, "relatively cool (faint)" lower left), and that the pages read do not say what the small bright spots near the middle are. **The APOD page states no copyright or reuse terms**, only the NASA credit; NASA's media guidelines (read earlier) say its images are "generally not subject to copyright" and ask for acknowledgement; the page says so. File `public/images/spacetime-traveler-sky/cobe-dipole-nasa-apod-2022.jpg`.
6. **Physics module (new exports only, tested; `travelerSky.ts`):** `CMB_TEMPERATURE_KELVIN`, `CMB_ANISOTROPY_FRACTION`, `NASA_LOCAL_GROUP_SPEED_KM_PER_S`, `SUN_SPEED_THROUGH_CMB_KM_PER_S`, `BRANDEKER_CONE_DEGREES`, `BRANDEKER_CONE_SPEED`, `BRANDEKER_STREAK_ONE_MINUS_SPEED`, `glowTemperatureKelvin`, `dipoleAmplitudeMilliKelvin`, `dipoleToAnisotropyRatio`, `evenGlowEnergyShareWithin`, `evenGlowRingShares`, `lightYearsPerShipSecondFromGap`. Nine new tests N1 to N9 (41 in the file); thirteen new render tests (`TravelerSkyFieldGuide.test.tsx`). **A slip caught by reading the numbers on the page:** the first `lightYearsPerShipSecond(speed)` printed 0.95 light-years because 1 − 6×10⁻¹⁶ rounds to 1 − 5.55×10⁻¹⁶ in floating point, and a loose test tolerance let it pass; the function now takes the gap from c (1 − β) directly and the test checks 0.915 to within 0.005. Full suite on 2026-12-19: 244 files, 7,312 tests; `tsc -p tsconfig.app.json` and `npm run build` pass.
7. **Sources (read 2026-12-19, through helpers):** NASA LAMBDA's COBE slide captions and "DMR Images" pages (undated); NASA's Astronomy Picture of the Day of 3 April 2022 (page last updated 29 July 2026); Brandeker's Physics FAQ page (2002; read in full). Earlier: Planck's abstract (369 km/s), NASA's media guidelines.
8. **Open.** Space.com's "Warp Speed: What Hyperspace Would Really Look Like" refused the fetch (403) and is not used; no NASA page read gives the dipole in kelvin or the Sun's own speed in km/s (3.36 millikelvin is our calculation; a figure of about that size seen in a search was not read and is not used); no colour key for the picture and no explanation of its small bright spots; Brandeker's references, the COBE and Planck papers not read; no plain official page that states an even glow's energy changes by the fourth power (our derivation, checked numerically). Not checked: a browser view by the agent (the bars and legend were not checked by eye), narrow widths, dark mode, other browsers, the new links opened, a deliberate-break pass on the new tests.
