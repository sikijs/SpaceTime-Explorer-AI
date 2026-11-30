# Gap report: Cosmology Experiment 8 (How far can we see? The observable universe), added detail (Gravity 7 standard)
Date: 2026-11-30 | Status: **Done: all defaults answered 2026-11-30, built and approved the same day (see `08-enrichment-draft-wording.md`). Was: Step 1 only (read-only).** Pattern: Cosmology 1 to 7's added-detail passes (`docs/audit/cosmology/01-` to `07-enrichment-*.md`). I took "go ahead with exp 8" to mean this pass for Cosmology 8, because its main audit of 2026-11-15 is finished (`docs/audit/cosmology/08-gap-report.md`, commits `af67882`, `436daa0`, `d50c9e8`). Tell me if you meant a re-audit against Rules A to E instead.

## What is already met (the audit of 2026-11-15)
Four Parts; a long step-by-step introduction (the oldest light, the three distances, why ask, with a worked example); two predictions with white YOUR GUESS marks on Picture 1 and the graph; Pictures 1 and 2 with their captions; Part 2's pink Picture 3 with a zoomed strip; a check-up table against published values and a table of the three distances, each with notes; a tutor with three questions and an eight-point explanation that marks both guesses; a words box with the formulas held until after the run; **6 links** (5 before the run, 1 after); an always-visible Start over. This pass does not touch any of that unless you say so.

## Gaps against the Gravity 7 / Cosmology 1 to 7 standard
| # | Gap | Now | Standard |
|---|---|---|---|
| G1 | **No credited public image anywhere** | No `<img>` in `ObservableUniverse*.tsx`; `public/images/` has no folder for this experiment | At least one credited image with a caption written after viewing it (licence read first). **§12 trap:** the guesses are "how far away is a galaxy today whose light travelled 10 billion years" and "how far away was the oldest light's source when it left". A picture of the "whole observable universe" with a radius, or a diagram of the three distances, before the run gives them away. Candidates, **none searched, none read, no licence checked**: introduction, a neutral picture of a very distant galaxy (an ESA/Webb or ESA/Hubble deep-field or record-distance galaxy picture, CC BY 4.0); tutor only, a labelled map of the observable universe if an official one with a licence exists. The Planck map (Cosmology 2 and 3) and the Deep Field (Cosmology 6) are not repeated |
| G2 | **The tutor's "Not covered here" is a list of gaps** | Point 8 names what lies beyond the edge, how the edge grows and later times, and teaches none | Sourced points **on what this experiment's own idea needs**, pointing forward to later chapters for the rest. Candidates: (9) **a real galaxy's three distances**: a record-distance galaxy whose official page gives its light-travel time and its distance today (news usually quotes only the first), told from a fetched page; (10) **how sure the 46 billion is**: the page's two sets of numbers (Wikipedia citing Gott and others, 45.7 and 46.5; a helper's Planck-based 45.2 to 45.3 and 46.1 to 46.2) against any published Planck-based figure found (G3); (11) **what lies beyond the edge, and what we will never see** (the universe may be larger; with dark energy some light will never arrive), with pointers to Cosmology 5 and 10 and Cosmic Horizons 5 (How early can galaxies form?) |
| G3 | **The module's real figures rest on Wikipedia** | 45.7 and 46.5 billion light-years are Wikipedia's (citing Gott and others 2005), not Planck 2018's; Planck-based figures are "a helper's calculation"; no official page prints either; the page uses H0 = 70 | Search again for a published Planck-based comoving distance to the oldest light (for example a Planck 2018 table entry, or a paper's abstract) and for a plain official page giving the observable universe's radius or diameter. **Constants stay unless you decide otherwise** (decision 3); any new figure is read in a source first |
| G4 | **Every quotation and figure came from a helper's summary** | The specification's "Open": quotations and figures "need checking against the live pages" | Re-read all 6 links and every quoted figure (Planck 13.787 ± 0.020 and redshift 1089.80 ± 0.21; "about 380,000 years" for the release; NASA's flat universe; the Hubble ranges; Silk's interview; NASA's Ask an Astrophysicist). **The most important item in this pass** |
| G5 | **The 15 November source gaps** | "No plain official page for the observable universe's radius" (NASA, ESA/Hubble and WMAP pages tried, no number); the firework and ant-on-a-rubber-band pictures are our own; the 2025 and 2026 news "was not searched for" | Search again, including recent NASA and ESA pages (Webb record-distance galaxies, Euclid). Keep any that stay unfound as recorded gaps |
| G6 | **Links** | 6, read by a helper on 15 November | Add a few after the tutor, each fetched and read first, no duplicates. Candidates, **none read**: ESA/Webb or NASA pages on the most distant galaxies (G2.9); NASA or ESA on the size of the observable universe (G3); NASA on dark energy and what we will not see |
| G7 | Field guide | None | Not repeated; Part 2 is already interactive (Cosmology 1 to 7 took "none"). Decision 6 |

## Findings to put to the owner (read-only observations, not changed)
1. **A trap for the pictures (as for Cosmology 3 to 7).** A picture showing the edge of the observable universe or the three distances before the run gives away both guesses. The default keeps any such picture for after the tutor's explanation and keeps the introduction to a neutral galaxy picture.
2. **The page's 46 billion light-years differs from the Planck-based figure by about 0.5 to 0.6 billion** (Table 1 shows both, as you decided on 15 November). A new tutor point would tell the learner why in plain words; it would not change the constant.
3. **The links before the run look safe.** The five give the age, the oldest light's release, flatness, the Hubble range and Silk's interview; none prints a distance. I will re-check each page's text in Step 2.
4. **The chapter summary in `src/App.tsx`** was not re-read on 15 November. I will read it in Step 2 and report anything stale.
5. **Overlap.** Cosmology 2 (the Big Bang) and 3 (the oldest light) taught when the oldest light left; Cosmology 5 and 10 teach dark energy and the fate of the universe; Cosmic Horizons 5 teaches early galaxies. New points point to them, not repeat them.
6. **The specification header and the sidebar title** were not re-read on 15 November. I will report anything stale and change it only with your approval.

## Boundaries
- **§12:** nothing before the run may say that the galaxy is farther today than 10 billion light-years, that the oldest light's source was within 100 million light-years when the light left, or give the 46 billion or the three distances. The introduction already holds them for after the run.
- **Do not teach sibling experiments:** the oldest light's physics (Cosmology 3), dark energy (5), the fate of the universe (10), early galaxy formation (Cosmic Horizons 5).
- **No physics changes** except small tested functions for new published figures or calculations. The 53 physics tests, the 45.7 and 46.5 and the H0 = 70 stay.
- **The introduction is already long.** Added text goes after the run, in a caption, or in one image.

## Proposed content (for Step 2, drafted only after your answers)
1. **Introduction:** at most one credited neutral picture (G1), with a caption written after viewing it.
2. **Tutor, replacing point 8:** a real galaxy's three distances (G2.9); how sure the 46 billion is (G2.10, G3); what lies beyond the edge and what we will never see (G2.11); pointers; a corrected "Not covered here".
3. **Source work:** G3 and G5 searched again; G4 re-read of every link and figure.
4. **Links:** two to five new ones after the tutor, read first (G6).
5. **Physics module:** small tested functions for any new published figure or calculation.

## Decisions needed from the owner ("all defaults" is a valid answer)
1. **Which experiment and which pass.** This added-detail pass for Cosmology 8 (*assumed*), or a re-audit.
2. **Pictures (G1).** One neutral credited picture of a very distant galaxy in the introduction if a licence can be read; any map or three-distances picture only inside the tutor (*recommended*), or none.
3. **Tutor additions (G2, G3).** Add the real-galaxy, how-sure and beyond-the-edge points and the pointers; replace point 8 with a corrected "Not covered here"; keep the 45.7, the 46.5 and H0 = 70 (*recommended*), or choose which.
4. **Re-read of sources (G3, G4, G5).** Re-read all 6 links and every figure from the live pages, and search again for the gaps (*recommended*).
5. **Links (G6).** Add two to five read pages after the tutor (*recommended*).
6. **Field guide (G7).** None (*recommended*).
7. **Scope and pace.** Introduction, tutor and links only; read every source first and record disagreements; then draft, your approval, physics, interface, your review of the page; specification, status file and commits only after you have reviewed the page (*recommended*).

## Not checked in this step
No browser view; no source fetched; no tests run (nothing in the code was changed). Every candidate in G1, G2, G3 and G6 is an unverified suggestion, not a found page. The 15 November links and figures have not been re-read (that is G4). The page's current appearance was not viewed. Finding 3 is from reading the link descriptions in the source, not from viewing the page. Every real figure beyond what the page already holds **must be read in a source before any wording uses it**; none is written here from memory.
