# Draft wording: Spacetime Geometry Experiment 4 (What you see is the past), added detail (Gravity 7 standard)
Date: 2026-12-02 | Status: **BUILT on 2026-12-02 after the owner's "all defaults" to questions A to E and "wording approve" on the built page; documents and commits done at the owner's request.** Differences from this draft, as built: (1) the receding value at 70.6 degrees is 0.664 in the physics tests (the draft's first figure of 0.658 was computed at 70 degrees; the page text never used it); (2) the quotations from NASA Glenn, NASA Hubble, Chandra, NRAO, NASA's Hubble jet page and the NED essay were re-checked in the pages' own text before the build (NASA Glenn's sentence is split by an italic tag on the page); (3) the "Going further" list has 11 links; (4) the picture is the 1280-pixel ESA/Hubble copy shown at 420 pixels. *Was:* DRAFT, nothing built. Defaults applied from the owner's "all defaults" (see `04-enrichment-gap-report.md`): the lighter pass; one image; tutor points 7 to 10; the HST-1 disagreement shown openly; the formula from the NED essay with its caveat; a "Going further" list; unsourced items flagged; paperwork in the docs step.

## What this change would do (and leave alone)
- **Adds** four tutor points after point 6, one credited picture inside them, a "Going further" list after the explanation, a source note, and small tested functions and constants in the physics module.
- **Leaves alone:** the introduction, the prediction, Parts 1 to 3, Panel B and the white guess ring, the six existing links (at the end of Part 3), tutor points 1 to 6, the words box. Everything new comes after the tutor's explanation, because a real jet that looks faster than light would answer the prediction (§12).

## Numbers (checked on 2 December 2026)
- **NASA Hubble jet page, raw text:** "an apparent velocity of seven times the speed of light"; later "an apparent speed of four times faster than the speed of light"; "In reality, nothing can exceed the speed of light, so this 'superluminal' motion is an illusion"; "In essence the jet is chasing its own light"; the jet "at least at 99.97% the speed of light".
- **NRAO, 31 August 1994, raw text:** "the approaching condensation was apparently moving at 125 percent of the speed of light"; actually "92 percent of light speed"; "only 40,000 light-years away".
- **Papers on the M87 knot HST-1:** 1999: eight features at 4c to 6c, new features from HST-1 East at 6c (Biretta and others, ApJ 520, 621; free article); 2019: 6.3 ± 0.4c and 2.4 ± 0.6c (X-ray; arXiv 1905.04330); 2024: 6.6 ± 0.9c (Chandra; arXiv 2404.19272); 2026: 1.04 ± 0.04c in 2002 to 2005 and about 2.1 ± 0.05c in 2005 to 2022 (Hubble; arXiv 2601.18893).
- **My arithmetic (will be tests):** with β = 0.92 the apparent speed β sin θ ÷ (1 − β cos θ) is 1.25 at θ = 6.74° and at θ = 70.58°; the greatest value for any angle is βγ = 2.35; an apparent speed above 1 needs β above 0.707 (1 ÷ √2); 93,000,000 miles takes 8.32 minutes at light speed and 240,000 miles takes 1.29 seconds.

## 1. Physics module additions (tested before the interface, §9, §10)
In `src/physics/seeingThePast.ts` (existing functions unchanged). Constants, each with its source in a comment: the NRAO 1994 figures (125 percent, 92 percent); NASA's Hubble jet figures (7, 4, 99.97 percent); the HST-1 measurements above; NASA Glenn's distances (93,000,000 and 240,000 miles) and 8.3 minutes and 1.3 seconds; Andromeda's 2.5 million light-years.
Functions:
- `sidewaysApparentSpeed(beta, thetaDegrees)` = β sin θ ÷ (1 − β cos θ). **Tests:** 0 at θ = 0 and at 180° for the sideways part; 1.25 at β = 0.92 for θ = 6.74° and 70.58°; the receding value at 70.58° is 0.664 (below 1).
- `greatestApparentSpeed(beta)` = βγ. **Tests:** 2.347 at β = 0.92; a sweep over angles never exceeds it and reaches it where cos θ = β.
- `leastSpeedForSuperluminal()` = 1 ÷ √2. **Tests:** 0.7071; a sweep shows no angle gives an apparent speed above 1 for β just below it, and some angle does for β just above it.
- `anglesForApparentSpeed(beta, apparent)` = the two angles in degrees, or null. **Tests:** the two angles at (0.92, 1.25) and null above the greatest value.
- Light time to reach us, from the existing `lightTimeMinutes` (Spacetime Geometry 2's module): 93,000,000 miles gives 8.32 minutes (within 1 percent of NASA's 8.3); 240,000 miles gives 1.29 seconds (within 1 percent of 1.3).
Deliberate breaks (§10).

## 2. Tutor: four new points after point 6 (all after the explanation)

### Point 7, "You already see the past"
> **7. You already see the past.** This is not only a thing for spaceships. Light always takes time to arrive, so what you see has always happened already. NASA's education pages say: "we see the moon and sun, not as they are now, but as they were 1.3 seconds and 8.3 minutes ago, respectively", and NASA's Hubble pages say the Andromeda galaxy is 2.5 million light-years away, so "observing Andromeda is like staring into a vision from 2.5 million years ago".
> **A worked check.** NASA gives the Sun's distance as 93,000,000 miles. Light covers about 186,000 miles every second, so 93,000,000 ÷ 186,000 = 500 seconds, about 8.3 minutes. For the Moon, 240,000 ÷ 186,000 = about 1.3 seconds. *(Our arithmetic, with NASA's distances; the exact figures are 8.32 minutes and 1.29 seconds.)*
> **What this means.** Everything you look at shows how it was a short while ago, or a very long while ago. **Why it matters.** It is the same effect as the spaceship's image. When the thing is moving toward you, as the spaceship was, the effect can change how fast it seems to move.

### Point 8, "A real jet"
> **8. A real jet.** Real objects do this. NASA tells of a jet thrown out when two neutron stars collided: Hubble measured it moving at an apparent velocity of seven times the speed of light, and later radio telescopes found four times. NASA says: "In reality, nothing can exceed the speed of light, so this 'superluminal' motion is an illusion", and "In essence the jet is chasing its own light." The jet was in truth moving at least 99.97 percent of light speed. In 1994 radio astronomers found the first example inside our own Galaxy: a blob in the object GRS 1915+105 that seemed to move at 125 percent of the speed of light, while the material was really moving at 92 percent (NRAO).
> **Where this page's experiment fits.** Your spaceship came straight toward the lab, so its image went along the line of sight. A real jet usually points a little to one side of our line of sight, and what we measure on the sky is its sideways motion. The sideways speed, as a fraction of light speed, is **β sin θ ÷ (1 − β cos θ)**, where β is the real speed as a fraction of light speed and θ is the angle between the jet and our line of sight (Marshall Cohen's essay on the NASA/IPAC Extragalactic Database). The bottom of the fraction, 1 − β cos θ, is the same "chasing its own light" factor as in this page's v ÷ (1 − v). The top, β sin θ, is the part of the motion across the sky.
> **A worked check.** Take the GRS 1915+105 numbers: a real speed of 92 percent, so β = 0.92. At an angle of 70.6 degrees, sin θ = 0.943 and cos θ = 0.332, so the apparent speed is 0.92 × 0.943 ÷ (1 − 0.92 × 0.332) = 0.868 ÷ 0.694 = 1.25. An angle of about 6.7 degrees gives the same 1.25. *(Our arithmetic. NRAO's release gives only the two percentages, not the angle.)* No angle can make the apparent speed larger than βγ, which is 2.35 for β = 0.92. And no angle can make it larger than 1 unless β is above 1 ÷ √2 = 0.707.
> **What this means.** To seem faster than light a jet must really be going very fast, and pointing fairly close to us. **Why it matters.** It is why astronomers can read a real speed out of an apparent one: the illusion is a measuring tool.

**Picture (new, shown here):** the ESA/Hubble picture of the M87 jet (`opo0916h`; shown at about 420 pixels wide), alt text "A blue-toned close-up from Hubble of the centre of the galaxy M87: a glowing nucleus at lower left, a smaller bright knot labelled HST-1 beside it, and an arrow labelled Jet pointing up and right toward another bright knot at the edge."

> **How to read this picture.** It is a real picture taken by the Hubble Space Telescope on 17 July 2002, not a drawing made for this page. It shows the centre of the galaxy M87, about 55 million light-years away.
> - **The bright blob labelled "Nucleus"** is the middle of the galaxy, where its black hole is. **The smaller blob labelled "HST-1"** is a knot in the jet, about 210 light-years from the centre. **The arrow labelled "Jet"** points along the jet. **The scale bar** says 500 light-years across the bar, which is 153 parsecs, or 1.9 arcseconds on the sky. **The "N" and "E" arrows** show north and east. The picture is made with ultraviolet light, which our eyes cannot see, so the blue colour is chosen for display. *(That the colour is a display choice is our inference: ESA's caption names the filter, 232 nanometers, mid-ultraviolet.)*
> - **Look at** the knot labelled HST-1. **What it means:** knots like this have been photographed again and again over the years, and their places on the sky seem to shift. Measured against the distance to M87, the shifts correspond to apparent speeds of several times the speed of light. **Why it matters:** this is the effect from this page, seen in a real object. The numbers are in point 9.
> **Where the real picture comes from.** *Measured:* the picture, by the Hubble Space Telescope (credit "NASA, ESA and J. Madrid (McMaster University, Canada)"; released by ESA/Hubble on 10 February 2009 as `opo0916h`; ESA/Hubble images are released under the Creative Commons Attribution 4.0 licence, read on esahubble.org/copyright). *Calculated here:* nothing in the picture. *Imagined:* nothing. It carries no guess mark and no speed numbers.

### Point 9, "How sure are we, and what is still open"
> **9. How sure are we, and what is still open.** The idea that apparent faster-than-light motion is a light-travel-time illusion is the standard explanation, given by NASA, by NRAO and in the research papers. But real measurements are harder than the idea, and some numbers differ.
> - **The knot HST-1 in M87.** A 1999 paper (Biretta, Sparks and Macchetto, using Hubble) measured eight features in the jet at apparent speeds of 4 to 6 times the speed of light, with new features from the knot HST-1 East at 6. A 2019 X-ray study measured 6.3 ± 0.4, and a 2024 Chandra study 6.6 ± 0.9. **But a 2026 Hubble study of the same knot reports 1.04 ± 0.04 times the speed of light in 2002 to 2005 and about 2.1 ± 0.05 from 2005 to 2022.** We do not know whether the knot changed or the studies measure different things. This page does not choose.
> - **Is it matter or a wave?** Chandra's blog says astronomers "have not been able to definitively show that matter in the jet is moving at very close to the speed of light", and notes that a moving feature could be a wave or a shock.
> - **Where the formula comes from.** NASA and NRAO give the idea in plain words. The formula above is from a textbook-level essay, whose Greek letters are shown as small pictures, so the page's wording was checked against its structure and against this page's own arithmetic.
> **What this means.** The explanation is firm; the individual numbers for one famous knot are not. **Why it matters.** A careful reader says which numbers disagree.

### Point 10, "Where next?"
> **10. Where next?** Point 6 said this experiment did not show a spaceship moving across your line of sight. Four later experiments take up what you see of a fast-moving object: **Spacetime Geometry 7, "Where is the star?"** (does your motion change where a star appears), **8, "Does the color change?"**, **9, "The traveler's whole sky"** and **10, "What does a fast cube look like?"**

### Source note
> **Source note.** Our own words, not from a page: the postcard comparison (point 2), the steps of points 1 to 6, the worked checks in points 7 and 8, the choice of the blue colour as display (point 8's picture) and the sentences that tie each source to this page. Figures and quotations from NASA, NRAO, Chandra and the papers were checked in the pages' own text on 2 December 2026. **Not read:** Rees 1966 and Cohen and others 1971 (no abstract available), Whitney and others 1971 (the Science page returned 403), Mirabel and Rodriguez's full text (paywalled; its abstract has no speeds), any plain page that gives the formula, and any official page on the first quasars with superluminal motion. The 1994 speeds are from NRAO's release only.

## 3. Links: "Going further" after the explanation (read on 2 December 2026; each opens in a new tab)
| Link | What the learner finds |
|---|---|
| NRAO, "Superluminal Motion Found In Milky Way" (31 August 1994) | The 1994 discovery in GRS 1915+105: 125 percent apparent, 92 percent real |
| NRAO, "Microquasars in the Milky Way" | A plain account of jets from stellar black holes in our Galaxy |
| Marshall Cohen, "Active Galaxies and Quasistellar Objects, Superluminal Motion" (NASA/IPAC Extragalactic Database) | The formula for the sideways apparent speed. *Textbook-level; its Greek letters are pictures* |
| Biretta, Sparks and Macchetto, "Hubble Space Telescope Observations of Superluminal Motion in the M87 Jet" (ApJ, August 1999) | The 4c to 6c measurements (free article) |
| Mirabel and Rodriguez, "A superluminal source in the Galaxy" (Nature, 1 September 1994) | The abstract only (the paper is behind a subscription) |
| arXiv 1905.04330 (2019), arXiv 2404.19272 (2024), arXiv 2601.18893 (2026) | The X-ray, Chandra and 2026 Hubble measurements of HST-1 (free). *The 2026 paper's numbers are much lower; see point 9* |
| NASA Glenn, "Seeing the Earth, Moon, and Sun to Scale" | 1.3 light-seconds and 8.3 light-minutes (no date shown) |
| NASA Hubble, "Messier 31" (updated 10 November 2026) | Andromeda, 2.5 million light-years away |
| ESA/Hubble, "Compass and scale image of M87 jet" (`opo0916h`) | The picture in point 8, with its caption and credit |

**§29 rule 3(c) gap (kept).** No plain page with the formula was found (searched 25 November and 2 December); the NRAO and NASA HEASARC pages tried returned 404. The page says so and suggests no page it has not read.

## Questions for the owner
A. **Wording.** Approve points 7 to 10, the picture and its caption, the source note and the list, or tell me what to change. **And:** do you now approve the built page's wording from 2026-11-25, so that the specification can record it (this was open)?
B. **The picture.** Show it at about 420 pixels wide after point 8 (*default*).
C. **Point 9's openness about the 2026 Hubble paper.** Keep it as drafted (*default*), or drop that sentence.
D. **The angle.** Say "about 70.6 degrees (or about 6.7)" as drafted (*default*), or leave the angle out and say only that a suitable angle works.
E. **Point 10's list** names experiments 7 to 10 by their titles (*default*).

## Not checked
No browser view; no code written; no tests run. The worked checks are my arithmetic and need their tests (§10) before the interface is built. I have viewed the picture. Its licence was read on esahubble.org/copyright.
