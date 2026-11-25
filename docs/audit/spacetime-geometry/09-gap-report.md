# Gap report: Spacetime Geometry Experiment 9 (The traveler's whole sky: direction, color and brightness together)
Date: 2026-11-02 | Specification: docs/experiments/spacetime-geometry/09-the-travelers-whole-sky.md | Components: src/components/TravelerSkyExperiment.tsx, TravelerSkyTutor.tsx | Physics module: src/physics/travelerSky.ts (+ travelerSky.test.ts, 16 cases; reuses dopplerShift.ts and aberration.ts) | Status: read-only, nothing changed

## Summary
Two predictions (brightness of the star straight ahead and of the star the lab sees sideways), one speed control, three pictures (lab sky, traveler's sky built in three layers, a log-scale brightness bar), a Results panel with one seven-star table and three bullets, and a tutor that marks both guesses "matched / did not match" in its explanation. Older rule: guesses are text only. Biggest gaps: no guess marks; no check-up or "What this table tells us"; bare "What to look for"; the pictures already use a dashed white ring for the star ahead (clash with "white = guess", O1). Size: **M**.

## Predictions found (A0)
| # | Question | Answers | Where the answer lives on a picture |
|---|---|---|---|
| 1 | Brightness of the star straight ahead (TravelerSkyExperiment.tsx:657-666) | brighter / same / dimmer (PREDICTION_CHOICES :62); state predictionAhead :466 | Picture 3, the brightness bar (log scale), the mark for the star straight ahead (left or right of the blue line at 1); also its glow in the traveler's sky. |
| 2 | Brightness of the star the lab sees sideways (:669-677) | same choices; state predictionSideways :467 | Picture 3, the mark for "the star we follow". |
Both clear on a speed change (:640-641).

## Rule A
| Item | Result | Evidence | Gap and what would be needed |
|---|---|---|---|
| A0 | Met | above | |
| A1 | Met | traveler = runTravelerSky(speed) (module); predictions go only to text :925-926 and the tutor | |
| A2 | Not met | no "YOUR GUESS" | White box and line on the brightness bar, one per prediction, on the guessed side of 1. |
| A3 | Not met | | Answers have no size: use markers on the "brighter" or "dimmer" side, say so in the caption. |
| A4 | Not met | | Draw only once the traveler's brightness marks are on the bar (layer 3). |
| A5 | Met | bar exists | |
| A6 | Not met | none | Add: calculated here by the brightness formula; the 24 stars and their equal brightness are imagined. |
| A7 | Not met | "You are not graded while you predict. The tutor will compare your predictions with the result afterwards." :614-615 | Add the new-rule sentence and a note beside the speed control. |
| A8 | Not met | module exports brightnessFactorOf, brightnessFactorFromTravelerAngle, runTravelerSky (travelerSky.ts:15-51); no guess-mark function | Add mark positions for each answer, tested. |
| A9 | Partly met | Explanation marks both: "Your prediction matched / did not match" (TravelerSkyTutor.tsx:125-128); the compare prompt quotes the guess (:78); prompts do not name a white mark | Point prompts to the marks by name once added. |
| A10 | Met (older rule) | "They are only recorded here. The tutor's explanation, further down, compares them with the result." :926-927; "You are not graded" :614, :684 | Not a fault; it does not say the pictures never change with a guess. |

## Rule B
- B0. Results (:916-985): "What you ran" with guesses; table "The seven stars" (lab angle, traveler angle, colour shift factor, wavelength, range, brightness factor); bullets "The counts", "Where both factors are exactly 1", "The number D".
- B1. Not met. Reference: the module's own formula; the spec says the brightness formula was checked only against two secondary sources (Oikofuge, Baez FAQ), so no published numbers to compare. Use "same / more / less" only if a check-up is wanted.
- B2. Not met: a lead line (:929-933) and bullets, but no "What this table tells us" with meaning and why it matters.
- B3. N/A (optional): the speed control only moves marks in the pictures.
- B4. Partly met: guess sentence only (:925-926); no row tag. Rows for 0 and 90 degrees would carry the tags.
- B5. Partly met: all numbers from runTravelerSky; no comparison functions.

## Rule C
- C1. Met for what was read: the labelled stars, direction of travel, "×4.00" labels on labelled stars (:840-844), glow, wedges and the bar's "0.1, 1, 10, 100" scale. SVG texts not all read.
- C2. Met: lab vs traveler skies differ in glow size, colour and position; speed changes them.
- C3. Met: "How to read this diagram" :766, picture by picture.
- C4. Met: three pictures named, layers described in order, wedges, bars and the logarithmic scale explained (:871-880), terms defined.
- C5. Met: worked moment :897-900 (reading the bar: 10 vs 0.1 vs 100), without giving the answer.
- C6. Not met: four bare questions (:907-912).
- C7. Met for what was read: the intro and caption avoid saying which way brightness changes (:550-552, :761-763). Nuance: the last look-for item "Do the stars with a bigger glow have anything in common with their colors?" (:912) hints at a result, but is shown only once the traveler's sky is drawn.
- C8. Met for what was read: photon, brightness (an instrument measure, not an eye), brightness factor, shift factor defined before use (:565-590).

## Other findings
- O1. The caption's "dashed white ring on the right-hand star marks the star straight ahead" (:802) uses white for something other than a guess; CLAUDE.md §14 reserves white for the guess. Report only.
- O2. (a) The spec says the brightness formula was checked only against secondary sources; the tutor's "1 ÷ D" counting argument and its rain remark have no source check (CLAUDE.md status entry for Experiment 9). (b) The rain everyday example is given in the introduction (:593-595) before the run; it is a general comparison, not an answer, but it hints that running into rain changes what reaches you, which is close to Prediction 1's answer; the owner approved it, but it could be viewed as a §12 hint. (c) Brightness is defined as what an instrument measures, not an eye (:578-580), consistent.

## What an update would touch, and its size
Files: TravelerSkyExperiment.tsx (picture 3 marks, results, wording), TravelerSkyTutor.tsx, src/physics/travelerSky.ts and .test.ts, the specification. Size: **Medium** (two predictions on one bar, a reading guide for one table, look-for rewrite, a colour decision for the white ring).

## Not checked
The middle of the caption (:770-850), SVG internals, REFERENCE_ENTRIES text, tutor explanation paragraphs, no browser run, tests not re-run.

## Re-read, 2026-11-24 (against Rule E and the 2026-11-07 rules; read-only)
Read in full: `TravelerSkyExperiment.tsx` (997 lines), `TravelerSkyTutor.tsx` (186), `travelerSky.ts`, the specification. `travelerSky.test.ts` was run: 16 of 16 pass. No browser run. This re-read also closes the "Not checked" list above for the component (caption middle, SVG, words box, tutor paragraphs). The first-pass findings A0 to C8 above still stand, with the corrections noted in the last table.

| Item | Result | Evidence |
|---|---|---|
| E1/E2 four Parts, coloured leads | Not met | one `exp-card` (`:549`) holds the speed buttons, both predictions, Run, the pictures, the caption and the results (`:549-984`); the tutor is a separate block (`:987`); no Part headings or leads |
| Parts 2 to 4 after the first Run | Partly met | results and tutor already appear after the first Run (`:916`, `:986`), but there are no Parts, and the speed buttons sit above the predictions |
| Start over, no "Change prediction" | Not met | no Start over button. Clicking an answer returns the page to idle (`:693`). **Changing the speed clears both guesses** (`:639-641`), against the lock rule, and the speed buttons are in the same place as the guesses |
| Words box above Part 1 | Met | `ReferencePanel` (`:626`); the formula entry is added after the run |
| "Want to know more?" links | **Not met** | no link list; `grep href` gives 0 |
| Intro says predictions never change the pictures | Not met | only "You are not graded" (`:614`, `:684`) |
| White clash (O1) | Confirmed, wider than first noted | dashed white ring on the star ahead (`:273`, caption `:802`) **and** a dashed white mark on the bar for "straight ahead" (`:539`) |
| Guess marks (A2 to A4) | Not met | Picture 3 (the bar) is the natural place: a white marker left of, on, or right of the lab's blue line at 1 for each answer (dimmer / same / brighter). The answers have no size, so the caption must say it is only a marker. Draw only once the bar's three marks are drawn (`showMarks`, `:511`) |
| Where the real picture comes from | Not met | none. Calculated here: the brightness factors (formula). Imagined for the question: the ring of 24 equal stars and the one pure 550 nm colour. Measured: nothing |
| Title (§12) | Met | "Direction, Color and Brightness Together" (`:548`) does not say which way brightness goes |
| Introduction opening (§12) | **New finding, owner's call** | "Does the *brightness* of a star differ as well?" (`:555-557`) and the rain example (`:600-603`: "How hard it rains on you can depend on whether you stand still, run into the rain or run away from it") together say that the observer's motion matters, which is most of Prediction 1. Exp 7's and 8's retitling was for a similar early reveal. The owner approved this wording on 2026-10-16 |
| Introduction depth for a basic topic | Partly met | photon, brightness and the brightness factor are defined in words only (`:575-587`). No drawing of photons arriving, of "energy each second", or of the setup. The tutor's mechanism (more often and more energy each, `:145-154`) is the idea the learner most needs and appears only at the end. Experiment 8 got four introductory drawings after the owner asked for a thorough lesson |
| Glow scale not fully described | **New finding** | `glowRadius` and `glowOpacity` are clamped (`:357-362`). Any factor below 0.1 gets the same faintest opacity (0.1), and below about 0.06 the same smallest radius, so at 0.9c and 0.99c the dimmest stars (0.053, 0.005 at straight behind, and about 0.1 near 165° at 0.99c) look almost the same in glow. The caption says "a bigger and stronger glow means a brighter star" (`:789-791`) and gives the numbers only for three labelled stars; it does not say the glow stops getting smaller. Rule C2/C4 |
| "What to look for" (C6) | Not met | four bare questions (`:909-912`); the last, "Do the stars with a bigger glow have anything in common with their colors?", hints at a result but is shown only after the traveler's sky is drawn |
| Caption for Pictures 1 and 2 | Partly met | long and detailed, but one block (`:764-914`) for three pictures; Picture 2's "who the traveler is" and "measures" points are good. The look-for list is not in the three-part form, and the caption has no "Where the real picture comes from" |
| Tutor prompts name the marks | Not met | Observe says "the two pictures, the bars and the table" (`:76`); Compare quotes the guess in words (`:78`); neither names a white mark. Marking is in the explanation only, as the rule wants (`:123-130`) |
| Tutor heading and Part 4 | Partly met | its own card with heading "Let's reflect on what you observed" (`:70`), blue `#0066cc`; needs the Part 4 heading and lead |
| Visible range 400 to 700 nm | Carried over from Exp 8 | the page and `DEFAULT_SOURCE_NM`/range use 400 nm (via `dopplerShift.ts:14`); NASA's "Visible Light" page (read 2026-11-23, recorded in the Exp 8 re-read) gives 380 to 700. Exp 8 kept 400 by owner's default and says so in its links list; the same note would be needed here |
| Source check of the brightness formula | Still open | the specification says only two secondary sources (Oikofuge, Baez FAQ). **Candidate, not read in this session:** Einstein 1905, "On the Electrodynamics of Moving Bodies", the section on the transformation of the energy of light rays (I recall that it gives the energy of a light ray as changing by the square of the same factor as the frequency, but I have not read it here, so I do not call the formula verified). It is the same paper Exp 8 used. It would also answer the open "1 ÷ D" counting argument only in part |
| Corrections to the first pass | | A5 "Met": still fine (the bar exists). A9 and A10 unchanged. B1: a check-up could now use Einstein 1905 as the published reference if the section is read and it matches; otherwise "the same" only. C1 and C3 now confirmed from the SVG: all drawn components are labelled (`:202-348`, `:404-448`), and a caption exists under the pictures |

**Fix list (for the owner to choose from):**
1. Four Parts, with leads; Part 1 fixed at one speed (0.6c, as Exp 8) and the speed buttons moved to Part 2; guesses lock at Run; a Start over button always visible; no change of speed clearing the guesses.
2. White guess marks on the bar (and, if wanted, a white marker on the star in the traveler's sky), a "YOUR GUESS" box and line, "only a marker" in the caption, and "Where the real picture comes from" under Pictures 2 and 3. White removed from the star-ahead ring and bar mark (a new colour for "straight ahead").
3. Introduction: the "predictions never change the pictures" paragraph, a note beside the speed buttons, and the decision on the opening hint (question and rain example).
4. "Want to know more?" links (Einstein 1905 and plain official pages, each fetched and read first; §29 rule 3(c) gap recorded if none), words box entries kept.
5. Results: a "What this table tells us" note, a check-up only if the Einstein section is read, the guesses beside the results with a tag on the 0° and 90° rows.
6. Caption: "What to look for" rewritten as Look at / What it means / Why it matters, shown as each feature is drawn, a sentence on the glow's limits, and the picture-by-picture split.
7. Tutor: prompts point to the white marks by name; Part 4 heading and lead.
8. Optional (owner's call): a longer introduction with drawings, as for Exp 8.
9. Source: read Einstein 1905's energy section and update the specification's source table; keep or change the 400 nm note.

Physics: the module has no guess-mark function; it would need one small tested function giving each answer's marker position on the bar, and (if a check-up is built) comparison functions. The existing functions and results are not changed.

Size after the re-read: **M to L** (M if marks, Parts and links only; L if the introduction also gets drawings as in Exp 8, and the code is split into several files as Exp 8's was). Files: `TravelerSkyExperiment.tsx` (likely split into intro, pictures, caption, results), `TravelerSkyTutor.tsx`, `travelerSky.ts` and its test, the specification, `docs/DEVELOPMENT-STATE.md`, `docs/audit/PROGRESS.md`.

**Not checked in the re-read:** no browser run (so the pictures were read from the SVG code, not seen); the glow claim is from the clamp code and not measured on screen; Einstein 1905 and every link candidate not fetched; narrow widths; other tests in the suite not re-run.

## Progress log, 2026-11-25
The owner answered "all defaults" to the draft's questions on 2026-11-24 and said "wording approved" on 2026-11-25, after asking for four changes in chat: a detailed explanation of how hot gas makes photons ("Where they come from"), which led to a search for NASA pages and a check of every number (the Sun's surface is 5,500 °C, not the 5,800 first written; the other figures were removed or softened where no source was read); an explanation of what a photon is, what "carries away" means, and a hydrogen worked check; a longer item 4 in the tutor; and the working for D. Physics first (four new tested functions, none of the existing ones changed), then the build. Every Rule A to E finding above is addressed, except: the brightness bar's text is small below the browser's minimum width and the Exp 3 swipe box was not added (open); the brightness formula's "1 ÷ D" counting argument and the stove and hot-gas statements have no source read. Code and docs are committed as `1ccb923` and `ae86b31`.

