# Draft wording: Black Holes 2 (Time near a black hole: does a clock ever stop?), added detail
Date: 2026-12-01 | Status: **Approved with "all defaults" on 2026-12-01 and built as drafted, with one difference: the percent in section 8 reads "about 0.03 to 0.04 percent" (a range from the two S2 figures). The owner asked for the documents and the commit after the page was built. Was: DRAFT.** Answers received 2026-12-01: "all defaults" to the eight questions of `02-enrichment-gap-report.md` (this pass; add no picture; add tutor points 8 to 10; search and re-check sources; add links after the tutor; no guide; deliberate-break checks; scope and pace as stated).

**How the sources were read.** Three helper agents fetched the pages with a tool that returns *summarised* text, so every quotation below is "as relayed", not raw page text. Figures printed in the interface are marked "spot-check" for you to confirm on the page, and anything not confirmed is listed in section 6 and not used.

## 1. Tutor: new sections 8 to 10 (Part 4, after "7. The honest limits" and before "What to take away"; each appears in the explanation step, after all three guesses are marked)

**8. How far has this formula been tested?** *The exact slowing factor √(1 − r_s ÷ r) has been checked many times, but never close to a horizon. Here is how far from one each test was, in horizon radii (the distance of Black Holes 1).*

| Test | Distance from the centre, in horizon radii | Slowing factor √(1 − r_s ÷ r) | What was found |
|---|---|---|---|
| Clocks on Earth (NIST 2010, JILA 2022, GPS) | about 700 million (Earth's surface) | about 0.9999999993 | the clocks agreed with the formula (the page's three real tests) |
| The star S2 at its closest to Sagittarius A\*, 2018 | about 1,400 to 1,500 | about 0.9997 | light stretched by gravity, agreeing with the theory: the paper gives f = 0.90 ± 0.09 (statistical) ± 0.15 (systematic), where 0 is the old Newtonian answer and 1 is Einstein's |
| The hovering clock in Part 1 of this page | 1.01 | 0.0995 | not a measurement: this is what the formula says |

*Reading it: the best test of this effect near a black hole slowed time by about 0.03 percent. The clock in Part 1 is slowed to about a tenth. Nobody has yet tested the formula where it matters most, so what it says about a hovering clock at 1.01 horizon radii is a prediction from a theory that has passed every test so far, not a measurement. Why it matters: a prediction that has passed every test is strong, and it is still a different thing from a result.*

*Where the numbers come from:* ESO's release (eso1825, 26 July 2018) says S2 passed "at a distance of less than 20 billion kilometres" from the black hole, "about 1500 times the Schwarzschild radius"; the GRAVITY paper (arXiv 1807.09409) says "120 AU, ~1400 Schwarzschild radii", "z ~ 200 km/s / c" and "f = 0.90 +/- 0.09 (stat) +/- 0.15 (sys)". **The two sources differ (about 1,500 and about 1,400), so the page says "about 1,400 to 1,500" and names both.** The Earth distance and the factors come from the module. All figures spot-check.

**9. What would a faraway watcher see?** *A faraway watcher cannot see a clock's face directly: they receive signals from it. The closer the clock hovers to the horizon, the more slowly it ticks, so the farther apart its ticks arrive. NASA says the same of something nearing the horizon: it "appears to start moving infinitely slower until the object will appear completely frozen". That statement is about an object that is falling in, which is not what this page shows. Black Holes 5 asks what a falling traveler feels, and Black Holes 6 asks what a watcher sees of the fall.* A comparison from daily life: a film played in slow motion, slower and slower. *(The colour of the light is Black Holes 7's subject.)*

*Drafter's own: the slow-motion comparison, and the Part 1 factor reading "slowed to about a tenth" (from the module's 0.0995). The NASA sentence is from "What Happens When Something Gets 'Too Close' to a Black Hole?" (3 May 2023; last updated 5 May 2026), as relayed. Spot-check.*

**10. Where this goes next.** *Four questions are waiting: what orbits are possible near a black hole (Black Holes 3), what happens to light (Black Holes 4), what falling in feels like (Black Holes 5), and what a watcher sees of the fall (Black Holes 6), then what happens to the colour of the light (Black Holes 7).*

## 2. New links, after the tutor's explanation ("Going further", each opens in a new tab)
1. **GRAVITY Collaboration, "Detection of the gravitational redshift in the orbit of the star S2 near the Galactic centre massive black hole"** (arXiv 1807.09409, 2018): *the paper behind the S2 test, with the 1,400 radii.* Abstract page read.
2. **ESO, "ESO Telescope Sees Star Dance Around Supermassive Black Hole, Proves Einstein Right"** (eso2006, 16 April 2020): *the next test, of the star's orbit turning in a rosette, over 27 years.* Read.
3. **NIST, "Putting Einstein to the Test With the World's Most Accurate Clocks"** (blog, 25 February 2026): *a 2025 experiment comparing two of the best clocks 2,500 metres apart in height, on a Colorado mountain. The page describes the experiment; it states no result, so the link does not claim one.* Read.

Not linked, with the reason (CLAUDE.md §29 rule 3(c)): **the NIST 2010 paper** (*Science* 329, 1630; the PDF could not be read as text); **Pound and Rebka's 1960 tower test** (the Harvard and APS pages returned 403; no plain official page read); **a NASA page with a kilometres-per-day GPS figure** (none found, so the page keeps its own "this page's own arithmetic" label).

## 3. Corrections and re-dating on the page as it stands
- **"Where to read about these tests (as of November 2026)"** → "(as of December 2026)". Re-read 2026-12-01: NIST 2010 and 2022 (both "Updated Feb 3, 2025"), NIST's "Putting Einstein to the Test" (updated 17 April 2025), NASA's 2020 GPS article (22 October 2020) and ESO eso1825 show no change since 16 November, and every figure the page prints from them matches. NASA's "Black Hole Types" page (last updated 12 August 2026) has nothing about time, and the page does not cite it for that.
- **NASA 2020 "about 29,000 light-years"** in the introduction came back only as a summary. *Spot-check on the page.* If it differs, the number is corrected.
- **The module's S2 comment** ("held back from the page until the owner approves it") is updated: the figure is now used, with the 1,400 to 1,500 range.

## 4. Physics module (one small tested function)
`howFarTested()`: three rows (Earth's surface, S2 at closest approach with ESO's and the paper's figures, the Part 1 clock), each with its distance in horizon radii and `exactSlowingFactor`. Tests: the Earth row about 7 × 10⁸ radii and a factor within 10⁻⁹ of 1; S2 at 1,400 and 1,500 gives 0.99964 and 0.99967; Part 1 gives 0.0995; the S2 distance from the 20 billion km bound (about 1,570) is not below the two published figures; no row has a factor outside 0 to 1. A deliberate-break check follows.

## 5. Specification and status wording (Step 7, after your review of the page)
Open list: the 3(c) gaps in section 6; fix the out-of-date "Black Holes 3 to 10 are not yet re-read".

## 6. Not read, not used (CLAUDE.md §29 rule 3(c))
The NIST 2010 paper (PDF unreadable); Pound–Rebka (403); a NASA kilometres-per-day GPS page (none found; the 10 km a day in a search summary is unconfirmed and not used); the GRAVITY 2020 paper's abstract (a summary only, so its f = 1.10 ± 0.19 is not used); RIKEN's 2025 review (arXiv 2502.06104, a review, not linked); the Mount Blue Sky result (not stated on the page). The two figures for S2's closest approach disagree and are both shown.

## 7. Questions for the owner (each with a default)
1. **Sections 8 to 10 as drafted?** *(default: yes)*
2. **The three links after the tutor?** *(default: yes)*
3. **"As of December 2026", and the NASA 29,000 spot-check?** *(default: yes)*
4. **`howFarTested` and its tests?** *(default: yes)*
5. **Show both S2 figures ("about 1,400 to 1,500")?** *(default: yes)*
6. **Quote NASA's "appears completely frozen" sentence in section 9, said to be about falling objects?** *(default: yes)*
7. **Where the new sections sit:** after "7. The honest limits", before "What to take away", in the explanation step only. *(default: yes)*

## Not checked in this step
No browser view; no code written; no tests run. Every quotation is as relayed by a summarising fetch tool; the Chou 2010 paper, the Pound–Rebka pages and the GRAVITY 2020 abstract were not read. I did not re-read the Pictures file or the physics module's tests.
