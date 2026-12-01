# Gap report: Cosmology Experiment 10 (The fate of the universe), added detail (Gravity 7 standard)
Date: 2026-11-30 | Status: **Done: all defaults answered 2026-11-30, built and tested the same day (see `10-enrichment-draft-wording.md`). Was: Step 1 only (read-only).** Pattern: Cosmology 1 to 9's added-detail passes (`docs/audit/cosmology/01-` to `09-enrichment-*.md`). Its main audit (2026-11-16, commits `6cc1183`, `9e43b3a`, `c8e7e67`) is finished (`10-gap-report.md`); I took "move on to exp 10" to mean this pass. Tell me if you meant a re-audit against Rules A to E instead.

## What is already met (the audit of 2026-11-16)
Four Parts; an introduction; two predictions (what the far future of the expansion looks like; how long the next doubling takes) with white YOUR GUESS marks (a sketch of a shape, a white bar of 5, 11 or 30 billion years); a graph and four bars in Part 1; the learner's own dark energy share in Part 2 (graph, bars, galaxy strip); a six-row check-up table and a three-column results table with notes; a tutor with three questions and a seven-point explanation that marks both guesses; a words box; **11 links** (7 before the run, 4 after); an always-visible Start over. This pass does not touch any of that unless you say so.

## Gaps against the Gravity 7 / Cosmology 1 to 9 standard
| # | Gap | Now | Standard |
|---|---|---|---|
| G1 | **No credited public image anywhere** | No `<img>` in `FateOfTheUniverse*.tsx`; no `public/images/cosmology-fate/` folder | At least one credited image, licence read first, caption written after viewing it. **§12 trap:** guess 1 is the far future of the expansion and guess 2 is the next doubling time; a picture or caption saying "speeding up for ever" or giving a doubling time gives them away. Candidates, **none searched, none read, no licence checked**: (a) a neutral Hubble or Webb picture of distant galaxies (for example one showing galaxies of different distances) in the introduction; (b) tutor only, after both guesses are marked, an official illustration of the expansion history (for example NASA's or ESA's timeline picture, only if its licence can be read). **Do not repeat** the Planck map (Cosmology 2 and 3), NGC 4414 (4), the XDF (6), the lensing pictures (7), JADES-GS-z14-0 (8) or the matter maps (9) |
| G2 | **The tutor's point 7, "Not covered here", is a list of gaps** | It names the far future of stars, black holes and matter, and what dark energy is, and teaches none | Sourced points **on what this experiment's own idea needs**, pointing forward for the rest. Candidates: (8) **the other possible endings** (a "big crunch" and a "big rip"), told from NASA's Hubble page already linked after the run, with the model's own sentence that it cannot say which; (9) **how sure the model's numbers are**: the doubling times against the settled 70-divided-by-percent rule, the speed-up time (the model's against NASA's 5 to 7.5 billion years ago), the 0.315 ± 0.007 matter share, the curvature 0.001 ± 0.002, and "constant" being the assumption; (10) **where to go next**: dark energy's evidence (Cosmology 5), the expansion rate's tension (Cosmology 1 and 8), the changing-dark-energy question (Cosmic Horizons), and the chapter's close. **Trap:** the far future of stars and black holes is a different subject, and any figure for it must be read in an official page before it is used |
| G3 | **Source gaps the page admits** | The specification's Open list: no plain official page for flatness, for bound systems not expanding, or for a discovery threshold | Search again for (a) a plain official page saying that bound systems (galaxies, the Solar System) do not expand, which tutor point 5 states without a link; (b) the 3.1σ wording; (c) flatness (NASA's WMAP page is the link now and is marked "to be re-read"). Record what was tried; never link a page that was not read |
| G4 | **Some figures came from a helper's reading** | The Planck link text says "Abstract read through an HTML copy"; the WMAP link says "to be re-read"; several others say "Read" without saying how | Re-read from raw page text the figures the page uses: the DESI March 2025 and July 2026 pages, the IFAE page, the NASA pages' dates and quoted lines, arXiv:2503.14738's 3.1σ, and Planck 2018 VI's Ωm, curvature and H0. **The most important item in this pass** |
| G5 | **Hubble range differs from Cosmology 5, 6, 8 and 9** | Specification's status entry: "the Hubble range differs from Cosmology 5, 6, 8 and 9" | Decide with you whether to align the shared sentence in all five. Cosmology 9 kept "about 67 to 73" at your default. This pass would only report, not change, unless you say so |
| G6 | **Links** | 11, of which four are before-run pages from 2025 and 2026 | Add a few after the tutor, each fetched and read first, no duplicates. Candidates, **none read**: NASA's or ESA's plain pages on the expansion history; Euclid's or DESI's explanation of what they will measure; a plain official page on the "big crunch" and "big rip" if NASA's existing page is not enough |
| G7 | Field guide | None | Not repeated; Part 2 is already interactive (Cosmology 1 to 9 took "none") |

## Findings to put to the owner (read-only observations, not changed)
1. **A trap for the pictures.** A picture of an accelerating expansion, or any doubling time, before the run gives away both guesses. The default keeps any outcome picture for after the tutor's explanation and keeps the introduction to a neutral picture.
2. **Overlap.** Cosmology 1 and 8 (the expansion rate and its range), 2 (the Big Bang), 5 (dark energy and the speed-up) and the Gravity chapter (escape speed) own neighbouring ideas. New points point to them and do not teach them.
3. **Tutor point 4 and the NASA range.** It already gives the model's "about 5 to 7.5 billion years ago" against NASA's pages. The new "how sure" point would build on this, not repeat it.
4. **Sign-off.** "Owner sign-off of the whole audit: not yet recorded" in the status row; I will not treat it as given.
5. **The chapter summary and "next" line in `src/App.tsx`.** Cosmology 10 is the last of the chapter. I have **not yet re-read its summary and the pointer to the next chapter** (Black Holes); I will in Step 2.
6. **The introduction is already long.** Added text goes after the run, in a caption, or in one image.

## Boundaries
- **§12:** nothing before the run may say the expansion keeps speeding up for ever, give any doubling time, or give the settled rate.
- **Do not teach sibling experiments:** the speed-up's discovery (Cosmology 5), the expansion rate's tension (1, 8), the changing-dark-energy debate beyond the page's existing "honest limits" paragraph, the Black Holes chapter.
- **No physics changes** except small tested functions for new published figures or calculations. The existing physics tests and the model's numbers stay.

## Proposed content (for Step 2, drafted only after your answers)
1. **Introduction:** at most one credited neutral picture (G1a), caption written after viewing it.
2. **Tutor, replacing point 7:** the other possible endings (G2.8); how sure the numbers are (G2.9); where to go next (G2.10); a corrected "Not covered here".
3. **Source work:** G3 searched; G4 re-read of every link and figure.
4. **Links:** two to five new ones after the tutor, read first (G6).
5. **Physics module:** small tested functions for any new published figure or calculation.

## Decisions needed from the owner ("all defaults" is a valid answer)
1. **Which pass.** This added-detail pass for Cosmology 10 (*assumed*), or a re-audit.
2. **Pictures (G1).** One neutral credited picture in the introduction if a licence can be read, and an outcome picture only inside the tutor (*recommended*); or none.
3. **Tutor additions (G2).** Add the other-endings, how-sure and where-next points; replace point 7 with a corrected "Not covered here" (*recommended*).
4. **The source gaps (G3).** Search again for bound systems not expanding, the 3.1σ wording and flatness (*recommended*).
5. **Re-read of sources (G4).** Re-read every link and figure from raw page text (*recommended*).
6. **Hubble range (G5).** Report only, change nothing (*recommended*); or align all five experiments now.
7. **Links and field guide (G6, G7).** Add two to five read pages after the tutor; no field guide (*recommended*).
8. **Deliberate-break checks.** Run them on any new physics and the new render tests (*recommended*), or skip.
9. **Scope and pace.** Introduction, tutor and links only; read every source first and record disagreements; then draft, your approval, physics, interface, your review of the page; specification, status file and commits only after you have reviewed the page (*recommended*).

## Not checked in this step
No browser view; no source fetched; no tests run (nothing in the code was changed). Every candidate in G1, G2, G3 and G6 is an unverified suggestion, not a found page. The 2025 and 2026 links and figures have not been re-read (that is G4). The page's current appearance was not viewed. The link and tutor descriptions here are from reading the source files (`FateOfTheUniverseTutor.tsx`, `FateOfTheUniverseExperiment.tsx`), not from viewing the page. I did not read the specification's "Open" list itself, only the status row of `DEVELOPMENT-STATE.md`, so G3's wording comes from that row. Every real figure beyond what the page already holds **must be read in a source before any wording uses it**; none is written here from memory.
