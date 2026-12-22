# Our Eyes in Space — Chapter 4: Gaia, the Yearly Shift and the Map of the Milky Way

**Status: APPROVED by the owner on 2026-12-22 ("approved with your recommendations"), taking the agent's recommendation on each of the ten decisions at the end. Build steps 1 to 3 (the physics model and tests; the basic UI; Picture 2 and the second guess's mark) are done; steps 4 to 8 are not started. The learner-facing wording is still the agent's draft until the owner has approved it line by line (§28.1).** Sources and gaps: `chapter-04-source-check.md` (read 2026-12-22 through summarising tools; every figure below must be re-checked on its page before the wording is approved). Figures marked "(calculated)" are worked out from a published definition or figure and will be fixed by the tests; the hand sums here are for review only. Learner-facing wording is the agent's draft until the owner approves it line by line (§28.1).

## Overview

Nearby stars seem to shift a tiny amount against the far-away stars as Earth goes round the Sun, just as your finger seems to jump when you close one eye and then the other. That shift, called **parallax**, is the most direct way to find a star's distance, and the nearer the star, the bigger the shift. Gaia, ESA's star-mapping telescope (launched 19 December 2013, observing until 15 January 2025), measured it for more than two billion stars (ESA, DR4 page, 2 December 2026). This chapter asks two things. First, **how big is a star's shift?** The learner guesses the yearly shift of a star at a given distance. Second, **how far away can Gaia's precision reach?** The learner guesses the distance of a star whose shift is as small as the smallest Gaia can measure. A tested model gives both numbers, a drawing lets the learner try other distances and other precisions, and the tutor explains.

## Learning Objective

After this chapter the learner can say, in their own words:
- a nearby star appears to shift against the distant background over a year because we look at it from different places on Earth's orbit, the same trick as the finger and two eyes;
- the shift gets smaller as the star gets farther, in a simple way (this page's own formula: shift in arcseconds = 1 ÷ distance in parsecs, which follows from ESA's definition of the parsec), so every shift is tiny, below one arcsecond even for the nearest star;
- a telescope can only measure a distance if its precision is much smaller than the shift, which is why Gaia needed a precision of tens of micro-arcseconds, and why a quiet place above the air and the wobbles of the ground helps;
- Gaia's results: a three-dimensional map of about two billion stars, with the latest release on 2 December 2026, including dormant black holes found from the wobble of their companion stars.

## Physical Situation

A star at a known distance, viewed from two places six months apart on Earth's orbit, and a telescope at L2 (Chapter 0) that measures the shift. Gaia has two identical telescopes 106.5° apart looking at the same focal plane (about a billion pixels, 106 CCDs) on a spacecraft that spins once every 6 hours and whose spin axis wheels round about every 63 days, so each star is seen about 70 times in five years.

### Simplifying assumptions (stated to the learner)
- Only the **yearly** shift (parallax) is modelled. Real stars also **move across the sky** (proper motion), which Gaia measures at the same time; it is named and linked, not modelled.
- Distances use the parsec as ESA defines it, and the shift is the whole angle for one Earth-Sun distance (this page's own picture; the learner sees "6 months apart" as the two views).
- The precision comparison is a simplified picture, **not Gaia's error model**: ESA's own predictions (a table by brightness, made before the releases and last updated 2022) are shown as predictions, and the factsheet's 24 micro-arcseconds as the figure for faint stars.

### Not introduced
Magnitudes beyond the word "brightness", proper motion as a calculation, radial velocity as a calculation, the photometric instruments' physics, the data pipeline, the relativity test (named once as an aim set before launch), dark matter from stellar streams.

## Physics Model

All in `src/physics/gaiaChapter.ts`, with no React.

- **Constants (all with their source):** the arcsecond (1/3,600 of a degree; our definition, no official page read); the parsec as 3.26 light-years (ESA, NASA) and "nearly 31 trillion kilometres" (ESA); the astronomical unit 149,597,870,700 m (ESA); the light-year, about 9.5 million million km (ESA); Gaia's instrument facts (106.5° basic angle, 106 CCDs, 6 h spin, 63 d precession, about 70 looks); precision figures: the factsheet's 24 µas and ESA's predicted DR4 and DR5 errors by magnitude (labelled predictions); Proxima Centauri 4.24 light-years (ESA DR4 page).
- **Shift from distance:** `parallaxArcsec(distanceParsec) = 1 ÷ d`. For a star at 10 pc: **0.1 arcsec = 100 mas** (calculated); at 100 pc: 10 mas; at 1,000 pc: 1 mas. Also in milli- and micro-arcseconds.
- **Distance from shift:** the inverse; the round trip.
- **Units:** parsecs ↔ light-years (×3.26), arcseconds ↔ milli- ↔ micro-arcseconds, degrees to arcseconds.
- **Proxima Centauri:** 4.24 ÷ 3.26 = **1.30 pc**, shift **0.77 arcsec** (calculated; no official page gives its parallax, so the page says so).
- **Reach of a precision:** the distance at which a star's shift equals a given error: `reachParsec(errorMicroArcsec) = 1,000,000 ÷ error`. For 24 µas: **41,700 pc = 136,000 light-years** (calculated).
- **Usefulness of a measurement:** the fraction `error ÷ shift` at a distance. For example at 1,000 pc (shift 1,000 µas): 22 µas (ESA's prediction for brightness 15) is 2.2%; 462 µas (brightness 20) is 46% (calculated). **This page's own rule of thumb is not ESA's**; whether and how to name a cut-off ("shift at least ten times the error") is decision 4.
- **Geometry for the drawing:** the angle by which a star shifts for two viewpoints 2 AU apart, computed from the distance in AU (small-angle), with the same result as `1 ÷ d` (a consistency test).

## Learner Controls

- **Part 1 (fixed):** the star and the two views as they are. Two guesses, one Run.
- **Part 2 (controls, pink):** (a) a distance slider (0.5 to 100,000 pc, log scale) with jump buttons for real and imagined cases (Proxima Centauri, 1.30 pc; 10 pc; 100 pc; 1,000 pc; the Milky Way's centre only if a page is read), the readout giving the shift in arcsec, mas and µas and the distance in parsecs and light-years; (b) a precision slider (1 to 1,000 µas) with buttons for 24 µas (factsheet) and ESA's predicted errors for brightness 13, 15, 17, 20 (labelled predictions), the readout giving the fraction `error ÷ shift` at the chosen distance. Two drawings follow (A: Earth's orbit, the two views six months apart and the star's shift against the background; B: a ruler of shifts from 1 arcsec down to 1 µas, with a star's shift and the chosen error on one scale). A note says the guesses do not change the drawings or tables but these settings do.

## Prediction Activity

**Prediction 1 (the shift):** "Take a star 10 parsecs away, about 33 light-years. As Earth goes round the Sun, it seems to shift against the far-away stars. How big is its yearly shift? (One arcsecond is 1/3,600 of a degree; the full Moon is about half a degree wide.)" Choices: about 0.0001, 0.001, 0.01, 0.1, 1 or 10 arcseconds. *Held back: the formula, the real value, "less than one arcsecond even for the nearest star" (ESA).*
**Prediction 2 (the reach):** "Gaia can measure a shift as small as about 24 millionths of an arcsecond for faint stars (ESA's factsheet). How far away is a star whose yearly shift is that small?" Choices: about 100, 1,000, 10,000, 100,000, 1 million or 10 million light-years.

Both guessed before Run, locked after it, with Start over always visible. **White guess marks (§14):** a white marker with a YOUR GUESS box on Picture 1's shift axis (the shift) and Picture 2's distance axis (the reach), drawn only after the real mark beside it. No "right" or "wrong": the tutor marks them. The real values are 0.1 arcsec (nearest choice: 0.1) and about 136,000 light-years (nearest choice: 100,000).

## Experiment Behavior

### Introductory text (draft; no answers given, §12; the Chandra and Planck pattern)
Order: the opening fact, the question, what you will do, meet Gaia, the drawing, the table, the idea of parallax, the steps, the new words.
- **Opening fact:** "Hold a finger out in front of your face and close one eye, then the other. Your finger seems to jump against the background. Gaia, a telescope in space, did the same thing with the whole of Earth's orbit, for two billion stars." (ESA's "Parallax" page.)
- **The question:** how big is the jump of a star, and how well must it be measured to tell the distance?
- **What you will do:** guess two numbers, press Run, watch two pictures fill in, try your own distances and precisions, read the results and meet the tutor. The introduction says in plain words that the guesses never change the real pictures or tables, that they are drawn in white and shown again beside the results, and which controls change which drawings (§14).
- **Meet Gaia:** a labelled drawing, **our own** (ESA's drawings are "All rights reserved" or credit-only and are linked, not copied), with numbered parts that match the steps: sunshield and solar panels, the two telescopes, the focal plane, the service module, the antenna.
- **"Gaia at a glance"**, a table of what / the facts / where it comes from (launch, orbit, size, two telescopes, mirrors, focal plane, the three instruments, how it scans, observing dates, retirement, the releases with their counts), with a swipe hint, a note on where pages disagree (the start date 25 or 27 July 2014; the DR4 counts; the mass; the focal plane's size) and on which numbers are this page's own.
- **"How Gaia works"**, a numbered list that follows the drawing's labels (spin and sweep; two telescopes, one focal plane; the sky mapper finds the star; the astrometric field measures its place; the photometers give colours; the spectrometer gives speed along the line of sight; about 70 looks over five years, and the shift is found from the changes in place).
- **New words:** parallax, arcsecond, milli- and micro-arcsecond, parsec, light-year, proper motion, astrometry, L2.

### Display (Four Parts, §14)
Part 1 "Predict, then watch" (amber): the two guesses, Run, Picture 1 (a star and the two views; the real shift axis) and Picture 2 (the ruler of shifts against Gaia's precision; the reach axis). Part 2 "Now try it yourself" (pink) with Drawings A and B; Part 3 "The results" (teal); Part 4 "The tutor" (blue). Parts 2 to 4 appear after the first Run (§14). A "Start over" button always visible; the guess is locked after Run.

### Captions (to be drafted in full at each picture's build step, to the Chandra standard)
Every picture gets its full "How to read this diagram" caption in its own UI step (§14): names every drawn element, defines "arcsecond", "micro-arcsecond" and "parsec" in the labels, a worked moment with real numbers, and "what to look for" items each in three parts (Look at / What it means / Why it matters), each shown only once its feature is drawn. A "Where the real picture comes from" line under each separates what was measured (by Gaia: stars' positions; ESA's predictions of the errors), what is calculated here (the shift from the distance, the reach) and what is imagined (the trial distances and precisions).

## Results Display (Part 3)

The reading guide of §14, with the owner's rules:
- **Table 1, check-up** (expected beside found, with a plain reading): the shift at 10 pc against 1 ÷ d; the nearest star's shift (0.77 arcsec, "less than one arcsecond", ESA); the reach of 24 µas against the Milky Way's size only if a page is read (decision 6); parsec in light-years against ESA's 3.26. Only rows with a real reference.
- **Table 2:** shifts for a set of real stars and distances (Proxima 1.30 pc; 10 pc; 100 pc; 1,000 pc; the reach), in arcsec, mas and µas.
- **Table 3 (follows the controls; optional, §14):** the learner's trial distance and precision against ESA's predicted errors, with the fraction `error ÷ shift`; "trial values", never "what-ifs".
- A note under each table, "What this table tells us" (what it is, what it means with the real numbers, why it matters).
- **The learner's predictions beside the results**, as a short block of the guess, its question and the table row, showing the guess only.

## Tutor (Part 4; three typed questions, then the explanation; §12, §13)

1. **Observe:** "Look at Pictures 1 and 2. Where do the cyan markers sit, and what are they measuring?"
2. **Compare:** names the white markers and YOUR GUESS boxes and the bracketed guesses in the tables; says nothing is marked yet.
3. **Conceptual:** "A friend says: Gaia only needs to take two photos a day apart, not six months. What goes wrong?" (Drawing A and the finger are the pointers.)
4. **Explanation** (marks both guesses first, with the nearest-choice rule; "nothing here is graded"): (1) the finger and two eyes, the six-month wait, the baseline of 300 million km (ESA) = Earth's orbit; (2) the shift for a star at 10 pc worked step by step (1 ÷ 10 = 0.1 arcsec), the parsec's definition, the nearest star's 0.77 arcsec and ESA's "less than one arcsecond"; (3) why such small angles are hard: ESA's hair at 1,000 km, and the reach worked (1,000,000 ÷ 24 = 41,700 pc = 136,000 light-years), with the limit stated (at that edge the error equals the shift, so no useful distance yet); (4) what Gaia found, with dates: DR3 (13 June 2022), DR4 (2 December 2026) with the counts as ESA states them, the 23 new dormant black holes, the Large Magellanic Cloud's 3D shape; (5) the relativity link as an aim only, and the gap that no result page was found; (6) "Where next?" pointing to the field guide. Says what is the page's own calculation and which ESA predictions are not measured values.

## Field Guide (after the explanation; the Gravity 7 standard)

1. **From a distance to a shift (try it):** the distance slider, with Proxima and the real jump buttons; with ESA's DR3 parallax animation or map (unchanged, credited) only if its image page is checked.
2. **How good is good enough (try it):** the precision slider and ESA's predicted errors, with the fraction.
3. **Gaia's story:** launch, L2, the two telescopes, the scan, the end (15 Jan 2025 observing; 27 Mar 2025 retirement orbit around the Sun, at least 10 million km from Earth).
4. **What Gaia found:** the DR4 full-colour map (unchanged, credited), DR3 and DR4 counts, the black holes (BH1, BH2, BH3, then DR4's 23), the Milky Way's warp and merger history, Proxima's speed to 33 cm/s, with their dates and ESA's wording.
5. **Where Gaia stands in December 2026:** DR4 released 2 December 2026; DR5 not before the end of 2030.
6. **Next.** Plus a "Where this guide comes from" note saying which sentences are the page's own.

## Links ("Want to know more?")

Before the run: ESA's "Parallax" ("the finger and two eyes"), ESA's "Cosmic distances" ("light-years and parsecs"), ESA's "How does Gaia study the Milky Way" ("how Gaia stretches the eyes' 6 cm to 300 million km") and NASA's "Cosmic Distances". After the run: ESA's DR4 press article, ESA's "How far away are the stars?" (DR3), the mission page and education page, the mission paper (arXiv:1609.04153) and DR3 summary paper (arXiv:2208.00211), the fundamental-physics page (labelled "aims"), and the DR4 stories. Not linked, and why, are in the source check (NASA's Hubble-and-Gaia page and Kids pages not fetched).

## Words and formulas (collapsed)

Parallax; arcsecond (1/3,600 of a degree; 1° = 3,600″), milli- and micro-arcsecond (worked: 24 µas = 0.024 mas = 0.000024″); parsec (3.26 light-years; worked: 10 pc = 32.6 ly); light-year; the formula p = 1 ÷ d (worked for 10 pc and 1,000 pc, labelled "this page's own"); proper motion; astrometry; CCD; L2 (from Chapter 0); basic angle; the fraction `error ÷ shift` (worked: 22 ÷ 1,000 = 2.2%).

## Images

Candidates (none yet downloaded or viewed): **(1) "The Milky Way in full colour from Gaia's Data Release 4"** (ESA/Gaia/DPAC, CC BY-SA 3.0 IGO or ESA Standard Licence, 2 December 2026); **(2) DR4 stars per pixel** (same); **(3) DR4 dormant black holes** map (same, labels unchecked); **(4) DR3 parallax sky map or animation** (ESA/Gaia/DPAC, CC BY-SA 3.0 IGO; its image page unchecked). The spacecraft drawing and the parallax diagram are **our own** (decision 5). Unchanged, at original size, with the credit and licence named, a link to the page and the page's own marks in a separate layer. New files need a Vite restart.

## Required Physics Tests (`src/physics/gaiaChapter.test.ts`)

Shift = 1 ÷ d for 10, 100, 1,000 pc and the round trip; the same result from the 2 AU geometry; unit conversions (3,600″ per degree; 1,000 µas per mas; 3.26 ly per pc); Proxima (1.30 pc, 0.77″); the reach of 24 µas (41,700 pc, 136,000 ly); the fraction `error ÷ shift` for ESA's predicted errors; nearest-choice rule for both guesses (0.1″ and 100,000 ly); monotonic behaviour (a farther star shifts less); the constants against their sources; Gaia's facts (counts sum to 106; the 63 days).

## Decisions Needing Human Review (all ten decided 2026-12-22: the recommendation taken in each case)

1. **Two predictions** (the shift; the reach), as for Planck. Alternative: one prediction only.
2. **The formula is the page's own.** No official page gives d = 1 ÷ p. Recommended: show it as a consequence of ESA's parsec definition, worked on a number, labelled "this page's own".
3. **The arcsecond's definition is ours** (no official page read). Recommended: define it plainly, with the half-degree Moon as a comparison; the Moon's width is not sourced (decision to accept it as common knowledge or drop it).
4. **"Reach" and "usefulness".** The reach (shift equals error) is a maths edge, not a usable measurement. Recommended: say so, and show the fraction `error ÷ shift` instead of any cut-off; do not name "ten times" unless you approve it as this page's own rule.
5. **The drawings are our own**, because ESA's drawings are "All rights reserved" or credit-only. Same as Planck. Alternative: link ESA's drawings and draw none.
6. **The Milky Way's size** is not on a page read, so Table 1 cannot compare the reach with it. Recommended: leave that row out (§29 rule 3(c)).
7. **Where pages disagree** (start date 25 or 27 July 2014; the DR4 counts 2.8 billion, nearly two billion, more than 2 billion; the mass; the focal plane's size). Recommended: show both and name the page, no verdict.
8. **The gaps** (launch site, orbit distance, "G 20.7", Proxima's parallax, measured DR3 and DR4 precision, the "coin on the Moon" comparison, a relativity result). Recommended: the page says nothing about them.
9. **The relativity link.** Recommended: one sentence naming ESA's pre-launch aim (γ to about 5 × 10⁻⁷) and saying no result page was found. Alternative: leave it out. This is the group's scope question (proposal, issue 2).
10. **Gaia's black holes.** Recommended: name them in the field guide only, using ESA's wording, since Chapter 5 onward and the Black Holes group cover the topic.

## Build Order (once approved; one step at a time, §6)

1. Physics module and tests. 2. Basic UI: chapter, introduction (with "Gaia at a glance" and "How Gaia works"), our drawing, Words box, links, Part 1 with Picture 1, and the registration in `src/App.tsx`. 3. Picture 2 and both guesses' marks. 4. Part 2 with Drawings A and B. 5. Part 3 with the reading guide. 6. The tutor and the chapter summary. 7. The field guide with its pictures. 8. Complete-flow check and review. Each step is checked in a browser at a narrow and a wide width, tested, reported, and stopped.

## Success Criteria

Physics and render tests pass; `tsc --noEmit -p tsconfig.app.json`, `npm run build` and the full suite pass; the page is checked in a browser; the owner has reviewed the wording and the finished page.

## Explicit Exclusions

No proper-motion or radial-velocity calculations, no error model of Gaia, no claim that a Gaia relativity test has a result, no use of an image whose credit and licence have not been read, no edit of a CC BY-SA image, no ESA drawing copied, no measured precision for DR3 or DR4 that no page states.

## Not built

Build steps 4 to 8: Part 2, Part 3, the tutor, the field guide, the complete-flow check. No images yet.

## Implementation Notes

**Build step 1 (2026-12-22): the physics module and tests. Committed 2026-12-22 together with step 2.** New `src/physics/gaiaChapter.ts` and `src/physics/gaiaChapter.test.ts` (29 tests, all passing; type check clean). The module holds the constants with their sources (ESA's 3.26 light-years per parsec, "nearly 31 trillion km" and 9.5 million million km; the astronomical unit; Proxima's 4.24 light-years; the factsheet's 24 micro-arcseconds; ESA's predicted DR4 and DR5 errors by brightness, labelled predictions; Gaia's facts, including the 63-day precession and the 106 CCDs in five groups, and the DR3 counts); `parallaxArcsec` (p = 1 ÷ d, the page's own formula: 0.1 arcsecond at 10 pc, 10 mas at 100 pc, 1 mas at 1,000 pc) with its inverse; the unit conversions; the same shift worked a second way from the geometry (`auPerParsec`, `parallaxArcsecFromGeometry`), which agrees with 1 ÷ d and with ESA's "nearly 31 trillion km" and 3.26 within 1%; Proxima (1.30 pc, 0.77 arcsecond, calculated); `reachParsec` and `reachLightYears` (24 µas: 41,667 pc, about 135,800 light-years with ESA's 3.26, which the page rounds to 136,000); `errorFraction` and `distanceForFraction` (22 µas at 1,000 pc: 2.2%; 462 µas: 46%; no cut-off named); the hair comparison (24 µas spans about 0.12 mm at 1,000 km); the two guesses' six choices each, their markers and `gaiaNumbers` (the nearest choices 0.1 arcsecond and 100,000 light-years) and `markGuesses`. Not in this step, as for Planck: the technical-facts table for the introduction, the Part 2 sliders, jump buttons and readouts, and the check-up rows (steps 2, 4 and 5). Two points to carry forward: (1) the reach is 135,800 light-years with 3.26 and 135,900 with the exact ratio, so the page should say "about 136,000"; (2) the hair comparison is checked against ESA's wording only by an assumed hair width in the test, and the page must not state a hair width.

**Build step 2 (2026-12-22): the basic UI. Approved by the owner and committed 2026-12-22 together with step 1.** New `src/components/GaiaChapterExperiment.tsx`, `GaiaChapterPictures.tsx` (our labelled drawing, Picture 1 `PictureShift` and its caption), `GaiaChapterWordsBox.tsx` and `GaiaChapterExperiment.test.tsx` (17 render tests); `gaiaChapter.ts` gained `GAIA_TECH`; the chapter is registered in `src/App.tsx` (appended after Planck, group "Our Eyes in Space", with a draft summary and a "What's next" pointing to TESS, a planned direction only). **The introduction** follows the Chandra and Planck pattern: the opening fact (the finger and two eyes, ESA), the question, what you will do, "Meet Gaia", **our own labelled drawing** (five numbered parts, plus a small box for the 106.5° angle between the two lines of sight; ESA's drawings are linked, not copied), a 10-row "Gaia at a glance" table (with a swipe hint and a note on where the pages disagree), "Parallax" (the finger trick, ESA's "every 6 months" and "300 million kilometres"), "Tiny angles" (arcsecond, with the half-degree Moon), "How Gaia works, step by step" (six steps, the camera's chip groups as sub-points), the new words, the assumptions, the statement that predictions never change the pictures, and three neutral links (NASA's Cosmic Distances, ESA's Gaia page, ESA's education materials). **Part 1** has both predictions (six choices each), Run, Start over (always visible, greyed out until there is something to clear), a one-stage run and **Picture 1**: a shift scale (1 µas to 10 arcseconds, log) with a matching distance scale below it (0.1 pc to 1 million pc), the star asked about as a cyan diamond on both (0.1 arcsecond at 10 pc, "calculated here"), Proxima Centauri as a grey reference (0.769 arcsecond at 1.30 pc, calculated here), and the white YOUR GUESS box and arrow above the shift scale. The caption names every element, defines the arcsecond, milli- and micro-arcsecond and the parsec, works 1 ÷ 10 = 0.1 step by step (labelled as the page's own), gives four three-part look-fors and a "Where the real picture comes from" line. **The Words box** gives every term before the run but **no formula**, because the one formula would answer Prediction 1 (it says so, and the formula and worked examples appear after Run). **After the run:** six more links (ESA's Parallax, Cosmic distances, How does Gaia study the Milky Way, How far away are the stars, the factsheet, and the mission paper) and a temporary build note. **Differences from the specification (for approval):** (1) Picture 1 is the two matched scales only; the sketch of the two views six months apart is Drawing A in Part 2 (step 4), not a part of Picture 1; (2) the introduction's table has ten rows and does not give the factsheet's 24 µas, which Prediction 2 states; (3) the definition of the parsec in the Words box (one arcsecond at one parsec) is ESA's wording and gives a hint about the formula, so the formula itself is held back until after the run; (4) the sunlight label and the dashed lines were moved after the first look at the page so that they no longer cross other text. **Checked:** type check clean; full suite 269 files, 7,993 tests pass; `npm run build` passes; the page viewed in Chrome at a wide window (drawing, the table, a run with both guesses, Picture 1 with the white mark), no console error. **Not checked:** a narrow window (the window could not be made narrower than the screen allowed), dark mode, other browsers, every guess combination, and the intro's text read in full in the browser.

**Build step 3 (2026-12-22): Picture 2 and the second guess's mark. Not committed.** `PictureReach` and `pictureReachCaption` in `GaiaChapterPictures.tsx`; `GaiaChapterExperiment.tsx` now runs in two stages (Picture 1, then Picture 2) and its run line, completion line and build note name both pictures; `gaiaChapter.ts` gained `shiftMicroArcsecAtLightYears` (100,000 light-years gives 32.6 µas; 10,000 gives 326) with 3 tests (33 in all). **Picture 2 has two panels, each with its own title and scale (rule 5 of "Predictions and the Real Results").** Panel A is a distance scale in light-years (1 to 100 million, log): the cyan diamond at the reach (24 µas: 41,667 parsecs, about 136,000 light-years, calculated here), Proxima Centauri (4.24 ly) and the star of Picture 1 (32.6 ly) as grey references, and the white YOUR GUESS box and arrow above the axis. Panel B is a different scale, a ruler of shifts in µas (0.1 µas to 1″, log): Gaia's 24 µas as a cyan diamond (ESA factsheet, faint stars), a grey-blue band for ESA's predicted Release 4 errors (10 to 835 µas, labelled as predictions made before the release and not measured values), the two stars' shifts (100,000 µas and 768,868 µas, calculated here) as grey diamonds, and **a second white mark below the ruler**: the shift a star at the guessed distance would have, so that a different guess gives a visibly different mark on both panels (for 10,000 light-years, 326 µas). The caption names every element, works 1,000,000 ÷ 24 = 41,667 parsecs and 41,667 × 3.26 = 135,833 light-years (rounded on the page to about 136,000), defines the units, gives four three-part look-fors and a "Where the real picture comes from" line (stated by ESA, calculated here, imagined). **Choices for the owner:** (1) the second white mark in panel B is an addition to the specification's "guess mark" (as Planck's white bar was), shown so that the guess has a mark on the ruler too; it shows no verdict; (2) panel B's predicted-error band uses all nine rows of ESA's table (the ends are the brightest, 10 µas, and the faintest, 835 µas), and names no brightness on the ruler; (3) the picture says "at the reach the shift is exactly as small as the smallest Gaia can measure" and nothing about usefulness, which is left for the tutor; (4) the caption's mention of ESA's human-hair comparison gives no hair width. **Tests:** 4 new render tests (21 in the file). The full suite (269 files, 8,000 tests), the type check and `npm run build` pass. **Checked in Chrome** (localhost:5311; the window was narrow, about 490 px, so the narrow layout was seen): the two-stage run, both pictures, both white marks; two layout faults found and fixed (the reach line crossed a tick label and the axis note; the white arrow in panel B ran through the predicted-errors label, which now draws over it with its dark outline). **Not checked:** a wide window for Picture 2, dark mode, other browsers, every guess combination.
