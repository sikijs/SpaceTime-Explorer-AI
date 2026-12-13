# Draft wording: Gravity and Curved Spacetime Experiment 3, field guide ("tidal effects")
Date: 2026-12-13 | Status: **BUILT on 2026-12-13 on the owner's "use all defaults and build the guide" (all seven decisions on their defaults); committed `470a2ec` (code); the specification ("Audit Update: field guide") and `PROGRESS.md` updated 2026-12-13; wording not yet approved line by line (§28.1).** Built: two module functions, a facts table and constants, with 9 new tests (`tidalEffectExperiment.ts`: `moonPullAcrossEarth`, `tidalForceReductionFromDistance`, `TIDAL_GUIDE_FACTS`), `TidalEffectFieldGuide.tsx` (our own diagram, no copied image), wired after the tutor's explanation in `TidalEffectExperiment.tsx`, 9 new render tests. This is the pilot for Step 10 of the clean-up plan (field guides for the 43 chapters that lack one; one experiment at a time). Pattern: Gravity 1's seven-section guide (`EquivalencePrincipleFieldGuide.tsx`) and the Gravity 7 standard (credited pictures, per-picture captions, links, "how sure are we").

## 0a. Re-check of 2026-12-13 (done before approval; what it changed in this draft)
Three agents re-fetched the pages and the NASA fact sheets and copied sentences as printed. **S1 to S14 are now all checked sentence by sentence (the star-tearing pages S10 to S12 in a second round the same day), except two papers that were not read in full: Nicholl and others 2020 and Yao and others 2025.** Corrections made below:
- **Second round (S10 to S12): the numbers agree between each release and its paper** (115 Mpc is about 375 million light-years; 0.808 kpc is about 2,600 light-years). **Two claims in my first notes are NOT supported and are removed:** that ESO's artist's impression is licensed "CC BY 4.0" (the ESO page does not print it), and the "ApJL 985, L48" reference for the 2025 paper (it came from a search result).
- **S9 was misdescribed in the first notes.** NASA's page is about **AT2021ehb** (about 250 million light-years; a black hole of about 10 million Suns), not AT2018hyz. The "about 100 days" figure is not in the checked text and is removed.
- **GOCE's altitude differs between two ESA pages:** "about 250 km" (payload page) and "about 260 km" (Facts page and mission page). The draft says "about 260 km" and names the Facts page. **End of mission:** the Facts page says it "came to an end on 11 November 2013"; the "21 October, out of fuel" date was seen only in an earlier summary, so it is removed.
- **Geoid accuracy needs its resolution:** ESA prints "1 - 2 cm vertically with 100 km spatial resolution". The draft now says so; without it the claim overstates.
- **GRACE's "blood cell" comparison is dropped.** The NASA page calls a micron "about the diameter of a blood cell". A micron is a millionth of a metre, and a red blood cell is several microns wide, so the comparison looks wrong. The draft keeps "within one micron" (decision 6).
- **NASA and NOAA also differ on neap tides:** NASA says "first and last quarter", NOAA "first and third quarter". The draft quotes neither.
- **The Earth's surface gravity:** the Earth sheet prints 9.820 (mean) and states the standard value **9.80665 m/s² (exact)**. The draft uses the standard value.
- **Sun and Moon:** NASA says the Sun is "about 390 times farther" and has "a little less than half of the Moon's tide-generating force"; NOAA says "about half" and 390³ ≈ 59 million. Both used as printed.

## 0. What this adds, and what it leaves alone
- **Adds** one field guide, "The tidal effects field guide", shown after the tutor's explanation (so nothing in it gives away the prediction, §12), and a short "Going further" list of links after it.
- **Leaves alone:** the introduction, Parts 1 to 3, the Words and formulas box, the tutor's eight points (including point 8, Comet Shoemaker-Levy 9, which the guide refers to and does not repeat), every number already on the page, and the physics.
- **New physics-module numbers (optional, decision 3):** one tested function for section 3's worked example. Everything else is quoted from a page that was read.

## 1. Where each claim comes from (read status, 2026-12-13)
**Caveat for all rows:** the fetch tool passed each page through a summariser, so the quotes below are "near-verbatim", not character-exact. **Every quoted sentence must be re-checked on the live page before it is printed in quotation marks.** No page states reuse terms in the text I saw, so **no image from any of these pages is copied** (decision 2).

| # | Source (official) | What it gives the guide | Read | Notes |
|---|---|---|---|---|
| S1 | NASA Science, "Tides" (science.nasa.gov/moon/tides/, updated 12 Feb 2026) | pull strongest on the near side and weakest on the far side; two bulges; spring and neap tides | **Re-checked, copied as printed** | The "4 to 6 inches" figure is for the Moon's surface, not the oceans; not used. |
| S2 | NOAA, "Gravity, Inertia, and the Two Bulges" (oceanservice.noaa.gov/education/tutorial_tides/tides03_gravity.html) | two bulges, explained with gravity and inertia | **Re-checked, copied as printed** | **Explains the far-side bulge differently from NASA** (decision 1). Author credit D. A. Ross, 1995; no date shown. |
| S3 | NOAA, "What Causes Tides?" (…/tides02_cause.html) | the Sun's tide-making force is about half the Moon's; tidal force falls as the cube of the distance; the Sun is about 390 times as far | **Re-checked, copied as printed** | The cube rule and 390³ ≈ 59 million. |
| S4 | NOAA, "What are spring and neap tides?" (…/facts/springtide.html, updated 23 Sep 2026) | spring and neap | **Re-checked, copied as printed** | |
| S5 | NOAA, "Where is the highest tide?" (…/facts/highesttide.html, updated 23 Sep 2026) | Bay of Fundy has the highest tides; "near Anchorage ... around 30 feet" | **Re-checked, copied as printed** | The "over 15 m" Fundy figure was seen only in a search snippet: **not used.** |
| S6 | ESA, "GOCE's Payload" (esa.int, 18 Feb 2008) | each "gradiometer arm" 50 cm long, "with the difference in gravitational pull measured between the two ends"; "100 times more sensitive than any sensor of the same type previously flown in space" | **Re-checked, copied as printed** | This page says "about 250 km"; the Facts page says 260 km. |
| S7 | ESA, "Facts and figures" (esa.int, 14 Feb 2008) | "about 260 km altitude"; "17 March 2009"; "came to an end on 11 November 2013"; geoid "1 - 2 cm vertically with 100 km spatial resolution" | **Re-checked, copied as printed** | |
| S8 | NASA JPL, "Gravity 101" and NASA "GRACE Fact Sheet" | GRACE launched 17 March 2002; the twin satellites, about 220 km apart, measure their separation "to within one micron" | **Re-checked, copied as printed** (the Fact Sheet's sentence on use of the distance change sat in a truncated part: not quoted) | Secondary. Blood-cell comparison dropped. |
| S9 | NASA, "NASA Gets Unusually Close Glimpse of Black Hole Snacking on Star" (20 Dec 2022; page updated 29 Sep 2023) | AT2021ehb: "the side of the star nearest the black hole was pulled harder than the far side of the star"; about 250 million light-years; a black hole of about 10 million Suns | **Re-checked, copied as printed** | Credit "NASA/JPL-Caltech"; no reuse terms. |
| S10 | NASA SVS, "TESS Catches Its First Star-destroying Black Hole" (26 Sep 2019) and Holoien and others, "Discovery and Early Evolution of ASASSN-19bt, the First TDE Detected by TESS", ApJ 883, 111 (2019), arXiv:1904.09293 | "When a star strays too close to a black hole, intense tides break it apart into a stream of gas."; a black hole of "around 6 million times the Sun's mass", "around 375 million light-years away in the constellation Volans"; TESS "captured ASASSN-19bt from start to finish". Paper: distance d≃115 Mpc; began to brighten 2019 January 21.6; peaked 2019 March 04.9 after a "41-day rise to peak" | **Re-checked, copied as printed** (page and abstract) | The page's images are a mix of real TESS and Swift images and an animation ("Credit: NASA's Goddard Space Flight Center"); no reuse terms printed. NASA says it was found on Jan. 29, which agrees with the paper's "~8.3 days before its discovery". |
| S11 | ESO press release eso2018, "Death by Spaghettification: ESO Telescopes Record Last Moments of Star Devoured by a Black Hole" (12 Oct 2020); paper: Nicholl and others, MNRAS, doi:10.1093/mnras/staa2824 | AT2019qiz, "just over 215 million light-years from Earth", in a spiral galaxy in Eridanus; the star had "roughly the same mass as our own Sun" and "lost about half of that"; an outflow "with velocities up to 10 000 km/s" | **Release re-checked, copied as printed; the paper itself not read** (the page calls it "to appear in" MNRAS) | Credit "ESO/M. Kornmesser" (artist's impression). **"CC BY 4.0" is NOT printed on the page** (it only links ESO's usage page, not read). |
| S12 | NASA Hubble and Chandra releases, "NASA's Hubble Pinpoints Roaming Massive Black Hole" (8 May 2025); Yao and others, arXiv:2502.17661 | AT2024tvd, "600 million light-years away"; "a TDE happens when an infalling star is stretched or 'spaghettified' by a black hole's immense gravitational tidal forces"; a one million-solar-mass black hole "only 2,600 light-years from the more massive black hole at the galaxy's center" (100 million Suns); "out of approximately 100 TDE events recorded by optical sky surveys so far, this is the first time an offset TDE has been identified". Paper abstract: 0.808 ± 0.009 kpc from the nucleus; mass 10^(6±1) Suns | **Both releases and the abstract re-checked, copied as printed** | The arXiv page says only "ApJL accepted": **the "ApJL 985, L48" reference in my earlier notes came from a search result and is not used.** Credits: Hubble image "Science: NASA, ESA, STScI, Yuhan Yao (UC Berkeley); Image Processing: Joseph DePasquale (STScI)"; artwork "NASA, ESA, STScI, Ralf Crawford (STScI)". No reuse terms printed; Chandra links an "Image Use Policy" page (not read). |
| S13 | NASA, "New Simulations Shed Light on Origins of Saturn's Rings and Icy Moons" (26 Sep 2023) | the Roche limit: "the farthest orbit where a planet's gravitational force is powerful enough to disintegrate larger bodies of rock or ice"; the rings lie within it; they "could have evolved from the debris of two icy moons that collided" | **Re-checked, copied as printed** | "Could have": the origin is not settled. |
| S14 | NASA, "NASA's Juno Mission Uncovers Heart of Jovian Moon's Volcanic Rage" (12 Dec 2024) | "elliptical orbit whips it around the gas giant once every 42.5 hours"; "an extreme case of tidal flexing — friction from tidal forces that generates internal heat"; "tidal deformation consistent with Io not having a shallow global magma ocean" | **Re-checked, copied as printed** | |
| S15 | Gravity 3's own tutor point 8 (NASA, Comet Shoemaker-Levy 9) | torn apart by Jupiter in 1992 | Already on the page | Referred to, not repeated. |

**Gaps, per §29 rule 3(c):** no official page states how much the Moon's pull differs across the Earth (section 3 computes it instead; see decision 3); no official page gave a GOCE sensitivity in Eötvös units (not used; the figures seen came from a search-result summary of a paper nobody opened); no official plain page was found for the sideways squeeze (still the same gap that is open on Gravity 3).

## 2. The guide

**Heading:** The tidal effects field guide
**Lead line (below the heading):** "You have seen that two balls falling toward a planet drift toward each other. Scientists call that kind of difference in pull a *tidal effect*. This guide shows where you can see it, how it is measured, and what it does at its most extreme. Every item is marked as a measurement, a calculation made on this page, or something still debated."

### Section 1: Myth, fact or still a mystery?
A short table: **claim, verdict, what it rests on.**

| Claim | Verdict | Plain reading |
|---|---|---|
| "Tides are the Moon pulling the ocean toward it." | **Half right** | The Moon's pull is stronger on the near side of the Earth and weaker on the far side (NASA, S1). It is the difference across the Earth, not one pull, that makes the tides. |
| "There is one bulge of water, under the Moon." | **Myth** | There are two bulges, so most coasts have two high tides a day (S1, S2). |
| "Only the Moon makes tides." | **Myth** | The Sun makes tides too; its tide-making force is about half the Moon's (NOAA, S3). |
| "Tidal forces only matter near a black hole." | **Myth** | The ocean tides are the everyday case. They are small differences in pull, but they are real. |
| "Where did Saturn's rings come from?" | **Still a mystery** | NASA's 2023 page says the rings could be the debris of two icy moons that collided, and gives no settled answer (S13). |

### Section 2: Tides you already know
Plain paragraph (draft): "Twice a day, on most coasts, the sea rises and falls. That is the tidal effect on a planet-sized scale. When the Sun, Moon and Earth line up (full or new Moon), the high tides are a little higher: spring tides. When the Moon is at a right angle to the Sun, they are a little lower: neap tides (NOAA, S4). The size depends a great deal on the shape of the coast. NOAA says the highest tides in the world are in the Bay of Fundy, in Canada, and the highest in the United States are near Anchorage, Alaska, where the range averages around 30 feet (S5)."
**Picture:** an original diagram drawn for this page (decision 2): the Earth, the Moon, and three arrows for the Moon's pull (near side, centre, far side) with different lengths, then the *differences* left over when the centre's pull is taken away, which point outward on both sides. **Labelled as "calculated here".** The lengths follow the module numbers of section 3.
**Caption (three parts, owner's rule):** *What you are looking at / What it means / Where the real picture comes from* (calculated here, not photographed).
**Why this belongs after the tutor:** it uses the two-ball idea the learner has just worked out.

### Section 3: How big is the difference? (a worked example)
Draft: "The Moon is about 384,000 km from the Earth's centre. A point on the side facing the Moon is about 6,400 km closer. That small change in distance changes the Moon's pull on you by a tiny fraction. On this page's numbers (calculated here, from NASA's fact-sheet values) the Moon's pull is about 34.29 millionths of a metre per second squared on the near side, 33.16 at the Earth's centre and 32.09 on the far side (**corrected on the build: the first draft said 3.43, 3.32 and 3.21 "millionths", which were hundred-thousandths**). So the near side is pulled about 1.13 millionths harder than the centre, and the far side about 1.07 millionths less hard: a difference of about 3 percent. Compared with the Earth's own pull on you (9.80665 m/s²), that difference is about one part in nine million. NOAA gives the rule that makes it fall off fast: tidal force falls as the **cube** of the distance (S3). That is why the Sun, though far more massive, makes tides only about half as large: it is about 390 times as far away."
**Everyday comparison (no relativity):** "Imagine two people holding the two ends of a long rope while a car pulls on one end much harder than on the other: the rope stretches. The Earth is the rope."
**New in the module (decision 3):** a function that returns the Moon's pull at the near side, centre and far side, and the two differences, from the Moon's distance and mass and the Earth's radius, with tests. **Constants (read 2026-12-13; NASA Moon Fact Sheet, updated 11 January 2024; Earth Fact Sheet, updated 15 November 2024):** the Moon's GM 0.00490 × 10⁶ km³/s² (three digits only, so the results are good to about two or three figures); its distance from Earth, semi-major axis 0.3844 × 10⁶ km (the sheet's footnote says the real distance ranges from about 357,000 to 407,000 km, so the page says "the Moon's average distance"); the Earth's volumetric mean radius 6371.000 km; standard gravity 9.80665 m/s² (exact, CODATA 2018). Hand-check: near 3.4288e-5, centre 3.3161e-5, far 3.2089e-5 m/s²; differences 1.127e-6 and 1.072e-6 m/s².

### Section 4: Measuring the difference from space
Draft: "A real instrument does what your two balls do. ESA's GOCE satellite carried a *gravity gradiometer*: six very sensitive sensors arranged in three pairs, each pair measuring the *difference* in gravitational pull between its two ends (the arm was 50 cm long) (S6). GOCE flew at about 260 km, was launched on 17 March 2009, and its mission came to an end on 11 November 2013 (ESA's Facts and figures page, S7). ESA says its gradiometer was 100 times more sensitive than any sensor of the same type previously flown in space (S6). It was used to map the geoid, the shape the ocean surface would take if only gravity acted on it, to 1 to 2 centimetres vertically, with a resolution of 100 km along the ground (S7)."
"NASA's twin GRACE satellites measure the pull in another way: they watch the *distance between themselves*, which changes as one of them passes over a heavier or lighter part of the Earth. They measure it to within one micron, a millionth of a metre (S8)."
**Picture:** a link to ESA's artist's impression; no image copied (reuse terms not read).
**Caption item:** "Where the real picture comes from: *measured* by ESA's GOCE (the geoid map), not calculated here."

### Section 5: When tides tear things apart
Draft: "Because the difference in pull grows as the cube of the distance falls, it becomes huge very close to a heavy object. There is a distance, called the **Roche limit**, inside which a planet's pull is strong enough to break up a large body (NASA, S13). Saturn's rings lie inside it. In 1992 Jupiter's tides tore Comet Shoemaker-Levy 9 apart (the tutor's point 8)."
"The most extreme cases are stars. NASA calls it *spaghettification*: the near side of the star is pulled harder than the far side, and the star is stretched into a stream (S9). Astronomers have now seen this many times: NASA says about 100 such events have been recorded by optical sky surveys (S12). Three examples: in 2019 NASA's TESS satellite watched one, ASASSN-19bt, from start to finish, in a galaxy about 375 million light-years away whose black hole weighs about 6 million Suns (S10); in 2020 ESO reported another, AT2019qiz, just over 215 million light-years away, where a star about the mass of the Sun lost about half of it (S11); and in 2025 NASA's Hubble found one, AT2024tvd, around a black hole of about a million Suns that is *not* at the centre of its galaxy but about 2,600 light-years from a much bigger black hole that is (S12). That last one was the first of its kind among those roughly 100."
"Tides also heat. Jupiter's moon Io is squeezed and stretched as it circles Jupiter on an oval orbit every 42.5 hours, and NASA says this constant flexing melts part of its interior (S14). In December 2024 NASA's Juno team reported that Io does not seem to have one global ocean of magma, but separate chambers."
**What stays marked as debated:** where Saturn's rings came from (S13).

### Section 6: A timeline
2002 GRACE launched (S8; date from the NASA fact sheet, **to be re-read**) · 1992 Comet Shoemaker-Levy 9 torn apart (page, S15) · 2009 GOCE launched · 2013 GOCE ends · 2019 TESS watches a star torn apart (S10) · 2020 ESO reports AT2019qiz (S11) · 2023 NASA studies of Saturn's rings (S13) · 2024 Juno result on Io (S14) · 2025 a star torn apart by a black hole away from its galaxy's centre (S12). **Only dates that appear on a page that was read are used.**

### Section 7: How sure are we?
| Finding | How it is known | How sure |
|---|---|---|
| Two ocean tides a day, from the Moon's and Sun's pull | Centuries of measurement and the same physics as this page | **Settled** |
| The gradiometer measured the difference in pull | A flown instrument (GOCE) | **Measured** |
| A star can be torn apart by a black hole's tides | Observed in several events | **Observed**; the details of each event are still being worked out |
| Saturn's rings came from a tidal break-up of a moon | One of several ideas | **Debated** (S13) |
| Io has no shallow global magma ocean | Juno's 2024 flybys | **A recent result** (S14) |

### Section 8: Where the sources differ
- **NASA and NOAA explain the far-side bulge in different words.** NASA says the Moon's pull is weakest on the far side (S1); NOAA says that on the far side the water's inertia exceeds the Moon's pull (S2). This guide uses NASA's wording because it matches the "difference in pull" idea of this chapter (decision 1).
- **The origin of Saturn's rings.** Older accounts say a moon was torn up by tides; the 2023 NASA page describes a collision of two moons. Neither is settled (S13).

### Section 9: What this guide does not tell you
"This guide does not explain tides with Einstein's theory. In this experiment tides are shown as a difference in pull, with no relativity. How curved spacetime describes the same effect is the subject of the next chapter."

## 3. "Going further" (links after the guide)
NASA Science "Tides" (S1) · NOAA "Gravity, Inertia, and the Two Bulges" (S2) · ESA "GOCE's Payload" (S6) · NASA JPL "Gravity 101" (S8) · NASA "Roaming Massive Black Hole" (S12). **Each is re-read before the link text is approved (§29).**

## 4. Decisions for the owner
1. **Far-side bulge wording.** NASA ("pull weakest on the far side") or NOAA ("inertia exceeds gravity")? **Default: NASA's**, as drafted, with the difference named in section 8.
2. **Pictures.** **Default: original diagrams made for this page only,** since no image source states reuse terms. Alternative: read NASA's and ESO's media terms and embed one credited picture, after reading the usage terms of the agency that made it (the ESO, NASA and Chandra usage pages have not been read; the ESO release page does not itself state a licence).
3. **The worked example in section 3.** **Default: yes,** with a tested module function. It computes the difference in pull from the Moon's distance and mass and the Earth's radius, which must be read from a NASA fact sheet first. Alternative: drop the numbers and keep only the cube rule from NOAA.
4. **Section 5's four stellar events.** **Default: keep three** (TESS 2019, ESO 2020, the 2025 offset event) and drop the rest. Alternative: only one, the 2025 event, as the most recent.
5. **Length.** Nine short sections. **Default:** as drafted. Gravity 1's guide has seven.
6. **The blood-cell comparison (GRACE).** **Default: drop it** (see 0a). Alternative: quote NASA's sentence and say it is NASA's comparison.
7. **The three star-tearing pages (S10 to S12): re-checked on 2026-12-13.** They pass. The papers behind S11 and S12 were not read in full. **Default:** keep three events, as drafted.

## 5. Planned steps after approval (one at a time)
1. Re-read each quoted sentence on the live page; read the NASA Moon fact sheet; settle decisions 1 to 5.
2. Module function and tests (if decision 3 is yes).
3. Build the guide component and wire it after the tutor; render tests.
4. Chrome check; tracker row; specification update (only with approval); commit only when asked.
