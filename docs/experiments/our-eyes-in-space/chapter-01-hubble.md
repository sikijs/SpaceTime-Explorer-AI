# Our Eyes in Space — Chapter 1: Hubble, How Much Light, How Sharp?

**Status: APPROVED by the owner on 2026-12-21 ("approved", taken with my recommendation on each of the nine decisions at the end: show NASA's 40,000 and our 117,551 side by side with no verdict; do not use NASA's dime comparison; the larger-of-two sharpness model; accept the weak sources with their gaps stated; two predictions; the four NASA-hosted pictures; the ground-mirror conceptual question; Hubble's future as a dated request for information; the 1995 Deep Field hook and the bucket comparison). All eight build steps are done (physics module; basic UI; Picture 2 and the second guess's mark; Part 2 and Drawing A; Part 3, the results; Part 4, the tutor; the field guide with the four NASA pictures; the complete-flow check and review). Awaiting the owner's review of the finished page and approval of the wording. The learner-facing wording below is still a draft until the owner approves it line by line (§28.1).** Sources and gaps: `chapter-01-source-check.md` (searched 2026-12-21) and `01-source-check.md`. All learner-facing wording below is a draft for approval line by line (§28.1). Numbers marked "calculated" are the agent's arithmetic, to be reproduced in the physics module and its tests.

## Overview

Chapter 0 showed why Hubble flies: the air blocks some of the light it looks at. This chapter asks what Hubble's mirror then does with the light that reaches it. The learner makes two predictions: **how many times more light** Hubble's 2.4 m mirror gathers than a human eye, and **how much finer a detail** it can separate than a ground telescope can. A tested model gives both numbers, a drawing lets the learner try other mirror sizes, and the tutor explains what makes a mirror a light bucket and what limits its sharpness.

## Learning Objective

After this chapter the learner can say, in their own words:
- a mirror gathers light in proportion to the area of its opening, so doubling its width gathers four times as much;
- how sharp a telescope can be depends on its width and on the wavelength of light (wider is sharper, longer waves are blurrier), and on the air for a telescope on the ground;
- Hubble is both a very large light bucket and a very sharp eye, and its story (a flawed mirror, a repair, a long life) shows how much its sharpness matters.

## Physical Situation

Light from a distant point of light (a star) arrives at a circular opening (an eye's pupil, a mirror). Two things are worked out: how much light the opening gathers, and the smallest angle between two points that it can still tell apart.

### Simplifying assumptions (stated to the learner)
- Every opening is a perfect circle and every mirror is perfect. (Hubble's first mirror was not, which is part of the field guide's story.)
- Light gathered is proportional to the area of the opening. Nothing is lost in the mirror, the camera or the eye.
- The sharpest detail an opening can separate is set by the spreading of waves (the diffraction limit, θ = 1.22 × wavelength ÷ diameter). The ground adds blur from moving air ("seeing"), which is a number the learner chooses.
- Everything is for visible light of 550 nanometres unless the page says otherwise.

### Not introduced
Telescope design (a mirror's shape, focus, detectors), colour, exposure time, adaptive optics, and every other telescope's results (they have their own chapters).

## Physics Model

All in `src/physics/hubbleChapter.ts`, with no React.

- **Constants (sourced):** Hubble's mirror 2.4 m (NASA); a dark-adapted pupil of 7 mm (University of Virginia lecture notes; no NIH or NEI page found); NASA's stated "40,000 times more light than the human eye" and "0.05 arcsecond"; NASA's 2004 ground comparison (seeing about 0.8 arcsec, Hubble's ACS about 0.08 arcsec); visible light 550 nm (the OpenStax worked example); 1 arcsecond = 1/3,600 degree = 4.848 × 10⁻⁶ radians.
- **Light gathered:** `lightGatheredRatio(diameterA, diameterB) = (A / B)²`. Hubble against a 7 mm pupil: **117,551** (calculated). `pupilImpliedBy(ratio, diameter)`: the pupil that would give NASA's 40,000, **12 mm** (calculated).
- **Sharpness:** `diffractionLimitArcsec(diameterM, wavelengthM) = 1.22 × λ / D` in radians, converted to arcseconds. Hubble at 550 nm: **0.0577** arcsec (calculated). Doubling the diameter halves the angle.
- **The ground:** `effectiveResolutionArcsec(diffractionArcsec, seeingArcsec)` returns the larger of the two (a simplification, flagged for approval; in space the seeing is 0). With seeing 0.8 arcsec, a ground telescope of any size that has a diffraction limit below 0.8 gets 0.8.
- **How much finer than the ground:** `sharpnessRatio = groundResolution / hubbleResolution`: 0.8 ÷ 0.0577 = **13.9** (calculated); 0.8 ÷ 0.05 = 16 using NASA's figure; 0.8 ÷ 0.08 = 10 using the ACS figure.
- **Two points apart:** `isResolved(separationArcsec, effectiveResolutionArcsec)`: resolved when the separation is at least the effective resolution (the textbook's Rayleigh criterion).
- **An honest comparison:** `widthAtDistance(angleArcsec, distanceKm)`: 0.05 arcsec at 138 km is **33 mm** (calculated).
- **Guess helpers:** the five light choices (about 100, 1,000, 10,000, 100,000 and 1,000,000 times) and the four sharpness choices (no sharper, about 2, 10 and 100 times), the nearest choice to a real value on the log scale, and each guess's marker position.
- **Telescope list** (sourced mirror sizes only): the eye 7 mm, TESS's cameras 10.5 cm (NASA HEASARC), Euclid 1.2 m (ESA), Hubble 2.4 m, Roman 2.4 m (NASA), Webb 6.5 m (NASA).

## Learner Controls

- **Part 1 (fixed):** the real mirror (2.4 m), a 7 mm pupil, 550 nm, and the ground's seeing 0.8 arcsec (NASA's number). Two guesses, one Run.
- **Part 2 (controls, pink):** a mirror-width slider (7 mm to 10 m on a log scale) with six jump buttons (the eye, TESS's camera, Euclid, Hubble, Roman, Webb), a pupil choice (trial: 2 to 8 mm), a ground seeing choice (trial: 0.5, 0.8, 1, 2 arcsec), a wavelength choice (550 nm or 2 µm) and a star-separation slider (0.02 to 2 arcsec). Drawing A, "Can you tell two stars apart?", follows them. A note says the guesses do not change the drawing or the tables, but these settings do; where Table 2 exists, it follows no control and says so.

## Prediction Activity

**Prediction 1 (light):** "Hubble's mirror is 2.4 metres across. A dark-adapted human eye's pupil is about 7 millimetres across. How many times more light does Hubble's mirror gather than the eye?" Choices: about 100, 1,000, 10,000, 100,000 or 1,000,000 times.
**Prediction 2 (sharpness):** "A good telescope on the ground sees details no finer than about 0.8 arcseconds, because the air blurs the view. How much finer a detail can Hubble separate?" Choices: no finer, about 2, about 10 or about 100 times finer.

Both are guessed before Run, locked after it ("Your prediction is locked while you try other settings. To change it, press Start over."), and Start over is always visible, greyed until needed. **White guess marks (§14):** a white marker with a YOUR GUESS box on Picture 1's light axis and on Picture 2's angle axis, at the position of the chosen factor (so a different guess gives a visibly different mark), drawn only after the real marker beside it. No "right" or "wrong": the tutor marks them.

## Experiment Behavior

### Introductory text (draft; no answers given, §12)

> **Opening hook (boxed callout, source: NASA, "Hubble Deep Fields"):** *In December 1995, Hubble stared at one tiny, apparently empty patch of sky for ten days. It found about 3,000 galaxies.*
>
> **The question.** What does it take to see something that faint, and that small? Two things: gathering enough light, and keeping it sharp. How good is Hubble at each?
>
> **What you will do.** Guess how many times more light Hubble's mirror gathers than an eye, and how much finer a detail it can separate than a ground telescope. Run the experiment, compare, then try other mirror sizes yourself.
>
> **A light bucket.** Rain falls on a wide bucket and on a narrow one. The wide bucket collects more, in proportion to the area of its opening. A mirror is a bucket for light. *(Daily-life comparison, owner to approve.)*
>
> **Sharpness.** Two stars close together look like one blur if the telescope is not sharp enough. Astronomers measure how close two points can be and still be told apart as an angle, in **arcseconds**: an arcsecond is 1/3,600 of a degree. A coin about 3.3 cm across, seen from 138 km away, covers about 0.05 of one. *(Calculated here; NASA's own coin comparison is not used, see the source check.)*
>
> **Some new words:** diameter and area; mirror and pupil; arcsecond; resolution (the smallest detail that can be told apart); diffraction (waves spread out when they pass through an opening); seeing (blur from moving air).
>
> **Assumptions.** Perfect circles, perfect mirrors, visible light, no losses; the ground's blur is a number you can change.
>
> **Your predictions never change the real pictures or tables.** They are drawn on them in white and shown again beside the results. The settings in Part 2 change the drawing in Part 2, and nothing else.

### Display (Four Parts, §14)

- **Part 1 "Predict, then watch" (amber):** the two guesses, Run, Start over, then two pictures built in stages. Stage 1 draws **Picture 1**, "How much light does a mirror gather?": a log axis from 1 to 1,000,000 times an eye, with the eye at 1, Hubble's mirror at 117,551 (cyan, calculated), NASA's stated 40,000 (green, stated by NASA), and the white guess. Stage 2 draws **Picture 2**, "How fine a detail?": a log axis in arcseconds, with a ground telescope's 0.8 (green, NASA 2004), Hubble's calculated 0.058 (cyan), NASA's 0.05 and the ACS's 0.08 (green), and the white guess at 0.8 divided by the chosen factor. Every drawn thing is labelled; each picture has a caption and a "Where the real picture comes from" line.
- **Part 2 "Now try it yourself" (pink):** the controls and **Drawing A**, two panels: "From space (no air)" and "From the ground (seeing s)", each showing two stars as blurred discs. A readout says whether each panel shows two stars or one blur.
- **Part 3 "The results" (teal):** below.
- **Part 4 "The tutor" (blue):** below, then a field guide.
- Parts 2 to 4 appear as soon as the first run finishes (§14).

### Captions (to be drafted in full at the picture's build step, to the chapter 0 standard)
Each has "How to read…", every element named, units defined (arcsecond, log scale), a worked moment with the module's numbers, three-part look-for items (Look at / What it means / Why it matters), and "Where the real picture comes from" separating measured (NASA's statements), calculated (the module) and imagined (the learner's trial settings). Items appear only once their feature is drawn.

## Results Display (Part 3)

1. **Table 1, a check-up**, with a plain reading using "the same", "more" or "less", never a cut-off:
   - light gathered, calculated (117,551) against NASA's 40,000: **more** (2.9 times);
   - the pupil NASA's figure would need (12 mm) against the 7 mm used: **more**;
   - Hubble's sharpness, calculated (0.058 arcsec) against NASA's 0.05 and the ACS's 0.08: **more** than the first, **less** than the second;
   - the ground's 0.8 arcsec against Hubble's: 13.9 times (calculated), 16 times (NASA's 0.05), 10 times (the ACS);
   - 0.05 arcsec at 138 km as a width: 33 mm (calculated).
2. A note under it headed "What this table tells us" (what it is, what it means with the real numbers, why it matters, how sure), including the two disagreements with NASA's own text, with no verdict on why.
3. **Table 2 (follows no control):** the six telescopes of the list: mirror width, light gathered against the eye, and the sharpest detail it could separate for light of 1 µm, with a note.
4. **The learner's predictions beside the results** (guess only, with a small tag on the row).
5. A "Where this stands" box: NASA's figures are stated, not derived; two do not match arithmetic; three sources are weak (the pupil, the formula, the seeing).

## Tutor (Part 4; three typed questions, then the explanation; §12, §13)

1. **Observe:** "Look at Picture 1 and Picture 2. Where do the cyan and green markers sit, and how far apart are they?"
2. **Compare:** names the white markers and the YOUR GUESS boxes and Table 1; says nothing is marked yet.
3. **Conceptual:** "Suppose a ground telescope had a mirror four times wider than Hubble's. It would gather more light. Would its pictures also be sharper? Why or why not?"
4. **Explanation** (marks both guesses first, with the nearest-choice rule): (1) what a mirror gathers: area, with (2400 ÷ 7)² worked step by step and the bucket comparison; (2) NASA's 40,000 against 117,551: what we know (the arithmetic) and what we do not (how NASA got its figure), and that the pupil it implies is 12 mm; no verdict; (3) what sets sharpness: 1.22 × λ ÷ D, worked for Hubble (0.058 arcsec), and the halving when the width doubles; (4) why the ground cannot match it: seeing 0.8 arcsec, 13.9 times coarser, and what that does to two stars in Drawing A; (5) **the conceptual question's answer:** a mirror four times wider gathers 16 times more light and its diffraction limit is 4 times finer, but the air's blur sets the floor, so on the ground the picture is no sharper unless the blur is removed, which this chapter does not model; (6) a story that shows why sharpness matters: Hubble's first mirror was ground too flat at its edges "by a fraction of the width of a human hair", the stars had fuzzy halos, and COSTAR fixed it in 1993 (NASA's history page); (7) how sure we are (the sources and gaps above); (8) where next: Chandra.

## Field Guide (after the explanation; the Gravity 7 standard)

1. **A light bucket (try it):** a mirror-width slider with the six jump buttons, giving the area ratio against the eye; with the photograph of the primary mirror (NASA, credit "Image Credit: NASA").
2. **How sharp, and why (try it):** a wavelength slider and the diffraction limit for Hubble's mirror, the same mirror at 2 µm against 550 nm (so Webb's infrared is blurrier at the same size: 0.077 arcsec for 6.5 m at 2 µm, calculated); with NASA's M100 comparison (a ground telescope, Hubble before and after the 1993 repair; credit "NASA, STScI").
3. **Hubble's story:** launch on 24 April 1990 (NASA); the halos; COSTAR in December 1993; five servicing trips by shuttle crews; the last one installed new instruments; with the photograph of Hubble released at the end of the fourth servicing mission (credit "Image Credit: NASA").
4. **What Hubble found:** the 1995 Deep Field (about 3,000 galaxies from 342 exposures, "four billion times fainter than the human eye can see") and the 2004 Ultra Deep Field (10,000 galaxies), with the Ultra Deep Field picture (credit "NASA, ESA, and S. Beckwith (STScI) and the HUDF Team"); the expansion-rate measurement (73 ± 1 against 67.5 ± 0.5 km/s/Mpc), pointing to the "Hubble tension" chapter of Cosmic Horizons; 1.7 million observations and over 23,000 papers (NASA, September 2026).
5. **Where Hubble stands in December 2026:** two working gyros, one-gyro mode, the slow fall of its orbit, and NASA's request for information on a boost, servicing or re-entry (a request, not a decision).
6. **Next.** Plus a "Where this guide comes from" note that says which sentences are the page's own.

## Links ("Want to know more?"; neutral before the run, revealing after)

Before: NASA's "What Is the Hubble Space Telescope?" learner page (read), NASA's Hubble overview. After the run: NASA's "Hubble Optics" (it states the 40,000 and 0.05), "Why Have a Telescope in Space?", the 2004 ground-versus-Hubble comparison page, the history page, the Deep Fields page, the 2022 expansion-rate release, the request-for-information article, and the OpenStax chapter on the Rayleigh criterion (named as a textbook). Rule 3(c) gaps stated: no official page for the formula, typical seeing or the pupil.

## Words and formulas (collapsed)

Area and diameter (A = π D² ÷ 4, worked: the ratio needs only D²), arcsecond (and its conversion to radians), resolution, diffraction, seeing, the diffraction limit θ = 1.22 λ ÷ D with Hubble's numbers, the Rayleigh idea ("two points are told apart if they are at least that far apart"), and the pupil.

## Images (all NASA-hosted; ESA/Hubble's terms are unconfirmed so no ESA/Hubble picture is used)

The primary mirror photograph, the M100 comparison, the Servicing Mission 4 release photograph and the Ultra Deep Field, each credited as NASA prints it, each with a "Where the real picture comes from" line. They are downloaded into `public/images/our-eyes-hubble/` at the build step, after the owner approves the choice. After adding them the dev server needs a restart.

## Required Physics Tests (`src/physics/hubbleChapter.test.ts`)

Constants as sourced; `lightGatheredRatio` for Hubble against 7 mm (117,551), doubling the width (4 times), symmetry; the pupil NASA's figure implies (12 mm); the diffraction limit for Hubble at 550 nm (0.0577 arcsec), halving when the width doubles, proportional to the wavelength; `effectiveResolution` is the larger of the two and equals the diffraction limit in space; the sharpness ratios (13.9, 16, 10); `isResolved` at, above and below the limit; `widthAtDistance` (33 mm); the guess helpers (nearest choice on the log scale, a different guess gives a different marker position, guesses never change a result); the six telescopes' ratios and limits; a deliberate-break check; the 2,187-style complete-flow check (here 5 × 4 guess pairs) in the render tests.

## Decisions Needing Human Review

1. **NASA's "40,000 times" against the arithmetic (117,551 with a 7 mm pupil).** Recommended: show both and the pupil NASA's figure would need (12 mm), say plainly that we cannot tell how NASA got its figure, and give no verdict. Alternatives: use NASA's figure alone, or our calculation alone.
2. **NASA's dime comparison does not match its own 0.05 arcseconds** (33 mm, not a dime's width). Recommended: do not use it; use our own comparison (a coin about 3.3 cm across at 138 km) and record the mismatch in the results note.
3. **The sharpness model:** the larger of the diffraction limit and the seeing, a simplification, and the Rayleigh criterion for two stars. Approve or change.
4. **The pupil, seeing and formula sources are weak** (a university lecture, one 2004 NASA page for 0.8 arcsec, an OpenStax textbook). Accept with the gaps stated on the page (recommended), or ask for better ones before building.
5. **Two predictions** (light and sharpness) rather than one. Recommended: two.
6. **Images:** the four NASA-hosted pictures above, with NASA's credit lines, downloaded into the project. Approve the choice; ESA/Hubble's pictures wait until its terms can be read.
7. **The conceptual question** (a ground mirror four times wider) and its answer.
8. **Hubble's future** in the field guide: only NASA's request for information, dated and called a request, not a decision. The one-gyro date is not stated because only a snippet gave it.
9. **The hook** (the 1995 Deep Field) and the daily-life comparison (a bucket for rain).

## Build Order (once approved; one step at a time, §6)

1. Physics module and tests. 2. Basic UI: the chapter, the introduction, Words box, links, Part 1 with Picture 1 (and the registration in `src/App.tsx`, appended at the end of `chapters`). 3. Picture 2 and both guesses' marks. 4. Part 2 with Drawing A. 5. Part 3 with the reading guide. 6. The tutor (three questions) and the chapter summary. 7. The field guide with the four pictures. 8. Complete-flow check and review. Each step is checked in a browser (§28.4); commit only when asked (§28.5).

## Success Criteria

Physics and render tests pass; `tsc --noEmit -p tsconfig.app.json`, `npm run build` and the full suite pass; the page is checked in a browser; the owner has reviewed the wording and the finished page.

## Explicit Exclusions

Telescope optics beyond the diffraction limit (mirror shape, focus, detectors, exposure), adaptive optics, the other telescopes' results, any height or orbit claim beyond what the sources say, and any verdict on why NASA's two figures disagree with the arithmetic.

## Implementation Notes

**Build step 1 (2026-12-21): physics module and tests. Not committed.** `src/physics/hubbleChapter.ts` and `src/physics/hubbleChapter.test.ts` (33 tests). The module holds: the sourced constants (2.4 m mirror, 7 mm dark-adapted pupil, 550 nm, ground seeing 0.8 arcsec, NASA's 40,000 and 0.05 and 0.08, the 138 km of NASA's coin comparison); `lightGatheredRatio` (Hubble against a 7 mm pupil: 117,551), `diameterImpliedByRatio` (NASA's 40,000 implies a 12 mm pupil), `widerMirror` (the tutor's question: four times wider is 16 times the light and 4 times finer); `diffractionLimitArcsec` (Hubble at 550 nm: 0.0577), `effectiveResolutionArcsec` (the larger of the diffraction limit and the seeing), `sharpnessRatio` (13.9 calculated, 16 by NASA's 0.05, 10 by the ACS's 0.08), `isResolved`, `widthAtDistanceMm` (0.05 arcsec at 138 km is 33.45 mm); the two-star drawing's helpers (`blobProfile`, `dipFraction`, `twoStars`), a visible dip appearing exactly where the criterion says the stars are told apart; the guess helpers (five light choices, four sharpness choices, nearest choice on the log scale: 117,551 and 40,000 both land on 100,000, and 13.9 lands on 10; the marker positions); `hubbleNumbers()` for the pictures and the check-up; `compareValues` ("the same", "more" or "less", no cut-off); the six mirrors with a sourced size and their table (`mirrorTable`, compared at 1 micrometre); and the trial choices.

**Deliberate-break check:** seven breaks, each caught (the light ratio not squared, the diffraction factor 1.22 changed to 1, the larger-of-two changed to the smaller, the nearest choice on a linear scale, "resolved at the limit" changed from at-least to more-than, the mirror 2.4 changed to 2.5, and the arcsecond conversion). **One test of mine was wrong, not the code:** the dip between two blobs a full width apart is 0.875, not above 0.9; the test now checks the exact value.

**Checked:** the new test file (33 passed); the full suite; `tsc --noEmit -p tsconfig.app.json`; `npm run build`. **Not checked:** no interface exists yet; nothing from the module has been seen on a page.

**Build step 2 (2026-12-21): basic UI. Not committed.** New: `src/components/HubbleChapterExperiment.tsx` (title, hook, introduction, neutral links, Part 1 with both guesses, Run, Start over, the run's stage line, Picture 1 and its caption, the after-run links, and a temporary "Build note"), `HubbleChapterPictures.tsx` (Picture 1, `PictureLight`, and its caption), `HubbleChapterWordsBox.tsx` (the Words and formulas box in two modes) and `HubbleChapterExperiment.test.tsx` (22 render tests). Changed: `src/App.tsx` (the chapter appended at the end of `chapters`, so saved progress is not disturbed; it is second in the group; a draft chapter summary built from the module's numbers; "What's next" points to Chandra, in a draft that uses only the sourced "nested like barrels" and "ricochet at shallow angles").

**What is on the page.** Picture 1: a log scale from 1 to 1,000,000 times an eye; a grey diamond for the eye, a cyan diamond for the area rule's 117,551 (calculated), a green diamond for NASA's stated 40,000, and the learner's white arrow with a YOUR GUESS box above the axis (the real marks are below it, so a guess of "about 100,000 times", which lies just beside the calculation, hides nothing); a full caption with three look-for items, a worked moment (343 times wider, squared, is 117,551), and a "Where the real picture comes from" line separating stated by NASA, from a lecture, calculated here and imagined. Words and formulas: every term; both formulas with a neutral worked example (a 10 cm mirror against a 1 cm one) before the run, and the same formulas worked with Hubble's numbers (117,551; a 12 mm pupil; 0.0577 arcsec; 13.9) only after it.

**Differences from the specification, for the owner to decide:**
1. **The arcsecond is explained with a 1 cm button seen from 2 km away,** not the spec's 3.3 cm coin at 138 km. That coin is Hubble's own 0.05 arcsecond, the answer to Prediction 2, so it would have given it away (§12). A test keeps it out of the introduction.
2. **The pictures of the field guide are not downloaded in this step.** They belong to step 7 (the field guide), so no picture file has been fetched.
3. **One stage, not two.** Picture 1 is the only picture so far, so the run is one 1.6-second stage; Picture 2 will add the second stage in step 3.
4. The neutral links before the run are NASA's learner page, the Hubble overview and the Deep Fields page (the hook's source); the four that state the numbers (Hubble Optics, the 2004 comparison, "Why Have a Telescope in Space?", the OpenStax chapter) appear only after the run, with the source gaps stated.
5. A temporary dashed "Build note" shows after the run and must be removed when the later steps are built.

**Checked:** 22 new render tests; the full suite (253 files, 7,570 tests passed); `tsc --noEmit -p tsconfig.app.json`; `npm run build`. **In Chrome (localhost:5199):** the chapter is second in the group; both guesses and Run work; Picture 1 draws with the guess above the axis; two label faults found by eye and fixed (the cyan label running off the right edge, and the green dashed line cutting through the axis title); Start over clears the picture, the links and the note and greys itself out; a guess of 100,000 sits above the calculated diamond. **Not checked:** narrow widths, dark mode, other browsers, the top of the page's introduction on screen, a real learner.

**Build step 3 (2026-12-21): Picture 2 and the sharpness guess's mark. Not committed.** `HubbleChapterPictures.tsx` gained `PictureSharpness` and `pictureSharpnessCaption` (and a shared `scientificText` helper); `HubbleChapterExperiment.tsx` now runs in two stages (Stage 1: Picture 1, how much light; Stage 2: Picture 2, how fine a detail), names each stage, and shows each picture with its caption as its stage arrives; the temporary "Build note" now names only Parts 2 to 4. 36 render tests in all.

**Picture 2.** A log scale in arcseconds from 0.005 to 2, smaller (finer) to the left, with "◀ finer: smaller angle, sharper view" and "coarser ▶". Real markers below the axis: a telescope on the ground, 0.8 (green, NASA 2004); Hubble's ACS camera in theory, 0.08 (green, NASA 2004); the diffraction limit for a 2.4 m mirror at 550 nm, 0.058 (cyan, calculated); and NASA's 0.05 for Hubble in visible light (green). Their labels step down from right to left so that no dashed line crosses another label (a test checks the order). The learner's white arrow and YOUR GUESS box are above the axis, at the ground's 0.8 divided by the chosen factor (0.8, 0.4, 0.08 or 0.008), so a guess of "about 10 times finer", which lies on the ACS marker, hides nothing. The caption has the standard parts, three look-for items, a worked moment (1.22 × 550 nm ÷ 2.4 m = 2.80 × 10⁻⁷ radians = 0.0577 arcsecond; 0.8 ÷ 0.0577 = 13.9), and the three ratios (13.9, 16 and 10 times coarser). It does not answer the tutor's question about a wider mirror on the ground (a test checks).

**Found and fixed:** the exponent printed as "10⁻7" (a superscript minus and a plain digit); a shared `scientificText` helper now converts every digit, and a test keeps it so in the caption and the words box. In the browser: the ground's label ran off the right edge (shortened to "(NASA, 2004)", the "seeing" explanation is in the words box and caption), the dashed lines crossed the "arcseconds (log scale)" text (moved), and the 0.05 tick label sat under NASA's own line (the tick label was dropped; the marker names it). A stray hidden text line in the first draft was removed.

**Checked:** the full suite; `tsc --noEmit -p tsconfig.app.json`; `npm run build`. **In Chrome (localhost:5199):** both stages run and are named; Picture 2 draws with the guess above the axis and every label whole. **Not checked:** narrow widths, dark mode, other browsers, the other three sharpness guesses by eye, a real learner.

**Build step 4 (2026-12-21): Part 2, "Now try it yourself", and Drawing A. Not committed.** `HubbleChapterExperiment.tsx` gained Part 2 (pink heading and lead, the controls, two readout lines, Drawing A, its caption and a "trial values" line), shown as soon as the first run has finished; `HubbleChapterPictures.tsx` gained `DrawingTwoStars`, `drawingReadout`, `lightGatheredText`, `drawingTwoStarsCaption`, `widthText` and `wavelengthText`; `src/physics/hubbleChapter.ts` gained `windowHalfWidthArcsec`, `PART_TWO_DEFAULTS` and the slider ends (38 physics tests); 55 render tests in all. The temporary "Build note" now names only Parts 3 and 4.

**The controls (all the learner's own trial values).** A mirror-width slider from 7 mm to 10 m on a log scale, with six jump buttons (the eye, TESS's camera, Euclid, Hubble, Roman, Webb); a pupil choice (2 to 8 mm); a seeing choice (0.5, 0.8, 1, 2 arcsecond); a colour choice (550 nm visible, 2 µm infrared); and a star-separation slider (0.02 to 2 arcsecond). They start at Hubble, 7 mm, 0.8″, 550 nm and 0.3″, the case where Hubble tells the stars apart and the ground does not (a test checks it). Moving the mirror slider clears the telescope button. Start over restores every setting (checked in the browser).

**Drawing A.** Two panels on the same angle scale, "From space (no air)" and "From the ground (seeing s)", each showing the same two stars as two glowing cyan discs and a cyan curve of the brightness along the line between them; the stars' true positions are pink dashed lines labelled "star 1" and "star 2"; under each panel, "Sharpest detail here" and "Told apart: you can see two stars" or "Not told apart: one blur". Pink is the learner's imagined stars; cyan is calculated; no white. A test shows that widening the mirror sharpens the space panel and leaves the ground panel unchanged while the seeing is the larger number, and a test shows that the drawing's dip and the "told apart" words agree. The caption describes what each panel's width is (the diffraction limit in space; the larger of that and the seeing on the ground) without giving the tutor's answer about a wider mirror on the ground.

**Found and fixed:** the ground panel's glow spilled out of its box and "star 1" collided with the panel's subtitle (the glow is now clipped to the panel and smaller, and the star labels moved down a row); "gathers about 1 times as much light" (now "the same amount of light", with a "which is less" case for a narrower opening).

**Checked:** the full suite; `tsc --noEmit -p tsconfig.app.json`; `npm run build`. **In Chrome (localhost:5199):** Part 2 appears after the run; the readout matches the module (Webb at 2 µm gives 0.0774 arcsecond; a 7 mm opening at 2 µm gives 71.9); Drawing A shows two humps from space and one blur from the ground at the starting values; Start over restores the defaults. **Not checked:** narrow widths, dark mode, other browsers, touch use of the sliders, every combination of settings by eye, a real learner.

**Build step 5 (2026-12-21): Part 3, the results with the reading guide. Not committed.** New `src/components/HubbleChapterResults.tsx` (Part 3, teal), shown as soon as the first run has finished, after Part 2; `HubbleChapterExperiment.tsx` renders it; `src/physics/hubbleChapter.ts` gained `checkUp()` (seven rows, each with the value, the reference, "more", "less" or "the same", and the ratio; 45 physics tests); 67 render tests in all. The temporary "Build note" now names only Part 4.

**What Part 3 contains.** The lead; a "Where this stands (as of December 2026)" box (NASA's numbers are stated, not worked out on the pages read; two of NASA's figures do not match arithmetic and this page takes no side; three weaker sources; what was not checked); "Your predictions, beside the results" (guess only, "They are not marked here"); a "How to read these results" paragraph; **Table 1** (eight rows: light gathered 117,551 beside NASA's 40,000, "more", 2.9 times; the pupil NASA's figure would need, 12 mm beside 7 mm, "more", 1.7 times; Hubble's sharpest detail 0.0577 beside NASA's 0.05 ("more", 1.15 times) and the ACS's 0.08 ("less", 0.72 times); the ground's 0.8 as 13.9, 16 and 10 times coarser; and the 33 mm that 0.05 arcsecond makes at 138 km, not compared with NASA's dime), with each guess as a bracketed tag on its row, and its note; **Table 2** (the six openings, compared at 1 µm, following no control) and its note; a closing line. Each note is "What this table tells us" with what it is, what it means (real numbers, including the 6 mm and 8 mm pupils giving 160,000 and 90,000), why it matters and how sure the numbers are. No "close enough" or other cut-off words (a test checks, apart from the guide's own sentence saying it does not use them), and no verdict on why NASA's figures differ.

**For the owner to decide:**
1. The note says 33 mm "is wider than a US dime". The dime's size is common knowledge and was not read on a page (the "Where this stands" box says so).
2. Table 1 shows the three "how much finer" rows (13.9, 16 and 10) separately instead of picking one, so the learner sees how much the answer depends on which Hubble number is used. Say if you would rather show one.
3. Table 2 compares every opening at 1 µm only for fairness; the note says that each telescope really looks at its own colours.
4. The optional "published value" comparison for Part 2's settings was not added (the settings only move Drawing A, as the specification says).

**Found and fixed:** two tests of mine matched the guide's own sentences that disclaim the banned words ("does not say 'close enough'", "does not say that NASA is wrong"); the tests now exclude those sentences and check everything else. In the browser, Table 1 was wider than the page's content area, so its last column, the plain reading, was cut off until the learner scrolled sideways; its minimum width was lowered (to 720 px) so it fits on a normal desktop. "The pages I read" was reworded to "the pages read for this chapter".

**Checked:** the full suite; `tsc --noEmit -p tsconfig.app.json`; `npm run build`. **In Chrome (localhost:5199):** after a run, Part 3 appears after Part 2 with the "Where this stands" box, the predictions block and Table 1 (the guess tags on the first row and the first "how much finer" row), and the table fits without sideways scrolling. **Not checked:** Table 2 and the notes under each table on screen, narrow widths, dark mode, other browsers, a real learner.

**Build step 6 (2026-12-21): Part 4, the tutor. Not committed.** New `src/components/HubbleChapterTutor.tsx`; `HubbleChapterExperiment.tsx` now shows Part 4 (blue heading, lead, the tutor) as soon as the first run has finished and passes `onTutorComplete`; `src/physics/hubbleChapter.ts` gained `markGuesses()` (50 physics tests); 82 render tests in all. The chapter summary and "What's next" (drafted in step 2 in `src/App.tsx`) now show after the explanation. The temporary "Build note" now says only that the field guide is built in the next step.

**The sequence.** Three typed questions, one at a time, each needing a few words before "Continue": (1) observe Pictures 1 and 2; (2) compare, naming the white arrows, the YOUR GUESS boxes and Table 1's bracketed guesses, and saying nothing is marked yet; (3) "Suppose a telescope on the ground had a mirror four times wider than Hubble's. It would gather more light. Would its pictures also be sharper?" Then the explanation, which marks both guesses first ("matched" or "did not match", each against the choice nearest to the real numbers; NASA's 40,000, 0.05 and 0.08 land on the same choices as the calculation), and eight points: (1) what a mirror gathers (the bucket, 343 × 343 = 117,551); (2) **why there are two numbers** (what is known: the arithmetic, the 12 mm pupil, 160,000 for 6 mm and 90,000 for 8 mm; what is not: how NASA got its figure; no verdict); (3) what sets sharpness (1.22 × 550 nm ÷ 2.4 m = 2.80 × 10⁻⁷ radians = 0.0577 arcsecond; doubling the width halves it); (4) why the ground cannot match it (0.8 arcsecond, 13.9 times coarser; Drawing A's two stars 0.3 arcsecond apart); (5) **the answer to the third question** (a 9.6 m mirror gathers 16 times the light and its own limit is 4 times finer, 0.0144 arcsecond, but the air's 0.8 is the larger number, so the view is still held to 0.8; the chapter does not model any way of correcting for the air); (6) Hubble's first mirror, from NASA's history page (ground too flat by a fraction of a hair's width, fuzzy halos, COSTAR in December 1993; the chapter treats every mirror as perfect); (7) how sure we are; (8) where next (Chandra, "nested like barrels", X-rays "ricochet").

**For the owner to decide:**
1. Point 2 says "I do not know whether a different definition or comparison lies behind it": it offers no explanation for NASA's 40,000, as decided (no verdict). The first draft said it "may use another definition", which was itself a guess; reworded.
2. Point 5 says the chapter cannot say whether corrections for the air exist (it does not model them). It does not mention adaptive optics, because no page for it was read.
3. The Chandra line in point 8 uses only the sourced "nested" and "ricochet" wording.
4. The marking uses the nearest choice on the log scale, so "about 100,000 times" matches both 117,551 and 40,000 and "about 10 times finer" matches 13.9, 16 and 10; every other choice does not match.

**Checked:** the full suite (253 files, 7,647 tests); `tsc --noEmit -p tsconfig.app.json`; `npm run build`. A complete-flow render test covers all 20 pairs of guesses (the right pictures, Table 1 tags and marks each time). **In Chrome (localhost:5199):** Part 4 appears after the run; no mark before the explanation; the third question appears on the third reply; the explanation marks both guesses (the test guesses gave one matched and one not) and the chapter summary then appears. **Not checked:** the later points of the explanation on screen, narrow widths, dark mode, other browsers, a real learner. **Not built yet:** the field guide (step 7).

**Build step 7 (2026-12-21): the field guide, with the four NASA pictures. Not committed.** New `src/components/HubbleChapterFieldGuide.tsx`, shown after the tutor's explanation (point 8, "Where next?"); `HubbleChapterTutor.tsx` renders it; `src/physics/hubbleChapter.ts` gained `HUBBLE_STORY` (the launch, repair, servicing, Deep Field, expansion-rate, totals and 2026-status facts, each from NASA's pages; 54 physics tests); four picture files in `public/images/our-eyes-hubble/`; 94 render tests in all. The temporary "Build note" is removed (the chapter is fully built), and Part 4's lead now says a field guide follows.

**The six sections.** (1) **A light bucket (try it):** a mirror-width slider and six jump buttons (the eye, TESS's camera, Euclid, Hubble, Roman, Webb) giving the light gathered against a 7 mm pupil and against Hubble, with the primary-mirror photograph; (2) **How sharp, and why (try it):** a colour slider (300 nm to 28 µm) giving what a perfect mirror of Hubble's width, and one of Webb's, could tell apart (0.0577 and 0.0213 arcsecond at 550 nm), flagging colours outside each telescope's range, with NASA's M100 four-panel comparison; (3) **Hubble's story:** launch on 24 April 1990, the halos, the mirror's edges ground too flat by a fraction of a hair's width, COSTAR in December 1993, five servicing trips, with the photograph of Hubble released at the end of the last one; (4) **What Hubble found:** the 1995 Deep Field (342 exposures, about 3,000 galaxies), the Ultra Deep Field (about 10,000), the expansion rate (73 ± 1 against 67.5 ± 0.5, pointing to the Cosmic Horizons chapter "Two measurements of the expansion rate"), with the Ultra Deep Field picture; (5) **Where Hubble stands in December 2026:** two working gyroscopes, the slowly falling orbit (re-entry likely 2033 to 2034), and NASA's 29 October 2026 request for information (boost, service or controlled re-entry; a mission by 2032; a request, not a decision); (6) **Next** (Chandra). Plus "Go deeper" links for every section (24 links), and a "Where this guide comes from" note that lists what is the page's own explanation and what was not used.

**The four pictures (all NASA; each credit is exactly as printed on its page; each page prints a credit and no separate terms; NASA's media guidelines were read: "not subject to copyright in the United States", NASA to be acknowledged, no endorsement implied).** Each was downloaded on 2026-12-21 into a scratch folder, checked as a real JPEG, and viewed before use; the embedded metadata of two agreed with the pages (the mirror file's description "primary mirror inspection after coating"; the shuttle photograph's Nikon D2Xs and May 2009). They were resized with `sips` where large, with no other change, and each caption says so.
| File | Source page | Credit line | Size used |
|---|---|---|---|
| `hubble-primary-mirror.jpg` | science.nasa.gov/image-detail/space-telescope-st-primary-mirror-inspection-after-coating-3/ ("HST Primary Mirror Inspection") | Image Credit: NASA | 1400 × 1101 (from 3000 × 2359, 7.8 MB) |
| `hubble-m100-comparison.jpg` | science.nasa.gov/asset/hubble/galaxy-m100-resolution-comparison | NASA, STScI (the page's field reads "Science Release Credit: NASA, STScI") | 910 × 946, the original |
| `hubble-released-sm4.jpg` | science.nasa.gov/image-detail/hubble-released-at-end-of-sm4/ | Image Credit: NASA | 1600 × 1048 (from 4288 × 2810, 4.8 MB) |
| `hubble-ultra-deep-field.jpg` | science.nasa.gov/asset/hubble/the-hubble-ultra-deep-field | NASA, ESA, and S. Beckwith (STScI) and the HUDF Team | 1400 × 1399 (from 2101 × 2100, 1.4 MB) |
Total about 1.3 MB. No ESA/Hubble picture is used (its licence page could not be read).

**Found and fixed in this step:** (a) several sentences that went beyond the pages were reworded or removed on re-reading (the mirror "as tall as the people", the Deep Field "red marks" and colours, "stars of our own galaxy", "no crew has visited since", a muddled account of which M100 panels are Hubble's); (b) the light-bucket readout said "about 1 times as much as Hubble's mirror" when Hubble was selected (now "the same amount as Hubble's mirror"); (c) the first URL I had for the Ultra Deep Field returned 404 to a header-only request but worked as a real download (checked); (d) two of my test expectations were wrong (a Webb figure and a link-count threshold), not the code.

**For the owner to decide:**
1. The four pictures and their captions, and the credit wording ("Credit: Image Credit: NASA" repeats the word "credit" because that is how the pages print it).
2. Pictures are resized copies of NASA's originals (three of four), as the Fermi picture on Evidence 3 was; say if originals should be kept in the project instead (about 14 MB).
3. The guide says plainly that the date NASA's page gives for the one-gyro change could not be confirmed, so it is left out.
4. The Nobel Prize page was not readable, so the accelerating-expansion discovery is not mentioned.

**Checked:** the full suite; `tsc --noEmit -p tsconfig.app.json`; `npm run build` (the four files appear in `dist/`). **In Chrome (localhost:5199):** after the three tutor replies the guide appears; all four pictures load at their real sizes; the mirror photograph renders with its credit beneath it; no temporary note remains. **Not checked:** the sliders and the other three pictures by eye, the later sections on screen, narrow widths, dark mode, other browsers, a real learner.

**Build step 8 (2026-12-21): complete-flow check and review against this specification. Not committed.**

**Found and fixed in this step.** The field guide's light-bucket try-it, exercised for every one of its six buttons, gave two wrong phrases that the render tests had not caught because they looked only at the starting value: "about 1 times as much light as a 7 mm pupil" for the eye, and "about 0 times as much as Hubble's mirror" (the true ratio is about 1 in 117,551, which rounded to 0). Both Part 2's readout and the guide now use one phrase function, `lightGatheredText(diameter, reference, name)`, which says "the same amount of light", "about N times", "only about 0.25 times ... which is less", or "only about 1 in 117,551 of the light of ... which is far less"; a test runs it for all six openings against both references and forbids "0 times" and "1 times". 99 render tests, 54 physics tests.

**Checked in Chrome (localhost:5199).** Welcome lists "Our Eyes in Space, 2 experiments"; the group holds Chapter 0 and Hubble in that order; Next from Chapter 0 goes to Hubble, Next from Hubble to Gravity 1, and Previous returns; saved progress stores Hubble at position 90 and Chapter 0 at 89, both completed and explained, with every earlier entry untouched; a full run (both guesses, two stages, Part 2, Part 3, three tutor replies, the explanation, the field guide); all four pictures load at their real sizes and the M100 comparison, the shuttle photograph and the primary-mirror photograph were seen on the page (the Ultra Deep Field loaded at full size and was seen as a file); all six buttons of the light-bucket try-it and four wavelengths of the colour try-it give correct readouts; no horizontal overflow; both tables fit without sideways scrolling.

**Review against the specification (every item built, except where noted):**
| Spec item | Status |
|---|---|
| Learning objective, three points | Built: the tutor, the field guide and the chapter summary cover all three |
| Two predictions; locked after Run; Start over always visible, greyed until needed | Built and seen working |
| Picture 1 (light) and Picture 2 (sharpness), white guess marks above the axis, real markers below, labels stepped so no line crosses a label, two run stages | Built |
| Part 2: mirror slider and six jump buttons, pupil, seeing, colour and separation choices, Drawing A with two panels, a caption and a "trial values" line, shown after the first run | Built (the specification's "wavelength choice of 550 nm or 2 µm" is two buttons) |
| Part 3: Table 1 (check-up, "more", "less", "the same", no cut-off), Table 2 (six openings, follows no control), a note under each, predictions beside the results, a "Where this stands" box | Built; the optional slider comparison was left out, as the specification says |
| Part 4: three typed questions, guesses marked only in the explanation, the two light numbers shown with no verdict, the ground-mirror question answered, the first-mirror story, how sure we are, where next | Built |
| Field guide after the explanation: two try-its, four credited NASA pictures, the story, the results, 2026 status, links, a source note | Built |
| Introduction: hook (the 1995 Deep Field), question, what you will do, the bucket, sharpness and the arcsecond, new words, assumptions, "predictions never change the real pictures" | Built; the arcsecond is explained with a button 2 km away, not NASA's coin (a deliberate change, recorded in step 2) |
| Neutral links before the run, revealing links after it, and the Words box in two modes (neutral example before, Hubble's numbers after) | Built |
| Required physics tests | Built and passing (54 tests; seven deliberate breaks each caught, step 1) |
| Parts 2 to 4 appear after the first run; Start over restores every setting | Built and seen |
| Chapter summary and "What's next" in `src/App.tsx` | Built (draft wording) |
| Welcome-page teaser for the group, status tables (`docs/DEVELOPMENT-STATE.md`), `CLAUDE.md` §27, the "Seen by" panel | **Not done:** wait for the owner's approval; the group has no Welcome teaser yet |

**Known limits, for the owner to decide:** (1) at about 375 px wide, the smallest text in Pictures 1 and 2 and Drawing A would be about 4 px (the same limit as Chapter 0 and other experiments; the tables scroll sideways and the four photographs scale); (2) three of the four photographs are resized copies (originals would add about 14 MB); (3) the NASA figure of 40,000 and NASA's dime comparison are shown beside the arithmetic with no verdict, as decided, so the chapter leaves the learner with an open question that only NASA can close; (4) the pupil, formula and ground-blur sources are weaker than NASA's own pages, and the page says so. **Not checked:** dark mode, other browsers, touch use of the sliders, narrow widths by eye (measured only), the Ultra Deep Field on the page by eye, a real learner, every combination of Part 2's settings. **Test-suite note:** an existing test in `ObservableUniverseExperiment.test.tsx` is close to its 5-second limit and sometimes times out when the whole suite runs in parallel (it passes alone and passed in the last two full runs).

**All learner-facing wording is a draft for the owner's line-by-line approval (§28.1):** the hook, the introduction, the Words box, all captions, the results guide, the tutor, the field guide, the chapter summary and "What's next".

## Owner's addition (2026-12-21): a fuller introduction, a photograph of Hubble, a more exciting opening fact

**Request.** The owner asked for a more detailed introduction, a picture of the Hubble telescope, and a more exciting opening fact. The wording and the picture were shown and approved ("approved, go ahead and build it"). Built in one step; not committed; not yet viewed in a browser.

**Opening fact (the hook, replacing the 1995 Deep Field sentence).** "Astronomers pointed Hubble at one small patch of sky that looked empty, and left it there. For about ten days in December 1995 it took 342 separate pictures. When they were added together, about 3,000 galaxies appeared, some of them four billion times fainter than the human eye can see. Each smudge is a whole galaxy of stars. How can one mirror do that?" The numbers are NASA's (`HUBBLE_STORY`); "a whole galaxy of stars" is ordinary astronomy, not from the page. The hook's title and source line are unchanged.

**New introduction paragraphs, before "The question".** (1) "Meet Hubble": launched 24 April 1990 aboard the space shuttle Discovery; about 480 km up, above the air that Chapter 0 showed blurs and blocks light; main mirror 2.4 m across, "about as wide as a small car is long" (the comparison is this page's own, not from a source). (2) The photograph, with its caption and a "Where the real picture comes from" line. (3) "What a mirror does": a light collector like a satellite dish for light; two things decide the picture, the light collected and the finest detail separated; the chapter asks for a guess on both. (4) "Astronauts have repaired Hubble five times": the last visit was May 2009, when the photograph was taken; still working as of December 2026 (all from `HUBBLE_STORY`). It gives neither prediction's number (§12).

**The picture.** `public/images/our-eyes-hubble/hubble-in-orbit.jpg`, from NASA Science, "Hubble Space Telescope (HST)" (`science.nasa.gov/image-detail/hubble-space-telescope-hst-7/`; page last updated 31 May 2024). Caption as printed by NASA: a crew member aboard Space Shuttle Atlantis took the still image on 19 May 2009 as the two spacecraft separated after the final servicing mission. Credit as printed: "Image Credit: NASA". The page prints no separate terms; NASA's media guidelines are linked as for the other four pictures. Downloaded on 2026-12-21, checked as a real JPEG (3000 × 1993, Nikon D2Xs in the file's metadata), viewed, and resized with `sips` to 1400 × 930 with no other change. It shows Hubble from the side with Earth's edge in the lower right. It was chosen because the Servicing Mission 4 photograph already in the field guide shows Hubble from behind and is hard to recognise. The page was read once through a summarising tool, and the picture itself was viewed.

**Tests added (2).** The new hook, the "Meet Hubble" facts, the order (before "The question"), the photograph's credit, link, guidelines, resize note and "Where the real picture comes from" line; and the file's presence, JPEG header, size attributes and description. 155 tests pass in the two Hubble test files; the type check is clean.

**Not checked.** The page in a browser (the dev server needs a restart for the new image, then a hard reload); narrow widths; the full suite and `npm run build`. NASA's media guidelines were not re-read for this picture; they were read for the field-guide pictures on 2026-12-21.

## Owner's addition (2026-12-21, second): "Hubble in more detail" in the introduction

**Request.** The owner asked for more technical details about Hubble, in simple terms, in the introduction. Wording shown and approved ("approved, go ahead and build it"). The owner did not answer the question of a collapsible box, so it was built as plain labelled paragraphs, as drafted. Not committed; not yet viewed in a browser.

**Where.** After the "Sharpness" paragraph (so "arcsecond" is already explained) and before "Some new words". Eight labelled paragraphs: Size; Speed (with the sum 1,440 ÷ 95, about 15 trips a day); How the light travels (main mirror 2.4 m, second mirror 0.3 m, the hole, the polish "no bump taller than 15 centimetres" at Earth's width); The cameras (wide-field camera, survey camera, two spectrographs, three fine guidance sensors); Colours it sees (115 to 2,500 nm); Power (two panels, about 5,500 W, six batteries); Staying steady (0.007 arcsecond, four reaction wheels, the roller-skates comparison); Sending pictures home (two antennas, relay satellites, the Space Telescope Science Institute in Baltimore). A source line sits under it. Data: `HUBBLE_TECH` and `orbitsPerDay()` in `src/physics/hubbleChapter.ts`.

**Left out on purpose (§12).** NASA's resolution figure (0.05 arcsecond), "10 times better than larger ground telescopes", "10 billion times fainter than the eye" and any light-gathering ratio, because they sit too close to the two predictions. A test checks none of them appears in the block. Also left out because NASA's pages disagree or conflict: the width (4.2 or 4.3 m) and how many gyroscopes work today (one page says Hubble "operates with one", another says one-gyro mode would be used if another fails).

**Words and links.** Three new Words-box entries (spectrograph, fine guidance sensor, reaction wheel), the "Some new words" line names them, a worked example for trips a day, and a new "Want to know more?" link: NASA Science, "Hubble Space Telescope Design".

**Source status (read 2026-12-21 through a summarising tool; parts of each page reached the reader only as a model-written summary).**

| Fact | Page |
|---|---|
| 13.2 m long; about 12,200 kg after the last servicing; about 27,000 km/h; about 95 minutes an orbit; 2.4 m primary; 0.3 m secondary; 115 to 2,500 nm; about 5,500 W; six batteries; 0.007 arcsecond pointing (laser and hair comparison); instruments' roles | NASA Science, "About Hubble" (updated 11 September 2026) |
| School-bus comparison; light path via the secondary and a hole in the primary; no bump over 15 cm at Earth's width; four reaction wheels; two high-gain antennas and the relay satellite system; Baltimore | NASA Science, "Hubble Space Telescope Design" (updated 25 November 2024) |
| Trips a day (1,440 ÷ 95); roller-skates comparison | This page's own, marked so on the page and in the Words box |

**Not fetched.** NASA's linked optics, electrical-power, pointing-control, communications and instruments pages, and "Hubble by the numbers".

**Tests added.** Physics (3): NASA's figures as stated, the trips-a-day sum, and the speed and period agreeing with the stated altitude. Render (3): the block's facts, order, link and source line; no resolution, "fainter than the eye" or light-gathering figure in it; the three new words and the worked example. 161 tests pass in the two Hubble test files; the type check is clean. **Not checked:** the page in a browser, narrow widths, the full suite, `npm run build`.

## Browser check and commit (2026-12-21)

Both additions above (the photograph and opening fact, and "Hubble in more detail") were committed with the whole chapter as `d7f45fb`, after the type check, the full suite (253 files, 7,682 tests) and `npm run build` passed. **Checked in Chrome** (localhost:5173) afterwards: the new opening fact; the intro photograph loads at 1400 × 930, with its caption, credit and both links; the eight detail paragraphs read as drafted and the page does not scroll sideways; after choosing one answer for each of the first two predictions and pressing Run, Parts 2, 3 and 4 appear, Picture 1 draws its "YOUR GUESS" marks and legend, the locked note and Start over show, and no script error was caught. **Not checked:** the Part 2 controls, the results tables, the tutor and the field guide on screen in this pass; narrow widths; dark mode; other browsers; every combination of the nine prediction choices; a real learner.

## Full browser check and the star-label fix (2026-12-21)

**Checked in Chrome (localhost:5173), the rest of the chapter:** Part 2's controls (Webb's 6.5 m, 2 arcseconds of blur and 2 µm each updated the readout and Drawing A, and the two tables did not move); Part 3 (Table 1 with eight rows, Table 2 with six, the "What this table tells us" notes and the predictions block); Part 4 (three replies, then the eight-point explanation and the field guide with its six sections and four sliders); all four field-guide photographs load at their real sizes; no script error was caught. **Not checked:** dark mode; other browsers; every combination of prediction choices; the wording of the field guide read on screen. A later page load came up at about 500 pixels wide and Drawing A still read clearly there, but no full phone-width pass was made.

**Fault found, and fixed.** In Drawing A, when the two imagined stars were close (for example 0.3 arcsecond apart with a 6.5 m mirror, light of 2 µm and 2 arcseconds of seeing), the labels "star 1" and "star 2" overlapped and read "sta star 2". Now `starLabelPlacement()` in `HubbleChapterPictures.tsx` pushes the labels outward when the ticks are closer than 56 pixels (star 1 ends at its tick, star 2 starts at its tick) and keeps them centred otherwise. Two tests added (the placement rule, and the exact case that overlapped, in both panels); 106 tests pass in the chapter's render file, type check clean. Looked at again in Chrome: the labels no longer overlap.

## Owner's pattern (2026-12-21): the Chandra introduction as the pilot; Hubble retrofitted first

**Request.** The owner liked how Chandra's introduction is presented and asked that every telescope's introduction follow it: (1) a labelled drawing of the telescope; (2) the telescope in detail; (3) how the telescope works, step by step; Chandra (Chapter 2) stays as the pilot, and Hubble is changed first. The wording, the picture and the table were shown and approved ("approved, go ahead and build it"; the owner also approved four decisions: the Goddard cutaway, the new order, folding the repairs paragraph into the table, and showing the gyroscope disagreement). Built in one step; not committed.

**New order of the introduction** (the Chandra pattern): the opening fact; the question; what you will do; Meet Hubble with the real photograph; **the labelled cutaway drawing**; **"Hubble in more detail" with the "Hubble at a glance" table**; what a mirror does, a light bucket, sharpness; **"How Hubble works, step by step"**; the new words; assumptions; the links. The "Astronauts have repaired Hubble five times" paragraph and the eight "Hubble in more detail" paragraphs were folded into the table.

**The drawing.** `public/images/our-eyes-hubble/hubble-cutaway-labeled.jpg`, from NASA Science's "Hubble Design" page (`science.nasa.gov/mission/hubble/observatory/design/`, caption "Cutaway diagram of the Hubble Space Telescope"); credit as printed "NASA's Goddard Space Flight Center"; the page prints no terms of its own. The file `hstcutout-labels.gif` (5640 × 2704, 4.9 MB, labels inside the image) was downloaded, viewed, and resized to 2400 × 1150 as a JPEG of 743 KB; the caption says so and links NASA's full-size file, because the label writing is small. The caption says what it shows (the high-gain antennas pressed against the telescope as at launch; NICMOS, now inactive). Not used: a 1985 original-configuration diagram (it predates today's instruments) and a 1981 Lockheed diagram (a different credit). ESA/Hubble's pages returned 403 and could not be read, so no ESA picture is used.

**"Hubble at a glance" (15 rows, each with its source):** launched; servicing; size and mass; orbit (with the shadow minutes and the laps a day, which is this page's own sum); power (5,000 to 5,500 watts, the pages differ); mirrors; colours it sees; WFC3; ACS; the two spectrographs; the Fine Guidance Sensors; staying steady; gyroscopes (the disagreement shown); talking to Earth; how long it has worked. **"How Hubble works" (8 steps):** the aperture door; the two mirrors; the instruments at the back (WFC3 and ACS, COS and STIS, pixels); the Fine Guidance Sensors; keeping steady (gyroscopes, reaction wheels, torquer bars); power; sending the pictures home (recorder, relay satellite, White Sands, Goddard, the Space Telescope Science Institute, a year of exclusive use, the public archive); staying in repair. Data: `HUBBLE_TECH` (extended), `shadowShare()`, `fastestTurnDegreesPerMinute()`, `hubbleYearsSinceLaunch()` and `infraredPixelGrowth()` in `src/physics/hubbleChapter.ts`.

**Sources (read 2026-12-21 through a summarising tool; three of the pages reached the reader only in part).** NASA Science: About Hubble (updated 11 September 2026), Hubble Design, Hubble Optics (5 August 2026), Hubble Instruments (9 September 2024), Pointing Control and Electrical Power (21 January 2025), Communications (18 June 2026), the one-gyro page (27 May 2026). **Gaps stated on the page:** no page read gives Hubble's focal length, how a pixel turns light into a number, or the thermal control; none describes the aperture door beyond the drawing's label and the 50-degree Sun rule; the Design page's "10 billion times fainter" was not used. **Where NASA's pages disagree (stated on the page):** the arrays' watts (5,000 or 5,500) and sizes; the width (4.3 or 4.2 m); whether Hubble already uses one gyroscope or would switch if another fails; the comparison used for pointing steadiness (a laser on a hair a mile away, or on a dime 200 miles away; the second is not named on the page, because the word "dime" is kept out of the introduction to avoid giving away Prediction 2). **Held back on purpose (§12):** NASA's "40,000 times", "10 billion times fainter" and "0.05 arcsecond"; tests check none appears.

**Also added.** Four Words-box entries (aperture door, gyroscope, relay satellite, solid-state recorder), named in the "Some new words" line; three plain links before the run (Hubble Instruments, Pointing Control, Communications), none of which gives either answer.

**Tests.** Physics (6 new, 63 in the file): the added figures, the shadow share (38 percent), the fastest turn (6 degrees a minute), the whole years since launch (36), the infrared pixel growth, no answer among the figures. Render (the old detail and order tests rewritten, 9 in the introduction group): the new order, the drawing and its credit, its file, the 15-row table and its note, the 8 steps and their gaps, no answer in the table or the steps, the new words and links. 172 tests pass in the two Hubble test files; the full suite (260 files, 7,824 tests), the type check and `npm run build` pass. **Checked in Chrome** (localhost:5173, wide window): the drawing loads at 2400 × 1150 (shown about 840 pixels wide, so the label writing is small, as the caption says), the order is right, 15 table rows, 8 steps with 3 sub-points, no sideways scroll, no script error. **Not checked:** a narrow window, dark mode, other browsers.

