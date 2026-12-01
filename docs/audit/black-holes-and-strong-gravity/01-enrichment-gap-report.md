# Gap report: Black Holes Experiment 1 (How small must something be to become a black hole?), added detail (Gravity 7 standard)
Date: 2026-12-01 | Status: **Done: answered 2026-12-01 (added-detail pass; replace the guide's old links; leave the guide itself; all defaults for the rest), built, viewed and approved by the owner the same day (see `01-enrichment-draft-wording.md`). Was: Step 1 only (read-only).** Pattern: Gravity 1 to 9, Gravitational Waves 1 to 7 and Cosmology 1 to 10 added-detail passes (`docs/audit/cosmology/01-` to `10-enrichment-*.md`). Its main audit and rich-content pass (2026-11-16, commits `6f262ea`, `f75f2ac`, `56ebb27`) is finished (`01-gap-report.md`). I took "start Black Holes 1" to mean this pass, because the previous step was Cosmology 10's. Tell me if you meant a re-audit against the four Parts and Rules A to E instead.

**A correction to my last message.** I said Black Holes was untouched. It is not: Black Holes 1 to 10 each had a rich-content audit in November 2026 (six images, a news section, a grouped links list, a guide). So this pass is smaller than the Cosmology ones were.

## What is already met (checked by reading the source files, not by viewing the page)
Four Parts; an illustrated introduction (`BlackHoleSizeIntro.tsx`, 696 lines) with **six credited images** (M87*, the Crab Nebula, S2's orbit, Sagittarius A*, M77, Gaia BH3) and three drawings; the question paragraph already recaps Gravity 7; "Recent news (as of November 2026)"; a grouped **"Want to know more?" list of about 14 links** and a collapsed words box; two predictions with white YOUR GUESS marks; Pictures 1, 1b, 2 and 3 with captions and "where it comes from" lines; a check-up table plus three tables with notes and five NASA links after the run; a tutor with three questions and a seven-point explanation that marks both guesses; an optional guide below the tutor (`BlackHoleGuide.tsx`, 530 lines, 11 links); an always-visible Start over. This pass does not touch any of that unless you say so.

## Gaps against the Gravity 7 / Cosmology 1 to 10 standard
| # | Gap | Now | Standard |
|---|---|---|---|
| G1 | **Images** | Six credited images and three drawings, all in the introduction | **Probably met; I would add none.** The only candidate is a tutor-only picture after both guesses are marked. I have none in mind and would not add one just to add one. **§12 trap:** a picture of a horizon size (for example the Sun at 3 km) before the run gives guess 1 away. **Do not repeat** the six in the introduction |
| G2 | **Tutor point 7, "Not covered here", is a list of gaps** | It says what the later experiments cover and points to the guide; it teaches nothing | Sourced points on what this experiment's own idea needs. Candidates: (8) **how sure the numbers are**: the neutron star's radius is a range (the page says "about 11 to 14 km" and uses 12), M87*'s mass is 6.5 billion with an uncertainty, Sagittarius A*'s is 4.3 million (ESO says "four million"), and the formula is only for a black hole that does not spin and has no charge; (9) **the formula meeting the real world**: how astronomers weighed M87* and Sagittarius A* (the orbit of S2 is already in the introduction), so the horizon sizes in Table 1 come from measured masses, not only from the formula; (10) **where to go next**: Black Holes 2 to 5 by name, one line each. **Trap:** the shadow in the EHT pictures is not the horizon and is Black Holes 4's subject. Point 9 would say only that the shadow is a different size and leave why to that experiment |
| G3 | **Unsourced statements in the tutor and introduction** | The Audit Update lists: that neutrons follow the same one-to-a-space rule as electrons; that a massive star's core is above the white-dwarf limit; why the limit exists; Schwarzschild's 1916 date and his solving Einstein's equations; the escape-speed route to r = 2GM/c². The bowling-ball and bridge comparisons are the drafter's own | Search for a read source for each (the original Schwarzschild paper or its English translation; a NASA or Chandra page for the limit). Where none is found, say so in the specification and keep the wording as the owner approved it. Never link a page that was not read |
| G4 | **The guide's old source list** | The guide links Wikipedia (twice, including GW250114), the University of Milano-Bicocca, MIT News, ScienceDaily and phys.org, and the Audit Update lists this as an open item for the owner to decide | Replace each with a read official page or paper where one exists (the guide's statements rest on them, so each needs checking against the new page). Records what was tried; if none is found the old link stays and is flagged. **Needs your decision** (question 5) |
| G5 | **Links: original papers** | The "Want to know more?" list is releases and NASA, ESA, ESO, LIGO and Chandra pages. The only papers are two arXiv links and the EHT 2024 paper, and they are in the guide, not the introduction list | Rule: the original paper or official release behind each real result. Candidates, **none read**: the EHT 2019 M87* paper; Schwarzschild 1916 (translation); the paper for the Sagittarius A* mass. Add two to four after the tutor, each fetched and read first |
| G6 | **Source gaps the page already admits** | Not read, not linked: the Nobel Prize site and eventhorizontelescope.org (403); an official page for the GN-z11 black hole; one for the smallest known black hole; one confirming Sagittarius A* at 4.3 million Suns | Search again. Record what was tried; never link a page that was not read |
| G7 | **"As of November 2026" news section** | Written 2026-11-16 | Today is 2026-12-01. Re-check that nothing in "Recent news" has changed (the CSIRO item dated 12 November especially) and keep the "as of" line true |
| G8 | **Field guide** | An optional guide exists below the tutor, but it is the **older** `BlackHoleGuide`, not the larger `BlackHoleFieldGuide.tsx` (993 lines) that Gravity 7 uses | **Not read by me.** I do not know how far the two overlap. Decide with you whether to leave it (Cosmology 1 to 9 took "none" for a field guide where Part 2 was already interactive) or compare the two. See finding 3 |

## Findings to put to the owner (read-only observations, not changed)
1. **A trap for the pictures and the tutor.** Anything before the run that shows or states the Sun's 3 km or the 1,000-times ratio gives both guesses away. The default keeps all new content in the tutor, after both guesses are marked, or in the link list.
2. **Overlap with later experiments.** Time (2), orbits (3), light and the shadow (4), falling in (5), colour (7), spin (8), formation (9) and Hawking radiation (10) all own neighbouring ideas. The page already explains formation in the introduction (at your request on 2026-10-10). New points name them and do not teach them.
3. **Two guides.** The learner meets `BlackHoleGuide` after Black Holes 1 and, I believe, the Gravity 7 `BlackHoleFieldGuide` after Gravity 7. I have not read either, so I cannot say whether they repeat each other.
4. **The specification's "Open" line says "Black Holes 2 to 10 are not yet re-read".** That is out of date, because all ten were audited. I did not change it. I would fix it with your approval, in Step 7.
5. **The tutor's colour.** `BlackHoleSizeTutor.tsx` sets its text to a fixed `#333`. I have not looked at how it reads in dark mode and have not checked. Mentioned only; it is not in scope.
6. **Sign-off.** The status row for the audit does not record your review of the finished page. I will not treat it as given.

## Boundaries
- **§12:** nothing before the run may give the Sun's horizon radius, the squeeze needed or the 1,000-times ratio.
- **Do not teach sibling experiments:** Black Holes 2 to 10 as listed in finding 2.
- **No physics changes** except small tested functions for any new published figure. The existing 36 physics tests and the model's numbers stay.
- The spec's approved wording stays unless you say otherwise.

## Proposed content (for Step 2, drafted only after your answers)
1. **Tutor:** points 8 to 10 as in G2, with point 7 corrected to a short "Not covered here".
2. **Source work:** G3, G6 and G7 searched and recorded; the sources for every new figure read first.
3. **Links:** two to four new ones after the tutor (G5), plus replacements in the guide if you agree (G4).
4. **Introduction:** no new text unless G3 turns up a correction.
5. **Physics module:** a small tested function only where a new published number needs one.

## Decisions needed from the owner ("all defaults" is a valid answer)
1. **Which pass.** This added-detail pass (*assumed*), or a re-audit.
2. **Images (G1).** Add none (*recommended*), or look for one tutor-only picture.
3. **Tutor additions (G2).** Add the three points and shorten point 7 (*recommended*).
4. **Source gaps (G3, G6, G7).** Search again, re-check the news, record what was found (*recommended*).
5. **The guide's old links (G4).** Replace with read official pages or papers where they exist, and flag the rest (*recommended*); or leave the guide untouched.
6. **Papers (G5).** Add two to four read papers or releases after the tutor (*recommended*).
7. **The two guides (G8).** Leave as they are (*recommended*), or compare them first.
8. **Deliberate-break checks.** Run them on any new physics and the new render tests (*recommended*), or skip.
9. **Scope and pace.** Tutor, links and sources only; read every source first and record disagreements; then draft, your approval, physics (if any), interface, your review of the page; specification, status file and commits only after you have reviewed the page (*recommended*).

## Not checked in this step
No browser view; no source fetched; no tests run; nothing in the code was changed. Every candidate in G2, G3, G5 and G6 is an unverified suggestion, not a found page, and no figure beyond what the page already holds is written here. I read the tutor file and the introduction file in full or in large part, the specification's Audit Update, and the guide's link lines and headings only. **I did not read the guide's text, the Results file beyond its link and heading lines, the Pictures file or the physics module.** The Part 3 and Part 4 descriptions come from the Audit Update and the source files, not from viewing the page.
