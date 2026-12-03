# Experiment 1 (Evidence and Imagination): Can a Wormhole Exist? (What Would It Take to Hold One Open?)

**Status: DRAFT specification, PROPOSED by Claude on 2026-10-29 per `CLAUDE.md` §23 Stages 2 and 3, as Experiment 1 of the group (`00-group-proposal.md`, approved by the owner on 2026-10-29). **On 2026-10-29 the owner agreed Decisions 3, 6 and 7 on their defaults** (the four Kruskal snapshots; the derived exotic-mass formula shown with the other one stated and the difference explained; the Casimir comparison with the surface of the observable universe, marked illustrative); **On 2026-10-29 the owner then approved the specification ("approve the spec"), read as all twelve decisions on their defaults.** **BUILT in nine steps and finally reviewed on 2026-10-29 (see "Implementation Notes" below); wording approved step by step on 2026-10-29; the owner approved all the differences from this specification on 2026-10-29.** Every fact below came from search results, abstracts and summarising fetches on 2026-10-29; the Morris and Thorne paper could not be read as text (the PDF was fetched but has no readable text layer here), and no paper was read in full. Each number must be checked at its source before the wording is approved (§29).**

> **Three things for the owner's attention (decisions 2, 6 and 7).** (a) The "exotic mass" for a throat is not given by one agreed formula in the sources I could read: a secondary summary says "−radius × c² ÷ G" (for 1 metre, 0.71 Jupiter masses, about one Jupiter), and my own integration of the energy of the simplest open throat gives −π × radius × c² ÷ (2G) (for 1 metre, 1.11 Jupiter masses). They differ by a factor of π ÷ 2 = 1.57 (corrected on 2026-10-29 from "agree to 12 percent", which was wrong: 1.11 against 0.71 Jupiters) and both give "about one Jupiter mass per metre". (b) The model is a **toy shape from the mathematics** (no wormhole has ever been seen) and the page must say so on every picture. (c) A comparison with the surface of the observable universe, for how much Casimir plate would be needed, is striking but is only a rough illustration.

## Overview

A **wormhole** is a possible tunnel through spacetime that joins two far-apart places (or two universes). Einstein's equations of general relativity allow shapes like it. This experiment asks two questions about the simplest ones, and the answers are the reason no one has ever built or found one:

1. **Does the simplest wormhole stay open?** The first "bridge" found in the equations, the Einstein–Rosen bridge (1935), is the inside view of a black hole's full solution. In 1962 Fuller and Wheeler showed it opens and closes again before even a ray of light could cross.
2. **What would it take to hold a tunnel open?** In 1988 Morris and Thorne showed that a tunnel that stays open needs "exotic matter" with **negative energy**. For a tunnel one metre across, the amount is about one Jupiter's worth of mass, negative. The only negative energy known is the tiny Casimir effect between two plates a hair apart.

The model is the mathematics, drawn to scale; the status is **Open**: no wormhole has been seen, and none is known to be makeable. The experiment does not say that wormholes exist and does not say they are impossible.

## Learning Objective

By the end the learner can say, in their own words:

1. A wormhole is a shape that the equations of general relativity allow: a throat joining two regions. It is mathematics, not an observation.
2. The simplest throat (the Einstein–Rosen bridge, the inside of a black hole's full solution) is not a shortcut: it pinches off before light could pass through.
3. A throat that stays open needs matter with negative energy ("exotic matter"), because the throat must flare outward, and ordinary matter cannot make space flare outward there.
4. For a throat of radius b₀ the amount of negative energy is about b₀ c² ÷ G (for 1 metre, about a Jupiter), and the tension at the throat is c⁴ ÷ (8πG b₀²): for a 3 km throat, as large as the pressure at the centre of a massive neutron star.
5. The Casimir effect makes a tiny negative energy between two close plates: for plates 1 millionth of a metre apart, about 4 × 10⁻¹⁰ joules per square metre, a factor of more than 10⁵³ too small.
6. As of October 2026 no wormhole has been seen; searches for gravitational-wave "echoes" that would hint at one found nothing significant.

## Physical Situation

Seen from far away, a wormhole's mouth would look like a sphere. Inside, space narrows to a **throat** and widens again into a second mouth, the way a catenoid (the shape of a soap film between two rings) does. The experiment shows three things: the **shape** of such a throat; the **closing** of the simplest one (Einstein–Rosen); and the **cost** of holding a throat open (negative energy). Everything drawn is calculated from the mathematics, and the page says that it is a toy picture of a shape that no telescope has seen.

## Physics Model (`src/physics/wormholes.ts`, to be written; imports nothing, or only Black Holes 1's constants)

| Part | What it computes | Source |
|---|---|---|
| **The throat's shape** | the simplest Morris–Thorne throat: shape function b(r) = b₀² ÷ r, no tidal force (Φ = 0); circumference radius r(l) = √(l² + b₀²) at a distance l along the tunnel; the drawn "embedding" height z(r) = b₀ arccosh(r ÷ b₀) (a catenoid); flare-out b′(b₀) = −1 < 1 | Morris and Thorne 1988 (through summaries; the choice of this shape function is from memory, **to be checked at the paper**); the arccosh is a standard integral worked here |
| **The energy it needs** | density ρ = −c⁴ b₀² ÷ (8πG r⁴) (negative everywhere); at the throat ρ = −c⁴ ÷ (8πG b₀²), and the radial tension is τ₀ = c⁴ ÷ (8πG b₀²); total negative mass over both sides, M = −π b₀ c² ÷ (2G), by integrating ρ over the proper volume (closed form and a numerical integral, which must agree) | tension formula: Kuhfittig 2022 ("τ(r₀) = 1/(8πGc⁻⁴ r₀²) ≈ 5×10⁴¹ dyn/cm² (10 m/r₀)²", fetched 2026-10-29; at 3 km the same size as a massive neutron star's centre); the mass **derived here**, to be checked; a secondary summary gives "−r c²/G, about −1 Jupiter mass for 1 m" |
| **The closing of the simplest throat** | the Schwarzschild "bridge" of mass M: on each Kruskal slice T the throat's circumference radius r_min(T) solves (r ÷ 2GM/c² − 1) e^{r ÷ 2GM/c²} = −T²; it shrinks from 2GM/c² at T = 0 to 0 at T = 1, and a light ray at 45° from one side cannot reach the other side before T = 1 | Fuller and Wheeler 1962 (through summaries: "nontraversable, even by a photon"); the Kruskal relation is standard, to be checked |
| **Negative energy we know** | the Casimir energy per unit area of two ideal plates a distance d apart, −π² ħ c ÷ (720 d³); the area needed to hold open a b₀ throat; the ratio | the energy density −π² ħ c ÷ (720 a⁴) (search summary); measured by Lamoreaux in 1997 to within 5 percent (summary) |
| **What has been searched for** | none computed; the table of searches is data | arXiv:2512.24730 and arXiv:2602.01615 (abstracts read) |
| **Answers** | each prediction's answer, nearest-button helper, the tutor's marks | arithmetic |

**Not modelled:** any real source of the matter, how a wormhole would form, rotation, charge, quantum effects beyond the Casimir comparison, time travel through a wormhole (a later experiment of the group), and whether a wormhole could be crossed by a person (tides, stability).

## Learner Controls ("Now try it yourself", trial values)

1. **Throat radius** (buttons: 1 millimetre, 1 metre, 1 kilometre, 3 kilometres, 10 kilometres). The drawing shows the negative mass it would need (in Earths, Jupiters or Suns) and its tension against a neutron star's centre.
2. **Gap between the Casimir plates** (buttons: 0.1, 1 and 10 micrometres). The drawing shows how many times too small the Casimir energy is, for a 1 m² pair of plates.

These are trial values for the learner to try, not new measurements, and the real pictures do not change with them.

## Prediction Activity (§12, §14 "Predictions and the Real Results")

1. **Could a ray of light sent in at one mouth of the simplest wormhole (the Einstein–Rosen bridge of a black hole) come out of the other mouth?** Two buttons (yes, no). Answer: **no**; the throat pinches off first. A yes or no has no size of its own, so a marker is drawn, and the caption says so.
2. **A tunnel one metre across (radius 1 metre) would need how much negative mass to hold it open?** Five buttons on a log scale (a car, a mountain, the Moon, the Earth, Jupiter, about 10³, 10¹⁵, 10²³, 10²⁵, 10²⁷ kg). Answer: **about 2 × 10²⁷ kg**, button "Jupiter" (1.11 Jupiter masses by the derived formula; the nearest button on a log scale). Drawn as a white mark on a log ruler of masses (Picture 3).

The guesses are drawn in white on the real pictures and never change them; the tutor marks each in its explanation only.

## Experiment Behavior

### Introduction (to be drafted for the owner's approval after the specification is approved)
Outline: what "spacetime" and "curved" mean (Gravity 4); the idea of a tunnel and the ordinary-travel analogy (a mountain: around or through); where the word comes from and who proposed it (Einstein and Rosen 1935, as a model of particles, not a tunnel; Fuller and Wheeler 1962; Morris and Thorne 1988, written as a teaching tool); what the learner does; that the predictions never change the real pictures; assumptions (a toy shape from the mathematics; nothing seen). Terms defined before use: *wormhole*, *throat*, *mouth*, *Einstein–Rosen bridge*, *exotic matter*, *negative energy*, *tension*, *Casimir effect*, *null energy condition* (named only), *echo*. **Held back until after the run:** both predictions' answers (§12). The "Want to know more?" list gives the original papers after the run (they contain the answers) and background pages before.

### Display
1. **Picture 1, the shape:** the throat as a catenoid for the chosen b₀, with the two mouths labelled, the throat labelled, and "the way round" and "the way through" arrows (imagined, for the picture only).
2. **Picture 2, the closing:** four snapshots of the throat of a Schwarzschild bridge (T = 0, 0.5, 0.9 and 1) with a light ray from the left; Prediction 1's white marker.
3. **Picture 3, the cost:** a log ruler of masses (a car, a mountain, the Moon, the Earth, Jupiter, the Sun), with the negative mass needed for 1 m and the white guess, and a panel on its own scale of the tension against a neutron star's centre.
4. **Drawing A (follows the controls):** the throat's required mass and tension for the chosen radius, and the Casimir ratio for the chosen gap.
Each has a "How to read this diagram" caption (§14, §29), with look-at, what-it-means and why-it-matters items, and a "Where the real picture comes from" line separating the **measured** (the Casimir force, the absence of any sighting), the **calculated here** (the shape, the energy, the closing) and the **imagined** (a wormhole itself).

### Run
Five stages: what a wormhole would be; the throat's shape; the closing of the simplest one; what holds it open; what has been looked for. Guesses appear once the feature beside them is drawn.

### Results (neutral, then explained by the tutor)
A check-up (the mass against Jupiter's; the tension against a neutron star's centre at 3 km; the Casimir energy against the energy needed; the searches), a steps table, and a table of what has been searched for, each with a "What this table tells us" note (§14). The predictions beside the results, tagged on the row. No "right" or "wrong".

### Tutor (Part 4)
Predict, observe, compare, explain (§13): why the simplest throat closes; why a flare needs negative energy (a daily-life comparison: a taut rope or a tunnel wall that must be pushed outward); how big the cost is in everyday objects; why the Casimir effect is not enough; what the 2022 quantum-computer "wormhole" was and was not; what is not settled. The tutor must not say that wormholes exist or that they cannot.

## Expected Observations
A 1 m throat needs about 2.1 × 10²⁷ kg of negative mass (1.11 Jupiter masses) and a tension of 4.8 × 10⁴² Pa; a 3 km throat has a tension of 5.4 × 10³⁵ Pa (5.4 × 10³⁶ dyn/cm²), the same size as a massive neutron star's centre; the Casimir energy for 1 m² plates 1 micrometre apart is 4.3 × 10⁻¹⁰ J, against about 1.9 × 10⁴⁴ J needed, a factor of about 4 × 10⁵³; the Einstein–Rosen throat closes by T = 1.

## Expected Learner Understanding
That a shape the equations allow is not the same as a thing that exists; that a tunnel needs a special kind of matter that has never been found in more than a trace; and how to judge a headline about a "wormhole".

## New Concepts Introduced
Wormhole, throat, Einstein–Rosen bridge, exotic matter and negative energy, tension, the Casimir effect, the null energy condition (named only), gravitational-wave "echoes" (named only).

## Relationship to Previous Experiments
Gravity 4 (curved surfaces), 5, 7 (black holes), Black Holes 1 and 5 (horizon, falling in), Spacetime Geometry 2 (light cones), Frontier 20 (GW231123: the one event tested for a wormhole echo in 2026).

## Relationship to Later Experiments
Experiment 2 of the group (time travel) uses the wormhole as one way to make a closed path in time.

## Required Physics Tests (each must fail when the module is deliberately broken)
1. The flare-out b′(b₀) = −1 < 1; b(b₀) = b₀; b(r) < r for r > b₀; the embedding height matches the integral of 1 ÷ √(r ÷ b − 1).
2. ρ is negative everywhere and, at the throat, equals −τ₀ in magnitude.
3. The tension for r₀ = 10 m is 4.8 × 10⁴⁰ Pa = 4.8 × 10⁴¹ dyn/cm² (checks Kuhfittig's 5 × 10⁴¹) and for 3 km is 5.4 × 10³⁵ Pa = 5.4 × 10³⁶ dyn/cm² (± 0.1).
4. The total negative mass by closed form −π b₀ c² ÷ (2G) agrees with a numerical integral of ρ over the proper volume (both sides); for b₀ = 1 m it is 2.12 × 10²⁷ kg = 1.11 Jupiter masses (± 0.01).
5. The Kruskal throat radius r_min(T) falls from 2GM/c² at T = 0 to 0 at T = 1, monotonically; a 45° ray from the left never reaches the right side's axis before T = 1.
6. The Casimir energy per area for d = 1 µm is 4.33 × 10⁻¹⁰ J/m² (± 0.01) and falls as 1 ÷ d³.
7. The ratio of the energy needed to the Casimir energy is about 4 × 10⁵³ (± 5 percent) for b₀ = 1 m, d = 1 µm, 1 m².
8. The nearest-answer helper picks the closest button on a log scale; Prediction 2's answer is "Jupiter".
9. The module does not change when predictions change.

## Sources (checked 2026-10-29 by search results, abstracts and summarising fetches; none read in a paper)
| Source | What it was used for | Status |
|---|---|---|
| Einstein and Rosen, "The Particle Problem in the General Theory of Relativity", *Physical Review* 48, 73 (1935) | the "bridge", a two-sheeted space meant to represent a particle | search summary only; not fetched |
| Fuller and Wheeler, "Causality and Multiply Connected Space-Time", *Physical Review* 128, 919 (1962) | the Schwarzschild wormhole pinches off before even a photon could cross | search summaries only; not fetched (the reference is from memory, **to be checked**) |
| Morris and Thorne, "Wormholes in spacetime and their use for interstellar travel: A tool for teaching general relativity", *American Journal of Physics* 56, 395 (1988) | the throat, the flare-out, exotic matter | PDF fetched but unreadable here (no text layer); content known through Lobo's review and search summaries |
| Lobo, "From the Flamm-Einstein-Rosen bridge to the modern renaissance of traversable wormholes" (arXiv:1604.02082, 2016) | the flare-out condition entails a violation of the null energy condition | abstract read; full text not |
| Visser and Hochberg, "Geometric wormhole throats" (arXiv:gr-qc/9710001, 1997) | the null energy condition, weighted and integrated over the throat, must be violated | abstract read |
| Kuhfittig, "Accounting for exotic matter and the extreme radial tension in Morris-Thorne wormholes of embedding class one" (arXiv:2202.00051, 2022) | τ(r₀) = 1/(8πG c⁻⁴ r₀²) ≈ 5×10⁴¹ dyn/cm² (10 m/r₀)²; at 3 km the same size as a massive neutron star's centre; the flare-out and shape-function conditions | ar5iv text fetched 2026-10-29; a 2022 paper that repeats the Morris–Thorne figures |
| "mass at throat = −(radius c²)/G; 1 metre is about −1 Jupiter mass" | a cross-check of the derived mass | search-result summary only; source not identified |
| NASA Cosmicopia, "Are wormholes in space real, or are they only science fiction?" (`science.gsfc.nasa.gov/attic/cosmicopia.gsfc.nasa.gov/qa_sp_sl.html`) | a plain official page: wormholes "are allowed to exist in the math of General Relativity"; no evidence they exist in the observed universe | fetched 2026-10-29; NASA Heliophysics, general-reader language, modification date October 14, 2005, now kept in NASA's archive ("attic") |
| Wu, Zhang, Huang and Ren, "Model-agnostic search of gravitational wave echoes in LVK data" (arXiv:2512.24730, December 2025, revised June 2026) | no statistically significant evidence of echoes in GW150914, GW231226 and GW250114 | abstract read |
| Lai, Lan, Wang and Piao, "Testing the wormhole echo hypothesis for GW231123" (arXiv:2602.01615, February 2026, revised October 2026) | a Bayes factor of 1.87 for echoes, "not robust"; supports the black-hole interpretation | abstract read |
| Jafferis and others, "Traversable wormhole dynamics on a quantum processor", *Nature* 612, 51 (2022) and the comments on it (arXiv:2308.00697) | a quantum-computer experiment reported as a "wormhole" that simulated a mathematical equivalent, not a tunnel in space; whether it shows what was claimed is debated | search summaries only |
| The Casimir energy −π² ħ c ÷ (720 d⁴); Lamoreaux 1997 | the only known source of negative energy, and its size; measured to within 5 percent | search summaries only |
| Maeda, "Simple traversable wormholes violating energy conditions only near the Planck scale" (arXiv:2107.07052) | a zero-mass wormhole whose exotic matter is confined near the throat (an example of how ideas change); and the limits on negative energy from quantum inequalities (Ford and Roman), not read | abstract read |
| A plain official page for **exotic matter and negative energy** and for the **Casimir effect** | the "Want to know more?" list (§29 rule 3(b)) | **no plain official page found yet** (the search returned papers and reviews); to be recorded under §29 rule 3(c) if none is found after a further search |

## Facts that may change (§29)
| Fact | Why it may change |
|---|---|
| No wormhole or echo has been detected | a new search, or a new event |
| The Bayes factor of 1.87 and the echo limits | a revised analysis |
| The quantum-computer "wormhole" debate | later comments or a repeat |
| NASA's page is dated 2005 | NASA may update or move it |

## Implementation Notes (2026-10-29)

**Built in ten steps, each its own commit:** the specification (`59092f8`); Step 1, the physics model and tests (`38ada3e`); Step 2, the introduction, links and the new sidebar group (`9474ca5`); Step 3, the two predictions and the Run button (`e187139`); Step 4, the five-stage run with Pictures 1 to 3 (`1f47bdd`); Step 5, "Now try it yourself" with Drawing A (`429a033`); Step 6, the results (`4d26024`); Step 7, the tutor (`25613e4`); Step 8, the chapter summary, "What's next" and the papers list (`3afc423`); Step 9, the complete-flow test and the fix to the 0.1 µm label (`df9ad90`). Files: `src/physics/wormholes.ts` (imports nothing) and `wormholes.test.ts` (39 test cases, checked by ten deliberate breaks of the module, all caught); `src/components/WormholeExperiment.tsx`, `WormholePictures.tsx`, `WormholeResults.tsx`, `WormholeTutor.tsx` and `src/App.tsx`. Built to `CLAUDE.md` §14 ("Predictions and the Real Results").

**Complete-flow test (Chrome, 2026-10-29):** all 10 prediction pairs (the stages in order; the pictures at the right stages; Parts 2, 3 and 4 and all three tables; the white guess marks; the guess tags; no verdict before the tutor; the tutor's marks; the chapter summary) and all 15 control settings against a separate calculation, with no failures after the fix below. The test found one fault, a floating-point label ("0.09999999999999999 micrometres" for 0.1), which was fixed.

**Differences from this specification (all approved by the owner on 2026-10-29):**
1. Picture 2's last snapshot is T = 0.99, not 1, because at T = 1 the outline is cut in two; the caption says so.
2. Table 1's mass row is set beside the secondary summary's formula (not "against Jupiter's"), and Table 1 also has a closing row and a Kuhfittig 10 m tension row; the echo searches are Table 3, not a Table 1 row.
3. Drawing A shows the tension as a ratio to a 3 km throat's tension, because no number for a neutron star's centre was read.
4. The tutor uses a magnifying-glass comparison instead of a rope or tunnel wall, and states the cost in Jupiters and Earths.
5. The papers list after the run cites Einstein and Rosen (1935), Fuller and Wheeler (1962) and Morris and Thorne (1988) without links, because the publishers' pages blocked checking on 2026-10-29.
6. The "agree to 12 percent" statement in the header was wrong (the two mass formulas differ by π ÷ 2 = 1.57) and was corrected.
7. After the review the Table 1 note defines dyn/cm² and the joule, and the tutor defines "qubits" (§15).

## Open items
a. The Morris and Thorne paper must be read as text (a library or arXiv-like copy) to confirm the throat shape function chosen here, the tension and the "about one Jupiter" statement.
b. The Fuller and Wheeler paper and the Kruskal relation are from search summaries and memory.
c. The derived total negative mass, −π b₀ c² ÷ (2G), differs by a factor of π/2 from the secondary summary's −b₀ c² ÷ G. The spec's choice is a decision (Decision 6).
d. The Casimir energy formula and Lamoreaux's measurement are from search summaries; the comparison with the surface of the observable universe uses 4.4 × 10²⁶ m for its radius and is to be sourced if kept.
e. A plain official page for exotic matter and the Casimir effect has not been found.

f. No source was read for the tutor's magnifying-glass comparison, its collapsing-bridge comparison or its description of the 2022 quantum-processor "wormhole" (search summaries only).
g. The Einstein–Rosen, Fuller–Wheeler and Morris–Thorne pages could not be fetched (bot challenge, 403), so the papers are cited without links.
h. No plain official page for exotic matter, negative energy or the Casimir effect was found; the introduction defines them in its own words (§29 rule 3(c)).
i. Not checked: narrow widths, other browsers, keyboard use, a real learner, and the progress check mark in the sidebar.

## Added detail: pictures, a words box, links and a field guide (audit, Gravity 7 pass, 2026-12-03)

Built in three stages to `docs/audit/evidence-and-imagination/01-draft-wording.md` after the owner's "all defaults" to the questions of `01-gap-report.md` (and again to the Stage 2 and Stage 3 questions), "both" for the two artist pictures, "Decision A - default. approved", "looks good" on Stage 1, "leave as is" on whether the field guide should collapse, and "update spec and commit". **Not changed:** the approved physics, the two predictions, Pictures 1 to 3, Drawing A, the three tables, tutor points 1 to 6, the four-Part layout, and the controls (Part 2 has no Run button, like the other Evidence experiments: Drawing A follows the setting buttons at once). The owner reviewed the Stage 1 page in the browser; no separate review note of Stages 2 and 3 is recorded beyond "leave as is" and "update spec and commit".

**What changed**
- **Stage 1.** (a) **ESO's "Wormhole" picture** (a folded sheet with a neck, a long arrow round the fold and a short one through the neck) in the introduction, after the mountain-tunnel paragraph; credit "ESO/L. Calçada (CC BY 4.0), via ESO" (ESO's usage page: images are CC BY 4.0 unless noted; this page notes nothing else); a resized copy (1200 x 1200), no other change; marked imagined. (b) **The Bossinas "wormhole travel" art** (digital art for NASA, 1998; public domain as a NASA work; NASA asks to be acknowledged), placed **after the tutor's explanation, not in the introduction**, because Decision 9 rules out a traveller or "portal" in the pictures; its caption says it is not what this page's model draws. (c) **Start over** is visible from the first screen, greyed out until a guess is chosen or a run exists and while a run plays (the rule of 2026-11-07). (d) **The locked-prediction note** after Run.
- **Stage 2.** (a) **A collapsed "Words and formulas" box** above Part 1 with 16 words from the start; **its five formulas (the mass, the tension, the Casimir energy, the shortfall and the closing relation) appear only after Run has finished**, because they would give away Prediction 2 (§12). Their numbers come from `resultsCheckUp()` and `exampleSteps()`. (b) **Links before Part 1:** LIGO Lab's "What are gravitational waves?" and NASA Glenn's Landis abstract (labelled technical); the note that no plain official page was found now covers echoes too (3 December 2026). (c) **After the run:** the APS abstract pages of Fuller and Wheeler (1962) and Einstein and Rosen (1935) are linked ("only the abstract is free"); Morris and Thorne is named with no link. (d) **Tutor point 7's last sentence** now says the abstracts of Fuller–Wheeler and Einstein–Rosen were read, Morris and Thorne's text could not be, and the throat's shape, the tension formula and "about one Jupiter per metre" come from this page's calculation and from secondary summaries.
- **Stage 3.** **A wormhole field guide after the tutor's explanation** (`WormholeFieldGuide.tsx`): eight sections (where the idea came from; **a slider for the simplest throat closing, T from 0 to 0.99, from `throatRadiusFraction`**; why a throat needs negative energy; the Casimir effect and Lamoreaux 1997; the quantum limits of Ford and Roman and Maeda's Planck-scale throat; the echo searches; the 2022 quantum-processor experiment and the debate over it; how to read a wormhole headline, with the art picture), "Where to next" (Experiment 2 by title), "Go deeper" links beside each section and a source note listing what is this page's own and what was not read. The tutor's point 7 ends with a pointer to it. Not collapsible (the owner: "leave as is"), like Gravity 7's.
- **Physics module (`wormholes.ts`, 6 new tests, 45 in the file):** the sourced figures as constants (7 + 2 = 9 qubits; 50 percent more noise hides the signal; Lamoreaux's 0.6 to 6 micrometres and 5 percent; Maeda's ten Planck lengths and -26.5 Planck-mass energies against his "-5.77e-4 g"; the Bayes factor 1.87), a Planck-mass function used only to check Maeda's two figures against each other, and the slider's range; **no existing function changed**. Two deliberate breaks (Maeda's -26.5 to -25.5; the learned qubits 7 to 8) were each caught and restored. Render tests: 15 in `WormholeExperiment.test.tsx`. Whole suite 5,339 tests; type check and build pass.

**Source status (read 2026-12-03 by helper agents; the full papers were not read)**
| Idea | Source | Status |
|---|---|---|
| The two artist pictures | ESO Supernova image page and ESO's usage page; Wikimedia Commons file "Wormhole travel as envisioned by Les Bossinas for NASA.jpg" and NASA's media guidelines | Pages read; **NASA's original page for the Bossinas art was not read** (Commons' own caption calls it "warp drive") |
| The throat pinches off in a finite time; "causality is preserved" | Fuller and Wheeler 1962, APS abstract | Abstract read; full text paywalled. **Closes Open (b) for the closing claim only**; the Kruskal relation and the numbers are still this page's own working |
| A particle as a "bridge" between two sheets | Einstein and Rosen 1935, APS abstract ("Free to Read") | Abstract read; the PDF is a scan with no text |
| The flare-out entails a violation of the null energy condition | Lobo 2016 abstract | Read |
| Negative mass fits general relativity; "still not clear whether bulk negative mass can be manufactured" | Landis (NASA Glenn), NTRS 20200000366, abstract | Read; a technical abstract, not plain language |
| Torsion pendulum; 0.6 to 6 micrometres; agreement with theory "at the level of 5%" | Lamoreaux, *Phys. Rev. Lett.* 78, 5 (1997), APS abstract | Abstract read; later commented on, so the page says "reported" |
| Quantum limits on negative energy; "very improbable" | Ford and Roman 1996 abstract | Read; **not a proof** |
| A Planck-scale wormhole with total negative energy about -26.5 m_P c^2 (-5.77e-4 g) | Maeda 2022 abstract | Read |
| Echo searches (no significant evidence; ln B = 1.87, "not robust") | Wu and others (CC BY 4.0) and Lai and others, abstracts | Re-read; unchanged from Table 3 |
| The 2022 experiment: Sycamore; 7 + 2 qubits; the team's own "No" to having produced a wormhole in ordinary space; noise sensitivity | Caltech INQNET "Wormhole2022" page and Google Research's blog | Pages read; **the Nature paper was not fetched** (login redirect) |
| The debate over the learned model | Weinstein, arXiv:2308.00697, abstract | Read; one author's commentary, an unreviewed preprint; **Kobrin, Schuster and Yao's objections were not read** |
| Plain official page for the Casimir effect, negative energy and echoes | Searched again 2026-12-03 | **None found** (§29 rule 3(c) stays) |

**Closed:** Open (b) for the closing claim (above); Open (g) for Einstein–Rosen and Fuller–Wheeler (their abstract pages are now linked); Open (f) for the 2022 quantum-processor description (now from the team's own page). **The tutor's two comparisons (the magnifying glass and the collapsing bridge) still have no source.**

**Still open:**
- **Morris and Thorne (1988) was not read in any form.** A text copy found by search lives on archive.org; a fetch of it was blocked by the permission classifier and was not pursued, as agreed with the owner ("all defaults": leave it unread and say so on the page). The throat shape, the tension formula and the "about one Jupiter per metre" figure, and the 1.57 gap between the two mass formulas, remain unchecked at the paper (Open items a and c).
- The full text of every paper above, the Nature paper, Kobrin, Schuster and Yao, and Cardoso and Pani's longer review were not read; Physics World's 2011 piece is a trade magazine, not an official page.
- Unsourced items in the guide (flagged on the page as this page's own): the trampoline and torsion-pendulum comparisons, the three headline questions, "Planck length about 10^-35 metres" and "smaller than an atom's nucleus".
- No further images: Google's and Caltech's pictures state no licence. A figure from Wu and others (CC BY 4.0) was not viewed or used (the owner chose no new image).
- Not checked: narrow widths, other browsers, keyboard use of the slider, a real learner; sections 3 to 8 of the guide were not viewed on screen by the agent (render tests cover their text and links).

## Decisions for the owner (each with a default)
1. **Status label.** Open overall; Settled (what the equations say: the simplest throat pinches off; holding one open needs negative energy); no evidence that a wormhole exists. Default: as stated.
2. **The model:** only the simplest open throat (b = b₀² ÷ r, no tides), the Schwarzschild bridge and the Casimir comparison; not rotating, charged or quantum wormholes. Default: yes.
3. **The closing:** drawn from the Kruskal relation with four snapshots, or stated in words and drawn as a sketch. Default: the four snapshots.
4. **Two predictions** (yes/no on crossing; the negative mass for a 1 m throat) with five buttons on a log scale. Default: yes.
5. **Controls:** the throat radius and the Casimir plate gap, as trial values. Default: yes.
6. **The exotic mass formula:** the derived −π b₀ c² ÷ (2G) (1.11 Jupiter masses per metre), the secondary summary's −b₀ c² ÷ G (0.71), or both, said plainly. Default: the derived formula, with the other one stated and the difference explained.
7. **The Casimir comparison** with the surface of the observable universe as a rough illustration. Default: include it, marked illustrative; or leave it out.
8. **What has been looked for:** a table of the echo searches of 2025 and 2026 and a plain note on the 2022 quantum-computer "wormhole". Default: yes.
9. **Safeguard:** every picture says it is a toy shape from the mathematics; no drawing of a traveller or a "portal". Default: yes (`PROJECT.md` §9).
10. **Tutor:** the standard four-step sequence, and it never says that wormholes exist or that they cannot. Default: yes.
11. **Introduction length and links:** long and detailed, to §29; no plain official page for exotic matter and the Casimir effect is recorded under rule 3(c) if none is found. Default: yes.
12. **Title** "Can a wormhole exist?" (does not give away either prediction). Default: keep.
