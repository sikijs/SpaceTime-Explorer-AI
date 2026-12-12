# Re-audit draft wording: Cosmic Horizons 23 (specification), Experiment 22 for the learner. DRAFT, for the owner's approval (CLAUDE.md §28.1). Nothing below is built yet except section 0.
Date: 2026-12-12 | Sources: `23-reaudit-source-recheck.md`. Figures were read in the sources by research agents on 2026-12-12 (the discovery paper, Rusakov, Pacucci and Whalen as full text; the Euclid paper's abstract only); I have not re-read them myself. Your answer of 2026-12-12 ("all defaults") is read as: move the ESA Euclid link after the results, add NASA's Chandra little-red-dots page before the run, use the ESA/Webb mosaic for the hook, keep `black holes.avif` held, run the physics check, then draft. **Where I made a choice beyond those defaults it is marked "Choice".**

## 0. Already done (awaiting your review, not wording you must approve line by line)
- **Start over** is always visible, greyed out until there is a guess or a run and while a run plays; after Run the page says "Your prediction is locked while you try other settings. To change it, press Start over." A new test file `BlackHoleGrowthExperiment.test.tsx` checks the first screen. Type check and 62 tests pass. **Not yet viewed in a browser. Uncommitted.**
- **Physics check done, no change needed.** The module gives 0.4505 billion years for the Eddington time, an e-folding time of 50.05 million years at 10 percent and 27.3 million at 5.7 percent, and 0.807 billion years for 100 to 10^9 Suns at 10 percent, against the review's 0.81 (Inayoshi, Visbal & Haiman, Eq. 1). One comment in the module (`EDDINGTON_TIME_REFERENCE_YEARS`, "as a search summary gave it") and the spec's "to be checked" notes can now cite that review (a wording-of-comments change only, to be made with your approval).

## 1. Opening hook (replaces the bold "Where this stands (as of October 2026)" paragraph at the top; the status moves into section 3)
It gives away neither Prediction 1 (how long the growth takes) nor Prediction 2 (how small a seed could do it).

> **A tiny red dot in a telescope image may be a black hole that was already as heavy as 38 million Suns when the universe was only about half a billion years old.** That is young: if the universe's whole history were a 90-year life, this black hole is seen at about 3½ years old. The James Webb Space Telescope has found hundreds of these odd red dots, and nobody is sure yet what they all are. This experiment asks how fast a black hole can possibly grow, and whether there was time.

(Facts: 38 million and "about half a billion" from the discovery paper, whose cosmology gives about 515 million years, the page's module 522; the "90-year life" comparison is my arithmetic: 0.52 ÷ 13.8 × 90 = 3.4 years, so "about 3½". "Hundreds" is not sourced by anything I read: the pages I read say "many" and "large numbers" (ESA/Webb, "emerge in large numbers around 600 million years after the big bang"). **Choice: use "many" instead of "hundreds"** unless you want a source fetched. No answer to either prediction.)

## 2. Picture 0, in the introduction under the hook: ESA/Webb's six little red dots
I opened and looked at the file. It is a 3×2 mosaic of six black squares, each with one glowing dot at the centre, yellow-white in the middle and red at the edge. White labels in the top-left corner of each: CEERS 14448 (z=4.75), NGDEEP 4321 (z=8.92), PRIMER-COS 10539 (z=7.48), CEERS 20320 (z=5.27), JADES 9186 (z=4.99), PRIMER-UDS 17818 (z=6.40). **CAPERS-LRD-z9 is not one of the six** (its redshift, 9.288, is higher than any of them), and the caption must say so.

Credit line, shown under the picture: **NASA, ESA, CSA, STScI, D. Kocevski (Colby College)**, via ESA/Webb (CC BY 4.0; the credit must stay visible and unaltered; the file is used whole, not cropped).

Alt text: "Six square telescope pictures in a grid of three by two. Each is black with a single round glowing dot in the middle, white-yellow at its heart and red around it. In each corner is a white label with a name and a number."

Caption draft:
> **Six "little red dots", photographed by the James Webb Space Telescope.** These are real pictures, not drawings, but the colours are not what your eye would see: Webb sees infrared light, which human eyes cannot, and the colours are chosen so that the longest wavelengths show as red.
> **How to read it.**
> • **Each square** is one little red dot, cut out of a larger picture of the sky. **The name** (for example CEERS 14448) is the survey that found it and its number in that survey's list. **"z"** is the redshift (Cosmic Horizons Experiment 5): the bigger the number, the farther away and the further back in time we see it. z = 8.92 means we see that dot as it was when the universe was a little older than at z = 9.288 (about 520 million years): the number of years will be read from the module when this is built.
> • **The yellow-white centre and red glow.** A very small, very bright centre in a red halo.
> **What to look for.**
> • **Look at** how small and round each dot is. **What it means:** the object is far smaller on the sky than a normal galaxy would be at that distance. **Why it matters:** that is why astronomers first called them "dots", and why it is hard to say what they are.
> • **Look at** the red colour. **What it means:** the light has been stretched by the expansion of the universe on its way here, and, for many of them, may also be reddened by thick gas around them. **Why it matters:** the page returns to the idea of a black hole inside a cocoon of gas.
> • **Look at** the six different "z" numbers. **What it means:** the dots are found at many distances, from z = 4.75 to z = 8.92. **Why it matters:** the one this page is about, CAPERS-LRD-z9 (z = 9.288), is seen even earlier than any of these six.
> **Where the picture comes from.** *Measured:* by the James Webb Space Telescope (NASA, ESA and CSA), selected and prepared by D. Kocevski (Colby College) and the Space Telescope Science Institute. *Calculated here:* nothing. *Imagined:* nothing, but the colours are assigned, as above.

(Facts to check before build: the age at z = 8.92 must come from the module (`ageAfterBigBangYears`), not from this note; an earlier figure of 560 million years in my notes was wrong and is removed. "Cut out of a larger picture" is not in the source I read and may be wrong: **Choice: delete that clause unless the owner wants it sourced.** ESA's own caption says the dots "emerge in large numbers around 600 million years after the big bang" and that many "are accreting black holes".)

## 3. Where the question stands (replaces both "Where this stands (as of October 2026)" blocks: the top paragraph and the Results box)
> **Where this stands (as of December 2026).**
> • **Settled:** the speed limit on how fast a black hole can take in gas (the Eddington limit), and that a black hole feeding at that limit multiplies its mass by the same factor in every equal span of time.
> • **Strong evidence:** that the James Webb Space Telescope sees growing black holes very early in the history of the universe, such as the one in CAPERS-LRD-z9 (z = 9.288, about half a billion years after the Big Bang).
> • **An estimate, with a wide give-or-take:** that black hole's mass is about 38 million Suns. The discovery paper gives a deliberately wide range, 4.5 to 316 million Suns, and says the method itself may be off by a factor of 3 to 5. It did not measure how fast the black hole is feeding.
> • **Open:** whether any of these black holes grew faster than the limit or started out heavy, and what the little red dots really are. Since October 2026, more teams have published models: one says some little red dots are galaxies where black holes form heavy (Whalen and others, October 2026), another that they are "black hole stars", a black hole inside dense gas (NASA and ESA, June 2026). Experts disagree.
> • **A different object:** ESA's 24 November 2026 release is about Dún Aonghasa, a quasar seen 630 million years after the Big Bang with a black hole of about 360 million Suns, uncertain by a factor of about 2.7. It is not CAPERS-LRD-z9. ESA says it feeds at a relatively slow rate.
> • **Sources:** the numbers for CAPERS-LRD-z9 come from its discovery paper, which was read in full. The numbers for Dún Aonghasa come from ESA's release and the abstract of its paper; the full paper was not read.

(All from the source re-check. "Since October 2026, more teams have published models" is true for Whalen (arXiv:2609.12049, ApJL about 29 October 2026); the other items are older. **Choice: the sentence names Whalen and NASA/ESA by date, not "more teams".** Do you want it shorter?)

## 4. Small edits in the introduction (no new claims beyond the sources)
- Webb paragraph, last sentence, replace "The estimate for its black hole is about 38 million times the mass of the Sun, but with a wide give-or-take: from about 4.5 million to 316 million Suns, because the mass is worked out from the width of a line in the spectrum." with:
  > The paper's main estimate for its black hole is about 38 million times the mass of the Sun, worked out from the width of a line in the spectrum. The authors give a deliberately wide range, from about 4.5 million to 316 million Suns, and say the method may be off by a factor of 3 to 5 for objects this far away.
- "debated" paragraph: add, after "Other ideas have been proposed too": "(That idea was worked out for other little red dots, at lower redshifts, than CAPERS-LRD-z9. The discovery paper chose its lowest mass so that it would still stand if this idea is right.)" (Facts: Rusakov's sample is z = 3.4 to 6.7; Taylor's lower bound "remains robust even if ... electron scattering".)
- **Not changed, and for you to decide (§12, the early-hint note in the gap report):** "a black hole that begins small has a lot of multiplying to do" and "a black hole of tens of times the mass of the Sun" for a collapsed-star seed. I judge both fine: the first is the definition of exponential growth; the second states the conventional seed without saying whether it is enough, and Prediction 2's choices already include it. **Choice: leave them.**

## 5. Links
**Before the run** (above Part 1; none gives a number of years, a seed mass or an efficiency):
1. NASA: Black Holes (kept; its "most distant black hole" sentence is stale, so the page's description will not mention it).
2. NASA: Newfound galaxy class may indicate early black hole growth, Webb finds (kept).
3. **New:** NASA: "NASA connects little red dots with Chandra, Webb" (28 April 2026): "NASA's April 2026 account of an 'X-ray dot', a little red dot that may be turning into an ordinary growing black hole, and of the 'black hole star' idea in plain words."
4. **Moved to after the results:** the ESA Euclid release (it says growth "must have" been "extremely rapid", which points the way to Prediction 1).
5. **Gap, §29 rule 3(c):** no plain official page on the Eddington limit was found on 2026-12-12 (candidates: arXiv papers and Simple Wikipedia, neither official). The introduction defines it in plain words, as it already does.

**After the results** (the paper and team links, each with how much was read):
- Taylor and others, CAPERS-LRD-z9 (arXiv:2505.04609): **read in full**: the 38 million Suns, the range, the 3-to-5-times systematic, and its two routes. 
- Rusakov and others (arXiv:2503.16595, *Nature* 2025): **read in full**: masses 100 times lower than first thought for 30 other little red dots at z 3.4 to 6.7; not for CAPERS-LRD-z9.
- Pacucci, Ferrara and Kocevski (arXiv:2601.14368): **read in full**: a model in which little red dots are heavy-seed black holes; not a measurement.
- **New:** Whalen and others, "Little Red Dots are Direct-Collapse Black Hole-Forming Galaxies" (ApJL, October 2026; arXiv:2609.12049): read in full; fits CAPERS-LRD-z9 with a 10 million Suns black hole feeding at the limit plus stars. A model; "caution: it quotes 3×10^8 as the earlier estimate, which is Taylor's upper bound, not the estimate".
- **New:** Inayoshi, Visbal and Haiman, "The Assembly of the First Massive Black Holes" (arXiv:1911.05791, *Annual Review of Astronomy and Astrophysics* 2020): the source for the 50-million-year e-folding time at 10 percent efficiency, the 0.45-billion-year constant and the seed ranges. Read in part (the relevant sections); not all of it.
- NASA: Webb finds strongest evidence yet for "black hole stars" (10 June 2026) and ESA Webb's account (kept; unchanged since June).
- NASA: Chandra finds a black hole with tremendous growth (18 September 2025): **read in full** (the page): the object is RACS J0320-35 (about a billion Suns, 920 million years after the Big Bang), growing at about 2.4 times the limit **if the rate has been sustained**.
- **Moved:** ESA: Euclid breaks own quasar record by 40 million years (24 November 2026), **with** the paper (Wolf and others, A&A, DOI 10.1051/0004-6361/202662243, arXiv:2611.31385; abstract only read, **full paper not read**).
- **New:** NASA: NASA telescopes discover record-breaking black hole (6 November 2023, UHZ1), on heavy seeds and light seeds and the "head start" of a heavy seed.
- **New:** ESA/Webb: "Webb spots greedy supermassive black hole in early Universe" (19 November 2025, CANUCS-LRD-z8.6, a black hole growing "far faster than we would expect in such a galaxy").
- **Not linked (held):** Vaida & Farber, arXiv:2601.00089 (a short mini-review by an independent researcher; weak authority).

**Choice: I did not add the NASA UHZ1 or ESA Webb weic2522 pages before the run, because they point to Prediction 2 and Prediction 1.**

## 6. Remove "No paper was read in full" (four places)
- **Results status box:** replaced by the last bullet of section 3.
- **Tutor, closing "How sure we are" paragraph:** replace "The numbers on this page come from abstracts, summaries and a textbook formula, no paper was read in full, so check any number you want to rely on against its paper." with: "The numbers for CAPERS-LRD-z9 come from its discovery paper, which was read in full. The growth time rests on a formula from a published review (Inayoshi, Visbal and Haiman, 2020) and on an efficiency chosen for the question. The numbers for Dún Aonghasa come from ESA's release and the abstract of its paper. Check any number you want to rely on against its source."
- **Three link notes** ("Only its abstract was read for this page" etc.): replaced by section 5.
- **Specification and chapter summary** (`blackHoleGrowthSummary()`): re-read when built; not changed in this draft.

## 7. Field guide after the tutor (seven sections; same layout as Experiments 20 to 22)
1. **The same-scale picture** (after the results): Euclid's image of Dún Aonghasa, "ESA/Euclid/Euclid Consortium/NASA, Wolf et al. 2026" (CC BY-SA 3.0 IGO or ESA Standard Licence; **its overlays were not checked and I have not viewed the file**, so I will view it before building). Caption: it is a **quasar**, a bright growing black hole, which looks like a small red dot in Euclid's picture; it is a different kind of object from the six little red dots, and a different one from CAPERS-LRD-z9.
2. **Four statements checked** (a table, "what the page says, what the source says, how sure"): (a) "38 million Suns, 4.5 to 316 million": paper, read in full, estimate; (b) "a black hole at the limit multiplies its mass by the same factor in equal spans of time, 50 million years at 10 percent": review, read; (c) "Dún Aonghasa, 360 million Suns, 630 million years": ESA release read, paper's abstract read, a factor of 2.7; (d) "RACS J0320-35 may feed at 2.4 times the limit": NASA page read, "if sustained".
3. **A worked sum** (numbers from the module): one e-folding is 50 million years at 10 percent (27 million at 5.7 percent). From 10 Suns to 38 million Suns is ln(3.8 million) = 15.1 e-foldings, so 15.1 × 50.05 = 758 million years at 10 percent, and 15.1 × 27.3 = 414 million at 5.7 percent. The universe has about 422 million years available from a seed starting at 100 million years. The smallest seed that fits at 10 percent is about 8,284 Suns (ln(38 million ÷ 8,284) = 8.4; 8.4 × 50.05 = 422). *(Numbers are from the earlier build and must be re-read from the module when this is built.)*
4. **Timeline** (each date from a page read): 2022 first little red dots reported (page, not re-sourced); 14 Jan 2025 NASA/ESA Webb release on little red dots; Mar 2025 Rusakov (arXiv:2503.16595); May 2025 CAPERS-LRD-z9 (arXiv:2505.04609); 18 Sep 2025 NASA/Chandra RACS J0320-35; 20 Jan 2026 Pacucci (arXiv:2601.14368); 10 Jun 2026 NASA/ESA "black hole stars"; Oct 2026 Whalen; 24 Nov 2026 ESA/Euclid Dún Aonghasa.
5. **How sure we are** (table: settled / strong evidence / an estimate with a wide range / open), as in section 3.
6. **Where the sources differ:** the discovery paper says a stellar-remnant seed needs bursts of faster-than-limit feeding, or a heavy seed; Pacucci and Whalen's models favour heavy seeds in dense gas; Rusakov and NASA/ESA's "black hole star" idea say the masses may be much lower; ESA's Euclid release says a black hole that is feeding slowly "must have" grown in "extremely rapid growth episodes". **The page does not choose.** (The tutor's pointers in Part 4 stay as built.)
7. **What each source is** (a short list pointing to Cosmic Horizons Experiments 5 and 18 to 20 and Black Holes 1, 8 and 9 for the ideas used here, not repeating them).

## 8. Open for you
1. Approve, or change, sections 1 to 7. In particular the "Choice" marks (hundreds→many, delete "cut out of a larger picture", the status sentence naming Whalen and NASA/ESA, leaving the two early-hint sentences, not adding the UHZ1 or weic2522 pages before the run).
2. The module's comment (`EDDINGTON_TIME_REFERENCE_YEARS`, "as a search summary gave it") and the spec's "to be checked" notes can cite the review. May I change them when building?
3. `black holes.avif` stays held out of this page, for the mergers experiments (18 to 20) or later; where does it go? (It is not needed for this page.)
4. A browser check of Start over and the lock note (section 0) is still owed.

## 9. Changes made while building (2026-12-12; the owner's "all defaults" covered the draft and every "Choice")
- Section 1: "hundreds" became "many"; section 2: the "cut out of a larger picture" clause was dropped and the age at z = 8.92 is not given as a number ("a little older than at z = 9.288").
- Section 3: moved to Part 3 only (the Results card); the first screen shows the hook and the links line "as of December 2026". The status now also says "More models have been published since the summer".
- **Stale source wording found while building, fixed with the same rule as section 6:** Table 1's references ("in summaries of the discovery paper", "in a search summary ... not read at a page"), its "How sure the numbers are" note, and the Picture 1 and Picture 2 notes ("read in its abstract through summaries"), the module comment on the discovery paper, and the chapter summary in `src/App.tsx`.
- Field guide section 1: the Euclid caption says the quasar is the dot exactly at the centre and that the larger red blob near the top right is not the quasar (the image has two red features). The Euclid abstract's range (2.1 to 7.8 hundred million Suns) and feeding rates (0.12 to 0.44) were put in the physics module, not typed into the page.
- Two older render tests that asserted the previous wording ("ESA says Dún Aonghasa feeds...", "could not be read for this page") were updated.
- Not done: the group blurb "as of October 2026" in `src/App.tsx` (group-wide, outside this chapter).

