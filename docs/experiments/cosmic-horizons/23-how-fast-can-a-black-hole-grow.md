# Experiment 23 (Cosmic Horizons): How Fast Can a Black Hole Grow? (The "Little Red Dots")

**Status: PROPOSED by Claude on 2026-10-27 per `CLAUDE.md` §23 Stages 1 to 3, as the twenty-third experiment of the group (`00-group-proposal.md`, Part D, entry 23, marked ◇). Specification APPROVED by the owner on 2026-10-27 ("approve as is", read as all thirteen decisions on their defaults). Step 1 BUILT on 2026-10-27: the physics model and its tests (`src/physics/blackHoleGrowth.ts` and `.test.ts`, 24 tests, checked by ten deliberate breaks; one survived, a linear instead of a log nearest-button comparison, so a test and an export were added). Step 2 BUILT on 2026-10-27: the interface skeleton and introduction (`src/components/BlackHoleGrowthExperiment.tsx`, wired into `src/App.tsx` with a placeholder summary); its wording was APPROVED by the owner on 2026-10-27 ("approved"), after five rounds of changes (see the Implementation Notes, Step 2). Step 3 BUILT on 2026-10-27: the two predictions (Part 1 of `BlackHoleGrowthExperiment.tsx`; Run only records them); its wording was APPROVED by the owner on 2026-10-27 ("approve"). Step 4 BUILT on 2026-10-27: the run (five stages), Picture 1 and Picture 2 with the white guess marks and their captions (`src/components/BlackHoleGrowthPictures.tsx`, and `pictureOne()` and `pictureTwo()` added to the physics module, 30 tests); its wording and the five differences listed in its Implementation Notes were APPROVED by the owner on 2026-10-27 ("approve"). Step 5 BUILT on 2026-10-27: Part 2, "Now try it yourself" (two controls and Drawing A); its wording and the four differences listed in its Implementation Notes were APPROVED by the owner on 2026-10-27 ("approved"). Step 6 BUILT on 2026-10-27: Part 3, the results (`src/components/BlackHoleGrowthResults.tsx`, and `resultsCheckUp()`, `exampleSteps()` and `settingsGrid()` in the physics module, 41 tests); its wording was first read as approved by "commit and go to step 7", and the owner confirmed it on 2026-10-28 ("step 6 wording approved"); the four differences listed in its Implementation Notes were part of that confirmation. Step 7 BUILT on 2026-10-27: Part 4, the tutor (`src/components/BlackHoleGrowthTutor.tsx`); its wording and the four differences listed in its Implementation Notes were APPROVED by the owner on 2026-10-27 ("approved"). Step 8 BUILT on 2026-10-27: the post-run links, the chapter summary and Experiment 22's changed "What's next"; its wording and the three differences listed in its Implementation Notes were APPROVED by the owner on 2026-10-27 ("approved, commit"), and the owner approved updating Experiment 22's specification (difference 3) on 2026-10-28. Step 9 DONE on 2026-10-28: the complete-flow test in Chrome (see the Implementation Notes, Step 9). Step 10 (the final review) DONE on 2026-10-28; its findings were fixed the same day and the owner approved all the wording ("wording approved", 2026-10-28), including the sentence added to the tutor (see the Implementation Notes, Step 10). The owner approved all the differences from the specification on 2026-10-28 ("approve diff"), including the Step 6 ones. Every fact below came from web search results and summaries on 2026-10-27 and was NOT read in its original paper; each must be checked at its source before the wording is approved (§29).**

> **Two changes to the group proposal's entry 23, for the owner's decision (Decisions 1 and 2).** (a) The proposal's example prediction ("10 Suns to 100 million Suns in 700 million years?") is a coin toss with the proposal's own numbers (16.1 growth times of 45 million years is 0.72 billion years, against 0.70), so it would teach nothing. The prediction below uses a real object instead. (b) The proposal says the black holes of little red dots "look surprisingly large". A 2025 *Nature* paper (Rusakov and others) argues the masses may be **about 100 times smaller** than first estimated, which would shrink the problem. The experiment therefore teaches the growth limit itself, which is settled physics, and says plainly that whether little red dots are a problem is **Open**.

## Overview

In Black Holes Experiment 1 the learner saw that a black hole's size follows its mass, and in Experiment 8 that matter falling in releases energy as light. Those two ideas combine into a speed limit. A black hole that feeds gets hot gas swirling around it that shines brightly, and that light pushes outward on the gas still trying to fall in. When the push equals the pull, the black hole cannot feed any faster. This is the **Eddington limit**. It has a surprising consequence: a black hole growing at its limit **doubles in a fixed time**, however heavy it is, so growth is exponential, and a light seed needs a minimum number of doublings to become heavy.

The James Webb Space Telescope (JWST) found, in the first billion years of the universe, many compact, very red sources, the "little red dots", and some show the signs of a growing black hole. One, CAPERS-LRD-z9, is seen as it was at redshift 9.288, when the universe was about half a billion years old, with a black hole estimated at about 38 million Suns (a range of 4.5 to 316 million). The experiment asks three questions:

1. **How fast can a black hole grow at most?** The learner finds the growth time at the limit (tens of millions of years) and sees that mass multiplies by the same factor in each equal span of time.
2. **Is there enough time?** The learner counts the doublings from a seed to 38 million Suns and compares the time they take with the time the universe had.
3. **What does that tell us, and what not?** A seed of ordinary stellar size has too little time at the limit; a heavier seed, a higher efficiency or growth faster than the limit each fixes it, and the sources do not agree which happened. The experiment does not choose.

The model is **the Eddington growth formula and the age of the universe, calculated here, set beside the published object**. It does not model the gas, the cocoon, how seeds form, or mergers.

## Learning Objective

By the end the learner can say, in their own words:

1. Light from the gas falling into a black hole pushes outward on that gas, which caps how fast a black hole can feed (the Eddington limit). The cap grows in step with the mass, so the mass grows by the same factor in each equal span of time (exponential growth).
2. The growth time is set by the share of the fallen mass that is turned into light (the efficiency, from Black Holes 8): a more efficient black hole shines more, pushes harder and grows more slowly.
3. A seed of 10 Suns growing at the limit needs about 15 growth times to reach 38 million Suns, about 0.76 billion years, longer than the half a billion years the universe had at redshift 9.3; a seed of 100,000 Suns needs about 6, about 0.30 billion years.
4. Little red dots are a population found by JWST whose nature is still debated: a growing black hole inside a dense cocoon of gas is one leading reading, and their black hole masses may be much lower than first estimated. A mass from a spectrum has a wide give-or-take.
5. What this shows and what not: the limit is physics; whether any real black hole beat it, or began heavy, is not settled.

## Physical Situation

JWST's spectra of a few little red dots show broad lines of hydrogen, the sign of gas moving fast near a black hole, but the lines' width may come from gas moving fast or from light scattering off electrons in a thick cocoon; the two readings give masses a factor of about 100 apart. CAPERS-LRD-z9 is the most distant of these at z = 9.288.

## Physics Model (`src/physics/blackHoleGrowth.ts`, to be written)

| Part | What it computes | Source |
|---|---|---|
| **Eddington growth time** | t_Edd = σ_T c ÷ (4π G m_p) ≈ 0.45 billion years; mass grows as M(t) = M₀ exp[(1 − ε) ÷ ε × t ÷ t_Edd], so one e-folding takes t_growth = ε ÷ (1 − ε) × t_Edd: **50 million years at ε = 0.10** (45 million if the (1 − ε) is dropped; see Decision 3) | textbook; worked by hand 2026-10-27, **to be checked** |
| **Efficiency** | ε = share of the fallen mass-energy radiated; Black Holes 8 gives about 5.7 percent for a non-spinning and up to about 42 percent for a maximally spinning black hole (reused) | Black Holes 8 |
| **Time to grow** | t = t_growth × ln(M_final ÷ M_seed): from 10 Suns to 38 million, ln(3.8 × 10⁶) = 15.1, so 0.76 billion years at ε = 0.1; from 10⁵ Suns, ln(380) = 5.9, so 0.30 billion years | arithmetic; by hand |
| **Age of the universe at redshift z** | reused from Cosmic Horizons 5's `ageAfterBigBangYears` (Planck values): about 0.52 billion years at z = 9.288 | Experiment 5's module |
| **Mass reached** | M = M₀ exp(t ÷ t_growth) for a seed that starts feeding at a chosen age | arithmetic |
| **Real object** | CAPERS-LRD-z9: z = 9.288; log(M ÷ M☉) = 7.58 ± 0.15 (about 38 million), range 4.5 to 316 million. Held as data | arXiv:2505.04609 abstract and summaries |
| **Answers** | the predictions' answers, nearest-button helpers and the tutor's marks | arithmetic |

The module invents no new physics. **Not modelled** (the page must say so): the gas and the cocoon, how the light is trapped, super-Eddington feeding (stated as a possibility), how seeds form (direct collapse, dense clusters, early stars), mergers of black holes (Experiments 18 to 20), the black hole's spin changing ε as it grows, and the mass uncertainty's origin. **Assumed and unsourced:** that a seed begins feeding at a given age (the controls expose it); this is a choice, not a measurement.

## Learner Controls ("Now try it yourself", trial values)

1. **Seed mass** (four buttons: 10, 1,000, 100,000 and 1 million Suns). The seeds are trial values, not claims about real seeds.
2. **Efficiency** (three buttons: 5.7 percent, 10 percent and 40 percent, from Black Holes 8's range).

Drawing A shows the trial seed's mass on a log ruler as it grows to the mass of CAPERS-LRD-z9, with the time it takes beside the time the universe had. It says its numbers are trial values.

## Prediction Activity (§12, §14 "Predictions and the Real Results")

1. **A black hole of 10 Suns feeds at the Eddington limit, all the time, with 10 percent efficiency. How long does it take to reach 38 million Suns?** Five buttons on a log scale: about 3 million years, about 30 million, about 300 million, about 800 million, about 8 billion. Answer: about 760 million years (the calculation gives 0.76 billion; the buttons are balanced so the nearest is "about 800 million"). Drawn as a white mark on a log ruler of times, beside the age of the universe at z = 9.288 (Picture 1).
2. **What is the smallest seed, in Suns, that could reach 38 million Suns in the time the universe had if it started feeding when the universe was 100 million years old?** Five buttons on a log scale: about 10, 1,000, 30,000, 1 million, 10 million. Answer: about 8,300 Suns (the module's figure; the first draft's "about 40,000" was wrong). The buttons were rebalanced in Step 1 to about 10, 300, 10,000, 300,000 and 10 million Suns, so that the answer, "about 10,000", sits in the middle. Drawn as a white mark on a log ruler of seed masses (Picture 2).

The guesses are drawn in white on the real pictures and never change them; the tutor marks each in its explanation only (§12, §13). 

## Experiment Behavior

### Introduction (to be drafted for the owner's approval after the specification is approved)
Outline: Black Holes 1 and 8 recalled; light pushing on gas, with a daily-life comparison (a crowd pushing through a door while someone pushes back: the harder it shines, the harder it is to feed); what exponential growth is (a bacterium dividing at fixed intervals; money with compound interest); what JWST found, and what a little red dot is; what redshift means for time (Cosmic Horizons 5); the learner's job; that the predictions never change the real pictures; the assumptions. Terms defined before use: *Eddington limit*, *efficiency*, *seed*, *e-folding / growth time*, *little red dot*, *cocoon*, *broad line*, *redshift*. Held back until after the run: both predictions' answers (§12). A "Want to know more?" list (§29): plain official pages (NASA or ESA or STScI on JWST and black holes), the discovery papers after the run.

### Display
1. **Picture 1, the clock for growth:** a log ruler of times from a million years to ten billion years, with the growth time, the time to reach 38 million Suns from 10 Suns, and the age of the universe at z = 9.288, and Prediction 1's white mark.
2. **Picture 2, the seed ruler:** a log ruler of masses from 1 Sun to 316 million Suns with the seed sizes, CAPERS-LRD-z9's mass and its published range, and Prediction 2's white mark.
3. **Drawing A (follows the controls):** the trial seed's growth, time taken and the verdict "fits / does not fit the time the universe had".
Each picture has a "How to read this diagram" caption with look-at / what-it-means / why-it-matters items (§14, §29) and a "Where the real picture comes from" line.

### Run
Five stages: the black hole and the push of light; the doubling time; the count of doublings; the clock of the universe; the real object. Guesses appear once the feature beside them is drawn.

### Results (neutral, then explained by the tutor)
A check-up table (growth time and time to 38 million Suns against the universe's age; the object's mass against its published range), then two more tables (steps from the limit to the time; what other efficiencies and seeds would give), each with a "What this table tells us" note (§14). The predictions beside the results, tagged on the row. No "right" or "wrong".

### Tutor (Part 4)
Predict, observe, compare, explain (§13): why light caps feeding; why the cap grows with mass; why doublings are the unit; what a heavier seed, a higher efficiency or faster-than-limit feeding would each change; why a mass from a spectrum can be off by a factor of 100; what is not settled.

## Expected Observations
t_growth about 50 million years at 10 percent; 10 Suns to 38 million Suns takes about 0.76 billion years against the universe's 0.52 billion at z = 9.288; a seed of 100,000 Suns takes about 0.30 billion.

## Expected Learner Understanding
That a speed limit on feeding turns "how heavy" into "how many doublings, and how long"; that tension appears only if the seed is light and the black hole is heavy; and that a fast-growth claim rests on a mass estimate with a large give-or-take.

## New Concepts Introduced
Eddington limit, accretion efficiency, growth (e-folding) time, black hole seed, little red dot.

## Relationship to Previous Experiments
Black Holes 1 (size and mass), 8 (energy released, efficiency), 9 (a star's end, one route to a seed); Cosmology 6 and this group's Experiment 5 (the age of the universe, redshift, the earliest galaxies); Experiments 18 to 20 (mergers, a rival way to grow); Experiment 1 (give-or-take).

## Relationship to Later Experiments
Experiment 24 is unrelated (an orbit); this is the last of the group's black hole experiments.

## Required Physics Tests (each must fail when the module is deliberately broken)
1. t_Edd = 0.45 billion years (± 0.01), worked separately in SI units from σ_T, c, G and m_p.
2. t_growth at ε = 0.10 is 50 million years (± 1); at 5.7 percent it is shorter, and at 40 percent longer (ε ÷ (1 − ε) is rising in ε).
3. Time to grow from 10 to 38 million Suns is 0.76 billion years (± 0.02); from 10⁵ Suns it is 0.30 billion years (± 0.01).
4. Doubling the seed removes exactly one ln 2 growth time; the mass multiplies by the same factor in equal spans of time.
5. The age of the universe at z = 9.288 matches Experiment 5's module (about 0.52 billion years).
6. The smallest seed that fits is the inverse of the growth formula (a round trip: grow it for the time and get 38 million).
7. The nearest-answer helpers pick the closest button on a log scale.
8. The published object is held as listed (z = 9.288; log M = 7.58 ± 0.15; range 4.5 to 316 million).
9. The verdict "fits / does not fit" changes at the boundary seed and not before.
10. The module does not change when predictions change (separation, §9, §14).

## Sources (checked 2026-10-27, search results and summaries only; none read in full)
| Source | What it was used for | Status |
|---|---|---|
| CAPERS-LRD-z9, arXiv:2505.04609 | z = 9.288; broad Hβ; log M = 7.58 ± 0.15; range 4.5 to 316 million | abstract through summaries |
| "Little red dots as young supermassive black holes in dense ionized cocoons", *Nature* (s41586-025-09900-4) | electron-scattered broad lines; masses of 10⁵ to 10⁷ Suns, about 100 times lower than earlier estimates | summary |
| "Overmassive black holes and little red dots naturally form in simulations", *Nature* 2026 (s41586-026-10985-8); ScienceDaily, September 2026 ("growing at incredible speeds") | a rival reading: fast growth from heavy seeds | titles and summaries only |
| "Little Red Dots: The Assembly of Early Supermassive Black Holes in the JWST Era" (arXiv:2601.00089); "The Little Red Dots Are Direct Collapse Black Holes" (arXiv:2601.14368) | the debate | titles and summaries only |
| Scientific American "black hole stars" | the "black hole star" reading | title and summary |
| NASA, ESA and STScI plain pages on the Eddington limit, JWST and black holes | the "Want to know more?" list | **not yet found or fetched** |

## Facts that may change (§29)
| Fact | Why it may change |
|---|---|
| CAPERS-LRD-z9's mass and range | later spectra may revise it, and the cocoon reading may lower it |
| "little red dots' nature is debated" | a consensus may form |
| "the most distant broad-line object" | a more distant one may be found |
| the efficiency and Eddington time | textbook values, to be checked |

## Open items
a. No paper was read in full; all numbers come from summaries.
b. The 0.45 billion years, the (1 − ε) factor, the efficiency range, and the seed-start age are textbook or chosen values with no source read.
c. The 2026 *Nature* simulation and the September 2026 report were seen only by title and summary and may bear on the status label.
d. Plain official pages for the Eddington limit and for little red dots are to be found and fetched (§29 rule 3).
e. The mass of CAPERS-LRD-z9 depends on the reading of its lines; the page must say that "the mass is the reading under one assumption".

## Decisions for the owner (each with a default)
1. **Anchor and status label.** Keep the physics of the growth limit as the core, use CAPERS-LRD-z9 as the real object, and label the experiment: Settled (the Eddington limit and exponential growth); Strong evidence (JWST sees growing black holes very early); Open (whether any broke the limit or started heavy, and what little red dots are). Default: as stated.
2. **Change the proposal's prediction** (10 to 100 million Suns in 700 million years, a toss-up) to the two predictions above. Default: yes.
3. **Growth time:** use ε ÷ (1 − ε) × 0.45 billion years (50 million years at 10 percent) and say that some texts quote 45 million. Default: yes.
4. **Controls:** seed mass and efficiency, as trial values; no control for super-Eddington feeding. Default: yes.
5. **Two predictions** with five buttons each, balanced on a log scale. Default: yes.
6. **Pictures:** two pictures and one drawing. Default: yes.
7. **Results:** a check-up and two more tables; no table of trial values. Default: yes.
8. **Seed-start age** of 100 million years, stated as a choice and not a measurement. Default: yes.
9. **A 2026 search** for newer results is repeated before the wording is approved. Default: yes.
10. **Tutor:** the standard four-step sequence. Default: yes.
11. **Introduction length and links:** long and detailed, to §29. Default: yes.
12. **Title** "How fast can a black hole grow?" (does not give away either prediction). Default: keep.
13. **Whether to build it at all.** The group proposal marked this ◇ (drop first), and the "little red dots" nature is still debated. Default: build it, with the status label above.

> **Differences from the specification: all approved by the owner on 2026-10-28 ("approve diff"),** the lists under every step's Implementation Notes below (Steps 1, 4, 5, 6, 7, 8 and the Step 9 and 10 findings as fixed).

## Implementation Notes (Step 1, 2026-10-27)

The physics model is built (`src/physics/blackHoleGrowth.ts`, 24 tests). Differences from the specification, for the owner's approval:

1. **Prediction 2's buttons** are 10, 300, 10,000, 300,000 and 10 million Suns (the draft had 10, 1,000, 30,000, 1 million and 10 million, which put the answer off-centre). Its answer is 8,284 Suns, button "about 10,000".
2. **The 40 percent efficiency** is held as a trial value; Black Holes 8's own function is reused only for the non-spinning 5.7 percent. The limit for a black hole spinning as fast as possible, 1 − 1/√3 = 42.3 percent, is a hand value (to be checked), and Black Holes 8's slider stops at spin 0.99, which gives less.
3. **A finding the specification did not have.** The universe's age at z = 9.288 is 0.522 billion years, so a seed that starts feeding at 100 million years has 0.422 billion years. At **5.7 percent efficiency a 10-Sun seed does fit (414 million years needed)**, by a margin of 2 percent; at 10 percent it needs 758 million years (does not fit), and at 40 percent even a million-Sun seed does not fit (1.09 billion years). Drawing A will show this, and the tutor must not say that a stellar seed "cannot" reach the mass. This is a model result (the efficiency of a non-spinning black hole, no mergers, constant feeding at the limit), not a measurement.
4. **Prediction 1's answer** is 0.758 billion years, button "about 800 million".
5. The module's age of the universe is Experiment 5's function, so it is the Planck-value age (0.522 billion years), not the 0.5 the introduction may round to.

## Implementation Notes (Step 2, 2026-10-27)

Built: the title, the status line, the introduction (question, how a black hole feeds, the speed limit with a crowd-at-a-doorway comparison, exponential growth with a bacterium comparison, seeds, what JWST found, what is debated, the learner's job, "What your guesses do" per §14, and what is and is not modelled), a collapsed "Words and formulas" panel of twelve entries, and a "Want to know more?" list with two links. No predictions, run, pictures, controls, results, tutor or summary yet.

1. **Held back until after the run (§12):** NASA's Chandra page on a black hole growing faster than the limit (it gives a plain definition of the Eddington limit, but also says a conventional seed is "less than a hundred Suns", which hints at Prediction 2), and all papers. A `?` for the owner: the Chandra page could instead be listed before the run for its plain definition of the limit.
2. **Pre-run links (fetched 2026-10-27):** NASA's "Black Holes" page (loads; says nothing about how black holes grow, so it serves only as general background) and NASA's January 2025 "Newfound galaxy class may indicate early black hole growth, Webb finds" (loads; what little red dots look like, and that some show signs of growing black holes).
3. **Source status of the introduction's claims:** the Eddington limit's plain description agrees with the NASA Chandra page; the light-pushes, crowd and bacterium comparisons, the disc of swirling gas, the infrared and look-back-time sentences, and "seeds from a massive star's collapse would be tens of Suns" have no source read; JWST's launch month (December 2021) and "first observing in 2022" are from memory and a search summary; "masses could be much smaller" is from the Nature 2025 title and summary only.
4. **Checked:** the type check and all 1,679 tests pass; the page renders in Chrome at the local address; the pre-run text does not contain either answer (0.76, 760, 8,300, 50 million were searched for). Not checked: narrow widths, other browsers, keyboard, a real learner.

**Changes made to the Step 2 wording at the owner's request (2026-10-27), all approved:**
5. "Feed" is defined in the first paragraph (taking in gas, called accretion), and the status line says "take in gas, and so grow".
6. "Light pushes" no longer says the Sun's push can be felt on the skin (it cannot; one feels warmth): light carries a small push, too small to feel from the Sun, but enough to drive a spacecraft with a mirror sail.
7. The speed-limit passage was rewritten twice: five numbered steps (the pull stays the same; more gas, a brighter glow; a brighter glow, a bigger push; the push grows with the gas supply and the pull does not; beyond that the push wins), then the doorway comparison and the Eddington limit's name, stressing that what is limited is how brightly the gas can shine before it pushes the rest away.
8. A new "Efficiency" paragraph with a made-up worked example (a cap of 10 kg's worth of light a year: 10 percent efficiency lets 100 kg in and keeps 90; 50 percent lets 20 kg in and keeps 10) and a fire comparison.
9. "Nothing is burning" (no surface, no fusion; the gas glows because falling in heats it, like a meteor) was added to the first paragraph and to the Words panel's "Accretion" entry, and the lead-in notes that the hot gas has its own pressure but the limit is about the light's push.
Still without a source: the light-pushes, solar-sail, doorway, fire and meteor comparisons, the made-up example, and the claim that the limit counts only the light's push (NASA's Chandra page says "radiation pressure balances the black hole's gravity").

## Implementation Notes (Step 3, 2026-10-27)

Built: Part 1 with the two predictions (five buttons each, from the module's `TIME_CHOICES` and `SEED_CHOICES`), a "What we are about to do" lead, and Run, which only records the guesses (no run, pictures or white marks yet; those are Step 4).

1. **Wording of Prediction 1:** a black hole of 10 Suns feeds at the Eddington limit all the time, at 10 percent efficiency; how long to reach about 38 million Suns, the estimated mass of CAPERS-LRD-z9?
2. **Wording of Prediction 2:** a seed begins to feed when the universe is 100 million years old, at the limit, at 10 percent; CAPERS-LRD-z9 is seen when the universe was about 520 million years old, so it has about 420 million years; about how small can the seed be? The three numbers (100, 520 and 420 million years, and 38 million Suns) come from the module and are rounded for display. The 520 million and 420 million were not in the specification's wording (the introduction says "about half a billion"); they are needed to pose the question.
3. **Neither prediction's wording gives an answer.** Searched for 758, 8,284, 8,300, 0.76 and "doublings" on the page: none found. The "50 million" growth time is not on the page either.
4. **Checked:** the type check is clean; in Chrome the Run button is disabled until both are chosen, a chosen button is marked, Run records them and Start over clears them. Not checked: narrow widths, other browsers, keyboard.

**Change made to the wording at the owner's request after Step 3 (2026-10-27), approved:** "turned into light" was replaced everywhere (the Efficiency paragraph of the introduction, the Words panel's "Efficiency" entry and Prediction 1). The gas is not converted into light: it is swallowed, and on the way in it gives out some of its stored energy (E = mc²), because falling makes it speed up, rubbing heats it, and hot gas glows; efficiency is how much of that stored energy is given out as light. The worked example says "light that carries the energy of 10 kilograms". Without a source read: the rubbing-heats-the-gas and hot-gas-glows explanations.

## Implementation Notes (Step 4, 2026-10-27)

Built: the Run button starts a five-stage run (stage timer 2,600 ms, presentation only); Picture 1 (panel A: a sketch of a black hole with a glowing gas disc, a violet arrow for gravity and a yellow arrow for the light's push, and from stage 2 a staircase of bars for the mass after 0 to 5 growth times; panel B, from stage 3: a log ruler of times with one growth time, the time needed, the universe's age at the object, the imagined start of feeding and the time available, and the white "YOUR GUESS" for Prediction 1); Picture 2 (stage 5: a log ruler of masses with the object's estimated mass and range, the smallest seed, a 10-Sun seed and the white "YOUR GUESS" for Prediction 2); a "How to read" caption under each, with a worked moment, "Look at / What it means / Why it matters" items and a "Where the real picture comes from" line. The module gained `pictureOne()`, `pictureTwo()` and ruler ticks (6 tests, five deliberate breaks all caught). The experiment now takes `onComplete`.

Differences from the specification, for the owner's approval:
1. **The staircase** (panel A of Picture 1) was not in the specification, which had only the time ruler; it was added to show "the same factor each time" before the ruler is used.
2. **Picture 1 has a sketch panel A and a ruler panel B, and Picture 2 is a ruler only**, as the specification said; the specification's "Drawing A" is still to come (Step 5).
3. **The pale cyan band** (the time available, 422 million years) is calculated from the 100-million-year start, which is imagined for the question and drawn in pink.
4. **Stage names:** 1 A black hole feeds; 2 Growth that multiplies; 3 How long to reach the mass; 4 The clock of the universe; 5 The black hole of CAPERS-LRD-z9 and the smallest seed.
5. **Not yet built:** the "Now try it yourself" part, the results, the tutor, the post-run links (including NASA's Chandra page, held back since Step 2) and the chapter summary.

**What was checked.** In Chrome: all five stages draw in order; the white marker moved with the guess (3 million years against 8 billion years, 10 Suns against 10 million Suns) and every real dot stayed in the same place; the YOUR GUESS box shows each guess; Start over clears the pictures. The type check is clean and all tests pass. Two layout faults found in the browser were fixed (a clipped "1,484 Suns" and the stair-step title, and labels that the lines crossed on the time ruler). **Not checked:** narrow widths, other browsers, keyboard use, a real learner, and the captions read line by line by the owner.

**Unsourced:** the 450-million-year Eddington time and the formula behind it (textbook), the 10 percent efficiency (a choice), and the claim that the black hole's range of 4.5 to 316 million Suns comes from one reading of a spectral line.

## Implementation Notes (Step 5, 2026-10-27)

Built: Part 2, shown once the run is complete: a lead paragraph (what the learner does, and that the real pictures do not change and the two guesses do not change this drawing, only the two settings do, §14), a paragraph saying these are trial values (pink, imagined), two controls (seed: 10, 1,000, 100,000 and 1 million Suns; efficiency: 5.7, 10 and 40 percent, each with a short label) and Drawing A with its caption. The module's `trialPicture` gained the age at which the trial seed reaches the object's mass, its position, the fixed marks, and how late or early it is (4 new tests, four deliberate breaks all caught). Both controls start on Picture 1's own values, so the pink dot starts on the dashed line.

Differences from the specification, for the owner's approval:
1. **Drawing A is a ruler of the age of the universe**, with the age at which the trial seed reaches the mass (pink dot), the age at which CAPERS-LRD-z9's light left (solid cyan line), the imagined start (pink line), the time available (pale band) and Picture 1's black hole (dashed cyan line). The specification described the trial seed's mass on a log ruler growing to the object's mass, with the time taken beside the time the universe had. The age ruler shows "in time or too late" at a glance and reuses Picture 1's time ruler.
2. **Four text lines under the ruler** give the seed, the efficiency, one growth time, the growth times and doublings, the time needed against the time available, and a verdict ("in time" or "too late", with how many years before or after). The verdict states a fact of the model and is not a conclusion about real black holes.
3. **Efficiency labels:** 5.7 percent "(a black hole that is not spinning)", 10 percent "(the value used above)", 40 percent "(near the most that a spinning black hole can give)", pointing back to Black Holes Experiment 8, which defines spin; this page does not define "spinning" itself.
4. **A finding to bring to the tutor:** at 5.7 percent a 10-Sun seed does reach the mass in time (514 million years, against the object's 522), and at 10 percent it is too late (858 million); at 40 percent nothing in the control fits. The page states the numbers and not a conclusion; the tutor will have to say that a stellar seed is not ruled out by this model.

**What was checked.** In Chrome: Part 2 appears only after the run; all 12 control settings (4 seeds by 3 efficiencies) gave the age shown in the pink box and the verdict ("in time" or "too late") that a separate calculation in the page gives, with the Eddington time computed from the constants; Drawing A read cleanly after two layout fixes (a clipped verdict line, an axis note over the band). The type check is clean and all tests pass. **Not checked:** narrow widths, other browsers, keyboard use, a real learner, and the owner's reading of the wording.

## Implementation Notes (Step 6, 2026-10-27)

Built: Part 3, shown once the run is complete: a lead paragraph ("These tables never change with your guesses or settings"); a "Where this stands" card (Settled, Strong evidence, Open); a block that shows each guess again with the table rows where its number is, not marked; a "How to read these results" paragraph; and three tables, each with a "What this table tells us" note (what it is, what it means with the real numbers, why it matters, how sure the numbers are). **Table 1, the check-up,** has six rows: the time for 10 Suns against the time available (More: 1.8 times); the age of the universe at the object against "about half a billion years" (The same, to the nearest 100 million years); the smallest seed against the 10-Sun seed (More: about 828 times heavier); the Eddington time against "about 450 million years" (The same, to the nearest 10 million years); the object's mass against the authors' range (Inside the range); and the time for 10 Suns to reach the two ends of that range (More at both ends: 1.5 to 2.0 times). **Table 2** gives the steps from the Eddington time to the time needed for Picture 1's black hole. **Table 3** gives the time for every seed and efficiency of the control, with "in time" or "too late". The guesses are tagged on the rows (Prediction 1 on Table 1 row 1, Table 2 "Time needed" and Table 3's 10-Suns row; Prediction 2 on Table 1 row 3). There is no table of the learner's own settings (Decision 7).

The module gained `compareToReference` (says "the same" only when the value rounds to the reference at the reference's own precision, so no cut-off is invented, §14) and `placeInRange`, with 7 new tests (five deliberate breaks, all caught).

Differences from the specification, for the owner's approval:
1. **Table 1 has six rows,** not the two groups the specification named; the last two rows (the object's mass against its range, and the time for 10 Suns at the two ends of the range) were added because the range is the weak link and the learner should see that the comparison with the time available holds over the whole range.
2. **Table 3 is a fixed grid** of every seed against every efficiency of the control (the specification said "what other efficiencies and seeds would give"). It does not follow the learner's settings.
3. **Two references are from search summaries,** not pages read: "about 450 million years" for the Eddington time, and "about half a billion years" for the age of the universe at the object. Both are stated as such in the table.
4. **No verdict.** The notes state numbers and comparisons; why a higher efficiency makes growth slower, what a heavy seed or faster feeding would change, and what the table does and does not say about real black holes, are left to the tutor.

**What was checked.** In Chrome: Part 3 appears only after the run; all three tables show the expected numbers (Table 1's six rows, Table 2's thirteen steps, Table 3's twelve cells agree with Drawing A's separate calculation of Step 5); the guesses are tagged on the right rows; the type check is clean and all tests pass. **Not checked:** narrow widths (the tables scroll sideways), other browsers, keyboard use, a real learner, and the owner's reading of the wording.

## Implementation Notes (Step 7, 2026-10-27)

Built: Part 4, shown once the run is complete, with a lead (three questions, no verdict until the learner has replied, then the explanation) and a tutor in the group's pattern. **Observe:** the learner is asked what the staircase of bars, the time needed against the time available, and the smallest seed against the 10-Sun seed show. **Compare:** the learner is pointed to the white marks and to Tables 1 to 3, and told that no verdict will be given yet. **Conceptual question:** would the speed limit be higher, lower or the same if the black hole were twice as heavy, and why. **Explanation** (shown only after the third reply): the two predictions marked "matched" or "did not match" (in the explanation only, the owner's choice for the group), then seven numbered parts: (1) why the limit rises with the mass and growth multiplies; (2) why a higher efficiency means slower growth; (3) why the seed's mass matters so much; (4) what the comparison shows and what it does not; (5) what might change the answer and why sources disagree; (6) how sure we are; (7) what was shown and what was not. Every number comes from the physics module (the only typed values are the bacterium dividing every hour and its million after 20 hours). Completing the explanation calls `onTutorComplete`, which App saves as "explained".

Differences from the specification, for the owner's approval:
1. **The conceptual question** is about how the limit changes with the mass (not in the specification's outline, which listed topics but no question).
2. **Part 4 on a seed of 10 Suns is stated carefully.** At 5.7 percent efficiency a seed of 10 Suns is in time by 8 million years (414 against 422); at 10 percent it is too late; at 40 percent no seed in Table 3 is in time; even at the lowest published mass it needs 652 million years; and if the mass were 100 times lower than the estimate (one reading of the spectrum) it would need 528 million years, still more than the time available. The tutor says the calculation neither shows that a stellar seed could not have grown this big nor that it could.
3. **Part 5 lists four proposed ways round the problem** (a heavier seed, feeding faster than the limit, mergers, lower masses from the cocoon reading) and says none is settled and that this page models none; it names NASA Chandra's report of a black hole feeding at about 2.4 times the limit.
4. **Not in the specification's outline:** the explanation of why the limit rises with mass (gravity and the push both scale with the mass), which the conceptual question needs.

Source status of the tutor's claims: the 2.4 times figure is from a fetched summary of NASA's Chandra page, not read at the page; "gravity scales with the mass so the limit rises with it" and the doorway, fire and bacterium comparisons have no source read beyond the plain NASA definition; the four proposed routes come from titles and summaries of arXiv:2601.14368, arXiv:2601.00089, the Nature 2025 and 2026 papers and NASA's Webb page; "about two orders of magnitude lower" is from the Nature 2025 summary.

**What was checked.** In Chrome: the tutor appears only after the run; all three questions were answered and the explanation appeared; no "matched" or "did not match" appeared before the explanation; two prediction pairs (both matched, and neither matched) gave the right marks against the module's answers (about 800 million years, about 10,000 Suns); the "explained" progress flag was saved; the explanation has all seven parts. One rounding fault found in the browser (4.5 million Suns showing as 5 million) was fixed. The type check is clean and all tests pass. **Not checked:** the other 23 prediction pairs (only 2 of 25 were run), narrow widths, other browsers, keyboard use, a real learner, and the owner's reading of the wording.

## Implementation Notes (Step 8, 2026-10-27)

Built: (1) **"The papers and pages behind these numbers,"** listed after the run at the end of Part 3 (five items, six links), each with what it is and how much of it was read: the CAPERS-LRD-z9 discovery paper (arXiv:2505.04609; abstract read: z = 9.288, log M = 7.58 ± 0.15, conservative range 6.65 to 8.50, which is the 4.5 to 316 million Suns); the Rusakov and others cocoon paper (arXiv:2503.16595, published in Nature; abstract read: masses of 10⁵ to 10⁷ Suns, two orders of magnitude lower); NASA's and ESA's June 2026 pages "Webb finds strongest evidence yet for black hole stars" (GLIMPSE-17775; NASA's page says masses need not be as high; read in summary); NASA's Chandra page on a black hole with tremendous growth (the plain account of the Eddington limit and a black hole at about 2.4 times it; read in summary; held back until after the run because it hints at Prediction 2); and Pacucci, Ferrara and Kocevski's direct-collapse proposal (arXiv:2601.14368; abstract read). All eight links of the page (two before the run, six after) returned HTTP 200 on 2026-10-27. (2) **The chapter summary** in `src/App.tsx` (`blackHoleGrowthSummary()`), one paragraph, every number read from the physics module; it appears only after the learner reaches the tutor's explanation. (3) **Experiment 22's "What's next"** now points to this experiment ("…how fast one can grow… Was there enough time?"), without giving away either prediction. This experiment's own "What's next" stays "None yet, because Experiment 24 has no approved specification."

Differences from the specification, for the owner's approval:
1. **Two papers are not linked:** the 2026 *Nature* paper "Overmassive black holes and little red dots naturally form in simulations" and the Nature 2025 page itself (the arXiv copy of the Rusakov paper is linked instead), because both Nature pages redirect to a sign-in wall that could not be read; and the arXiv review "Little Red Dots: The Assembly of Early Supermassive Black Holes in the JWST Era" (arXiv:2601.00089), which was not fetched.
2. **The summary says plainly** that the calculation neither shows that a seed from a single star could not grow this big nor that it could, and that the model leaves a seed of 10 Suns only barely in time at 5.7 percent efficiency.
3. **Experiment 22's specification (APPROVED to update, and updated, 2026-10-28)** (item 11 of its Implementation Notes) still says that its "What's next" stays "None yet"; the code now points here. The owner has not yet approved updating that specification (§28.2).

**What was checked.** In Chrome: no source link appears before the run; after it, all six post-run links are present; the chapter summary and "What's next" appear only after the third tutor reply (checked from a cleared progress state); the summary's numbers match the module (522, 758, 422, 8,284 and 414 million years). The type check is clean and all 1,696 tests pass. **Not checked:** Experiment 22's "What's next" as displayed (only the code was changed), narrow widths, other browsers, keyboard use, a real learner, and the owner's reading of the wording.

## Implementation Notes (Step 9, 2026-10-28)

The complete-flow test in Chrome (localhost:5173, the stage timer shortened to 40 ms for speed; the page was driven by script, with the tutor's text box filled by script).

**What was checked, and passed:**
- All 25 prediction pairs (5 × 5): each runs to "Run complete", the tutor goes through its three steps (a reply is needed at each) to the explanation, nothing is marked "matched" or "did not match" before the explanation (0 early marks in 25 runs), the marks in the explanation are correct for all 25 (Prediction 1 matches only for "about 800 million years", Prediction 2 only for "about 10,000 Suns"), and the chapter summary appears after the third reply in all 25.
- The white "YOUR GUESS" boxes: for all 5 buttons of each prediction the box text is the learner's choice, and the white marker moves with the guess (Picture 1 panel B at x = 93, 172, 253, 332, 413; Picture 2 at x = 97, 217, 337, 388, 508 in the drawing's own units).
- All 8 settings of Part 2 (seeds of 10, 1,000, 100,000 and 1 million Suns; efficiencies of 10 and 40 percent) against a separate calculation written outside the module (own Thomson, c, G, proton mass; own numerical integration for the age at z = 9.288; 0.522 billion years): one growth time 50.1 and 300.3 Myr; time needed 758, 528, 297, 182 Myr at 10 percent and 4,550, 3,167, 1,784, 1,093 Myr at 40 percent; fits in time only for 100,000 and 1 million Suns at 10 percent; the smallest seed 8,284 Suns. Every number on the page agrees. Drawing A's "reaches the mass when the universe is N Myr old" is 100 Myr plus the time needed, as it should be.
- No console errors or warnings; `tsc --noEmit -p tsconfig.app.json` passes; the 41 physics tests pass.
- Picture 2 was looked at in a screenshot: the orange mass band, the cyan and violet dots and the white guess arrow and box are drawn and labelled.

**Faults found, all three FIXED on 2026-10-28 at the owner's request** (the status line no longer says the page is unfinished; the two stale comments were removed; the guess arrow in Picture 2 is now drawn behind the tick labels, so "10 million" stays readable, checked in a screenshot):
1. **Stale sentence after the run:** the run's status line still says "The rest of the page is built in later steps." (`BlackHoleGrowthExperiment.tsx`, line 327), although everything is now built. It should be reworded.
2. **Stale code comments:** a header comment in `BlackHoleGrowthExperiment.tsx` (line 26) still says there is no chapter summary or post-run links, and `App.tsx` (line 996) has a "Placeholder" comment above the finished summary.
3. **A white guess arrow crosses a tick label** in Picture 2 when the guess is "about 10 million Suns" (the arrow passes over the "10 million" label). Seen at one size only.

**Not checked:** narrow widths (the browser viewport was about 1,295 × 595), other browsers, keyboard use, a real learner; the pictures for the other nine guesses were checked by their text and marker positions, not by eye; the Chrome extension disconnected once during the test and was reconnected.

## Implementation Notes (Step 10, final review, 2026-10-28)

Compared against the specification, `CLAUDE.md` §12, §14 and §29, and the page's whole learner-facing text, read in Chrome after a full run.

**Checked and in line with the specification:**
- All ten required physics tests exist (41 tests in the module's file); the full suite passes (79 files, 1,696 tests), `tsc --noEmit -p tsconfig.app.json` is clean and `npm run build` succeeds.
- §12: nothing is marked before the tutor's explanation (0 early marks in 25 runs); the collapsed "Words and formulas" panel contains none of the predictions' answers (758, 8,284, 414, 15.2, 800 million, 10,000 Suns); the pre-run links give nothing away, and the papers are listed after the run.
- §14 and §29: every picture and Drawing A has a "How to read" caption with the three-part "what to look for" items and a "Where the real picture comes from" line; the results have a check-up (Table 1), a "What this table tells us" note under each table, the predictions beside the results (tagged, unmarked), and a "How sure the numbers are" line; the introduction says that the guesses never change the pictures and tables.
- Links: all 8 on the page returned HTTP 200 on 2026-10-28 (two arXiv papers, a third arXiv paper, ESA Webb, three NASA pages and one NASA Chandra page).
- Every control setting was checked against a separate calculation: the 8 settings at 10 and 40 percent in Step 9, and the 4 settings at 5.7 percent now (growth time 27 Myr; 414, 288, 162 and 99 Myr needed, all in time; 8, 134, 260 and 323 Myr before the age of the object). Step 9 had missed the 5.7 percent button.
- A repeat search on 2026-10-28 (one standard search) found no result newer than the pages already listed.

**Findings for the owner's decision. On 2026-10-28 the owner asked for findings 1 to 4 and 5 to be fixed ("add the sentence, fix the small ones, commit"); all are FIXED as described under each. Finding 6 (Experiment 22's specification) was settled on 2026-10-28: the owner approved updating it, and it is updated.**
1. **The discovery paper reads the same numbers the other way, and the page does not say so.** The abstract of arXiv:2505.04609 (fetched 2026-10-28) says that growing the black hole in 500 Myr or less needs "either a massive black hole seed, or a lighter stellar remnant seed undergoing periods of super-Eddington accretion". Here a seed of 10 Suns at 5.7 percent efficiency fits, by 8 Myr (414 against 422 Myr), because of this page's own choices (a start at 100 Myr, feeding at the limit all the time, the efficiency of a non-spinning black hole). The page already says its calculation "neither shows that a seed from a single star could not grow this big, nor that it could", but it does not tell the learner that the paper's authors conclude it is hard. The owner may want one sentence in the tutor's explanation, in the chapter summary or in Table 3's note saying so, and that the difference comes from the choices above. The paper's own assumptions were not read. **FIXED:** a sentence was added to the end of the tutor's explanation item 4 ("What the comparison shows, and what it does not"): the authors (Taylor and others, 2025) reach a harder conclusion, a massive seed or a lighter seed that for a time fed faster than the limit; the difference may come from this page's choices; a margin of only 8 million years is thin; and the page read only the abstract. Its wording is the owner's to confirm (§28.1). The summary and Table 3's note were left as they are.
2. **A stale comment in the tests:** `blackHoleGrowth.test.ts` (line 163) says "about 8,600 Suns"; the module gives 8,284. The assertion (between 5,000 and 15,000) is loose enough that it would not catch a change in the answer. **FIXED:** the comment says 8,284 and the test now requires 8,284 within 1 percent.
3. **A grammar slip in Table 3's note:** "At 10 percent, the seeds in time are 100,000 Suns, 1 million Suns." should read "100,000 Suns and 1 million Suns." **FIXED** in `BlackHoleGrowthResults.tsx`, which now joins any list with "and".
4. **The header comment of `BlackHoleGrowthExperiment.tsx`** does not mention the chapter summary and the post-run links. **FIXED.**
5. **"What's next"** reads "None yet, because Experiment 24 has no approved specification." The specification says Experiment 24 is unrelated; the sentence is accurate but could say so. **FIXED:** it now reads "Experiment 24 is about something different, an orbit, and it has no approved specification yet." (the "orbit" comes from this specification's own Relationship to Later Experiments, which is unsourced here); its wording is the owner's to confirm.
6. **Experiment 22's specification** still needs the owner's yes or no on updating its "What's next" note (difference 3 of Step 8).

**Open (not checked):** no paper was read in full; the 0.45 billion years, the (1 − ε) factor, the efficiency range and the 100 Myr start have no source read; the 2026 *Nature* simulation paper was not read; not checked at narrow widths, in other browsers, by keyboard or with a real learner; one standard search only for newer results.

## Update (2026-10-28): "What's next" now points to Experiment 24

Experiment 24 ("A visitor from another star") was built after this experiment. Its Step 8 changed this experiment's "What's next" in `src/App.tsx` from "Experiment 24 is about something different, an orbit, and it has no approved specification yet." to: "Experiment 24 turns from black holes to our own neighbourhood. In 2025 a comet from another star, 3I/ATLAS, passed the Sun and left again. How did the Sun's gravity shape its path?" It does not give away either of Experiment 24's predictions. The owner approved the new wording and the update of this specification on 2026-10-28 ("approved, commit, update exp 23 spec"). Item 5 of the Step 10 notes above, which records the earlier sentence, is kept as a record of what was fixed then.

## Addendum (2026-11-24): a second published object, Dún Aonghasa

**Status: PROPOSED by Claude on 2026-11-24 at the owner's request ("add Dún Aonghasa to Cosmic Horizons 23", then "option 2"); APPROVED by the owner on 2026-11-24 ("all defaults, record it in the specification"), including the draft wording below (§28.1). BUILT on 2026-11-24 in the five steps of section 7; see the implementation notes at the end of this addendum.** Built one step at a time (§6), starting with the physics model and its tests, each step reported before the next. The learner sees this chapter as **Cosmic Horizons 22** (`displayNumber`).

**Purpose.** On 24 Nov 2026 ESA announced J1504+6252, nicknamed Dún Aonghasa, the most distant *quasar* found so far (z = 8.13; the black hole is about 360 million Suns). It gives the learner a second real black hole to test the same growth calculation against. It was first added to Black Holes 11 as a dated "recent result" (commit `bd3eb54`), which points here for the growth question. Black Holes 11's Decision 3 leaves the Eddington limit to this experiment.

**Not changed:** the three predictions and their answers, Pictures 1 and 2, Tables 1 to 3, the "Where this stands" card's existing lines, and every existing result for CAPERS-LRD-z9. The guesses stay on CAPERS-LRD-z9, so the guess marks and the real results keep their meaning (§14, "Predictions and the Real Results").

**Wording rule.** CAPERS-LRD-z9 (z = 9.288) is *farther* than Dún Aonghasa (z = 8.13). Dún Aonghasa is the most distant **quasar**, never "the most distant black hole". Every line about it says "quasar", and its caption says CAPERS-LRD-z9 is farther.

### 1. Physics model (`src/physics/blackHoleGrowth.ts`)
- **New data `DUN_AONGHASA`:** name J1504+6252, nickname Dún Aonghasa, redshift 8.13, mass "approximately 360 million Suns" (ESA, citing Webb), and ESA's age of 630 million years after the Big Bang. **No mass range** is held, because the paper (Wolf et al., *A&A*, 24 Nov 2026) was not read.
- **Existing object functions** (`objectMassSolar`, `objectAgeYears`, `timeAvailableYears`) take an object argument that **defaults to CAPERS-LRD-z9**, so every existing call and result is unchanged.
- **Reused as they are:** `yearsToGrow`, `growthTimeYears`, `smallestSeedSolar`, `growthTimesNeeded`.

### 2. Part 2 control (Decisions 1 to 6 all at their defaults)
- **"Which black hole?":** two buttons, "CAPERS-LRD-z9 (the object above)" and "Dún Aonghasa (a quasar, 2026)". **Default: CAPERS-LRD-z9.**
- It changes Drawing A's target mass, the time the universe had, and the verdict. The seed buttons (10, 1,000, 100,000, 1 million Suns) and the efficiency buttons (5.7, 10, 40 percent) work as before. The seed starts feeding at **100 million years** (unchanged, `SEED_START_AGE_YEARS`).
- **Note beside the controls (§14 rule 7):** the guesses do not change the drawings or tables, but these settings change Drawing A.
- **Table 3 is not extended** to the second object. **The Words box is not extended** ("quasar" is defined in Black Holes 11 and the page already explains the growth terms).

### 3. Hand values, to be tested (calculated here, 2026-11-24, not yet run in the module)
At 10 percent efficiency (growth time about 50 million years), 100 million years start, time available about 630 − 100 = about 530 million years from ESA's rounded age; **the module's own age at z = 8.13 is 624 million years, so the time available is about 524 million years, the value the page uses (checked in Step 1, 2026-11-24)**:

| Seed | Time to reach 360 million Suns | Fits in about 524 million years? |
|---|---|---|
| 10 Suns | about 870 million years | no |
| 1,000 Suns | about 640 million years | no |
| 100,000 Suns | about 410 million years | yes |
| 1 million Suns | about 295 million years | yes |

### 4. Learner-facing wording (approved 2026-11-24)
- **Control label:** "Which black hole? Choose the one in the drawing. Both are real objects, and the seed and efficiency below are trial values."
- **Drawing A caption, extra line when Dún Aonghasa is chosen:** "Dún Aonghasa is the most distant *quasar* found so far (ESA, 24 November 2026). It is not the most distant black hole: CAPERS-LRD-z9 is farther. Its mass, about 360 million Suns, is ESA's figure from Webb. No range is given on the page read."
- **Verdict line:** "At the limit, a seed of {seed} Suns takes about {time} million years to reach 360 million Suns. The universe had about {available} million years. {fits / does not fit}."
- **Always shown with the object:** "These are trial values and do not say the real black hole started like this."
- **"Where this stands" card, new Open line:** "ESA says Dún Aonghasa feeds at a relatively slow rate, so this page's at-the-limit calculation gives the *shortest* time it could have taken. How it grew so fast is not settled."
- **Tutor (Part 4), one added question after the explanation:** "Dún Aonghasa feeds slowly today. What does that do to the number of years the growth needed?" The tutor gives no verdict on seeds.

### 5. Sources, gaps and facts that may change
| Source | Used for | Status |
|---|---|---|
| ESA, "Euclid breaks own quasar record by 40 million years" (24 Nov 2026), `esa.int/articles/about-us/directorates/science/euclid/euclid-breaks-own-quasar-record-by-40-million-years` | z = 8.13, 630 million years after the Big Bang, about 13.1 billion years ago, "approximately 360 million Suns", "relatively slow rate" | **read 2026-11-24** through a fetch tool (quotes limited to 125 characters); no Eddington ratio, no formation scenario named |
| Wolf et al., *A&A*, 24 Nov 2026, DOI 10.1051/0004-6361/202662243 | the paper behind the release | **not read** (HTTP 403); not linked; no mass uncertainty known |
| A plain official page on how early black holes form (seeds, direct collapse) | background for the Open line | **none found** (§29 rule 3(c)); not linked |

**Facts that may change (§29):** Dún Aonghasa's mass and its uncertainty (the paper may give one); "the most distant quasar" (ESA says a farther one may be found; models suggest the first quasars could be 270 to 470 million years after the Big Bang).

### 6. Required tests (each must fail if the module is deliberately broken)
1. The default object is unchanged: every existing CAPERS-LRD-z9 result is identical.
2. `objectAgeYears` for z = 8.13 is within a stated tolerance of ESA's 630 million years (built: within 1 percent, 624 against 630).
3. The seed-to-360-million times match the table in section 3.
4. A larger object mass takes longer from the same seed.
5. The "fits / does not fit" verdict flips at the smallest seed from `smallestSeedSolar`.
6. The page labels CAPERS-LRD-z9 as farther than Dún Aonghasa.

### 7. Build steps (one at a time, each reported before the next)
1. Physics model and its tests (sections 1, 3 and 6, tests 1 to 5).
2. The Part 2 control and Drawing A (section 2), with the render tests.
3. The caption, verdict and Open-line wording (section 4), with test 6.
4. The tutor question (section 4).
5. The ESA link in this page's lists, the status entry, and a check in a browser (§28.4).

**Not checked (§28.6):** see the implementation notes below (the hand values were run in Step 1; one was corrected).

### Implementation notes (Steps 1 to 5, built 2026-11-24)
All five steps are built, tested and viewed in Chrome. Nothing was committed by the build steps; the owner commits separately.
1. **Step 1, physics** (`blackHoleGrowth.ts`): `DUN_AONGHASA` (no mass range), `ObjectId`, `OBJECT_IDS`; `objectMassSolar`, `objectAgeYears`, `timeAvailableYears` and `trialPicture` take an object that defaults to CAPERS-LRD-z9. Seven tests; four deliberate breaks were caught. **The hand value for the time available was 530 million years; the module gives 524** (its age at z = 8.13 is 624 million years, within 1 percent of ESA's 630). The four times in section 3 matched.
2. **Step 2, control and Drawing A:** the "Which black hole?" control and note, Drawing A and its caption by object name; the dashed Picture 1 line, its legend entry and its caption items are left out for Dún Aonghasa (Picture 1's black hole reaches CAPERS-LRD-z9's mass, not this one's). "Start over" resets the object. A first version left an empty bullet in the caption; fixed and pinned by a test.
3. **Step 3, wording:** the verdict sentence and the trial-values line under Drawing A (Dún Aonghasa only); the "About this object" caption bullet; the new Open line in Part 3's "Where this stands" card (shown for every learner, since Part 3 does not follow Part 2).
4. **Step 4, tutor:** one closing question after the explanation, plain text with no answer box and no verdict (`BlackHoleGrowthClosingQuestion`).
5. **Step 5, links and records:** the ESA release is in the "Want to know more?" list (before the run; it answers none of the predictions) and in "The papers and pages behind these numbers" (after the run). The Wolf et al. paper is not linked (not read).

**Points for the owner, not changed:** (a) the trial-values line is shown under Dún Aonghasa's drawing only; CAPERS-LRD-z9's drawing already says "Trial values: imagined for the question". (b) The card is still headed "Where this stands (as of October 2026)" and the Introduction's links line says "written as of October 2026", though the new Open line and link are from 24 November 2026. (c) The closing tutor question has no answer box.

**Not checked (§28.6):** narrow widths, other browsers, keyboard use, a real learner; the paper behind the ESA release (HTTP 403); the mass uncertainty of Dún Aonghasa (none held).

## Re-audit (2026-12-12, the learner's Experiment 22)
**Owner-approved: "all defaults" throughout (at the source re-check, at the draft wording and at the build); gap report `docs/audit/cosmic-horizons/23-reaudit-gap-report.md`, source re-check `23-reaudit-source-recheck.md`, wording `23-reaudit-draft-wording.md`; commits `10c556b` (physics) and `05c2eca` (interface).** See `docs/audit/PROGRESS.md` for the full note. In brief:

- **Sources.** Read as full text for the first time (by research agents; I did not re-read them): Taylor and others (arXiv:2505.04609, version 4), Rusakov and others (2503.16595), Pacucci and others (2601.14368), Whalen and others (2609.12049) and the growth and seed sections of Inayoshi, Visbal and Haiman (1911.05791). Read as page text: NASA's Chandra release of 18 Sep 2025 and ESA's Euclid release of 24 Nov 2026. Read as an abstract only: Wolf and others (2611.31385). **Held:** z = 9.288, log M = 7.58 ± 0.15 ("canonical"), the range 6.65 to 8.50 (4.5 to 316 million Suns). **New to the page:** the method "may be as high as 0.5-0.7 dex" uncertain (a factor of 3 to 5); the paper gives no measured Eddington ratio (its lower bound assumes 1); its abstract and section 5.1 say a stellar-remnant seed at exactly the limit is too small and either a heavy seed or a light seed with bursts above the limit is needed (an inference). The 50-million-year growth time and the 0.45-billion-year constant, with the (1 − ε) factor, are in the review (Eq. 1: 0.81 billion years for 100 Suns to 10^9 Suns; the module gives 0.807). **The spec's "some texts drop the (1 − ε) and quote 45" was not found in any source read.** The efficiencies 0.057 and 0.42 are calculated values; the review says "about 0.06" and 0.42 for spin 0.99. Rusakov's hundred-times-lower masses are for 30 other objects at redshifts 2.3 to 6.8 and do not cover CAPERS-LRD-z9. Dún Aonghasa: 360 million Suns has a spread of 0.43 in the logarithm (a factor of 2.7); the module gives 624 million years at z = 8.13 against ESA's 630. The Chandra object (RACS J0320-35, 2.4 times the limit "if" sustained) is at 920 million years, not the page's object's age.
- **Gap (§29 rule 3(c)).** No plain official page on the Eddington limit was found on 2026-12-12 (the searches turned up arXiv papers and Simple Wikipedia only); the introduction defines it in plain words, and NASA's Chandra page gives one plain sentence on it.
- **Physics module.** New `blackHoleGrowthGuide.ts` (the field guide's data) and 8 tests; no existing function or number changed; two comments updated to cite the sources. The module's growth times agree with the review.
- **Interface.** Start over always visible with the lock note; a hook with ESA/Webb's mosaic of six little red dots (credit NASA, ESA, CSA, STScI, D. Kocevski (Colby College), CC BY 4.0, unaltered); "as of December 2026"; a rewritten status with a "different object" line for Dún Aonghasa; ESA's Euclid release moved after the results (it says growth "must have" been "extremely rapid", which points to Prediction 1); NASA's Chandra little-red-dots page (28 Apr 2026) added before the run; ten links after the results with how much was read; "no paper was read in full" and the "summaries" wording removed everywhere; a seven-section field guide after the tutor with the Euclid image (credit ESA/Euclid/Euclid Consortium/NASA, Wolf et al. 2026, CC BY-SA 3.0 IGO or ESA Standard Licence; the file has no overlays).
- **Held out.** The owner's `black holes.avif` (NASA/CXC/SAO/M.Weiss artwork of two supermassive black holes 570 light-years apart, about 2 billion years after the Big Bang) is not on this page: it shows a merging pair, not growth, at another epoch, and every version carries a label and an inset. It stays untracked for the mergers experiments or later.
- **Not changed (owner's decision, by default).** The introduction's "a black hole that begins small has a lot of multiplying to do" and "tens of times the mass of the Sun" for a collapsed-star seed.
- **Not checked.** Narrow widths, other browsers, keyboard use, a real learner; the Euclid paper beyond its abstract; the Chandra paper's arXiv number; Thorne 1974, Salpeter 1964; the 2026 news items beyond their snippets; a number for the age at z = 8.92 (the caption says "a little older than at z = 9.288"); the group blurb in `src/App.tsx` still says "as of October 2026".


## Audit Update: opening hook style (2026-12-20)

Approved by the owner on 2026-12-20 ("approved. update specs and commit"); code in `be4b9b7`. This chapter already opened with a hook (approved earlier); its wording is unchanged. It is now shown in the boxed callout that the other groups use (amber left border, light amber background, `src/components/EvidenceHookBox.tsx`), with a new title, "A red dot in the early universe", and a new source line: "Where these facts come from: the James Webb Space Telescope papers on the little red dots listed on the page; the 90-year-life comparison is our own arithmetic. As of December 2026." Title and source line are new wording, approved with the rest. No new facts were added, and no live page was re-fetched for this change. Not checked: narrow widths, dark mode, other browsers.
