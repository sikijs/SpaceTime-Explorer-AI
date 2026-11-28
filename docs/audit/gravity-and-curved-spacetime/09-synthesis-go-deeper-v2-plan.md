# Plan: Gravity and Curved Spacetime Experiment 9, "Go deeper" box, version 2 (the owner's Introduction A and B added as written)
Date: 2026-11-28 | Status: **BUILT on 2026-11-28 after the owner answered "all defaults"; committed `c2710f1`.** Differences from this plan, as built: (1) exercises, mass and energy and the table became Part C (C1 to C4); (2) the converter also reads the file's lines 21 to 26 (the three opening paragraphs) so the box starts with the file's own opening; (3) the file's 8 text diagrams are 7 preformatted blocks plus the chain drawing. Was: **PLAN for the owner's approval, not built.** Replaces the selection built earlier the same day (`09-synthesis-go-deeper-draft-wording.md`), which the owner found did not contain the file's initial explanation of the two theories. Owner's choice: **option 1**, "Introduction A and B as written, plus the parts of my box that don't repeat them". Source: `einstein-relativity-illustrated .md`, lines 19 to 757 ("Introduction — The starting ideas") for A and B.

## 1. What changes, in one paragraph
The box opens with **Part A (special relativity: the two postulates, file lines 27 to 321)** and **Part B (general relativity: the foundations and the extra law, lines 323 to 757)**, in the file's own words and order. After them stay only the parts of the earlier box that A and B do not already say: the Lorentz worked example, mass and energy, the chain drawing, the special-versus-general table, the confusion questions and the exercises. The pictures stay where the text discusses them. Nothing outside the box changes.

## 2. Part A, as written (file lines 27 to 321)
| File passage | Lines | Picture | Note |
|---|---|---|---|
| Before the postulates: what exactly are we measuring? (event, reference frame, speed, velocity, acceleration) | 33 to 51 | none | as written |
| A1 The laws of physics are the same in every inertial frame (A1.1 inertial, A1.2 smooth train, A1.3 same laws not same numbers, A1.4 can motion be detected) | 53 to 115 | none | the two text diagrams (train, spacecraft) become preformatted blocks |
| A2 Vacuum light speed (A2.1 what c means, A2.2 not like throwing a ball, A2.3 measuring it, A2.4 what it does not say) | 117 to 187 | **02** speed of light | the mirror diagram becomes a preformatted block |
| A3 Why keeping both postulates changes our idea of time | 189 to 205 | none | **replaces my earlier section 1** (same argument) |
| A4 A clock story that shows the new rule | 207 to 237 | **03** light clock | the line "Section 4 derives the equation using Pythagoras" is reworded (see §6) |
| A5 Why observers disagree about simultaneity | 239 to 249 | none | as written |
| A6 The mathematical bridge: Lorentz transformations | 251 to 272 | none | formulas in Unicode; my worked example (picture **04**, A at +1.5 s and B at −1.5 s) follows it, and the Lorentz formula I wrote earlier is dropped (A6 has it) |
| A7 What is not relative: the spacetime interval | 274 to 303 | **01** worldlines, **06** twins | **replaces my earlier section 4**; the two pictures sit under A7's last paragraph, with the captions already written |
| A8 The chain from principles to predictions (with the understanding check) | 305 to 321 | none | the text diagram becomes a preformatted block |

## 3. Part B, as written (file lines 323 to 757)
| File passage | Lines | Picture | Note |
|---|---|---|---|
| Before the foundations: what was unusual about gravity? | 331 to 357 | none | as written |
| B1 Universality of free fall and the equivalence principle (B1.1 to B1.6) | 359 to 445 | **08** equivalence, **10** tidal | B1.3 has 08 under it; 10 goes under B1.5 "why local is not a loophole". **Replaces my earlier sections 5 (in part) and 6** |
| B2 One spacetime metric governs clocks, rulers and light (B2.1 to B2.5) | 447 to 528 | **11** height and time | 11 under B2.4; the earlier exercise B stays and points back to it |
| B3 Free test bodies follow geodesics (B3.1 to B3.6) | 530 to 591 | **09** supported and falling | the accelerometer table becomes a real table. **Replaces the rest of my earlier section 5** |
| B4 Predictions must not depend on coordinate labels (B4.1 to B4.4) | 593 to 631 | none | the text diagram becomes a preformatted block |
| The central extra law: Einstein's field equations (B5.1 to B5.6) | 633 to 704 | **13** gravitational waves | 13 under B5.4 "if space is nearly empty, why can it be curved". **Replaces my earlier section 7** |
| B6 The central connection | 706 to 727 | **12** bending light | the text diagram is **replaced by the chain drawing** (my SVG) with its caption; 12 under it |
| B7 Why curvature is not a universal clock-speed dial | 729 to 735 | none | as written |
| B8 How special relativity survives inside general relativity | 737 to 743 | none | as written |
| B9 A final understanding check (and the one-sentence summary) | 745 to 757 | none | as written |

## 4. What stays from the earlier box (not repeated by A or B)
- **Lorentz worked example** (flashes 4 light-seconds apart, −3 s, with the 1-light-second case) and the length-contraction picture **05**. Placed after A6.
- **Mass and energy** with picture **07**: not in A or B. Placed after Part B.
- **Special and general side by side**, the five **confusion questions**, and the three **exercises** (exercise B points back to picture 11 in B2.4).
- The **links** and the **extra words** (event, worldline, proper time, metric, geodesic, proper acceleration, field equations, Lorentz transformation, γ, rest energy) as built.
- **Removed:** my earlier sections 1 (conflict), 4 (what stays the same), 5 (proper acceleration), 6 (local), 7 (field equations): A and B say all of it, in the file's words. The contents list at the top is rewritten to match.

## 5. Edits I make to your text (everything else is word for word)
1. **LaTeX to plain Unicode.** The file has about 20 display equations in A and B, for example `Δτ = Δt √(1 − v²/c²)`, `x′ = γ(x − vt)`, `G + Λg = (8πG ÷ c⁴) T`, `dτ = dt √(1 − 2GM/rc²)`. The site has no equation renderer.
2. **Text diagrams** (16 code blocks in A and B) become preformatted blocks, unchanged; the two tables become real tables.
3. **Markdown headings** become the box's heading levels; the file's bold, italics and block quotes are kept.
4. **Cross-references made to fit the page** (listed in §6).
5. **File name credits**: none needed; the picture captions carry the "teaching illustration" line.

## 6. Passages that do not fit the page as they stand (owner to decide; defaults in bold)
| Line | Text | Problem | Default |
|---|---|---|---|
| 19 | "Introduction — The starting ideas behind the 25 sections" | There are no 25 sections on the page | **Retitle "Part A and Part B: the starting ideas"**, and drop the sentence that mentions the 25 sections |
| 223 | "Section 4 derives the equation using Pythagoras." | The file's section 4 is not on the page | **"Experiment 4 of 'Relativity of Time and Motion' works it out."** (the site has that experiment) |
| 520 | "Section 15 shows how to use it and how it connects to the simpler near-Earth calculation." | Same | **"The picture below and exercise B show how it connects to the simpler near-Earth calculation."** |
| 759 to 771 | Section C, "How this introduction connects to the rest of the guide" (a table of the file's sections) | Refers to sections not on the page | **Leave out** |
| 21 and 25 | "what did Einstein assume…" and the paragraph that says there is no standard numbered list of general-relativity postulates | Consistent with the sentence I already changed in the synthesis | **Keep as written** |
| A6, B2.4, B5.2 | Lorentz transformation, the square-root metric formula, the field-equation symbols | Above the project's "basic science" level in places | **Keep as written; the box is collapsed and says it is optional** |

## 7. Numbers (CLAUDE.md §9, §10)
A and B contain worked numbers beyond those already in `deeperNumbers()`. I would add them, each tested, to the physics module so the page types no number:
- A2.3: 150 m, round trip 2 × 150 ÷ 300,000,000 m/s = **1 µs**; the Einstein-synchronization example (sent at 0, received at 1 µs, reflection at **0.5 µs**).
- A4: √(1 − 0.36) = **0.8**, 10 s → **8 s** (already there as a ratio).
- A7: 5 s and 3 light-seconds → **16** (light-seconds)² → **4** light-seconds → **4 s**.
- B2.3: factors **0.80** and **0.90**, 10 s → **8 s** and **9 s**.
- B3.3: **9.81** and **0** (already there).
- The others in A and B (0.4c, 1.25, 0.6c) are already in the module.

## 8. Not changed, and open points
- **No other page changes:** not the tutor, the synthesis text (apart from the sentence changed earlier), Welcome, or the specification until approved.
- **Sources:** the file has none. Part A and B statements are textbook relativity; nothing has been checked against a source (§20). The box's links note keeps saying so.
- **Length:** the box becomes long (the file's A and B are about 740 lines). It stays collapsed, with a contents list at the top that links to each part.
- **Checks after building:** tests, type check, build, and a look at the open box in a browser (headings, preformatted diagrams, equations, the 13 pictures). Narrow width and dark mode are not covered.

## Decisions for the owner (defaults in bold)
1. **Structure of §2 to §4:** **A, then B, then the retained items** (Lorentz example, mass and energy, table, questions, exercises).
2. **The six passages in §6:** **the defaults shown.**
3. **Unicode equations and preformatted diagrams (§5):** **yes.**
4. **Replace the file's text diagram of the chain (B6) with my SVG:** **yes.**
