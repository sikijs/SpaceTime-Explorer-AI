# Black Holes and Strong Gravity — Experiment 1: How Small Must Something Be to Become a Black Hole?

**Status: APPROVED by the owner on 2026-10-10 (the group "Black Holes and Strong Gravity" was chosen by the owner from three options on 2026-10-09; this experiment was proposed by Claude per `CLAUDE.md` §23 Stages 1–2 on 2026-10-09 and drafted as a specification per Stage 3 on 2026-10-09). Nothing is built yet. On review, two fixes were applied (the ruler's landmarks, and the first prediction's choices; see "Implementation Notes"), and all eleven "Decisions Needing Human Review" items were accepted as Claude's recommended defaults, with decision 8 as amended.**

This is the first experiment of a new group, "Black Holes and Strong Gravity" (numbering restarts within each group, as in the other groups). The group is planned as five experiments; only this one is proposed here, and the others are not approved:

1. **How small must something be to become a black hole?** (this specification)
2. Time near a black hole (the exact version of Gravity Experiments 2 and 9)
3. Orbits around a black hole
4. How a black hole bends light
5. Falling in (tidal forces at the horizon)

---

## Overview

Gravity and Curved Spacetime Experiment 7 asked what happens when a mass is so concentrated that the escape speed at some distance reaches the speed of light. It used ordinary gravity, made-up units, and an abstract mass, and it said plainly that the exact picture needs general relativity. This experiment starts the group that gives that exact picture. It uses **real objects and real numbers** and asks a first, simple question: **how small would a real object have to be squeezed to become a black hole?**

The new idea is one thing: **every mass has a critical radius, the horizon radius, `r_s = 2GM/c²`. Squeeze the mass inside a ball smaller than that, and it is a black hole. The horizon radius is directly proportional to the mass (about 2.95 kilometers for each solar mass), so it is tiny for ordinary objects and large only for enormous masses.** The learner picks a real object (Earth, the Sun, a neutron star, or one of three black holes), squeezes it, and sees how the object's size compares with its own horizon radius.

The experiment's headline result is the **squeeze needed**: how many times smaller than its real size an object would have to be. It is exact in this model and needs no measured data beyond the masses and radii of the objects themselves: about 720 million times for Earth (to a ball under 9 millimeters), about 236,000 times for the Sun (to about 3 kilometers), and only about 2.9 times for a neutron star.

The experiment is a **thought experiment**. It does not model how an object could be squeezed, what would stop it, or what happens inside the horizon; those are stated, not modeled.

It reuses ordinary-gravity constants from earlier experiments and **does not reuse Gravity Experiment 7's abstracted units**. It also notes, after the learner has observed the result, that this radius is the same one Experiment 7 found from "escape speed equals the speed of light", and what the exact theory adds.

---

## Learning Objective

After this experiment, the learner should understand:

1. Any mass becomes a black hole if its whole mass is squeezed inside a small enough sphere. The critical radius is the **horizon radius**, `r_s = 2GM/c²`.
2. The horizon radius is proportional to the mass. Twice the mass means twice the radius, and a black hole with 1,000 times the mass has a horizon only 1,000 times as wide. It is not a million times, and it is not 10 times.
3. How far real objects are from the threshold. The Sun would have to be squeezed to a radius of about 3 kilometers, Earth to about 9 millimeters, and a neutron star is only about 3 times too big. This is why, in the earlier chapters, gravity's strange effects were so small for everyday objects.
4. The three black holes in the list (a stellar one, the one at the center of our galaxy, and the one imaged in the galaxy M87) have horizons of very different sizes: about 30 kilometers, about a fifth of Mercury's distance from the Sun, and about four times Neptune's distance from the Sun.
5. Gravity Experiment 7 found this same radius by asking when the escape speed from a surface reaches the speed of light. The exact theory (general relativity) gives the same number, and it adds what the horizon really is: a one-way boundary, not a physical wall or surface.
6. What the experiment does not say: how an object could be squeezed, what happens inside the horizon, and what real black holes are like if they spin.

---

## Physical Situation

A single object of known mass whose entire mass is imagined squeezed, without losing any, into a sphere of a chosen radius. The quantity followed is the ratio of the chosen radius to the object's horizon radius, `radius ÷ r_s`:

- if the ratio is **greater than 1**, the object is not a black hole;
- if it is **1 or less**, the mass is inside its own horizon, and it is a black hole.

### The formula (given, not derived)

`r_s = 2GM / c²`

where `G` is the gravitational constant, `M` the mass, and `c` the speed of light. In the units already used in this project, with the mass in solar masses, this is `r_s = 2 × G × M / c²` converted to kilometers. This equals about **2.953 kilometers for every solar mass.** The formula is exact in general relativity for a non-rotating, uncharged object (see below). It is stated and used here, not derived: deriving it needs Einstein's equations, which are outside this project (as with the formulas given in the Cosmology chapter).

### The objects

All values are rounded, real, and given, not computed from anything else here.

| Object | Mass (solar masses) | Real radius | Horizon radius | Squeeze needed |
|---|---|---|---|---|
| Earth | 3.0 × 10⁻⁶ | 6,371 km | about 8.9 mm | about 720 million times |
| The Sun | 1 | 695,700 km | about 2.95 km | about 236,000 times |
| A neutron star | 1.4 | about 12 km | about 4.1 km | about 2.9 times |
| A stellar black hole | 10 | none (already a black hole) | about 29.5 km | not applicable |
| Sagittarius A* (the black hole at the center of our galaxy) | about 4.3 million | none | about 12.7 million km, about 0.085 AU | not applicable |
| M87* (the black hole imaged in the galaxy M87) | about 6.5 billion | none | about 19 billion km, about 128 AU | not applicable |

A note on the values (checked 2026-10-09 against search results, not against the papers): M87*'s mass is about 6.5 billion Suns with an uncertainty of about 0.7 billion (Event Horizon Telescope); Sagittarius A*'s mass is about 4.3 million Suns (GRAVITY instrument); the Sun's horizon radius is about 2.95 km; a neutron star of about 1.4 Suns has a radius of about 12 to 13 km. The "stellar black hole" mass of 10 Suns is an illustrative round value, not a particular object. The Earth, Sun and neutron-star radii are the objects' own sizes, used only as the starting point of the squeeze.

For the three black holes, there is no "real radius" to squeeze from, since the mass is already inside its horizon. So that every object works with the same controls, the squeeze for these three starts from a **hypothetical ball 100 times as wide as the horizon radius**, clearly labeled "hypothetical" on the screen (see Decision 3). The "squeeze needed" is shown as "not applicable" for them.

### Simplifying assumptions (must be stated to the learner, in plain language)

- **A thought experiment.** The experiment does not model how a real object could be squeezed, what force would do it, or what stops it. Real stars of enough mass do collapse on their own, but that process is not modeled.
- **What happens inside is not modeled.** The horizon is where the experiment's story stops.
- **A non-rotating, uncharged black hole only.** Real black holes usually spin, and a spinning one has a different, more complicated horizon. The formula here is for the simplest case.
- **The mass is treated as all inside the sphere, at rest.** Nothing is lost, and the sphere does not spin.
- **The radii of real objects are rounded values** and are only the starting points of the squeeze. A neutron star's radius depends on a physical model of its matter that is not settled; the value used is a round figure inside the range found by observations.
- **The "radius" is the circumference divided by 2π,** as it is measured around the object. For this experiment it is just "the radius", and the difference between that and a radius measured inward is not discussed (the exact theory distinguishes them; Experiment 2 of this group may return to it).
- **The three black holes are named for their real masses only.** The experiment does not describe their surroundings, the glowing gas, or the images made of them.

### Not introduced

Time near a horizon, orbits, light bending, tidal forces and falling in (these are Experiments 2 to 5 of this group); the Schwarzschild metric as a named object; spinning (Kerr) and charged black holes; what is inside; Hawking radiation; mean density; and the detailed physics of how black holes form (a plain-language account of what a black hole is and how stellar ones form is given in the introduction only, at the owner's request on 2026-10-10; see "Implementation Notes"). All explicitly out of scope, consistent with a single new idea (`CLAUDE.md` §16). The tutor may name a few of these in one sentence each as things the model cannot say anything about.

---

## Physics Model

One new, self-contained module. It deliberately **reuses** earlier experiments' code unchanged (imported, not redefined):

- `GRAVITATIONAL_CONSTANT_KPC_KMS2_PER_SOLAR_MASS` and `KM_PER_KPC` from Cosmology Experiment 4 (`darkMatterExperiment.ts`), which together give `G` in the units of solar masses, kilometers per second and kiloparsecs, and the conversion to kilometers,
- `REAL_SPEED_OF_LIGHT_KM_PER_S` from Cosmology Experiment 1 (`hubblesLawExperiment.ts`).

It does **not** import Gravity Experiment 7's constants (`SPEED_OF_LIGHT` in made-up units) and does not use `blackHoleExperiment.ts`. This is checked by a regression test (see "Required Physics Tests").

The one new calculation is `r_s = 2 × G × M / c²`, converted to kilometers (checked: 1 solar mass gives about 2.953 km).

```typescript
// src/physics/blackHoleSizeExperiment.ts

export const HYPOTHETICAL_START_IN_HORIZON_RADII = 100   // for the three objects that are already black holes
export const MIN_RADIUS_IN_HORIZON_RADII = 0.1           // the end of the squeeze slider

export interface ObjectPreset {
  id: 'earth' | 'sun' | 'neutron-star' | 'stellar-black-hole' | 'sgr-a-star' | 'm87-star'
  label: string
  massSolarMasses: number
  realRadiusKm: number | null       // null for the three black holes
}

export const OBJECT_PRESETS: ObjectPreset[]

// The horizon radius, 2GM/c², in kilometers.
export function horizonRadiusKm(massSolarMasses: number): number

// radius / horizon radius.
export function radiusInHorizonRadii(radiusKm: number, massSolarMasses: number): number

// True if the radius is at or below the horizon radius.
export function isBlackHole(radiusKm: number, massSolarMasses: number): boolean

// The speed that ordinary gravity (Experiment 6's escape-speed idea) would need to escape from a ball of this
// radius, as a fraction of the speed of light: sqrt(r_s / radius). Reaches exactly 1 at the horizon radius.
export function ordinaryGravityEscapeSpeedFractionOfLight(radiusKm: number, massSolarMasses: number): number

export interface BlackHoleSizeResult {
  preset: ObjectPreset
  horizonRadiusKm: number
  startRadiusKm: number               // the real radius, or 100 horizon radii if there is none
  startIsHypothetical: boolean
  squeezeNeeded: number | null        // real radius / horizon radius; null if the object has no real radius
  chosenRadiusKm: number
  chosenInHorizonRadii: number
  becomesBlackHole: boolean
  escapeSpeedFractionOfLight: number  // by the ordinary-gravity formula above, at the chosen radius
  curve: Array<{ progress: number; radiusKm: number }>   // log interpolation from the start to the chosen radius
}

export function runBlackHoleSizeExperiment(presetId: ObjectPreset['id'], chosenRadiusKm: number): BlackHoleSizeResult
```

Structured independently of the UI, per `CLAUDE.md` §9: pure functions, testable with no browser. The ordinary-gravity escape speed is the same Newtonian idea as Gravity Experiment 6 and 7, written in real units; it is used only to connect to Experiment 7, and the specification states it is the ordinary-gravity version.

---

## Learner Controls

- **The object:** Earth, the Sun, a neutron star, a stellar black hole, Sagittarius A*, M87*.
- **The squeeze radius:** a logarithmic slider from the starting radius down to 0.1 of the horizon radius, with four presets: "Real size" (or "Hypothetical start" for the black holes), "10 times the horizon radius", "Exactly the horizon radius", and "Half the horizon radius". Presets are the quickest way to see the contrast on either side of the threshold.
- **Run**, which plays the squeeze from the start radius to the chosen radius over a fixed duration, independent of the physics result (`CLAUDE.md` §11).

---

## Prediction Activity

Before the controls and results are shown, the learner answers two questions in sequence (not scored):

1. "To turn the Sun into a black hole, you would have to squeeze all of its mass into a ball of what radius?" (about 6,000 kilometers, the size of Earth / about 30 kilometers / about 3 kilometers, a few city blocks). The model's answer is the third (2.95 kilometers).
2. "A black hole has 1,000 times the mass of another. How much wider is its horizon?" (about 10 times / about 1,000 times / about a million times). The model's answer is the second (exactly 1,000 times).

The controls are disabled until both predictions are entered. The first Run locks them in; "Change predictions" reopens them without resetting the choices. The ruler picture and the caption appear only after predictions are locked in (`CLAUDE.md` §12).

---

## Experiment Behavior

### Display

- **A labeled radius ruler, the main picture.** A horizontal logarithmic axis of radius, in kilometers. Along it:
  - a **marker for the object's radius** (gold), which moves toward the left as the object is squeezed;
  - a **line at the horizon radius** (a distinct color), labeled with its value;
  - the region to the left of the line shaded and labeled "inside the horizon: a black hole" (a second visual contrast, `CLAUDE.md` §14);
  - **fixed landmarks** for scale, clearly labeled and drawn from fixed illustrative values: a coin (about 1 centimeter), a person's height (about 2 meters), the radius of a small city (about 10 kilometers), Earth (6,371 kilometers), the Sun (695,700 kilometers), Mercury's orbit (about 58 million kilometers, about 0.39 AU), the distance from Earth to the Sun (about 150 million kilometers, one "astronomical unit", AU), and Neptune's orbit (about 4.5 billion kilometers, about 30 AU). **Only the landmarks that fall inside the current axis range are drawn**, so each object's ruler shows the landmarks that make its own scale understandable (for example, Mercury's and Neptune's orbits for Sagittarius A* and M87*, and the coin for Earth). The landmark labels are fixed and do not move; their only purpose is to make the scale understandable (they are not results).
  The axis spans the object's start radius down to 0.1 of its horizon radius, so the range changes with the object, and each decade tick is labeled in plain units.
- **A second, small "to scale" picture is not drawn** (the sizes differ by up to eight orders of magnitude, so a true-scale picture would show nothing). The caption says so.
- **When the chosen radius is at or inside the horizon,** the marker turns to a distinct color and a clear label says "a black hole".
- **Live readout:** the object, its mass, the current radius, the horizon radius, the radius in horizon radii ("how many horizons wide"), and whether it is a black hole.
- A **"How to read this diagram"** caption (`CLAUDE.md` §14), shown after predictions are locked in, in the same step-by-step style as the Cosmology experiments.

### Results

States the object, the horizon radius, the squeeze needed (or "not applicable"), and, for the chosen radius, how many horizon radii wide it is and whether it is a black hole; compares both predictions with what the model gave; includes simple math per `CLAUDE.md` §15, for example for the Sun, `r_s = 2GM/c²` worked as "about 2.95 km for each solar mass, so 1 solar mass gives about 3 km, and 10 solar masses gives about 30 km", and for the proportionality, "1,000 solar masses gives 1,000 × 2.95 ≈ 2,950 km"; shows the ordinary-gravity escape speed at the chosen radius as a fraction of the speed of light, reaching 1 at the horizon (the connection to Experiment 7); includes a daily-life comparison; and states the model's limits in a prominent bordered box (`CLAUDE.md` §28.1 pattern).

The daily-life comparison (to be confirmed, kept out of the introduction so it does not reveal the answers): a person's weight depends on both the planet's mass and how close they are to its center, so standing on a much smaller Earth would make you much heavier; squeezing a mass smaller makes the pull at its surface stronger. It is an analogy for why squeezing matters, not the same calculation.

### Introductory text

To be drafted during implementation, covering the question (how small would something have to be to become a black hole?), what happens, the learner's job, what to look for, new terms defined in plain language before use (**horizon radius**, **solar mass** if not already defined, **astronomical unit**), reuse of Gravity and Curved Spacetime Experiment 7 and Experiment 6 and of the Cosmology chapter's real-units approach, a "Why even ask this" paragraph, and the assumptions above. The introduction states plainly that this experiment uses real objects and real numbers, as Gravity Experiment 9 (GPS) and the Cosmology chapter did, and that this is a deliberate departure from Experiment 7's made-up units. Any daily-life picture that gives away the prediction answers is kept out of the introduction (`CLAUDE.md` §12). The name "Schwarzschild radius" is introduced only in the tutor, after the learner has observed the result (`CLAUDE.md` §15). Subject to the owner's line-by-line wording review per `CLAUDE.md` §28.1.

---

## AI Tutor Behavior

Follows the predict → observe → explain pattern of the prior experiments:

- **Before results:** helps the learner form both predictions; does not reveal the answer.
- **After "Run" completes:**
  1. Observation: "Look at the ruler. Where is the object's marker compared with the horizon line? How many times would you have to squeeze it, and what happened when you squeezed it past the line?"
  2. Prediction comparison: the learner's two predicted answers beside what the model gave.
  3. Conceptual question: "A bigger mass needs a bigger ball to be a black hole. Why would more mass make the critical radius larger, not smaller?" — intended to let the learner reach "more mass pulls harder at every distance, so it takes a bigger ball to keep the pull below the limit".
  4. Explanation: (1) the horizon radius is `r_s = 2GM/c²`, about 2.95 km per solar mass, and the name "Schwarzschild radius" (after the physicist who first found it in Einstein's theory, in 1916); (2) it is directly proportional to the mass, so 1,000 times the mass is 1,000 times the radius, with a worked example; (3) real objects are far from the threshold: the Sun by about 236,000 times, Earth by about 720 million times, a neutron star by only about 3 times, which is why the chapter's earlier effects were small for ordinary objects and large near compact ones; (4) the three real black holes span a huge range of size, from about 30 km to about 128 AU, because their masses differ so much, which is also why the largest black holes are not "dense" in the everyday sense (stated plainly in one sentence and not worked out); (5) Experiment 7 found the same radius from "escape speed equals the speed of light", using ordinary gravity; the exact theory gives the same number, and adds that the horizon is a one-way boundary, not a surface: you can cross it inward, but nothing, not even light, can come back out; (6) honest limits: a thought experiment, non-rotating and uncharged, what happens inside is not modeled, and spinning black holes are different; (7) not covered here but coming next in this group: what time does near a black hole, what orbits and light do, and what falling in is like.

---

## Required Physics Tests

1. `horizonRadiusKm(1)` is about 2.953 km (within 0.1%), and `horizonRadiusKm` of the Sun's mass matches the same value.
2. `horizonRadiusKm` is exactly proportional to mass: doubling the mass doubles the radius, and 1,000 times the mass gives 1,000 times the radius, checked at several masses.
3. `horizonRadiusKm` for Earth's mass is about 8.87 millimeters (0.00000887 km, within 1%).
4. The values in the table agree with the model: the horizon radius of the neutron star (about 4.13 km), the stellar black hole (about 29.5 km), Sagittarius A* (about 12.7 million km, about 0.085 AU) and M87* (about 19 billion km, about 128 AU), each within 1%.
5. `radiusInHorizonRadii` equals the radius divided by the horizon radius, and equals 1 at the horizon radius.
6. `isBlackHole` is true if and only if the radius is at or below the horizon radius, checked just below, at, and just above the horizon for several masses.
7. `squeezeNeeded` for Earth, the Sun and the neutron star matches the table (about 720 million, 236,000 and 2.9, each within 1%), and it is `null` for the three black holes.
8. For the three black holes, `startIsHypothetical` is true and `startRadiusKm` is 100 horizon radii; for the other three, `startIsHypothetical` is false and `startRadiusKm` is the real radius.
9. `ordinaryGravityEscapeSpeedFractionOfLight` equals 1 at the horizon radius, is below 1 above it, is above 1 below it, and equals `sqrt(r_s / radius)` at several radii. Written independently: the Newtonian escape speed `sqrt(2GM/r)` equals `c` exactly at `r = 2GM/c²` (the link to Experiment 7).
10. The `curve` starts at the start radius, ends at the chosen radius, is monotonic, and is evenly spaced in the logarithm of the radius.
11. `becomesBlackHole` is consistent with `isBlackHole` for the chosen radius.
12. The module imports its constants from `darkMatterExperiment` and `hubblesLawExperiment` rather than redefining them, and does not import from `blackHoleExperiment` — a regression check (`CLAUDE.md` §8).

---

## Decisions Needing Human Review

The owner had not answered decisions 2 to 4 of the group proposal when this was drafted, and had not seen the details below; each shows Claude's recommended default as used above.

1. **Group name, and where the group goes.** Default: "Black Holes and Strong Gravity", added to `groupOrder` in `src/App.tsx` after "Cosmology", as the owner first asked. Alternative: next to the Gravity chapter it extends (a reordering of the sidebar). Adding the group also means updating the last Cosmology chapter's "What's next" line, which currently says it is the last experiment in the project. The owner's earlier wording on that line applies; any change needs approval.
2. **Real numbers and the six objects.** Default: real masses and radii (the Gravity chapter used real numbers once, in Experiment 9, by owner decision), with the sources checked 2026-10-09 as noted above. Alternative: abstracted masses, as in Experiment 7. The stellar black hole's 10 solar masses is an illustrative round value, and the neutron star's 12 km is a round value inside an observed range.
3. **The three black holes and the "hypothetical" start.** Default: for the three black holes, the squeeze starts from a hypothetical ball 100 horizon radii wide, clearly labeled, so every object has the same controls. This is an invented starting point, not a real object. Alternative: hide the squeeze control for the black holes and show only their horizon radii against the landmarks. The alternative has no invented value but a second layout.
4. **The thought-experiment framing, and how much to say about a neutron star.** Default: state plainly that what could squeeze an object, and what happens inside, is not modeled. A neutron star is shown only as "about 3 times too big". Is that the right amount of caution?
5. **Whether this is too slight for a whole experiment.** It is one formula, with the learning in the scale and the proportionality. Default: keep it separate (one idea per experiment, `CLAUDE.md` §16). Alternative: merge it into Experiment 2 (time near a black hole).
6. **Naming.** Default: "horizon radius" in the introduction and "Schwarzschild radius" introduced in the tutor, after the observation (`CLAUDE.md` §15).
7. **The ordinary-gravity escape speed in the Results.** Default: include it, to connect to Experiment 7 and show it reaching the speed of light at the horizon, labeled as the ordinary-gravity version. Below the horizon it exceeds the speed of light, which the text says means "nothing can escape", not that anything travels faster than light. Alternative: leave it out and mention Experiment 7 in words only.
8. **The landmarks on the ruler** (a coin, a person, a small city, Earth, the Sun, Mercury's orbit, the Earth–Sun distance, Neptune's orbit). Default, as amended on review: include these eight fixed illustrative values for scale, drawing only those inside the current axis range. They are presentation only and are labeled as such. The "small city" radius of 10 km is a round illustrative value.
9. **The daily-life comparison** (a heavier you on a much smaller Earth). Default as above, kept out of the introduction. It is an analogy for why squeezing increases the pull at the surface, and the text must say it is not the same calculation.
10. **The tutor's point about the largest black holes not being "dense".** It is true (the average density of a black hole's volume falls as its mass grows) but it needs mean density, which is not otherwise introduced. Default: say it in one plain sentence without working it out. Alternative: leave it out.
11. **Not yet confirmed against a primary source:** the real radii of Earth and the Sun are standard values; the neutron star's radius, M87*'s mass and Sagittarius A*'s mass were checked only against search results; "Schwarzschild found it in 1916" is from general knowledge.

---

## Relationship to Previous Experiments

- **Gravity and Curved Spacetime Experiment 7 (what is a black hole?):** this experiment asks the same question in real units and states that Experiment 7's radius is the same one. Its idea (escape speed equals the speed of light) is not changed, and its abstracted units are not reused.
- **Gravity Experiments 5 and 6 (what curves spacetime; orbits):** mass and distance, and the escape speed.
- **Gravity Experiments 2 and 9 (gravitational time dilation; GPS):** the "strength" of gravity near a mass, which Experiment 2 of this group will make exact.
- **Cosmology Experiments 1 and 4:** the real constants this experiment reuses (the speed of light, and the gravitational constant in real units).
- **Gravitational Waves Experiments 1 to 4:** black holes were mentioned as the sources of the waves, and the real mass range there overlaps this experiment's objects.

## Relationship to Later Experiments

The rest of the group is planned but not approved:

- **Experiment 2, time near a black hole:** uses this experiment's ratio `radius ÷ r_s` as its main quantity, in the exact formula `√(1 − r_s / radius)`.
- **Experiment 3, orbits;** **Experiment 4, how a black hole bends light;** **Experiment 5, falling in (tidal forces):** each needs its own Stage 1–2 proposal and an approved specification.

---

## Success Criteria

1. The learner makes both predictions before the ruler and caption are shown.
2. Choosing a different object or squeeze radius visibly changes the picture, not just a number; the marker visibly crosses the horizon line when the radius is squeezed past it, and the "black hole" label and shading change accordingly.
3. The ruler shows the marker, the horizon line, the inside-the-horizon region and the fixed landmarks that fall inside the axis range (always at least one, for every object), all labeled, with units, and the caption says why the picture is not drawn to true scale.
4. The Results panel correctly states the horizon radius for the chosen object and the squeeze needed, compares both predictions with what the model gives, and includes the worked math for the Sun and for the proportionality.
5. The horizon radius is directly proportional to the mass, shown with a worked example.
6. The experiment states plainly that it is a thought experiment, that what happens inside is not modeled, that the formula is for a non-rotating, uncharged black hole, and that the formula is given, not derived.
7. The introduction, Results and tutor connect to Gravity Experiment 7 and say that the exact theory gives the same radius and adds that the horizon is a one-way boundary.
8. "Horizon radius", "astronomical unit" and (if not already defined) "solar mass" are defined in plain language at first use (`CLAUDE.md` §15); "Schwarzschild radius" appears only after the observation.
9. The three black holes' hypothetical start is labeled as hypothetical wherever it appears.
10. No existing experiment's physics is modified or recomputed.

---

## Implementation Notes

Nothing has been built. Changes made at the owner's review on 2026-10-10:

- **Landmarks:** a first check showed that most landmarks would fall off the axis for most objects (for the Sun, the coin and the person; for M87*, almost everything), and that the Mercury and Neptune comparisons in Learning Objective 4 were not on the ruler. Fixed by drawing only landmarks inside the current range and adding Mercury's and Neptune's orbits. Success Criterion 3 now requires at least one landmark in range for every object. **To check at build time:** that this is true for all six objects (M87*'s axis, about 2 × 10⁹ to 2 × 10¹² km, should include Neptune's orbit at about 4.5 × 10⁹ km and the Earth–Sun distance only if the range reaches it).
- **Prediction 1:** the choice "about 30 kilometers, the size of a small city" contradicted the landmark list's 10 km small city, and the right answer is about 3 km. Reworded as above.
- **Required Physics Test 7:** tolerance fixed at 1%. Recomputed from the reused constants: Earth 8.87 mm and about 718 million times, the Sun 2.953 km and about 235,600 times, the neutron star 4.13 km and about 2.90 times, Sagittarius A* 12.70 million km (0.0849 AU), M87* 19.2 billion km (128 AU); all agree with the table's rounded figures.
- All eleven "Decisions Needing Human Review" items were accepted as Claude's recommended defaults (decision 8 as amended). The unchecked sources in decision 11 remain unchecked.

- **Introduction scope extended (2026-10-10, at the owner's request):** the introduction gained a plain-language "What is a black hole?" section (a one-way boundary, not a surface; not a vacuum cleaner, with the Sun-replaced-by-a-black-hole example; found by its effects on nearby things) and a "How are black holes formed?" section (the balloon comparison for the balance between gravity and outward pressure, the collapse of a massive star's core, white dwarf and neutron star outcomes, and that how the largest black holes grew is an open question). This overrides the specification's original exclusion of "the formation of black holes" for the introduction only; the experiment's physics, results and tutor are unchanged. **Not checked against a source:** all of these statements are general knowledge, including that the Earth would keep orbiting if the Sun were replaced by a black hole of the same mass, and the sequence white dwarf, neutron star, black hole by core mass (no mass thresholds are stated).

- **Complete-flow test and final review (2026-10-10, headless Chrome via Playwright, `http://localhost:5173/`, Claude in Chrome would not connect):** from a cleared `localStorage`, the controls and Run were disabled and no picture, caption, Results, guide or tutor was shown until both predictions were answered; after the first Run the two pictures, the caption, the Results panel, the optional guide (closed) and the tutor appeared; "Change predictions" hid them all again and kept the choices; the tutor's three questions and seven-point explanation worked and saved progress recorded the chapter as completed and explained; no console errors. All six objects were run (squeezed to half the horizon radius): each ruler showed at least one landmark (Earth 4, Sun 3, neutron star 1, stellar black hole 1, Sagittarius A* 2, M87* 1), closing the "To check at build time" item above; all six reported "It is a black hole" and the Results and tutor appeared each time. The figures in the Results, tutor and guide table matched the physics model. Against the Success Criteria, one gap was found and fixed: the introduction connected to Experiment 7 but did not say that the exact theory gives the same radius (Criterion 7). Also fixed: figures that were too precise (for example "235,571 times", now "236,000"), and a mismatch between the guide's "130 AU" and the tutor's "128 AU". Not checked: a 390-pixel window, keyboard use, and any browser other than headless Chromium. Left as is: on Earth's ruler the "a coin (1 cm)" label sits next to the horizon line, since 1 cm and the 8.86 mm horizon radius nearly coincide. The ruler's right end for the three black holes is the hypothetical start but is not labeled as such (the "Hypothetical start" button, the idle label, the caption and the Results note are).

- **Owner's wording approval (`CLAUDE.md` §28.1), 2026-10-10:** approved as written, with no changes requested, covering the introduction (including the "What is a black hole?" and "How are black holes formed?" sections), the optional guide, the prediction prompts, the Results panel, the tutor, the chapter summary, and the changed Cosmology Experiment 10 "What's next" line. The general-knowledge statements listed above remain unchecked against a primary source.

- **Learner-facing "planned" wording corrected (2026-10-12):** once the rest of this group was built, two approved lines still described its experiments as planned, so the owner approved new wording on 2026-10-12. In the tutor's point 7 ("Not covered here"), "This group of experiments is planned to take those questions up next" became "This group of experiments takes those questions up next". In the optional guide to black holes (time section), "Later experiments in this group are planned to show this properly" became "Experiments 5 and 6 of this group show this properly". Checked in headless Chromium at 1200 and 390 pixels (tutor and guide text read after a full run; no console errors, no sideways scroll).

## Audit Update (2026-11-16)

Built to `docs/audit/black-holes-and-strong-gravity/01-draft-wording.md` ("all defaults" to the twelve questions of `docs/audit/black-holes-and-strong-gravity/01-gap-report.md`, with questions 1 and 2 agreed and, for the engagement extras, "focus on recent facts and then objects strip. You decide"; "approved" to the draft wording, with "all defaults" to its six questions). The owner asked that every Black Holes page be detailed, extensive and appealing, as black holes is their favourite topic. Later additions, each at the owner's request: "But wouldn't a black hole pull harder?" in the introduction; why a squeezed core stops shrinking, with the Chandrasekhar limit in the Words box; and a clearer step 1 in the tutor's explanation. **This Audit Update supersedes the interface described in "Learner Controls", "Prediction Activity", "Experiment Behavior", "AI Tutor Behavior" and "Implementation Notes" above.** The approved physics (`horizonRadiusKm`, `radiusInHorizonRadii`, `isBlackHole`, `ordinaryGravityEscapeSpeedFractionOfLight`, `runBlackHoleSizeExperiment`, `OBJECT_PRESETS` and its constants) does not change; every new function is added after it.

**What changed.**
- **Layout.** Above Part 1, with no Part heading: the illustrated introduction (sub-headings: what a black hole is, "not a vacuum cleaner" with "But wouldn't a black hole pull harder?", how stars become black holes with "Why a squeezed core can stop shrinking" and "What happens to a heavier core", how we know they are there, the objects, what you will do, what we assume), "Recent news from black-hole science (as of November 2026)", a grouped "Want to know more?" list, and a collapsed "Words and formulas" box. Then Part 1 "Predict, then watch" (amber), Part 2 "Now try it yourself" (pink), Part 3 "The results" (teal) and Part 4 "The tutor" (blue). Parts 2 to 4 appear when the first Run has finished. The heading reads "Black Holes 1: How Small Must Something Be to Become a Black Hole?". "Change predictions" is replaced by an always-visible "Start over", greyed out until there is a guess or a run and while a run plays.
- **Part 1** is fixed on the real Sun, squeezed from its real radius (695,700 km) to exactly its horizon radius (`runPartOneSqueeze`). The two approved guess questions are kept. Picture 1 (the ruler) takes a white YOUR GUESS mark at 6,000, 30 or 3 km once the run has finished; Picture 1b ("one Sun against 1,000 Suns", its own logarithmic scale) shows the two real horizon bars and a white bar at 10, 1,000 or a million times the first. Each picture has a "Where the real picture comes from" line (measured, calculated here, imagined for the question) and a caption with a worked moment and three-part "what to look for" items that appear only once the run has finished.
- **Part 2** holds the object and radius controls, a "Run your choice" button, Picture 2 (the learner's ruler, with no white mark) and Picture 3 (the ball, with its shapes labelled), and a note that the guesses do not change these drawings but the settings do. No comparison table follows the settings (the pictures show what changes).
- **Part 3** shows the guesses beside the results with a tag on the two rows they were about and no verdict; Table 1, a check-up of the numbers the page uses against published values (the escape speed at the horizon, 3 km and 30 km per one and ten Suns, the neutron-star radius range, the Sun and Earth radii, Sagittarius A*'s mass); Table 2, the real Sun from Part 1; Table 3, the learner's own run ("Not run yet" until one is done); "Meet the six objects"; "Check it against NASA" (links held back until after the run because they give the sizes); and a "What this table tells us" note under each table. The simple-math, daily-life and Gravity 7 paragraphs and the limits box are kept; the "right"/"off this time" verdicts are removed.
- **Part 4** keeps the three questions, whose first two now point to the white box and the white bar by name, and the explanation, which opens by marking both guesses (the only place that does). Step 1 is rewritten as "The critical size has a name and a formula": escape speed (Earth, 11.186 km/s), how squeezing raises it, a check with the real Sun (617.6 km/s times the square root of the 236,000-times squeeze, about 485.4, gives about 299,800 km/s, the speed of light), and the name Schwarzschild radius with r = 2GM / c². The optional guide appears below, after the explanation.
- **Images** (all CC BY 4.0 with the credit printed unaltered, each read on its source page on 2026-11-16): M87* and Sgr A* (EHT Collaboration, via ESO, already in the project); the Crab Nebula (NASA, ESA and Allison Loll/Jeff Hester, ESA/Hubble); the orbit of the star S2 (ESO, a May 2002 observation, labelled as an early picture); the galaxy M77 (ESA/Webb, NASA & CSA, A. Leroy, 28 May 2026); and Gaia BH3 (ESO/L. Calçada/Space Engine, labelled "an artist's impression, not a photograph"). Three drawings were made for the page (the horizon as a one-way edge, the same pull far away, how a massive star can end).
- **Wording corrected by the live pages:** the Crab Nebula's core and the year 1054 are not on Hubble's page, so they are not printed; GW231123's announcement date is not on LIGO's page, so none is printed; the neutron-star radius range is 11.36 to about 13.7 km (NASA's NICER pages, two teams for one pulsar), so the page says "about 11 to 14 km" and keeps a round 12 km as the value it uses.
- **Physics module (added after the approved functions, 36 tests in the file):** the guess numbers and their marking (`SUN_RADIUS_GUESS_KM`, `MASS_SCALING_GUESS_RATIO`, `guessInHorizonRadii`, `guessedLargeHorizonKm`, `sunRadiusGuessIsModelAnswer`, `massScalingGuessIsModelAnswer`), the real pair (`compareHorizonsOfSunAndThousandSuns`, ratio exactly 1,000), the fixed run (`runPartOneSqueeze`), the objects strip (`objectCards`), the check-up (`PUBLISHED`, `checkUpRows`, `readAgainstPublished`, `readAgainstRange`, `percentDifference`) and the tutor's check (`sunEscapeSpeedCheck`). Readings invent no cut-offs: "the same", "the same, to the rounding", "inside the published range", or "a different value".
- **Render tests:** `BlackHoleSizeExperiment.test.tsx` has 24 tests (the page at rest, the images and credits, no answer before the run, the white marks following the guesses, the real tables never changing with a guess, captions held until the run, no verdict before the tutor).

**Source status (read on 2026-11-16; raw pages fetched and read by Claude for the facts the page prints).** NASA "Black Holes" and "Black Hole Types" (12 Aug 2026); ESO eso1907, eso2017, eso2208, eso2406, eso2408; CSIRO (12 Nov 2026); LVK/Caltech GWTC-5.0 (26 May 2026); LIGO GW231123 and GW150914; NASA Webb QSO1 (27 May 2026); Chandra "Stellar Black Holes" (revised 9 Oct 2026) and "White Dwarfs and Planetary Nebulas" (revised June 2012); NASA "Neutron Stars" (page updated Sep 2021, text March 2017); NASA Sun and Earth Fact Sheets; NASA NICER pages (2021, 2024); the ESO and ESA/Hubble copyright pages. **Gaps (not read, not linked):** the Nobel Prize site and eventhorizontelescope.org (403); an official page for the GN-z11 black hole; one for the smallest known black hole; any page confirming Sagittarius A* at 4.3 million Suns (the page uses 4.3 million and says ESO rounds it to "four million").

**Not sourced on a read page (standard physics or history, flagged to the owner):** that neutrons follow the same one-to-a-space rule as electrons; that a massive star's core is heavier than the white-dwarf limit; why the limit exists (nothing can move faster than light); Schwarzschild's 1916 date and his solving Einstein's equations; the escape-speed route to r = 2GM / c². The bowling-ball and bridge comparisons and the "dark and cold" sentence are the drafter's own.

**Checked.** The type check, the build and the full suite pass (3,585 tests); the module's tests were broken on purpose several ways and each break was caught. In a browser (about 1,300 by 595): the whole flow as a learner (two guesses, one run, Parts 2 to 4 appearing, a Part 2 run, all three tables, the objects strip, the tutor to its explanation, the guide appearing only after it, Start over resetting), with fixes for a clipped label, crowded tick labels, published radii shown rounded, and four images wider than a narrow screen. **Not checked:** a narrow-width recheck after the image fix (the window stopped resizing); dark mode; keyboard use; the tutor's explanation by an automated test (it appears only after clicks).

**Open.** The old guide's source list still links Wikipedia, University of Milano-Bicocca, MIT News, ScienceDaily and phys.org, because the guide's statements rest on them; they are to be replaced by read official pages or papers, which is the owner's decision. The pages named under "Gaps" above. Black Holes 2 to 10 are not yet re-read.

### Added detail (2026-12-01)

The same pass as Gravity 1 to 9, Gravitational Waves 1 to 7 and Cosmology 1 to 10, to the Gravity and Curved Spacetime 7 standard. The owner answered "added detail pass", "yes" (replace the guide's old links) and "leave it" (the guide itself) to the three questions put after `docs/audit/black-holes-and-strong-gravity/01-enrichment-gap-report.md`, "all defaults" to the seven questions of `01-enrichment-draft-wording.md`, asked that the words box be placed above the links in the shared format, and, after viewing the page, said "everything looks good" and asked for the specification and the commit. Physics, interface and documents are committed separately.

1. **Tutor.** The old point 7 is shortened ("Not covered here" names the next experiments and the guide); new **8** (how sure the numbers are: M87* (6.5 ± 0.7) billion Suns gives about 19 billion km ± 2 billion; Sagittarius A* 4.30 million Suns, ± 0.25 percent, about 12.7 million km ± 32,000 km; the neutron-star radius as a range, about 11 to 14 km, with 12 km used; non-spinning and uncharged only), **9** (how a black hole is weighed: the planets-and-Sun comparison, the stars around Sagittarius A*, the EHT ring width of 42 ± 3 millionths of an arcsecond; the ring is not the horizon, which Black Holes 4 explains) and **10** (the next four experiments by name). The explanation is now its own exported component, `BlackHoleSizeExplanation`, so a render test can reach it.
2. **Links.** A "Going further" list after the tutor's explanation (EHT 2019 Paper I, arXiv 1906.11238; GRAVITY 2021, arXiv 2112.07478; LIGO Lab's GW250114 page), shown only once the explanation is reached.
3. **The guide's sources** (the guide's text is otherwise unchanged). Replaced: Wikipedia and Milano-Bicocca (GW250114) by LIGO Lab's page, the paper (arXiv 2509.08054) and MIT News (10 September 2025); MIT News's "black hole star" by the Nature paper (not readable here), the ERC release and MIT News; ScienceDaily by Waseda University's release and the paper (arXiv 2511.05029); Phys.org by the UNC-Chapel Hill release on EurekAlert and the paper (doi 10.3847/2041-8213/ae77f3). **Four corrections to approved guide text (all defaults):** "loudest and clearest" became "clearest (the highest signal-to-noise ratio of any detection)"; GW250114's masses read "about 34 and 32 Suns" (LIGO's page), without the January 2025 date and the total of 62, which could not be confirmed; the quasar's "13 times the Eddington limit" now says "by one estimate (from its X-rays; an estimate from its ultraviolet light gives only about 1.4 times)"; and the "known to us only from a search summary" note went.
4. **News section.** "(as of December 2026)"; CSIRO's own word "validation" replaces "check". All five items were re-read on 1 December 2026: no update note and the numbers match; NASA's QSO1 page shows "Last Updated: Sep 21, 2026" and what changed was not checked. No item was added (nothing from 16 November to 1 December could be fetched and read).
5. **Words box.** Now the shared `ReferencePanel` (blue-bordered, "Words and formulas: click to open a quick reference"), above "Want to know more?" and after the news section; the entries are unchanged in wording, and the later words are still held back until the first run (a "More words" entry stands in).
6. **Physics module.** `PUBLISHED_MASS_UNCERTAINTY` and `horizonWithUncertainty` (6 tests, 42 in the file); no existing function changed. Four deliberate breaks, all caught. **Interface:** 8 new render tests (32 in the file); seven deliberate interface breaks, of which six were caught. The one that survived (showing "Going further" before the explanation) cannot be reached by a static render, because Part 4 is not on the page at rest; it was checked by the owner in a browser. Full suite 5,040 passing in 158 files; the type check and the build pass.
7. **Source status (1 December 2026).** Read by helper fetches that return summarised text, so every quotation is as relayed: EHT 2019 Paper I's abstract (arXiv), GRAVITY 2021's abstract (arXiv), Chandra's "White Dwarfs and Planetary Nebulas" (revised 1 June 2012), NASA's "Black Holes" (printed "Nov 17, 2026"), the LIGO Lab, MIT News and Max Planck pages on GW250114, the MIT News, ERC, Waseda, EurekAlert and IOP pages above, CSIRO, NASA Webb, LIGO/MIT, LIGO and ESO (the five news items), and NASA and ESA/Webb on GN-z11 (4 March 2024; read, not used on the page).
8. **Open (§29 rule 3(c)).**
   - **Not read:** the *Nature* paper on the black hole star (its page loops on a cookie check, so the "100,000 Suns" is from MIT News only); the abstract text of GW250114 on arXiv (so 33.6 and 32.2 Suns and a signal-to-noise of 80 are not used); the PDFs of the EHT and Schwarzschild papers; the EHT paper's M87* distance (not in the abstract).
   - **No readable or plain official page found:** Schwarzschild's 1916 paper (the arXiv translation's PDF could not be read and its abstract argues against black holes, so it is not linked; the 1916 date and "solving Einstein's equations" stay as approved and unsourced); the neutron-star mass limit (Chandra's neutron-star page states none; NASA's returned 404); the Nobel Prize and EHT sites (403 again; ESO's eso1907 and eso2017 stand in); the smallest known black hole (3.8 Suns; Ohio State's page is about a different object).
   - **Unsourced, as approved earlier:** that neutrons follow the same one-to-a-space rule as electrons; that a massive star's core is above the white-dwarf limit; why the limit exists; the escape-speed route to r = 2GM / c²; the bowling-ball and bridge comparisons; and the planets comparison in tutor point 9.
   - **Not checked:** narrow widths and dark mode; keyboard use; the project's ESLint. The owner viewed the page in a browser and approved it; sign-off of the whole audit is not recorded. The old "Black Holes 2 to 10 are not yet re-read" line above is out of date (all ten were audited in November 2026).

### Audit Update: opening hook and field guide (2026-12-15)

Built as the **seventeenth experiment of Step 10 of the clean-up plan** and the first of the Black Holes group, on the owner's standing instruction of 2026-12-15 (approve all defaults; lively introduction; a well built, interesting field guide; images welcome in the field guide; wait for approval before updating specifications and committing; one experiment at a time). The owner reviewed the finished page and approved the wording on 2026-12-17 ("wordings approved for black holes 1 and 2. Update specs and commit"). Draft and source table: `docs/audit/black-holes-and-strong-gravity/01-fieldguide-draft-wording.md`. Committed `26e3839` (code and image). Parts 1 to 3, the Words and formulas box, the news section, the link lists, tutor points 1 to 10, the older optional "BlackHoleGuide" below the explanation (kept, as the owner asked on 2026-12-01), the six pictures already on the page and every earlier number are unchanged.

**1. The opening hook.** A callout above "The question" (amber bar, larger text), headed "The lightest black hole ever caught, or the heaviest neutron star?": on 29 May 2023 LIGO Livingston felt two compact objects collide about 650 million light-years away; one was "a compact object that is 2.5 to 4.5 times the mass of our Sun", which "falls within a possible mass-gap between the heaviest known neutron stars and the lightest black holes"; "The gravitational-wave signal alone cannot reveal the nature of this object." It ends "So what makes one dense object a black hole and another not? You can start to find out in a few minutes: guess first, then squeeze the Sun." It gives no horizon size and nothing about how size depends on mass; a render test checks this (§12). Source: LIGO-Virgo-KAGRA release of 5 April 2024.

**2. The field guide.** "The Smallest Black Holes field guide" (`BlackHoleSizeFieldGuide.tsx`) at the end of the tutor's explanation (after point 10; not shown earlier). Seven sections: (1) myth, fact or mystery (six rows); (2) **our own chart** of the masses LIGO measured for GW230529 (lighter object 1.2 to 2.0 Suns, heavier 2.5 to 4.5) with the horizon radius beneath each mass (2.95 km a Sun; the heavier object, if a black hole, 7.4 to 13.3 km) and a band at 3.85 to 4.64 Suns where a ball as wide as a neutron star lies inside its own horizon, with a full caption, a worked moment and three look-at items, and **a mass slider** (a 12 km ball, 1 to 6 Suns); (3) **LIGO's mass-gap picture** with a full caption; (4) a timeline (2015 to 26 May 2026); (5) how sure; (6) where the sources differ (the edges of the gap "about 2 to 5" in LIGO's text against "3-5" in its picture caption; what the object is; the smallest known black hole; the signal date); (7) two new links (the LIGO release and the paper, arXiv 2404.04248) and a source note.

**3. Image (the owner's request of 2026-12-15).** `public/images/black-holes/gw230529-filling-the-mass-gap-ligo-galaudage.png`: LIGO's "large" PNG, 1,280 by 720, unaltered; credit as printed, "(Credit: S. Galaudage, Observatoire de la Côte d'Azur.)". LIGO's image-use policy (read 15 December 2026) says its public images may be used for any purpose without prior permission with a credit line.

**4. Physics module.** `GW230529`, `horizonRangeKm`, `massWhereBallIsInsideHorizon`, `ballInsideHorizonMassRange`, `MASS_GAP_SLIDER` and `ballAtMass` (5 new tests, 47 in the file; no existing function changed). Render tests added to `BlackHoleSizeExperiment.test.tsx`.

**Open.** The paper's full text, LIGO's two videos and any plain NASA or ESA page on the mass gap were not read or found (searched 15 December 2026); no page gives the heaviest known neutron star's or the lightest known black hole's mass; web quotations came from helpers' raw-text reads. Not checked: narrow widths, dark mode, other browsers, sections 1 and 4 to 7 by eye.
