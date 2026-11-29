# Gap report: Gravitational Waves Experiment 2, added detail (Gravity 7 standard)
Date: 2026-11-29 | Status: **Done: all defaults answered 2026-11-29, built and approved the same day (see `02-enrichment-draft-wording.md`). Was: Step 1 only (read-only). Nothing changed, no sources fetched yet, no wording drafted.** Pattern: Gravitational Waves 1's added-detail pass (`01-enrichment-draft-wording.md`, `01-field-guide-draft-wording.md`, commits `1b3bb81`, `c752e27`, `9b15e2f`).

## What is already met (the 2026-11-06 audit, owner-approved)
Rules A to E, three guess marks with "YOUR GUESS" boxes, Start over, Parts 1 to 4, Tables 1 to 3 with notes and a check-up, per-picture captions, "Some new words", "Words and formulas", 5 plain links and the GW150914 paper. This pass does not touch any of that.

## Gaps against the Gravity 7 / Gravitational Waves 1 standard
| # | Gap | Now | Standard (as Exp 1 got it) |
|---|---|---|---|
| G1 | Introduction images | No picture in the introduction (the page has only its own arm drawings) | At least one credited public image or a labelled explanatory drawing, with its own caption and a "Where the real picture comes from" line |
| G2 | Introduction depth | Eight paragraphs, no recap of earlier chapters, no "why even ask", no real-size anchor | A short recap of what the page builds on, "why does the signal change at all?" asked without answering it, and a real-detector scale paragraph |
| G3 | Tutor | 5 points; point 5 gives GW150914 in one sentence | Extra points on how a real chirp is read (what the rising pitch gives scientists) and on the real GW150914 numbers, each sourced |
| G4 | Links | 5 plain links plus one paper | A generous list (Exp 1 added 5 after the tutor, about 40 in its field guide), each fetched and read first |
| G5 | Field guide after the tutor | None | Exp 1's guide already covers history, detectors, sky and bands. Exp 2 should **not** repeat it: a short chirp-specific guide (see decision 3) |
| G6 | Source reading | Links "checked 4 and 6 November"; the paper's full text was unreadable | Re-read each source; record disagreements between pages (Exp 1 found four) |
| G7 | Open items | "orbit" and "spiral" have no plain official page | Try again; list what remains |

## Boundaries (so this pass does not collide with other experiments or §12)
- **§12:** Predictions 1 to 3 are pitch, loudness and which mass finishes sooner. New introduction text must not say that pitch or loudness rise, nor which mass is quicker. The extra material goes in the tutor or after it, where answers are allowed.
- **Do not repeat:** why the orbit shrinks (Gravitational Waves 3), the named real events (4), the 7 ms gap between detectors (6), and Exp 1's detector history (Exp 1's guide already has a chirp sound link).
- **No physics changes.** The toy chirp stays; any new real number gets a small tested function in `gravitationalWaveChirpExperiment.ts`.

## Proposed content (to be drafted in Step 2, nothing written yet)
1. **Introduction:** recap of Exp 1 and of the black-hole and orbit ideas; "why even ask?"; a labelled drawing "what a real signal's pitch-against-time picture looks like" is **not** allowed before the run (it gives the answer), so use a neutral picture instead: LIGO's own spectrogram or waveform image only if licence and wording permit after the run (see decision 1).
2. **Tutor points 6 to 8:** how scientists read a chirp (the rise rate carries the masses); what the real GW150914 numbers were (about 35 to 250 Hz, 0.2 s, the masses, from the paper); why a heavier pair is shorter and louder in the real thing, said as a result and not a derivation.
3. **Links after the tutor:** about 5 new, fetched and read.
4. **Short chirp field guide (optional):** "hear a chirp" (LIGO sound pages linked, nothing embedded unless licence allows), a worked rise calculation from the module, a ladder from toy to real.

## Decisions needed from the owner
1. **Image for the introduction.** (a) Our own labelled neutral drawing only, *recommended*; (b) also a LIGO Lab credited image of the GW150914 signal, shown only after the run, because before it gives the answer.
2. **Scope.** (a) Introduction, tutor points and links only, like Exp 1's first commit, *recommended*; (b) also a field guide.
3. **If a field guide:** chirp-specific, short (3 to 4 sections), not a repeat of Exp 1's. *Recommended: yes if (b).*
4. **Real numbers.** Use the paper's own numbers (masses about 36 and 29 Suns, 35 to 250 Hz, 0.2 s), re-read from the paper's PDF text. *Recommended: yes.* Note the first audit could not read the PDF; Exp 1's pass could.
5. **Sources.** Fetch and read every link first; record page disagreements in the draft. *Recommended: yes.*
6. **Pace.** After your answers: sources, then draft wording, then your approval, then physics, UI, browser check, with no spec update or commit until you review the page (as for Exp 1).

**Not checked in this step:** no browser view of the current page, no source fetched, no tests run (nothing was changed).
