# Gap report: Gravitational Waves Experiment 6, added detail (Gravity 7 standard)
Date: 2026-11-29 | Status: **Done: all defaults answered 2026-11-29, built and approved the same day (see `06-enrichment-draft-wording.md`). Correction: the ring is on the GW170814 LSC page, not the GWTC-5.0 news page (G3 pointed at the wrong page). Was: Step 1 only (read-only). Nothing in the app changed, no new source fetched, no wording drafted, no tests run.** Pattern: Gravitational Waves 1 to 5's added-detail passes (`01-` to `05-enrichment-*.md`).

## What is already met (the audit of 2026-11-07, built `d4173bb`, `3edd70c`, `128c1a2`)
Four Parts, one Run at a fixed Direction A, a white YOUR GUESS ring and box on the map and a white outline on the timeline, Start over, a caption for each panel (Panel A and Panel B separately), a three-row check-up, Table 1 (the Part 1 run) and Table 2 (the learner's direction beside Direction A), "What about a real network?" (GW170814: 1,160 to 100 to 60 square degrees; GW170817: about 30, final 28, NGC 4993 found about 11 hours after the wave), "Some new words", a "Words and formulas" box, a tutor with three questions and a seven-point explanation (points 0 to 6), and **7 links in three groups, two of them papers' abstracts**. This pass does not touch any of that.

## Gaps against the Gravity 7 / Gravitational Waves 1 to 5 standard
| # | Gap | Now | Standard |
|---|---|---|---|
| G1 | Introduction images | None (no `<img>`). The introduction explains the problem in words and a "friends in a field" example only. The learner never sees what the detectors look like or where they are | At least one credited public image with a caption (licence read first), neutral under §12 |
| G2 | **No real arrival times beside the toy ones** | The toy gives Direction A: Virgo first, Livingston 5.80 ms later, Hanford 15.81 ms. The page's only real numbers are sky areas (Part 3 and tutor point 4). It never says in what order, and how many milliseconds apart, the detectors registered a *real* wave. The LSC page for GW170814 is described in the link list as giving "the order in which they registered it", so the figures probably exist on a page already linked. They are **not read yet and must not be quoted from memory** | A tutor point after the run setting the real delays of one real event beside the toy's, with a tested function in the module |
| G3 | **Two detectors give a ring, not a point** | Tutor point 3 and the two wedges say a third detector narrows the region. The page does not say why two detectors leave a ring (the LIGO "GWTC-5.0" news page, in the link list, says "two detectors place a source on a ring on the sky") | A short sourced sentence, after the run, with the ring explained by the toy's own numbers (every direction with the same delay between the pair gives the same gap) |
| G4 | "Since then" is only in a link description | The link list says GW240615 was "placed within about 6 square degrees" (record). The page's text stops at 2017's GW170814 and GW170817 | A sourced "since then" point (the record localisation, and how many detectors have been working) if an official source is read. The GWTC-5.0 page was read in the Gravitational Waves 4 pass for a different purpose |
| G5 | **A flagged line that a linked page now seems to source** | The shout analogy and the ear comparison are flagged as the agent's own in the specification. The first link's own description says LIGO's video compares finding a source to "turning your head towards a sound, with the two LIGO detectors as your two ears" | Re-read the video's page and, if it says so, credit the comparison to it (keep the shout flagged) |
| G6 | **The Virgo distances have no source** | The map's Virgo positions are not called real because "no plain page from an official source was found" for Virgo to Hanford or Livingston (§29 rule 3(c), 7 November). Only Hanford to Livingston has one (3,002 km) | Search again (the Virgo collaboration or EGO pages); if one is found and read, say so, otherwise keep the gap |
| G7 | Introduction depth | "The question" recalls GW170817 only. The earlier chapters (the arms, the speed of light) are not recalled | One short, neutral "what this page builds on" paragraph |
| G8 | Links | 7 already, all checked 7 November through a helper | A few new ones after the tutor if read, with no duplicates, for example an official page on the Virgo detector (Italy) and one on a detector network (see G4) |
| G9 | Field guide | None | Not repeated: Gravitational Waves 1's guide covers the field |
| G10 | Source rereading | Existing links read by a helper | Re-read what the new points use |

## Boundaries (so this pass does not collide with other experiments or §12)
- **§12:** the predictions are *which detector is reached first* and *same instant or different times*. Nothing before the run may say which detector, or that the gaps are tens of milliseconds. The existing introduction already holds this back; new real numbers go in the tutor or Part 3, after the run.
- **Do not repeat or pre-empt:** Gravitational Waves 4 (what GW170817 was, the kilonova and the light) and Gravitational Waves 7 (distance from the wave alone, the host galaxy and the Hubble constant). Say only what the *direction* did.
- **Do not claim the toy's flat map is the real sky.** The toy is a 2D map with three preset directions, and its numbers are for the map, not the real network (the page already says so). A real-event delay must be stated as that event's and not as something the toy computes.
- **No physics changes.** Any new real number gets a tested function in `gravitationalWaveTriangulationExperiment.ts` (218 lines). The arrival-time formula stays unchanged.

## Proposed content (to be drafted in Step 2)
1. **Introduction:** a recap paragraph (G7) and, if a licence can be read, one credited neutral picture (G1) of the detectors themselves, for example an aerial view of LIGO Hanford or Livingston or of Virgo. It must show nothing about timing.
2. **Tutor, after point 6:** (7) a real event's real delays beside the toy's (G2), from a page read; (8) why two detectors leave a ring (G3); (9) optionally "since then" (G4).
3. **The ear comparison** credited to LIGO's video if the page says it (G5).
4. **The Virgo gap** closed or re-recorded (G6).
5. **Links after the tutor:** two to four new ones, read first (G8).
6. **Physics module:** small tested functions for the real delays and their ratio to the pair's limits (the real Hanford to Livingston limit is separation ÷ c, 10 ms on the map).

## Decisions needed from the owner
1. **Introduction picture.** One credited neutral picture of the detectors if a licence can be read (*recommended*), or none.
2. **Real delays beside the toy (G2).** Add the tutor point if a page already linked gives the real delays (*recommended*), or add a sourced sentence with no numbers.
3. **The ring (G3).** Add a short sourced explanation of why two detectors leave a ring (*recommended*).
4. **"Since then" (G4).** Add a sourced point only if an official source is read; otherwise leave out and record the gap (*recommended*).
5. **The ear comparison (G5).** Credit it to LIGO's video if the page says it (*recommended*); keep the shout flagged.
6. **The Virgo distances (G6).** Search once more; keep the gap if nothing is found (*recommended*).
7. **Scope.** Introduction, tutor and links only; no field guide (*recommended*).
8. **Sources and pace.** Read every link first, record disagreements; then draft, your approval, physics, interface, your review of the page; the specification, status file and commits only after you have reviewed the page (*recommended*).

**Not checked in this step:** no browser view; no new source fetched; no tests run (nothing was changed). The real arrival times and the GW170814 and GW170817 details beyond what the page already says **must be read in a source before any wording uses them**; I have deliberately not written any from memory.
