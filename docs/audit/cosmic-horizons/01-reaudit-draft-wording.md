# Draft wording: Cosmic Horizons 1 re-audit, items 3 and 4 (the hook and the Gravity 7 standard)
Date: 2026-12-08 | Status: **Approved by the owner on 2026-12-08 ("all defaults", then "approved") and built in three steps. The differences between this draft and the build are listed in the specification's Implementation Notes ("Re-audit, items 1 to 4").** | Report: `01-reaudit-gap-report.md`
Items 1 and 2 (Start over, lock note) are already built and are not part of this draft.

## How this draft follows the rules
- §12: nothing before the run says how many sigma apart the two values are or what Webb found. So the Webb picture and every link that states a result sit **after the tutor's explanation** (in the field guide), not in the introduction.
- Every image was fetched and **looked at** before its caption was written. Every link was fetched and read on 2026-12-08 by a research agent (the plain pages) or the page's own asset page (images). Links that were not read are listed under "Not read".
- Numbers in the field guide that already exist in `hubbleTension.ts` stay there. New numbers (the ladder's ranges) get a tested function first.

---

## A. The new opening of the introduction (replaces nothing; goes first, above "The question")

> **Two ways to read one number.**
> Imagine two teams, each with the best equipment ever built, each trying to answer the same question: *how fast is the universe expanding right now?*
> One team never watches a single galaxy move. It studies the oldest light there is. That light left when the universe was only about 380,000 years old, and a satellite called Planck mapped it. From the patterns in that map, the team works out how fast space should be stretching today.
> The other team does the opposite. It measures stars in nearby galaxies, one step at a time, to find out how far away those galaxies are. Then it divides by how fast they are moving away.
> Both teams are among the most careful in science. Both are measuring the same single number. **When you put the two answers side by side, do they match?** On this page you will make a guess, then see the real published measurements and judge for yourself.

Source of facts: "380,000 years" from ESA, "Planck's view of the cosmic microwave background" (read 2026-12-08). The wording does not say whether they match (§12). The existing "Where this stands (as of October 2026): Contested" line stays under it.

---

## B. Pictures in the introduction (three; each credited; each with its own caption)

All three go in `public/images/cosmic-horizons-1/` or, where the file is already in the project, are reused from where it is.

### B1. After the "distance ladder" bullet: "Three steps to the Hubble Constant" (NASA/ESA/STScI)
**Credit line (as on NASA's asset page):** NASA, ESA, A. Feild (STScI), and A. Riess (STScI/JHU). Source: science.nasa.gov/asset/hubble/three-steps-to-hubble-constant-artists-illustration/ (released 2 June 2016). NASA's page says NASA-produced materials are generally in the public domain. We resized it and changed nothing else.

**How to read this picture.** This is an artist's illustration of the distance ladder, with three steps from left to right. The ranges are the ones written on the picture.
- **Left, "Parallax of Cepheids in the Milky Way", 0 to 10 thousand light-years.** The Sun and Earth are drawn with a Cepheid star. Earth is shown in June and in December. A star looks to shift a little against the background as Earth goes round the Sun, and that shift tells you how far away it is. The dashed circles marked "old parallax limit" and "new parallax limit" show how far this trick could reach in 2016.
- **Middle, "Galaxies hosting Cepheids and Type Ia supernovae", 10 thousand to 100 million light-years.** Here the ladder uses the Cepheids you met above, and the galaxies also hold Type Ia supernovae.
- **Right, "Distant galaxies in the expanding universe hosting Type Ia supernovae", 100 million to 1 billion light-years.** The arrows point away from each other, and the wavy line between the last two steps is labelled "Light redshifted (stretched) by expansion of space".
- **Look at** the bar along the bottom with its three ranges. **What it means:** each step covers a bigger range of distance than the one before, and each step is used to check the next. **Why it matters:** the last step reaches very far, but it is only as good as the steps under it. That is why astronomers keep checking the lower rungs.
- **Where the real picture comes from.** *Measured:* nothing. It is an illustration. *Calculated here:* nothing. *Imagined for the question:* nothing. The ranges are NASA's 2016 figures, and the parallax limits have moved since.

### B2. In the Cepheid bullet: RS Puppis (ESA/Hubble)
**Credit line (ESA/Hubble asks for it in full):** NASA, ESA, and the Hubble Heritage Team (STScI/AURA)-Hubble/Europe Collaboration. Acknowledgment: H. Bond (STScI and Penn State University). Licence: Creative Commons Attribution 4.0 (CC BY 4.0), as stated on esahubble.org/copyright. Source: esahubble.org/images/heic1323a/ (release heic1323, 17 December 2013). We resized it and changed nothing else.

**How to read this picture.** This is a photograph of one Cepheid star, called RS Puppis, in our own galaxy.
- **The brilliant white star in the middle** is the Cepheid. The thin lines running across the whole picture, up-down and left-right, are an effect of the telescope's mirror and not part of the star.
- **The glowing, wispy cloud around it** is dust. Light from the star's pulses lights it up, and ESA/Hubble describes this as a "light echo".
- **The many small blue and orange points** are other stars in the same field.
- **Look at** how bright the central star is next to its neighbours. **What it means:** a Cepheid is a very luminous star, so we can see it from far away. **Why it matters:** its steady pulse, together with how bright it truly is, is what lets astronomers work out distances, which is the second rung of the ladder.
- **Where the real picture comes from.** *Measured:* a Hubble Space Telescope photograph. *Calculated here:* nothing. *Imagined:* nothing.

### B3. In the supernova bullet: SN 1994D (already on the Dark Energy page)
Reuse `public/images/cosmology-darkenergy/sn1994d-opo9919i.jpg` with the same credit line and caption pattern already approved there (NASA/ESA, The Hubble Key Project Team and The High-Z Supernova Search Team; CC BY 4.0; esahubble.org/images/opo9919i). The Hubble-tension page keeps the first two "look at" items and drops the dust point, to stay short.

### B4. In the "Early-universe measurement" bullet: the three satellite maps (NASA/JPL-Caltech/ESA)
Reuse `public/images/cosmology-cmb/cobe-wmap-planck-pia16874.jpg` with its approved credit line and caption pattern (Cosmic Microwave Background page). The ESA Planck map (ESA Standard Licence, terms page **not read**) is held back until its terms are read.

---

## C. "Want to know more?" (the list grows from 7 to 18)
Each link opens in a new tab and was fetched and read. **Before the run**, only background pages are listed. Pages that state a result are listed in the field guide, after the learner has seen the results.

**Original papers (unchanged, still five):** Planck 2018 VI; Riess 2022 (SH0ES); Riess 2024 (Webb); Freedman 2024 (CCHP), now noted as "version 3, March 2025"; the Local Distance Network (2025, published in A&A 2026).

**Plain pages, before the run:**
- NASA, "The Hubble Constant and Hubble Tension" (updated August 2025): the ladder step by step. *(already there)*
- ESA, "Planck reveals an almost perfect Universe" (2013): the first Planck map. Its 67.15 is the 2013 value, not the 2018 one. *(already there)*
- ESA, "Planck's view of the cosmic microwave background" (17 July 2018, updated 2019): the oldest light and the map of its tiny temperature differences.
- NASA StarChild, "Cepheids": a short, plain page on Cepheids. It says that Henrietta Leavitt found in 1912 that the brighter a Cepheid, the longer its period.
- NASA Science, "Type Ia supernovae" (Roman mission, updated 6 December 2023): why a supernova of known brightness gives a distance.
- NASA, "Hubble and Gaia team up to fuel cosmic conundrum" (12 July 2018): parallax explained with the Moon seen from Greece. **Its numbers are 2018's** (Planck 67.0, local 73.5), so the link line says so.
- ESO Supernova Planetarium, "How astronomers measure distances": parallax, standard candles and redshift as the rungs.
- CERN, "12 steps: from idea to discovery": the plain page on sigma. It works an example with 100 expected events (so one sigma is 10) and says 5 sigma is about 3 chances in 10 million of a fluke.

**Not linked, and why:** ESA's "Measurements of the Hubble constant" chart page gives the 2018 values (73.5 and 67.4), which would only repeat the old figures; it is left out.

---

## D. "Words and formulas" box: entries to add
The box already lists the page's terms. Check, then add any that are missing: **parallax** (the small shift of a nearby star against the far background as Earth goes round the Sun; worked example with the thumb trick already in the introduction), **period-luminosity relation** (a Cepheid's slower pulse means more light, Leavitt 1912), **standard candle** (an object whose true brightness is known, so its dimness gives distance), **redshift** (light stretched by the expansion of space), **TRGB** and **JAGB** (red-giant-tip and carbon-star methods, defined in the field guide after the run, because they belong to the third method), **magnitude** (the astronomers' scale of brightness; a smaller number is brighter). No new formula is added. The sigma, Hubble-time and stretching formulas are already there.

---

## E. The field guide, after the tutor's explanation ("The Hubble tension field guide")
Opening line: "You have seen two real measurements and what sets them apart. Now meet the story around them. Dates are as of December 2026 and sit beside the figures. A label shows what kind of fact each section holds: **real measurements**, **real physics calculated with the real formula**, or **a sketch** drawn for this page. Every link opens in a new tab and was read on 8 December 2026."

**1. Myth, fact or still a mystery?** (a three-statement quiz; each card is answered by pressing a button)
- "Five sigma means the cause must be a mistake in a measurement." *Answer: not so.* Sigma counts only random chance. It says chance is an unlikely explanation. It does not say what the real explanation is. (The tutor's point 4, restated.)
- "Webb showed that the Hubble telescope's Cepheids were spoiled by crowding." *Answer: no.* Webb's measurements differed from Hubble's by −0.01 ± 0.03 magnitudes, and the authors report that crowding is rejected as the explanation, at 8.2 sigma. (Riess et al. 2024 abstract.)
- "Every team agrees the tension is real." *Answer: no.* The Chicago-Carnegie team's best value, 70.39, is called by its authors consistent with the standard model. The SH0ES team and the 2025 community report find the higher value.
- Links: NASA, "The Hubble Constant and Hubble Tension"; CERN "12 steps".

**2. Webb's check, in a picture.** Image: "Uncrowding Cepheids in the Near Infrared" (NASA, ESA, CSA, Adam Riess (JHU, STScI); Illustration: Joyce Kang (STScI), 12 September 2023). NASA's page states: "NASA images are in the public domain and available for use without restriction." We resized it and changed nothing else.
*How to read this picture.* The title reads "Uncrowding Cepheids in the near-infrared", and the galaxy behind it is NGC 5584 (Webb NIRCam + Hubble WFC3). Two rows are drawn.
- **Top row:** a drawing of the Hubble telescope, a box of blue dots (stars along our line of sight, with "Depth" marked), and on the right a pixelated grey square labelled **HST WFC3-IR** with a white circle. The Cepheid is one red dot among many stars in the box.
- **Bottom row:** the same for the Webb telescope: fewer, sharper dots, the Cepheid marked in orange, and a sharper grey square labelled **JWST NIRCam** with an orange circle.
- **Look at** the two grey squares. **What it means:** the Webb square resolves more separate points than the Hubble one, which is blurrier. **Why it matters:** this was the worry the Webb telescope was used to test: whether crowding in Hubble's pictures had spoiled the Cepheid brightness. The result of the test is in the tutor's point 5.
- *Where the real picture comes from.* *Measured:* the grey squares are from the telescopes' observations, as the picture says. *Calculated:* nothing here. *Imagined:* the boxes of dots are an illustration and not a map of real stars.
- Links: NASA, "Webb confirms accuracy of universe's expansion rate measured by Hubble, deepens mystery" (12 September 2023); NASA, "NASA's Webb, Hubble telescopes affirm universe's expansion rate puzzle persists" (11 March 2024, updated 21 September 2026), which says Webb checked about 1,000 Cepheids in five galaxies out to NGC 5468, 130 million light-years away; ESA, "Webb and Hubble confirm the Universe's expansion rate" (11 March 2024). We do not reuse ESA's phrase "less than one percent": it describes how precise the Hubble measurement is and is easily misread as the size of the tension.

**3. How far can each ruler reach?** *(Real physics: our drawing from NASA's ranges; one interactive piece)* A slider for a distance from 1 thousand to 1 billion light-years. As it moves, the rung that applies lights up: **parallax** (up to 10 thousand light-years), **Cepheids** (10 thousand to 100 million) and **Type Ia supernovae** (100 million to 1 billion). A line says which rung is the one a team would use, and which rung under it it depends on. Source note: the three ranges are the ones written on NASA's 2016 "Three steps" illustration; the parallax limits have moved since, so the figures are rough. The rung for a given distance comes from a new, tested function in `hubbleTension.ts`. Links: NASA, "Hubble and Gaia team up" (2018); ESO Supernova Planetarium.

**4. Who found what, and when.** *(A sketch: a timeline)* 1912: Leavitt's Cepheid rule (NASA StarChild). 2013: Planck's first map, H₀ 67.15 (ESA, 21 March 2013). 2018: Planck's final results, 67.4 ± 0.5 (arXiv). 2022: SH0ES 73.04 ± 1.04 (arXiv), reported by NASA on 19 May 2022 as the Hubble telescope reaching a new milestone in the mystery of the expansion rate. 2023 to 2024: Webb's two checks. August 2024: the Chicago-Carnegie program reports about 70 (updated March 2025 to 70.39). October 2025: the community report, 73.50 ± 0.81. April 2026: NSF NOIRLab announces it. Links: NASA "Hubble reaches new milestone" (2022); NSF NOIRLab, "The local universe's expansion rate is clearer than ever, but still doesn't add up" (April 2026); University of Chicago, "New Webb Telescope data suggests our model of the universe may hold up after all" (13 August 2024), which explains the red-giant (TRGB) and carbon-star (JAGB) methods.

**5. Two camps, one set of numbers.** *(Real measurements)* A small table drawn from the module: Planck 67.4 ± 0.5; SH0ES 73.04 ± 1.04; community report 73.50 ± 0.81; Chicago-Carnegie 70.39 ± 1.94 (the page's own quadrature sum of 1.22, 1.33 and 0.70, as in `hubbleTension.ts`). A line for each camp says what its own authors state: the community report's abstract gives its tension as 7.1 sigma from flat ΛCDM with Planck, SPT and ACT data and 5.0 sigma with BBN and BAO; the Chicago-Carnegie abstract calls its result consistent with the standard model. The guide says whose number is whose and does not say which camp is right. *Source note:* the 7.1 sigma is for the combined early-universe data and is not the same number as this page's sigma against Planck alone.

**6. What could explain it?** Two broad ideas, both unproven: an error nobody has found, or something missing from the standard model. NSF NOIRLab's April 2026 release names dark energy, new particles and modified gravity as ways the model could be incomplete, and says the report's authors find that a single overlooked error in the local distance measurements cannot explain the disagreement. NASA's page names early dark energy as one proposed candidate. *Source note (§29 rule 3(c)):* no plain official page that explains early dark energy could be read, so it is named and not explained, and no link is given for it. Links: NSF NOIRLab release; NASA, "The Hubble Constant and Hubble Tension".

**Open, shown at the foot of the guide in plain words:** "What this guide does not tell you: which measurement, if either, is wrong; what early dark energy is; and anything published after the sources above were read."

---

## F. Small changes to existing wording
- Status line and the tutor's closing point 9: "as of October 2026" → **"as of December 2026"**. Reason: the 2026 sources read on 8 December (NOIRLab, April 2026; NASA Webb page updated 21 September 2026) show no change to the figures. **Not checked:** later papers. If you prefer, leave "October 2026" and record that the sources were rechecked.
- The tutor's point 7 says the ACT telescope reported in 2025 that models meant to raise the early-universe value are not favoured by its data. **This sentence was not re-checked in this re-audit.** I propose either to fetch the ACT source before the build or to cut the sentence. Your call.
- The tutor's point 6 says the community report is "the 2026 community report": it is a 2025 report published in 2026. Proposed: "the community report (2025, published 2026)".

---

## G. Open items and what was not read
- **Planck image (ESA Standard Licence):** its terms page returned a 404 and was not read. Held back. The NASA/JPL graphic is used instead.
- **NGC 5584 asset page** showed no terms line, so the "Uncrowding Cepheids" image (which states NASA's public-domain line) is used instead.
- **Not found:** a stand-alone Webb picture of NGC 4258; a Hubble-tension graphic from NASA or ESA; a plain official page on early dark energy; a plain official page that explains 5 sigma for the Hubble tension in particular (CERN's general page is used).
- **Not fetched:** Symmetry magazine "Sigma" (403); the JHU press pages (403); a Carnegie page (307, no content); CERN Courier (host did not resolve). None is linked.
- **Numbers not on any page read:** SH0ES 73.04 ± 1.04 and the Webb −0.01 ± 0.03 magnitude figure appear only in the arXiv abstracts, not on NASA's or ESA's public pages. That is why the papers stay in the list.
- **Not checked:** papers later than April 2026; the page in a browser (nothing is built); narrow widths; other browsers; keyboard use; a real learner.

## Build plan once approved (one step at a time, each reported before the next)
1. Physics: `rungForDistance` and the ladder ranges in `hubbleTension.ts`, with tests.
2. Interface: the opening, the three introduction pictures, the new links, the words entries.
3. Interface: the field guide after the tutor, then the small wording changes in F.
4. Browser check. After the images are added the owner must **restart the Vite dev server and hard-reload** (new files in `public/`).
5. Specification and status updates only after the owner's review. No commit until asked.
