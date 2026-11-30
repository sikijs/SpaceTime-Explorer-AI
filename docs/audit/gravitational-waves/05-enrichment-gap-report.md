# Gap report: Gravitational Waves Experiment 5, added detail (Gravity 7 standard)
Date: 2026-11-29 | Status: **Done: all defaults answered 2026-11-29, built and approved the same day (see `05-enrichment-draft-wording.md`). Correction: the claim that the sources separate motion from expansion of space was wrong (none of the three pages read does). Was: Step 1 only (read-only).** Pattern: Gravitational Waves 1 to 4's added-detail passes (`01-` to `04-enrichment-*.md`).

## What is already met (the audit of 2026-11-07, built `18d5f0a`, `9567a46`, `cdc52ab`)
Four Parts, one Run at 0.5c, a white YOUR GUESS mark on both pictures, Start over, a full caption under each picture, a two-row check-up, Table 1 (the Part 1 run) and Table 2 (the learner's own speed, with "What your numbers show"), "What about a real source?", "Some new words", a "Words and formulas" box, a tutor with three questions and an eight-point explanation (points 0 to 7), and a link list (6 links in 3 groups, one of them a paper). This pass does not touch any of that.

## Gaps against the Gravity 7 / Gravitational Waves 1 to 4 standard
| # | Gap | Now | Standard |
|---|---|---|---|
| G1 | Introduction images | None (no `<img>` in the component). The introduction explains the Doppler effect and redshift in words and a lamp example only | At least one credited public image with a caption (licence read first) |
| G2 | **The toy stretch is never set beside a real one** | The page's only real number is GW150914's redshift of about 0.09, in a paragraph after Table 2. It does not say what 0.09 means as a stretch, so a learner cannot compare it with the toy's 1.50 and 1.73 at 0.5c. If a redshift z means each wave arrives 1 + z times as long (to be confirmed from a read source), 0.09 is a stretch of **1.09**, far smaller than the toy's 1.73 | A tutor point after the run setting the real stretch beside the toy ones, said as "the toy is exaggerated", with a tested function in the module |
| G3 | **What a real redshift does to a real measurement** | One sentence: "Scientists include it when they work out a source's masses from the wave." No example | A tutor point with one real worked case from a source that has been read (the LIGO science summary on cosmic expansion says measured masses look larger than they are; the GW150914 paper should give both the measured and the corrected masses). Numbers only if read |
| G4 | **Tutor point 4 may mislead** | "This is why a real detected gravitational wave needs a velocity correction." The page's own later paragraph says the larger part for a distant source is the expansion of space, not velocity. Point 4 has no source | Reword to say what the sources say, or mark it for the owner. It is the agent's own line |
| G5 | Other unsourced lines | The lamp derivation of the 1.5 and the film-reel comparison (both flagged in the specification as the agent's own); "the speeds up to 0.9c are a toy range" (stated on the page, no source needed) | Keep, and keep flagged; no change unless the owner asks |
| G6 | Introduction depth | "The question" recalls Experiments 2 to 4 only. The Relativity of Time and Motion chapter's time dilation (used in the result) and Gravity and Curved Spacetime Experiment 2's redshift are named but not recalled | One short, neutral "what this page builds on" paragraph |
| G7 | "Up to date" | The real-source paragraph stops at 2016's GW150914. Nothing says how redshift is used now | A short "since then" point only if an official source is read (for example, whether the catalogue gives a redshift for each event). Otherwise leave out and record the gap |
| G8 | Links | 6 already (checked 7 November, read through a helper) | A few new ones after the tutor if read; no duplicates |
| G9 | Field guide | None | Not repeated: Gravitational Waves 1's guide covers the field |
| G10 | Source rereading | The old links were read by a helper, not by the agent | Re-read the pages the new points use |

## Boundaries (so this pass does not collide with other experiments or §12)
- **§12:** the predictions are *higher, lower or the same* and *exactly, more or less than the everyday stretch*. The introduction must not say which. Anything real goes in the tutor after the run, or in Part 3 where "What about a real source?" already sits.
- **Do not repeat or pre-empt:** Gravitational Waves 6 (localisation by arrival time) and Gravitational Waves 7 (standard sirens: distance from the waves alone, GW170817's host-galaxy recession speed and the Hubble constant). Point forward by number only.
- **Do not turn the real 0.09 into a speed.** The sources read for this page say the expansion of space is a different effect from motion through space, so a "speed that would give 1.09" would blur exactly the distinction the page makes. Say the stretch only.
- **No physics changes.** Any new real number gets a tested function in `gravitationalWaveRedshiftExperiment.ts` (174 lines, 18 tests plus the originals). The two Doppler functions stay unchanged.

## Proposed content (to be drafted in Step 2)
1. **Introduction:** one short recap paragraph (G6) and, if a licence can be read, one credited neutral picture (G1), for example an official image of expanding space or of a distant galaxy. It must show nothing about the answer.
2. **Tutor, after point 7:** (8) the real stretch of GW150914 (about 1.09) beside the toy's 1.50 and 1.73 (G2); (9) a real worked case of what a redshift does to a measured mass, with the numbers from the paper (G3); (10) optionally "since then" (G7).
3. **Tutor point 4:** reworded or flagged (G4).
4. **Links after the tutor:** two to four new ones, read first (G8).
5. **Physics module:** small tested functions, for example the stretch for a given redshift and the ratio of the toy stretch to it.

## Decisions needed from the owner
1. **Introduction picture.** One credited neutral picture if a licence can be read (*recommended*), or none.
2. **Real stretch beside the toy (G2).** Add the tutor point saying 0.09 is a stretch of about 1.09, against the toy's 1.50 and 1.73 (*recommended*).
3. **A real worked case (G3).** Add it if the paper gives both the measured and corrected masses (*recommended*); otherwise a sourced sentence with no numbers.
4. **Tutor point 4 (G4).** Reword it to match the later "real source" paragraph (*recommended*), or leave it.
5. **"Since then" (G7).** Add a sourced point only if an official source is found; otherwise leave out and record the gap (*recommended*).
6. **Scope.** Introduction, tutor and links only; no field guide (*recommended*).
7. **Sources and pace.** Read every link first and record disagreements; then draft, your approval, physics, interface, browser check; the specification, status file and commits only after you have reviewed the page (*recommended*).

**Not checked in this step:** no browser view; no new source fetched; no tests run (nothing was changed). That a redshift z means a stretch of 1 + z, and the GW150914 mass figures, are from memory of the field and **must be read in a source before any wording uses them**.
