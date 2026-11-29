# Gap report: Gravitational Waves Experiment 4, added detail (Gravity 7 standard)
Date: 2026-11-29 | Status: **Done: all defaults answered 2026-11-29, built and approved the same day (see `04-enrichment-draft-wording.md`). Was: Step 1 only (read-only). Nothing changed, no new source fetched, no wording drafted.** Pattern: Gravitational Waves 1 to 3's added-detail passes (`01-` to `03-enrichment-draft-wording.md`).

## What is already met (the audit of 2026-11-07, built `983e030`)
Four Parts, one Run that plays both events, a white YOUR GUESS mark on Picture 2 and Drawing B, Start over, a caption on every picture, Table 1 (the two runs) and Table 2 (facts about the two real events) with notes, "GW150914 and light", "Some new words", a "Words and formulas" box, a tutor with three questions and an eight-point explanation, and a **long link list (15 links in three groups, four of them papers)**. This pass does not touch any of that.

## Gaps against the Gravity 7 / Gravitational Waves 1 to 3 standard
| # | Gap | Now | Standard |
|---|---|---|---|
| G1 | Introduction images | None. The introduction explains neutron stars, black holes, supernovae and "multi-messenger astronomy" in words only | At least one credited public image with a caption (a licence to be read first) |
| G2 | **Real signals are never shown beside the toy ones** | Table 2 has dates, masses, distances and light, but **no duration of the real signals** and a cell that says "not given in the sources read for this page" for GW170817's radiated energy. The toy model says the neutron-star run lasts 18.3 times as long as the black-hole run (5.5 ÷ 0.3); the real GW170817 signal stayed in LIGO's band for **over 100 seconds** against **0.2 s** for GW150914 (LIGO Lab "Sources and Types", seen in the Experiment 2 pass), about 500 times, so the toy direction is real and its size is not | A tutor point (after the run) setting the real durations beside the toy ones, and an attempt to fill the radiated-energy cell from the GW170817 paper |
| G3 | What the light told us | Tutor points 4 and 5 say the light found the galaxy and gave a distance. They do not say what the light *showed* about the debris | A point on the kilonova and the heavy elements it was found to make (sources to be read; a link in the list already mentions gold) |
| G4 | An unsourced line in the tutor | "It is a natural thought that the lighter, smaller objects might make the sharper chirp" (the neutron-star guess's note) is the agent's own; the spec's open list flags it | Reword to say only what this page's rule gives, or keep it flagged |
| G5 | "Up to date" | Written as of November 2026 for a 2015 and a 2017 event. Nothing says what has been found since | A short, sourced "since then" point (for example whether a second neutron-star merger has been seen in light), only if an official source is read |
| G6 | Introduction depth | No recap of the earlier chapters | One short recap paragraph |
| G7 | Links | 15 already; only two new groups are plausible | A few after the tutor if new sources are read; no duplication of the 15 |
| G8 | Field guide | None | Not repeated: Gravitational Waves 1's guide covers the field |
| G9 | Source rereading | Links "checked 7 November"; the paper of GW170817 was not read in full | Re-read what the new points use |

## Boundaries (so this pass does not collide with other experiments or §12)
- **§12:** the prediction is *which event made the louder, faster-rising chirp*. **Nothing before the run may show a real chirp or say which is longer or louder.** Any real-signal picture (a LIGO time-frequency chart of each event) goes in the tutor after the run, never in the introduction. An introduction picture must be neutral (for example artwork of the objects, nothing about the signal).
- **Do not repeat:** redshift and the stretch from motion (Gravitational Waves 5), the 7 ms gap and localisation (6), and distance from the waves alone, "standard sirens" (7, which uses GW170817 as its example). Point forward by number instead of explaining them.
- **No physics changes.** Any new real number gets a tested function in `gravitationalWaveRealEventsExperiment.ts` (191 lines).

## Proposed content (to be drafted in Step 2)
1. **Introduction:** a recap of the previous three pages, and one credited neutral picture (artwork or a telescope image of the host galaxy) *if a licence can be read*.
2. **Tutor, after point 8:** (9) the real durations beside the toy ones (about 100 s against 0.2 s, and the toy's 18.3 times), said as direction-yes, size-no; (10) what the light showed (the kilonova and the heavy elements), with the sources read; (11) optionally "since then", only if sourced.
3. **A real-signal picture in the tutor** (LIGO's time-frequency charts of the two events) only if a LIGO Lab page with the image and its credit can be read; otherwise a description and a link.
4. **Table 2:** try to fill GW170817's radiated-energy cell from the paper (the decoded PDF route worked for GW150914); if the paper gives a limit, say "at least", not a value.
5. **Links after the tutor:** two to four new ones, read first.
6. **Physics module:** small tested functions for the real durations and the ratio against the toy.

## Decisions needed from the owner
1. **Introduction picture.** One credited neutral picture if a licence can be read (*recommended*), or none.
2. **Real signals beside the toy ones (G2).** Add the tutor point with the real durations and a LIGO chart after the run (*recommended*), or only the point with no chart.
3. **The kilonova point (G3).** Add it (*recommended*).
4. **"Since then" (G5).** Add a sourced point only if an official source is found; otherwise leave out and record the gap (*recommended*).
5. **The unsourced tutor line (G4).** Reword it to say only what this page's rule gives (*recommended*).
6. **Table 2's blank cell.** Try to fill it from the paper, and say "at least" if the paper gives a limit (*recommended*).
7. **Scope.** Introduction, tutor and links only; no field guide (*recommended*).
8. **Sources and pace.** Read every link first, record disagreements; then draft, your approval, physics, interface, browser check, and the specification, status file and commits only after you've reviewed the page (*recommended*).

**Not checked in this step:** no browser view; no new source fetched; no tests run (nothing was changed). The 100-second and 0.2-second figures come from a helper's reading of LIGO's page in the Experiment 2 pass and must be reread.
