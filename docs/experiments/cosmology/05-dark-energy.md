# Cosmology — Experiment 5: Dark Energy (Is the Expansion Speeding Up?)

**Status: approved (2026-10-06), per `CLAUDE.md` §23 Stages 1–4, proposed by Claude following the completion of Cosmology Experiment 4. The topic was chosen by the owner from three options. The owner approved the specification as drafted; all eight former "Decisions Needing Human Review" items are confirmed as proposed (see "Further Decisions Confirmed"). Implemented; the owner approved the wording as written (2026-10-06). See "Implementation Notes." Rebuilt to the newer rules on 2026-11-15 (see "Audit Update (2026-11-15)" at the end, which supersedes the interface described above).**

This is the fifth experiment of the "Cosmology" chapter.

---

## Overview

Experiment 1 showed that farther galaxies recede faster, using a formula the experiment itself warned is accurate only for nearby galaxies. Experiment 2 ran the expansion backward at a constant rate and noted that the real expansion rate has changed over cosmic history. Experiment 4 said that "dark energy" is a different idea from dark matter. This experiment picks up all three threads: **has the expansion been speeding up or slowing down, and how could we tell?**

The idea is a sibling of Gravitational Waves Experiment 7 (standard sirens). Some exploding stars, **Type Ia supernovae**, have a known true brightness, so how dim one looks tells us how far away it is, in the same way a car's headlights look dimmer the farther away the car is. Pair that distance with the supernova's redshift and we can test what the expansion has been doing. If the universe held only matter, gravity would slow the expansion, and a distant supernova would look a certain brightness. In 1998 two teams found that distant supernovae look **dimmer** than that, meaning they are farther away than a slowing universe predicts. The expansion has been speeding up. Whatever drives that is called **dark energy**.

The learner varies the share of dark energy and sees, on a graph and on a row of supernovae, how the predicted brightness of distant supernovae changes, compared with the matter-only prediction and with what astronomers' best-fit model says is observed.

This uses real physics at its exact form (no low-redshift approximation). For nearby objects it reduces to Experiment 1's relationship, which the experiment shows directly, closing that thread.

---

## Learning Objective

After this experiment, the learner should understand:

1. A source of known true brightness (a "standard candle") gives its distance from how dim it looks: dimmer means farther (brightness falls with the square of distance).
2. In a universe containing only matter, gravity would slow the expansion down, so distant supernovae would look a certain brightness.
3. Real distant supernovae look dimmer than that, so they are farther away than expected: the expansion has been **speeding up**, not slowing down.
4. **Dark energy** is the name for whatever is driving the speed-up. It is inferred from this observation. What it is remains unknown.
5. For nearby objects, all versions of the universe agree, which is why Experiment 1's simple formula worked for nearby galaxies. The differences appear only at large distances.
6. Dark energy is a different idea from dark matter (Experiment 4): dark matter pulls inward with gravity, while dark energy is whatever makes the expansion speed up.

---

## Physical Situation

A flat universe containing matter and dark energy, observed through Type Ia supernovae at three redshifts (0.2, 0.5, 0.8). The learner changes the share of the universe's energy that is dark energy, from none (matter only) up to 90%, and the experiment computes how far away, and how bright, each supernova would appear.

### Simplifying assumptions (must be stated to the learner, in plain language)

- **The universe is "flat," and contains only matter and dark energy.** Matter's share is 100% minus dark energy's share. Light and other radiation, which matter only very early on, are left out; for the redshifts used here (up to 0.8) that is a good approximation, but it is an approximation.
- **Dark energy is a constant** (the simplest model, called a cosmological constant): the same energy density in every bit of space at all times, never diluting as space expands. Whether it is exactly constant is an open research question and is not tested here.
- **The Hubble constant is the same illustrative value as Experiment 1** (70 km/s/Mpc), with the same real caveat (the Hubble tension, 67–73 km/s/Mpc).
- **Supernovae are treated as perfect standard candles.** In reality astronomers calibrate and correct for small differences between them.
- **The "observed" reference curve is not raw data.** It is the best-fit model astronomers have found to real supernova observations, with dark energy at about 70% of the total (a rounded value; the real fit is close to this). It stands for what is measured; it is not a plot of individual real supernovae.
- **Only redshifts up to 1 are shown.**
- **No claim is made about what dark energy is.**

### Not introduced

What dark energy is made of, whether it changes over time, the full cosmic energy budget in detail, radiation's role in the early universe, curved (non-flat) universes, and how real supernova data are calibrated. All explicitly out of scope, consistent with a single new idea (`CLAUDE.md` §16).

---

## Physics Model

One new, self-contained module. It deliberately **reuses** Experiment 1's Hubble constant and speed of light unchanged (imported, not redefined), so this experiment can never silently drift from them.

For a flat universe with matter share `1 − Λ` and dark energy share `Λ`, the expansion rate at redshift `z`, relative to today's, is:

`E(z) = sqrt( (1 − Λ) × (1 + z)³ + Λ )`

The distance light has traveled to reach us from redshift `z` (the "comoving distance") is `D(z) = (c / H0) × ∫ from 0 to z of dz′ / E(z′)`, and the **luminosity distance**, the distance inferred from how dim a standard candle looks, is `d_L = (1 + z) × D(z)`. These are standard, exact results for this model; the integral is evaluated numerically.

```typescript
// src/physics/darkEnergyExperiment.ts

// Reused unchanged from hubblesLawExperiment.ts (imported, not redefined).
import { HUBBLE_CONSTANT_KM_PER_S_PER_MPC, REAL_SPEED_OF_LIGHT_KM_PER_S } from './hubblesLawExperiment'

// A given, rounded best-fit value (real fits are close to this); used only for the "observed" reference curve.
export const BEST_FIT_DARK_ENERGY_FRACTION = 0.7

export const MAX_DARK_ENERGY_FRACTION = 0.9
export const SUPERNOVA_REDSHIFTS = [0.2, 0.5, 0.8]
export const MAX_REDSHIFT = 1

// E(z) above. darkEnergyFraction in [0, 1].
export function expansionRateRatio(redshift: number, darkEnergyFraction: number): number

// (c / H0) x the integral of dz / E(z), by Simpson's rule (a standard numerical method; documented here
// as the approximation used to evaluate an exact integral).
export function comovingDistanceMpc(redshift: number, darkEnergyFraction: number): number

// (1 + z) x comoving distance: the distance a standard candle's dimness implies.
export function luminosityDistanceMpc(redshift: number, darkEnergyFraction: number): number

// Observed brightness relative to the matter-only prediction: (d_matter-only / d_chosen)^2.
// 1 = same as matter-only; below 1 = dimmer, because the supernova is farther than matter-only predicts.
export function brightnessRelativeToMatterOnly(redshift: number, darkEnergyFraction: number): number

// Today's deceleration parameter for this model: 0.5 - 1.5 x darkEnergyFraction. Positive = the
// expansion is slowing down; negative = it is speeding up; zero at a dark energy share of 1/3.
export function decelerationParameter(darkEnergyFraction: number): number

export interface SupernovaResult {
  redshift: number
  matterOnlyDistanceMpc: number
  distanceMpc: number
  brightnessRelativeToMatterOnly: number
}

export interface DarkEnergyResult {
  darkEnergyFraction: number
  supernovae: SupernovaResult[]
  curve: Array<{ redshift: number; brightnessRelativeToMatterOnly: number }>
  decelerationParameter: number
  isExpansionAccelerating: boolean
}

export function runDarkEnergyExperiment(darkEnergyFraction: number): DarkEnergyResult
```

Values worked out from this model at H0 = 70 km/s/Mpc, for the specification and the tests:

| Redshift | Distance, matter only (Mpc) | Distance, 70% dark energy (Mpc) | Brightness relative to matter-only |
|---|---|---|---|
| 0.2 | 896 | 980 | 0.83 |
| 0.5 | 2358 | 2833 | 0.69 |
| 0.8 | 3926 | 5018 | 0.61 |

At redshift 0.5, the supernova is about 20% farther than a matter-only universe predicts, so it looks about 31% dimmer. Today's deceleration parameter is +0.5 with no dark energy (slowing) and −0.55 with 70% (speeding up).

Structured independently of the UI, per `CLAUDE.md` §9: pure functions, testable with no browser.

---

## Learner Controls

- **Dark energy share**, a slider from 0% ("none, matter only") to 90%, with two one-click presets, "None (matter only)" and "The best fit to observations (about 70%)" (matching this chapter's presets-plus-continuous-control pattern). Labeled in plain language as the share of the universe's total energy, with matter making up the rest.
- **Run**, which plays a fixed-duration animation (independent of the physics result, per `CLAUDE.md` §11).

---

## Prediction Activity

Before the control and results are shown, the learner answers two questions in sequence (not scored):

1. "If the universe contained only matter, how would gravity affect the expansion?" (Slow it down / Speed it up / Not change it)
2. "Now suppose the expansion were speeding up instead. A faraway supernova's light would travel through space that has been stretching faster and faster. Compared with a universe that is slowing down, would that supernova look brighter, the same, or dimmer?" (Brighter / The same / Dimmer)

The control is disabled until both predictions are entered. The first Run locks them in; "Change predictions" reopens them without resetting the chosen share.

---

## Experiment Behavior

### Display

- **Supernova view (labeled):** a row of three supernovae at redshifts 0.2, 0.5 and 0.8, each drawn as a glowing circle whose brightness follows the chosen model, with a dashed outline showing the brightness a matter-only universe would predict. Each is labeled with its redshift. A live readout lists each supernova's distance (matter-only and chosen) and brightness relative to matter-only.
- **Graph (labeled):** brightness relative to the matter-only prediction (vertical) versus redshift (horizontal). Three visually distinct lines: the **matter-only prediction** (flat at 1), the **prediction with the chosen dark energy** (moves with the control), and the **astronomers' best fit** (the reference curve at 70%). Axis labels with units; a legend.
- A **today's expansion** readout: "slowing down" or "speeding up", from the sign of the deceleration parameter.
- A **"How to read this diagram"** caption (`CLAUDE.md` §14), shown after predictions are submitted.
- The graph, the supernova view's matter-only outlines, and the caption appear only after predictions are locked in, so they do not give away prediction 2 (`CLAUDE.md` §12).

### Results

States the chosen dark energy share, each supernova's distance and brightness relative to matter-only, and whether today's expansion is speeding up or slowing down; says whether the chosen share matches the best fit (within a stated tolerance) and what too little or too much does; compares both of the learner's predictions to what the model gives; shows the nearby-object consistency (at a very small redshift every share gives essentially the same distance, as in Experiment 1); includes real-world grounding (the two research teams' 1998–99 supernova results and the 2011 Nobel Prize in Physics); and restates the model caveats. Includes simple math, per `CLAUDE.md` §15: at redshift 0.5, the matter-only distance is about 2358 Mpc and, with 70% dark energy, about 2833 Mpc, so brightness falls by (2358 ÷ 2833)² ≈ 0.69, about 31% dimmer.

### Introductory text

To be drafted during implementation, covering: the question (has the expansion been speeding up or slowing down?), what happens, the learner's job (both predictions), what to look for, new terms defined in plain language before use (**Type Ia supernova / standard candle**, **dark energy**), reuse of "redshift" and "Mpc" from earlier experiments without redefining them, a daily-life picture (a car's headlights looking dimmer the farther away the car is, which does not hint at the experiment's result), and the assumptions above. Subject to the owner's line-by-line wording review per `CLAUDE.md` §28.1.

---

## AI Tutor Behavior

Follows the predict → observe → explain pattern of the prior experiments:

- **Before results:** helps the learner form both predictions; does not reveal the answer.
- **After "Run" completes:**
  1. Observation: "Compare the line for a matter-only universe with the line for your chosen dark energy. What do you notice as redshift increases?"
  2. Prediction comparison: the learner's two predicted answers beside what the model gave.
  3. Conceptual question: "If distant supernovae look dimmer than a slowing universe predicts, what must have happened to the expansion while their light was on its way to us?" — intended to let the learner reason toward a speeding-up expansion without the tutor stating it outright.
  4. Explanation: (1) a standard candle's dimness gives its distance, with brightness falling as the square of the distance; (2) with matter only, gravity slows the expansion; (3) real distant supernovae look dimmer, so they are farther than expected and the expansion has been speeding up, as two teams found in 1998 and shared the 2011 Nobel Prize in Physics for; (4) **dark energy** is the name for whatever drives the speed-up; astronomers estimate it makes up about 70% of the universe's total energy today (with dark matter about 25% and ordinary matter about 5%); its nature is unknown, and the simplest model, a constant energy density of empty space, is used here, while whether it stays constant over cosmic time is an open research question; (5) it is different from dark matter (Experiment 4), which pulls inward; (6) for nearby objects every model agrees, which is why Experiment 1's simple formula worked for nearby galaxies; (7) not covered: what dark energy is, whether it changes, radiation, curved universes, and real supernova calibration.

---

## Required Physics Tests

1. With no dark energy, `comovingDistanceMpc(z, 0)` equals the exact matter-only result `(2c / H0)(1 − 1/sqrt(1 + z))` (a closed-form check on the numerical integral).
2. With all dark energy (`Λ = 1`), `comovingDistanceMpc(z, 1)` equals `c z / H0` exactly (a second closed-form check).
3. At a very small redshift (for example 0.01), the luminosity distance is within 2% of `c z / H0` for any dark energy share, and inverting it with Experiment 1's `cosmologicalRedshift` recovers `z` within 2% (the nearby-object consistency with Experiment 1).
4. For any fixed redshift above 0, a larger dark energy share gives a strictly larger luminosity distance.
5. `brightnessRelativeToMatterOnly` equals 1 at `Λ = 0`, and is below 1 for `Λ > 0`.
6. At `Λ = 0.7`, the brightness relative to matter-only strictly decreases as redshift increases across 0.2, 0.5, 0.8, with the 0.5 value between 0.6 and 0.8 (the "dimmer, and more so farther away" premise).
7. `decelerationParameter(0)` is +0.5, `decelerationParameter(0.7)` is −0.55, and `decelerationParameter(1/3)` is 0, so the speeding-up threshold is as stated.
8. Convergence: doubling the number of integration steps changes the distance by less than a tiny relative amount, confirming the numerical integral is accurate.
9. The module imports `HUBBLE_CONSTANT_KM_PER_S_PER_MPC` and `REAL_SPEED_OF_LIGHT_KM_PER_S` from `hubblesLawExperiment` rather than redefining them, and does not import from `darkMatterExperiment` or `cosmicMicrowaveBackgroundExperiment` — a regression check that dark energy stays independent of the dark matter and CMB physics (`CLAUDE.md` §8).

---

## Decisions Confirmed

Confirmed by the owner via question on 2026-10-06, before this draft:

1. **Topic:** dark energy and the accelerating expansion, over gravitational lensing and the CMB's ripples.

---

## Further Decisions Confirmed

Confirmed by the owner on 2026-10-06, approving the specification as drafted. Each item below is confirmed as proposed.

1. **Title and placement.** Proposed: "Dark Energy: Is the Expansion Speeding Up?" as Cosmology Experiment 5.
2. **The "observed" curve is the best-fit model, not raw data.** I cannot reproduce individual real supernova measurements without fabricating or hand-copying data, so the reference line is the model astronomers fit to them, labeled as such. The alternative is to omit the observed line and compare only the chosen share against matter-only, which is more honest but gives the learner no target to aim for.
3. **Slider range and labeling.** Proposed: 0% to 90% of the total energy, with a preset at 70%. The preset reveals the "answer" to the control, though not to the predictions. The alternative is an unlabeled slider.
4. **Numerical integration (Simpson's rule) rather than a closed form.** A closed form exists only for special cases (matter-only and all-dark-energy), which the tests use as checks; the general case needs a numerical integral. I propose documenting it as a standard numerical method, with the two exact cases as tests.
5. **Real-world grounding scope.** Proposed: the 1998–99 results and the 2011 Nobel Prize, and the "about 70% / 25% / 5%" energy split in the tutor. I will describe the two teams' work in general terms without naming individuals unless you want names. Please confirm or change.
6. **Optional age-of-the-universe link (not included by default).** With dark energy, this model's age comes out near 13.5 billion years at H0 = 70, versus 9.3 with matter only, which would tie back to Experiment 2's Hubble-time comparison. It is a second new idea, so I propose leaving it out of this experiment. Say if you want it added.
7. **Flat universe and constant dark energy.** Both are stated simplifications. Proposed as drafted; the alternative of mentioning curved universes is out of scope.
8. **The Type Ia supernova description.** Proposed wording: an exploding star whose true brightness is very nearly the same each time, or can be corrected to be. Please review the level of detail when the introduction is drafted.

---

## Relationship to Previous Experiments

- **Cosmology Experiment 1 (Hubble's Law):** this experiment is the exact version of the low-redshift relationship that experiment used, and shows it agrees for nearby objects.
- **Cosmology Experiment 2 (the Big Bang):** its tutor already mentions dark energy in passing and notes the expansion rate has changed; this experiment shows how that was found.
- **Cosmology Experiment 4 (dark matter):** both are "invisible" ingredients inferred from effects; they are different, and the tutor says so.
- **Gravitational Waves Experiment 7 (standard sirens):** a sibling idea, a standard candle (light) instead of a standard siren (gravitational waves).

## Relationship to Later Experiments

Possible further directions (none proposed here; each needs its own Stage 1–2 proposal): gravitational lensing as a further line of evidence for dark matter, the CMB's tiny ripples and structure formation, or the question of whether dark energy changes over time.

---

## Success Criteria

1. The learner makes both predictions before the graph, the matter-only outlines, and the control are shown.
2. Moving the dark energy share visibly changes both the supernova brightness and the graph, not just a number.
3. With no dark energy, the matter-only prediction and the chosen prediction coincide; with a larger share, distant supernovae are clearly dimmer, and more so at higher redshift.
4. All three graph lines, and the supernova view's outlines, are visually distinct, labeled, and explained in the caption.
5. The Results panel correctly compares both of the learner's predictions to what the model gives.
6. The model caveats (flat, matter plus constant dark energy only, perfect standard candles, the "observed" curve being a best fit) are stated in the introduction, Results, and tutor.
7. The experiment states plainly that dark energy is inferred from this observation, that its nature is unknown, and that whether it is constant is an open question.
8. "Type Ia supernova / standard candle" and "dark energy" are each defined in plain language at first use; "redshift" and "Mpc" are reused, not redefined (`CLAUDE.md` §15).
9. The experiment shows that nearby objects agree across all models, tying back to Experiment 1.
10. No existing experiment's physics is modified or recomputed.

---

## Implementation Notes

Implemented one step at a time per `CLAUDE.md` §6, then complete-flow tested in a headless browser (including mid-animation and phone-width checks) and finally reviewed against this specification, `docs/PROJECT.md`, and `AGENTS.md` (§21 Step 10, 2026-10-06). Committed to git (`f534da5` physics and tests, `98bfe56` interface, predictions, results, tutor).

- **Physics:** `src/physics/darkEnergyExperiment.ts` as specified, with all nine "Required Physics Tests" covered by 10 tests. The numerical integral (Simpson's rule, 2000 steps) matches both closed-form cases (matter-only and all dark energy) to better than 1 part in 10⁹, and converges when the steps are doubled. It imports the Hubble constant and speed of light from `hubblesLawExperiment` unchanged.
- **Correction to this specification (approved by the owner, 2026-10-06):** the table in "Physics Model" listed the brightness at redshift 0.2 as 0.84. That was worked out by hand from rounded distances; the model gives 0.835, so the table now reads 0.83. The other two rows were correct.
- **Interface:** `src/components/DarkEnergyExperiment.tsx` and `DarkEnergyTutor.tsx`, wired into `src/App.tsx` under "Cosmology". Each supernova's glowing disk eases from the matter-only brightness to the chosen value over a fixed 4-second playback, so playback speed never changes the result (§11). The disk's area is drawn in proportion to brightness.
- **Graph, matter-only rings, ring legend, and caption hidden until predictions are locked in,** so they do not reveal the answer to the second prediction (§12). "Change predictions" hides them again and keeps the chosen share. Before the lock, only plain glowing disks are shown.
- **The "observed" curve is the best-fit model drawn as a reference line, not raw data,** as decided in "Further Decisions Confirmed" item 2. It is drawn on top of the learner's line so it stays visible when they coincide.
- **Added or rewritten at the owner's request, approved as written:** the "How to read this diagram" caption was rewritten into a longer, step-by-step explanation (what each picture and each line shows, why dimmer means farther with a car-headlights example, why all lines meet at the left, and things to try), and the introduction gained a "More about Type Ia supernovae" paragraph (white dwarfs, the "Type Ia" label, why the explosions are standard candles, and the fade-speed correction).
- **Final review found two gaps, fixed:** (1) the introduction used the term "flat" without defining it (§15); it now says space on the largest scales is not curved the way the sphere in Gravity and Curved Spacetime Experiment 4 was, so straight parallel paths stay parallel; (2) the Type Ia paragraph originally said the explosion shines "more than a whole galaxy of stars", which is wrong for large galaxies (about 4 billion Suns, comparable to a small galaxy); it now says "rivaling the light of an entire small galaxy of stars" (§8/§20).
- **Found during the complete-flow test, fixed:** the first-prediction check in the Results panel read "gravity would slow it down the expansion"; it now reads that the learner was asked how gravity would affect the expansion and answered with the chosen option.
- **Facts written from general knowledge and not checked against a source:** the Type Ia description (white dwarf size and mass, about 4 billion Suns at peak which was computed rather than looked up, brighter ones fading more slowly), the 1998–99 results and the 2011 Nobel Prize in Physics, and the 70% / 25% / 5% energy split. The owner approved the wording as written.
- **Not verified:** the phone-width layout as an image (only the overflow was measured).
- **Owner's line-by-line wording approval (§28.1): complete (2026-10-06),** approved as written, covering the introduction, prediction prompts, caption, Results, tutor, and chapter summary.

---

## Audit Update (2026-11-15)

Built to `docs/audit/cosmology/05-draft-wording.md` ("defaults accepted for all 12" questions of `docs/audit/cosmology/05-gap-report.md` except question 3, where the owner asked for a more detailed and explanatory introduction; "approved, defaults for G" for the draft, after the owner asked the introduction to explain dark matter against dark energy; "approved, add it as drafted" for the standard-candle addendum with a brief inverse-square explanation; "update specs, docs and commit" for this entry). Commits: `8605cb6` (physics) and `15e1913` (interface), `3aec061` (documents). The approved physics (`expansionRateRatio`, `comovingDistanceMpc`, `luminosityDistanceMpc`, `brightnessRelativeToMatterOnly`, `decelerationParameter`, `runDarkEnergyExperiment` and the existing constants) does not change; **this Audit Update supersedes the interface described in "Learner Controls", "Prediction Activity", "Experiment Behavior", "AI Tutor Behavior" and "Implementation Notes" above.**

**What changed.**
- **Layout.** A long introduction, a collapsed "Words and formulas" box and a "Want to know more?" list, all above Part 1 with no Part heading; then Part 1 "Predict, then watch" (amber), Part 2 "Now try it yourself" (pink), Part 3 "The results" (teal), Part 4 "The tutor" (blue). Parts 2 to 4 appear after the first Run and stay: changing the share no longer sets the page back to idle, hides the Results or restarts the tutor.
- **Introduction** (longer and more explanatory, at the owner's request): a car's-speedometer picture for "speeding up, slowing down or steady"; "light is a record of the past"; the 100-watt bulb; the headlight picture with numbers (twice as far is 1/4, ten times is 1/100) and a short "Why squared?" (the light spreads over a growing ball: twice as far, 2 × 2 = 4 times the surface); what a standard candle is (a *kind* of object or event with a known light output); two kinds of candle (Cepheid variables, with the Hubble Key Project's almost 800 in 18 galaxies out to 65 million light-years, and Type Ia supernovae, far brighter and used farther away); how a candle's true brightness is found (parallax, Cepheids, supernovae: the cosmic distance ladder, with a road-and-measuring-wheel picture); the Type Ia supernova (white dwarf, the 1.4-solar-mass limit, about the same light, fading speed corrects small differences; no "billions of Suns", which has no official source); "two kinds of universe"; **"Dark energy and dark matter: two different things"** (a comparison table, NASA's "dark energy is not the same as dark matter", a balloon-with-coins picture, and a plain statement that no source read says whether they share a source); a distance and redshift reminder; the Parts paragraph and the guesses paragraph; "What we assume" (dated: as of November 2026, DESI's 2025 result prefers dark energy that changes with time by 2.8 to 4.2 sigma, with a pointer to the Cosmic Horizons experiment); "Some new words". **Nothing in the introduction answers a guess**: "instead of slower" and the "dimmer means farther" endings were removed, and the table says dark energy was found "from how bright very distant supernovae look" (the approved draft said "how dim").
- **Part 1.** Guess 1: in a universe of only matter, how gravity affects the expansion (slow it down, speed it up, not change it). Guess 2: whether a faraway supernova would look brighter, the same or dimmer if the expansion were speeding up. An always-visible **Start over** replaces "Change predictions" (greyed out until a guess or a run exists, and while a run plays). **One Run** of four seconds, fixed at the best fit (70 percent).
- **The pictures** (Part 1 draws no amber; amber is Part 2's, because the old amber line lay exactly on the green line at the starting share). Picture 1, three supernovae (Earth and the positions before the run; the dashed matter-only rings, the green disks easing to 83, 69 and 61 percent, and the labels once it starts). Picture 2, brightness against redshift (blue line at 1.0, green dashed best-fit curve; the vertical scale grows to 1.15 for the "brighter" marker). Picture 3, **a new panel**, "Is the expansion speeding up or slowing down today?": the deceleration number against the dark energy share, a grey curve crossing zero at one third, a blue dot (matter only, +0.50) and a green dot (best fit, −0.55). **White guess marks, drawn only when the run ends:** guess 1 as an arrow up, an arrow down or a dot on the zero line at 0 percent; guess 2 as a white ring round the middle supernova (larger, the same or smaller than the dashed ring) and a white marker at redshift 0.5 (above, on or below the blue line); each with a YOUR GUESS box. Markers only; the sizes are fixed. A "Where the real picture comes from" line separates measured (the rounded 70 percent; NASA gives approximately 68.3 to 70), calculated here, and imagined for the question.
- **Captions, one under each picture** (Part 2 has one for its three pictures), each with its own "How to read", the worked moment (2,358 and 2,833 Mpc, (2,358 ÷ 2,833)² = 0.69) and "What to look for" in the three parts (Look at, What it means, Why it matters); sections appear only once their feature is drawn.
- **Part 2.** The share control (none, the best fit, custom 0 to 90 percent) with its own Run for the disks; amber disks, amber line and amber dot; a note that the guesses do not change the drawings or tables but the share does, that the shares are "trial values", and that at the best fit the amber lies on the green so the learner should change the share; a sentence giving the direction of the expansion and whether the share stays within 5 percent of the best fit's brightness (this page's own rule; the band is about 66 to 74 percent).
- **Part 3.** **Table 1, a check-up** (five rows: matter-only deceleration number +0.50, calculated here only; best-fit −0.55, the same direction as the observed result (NASA); brightness 0.69 at redshift 0.5, less than 1.00; where the speed-up begins, one third, calculated here only; the best fit's 70 percent within NASA's "approximately 68.3 to 70%", at its top). Row (a) shows **the number only until the tutor's explanation**, then adds "slowing down". **Table 2**, distance and brightness at three redshifts with the learner's share and the best fit side by side. A "What this table tells us" note under each (what it is, what it means with the real numbers, why it matters, how sure), a careful note that Riess and others' 10 to 15 percent farther is a different comparison from this page's, a "your guesses" block with a tag on row (a), row (c) and the redshift-0.5 row (the guess only, never right or wrong), a worked example and a "Remember".
- **Part 4.** Three questions (the compare prompt names the white arrow, the white ring and the white marker), then an eight-point explanation that marks each guess from the module (the tutor is the only place that says "That is what you guessed" or "That is not what you guessed"), with NASA's 68, 27 and 5 percent, the four ideas for dark energy, DESI's 2.8 to 4.2 sigma with the date, and the dark matter distinction.
- **Words box and links.** A box of entries before the run, with three formulas and worked examples held until after the first Run (they give the results away). Ten links above Part 1 (including three on the distance ladder and Cepheids) and seven that appear after the first Run (the pages that say supernovae looked dimmer or that the expansion speeds up, the two teams' papers and the Nobel announcement).

**Deviations from the approved draft** (found by tests and the browser check): the dark matter table's "How was it found?" cell says "how bright", not "how dim" (a hint to guess 2); the links that reveal results wait for the run; the YOUR GUESS boxes and labels were moved in Pictures 1 and 3 and the amber label in Picture 6 so nothing overlaps; the "x% as bright" labels sit below the largest guess ring; `matchingShareBand` is cached (the page was recomputing about 180 calculations on every render).

**Working defaults taken** after "defaults" and "go ahead", each open to the owner: the 70 percent is kept and disclosed against NASA's 68.3 to 70 (the module constant is unchanged); "billions of Suns" is dropped; the speed-up direction and the word "slowing down" appear on Picture 3 (a picture, drawn after the run) but in Table 1 row (a) only after the tutor's explanation; Part 1's disks are green and Part 2's are amber; the three links added with the standard-candle wording.

**Physics module (new, with tests; `darkEnergyExperiment.ts`).** 20 exported functions: `expansionDirection`, `actualGravityEffect`, `actualLooks`, `gravityGuessMatches`, `looksGuessMatches`, `gravityGuessMarker`, `looksGuessRing`, `looksGuessGraphMarker`, `panelPoint`, `decelerationCurve`, `zeroCrossingShare`, `shareVerdict`, `matchingShareBand`, `inverseSquareBrightness`, `brightnessExample`, `nearbyAgreementPercent`, `magnitudesDimmer`, `readingFor`, `checkUp`, `percentDifference`; constants for the published figures (NASA's range and shares, Planck's matter share, Riess's 10 to 15 percent, DESI's sigma range, the Hubble Key Project figures). The test file has 43 cases (34 new); the module was broken on purpose 8 ways and each break was caught. The interface has 26 render tests; it was broken on purpose about 12 ways, and two gaps (the tutor's marking, and a guess mark coloured amber) were closed.

**Sources (read 2026-11-15 through helper agents whose fetch tool returns short quotes and summaries, so each quotation and figure should be checked against the live page).**
| Item | Source | Status |
|---|---|---|
| Dark energy and acceleration; 68.3 to 70 percent; four ideas; the 1998 supernova finding; "not the same as dark matter" | NASA Science, "What is Dark Energy?" | Read |
| 5 / 27 / 68 percent | NASA Science, "Building Blocks" | Read; no year or data set |
| Dark matter as "invisible glue"; 27 percent | NASA Science, "Dark Matter" | Read |
| Roman and changing dark energy | NASA Roman, "Dark Energy" | Read |
| Dark energy "an intrinsic property of the vacuum" (the page also describes Einstein's cosmological constant); found from supernovae in the late 1990s | ESA Euclid, "What is dark energy?" | Read; re-read 2026-11-30 (the earlier "constant property" wording was ours) |
| Dark matter and dark energy "distinct" | ESA, "The dark Universe" | Read; the "not understood as the same phenomenon" wording is the digest's and is not used |
| Type Ia: white dwarf, 1.4 solar masses, about the same light | Chandra, "Supernovas and supernova remnants" | Read |
| Standard candle; white dwarf as "leftover core" | NASA SVS transcript, "Standard candle supernovae" | Read |
| Brighter ones fade more slowly (15 days; Phillips) | NASA Cosmic Times, 1993 | Read; written in 1993 |
| Cepheids; parallax; Type Ia calibrated by Cepheids | ESA/Hubble, "Cosmic distance ladder" (heic1611a) and "Three steps to the Hubble constant" (opo1812a) | Read |
| "Each rung ... relies upon the previous step for calibration"; Type Ia "far beyond the range of the Cepheids" | NASA, "Webb and Hubble telescopes affirm universe's expansion rate puzzle persists" | Read |
| Almost 800 Cepheids, 18 galaxies, 65 million light-years | NASA, "Hubble completes eight-year effort to measure the expanding universe" | Read |
| 2011 Nobel Prize, winners, motivation, two teams, 1998 | Royal Swedish Academy of Sciences | Read; **nobelprize.org returned 403 and was not read** |
| 10 to 15 percent farther; 16 + 34 supernovae | Riess and others 1998, abstract | Abstract read |
| 42 supernovae; matter share 0.28 | Perlmutter and others 1999, abstract | Abstract read |
| Matter share 0.315 ± 0.007 (dark energy 0.685 is 1 − 0.315, not stated) | Planck 2018 VI, abstract | Abstract read, partly |
| 2.8 to 4.2 sigma for evolving dark energy | DESI 2025, abstract | Abstract read |
| "Billions of Suns" for a Type Ia supernova | none official | **Gap**; dropped |
| Whether dark matter and dark energy share a source | none | **Gap**; the page says only that no source read says |
| Dark matter thinning as space stretches | none | **Gap**; not on the page |
| Tip of the red giant branch and other candles; Leavitt and the "period-luminosity relation" | none official read | **Gap**; left out |
| Parsec in light-years; the Hubble tension | earlier experiments' sources | To be re-read before printing |

**Open.**
- Quotations and figures come from helper summaries and need checking against the live pages.
- The 70 percent is a rounded value at the top of NASA's range; whether to change `BEST_FIT_DARK_ENERGY_FRACTION` is the owner's decision.
- Table 1 row (b) quotes the observed direction only; no published number for the deceleration number or for the dimming at redshift 0.5 was read.
- The panel's zone labels ("above zero: slowing down") show Guess 1's direction on the picture after the run, as designed; Table 1 row (a) holds the word until the tutor's explanation.
- The introduction is now long; whether it should be shortened is the owner's call.
- The chapter summary in `src/App.tsx` for this chapter was not changed and has not been re-read against the new page; the Cosmology synthesis (`CosmologySynthesis.tsx`) imports numbers from this module's older functions, which are unchanged, and was not otherwise rechecked.
- **Not checked:** narrow widths by eye (a 400 px frame measured for horizontal overflow only: the page did not scroll sideways, and only the dark matter and dark energy table scrolls, inside its own box); dark mode; other browsers; keyboard use; a real learner; of the nine guess combinations only two were viewed in a browser (Speed it up with Brighter, and Slow it down with Dimmer, the latter run only at 400 px for overflow), so most guess marks were not seen by eye; Part 2 was viewed at 70 and 40 percent only.

### Added detail (2026-11-30)

The same pass as Cosmology 1 to 4, to the Gravity and Curved Spacetime 7 standard. The owner answered "all defaults" to the seven decisions of `docs/audit/cosmology/05-enrichment-gap-report.md`, approved the wording of `05-enrichment-draft-wording.md` ("go ahead with the draft") and approved the finished page.

1. **Introduction.** ESA/Hubble's photograph "Supernova 1994D" in NGC 4526 (`opo9919i`, 25 May 1999; credit "NASA/ESA, The Hubble Key Project Team and The High-Z Supernova Search Team"; CC BY 4.0 from esahubble.org/copyright, credit unaltered; screensize file, 1,280 pixels wide, no other change), after "The standard candle used here", with two "What to look for" items (the supernova beside the galaxy's centre, quoting NASA's "far beyond the range of the Cepheids"; the dust band, from ESA/Hubble's note that dust can make a supernova look fainter) and "Where the real picture comes from". The draft's sentence comparing a supernova with "billions of stars" was dropped (no source; decision A), and a second item that said single stars cannot be seen at that distance was replaced, because Hubble resolved Cepheids out to 65 million light-years. Two small fixes from the source re-read: a merger with another white dwarf can also trigger the explosion (Chandra), and "some brighter ones fade more slowly" (Phillips, Cosmic Times 1993).
2. **Tutor.** Point 4 names the three laureates. Old point 8 is now point 12. New: 8 (the two 1998 teams: NASA's "dimmer than expected", Berkeley Lab's "significantly farther away than would be expected from their redshifts", Riess's 16 + 34 supernovae and 10 to 15 percent farther than in a low-density universe with no cosmological constant, a headlight example (100 against 115 and 110 metres: 24 and 17 percent dimmer), Perlmutter's 42 and a matter share of 0.28, kept in the Results note's comparison), 9 (when the speed-up began: NASA's "Nine billion years after the universe began", about 4.8 billion years ago by our subtraction, NASA's 2006 "about five to six billion years ago", and this model's switch at redshift 0.67, calculated here, with the three supernovae either side of it), 10 (how sure the 70 percent is: NASA 68.3 to 70; Planck's 0.315 gives 0.685 by our subtraction; 70 is 1.5 points above that and 68.5 lies inside this page's own matching band), 11 (pointers to Cosmic Horizons 1 and 2 and Cosmology 6 and 10). The 70 percent constant is unchanged.
3. **Words and links.** A words entry for the two teams, and "Formula 4" (the switch redshift) after the first Run. Links before the run: ESA/Hubble's picture page and the CfA's Leavitt page (an official observatory page). Links after the first Run: Berkeley Lab's 1998 press release (42 of more than 80 supernovae), Berkeley Lab's 2007 anniversary article (it says "a total of 40"; the page uses no count from it) and NASA's 2006 Hubble page. Corrected link texts: the Academy's "about three quarters of the Universe" (the page never said "roughly 75 percent"), Euclid's "an intrinsic property of the vacuum", and "(1999)" on the Key Project page. The draft said "after the tutor"; the three new links sit with the other result-revealing links, which appear after the first Run.
4. **Physics module.** `PUBLISHED_SPEEDUP_START`, `speedUpStartedBillionYearsAgo()`, `switchRedshift()`, `lightLeftBeforeSwitch()`, `planckDarkEnergyShare()` and `percentDimmerAtDistanceRatio()`, with 8 tests (51 in the file; the module was broken six ways on purpose and each break was caught). It imports `REAL_UNIVERSE_AGE_YEARS` from `bigBangExperiment.ts`. No existing function or constant changed. 8 new render tests (34 in the file). Type check, 4,959 tests and the build pass.
5. **Source status (30 November 2026).** All 17 earlier links were re-read through helper agents and every claim was supported, with the wording fixes above; the facts that change wording (NASA's nine billion years, the Academy's "about three quarters", NASA's five to six billion years, Berkeley Lab's 42 of more than 80, Euclid's phrase, the CfA's Leavitt sentence) were checked a second time against the raw page text.
6. **Open.** The two Berkeley Lab pages differ on the count (40 and 42), so none is used for the two teams together; no plain official page gives a published redshift for the switch, a published deceleration number or the size of the 1998 dimming (an "about 0.25 magnitudes" figure was seen in a search snippet only and is not used); "billions of Suns" for a Type Ia has no source (NASA says supernovae in general are billions of times as bright as the Sun); no plain official page says whether dark matter and dark energy share a source; no ESA, STScI, ANU or Carnegie page on the 1998 discovery, and no NASA or ESA page on Leavitt; NASA's four ideas were read as headings only; the NASA "Imagine the Universe" ten-year page was left out (its date was uncertain); the 4.8, 0.67, 0.685 and 17 to 24 percent figures are our own arithmetic (tested). The chapter summary in `src/App.tsx` still says "about 70%" and was not changed. Not checked: narrow widths by eye, dark mode, other browsers, keyboard use, a real learner, nine guess combinations by eye (one was run in the browser: Slow it down with Dimmer). No field guide (the owner's default).

### Audit Update: opening hook and field guide (2026-12-15)

Built as the **eleventh experiment of Step 10 of the clean-up plan** and the fifth of the Cosmology group, on the owner's standing instruction of 2026-12-15 (approve all defaults; lively introduction; a well built, interesting field guide; images welcome in the field guide; wait for approval before updating specifications and committing; one experiment at a time). The owner reviewed the finished page and approved it ("approved"). Draft and source table: `docs/audit/cosmology/05-fieldguide-draft-wording.md`. Committed `c2adad5` (code and images). Parts 1 to 3, the Words and formulas box, the link lists, tutor points 1 to 12, the SN 1994D photograph and every earlier number do not change. This supersedes "No field guide (the owner's default)" in the 2026-11-30 pass.

**1. The opening hook.** A callout above "The question" (amber bar, larger text), headed "Two rival teams, one race": two groups of astronomers, working separately in the 1990s, set out to find the most distant exploding stars; the Royal Swedish Academy of Sciences' "The research teams raced to map the Universe by locating the most distant supernovae."; Perlmutter's team set to work in 1988, Schmidt's was launched at the end of 1994; Perlmutter's 1998 "We worked ten years before we finally got the answers to our questions."; the result was, the Academy says, "a complete surprise even to the Laureates themselves"; and an invitation to guess first. It says nothing about direction, expectation or brightness (§12); a render test checks it for "dimmer", "fainter", "brighter", "weaker", "speeding up", "accelerat", "slowing", "slow", "dark energy", "expected", "gravity" and "faster". The heading first read "...ten years of work" and was corrected, since only Perlmutter's team worked ten years.

**2. The field guide.** "The Dark Energy field guide" (`DarkEnergyFieldGuide.tsx`) at the end of the tutor's explanation (after point 12; not shown earlier). Seven sections: (1) myth, fact or mystery (expected a speed-up, myth; one team copied the other, myth; Einstein's "biggest blunder", "not settled"; seen directly, no; we know what it is, "still a mystery"); (2) **our own timeline of the race** (1988, end of 1994, January and February 1998, 4 October 2011, 7 December 2026, on a straight 1985 to 2030 scale, with a "10 years, 1988 to 1998" bracket), a full caption, a worked moment (10, 4, 13 and 28 years) and two look-at items; (3) **two NASA pictures** with full credits and captions (below); (4) **from dozens to tens of thousands**: our own logarithmic bar chart (40, 42, over 50 and Roman's "tens of thousands", shown as 10,000, at least 250 times the first announcement's 40) with a caption and **a trial slider** (10 to 20,000 supernovae; 40 gives 15.8 percent, 10,000 gives 1.0 percent, the standard 1 ÷ √N rule, labelled as ours and as leaving out systematic errors); (5) the story in order (a seven-row timeline from 1988 to 7 December 2026 and Berkeley Lab's 1998 detail); (6) how sure; (7) where the sources differ (the counts 40, 42, over 50 and "more than 80"; the share 68, 70 and "about three quarters"; when the speed-up began; who was first). Three new links: NASA's Roman dark-energy page, the Abell 3128 asset page and Roman's mission page.

**3. Images (the owner's request of 2026-12-15).** Two NASA pictures, downloaded with plain requests from `assets.science.nasa.gov`, opened and looked at, resized to 1,400 pixels wide (JPEG), nothing else changed: `public/images/cosmology-darkenergy/roman-spacecraft-beauty-pass-2026.jpg` (the "Roman Beauty Pass 2026" illustration; credit "NASA's Goddard Space Flight Center/Conceptual Image Lab", printed beside it in NASA's gallery; captioned as an illustration, not a photograph) and `roman-abell-3128-stsci-01m8yem6dkgdvynzaxyc0f3dbx.jpg` (Roman's deep field of the Abell 3128 cluster, released 7 December 2026; the full credit line "Image: NASA, Caltech/IPAC, STScI; Image Processing: Robert Hurt, Alyssa Pagan, Joseph DePasquale, Dario Fadda, Vihang Mehta, Maxime Rizzo" is printed; NASA's 2,000-pixel rendition). NASA's media guidelines (updated 27 October 2026) say NASA images "generally are not subject to copyright in the United States", may be used for educational purposes and that NASA should be acknowledged; no separate STScI or ESA terms were found. The owner should restart the dev server and hard-reload to see new images.

**Findings.** (a) NASA's Roman pages (updated 7 and 8 December 2026) show Roman as an "Active Mission" that has released seven first images; its launch field reads 30 August 2026. A NASA blog headline says it arrived at its working orbit; the blog was not read. (b) Berkeley Lab says the 1988 search was begun by Pennypacker and Perlmutter (this is the Supernova Cosmology Project, not a second search). (c) The sources count the 1998 supernovae differently (42 of more than 80 analysed by December 1998; 40 in January 1998; over 50 for both teams).

**Physics module (CLAUDE.md §9, §10).** `RACE_AXIS_YEARS`, `RACE_EVENTS`, `raceYearsBetween`, `raceFraction`, `SUPERNOVA_COUNTS`, `COUNT_AXIS`, `countFraction`, `averageUncertaintyShare` and `romanToEarlyCountRatio` in `src/physics/darkEnergyExperiment.ts` (6 new tests, 57 in the file); 7 new render tests (41 in the file). No new physics: a subtraction, a log position, a division and 1 ÷ √N. Full suite 6,874 tests, `tsc` and `npm run build` pass.

**Gaps recorded (§29 rule 3(c)), searched 2026-12-15:** the Nobel Prize's own pages (403) and the Academy's "Information for the Public" PDF (unreadable); Rubin Observatory's science pages (empty, so Rubin's dark-energy role rests only on NASA's mention); the 2004 Hubble farthest-supernova result; a High-z team supernova count; a 1998 quotation from Riess or Schmidt on an official page; DESI's images (CC BY-NC-ND, not used); ESO and ESA/Hubble images (not found or blocked); the Roman arrival blog.

**Not checked:** narrow widths, dark mode, other browsers, keyboard use; sections 1 and 5 to 7 were read as text, not viewed by eye; the Abell 3128 page was read only in its first 39,410 of 52,454 characters; all pages were read by helpers as raw text. Checked in Chrome on the dev server (about 1,295 px): the hook, a run to the tutor's explanation, both images (full size, loaded), the timeline (subtitle and bracket fixed and re-viewed), the count chart (a clipped label and footnote fixed and re-viewed) and the slider.
