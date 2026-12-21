# Our Eyes in Space — Chapter 2: Chandra, Hot Gas and Mirrors Like Barrels

**Status: APPROVED by the owner on 2026-12-21 ("approved", taken with my recommendation on each of the nine decisions at the end). Build steps 1 to 3 are done (physics module; basic UI with Picture 1; Picture 2 and the second guess's mark), with the owner's later addition of 2026-12-21 (a picture and technical details in the introduction); steps 4 to 8 are not started.** Written 2026-12-21 after Chapter 1 (Hubble) was committed. Sources and gaps: `chapter-02-source-check.md` (read 2026-12-21 through a summarising tool). All learner-facing wording below is a draft for line-by-line approval (§28.1). From the first draft this specification includes a three-question tutor and a field guide, as the owner asked on 2026-12-21.

## Overview

Chapter 0 showed that the air blocks X-rays, so an X-ray telescope has to fly. This chapter asks two things about Chandra, NASA's X-ray telescope. First, **what gives off X-rays?** Gas hot enough that its particles carry the energy of an X-ray photon: millions of degrees. Second, **how do you focus X-rays?** An ordinary dish-shaped mirror fails, because X-rays go into a mirror like bullets into a wall; Chandra instead catches them at a shallow, glancing angle inside nested barrel-shaped mirrors. The learner makes two predictions, one about each, a tested model gives both numbers, a drawing lets the learner try other temperatures and other shell sizes, and the tutor explains.

## Learning Objective

After this chapter the learner can say, in their own words:
- the hotter a gas, the higher the energy of the light it gives off: gas at a few million to a hundred million degrees gives X-rays, which is why X-ray telescopes see things (such as the gas between galaxies in a cluster) that no optical telescope can;
- an X-ray photon's energy is measured in keV, and a gas at temperature T gives photons around kT (a rule of thumb, with 1 keV about 11.6 million degrees);
- X-rays are not bent or reflected by a normal mirror but only skim off a surface at a very shallow angle, so Chandra's mirrors are nested barrels, and each shell sits at a different shallow angle to the same focus.

## Physical Situation

Gas in a cluster of galaxies at about 50 million degrees (NASA/CXC), and the telescope that looks at it: four nested pairs of mirrors, 1.2 m across at the widest and 10 m of focal length, in a long oval orbit that takes it far above the air.

### Simplifying assumptions (stated to the learner)
- A gas at temperature T gives photons whose typical energy is kT. It is a rule of thumb for one number to compare, not a prediction of the whole X-ray spectrum.
- Celsius and kelvin are treated as the same at these temperatures (the 273-degree difference is far below one percent at millions of degrees).
- The grazing angle of a shell is worked out from its width and the 10 m focal length by the usual rule for this kind of mirror (angle about r ÷ 4f); it is an approximation, not Chandra's published design value.

### Not introduced
Redshift, the microwave background, how the detectors work, spectra and emission lines (the field guide may name them in one line), black holes and dark matter (named only as places Chandra looks).

## Physics Model

All in `src/physics/chandraChapter.ts`, with no React.

- **Constants:** the Boltzmann constant in eV per kelvin (8.617333 x 10^-5; to be sourced from NIST at the build step); Chandra's focal length 10 m and outer diameter 1.2 m (CXC specifications); its sharpness 0.5 arcsecond and its energy range 0.2 to 10 keV (ACIS, CXC); the speed of light and h c = 1.2398 keV·nm (already in Chapter 0's module).
- **Temperature to energy:** `thermalEnergyKeV(kelvin) = 8.617e-5 × T ÷ 1000`. For gas at 50 million degrees: **4.31 keV** (calculated). The cluster range 30 to 100 million: **2.6 to 8.6 keV**. The Sun's corona at 2 million: **0.17 keV**, a little below Chandra's 0.2 keV edge (calculated).
- **Energy to temperature:** the inverse; 1 keV is **11.6 million kelvin**; Chandra's band 0.2 to 10 keV matches **2.3 to 116 million kelvin** (calculated).
- **Wavelength of that photon:** `wavelengthFromKeV` (λ = hc ÷ E): 4.31 keV is **0.29 nm** (calculated), linking back to Chapter 0's converter.
- **Grazing angle of a shell:** `grazingAngleDeg(radiusM, focalLengthM) = (r ÷ 4f)` in radians, converted. The outermost shell (r = 0.6 m, f = 10 m): **0.86 degrees** (calculated). A shell half as wide has half the angle. A head-on angle is 90 degrees, so the real angle is about 105 times shallower.
- **Sharpness in daily life:** `widthAtDistanceMm(arcsec, distanceKm)`: 0.5 arcsecond at half a mile (0.805 km) is **1.9 mm** (calculated), to set beside Harvard's "read a newspaper from half a mile away".
- **Guess helpers:** the temperature-to-energy choices (about 0.1, 0.3, 1, 3, 10, 30 and 100 keV) and the angle choices (about 0.1, 1, 10, 45 and 90 degrees), the nearest choice to the real value on a log scale, and each guess's marker position.

## Learner Controls

- **Part 1 (fixed):** gas at 50 million degrees; the outer shell at 0.6 m radius and 10 m focal length. Two guesses, one Run.
- **Part 2 (controls, pink):** (a) a gas-temperature slider (100,000 to 1,000 million kelvin on a log scale) with jump buttons for imagined and real cases (the Sun's corona, 2 million; the cluster range's two ends, 30 and 100 million; 50 million); the readout gives the photon energy and whether it falls inside Chandra's 0.2 to 10 keV band; (b) a shell-width slider (0.2 to 1.2 m, trial values, "imagined for the question", because only the outer width is sourced). Two drawings follow them (A, a temperature-and-energy scale; B, a side view of nested shells with their angles). A note says the guesses do not change the drawings or tables but these settings do.

## Prediction Activity

**Prediction 1 (energy):** "Gas between the galaxies in a cluster is at about 50 million degrees. A typical X-ray photon from it carries about how much energy? (The unit is the keV, a thousand electron-volts; a photon of visible light carries about 2 eV, which is 0.002 keV.)" Choices: about 0.1, 0.3, 1, 3, 10, 30 or 100 keV. *The visible-light figure (green light at 550 nm is 2.25 eV) comes from Chapter 0's converter and is stated there; it gives no clue to the answer beyond the scale.*
**Prediction 2 (angle):** "An X-ray travelling along Chandra's barrel meets the mirror's surface at a glancing angle, measured from the surface. The outermost shell is 1.2 m wide and the focal length is 10 m. What is the angle? (A beam hitting head-on is 90 degrees.)" Choices: about 0.1, 1, 10, 45 or 90 degrees.

Both are guessed before Run, locked after it, with Start over always visible. **White guess marks (§14):** a white marker with a YOUR GUESS box on Picture 1's energy axis and on Picture 2's angle axis, at the chosen value, drawn only after the real marker beside it. No "right" or "wrong": the tutor marks them.

## Experiment Behavior

### Introductory text (draft; no answers given, §12)

> **Opening fact.** *Between the galaxies of a cluster lies a cloud of gas, 30 to 100 million degrees hot, that no optical telescope can see. Together, that gas weighs more than all the cluster's galaxies. Only an X-ray telescope can see it, and X-rays are so hard to focus that Chandra's mirrors look like a stack of glass barrels.* Source: Chandra X-ray Center, "Groups and clusters of galaxies".
>
> **The question.** What gives off X-rays, and how do you build a telescope that can catch them?
>
> **What you will do.** You will guess how much energy a typical X-ray photon from 50-million-degree gas carries, and the angle at which X-rays must meet Chandra's mirrors. Then you will run the experiment, compare the numbers with your guesses, and try other temperatures and shell widths yourself.
>
> **Meet Chandra.** Launched on 23 July 1999 by a space shuttle; in a long oval orbit from about 10,000 to about 140,000 km from Earth, far above the air that Chapter 0 showed absorbs X-rays; four pairs of mirrors nested inside each other, 1.2 m across at the widest, with a focal length of 10 m. Sharpness 0.5 arcsecond. *(A credited NASA/CXC picture goes here: to be chosen, see Images.)* A "Chandra in more detail" block follows the pattern of Chapter 1: size, orbit, mirrors, the iridium coating, the detectors in a line each, power and pointing only where a page was read.
>
> **Hot gas and light.** Everything gives off light, and the hotter it is the more energetic the light. Our bodies, about 37 °C, give off infrared; a few hundred degrees below zero, radio and microwaves; millions of degrees, X-rays. The reason in the page's words: the speed of the particles sets a limit on a photon's energy, and the speed is a measure of temperature. *(Chandra X-ray Center, "Another form of light".)*
>
> **Energy in keV.** An electron-volt (eV) is the energy an electron gains moving across a 1-volt battery; a keV is a thousand of them. Visible light carries about 2 eV; X-rays, hundreds to thousands of times more.
>
> **Mirrors for X-rays.** Most light bounces off a mirror, but X-rays go into an ordinary mirror like bullets into a wall, and only bounce if they skim along the surface at a glancing angle (Chandra X-ray Center). The introduction says no more than that: it gives no angle, and nothing that hints at how large the angle is, because that is Prediction 2.
>
> *Some new words:* keV, electron-volt, photon, temperature in kelvin, grazing angle, nested, focal length. Assumptions, a plain statement that predictions never change the pictures or tables, and a "Want to know more?" list (neutral before the run, more after).

### Display (Four Parts, §14)

Part 1 (amber): the two guesses, Run, Picture 1 (an energy axis, 0.01 to 1,000 keV, with the real energy of 50-million-degree gas as a cyan marker, the Sun's corona and the cluster range as grey references, and the guess as a white marker with a YOUR GUESS box) and Picture 2 (an angle axis, 0.1 to 90 degrees, the real outer-shell angle as a cyan marker, the head-on angle as a grey reference, the white guess marker). Part 2 (pink), Part 3 (teal, results), Part 4 (blue, tutor), all appearing after the first Run (the owner's rule of 2026-11-07).

### Captions (to be drafted in full at each picture's build step, to the Hubble standard)
Each picture gets "How to read this picture" with every drawn element named, three-part "look for" items, a worked moment, and a "Where the real picture comes from" line separating what was measured (the cluster gas temperature, NASA/CXC; the focal length and width, CXC), calculated here (the energies and angles) and imagined for the question.

## Results Display (Part 3)

1. **Table 1, a check-up**, with a plain reading (words such as "the same", "more", "less", never a cut-off): the energy of 50-million-degree gas (4.3 keV, calculated) against Chandra's 0.2 to 10 keV band: **inside**; the Sun's corona at 2 million degrees (0.17 keV) against the band: **just below its lower edge**; the cluster range's ends (2.6 and 8.6 keV): **inside**; the outer shell's angle (0.86 degrees, calculated) against a head-on 90 degrees: **about 105 times shallower**; Chandra's 0.5 arcsecond as a width at half a mile (1.9 mm, calculated) beside Harvard's "newspaper from half a mile away": no verdict.
2. A note under it, "What this table tells us", with what it is, what it means with the real numbers, why it matters, and how sure each number is (the rule of thumb kT is a rule of thumb; the angle is an approximation, not the published design value).
3. **Table 2 (follows the temperature and shell controls only through the trial values; if every setting is at its starting value it says "the same")**: for each of the trial settings, the energy, the wavelength, whether Chandra's band covers it, and the shell angle.
4. **The learner's predictions beside the results** (the guess only).
5. A "Where this stands" box: the two sharpness comparisons (25 times, 8 times) disagree on the sources' own pages and neither names its comparison; the temperature-to-energy link is computed here, not stated by NASA.

## Tutor (Part 4; three typed questions, then the explanation; §12, §13)

1. **Observe:** "Look at Pictures 1 and 2. Where does the cyan marker sit on each, and what is it measuring?"
2. **Compare:** names the white markers and the YOUR GUESS boxes and Table 1; says nothing is marked yet.
3. **Conceptual:** "A friend says: just make Chandra's mirror a big dish like Hubble's, and point it at the sky. What would go wrong with X-rays, and what did Chandra's designers do instead?"
4. **Explanation** (marks both guesses first, with the nearest-choice rule): (1) what gives off X-rays: temperature and photon energy, with kT worked step by step (8.617e-5 eV per kelvin × 50,000,000 = 4,309 eV = 4.3 keV) and a daily-life comparison that hotter means more energetic (a stove ring or a piece of metal glowing dull red, then orange, then white as it gets hotter; this page's own comparison, to be drafted at the build step); (2) what the cluster gas is and why it matters, from the page's own words (it outweighs the galaxies, and an optical telescope cannot see it), leaving dark-matter conclusions to the later chapters; (3) why X-rays need grazing mirrors: the bullets and wall picture, the glancing angle, the barrel shape; (4) the angle worked from r ÷ 4f with the real numbers (0.6 ÷ 40 = 0.015 radians = 0.86 degrees), and that each nested shell has its own angle but all meet at the same focus; (5) about the question asked (the dish: X-rays go in, so the mirror collects almost nothing; the barrels trade a large mirror for a long, shallow one); (6) why these shells need to be extremely smooth (the page's mountain comparison once its scale is checked); (7) how sure we are (the rule of thumb, the approximation, the two sharpness figures that disagree); (8) where next (Planck, the microwave telescope).

## Field Guide (after the explanation; the Gravity 7 standard)

1. **From temperature to X-rays (try it):** a temperature slider giving the photon energy, the wavelength and whether Chandra's band covers it, with real cases (corona, cluster gas, Cassiopeia A in its false colours by energy, 0.5 to 6 keV), and a credited Cassiopeia A picture.
2. **Barrels, not a dish (try it):** shell width against grazing angle, with a picture of the mirror assembly if its credit can be read.
3. **Chandra's story:** launch, orbit and why (above the air; the exact reasons for the shape of the orbit only if a page states them), the instruments in a line each (ACIS, HRC and the two gratings, from the specification page), the "Great Observatories" family.
4. **What Chandra found:** the cluster gas and the mass it holds, supernova remnants, matter around black holes, each tied to the existing chapters that use Chandra's results and credited to NASA/CXC.
5. **Where Chandra stands in December 2026:** "Active Mission" (NASA, 14 April 2026); the funding question, only once a dated NASA or Congressional source is read.
6. **Next.** Plus a "Where this guide comes from" note that says which sentences are the page's own.

## Links ("Want to know more?")

Before the run: Chandra 101 ("what X-rays are and why X-ray telescopes must fly"), "Another form of light" (hot things and X-rays). After the run: the telescope system page (the bullets and barrels), the specifications page, "X-ray absorption", the galaxy clusters page, the Cassiopeia A page, NASA's Chandra mission page, NASA's Imagine the Universe electromagnetic-spectrum page, and a NIST page for the Boltzmann constant if one is read. Rule 3(c) gaps recorded in the source check.

## Words and formulas (collapsed)

Photon, electron-volt and keV, wavelength and its link to energy (λ = hc ÷ E, worked: 4.31 keV is 0.29 nm), temperature in kelvin and Celsius, the rule of thumb E ≈ kT (worked: 8.617e-5 × 50,000,000 = 4.3 keV; 1 keV is 11.6 million kelvin), grazing angle, nested, focal length, the angle rule r ÷ 4f (worked for the outer shell).

## Images

Candidates, none yet chosen or downloaded (each page's credit line is read first, then the owner approves): Cassiopeia A (credit "NASA/CXC/MIT/UMass Amherst/M.D.Stage et al." read); the Perseus cluster; a picture of Chandra or its mirrors. Chandra's image policy (read 2026-12-21): "no claim to copyright is being asserted", use "in accordance with NASA guidelines", credit as given on each image's page, and no use of logos or implied endorsement; multiwavelength images may include non-NASA data, so each is checked. New files need a Vite restart.

## Required Physics Tests (`src/physics/chandraChapter.test.ts`)

Constants as sourced; `thermalEnergyKeV` for 50 million (4.31 keV), 2 million (0.17), 30 and 100 million, doubling T doubles E; the inverse (1 keV is 11.6 million K) and round trip; Chandra's band in kelvin (2.3 to 116 million) and the inside-or-outside rule at its edges; `wavelengthFromKeV` (4.31 keV is 0.29 nm, and agrees with Chapter 0's converter); `grazingAngleDeg` (0.86 degrees for r = 0.6, halving for r = 0.3, 90 degrees is about 105 times larger); `widthAtDistanceMm` (0.5 arcsecond at 0.805 km is 1.9 mm); the guess helpers (nearest choice, marker position, a different guess gives a different position); nothing in the introduction's data gives either answer.

## Decisions Needing Human Review

1. **The rule of thumb E ≈ kT.** No official page states the link in keV; it is standard physics, computed here and labelled "this page's own". Recommended: use it, say so on the page, and fetch a NIST page for the constant. Alternative: skip the keV and temperature link and make the first prediction about Chandra's band instead.
2. **The grazing angle from r ÷ 4f** (about 0.86 degrees for the outer shell) is an approximation, not Chandra's published value, and no page read gives the real angles. Recommended: before building, fetch the Chandra Proposers' Observatory Guide for the published angles; if they differ noticeably, use the published ones. Alternative: drop Prediction 2 and use Chandra's sharpness (0.5 arcsecond, as a width at half a mile) as the second prediction.
3. **The two sharpness comparisons disagree** (25 times sharper on Harvard's pages, 8 times on NASA's), and neither says what it is compared with. Recommended: show both with no verdict in "Where this stands", as with Hubble's 40,000.
4. **Two predictions**, one about energy and one about angle (as for Hubble). Recommended: two.
5. **The pictures:** Cassiopeia A, the Perseus cluster and a Chandra picture, each after its credit is read. Approve the choice at the build step.
6. **Funding and the orbit's reason:** only what a dated page states. Recommended: say "Active Mission (NASA, 14 April 2026)" and leave the funding question and the reasons for the oval orbit out until a source is read.
7. **The conceptual question** (the Hubble-style dish) and its answer.
8. **The opening fact** (the cluster gas that outweighs the galaxies) and the daily-life comparisons (bullets and a wall, from Chandra's own page; a glowing stove ring for temperature, this page's own).
9. **The smoothness comparison** (a mountain under two metres) is held back until the scale it is quoted at is read.

## Build Order (once approved; one step at a time, §6)

1. Physics module and tests. 2. Basic UI: chapter, introduction (with "Chandra in more detail"), Words box, links, Part 1 with Picture 1, and the registration in `src/App.tsx`. 3. Picture 2 and both guesses' marks. 4. Part 2 with Drawings A and B. 5. Part 3 with the reading guide. 6. The tutor (three questions) and the chapter summary. 7. The field guide with its pictures. 8. Complete-flow check and review. Each step is checked in a browser at a narrow and a wide width (a swipe hint under any wide table), tested, reported, and stopped.

## Success Criteria

Physics and render tests pass; `tsc --noEmit -p tsconfig.app.json`, `npm run build` and the full suite pass; the page is checked in a browser; the owner has reviewed the wording and the finished page.

## Explicit Exclusions

No spectrum fitting, no detector physics, no redshift, no black-hole or dark-matter results beyond naming where Chandra looks, no claim that the energy of a photon is exactly kT, no use of an image whose credit has not been read.

## Changes made after the follow-up sources were read (2026-12-21, applied at approval; the owner should see them)

The follow-up fetch asked for in Decision 2 found the Chandra Proposers' Observatory Guide (POG) and NIST. The model therefore uses the more exact published numbers, and four numbers in this specification change:
- **Focal length 10.070 m and outer diameter 1.23 m** (POG Table 4.1), not the rounded 10 m and 1.2 m. The questions and the page still say "about 1.2 m" and "about 10 m"; the results use the exact values.
- **The outer shell's grazing angle is 0.875 degrees** (r = 0.615 m, f = 10.07 m), not 0.86, and it is **about 103 times shallower** than head-on, not 105. The nearest choice for Prediction 2 is still "about 1 degree".
- **The cross-check:** the POG gives no grazing angle, but it gives the hyperboloids' exit-cone angles (3.42 to 3.50 degrees for the outer pair). Divided by four, they give 0.855 to 0.875 degrees, which agrees with r ÷ 4f to within about 2 percent; the division by four is this page's own inference and is labelled so. Decision 2's condition ("if they differ noticeably, use the published ones") is not triggered.
- **Part 2's shell control uses the four real shells** (1.23, 0.99, 0.87 and 0.65 m, as buttons) as well as the trial slider, so the shells are no longer only "imagined". Each real shell's angle: 0.875, 0.704, 0.616 and 0.462 degrees (calculated).
- **Decision 9 (the smoothness comparison):** both pages print "Imagine making the surface of the Earth so smooth that the highest mountain was less than two meters (78 inches) tall!" The page may quote that sentence as printed and must not say what size the mirror is scaled to.
- **The orbit:** the POG gives the period, 63.5 hours, and says radiation is high near perigee (a working altitude of about 60,000 km). It does not say why the orbit was chosen, so the field guide says the first and leaves the second out (Decision 6).
- **The sharpness comparisons** (Decision 3) are unchanged: still two, still disagreeing, no verdict.

## Implementation Notes

**Build step 1 (2026-12-21): the physics module and tests. Committed (`f6f7ffc`).** New `src/physics/chandraChapter.ts` and `src/physics/chandraChapter.test.ts` (19 tests, all passing; type check clean). The module holds the constants with their sources (NIST's Boltzmann constant, the POG's focal length and four shell widths and exit-cone angles, the specifications page's 0.2 to 10 keV and 0.5 arcsecond), `thermalEnergyKeV` and its inverse, Chandra's band as gas temperatures (2.3 to 116 million kelvin), `bandPlace` (edges count as inside), `wavelengthNmFromKeV` (the same conversion as Chapter 0), `grazingAngleDeg` and `shellGrazingAngleDeg`, the cone-angle cross-check, `shallowerThanHeadOn`, `halfMileWidthMm` (1.95 mm), the seven energy and five angle choices, the guess markers, `chandraNumbers()` and `markGuesses()`. It reuses `nearestChoiceId`, `compareValues` and `widthAtDistanceMm` from the Hubble module. The check-up rows and the trial-values table are left for build step 5. **Not done:** everything from step 2 on (no interface, no registration in `src/App.tsx`).

**Build step 2 (2026-12-21): the basic UI. Not committed.** New `src/components/ChandraChapterExperiment.tsx` (the introduction with the hook, "Meet Chandra", "Chandra in more detail", "Hot gas and light", "Energy in keV", "Mirrors for X-rays", assumptions, the neutral links and the Words box; Part 1 with both guesses, Run, Start over and Picture 1), `ChandraChapterPictures.tsx` (Picture 1, `PictureEnergy`, and its caption) and `ChandraChapterWordsBox.tsx`; the chapter is registered in `src/App.tsx` (appended at the end of `chapters`, group "Our Eyes in Space", with a draft summary and "What's next"). `chandraChapter.ts` gained `visibleLightEnergyKeV()` (2.25 eV, by Chapter 0's conversion). Tests: 18 render tests in `ChandraChapterExperiment.test.tsx` and 20 physics tests; the full suite (255 files, 7,722 tests), the type check and `npm run build` pass. **Differences from the specification (for approval):** (1) Picture 1's axis runs from 0.001 keV (not 0.01) so that visible light (0.00225 keV) can be drawn for scale; (2) Chandra's own 0.2 to 10 keV range is held back from the introduction and Picture 1 (it would narrow the guess) and shown in the results; (3) "Chandra in more detail" gives only what a page read states (mirrors, detectors, sharpness, orbit); power and pointing are left out because no page was read; (4) a temporary "Build note" appears after the run and is removed when the chapter is finished; (5) the Words box shows the outer shell's angle (0.875 degrees) after the run, though Picture 2 does not exist yet. **This page's own comparisons, flagged on the page:** Chandra's farthest distance as "more than a third of the way to the Moon" (140,000 km against about 384,000 km) and the gratings spreading X-rays "the way a prism spreads light". **Checked in Chrome** (localhost:5173): the chapter appears third in the group; the guesses, Run, the locked note, Start over, Picture 1 with its YOUR GUESS box and the real marks, the links after the run and the build note; two display faults found and fixed (the axis title sat under a dashed line; "kev" for "keV"); at about 560 pixels wide the page does not scroll sideways, but the picture's own text is small (as for the other pictures in the group). **Not checked:** dark mode, other browsers, every guess combination, the Part 1 lead at a wide width after the last edit.

## Owner's addition (2026-12-21): an image, more details and technical specifications in the introduction

**Request.** The owner asked for an image in the introduction, more details and tech specs. Wording, image and table were shown and approved ("approved, go ahead and build it"). Built in one step; not committed.

**The image.** `public/images/our-eyes-chandra/chandra-spacecraft-labeled.jpg`, from the Chandra X-ray Center's "Artist's Illustrations" page (`chandra.harvard.edu/resources/illustrations/craftIllustrations.html`), item 4, the labelled version. Credit as printed: "Illustration: NGST & NASA/CXC" (NGST is Northrop Grumman Space Technology, the spacecraft builder). The page prints no terms of its own; it links to the Center's image-use policy (`chandra.harvard.edu/photo/image_use.html`, revised 17 June 2025, read: no copyright claimed, use under NASA guidelines, credit as given on each image's page, no logos or endorsement). The original file, 765 × 417 pixels, was downloaded, checked as a real JPEG and viewed; no change was made to it. It sits after "Meet Chandra", with a caption, the credit, links to the page, NASA's guidelines and the policy, and a "Where the real picture comes from" line (an artist's illustration; nothing in it calculated by this page). Other candidates, not used: the painted "Chandra Spacecraft" poster (NASA/CXC/NGST); the illustration with Earth, whose caption gives a 64 h 18 min period and a 16,000 km perigee, which conflicts with the 63.5 h and 10,000 km used here; the STS-93 deployment photographs (credit "Photo: NASA", not opened); the mirror-fabrication photographs, four of which are credited to Eastman-Kodak or Raytheon and may carry their own copyright.

**"Chandra at a glance" (a 13-row table, replacing the short "detectors" paragraph).** Launch (Columbia, a few hours to release, two upper-stage burns and five engine burns to the final orbit); length and width; mass; orbit and period; power; pointing; communications; temperature; effective area; ACIS; HRC; gratings; how long it has worked. Each row has its source. Data: `CHANDRA_TECH` and helpers in `src/physics/chandraChapter.ts`. **Choices where the pages differ:** the power (the 2008 specifications page says 2,350 W for the arrays; the 2026 spacecraft page says about two kilowatts, which is used, with the older figure stated); the mass (4,800 kg on the specifications page, a "dry" mass of 4,790 kg in the guide, both given); the apogee (140,161 km on the specifications page, 140,000 km on the "Top 10 facts" page; 140,000 is used); NASA's bull's-eye comparison (3 mm at 1 km) is turned into about 0.6 arcsecond, worked out for this page, and the older page's 0.25 arcsecond stability is not used. **This page's own:** the sheet of A4 paper (400 cm² is 0.64 of a sheet), the 71 °F as about 22 °C, the prism comparison for the gratings, "about 27 years", and the angle that goes with the bull's-eye; all flagged under the table. **Left out on purpose (§12):** every camera's and grating's energy range (ACIS 0.2 to 10 keV, HRC 0.08 to 10 keV, the gratings' ranges), and the shells' angles; tests check none appears in the introduction.

**Also added:** five Words-box entries (reaction wheel, CCD, effective area, Deep Space Network, grating), named in the "Some new words" line; two plain links before the run (the Center's "Chandra Spacecraft", revised 3 December 2026, and "The Facts Behind the Top 10 Facts"); and a swipe hint under the table.

**Sources (read 2026-12-21 through a summarising tool; chapters 6 to 9 of the guide reached the reader only in part, the rest as a summary).** Observatory Guide chapters 2, 3, 6, 7; the Center's specifications page (revised 2008), "Chandra Spacecraft" (revised 3 December 2026), "Top 10 facts" (no date shown), "Telescope System" (2012); NASA's Chandra page (updated 14 April 2026). A summary figure for ACIS energy resolution disagreed with the verbatim tables and was not used. **Not fetched:** the guide's chapter 5 (pointing), the Center's deployment and science-instruments pages, NASA's spacecraft-and-instruments page.

**Tests added.** Physics (6): the figures as stated, the bull's-eye angle (0.62 arcsecond) and its inverse, 400 cm² against A4, the Fahrenheit conversion, the whole years since launch, and no energy range or angle among the facts. Render (6): the picture, its credit and size, the file's JPEG header, the table's rows and sources, the swipe hint, the held-back ranges, and the new words and links. 50 tests pass in the two Chandra test files; the full suite (255 files, 7,735 tests), the type check and `npm run build` pass. **Checked in Chrome** (localhost:5173, wide window): the picture loads at 765 × 417 with its labels readable, the 13-row table reads cleanly, and no script error was caught. **Not checked:** a phone-width window (the window did not resize in time), dark mode, other browsers.

**Build step 3 (2026-12-21): Picture 2 and the second guess's mark. Not committed.** `PictureAngle`, `pictureAngleCaption` and `degreesText` in `ChandraChapterPictures.tsx`; `ChandraChapterExperiment.tsx` now runs in two stages (Picture 1, then Picture 2), the run line and the completion line name both pictures, and the build note no longer mentions Picture 2. **Picture 2:** a log scale of angles from 0.1 to 100 degrees (shallow to the left), the outermost shell's angle as a cyan diamond (0.875 degrees, calculated here from its published width and the published focal length, labelled "about 103 times shallower than head-on"), a narrow cyan band for the cross-check (the published exit-cone angles divided by four, 0.855 to 0.875 degrees, this page's own inference), a grey diamond for head-on at 90 degrees, and the white YOUR GUESS box and arrow above the axis at the chosen angle (a different guess draws at a different place; the real marks do not move). The caption names every element, works r ÷ 4f step by step (0.615 ÷ 40.28 = 0.0153 radians = 0.875 degrees), gives three three-part look-fors, and a "Where the real picture comes from" line that says what is stated (the guide's Table 4.1), calculated, inferred and imagined, with no verdict. The other shells' angles are left for Part 2. **Tests:** 11 new render tests (29 in the file); the full suite (255 files, 7,740 tests), the type check and `npm run build` pass. **Checked in Chrome** (a window about 455 pixels wide, so a narrow view): the two-stage run, both pictures, both white guess boxes, the real marks, no script error, and the picture's labels do not overlap (read from a zoomed view); the picture's own text is small at that width, as for the other pictures in the group. **Not checked:** a wide window in this pass, dark mode, other browsers, every guess combination.

