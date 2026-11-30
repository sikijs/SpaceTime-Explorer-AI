# Draft wording: Cosmology 5 (Dark Energy), added detail (Gravity 7 standard)
Date: 2026-11-30 | Status: **Approved 2026-11-30 ("go ahead with the draft") and built; the finished page approved the same day.** Differences from this draft, as built: the picture's second look-for item (single stars cannot be seen at that distance) was wrong, because Hubble resolved Cepheids out to 65 million light-years, so it now says what the dust band means (from ESA/Hubble); the Nobel sentence in point 8 was dropped (point 4 already has it); the three new after-run links appear after the first Run with the other result-revealing links, not after the tutor; the point 10 sentence about "the pictures look the same" was removed and replaced by the matching-band test (0.685 is inside it). Follows `05-enrichment-gap-report.md`; the owner answered "all defaults" to its seven decisions.

Scope (decision 7): introduction, tutor and links only. No physics change except one small tested function (point 9). The specification, `DEVELOPMENT-STATE.md` and commits wait until the owner has reviewed the built page.

## 0. Source work (G4, G5), done 2026-11-30
All 17 existing links and the new pages were re-read live by four helper agents (their fetch tool returns a small model's extraction). **The facts that change or add wording were then checked a second time against the raw page text by me**, marked **[raw]**.

**Every existing claim was supported. Differences to fix:**
| Item | Page says | Fix |
|---|---|---|
| The Academy's "roughly 75 percent" (Royal Swedish Academy link text) | "dark energy constitutes about three quarters of the Universe" **[raw]** | Link text says "about three quarters" |
| ESA Euclid link text: "a constant property of empty space" | "it is an intrinsic property of the vacuum" **[raw]**; the page also describes Einstein's cosmological constant | Link text says "an intrinsic property of the vacuum" |
| Phillips (Cosmic Times 1993) | "**some** brighter Type Ia supernovae fade more slowly over the first 15 days" | The introduction's "a slightly brighter one fades more slowly" becomes "some brighter ones fade more slowly" |
| Chandra | a white dwarf passes 1.4 solar masses by taking matter from a companion **or by merging with another white dwarf** | Introduction adds "(or by merging with another white dwarf)" |
| NASA Webb and Hubble page | "Type Ia supernovae are so bright they are used to measure cosmic distances far beyond the range of the Cepheids" | Quote the whole sentence if quoted at all |
| Hubble Key Project page | dated 25 May 1999 | Link text says "(1999)", so the Cepheid figures are not read as current |
| NASA's four ideas | the fetch returned the four headings only (Vacuum Energy, Quintessence, Space Wrinkles, A Flaw in General Relativity); the page's own explanations were not returned | Tutor point 5 stays as it is, as a paraphrase of the four headings; logged in "Open" |
| Riess 1998 | "10% to 15% farther than expected in a low mass density (Ω_M = 0.2) Universe **without a cosmological constant**" | Already handled in the Results note; used the same way in new point 8 |

**New facts read (all from live pages):**
- *NASA, "What is Dark Energy?" (updated 12 Aug 2026)* **[raw]**: "Nine billion years after the universe began, its expansion started to speed up, driven by an unknown force that scientists have named dark energy."
- *NASA, "Hubble Finds Evidence for Dark Energy in the Young Universe" (16 Nov 2006, updated 20 Mar 2025)* **[raw]**: "the expansion rate of the cosmos began speeding up about five to six billion years ago."
- *Berkeley Lab, 17 Dec 1998* **[raw]**: the Supernova Cosmology Project "has fully analyzed the first 42 out of the more than 80 supernovae it has discovered"; distant supernovae "place them significantly farther away than would be expected from their redshifts". Its 2007 anniversary article says "a total of 40" by the January 1998 announcement (**the two Berkeley Lab pages differ**, 40 and 42; the 1999 paper's title says 42; I use "42" only with the paper and say "more than 40" otherwise).
- *Riess 1998 abstract*: 16 high-redshift and 34 nearby supernovae.
- *Royal Swedish Academy* **[raw]**: Perlmutter, Schmidt and Riess; "In 1998, cosmology was shaken at its foundations as two research teams presented their findings."
- *CfA, Leavitt (28 Dec 2021)* **[raw]**: Leavitt "determined there was a direct relationship between the period of a star's dimming and the star's intrinsic brightness."
- *ESA/Hubble copyright page*: "ESA/Hubble images, videos, and web texts are released under Creative Commons Attribution 4.0 International (CC BY 4.0)"; the full credit must be shown, unaltered and readable. (The licence is on this page, not on the picture's own page.)

**Source gaps that stay open (searched again):** no plain official page says whether dark matter and dark energy share a source (NASA: "completely separate" is the extractor's phrase and is not used); "billions of Suns" for a Type Ia: NASA says supernovae in general are "billions of times as bright as the Sun" but not Type Ia specifically, so the page keeps it out; no plain official page gives a published deceleration number or the size of the 1998 dimming (an "about 0.25 magnitudes" figure was seen in a search snippet only and is **not used**); no ESA, STScI, ANU or Carnegie page on the 1998 discovery was found (the Berkeley Lab and NASA pages above are the plain official ones); no NASA, ESA or Carnegie page on Leavitt (the Harvard-Smithsonian CfA page is an official observatory page, offered below).

## 1. Introduction picture (G1, decision 2)
**Picture:** *Supernova 1994D*, Hubble Space Telescope, in the galaxy NGC 4526. I viewed it: a spiral galaxy seen edge-on, with a dark dust lane across a glowing centre, and one bright star-like point with four spikes at the lower left, which is the supernova. Nothing in it shows dimming, distance or acceleration, so it is safe before the run (§12). Placed after "The standard candle used here" and before "The two ideas put together".
- Page: https://esahubble.org/images/opo9919i . Date on the page: 25 May 1999. File: the "screensize" JPEG (1280 × 1280, 134 KB), saved as `public/images/cosmology-darkenergy/sn1994d-opo9919i.jpg`.
- Credit line, unaltered: **NASA/ESA, The Hubble Key Project Team and The High-Z Supernova Search Team.** Licence: CC BY 4.0, link to https://esahubble.org/copyright/ . The ESA/Hubble logo is not used.

**Caption (draft):**
> **A real Type Ia supernova beside its home galaxy.** This Hubble picture shows the galaxy NGC 4526, about 50 million light-years away, seen from the side as a flat disc with a dark band of dust across it. The bright point with four spikes at the lower left is not a star in our own sky. It is **supernova 1994D**, a Type Ia explosion inside that galaxy. The four spikes are an effect of the telescope's mirror, not part of the explosion.
> **Look at** the supernova and the glowing centre of the galaxy together. **What it means:** a single exploding white dwarf shines about as brightly as the combined light of billions of stars in its galaxy's glowing centre. [**Decision A below**: this sentence has no source I read; I propose to delete it and say only "the supernova is as easy to see as the galaxy's own glowing centre", which the picture shows.] **Why it matters:** this is the kind of event the experiment uses as a "standard candle". Because it is so bright, it can be seen across huge distances, which is what lets astronomers measure the stretching of space far back in time.
> *Where the real picture comes from:* **measured**, a photograph taken by the Hubble Space Telescope in 1994, released by ESA/Hubble in 1999. Nothing in it was calculated here. The distance (50 million light-years) is ESA/Hubble's figure for NGC 4526.
> *Image credit:* NASA/ESA, The Hubble Key Project Team and The High-Z Supernova Search Team. Licence: Creative Commons Attribution 4.0 (ESA/Hubble).

(The "taken in 1994" detail is the supernova's name; the page gives only the 1999 release date, so the caption will say "released in 1999" and drop "taken in 1994" unless you want the name explained.)

## 2. Small fixes to the introduction (from section 0)
- "a slightly brighter one fades more slowly over its first two weeks or so" → "**some** brighter ones fade more slowly over their first two weeks or so (Mark Phillips found this in the early 1990s, NASA's Cosmic Times)". [The 1993 page gives the 15 days; "early 1990s" is the page's own date.]
- "until it passes a limit of about 1.4 times the mass of our Sun" → add "**or until it merges with another white dwarf**" before "can no longer hold itself together" (Chandra).
- "Cepheids: almost 800 in 18 galaxies out to 65 million light-years" keeps its figures; the link text says "(a 1999 NASA article)".

## 3. Tutor: replacement of point 8 and new points 8 to 11
Points 1 to 7 stay. Old point 8 ("Not covered here") becomes point 12 and is corrected.

> **8. The two teams of 1998.** Two groups of astronomers, working separately, were each measuring distant Type Ia supernovae in the 1990s: the **Supernova Cosmology Project**, led by Saul Perlmutter, and the **High-Z Supernova Search Team**, led by Brian Schmidt and Adam Riess. Each had a reason to expect the supernovae to look a certain brightness for their distance in a universe where gravity is slowing the expansion. Both found them **dimmer**: NASA says the explosions "were dimmer than expected", and Berkeley Lab's 1998 report says they were "significantly farther away than would be expected from their redshifts". How much farther? The High-Z team's paper (16 faraway supernovae with 34 nearby ones for comparison) found the distances were on average **10 to 15 percent farther than expected in a low-density universe with no cosmological constant**.
> *A headlight example with numbers.* Suppose you expect a car to be 100 metres away, but its headlights look as dim as a car 115 metres away. By the inverse-square rule, brightness is (100 ÷ 115)² = 0.76 of what you expected, so about **24 percent dimmer**; at 110 metres it is (100 ÷ 110)² = 0.83, about **17 percent dimmer**. A distance only 10 to 15 percent too far makes a supernova look noticeably dimmer.
> Remember that this page compares with a universe of matter only, which is a different yardstick from the paper's, so the two percentages are not meant to match. The Supernova Cosmology Project's paper (1999) used 42 supernovae and found that the matter share of a flat universe is 0.28. The 2011 Nobel Prize in Physics went to Perlmutter, Schmidt and Riess for the discovery, which the Royal Swedish Academy describes as "the discovery of the accelerating expansion of the Universe through observations of distant supernovae".
>
> **9. When did the speed-up start?** NASA says: "Nine billion years after the universe began, its expansion started to speed up". The universe is about 13.8 billion years old, so that was about 4.8 billion years ago (our subtraction, not NASA's). An older NASA page on Hubble's 2006 supernovae says "about five to six billion years ago", so the sources give a **range, not a single date**. In this page's model with a 70 percent share, the switch happens when light left at redshift **0.67** (calculated here, from the model's own formula: the slowing and the speeding up balance when (1 + z)³ = 2 × 0.70 ÷ 0.30 = 4.67, and 4.67 raised to one third is 1.67). That means the faraway supernova in Picture 1 (redshift 0.8) sent its light **before** the switch, and the nearer two (0.5 and 0.2) **after** it. [It is a calculation inside a simplified model, so the page says "in this model" and does not compare the 0.67 to any published redshift: no plain official page gives one.]
> *Everyday picture:* a car that is braking, then the driver presses the accelerator. The speedometer reading falls, reaches a lowest point, then rises. The moment the reading stops falling is the switch, not the moment the car is moving fastest.
>
> **10. How sure is the 70 percent?** Not very: it is a rounded number. NASA gives "approximately 68.3 to 70%", and its "Building Blocks" page says 68. The Planck satellite's 2018 analysis gives a matter share of 0.315 ± 0.007, which for a flat universe leaves 1 − 0.315 = **0.685, or about 68.5 percent, for dark energy** (our subtraction; the Planck abstract does not state 0.685). The page's 70 percent sits at the top of NASA's range, 1.5 percentage points above 68.5. This page counts a share as matching the best fit when its brightness at redshift 0.5 is within 5 percent of the best fit's (about 66 to 74 percent, this page's own rule), and 68.5 is inside that band. [To be checked against the module before it is built; the "does not depend on the exact number" conclusion is not claimed.] Whether the number is the same at all times is a separate question that DESI's 2025 result (point 5) is testing.
>
> **11. Where to go next.** Cosmic Horizons 1 asks why two ways of measuring the expansion rate today disagree. Cosmic Horizons 2 asks whether dark energy changes with time. Cosmology 6 puts the whole expansion history together to ask how old the universe is, and Cosmology 10 asks how it might end. This page used none of their results.
>
> **12. Not covered here** (corrected): what dark energy is (an open question), radiation in the early universe, curved universes, and how real supernova data are corrected for dust and for small differences between supernovae. Remember that this experiment used a flat universe, a constant dark energy and perfectly equal supernovae, and that the best fit is a model, not raw data.

Notes on the tutor:
- **Point 4's Nobel quotation** stays as a quotation of the **motivation sentence only**, credited to the Royal Swedish Academy of Sciences (kva.se), which is a short descriptive phrase and not reproduced prize text; it now also names the three laureates. **Decision B below** if you would rather paraphrase.
- Points 8 to 10 appear only in the "explained" step, after the guesses are marked (§12). Point 8's "dimmer" is fine there. Nothing is added to the observe, compare or conceptual questions.
- Every number for points 8 to 10 comes from one new tested function in `darkEnergyExperiment.ts` (below), never typed in the interface.

## 4. Links (G8, decision 6)
**Before the run (neutral background, two added):**
- **ESA/Hubble: Supernova 1994D** (https://esahubble.org/images/opo9919i): the picture's own page, with its credit. *Read.*
- **Harvard-Smithsonian CfA: Remembering Henrietta Swan Leavitt** (https://www.cfa.harvard.edu/news/remembering-astronomer-henrietta-swan-leavitt): how Leavitt found the link between a Cepheid's pulse and its true brightness. *Read; an official observatory page, not NASA or ESA.*

**After the tutor (after the run, as with the other result-revealing links), three added:**
- **Berkeley Lab: Supernova Cosmology Project, "Breakthrough of the Year" (1998)** (https://www2.lbl.gov/supernova/): the first team's own press release, written the month Science magazine named the result the year's top advance. *Read; a 1998 press release (42 of more than 80 supernovae).*
- **Berkeley Lab: Dark energy's 10th anniversary** (https://www2.lbl.gov/Science-Articles/Archive/sabl/2007/Nov/darkenergy1.html): how the January 1998 announcement happened. *Read; it says "a total of 40" supernovae, which differs from the 1998 page's 42; the page quotes no count from it.*
- **NASA Hubble: evidence for dark energy in the young universe (2006)** (https://science.nasa.gov/missions/hubble/hubble-finds-evidence-for-dark-energy-in-the-young-universe/): the page that says the expansion "began speeding up about five to six billion years ago". *Read.*

(Left out: NASA's "Imagine the Universe" ten-year page, because the extractor gave its date as "October 2006" and it has a "Reiss/Perlmuter" typo risk; it is offered if you want it once the date is read.)

Link text corrections: the Royal Swedish Academy entry now says "about three quarters of the Universe"; the Euclid entry says "an intrinsic property of the vacuum"; the Hubble Key Project entry says "(1999)".

## 5. Words and formulas (new entries)
- **Supernova Cosmology Project, High-Z Supernova Search Team**: the two teams that found, in 1998, that distant Type Ia supernovae look dimmer than a slowing universe predicts.
- **Switch redshift**: formula held until after the run: z_switch = (2 × share ÷ (1 − share))^(1/3) − 1. Worked: share 0.70 → (2 × 0.70 ÷ 0.30)^(1/3) − 1 = 4.67^(1/3) − 1 = 0.67.

## 6. Physics module (one function, tested)
`switchRedshift(darkEnergyFraction)` returns (2Λ ÷ (1 − Λ))^(1/3) − 1 (0 for Λ = 1/3, 0.671 for Λ = 0.7, `NaN`-safe for Λ ≥ 1). Tests: it is 0 at one third (matches the existing `zeroCrossingShare`); about 0.671 at 0.7; the deceleration parameter at that redshift is 0 (checked against the model's own E(z)); it grows with the share. A second tiny function, `percentDimmerAtDistanceRatio(1.10 / 1.15)` giving 17 and 24 percent, for point 8. The existing 43 tests, the 70 percent and every picture stay unchanged.

## 7. Decisions needed from the owner ("all defaults" is valid)
- **A. The supernova-against-galaxy sentence in the caption.** I found no source for "as bright as billions of stars". *Default:* delete it and say only what the picture shows.
- **B. The Nobel motivation quotation in tutor point 4.** *Default:* keep the one short motivation sentence, credited, and add the three names (it is the Academy's own announcement page, not the prize site); or paraphrase.
- **C. The "about 4.8 billion years ago" subtraction and the 0.67 model redshift in point 9.** *Default:* keep both, labelled as our own calculations, with NASA's 9 billion and 5 to 6 billion as the published figures.
- **D. The two links before the run (picture page, Leavitt).** *Default:* add them. The CfA page is an official observatory page but not NASA or ESA.
- **E. The NASA "ten years of dark energy" page.** *Default:* leave out until its date is read.
- **F. The chapter summary in `App.tsx`** says "about 70% of the universe's energy today". *Default:* leave it (the page keeps 70 as its rounded value, disclosed in the check-up), and report it in the review.

## 8. Not checked
Not built, not viewed in a browser, no tests run. The 1.67 and 0.67 are my arithmetic and have not yet been run through the module. The "about 17 and 24 percent dimmer" figures are my arithmetic. The tutor's old point 5 still paraphrases four ideas whose explanatory text was not read. Berkeley Lab's two pages disagree on 40 and 42; neither is used as a count of the combined teams. The claim that the High-Z team led by "Brian Schmidt and Adam Riess" rests on the Berkeley Lab 2007 page (Schmidt) and NASA's page (Riess); the Academy's page names all three.
