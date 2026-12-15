# Cosmology — Experiment 7: Gravitational Lensing

**Status: APPROVED by the owner on 2026-10-07 (proposed by Claude per `CLAUDE.md` §23 Stages 1–3 on 2026-10-07, following the completion of Cosmology Experiment 6; the topic was chosen by the owner from three candidates named in Experiment 6's specification). All eight "Decisions Needing Human Review" items are confirmed as proposed. Built and finally reviewed (2026-10-08); the owner's line-by-line wording approval (`CLAUDE.md` §28.1) is complete (2026-10-08), approved as written with no changes requested. See "Implementation Notes". Rebuilt to the newer rules on 2026-11-15 (see "Audit Update (2026-11-15)" at the end, which supersedes the interface described above).**

This is the seventh experiment of the "Cosmology" chapter.

---

## Overview

Experiment 4 (dark matter) found unseen mass by weighing a galaxy with the speeds of its stars. This experiment finds the same unseen mass in a completely different way, using only light.

A galaxy cluster is a huge group of galaxies held together by gravity. Suppose one sits almost exactly between us and a much more distant galaxy. The cluster's gravity bends the distant galaxy's light around it (Gravity and Curved Spacetime Experiment 8 showed that mass bends light), so instead of one dot we see a ring of light around the cluster, called an **Einstein ring**. The more mass the cluster has, the more it bends the light, and the larger the ring. So the size of the ring is a scale: it tells us the cluster's total mass, whatever that mass is made of.

The learner chooses the cluster's mass and sees the ring's size change. They then compare two rings: the one that the cluster's **visible** matter (stars and hot gas) alone would make, and the one that is **actually observed** for a real cluster. The observed ring is much larger, so the cluster must contain much more mass than we can see. That is dark matter again, found without measuring any star's speed.

This uses real physics: the real general-relativistic bending of light (twice the ordinary-gravity value, as Experiment 8 showed), in real units, with a standard textbook formula for the ring's size.

---

## Learning Objective

After this experiment, the learner should understand:

1. A mass between us and a distant light source bends the light, so we can see a distorted or ringed image of the source. This is called gravitational lensing.
2. When the source, the mass (the "lens") and we are lined up almost perfectly, the light forms a ring.
3. The ring's size depends on the lens's mass: more mass gives a bigger ring, but the ring's width grows only as the **square root** of the mass (four times the mass gives a ring twice as wide).
4. This turns a ring into a scale: measuring the ring's size gives the total mass inside it, whether or not that mass is visible.
5. For a real cluster, the ring is much bigger than visible matter could make, so most of the mass is unseen. This is a second, independent line of evidence for dark matter (after Experiment 4's rotation curves).
6. Lensing weighs mass through gravity alone. It does not say what dark matter is made of.

---

## Physical Situation

A schematic line-up: the Earth (observer), a galaxy cluster (the lens) in the middle, and a much more distant galaxy (the source) behind it, all almost exactly in a line. The learner chooses the cluster's total mass.

The experiment draws two pictures:

1. **The geometry (a side view, not to scale):** light rays leave the distant galaxy, pass on either side of the cluster, are bent toward it, and reach Earth.
2. **The sky as seen from Earth:** the lens at the center and the ring of the source's light around it, drawn at its computed angular size, with an arcsecond scale.

### Fixed illustrative distances

Three distances are fixed and given (not chosen by the learner and not recomputed here): from us to the cluster `D_l = 630 Mpc`, from us to the source `D_s = 1730 Mpc`, and from the cluster to the source `D_ls = 1480 Mpc`. They are the distances (angular diameter distances) for a cluster at redshift 0.18 and a source at redshift 2 in a flat universe with the Hubble constant of Experiment 1 and a matter share of 30%, computed once, which is roughly the real situation of the cluster Abell 1689. They are rounded.

### Simplifying assumptions (must be stated to the learner, in plain language)

- **The lens is treated as round, with the source exactly behind its center.** Real clusters are lumpy and rarely line up perfectly, so real rings are usually broken into arcs and distorted images.
- **The mass we compute is the mass inside the ring.** This is exact for a round lens, and it is all the ring can tell us.
- **Small angles and a thin lens.** All the bending is treated as happening at one place, the cluster. This is a standard, very good approximation for clusters.
- **The three distances are fixed, rounded values** for one real situation (see above), with Experiment 1's illustrative Hubble constant and its caveat (the Hubble tension, 67–73).
- **The "observed" ring and the visible-matter share are given reference values, not derived here.** The observed ring (about 47 arcseconds) is the measured size for a real cluster, Abell 1689. The visible share (about 15% of the total, stars plus hot gas) is a rounded average for real clusters. Both are used only for comparison.
- **The real bending is used (twice the ordinary-gravity value).** The reason is the one given in Gravity and Curved Spacetime Experiment 8 and is not re-derived.
- **Nothing here claims to say what dark matter is.**

### Not introduced

Arcs and multiple images, weak lensing (small distortions of many galaxies), microlensing by single stars, lensing by a lumpy cluster (the Bullet Cluster), time delays, and using lensing to measure the Hubble constant. All explicitly out of scope, consistent with a single new idea (`CLAUDE.md` §16).

---

## Physics Model

One new, self-contained module. It deliberately **reuses** earlier experiments' constants unchanged (imported, not redefined): the speed of light from Experiment 1, the megaparsec-to-kilometer conversion from Experiment 2, and the gravitational constant and kiloparsec-to-kilometer conversion from Experiment 4. It does not reuse Gravity and Curved Spacetime Experiment 8's code, which works in abstract units; it reuses that experiment's idea (the real bending angle is `4GM / (c² × b)`) in real units.

Define the length `GM/c²` for a mass `M` in solar masses (about 1.477 km per solar mass, derived from the reused constants). With the three distances above, the ring's angular radius (the **Einstein radius**) is:

`θ = sqrt( (4 G M / c²) × D_ls / (D_l × D_s) )`

This is a standard result (see "Decisions Needing Human Review" item 3 for its source), converted to arcseconds at the end (1 radian is about 206,265 arcseconds). Two consequences the tests check:

- `θ` grows as the square root of `M`.
- At the ring's edge, the real bending angle `α = 4GM / (c² × b)`, with `b = θ × D_l` the closest the light passes to the cluster's center, equals `θ × D_s / D_ls`. This is the geometry that makes a perfectly lined-up source appear as a ring (exact for a round lens), and it ties the formula to Experiment 8's bending angle.

```typescript
// src/physics/gravitationalLensingExperiment.ts

// Reused unchanged (imported, not redefined):
//   hubblesLawExperiment.ts: REAL_SPEED_OF_LIGHT_KM_PER_S
//   bigBangExperiment.ts: MPC_TO_KM
//   darkMatterExperiment.ts: GRAVITATIONAL_CONSTANT_KPC_KMS2_PER_SOLAR_MASS, KM_PER_KPC

// Given, rounded distances (Mpc) for one real situation (about the cluster Abell 1689); see
// "Physical Situation".
export const LENS_DISTANCE_MPC = 630
export const SOURCE_DISTANCE_MPC = 1730
export const LENS_TO_SOURCE_DISTANCE_MPC = 1480

// Given, rounded real-world reference values, used only for comparison; see "Decisions Needing
// Human Review" item 4.
export const OBSERVED_RING_ARCSECONDS = 47
export const VISIBLE_MASS_FRACTION = 0.15
export const OBSERVED_TOTAL_MASS_SOLAR_MASSES = 2.0e14

export const MIN_LENS_MASS_SOLAR_MASSES = 1e13
export const MAX_LENS_MASS_SOLAR_MASSES = 4e14

// GM/c^2 in kilometers for a mass in solar masses (derived from the reused constants).
export function gravitationalLengthKm(massSolarMasses: number): number

// Angular radius of the Einstein ring in arcseconds.
export function einsteinRingArcseconds(massSolarMasses: number): number

// The real bending angle (arcseconds) for light passing a mass at a given distance (km):
// 4GM / (c^2 b).
export function bendingAngleArcseconds(massSolarMasses: number, closestApproachKm: number): number

// The mass (solar masses) inside a ring of a given angular radius: the formula run backward.
export function massInsideRingSolarMasses(ringArcseconds: number): number

export interface GravitationalLensingResult {
  massSolarMasses: number
  ringArcseconds: number
  ringRadiusKm: number            // the closest approach b = theta x D_l
  bendingAngleArcseconds: number  // at the ring's edge
  visibleOnlyMassSolarMasses: number
  visibleOnlyRingArcseconds: number
  observedRingArcseconds: number
  observedMassSolarMasses: number
  ringOverVisibleOnlyRing: number
  curve: Array<{ massSolarMasses: number; ringArcseconds: number }>
}

export function runGravitationalLensingExperiment(massSolarMasses: number): GravitationalLensingResult
```

Values worked out from this model, for the specification and the tests:

| Cluster mass (solar masses) | Ring radius (arcseconds) |
|---|---|
| 1 × 10¹³ | 10.5 |
| 3 × 10¹³ (visible matter only, 15% of the total) | 18.2 |
| 1 × 10¹⁴ | 33.2 |
| 2 × 10¹⁴ (the observed total) | 47.0 |
| 4 × 10¹⁴ | 66.5 |

Running the formula backward, the observed 47-arcsecond ring corresponds to about 2.0 × 10¹⁴ solar masses inside the ring. The published value for Abell 1689 is about 1.9 × 10¹⁴ solar masses within roughly 45 arcseconds, so the rounded numbers agree.

Structured independently of the UI, per `CLAUDE.md` §9: pure functions, testable with no browser.

---

## Learner Controls

- **Cluster mass:** a slider from 1 × 10¹³ to 4 × 10¹⁴ solar masses, with presets "Visible matter only (stars and hot gas, about 15% of the total)" and "Visible plus dark matter (the observed total)", plus "Custom".
- **Run**, which sends the light from the distant galaxy past the cluster to Earth and then shows the ring over a fixed duration (independent of the physics result, per `CLAUDE.md` §11).

---

## Prediction Activity

Before the control and results are shown, the learner answers two questions in sequence (not scored):

1. "If the cluster between us and a distant galaxy had more mass, would the ring of light we see be larger, the same size, or smaller?" (Larger / The same / Smaller)
2. "If the cluster had four times the mass, how wide would the ring be compared with before?" (Four times as wide / Twice as wide / About the same)

The control is disabled until both predictions are entered. The first Run locks them in; "Change predictions" reopens them without resetting the chosen mass. The geometry picture and the sky picture appear only after predictions are locked in (`CLAUDE.md` §12).

---

## Experiment Behavior

### Display

- **The geometry picture (labeled):** Earth, the cluster (the lens), and the distant galaxy (the source), with light rays leaving the source, bending toward the cluster, and arriving at Earth. Marked "not to scale", and the bending is exaggerated for visibility (display only). The rays are drawn bending more for a larger mass.
- **The sky picture (labeled):** the cluster at the center, and the ring at its computed angular radius, with an arcsecond scale bar. Three rings are distinguished by color and style, and are labeled directly: **the ring for the chosen mass** (solid), **the ring that the visible matter alone would make** (dashed), and **the observed ring of the real cluster** (a faint reference circle). A control that changes a number must visibly change the picture (`CLAUDE.md` §14).
- **A ring-size-versus-mass graph (labeled):** ring radius (vertical, arcseconds) against cluster mass (horizontal), showing the square-root curve, with the chosen mass marked, the visible-only point marked, and the observed ring drawn as a horizontal reference line. Axis labels with units.
- **Live readout:** the chosen mass, the ring radius, and (after a run) the real bending angle at the ring's edge.
- A **"How to read this diagram"** caption (`CLAUDE.md` §14), shown after predictions are submitted, written in the same detailed, step-by-step style as Experiments 5 and 6.

### Results

States the chosen mass and its ring; compares the ring with the visible-only ring and the observed ring; shows the mass inside the observed ring running the formula backward, and what share of it the visible matter makes up (about 15%); checks both of the learner's predictions against the model (more mass gives a larger ring; four times the mass gives twice the width, since the ring grows as the square root); includes simple math, per `CLAUDE.md` §15: for example, from the table, `(2 × 10¹⁴) ÷ (3 × 10¹³) ≈ 6.7` times the mass gives a ring `√6.7 ≈ 2.6` times as wide, and `18.2 × 2.6 ≈ 47`; includes real-world grounding (real clusters produce rings and arcs like these, and astronomers use them routinely to weigh clusters; the cluster Abell 1689 is a well-known example); explains that this is a second, independent line of evidence for dark matter, reached without measuring any star's speed (Experiment 4); and restates the model caveats (round lens and perfect alignment, fixed rounded distances, given reference values).

### Introductory text

To be drafted during implementation, covering: the question (how do you weigh something as large as a galaxy cluster, and what does its light tell us?), what happens, the learner's job (both predictions), what to look for, new terms defined in plain language before use (**gravitational lensing**, **lens** and **source**, **Einstein ring**, **arcsecond** as one 3,600th of a degree, with an everyday size comparison), reuse of "dark matter" and "solar mass" from Experiment 4, a daily-life picture (looking at a distant light through the thick base of a drinking glass, which smears a point of light into a ring when it is lined up just right; it deliberately does not hint that bigger glass-thickness makes a bigger ring), a "Why even ask this" paragraph (we cannot put a cluster on a scale, but its gravity bends light whatever the mass is made of), and the assumptions above. Subject to the owner's line-by-line wording review per `CLAUDE.md` §28.1.

---

## AI Tutor Behavior

Follows the predict → observe → explain pattern of the prior experiments:

- **Before results:** helps the learner form both predictions; does not reveal the answer.
- **After "Run" completes:**
  1. Observation: "Compare the three rings: the one for your chosen mass, the dashed one from visible matter alone, and the observed one. What do you notice?"
  2. Prediction comparison: the learner's two predicted answers beside what the model gave.
  3. Conceptual question: "The ring of the real cluster is much bigger than the one its visible matter would make. What might explain the difference?" — intended to let the learner reach "unseen mass" without the tutor stating it.
  4. Explanation: (1) mass bends light, so a lined-up source appears as a ring (Experiment 8's idea); (2) the ring's width grows with the square root of the mass, with the worked numbers; (3) so measuring the ring weighs the cluster, whatever the mass is made of; (4) for the real cluster the ring is about 2.6 times as wide as visible matter alone allows, which needs about 6.7 times the mass, so most of the mass is unseen; (5) this is a second, independent line of evidence for dark matter (Experiment 4 used stars' speeds, this uses light), and the agreement of two methods is what makes the case strong; (6) lensing says how much mass there is and where, not what it is made of; (7) not covered: arcs and multiple images, weak lensing, microlensing, lumpy clusters such as the Bullet Cluster, and the model's simplifications.

---

## Required Physics Tests

1. `einsteinRingArcseconds` matches the formula computed independently for several masses, to a tight relative tolerance, and matches the table above.
2. The ring grows as the square root of the mass: multiplying the mass by 4 multiplies the radius by 2 (and by 9 multiplies it by 3), exactly.
3. The ring is strictly increasing in mass across the allowed range.
4. `gravitationalLengthKm(1)` is within 0.1% of the standard value of about 1.4766 km per solar mass (derived from the reused constants).
5. At the ring's edge, `bendingAngleArcseconds(M, θ × D_l)` equals `θ × D_s / D_ls` (the lens-equation identity), for several masses.
6. `massInsideRingSolarMasses(einsteinRingArcseconds(M))` returns `M`, and the observed 47-arcsecond ring gives a mass within 5% of 2.0 × 10¹⁴ solar masses.
7. The visible-only ring (15% of the observed total) is smaller than the observed ring, by a factor of the square root of the mass ratio (about 2.6).
8. A mass of 3 × 10¹³ gives a ring within 1% of 18.2 arcseconds, and 2 × 10¹⁴ gives within 1% of 47.0.
9. The module imports its constants from `hubblesLawExperiment`, `bigBangExperiment` and `darkMatterExperiment` rather than redefining them, and does not import from `lightBendingExperiment` (abstract units), `darkEnergyExperiment`, `universeAgeExperiment` or `cosmicMicrowaveBackgroundExperiment` — a regression check (`CLAUDE.md` §8).

---

## Decisions Confirmed (2026-10-07)

All eight items below were confirmed as proposed.

## Decisions Needing Human Review (original proposals)

1. **Title and placement.** Proposed: "Weighing a Galaxy Cluster with Light (Gravitational Lensing)" as Cosmology Experiment 7. **Changed by the owner (2026-10-07) to "Gravitational Lensing".**
2. **Fixed distances.** Proposed: three fixed, rounded distances for one real situation (Abell 1689-like), stated as given. The alternative is to compute them from chosen redshifts using Experiment 5's distance function, which is richer and ties lensing to the expanding universe, but it is a second new idea. I propose the fixed distances.
3. **The Einstein-radius formula and its source.** It is a standard textbook result, and I checked the identity with Experiment 8's bending angle and the real example's numbers (Abell 1689's mass inside about 45 arcseconds is about 1.9 × 10¹⁴ solar masses; my rounded numbers give about 2.0 × 10¹⁴ for 47 arcseconds). I have not checked the formula against a textbook, only against the real cluster's published values. The tests check the algebra, not the source.
4. **The two reference values.** Proposed: an "observed" ring of 47 arcseconds (a real cluster, Abell 1689, for a source at redshift 2; published value 47.0 ± 1.2) and a visible share of 15% (published cluster averages are about 14–17% for stars plus hot gas). Both were checked against web sources on 2026-10-07. A caution: the 15% is a cluster-wide average, applied here to the mass inside the ring, which is approximate; the introduction says so.
5. **Naming a real cluster.** Proposed: name Abell 1689 as the real-world grounding, but keep the numbers rounded and labeled as "a real cluster like". The alternative is a generic "a real cluster" with no name.
6. **Display design.** Proposed: a geometry picture plus a sky picture with three rings, plus a ring-versus-mass graph (the graph makes the square-root rule visible and was missing in earlier experiments' first builds). The alternative is the sky picture alone.
7. **The second prediction (the square-root rule).** Proposed, since it gives the learner something quantitative to predict and be surprised by. The alternative is a second qualitative question, such as how the observed ring compares with the visible-only ring.
8. **Scope.** Proposed: round lens, perfect alignment, a single ring only. Arcs, the Bullet Cluster, weak lensing and microlensing are named only in the tutor's "not covered" point. The Bullet Cluster is the classic stronger dark-matter evidence, and could be its own later experiment.

---

## Relationship to Previous Experiments

- **Gravity and Curved Spacetime Experiment 8 (does gravity bend light?):** this applies its real bending angle, `4GM / (c² × b)`, at cosmic scale.
- **Cosmology Experiment 4 (dark matter):** this is a second, independent line of evidence for the same unseen mass, using light instead of stars' speeds. It reuses that experiment's gravitational constant and conversion.
- **Cosmology Experiment 1 (Hubble's Law) and Experiment 2 (the Big Bang):** reused for the speed of light and the megaparsec unit.
- **Cosmology Experiments 5 and 6:** the fixed distances come from the same flat universe with Experiment 1's Hubble constant.

## Relationship to Later Experiments

Possible further directions (none proposed here; each needs its own Stage 1–2 proposal): the Bullet Cluster as stronger dark-matter evidence (visible matter and the mass found by lensing separated), the CMB's tiny ripples and how structure formed, or whether dark energy changes over time.

---

## Success Criteria

1. The learner makes both predictions before the pictures and the control are shown.
2. Moving the mass visibly changes the ring in the sky picture and the rays in the geometry picture, not just a number.
3. The three rings (chosen, visible-only, observed), the cluster, the source and Earth are visually distinct, labeled directly on the picture, and explained in the caption.
4. The ring-versus-mass graph shows the square-root curve, with the chosen mass and the observed ring marked.
5. The Results panel correctly compares both of the learner's predictions to what the model gives, including the "four times the mass gives twice the width" result with its worked numbers.
6. The experiment states that the observed ring needs about 6.7 times the visible mass, and presents this as independent evidence for dark matter alongside Experiment 4.
7. The model caveats (round lens, perfect alignment, fixed rounded distances, given reference values) are stated in the introduction, Results, and tutor.
8. "Gravitational lensing", "lens", "source", "Einstein ring" and "arcsecond" are defined in plain language at first use (`CLAUDE.md` §15).
9. The experiment says plainly that lensing weighs mass but does not say what dark matter is.
10. No existing experiment's physics is modified or recomputed.

---

## Implementation Notes

Built one step at a time per `CLAUDE.md` §6: physics model and tests (`src/physics/gravitationalLensingExperiment.ts`, `.test.ts`), basic UI, introduction and prediction interaction, results panel, and tutor (`src/components/GravitationalLensingExperiment.tsx`, `GravitationalLensingTutor.tsx`), wired into `src/App.tsx`. Nothing from an earlier experiment was modified (checked from the commit history: only this experiment's own files and `App.tsx` changed).

**Complete-flow test and final review (2026-10-08, §21 Step 10), in a headless browser from a fresh profile.** Checked the introduction, prediction gating, the three pictures (including a mid-animation frame), the results panel with right and wrong predictions, the tutor, saved progress, changing the mass after a run, the Custom slider at its maximum, "Change predictions", and phone width. Every Success Criterion and every Required Physics Test is covered. One gap was found and fixed:

- The unit "Mpc" (megaparsec) was used in the introduction and the Results panel without being defined (`CLAUDE.md` §15). Fixed by defining it in the introduction's distances bullet, in the same words earlier experiments use (about 3.3 million light-years).

Other findings, not changed:

- At a 390-pixel-wide window the whole app's content column is only about 230 pixels wide, so the three pictures shrink and their labels become very small. Experiment 4 (dark matter) measures the same, so this is an app-wide layout matter, not specific to this experiment. Left for the owner to decide.
- The tutor's point 4 reads "2.6 × 2.6 ≈ 6.7". That is true for the unrounded values (2.58²), but the rounded numbers multiply to 6.76.
- "Before results" in the tutor section is met by the prediction questions themselves, as in earlier experiments; the tutor conversation starts after a run.
- The chapter summary in `src/App.tsx` is still a draft, and its "next" line still says this is the last experiment.
- Wording drafted by Claude that the specification does not contain (approved by the owner as written, 2026-10-08, together with the rounding in tutor point 4 and the chapter summary): the square-garden comparison (Results and tutor point 2), the shelf-sag comparison (tutor point 3), and the sentence explaining why more mass makes a larger ring (Results).
- The test file's `node:fs/promises` type error under `tsc -b` is the same as in six earlier experiments' tests.


---

## Audit Update (2026-11-15)

Built to `docs/audit/cosmology/07-draft-wording.md` ("defaults for all questions" of `docs/audit/cosmology/07-gap-report.md`, given before the list was written, with the owner's instruction that the concept is hard and the introduction must be detailed and explanatory in simple terms, use as many sources as needed and give up-to-date information; "approved, go ahead with the draft"; then an owner request for more clarity in step 4 of the introduction and for NASA or Hubble pictures, "looks good"; "update the specification and commit"). Commits: `25d0a5a` (physics), `dabb450` (interface) and `1bf235a` (documents). The approved physics (`einsteinRingArcseconds`, `gravitationalLengthKm`, `bendingAngleArcseconds`, `massInsideRingSolarMasses`, `runGravitationalLensingExperiment` and the existing constants, including `OBSERVED_RING_ARCSECONDS` = 47 and `VISIBLE_MASS_FRACTION` = 0.15) does not change; **this Audit Update supersedes the interface described in "Learner Controls", "Prediction Activity", "Experiment Behavior", "AI Tutor Behavior" and "Implementation Notes" above.**

**What changed.**
- **Layout.** A long introduction, a collapsed "Words and formulas" box and a "Want to know more?" list (12 links before the run, 4 more after it), all above Part 1 with no Part heading; then Part 1 "Predict, then watch" (amber), Part 2 "Now try it yourself" (pink), Part 3 "The results" (teal), Part 4 "The tutor" (blue). Parts 2 to 4 appear after the first Run and stay: changing the mass no longer sets the page back to idle, hides the Results or restarts the tutor. The heading reads "Cosmology 7: Gravitational Lensing".
- **Introduction (long, step by step).** The question; what happens; Step 1 gravity bends light (the 1919 eclipse, Eddington, Dyson and Crommelin, from Sobral and Príncipe, NASA); Step 2 what a lens is (NASA's "Gravity can act like a lens ..."); Step 3 three players (source, lens, us; Abell 1689 with about 1,000 galaxies, 2.2 billion light-years, ESA/Hubble), with NASA's ray diagram; Step 4 why a ring, with a real Einstein ring (the Cosmic Horseshoe, ESA/Hubble) and a paragraph **"When the line-up is not perfect"** (arcs; several separate images, copies of one galaxy; the worked 135 ÷ 42 ≈ 3.2; why this experiment draws only a ring), a schematic drawn for the page, and two more real pictures (cluster 0024+1654 and Abell 1689); the wine-glass picture (moving the head breaks the ring into arcs and spots); Step 5 the arcsecond (1/3600th of a degree, IAU; a 1 cm coin at 2.06 km); Step 6 why ask at all; Step 7 visible and dark matter, a reminder; Step 8 **lensing today (as of November 2026)**: NASA's Hubble page (August 2026), Euclid's complete Einstein ring round NGC 6505 (February 2025; 590 million and 4.42 billion light-years), Euclid's first catalogue of about 500 strong-lens candidates (March 2025; about 100,000 expected), Webb's Cosmic Gems arc (2024) and the COSMOS Webb dark-matter map (February 2026, about 250,000 galaxies); your job; "What to look for" (four items in Look at, What it means and Why it matters, with no result); how the page is laid out; your guesses and the real pictures; the assumptions (the observed ring and the visible share are named but their numbers wait until after the run); some new words. **The introduction never says that more mass gives a larger ring or mentions the square root, and it holds the 47, the 15 percent and the conclusion "most of the mass is unseen" for after the run.**
- **Four real pictures** (copied into `public/images/lensing/`, each with alt text, a caption, the full credit line, a source link and its licence): NASA's "Gravitational Lensing Diagram" (credit NASA, ESA, Ann Feild and Frank Summers, STScI); ESA/Hubble's Cosmic Horseshoe, potw1151a (CC BY 4.0; **cropped** round the ring, said in the credit); ESA/Hubble's cluster 0024+1654, opo9610a (CC BY 4.0); NASA's Hubble picture of Abell 1689 (2003; NASA images are generally not subject to copyright). Not used: Euclid's NGC 6505 image (no credit line or licence found on the page text read), ESA/Hubble's opo1037a (a dark-matter map is painted over it), the Einstein Cross (lower quality; spare).
- **Part 1.** Guess 1 and Guess 2 exactly as before. An always-visible **Start over** replaces "Change predictions". **One Run** of eight seconds, fixed on the real cluster (the observed total mass, 2.0 × 10¹⁴ solar masses). Nothing is drawn before Run.
- **The pictures** (each with its own caption; sections appear as their feature is drawn). Picture 1, the side view (Earth, the cluster, the source, two rays; the bend exaggerated, the real bend about 55 arcseconds). Picture 2, the sky view: the dashed blue ring that the visible matter alone would make (18.2 arcseconds, calculated here) and the dotted green observed ring (47 arcseconds, measured by others, a given value). Picture 3, the graph of ring radius against mass (the purple curve, the blue dot, the green line). **When the run ends:** a dotted violet **imagined** ring and point for four times the visible mass (36.4 arcseconds, calculated here, for the question) and the **white guess marks**, each in a YOUR GUESS box: guess 1 an arrow starting on the blue ring pointing outward ("larger") or inward ("smaller"), or a small ring on it ("the same size"), a marker only with a fixed arrow length; guess 2 a white ring at 1, 2 or 4 times the blue ring's width on the sky view and a white point at four times the visible mass on the graph. "Where the real picture comes from" separates what is measured by others, calculated here and imagined for the question.
- **Part 2.** The mass control (visible matter only, the observed total, custom 1 × 10¹³ to 4 × 10¹⁴) with its own Run for the gold ring; a note that the guesses do not change the drawings or tables but the mass does ("trial values"); the readout; the three pictures again with a gold ring and a gold dot and a short caption.
- **Part 3.** The learner's guesses beside the results (guess only, tags on the rows). **Table 1, a check-up** of four rows: the visible-only ring against the observed ring (18.2 against 47, less, by 28.8; about 50 in Broadhurst and others 2005); the mass inside the observed ring (2.0 × 10¹⁴, calculated here only); the page's 15 percent visible share against a share worked out from two papers (about 14.6, more, by about 0.4 points); the ring for four times the visible mass (36.4 against 18.2, exactly double, calculated here only). **Table 2**, the rings, with "Published value" and "How yours compares" and a gold row that follows the mass, and a "What your numbers show" paragraph in trial values. A "What this table tells us" note under each table. The Results no longer says "so your prediction was right / off", "That is exactly twice as wide", "A simple calculation" or "A second line of evidence for dark matter" (those answer guess 2 and the tutor's question and moved to the tutor).
- **Part 4.** Three questions (the compare prompt names the white arrow or ring and the white ring and point), then an eight-point explanation (the earlier approved wording, kept, with the worked 6.7 times the visible mass and the "second, independent line of evidence") that marks each guess from the module. The tutor is the only place that says "That is what you guessed" or "That is not what you guessed".
- **Words box and links.** A box of entries, with the ring formula and its worked example held until after the first Run (they show the square root, which gives guess 2 away). Links after the run: the Bullet Cluster (Chandra 2006; Clowe and others 2006), Gonzalez and others 2013 and Planck 2018, because they say that most of a cluster's mass is dark.

**Physics module (new, with tests; `gravitationalLensingExperiment.ts`).** Exported: `visibleOnlyMassSolarMasses`, `visibleOnlyRingArcseconds`, `actualRingSize`, `fourTimesRingMultiple`, `actualFourTimes`, `ringSizeGuessMatches`, `fourTimesGuessMatches`, `ringSizeGuessMarker`, `fourTimesGuessMark`, `imaginedFourTimes`, `markRingSizeGuess`, `markFourTimesGuess`, `readingAgainst`, `percentDifference`, `workedOutVisibleShare`, `checkUp`, `yourComparison`, `coinDistanceKm`, `ringComparisonExample`, `ringFormulaExample`, `observedBendArcseconds`; constants `PUBLISHED_BROADHURST`, `PUBLISHED_PLANCK_BARYONS`, `PUBLISHED_GONZALEZ_BELOW_UNIVERSAL_PERCENT`, `PUBLISHED_NASA_HUBBLE_RANGES`, `FOUR_TIMES_MASS_FACTOR`, `GUESS_RING_MULTIPLES`, `GUESS_ARROW_LENGTH_ARCSECONDS`. The test file has 34 cases (22 new); the module was broken on purpose 9 ways and every break was caught (one failed on an undefined name rather than on a test). The interface has 31 render tests in the new `GravitationalLensingExperiment.test.tsx`; it was broken on purpose 12 ways and every break was caught after one test gap was closed (the arrowhead's direction). The whole suite (3,377 tests), `tsc --noEmit -p tsconfig.app.json` and `npm run build` pass.

**Deviations from the approved draft** (found by tests and the browser check): guess 1's "the same size" mark is a small white ring on the blue ring, not a full ring (a full ring would lie exactly on top of guess 2's "about the same" ring); the Planck figures and the clusters' history in Cosmology 6 were not touched; the guess boxes and ring labels in Picture 2 and the graph were moved and widened after the browser check (the guess 2 text was cut off, the guess 1 connector touched its text, the graph's box hid its own ring, the imagined label ran off the picture); the graph gained a band above the plot for its box; the Results' "published estimates differ ... because they depend on how far away the background galaxy is" was dropped (no page read says it).

**Sources (read 2026-11-15 through helper agents whose fetch tool returns short quotes and summaries, so each quotation and figure should be checked against the live page).**
| Item | Source | Status |
|---|---|---|
| Lensing definition; "magnifying and distorting"; the 1919 eclipse (Sobral, Príncipe); mapping distortions | NASA Hubble, "Gravitational lenses" (6 Aug 2026) | Read |
| Lensing "as if by a lens" | ESA/Hubble wordbank | Read |
| Abell 1689: 2.2 billion light-years; 135 images of 42 galaxies; about 1,000 galaxies | ESA/Hubble opo1037a (2010) | Read |
| Abell 1689 as a lens "2-million-light-year-wide"; 10 times more arcs | NASA, "Biggest zoom lens in space" | Read |
| 106 images of 30 galaxies; z = 0.18 | Broadhurst and others 2005, abstract | Read raw 2026-11-30 |
| Einstein radius "approximately 50″" and "θe = 40−55″" (radial critical curve about 17″) | Broadhurst and others 2005, **body text** (ar5iv copy), **not** the abstract | Read raw 2026-11-30; the link text said "abstract" and is corrected |
| One arcsecond is 1/3600th of a degree | IAU OAE glossary | Read |
| NGC 6505 ring: 590 million and 4.42 billion light-years | ESA, 10 Feb 2025 | Read |
| About 500 candidates; about 100,000 expected | ESA, 19 Mar 2025 | Read |
| Cosmic Gems arc; parsec scales; 460 million years | ESA/Webb weic2418 | Read |
| 250,000 galaxies; weak-lensing map | COSMOS collaboration, 10 Feb 2026 | Read |
| Bullet Cluster: nearly all matter is dark | Chandra 2006; Clowe and others 2006 | Read |
| Cluster baryon fractions about 7 percent below the universal value | Gonzalez and others 2013, abstract | Read |
| Ω_b h² 0.0224, H0 67.4, Ω_m 0.315 | Planck 2018 VI, abstract | Read |
| Space telescopes 70 to 76, CMB 67 to 68 | NASA, Hubble constant and tension | Read for Cosmology 6 |
| Image licences | esahubble.org/copyright (CC BY 4.0); NASA images and media page | Read |
| 47.0 ± 1.2″ for a source at redshift 2 (143 kpc); virial mass 2.0 × 10¹⁵ within 3.0 Mpc; 135 images of 42 galaxies | Coe and others 2010, abstract; Umetsu and others 2015, text (47.0″ ± 1.2″, gas fraction 0.100 within 0.9 Mpc) | **Closed 2026-11-30** (read raw); the page's 47 is kept as given and is now sourced |
| M(45″) = 1.91 ± 0.27 × 10¹⁴ h70 M☉ | Limousin and others 2007, body text (the abstract page gives no mass) | Read raw (ar5iv) 2026-11-30; the source redshift behind the 45″ was not found |
| Gas fraction of Abell 1689: 0.072 ± 0.008 | Andersson and Madejski 2004, abstract | Read raw 2026-11-30 |
| "about 15 percent visible" | none for this cluster as one figure | **Still a gap**: the 15 percent is worked out here from Planck and Gonzalez and others (about 15.7 and 14.6), and set beside the two gas fractions in the tutor
| First lens (1979); Einstein 1936; Zwicky | Albert Einstein Institute, "A brief history of gravitational lensing" (a research-institute page, not NASA or ESA) | **Closed 2026-11-30** (read raw); no NASA or ESA page found
| Lensing "does not say what dark matter is" | none | **Gap** |
| The wine glass, the square garden, the shelf sag | none | **Own everyday comparisons, not sourced** |

**Open.**
- Quotations and figures come from helper summaries and need checking against the live pages.
- The observed ring (47 arcseconds) and the specification's earlier "published 47.0 ± 1.2" and "1.9 × 10¹⁴" are not found in what was read; Broadhurst and others give "approximately 50". Whether to change the constant is the owner's decision.
- The NASA image licences were read on NASA's general images-and-media page, not on a page for each image; NASA's "five images" claim is not attached to any of the four pictures.
- The sidebar title and the chapter summary in `src/App.tsx` were not changed or re-read against the new page.
- **Not checked:** narrow width (the window would not shrink below 1,294 px); dark mode; other browsers; keyboard use; a real learner; of the nine guess combinations only Smaller with Four times as wide was viewed by eye (the others were checked by render tests only); the new pictures at narrow width.

### Added detail (2026-11-30)

The same pass as Cosmology 1 to 6, to the Gravity and Curved Spacetime 7 standard. The owner answered "all defaults" to the seven decisions of `docs/audit/cosmology/07-enrichment-gap-report.md`, approved the wording of `07-enrichment-draft-wording.md` ("approved") and approved the finished page ("approve"). The owner also reported twice that images did not render; in the owner's browser they showed after a refresh (a stale dev server is the likely cause: Vite lists the files in `public/` at startup).

1. **Pictures.** ESA's close-up of the Einstein ring round NGC 6505 (credit "ESA/Euclid/Euclid Consortium/NASA, image processing by J.-C. Cuillandre, G. Anselmi, T. Li"; CC BY-SA 3.0 IGO, from ESA's page; ESA's JPEG, 800 pixels, resized only; the licence linked) after the Step 8 list, with two "What to look for" items (the ring's roundness; the brighter patches, marked as our reading) and "Where the real picture comes from"; it shows nothing about mass (§12). The Chandra Bullet Cluster composite (credit "X-ray: NASA/CXC/CfA/M.Markevitch et al.; Optical: NASA/STScI; Magellan/U.Arizona/D.Clowe et al.; Lensing Map: NASA/STScI; ESO WFI; Magellan/U.Arizona/D.Clowe et al."; Chandra's image-use page: "no claim to copyright is being asserted" and a request for acknowledgement; 1,000 pixels wide, resized only) inside tutor point 10 only, because the blue-against-pink offset is the evidence for dark matter. Webb's COSMOS-Web map was not used as a picture (no stated licence). Both new pictures were viewed before the captions were written.
2. **Credit lines of the two NASA pictures** (the diagram and Abell 1689) now say that NASA's page gives no usage statement, that NASA's general images page says its images are generally not subject to copyright, and that ESA is co-credited. The page had stated the general line as if it were the pictures' own terms.
3. **Tutor.** Old point 8 is now point 13. New: 8 (the ring weighs only the middle: 2.0 × 10¹⁴ inside the ring, a radius of about 143 kpc, against about 2.0 × 10¹⁵ inside the virial radius of 3.0 Mpc in Coe and others' fit, about ten times as much; ESA/Hubble's strong and weak lensing sentence), 9 (how sure the numbers are: 47.0 ± 1.2″ for a source at redshift 2 in Coe and Umetsu, Broadhurst's approximately 50 (40 to 55); Limousin's 1.91 ± 0.27 × 10¹⁴ inside 45″ against this page's 2.0 × 10¹⁴ inside 47″, about 2.08 × 10¹⁴ by the radius-squared scaling; the visible share against the gas alone, 7.2 ± 0.8 and about 10 percent; visible shares of 15, 10 and 7.2 percent give visible-only rings of 18.2, 14.9 and 12.6″, so the real ring is 2.6, 3.2 and 3.7 times as wide and the cluster needs 6.7, 10 and 13.9 times the visible mass: the conclusion does not depend on the share), 10 (the Bullet Cluster, with Clowe and others' abstract and the picture), 11 (how lensing was found), 12 (Cosmology 4 and 9, Cosmic Horizons 3, 6 and 7). The three questions are unchanged and the 47″, 15 percent and 2.0 × 10¹⁴ constants do not change.
4. **Links.** The Broadhurst link moved to after the first Run; its text now says the 50″ is in the paper's text, not its abstract. Before the run: ESA's close-up page was added (12 links in all). After the first Run: Coe, Umetsu, Limousin, Andersson and Madejski, ESA/Hubble's strong and weak lensing page and the Albert Einstein Institute's history were added (11 links in all; the draft had said seven after the run, counting Broadhurst). The Clowe link text now quotes its title as a title; the Gonzalez text says the 7 percent applies to clusters above 2 × 10¹⁴. The links note no longer mentions the 15 percent (it is held until after the run).
5. **Words and small fixes.** Entries for virial radius and gas mass fraction, updated strong and weak lensing entries, and after the first Run a formula for the visible-only ring at another share. The introduction's "weak lensing ... not covered" now says the tutor says a little about it at the end.
6. **Physics module.** `PUBLISHED_COE_2010`, `PUBLISHED_UMETSU_2015`, `PUBLISHED_LIMOUSIN_2007`, `PUBLISHED_ANDERSSON_MADEJSKI_2004`, `PUBLISHED_BROADHURST_TEXT`, `VISIBLE_SHARE_EXAMPLES`, `visibleOnlyRingForShare`, `ringRatioForShare`, `massRatioForShare`, `visibleShareRows`, `massAtRadiusScaled`, `limousinComparison` and `ringMassShareOfVirialMass`, with 7 tests (41 in the file; the module was broken seven ways on purpose and each break was caught). No existing function or constant changed. 8 new render tests (39 in the file; nine interface breaks were tried and each was caught after three that had tested nothing were redone). Type check, 4,990 tests and the build pass. Two defects were caught by tests and fixed: `&sup4;` is not a valid HTML entity (written as "10¹⁴" it rendered as "10¹&sup4;"), and the links note had mentioned the 15 percent.
7. **Source status (30 November 2026).** All 16 earlier links were re-read by helper agents; the facts that change wording were checked a second time against raw page text (the Coe, Andersson and Madejski, Clowe and Gonzalez abstracts; the Broadhurst, Limousin and Umetsu texts through ar5iv; the Einstein-Online history; ESA/Hubble heic1416c; the Chandra release and image-use pages; ESA's close-up page).
8. **Open.** **The Results tables still set the page's 47″ beside Broadhurst's "about 50" as the published value**, though 47.0 ± 1.2″ is now published (Coe, Umetsu); the approved draft did not cover the Results tables and the owner did not ask for a change, so the check-up row, the rings table and their notes are as before. Limousin's source redshift behind the 45″ was not found. No plain page says that lensing measures mass but not what it is made of. The visible share of Abell 1689 is not published as one figure (stars were not read as a number). ESA's terms page and the March 2025 Euclid figures were read through the fetch tool only. The NASA pages for the diagram and Abell 1689 give no usage statement. ESA/Hubble's Abell 1689 page, linked before the run, is titled "map dark matter in Abell 1689". The "brighter patches" in the Euclid caption are our reading. The chapter summary in `src/App.tsx` matches the page's numbers (2.6 and 6.7 times) and was not changed. Not checked: guess pairs other than Larger with Twice as wide, Part 2, narrow widths, dark mode, other browsers, keyboard use, a real learner. No field guide (the owner's default).

### Audit Update: opening hook and field guide (2026-12-15)

Built as the **thirteenth experiment of Step 10 of the clean-up plan** and the seventh of the Cosmology group, on the owner's standing instruction of 2026-12-15 (approve all defaults; lively introduction; a well built, interesting field guide; images welcome in the field guide; wait for approval before updating specifications and committing; one experiment at a time). The owner reviewed the finished page and approved it ("approve"). Draft and source table: `docs/audit/cosmology/07-fieldguide-draft-wording.md`. Committed `9144b81` (code and images). Parts 1 to 3, the Words and formulas box, the link lists, tutor points 1 to 13, the Euclid ring, Abell 1689, diagram and Bullet Cluster pictures and every earlier number do not change. This supersedes "No field guide (the owner's default)" in the 2026-11-30 pass.

**1. The opening hook.** A callout above "The question" (amber bar, larger text), headed "The farthest single star ever seen, and the cluster in the way": in March 2022 NASA announced the farthest individual star ever seen, Earendel ("morning star" in Old English); its light "has taken 12.9 billion years to reach Earth", from when the universe was "only 7 percent of its current age"; a galaxy cluster sat in the way and "Its brightness is magnified a thousandfold or more."; lead author Brian Welch: "We almost didn't believe it at first."; Webb later found the magnification "at least 4,000"; and an invitation to guess first and watch the light of a distant galaxy go by a cluster. It says nothing about how the ring's size depends on the cluster's mass (§12); a render test checks it, as whole words, for "larger", "smaller", "the same", "twice", "four times", "square root", "mass", "ring", "wider" and "bigger".

**2. The field guide.** "The Gravitational Lensing field guide" (`GravitationalLensingFieldGuide.tsx`) at the end of the tutor's explanation (after point 13; not shown earlier). Its theme is the lens as a natural telescope; it does not repeat point 11 (Einstein 1936, Zwicky, the 1979 lens) or point 10 (the Bullet Cluster). Seven sections: (1) myth, fact or mystery (a lens always makes a neat ring, myth; only galaxies, myth; a faithful photograph, no; strong lenses are common, "rare, for now"; lensing tells what dark matter is, "where, not what"; a lensed supernova is seen once, "not always"); (2) **our own chart of three lensed discoveries** (the galaxy behind Euclid's Einstein ring at 4.42, supernova Refsdal at 9.3 and Earendel at 12.9 billion light-years, with amber marks for the lenses at 0.59 and about 5), a full caption, a worked moment (13.8 − 12.9 = 0.9 billion years, 6.5 percent of the universe's age, against NASA's "only 7 percent"), three look-at items and **a light-travel-time slider** (0 to 13.8 billion years); (3) **the farthest single star**, with the Earendel picture; (4) **a supernova that came back on schedule**, with the Refsdal picture (395 days between the first sighting and the predicted reappearance); (5) a timeline (11 November 2014 to 30 September 2025); (6) how sure; (7) where the sources differ. Five new links: NASA's Hubble and Webb Earendel releases, NASA's short Refsdal page, and the two picture pages.

**3. Images (the owner's request of 2026-12-15).** Two NASA pictures, downloaded with plain requests from `assets.science.nasa.gov`, opened and looked at: `public/images/lensing/earendel-sunrise-arc-hubble-stsci-01fws4xz7qt98wrwsztg9e86zx.jpg` (NASA's 1,604 by 2,000 annotated PNG converted to JPEG, 1,122 by 1,400; credit "NASA, ESA, Brian Welch (JHU), Dan Coe (STScI); Image Processing: NASA, ESA, Alyssa Pagan (STScI)") and `supernova-refsdal-four-images-hubble-stsci-01evvcf8w50fvwvx0vgdwxv6ed.jpg` (NASA's 2,400 by 3,000 picture resized to 1,120 by 1,400; credit "NASA, ESA, S. Rodney (JHU) and the Frontier SN team, T. Treu (UCLA), P. Kelly (UC Berkeley), and the GLASS team, J. Lotz (STScI) and the Frontier Fields team, M. Postman (STScI) and the CLASH team, Z. Levay (STScI)"). Not used: NASA's grey, unmarked 11 December 2015 detection frame (a learner could not see the supernova in it). NASA's media guidelines (updated 27 October 2026) say NASA images "generally are not subject to copyright in the United States", may be used for educational purposes and that NASA should be acknowledged; both picture pages print no reuse statement of their own. The owner should restart the dev server and hard-reload to see new images.

**4. One older test adjusted.** Because the guide sits inside the explanation, the test that counted a single "Where the real picture comes from." in the explanation (the Bullet Cluster's) now counts the part before the guide.

**Findings.** (a) NASA's Hubble release says Earendel's light "has taken 12.9 billion years"; its annotated-image caption says "nearly 13 billion light-years". (b) The Hubble and Webb releases give magnifications of "a thousandfold or more" (2022) and "at least 4,000" (2023): a later, larger lower limit, not a contradiction. (c) NASA's Refsdal pages write both "MACS J1149.5+2223" and "MACS J1149.6+2223". (d) No page read gives a distance for the Earendel lens cluster WHL0137-08.

**Physics module (CLAUDE.md §9, §10).** `LENSED_RECORDS`, `RECORD_AXIS_BILLION_LIGHT_YEARS`, `recordFraction`, `ageWhenLightLeftBillionYears`, `ageShareWhenLightLeft`, `EARENDEL`, `refsdalDaysBetweenSightings`, `STRONG_LENS_COUNTS`, `strongLensGrowthFactor`, `WEBB_COWLS` and `cowlsOneIn` in `src/physics/gravitationalLensingExperiment.ts` (8 new tests, 49 in the file); 7 new render tests (39 in the file at the time of the pass's start, now 46). No new physics: a subtraction, a division and a date difference; the age of the universe is the project's 13.8 billion years (imported from `bigBangExperiment.ts`). Full suite 6,902 tests, `tsc` and `npm run build` pass.

**Gaps recorded (§29 rule 3(c)), searched 2026-12-15:** NASA's longer Refsdal release, "Hubble Captures First-Ever Predicted Exploding Star", **was not read: the permission system declined the helper's fetch of it**, so the number of models, the predicted time window and Kelly's lead role are not used (a search snippet said "seven models"; that is not used); the Refsdal discovery paper; the Webb Earendel page's credits block; a distance for WHL0137-08; ESA/Hubble pages (blocked).

**Not checked:** narrow widths, dark mode, other browsers, keyboard use; sections 1 and 5 to 7 were read as text, not viewed by eye; NASA's Webb Earendel release was read in its first 39,355 of 48,745 characters; all pages were read by helpers as raw text. Checked in Chrome on the dev server (about 1,295 px): the hook, a run to the tutor's explanation, both images (loaded at full size), the chart (a clipped subtitle and footnote fixed) and the slider.
