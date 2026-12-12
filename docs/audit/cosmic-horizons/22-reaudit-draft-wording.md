# Re-audit draft wording: Cosmic Horizons 22 (specification), Experiment 21 for the learner. DRAFT, for the owner's approval (CLAUDE.md §28.1). Nothing below is built yet except section 0.
Date: 2026-12-11 | Sources: `22-reaudit-source-recheck.md`. Figures were read in the sources by research agents on 2026-12-11 (the four discovery papers, the MeerKAT paper and the five-array search as full text); I have not re-read them myself. Your answers of 2026-12-11 ("approved" to the five recommendations: the held picture issue, label the 12 ns as our own estimate, add MeerKAT, the CPTA caveat and the amplitude criticism, NRAO after the results, plain NANOGrav and EPTA pages before the run) are applied below.

## 0. Already done (awaiting your review, not wording you must approve line by line)
- **Start over** is always visible, greyed out until there is a guess or a run and while a run plays; after Run the page says "Your prediction is locked while you try other settings. To change it, press Start over." A new test file `PulsarTimingBackgroundExperiment.test.tsx` checks the first screen. Type check and tests pass (45). **Not yet viewed in a browser. Uncommitted.**

## 1. Opening hook (replaces the bold "Where this stands (as of October 2026)" paragraph at the top; the status moves down into "Where the question stands")
It gives away neither Prediction 1 (how long one wave cycle lasts) nor Prediction 2 (how big the shift is).

> **Dozens of dead stars, each spinning hundreds of times a second, are being used as clocks to listen for a hum in space itself.** Astronomers have timed their radio flashes for 15 years, looking for a pattern in the tiny early and late arrivals. In 2023 teams around the world reported finding one. This experiment asks what could make a pattern like that, and how big the changes are.

(Facts: 67 pulsars and "15-year" from the NANOGrav paper (raw); "2023" from all four papers; "hundreds of times a second" from the page's own millisecond-pulsar explanation; "dead stars" because a pulsar is the core a star leaves when it dies, as the page already says. "Dozens" is 25 to 83 pulsars across the arrays.)

## 2. Picture 0, in the introduction under the hook: the NANOGrav artist's concept
**NANOGrav's "Artist's interpretation of an array of pulsars being affected by gravitational ripples produced by a supermassive black hole binary in a distant galaxy"**, credit **Aurore Simonnet for the NANOGrav Collaboration**. I opened and looked at it: a dark blue-green space; at the upper left a swirling grey-white disc with two small black holes close together; across the lower half a curved, glowing blue grid like a rippled sheet; and half a dozen bright points with streaks of light, which are the pulsars. It carries no numbers, so it gives nothing away about either prediction. **Terms:** NANOGrav's gallery says images are "available for use with appropriate attribution" and the EurekAlert copy says "With credit" and "Original content"; **no licence name is stated on a page that was read** (a search summary said CC BY 4.0, not confirmed). The owner decides whether that is enough to use it.

Alt text: "An artist's picture of deep space in blues and greens. At the top left, a swirling disc of light around two small black holes. Across the lower half, a glowing blue grid like a rippled sheet. Scattered across it, several bright points with streaks of light."

Caption draft:
> **An artist's picture of the idea.** Nobody has photographed this. The artist has drawn two supermassive black holes orbiting each other in a far galaxy (top left), the ripples in space they send out, shown as a rippled grid, and several pulsars (the bright points), whose radio flashes are timed from Earth. The shapes are the artist's; real gravitational waves are not a visible grid.
> **What to look for.**
> • **Look at** the two black holes in the swirling disc, top left. **What it means:** a pair of supermassive black holes in orbit, the kind of source this page asks about. **Why it matters:** each such pair sends out gravitational waves; the page asks what those waves are like.
> • **Look at** the rippled grid. **What it means:** space being stretched and squeezed, drawn as a bendy sheet. **Why it matters:** a passing wave changes the length of the path between us and each pulsar very slightly, which is what the timing experiment looks for.
> • **Look at** the bright points with streaks. **What it means:** pulsars, each sweeping a beam of radio waves round the sky. **Why it matters:** their flashes are the clocks; many of them, in different directions, are watched together, which is called a pulsar timing array.
> **Where the picture comes from.** *Measured:* nothing. *Calculated here:* nothing. *Imagined:* everything, the shapes, the colours and the number of black holes and pulsars.
> Credit: Aurore Simonnet for the NANOGrav Collaboration (from NANOGrav's image gallery; used with credit).

## 3. "As of" wording
Every "as of October 2026" and "(October 2026)" becomes **"as of December 2026"** (three places: the top paragraph (now removed), the links line, the Results status box).

## 4. "Where the question stands (December 2026)": the status, rewritten
> **Strong evidence, not yet a discovery.** In 2023 four teams (NANOGrav in North America, the EPTA with the InPTA in Europe and India, the PPTA in Australia, and the CPTA in China) each reported signs of a faint background of very slow gravitational waves. The best-known is NANOGrav's 15 years of timing of 67 pulsars, at about 3 to 4 sigma. Since then a team in South Africa (MeerKAT) found about 3.2 to 3.4 sigma in 4.5 years, and a search that merges the data of five arrays (121 pulsars; version 4, 6 December 2026) finds 4 to 5 sigma depending on the method, still below the 5 sigma that is the usual bar for a discovery. Nothing has been announced at 5 sigma. The most likely source is many pairs of supermassive black holes, but that is not proven.
> **Where scientists disagree.** One team argues (October 2026, one paper) that the usual statistical settings make the background look stronger than it is, by more than 2 sigma, and that other methods bring it in line with what black holes would give. MeerKAT's strength is higher than the other arrays', and a search with the Fermi gamma-ray telescope finds a lower upper limit. How strong the hum is, and what makes it, are still open.

(Facts: each team's name and country from the four papers (raw); 67 pulsars, 121 pulsars, MeerKAT 3.2 to 3.4σ and 4.5 years, "remains below the conventional 5σ", "OS 4.8 median, ≈4.2 mean, BF about 28,000 (about 4.5σ)" read raw; the prior-volume criticism and the Fermi upper limit were read through page summaries only, and the sentence says "one paper".) **The words "a team in South Africa" are mine: the MeerKAT telescope is in South Africa, but I have not seen the paper say so; the draft should read "the MeerKAT array" if you prefer.**

## 5. The 12 nanoseconds, labelled as our own estimate (Table 1's "Timing shift" row, its note, and the Words entry)
Now: "Worked out from the published strength by a rough estimate, so this row is not a separate check."
Proposed: "**Our own rough estimate**, not a number from any paper: the timing shift is about the strength divided by 2π times the frequency. The papers give the strength, and describe the signal by its total power, so a different, fuller calculation gives a different-looking figure (the European team says the pulses arrive 'less than 100 nanoseconds' off). Treat 12 nanoseconds as the size of the shift for a single wave of that strength, to within a few times."

(The agents found the formula in none of the six papers; the "less than 100 nanoseconds" is the EPTA press release, read raw. "To within a few times" is my phrasing of "rough"; please approve or strike.)

## 6. Introduction's LIGO reference
The page says LIGO's first event swept "from 35 to 250 Hz". LIGO's own summary says "from 35 Hz to about 150 Hz over two tenths of a second". Proposed: keep 35 to 250 Hz (the discovery paper's abstract) and add "(most of the signal's strength is near 150 Hz)". If you prefer the summary's figures only, say so.

## 7. Table 1: two new rows and three changed readings (needs a small, tested physics-module change)
- **New row: MeerKAT** (MPTA, first background search, December 2024): **3.2 to 3.4 sigma**, 83 pulsars, 4.5 years. Reading: "Below the 5 sigma that is the usual bar for a discovery."
- **New row: the five arrays combined** (Yu and Allen, version 4): **about 4 to 5 sigma depending on the method** (median 4.8 for one method, 4.0 and 3.9 for two others), 121 pulsars. Reading: "Below 5 sigma."
- **EPTA row** keeps "about 3 sigma" and adds "for the 10.3-year subset; the full 24.7-year set gives 'marginal evidence'".
- **CPTA row** keeps 4.6 and adds "measured against a constant-value correlation, from 3.4 years of data; the team calls it 'some evidence' and says it cannot rule out another pattern".
- **PPTA row** keeps "about 2 sigma".
Under the table, one added "What it means" sentence: "The sigma values are not all the same kind: each team uses its own test, so a 4.6 from one array and a 3 from another cannot be lined up as if they came from one ruler."

(Facts: all raw. The module change adds two entries to the published results with tests; no existing number changes.)

## 8. Links
**Before the run:** NASA Pulsars, NASA Black Holes (both read raw: safe); **added:** the NANOGrav 15-year summary, "Evidence for a Gravitational-Wave Background" (nanograv.org/15yr/Summary/Background; raw: safe), described as "a short plain account of the result, from the team that found it"; and the EPTA's 2022 news item on the IPTA's first combined result (epta.eu.org/news/ipta-dr2-gw.html; raw: safe). **Removed from before the run:** NRAO "Pulsars" (it gives "hundred nanosecond blips" and names the NANOGrav search, which gives away Prediction 2's scale); it moves after the results with the note "an older page; it still says Arecibo".
**After the results (kept):** the NANOGrav 15-year paper, now "read in full text"; Yu and Allen, now version 4; the two NANOGrav plain pages; the 15-year summaries; the IPTA site. **Added:** the NANOGrav 2023 press release ("Scientists use Exotic Stars to Tune into Hum from Cosmic Symphony"); the LIGO Caltech page on the five arrays' announcement (28 June 2023); the EPTA/MPIfR press release of 2023 (with a concept figure); the EPTA DR2 paper, the PPTA DR3 paper, the CPTA DR1 paper and the MeerKAT first-search paper, each "read in full text"; the prior-volume paper (Dai and others, arXiv:2610.28739, "read through a page summary only") labelled as one team's argument; the review by Mingarelli and others (arXiv:2603.13643, not an official source, "page summary only"). **Gap, §29 rule 3(c):** no plain NSF or ESA page, and no MeerKAT, CSIRO media or FAST page was searched.

## 9. "No paper was read in full" (the Results status box)
> The numbers come from the teams' papers, whose full text was read for this page (December 2026): NANOGrav, EPTA, PPTA, CPTA, MeerKAT and the five-array search. The later items (the criticism of the amplitude, the Fermi and Indian-array limits, the 2026 reviews) were read through page summaries only.

## 10. Picture after the results (field guide, section 1)
**The Green Bank Telescope in West Virginia**, credit **Jay Young for Green Bank Observatory** (NANOGrav gallery: "available for use with appropriate attribution"; no licence named). I viewed it: an aerial photograph at dusk of the great white dish and its feed tower over forested hills. It is one of the telescopes whose timing feeds NANOGrav (NANOGrav's gallery caption: "The NSF's 100-m diameter GBT, in West Virginia, is the largest human-made movable object on land"). It carries no answers, so it could also sit earlier, but it adds nothing to the introduction. Caption in three parts, with "Measured: nothing; Calculated here: nothing; Imagined: nothing (a photograph)".

## 11. Field guide (after the tutor), to the Gravity 7 pattern: proposed sections
1. **Where the pulses are timed** (the Green Bank photograph, with the caption above).
2. **Myth, fact or still open?** Four statements: "A pulsar timing array is a telescope that sees gravitational waves directly" (No: it times radio pulses; the wave shows only as a shared pattern between many pulsars); "The 2023 result was a discovery" (No: evidence, at about 2 to 4.6 sigma depending on the team); "The hum comes from one pair of black holes" (Not found: the signal is a background; a forecast gives a 10 to 27 percent chance of seeing one pair with MeerKAT within nine years); "The strength of the hum is settled" (No: one team argues the standard method inflates it, MeerKAT's is higher, and the Fermi limit is lower).
3. **The size of the shift: a worked sum** (strain × reference period ÷ 2π, from the module: about 12 nanoseconds), labelled as our own estimate.
4. **A timeline** (each row with how it was read): June 2023 the four teams' announcements; December 2024 MeerKAT's first search; December 2025 the five-array search; October 2026 the prior-volume argument; December 2026 version 4 of the five-array paper.
5. **How sure are we?** Strong: the four arrays all see something at 2 to 4.6 sigma and none sees 5; the pattern is the expected one. Weak links: each team's sigma is its own kind; the analysis settings can change the strength; the shift formula is our own estimate; the more recent items were read through summaries.
6. **Where the sources differ:** the strength (2.4 NANOGrav; 2.5 EPTA; 2.0 to 3.1 PPTA depending on the index; 4.8 to 7.5 MeerKAT depending on the index); the number of pulsars (67 used of 68 observed; 25; 30 of 32; 57; 83; 121); the cycle's "15 years" against the span 16.03 years; the shift (12 ns ours; "less than 100 ns" the EPTA's); LIGO's range (150 or 250 Hz).
7. **What this guide does not tell you.**

## 12. Not proposed
NRAO's page before the run (replaced); the artist's concept "Pulsar Timing Array" by Tonia Klein and the MPIfR concept figure (not viewed); **the held two-black-hole artwork (`black holes.avif`)**: kept for the learner's Experiment 22 on how a black hole grows, where a 570 light-year pair is closer to the story (my recommendation), or here if you prefer it to the NANOGrav picture (it would need cropping of the inset and label; the credit "Illustration: NASA/CXC/SAO/M.Weiss" is confirmed).

## 13. Decisions for the owner
1. **Hook** (section 1). 2. **NANOGrav picture and caption**, including the missing licence name (section 2). 3. **"December 2026"** (section 3). 4. **The rewritten status** (section 4), including "a team in South Africa". 5. **The 12 ns label** (section 5). 6. **LIGO range** (section 6). 7. **Two new Table 1 rows and the changed readings** (section 7) and their small physics-module change. 8. **Links** (section 8). 9. **The status-box wording** (section 9). 10. **Green Bank photograph** (section 10). 11. **Field guide** sections 1 to 7 (section 11). 12. **The held artwork** goes to the learner's Experiment 22 (section 12). Say "all defaults" to take everything as drafted (the defaults are my recommendations above). Nothing will be built, and nothing committed, until you approve.

## 14. What changed while building (owner approved "all defaults", 2026-12-11)
- **The five-array range reads from the module as 3.9 to 4.8 sigma** (median 4.8 for one method, 4.0 and 3.9 for two others), so the page says "about 3.9 to 4.8 sigma depending on the method". The draft said "4 to 5".
- **"A team in South Africa" became "the MeerKAT array"** (the paper's location was not seen in the sources read).
- **Tutor and summary wording not in the approved draft (please approve or revert):** tutor item 5 now gives MeerKAT's and the five-array figure from the module; item 4 says the NANOGrav "paper" (not "abstract") reports the pattern; item 7 and the chapter summary no longer say "no paper was read in full" and now mention that one team argues the settings inflate the strength.
- **The field guide's two descriptive lines are marked as ours:** the Green Bank caption says only the quoted words are NANOGrav's, and its "receiver is held in front of the dish" is our description; the LIGO note says the two ranges "end at different points in the signal".
- **New physics-module items:** `mpta` and `five-arrays` in `PUBLISHED_RESULTS` and a `note` on every result; `pulsarTimingBackgroundGuide.ts`, tested. The four 2023 results keep their order and numbers, so the tutor's indexes did not change.
- **Not added, by the default:** the held artwork (`black holes.avif`), the Tonia Klein and MPIfR concept pictures, an NSF or ESA page (none found).

## 10. Addendum (2026-12-12): a new section 7 in the field guide, "Before a pair can hum" (the learner's Experiment 21). DRAFT, for the owner's approval (CLAUDE.md §28.1). Nothing below is built.
Owner's decision of 2026-12-12: the held artwork `black holes.avif` goes into this field guide ("add in exp 21 field guide"). The wording is still the owner's to approve. The present section 7 ("What this guide does not tell you") becomes section 8, and the guide's lead line changes from "seven short sections" to "eight".

**Sources read (2026-12-12, by me, raw page text):** NASA, "NASA's Chandra Confirms Record-Breaking Black Hole Pair" (Megan Watzke, 9 Dec 2026), and the image's own description in NASA's file. **Not read:** the two papers it reports (*Astrophysical Journal* and *Astrophysical Journal Letters*; Chandra data led by Dan Schwartz, MUSE data co-led by Julia Sisk-Reynes and Jianghao Huyan).

**The file.** NASA's own picture, not the CNN crop. NASA's file is 6000 × 4000 (8 MB); I would resize it to 1600 pixels wide (about 280 KB) and change nothing else. I looked at it: two red, cloud-like discs of gas and dust, each with a tiny bright ring at the centre and a pair of white beams through it (the larger disc at lower left, the smaller one farther away at upper right), over a starry grey-blue background; a dark inset at lower right with three purple blobs; the labels "ARTIST'S CONCEPT" (lower left) and "X-RAY & INFRARED" (inside the inset) are part of the picture and stay.
**Credit line, shown under the picture:** X-ray: NASA/CXC/SAO/D. Schwartz et al.; Infrared: NASA/ESA/STScI/Univ. of Arizona; Illustration: NASA/CXC/SAO/M.Weiss; Image Processing: NASA/CXC/SAO/N. Wolk. Chandra's policy (read 2026-12-11): no claim to copyright is asserted; used in accordance with NASA guidelines, with acknowledgement.

### Section 7. Before a pair can hum: two black holes still far apart
Label: *What the sources say, in our words* (the picture and its facts) and *Our own explanation, not a source's* (the orbit sum).

> Experiment 21's hum comes from pairs of supermassive black holes that are close enough to circle each other in a few years. This section shows a real pair that is not close enough yet.

Alt text: "An artist's picture of two thick red clouds of gas and dust in space, one large at lower left and one smaller farther away at upper right. Through the middle of each, a thin white beam shoots out in two opposite directions. At lower right is a small dark box with three purple blobs, labelled X-ray and infrared."

Caption draft:
> **An artist's picture of a real pair of black holes, 570 light-years apart.** NASA's Chandra X-ray Observatory and the European Very Large Telescope found two supermassive black holes in a system called MG B2016+112, seen when the universe was about 2 billion years old. The drawing is an artist's; the numbers are measured.
> **How to read it.**
> • **The two red shapes** are thick clouds ("cocoons") of gas and dust, one round each black hole. NASA describes them as red discs of material in the centre of a galaxy made when two galaxies merged. The black holes themselves are far too small to show at this scale.
> • **The white beams** are jets of material blasted outwards by each black hole.
> • **The dark box at lower right** is real data, not part of the drawing: X-rays (purple) and infrared light, put together. NASA says the two black holes could only be told apart because the system's own light is magnified by gravitational lensing, a natural magnifying glass. The labels "ARTIST'S CONCEPT" and "X-RAY & INFRARED" are NASA's.
> • **The distance** between the two shapes in the drawing is not to scale: the artist cannot show 570 light-years.
> **A worked sum (ours).** NASA says each black hole has at least 10 million times the mass of the Sun. NASA also says the two are **not yet bound to each other**, so they are not yet orbiting. But suppose they were, with 10 million Suns each and 570 light-years (about 175 parsecs) between them. One orbit would take about **48 million years**, so one cycle of the gravitational wave about **24 million years**, a frequency of about 1.3 × 10⁻¹⁵ hertz. The lowest frequency a 15-year timing array can pick out is about 2.1 × 10⁻⁹ hertz (Experiment 21's Table), roughly **1.6 million times higher**. Compare this page's own example pair, two 1-billion-Sun black holes 0.01 parsecs apart: one orbit in about 2.1 years, one wave cycle in 1.05 years, 30 nanohertz, inside the band.
> **What to look for.**
> • **Look at** the two separate red clouds. **What it means:** two black holes, each with its own gas, left over from two galaxies that crashed together. **Why it matters:** a hum needs pairs like this, but only after they have drawn much closer.
> • **Look at** the gap between them (remembering it is not to scale). **What it means:** 570 light-years, about 17,000 times the 0.01 parsecs of Experiment 21's example pair. NASA says that to become bound they would need to be "much less than 100 light-years" apart, and the whole inward spiral "may take about two billion years". **Why it matters:** it shows how long the road is from two galaxies meeting to a pair that can hum, and why the hum we look for must come from pairs that got there long ago.
> • **Look at** the box with the three purple blobs. **What it means:** the real X-ray and infrared picture of the system; this page does not explain which blob is which. **Why it matters:** it is the evidence behind the drawing, so that the drawing is not just a guess.
> **Where the picture comes from.** *Measured:* the 570 light-years, the age of the universe at the system and the masses of at least 10 million Suns each, by the Chandra and MUSE teams (NASA's release, read); the inset is their real data. *Calculated here:* the orbit's period and frequency, with Experiment 21's own formula, for a pair that, as NASA says, is not yet orbiting. *Imagined:* the whole drawing: the clouds, the jets, the black holes' look and their distance apart on the page.
> *Credit: X-ray: NASA/CXC/SAO/D. Schwartz et al.; Infrared: NASA/ESA/STScI/Univ. of Arizona; Illustration: NASA/CXC/SAO/M.Weiss; Image Processing: NASA/CXC/SAO/N. Wolk.*
>
> Plain account: <NASA: NASA's Chandra Confirms Record-Breaking Black Hole Pair> (9 December 2026), opens in a new tab.

**Numbers for the module (new, in `pulsarTimingBackgroundGuide.ts`, with tests; no existing function changes):** the separation 570 light-years converted to parsecs (174.8); the masses 10 million Suns each (NASA: "at least"); the period from the existing `orbitalPeriodSeconds` (4.84 × 10⁷ years, from my check); the wave cycle (half the period) and frequency (1.31 × 10⁻¹⁵ Hz); its ratio to the 15-year array's lowest frequency (about 1.6 million); and the ratio of the separation to the example pair's 0.01 parsecs (about 17,500). The tests check the formula's own consistency (period grows as separation to the power 3/2, halving the mass raises the period by √2, the example pair gives 2.09 years) and that the wide pair is far below the lowest frequency.

**Choices I made, for you to change:**
1. The sum uses 10 million Suns each, the lowest value NASA gives. A heavier pair circles faster, so this is the case with the *widest* gap from the hum: 1.6 million times below the lowest frequency a 15-year array can pick out. With 1 billion Suns each the wave would be at about 1.3 × 10⁻¹⁴ hertz, still about 160,000 times below it. The caption says so in one clause, so that the number is not read as exact.
2. The caption names the two papers' topics only through NASA's page, because I have not read the papers.
3. The section sits before "What this guide does not tell you", so the guide ends as it did.
4. A link to the NASA release is added at the end of the section and **not** to the list after the results (that list is for the numbers behind Tables 1 to 3).

**Not checked:** the two papers; whether the masses of "at least 10 million" apply to each black hole (NASA's wording: "each have at least ten million times the mass of the Sun"); the redshift (3.273, from an earlier note, not on the page I read, and not used).
Section 3's numbers were changed to "2.4 × 10⁻¹⁵" at the owner's request ("change it", 2026-12-12).

