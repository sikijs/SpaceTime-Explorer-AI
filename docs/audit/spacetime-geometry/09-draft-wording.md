# Draft wording: Spacetime Geometry Experiment 9 (The Traveler's Whole Sky)

**Update 2026-11-25:** the owner said "wording approved" after the additions made in chat (see `09-gap-report.md` "Progress log, 2026-11-25" and the specification's "Audit Update (2026-11-25)"). The text below is the original draft; where it differs, the specification's audit update and the code win.

**Status (original):** DRAFT for the owner's line-by-line approval (CLAUDE.md §28.1), written 2026-11-24 after the owner answered "all defaults" to the gap report's questions. Nothing is built, no specification or progress file is changed, nothing is committed. The re-read is in `09-gap-report.md` ("Re-read, 2026-11-24").

**What "all defaults" was taken to mean (say so if the owner meant otherwise):** all nine fixes of the gap report's list; Part 1 fixed at **0.6c** and the speed buttons moved to Part 2 (as Experiment 8); the opening hint removed (a neutral opening question, and the rain example moved to the tutor only); a modest introduction with **two** direction-neutral drawings (Experiment 8 has four) because photons and "energy each second" are the idea the learner most needs; the source check done as set out in section 7.

**Source of the numbers:** `src/physics/travelerSky.ts` (16 tests). At 0.6c, D = 0.8. For lab angles 0°, 30°, 60°, 90°, 120°, 150°, 180°: shift factors 2.000, 1.900, 1.625, 1.250, 0.875, 0.600, 0.500; brightness factors 4.00, 3.61, 2.64, 1.56, 0.77, 0.36, 0.25. 15 of 24 stars brighter, 9 dimmer. Both factors equal 1 at 70.5° (traveler's sky) and 109.5° (lab's sky). Every number in the final text comes from the module, not from this file.

---

## 0. Layout and the four Part leads

Above Part 1, with no heading, in this order: introduction (with two drawings and "Some new words"), "Words and formulas" box, "Want to know more?" links. Then four Parts. Part 1 is fixed at 0.6c. **Parts 2, 3 and 4 appear as soon as the first Run has finished.**

- **Part 1: Predict, then watch** (amber `#d97706`). *What we are about to do.* "A traveler flies through the middle of a ring of 24 stars at 0.6c, and every star is equally bright for the lab. You will predict how bright the traveler measures two of the stars, press Run, and watch the traveler's sky being built in three layers. Your guesses are drawn in white on the brightness bar. They never change the real picture."
- **Part 2: Now try it yourself** (pink `#be185d`). *What we are about to do.* "You choose how fast the traveler flies and press Run these settings. These choices change the drawings. Your guesses do not: they stay locked, and they are drawn on Part 1's bar only. The speeds are trial values for an imagined traveler. They do not say that any real spaceship can fly like that."
- **Part 3: The results** (teal `#0f766e`). "What we are about to do. Here are the numbers behind the pictures, a check-up of this page against Einstein's published formula, and your guesses beside the real results. These tables are for Part 1's run at 0.6c. They never change with your guesses or with the speeds you tried in Part 2."
- **Part 4: The tutor** (blue `#0066cc`). "What we are about to do. The tutor asks you three questions, one at a time, about what you saw and how your guesses compare with the pictures, and then goes through the explanation, with a drawing."

---

## 1. Introduction (changed parts only; the rest is kept as approved on 2026-10-16)

### 1a. The question (CHANGED: the hint is removed)

Old: "Does the *brightness* of a star differ as well?" New:

> **The question.** In Experiment 7 we saw that a traveler and the lab see the same stars in different directions. In Experiment 8 we asked about their colors. Now we ask about **brightness**: how bright does each star look to the traveler, compared with how bright the same star looks to the lab? And what would the traveler's sky look like with direction, color and brightness all together?

*Why:* the old wording asked whether brightness "differs as well", and the rain example said that moving changes what reaches you. Together they gave away most of Prediction 1 (§12). The new question is neutral. The rain example is not in the introduction any more (it moves to the tutor, section 6, as the specification's Decision 5 alternative allows). **Question 3.**

### 1b. NEW: "What brightness is" (drawing A, direction-neutral)

> **What "brightness" means here.** Light from a star arrives as a stream of tiny packets called **photons**. Hold up a flat sensor that faces the star and count what lands on it. Two things decide how much light energy the sensor collects each second: **how many photons land each second**, and **how much energy each photon carries**. A bluer photon carries more energy than a redder one. **Brightness** is the energy collected each second: the number of photons per second multiplied by the energy of each. For example, 100 photons a second with 2 units of energy each is 200 units a second, and 50 photons a second with 4 units each is also 200.

> **Drawing A (a sensor collecting photons):** a star on the left sending a row of small dots (photons) toward a flat panel on the right labelled "sensor facing the star". Beneath, two boxes: "photons landing each second: count them" and "energy of each photon: bluer is more", joined by a multiplication sign to "brightness = energy collected each second". A caption line: "Two stars with the same brightness can have different photon counts and different energies. Here are 100 photons at 2 units each and 50 photons at 4 units each: both give 200."

*Why it is neutral:* it explains what brightness is made of and gives no case where the observer moves.

### 1c. NEW: "Two observers, one star" (drawing B, direction-neutral)

> **Two observers at the same place.** The lab observer sits still at the centre of the ring. The traveler flies through that same centre, at one instant, at a steady speed. At that instant both are at the same spot and the same light reaches both, so the only difference between them is that one is moving. Each has an instrument that measures the same three things for each star: the direction the light comes from, its color, and its brightness. Neither measurement is wrong. This experiment asks how the two sets of numbers compare.

> **Drawing B (the same moment, two instruments):** the centre of the ring with two overlapping figures, a small lab marker labelled "lab observer (not moving)" and a small spaceship labelled "traveler (moving, at the speed you choose)", one star on the right sending a ray to both, and a row below: "each measures: direction, color, brightness". No arrows say which way anything changes.

### 1d. CHANGED: the old "An everyday example" paragraph (rain)

Removed from the introduction (see 1a). The tutor keeps it (section 6, point 2), as approved on 2026-10-16.

### 1e. CHANGED: "Your job" (the new-rule sentence added)

> **Your job.** In Part 1 the traveler flies at 0.6c. Predict the brightness of two stars as the traveler measures them: the star straight ahead, and the star the lab observer sees exactly sideways. Press Run. You are not graded while you predict. **Your predictions never change the real pictures or tables. They are drawn on the brightness bar in white, and shown again beside the results.** The Run button stays off until you have made both predictions. After the run, Part 2 lets you try other speeds, and Part 4's tutor compares your guesses with the result.

"Some new words" (the seven entries) and "What happens" and "What we assume" are unchanged, except that "What happens" gets the sentence "Part 1 uses 0.6c."

---

## 2. Predictions, white marks, Start over, locking

**Questions and answers:** unchanged (the specification's wording; Brighter / The same brightness / Dimmer), with the speed in Question 1 now fixed at "0.6c".

**Locking and Start over.** The speed buttons leave this place. After Run, under the buttons: "Your predictions are locked while you try other settings. To change them, press Start over." A **Start over** button is visible from the first screen, greyed out until a guess is chosen or a run has been made, and while a run is playing. It clears the guesses, the runs, the results and the tutor's progress. There is no "Change prediction" button. Clicking an answer before Run only changes that answer; it no longer sends the page back to its start.

**The white marks (Picture 3, the brightness bar).** Each guess is drawn on the bar as a white marker with a box "YOUR GUESS: star straight ahead, brighter" (and a second for the sideways star) joined to the marker by a thin white line. Marker positions: **Brighter** at ×10 (one step right of the lab's line), **The same brightness** at ×1 (on the lab's line), **Dimmer** at ×0.1 (one step left). The two guess boxes sit in their own rows above the bar so that they never cover each other or the real marks. They appear **only when the bar's three real marks appear** (after Layer 3), so nothing is explained early. The marks show the guess only; there is no "right" or "wrong".

**Caption line (new):** "The white markers are only markers. Your guess has no size, only a direction (brighter, the same, or dimmer), so the marker stands one step to the right of the blue line for 'brighter', on the blue line for 'the same', and one step to the left for 'dimmer'. It does not say how much you expect. Compare each white marker with the real mark of the same star."

**Colour change:** the dashed white ring on the star straight ahead (`:273`) and the dashed white bar mark (`:539`) become **orange** (`#fb923c`, a colour not used elsewhere on this page), and the caption's "dashed white ring" line becomes "dashed orange ring". White now only ever means the learner's guess.

---

## 3. Picture captions, "Where the real picture comes from", and "What to look for"

The existing caption is kept, split under its three picture headings (Picture 1, Picture 2, Picture 3), with these additions.

**Under Picture 3 (the bar), new "Where the real picture comes from":**

> **Where the real picture comes from.** *Measured:* nothing on this page was measured with a telescope. *Calculated here:* every brightness factor on the bar, by the formula in the "Words and formulas" box and checked against Einstein's published formula (Part 3). *Imagined for the question:* the ring of 24 stars, all equally bright for the lab and all sending one pure 550 nm color, and the traveler flying through the centre at 0.6c. Real stars are not like this, and the real sky would change in a more complicated way.

**Under Picture 2 (the traveler's sky), same line**, short form: "Calculated here and imagined for the question, as under Picture 3."

**New sentence about the glow (Rule C):** "The glow gets bigger and stronger as brightness rises, but it has limits so that very large and very small numbers fit on the screen. Any star at 0.1 or less shows the same faintest glow, and any star at 100 or more cannot grow past the largest glow. So **when two stars look alike in glow, read their numbers**, which are always exact."

*Check to make:* the largest glow is not reached at 0.6c (the biggest factor is 4.00), so this sentence matters only for Part 2's higher speeds; it stays in the caption because Part 2 uses the same pictures.

**"What to look for" (rewritten; each item in three parts, shown only once its feature is drawn):**

*Once Layer 3 is drawn (the glows change):*
1. **Look at** the glow around the star straight ahead, compared with its glow in the lab's picture. **What it means:** the traveler's glow for this star has a different size from the lab's; the number "×4.00" written beside it says by how much. **Why it matters:** it is the traveler's own brightness measurement of the same star the lab measures at 1.
2. **Look at** the glow around the star at the far left, straight behind. **What it means:** its glow is smaller and its number is "×0.25". **Why it matters:** the same ring of equally bright stars gives different brightness at different places in the traveler's sky, so the sky is not even.

*Once the bar's marks are drawn (after the run):*
3. **Look at** the three real marks under the bar, and your two white markers beside them. **What it means:** each real mark shows where the traveler's number for that star falls compared with the blue line at 1; your marker shows only the side you guessed. **Why it matters:** it lets you compare your guess with the real result at a glance, without a number.
4. **Look at** the star we follow (the one the lab sees sideways), and its number "×1.56". **What it means:** the traveler measures it at 1.56 times the lab's brightness, although the lab sees it exactly sideways. **Why it matters:** "sideways" does not mean "unchanged". Is this what you expected? The tutor goes into it.
5. **Look at** the stars whose glow is bigger, and at their colors in the same picture. **What it means:** the two lists are the same 15 stars at 0.6c. **Why it matters:** brightness and color were measured together, so they can be compared star by star. The tutor explains why. *(Replaces the old fourth question, which only hinted at this.)*

---

## 4. Part 2: controls and note

Speed buttons (0.3c, 0.6c, 0.9c, 0.99c), a "Run these settings" button, and the pictures for the chosen speed, read the same way as Part 1's. Note beside the buttons:

> These buttons change the drawings and the tables for your own run. Your guesses do not. They are locked, and drawn only on Part 1's bar. These speeds are trial values for an imagined traveler. They do not say that any real spaceship can fly like that. Part 3's tables are for Part 1's run at 0.6c.

(No comparison table for the settings: the controls only move marks in the pictures, so Rule B's optional table is left out, as for Experiment 14.)

---

## 5. Part 3: the results, with the reading guide

**Check-up (new), near the top.** Where a real reference exists: Einstein's 1905 paper, §7, gives the transformed amplitude of a light wave, `A′² = A² (1 − cosφ · v/c)² ÷ (1 − v²/c²)`, and §8 reads A′²/8π as the energy of the light per unit volume in the moving system. Taking the energy flowing onto a surface facing a far-away star as proportional to that energy per volume (**my reading, which the paper does not state in the word "brightness"; flagged for the owner**), the brightness factor should equal A′²/A². The module computes this independently of the photon route and the table below compares the two.

| Star | What we would expect (Einstein 1905, §7: A′² ÷ A²) | What this page found (B′ ÷ B) | Reading |
|---|---|---|---|
| Straight ahead (0°) | 4.00 | 4.00 | the same |
| Sideways (90°) | 1.56 | 1.56 | the same |
| Straight behind (180°) | 0.25 | 0.25 | the same |

All three numbers in each row come from the module (a new function, section 8). Reading words are "the same", "more" and "less" only, with no invented cut-offs.

**What this table tells us (check-up).**
- *What it is:* the page's brightness factor beside the number you get from the wave's strength in Einstein's published formula, for three stars.
- *What it means:* the two agree at 4.00, 1.56 and 0.25. They come from different routes: the page counts photons (more often, more energy each), the paper tracks the strength of the wave.
- *Why it matters:* it shows that the page's number is not an invention of the page. How sure it is: the paper does not use the word "brightness" or "photons", so the link between wave strength and brightness is the reading described above, not a quote.

**Seven-star table** (kept, six columns) followed by **What this table tells us**:
- *What it is:* seven stars from the upper half of the ring, by the angle the lab sees them at, with the traveler's angle, color shift factor, wavelength, range and brightness factor.
- *What it means, with real numbers:* the brightness factor falls steadily from 4.00 straight ahead to 0.25 straight behind. It equals the shift factor times itself on every row (for example 1.25 × 1.25 = 1.56). The factor is exactly 1 at 70.5° in the traveler's sky (109.5° in the lab's).
- *Why it matters:* it is the whole traveler's sky in one table. Look for the rows where the color and the brightness cross 1: the same row for both.

The three bullets (counts, where both factors are exactly 1, the number D) are kept, with the counts stated for 0.6c as "15 brighter, 9 dimmer".

**Your predictions beside the results (new, Rule B4).** "Your guesses: the star straight ahead, [brighter]; the star the lab sees sideways, [brighter]. They are shown again here. The guesses never changed the tables." A small white tag "your guess: brighter" beside the 0° row and the 90° row. The tag shows the guess only: no "matched" or "right" here.

---

## 6. Part 4: the tutor (changed in three places; one new drawing)

- **Part 4 heading and lead** as in section 0.
- **Observe (changed):** "Look at the traveler's sky, the brightness bar with its three real marks and your white markers, and the tables. What do you notice about the glow and the numbers of the stars in the traveler's sky, compared with the lab's? Compare it with the colors." (names the marks).
- **Compare (changed):** "You predicted that the star straight ahead would look [brighter] and the sideways star [brighter]: those are your two white markers on the bar. In this run, the straight-ahead star's real mark is ×[4.00] and the sideways star's is ×[1.56]. Look at each white marker and the real mark beside it. What do you notice?" (names the marks; marks nothing).
- **Conceptual question** unchanged.
- **Explanation:** unchanged in order and wording, except that point 2 (rain) now begins "An everyday example, which we kept until now so that it would not hint at your predictions:" and point 4's counting argument ("counting per tick of the slower clock raises each effect by 1 ÷ D") keeps its open source flag. **New drawing T1 under point 3:** two small bar charts at 0.6c for the star straight ahead: "photons each second ×2.00" and "energy of each photon ×2.00" side by side, joined by "×" to "brightness ×4.00"; and the same for the star straight behind: ×0.50 and ×0.50 to ×0.25. All four numbers come from the module. The predictions are marked here and nowhere earlier, as approved.

---

## 7. Links and the "Words and formulas" box

**Sources read on 2026-11-24 (by a helper agent; the pages' text was summarised, not read in full by me; every item below is what the helper reported):**

| Link | What a learner finds there | Status |
|---|---|---|
| Einstein 1905, "On the Electrodynamics of Moving Bodies" (fourmilab, 1923 translation), `https://www.fourmilab.ch/etexts/einstein/specrel/www/` §7 and §8 | The wave's transformed strength (§7) and the transformed energy of a light complex (§8). **Important correction to the gap report:** §8's energy of a light complex changes by the **first** power of the frequency factor, "the energy and the frequency of a light complex vary ... in accordance with the same law"; only A′², the energy per volume, carries the square. The square for the energy flowing onto a surface is therefore my reading (for a plane wave the flow is proportional to the energy per volume), not a quoted line. The paper has no photons. | Read. Already in Experiment 8's list |
| NASA Science, "Anatomy of an Electromagnetic Wave", `https://science.nasa.gov/ems/02_anatomy/` | Light as packets of energy called photons; energy rises as wavelength shortens (waves, not photons) | Read. Already in Experiment 8's list |
| NASA Imagine the Universe, "Electromagnetic Spectrum: Introduction", `https://imagine.gsfc.nasa.gov/science/toolbox/emspectrum1.html` | A stream of photons; each carries energy; types of light differ by the energy in their photons | Read. **New link** |
| NASA Science, "Visible Light", `https://science.nasa.gov/ems/09_visiblelight/` | The visible range, **380 to 700 nm** | Read. Already in Experiment 8's list. Note: the page and module use 400 nm; Experiment 8 kept 400 by the owner's default and says so. **Question 6** |
| NASA, "Doppler Shift", `https://imagine.gsfc.nasa.gov/features/yba/M31_velocity/spectrum/doppler_more.html` | The frequency shift, blue and red, with a note that the everyday formula fails near light speed | Read. Already in Experiment 8's list |

**Gap recorded under §29 rule 3(c):** for the ideas "brightness as photons per second times energy each" and "stars ahead of a fast traveler look brighter" no plain official page was found (searched 2026-11-24 by the helper through NASA's Imagine the Universe photon and toolbox pages, with a guessed photon URL returning 404; no web-search tool was available, so "not found" means not found on the pages reached). Nothing is linked for them. The status entry will list the gap under "Open".

**Words box:** the nine existing entries, unchanged, plus "Sensor facing the star" (a flat surface turned toward the star that collects its light) and "Plane wave" is **not** added (it is not used on the page). The brightness-formula entry stays hidden until after the run.

---

## 8. Physics module: new functions and tests (written and tested first, §9, §10)

None of the existing functions or results change. New, in `src/physics/travelerSky.ts`:

1. `guessMarkerFactor(guess)`: 0.1 for "dimmer", 1 for "same", 10 for "brighter". Tests: the three values; marker side matches the guess.
2. `outcomeOfFactor(factor)`: "brighter", "same" or "dimmer" (1 within 1e-9), moved out of the tutor so the interface does not decide it. Tests: 4 → brighter, 1 → same, 0.25 → dimmer, at the three labelled stars at every speed.
3. `einsteinEnergyDensityRatio(labAngle, speed)`: `(1 − cosφ · β)² ÷ (1 − β²)` with φ = 180° − θ, written from Einstein's §7 form independently of the photon route. Tests: equals `brightnessFactorOf` to 1e-9 at every star and speed; 4.00, 1.56, 0.25 at 0.6c; 1 at β = 0; `RangeError` for out-of-range input.
4. `checkUpRows(speed)`: the three rows (0°, 90°, 180°) with expected, found and the reading ("the same" when equal to 1e-9, else "more" or "less"). Tests: all "the same" at the four speeds; reading flips to "more" or "less" if a value is changed (mutation).
5. `labelledStarGuessMarks(...)` is **not** added; positions come from `guessMarkerFactor` and the existing `barX`.

---

## 9. What this draft does not decide, and what was not checked

- It does not change the specification, `DEVELOPMENT-STATE.md` or `PROGRESS.md` (§28.2: only with approval after the build).
- Not checked: the Einstein and NASA pages were summarised by helper agents, not read in full by me; the formulas' LaTeX came from the helper's report. Both drawings (A, B, T1) are described, not yet drawn. No browser run. Narrow widths not checked. The gap report's Einstein hope was only half right (see the table in section 7): the square is supported through the wave's strength, not through a quoted statement about brightness.

---

## 10. Questions for the owner (recommended default first; "all defaults" is a valid answer)

1. **Layout.** Part 1 fixed at 0.6c, speed buttons in Part 2? *Default: yes.*
2. **Opening hint.** Neutral question; rain example moved to the tutor only? *Default: yes. Alternative: keep the old wording.*
3. **Introduction drawings.** Two (A and B) plus the tutor's T1? *Default: yes. Alternative: none, or the four-drawing style of Experiment 8.*
4. **Guess marker positions.** ×10, ×1, ×0.1 on the bar, bar only (not on the star)? *Default: yes. Alternative: also a white ring on the star in the traveler's sky.*
5. **The "straight ahead" colour.** Orange for the ring and the bar mark, so white means only the guess? *Default: yes.*
6. **Visible range.** Keep 400 to 700 nm and say that NASA gives 380? *Default: keep 400 with the note, as Experiment 8.*
7. **The check-up.** Compare against Einstein's §7 wave strength, with the stated caveat that "brightness" is my reading? *Default: yes. Alternative: no check-up, only "same, more, less" notes.*
8. **Source gap.** Record "no plain official page found" for brightness and beaming, and link nothing for them? *Default: yes.*
9. **Specification note.** When built, correct the specification's source table: Einstein §8's energy of a light complex is the first power; the square comes from the wave's strength and the arrival rate. *Default: yes, with the owner's approval after the build.*
10. **Glow-limits sentence** in the caption? *Default: yes.*
