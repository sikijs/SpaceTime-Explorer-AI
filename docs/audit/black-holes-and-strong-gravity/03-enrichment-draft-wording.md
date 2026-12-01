# Draft wording: Black Holes 3 (Orbits near a black hole: is there a point of no safe orbit?), added detail
Date: 2026-12-01 | Status: **Approved with "all defaults" on 2026-12-01 and built as drafted, with one edit beyond it: the Results note's "the Nature paper on S301 was not read" now matches the introduction's new sentence. The owner asked for the documents and the commit after the page was built. Was: DRAFT.** Answers received 2026-12-01: "all defaults" to the nine questions of `03-enrichment-gap-report.md` (this pass; add no picture; add tutor points 9 and 10; search and re-check; add links after the tutor; keep "less than about 1,600" and add one sentence pointing to Black Holes 2; no guide; deliberate-break checks; scope and pace as stated).

**How the sources were read.** Three helper agents fetched the pages with a tool that returns *summarised* text, so every quotation below is "as relayed", not raw page text. The one exception is the GRAVITY 2020 abstract, which a mirror returned as text that read as verbatim. Figures printed in the interface are marked "spot-check"; anything not confirmed is in section 6 and not used.

## 1. Tutor: new points 9 and 10 (Part 4, after "8. The honest limits"; in the explanation step only, after all three guesses are marked)

**9. How sure is the edge?** *The edge at 3 horizon radii comes from the exact theory. It is a calculation, not a measurement, and here is what is and is not known about it.*
- *This page's own probe model puts its edge at about 3.025, which is 0.84 percent more than 3 (Table 1). The small difference is because the probe is given a small push and the exact theory's circle is perfect.*
- *Nobody has yet measured a last safe orbit directly. What astronomers have seen: NASA's NICER pages report "the first evidence for the direct detection of gas in the 'plunging region'", between the last safe orbit and the horizon, around the black hole MAXI J1820+070. The page gives no number for where the edge was.*
- *The exact theory has passed a test far from the edge. In 2020 the GRAVITY team found that the orbit of the star S2 turns by about 12 arcminutes each lap, and that a number f comes out at 1.10 ± 0.19, where 0 is the old Newtonian answer and 1 is Einstein's; their words: "The S2 data are fully consistent with GR." S2 is about 1,400 to 1,500 horizon radii from the black hole at its closest (Black Holes 2), about 470 to 500 times farther out than the edge. So the theory is well tested where gravity is weak and untested at the edge itself.*
- *Spin moves the edge. NASA's page says that if the black hole is spinning, "this inner edge can approach the event horizon". Black Holes 8 takes up spin. ESO says S301 (the fast star in this page's news) is "the first star known that could be used to directly measure the rotation of a black hole", and the team hopes to do it "within the next 10 years". It has not been done.*
*Why it matters: the edge at 3 is the answer for the simplest black hole, from a theory that has passed every test where it has been tried, and it has not been tried at the edge.*

**10. Where this goes next.** *Three questions are waiting: what happens to light near a black hole (Black Holes 4), what falling in feels like (Black Holes 5), and what changes when the black hole spins, including the edge you just found (Black Holes 8).*

*Drafter's own: "Why it matters"; "the probe is given a small push" (from the module's `NUDGE`, the page's existing explanation in point 6). Sources: NASA HEASARC "ISCO Facto?" (2 April 2012, last updated 26 February 2024), NASA NICER "Taking the plunge" (30 May 2024, updated 7 June 2024; the page cites Mummery and collaborators, MNRAS 2024, without a title or link), GRAVITY 2020 (arXiv 2004.07187, abstract), ESO eso2612 (19 August 2026). All figures spot-check.*

## 2. One sentence added to tutor point 7 (the default for finding 1)
*After the S2 figure:* "(Black Holes 2 gives S2's closest distance as about 1,400 to 1,500 horizon radii, from ESO's and the GRAVITY team's figures; 'less than about 1,600' here comes from ESO's 'less than 20 billion kilometres'.)" The number "less than about 1,600" stays.

## 3. The introduction's news block
- **Heading:** "(as of November 2026)" → "(as of December 2026)". Re-read 2026-12-01: ESO eso2006 (16 April 2020), ESO eso2612 (19 August 2026), HEASARC (updated 26 February 2024) and NICER (updated 7 June 2024) show no change since 16 November.
- **The S301 paragraph's last sentence**, "The paper in *Nature* was not read for this page; the figures come from ESO's release.", becomes: *"The paper, "Discovery of a star sensitive to the spin of Sgr A\*", is in* Nature*; its Nature page could not be opened, but a copy on arXiv (14 July 2026) agrees on the 8.7-year orbit and the 25,000 km/s. Its abstract was read only in part. The figures above are from ESO's release."* ESO's page does not print the name S301 in the text I could check, so the name rests on the paper's abstract ("a faint main-sequence star (m_K = 19.3), S301").

## 4. New links, after the tutor's explanation ("Going further", each opens in a new tab)
1. **GRAVITY Collaboration, "Detection of the Schwarzschild precession in the orbit of the star S2 near the Galactic centre massive black hole"** (arXiv 2004.07187, 2020): *the paper behind point 9's test, with the 12 arcminutes and f = 1.10 ± 0.19.* Abstract read.
2. **GRAVITY Collaboration and others, "Discovery of a star sensitive to the spin of Sgr A\*"** (arXiv 2607.12664, 14 July 2026; accepted by *Nature*): *the paper behind S301. The abstract was read in part only.*

Not linked, with the reason (CLAUDE.md §29 rule 3(c)): **the *Nature* page for S301** (loops on a cookie check); **the NICER paper** (the page gives no title or link); **a plain official page that says merging black holes plunge together at a last stable orbit** (searched again: ESA's LISA "Science Survey" names inspiral, merger and ringdown but dates from 2007 and does not mention a last stable orbit; LIGO's and the LSC's pages cover the speeding-up and the merger without "plunge" or "last stable orbit"; nothing is claimed about mergers on this page); **a number for how far in a spinning black hole's edge can come** (HEASARC says only "can approach the event horizon"; none found).

## 5. Physics module (two small tested functions)
`s2DistanceComparedWithEdge()`: S2's two published distances (1,400 and 1,500 horizon radii, from Black Holes 2's module) divided by the edge (3) → 467 and 500. `modelEdgeAboveExactPercent()`: the model's 3.025 against 3 → 0.84 percent. Tests: the two ratios; the percent agrees with the check-up row's reading; both functions read the existing constants. A deliberate-break check follows.

## 6. Not read, not used (CLAUDE.md §29 rule 3(c))
The *Nature* paper's own page (cookie loop); the full arXiv abstract of S301's paper (abridged); the NICER paper; a numeric spin-dependent edge from an official page; a plain official page on the merger plunge; Mummery et al.'s title. ESA LISA's 2007 page is not linked (it does not support any claim here).

## 7. Specification and status wording (Step 7, after your review of the page)
Open list: the gaps above; fix the out-of-date "Black Holes 4 to 10 are not yet re-read".

## 8. Questions for the owner (each with a default)
1. **Points 9 and 10 as drafted?** *(default: yes)*
2. **The one sentence added to point 7?** *(default: yes)*
3. **The S301 sentence and "as of December 2026"?** *(default: yes)*
4. **The two links after the tutor?** *(default: yes)*
5. **The two small tested functions?** *(default: yes)*
6. **Where the new points sit:** after point 8, in the explanation step only. *(default: yes)*

## Not checked in this step
No browser view; no code written; no tests run. Every quotation is as relayed by a summarising fetch tool (except the GRAVITY 2020 abstract). The Nature page, the NICER paper and the full S301 abstract were not read. I did not re-read the Pictures file, the Results file or the physics tests.
