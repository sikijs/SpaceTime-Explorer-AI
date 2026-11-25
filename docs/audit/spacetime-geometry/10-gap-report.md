# Gap report: Spacetime Geometry Experiment 10 (A fast object looks rotated, not squashed)
Date: 2026-11-02 | Specification: docs/experiments/spacetime-geometry/10-rotated-not-squashed.md (and closing-synthesis.md) | Components: src/components/RotatedObjectExperiment.tsx, RotatedObjectTutor.tsx, SpacetimeGeometrySynthesis.tsx | Physics module: src/physics/rotatedObject.ts (+ rotatedObject.test.ts, 13 cases) | Status: read-only, nothing changed

## Summary
Two predictions (the photograph's shape, 4 choices; which other face the camera can see, 3 choices), one speed control, three pictures each with its own guide (lab ruler view, where the light left from, the photographs), a five-stage run, a Results panel (one table plus bullets) and a tutor that marks both guesses matched or not in its explanation. Older rule: text only. Biggest gaps: no guess marks; no check-up or table note; bare "What to look for"; and the pre-run caption and introduction describe the answers to both predictions (O2). Size: **M** (L if the caption is reworked for §12).

## Predictions found (A0)
| # | Question | Answers | Where the answer lives on a picture |
|---|---|---|---|
| 1 | Shape of the photograph of the moving cube compared with the cube at rest (RotatedObjectExperiment.tsx:661-674) | squashed / same / stretched / turned (SHAPE_CHOICES :48-53); state predictionShape :454 | Picture 3 "photograph of the cube moving at ...c", the total width (and the turned-cube sketch). Exists, appears in stages 4 and 5. |
| 2 | Besides the front face, which other face can the camera see? (:676-687) | none / leading / trailing (FACE_CHOICES :54-58); state predictionFace :455 | Picture 3, the boxes named "front face" and the other face's box; also Picture 1's leading/trailing sides. Exists. |
Both clear on a speed change (:644-645).

## Rule A
| Item | Result | Evidence | Gap and what would be needed |
|---|---|---|---|
| A0 | Met | above | |
| A1 | Met | result = runRotatedCube(speed) (module); predictions only reach text :866-868 and the tutor :923-933 | |
| A2 | Not met | no "YOUR GUESS" in the file | White box and line on Picture 3: for Prediction 1 an outline of the guessed width (squashed = ruler width, same = 1.00, stretched, turned); for Prediction 2 a marker on the leading or trailing side. |
| A3 | Not met | | Prediction 1 has a size for squashed/stretched (width) but "turned" and Prediction 2 have none: markers, caption says so. |
| A4 | Not met | | Draw only after the moving photograph exists (stage 4); the turned marker only after stage 5. |
| A5 | Met | Picture 3 holds both | |
| A6 | Not met | none | Add: calculated here by the module (the rays and widths); the cube and the camera far away are imagined for the question; no real photograph was taken (the spec states Terrell and Penrose from secondary sources). |
| A7 | Not met | "You are not graded while you predict. The tutor will compare your predictions with the result afterwards." :615-616 | Add the new-rule sentence and a note beside the speed control. |
| A8 | Not met | module exports frontFaceWidth, trailingFaceWidth, photographWidth, apparentTurnDegrees, runRotatedCube, sphereOutlineRadius (rotatedObject.ts:27-131); no guess-mark function | Add mark sizes for squashed/same/stretched/turned and face markers, tested. |
| A9 | Partly met | Explanation marks both: "Your prediction matched / did not match" (RotatedObjectTutor.tsx:125-127); compare prompt quotes the guess (:78); prompts do not name a white mark | Point prompts to the marks. |
| A10 | Met (older rule) | "They are only recorded here. The tutor's explanation, further down, compares them with the result." :868-869; "You are not graded" :615, :693 | Not a fault; it does not say the pictures never change with a guess. |

## Rule B
- B0. Results (:859-920): "What you ran" with guesses; one table (width by ruler, front face, trailing face, total photograph width, turn angle; rest vs moving); bullets "The turned cube's widths", "The leading face", "The number D".
- B1. Not met. Reference: the module's own values; the experiment shows a published prediction (Terrell and Penrose, 1959) which the spec checked only in secondary sources, so a check-up would rest on the page's own calculation; use "same / more / less".
- B2. Not met: a lead line (:871-874) and bullets only; no "What this table tells us" (what, meaning with numbers, why).
- B3. N/A (optional): the speed control only moves marks.
- B4. Partly met: guess sentence only (:866-869); no row tag. Prediction 1 maps to "Total width of the photograph" and "Turn angle"; Prediction 2 to "Trailing face in the photograph" and "The leading face".
- B5. Partly met: all values from runRotatedCube; no comparison functions.

## Rule C
- C1. Met for what was read: each picture has its own guide naming every label (:764-829), including "camera", "light going to the camera", "back/front/leading/trailing face", "total width". SVG strings not read.
- C2. Met: dashed rest square vs solid blue moving rectangle, then moving vs turned photographs, speed changes them.
- C3. Met: "How to read this diagram" :743 plus a guide under every picture.
- C4. Met: pictures named, each element explained, units (cube side, 1.00) defined :755-757, order described (:832-840).
- C5. Met: worked moments :772, :806-809 and :842-845.
- C6. Not met: three bare questions (:849-851).
- C7. Not met (O2 below).
- C8. Met for what was read: photograph, faces, contracted, turned, c defined (:529-552); "lab" and "at the instant of the photograph" defined in the caption (:750-752).

## Other findings
- O1. White is used for the "cube moves this way" arrow and the double arrow (:774, :800, :803); CLAUDE.md §14 reserves white for the learner's guess. Report only; owner decides the colour. The closing-synthesis section (SpacetimeGeometrySynthesis.tsx, shown after the explanation :936) was not read; it reads earlier experiments' functions and does not touch the prediction rule.
- O2. §12 hints before the run: (a) The caption's Picture 3 guide (visible from the start) says the turned sketch shows "front" and "side" faces as the two sides the camera can see, and that "back (hidden)" and "leading" face away from the camera (:826); this gives Prediction 2's answer (not the leading face; the side/trailing face is seen) and, with "turned by ...°" and "Same two widths" (:826-827, :839), Prediction 1's answer ("turned"). (b) The introduction's "What happens" stage 5 says the photograph is put beside the cube at rest "turned by some angle" (:607-609), and the title says "Looks Rotated, Not Squashed" (accepted by the owner, per the project status). (c) "The cube ... is not really turned" (:621). (d) The first caption line "A ruler finds a moving cube shorter ... at 0.6c 0.80" (:772) is the Experiment 6 result, not a hint. (e) Terrell and Penrose statements checked only in secondary sources and "near camera / eye" remark unsourced (status entry). (f) The intro cross-references "Experiment 6 of the first chapter" and "Experiment 4 of this group" (:517-518) use numbering that was not cross-checked. Not decided here.

## What an update would touch, and its size
Files: RotatedObjectExperiment.tsx (PhotographsPicture marks, results, caption), RotatedObjectTutor.tsx, src/physics/rotatedObject.ts and .test.ts, the specification (and closing-synthesis.md only if its reading changes). Size: **Medium to Large**: two predictions with four-way and three-way answers on one picture, a table note and check-up, and a caption rewrite for §12.

## Not checked
SVG internals of the three pictures (LabMeasuredPicture, LightPicture, PhotographsPicture), SpacetimeGeometrySynthesis.tsx, REFERENCE_ENTRIES and FORMULA_ENTRIES, tutor explanation paragraphs, no browser run, tests not re-run.

## Re-read, 2026-11-25 (against Rule E and the 2026-11-07 rules; read-only)
Read in full: `RotatedObjectExperiment.tsx` (939 lines), `RotatedObjectTutor.tsx` (lines 60 to 180; the top 60 are the imports and word lists), `rotatedObject.ts` (136 lines), the specification's source table and decisions. `rotatedObject.test.ts` was run: 13 of 13 pass. `SpacetimeGeometrySynthesis.tsx` was only searched (it does not mention Terrell or Penrose). No browser run. The first-pass findings A0 to C8 above still stand, with the corrections noted at the end of the table. This re-read also closes the "Not checked" list above for the three pictures' SVG code, `REFERENCE_ENTRIES`, `FORMULA_ENTRIES` and the tutor's explanation.

| Item | Result | Evidence |
|---|---|---|
| E1/E2 four Parts, coloured leads | Not met | one `exp-card` (`:512`) holds the introduction, the speed buttons, both predictions, Run, the three pictures with their guides, the caption and the results (`:512-921`); the tutor is a separate block (`:923`); no Part headings or leads |
| Parts 2 to 4 after the first Run | Partly met | the results and the tutor already appear after Run (`:859`, `:923`), but they also need both guesses (`showResults`, `:507`), and there are no Parts |
| Start over, no "Change prediction" | Not met | no Start over button. Clicking any answer returns the page to idle (`:700-703`), and **changing the speed clears both guesses** (`:642-646`), against the lock rule. The speed buttons sit above the predictions |
| Words box above Part 1 | Met | `ReferencePanel` (`:630`); the two formula entries are added after the run (`:630`, `:31-42`) |
| "Want to know more?" links | **Not met** | no link list; `grep href` gives 0. The sources are secondary only: the UBC page "Terrell Rotation" and Wikipedia "Terrell rotation" (specification source table, checked 2026-10-16). The two 1959 papers are not read. **Candidates, not fetched in this session and listed from memory:** Penrose, "The apparent shape of a relativistically moving sphere", Proc. Cambridge Philosophical Society 55, 137 (1959); Terrell, "Invisibility of the Lorentz Contraction", Physical Review 116, 1041 (1959). A plain official page (NASA, ESA, an observatory) on how light's travel time changes what a camera records is **not yet searched** |
| Intro says predictions never change the pictures | Not met | only "You are not graded" (`:615`, `:693`) |
| White clash (O1) | Confirmed | near-white (`#e2e8f0`) is used for arrows and labels: "the cube moves this way" arrow (`:145-149`), the arrow and number between each dot and circle in Picture 2 (`:222-226`) and its double arrow with 1.00 (`:229-234`, `:267-269`), and the guide text calls them "the white arrow" and "white double-headed arrow" (`:774`, `:800`, `:803`). The guess marks need white; these need another colour. Owner's call, as in Experiments 8 and 9 |
| Guess marks (A2 to A4) | Not met | Picture 3 holds both answers. Prediction 1 (four answers) and Prediction 2 (three answers) have no size of their own, so each needs a marker, not a size: if a mark for "squashed" or "stretched" were drawn at a width, it could land on a real value (for example a "stretched" outline at 1.25 against the real 1.25 at 0.3c) and look like a verdict. **Question 4.** Draw only once the moving photograph exists (`showMoving`, `:493`) |
| Where the real picture comes from | Not met | none. Under Picture 3: calculated here (the rays, widths and turn angle by `runRotatedCube`); imagined for the question (the cube, the very distant camera, the instant shutter, a flat slice); measured: nothing (no real photograph is shown; the 1959 results are theory, and a laboratory recreation was left out, specification Decision 10) |
| Title and sidebar (§12) | **Owner's call** | "A Fast Object Looks Rotated, Not Squashed" (`:511`, and the sidebar and chapter summary in `App.tsx`) says which of the four answers to Prediction 1 is right ("rotated", "not squashed"). The first pass noted the owner had accepted it. Experiment 8 was retitled for a smaller reveal. **Question 1** |
| Stage 5 and caption hints before the run (O2, updated) | Confirmed, wider | (a) **New:** before the run, Picture 3's two dashed "appears during the run" boxes are drawn 1.4 sides wide (`:398`, `:426`), at every speed, so a wider-than-rest photograph is shown before the guess is made. (b) The Picture 3 guide, visible from the start, says the sketch shows "front" and "side" as the two sides the camera can see and "back (hidden)" and "leading" face away (`:826`), which answers Prediction 2, and says the photograph and "turned by …°" will match (`:827`), which answers Prediction 1. (c) The introduction's stage 5, "turned by some angle" (`:607-609`) |
| The train and sound example (`:558-581`) | Owner's call | it says that light from the far part left earlier and that a moving cube covers a lot of ground in that time. It does not say the photograph's shape, but it gives the mechanism that decides Prediction 2. The tutor repeats the example (`:139-143`). The specification's Decision 5 flags this risk. Experiment 9 moved its rain example to the tutor. **Question 3** |
| Introduction depth | Partly met | the photograph, faces and "turned" are defined in words; no drawing of light arriving at a camera, of the four faces, or of a turned box. Picture 1 and the guides carry some of this after the page loads. Experiment 8 got four to six introductory drawings after the owner asked for a thorough lesson. **Question 5** |
| "What to look for" (C6) | Not met | three bare questions (`:849-851`); the third ("How do the widths of the turned cube compare...") hints at a match and is shown with the rest from the start. Needs Look at / What it means / Why it matters, each shown only once its feature is drawn |
| Caption structure | Partly met | very detailed, with a guide under each picture, a "What appears when" list and a worked moment; no "Where the real picture comes from"; the look-for list is not in three-part form |
| Check-up and "What this table tells us" (B1, B2) | Not met | one table (`:875-902`) and three bullets. A real reference exists only in secondary sources: turn angle arcsin β, front and trailing widths, and the sphere keeping its outline (UBC page, Wikipedia). A check-up could use "the same" against those values (and the page's own closed forms against the corner calculation), or be left out. **Question 7** |
| Guesses beside the results (B4) | Partly met | one sentence (`:865-869`); no row tags. Prediction 1 maps to "Total width of the photograph" and "Turn angle"; Prediction 2 to "Trailing face in the photograph" and the leading-face line |
| Tutor prompts name the marks | Not met | Observe says "the three pictures and the table" (`:76`); Compare quotes the guess in words (`:78`); neither names a white mark. Marking is in the explanation only (`:123-130`), as the rule wants |
| Tutor heading and Part 4 | Partly met | own card, heading "Let's reflect on what you observed", blue `#0066cc`; needs the Part 4 heading and lead |
| Sources in the tutor | Open | item 6: the 1959 dates and "found this independently" rest on Wikipedia only (specification: "Checked against one secondary source"); item 7: "a camera close to the path, a camera looking along it, and a human eye would all show different distortions" has no source in the specification's table (the table states only the conditions under which the rotation holds) |
| Narrow width | Not checked, likely a gap | the pictures are scaled to the page width (the SVGs carry no `narrow-scroll` class, unlike Experiments 3 and 9); labels of 13 to 14 units on a 650-unit drawing come to about 7 to 8 px at 420 px wide. Not measured |
| Corrections to the first pass | | A5 "Met": still fine. A9 and A10 unchanged. B1: see above. C1 and C3 now confirmed from the SVG: every drawn component is labelled (`:97-437`) |

**Fix list (for the owner to choose from):**
1. Four Parts with leads; Part 1 fixed at one speed (0.6c, as Experiments 8 and 9) with the speed buttons in Part 2; guesses lock at Run; a Start over button always visible; no change of speed clearing the guesses.
2. White guess markers on Picture 3's moving photograph (one for each prediction), a "YOUR GUESS" box and line, "only a marker" in the caption, and "Where the real picture comes from" under Picture 3 (and under Pictures 1 and 2 if they carry a mark, which they would not). A new colour for the arrows now drawn in near-white.
3. The "predictions never change the pictures" paragraph in the introduction and a note beside the speed buttons.
4. "Want to know more?" links: the two 1959 papers (fetched and read first) and a plain official page if one exists, with the §29 rule 3(c) gap recorded if none; the words box kept.
5. Results: a "What this table tells us" note, a check-up only against sources that are read, the guesses beside the results with a tag on the table rows.
6. Caption: look-for items in three parts, each shown as its feature is drawn; remove the hints before the run (the 1.4-wide dashed boxes, the Picture 3 guide's "side" and "turned" wording).
7. Tutor: prompts point to the white marks by name; Part 4 heading and lead; source the 1959 claims or soften them, and source or soften "a human eye" in item 7.
8. Optional, owner's call: retitle (Question 1); move or keep the train example (Question 3); introductory drawings (Question 5).
9. Narrow width: add the shared `narrow-scroll` class to the pictures and measure the label sizes.

**Questions for the owner (recommended default first):**
1. **Title and sidebar.** Keep "A Fast Object Looks Rotated, Not Squashed", or retitle it as a question that does not give the answer to Prediction 1 (for example, "What Does a Photograph of a Fast Cube Look Like?"), changing the sidebar label and the chapter summary's wording to match? Recommendation: retitle.
2. **Part 1 speed.** Fix Part 1 at 0.6c and move the speed buttons to Part 2, as in Experiments 8 and 9? Recommendation: yes.
3. **The train and sound example.** Keep it in the introduction, or move it to the tutor only, as with Experiment 9's rain example? Recommendation: move it to the tutor; the introduction keeps one neutral sentence that a camera records the light that arrives at one instant.
4. **Guess markers.** For Prediction 1, a marker for each of squashed, same, stretched and turned, drawn as a pointer of fixed size at the left and right edges of the moving photograph (squashed: pointers pointing in; stretched: pointing out; same: pointing at the 1.00 line; turned: a small turned-square sketch), never as a width; for Prediction 2, a pointer at the left (trailing) or right (leading) edge, or on the front face for "none". Recommendation: this, with "only a marker" in the caption.
5. **Introductory drawings.** Add two or three direction-neutral drawings (a camera and one flash of light, light from a near and a far corner arriving together, and the four faces seen from above), or keep the words only? Recommendation: two drawings, as for Experiment 9.
6. **The dashed boxes before the run.** Draw the empty boxes at the cube-at-rest width (1.00), not 1.4 wide? Recommendation: yes.
7. **A check-up.** Add one only against what the sources state (the turn angle arcsin β and the two faces' widths, from the UBC page and Wikipedia), with "the same" as the reading, or leave it out until the 1959 papers are read? Recommendation: leave the check-up out unless the papers are read; keep the table note and the guess tags.
8. **The near-white arrows.** Which colour for the arrows and the 1.00 double arrow now in near-white? Recommendation: a light orange (`#fb923c`), as for Experiment 9's star ahead.
9. **The tutor's unsourced remarks.** Keep "a human eye would show different distortions" (item 7), or remove it until a source is read? Recommendation: remove it.
10. **The closing recap.** Leave `SpacetimeGeometrySynthesis` where it is (below the tutor, after the explanation) and unchanged? Recommendation: yes; it is a later decision.

Size after the re-read: **M to L** (M if marks, Parts and links only; L if the introduction also gets drawings and the file is split into intro, pictures, caption and results files, as Experiments 8 and 9 were). Files: `RotatedObjectExperiment.tsx` (likely split), `RotatedObjectTutor.tsx`, `rotatedObject.ts` and its test (one small tested function for each marker position), the specification, `docs/DEVELOPMENT-STATE.md`, `docs/audit/PROGRESS.md`. Physics: the existing functions and results do not change.

**Not checked in the re-read:** no browser run (the pictures were read from the SVG code, not seen); the narrow-width label sizes are an estimate from the code; the two 1959 papers and every link candidate were not fetched; the tutor's top 60 lines (imports, word lists); other tests in the suite were not re-run; `SpacetimeGeometrySynthesis.tsx` was searched, not read.

## Wording changes after the build, 2026-11-25 (owner: "wording approved")

Found by the owner on reading the built page, and fixed in the same session; recorded in the specification's Implementation Notes.

| Item | Change |
|---|---|
| Drawing B's cube was a rectangle | now a 100 × 100 square; the light lines, camera and shutter caption moved down 30 units (`RotatedObjectIntro.tsx`) |
| "What happens" mentioned Pictures 1 to 3 without saying where they are | it says they are in Part 1 and are not Drawings A, B or C |
| "We look down on the cube, so we see a square, not the cube's roof" was unclear | replaced in four places by "a map from above, like a floor plan; up in the picture means farther from the camera, not higher in the air" |
| The ruler's 0.80 and 80 cm were stated with no working | four-step calculation added to the Picture 1 guide (0.6c: 0.36, 0.64, 0.80, 80 cm); the middle two steps are arithmetic in the component, the final value is `frontFaceWidth` |
| "Light's travel time" was one sentence | letters example, real numbers and a new Drawing C (two lamps and a camera); also in "Words and formulas" |
| "Stage 5" and the other stage numbers | removed everywhere; steps go by name |

**Not checked:** these changes were checked by the type check and the tests, not yet seen in a browser; the narrow-width look of Drawing C and of the two-line Picture 1 legend is unmeasured.
