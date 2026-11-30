# Gap report: Cosmology Experiment 5 (Dark Energy), added detail (Gravity 7 standard)
Date: 2026-11-30 | Status: **Done: all defaults answered 2026-11-30, built and approved the same day (see `05-enrichment-draft-wording.md`). Was: Step 1 only (read-only).** Pattern: Cosmology 1 to 4's added-detail passes (`docs/audit/cosmology/01-` to `04-enrichment-*.md`). I took "audit exp 5 of Cosmology" to mean this pass, because the main audit of 2026-11-15 is finished (`docs/audit/cosmology/05-gap-report.md`, commits `8605cb6`, `15e1913`, `3aec061`). Tell me if you meant a re-audit against Rules A to E instead.

## What is already met (the audit of 2026-11-15)
Four Parts; a long introduction (speedometer picture, light as a record of the past, the inverse-square rule with "Why squared?", standard candles, Cepheids, Type Ia, the distance ladder, a dark matter against dark energy table and balloon picture); two predictions with white YOUR GUESS marks; three pictures each with its own caption; a "Where the real picture comes from" line; Part 2 share control; a five-row check-up, a distance table with notes; a tutor with three questions and an eight-point explanation that marks both guesses; a words box; **17 links** (10 before the run, 7 after); an always-visible Start over. This pass does not touch any of that.

## Gaps against the Gravity 7 / Cosmology 1 to 4 standard
| # | Gap | Now | Standard |
|---|---|---|---|
| G1 | **No credited public image anywhere** | No `<img>` in `DarkEnergy*.tsx`; `public/images/` has no dark-energy folder | At least one credited image with a caption written after viewing it (licence read first). **§12 trap:** guess 2 is "will a faraway supernova look brighter, the same or dimmer". A Hubble diagram, or a picture of "dimmer than expected" supernovae, gives it away. For the introduction only a neutral picture is safe (a Type Ia supernova beside its host galaxy, a Cepheid in a galaxy, a Hubble or Roman picture). Anything showing the dimming goes after the tutor. Candidates, **none searched, none read, no licence checked**: ESA/Hubble's supernova 1994D in NGC 4526; NASA/ESA Hubble Cepheid image; NASA Roman Space Telescope art; ESA Euclid |
| G2 | **The 1998 discovery is two sentences** | Tutor point 4: "Two teams found this in 1998" plus the 2011 Nobel motivation. Riess 1998 and Perlmutter 1999 are linked (abstracts only) but not told | A short sourced account from a **fetched** page: who the two teams were, how many supernovae (the abstracts say 16 + 34 and 42), what surprised them. Search again for a plain official page (NASA, STScI, Berkeley Lab, Australian National University) |
| G3 | **Tutor point 8, "Not covered here", is a list of gaps, and partly wrong** | It says the page does not cover "what dark energy is" and "whether it changes over time", yet point 5 gives NASA's four ideas and DESI's 2.8 to 4.2 sigma | Sourced points on **what this experiment's own idea needs**, pointing forward to later chapters for the rest. Candidates: (9) how sure is the 70 percent (NASA 68.3 to 70, Planck 2018 matter share 0.315 ± 0.007 so about 68.5), explained in plain words (the module constant stays); (10) when the speed-up began, which Picture 3 shows only as "one third", and which would need a read figure (**none read yet**); (11) pointers to Cosmic Horizons 2 (does dark energy change), Cosmic Horizons 1 (Hubble tension) and Cosmology 6 (age of the universe) |
| G4 | **Every quotation and figure came from a helper's summary** | The specification's "Open": "Quotations and figures come from helper summaries and need checking against the live pages" | Re-read all 17 links and every quoted figure (NASA's 68.3 to 70 and 5, 27, 68 percent; the four ideas; almost 800 Cepheids in 18 galaxies to 65 million light-years; the 1.4 solar-mass limit; the 15 days of Phillips; 10 to 15 percent farther; 0.28; 0.315; 2.8 to 4.2 sigma; the Academy's motivation and its "roughly 75 percent"). **The most important item in this pass.** |
| G5 | **The 15 November source gaps** | "Billions of Suns", whether dark matter and dark energy share a source, other candles (tip of the red giant branch), Leavitt's period-luminosity relation: none read. Table 1 row (b) has no published deceleration number or dimming. "Parsec in light-years" and the Hubble tension "to be re-read" | Search again today. Close any that a plain official page can answer; keep the rest recorded as gaps |
| G6 | **Nobel text** | Tutor point 4 quotes the Academy's motivation from kva.se (not nobelprize.org). My notes say Nobel Prize text and images must not be reproduced, because their terms forbid it | Decide whether to keep one short quotation with credit or replace it with a paraphrase and a link (decision 5) |
| G7 | **The 70 percent is at the top of NASA's 68.3 to 70** | Module constant 70, disclosed in the check-up | Not changed without your decision. A plain sentence in a new tutor point only (G3 item 9) |
| G8 | Links | 17, all read by helpers on 15 November | Add a few after the tutor, each fetched and read first, no duplicates. Candidates, **none read**: STScI or NASA on the 1998 result; Berkeley Lab on the Supernova Cosmology Project; ESA/Hubble's supernova page; DES or DESI press pages for the 2025 result (the DESI abstract is already cited) |
| G9 | Field guide | None | Not repeated (Cosmology 1 to 4 took "none"); Part 2 is already interactive. Decision 6 |

## Findings to put to the owner (read-only observations, not changed)
1. **A trap for the pictures (same as Cosmology 3 and 4).** Before the run, a Hubble diagram or any "dimmer than expected" image hints at guess 2. The default keeps those for after the tutor and keeps the introduction to a neutral picture.
2. **Tutor point 8** contradicts point 5 (G3).
3. **The chapter summary in `src/App.tsx`** says "estimated at about 70% of the universe's energy today". NASA's range is 68.3 to 70 and its Building Blocks page says 68. I will report any mismatch in Step 2; I change it only with your approval.
4. **`CosmologySynthesis.tsx`** imports this module's older functions. Not rechecked on 15 November. I will read it in Step 2.
5. **Overlap.** Cosmic Horizons 2 teaches evolving dark energy (DESI) and Cosmic Horizons 1 the Hubble tension; Cosmology 6 uses dark energy to date the universe. New points should point to them, not repeat them.
6. **Specification header** still mentions "Change predictions" in older sections; the 15 November Audit Update says it supersedes them. I will report anything else stale and change it only with your approval.

## Boundaries
- **§12:** nothing before the run may say that distant supernovae look dimmer, that the expansion speeds up, or show a Hubble diagram. The introduction's table already says dark energy was found "from how bright very distant supernovae look"; I will not add to that.
- **Do not teach later experiments:** Cosmic Horizons 1 and 2, Cosmology 6 (age) and 10 (fate).
- **No physics changes.** The model, the 70 percent and the 43 tests stay. Any new real figure gets a tested function in `darkEnergyExperiment.ts`.
- **The introduction is already long.** Added text goes after the run, in a caption, or in one image.

## Proposed content (for Step 2, drafted only after your answers)
1. **Introduction:** at most one credited neutral picture (G1), with a caption written after viewing it.
2. **Tutor, replacing point 8:** the 1998 teams (G2); how sure the 70 percent is (G3, G7); a pointer forward (G3); then a corrected "Not covered here".
3. **Source work:** G4 re-read of every link and figure; G5 searched again.
4. **Links after the tutor:** two to five new ones, read first (G8).
5. **Physics module:** small tested functions for any new real figure.

## Decisions needed from the owner ("all defaults" is a valid answer)
1. **Which experiment and which pass.** This added-detail pass for Cosmology 5 (*assumed*), or a re-audit.
2. **Introduction picture (G1).** One credited neutral picture only, if a licence can be read; nothing that shows the dimming before the run (*recommended*), or none.
3. **Tutor additions (G2, G3, G7).** Add the 1998 teams point, the "how sure is 70 percent" point and the pointers forward; replace point 8 with a corrected "Not covered here"; keep the 70 percent constant (*recommended*), or choose which.
4. **Re-read of sources (G4, G5).** Re-read all 17 links and every figure from the live pages, and search again for the gaps (*recommended*).
5. **Nobel quotation (G6).** Replace it with a paraphrase and a link (*recommended*), or keep it.
6. **Links and field guide (G8, G9).** Add two to five read pages after the tutor; no field guide (*recommended*).
7. **Scope and pace.** Introduction, tutor and links only; read every source first and record disagreements; then draft, your approval, physics, interface, your review of the page; specification, status file and commits only after you have reviewed the page (*recommended*).

## Not checked in this step
No browser view; no source fetched; no tests run (nothing in the code was changed). Every candidate in G1, G2 and G8 is an unverified suggestion, not a found page. The 15 November links and figures have not been re-read (that is G4). The page's current appearance was not viewed. Every real figure beyond what the page already holds **must be read in a source before any wording uses it**; none is written here from memory.
