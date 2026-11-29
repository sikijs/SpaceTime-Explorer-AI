# Gap report: Gravitational Waves Experiment 3, added detail (Gravity 7 standard)
Date: 2026-11-29 | Status: **Done: all defaults answered 2026-11-29, built and approved the same day (see `03-enrichment-draft-wording.md`). Was: Step 1 only (read-only). Nothing changed, no new source fetched, no wording drafted.** Pattern: Gravitational Waves 1 and 2's added-detail passes (`01-enrichment-draft-wording.md`, `02-enrichment-draft-wording.md`; commits `1b3bb81` to `9b15e2f` and `e2f541d` to `7743122`).

## What is already met (the audit of 2026-11-07, built `6a89db1`, `26d9b0c`, `634bc2a`)
Four Parts, a white YOUR GUESS mark on Picture 3 and Drawing C, Start over, a caption on every picture and drawing, Table 1 with notes, "A real detection" (GW150914), "Some new words", "Words and formulas", five links including the paper. This pass does not touch any of that.

## Gaps against the Gravity 7 / Gravitational Waves 1 and 2 standard
| # | Gap | Now | Standard |
|---|---|---|---|
| G1 | Introduction pictures | None beyond the page's own arm and graph pictures | A labelled neutral drawing or a credited public image, with its own caption |
| G2 | Introduction depth | Energy, pond ripples, rope, battery line, but no recap of earlier chapters and no real-world anchor | A recap, and a short real-size anchor |
| G3 | The real evidence for this experiment's idea is missing | **Gravitational Waves 1's guide left "Hulse-Taylor and energy loss" to this experiment** and the page never mentions it. The idea that waves carry energy away and shrink an orbit was first checked on a pair of stars in 1974, 41 years before LIGO's detection. | A tutor point and a link or two on the binary pulsar PSR B1913+16 (sources to be read first) |
| G4 | "Turning about 3 Suns' worth of mass into energy" is stated with no explanation | Part 3 "A real detection" says it; no mass-to-energy idea is introduced | One plain sentence and a worked number (E = mc²), if the owner wants it; the spec's "Not introduced" list may forbid it (to check) |
| G5 | Tutor | 6 points (0 to 5); point 5 is GW150914 in one sentence | New points after point 5 (see below) |
| G6 | Links | 5 (4 plain, 1 paper) | A generous list, each read first |
| G7 | Field guide | None | Not repeated: Gravitational Waves 1's guide covers the field (owner's default for GW2; propose the same) |
| G8 | Source reading | Links "checked 7 November"; the page's quoted peak-power figure is "more than ten times the combined light power of all the stars and galaxies" | Re-read each source. **Gravitational Waves 1's pass found a different figure** ("about 50 times" in the press release, worded differently at Nobel) and chose not to use any peak-power figure. This page uses one, so it needs checking against the paper and the LIGO pages |

## Boundaries (so this pass does not collide with other experiments or §12)
- **§12:** Prediction 1 is whether the orbital energy increases, decreases or stays the same. Nothing added to the introduction may say the orbit loses energy, that the orbit shrinks because of it, or that Hulse and Taylor saw the orbit shrink. All of that goes after the run (tutor or later).
- **Do not repeat:** the chirp (Gravitational Waves 2), the real events GW170817 and others (4), redshift (5), the 7 ms gap (6), standard sirens (7), and Experiment 1's detector and first-detection points.
- **No physics changes.** Any new real number gets a tested function in `gravitationalWaveEnergyExperiment.ts`, which has 113 lines and one real-data constant, `REAL_GW150914_ENERGY`.

## Proposed content (to be drafted in Step 2)
1. **Introduction (neutral):** a recap of the Experiment 1 and 2 pages; a labelled drawing of an everyday energy exchange (neutral, with nothing about orbits or waves, only "energy can move from one place to another", matching the page's existing pond and rope text, so it adds little); decide whether this is worth drawing (decision 1).
2. **Tutor, after point 5:** (6) the binary pulsar: what it is (a pulsar orbiting another star), what Hulse and Taylor measured, that the orbit was found to shrink at the rate general relativity predicts, the 1993 Nobel Prize as a fact and link; (7) what "turning 3 Suns of mass into energy" means (E = mc² with this page's own numbers, if allowed); (8) where the energy goes: the arms of a detector feel only a tiny part of it, with a figure only if a source is read.
3. **Links after the tutor:** about 5 new, read first (Nobel 1993 press release and a plain NASA or LIGO page on the binary pulsar are the likely ones).
4. **Physics module:** one or two small tested functions for any new real number, from the sources.

## Decisions needed from the owner
1. **Introduction image.** A neutral labelled drawing, *recommended only if one is worth it*, or none (this page already has the pond, the rope and the battery line). My recommendation: **none**, and put the weight on the tutor and links. Tell me if you want a drawing.
2. **Scope.** Tutor points and links only, as for Gravitational Waves 2 (*recommended*), or also a field guide.
3. **The binary pulsar.** Add it as tutor point 6 and a link, as Gravitational Waves 1 promised (*recommended: yes*).
4. **Mass-to-energy (G4).** Add a plain E = mc² point with this page's numbers, or leave it out because the specification keeps mass and energy as separate ideas (*I will check the specification's "Not introduced" list in Step 2 and report; recommended: add only if the specification allows it*).
5. **The peak-power sentence (G8).** Keep it as it stands, or hold it until it is checked against the paper and LIGO's pages (*recommended: check it in Step 2 and tell you what the sources say before changing it*).
6. **Sources.** Read every link first; record disagreements. *Recommended: yes.*
7. **Pace.** After your answers: sources, draft wording, your approval, physics, interface, browser check, then the specification, status file and three commits.

**Not checked in this step:** no browser view of the current page; no new source read; no tests run (nothing was changed).
