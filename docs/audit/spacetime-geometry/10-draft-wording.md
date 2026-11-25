# Draft wording: Spacetime Geometry Experiment 10 (what a photograph of a fast cube looks like)

**Status:** DRAFT for the owner's line-by-line approval (CLAUDE.md §28.1), written 2026-11-25 after the owner answered "all defaults" to the ten questions of `10-gap-report.md` ("Re-read, 2026-11-25"). Nothing is built, no specification or progress file is changed, nothing is committed.

**What "all defaults" was taken to mean (say so if the owner meant otherwise):** all nine fixes of the gap report's list; a retitle; Part 1 fixed at **0.6c** with the speed buttons in Part 2; the train and sound example moved to the tutor (the introduction keeps one neutral sentence); two direction-neutral introductory drawings; guess markers that are pointers and never widths; the empty boxes in Picture 3 drawn at 1.00 wide; **no check-up** (the 1959 papers could not be read); the near-white arrows changed to light orange (`#fb923c`); the tutor's "a human eye" remark removed; the closing recap (`SpacetimeGeometrySynthesis`) left where it is and unchanged.

**Source of the numbers:** `src/physics/rotatedObject.ts` (13 tests, passing 2026-11-25). At 0.6c: D = 0.80, β = 0.60; the ruler's width 0.80; front face in the photograph 0.80; trailing face 0.60; total width 1.40 (against 1.00 at rest); turn angle 36.9°; a cube at rest turned by 36.9° shows a front face 0.80 and a side face 0.60; the leading face does not appear. Every number in the final text comes from the module.

---

## 0. Layout, title and the four Part leads

Above Part 1, with no heading, in this order: the introduction (with two drawings and "Some new words"), the "Words and formulas" box, the "Want to know more?" links. Then four Parts. **Parts 2, 3 and 4 appear as soon as the first Run has finished.** The closing "Putting It All Together" section stays where it is, below the tutor, after the explanation.

**Title (Question 1).** Page heading: "Experiment 10 — What Does a Photograph of a Fast Cube Look Like?" (the "Experiment 10 —" prefix was dropped at the owner's request on 2026-11-25, after this draft) Sidebar: "10. What does a fast cube look like?" (was "A fast object looks rotated, not squashed"). The chapter summary after the explanation keeps its wording (it is shown only after the tutor, and says what the photograph shows). *Why:* the old title said which answer to Prediction 1 is right. The file name of the specification stays.

- **Part 1: Predict, then watch** (amber `#d97706`). *What we are about to do.* "A cube flies past a camera at 0.6c, and the camera takes one photograph at the instant the cube is opposite it. You will predict what the photograph looks like and which faces it shows, press Run, and watch the experiment in five stages. Your guesses are drawn in white on Picture 3, where the photograph appears. They never change the real pictures."
- **Part 2: Now try it yourself** (pink `#be185d`). *What we are about to do.* "You choose how fast the cube flies and press Run these settings. These choices change the drawings and the table. Your guesses do not: they stay locked, and they are drawn on Part 1's Picture 3 only. The speeds are trial values for an imagined cube. They do not say that any real cube can fly like that."
- **Part 3: The results** (teal `#0f766e`). *What we are about to do.* "Here are the numbers behind the pictures, a note on what each row tells us, and your guesses beside the real results. These tables are for Part 1's run at 0.6c. They never change with your guesses or with the speeds you tried in Part 2."
- **Part 4: The tutor** (blue `#0066cc`). *What we are about to do.* "The tutor asks you three questions, one at a time, about what you saw and how your guesses compare with the pictures, and then goes through the explanation, with the numbers from your run."

---

## 1. Introduction (changed parts only; the rest is kept as approved)

### 1a. The question (CHANGED: made neutral)
Old ends: "...So what does a *photograph* of a fast cube look like? Is the cube squashed in the photograph, as the ruler suggests?" New:

> **The question.** In Experiment 6 of the first chapter we saw that a fast-moving object is shorter along its direction of motion, as the lab measures it with a ruler. In Experiment 4 of this group we saw that what a camera records is not what a ruler measures, because light takes time to arrive. So what does a *photograph* of a fast cube look like, compared with a photograph of the same cube standing still?

*Why:* "Is the cube squashed" put one of Prediction 1's four answers in the question.

### 1b. The train and sound example (REMOVED from the introduction, kept in the tutor, **Question 3**)
Replaced by one neutral paragraph:

> **What a camera records.** A camera does not record everything about an object at one moment in some magical way. It records the light that reaches it at one instant. Light takes time to travel, so how long it took depends on how far each part of the object is from the camera. (A very long train beside a track works the same way for sound, and the tutor will come back to it after your run.)

*Why:* the train example said that the far end's signal left earlier and that a fast object moves a long way in that time. That is the mechanism for Prediction 2. The tutor already has the example (item 2). **Check:** "The tutor will come back to it" names the example without describing it.

### 1c. NEW: two direction-neutral drawings (**Question 5**)
- **Drawing A: "The four faces, seen from above."** A square cube seen from above with the camera far below: the back face at the top, the front face at the bottom, the leading face on the right and the trailing face on the left, a "the cube moves this way" arrow (light orange) pointing right, and the labels "back: farthest from the camera", "front: nearest the camera", "leading: points the way the cube moves", "trailing: points the other way". No photograph and no widths.
- **Drawing B: "A photograph records the light that arrives at one instant."** A camera with a shutter, a still cube above it, and three light lines going from the cube to the camera, with the label "the shutter opens: the photograph is made of the light that reaches the camera at this instant". No emission times, no moving cube.

*Why:* the four faces are the hardest new idea to hold in words, and the photograph idea is the heart of the lesson. Both drawings show a still cube, so neither says what a moving cube looks like (§12). The text under each drawing says what it shows and what it does not.

### 1d. CHANGED: "What happens", stage 5 (neutral)
Old: "Finally the photograph is put beside the cube at rest, turned by some angle, so you can see how the two compare." New:
> 5. **The comparison.** Finally a comparison picture is added to Picture 3, so you can see how the photograph compares with a photograph of a cube standing still. The tutor will help you read it.

*Why:* "turned by some angle" gave away the answer to Prediction 1 before the guess.

### 1e. CHANGED: "Your job" (the new-rule sentence added)
> **Your job.** In Part 1 the cube flies at 0.6c. Predict what the photograph will look like, and which faces it will show. Then run the experiment. You are not graded while you predict. **Your predictions never change the real pictures or tables. They are drawn on Picture 3 in white, in a box marked YOUR GUESS, and shown again beside the results. Once you press Run your guesses are locked; to change them, press Start over.** In Part 2 you can try other speeds, which do change the drawings and the table. The tutor will compare your predictions with the result afterwards.

---

## 2. Predictions, Start over, locking
- The two questions keep their wording (with "The cube moves at **0.6c**" fixed). Their choices are unchanged. The "You are not graded, and a guess is fine." line stays.
- Under the answers, after Run: "Your predictions are locked while you try other settings. To change them, press Start over."
- **Start over** is always visible from the first screen, greyed out until there is a guess or a run and while a run plays. It clears the guesses, the runs, the results and the tutor, and returns the page to its first state. Clicking an answer no longer resets the page, and changing the speed (in Part 2) no longer clears the guesses. There is no "Change prediction" button.
- Run is off until both predictions are made (unchanged).

---

## 3. The white guess marks on Picture 3 (**Question 4**)
Each guess is drawn in white, in a box marked "YOUR GUESS 1" or "YOUR GUESS 2" with the guess in words, joined by a line to its mark. The marks have a fixed size and **never show a width, a distance or an angle**, because none of the answers has one. They are drawn only once the moving cube's photograph is drawn (stage 4), so nothing is explained early. Pure white is used for the guesses only.

**Guess 1 (the shape of the photograph), on the moving cube's photograph (top right of Picture 3):**
| Answer | Mark |
|---|---|
| Squashed along its direction of motion | two short white arrows above the photograph, pointing toward each other |
| The same as at rest | a white two-headed arrow with a flat bar in the middle, above the photograph, labelled in the box "same as the cube at rest" (**Question 13**) |
| Stretched along its direction of motion | two short white arrows above the photograph, pointing away from each other |
| Turned, as though the cube were rotated | one short curved white arrow above the photograph |

*Note on "the same":* a mark at one fixed place cannot show "the same width" without drawing a width, so "the same as at rest" is a **marker**, like a yes or no.

**Guess 2 (which other face can be seen), also on the moving cube's photograph:**
| Answer | Mark |
|---|---|
| None | a white short bar above the front face only, labelled in the box "front face only" |
| The leading face | a white pointer at the right edge of the front face |
| The trailing face | a white pointer at the left edge of the front face |

*Caption sentence (added to the Picture 3 guide):* "The white marks are only markers. They show which answer you chose, not a size: an arrow pointing in does not mean a particular width."

---

## 4. Colors
White means only the learner's guess. The arrows now drawn in near-white (the "the cube moves this way" arrow in Picture 1 and Drawing A, and Picture 2's arrow-and-number and 1.00 double arrow) become light orange (`#fb923c`). The guide texts that say "the white arrow" and "the white double-headed arrow" (now `:774`, `:800`, `:803`) say "the orange arrow" and "the orange double-headed arrow". **Question 8.**

---

## 5. Picture captions, "Where the real picture comes from", and "What to look for"

### 5a. Before the run: no early reveal
- Picture 3's two empty boxes ("appears during the run" and "appears at the end of the run") are drawn **1.00 wide**, the width of the cube at rest, instead of 1.4 wide (**Question 6**). *Why:* 1.4 is the real photograph's width at 0.6c, shown before the guess.
- The guide to Picture 3 is shown in the stage it belongs to. Before the run it describes only the reference photograph (the cube at rest, 1.00 wide), the empty boxes, and what the numbers in the boxes mean. The paragraph on the moving cube's photograph appears when stage 4 is drawn. The paragraph on the comparison sketch ("the same cube at rest, seen from above, turned by …°", the front/side/back (hidden)/leading labels, "Same two widths") appears when stage 5 is drawn. *Why:* the old guide named the "side" face, "back (hidden)" and "leading" and said the widths match, before the guesses.

### 5b. NEW: "Where the real picture comes from" (under Picture 3)
> **Where the real picture comes from.** *Measured:* nothing. No camera has photographed a cube moving at 0.6c, and this page does not show a real photograph. *Calculated here:* the widths of the faces, the total width, the turn angle and the turned cube's widths, from the light lines of Picture 2 and the contraction of Experiment 6, for a camera that is very far away. *Imagined for the question:* the cube, the very distant camera that looks straight across its path, the instant shutter, and the flat slice (we look only at the plan of the cube from above, and its flat photograph). The white marks are your guesses, not part of the calculation.

### 5c. CHANGED: "What to look for" (three parts; each item appears once its feature is drawn)
Shown after stage 4 (the moving cube's photograph is drawn):
1. **Look at:** the number under the moving cube's photograph, "total width". **What it means:** the width of the whole photograph, with all its faces added together, in cube sides: 1.40 at 0.6c, against 1.00 for the cube at rest. **Why it matters:** it is the width the camera records, which is a different question from the 0.80 that the lab's ruler finds in Picture 1.
2. **Look at:** the boxes inside the moving cube's photograph and the number in each. **What it means:** each box is one face of the cube as the camera records it, and its number is its width: 0.80 for the front face and 0.60 for the other face at 0.6c. **Why it matters:** it shows which faces the photograph contains and how wide each is, which is what the two predictions asked about.

Shown after stage 5 (the comparison is drawn):
3. **Look at:** the two numbers under "photograph of the cube at rest, turned by …°", beside the two numbers in the moving cube's photograph. **What it means:** the turned cube's two widths, 0.80 and 0.60 at 0.6c, are the same two numbers, in the same order. **Why it matters:** it says what an ordinary still cube looks like when it shows those widths, which gives a familiar picture for the photograph.
4. **Look at:** your white YOUR GUESS boxes and the pictures beside them. **What it means:** each white mark shows the answer you chose and does not change with the run. **Why it matters:** you can compare your answer with what is drawn, and the tutor goes through each guess afterwards.

*The full mechanism and any verdict stay with the tutor.* The old third question ("How do the widths of the turned cube compare...") is replaced by item 3, shown only once the turned cube is drawn.

### 5d. Caption wording kept as approved
The "How to read this diagram" opening, the guide to Picture 1, the guide to Picture 2 (with "arrow" colours updated), the "What appears when" list and the worked moment keep their approved wording, with the colour words in section 4 and the stage-limited display in 5a.

---

## 6. Part 2: controls and note
Under the heading and lead:
> **The cube's speed.** (the four buttons 0.3c, 0.6c, 0.9c and 0.99c, as now) *Note: your guesses do not change the drawings or the table below, but these settings do.* **Run these settings.** The drawings and the table below show the cube at the speed you chose. They carry no guess marks.

Part 2 shows Pictures 1 to 3, the guides to them, and the results table for the chosen speed, with no guess marks and no "Your guesses" block. The table is shown as in Part 3 (no comparison table: the speed control only moves marks in the pictures).

---

## 7. Part 3: the results (no check-up; **Question 7**)
- **Lead:** section 0.
- **Your guesses, shown again.** "Your guesses: the photograph would look [your answer]; besides the front face, the camera could see [your answer]. Each is tagged on the table row where its number appears. The tags show your guess only. The tutor goes through each one." The table's "Total width of the photograph" and "Turn angle of the turned cube" rows carry the tag "← your guess 1"; the "Trailing face in the photograph" row carries "← your guess 2". The tag is white. It never says "right", "wrong" or "matched".
- **The table** (unchanged rows): width by the ruler, front face, trailing face, total width, turn angle (rest against moving).
- **What this table tells us** (each: what it is, what it means with the numbers, why it matters):
  - *Width along the motion, measured by the lab's ruler (1.00 → 0.80).* What: how wide the lab's ruler finds the cube along its motion at one lab time. Means: 0.80 of its side at 0.6c, so a cube 100 cm long at rest measures 80 cm. Why: it is the contraction of Experiment 6, and it is the measurement the photograph is compared with.
  - *Front face in the photograph (1.00 → 0.80).* What: the width of the face that points at the camera, as the camera records it. Means: 0.80, the same number as the ruler's. Why: it shows that the camera and the ruler agree about this face.
  - *Trailing face in the photograph (0.00 → 0.60).* What: the width of a second face, the one that points away from the way the cube moves. Means: it is 0.00 for the cube at rest, where only the front face shows, and 0.60 at 0.6c. Why: the photograph holds more than the front face, so its width is not simply the ruler's 0.80.
  - *Total width of the photograph (1.00 → 1.40).* What: the front face and the trailing face added together. Means: 0.80 + 0.60 = 1.40 at 0.6c, against 1.00 at rest. Why: it is the width the camera records, so a photograph answers a different question from a ruler.
  - *Turn angle of the turned cube (0° → 36.9°).* What: the angle by which a cube at rest would have to be turned to show the same two widths. Means: 36.9° at 0.6c, and a cube at rest turned by 36.9° shows a front face of 0.80 and a side face of 0.60. Why: it ties the photograph to a familiar picture. The cube has not turned. Only its photograph looks as if it had.
  - **How sure these numbers are.** They are this page's own calculation for a camera very far away, with parallel light lines, an instant shutter and a flat slice. They are checked against the specification's secondary sources (the UBC "Terrell Rotation" page and Wikipedia), but the two original 1959 papers have not been read, so no check-up against a published value is shown.
- The three bullets under the table (the turned cube's widths, the leading face, the number D) stay.
- **End line:** "These numbers are for Part 1's run at 0.6c. Part 2 shows other speeds as trial values for an imagined cube. They do not say that any real cube can fly like that."

---

## 8. Part 4: the tutor (changed in four places)
- **Heading and lead:** section 0; the existing heading "Let's reflect on what you observed" stays under the Part 4 heading.
- **Observe (CHANGED):** "Look at the three pictures, the table and your white YOUR GUESS marks on Picture 3. What do you notice about the photograph of the moving cube, compared with the cube at rest and with the cube as the lab measures it?"
- **Compare (CHANGED):** "You predicted that the photograph would look [x], and that, besides the front face, the camera could see [y]. Your guesses are the white marks on Picture 3. In this run, the front face was 0.80 wide and the trailing face 0.60 wide. Comparing that with your marks, what do you notice?" (The compare prompt still says nothing about matched or not matched.)
- **Conceptual:** unchanged.
- **Explanation:** still opens by marking each prediction matched or not matched, in the explanation only. Item 2 (the long train and sound) is kept as the place for the example (now first met here, **Question 3**). **Item 6 (CHANGED):** "A moving sphere keeps its round outline in the photograph: the contraction and the lag cancel, and its outline has radius 1.00 for a sphere of radius 1.00, at every speed. Roger Penrose and James Terrell each published this in 1959 (Penrose in January, in the *Proceedings of the Cambridge Philosophical Society*; Terrell in November, in *Physical Review*), and physicists describe the way a fast cube looks turned in a photograph as the Terrell-Penrose effect." **Item 7 (CHANGED):** "You saw a flat slice: the cube from above and its flat photograph, with a camera very far away, looking straight across the path, with an instant shutter, and only the shape (not color or brightness). The turned look holds for a camera like that. Other cameras are not covered here. The cube has not turned, and it has not stopped being contracted. The lab's ruler and the camera simply answer different questions." (The remark about a camera close to the path, a camera looking along it and a human eye is removed: **Question 9**.)

*Source note:* "independently" was dropped from item 6 for the page's own wording, because it rests on TU Wien's press release and Wikipedia and not on the papers; the dates are now taken from the Cambridge page (Penrose, January 1959, volume 55, pages 137 to 139) and the citation of Terrell's paper (volume 116, issue 4, page 1041, 1959; the day and month come from a search listing, not from a page read). If the owner wants "independently" kept, TU Wien's page supports it (see section 9).

---

## 9. Links and the "Words and formulas" box

**Sources read on 2026-11-25 (through a fetch helper; each result below is what the helper reported):**

| Link | What a learner finds there | Status |
|---|---|---|
| TU Wien, "A Snapshot of Relativistic Motion: Special relativity made visible" (2 May 2025), `https://www.tuwien.at/en/all-news/news/spezielle-relativitaetstheorie-sichtbar-gemacht` | A plain news page: a laboratory recreation with very short laser pulses and a high-speed camera, at an effective speed of light of 2 metres a second, with a cube and a sphere moved around the lab; it says Terrell and Penrose independently concluded in 1959 that fast objects should appear rotated, and that the effect "has never been demonstrated" before. | **Read in full** (TU Wien's own page, not a republisher). Plain language. It also links the journal paper (Hornof et al., *Communications Physics*, 2025) and a free arXiv copy (2409.04296). |
| Penrose, "The apparent shape of a relativistically moving sphere", *Mathematical Proceedings of the Cambridge Philosophical Society* 55 (1), January 1959, pp. 137 to 139, `https://www.cambridge.org/core/journals/mathematical-proceedings-of-the-cambridge-philosophical-society/article/abs/apparent-shape-of-a-relativistically-moving-sphere/DD30A7EBF858269BB2B258C29037AC67` | The citation of the original one-page research note. | **Read: citation only.** The page says "An abstract is not available" and the full text is behind a paywall. |
| Terrell, "Invisibility of the Lorentz Contraction", *Physical Review* 116, 1041 (1959) | The original paper. | **Not linked: not read.** The APS page returned HTTP 403 when fetched. Its citation is confirmed only from the Cambridge page's "cited by" list. A candidate, `https://doi.org/10.1103/PHYSREV.116.1041`, can be added if the owner opens it in a browser and approves. |
| NASA Science, "Cosmic Distances" and "Time Travel: Observing Cosmic History" (the two plain pages that Experiment 4's list already uses for light's travel time) | Why looking at far things is looking at the past | Read for Experiment 4 (links list there); **not re-read here**. Reused. |

**Not linked and recorded under §29 rule 3(c) and the 2026-11-07 rule:** the Hornof et al. paper in *Communications Physics* (the Nature page returned a login redirect and was not read; the TU Wien page links it, and the free arXiv copy was not fetched); a plain official page on the camera-and-ruler difference itself (searched 2026-11-25, none found beyond the TU Wien page); the two 1959 papers' abstracts. The link notes say what the page contains without saying what the photograph looks like (§12): the TU Wien note is worded as "a laboratory recreation with laser pulses of how a fast object is photographed", and it is placed in the list for a learner who wants to know more. **Question 11 (new):** the TU Wien page says in its text that "a cube appears twisted"; a learner who clicks it before predicting would see the answer. Keep it in the visible list (the 2026-11-07 rule puts links above Part 1), or add it to the list only after the first Run? Default: keep it visible, with a one-line note under the list: "Some of these pages describe the result. You may prefer to read them after you have made your predictions."

**Words box:** the five existing entries stay and the two formula entries stay after the run. Added (always visible): **Lab** (the room the camera and the ruler belong to; it is not moving, and the cube moves past it), **Light's travel time** (light takes time to cross a distance: the distance divided by the speed of light, c), and **Instant shutter** (a camera that records the light of one single instant, with no exposure time). "Some new words" names the new entries.

---

## 10. Physics module: new functions and tests (written and tested first, §9, §10)
Added to `src/physics/rotatedObject.ts` (none of the existing functions changed):
- `shapeGuessMarker(guess)`: returns the marker kind for each of the four answers (`'in'`, `'same'`, `'out'`, `'curved'`), the same for every speed.
- `faceGuessMarker(guess)`: returns where the marker stands for each of the three answers (`'front-only'`, `'right-edge'`, `'left-edge'`), the same for every speed.
- `outcomeOfShape(result)` and `outcomeOfFace(result)`: return what the run shows ('turned'; the face seen) from `runRotatedCube`, so the tutor and the table tags use one definition (the tutor now repeats the logic).
Tests (new): each answer has its own marker; the markers do not depend on the speed or the run; the outcomes at 0.3c, 0.6c, 0.9c and 0.99c; no marker carries a size. The 13 existing tests must still pass.

---

## 11. What this draft does not decide, and what was not checked
- **Not built, not seen in a browser.** The draft is text and a plan.
- **Sources not read:** Terrell's 1959 paper (APS: HTTP 403); Penrose's abstract (not available); the *Communications Physics* paper and its addendum (login redirect); the arXiv copy (not fetched). The sphere keeping a radius of 1.00 at every speed is the page's own derivation, checked only against secondary sources.
- **Differences from the specification** to record after approval: the title and sidebar; Part 1 fixed at 0.6c; the train example in the tutor only; two introductory drawings; guess markers and "Where the real picture comes from"; no check-up; the colour of three arrows; tutor items 6 and 7 reworded; the words box and links.
- **Question 12 (new):** the TU Wien laboratory recreation could also be used in the tutor as a real example (the specification's Decision 10 allowed one "after a source check"). Default: **not used in the tutor**, only in the links list, because the paper itself was not read and the press release is the only source read.

---

## 12. Questions for the owner (recommended default first; "all defaults" is a valid answer)
Questions 1 to 10 were answered "all defaults" and are applied above. The new ones:
11. **Visible links that describe the result** (section 9): keep the TU Wien page in the visible list with a one-line note, or show it only after the first Run? Recommendation: keep it visible with the note.
12. **The laboratory recreation in the tutor** (section 11): not used in the tutor. Recommendation: keep it out.
13. **The marker for "the same as at rest"** (section 3): a white two-headed arrow with a flat bar in the middle, labelled "same as the cube at rest". Recommendation: this. Alternative: a white tick on the 1.00 line (it would show the rest width, not a guess).
14. **"Independently" in tutor item 6** (section 8): dropped (the dates are now sourced from the Cambridge page). Recommendation: drop it; or keep it, with TU Wien's page as its source.
15. **Part 2's table** (section 6): show the results table for the chosen speed in Part 2, as Experiments 8 and 9 do. Recommendation: yes.

## Addendum, 2026-11-25: changes made after the build (approved: "wording approved")

Drawing B is a square; "What happens" says the pictures are in Part 1; the "roof" wording is replaced by the "map from above, like a floor plan" wording; the ruler's width has a worked calculation; "Light's travel time" has the letters example, real numbers and Drawing C; "Stage 1" to "Stage 5" are replaced by the step names (so section 1d's "stage 5" is now "The comparison"). Details: the specification's Implementation Notes and the gap report's last section.
