# Experiment 3 (Evidence and Imagination): Can Speeds Simply Be Added?

**Status: specification approved by the owner on 2026-10-30 ("approved, all defaults", all twelve decisions on their defaults, with the title "Can speeds simply be added?"). BUILT in nine steps and finally reviewed on 2026-10-30 (see "Implementation Notes" below); the wording of every step was approved by the owner on 2026-10-30 (Step 9 included, with the reworded "What's next" of Experiment 2). All eleven differences from this specification, listed under "Implementation Notes", were approved by the owner on 2026-10-30.** Proposed by Claude on 2026-10-30 per `CLAUDE.md` §23 Stages 2 and 3, as Experiment 3 of the group (`00-group-proposal.md`, approved as a direction on 2026-10-29). Sources read are listed under "Sources"; no paper was read in full.

> **Four things for the owner's attention (decisions 1, 2, 4 and 8).**
> (a) **Title.** The proposal's working title, "why 0.5c + 0.5c is not c", gives away Prediction 1's answer. The owner chose the neutral title "Can speeds simply be added?" on 2026-10-30 (Decision 1).
> (b) **The tests are real but old.** The settled evidence is Fizeau's water experiment (1851, explained by von Laue in 1907) and the CERN test of 1964 (light from a source moving at 0.99975 c). Nothing in this experiment is new, and the page says so; the label is **Settled** (Decision 2).
> (c) **One formula, one dimension.** The model is the formula for two speeds along one straight line. Sideways motion, acceleration and "rapidity" are not taught (Decision 4).
> (d) **A figure with an unresolved reading.** The paper's own k value (−3 ± 13 × 10⁻⁵) and a value worked out from its rounded speeds differ slightly; the page will quote only the paper's (Open item c).

## Overview

Everyday life says speeds add. A passenger walks forward at 1 m/s on a train moving at 20 m/s: 21 m/s to someone on the platform. Special relativity says that is only almost right. For two speeds, v (a spaceship relative to the lab) and w (a probe fired forward, relative to the spaceship), the speed relative to the lab is

u = (v + w) ÷ (1 + v w ÷ c²)

For slow speeds the bottom is almost 1 and the everyday rule is excellent. Near the speed of light it is not: 0.5 c and 0.5 c give 0.8 c, not 1.0 c; and a flash of light, w = c, gives c for every v.

1. **The rule.** The learner meets the everyday sum and the relativistic result side by side, for the same two speeds, and sees how the gap grows with speed.
2. **Test 1: light in moving water (1851, Fizeau).** Light goes a little faster in water flowing with it, but only by a fraction, about 0.43 of the water's speed for ordinary water (1 − 1 ÷ n², n = 1.33 for water). The everyday sum would give the full water speed. Von Laue showed in 1907 that the relativistic rule gives the observed fraction.
3. **Test 2: a flash from a source at 0.99975 c (CERN, 1964).** Neutral pions moving at 0.99975 c (energy above 6 GeV) decayed into gamma rays. The gamma rays' speed, timed over 31.450 m, was (2.9977 ± 0.0004) × 10¹⁰ cm/s, against c = 2.9979 × 10¹⁰ cm/s. The everyday sum would give almost twice c.

The status is **Settled**: the rule has been tested in water, with fast particles and in every accelerator. The experiment does not claim a new result.

## Learning Objective

By the end the learner can say, in their own words:

1. Speeds that are small compared with light add as in everyday life, to a very good approximation; speeds near c do not.
2. Adding two speeds, each less than c, always gives less than c; adding c to anything gives c.
3. u = (v + w) ÷ (1 + v w ÷ c²), and that for 0.5 c and 0.5 c it gives 0.8 c.
4. Two real tests agree with the rule: the drag of light by moving water, and the speed of light from a source moving at 0.99975 c.
5. This is a consequence of the speed of light being the same for everyone (Relativity 5), not a separate law.

## Physical Situation

A lab, a spaceship moving along a straight line at v relative to the lab, and a probe (or a flash of light) fired forward from the spaceship at w relative to the spaceship. The question: how fast does the lab see the probe move? Everything is on one line, in one direction, with the speeds measured as the earlier experiments measured them (the lab's and the ship's reference frames, Relativity 2).

## Physics Model (`src/physics/addingSpeeds.ts`, to be written; may import nothing)

| Part | What it computes | Source |
|---|---|---|
| **The rule** | u = (v + w) ÷ (1 + v w ÷ c²), in units of c: u = (a + b) ÷ (1 + a b), with a = v ÷ c and b = w ÷ c | standard special relativity; checked against Wikipedia's "Velocity-addition formula" summary only, **to be checked at a textbook** |
| **The everyday sum** | u₀ = v + w | arithmetic |
| **The gap** | u₀ − u, and u as a share of c | arithmetic |
| **Always below c** | for 0 ≤ a, b < 1, u < 1; u = 1 when b = 1 | the formula |
| **The speed seen the other way** | (v − u) ÷ (1 − u v ÷ c²), the speed of the probe relative to a ship, consistent with Spacetime Geometry 5's display | Spacetime Geometry 5 |
| **Moving water (Fizeau)** | light speed in water c ÷ n; in water moving at v: (c ÷ n + v) ÷ (1 + v ÷ (n c)); the extra over c ÷ n, divided by v, is the drag coefficient, 1 − 1 ÷ n² for small v | von Laue 1907 as given by Wikipedia's Fizeau article (read 2026-10-30); n = 1.33 for water is **not yet sourced** |
| **The 1964 test** | the source speed β = 0.99975; the everyday sum with c, 1 + β = 1.99975 c; the measured c′ and its give-or-take; the share c′ ÷ c | Alväger and others 1964 (see Sources) |
| **Answers** | each prediction's answer and the nearest-button helper | arithmetic |

**Not modelled (and the page says so):** speeds that are not along one line (that needs aberration, Spacetime Geometry 7); acceleration; the Sagnac and Zeeman refinements; dispersion in the water; rapidity (named at most); how pions decay (named only: a particle that falls apart and sends out light, Spacetime Geometry 6).

## Learner Controls ("Now try it yourself", trial values)

1. **Ship speed v** (buttons 0.1 c, 0.5 c, 0.9 c, 0.99 c).
2. **Probe speed w, relative to the ship** (buttons 0.1 c, 0.5 c, 0.9 c, 1.0 c, the last being light).

Drawing A shows the everyday sum, the relativistic result, the gap and the share of c, on a speed ruler that stops at c. These are trial values, not new measurements; the real pictures do not change with them.

## Prediction Activity (§12, §14 "Predictions and the Real Results")

1. **A spaceship moves at half the speed of light (0.5 c) relative to the lab and fires a probe forward at half the speed of light (0.5 c) relative to the ship. How fast does the lab see the probe move?** Five buttons: 1.0 c, 0.9 c, 0.8 c, 0.7 c, 0.5 c. Answer: **0.8 c**. Drawn as a white mark on a speed ruler beside the real result.
2. **A particle moves at 0.99975 c and sends out a flash of light straight ahead. How fast does the lab measure the flash to go?** Four buttons: about 2 c, about 1.5 c, about c, less than c. Answer: **about c** (to within about 0.013 percent). Drawn as a white mark on the same ruler.

The guesses are drawn in white on the real pictures and never change them; the tutor marks each in its explanation only. The question wording never says "speed limit" or gives the formula (§12).

## Experiment Behavior

### Introduction (to be drafted for the owner's approval after the specification is approved)

Outline: what "adding speeds" means (a walk on a moving train); what a reference frame is (a reminder of Relativity 2) and that the speed of light is the same in every frame (Relativity 5, said briefly, without the answer to either prediction); what the learner does; that the predictions never change the real pictures; assumptions (one line, one direction). Terms defined before use: *relative to* (measured by someone moving with it), *the everyday sum*, *refractive index* (only after the run, where Fizeau is explained), *neutral pion* and *gamma ray* (in plain words, at the point they appear). **Held back until after the run:** both predictions' answers and the formula's result for 0.5 c (§12). The "Want to know more?" list gives the original papers after the run and background pages before; where no plain official page exists, §29 rule 3(c) applies (see Sources).

### Display

1. **Picture 1, the rule (calculated here):** a speed ruler from 0 to c; the everyday sum and the relativistic result for the chosen speeds as two bars of different colours; a wall at c; the white guess for Prediction 1.
2. **Picture 2, light in moving water (measured, Fizeau 1851; explained 1907):** two tubes of water flowing in opposite directions, the light's speeds with and against the flow drawn as arrows; the everyday arrow (full water speed added) beside the observed fraction; labelled "calculated here" where the figure is a calculation.
3. **Picture 3, the CERN test of 1964 (measured):** a source moving at 0.99975 c, a flash forward; a speed ruler with the everyday sum (1.99975 c), the relativistic value (c) and the measured value with its give-or-take; the white guess for Prediction 2.
4. **Drawing A (follows the controls).**
Each has a "How to read this diagram" caption (§14, §29) with look-at, what-it-means and why-it-matters items and a "Where the real picture comes from" line separating the **measured** (Fizeau, Michelson and Morley, the CERN experiment), the **calculated here** (the rule and its results) and the **imagined for the question** (the spaceship and probe).

### Run

Five stages: the everyday rule on a train; the same two speeds near light; Fizeau's water; the 1964 flash; what the rule does at c. Guesses appear once the feature beside them is drawn.

### Results (neutral, then explained by the tutor)

A check-up (the rule against the everyday sum for the prediction's numbers; the Fizeau fraction against 1 − 1 ÷ n²; the 1964 measured value against c and against the everyday sum), a steps table, and a table of what has been tested, each with a "What this table tells us" note (§14). The predictions beside the results, tagged on the row. No "right" or "wrong". Words such as "close" are used only where a published reference or the paper's own give-or-take supports them.

### Tutor (Part 4)

Predict, observe, compare, explain (§13): why the everyday sum works at walking speed (the denominator is 1.000000000000001 for a train); how the rule keeps results below c (a worked 0.9 c + 0.9 c = 0.994 c); why the speed of light is the same for everyone (a pointer back to Relativity 5; the rule is the consequence, not a new law); what Fizeau's fraction tells us and why it surprised people in 1851; what the 1964 test adds (a source almost as fast as its own light did not give the light a head start). The tutor must not say that a limit "cannot be broken" without the experiment's evidence, and must not give a verdict on theories beyond special relativity.

## Expected Observations

0.5 c + 0.5 c = 0.8 c; 0.9 c + 0.9 c = 0.994 c; 0.99 c + 0.99 c = 0.99995 c; 0.1 c + 0.1 c = 0.198 c; any v with w = 1.0 c gives 1.0 c. Water: coefficient 0.435 for n = 1.33. 1964: 1.99975 c everyday, c by the rule, (2.9977 ± 0.0004) × 10¹⁰ cm/s measured.

## Expected Learner Understanding

That the rule is one consequence of the constant speed of light; that it agrees with the everyday sum when speeds are small; and that it has been tested, not merely stated.

## New Concepts Introduced

Relative to a frame (extended), the relativistic velocity rule, the drag of light by moving water, a test of the second postulate with a fast source.

## Relationship to Previous Experiments

Relativity 2 and 5 (reference frames; constant light speed), Relativity 9 and 11 (speeds of frames), Spacetime Geometry 5 (the speed a passing observer measures), 6 (decay) and 8 (Doppler).

## Relationship to Later Experiments

Experiment 4 (muons) tests time dilation at similar speeds; Experiment 7 (the microwave dipole) uses speeds relative to the sky.

## Required Physics Tests (each must fail when the module is deliberately broken)

1. The rule: u = 0.8 for (0.5, 0.5); 0.99448 for (0.9, 0.9) (1.8 ÷ 1.81); 0.99995 for (0.99, 0.99) (1.98 ÷ 1.9801); 0.19802 for (0.1, 0.1).
2. u = 1 for any a with b = 1, and for any b with a = 1.
3. u < 1 whenever a < 1 and b < 1.
4. The rule is symmetric: u(a, b) = u(b, a); and with b = 0, u = a.
5. For small a and b, u is within 0.1 percent of a + b (a = b = 0.01).
6. The gap u₀ − u is 0.2 for (0.5, 0.5) and grows with a for a fixed b.
7. The reversed rule recovers the probe's speed: (u − a) ÷ (1 − u a) = b.
8. Fizeau: for n = 1.33 and v much smaller than c, the drag coefficient is 1 − 1 ÷ n² = 0.4347, and the exact rule agrees to within 0.1 percent at v = 10 m/s.
9. The 1964 numbers: the everyday sum is 1.99975 c; the measured c′ ÷ c = 2.9977 ÷ 2.9979 within the quoted give-or-take of 0.0004 ÷ 2.9979.
10. The nearest-answer helper picks the closest button; Prediction 1's answer is 0.8 c; Prediction 2's is "about c".
11. The module does not change when predictions change.

## Sources (searched 2026-10-30)

| Source | What it was used for | Status |
|---|---|---|
| T. Alväger, F. J. M. Farley, J. Kjellman and L. Wallin, "Test of the second postulate of special relativity in the GeV region", *Physics Letters* 12, 260 (1964) (copy at `docente.unife.it/guido.zavattini/allegati/alvaeger-pl1964.pdf`; also `link.aps.org/doi/10.1103/PhysRev.135.B1071` appeared in the search, a different, earlier paper, **not read**) | the 1964 test | **downloaded and text-extracted 2026-10-30 (HTTP 200)**; the PDF is a scan and the extracted text is machine-read and noisy. Read: neutral pions of energy above 6 GeV, source speed 0.99975 c "according to special relativity", the proton synchrotron at 19.2 GeV/c, gamma rays timed over S = 31.450 ± 0.0015 m, c′ = (2.9977 ± 0.0004) × 10¹⁰ cm/s, k = (−3 ± 13) × 10⁻⁵. **The figures must be confirmed against the page images before the wording is approved.** A fetch by the page-reading tool failed ("Duplicate Content-Length") |
| "Fizeau experiment", Wikipedia (`en.wikipedia.org/wiki/Fizeau_experiment`) | the 1851 setup, the drag coefficient, Michelson and Morley's 1886 confirmation, von Laue's 1907 derivation | **first ~39,000 of ~65,000 characters read 2026-10-30 (HTTP 200)**; not an official page and not the original papers; no water speed, tube length, refractive index or numerical results from the 1886 paper were on the part read |
| Fizeau, *Comptes Rendus* 33, 349 (1851); Michelson and Morley, *Am. J. Sci.* 31, 377 (1886); Zeeman, *Proc. Roy. Acad. Amsterdam* 17 and 18 (1914, 1915); von Laue, *Annalen der Physik* 328, 989 (1907) | the original papers | **citations only, from the unread tail of the Wikipedia article as summarised by a tool; not fetched** |
| Mattingly, "Modern Tests of Lorentz Invariance", *Living Reviews in Relativity* 8, 5 (2005) (`arxiv.org/abs/gr-qc/0502097`) | a review of tests of the same principles | **appeared in a search; not fetched, not read** |
| A plain official page for **velocity addition in special relativity** | the "Want to know more?" list (§29 rule 3(b)) | **no plain official page found in five searches on 2026-10-30** (they returned Wikipedia, university course pages and forum threads). Candidates: Fermilab's "Proving special relativity: episode 2" (`fnal.gov/pub/today/archive/archive_2014/today14-04-04_NutshellReadMore.html`) returned **HTTP 403**, so it cannot be linked; a CERN Accelerator School relativity lecture PDF was found, not read, and is a lecture, not a plain page. To be recorded under §29 rule 3(c) if none is found after a further search |
| Refractive index of water, 1.33 | Fizeau's coefficient | **not yet sourced**; to be found at an official page (for example NIST) before use |
| NASA Science, "Gamma Rays" (`science.nasa.gov/ems/12_gammarays/`) | the introduction's plain definition of a gamma ray | **fetched and read in full on 2026-10-30 (HTTP 200)**; page says last updated 4 August 2023; "Gamma rays have the smallest wavelengths and the most energy of any wave in the electromagnetic spectrum"; it does not say outright that gamma rays are photons or a form of light; linked from the start |
| NASA Science, "10 Things Einstein Got Right" (`science.nasa.gov/solar-system/10-things-einstein-got-right/`) | a plain official page on the speed of light for the after-the-run list | **first ~39,000 of ~52,000 characters read 2026-10-30 (HTTP 200)**; dated 29 May 2019; says all light obeys one speed (186,000 miles, 300,000 km per second) and that photons of very different energy travel at the same speed (the 2009 Fermi result); it does not say the speed is the same for every observer and does not cover adding speeds; **held back until after the run** (it hints at Prediction 2's answer); to be added in Step 8 |
| CERN pages on the Proton Synchrotron and on pions | background for the 1964 test | **not linked**: `home.cern/news/news/accelerators/celebrating-60-years-proton-synchrotron` and `home.cern/news/announcement/accelerators/60-years-proton-synchrotron` redirected to a "page not available" page (301) and `timeline.web.cern.ch/proton-synchrotron-starts` redirected to a login page (302), all on 2026-10-30; no plain official page on neutral pions was found. Recorded under §29 rule 3(c) |
| NIST water refractive-index reprints (`srd.nist.gov/jpcrdreprint/1.555743.pdf`) | the value 1.33 | the PDF downloaded (HTTP 200) but its text could not be extracted (embedded fonts and images); **not read**, so 1.33 stays unsourced (Open item b) |
| Michelson and Morley, "Influence of Motion of the Medium on the Velocity of Light", *American Journal of Science* 31, 377 (1886) (Wikisource transcription: `en.wikisource.org/wiki/Influence_of_Motion_of_the_Medium_on_the_Velocity_of_Light`) | the repeat of Fizeau's experiment; the refractive index and the measured drag | **fetched and read 2026-10-30 (HTTP 200)**, as a typed copy of the paper (the figures and typeset equations were not seen). It uses n² = 1.78 (n ≈ 1.334) and gives Fresnel's value (n² − 1) ÷ n² as 0.437; their measured coefficient is 0.434 "with a possible error of ±.02"; tubes of 3.022 m and 6.151 m, water speeds on the axis of 8.72, 7.65 and 5.67 m/s; "the result announced by Fizeau is essentially correct". **The page uses these numbers from Step 8b (2026-10-30; the owner left the choice to Claude, and approved the changed wording on 2026-10-30):** n = √1.78 = 1.334, the rule's fraction 0.438 (the paper prints 0.437), and their measured 0.434 ± 0.02, drawn as a green dot and line in Picture 2, a second water row in Table 1, the Table 3 row, the tutor's item 4 and the summary |
| Alväger and others (1964), publisher's record `doi.org/10.1016/0031-9163(64)91095-9` | the 1964 paper's official record | the DOI resolves (HTTP 200, to Elsevier's linking page, 2026-10-30); `sciencedirect.com` itself returned 403; the page content was not read, only the unife scan was |
| Fizeau (1851) and von Laue (1907) originals | the test's and the derivation's papers | **not linked**: no readable copy found (a German Wikisource translation of Fizeau exists, `de.wikisource.org/wiki/Ueber_die_Hypothesen_vom_Lichtäther`, not fetched); von Laue's Wiley page (`doi.org/10.1002/andp.19073281008`) returned 403 |

## Facts that may change (§29)

| Fact | Why it may change |
|---|---|
| Both tests are old and settled | none expected; a newer, tighter test of the speed of light from moving sources could be added to the table |
| No official explainer page for velocity addition | a page may appear or a blocked page may become reachable |

## Open items (to settle before wording is approved)

a. Confirm the 1964 figures against the page images (the extracted text is machine-read).
b. **Settled for the page 2026-10-30 (Step 8b):** the page now uses Michelson and Morley's 1886 numbers (read as a typed copy, whose figures and typeset equations were not seen): n² = 1.78, a measured 0.434 with a "possible error of ±.02" (their words, not a statistical error bar), in place of the unsourced n = 1.33. The paper prints Fresnel's value as 0.437; worked from 1.78 it is 0.438, and the page says so. Fizeau's own number was not read, so the page says only that he found a fraction less than all of it. The earlier rule was that the page may state only the coefficient 1 − 1 ÷ n² as the relativistic and Fresnel result, and Fizeau's "a fraction of the water's speed" in words, until the original or an official page is read.
c. The paper's k = (−3 ± 13) × 10⁻⁵ differs from a value worked out from its rounded speeds ((2.9977 − 2.9979) ÷ 2.9979 ÷ 0.99975 = −6.7 × 10⁻⁵); the paper's own figure is quoted, and the discrepancy is attributed only to rounding of the quoted speeds, which is an unconfirmed guess.
d. The 1964 paper itself notes that the gamma rays passed through material and that an "extinction theorem" argument could undermine such tests; the paper concludes this is negligible for gamma rays above 6 GeV over its distances (about 5 km in air quoted as the limit). The page need not teach this, but must not claim the test is beyond all doubt; it is an old test.
e. The rule's one-line derivation (from the constancy of light's speed) is not given at a source; the page states the result and points back to Relativity 5, as Spacetime Geometry 5 did.
f. No plain official page for velocity addition (see Sources; §29 rule 3(c)).

## Decisions for the owner (each with a default)

1. **Title.** "Can speeds simply be added?" (neutral; the proposal's "why 0.5c + 0.5c is not c" gives away Prediction 1). **Chosen by the owner on 2026-10-30** from six candidates. The file name `03-adding-speeds.md` is kept.
2. **Status label.** Settled (the rule, tested in water and with a source at 0.99975 c). Default: as stated, with "old tests, not a new result" said plainly.
3. **The two tests:** Fizeau's water and the 1964 CERN flash (both read). Default: both. Alternative: only the 1964 test (cleaner numbers, and its figures are the only ones read in a primary source).
4. **Scope:** one dimension only; no derivation; no rapidity. Default: yes.
5. **Two predictions** (0.5 c + 0.5 c, five buttons; the 0.99975 c flash, four buttons). Default: yes.
6. **Controls:** v (four buttons) and w (five, including 1.0 c). Default: yes.
7. **Fizeau figures:** state only 1 − 1 ÷ n² and Fizeau's result "a fraction of the water's speed", with no measured number, until a source is read. Default: yes.
8. **The 1964 figures** are shown with the paper's own give-or-take, as "measured, to about 0.013 percent". Default: yes, once the page images have been checked.
9. **Introduction length and links:** long and detailed, to §29; rule 3(c) recorded for velocity addition if no official page is found. Default: yes.
10. **Tutor:** the standard four-step sequence; it does not claim more than the tests show. Default: yes.
11. **Neutral pion and gamma ray** are defined in plain words where they appear, with no further particle physics. Default: yes.
12. **Pictures label every shape on the canvas and say plainly which are measured, calculated and imagined** (§14, "Predictions and the Real Results" point 6). Default: yes.

## Implementation Notes (2026-10-30)

**Built in nine steps, each its own commit:** the specification (`66c8400`); Step 1, the physics model and tests (`56d3f12`); Step 2, the introduction and links (`5a22ba3`); Step 3, the two predictions and the Run button (`e8aac2c`); Step 4, the five-stage run with Pictures 1 to 3 (`66a9905`); Step 5, "Now try it yourself" with Drawing A (`8c5d3fd`); Step 6, the results (`d097106`); Step 7, the tutor as Part 4 (`20050bb`); Step 8, the papers list (`b6f4467`); Step 9, the chapter summary and "What's next" (`4173d0f`). The files are `src/physics/addingSpeeds.ts` (with 39 tests in `addingSpeeds.test.ts`), `AddingSpeedsExperiment.tsx`, `AddingSpeedsPictures.tsx`, `AddingSpeedsResults.tsx`, `AddingSpeedsTutor.tsx` and `App.tsx`. Built to `CLAUDE.md` §14's "Predictions and the Real Results".

**Complete-flow test (Chrome, 2026-10-30; the page's 2.6-second stage timer was shortened to 130 ms, which changes only how fast the stages play):** all 20 prediction pairs (5 buttons for Prediction 1 by 4 for Prediction 2): the guess drawn on Picture 1, panel B, and Picture 3, panel A, with the right value and, for "Less than c", the marker note; the guess tags in Table 1; the real pictures (their drawing code with the white marks removed) and tables identical across all 20; no verdict word in the results or in the tutor's first three steps; the tutor's marks, which match only "0.8 c" and "About c"; the explanation's seven items; the chapter summary hidden before the run, after the run and until the tutor's last reply. All 16 control settings (4 ship speeds by 4 probe speeds) against a separate calculation written in the test: the bar labels, top, bottom, result, percentage of c, gap, the "beyond c" or "still below c" line, the caption's Step 4 and the light wording for 1.0 c; the real Picture 1 was unchanged by the controls. Saved progress (one completed chapter, one explained) was also checked. The first complete-flow run reported failures that were faults in the test (the progress state was not cleared by reloading, a regular expression stopped at the "." in "1.0 c", and the tutor's introduction contains the word "matched"); each was confirmed by inspection and the test was corrected. The test cleared the saved progress for `127.0.0.1:5174` only.

**Final review (2026-10-30):** twenty-one deliberate breaks of the module; twenty were caught at once, and one (widening `compare`'s "the same" tolerance tenfold) was not, so a test was added and the break is now caught. `tsc --noEmit -p tsconfig.app.json` is clean, all 1,895 tests pass and `npm run build` succeeds (with the build's existing chunk-size warning). The five links on the page (NASA's gamma-ray page, the publisher's DOI for the 1964 paper, the scan of it, the Wikisource copy of the 1886 paper and NASA's "10 Things Einstein Got Right") returned HTTP 200 on 2026-10-30. Not checked: narrow widths, other browsers, keyboard use, a real learner.

**Differences from this specification (all eleven approved by the owner on 2026-10-30):**
1. Prediction 2's text is a four-step setup of the 1964 test plus a train sentence (the owner asked for more explanation); the specification gave one sentence. The 31.45 m distance and the 6 degree angle of the paper are not on the page.
2. The probe control has four buttons (0.1 c, 0.5 c, 0.9 c and "1.0 c (light)"), not the five that Decision 6 says; the specification's list of buttons has four.
3. Picture 2 draws one tube of water flowing along the light, and a bar for the fraction of the water's speed added (the everyday sum against the rule), with the 1886 measurement as a green dot and line (and, in a green box, Fizeau's 1851 finding in words only); the specification said "two tubes of water flowing in opposite directions" with arrows. Picture 2's worked moment shows a short piece of algebra (1 − 1 ÷ n²) at the owner's request for detail, which goes slightly beyond Decision 4's "no derivation".
4. The stage "what the rule does at c" is Picture 3, panel B (a flash from four ships); the specification did not place it.
5. "Share" was replaced by "fraction" on the owner's request, with definitions of "a fraction of c" and "a fraction of v"; each picture's worked moment is in numbered steps and Picture 1 gained "Where the rule comes from" and "A check you can do yourself" bullets, also on the owner's request. The rule is said to come from special relativity and is not derived; its statement is checked only against a short account in a Wikipedia article, not a textbook.
6. Table 1 has six rows and Table 3 has four (Fizeau's water, the 1964 flash, "other tests of the rule: not checked here", "speeds not along one line: not covered here"); Table 2 sets the steps for both predictions side by side. There is no table for the learner's settings (optional in `CLAUDE.md` §14).
7. **Changed by Step 8b (2026-10-30):** the page first used n = 1.33 with no source; it now uses Michelson and Morley's 1886 figures (n² = 1.78, so n = 1.334, the rule's 0.438, and their measured 0.434 ± 0.02, which agrees with the rule within their possible error). Picture 2 draws the measurement as a green dot with a line; Table 1 has a second water row; the Table 3 row, the tutor's item 4 and the summary quote the numbers. The owner left the choice to Claude on 2026-10-30 and approved the changed wording the same day.
8. The papers list has three links (the 1964 paper's DOI and its scan, the 1886 paper's Wikisource copy and NASA's "10 Things Einstein Got Right"); Fizeau's 1851 paper and von Laue's 1907 paper are listed as not linked.
9. The tutor's last question is about 0.99 c and 0.99 c (the specification did not name one); its explanation has seven items, and it says plainly that the tests do not cover other ways of trying to go faster than light.
10. Experiment 2's "What's next" was reworded (in `App.tsx`) because it gave away Prediction 1's answer; this experiment's own "What's next" is a planned direction only (Experiment 4 has no specification).
11. The "Want to know more?" list before the run has one link (NASA's gamma-ray page); no plain official page was found for adding speeds, neutral pions or accelerators (§29 rule 3(c)); the other three are listed after the run.

## Added detail: Fizeau's own numbers, a words box, links, a picture, tutor points and a field guide (audit, Gravity 7 pass, 2026-12-04)

Built in three stages to `docs/audit/evidence-and-imagination/03-draft-wording.md` after the owner's "all defaults" to the questions of `03-gap-report.md`, "approved" on Stage 1, "go ahead" after Stage 2 and "approved" on the finished page. **Not changed:** the approved physics (every existing function), the two predictions' meaning and answers, the five stages, Pictures 1 and 3's drawings, Drawing A, the three tables' numbers, and tutor points 1 to 3 and 6. **Changed wording that the owner approved:** Prediction 2's step 2, Picture 2's green box and caption, Picture 3's source line, Table 1's water note and the "How sure" notes of Tables 1 and 3, the "Where this stands" bullet, the papers list, and the source notes of tutor points 4, 5 and 7.

**What changed**
- **Stage 1.** (a) **Prediction 2, step 2** now reads "From their energy, their speed works out to be 0.99975 c…" in place of "The lab measures their speed as 0.99975 c", because the 1964 paper writes "β = 0.99975 (according to special relativity)": the pions' speed is worked out from their energy (above 6 GeV), not timed separately. (b) **Start over** visible from the first screen, greyed out until a guess or a run exists and while a run plays; the **locked-prediction note** after Run. (c) **NASA's one-year Fermi all-sky gamma-ray map** (credit "NASA/DOE/Fermi LAT Collaboration", NASA's media guidelines, resized to 1600 px) in the introduction after the words list, with a caption and a "Where the real picture comes from" line (measured). Code: `AddingSpeedsImages.tsx`, `public/images/evidence-adding-speeds/fermi-all-sky.jpg`. (d) Two stale comments corrected.
- **Stage 2.** (a) **A collapsed "Words and formulas" box** (`AddingSpeedsWordsBox.tsx`) above Part 1: 14 words and three basic formulas from the start; **refractive index, drag, fringe, give-or-take, second postulate and the page's own formulas (the rule worked for 0.5 c and 0.5 c, a flash of light, light in water, Fizeau's printed shifts 0.46, 0.92 and 0.40 giving 0.50 and 0.435, and the 1964 timing 31.450 m ÷ (104.9 + 0.005) billionths of a second = 2.9977 × 10¹⁰ cm/s) appear only after Run has finished** (§12); a "Some new words" line naming only the from-the-start terms. (b) **Four plain links before Part 1** (NIST SI Units – Length; CERN, How an accelerator works; CERN, The Proton Synchrotron; US Department of Energy on neutral pions). (c) **After the run:** Fizeau's 1851 paper (the Académie des sciences' scan, in French), the Fermi paper's arXiv abstract and NASA's article, NASA's "Three Ways to Travel at (Nearly) the Speed of Light", the Department of Energy's "DOE Explains…Relativity" and the BIPM metre page; von Laue 1907 and the Mattingly review stay not linked. (d) **§29 rule 3(c) note** extended and dated (searched again 4 December 2026). (e) **The "what was read" statements** in Part 3 corrected (they said "machine-read" and "Fizeau's own number was not read").
- **Stage 3.** (a) **Picture 2's green box** now gives Fizeau's own numbers (water at 7.069 m/s in glass tubes 1.487 m long; stripes moved 0.46 of a stripe's width; complete carrying would give 0.92; Fresnel's rule 0.40; "observed 0.50, Fresnel 0.435" marked as our own division); its caption, source line and Table 1's note say so. (b) **Picture 3's source line** says the 1964 figures were read as page images. (c) **Tutor points 4, 5 and 7** say what was read; **points 8** (why the authors ran the test: earlier limits k < 0.1 on Earth and k < 10⁻⁶ from double stars "open to different theoretical doubts"; their result k = −3 ± 13 in a hundred thousand), **9** (31.45 m, the 4.5 m check, the authors' own re-radiation worry: 60 m of air against 5 km, 1.2 percent) **and 10** (NASA's account of the Fermi photon race) appended. (d) **A field guide** after the tutor's explanation (`AddingSpeedsFieldGuide.tsx`): nine sections (the rule with **two sliders from `trialPicture`**, results printed to five decimals so that 0.99 c and 0.99 c shows 0.99995 c and not 1.000 c; Fizeau in his own numbers, with the air test; the 1964 test as its authors set it up; the metre built from c, 1 m = 3.3356 billionths of a second of light; the Fermi photon race with **NASA's illustration** (credit "NASA/Sonoma State University/Aurore Simonnet", `nasa-photon-race.jpg`); particles today (NASA's 99.99999896 percent and our head-on arithmetic: a shortfall from c of 5.4 × 10⁻¹⁷); what the tests do and do not show and a headline checklist, both labelled as ours; the muon experiment as next), 13 links and a source note.
- **Physics module (`addingSpeeds.ts`, 13 new tests, 53 in the file):** `paperTiming` (the paper's S, f, Δ reproduce its (2.9977 ± 0.0004) × 10¹⁰ cm/s, and Δ = 0 gives 2.9979), `fizeau1851` and `fizeauAir1851` (the printed shifts, tubes, water speed, observations and air test), `paperExtras` (the earlier limits, k, the 60 m and 5 km, the 4.5 m check), `lightTimeNs`, `acceleratorHeadOn` (the shortfall in the exact form (1 − b)² ÷ (1 + b²), because subtracting two numbers this close to 1 loses it in rounding), `fermiGrb090510` and `SPEED_SLIDERS`. **No existing function changed.** Fourteen deliberate breaks (each new constant and formula) were caught; a floating-point fault found by a render test (`13e-5 × 1e5` printing as 12.999999999999998) was fixed by rounding in the module and an exact test.
- **Render tests:** 32 in two new files (`AddingSpeedsExperiment.test.tsx`, 18; `AddingSpeedsFieldGuide.test.tsx`, 14), covering the pictures and credits, Start over at rest, the box collapsed with its run-only content absent before Run, the links before and after the run, the rule 3(c) note, Picture 2's and 3's new wording, Table 1's note, the nine sections, the sliders, the figures, the absence of any white mark, and the tutor's points and their absence while it asks questions (the tutor takes an optional `initialStep` prop used only by tests). Sixteen deliberate breaks of the page were caught (one needed its assertion strengthened first). The full suite is 5,412 tests, the type check is clean and the build succeeds.

**What reading the sources showed** (the 1964 scan: all three pages rendered and read as images; Fizeau's scan: pages 1, 5, 6 and 7 of 8, in French, my reading)
| Open item above | Result |
|---|---|
| (a) the 1964 figures against the page images | **Closed.** S = 31.450 ± 0.0015 m; c′ = (2.9977 ± 0.0004) × 10¹⁰ cm/s; c = 2.9979 × 10¹⁰; k = (−3 ± 13) × 10⁻⁵; π⁰ energy above 6 GeV; γ-ray energy ≥ 6 GeV; PS at 19.2 GeV/c; Δ = 0.005 ± 0.013 ns; f = 9.53220 ± 0.00005 MHz. The paper's c′ is reproduced by S ÷ (1/f + Δ). |
| (b) the water figures | Unchanged (Michelson and Morley, typed copy). **Fizeau's own 1851 numbers are now also read** (page images) and used for the green box. |
| (c) k against the rounded speeds | **Not an error.** The value worked from the rounded speeds (−6.7 × 10⁻⁵) lies inside the paper's own ± 13 × 10⁻⁵; the page still quotes the paper's figure. The "rounding" reading is still our own. |
| (d) the extinction-theorem remark | **Closed.** The gamma rays cross some beryllium, a thin mylar window and about 60 m of air; the authors say the effect matters beyond d_max ≈ 5 km of air and conclude re-radiation "is a negligible effect in this experiment". |
| (new) the pions' speed | The paper gives β = 0.99975 "(according to special relativity)": worked out from the pions' energy, not timed separately. The page now says so (Prediction 2 step 2, Table 1's and Table 3's notes, Picture 3's source line). |
| (e), (f) | Unchanged (the rule's derivation is not given at a source; no plain official page for velocity addition, searched again 2026-12-04). |

**Source status (helper agents read the pages named; their fetch tools return summaries, so quotes are close paraphrase)**
| Idea | Source | Status |
|---|---|---|
| The metre defined from c = 299,792,458 m/s | NIST, "SI Units – Length" (updated 19 Sept 2025); BIPM, "SI base unit: metre" | Read by a helper; "Since 1983" is from a search summary |
| Accelerators; the Proton Synchrotron | CERN, "How an accelerator works"; "The Proton Synchrotron" (first run 24 Nov 1959, 628 m ring, 277 magnets) | Read by a helper |
| A neutral pion emits two photons | US Department of Energy (25 May 2021) | Read by a helper; about the lifetime, not about pions in flight |
| The Fermi photon race (7.3 billion light-years; energies a million times apart; 0.9 s; about 7 billion years) | NASA, "Fermi Telescope Caps First Year With Glimpse of Space-Time" (28 Oct 2009, updated 7 Mar 2023) | Read by a helper; **the paper (Nature 462, 331) itself: abstract page only** |
| Accelerators reach "99.99999896% the speed of light" | NASA, "Three Ways to Travel at (Nearly) the Speed of Light" (29 May 2019) | Read by a helper; **one figure for the LHC and Fermilab together** |
| The speed of light is the same for any observer | US Department of Energy, "DOE Explains…Relativity" (updated 6 Nov 2026) | Read by a helper |
| Fizeau's tubes, water speed, shifts and air test | Fizeau, *Comptes Rendus* 33, 349 (1851), Académie des sciences' scan | **Read as page images, 4 of 8 pages** (my reading of the French) |
| The 1964 test | Alväger and others, *Physics Letters* 12, 260 (1964), the university scan | **Read as page images, all 3 pages** |
| Plain official pages for velocity addition, Fizeau, refractive index as text, a pion decaying in flight | Searched again 2026-12-04 (NASA, ESA, NIST, CERN, DOE) | **None found** (§29 rule 3(c) stays) |
| The CERN photograph of the PS beam (record 40390) | CERN Document Server | **Not used**: the file could not be downloaded (a bot check), I did not see the picture, and its licence is "free for non-commercial use" |

**Closed:** Open (a) and (d); the 1964 figures "machine-read" caveat; "Fizeau's own number was not read"; the fact that the page's source lines and tutor notes still described the old state. **Still open:** the rule's derivation at a textbook; von Laue 1907 and the Mattingly review not read; the body of the Fermi paper; Fizeau's pages 2 to 4 and 8; the NIST, BIPM, NASA, CERN and DOE pages read by helpers and not by the author (the "Since 1983" detail and the statement that colliders send two beams in opposite directions are not from a page read); no plain official page for velocity addition, Fizeau, refractive index as text or a moving pion's decay; **the two NASA pictures' licence was read from NASA's media guidelines by a helper, and the NASA pages state no per-item licence**; narrow widths, other browsers, keyboard and a real learner not checked.

## Re-audit (2026-12-13)

Built to `docs/audit/evidence-and-imagination/03-reaudit-draft-wording.md` ("all defaults" from the owner at the gap report, the source re-check and the draft, then "commit and update docs"; commits `36c3fd9` and `cace307`), with the sources in `03-reaudit-source-recheck.md`. No physics function, picture drawing, table number or prediction changed. **The source statements above (Sources and the 2026-12-04 added-detail tables) are superseded where this section says so.**

**Added.** An opening hook, "A sum you have used all your life" (a ball thrown from a moving car; has the plain sum been tried where speeds are enormous), placed before "The question" and giving neither prediction's answer.

**Corrections to what was built.**
- **The rule is now checked against a textbook.** OpenStax University Physics Volume 3, section 5.6 (read as a summary, 13 December 2026), prints u = (v + u′) ÷ (1 + v u′/c²), says speeds below c never add to more than c, and says light leaves a moving source at c; its worked example is the light case, so 0.5 c with 0.5 c is the page's own working of the printed rule. This closes Open item (e)'s "Wikipedia only" caveat for the rule.
- **Von Laue (1907)** is read in English translation on Wikisource (as a summary): Fresnel's fraction follows from the velocity-addition rule. The German original was not read. Mattingly's review: abstract only; the text could not be extracted.
- **Fizeau's paper is now read on pages 2 to 8 as page images** (page 1 on 4 December), with the translation ours; every constant matched. His air test is **an earlier test reported in this paper** (p. 354), and the field guide now says so.
- **The 1964 paper** was re-read as page images: every constant matched. Its "different theoretical doubts" belong, in the paper's words, to the earlier terrestrial tests ("either of low accuracy or subject to different theoretical doubts"), and tutor point 8 now says so.
- **Michelson and Morley (1886):** n² = 1.78, 0.434 ± 0.02 and Fresnel's 0.437 (0.4382 worked) checked in a scan of the journal; their figures and equations were seen. Their own air test (about 1/100 of a fringe against .0036 calculated) is not on the page.
- **The Fermi paper (arXiv:0908.1832) was partly read** (text decompressed from the PDF, tables garbled): z = 0.903 ± 0.003, a 31 GeV photon at 0.829 s, "|Δt/ΔE| < 30 ms/GeV (99% confidence)" and a bound |Δt| < 859 ms. The "7.3 billion light-years", "about 7 billion years" and "a million times the energy" are NASA's, not the paper's, and NASA's "nine-tenths of a second" is a rounding of an upper bound. Tutor point 10 and guide section 5 now say so; the module's `fermiGrb090510` is unchanged.
- **"Since 1983" is dropped** from the Words box: neither NIST nor BIPM gives the year on the pages linked (the definition itself is confirmed on both). **The two DOE descriptions** say only what was read (the pion page shows "two photons"; "neutral" was not seen; the relativity page says "same for any observer", and "cannot be passed" was not found). **"Two beams in opposite directions"** is credited to CERN's LHC page, not to the accelerator page, which does not say it. **The Proton Synchrotron's** 19.2 GeV/c is the 1964 paper's figure; CERN's page gives up to 26 GeV.
- **Dates:** "as of December 2026" in the status line, the links paragraph and Part 3's status box; the rule 3(c) note is dated 13 December 2026 and names two candidates found and not read (John Norton's University of Pittsburgh course page on adding speeds; an APS News page on Fizeau, HTTP 403). The group blurb in `App.tsx` still says October 2026 until the end of Step 7.

**Links added after the run:** OpenStax section 5.6; the von Laue translation; LHAASO, "Stringent Tests of Lorentz Invariance Violation from LHAASO Observations of GRB 221009A" (arXiv:2402.06009, *Phys. Rev. Lett.* 133, 071501; abstract read only; its limits improve earlier bounds by factors of 5 to 7). OpenStax is also in field guide section 1 and LHAASO in section 5, with one sentence. No new plain official page was found for velocity addition, Fizeau, refractive index as text or a pion decaying in flight (§29 rule 3(c) stays). The Simonnet illustration's credit is kept as NASA prints it; NASA's media guidelines (read directly, updated 27 October 2026) say NASA imagery is generally not copyrighted and must be credited, and do not address a credit shared with Sonoma State University and an artist.

**Tests.** No physics change (53 tests). 10 new render tests (the hook and its order, "as of December 2026" everywhere, no "Since 1983", the pion link, OpenStax and the DOE and NASA descriptions, the three links after the run only, the air test, the 0.859 s limit, the LHAASO sentence, the two-beams credit, the "theoretical doubts" attribution); eight deliberate breaks caught (one needed its assertion narrowed to tutor point 10). The full suite (6,606), the type check and the build pass; the page was walked in Chrome at a wide window (introduction, a run, Parts 2 to 4, the results list, the tutor to its explanation, the guide's source note and section 5; no console errors).

**Not done or still open:** the Mattingly text, the German von Laue, the Fermi paper's tables and the LHAASO full text not read; most NASA, CERN, NIST, BIPM and DOE rows rest on a helper's summary, not on a page read by the author; the 1983 date has no source; no plain official page for the four ideas above; narrow widths, dark mode, other browsers, keyboard use and a real learner not checked; the other field-guide sections were not viewed by eye. The hook and "The question" both open with a moving-vehicle sum; the owner may wish to trim one.

## Audit Update: opening hook style (2026-12-20)

Approved by the owner on 2026-12-20 ("approved. update specs and commit"); code in `4cf795b`. This chapter already opened with a hook (the opening paragraph or block approved earlier); its wording is unchanged. It is now shown in the boxed callout that the other groups use (amber left border, light amber background, `src/components/EvidenceHookBox.tsx`), with a new title, "Does plain addition always work?", and a new source line: "Where these facts come from: Fizeau's 1851 water experiment and the CERN test of 1964, described on the page; the ball and the car are our own everyday example (the 0.99975 c figure is deliberately not in the box, because the learner predicts it). As of December 2026." Title and source line are new wording, approved with the rest. A research pass found no further official facts that were safe (several pages could not be fetched, and the safe ones were already on the page), so no new facts were added. Not checked: narrow widths, dark mode, other browsers.
