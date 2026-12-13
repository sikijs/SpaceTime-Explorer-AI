# Draft wording: Gravity and Curved Spacetime Experiment 5, field guide ("what curves spacetime")
Date: 2026-12-13 | Status: **BUILT on 2026-12-13 on the owner's "all defaults" (all eight decisions on their defaults); committed `e469d89` (code); the specification ("Audit Update: field guide") and `PROGRESS.md` updated 2026-12-13; wording not yet approved line by line (§28.1).** Built: `distanceFalloff`, `weighEarthFromMoonOrbit`, `clockHeightCheck` and a facts table in `spacetimeCurvatureSourceExperiment.ts` (9 new tests), `SpacetimeCurvatureSourceFieldGuide.tsx` (our own diagram, no copied image), wired after the tutor's explanation, 9 new render tests. **Changes from this draft made at the quote re-check and the build:** NASA's Moon fact sheet itself prints "Recession rate from Earth (cm/yr) 3.8" and the International Laser Ranging Service says the recession "is caused by tidal dissipation in the Earth-Moon system" (this closes gap 4); the fact sheet's period row is called "Revolution period"; the guide does not claim why the Moon is locked (only that all large moons are); a clock-height check was added (g × h ÷ c² for 33 cm gives 3.6 × 10⁻¹⁷, which is NIST's 90 billionths of a second over 79 years to within 2 percent). Third experiment of Step 10 of the clean-up plan (field guides for the 43 chapters that lack one; one experiment at a time; Gravity 3 and 4 are done, `470a2ec` and `069b35a`). Pattern: Gravity 3's and 4's nine-section guides and the Gravity 7 standard.

## 0. What this adds, and what it leaves alone
- **Adds** one field guide, "The what-curves-spacetime field guide", shown after the tutor's explanation (so nothing in it gives away the four predictions, §12), and a short "Going further" list of links.
- **Leaves alone:** the introduction, Parts 1 to 3, the Words and formulas box, the tutor's eight points (including point 8, the Sun and the Moon, with its tidal and time-dilation numbers, which the guide refers to and does not repeat), every existing number and the physics.
- **New physics-module numbers:** two tested functions: how each effect falls away with distance (section 2's diagram) and a "weigh the Earth from the Moon's orbit" worked example (section 4). Everything else is quoted from a page that was read.
- **A limit that applies to the whole guide:** every page below was read through a summarising fetch tool (two Einstein Online and Stern pages partly through the raw text). **Every quoted fragment must be re-checked on the live page before it is printed** (the first step of the build). No source gives reuse terms for its images, and **Einstein Online's copyright policy says reprinting its texts needs a request**, so **no image or text is copied** from any source.

## 1. Where each claim comes from (read status, 2026-12-13)
| # | Source (official) | What it gives the guide | Read | Notes |
|---|---|---|---|---|
| H1 | NASA (D. P. Stern), "Newton's theory of 'Universal Gravitation'" (pwg.gsfc.nasa.gov/stargaze/Sgravity.htm; last updated 13 October 2016, "kept online for archival purposes") | "inverse square of the distance"; the Moon at about 60 Earth radii feels a pull "60² = 3600 times weaker" | Partly raw text, partly summary | The page never says "double the distance, a quarter of the pull": **the guide derives that from the formula and says so.** An archived page; the exponent prints as "60 2" in the text extraction. |
| H2 | NASA, "Chapter 3: Gravity & Mechanics" (updated 16 January 2025) | "Since its effect decreases in proportion to distance squared, it never quite disappears completely." | Summarised | |
| H3 | NASA Space Place, "What Is Gravity?" (updated 17 December 2020) | "Objects with more mass have more gravity."; "Gravity also gets weaker with distance." | Summarised | |
| H4 | NASA, "Black Holes" (science.nasa.gov/universe/black-holes/; updated 17 November 2026), "Fact #08: Gravity's the same" | replacing the Sun with a black hole of the same mass: the planets "would stay in their orbits" | Summarised | Credit "NASA, ESA, CSA, Ralf Crawford (STScI)" on the artist's concept: not copied. |
| H5 | NASA Imagine the Universe, "Black Holes" (updated 23 September 2021) | "If our Sun was suddenly replaced with a black hole of the same mass, Earth's orbit around the Sun would be unchanged."; the Sun's Schwarzschild radius "would be 3 km" | Summarised | Dated; used only to support H4. |
| H6 | Einstein Online (Max Planck), "Mass and more" (Markus Pössel, 2005) | "all kinds of energy contribute equally to an object's gravity"; the inner pressure of matter is a further source, but "the contribution of pressure to gravity is undetectably small" in most situations, "throughout the solar system" | **Read in full (raw text)** | **Important for wording: the pressure effect matters only for very compact stars and dark energy, not for ordinary orbits.** Policy: links fine; reprinting texts needs a request. |
| H7 | NASA, "Orbits and Kepler's Laws" (updated 28 October 2024) | "Newton's version of Kepler's third law allows us to calculate the masses of any two objects in space if we know the distance between them and how long they take to orbit each other." | Summarised (partly) | **No worked example on any NASA or ESA page read** (see gap 2). |
| H8 | NASA Moon Fact Sheet (updated 11 January 2024) and Earth Fact Sheet (updated 15 November 2024) | the Moon's semi-major axis 0.3844 × 10⁶ km; sidereal period 27.3217 days; Moon/Earth mass ratio 0.0123; the Earth's GM 0.39860 × 10⁶ km³/s² | Moon sheet: summarised twice; Earth sheet: re-read 13 December | **The Moon sheet's "mean distance" row reads 378,000 km, a different row from the 0.3844 × 10⁶ km semi-major axis. The guide uses the semi-major axis and says so; re-read both rows on the page before the build.** |
| H9 | NASA, "Laser Beams Reflected Between Earth and Moon Boost Science" (10 August 2020) | reflectors left by the Apollo 11 and 14 crews (1969 and 1971); distances to "less than a few millimeters"; the Moon "drifting apart" from the Earth at "3.8 centimeters per year"; the widening is "the result of gravitational interactions" | Summarised | |
| H10 | International Laser Ranging Service, "Lunar Laser Ranging" (30 September 2026) | data for "over 57 years"; 3.8 cm/yr; "sub-cm and even mm level precision today" | Summarised | The best current source for precision. |
| H11 | NASA, "Tidal Locking" (updated 23 July 2026) | the Moon's near side always faces the Earth; "all the solar system's large moons are tidally locked"; the Moon moves away at about 4 cm a year; the energy "comes primarily from Earth's oceans" | Summarised | **This page rounds to 4 cm; the 3.8 figure is from H9 and H10.** No single official page found says "3.8 cm a year because of tides": the guide credits each half to its own page. |
| H12 | NOAA, "What Causes Tides?" | tidal force "varies inversely as the cube of the distance" | Summarised twice (also re-checked for Gravity 3) | |
| H13 | NIST, "NIST Pair of Aluminum Atomic Clocks Reveal Einstein's Relativity at a Personal Scale" (23 September 2010; updated 3 February 2025); Chou and others, Science, 24 September 2010 | clocks 33 cm apart; "time passes faster at higher elevations"; about 90 billionths of a second over a 79-year life | Summarised | A search snippet said the higher clock "ticked more slowly": **wrong; ignore it.** Science's volume and page were not on the NIST page. |
| H14 | NIST, "JILA Atomic Clocks Measure Einstein's General Relativity at Millimeter Scale" (16 February 2022); Bothwell and others, Nature 602, 420 (2022), arXiv:2109.12238 | atoms in a cloud "a millimeter" tall; the shift across it "in the realm of" 10⁻¹⁹; the paper's measurement uncertainty 7.6 × 10⁻²¹ | News page summarised; abstract read | **Do not mix the 10⁻¹⁹ shift with the 7.6 × 10⁻²¹ uncertainty.** |

**Gaps, per §29 rule 3(c) ("no plain official page found"; searched 2026-12-13):**
1. **No official page states "double the distance, a quarter of the pull" in words.** (A search snippet attributes it to NASA's settlement.arc.nasa.gov page; that fetch failed.) The guide derives it from H1's formula.
2. **No plain NASA or ESA page with a worked mass-from-orbit example.** ESA's CESAR "mass of Jupiter" example was seen only in search snippets and its PDF could not be read; not used. The guide works its own example from NASA's fact-sheet numbers (decision 3).
3. **No official page for the first-order rules this chapter uses** (time-dilation strength ∝ mass ÷ distance; tidal strength ∝ mass ÷ distance³) as such. NOAA gives the cube for tides (H12). The guide calls them "this chapter's rules" and does not source them.
4. **No single official sentence for the Moon's recession being caused by tides** (see H11).

## 2. The guide

**Heading:** The what-curves-spacetime field guide
**Lead line:** "You have seen that how strong gravity's effects are depends on two things: how much mass is nearby and how far away it is. This guide shows where that rule turns up outside the page: in the Moon's orbit, in laser beams sent to the Moon and in clocks a millimetre apart. It also says what else, besides mass, can make gravity, and where we have not measured something. Every item is marked as a measurement, a calculation made on this page, or something still open."

### Section 1: Myth, fact or still a mystery?
| Claim | Verdict | Plain reading |
|---|---|---|
| "Gravity stops at some distance." | **Myth** | NASA says an effect that decreases with the square of the distance "never quite disappears completely" (H2). |
| "A black hole pulls harder than a star of the same mass, so it sucks everything in." | **Myth, at a distance** | NASA says that if the Sun were replaced by a black hole of the same mass, the planets would stay in their orbits (H4, H5). Only very close, inside the black hole's own small size, is it different. |
| "Only mass makes gravity." | **Half right** | In Einstein's theory every kind of energy adds to an object's gravity (Einstein Online, H6). Pressure does too, but the effect is undetectably small in the solar system (H6). |
| "The Moon is moving away from the Earth." | **Fact** | NASA and the International Laser Ranging Service give 3.8 centimetres a year (H9, H10). |
| "Time runs at the same speed at any height." | **Myth** | In 2010 NIST showed that a clock 33 centimetres higher ran very slightly faster (H13). |

### Section 2: How gravity weakens with distance
Draft: "NASA's Space Place says gravity 'gets weaker with distance' (H3). NASA's Stern page gives the rule and a number: the pull falls with the *square* of the distance, so at the Moon's distance, about 60 Earth radii, the pull is 3,600 times weaker than at the Earth's surface (H1). From that rule you can work out that doubling the distance leaves a quarter of the pull, and ten times as far leaves a hundredth. (NASA's page does not say the 'double it' version in words; this is a calculation.)"
"This chapter shows two more effects, and they fall away at different rates: *the time-dilation strength* with the distance (this chapter's rule), and *the tidal strength* with the *cube* of it (NOAA, H12)."
**Picture (our own, decision 1):** a bar chart with two groups: "twice as far" and "ten times as far", each with three bars (the plain pull ×1/4 and ×1/100; the time-dilation strength ×1/2 and ×1/10; the tidal strength ×1/8 and ×1/1000). All three start at 1 (their value at the starting distance). Labelled "calculated here". The bars use the module numbers.
**Caption:** *How to read this diagram* (what a bar is, what "1" means, why the three bars differ), a worked moment (twice as far: pull 1 ÷ 2² = ¼; time dilation 1 ÷ 2 = ½; tide 1 ÷ 2³ = ⅛), three look-at / what-it-means / why-it-matters items (the shortest bar in each group; how the groups differ; why a body can pull hard but make small tides), and a "Where the real picture comes from" line (*Calculated here* from the rules; *Measured:* NASA's 3,600 for the Moon; *Imagined:* nothing).

### Section 3: What makes gravity: mass, and what else
Draft: "NASA says that if the Sun were suddenly replaced by a black hole of the same mass, the Earth's orbit would be unchanged (H4, H5). The mass is the same, so the pull at a distance is the same. What is different is how close you can get: the Sun's mass squeezed into a black hole would be only about 3 kilometres across (H5)."
"Einstein's theory adds something to Newton's picture. In Newton's, mass is the 'charge' of gravity. In Einstein's, *all kinds of energy* count: the heat in an object, and light trapped inside it, add a little to its gravity (Einstein Online, H6). The theory also has a second source, the pressure inside matter. But Einstein Online says that its effect is undetectably small throughout the solar system, and matters only for the most compact stars and for dark energy (H6)."
**Where it comes from:** *Measured/stated:* H4, H5 (NASA). *Theory, as Einstein Online states it:* H6. The guide never says pressure matters for ordinary orbits.

### Section 4: Weighing a body from its orbit
Draft: "You cannot put the Earth on a scale. NASA says Newton's version of Kepler's third law lets us find the masses of two objects if we know the distance between them and how long they take to orbit each other (H7). Here is a check, using only the Moon's orbit. The Moon is 0.3844 million km away (the semi-major axis of its orbit) and takes 27.3217 days to go once round (NASA, H8). The third law gives the two bodies' combined 'GM', a way of recording mass in units that need no extra constant: 4π² × (distance)³ ÷ (time)². That comes to 402,400 km³/s². NASA's own figure for the Earth is 398,600 km³/s²; add the Moon's 1.23 percent and it is 403,500. The Moon's orbit alone gets within 0.27 percent of that."
**Everyday comparison (this page's own):** "It is like weighing a swing's pull from how fast it swings: you never touch the mass; you watch what it does."
**Where it comes from:** *Calculated here* from NASA's fact-sheet numbers (all three read); the formula is Kepler's third law in Newton's form (NASA, H7, stated in words; the formula itself is the page's own).

### Section 5: Measuring the Moon's distance, and its drift
Draft: "Apollo 11 and Apollo 14 left mirrors on the Moon, in 1969 and 1971 (NASA, H9). Scientists fire a laser at a mirror and time how long the light takes to come back; from that they work out the distance. NASA says this gives the distance to less than a few millimetres; the International Laser Ranging Service says it has run for over 57 years and now reaches 'sub-cm and even mm level precision' (H10). It shows that the Moon is drifting away by about 3.8 centimetres a year, about the rate that fingernails grow (NASA, H9, H10). NASA says the widening is the result of gravitational interactions between the two bodies (H9), and that the energy driving the Moon away comes primarily from Earth's oceans (H11): the Moon's pull makes the Earth's tides, and the tides in turn nudge the Moon. The Moon also always shows us the same face, because the Earth's tides slowed its spin until it was locked (NASA, H11)."
**Why this belongs here:** "The tidal strength falls as the cube of the distance (section 2), so how far away the Moon is decides how big the tides are."
**Where it comes from:** *Measured:* by lunar laser ranging. The "3.8 cm because of tides" link is put together from two NASA pages (decision 6).

### Section 6: Clocks a foot and a millimetre apart
Draft: "Time dilation from gravity has been measured at heights you can walk. In 2010, NIST put two atomic clocks 33 centimetres apart: the higher clock ran slightly faster (H13). That adds up to about 90 billionths of a second over a 79-year life. In 2022, the JILA team measured the same effect across a cloud of atoms only about a millimetre tall (H14). The shift across the cloud was about one part in 10¹⁹. The paper's measurement uncertainty is smaller still, 7.6 parts in 10²¹ (Bothwell and others). The first number is the effect; the second is how well they could measure it."
**Where it comes from:** *Measured:* NIST and JILA. Cosmic Horizons 9 (the clock-height chapter) goes further.

### Section 7: A timeline
1969 Apollo 11 leaves a laser reflector on the Moon · 1971 Apollo 14 leaves another · 2010 NIST measures gravity's effect on clocks 33 cm apart (23 September) · 2020 NASA's laser-ranging article (10 August) · 2022 JILA's millimetre result (16 February) · 2026 the International Laser Ranging Service reports over 57 years of data (30 September). **Only dates that appear on a page that was read.**

### Section 8: How sure are we?
| Finding | How it is known | How sure |
|---|---|---|
| The pull falls with the square of the distance | Newton's law, checked against the Moon's orbit (NASA's Stern page) | **Settled** |
| A black hole pulls like a star of the same mass | NASA states it; the theory | **Settled in the theory; no direct test at a distance here** *(the page says only what NASA says)* |
| Energy, as well as mass, makes gravity | Einstein's theory (Einstein Online) | **The theory's statement**; the pressure effect is too small to measure in the solar system |
| The Moon's distance and drift | Lunar laser ranging, 57+ years | **Measured** |
| Clock rate depends on height | NIST 2010, JILA 2022 | **Measured**, down to a millimetre |
| The first-order rules of this chapter, mass ÷ distance and mass ÷ distance³ | The chapter's simplification | **A simplified, weak-field rule** (see "what this guide does not tell you") |

### Section 9: Where the sources differ, and what this guide does not tell you
- **The Moon's recession:** 3.8 cm a year (NASA's laser-ranging article; the ILRS) or "about 4 cm" (NASA's Tidal Locking page, a rounding). The guide says about 3.8.
- **The Moon's "distance":** NASA's Moon fact sheet gives a 378,000 km row and a 0.3844 × 10⁶ km semi-major axis. They are not the same thing; the guide uses the second.
- **Not covered:** the exact field equations; the Schwarzschild solution; orbits near black holes (Black Holes 3); real units in this chapter's presets, which are abstract (the chapter says so).

## 3. "Going further" (links after the guide)
NASA Space Place, "What Is Gravity?" (H3) · NASA, "Black Holes" (H4) · Einstein Online, "Mass and more" (H6; linked, not reprinted) · NASA, "Orbits and Kepler's Laws" (H7) · NASA, "Laser Beams Reflected Between Earth and Moon Boost Science" (H9) · NIST, "JILA Atomic Clocks Measure Einstein's General Relativity at Millimeter Scale" (H14). **Each is re-read before its link text is approved (§29).**

## 4. Decisions for the owner (defaults marked)
1. **Pictures.** **Default: our own bar diagram only** (section 2), no copied image (reuse terms are not printed, and Einstein Online's policy restricts reprinting). Alternative: ask for permission to use one credited picture.
2. **The distance-falloff diagram** uses this chapter's rules for the time-dilation and tidal bars. **Default: yes,** labelled "this chapter's rules", with a tested module function.
3. **The weigh-the-Earth worked example** (section 4). **Default: yes,** with a tested module function, from NASA's fact-sheet numbers (the Moon's orbit gives 402,400, within 0.27 percent of the Earth-plus-Moon figure NASA implies). Alternative: only the method sentence from NASA.
4. **The clock-height section** (section 6) overlaps Cosmic Horizons 9. **Default: keep it, short,** with a pointer to that chapter. Alternative: drop it.
5. **Energy and pressure as sources of gravity** (section 3). **Default: keep,** with the "negligible in the solar system" caveat. Alternative: leave out as too advanced for this chapter.
6. **The Moon's recession:** **default: credit each half to its own NASA page** (3.8 cm from the laser-ranging pages; the oceans' energy from the Tidal Locking page), and say "about 3.8".
7. **Links.** **Default: six** (the chapter's earlier guides had five). Alternative: drop the Kepler page.
8. **Length.** Nine sections. **Default:** as drafted.

## 5. Planned steps after approval (one at a time)
1. Re-check every quoted fragment on the live page (H1's exponent, H8's two distance rows and the sidereal period, H9, H10, H11, H13, H14 and H6's full-text quotes); settle decisions 1 to 8.
2. Module functions and tests (decisions 2 and 3).
3. Build the guide component and wire it after the tutor; render tests.
4. Chrome check; specification; tracker; commit only when asked.
