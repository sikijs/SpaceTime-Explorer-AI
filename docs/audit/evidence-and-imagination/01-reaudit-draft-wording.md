# Draft wording: Evidence and Imagination Experiment 1 (Can a Wormhole Exist?), re-audit
Date: 2026-12-12 | Status: **DRAFT for the owner's line-by-line approval (CLAUDE.md §28.1). Nothing here is built. The specification, `DEVELOPMENT-STATE.md` and the tracker are not changed.** Written from the approved gap report (`01-reaudit-gap-report.md`) and source re-check (`01-reaudit-source-recheck.md`), both "all defaults". Every figure is either quoted from a source named beside it, computed by the physics module (§9), or marked as this page's own arithmetic.

## Read this first
1. **The approved physics, predictions, pictures' numbers, three tables and tutor points 1 to 4 stay.** The mathematics was confirmed against open raw text.
2. **Corrections to what is built** (section 1): the Lai result is a *log* Bayes factor; "the only negative energy" goes; the Casimir *force* and its real precision; the two ways of adding up the negative mass; the Visser–Hochberg title (the arXiv title is "Generic wormhole throats", not "Geometric wormhole throats"); the account of the 2022 quantum-processor debate; four stale dates; the plate-area phrase at the default gap; the intro's "own words".
3. **Adds** (sections 2 to 5): an opening hook, one plain Casimir page before the run, the LVK echo test and two newer echo papers, the squeezed-light pointer, and a short list of plain pages held back until after the run.
4. **Moves** NASA Cosmicopia and the Landis conference paper to after the run (Decision 1, default), because each hints at Prediction 2's direction.
5. **Does not change:** the "Open" status label, Table 3's two rows (the two echo searches: the LVK test and the newer papers go in the field guide, so "two searches" in the chapter summary stays true to the table), the existing pictures, Drawing A, the sliders, and the field guide's eight-section structure.

## 1. Corrections to wording already built
### 1.1 The Lai result is a log Bayes factor
*Why.* The abstract says "ln 𝓑 = 1.87" (read by me). The page, the Words box and the module's `finding` string say "a Bayes factor of 1.87".
- **Results Table 3, "What it means"** (`WormholeResults.tsx:216`): replace "The second gives a Bayes factor of 1.87 for echoes in GW231123. A Bayes factor above 1 favours echoes and below 1 disfavours them, and the authors say that this one is not robust evidence." with:
> The first search found no statistically significant evidence of echoes in 3 events. The second gives a **log Bayes factor** of 1.87 for echoes in GW231123: that is the natural logarithm of the Bayes factor, so the Bayes factor itself is about 6.5 (this page's own arithmetic). A Bayes factor above 1, which is a log above 0, favours echoes and a value below 1 disfavours them. The authors say that this one is not robust evidence: it depends on the waveform and prior they chose, and it is not unusual among simulated black-hole data.
- **Words box** (`WormholeWordsBox.tsx:30`): "Bayes factor" meaning gains: "Some papers give its natural logarithm, written ln B or the log Bayes factor: a log of 0 means the data cannot tell them apart. Table 3 uses it."
- **Module** (`wormholes.ts:265`): the `finding` string becomes "a log Bayes factor of 1.87 for echoes that does not give robust evidence; the analyses support the black-hole interpretation"; the field `bayesFactor: 1.87` is renamed `logBayesFactor: 1.87`; a tested function `bayesFactorFromLog(1.87)` gives 6.49.

### 1.2 "The only negative energy" is replaced
- **Experiment, Control 2** (`WormholeExperiment.tsx:308`): "It is the only negative energy anyone has measured, so it shows how far we are from what a tunnel would need." becomes "It is the best-known, most directly measured example of an energy below that of empty space, so it shows how far we are from what a tunnel would need."
- **Picture 3's look-for, "Why it matters"** (`WormholePictures.tsx:578`): "the only negative energy we know how to make…" becomes "the best-known negative energy we can measure is a tiny fraction of what a tunnel would need, however the plates are set."
- **Tutor point 4** (`WormholeTutor.tsx:142`): "a real, measured negative energy" becomes "a real negative energy, whose force has been measured".
- **Field guide section 4** title: "The one negative energy we have measured: the Casimir effect" becomes "**The best-known negative energy we have measured: the Casimir effect**". Its second sentence becomes: "That force is the Casimir effect, and it is the best-known, most directly measured example of an energy slightly below that of empty space."
- **Words box** (Casimir): "It has been measured." becomes "Its force has been measured."
- **Module comment** (`wormholes.ts:2`): "(the only negative energy known)" becomes "(the best-known negative energy)".

### 1.3 The Casimir *force*, and how well it has been measured
Added to **field guide section 4** after the Lamoreaux sentence:
> What was measured was a *force*; the energy is worked out from theory. Lamoreaux's agreement with theory was 5 percent, between a metal ball and a plate. In 1998 Mohideen and Roy measured the force between a metal-coated ball and a plate at gaps from 0.1 to 0.9 micrometres and found it within about 1 percent at the closest gap. In 2002 Bressi and others used two flat plates (the arrangement in this page's pictures) and reached about 15 percent, over 0.5 to 3 micrometres.
> **A second kind of negative energy.** Physicists also say that **squeezed light**, a special state of light that the LIGO detectors use to make their measurements more sensitive, has negative energy density in places and for short moments. We found no plain official page that says so, so this is a pointer to the research papers (arXiv:1806.01269 and arXiv:1005.5682), not something we measured.
Sources: Lamoreaux's abstract (read through OpenAlex's copy of the APS text); Mohideen and Roy (arXiv:physics/9805038, abstract, raw): "a 1% deviation at the smallest separation"; Bressi and others (arXiv:quant-ph/0203002, abstract, raw): "determined at the 15% precision level"; the squeezed-light claim is from two arXiv abstracts; NIST's squeezed-light page (updated 1 April 2026, raw) and LIGO Lab's R&D page (raw) confirm that LIGO uses squeezing and neither says "negative energy". The "Where the number comes from" line stays.
Deeper links added: Mohideen and Roy; Bressi and others.

### 1.4 The two ways of adding up the negative mass (Results, tutor point 3, summary, Open)
The re-check explained the π/2 gap: it is the *proper* volume (along the throat) against the *coordinate* volume. Neither is wrong. Maeda gets 1.88 Jupiters for a 1 m throat of a different shape.
- **Results, Table 1 "What it means"** (`:140`): replace "The summary's formula gives 0.71 Jupiters, so the two differ by 1.57 times, but both say 'about one Jupiter'." with:
> **{1.11} Jupiters** is what you get by adding up the negative energy along the throat itself (the proper volume). Adding it up in the plain coordinates the equations are written in (the coordinate volume) gives **{0.71} Jupiters**. The two differ by π ÷ 2 = 1.57 times because they measure volume in two ways; neither is wrong, and both say "about one Jupiter". Another throat shape, in Maeda's paper, comes to 1.88 Jupiters for a 1 metre throat.
- **Results, "How sure the numbers are"** (`:154`): replace "…so the two differ and neither is confirmed against Morris and Thorne's paper." with: "the mass is worked out on this page, and two ways of adding it up give 1.11 and 0.71 Jupiters (Lobo's 2007 review gives the second as a standard integral). **This is the total for a throat that extends for ever; a wormhole whose negative energy is cut off close to the throat needs less (Visser, Kar and Dadhich, which we read only through Lobo's review).** Morris and Thorne's paper itself was not read."
- **Tutor point 3** (`:138`): "A second formula, from a summary, gives 0.71. Both say about one Jupiter" becomes "Adding the energy up a second way (the coordinate volume) gives 0.71. Both say about one Jupiter."
- **Chapter summary** (`wormholeSummary()`): "(a second formula gives 0.71)" becomes "(adding it up a second way gives 0.71)".
- **Module/spec "Open (c)"**: recorded as explained, not open.

### 1.5 Morris and Thorne: what was confirmed and what was not
- **Tutor point 7** (`:154`): replace "I could not read the text of Morris and Thorne's paper, so the throat's shape, the tension formula and the 'about one Jupiter per metre' figure come from this page's own calculation and from secondary summaries, not from that paper. No paper was read in full." with:
> I could not read the text of Morris and Thorne's paper. I read its abstract, and I read open papers that reproduce its equations (Lobo, Visser and Hochberg, and Kuhfittig): they confirm the throat's shape, the flare-out condition, the tension formula and that holding a throat open breaks the null energy condition. The "about one Jupiter per metre" figure is this page's own calculation, and it depends on how the energy is added up. I read the abstracts and parts of several papers, and Lobo's review in full, but no other paper in full.
- **Results "Where this stands"** third bullet: "The numbers come from abstracts and summaries, and from this page's own calculation. No paper was read in full." becomes "The numbers come from this page's own calculation, checked against the open papers named in the list after the run; Morris and Thorne's own paper was not read."
- **Introduction, "Where the idea comes from"** (`:171`): "wrote it up, in their paper's own words, as 'a tool for teaching general relativity'" becomes "wrote it up with the subtitle 'a tool for teaching general relativity'".
- **Words/links:** the Visser–Hochberg title in the Results list (`:241`) becomes "Visser and Hochberg, 'Generic wormhole throats' (1997)".
- **A plain sentence on "negative energy"** in tutor point 2, after "that is negative energy.": "(Strictly, what a throat needs is a tension, a pull along the radius, larger than the energy density; physicists call matter like that exotic, and 'negative energy' is the usual shorthand. For this page's throat the energy density is itself negative, but that is not true of every throat.)" Sources: Lobo 2016; Morris and Thorne's abstract.

### 1.6 The tension's neutron-star anchor
In tutor point 3, Words "Formula 2" and Results Table 1, "the same size as the pressure at the centre of a massive neutron star" for a 3 km throat stays (Kuhfittig's wording). Added to the Words entry: "(Morris and Thorne's own anchor is the pressure at the centre of the most massive neutron stars, for a throat 20 kilometres round.)"

### 1.7 The plate-area phrase at the default gap
Results Table 1 and tutor point 4 say "you would need plates covering {0.18} times the surface of the observable universe". At the default 1 µm gap the fraction is 0.18, which reads oddly. New tested function `surfaceFractionPhrase(f)` (section 6): below 1 it returns "about {18} percent of the surface of the observable universe"; at 1 or above, "{180} times the surface of the observable universe". Both say "a rough illustration and not a design" as now. The universe's radius 4.4 × 10²⁶ m is checked in a test against Cosmology 8's own sourced figure (46.5 billion light-years × 9.4607 × 10¹⁵ m, 4.40 × 10²⁶ m).

### 1.8 Dates
"As of October 2026" becomes "as of December 2026" in: the status line (`:117`: "Status as of December 2026: Open."); the echo-search sentence (`:38`); Results' "Where this stands (as of December 2026): Open."; the "Want to know more?" paragraph ("This page was written as of October 2026" becomes "The sources were last checked on 12 December 2026"). The line "as of 3 December 2026" under the links becomes "as of 12 December 2026". The field guide's source note: "pages read 3 December 2026" becomes "pages read 3 and 12 December 2026". The group blurb in `App.tsx` waits for the end of Step 7.

## 2. The opening hook (placed first in the introduction, directly under the status line, above "The question")
> **A wormhole in a computer?** On 30 November 2022 Google, Caltech and Fermilab each announced that a team of physicists had made something that behaves like a traversable wormhole on a quantum computer. Caltech's headline said they had observed "wormhole dynamics". Caltech's own press release then said plainly that the experiment "has not created an actual wormhole". So what would it take to make a real one: a tunnel through space that something could cross? This page asks two plain questions about the simplest tunnel in the mathematics. Will it stay open? And what would it take to hold one open? Make your guesses first, then watch.

Checks. (a) The date, the three announcers and both quotes are from the three official pages the re-check read raw (Caltech 30 November 2022: headline "Physicists observe wormhole dynamics using a quantum computer", "has not created an actual wormhole"; Fermilab: "exhibit the behavior of a traversable wormhole"; Google Research: "dual to a traversable wormhole"). (b) §12: it names the 2022 headline and asks the page's two questions; it gives neither answer, and does not say the simplest tunnel closes or how much negative mass it takes. (c) It does not duplicate tutor point 5, which explains the experiment after the run.

## 3. Links before the run ("Want to know more?"; "the sources were last checked on 12 December 2026")
Kept: NASA Science, "Black Holes"; NASA Space Place, "What Is Gravity?"; LIGO Lab, "What are gravitational waves?".
**New, safe before the run** (no "negative energy", no number):
> **NIST: "The Reins of Casimir: Engineered Nanostructures Could Offer Way to Control Quantum Effect… Once a Mystery Is Solved"** — a plain news item on the Casimir force: even empty space is full of quantum energy, and two surfaces placed very close together feel a pressure from it. It is about a 2013 experiment with grooved surfaces. (NIST news, 22 October 2013.)
**Moved to after the run:** NASA Cosmicopia (it says "no known way to create these enormous amounts of negative energy") and NASA Glenn, Landis (it says it is "not clear whether bulk negative mass can be manufactured"). The sentence under the list becomes: "No plain NASA or ESA page was found for negative energy, exotic matter, the null energy condition or gravitational-wave echoes (as of 12 December 2026), so this page explains them in its own words. The NIST page covers the Casimir effect without calling it negative energy."

## 4. Links and pages after the run
**The papers behind these numbers** (Results list). Changes: the Visser–Hochberg title (1.5); the Jafferis entry unchanged; the entry for the debate becomes two:
> **Kobrin, Schuster and Yao, "Experiments implementing small commuting models lack gravitational features", *Nature* 643, E17 (23 July 2025), and the authors' reply (E20)** (doi 10.1038/s41586-025-08939-7 and 10.1038/s41586-025-08995-z): the published objection, and the team's answer. Only the abstracts were read.
> **Weinstein, "Debating the Reliability and Robustness of the Learned Hamiltonian in the Traversable Wormhole Experiment" (2023)**: one author's commentary on the debate, not a paper by the people who had it; unreviewed.
New entries: Mohideen and Roy (1998) and Bressi and others (2002) (the Casimir precision); the LVK GWTC-4.0 "Tests of the Remnants" (arXiv:2603.19021, 19 March 2026) (the collaboration's own search for echoes); Wu and others and Lai and others stay.
**A short second list, "Plainer pages, held back until now because they hint at what a tunnel would cost":**
> **NASA Cosmicopia: "Are wormholes in space real, or are they only science fiction?"** — NASA's short answer (a 2005 page, now in NASA's archive): the mathematics allows wormholes, nobody knows how one would be made, and there is no evidence for one. It adds that nobody knows how to make the enormous amount of negative energy one would need.
> **NASA Glenn, Landis: "Negative Mass in Contemporary Physics and its Application to Propulsion"** — a conference paper (10 November 2019) by a NASA scientist on negative mass ("exotic matter") and whether it could be made. More technical than the other links.

## 5. Field guide additions
- **Section 4** (Casimir): sections 1.2 and 1.3 above.
- **Section 6** (echoes). After the sentence on the two searches, add:
> The collaboration that runs the detectors, LIGO, Virgo and KAGRA, ran its own tests on the events in its fourth catalogue and reported in March 2026: "We find no evidence for post-merger echoes in the events that were analyzed." A neural-network search of the same run's events (arXiv:2609.18337, revised 30 October 2026) also found "no significant evidence". And in October 2026 the first full computer simulations of two wormholes orbiting each other (arXiv:2610.13206), for one particular model, found that the throats "do not survive more than a few orbital periods" so that the pair does not spiral together. None of this rules out every kind of wormhole: each looks for one sign, in one model.
Sources: the LVK paper's abstract (arXiv:2603.19021); the two arXiv abstracts (read raw); the helper could not read the LVK PDF (a stub) and ligo.org (403).
- **Section 7** (the quantum computer). Replace the paragraph "A debate." with:
> **A debate.** After the paper appeared, physicists Bryce Kobrin, Thomas Schuster and Norman Yao argued that the simplified model does not show the features of gravity that were claimed: "it does not thermalize and the teleportation signal does not resemble traversable wormhole behaviour". Their objection was published in *Nature* in July 2025, together with the team's reply: "it is meaningful to ask only about the interpretation of particular processes, here the two-sided teleportation; asking whether the Hamiltonian itself is 'gravitational' is not a meaningful question." Caltech's own press release says the experiment "has not created an actual wormhole". *This is a disagreement between researchers, not a settled verdict. We read the two abstracts, not the papers; the original paper's full text is behind a paywall.* A 2023 commentary by Galina Weinstein, which the guide links, is one author's report of an earlier stage of the debate.
and the "The Nature paper's own page could not be fetched" line becomes "The Nature paper's page was fetched, but only its abstract is free."
- **Tutor point 5** (`:146`): after "whether it shows what was claimed is debated." add "Caltech's own press release says it 'has not created an actual wormhole', and a published objection and reply followed in 2025."
- **The guide's source note**: "Read for this page" gains: Lobo 2016 and 2007 (full), Visser and Hochberg, Kuhfittig and Maeda (full), the abstracts of Mohideen and Roy, Bressi and others, the LVK remnant tests and the Kobrin–Schuster–Yao exchange, and the Caltech, Fermilab and Google pages of 30 November 2022. "Not read" becomes: "Morris and Thorne (1988) beyond its abstract; Visser's book; the Nature paper (paywalled); the APS pages themselves (blocked; abstracts through OpenAlex); Lamoreaux's paper; Visser, Kar and Dadhich; the 2025 Author Correction to the Nature paper." "Not found": "a plain official page for negative energy, the null energy condition or echoes; the Casimir effect has one (NIST, 2013)."

## 6. Physics module changes (tests first, §9, §10)
All in `src/physics/wormholes.ts`:
- `ECHO_SEARCHES[1].bayesFactor` renamed `logBayesFactor` (1.87); `bayesFactorFromLog(x)` = e^x (6.49); the existing `laiLogBayesFactor` stays.
- `surfaceFractionPhrase(fraction)`: returns `{ kind: 'percent', value }` below 1 (value = fraction × 100, two significant digits) and `{ kind: 'times', value }` at 1 or above; used by Results and tutor point 4.
- Constants with sources: `MASS_DEFINITIONS` (proper volume π/2, coordinate volume 1; Maeda's 1.88 Jupiters for 1 m); `CASIMIR_FORCE_MEASUREMENTS` (Lamoreaux 5 percent at 0.6 to 6 µm; Mohideen and Roy 1 percent at 0.1 to 0.9 µm; Bressi 15 percent at 0.5 to 3 µm); `MORRIS_THORNE_NEUTRON_STAR_ANCHOR` (20 km throat circumference).
Tests: (1) `bayesFactorFromLog(1.87)` is 6.49 and `bayesFactorFromLog(0)` is 1; (2) the phrase is a percent below 1 (0.18 gives 18, 0.00018 gives 0.018) and a count at 1 or above; (3) the two mass definitions differ by exactly π/2 and give 1.11 and 0.71 Jupiters; (4) the radius of the observable universe equals Cosmology 8's sourced figure within 0.5 percent; (5) the Casimir precisions are in the order Mohideen < Lamoreaux < Bressi; (6) the module has no `bayesFactor` field left that is a log. Deliberate breaks for each.

## 7. Specification and records (drafted for approval; nothing edited yet, §28.2)
- **Source table:** the Fuller–Wheeler, Einstein–Rosen, Lamoreaux, Mohideen–Roy, Bressi, Visser–Hochberg (title), Morris–Thorne (abstract read; paper not), Lobo 2007 and Jafferis rows updated to how they were read on 2026-12-12; new rows for the LVK remnant tests, the two newer echo papers, the NR wormhole binaries and the Nature exchange; "Facts that may change" gains the new echo results.
- **Open items:** (a) now "Morris and Thorne's paper body not read; its equations confirmed in open papers"; (c) closed (the π/2 gap explained); (d) the Casimir formula "not printed in any fetched page; the energy is inferred from the measured force" and the universe's radius sourced to Cosmology 8; (e) closed except for echoes and the null energy condition; a new item for the Visser–Hochberg title correction.
- **Casimir typo** in the source table (d⁴ for d³; it is the energy per volume): fixed.
- **`DEVELOPMENT-STATE.md` and `docs/audit/PROGRESS.md`:** a re-audit entry with the commits.
- **`App.tsx`:** the chapter summary's "second formula" phrase (1.4) and a re-read of "What's next".

## 8. Questions for the owner (the defaults are the first option; "all defaults" takes them)
- **A. The hook.** Keep it as drafted (default), or end it after "has not created an actual wormhole".
- **B. The Bayes factor figure.** Say "about 6.5, this page's own arithmetic" next to the log (default), or give only the log.
- **C. The 1 and 15 percent Casimir precisions** in the field guide (default: yes, with the geometry named).
- **D. The numerical-relativity paper** (one model, October 2026) in the echoes section (default: yes, with "for one particular model").
- **E. Maeda's 1.88 Jupiters** in Table 1's note (default: yes).
- **F. The squeezed-light pointer** (default: yes, as a pointer to the papers, with "no plain official page says so").

## 9. What was and was not checked
- **Checked:** every quotation above against the re-check; the existing text at each place named (read in this step); Cosmology 8's radius figure (46.5 billion light-years, `observableUniverseExperiment.ts:26`).
- **Not checked:** how the new text reads on screen; the field guide's sections 3 to 8 in a browser; narrow widths; the chapter summary's rendered text.
- **Not read** (as in the re-check): Morris and Thorne's paper, the APS pages, Lamoreaux's paper, the Nature 2022 full text, Visser's book.
