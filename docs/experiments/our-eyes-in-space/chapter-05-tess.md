# Our Eyes in Space — Chapter 5: TESS, the Dip and the Planet

**Status: APPROVED by the owner on 2026-12-22 ("approved with your recommendations"), taking the agent's recommendation on each of the twelve decisions at the end. Build steps 1 and 2 (the physics model and tests; the basic UI) are done; steps 3 to 8 are not started. The learner-facing wording is still the agent's draft until the owner has approved it line by line (§28.1).** Sources and gaps: `chapter-05-source-check.md` (read 2026-12-22 through summarising tools; every figure below must be re-checked on its page before the wording is approved). Figures marked "(calculated)" are worked out from published radii and will be fixed by the tests; the hand sums here are for review only. Learner-facing wording is the agent's draft until the owner approves it line by line (§28.1).

## Overview

When a planet crosses in front of its star, as seen from us, it blocks a little of the star's light, and the star dims for a few hours. NASA's TESS (the Transiting Exoplanet Survey Satellite, launched 18 April 2018) watches the brightness of very many bright stars and looks for those dips, an event called a transit, "the detection method that gave TESS its name" (NASA). This chapter asks two things. First, **how much does a planet as big as Jupiter dim a star as big as the Sun?** Second, **how much does a planet as big as Earth?** The learner makes one guess about each, a tested model gives both numbers, two drawings let the learner try other planet sizes, other stars and other orbit times, and the tutor explains.

## Learning Objective

After this chapter the learner can say, in their own words:
- a planet that passes in front of its star blocks part of the star's light; the dip is the fraction of the star's face that the planet covers, so it depends on the **ratio of the two areas**, and therefore on the ratio of the radii squared (the official wording is the NASA Exoplanet Archive's and ESA's; this page works it);
- a Jupiter-size planet blocks about **1 percent** of a Sun-size star's light, and an Earth-size planet only about **0.0084 percent** (84 parts per million), about 126 times less, which is why small planets are hard to find (the percentages are calculated here from NASA's radii);
- the same planet in front of a smaller star makes a deeper dip;
- TESS looks at one patch of sky for about a month (a sector), so a planet whose orbit takes longer than that shows fewer dips in one sector, and the pages that give TOI-700's three planets (10, 16 and 37 days) make the point;
- a dip tells the planet's size, not its weight, and a candidate has to be followed up before it is called a planet.

## Physical Situation

A star, a planet crossing its face, and a telescope that records the star's brightness again and again: TESS, a spacecraft with four identical wide-field cameras that together see a strip of sky 24 by 96 degrees (a "sector"), in an orbit round Earth that takes 13.7 days and is locked 2 to 1 with the Moon's.

### Simplifying assumptions (stated to the learner)
- The star is a uniformly bright disc and the planet a dark disc, crossing through the middle of it, so the dip is exactly the area ratio. (Real stars are dimmer at their edges, and a real dip is rounded and depends on where the planet crosses: named, not modelled.)
- The planet's orbit is seen edge-on, so a transit happens at all; no page read says how likely that is, and the page does not say.
- The orbit is circular, and the dips repeat exactly; the length of a dip is not modelled (no page read gives a typical length).
- One sector is 27.4 days, which is two orbits of TESS (2 × 13.7, this page's own sum; NASA says "at least 27 days").

### Not introduced
The shape of a dip, limb darkening, the transit's length, the chance of a transit, how many transits make a candidate, TESS's precision in brightness, false positives as a calculation, masses by radial velocity (named in the tutor as the way a mass is found, with no sum), the habitable zone (named once in the field guide with TOI-700).

## Physics Model

All in `src/physics/tessChapter.ts`, with no React.

- **Constants (all with their source):** the Sun's radius 695,700 km (NASA, volumetric mean); Jupiter's 71,492 km and Earth's 6,378.137 km (NASA, equatorial) with the volumetric means (69,911 and 6,371.000 km) kept beside them; Jupiter's diameter 11.21 times Earth's (NASA); TESS's orbit period 13.7 days, perigee 17 and apogee 59 Earth radii, 2:1 with the Moon (HEASARC, MIT); a sector of two orbits, 27.4 days (this page's own sum) beside NASA's "at least 27 days"; TOI-700's planets (b "almost exactly Earth-size", every 10 days; c 2.6 times Earth, every 16 days; d 20 percent larger than Earth, every 37 days; NASA, 7 Jan 2020); the counts (NASA, 9 Sep 2025: 679 confirmed, 5,165 candidates; the Exoplanet Archive, 8 Oct 2026: 1,000 confirmed, 4,823 candidates).
- **Depth of a dip:** `transitDepth(planetRadius, starRadius) = (Rp ÷ Rs)²`, the fraction of the star's light blocked. For Jupiter and the Sun: **0.01056 (1.056 percent)** (calculated). For Earth and the Sun: **0.0000840 (0.0084 percent, 84 parts per million)** (calculated). The two differ by **125.7** times, which is also (Jupiter's radius ÷ Earth's)² = 11.21² (calculated).
- **A different star or planet:** the same function for any radii; a smaller star gives a deeper dip in proportion to the inverse square (half the radius, four times the depth).
- **Units:** fraction, percent, parts per million.
- **Radius from a depth:** the inverse, Rp = Rs × √depth; the round trip.
- **Dips in a sector:** `transitsInSector(periodDays, sectorDays, firstTransitDay)` counts the dips that fall inside one sector for a chosen period and phase; `dipRange(period)` gives the fewest and the most that any phase can give; for the periods 10, 16 and 37 days: 2 to 3, 1 to 2, and 0 to 1 (calculated).
- **Pointing of the guesses:** six choices each, nearest-choice rule on the log of the depth.

## Learner Controls

- **Part 1 (fixed):** a Jupiter-size and an Earth-size planet crossing a Sun-size star. Two guesses, one Run.
- **Part 2 (controls, pink):** (a) a planet-size slider (0.5 to 20 Earth radii, log scale) with jump buttons for real sizes (Earth; Jupiter, 11.2 Earth radii; TOI-700 b at about 1.0, c at 2.6, d at 1.2, with the sizes in Earth radii as NASA states them) and a star-size slider (0.2 to 3 Sun radii, log scale, the Sun as the only real jump button because no page read gives another star's radius), the readout giving the dip in percent and parts per million; (b) an orbit-time slider (1 to 400 days, log scale) with jump buttons (TOI-700 b, c and d at 10, 16 and 37 days; Earth's 365 days is **not** a button until a page is read; NASA's pages give it as a year), the readout giving how many dips fall in one 27.4-day sector. Two drawings follow (A: the star's disc and the planet's disc, and the brightness through the crossing, with the dip drawn to the true scale of the chosen numbers; B: a bar for one sector with a tick for each dip). A note says that the guesses do not change the drawings or tables but these settings do.

## Prediction Activity

**Prediction 1 (the Jupiter-size dip):** "A planet as big as Jupiter crosses in front of a star as big as the Sun, as seen from far away. By what fraction does the star's light drop while the planet crosses it? (The Sun's radius is 695,700 km and Jupiter's is 71,492 km.)" Choices: about 0.0001, 0.001, 0.01, 0.1, 1 or 10 percent. *Held back: the formula, the real value, the area idea, Earth's dip.*
**Prediction 2 (the Earth-size dip):** "Now a planet as big as Earth (radius 6,378 km) crosses the same star. By what fraction does the star's light drop?" Same choices. *This is a separate guess from Prediction 1, so the two answers do not have to agree.*

Both guessed before Run, locked after it, with Start over always visible. **White guess marks (§14):** a white marker with a YOUR GUESS box on Picture 1's depth axis and on Picture 2's depth axis at the chosen value, drawn only after the real mark beside it, and a white dip of the guessed depth on the to-scale light curve. No "right" or "wrong": the tutor marks them. The real values are 1.056 percent (nearest choice: 1 percent) and 0.0084 percent (nearest choice: 0.01 percent).

## Experiment Behavior

### Introductory text (draft; no answers given, §12; the Chandra, Planck and Gaia pattern)
Order: the opening fact, the question, what you will do, meet TESS, the drawing, the table, the idea of a transit, the steps, the new words, the assumptions, the neutral links.
- **Opening fact:** "A planet crossing in front of its star blocks a little of the star's light. TESS watches the brightness of a great many stars for the tiny dips this causes." (NASA, "the detection method that gave TESS its name".)
- **The question:** how much does a planet dim its star, and what can a dip tell us?
- **What you will do:** guess two numbers, press Run, watch two pictures fill in, try your own planet sizes, star sizes and orbit times, read the results and meet the tutor. The introduction says in plain words that the guesses never change the real pictures or tables, that they are drawn in white and shown again beside the results, and which controls change which drawings (§14).
- **Meet TESS:** a labelled drawing, **our own** (NASA's pictures of the spacecraft have no printed labels and are linked, not copied), with numbered parts that match the steps: the four cameras, the detectors, the solar panels, the spacecraft's body and its antenna (only what pages state).
- **"TESS at a glance"**, a table of what / the facts / where it comes from (launch, the people who run it, the orbit, the cameras, the detectors, the light it sees, the sectors, the sky covered, the cadence, the mission stages, the data, the counts as of October 2026), with a swipe hint and a note on where pages disagree (launch date, field of view, sky share, the counts).
- **"What a transit is"**, in plain words, with the finger-and-coin comparison (a coin held in front of a lamp dims the room, a bigger coin dims it more: this page's own comparison), **without** any number or the area rule.
- **"How TESS works"**, a numbered list that follows the drawing's labels (the four cameras and the sector; the detectors and the light; the orbit and the downlink; looking at a sector for about 27 days; the next sector; the data, the candidates and the follow-up).
- **New words:** transit, exoplanet, light curve, depth, parts per million, sector, TOI, candidate, false positive, CCD, orbit period, L2 (from Chapter 0, not used here), the Sun-size star.

### Display (Four Parts, §14)
Part 1 "Predict, then watch" (amber): the two guesses, Run, Picture 1 (a Jupiter-size planet and the Sun, to scale, with its dip on a depth axis) and Picture 2 (an Earth-size planet beside Jupiter's, on the same axis and, in panel B, the two dips to the true scale of one light curve). Part 2 "Now try it yourself" (pink) with Drawings A and B; Part 3 "The results" (teal); Part 4 "The tutor" (blue). Parts 2 to 4 appear after the first Run (§14). A "Start over" button always visible; the guess is locked after Run.

### Captions (to be drafted in full at each picture's build step, to the Gaia standard)
Every picture gets its full "How to read this diagram" caption in its own UI step (§14): names every drawn element, defines "percent", "parts per million" and "light curve", a worked moment with real numbers, and "what to look for" items each in three parts (Look at / What it means / Why it matters), each shown only once its feature is drawn. A "Where the real picture comes from" line under each separates what NASA states (the radii, the mission facts), what is calculated here (every depth, every count of dips) and what is imagined (the trial sizes and orbit times).

## Results Display (Part 3)

The reading guide of §14, with the owner's rules:
- **Table 1, check-up** (calculated here beside a page's figure or the same number by a second route): the depth from the radii squared against the depth from the areas of the two discs (the same); Jupiter's diameter over Earth's, 11.21, against NASA's 11.21 (the same, rounded); Jupiter's depth over Earth's against the square of 11.21 (the same); two orbits of TESS, 27.4 days, against NASA's "at least 27 days" (more, by a hair); the 679 confirmed in September 2025 beside 1,000 in October 2026 (more, and dated; two different dates, not a contradiction). Only rows with a real reference.
- **Table 2:** the dip of a set of planets in front of the Sun (Earth, TOI-700 b, d, c, Jupiter), in percent and parts per million.
- **Table 3 (follows the controls; optional, §14):** the learner's planet size, star size and orbit time beside their starting values, "the same" in every row at the starting values, and a second small table of how many dips fall in one sector for TOI-700's three periods and the learner's.
- A note under each table, "What this table tells us" (what it is, what it means with the real numbers, why it matters, how sure the numbers are; Table 3's "What your numbers show" updates with the settings).
- **The learner's predictions beside the results**, as a short block of the guess, its question and the table row, showing the guess only.

## Tutor (Part 4; three typed questions, then the explanation; §12, §13)

1. **Observe:** "Look at Pictures 1 and 2. Where do the cyan marks sit, and what is each measuring?"
2. **Compare:** names the white markers and YOUR GUESS boxes (both pictures, and the white dip in panel B) and Table 2's bracketed guesses; says nothing is marked yet.
3. **Conceptual:** "A friend says: a deeper dip means a heavier planet. What does the dip tell us, and what does it not?" (Drawing A is the pointer.)
4. **Explanation** (marks both guesses first, with the nearest-choice rule; "nothing here is graded"): (1) the transit method in NASA's words, and a dip as a drop in the brightness curve; (2) the depth: the ratio of the two areas, so the radii squared (the Archive's and ESA's wording; "this page's sum"), Jupiter 1.056 percent and Earth 0.0084 percent worked step by step, the 126-fold difference, and why the same planet in front of a smaller star dips deeper; (3) why a small planet is hard to see: 84 parts per million is a very small dip, with the limit stated (no page read gives TESS's precision, so the page does not say whether it could see it); (4) the orbit and the sector: 27 days, the 13.7-day orbit, TOI-700's three periods and what one sector can show of each, and the overlap near the poles (NASA, "for sensitivity to smaller and longer period planets"); (5) from dip to planet: a TOI, a candidate, false positives, follow-up with photometry, spectroscopy, imaging and radial velocity (NASA/TFOP); the counts, dated; (6) the answer to the friend's question (a dip tells the size, through the area; a mass needs other measurements: NASA calls TOI-700 "a prime candidate for precise mass measurements"); (7) how sure we are (the percentages are calculated from radii; no page gives them; the star's real dimming at its edges; the real counts are given by different pages and dates); (8) where next (Webb, a planned direction).

## Field Guide (after the explanation; the Gravity 7 standard)

1. **How big is the dip (try it):** a planet-size slider and a star-size slider with the real sizes, giving the dip in percent and parts per million.
2. **How many dips in a sector (try it):** an orbit-time slider and TOI-700's three planets, drawing a sector with a tick for each dip.
3. **TESS's story:** launch (18 April 2018, with MIT's 20 April noted), the orbit, the prime mission and its two extensions (the third's status not stated), sector 109 and 110 as of October 2026 as NASA's page gives them, the data and the archive.
4. **What TESS found:** the May 2026 all-sky map (NASA/MIT/TESS and Veselin Kostov, unchanged, credited), the spacecraft concept picture (NASA Goddard SVS, unchanged), TOI-700 (the first Earth-size planet in its star's habitable zone), TOI-1338 b (the first circumbinary system), the counts as of October 2026 with the 1,000 milestone, and the "puffiest planets" of June 2026 only after that page is read in full.
5. **Where TESS stands in December 2026:** in an extended mission, in Sector 109 or 110, with the archive's candidate count; the third extension a gap.
6. **Next.** Plus a "Where this guide comes from" note saying which sentences are the page's own.

## Links ("Want to know more?")

Before the run: NASA's "What's a transit?" and "What is an exoplanet?", NASA's TESS home page, the TESS Science Support Center's "What is TESS?" and MIT's TESS site (no depth rule on any of them). After the run: NASA's "How we find and characterize" (the TESS dip), the NASA Exoplanet Archive's "How Predicted Observables for Exoplanets are Calculated" and ESA's "Hack an Exoplanet" (the area rule), NASA's planet fact sheets (the radii), the sector page, the all-sky map's page, the 1,000-planet release, the TOI-700 release, the TESS paper (arXiv:1406.0151), and NASA's habitable-zone page. Not linked, and why, are in the source check.

## Words and formulas (collapsed)

Transit; exoplanet; light curve; depth (percent and parts per million, worked: 0.0084 percent = 84 ppm); the ratio of areas and the formula depth = (Rp ÷ Rs)², **held back until after the run** because it answers both predictions, with Jupiter and Earth worked; sector; TOI, candidate, false positive; CCD (from Chapter 4); orbit period; the habitable zone (field guide); radius (equatorial against volumetric mean, with the three NASA values each).

## Images

Candidates (none yet downloaded or viewed): **(1) "TESS Reveals Dazzling Night Sky"** (NASA/MIT/TESS and Veselin Kostov, 13 May 2026, markers and a key); **(2) "TESS Artist Concept Images"** (NASA's Goddard Space Flight Center SVS, Britt Griswold, 22 Sep 2017, no labels). Used unchanged, at their original size, with the credit as printed and a link to the page and to NASA's media guidelines, nothing drawn on them. The spacecraft drawing and the transit drawing are **our own**. New files need a Vite restart.

## Required Physics Tests (`src/physics/tessChapter.test.ts`)

The depth for Jupiter and Earth in front of the Sun; the depth from the areas of two discs equal to the radius ratio squared; round trips; the ratio of the two depths equal to the squared ratio of the radii (125.7); a smaller star gives a deeper dip by the inverse square; units (percent, ppm); the dip count for 10, 16 and 37 days in a 27.4-day sector for several phases, and its range; the nearest-choice rule for both guesses (1 and 0.01 percent); NASA's radii against the constants; TOI-700's three sizes and periods; the counts and their dates.

## Decisions Needing Human Review (all twelve decided 2026-12-22: the recommendation taken in each case)

1. **Two predictions** (the Jupiter-size dip and the Earth-size dip), as for Planck and Gaia. Alternative: one prediction (Earth's).
2. **The depth rule's wording.** No plain NASA page states it. Recommended: credit the NASA Exoplanet Archive and ESA's Hack an Exoplanet for the area rule and say that no plain NASA page was found; hold the formula back until after the run.
3. **The percentages are calculated here.** No official page gives "Jupiter 1 percent, Earth 0.01 percent". Recommended: show 1.056 and 0.0084 percent as the page's sums from NASA's radii and say that "about 0.01 percent" is only a rough rounding of the second.
4. **Equatorial or volumetric radii.** Recommended: use the equatorial radii for the planets (71,492 and 6,378.137 km) and the Sun's single listed 695,700 km, and give the volumetric means beside them (the Jupiter dip would be 1.010 percent, Earth's 0.0084 percent); both round to the same nearest choices.
5. **How many transits are enough, the length of a dip, the chance of a transit, TESS's precision.** None is on a page read. Recommended: the page says nothing about them, and the sector drawing shows only how many dips fall in one sector.
6. **A sector is 27.4 days.** Recommended: this page's own sum (two orbits), with NASA's "at least 27 days" beside it.
7. **The counts.** Recommended: the Archive's 8 October 2026 figures (1,000 confirmed, 4,823 candidates) and NASA's September 2025 pair (679 and 5,165), each dated, no verdict; the undated counts page is not used.
8. **Where pages disagree** (launch 18 or 20 April 2018; the field of view 24 × 96 or 24 × 90; the sky share 85, 75 or "over 85" percent). Recommended: show both and name the page, no verdict.
9. **The drawings are our own**, because NASA's spacecraft pictures have no printed labels and no labelled transit diagram was found. Alternative: link NASA's pictures and draw none.
10. **The conceptual question** (a deeper dip means a heavier planet?) and its answer. Recommended, because every point of it is on a page read (NASA: the dip tells size; the follow-up includes radial velocity; TOI-700 is "a prime candidate for precise mass measurements").
11. **The puffiest planets (June 2026)** appear only once that page has been read in full. **TOI-270 and the others** are left out.
12. **Images:** the May 2026 all-sky map and the spacecraft concept picture, unchanged, with NASA's credit and guidelines (no page gives its own licence line). Recommended, once they are downloaded and viewed.

## Build Order (once approved; one step at a time, §6)

1. Physics module and tests. 2. Basic UI: chapter, introduction (with "TESS at a glance" and "How TESS works"), our drawing, Words box, links, Part 1 with Picture 1, and the registration in `src/App.tsx`. 3. Picture 2 and both guesses' marks. 4. Part 2 with Drawings A and B. 5. Part 3 with the reading guide. 6. The tutor (three questions) and the chapter summary. 7. The field guide with its pictures. 8. Complete-flow check and review. Each step is checked in a browser, tested, reported, and stopped.

## Success Criteria

Physics and render tests pass; `tsc --noEmit -p tsconfig.app.json`, `npm run build` and the full suite pass; the page is checked in a browser; the owner has reviewed the wording and the finished page.

## Explicit Exclusions

No shape of a dip, no limb darkening, no transit length, no chance-of-transit calculation, no claim about TESS's precision or about how many transits are enough, no habitable-zone calculation, no use of an image whose credit has not been read, no edit of a NASA image, no NASA mark or logo, and no claim that a planet's mass follows from its dip.

## Not built

Build steps 3 to 8: Picture 2 and the second guess's mark, Part 2, Part 3, the tutor, the field guide, the complete-flow check. No images yet.

## Implementation Notes

**Build step 1 (2026-12-22): the physics module and tests. Committed 2026-12-22 together with step 2.** New `src/physics/tessChapter.ts` and `src/physics/tessChapter.test.ts` (23 tests, all passing; type check clean). The module holds the constants with their sources (NASA's radii: the Sun 695,700 km, Jupiter 71,492 km and Earth 6,378.137 km equatorial, with the volumetric means 69,911 and 6,371.000 km beside them; NASA's 11.21 for Jupiter's diameter over Earth's; TESS's 13.7-day orbit; the sector of two orbits, 27.4 days, beside NASA's "at least 27 days"; TOI-700's three planets with their sizes and periods; the two dated counts); `transitDepth` (the radii squared) and `transitDepthFromAreas` (the same from the two discs' areas, the Archive's and ESA's wording), which agree; percent and parts-per-million conversions; the inverse `radiusFromDepth`; `trialDepth` (a size in Earth radii and a star in Sun radii, for Part 2); `dipsInSector` and `dipRange` (the fewest and most dips in one 27.4-day sector: TOI-700 b 2 to 3, c 1 to 2, d 0 to 1); the six depth choices for both guesses (0.0001 to 10 percent), their markers, `tessNumbers` and `markGuesses`. **The numbers:** Jupiter in front of the Sun gives **1.056 percent** (10,560 ppm) and Earth **0.0084 percent** (84 ppm), Jupiter's dip 125.65 times Earth's (the square of 11.209); the nearest choices are 1 percent and 0.01 percent; with the volumetric means Jupiter's dip would be 1.010 percent and Earth's 0.0084 percent. A smaller star gives a deeper dip in the inverse square (half the radius, four times). Not in this step: the technical-facts table for the introduction, the Part 2 sliders, jump buttons and readouts, and the check-up rows (steps 2, 4 and 5), as for Planck and Gaia.

**Build step 2 (2026-12-22): the basic UI. Approved by the owner and committed 2026-12-22 together with step 1.** New `src/components/TessChapterExperiment.tsx`, `TessChapterPictures.tsx` (our labelled drawing, Picture 1 `PictureJupiterDip` and its caption), `TessChapterWordsBox.tsx` and `TessChapterExperiment.test.tsx` (18 render tests); `tessChapter.ts` gained `TESS_TECH`, `totalFieldLongDegrees` and `totalCcds` (24 physics tests in all); the chapter is registered in `src/App.tsx` (appended after Gaia, group "Our Eyes in Space", with a draft summary and a "What's next" pointing to Webb, a planned direction only). **The introduction** follows the Chandra, Planck and Gaia pattern: the opening fact (a planet too small to see gives itself away by dimming its star; NASA's "the detection method that gave TESS its name"), the question, what you will do, "Meet TESS" (with the launch date as NASA and MIT give it and the Exoplanet Archive's count of 1,000 planets of 8 October 2026), **our own labelled drawing** (three numbered parts: the four cameras fanned out with their 24° wedges, one camera's detector of four CCD chips, the body; plus a diagram of the 24° × 96° strip the four make; solar panels and anything else that no page read describes are not drawn, and the drawing says so), an 11-row "TESS at a glance" table (launched, who runs it, orbit, cameras, detectors, light, sectors, sky covered, how often it looks, stages, data and counts) with a swipe hint and a note on where pages disagree, "What a transit is" (a coin between a lamp and the wall, no number and no rule), a six-step "How TESS works" that follows the drawing's labels, the new words, the assumptions, the statement that predictions never change the pictures, and five neutral links (NASA's "What's a transit?", "What is an exoplanet?", TESS home, HEASARC's "What is TESS?", MIT). **Part 1** has both predictions (six choices each, the same for both), Run, Start over (always visible, greyed out until there is something to clear), a one-stage run and **Picture 1**: a Sun-size disc and a Jupiter-size disc drawn to the same scale from NASA's radii, a percent axis (0.00001 to 100, log) with a matching parts-per-million axis below, the real dip as a cyan diamond on both (1.06 percent, 10,600 ppm, "calculated here"), and the white YOUR GUESS box and arrow above the percent axis. The caption names every element, credits the area rule to the NASA Exoplanet Archive and ESA and says that no plain NASA page was found, works 71,492 ÷ 695,700 = 0.1028 and its square, gives four three-part look-fors and a "Where the real picture comes from" line, and does not mention Earth's dip. **The Words box** gives every term before the run but **no formula** (it says so); the formula and worked examples for Jupiter and Earth, the equatorial and the volumetric means (1.01 percent for Jupiter) appear after Run. **After the run:** six more links (NASA's "How we find and characterize exoplanets", the Archive's and ESA's pages on the rule, the three planet fact sheets, the sector page, the TESS paper) and a temporary build note. **Differences from the specification (for approval):** (1) the Moon's half-degree width is used in the drawing's note as common knowledge; (2) "a stretched-out orbit" and the coin comparison are this page's own wording and said to be; (3) the table gives no figure for the spacecraft's size or mass (only a search snippet); (4) the drawing's label 3 says the body keeps the pictures until they are sent, which follows HEASARC's "Data stored on the SSR are downlinked every 13.7 days at orbit perigee" (the recorder's place in the body is this page's reading). **Tests:** the full suite (275 files, 8,114 tests), the type check and `npm run build` pass. **Checked in Chrome** (localhost:5316, wide window): the drawing (a fault found and fixed: the left labels ran off the edge), a run with both guesses, Picture 1 with the white mark following the guess (0.1 percent). **Not checked:** the rest of the introduction read in a browser, a narrow window, dark mode, other browsers, every guess combination.
