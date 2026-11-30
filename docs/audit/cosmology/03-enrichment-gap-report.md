# Gap report: Cosmology Experiment 3 (The Cosmic Microwave Background), added detail (Gravity 7 standard)
Date: 2026-11-30 | Status: **Done: all defaults answered 2026-11-30, built and approved the same day (see `03-enrichment-draft-wording.md`). Was: Step 1 only (read-only).** Pattern: Gravitational Waves 1 to 7's and Cosmology 1 and 2's added-detail passes (`docs/audit/gravitational-waves/01-` to `07-enrichment-*.md`, `docs/audit/cosmology/01-` and `02-enrichment-*.md`). I took "next" to mean the next experiment of Cosmology.

## What is already met (the audit of 2026-11-14, `6603b10`, `1a63e3c`, `c5b11d3`)
Four Parts; a long introduction in seven plain steps (atoms, the fog of free electrons, recombination, 19 hours in an 80-year life, why it is the oldest light, a "background", stretched into microwaves) with a fog-on-a-morning-drive picture and a "Where this shows up in everyday life" paragraph; a journey bar, a temperature panel, seven sky circles and a "how much directions differ" strip with white guess marks; a Part 2 moment control; a check-up and a six-moment table; a "More about the CMB" panel (what temperature means, 2.725 K, about 3,000 K then, about 400 photons per cubic centimetre, 1 part in 100,000, how we know); a tutor with its questions and a five-point explanation (recombination, why cooler now, nearly the same in every direction, real measured evidence with Penzias and Wilson, what is not covered, with a pointer to the microwave-dipole chapter); words box; **5 links** (2 before the run, 3 after); "Start over". This pass does not touch any of that.

## Gaps against the Gravity 7 / Gravitational Waves 1 to 7 / Cosmology 1 and 2 standard
| # | Gap | Now | Standard |
|---|---|---|---|
| G1 | Introduction images | None: no `<img>` in any of the five files. The page is about a satellite-mapped sky and describes the discovery at an antenna, with no real picture of either. The page also says in its assumptions "Satellites have mapped the real sky; this page does not show that map" | At least one credited public image with a caption written after viewing (licence read first), neutral under §12. **A sky map must not go before the run**: the second prediction is whether the light is "about the same" or "varies a lot", and a speckled colour map (ESA's, already used in Cosmology 2's introduction) could mislead a learner into guessing "varies a lot". The right place for a sky map is after the tutor, or in the results, with a caption that gives the 1 part in 100,000. For the introduction, candidates to search, **none read yet and no licence checked**: the Holmdel horn antenna (NASA, NPS or Bell Labs archive photographs), or a COBE, WMAP and Planck comparison (after the run only) |
| G2 | "What this page builds on" | Met in the text: the introduction names "Cosmology 1 and 2" for expansion; the tutor's point 3 names the horizon problem and inflation from Cosmology 2 | No new paragraph. Optional: one sentence at the top naming the matching sky puzzle of Cosmology 2 as the question this page looks at (decision 2) |
| G3 | **The three satellites are named but not told** | Tutor point 4 says "COBE, WMAP and Planck measured it with great care" and nothing more | A sourced tutor point (after the run) on what each satellite added (for example the dates, and how sharp each map is), from official NASA or ESA pages **read first**. **No figure from memory** |
| G4 | **The discovery is told in one sentence, with a date conflict** | "Found by accident in 1964 to 1965" (ESA says 1964; the paper is 1965; neither the paper nor the Nobel pages could be fetched on 14 November) | A sourced short account, with the conflict settled by a source read (for example a NASA or NPS page on the Holmdel antenna; the 1965 paper's dates; the Nobel Prize's own pages are for facts and a link only, never copied text or images) |
| G5 | **The redshift 1089.8 has no read source** | Kept as "given, not derived"; Planck 2018 VI's abstract has no redshift | Search again (30 November). If a plain official page or a readable paper table gives it, read and cite it; otherwise keep the gap |
| G6 | **The 14 November open items** | no plain official page separates recombination from last scattering or gives the TV static share; the release time differs by source (380,000 against WMAP's 375,000); the age differs; "the pictures are unsourced"; the 1 percent rule is a code threshold | Search again; record the 375,000 against 380,000 difference as a sourced finding (ESA's page now read in Cosmology 2 gives 380,000; NASA/JPL's gives 370,000); keep the others recorded if nothing is found |
| G7 | **Overlap with Cosmology 2's added detail** | Cosmology 2 now carries ESA's Planck map, 3,000 K to 2.7 K, 380,000 years and 1 part in 100,000 | Do not repeat them. Point to Cosmology 2 where the same numbers come up, and keep this page's own (2.725 K, 2,972 K calculated, the six moments) as they are |
| G8 | Links | 5 (NASA Cosmic History, NASA light-year, ESA Planck page, WMAP overview, Fixsen); ESA's Planck page is already listed here after the run | Add a few after the tutor, read first, no duplicates. Candidates, **none read**: NASA's COBE and WMAP mission pages, NASA's page on the 1978 or 2006 Nobel work, the horn antenna's history page |
| G9 | Field guide | None | Not repeated (Gravitational Waves 1's guide set the precedent; later passes took "none"). Decision 7 |

## Findings to put to the owner (read-only observations, not changed)
1. **A trap for the pictures.** Because the second prediction is "about the same" or "varies a lot", any colour-stretched sky map before the run is a hint. The default keeps sky maps for after the tutor.
2. **Cosmology 2 and Cosmology 3 now agree.** Cosmology 2's tutor point 6 says "about 3,000 K, 380,000 years, 2.7 K". This page's 2,972 K is calculated and says so; I see no contradiction, but the tutor on this page should not restate Cosmology 2's numbers.
3. **The specification's header and "Audit Update".** I read only the header and the open lines. If a stale line is found while drafting I will report it and correct it only with your approval.

## Boundaries (so this pass does not collide with other experiments or §12)
- **§12:** the predictions are *is the light hotter, colder or the same at recombination* and *is the sky about the same in every direction or does it vary a lot*. Nothing before the run may say hotter or give 1 part in 100,000; no sky map or temperature picture before the run.
- **Do not teach later experiments:** Cosmology 9 (what the tiny differences mean for structure), 4 and 5 (dark matter, dark energy), and Evidence and Imagination's microwave dipole (already pointed to).
- **Do not repeat Cosmology 2's additions** (the Planck map, the 3,000 K sentence).
- **No physics changes.** The 2.725 K, the 1,089.8 redshift (given), the 2,972 K and the six moments stay. New numbers get tested functions in `cosmicMicrowaveBackgroundExperiment.ts`.
- **The introduction is already long and rich.** Added text goes after the run or in a picture caption.

## Proposed content (to be drafted in Step 2)
1. **Introduction:** at most one credited neutral picture (the Holmdel antenna, if a licence can be read), with a caption written after viewing (G1).
2. **Tutor, after point 5:** (6) the three satellites, sourced (G3); (7) the discovery account with the date settled by a source (G4); optionally (8) a sky map with its caption, only after the tutor, if a licence can be read (G1).
3. **Gaps:** G5 and G6 searched again and closed or re-recorded.
4. **Links after the tutor:** two to four new ones, read first (G8).
5. **Physics module:** small tested functions for any new real figure.

## Decisions needed from the owner
1. **Which experiment next.** Cosmology 3 (assumed), or another.
2. **Introduction picture and recap (G1, G2).** One credited neutral picture of the discovery (the Holmdel antenna) if a licence can be read (*recommended*), no sky map before the run, and no new recap paragraph (*recommended*).
3. **The three satellites (G3).** Add a sourced tutor point (*recommended*), or none.
4. **The discovery (G4).** Add a sourced short account with the date conflict settled by a source (*recommended*); the Nobel Prize's pages only as facts and a link.
5. **A sky map after the tutor (G1).** Include one, credited, with its caption, if a licence can be read (*recommended*), or none.
6. **Source gaps (G5, G6).** Search again; close or re-record (*recommended*).
7. **Links and field guide (G8, G9).** Add two to four read pages after the tutor; no field guide (*recommended*).
8. **Scope, sources and pace.** Introduction, tutor and links only; read every source first, record disagreements; then draft, your approval, physics, interface, your review of the page; specification, status file and commits only after you have reviewed the page (*recommended*).

## Not checked in this step
No browser view; no source fetched; no tests run (nothing was changed). The candidate pictures in G1 and G8 are unverified suggestions, not found pages. The page's links were read by helpers on 14 November and have not been re-read. Every real figure beyond what the page already holds **must be read in a source before any wording uses it**; none is written here from memory.
