# Draft wording: Gravitational Waves Experiment 1, "The gravitational-wave field guide" (the Gravity 7 standard)
Date: 2026-11-28 | Status: **BUILT on 2026-11-28 after the owner answered "all defaults" to the ten decisions; committed `c752e27`.** Differences from this draft, as built: (1) the person-versus-black-holes figure is computed (about 2 × 10²⁹), because the draft's "roughly 10³⁰" contradicted its own arithmetic; (2) the sky chart's footer no longer carries an unsourced "full moons" comparison; (3) the section 6 slider and section 5 ladder have pink dots (the learner's choice) and a caption each; (4) label and caption fixes after the browser look (the size ladder's two labels, the sky chart's top label, a "10⁻⁹ Hz" typo); (5) section 10's "about 40 links" is 41. Decision 10 (do not edit `CLAUDE.md` or `docs/AUDIT-PLAN.md`) was followed. Was: **DRAFT, not built, nothing approved.** Asked for by the owner on 2026-11-28 ("use exp 7 of Gravity as the standard for all audits and changes going forward", then "all defaults" to the outline). Follows `01-enrichment-draft-wording.md` (built the same day, not yet committed). Pattern copied from Gravity 7's `BlackHoleFieldGuide.tsx`: a collapsed-or-open guide after the tutor's explanation, nine sections, links beside each section, interactive elements built from the physics module, credited pictures and a source note that flags anything that is not from a page that was read. **All sources were read on 2026-11-28 through helpers (most with `curl` and read from the page text); quotations still need a check against the live pages.** Numbers that change over time are dated.

## What this change would do (and leave alone)
- **Adds** a guide, "The gravitational-wave field guide", that opens after the tutor's explanation (after the five existing links and the new points 6 to 8). Nine sections, each with its own links.
- **Pictures:** five new embedded, credited pictures (two LIGO artwork pictures count as one, see §10), two new drawings from the module (a frequency-band chart and a sky-patch chart), and a timeline.
- **Two interactive elements** built from the physics module: a size ladder (pick a length, see how much a wave of strain 10⁻²¹ changes it) and a "10 millisecond rule" slider.
- **Physics module:** a set of small tested functions for every new number (§11).
- **Does not repeat later experiments:** the chirp (Gravitational Waves 2), Hulse-Taylor and energy loss (3), the real events and GW170817 (4), redshift (5), the arrival-time arithmetic (6) and standard sirens (7). The guide points forward to them by number.
- **Does not change** anything built earlier in this pass (introduction, tutor points 6 to 8, links), the predictions, Parts 1 to 3 or any approved physics.

## Findings from the source search (please read first)
1. **No official page says gravitational waves "are not sound" or "need no medium".** LIGO's FAQ says sound needs molecules; LIGO and NASA call gravitational waves "ripples in space-time" at the speed of light. **Section 1 therefore does not attribute those two statements to a page**: it quotes only "ripples in space-time" and "the speed of light", and gives the two myths as this page's own plain reading, flagged in the source note.
2. **LISA's launch date differs by source:** ESA's FAQ says "August 2035" (as of mid 2026), ESA's factsheet "~2035", NASA "mid-2030s". The guide says "about 2035, planned".
3. **GEO600 is closing.** AEI's page of 9 April 2026 says it "will cease operations at the end of 2026". Worth saying: a detector that tested the technology for all the others is retiring.
4. **KAGRA's current mirror temperature, GEO600's first observing year, the original construction years of the LIGO sites and any official Indian completion date for LIGO-India were not found on an official page.** The guide gives none of them.
5. **Picture terms differ by owner.** LIGO's policy allows its own pictures for any purpose with the credit shown; KAGRA's terms require an email permission for a web page, so **no KAGRA picture is used**; Virgo and GEO600 pictures are third-party and LIGO says such pictures are available "for journalistic, educational, and personal uses" (restrictions on commercial use); neither Virgo's nor AEI's own site states terms. Section 3 uses the two (Virgo, GEO600) as hosted by LIGO, with their credits, and the choice is the owner's (decision 4).
6. **Pulsar timing is "evidence", not a detection.** NSF and NANOGrav say "evidence"; the paper's abstract gives about 3σ to 4σ. The guide uses "evidence" and the paper's σ, flagged.
7. **Counts change.** GWTC-5.0 (26 May 2026): 390 confirmed events since 2015 (161 new from 10 April 2024 to 28 January 2025). The KAGRA page of 19 November 2025 says "approximately 300 significant gravitational-wave signals" in the whole of the fourth run. Every count is dated on the page.
8. **Gravity Spy's counts come from Zooniverse's API,** not from a sentence on a page: 6,251,456 classifications and 40,237 volunteers on 28 November 2026. The guide says "about 6.25 million classifications by about 40,000 volunteers, as counted by Zooniverse on 28 November 2026".

## The guide, in order

### Lead
> **The gravitational-wave field guide.** You have run the experiment and heard the tutor explain it. This guide is for the reader who now asks "what else is there?". It has nine short sections. Each has its own links, and a few have something to try. Numbers that change with time (how many waves have been found, when a new detector starts) are dated.

### 1. Myth, fact or still a mystery?
> **Myth: "gravitational waves are a kind of sound, or a kind of light."** *Fact:* the sources call them "ripples in space-time" that "travel at the speed of light" (LIGO Lab; NASA Space Place). LIGO's own FAQ points out that real sound needs molecules to travel through and cannot cross a vacuum; the LIGO tubes are a vacuum and keep real sound out. When scientists turn the signals into sound, LIGO says the result is a "chirp" (LIGO Scientific Collaboration), so the sound you may hear on the news is a translation of the signal, not the wave itself. *(This page's own reading, not stated on any page read: a gravitational wave, unlike a sound wave, does not need air or any other material to travel through.)*
> **Myth: "only black holes make them."** *Fact:* LIGO says "every physical object that accelerates produces gravitational waves", including people, cars and airplanes, but their masses and accelerations are "far too small" to detect. The ones we can detect come from pairs of black holes or neutron stars, or from stars blowing themselves up at the end of their lives.
> **Myth: "LIGO has found every kind."** *Fact:* LIGO names four kinds (a steady hum from a spinning bumpy neutron star, two compact objects spiralling together, a random background, and a sudden burst) and says that so far all it has detected are the spiralling pairs.
> **Still a mystery:** whether waves left over from the Big Bang can be found. LIGO says it is "possible that at least part" of the random background "may originate from the Big Bang", and that finding them would let us "see farther back into the history of the Universe than ever before".
> Links: LIGO Lab, "What are Gravitational Waves?" (`https://www.ligo.caltech.edu/page/what-are-gw`); LIGO Lab, "Sources and Types of Gravitational Waves" (`https://www.ligo.caltech.edu/page/gw-sources`); NASA Space Place, "What Is a Gravitational Wave?" (`https://spaceplace.nasa.gov/gravitational-waves/en/`, 4 June 2020); LIGO Scientific Collaboration, "Gravitational-Wave Science" (`https://ligo.org/gravitational-wave-science/`); LIGO FAQ (`https://www.ligo.caltech.edu/page/faq`).

**Picture (new): "Spiral Dance of Black Holes"** (artwork, `LIGO/T. Pyle`, LIGO Lab image page `ligo20160615f`, 15 June 2016; **viewed**: a close-up of two small black holes in the middle, spiralling, with curved blue bands spreading outward in rings and a faint white grid under them, on a starry background). LIGO's caption: "This illustration shows the merger of two black holes and the gravitational waves that ripple outward as the black holes spiral toward each other. The black holes—which represent those detected by LIGO on Dec. 26, 2015—were 14 and 8 times the mass of the sun, until they merged, forming a single black hole 21 times the mass of the sun. In reality, the area near the black holes would appear highly warped, and the gravitational waves would be difficult to see directly." Credit line: "Image credit: LIGO/T. Pyle" (LIGO's policy: "may be used for any purpose without prior permission"; the credit line is the one in the caption).
> **How to read this picture.** It is an artist's picture, not a photograph, made by LIGO. **The two dark dots** in the middle are two black holes circling each other. **The blue bands** are the ripples spreading outward, drawn as if you could see them; you cannot, and LIGO says so. **The faint white grid** is a way of drawing the shape of spacetime.
> **Look at:** the bands, which get further apart as they spread out. **What it means:** the ripples travel away in every direction from the pair. **Why it matters:** a wave from a source like this is what the page's two arms were modelling.
> **Look at:** the grid under the bands. **What it means:** the wave is a change in the shape of spacetime, drawn here as a bending grid. **Why it matters:** this is the "shape" the page's arms measure, and LIGO notes that the real picture near the holes would look far more warped.
> **Where the real picture comes from.** *Imagined for explanation:* an artist's picture by LIGO (T. Pyle). The black holes shown are those of the 26 December 2015 event, which were 14 and 8 solar masses. It is not a photograph or a measurement and it carries no guess mark.

### 2. A 99-year wait: how LIGO was built
> Einstein's prediction of 1916 waited for a machine that took a lifetime to build. This is the history, from the history that two of its founders, Kip Thorne and Rainer Weiss, wrote for Caltech in 2016.
> - **Late 1970s to 1984.** Thorne started a gravitational-wave group at Caltech led by Ronald Drever (from Glasgow, 1979) and Stan Whitcomb (1980). In **1980** the U.S. National Science Foundation (NSF) paid for a 40-metre prototype at Caltech and a 1.5-metre prototype at MIT, and for Weiss to plan the full design. In **1984** Caltech and MIT agreed to build LIGO together, led jointly by Drever, Weiss and Thorne.
> - **1990 to 1998.** The National Science Board approved construction in **1990**, Congress paid the first year in **1991**, the two sites (Hanford, Washington and Livingston, Louisiana) were chosen in **1992**, and building ran from **1994 to 1998**.
> - **1999 to 2010.** The first instruments were set up and tested from **1999 to 2002**, ran their first searches from **2002 to 2005**, and from **2005 to 2010** searched without finding any wave.
> - **2008 to 2015.** NSF paid for the Advanced LIGO upgrade in **2008**; both detectors were overhauled from **2010 to 2014**; and on **14 September 2015** the new detectors made the first detection.
> **How long was the wait?** From Einstein's 1916 prediction to 2015 is 99 years. From the 1984 agreement to the detection is 31 years.
> *Two limits.* "First searches from 2002 to 2005" is the history's own wording; this page does not say "first observing run in 2002". The 99 and 31 are this page's arithmetic.
> Links: Caltech, "A Brief History of LIGO" (Thorne and Weiss, 16 February 2016; `https://www.caltech.edu/about/news/brief-history-ligo`); LIGO Lab, "About" (`https://www.ligo.caltech.edu/page/about`); LIGO Lab, "Our Evolving Detectors" (`https://www.ligo.caltech.edu/page/ligo-evol`); the Nobel Prize in Physics 2017, popular information (`https://www.nobelprize.org/prizes/physics/2017/popular-information/`, a page to read; its text is not reused).

**Timeline drawing (new, from the module):** a horizontal line from 1916 to 2015 on a dark background with the dated steps above (1916 prediction; 1980 NSF prototypes; 1984 joint plan; 1990 approval; 1992 sites; 1994–98 building; 1999–2002 setting up; 2002–05 first searches; 2005–10 none found; 2008 NSF funds Advanced LIGO; 2015 detection). Labelled "years, not to scale in the middle", caption with Look at / What it means / Why it matters ("the long empty stretch from 1916 to the 1980s is when nobody could measure anything small enough").

### 3. The detectors of the world (with a table and pictures)
> One detector can say that something happened. Several can say where. Here are the ones that matter.
> | Detector | Where | Arms | Notes |
> |---|---|---|---|
> | **LIGO Hanford** | Washington, USA | 4 km | arid shrub-steppe; the two LIGO sites are 3,002 km apart |
> | **LIGO Livingston** | Louisiana, USA | 4 km | in a pine forest |
> | **Virgo** | near Pisa, Italy | 3 km | began observing in 2007; upgraded to Advanced Virgo by 2017; rejoined the network in April 2024 |
> | **KAGRA** | Kamioka mine, Japan | 3 km | underground; mirrors cooled to cut thermal noise |
> | **GEO600** | near Hannover, Germany | 600 m | tests the technology for all the others; **will cease operations at the end of 2026** |
> | **LIGO-India** | near Aundha, Maharashtra | 4 km planned | approved April 2023; "first observations expected by the end of the decade" |
> - **Virgo** is at the European Gravitational Observatory, a collaboration of the Italian and French governments. In **August 2017**, two weeks after joining, it helped pin down a signal's place in the sky (see Experiment 6).
> - **KAGRA** sits inside a mine, so it is "exposed to much less seismic vibration" than the surface detectors. A big earthquake in January 2024 damaged its mirror supports; it resumed observing on 12 June 2025.
> - **GEO600** is the small veteran: it built the lasers for Advanced LIGO and has kept the world record for the strongest "squeezed light" in a detector since 2010.
> - **A bar chart (drawing, from the module):** arm lengths drawn to scale, 4, 4, 3, 3 and 0.6 km (LIGO-India planned, in a paler bar).
> *Two limits.* Dates and plans change; the table is as of 28 November 2026. GEO600's first observing year and KAGRA's mirror temperature were not found on an official page, so neither is given.
> Links: LIGO Lab, "What is LIGO?" (`https://www.ligo.caltech.edu/page/what-is-ligo`); LIGO Lab, "Our Sister Facilities" (`https://www.ligo.caltech.edu/page/ligo-sister-facilities`); Virgo, "Detector" (`https://www.virgo-gw.eu/science/detector/`); EGO, "A scientific revolution" (`https://www.ego-gw.it/history/`); KAGRA project, "About KAGRA Project" (`https://gwcenter.icrr.u-tokyo.ac.jp/en/about-kagra-project`); AEI, "GEO600" (`https://www.aei.mpg.de/38488/geo600`); AEI, "11th and last Open Day at GEO600" (`https://www.aei.mpg.de/1439263/elfter-und-letzter-tag-der-offenen-tuer-bei-geo600`, 9 April 2026); LIGO Lab, "India Approves Construction of Its Own LIGO" (17 April 2023; `https://www.ligo.caltech.edu/news/ligo20230417`); LIGO Lab, "LIGO-India" (`https://www.ligo.caltech.edu/page/ligo-india`).

**Pictures (new), both from LIGO Lab's "Our Sister Facilities" page, with their third-party credits** (decision 4):
- **Virgo from the air** (credit "EGO/Virgo"; **viewed**: a wide aerial photograph of flat farmland, two long straight arms meeting at the lower right where there are buildings, hills in the distance). Caption: "Aerial view of the Virgo gravitational wave interferometer in Italy. (Credit: EGO/Virgo)". 
> **How to read this picture.** A real photograph of Virgo near Pisa. **The two long straight lines** across the fields are the arms, each 3 km long, meeting at an L. **The buildings at the corner** (lower right) hold the laser and the light detector.
> **Look at:** the two arms and the corner. **What it means:** same L shape as LIGO's, but 3 km instead of 4. **Why it matters:** a second detector with the same shape, on another continent, is what lets scientists check a signal and begin to say where it came from.
> **Where the real picture comes from.** *Measured:* a photograph of Virgo, credited to EGO/Virgo, hosted by LIGO Lab. It carries no guess mark.
- **GEO600** (credit "Harald Lück/AEI"; **viewed**: a low aerial view of a small site, grey cabin-like buildings and a car park, with fields behind and a long straight tube running off to the upper right). Caption: "(Credit: Harald Lück/AEI)".
> **How to read this picture.** A real photograph of the GEO600 site near Hannover, from above. **The grey buildings** hold the instruments; **the long straight line** at the top right is one of its arms, only 600 m long.
> **Look at:** how small the buildings look beside the fields. **What it means:** this detector is much smaller than LIGO's. **Why it matters:** it shows a detector does not need to be giant to be useful as a place to test new technology.
> **Where the real picture comes from.** *Measured:* a photograph of GEO600, credited to Harald Lück/AEI, hosted by LIGO Lab. It carries no guess mark.

### 4. What makes a gravitational wave?
> LIGO sorts waves into four kinds:
> - **Continuous:** a steady hum, for example from a spinning neutron star with a bump on it (LIGO: "any bumps on or imperfections in the spherical shape of this star will generate gravitational waves as it spins").
> - **Compact binary inspiral:** two black holes or neutron stars, or one of each, circling each other and spiralling in. "So far, all of the objects LIGO has detected fall into this category."
> - **Stochastic:** a random background, a mix of many sources, possibly including the Big Bang.
> - **Burst:** a sudden, short signal, for example from a star blowing itself up.
> **Scale.** *Why not you?* Every accelerating object makes waves (LIGO), but your mass is about 70 kg and a pair of black holes of 36 and 29 solar masses is about 65 solar masses, roughly 10³⁰ times more (a solar mass is about 2 × 10³⁰ kg, a standard figure with no source read here: 65 × 2 × 10³⁰ ÷ 70 ≈ 2 × 10²⁹). The page does not pretend to compute the strength from this.
> Links: LIGO Lab, "Sources and Types of Gravitational Waves" (as above); LIGO Scientific Collaboration, "Gravitational-Wave Science" (as above); NASA Space Place (as above).

### 5. How small is small? (interactive: the size ladder)
> You met the number in Part 3 and in tutor point 6: a wave of strain 10⁻²¹ changes a 4 km arm by 4 × 10⁻¹⁸ metres. The strain is a fraction, so the change is "fraction × length". **Pick a length and see.**
> **Buttons (from the module):** **LIGO's arm** (4 km → 4 × 10⁻¹⁸ m), **Earth's width** (about 12,742 km, from the module's Earth radius 6,371 km → about 1.3 × 10⁻¹⁴ m), **one arm of LISA** (2.5 million km, ESA → 2.5 × 10⁻¹² m) and **the nearest star** (about 4 light-years, 3.8 × 10¹⁶ m → about 4 × 10⁻⁵ m, 0.04 mm).
> **Under the buttons**, a log-scale bar of the answer against two marks: LIGO's stated smallest detectable change (10⁻¹⁹ m, press release) and the width of a proton (about 10⁻¹⁵ m, flagged as a standard figure).
> **A worked line:** "A strain of 10⁻²¹ is a 1 in a billion trillion change. The distance to the nearest star changed by that fraction is about 0.04 mm, a few hundredths of a millimetre."
> *Two limits.* The same strain is used for every length so you can compare them; real waves from other sources have other strengths. The nearest star's distance, the light-year in metres, Earth's width and the proton's width are standard figures with no source read here (only LISA's 2.5 million km and LIGO's limit are sourced); the 0.04 mm is calculated.
> Links: LIGO Lab, "LIGO Key Facts" (`https://www.ligo.caltech.edu/page/facts`); LIGO Lab press release of 11 February 2016 (as in tutor point 7).

### 6. How scientists know it is not noise
> A LIGO mirror feels earthquakes anywhere in the world, traffic, farm machinery, aircraft, lightning and wind (LIGO Lab). So how can a signal be trusted?
> - **Two detectors, 3,002 km apart.** Each has its own local shaking. "Computers ignore vibrations that differ" and look only for those that look the same at both. A wave travelling at light speed takes at most about **10 milliseconds** to go from one to the other, so a similar signal more than 10 ms apart is thrown out (LIGO: "vetoed").
> - **Known noise is measured and removed.** Seismometers, magnetometers, microphones and gamma-ray detectors record the shaking so it can be filtered out (LIGO FAQ).
> - **The shape must match the theory.** Signals are compared with patterns "derived directly from the equations of general relativity" (LIGO FAQ).
> - **Many detectors agree.** The more detectors feel the same signal at the same time, the more certain it is that it did not start on Earth.
> - **A very high bar.** LIGO says it wants to be "more than 99.9999% sure" a signal was not Earthly noise before announcing a detection.
> **A trial run: the Big Dog (2010).** LIGO and Virgo scientists secretly tested themselves. A few people added fake signals to the data without telling the analysts, to test "the full procedure". On **16 September 2010** a strong signal appeared, seeming to come from the constellation Canis Major, the "Big Dog". The teams treated it as real and wrote up a paper. The secret envelope was opened on **14 March 2011**: it was a "blind injection", a fake. Their own estimate had been that a noise coincidence like it might happen **once in 7,000 years**, and "no plausible scenario" other than the injection could be found.
> **Try it (interactive: the 10 millisecond rule).** A slider for the gap in arrival time between Hanford and Livingston, 0 to 20 ms. Under it: **"Kept"** (the gap is at most the light-travel time between the sites, 3,002 km ÷ 299,792 km/s = 10.01 ms) or **"Thrown out: a wave could not have caused this"**. The 10.01 is calculated from the sites' distance and the speed of light. (This is the limit only; Experiment 6 uses the actual arrival times to find a direction.)
> *Two limits.* "Once in 7,000 years" is the team's later estimate, not a measurement; the quoted "more than 99.9999%" is LIGO's stated goal. Which kind of fake signal was injected is not given here (it was not read on an official page).
> Links: LIGO Lab, "LIGO's Dual Detectors" (`https://www.ligo.caltech.edu/page/ligo-detectors`); LIGO FAQ (`https://www.ligo.caltech.edu/page/faq`); LIGO Scientific Collaboration, "Blind injection stress-tests LIGO and Virgo's search for gravitational waves" (`http://www.ligo.org/blind-injection/`).

### 7. Join in: Gravity Spy
> Even a good detector gets short bursts of noise called **glitches**: scattered laser light, ground vibration, a glitch in the electronics. Zooniverse says glitches "greatly complicate the identification and analysis of gravitational-wave signals". **Gravity Spy** asks volunteers to look at pictures of the data and sort the glitches into types, so that scientists can find where each comes from and fix it.
> - **How many have helped.** About 6.25 million classifications by about 40,000 volunteers, as counted by Zooniverse on 28 November 2026. The project started on 12 October 2016.
> - **What they found.** Zooniverse says the volunteers "identified multiple new types of glitch".
> - **Machines help too.** Because "there are too many glitches for humans to study all of them", the volunteers' labels also train computer classifiers.
> - **Funding.** The U.S. National Science Foundation.
> *Two limits.* The counts are Zooniverse's own project figures read from its public data on one day, not a sentence on a page; the number of volunteers is Zooniverse's field "classifiers", which may count each login once.
> Links: Zooniverse, "Gravity Spy" (`https://www.zooniverse.org/projects/zooniverse/gravity-spy`); Gravity Spy, "Research" (`https://www.zooniverse.org/projects/zooniverse/gravity-spy/about/research`).

### 8. The network grows: detections and sky patches (a chart)
> **How many so far?** LIGO, Virgo and KAGRA report **390 confirmed gravitational-wave events since the first in 2015**, in the catalogue "GWTC-5.0" of **26 May 2026**; 161 were new in that release (10 April 2024 to 28 January 2025). The whole fourth observing run, which ended on 19 November 2025, produced "approximately 300 significant" signals, not all catalogued yet. *This count grows every time new data are released.*
> **Where in the sky?** Two detectors can only narrow a signal to "100 to 1,000 square degrees of sky"; adding a third helps; LIGO says adding LIGO-India would improve it "to just 10 square degrees"; the best so far, event GW240615 with LIGO Hanford, LIGO Livingston and Virgo, was placed "within an area of just 6 square degrees".
> **A chart (drawing, from the module):** horizontal log-scale bars of the sky patch: the whole sky (41,253 square degrees, calculated as 4π × (180 ÷ π)²), 1,000, 100, 10 and 6, each with its percentage of the sky (2.4 %, 0.24 %, 0.024 % and 0.015 %).
> **How many detectors do you need?** LIGO says two are the minimum to be sure a signal is real; "at least four comparable detectors" operating together are needed to place a source anywhere in the sky; LIGO-India "will be the all-important fifth".
> *Two limits.* The sky areas are LIGO's quoted figures for typical and best cases; the percentages are calculated here. Experiment 6 shows how the arrival times give a direction.
> Links: LIGO Lab, GWTC-5.0 news release of 26 May 2026 (`https://www.ligo.caltech.edu/news/ligo20260526`); LIGO Lab, GWTC-4.0 release of 26 August 2025 (`https://www.ligo.caltech.edu/news/ligo20250826`); KAGRA, "Completion of LIGO-Virgo-KAGRA's Fourth Observing Run" (19 November 2025; `https://gwcenter.icrr.u-tokyo.ac.jp/en/archives/2069`); LIGO Lab, "LIGO-India" (as above).

### 9. The future, and three kinds of "pitch" (two pictures and a chart)
> Waves come in very different "pitches", and one kind of detector can only hear one range, "just as human ears are sensitive to a certain range of sound frequencies" (LIGO). **A chart (drawing, from the module):** three bars on a log scale of frequency in hertz (cycles per second):
> - **Ground detectors** (LIGO, Virgo, KAGRA): about **10 to 2,000 Hz** (from a LIGO educators' guide).
> - **Space detector LISA:** waves lasting **seconds to several hours** (ESA), about 0.0001 to 1 Hz (calculated, with "several hours" taken as 3).
> - **Pulsar timing:** waves of **months to decades** (NANOGrav), about 10⁻⁹ to 10⁻⁷ Hz (calculated, from 30 years to 1 month; "nanohertz").
> **LISA.** Three spacecraft flying in a triangle behind the Earth, **2.5 million km** from each other, linked by lasers; its mirrors are free-floating cubes (ESA). Launch planned **about 2035** (ESA says "August 2035 as of mid 2026"; NASA says "mid-2030s"); designed to detect waves such as those from the merging of giant black holes in the middles of galaxies.
> **Pulsar timing.** In June 2023 the NANOGrav team reported **evidence** of a low-frequency background, using 15 years of timing from 68 pulsars (spinning neutron stars whose pulses are very stable "precise cosmic timepieces"). A wave stretches and squeezes space so some pulses arrive a few hundred billionths of a second early or late; the pattern across many pairs of pulsars matches what general relativity predicts. It is "evidence", not a detection (the paper's abstract gives about 3 to 4 σ), and may come from pairs of giant black holes, "although more exotic" sources "cannot be excluded".
> **On the ground.** Two further detectors are being planned: **Einstein Telescope** (three 10 km tunnels 250 to 300 m underground; its site is expected to be chosen "probably in 2027") and **Cosmic Explorer** (a 40 km and a 20 km detector in the United States; recommended, not yet funded for construction). **GEO600 will close at the end of 2026**, and the next joint observing run (O5) is "currently planned to start in 2028".
> *Two limits.* Dates are plans and change; the three bars' ranges are approximate and partly calculated, and no single official page gives all three numbers.
> Links: ESA, "LISA factsheet" (`https://www.esa.int/articles/about-us/directorates/science/lisa/lisa-factsheet`); ESA, "Capturing the ripples of spacetime: LISA gets go-ahead" (25 January 2024; `https://www.esa.int/articles/about-us/directorates/science/lisa/capturing-the-ripples-of-spacetime-lisa-gets-go-ahead`); ESA LISA FAQ (`https://www.cosmos.esa.int/web/lisa/faq`); NASA, "LISA" (`https://science.nasa.gov/mission/lisa/`); NANOGrav release, 28 June 2023 (`https://nanograv.org/news/15yrRelease`); NSF, "Gravitational waves from colossal black holes found using 'cosmic clocks'" (`https://www.nsf.gov/science-matters/gravitational-waves-colossal-black-holes-found-using-cosmic`); NANOGrav, "Low-frequency gravitational waves" (`https://nanograv.org/science/topics/low-frequency-gravitational-waves`); ESA, "The spectrum of gravitational waves" (`https://www.esa.int/media/the-spectrum-of-gravitational-waves`); Einstein Telescope, "in brief" (`https://www.einsteintelescope-emr.eu/en/einstein-telescope-in-brief/`); Cosmic Explorer (`https://cosmicexplorer.org/`).

**Pictures (new):**
- **LISA** (ESA, "LISA-inspired artwork", 25 January 2024; credit "ESA"; **viewed**: a dark teal field of galaxies with a faint bending grid, two black holes merging in the middle, and a glowing red-and-white triangle of laser lines to the left; the picture has dark edges at left and right). Licence on ESA's page: "CC BY-SA 3.0 IGO or ESA Standard Licence"; the draft uses the **ESA Standard Licence** (educational use, credit ©ESA, no change) and shows it uncropped. 
> **How to read this picture.** An artist's picture made for ESA. **The red-and-white triangle** is the three LISA spacecraft joined by laser beams. **The two dark discs in the middle** are two black holes merging, with the ripples they make drawn as a bending grid. **The small spirals** are galaxies.
> **Look at:** the triangle and the merging pair. **What it means:** LISA is meant to catch waves from giant black holes colliding, by watching how the three corners move as a wave passes. **Why it matters:** its arms would be 2.5 million km long, so it can feel waves of a much lower pitch than the ground detectors.
> **Where the real picture comes from.** *Imagined for explanation:* an ESA illustration; the spacecraft and the merger are not to scale. It carries no guess mark.
- **A pulsar-timing array** (NANOGrav, "Artist's interpretation of an array of pulsars being affected by gravitational ripples produced by a supermassive black hole binary in a distant galaxy", **Credit: Aurore Simonnet for the NANOGrav Collaboration**; **viewed**: a dark blue and teal scene with a bending glowing grid across the lower half, several bright stars with trailing beams, and a pair of black holes in a swirling disc at the upper left). NANOGrav's press page says its media assets are "licensed under a Creative Commons Attribution 4.0 International License".
> **How to read this picture.** An artist's picture. **The bright stars with beams** are pulsars. **The bending grid** is spacetime, rippled by a wave. **The pair of black holes at the upper left** is the kind of source that may have made it.
> **Look at:** the beams crossing the rippling grid. **What it means:** the ripples change how long each pulsar's pulse takes to reach us, a little early or late. **Why it matters:** the pulsars act like a galaxy-sized detector for the slowest waves of all.
> **Where the real picture comes from.** *Imagined for explanation:* an illustration by Aurore Simonnet for the NANOGrav Collaboration (CC BY 4.0). It carries no guess mark.

## 10. A generous link list, and a source note
Gravity 7 has about 24 links. This guide's sections would carry **about 40 links in all** (counted above), each fetched and read on 2026-11-28 through a helper. Links are grouped under their sections; none of them is placed before Part 1.
**Source note, shown at the end of the guide (as in Gravity 7):** "Each link opens in a new tab. The pages were read through summaries on 28 November 2026, so a quotation should be checked against the live page. Some text in this guide is the page's own plain-words reading and not from a page that was read: the sentence that a gravitational wave does not need air to travel through (section 1); the comparison of a person with two black holes (section 4); the size ladder's standard figures (section 5); and the frequency ranges for LISA and pulsar timing, which are calculated from the periods the pages give (section 9). Dates, counts and plans change."

## 11. Physics module (planned, tested, §9, §10)
In `gravitationalWaveExperiment.ts` (or a sibling file), small functions that hold sources and do arithmetic: 
- `ligoHistory()`: the dated steps of section 2 (1916, 1980, 1984, 1990, 1991, 1992, 1994–98, 1999–2002, 2002–05, 2005–10, 2008, 2010–14, 2015), the 99 and 31 years; `detectorTable()`: the six detectors' arm lengths (4, 4, 3, 3, 0.6, 4 planned in km) and the 3,002 km between the LIGO sites.
- `sizeLadder(length)` and `SIZE_LADDER_LENGTHS`: strain × length for LIGO's arm, Earth's width, a LISA arm and the nearest star; the reference marks 10⁻¹⁹ m and 10⁻¹⁵ m.
- `lightTravelMilliseconds(distanceKm)` and `tenMillisecondRule(gapMs)`: 3,002 km ÷ 299,792.458 km/s = 10.014 ms, and whether a gap is kept.
- `skyPatches()`: the whole sky 4π × (180/π)² = 41,253 deg², the quoted 1,000, 100, 10 and 6, and each as a percentage.
- `detectionCounts()`: 390, 161, 128, about 300 with their dates.
- `frequencyBands()`: ground 10–2,000 Hz; LISA from periods 1 s to 3 h; pulsar timing from 30 years to 1 month; all in hertz.
- Tests: each source figure; 10.01 ms; 3,002 km gives a kept gap at 10.0 ms and a vetoed gap at 10.1 ms; 41,253; 6 deg² is 0.0145 percent; arm lengths in order; 4 × 10⁻¹⁸ for the LIGO arm; the nearest star's change is about 4 × 10⁻⁵ m; the three frequency bands do not overlap and are in order; deterministic.

## 12. Source table (dates read 2026-11-28)
| Statement | Source | Status |
|---|---|---|
| "ripples in space-time", the speed of light; every accelerating object makes waves, too small to detect; four kinds; only inspirals found so far; Big Bang "possible" | LIGO Lab, "What are GW?" and "Sources and Types" (`curl`, verbatim); NASA Space Place (4 Jun 2020) | Read |
| Sound needs molecules; the vacuum keeps sound out; the "chirp" is a translation | LIGO FAQ; LIGO Scientific Collaboration | Read (the FAQ does not say gravitational waves are not sound) |
| A gravitational wave needs no material | | **No source read** (this page's reading) |
| LIGO's history 1970s to 2015 | Caltech, "A Brief History of LIGO" (16 Feb 2016) | Read (verbatim) |
| Detector table; Virgo, KAGRA, GEO600, LIGO-India facts | LIGO Lab, Virgo, EGO, KAGRA (19 Nov 2025), AEI (9 Apr 2026), LIGO news (17 Apr 2023) | Read (curl); KAGRA's old "About" page not used for status |
| Two detectors 3,002 km apart; the 10 ms rule; "vetoed"; 99.9999%; known noise measured | LIGO Lab, "Dual Detectors"; LIGO FAQ | Read (verbatim) |
| The Big Dog (16 Sep 2010; opened 14 Mar 2011; once in 7,000 years; Canis Major) | LIGO Scientific Collaboration, "Blind injection stress-tests…" | Read (verbatim); the page's date is not shown |
| Gravity Spy: glitches, "new types", funding, machine learning | Zooniverse project and "Research" pages | Read |
| Gravity Spy counts: 6,251,456 and 40,237 on 28 Nov 2026 | Zooniverse public API | **Read from the API**, not a page of prose |
| 390 confirmed events; 161 new; sky areas 100–1,000, 10 and 6 deg²; "four detectors"; LIGO-India "the fifth" | LIGO Lab GWTC-5.0 (26 May 2026), LIGO-India page, LIGO news (17 Apr 2023) | Read |
| LISA: 2.5 million km, three spacecraft, launch about 2035 | ESA factsheet, ESA FAQ (mid 2026), NASA | Read; ESA and NASA dates differ |
| Pulsar timing: 15 years, 68 pulsars, "evidence", 3–4 σ | NANOGrav (28 Jun 2023), NSF (29 Jun 2023, updated 9 Mar 2026), the paper's abstract on par.nsf.gov | Read; the σ is from the abstract only |
| Ground detectors 10–2,000 Hz | LIGO educators' guide (a PDF, text extracted by script) | Read; approximate |
| Einstein Telescope: 10 km tunnels, 250–300 m; site "probably in 2027"; Cosmic Explorer 40 km and 20 km | Einstein Telescope EMR page and news (5 Oct 2026); Cosmic Explorer site | Read; the collaboration site `et-gw.eu` could not be read |
| The five pictures and their credits and terms | LIGO image-use policy; ESA terms; NANOGrav press page | Policy and terms read; all five pictures viewed 2026-11-28 |
| A solar mass, Earth's width, the nearest star's distance, the light-year in metres, a proton's width | Standard figures | **No source read** |

## 13. Checked and not checked
- **Read:** all the sources above, through helpers; the pictures were viewed.
- **Not read:** `et-gw.eu`; any Indian-government page for LIGO-India's date; the paper's own text for the pulsar σ; the Virgo and AEI picture terms (none stated).
- **Not checked:** the built page, narrow widths, dark mode, other browsers, a real learner.

## Decisions for the owner (defaults in bold)
1. **The guide's nine sections (§1 to §9)** and its place after the tutor's explanation. **Build all nine.**
2. **The two interactive elements** (the size ladder in section 5, the 10 millisecond rule in section 6). **Build both.**
3. **The three drawings from the module** (the timeline, the sky-patch chart, the frequency-band chart) and the arm-length bar chart in section 3. **Build all four.**
4. **The five new pictures:** the LIGO artwork (section 1), the LISA and NANOGrav illustrations (section 9) are cleanly licensed; **the Virgo and GEO600 photographs (section 3) are third-party pictures hosted by LIGO** (no terms on Virgo's or AEI's own sites). **Use both with their credits**, or drop them and keep the table.
5. **Section 1's own-reading sentence** (a wave does not need air), flagged. **Keep it, flagged in the source note**, or drop it.
6. **Section 4's comparison of a person with two black holes**, with its unsourced solar mass. **Keep it as a light touch, flagged**, or drop it.
7. **Wording of "evidence, not a detection" for pulsar timing and the 3–4 σ from the abstract.** **Keep.**
8. **LIGO-India, GEO600 and LISA plans with their dates and the "dates change" caveat.** **Keep.**
9. **Where the link list goes:** inside each section, as in Gravity 7. **Yes.**
10. **Recording the Gravity 7 standard in `CLAUDE.md` and `docs/AUDIT-PLAN.md`:** **do not edit them; keep it in my notes** (I'll record it only if you ask).
