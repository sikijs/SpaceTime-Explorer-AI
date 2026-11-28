# Draft wording: Gravity and Curved Spacetime Experiment 9, added detail
Date: 2026-11-28 | Status: **BUILT on 2026-11-28 after the owner answered "all defaults" to the nine decisions; checked in Chrome on 2026-11-28; committed `74cf370` and `c2710f1`.** Differences from this draft, as built: (1) NIST's 7, 45 and 38 are *not* the page's numbers rounded (45.72 rounds to 46), so the sentence says "agree to within 1 microsecond a day" and the test checks that; (2) the 360 is shown as "roughly 360" (the module gives 361.3; the caption rounds to the nearest ten and shows the division 0.896 ÷ 0.00248). Was: **DRAFT, not built, nothing approved.** The added-detail pass of the Gravity group (Experiments 1 to 6 and 8 done, Experiment 7 skipped; this is the last one). Follows `08-enrichment-draft-wording.md`. Sources were fetched on 2026-11-28 through helpers; **WebFetch returns a small-model extraction, so every quotation below must be checked against the live page before it is shown to a learner** (the same open item as Experiments 5 and 8).

## What this change would do (and leave alone)
- **Introduction (§1):** a recap of the earlier experiments, "Why does a GPS satellite need a clock at all?" (how GPS turns signal time into distance, with worked numbers), a labelled set-up drawing with a caption, a "how the page is laid out" paragraph, three neutral links and four new words. All of it is neutral: it does not say whether a satellite clock runs fast or slow, whether the effects cancel, or how big they are (§12).
- **Tutor (§2 to §4):** point 8, the first real test in orbit (NTS-2, 1977); point 9, a modern test with two Galileo satellites (2018) with a comparison drawing; and one added sentence in point 5 giving a second source for the page's own numbers (NIST).
- **Links after the tutor (§5):** four added, one reworded note.
- **Physics module (§6):** small tested functions for every new number.
- **Does not change** the three guesses, the orbit drawing, the graph, the guess marks, Parts 1 to 3, the closing synthesis or any existing physics number.
- **Why the real tests are in the tutor only:** they say that the clocks do run fast, so they would give away guess 3 (§12).

## Findings from the source search (please read first)
1. **NIST gives the page's own split.** NIST, "Putting Einstein to the Test" (published 3 April 2025): speed effect "7 microseconds per day" behind, height effect "45 microseconds per day" ahead, net "38 microseconds per day faster". The page's −7.21, +45.72, +38.51 agree to within 1 µs/day (they are not NIST's numbers rounded: 45.72 rounds to 46 and 38.51 to 39). The existing "Open" item (no source for the split) is therefore partly answered, and the Part 4 links note (which says no page gives the microseconds per day) is out of date. Changing that note is decision 6.
2. **ESA's own text contradicts itself.** ESA's 2018 page says the clocks run faster "amounting to a few tenths of a microsecond per day, which would result in navigation errors of around 10 km daily". A few tenths of a microsecond is about 100 m, not 10 km (10 km needs about 33 microseconds). It is very probably a slip for "a few tens". **I quote only "around 10 km daily" and leave out the "few tenths".**
3. **No usable picture.** No ESA or NASA image of these tests came with a credit line and usage terms I could read (ESA image pages returned 404; the one ESA picture with a credit, "ESA-P. Carril", says "ESA Standard Licence", whose text could not be fetched). NASA and NOAA pictures carry credit lines but no terms were read. **No photograph is proposed** (decision 8).
4. **Ashby could not be fetched from Springer or EMIS** (the page's existing link is the EMIS mirror). The NIH PubMed Central copy, https://pmc.ncbi.nlm.nih.gov/articles/PMC5253894/, was read (about 80 percent; the NTS-2 passage is in the part read).
5. **Two papers, two results.** Delva et al. give 0.19 ± 2.48 × 10⁻⁵ (factor 5.6 better than Gravity Probe A); Herrmann et al. give 4.5 ± 3.1 × 10⁻⁵ for the redshift alone (factor 4). ESA says "about a fivefold improvement" for both. The draft shows both.

## 1. Introduction: new paragraphs and a drawing
Placed after "The question" and before "A daily-life picture". Nothing says which way a satellite clock goes.

> **What the earlier experiments showed.** This page puts together three things you have met.
> - **"Relativity of Time and Motion", Experiments 3 and 4:** movement changes how fast a clock ticks.
> - **This group's Experiment 2:** height in a gravitational field changes how fast a clock ticks.
> - **This group's Experiment 6:** a satellite in a circular orbit has a speed that goes with its height, so a higher orbit means a different speed.
>
> Those were separate experiments. A satellite is in all three situations at once, and this page asks what that does to its clock.
>
> **Why does a GPS satellite need a clock at all?** A GPS satellite does not look at you. It sends out a radio signal that carries two things: where the satellite is and what time its own clock shows when it sends the signal. Your phone notes the time the signal arrives. The signal travels at the speed of light, so the difference between the two times gives the distance:
> - distance = speed of light × travel time.
> - **Worked example.** A satellite straight overhead at 20,200 km: 20,200 km ÷ 299,792 km/s ≈ 0.067 seconds, about 67 thousandths of a second. (A real signal usually travels further, because the satellite is rarely straight overhead.)
> - **A tiny clock error is a real distance error.** Light goes about 0.3 metres (30 cm) in one nanosecond, a billionth of a second. So a clock that is wrong by 1 nanosecond puts the distance wrong by about 30 cm, and one that is wrong by 1 microsecond (1,000 nanoseconds) puts it wrong by about 300 metres.
> - **One satellite is not enough.** With the distance to four or more satellites, a receiver can work out where it is, as NASA Space Place says. GPS.gov says the satellites are arranged so that a user can see at least four from almost anywhere on Earth.
>
> **How big is the system?** GPS.gov counted 31 operational GPS satellites on 3 July 2023. They fly at about 20,200 km, and NASA says each goes round Earth every 12 hours. Each carries atomic clocks. So the signal's time is only as good as the clock that sends it.
>
> **How the page is laid out.** *(placed after "Your guesses and the real pictures")* Part 1 (amber) is where you make three guesses and then watch three orbits, one at a time: choose an orbit, press Run, then choose the next. Part 2 (pink) lets you choose an altitude of your own. Part 3 (teal) holds the results and Part 4 (blue) is the tutor, which opens after you have run all three orbits. More reading is listed after the tutor.

**Set-up drawing (new, after "What happens"),** on the dark picture background, not to scale and labelled so. Earth as a circle in the middle with a small marker labelled "a receiver on the ground (your phone)" and a second labelled "a clock on the ground (the reference)". Three dashed rings, labelled "low orbit, the space station, about 400 km", "GPS orbit, about 20,200 km" and "geostationary orbit, about 35,786 km" (the same square-root distance scale as Part 1, which the note says). One small satellite on the GPS ring, labelled "a GPS satellite (carries an atomic clock)", and a cyan wavy line from it to the receiver labelled "radio signal: carries the satellite's position and its clock's time". **No graph, no clock reading, no plus or minus sign and nothing white** (white means the learner's guess).

> **How to read this drawing.** It is a sketch of the set-up, made for this page. It shows what is involved, not what happens to the clocks.
> - **The circle** is Earth. **The three dashed rings** are the three orbits you will watch in Part 1. Their distances are drawn on a squeezed scale so all three fit, so the rings are not to scale.
> - **The satellite on the middle ring** is a GPS satellite. **The wavy cyan line** is its radio signal travelling to the receiver on the ground.
> - **The two small markers on Earth** are a receiver and a clock. The clock is the reference that later pictures compare a satellite's clock with.
>
> **Look at:** the cyan line from the satellite to the receiver. **What it means:** the signal carries the satellite's clock time, and the receiver turns the travel time into a distance. **Why it matters:** the satellite's clock is the only thing that tells the receiver when the signal was sent, so the whole system rests on that clock being right.
> **Look at:** the three rings. **What it means:** these are the three orbits in Part 1: about 400 km, about 20,200 km and about 35,786 km. **Why it matters:** the page asks how a clock changes as the orbit gets higher, so you need to know what low, GPS and very high look like.
>
> **Where the real picture comes from.** *Imagined for explanation:* a drawing made for this page. It is not a photograph and not a measurement, and it carries no guess mark.

### 1.1 Three neutral links above Part 1 (the existing note says links wait until after the tutor)
All three say nothing about relativity or about whether a clock runs fast or slow (checked 2026-11-28, through a helper). The existing NASA Space Place orbit link stays.
> **NASA Space Place, "How Does GPS Work?"** (`https://spaceplace.nasa.gov/gps/en/`; article dated 27 June 2019): plain language: GPS is a system of 30+ satellites, and a receiver that has its distance from four or more satellites knows where you are. It gives no figures for the clocks.
> **NASA, "GPS" (Space Communications and Navigation)** (`https://www.nasa.gov/directorates/somd/space-communications-navigation-program/gps/`; last updated 25 September 2023): a receiver finds its position by calculating how long signals took to reach it; the satellites orbit at about 20,200 km every 12 hours and carry atomic clocks.
> **NIST, "Knowing Where We Are"** (`https://www.nist.gov/atomic-clocks/knowing-where-we-are`; updated 2 July 2025): why GPS needs atomic clocks, and how the satellites' clocks are checked against better clocks on the ground. It does not say which way the satellite clocks change.

The note under "Want to know more?" would say: "Three plain pages about how GPS works are listed here. The pages that say how a satellite's clock changes, and the original sources, are listed after the tutor, because they would give away what you are about to guess."

### 1.2 New words (added to the introduction and the words box)
- **Nanosecond (ns):** one billionth of a second. 1,000 ns is 1 µs.
- **Atomic clock:** a very steady clock that counts the vibrations of atoms. GPS satellites carry them.
- **Receiver:** the part of a phone or other device that picks up the satellites' signals.
- **Constellation:** a group of satellites working together. GPS has more than 30.

## 2. Tutor, point 8: the first test in orbit
New point after point 7. Shown only when the explanation opens.

> **8. The first real test, in 1977.** Before the GPS system was finished, a test satellite called NTS-2 (launched 23 June 1977) carried the first caesium atomic clock ever put in orbit. Nobody was sure of the size, or even the sign, of the change, and Ashby (2003) says some people doubted that relativity needed to be included at all. So the satellite was built with a switch: a circuit that could shift the clock's rate if relativity turned out to be right. The clock ran for about 20 days with the switch off, so that its real rate could be measured.
> - **The result.** Compared with clocks on the ground, the orbiting clock ran fast by **442.5 parts in a trillion**. General relativity predicted **446.5**.
> - **What "parts in a trillion" means.** 446.5 parts in 10¹² is 4.465 × 10⁻¹⁰, a clock that gains 4.465 seconds in every 10 billion. In one day (86,400 seconds) that is 4.465 × 10⁻¹⁰ × 86,400 ≈ 0.0000386 seconds, **about 38.6 microseconds a day**. This page found 38.51 at GPS height.
> - **How close it was.** The two numbers differ by 4.0 parts in a trillion, which is 4.0 ÷ 446.5 ≈ 0.9 percent. Ashby calls it "about a 1% verification" of the speed and height effects together.
> - **The orbit.** Ashby gives the NTS-2 clock's height as 4.2 Earth radii from Earth's centre. The GPS orbit on this page is 26,571 km ÷ 6,371 km ≈ 4.17, so it was almost the same height.
>
> **Two limits.** It is one clock in one orbit, and the test says the two effects together match the prediction to about 1 percent, not that each one does. And "a clock that gains 4.465 seconds in every 10 billion" is this page's plain way of writing 4.465 × 10⁻¹⁰.

Numbers: NTS-2 launch date, "first Cesium atomic clock to be placed in orbit", the synthesizer, "about 20 days", +442.5 and +446.5 parts in 10¹², "about a 1% verification" and "4.2 earth radii" are Ashby's, Section 5, read in the PubMed Central copy on 2026-11-28 through a helper. **Calculated here (§9):** 4.465 × 10⁻¹⁰, 38.6 µs/day, the 4.0 gap, 0.9 percent and 4.17. "A circuit that could shift the clock's rate" is my plain wording for the "frequency synthesizer".
**Owner decision 3 (new).** The draft names the 1977 satellite and its switch. Keep it, or say only "an early test satellite"?

## 3. Tutor, point 9: a test with two Galileo satellites, and a drawing
New point after point 8.

> **9. A modern test, 2018: two satellites in the wrong orbit.** In August 2014 two European Galileo navigation satellites (Galileo 5 and 6) were put into the wrong orbit by a rocket fault. They could not be used for navigation, but their orbits are stretched into an oval, so each one climbs and falls about **8,500 km twice a day** (ESA). Their clocks therefore sit at changing heights, and the height effect changes with them. Two teams measured that change, one in France (SYRTE, Observatoire de Paris) and one in Germany (ZARM, Bremen), with the satellites' very steady hydrogen maser clocks and laser tracking.
> - **The result.** Delva and colleagues used 1,008 days of data. They measured how far the real change is from Einstein's prediction: **0.19 ± 2.48 × 10⁻⁵**. Zero would mean no difference at all, and the 0.19 is far smaller than the give-or-take of 2.48, so no difference was found. A second team's analysis (Herrmann and colleagues) gave 4.5 ± 3.1 × 10⁻⁵ for the same effect.
> - **What 2.48 × 10⁻⁵ means.** It is 0.00248 percent. Weigh a 70 kg person and be wrong by that fraction, and the scale is off by 70 kg × 2.48 × 10⁻⁵ ≈ 1.7 grams.
> - **Compared with the old best.** The earlier best test was Gravity Probe A in 1976, a rocket that carried a clock 10,000 km up. It confirmed the prediction to within about 140 parts per million (0.014 percent). ESA says the new tests improved on it about fivefold; Delva's paper says 5.6 times.
>
> **Two limits.** This tests the height effect only (the one called gravitational redshift in the papers), not the speed effect, and it is a different orbit from a GPS one. And the two teams' numbers differ because they are separate analyses with different data and clocks, so the page shows both.

**Drawing (new, in point 9),** "How closely three tests matched Einstein's prediction". Three horizontal bars on a log scale from 0.001 to 10 percent, each labelled: "NTS-2, 1977: the two effects together, 0.9 percent apart", "Gravity Probe A, 1976: the height effect, within 0.014 percent", "Two Galileo satellites, 2018: the height effect, within 0.0025 percent". Shorter is closer. Colours: not white, not the page's violet, green or amber. Under it a note: "The first bar is the gap between measurement and prediction; the other two are the give-or-take of the measurement. They answer slightly different questions, so compare them as a rough guide only."
> **How to read this drawing.** Each bar is how far from Einstein's prediction a test could rule out a difference. A shorter bar means a closer match. The scale goes up by a factor of ten at each step, so a bar one step shorter is ten times closer.
> **Look at:** the first bar against the third. **What it means:** the 1977 satellite matched to about 0.9 percent; the 2018 satellites to about 0.0025 percent, roughly 360 times closer (0.9 ÷ 0.00248). **Why it matters:** the idea was tested in orbit from the very first GPS-type clock, and the tests have only got more exact.
> **Look at:** the middle bar. **What it means:** a 1976 rocket test, 0.014 percent. **Why it matters:** it stood as the best test for more than 40 years, until the Galileo satellites went into the wrong orbit.
> **Where the real picture comes from.** *Measured:* the percentages are the published results of the three tests (Ashby 2003; ESA and Delva et al. 2018). *Calculated here:* the bar lengths, the percentages and the 360. *Imagined:* nothing.

Numbers: ESA, "Galileo satellites prove Einstein's Relativity Theory to highest accuracy yet" (4 December 2018; read in full, 2026-11-28): "about a fivefold improvement", "more than a thousand days", the two teams, "stranded in incorrect orbits by a malfunctioning Soyuz upper stage", "some 8500 km twice per day", Gravity Probe A "10 000 km", "140 parts per million". Delva et al., Phys. Rev. Lett. 121, 231101 (2018), arXiv 1812.03711, read in full: 1,008 days, 0.19 ± 2.48 × 10⁻⁵ at 1 sigma, factor 5.6, Galileo 5 and 6 named Doresa and Milena (left out of the page). Herrmann et al., Phys. Rev. Lett. 121, 231102 (2018), arXiv 1812.09161, read in full: 4.5 ± 3.1 × 10⁻⁵ for the redshift alone, "factor of 4". **Calculated here (§9):** 0.00248 percent, 1.7 g, 0.014 percent, 360 and the bar positions.
**Owner decision 4 (new).** Add point 9 and its drawing? (Default: yes.) The altitude range of the wrong orbit is **not** given, because the figure found (13,713 to 25,900 km) is the orbit before it was adjusted; ESA says only "8,500 km".

## 4. Tutor, point 5: one added sentence (the second source for the page's numbers)
> **A second source gives the same numbers.** NIST ("Putting Einstein to the Test") says GPS satellites hurtle so fast that special relativity should make them fall behind ground clocks by 7 microseconds a day, that the lower gravity there should speed them up by 45, and that together they run 38 microseconds a day faster. This page found −7.21, +45.72 and +38.51 (calculated here). They agree to within 1 microsecond a day; they are not the page's numbers rounded, because 45.72 rounds to 46.

Existing text stays. The reworded links note is decision 6. NIST's page also says GPS "could be seen as the longest-running test we have of Einstein's theories"; not used in the point, left for the link line.

## 5. Links after the tutor (four added) and the reworded note
> **NIST, "Putting Einstein to the Test"** (published 3 April 2025; read 2026-11-28): the plainest page found that gives 7, 45 and 38 microseconds a day.
> **ESA, "Galileo satellites prove Einstein's Relativity Theory to highest accuracy yet"** (4 December 2018): the wrong-orbit test in plain words. It is archive content; its "few tenths of a microsecond" is not used (see finding 2).
> **Delva et al. (2018), "A gravitational redshift test using eccentric Galileo satellites"** (`https://arxiv.org/abs/1812.03711`): a technical paper; the abstract and conclusion give the result used in point 9.
> **Ashby (2003), the copy on PubMed Central** (`https://pmc.ncbi.nlm.nih.gov/articles/PMC5253894/`): the NTS-2 story is in Section 5. A harder page.

**Reworded note (decision 6).** The note now says no page gives the microseconds per day. It would say: "NIST gives about 7, 45 and 38 microseconds a day; this page's split is calculated here and matches. They were read through summaries on 28 November 2026, so a quotation should be checked against the live page."

## 6. Physics module (planned, tested, §9, §10)
In `gpsTimeDilationExperiment.ts`, small functions that only hold sources and do arithmetic:
- `signalTravelNumbers()`: c = 299,792,458 m/s; the overhead signal time at 20,200 km (0.0674 s); metres per nanosecond (0.2998); metres per microsecond (299.8).
- `realTestNumbers()`: NTS-2 (442.5, 446.5, gap 4.0, 0.896 percent, 4.465 × 10⁻¹⁰, 38.58 µs/day, 4.2 radii and the GPS 4.17); Galileo (1,008 days, 0.19, 2.48 × 10⁻⁵, 0.00248 percent, factor 5.6, 70 kg → 1.74 g, Herrmann 4.5 and 3.1); Gravity Probe A (1.4 × 10⁻⁴, 0.014 percent); the bar positions; NIST's 7, 45 and 38.
- Tests: the source figures; 38.58 is within 0.1 of the page's GPS net (38.51); NTS-2's gap is under 1 percent; 4.17 is within 0.05 of 4.2; Galileo's 2.48 × 10⁻⁵ is 0.00248 percent and less than Gravity Probe A's 0.014 percent; the three bars are in order; NIST's 7, 45 and 38 are the page's rounded −7.21, +45.72 and +38.51; the 1.74 grams; one nanosecond is within 1 percent of 30 cm; deterministic.

## 7. Source table (§29 rule 3, dates checked 2026-11-28)
| Statement | Source | Status |
|---|---|---|
| A receiver finds its position from signal travel time; GPS orbits at about 20,200 km every 12 hours; atomic clocks on board; "over 30" satellites | NASA SCaN, "GPS" (updated 25 Sep 2023) | Read through a helper (full extract); no relativity text |
| A receiver that has its distance from four or more satellites knows where you are; 30+ satellites | NASA Space Place, "How Does GPS Work?" | Read (extract); gives no clock figures |
| 31 operational satellites on 3 July 2023; "approximately 20,200 km"; at least four visible from nearly anywhere | GPS.gov, "Space Segment" | Read (extract); no update date on the page; the constellation picture has no credit line read |
| Atomic clocks essential; the clocks drift and are corrected from the ground | NIST, "Knowing Where We Are" (2 Jul 2025) | Read (extract) |
| 7, 45 and 38 microseconds a day; "longest-running test" | NIST, "Putting Einstein to the Test" (3 Apr 2025) | Read (extract) |
| NTS-2: 442.5 against 446.5 parts in 10¹², "about 1%", 4.2 Earth radii | Ashby 2003, Section 5 (PubMed Central copy) | Read (about 80 percent of the text; the sub-section number was not found). The Springer, EMIS and Living Reviews copies could not be fetched |
| One nanosecond is about 30 cm | Ashby 2003 ("Timing errors of one ns will lead to positioning errors of the order of 30 cm") | Read through the helper; also **calculated here** from c |
| Galileo 5 and 6 test, 8,500 km, over 1,000 days, fivefold, Gravity Probe A 140 ppm | ESA, 4 Dec 2018 | Read in full; contains one slip (finding 2) |
| 1,008 days; 0.19 ± 2.48 × 10⁻⁵; factor 5.6 | Delva et al. 2018 | Read in full (arXiv HTML) |
| 4.5 ± 3.1 × 10⁻⁵; factor 4 | Herrmann et al. 2018 | Read in full (arXiv HTML) |
| Hafele and Keating's airplane clocks (1971) | USNO item on DVIDS (only one page read); the Science papers not read | **Not used** (decision 5) |
| A picture of the wrong orbit or of GPS | ESA ("ESA Standard Licence", terms not read); NASA and NOAA (terms not read) | **Not used** (decision 8) |
| The recap of earlier experiments and the set-up drawing | This site's own pages | Written from those experiments' text |

## 8. Checked and not checked
- **Read:** the sources in §7, all through helpers; the Delva, Herrmann and ESA texts in full.
- **Not read or not fetched:** the Springer, EMIS and Living Reviews copies of Ashby; ESA's image pages and licence text; the Hafele-Keating papers; the GPS.gov poster PDF.
- **Not checked:** the built page, narrow widths, dark mode, other browsers, a real learner.
- **Outside this pass (not changed):** the chapter summary in `src/App.tsx` still says "the first calculation in the whole project" and "two-chapter journey" (the open item of 2026-11-13).

## Decisions for the owner (defaults in bold)
1. **Introduction additions (§1):** recap, "Why does a GPS satellite need a clock at all?" with the 0.067 s and 30 cm numbers, "How big is the system?", layout paragraph and set-up drawing. **Add.**
2. **Three neutral links above Part 1 (§1.1)** and the four new words. **Add.**
3. **Point 8, NTS-2 (§2):** **name the 1977 satellite and its switch**, or say "an early test satellite".
4. **Point 9, Galileo, and the comparison drawing (§3).** **Add.**
5. **Hafele and Keating's airplane clocks:** only one secondary page (a US Navy anniversary item: predicted 40 ± 23 ns lost eastward and 275 ± 21 ns gained westward, measured 59 ± 10 and 273 ± 7) was read. **Leave out until a second source is read.**
6. **NIST's 7, 45 and 38 (§4, §5):** add the sentence in point 5, and **reword the links note** that now says no page gives them.
7. **Links after the tutor (§5):** the four added. **Add.**
8. **No photograph** (no credit and terms found). **Accept.**
9. **Wording for the ESA slip (finding 2):** quote only "around 10 km daily". **Accept.**
