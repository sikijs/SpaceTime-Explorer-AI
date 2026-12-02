# Draft wording: Spacetime Geometry Experiment 7 (Where is the star?), added detail (Gravity 7 standard)
Date: 2026-12-02 | Status: **BUILT on 2026-12-02 after the owner's "all defaults", "approved", "use all 3" (images) and "update docs and commit". Differences from this draft, as built: three real pictures were added (the ESA Planck map after point 10, the Gaia pattern of quasar drifts after point 11, the Hubble M87 jet after point 12), each with a three-part caption; the Planck map was resized to 1400 x 700 pixels.** The owner answered "all defaults" to the gap report's questions the same day (so: the lighter pass; no image; the 2026-11-23 wording recorded as approved; ESA's "115 km a year" dropped).

## What this change would do (and leave alone)
- **Adds** five tutor points after point 9 ("What was shown, and what was not"), a "Going further" list after the explanation, a source note, and a few tested constants and functions.
- **Leaves alone:** the title, introduction, prediction, Parts 1 to 3, the white guess mark, the three existing links, tutor points 0 to 9, the words box. No image. Everything new comes after the explanation (§12).
- **Does not touch** any existing function of `aberration.ts` (Experiments 8 and 9 import from it).

## Numbers (read 2 December 2026; my arithmetic marked)
- **Planck, arXiv 1303.5087 (A&A 571, A27, 2014), abstract:** "our motion also modulates and aberrates the CMB temperature fluctuations"; "an accepted amplitude of v/c = 0.00123, or v = 369km/s"; "This is an order 0.1% effect"; "384km/s +- 78km/s (stat.) +- 115km/s (syst.)"; "a first measurement"; direction (l,b) = (264°, 48°).
- **Gaia, ESA page (3 December 2020) and arXiv 2012.02036 (A&A 649, A9, 2021), abstract:** "aberration causes the positions of celestial objects to appear to move in the direction of the observer"; "the aberration caused by Gaia's orbit around the Sun was removed from the data"; acceleration (2.32 ± 0.16) × 10⁻¹⁰ m/s², "or 7.33 ± 0.51 km/s per Myr"; proper-motion amplitude 5.05 ± 0.35 µas a year.
- **NASA Imagine the Universe, "Active Galaxies" (text updated December 2016):** jets "emerge at nearly the speed of light"; "With blazars and quasars, we are looking down the jet."
- **Einstein 1905, Fourmilab copy (read in raw text):** section 7 "Theory of Doppler's Principle and of Aberration"; "This equation expresses the law of aberration in its most general form."
- **My arithmetic (will be tests):** a speed of 369 km/s gives atan(369 ÷ 299,792.458) = **254 arcseconds** (4.2 arcminutes), **12.4 times** Earth's 20.49; 2.32 × 10⁻¹⁰ m/s² × 31,557,600 s = **7.3 mm/s a year**, **7.3 km/s per million years**; light a source emits sideways leaves at cos θ = β: **53.1°** (0.6c), **25.8°** (0.9c), **8.1°** (0.99c), **2.6°** (0.999c).

## 1. Physics module additions (before the interface, §9, §10)
In `src/physics/aberration.ts` (existing functions unchanged). Constants, each with its source in a comment: Planck's 0.00123 and 369 km/s and its 384 ± 78 ± 115 km/s; Gaia's 2.32 ± 0.16 × 10⁻¹⁰ m/s², 7.33 ± 0.51 km/s per Myr and 5.05 ± 0.35 µas/yr; Gaia's right ascension and declination. Functions: `accelerationKmPerSPerMillionYears(metresPerSecondSquared)` (× 31,557,600 s × 10⁶ ÷ 1,000), and `sidewaysLightFromFastSourceDegrees(speed)` = arccos(speed). **Tests:** `smallSpeedShiftArcseconds(369)` is 253.9 (and 12.4 times Earth's 20.49); Planck's 369 km/s agrees with 0.00123 c to 0.2 percent; the Gaia acceleration gives 7.32 km/s per million years, within 1 percent of the paper's 7.33; the sideways-light angle is 53.13° at 0.6c (the page's own result for the traveler's sideways star), agrees with the existing `labAngleOf(90, speed)` and is close to 1 ÷ γ for large speeds (within 2 percent at 0.999c); it is 90° at speed 0 and shrinks as the speed grows. Deliberate breaks (§10).

## 2. Tutor: five new points after point 9

> **10. Aberration in the glow left from the early universe.** Earth is not at rest in the sky. The faint glow left from the early universe, the cosmic microwave background, is seen from a place that moves. In 2013 the Planck satellite team reported that "our motion also modulates and aberrates the CMB temperature fluctuations", which they called "a first measurement" of this effect and "an order 0.1% effect". The speed they expect is v/c = 0.00123, or 369 km/s, and the speed they found from this effect was 384 km/s, give or take 78 (statistical) and 115 (systematic).
> **A worked check.** For a star at right angles to the motion, the shift is about the speed divided by the speed of light, as an angle: 369 ÷ 299,792 = 0.00123, which is about **254 arcseconds**, or 4.2 arcminutes. Earth's own motion, 29.78 km/s, gave 20.5 arcseconds on this page, so this is about **12 times** as much. *(Our arithmetic; Planck's abstract gives no shift in arcminutes.)*
> **What this means.** Even at one part in a thousand of the speed of light, a sky pattern is shifted by a few arcminutes toward the direction of motion. **Why it matters.** It is the same rule you used, at a small speed, in a real map of the whole sky.

> **11. Using aberration to measure the Sun's motion.** ESA's Gaia pages say: "aberration causes the positions of celestial objects to appear to move in the direction of the observer." Gaia's team removed the aberration caused by Gaia's own orbit around the Sun, which left the aberration caused by the Solar System's motion around the galaxy. In a 2021 paper they report that the Solar System's velocity is changing, an acceleration of (2.32 ± 0.16) × 10⁻¹⁰ metres per second each second, or 7.33 ± 0.51 km/s per million years, and a drift in the positions of distant quasars of 5.05 ± 0.35 millionths of an arcsecond a year. *(That a changing velocity shows up as a slow drift is our wording of the idea; the paper measures the drift.)*
> **A worked check.** 2.32 × 10⁻¹⁰ × 31,557,600 seconds in a year = 0.0073 metres per second, about **7 millimetres per second** more each year; a million years of that is **7.3 km/s**, the paper's number. *(Our arithmetic.)*
> **What this means.** The shifts are so small that they are measured in millionths of an arcsecond. **Why it matters.** Aberration is not only a nuisance to remove; with a map this accurate, it measures how the Sun is moving.

> **12. A fast source of light: the same rule the other way round.** So far the traveler moved and the stars stood still. The rule works just as well the other way. Light that a fast-moving source sends out sideways, as the source itself measures, leaves at an angle from its direction of motion given by cos θ = β. With this page's rule: at 0.6c that is **53.1°** (the number from point 5), at 0.9c **25.8°**, at 0.99c **8.1°** and at 0.999c **2.6°**. *(Our arithmetic.)* NASA says the jets of active galaxies "emerge at nearly the speed of light" and that "with blazars and quasars, we are looking down the jet". *(NASA's page does not use the word "beaming"; the link between the two is our wording.)* **What this means.** The faster the source, the more of its light is squeezed toward its direction of motion. **Why it matters.** It is why a jet pointing nearly at us can be so bright, and it ties this chapter to the real jets of the chapter "What You See Is the Past".

> **13. How sure are we, and what is still open.** What is firm: the Planck and Gaia results (published papers; I read their abstracts) and Einstein's 1905 paper, whose section 7 is titled "Theory of Doppler's Principle and of Aberration" and says "This equation expresses the law of aberration in its most general form" (the copy read shows its formulas as pictures, so none is copied here). What is our own arithmetic: the 254 arcseconds, the 7.3 mm/s a year and the angles in point 12. **Where sources differ:** ESA's Gaia page and NASA Goddard's history page give different years for Bradley's discovery (1727, and 1729 for his boat trip), and ESA's page says the change adds up to "around 115 km" in a year, which does not agree with the paper's own numbers (7 mm/s), so it is not used. **Not read:** Bradley's own paper (the pages were blocked), the full text of the Planck and Gaia papers, a plain page on the 369 km/s, and any page that explains why a fast source's light is squeezed forward. **What this means.** The results are solid; some figures are ours. **Why it matters.** A careful reader says which is which.

> **14. Where next?** Spacetime Geometry 8, "Does the color change?", asks what happens to the color of the stars, not only their directions, for the same traveler.

## 3. Source note (after the new points)
> **Source note.** Our own words, not from a page: the worked checks, the shift of 254 arcseconds, the 7.3 mm/s, the angles in point 12, the idea that a changing velocity shows up as a drift (point 11), the sentence that ties NASA's jets to the rule, the car-and-rain comparison and the earlier derivation steps. Figures and quotations from Planck, Gaia and ESA, NASA and Einstein's paper were read on 2 December 2026 (the Planck and Gaia papers as abstracts only; Einstein's section 7 in raw text). **Not read:** Bradley's own paper, any plain official page for the 369 km/s or for a fast source's forward squeezing, and Hubble's velocity aberration.

## 4. Links: "Going further" after the explanation (each opens in a new tab)
| Link | What the learner finds |
|---|---|
| Planck Collaboration, "Planck 2013 results. XXVII. Doppler boosting of the CMB: Eppur si muove" (arXiv 1303.5087; *Astronomy & Astrophysics* 571, A27, 2014; the abstract) | The first measurement of aberration of the microwave background; written for physicists |
| Gaia Collaboration, Klioner and others, "Gaia EDR3: Acceleration of the Solar System from Gaia astrometry" (arXiv 2012.02036; *Astronomy & Astrophysics* 649, A9, 2021; the abstract) | The acceleration of the Sun; written for physicists |
| A. Einstein, "On the Electrodynamics of Moving Bodies" (1905, Fourmilab's copy of the 1923 translation; section 7) | The paper that gave the rule; very hard to read, and its equations show as pictures |
| NASA, "Imagine the Universe! Active Galaxies" (text updated December 2016) | Jets that "emerge at nearly the speed of light" and what it means to look down one |

(The three earlier links stay where they are.)

## 5. Gaps kept (§29 rule 3(c)), for the status entry
No plain official page found for: the 369 km/s of our motion through the microwave background (WMAP's overview does not mention it; LAMBDA and ESA Planck not tried); why a fast source's light is squeezed forward; Hubble's velocity aberration. Not read: Bradley's own paper (Royal Society 403, BHL 403, Wikisource 404, ADS empty; the Wikimedia Commons PDF not tried). The date disagreement (1727, 1729) is kept visible.

## 6. Order of work, after your approval
Physics constants and tests; then the five tutor points, the source note and the links; then your review in the browser; then the specification, status and commits only on your approval. Also in the docs step: recheck Experiment 6's "What's next" line and the group recap against this chapter's new title (an open item since 2026-11-23).

## Questions for the owner
- **A.** Do you approve this wording, line by line? (§28.1)
- **B.** Point 11's sentence "That a changing velocity shows up as a slow drift is our wording of the idea" is mine. Keep, change or remove?
- **C.** Point 12 points to the chapter "What You See Is the Past". Keep the cross-reference?

## Not checked
No browser view; no tests run. Helpers read the pages except Einstein's section 7, which I read in raw text. The Planck and Gaia papers were read as abstracts only.
