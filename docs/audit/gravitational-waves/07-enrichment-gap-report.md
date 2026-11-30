# Gap report: Gravitational Waves Experiment 7, added detail (Gravity 7 standard)
Date: 2026-11-30 | Status: **Done: all defaults answered 2026-11-30, built and approved the same day (see `07-enrichment-draft-wording.md`). Was: Step 1 only (read-only).** Pattern: Gravitational Waves 1 to 6's added-detail passes (`01-` to `06-enrichment-*.md`). This is the last experiment of the group to get this pass.

## What is already met (the audit of 2026-11-07, `1420974`, `d25c358`, `32885bf`)
Four Parts; one Run at GW170817 at 40 Mpc; a three-panel picture (A: source and arms, B: detected amplitude at three distances, C: one detected amplitude, three possible sources) with white YOUR GUESS marks, pink marks for the learner's choice, a caption section for each panel and a "Where the real picture comes from" line; a check-up against the published Hubble constant (70.0 +12.0/−8.0, paper read from its PDF text); Tables 1 and 2 with notes; "Some new words", a "Words and formulas" box; **9 links in three groups** (checked 7 November through a helper); "Start over"; a tutor with three questions and a seven-point explanation (points 0 to 7, ending on "this toy model is a simplified stand-in"). This pass does not touch any of that.

## Gaps against the Gravity 7 / Gravitational Waves 1 to 6 standard
| # | Gap | Now | Standard |
|---|---|---|---|
| G1 | Introduction images | None (no `<img>` in the component). The learner never sees the event, the galaxy or the instrument; the introduction is words only | At least one credited public image with a caption written after the picture is viewed (licence read first), neutral under §12 (it must not show a near/far comparison or say whether distance can be found). Candidates to search, **none read yet**: an image of GW170817's host galaxy NGC 4993 (NASA/ESA Hubble or ESO); not ESO's merger illustration, which Gravitational Waves 4 already uses |
| G2 | No "what this page builds on" | "The question" recalls GW170817 only | One short neutral paragraph: the arms (GW1), the chirp (GW2), the real GW170817 (GW4), a wave stretched by motion (GW5), a direction from arrival times (GW6) |
| G3 | **The real measurement is not shown beside the toy one** | Part 3's check-up and tutor point 5 give the paper's H0 and distance. The page never says *how the real distance was actually obtained*, or why the real number is uncertain (the introduction's last assumption says the tilt of the orbit is "linked", with one link; the tutor does not return to it) | A tutor point after the run on why the real distance has a wide range (the tilt of the orbit, with the LSC summary already linked; to be **re-read**, not quoted from memory), with a tested function if a number is used (for example the interval's width, 62 to 82, as a share of 70.0) |
| G4 | **Where the velocity came from** | Tutor point 5 and the words box give the host galaxy's velocity, 3,017 km/s. The page does not say that the *light* is what identified the galaxy (the direction from Gravitational Waves 6, the 11 hours to find NGC 4993) | One tutor point that ties the chapter together without repeating GW4 or GW6: the wave gave the distance, the light gave the galaxy and so the velocity. Needs a source read; GW6's pass already holds "about 11 hours after the wave" |
| G5 | "Why it matters" and "since then" are missing | Nothing after point 7 says what the measurement is for today, or whether more sirens have been used. Cosmic Horizons 1 (the Hubble tension) comes later in the journey | A sourced point, only if an official source is read: (a) the two kinds of measurement of H0 disagree and standard sirens are a third, independent method (**point forward to Cosmic Horizons 1; do not teach the tension here**); (b) what has been done since 2017. **Do not write any figure from memory** |
| G6 | **Two flagged gaps from the audit** | "No plain official page for a beginner's standard siren" and "none states that strain falls as 1 ÷ distance" (§29 rule 3(c), 7 November) | Search again (30 November). If a page is found, read it and add it; otherwise keep the gap recorded |
| G7 | The daily-life comparison is the agent's own | Point 3's 100-watt bulb and "the shout" style comparisons are the page's own words | Keep flagged as the agent's own; if an official page makes the same comparison (NASA/ESA pages often use a candle or lamp), credit it |
| G8 | Links | 9, all read by a helper on 7 November | A few new ones after the tutor, read first, no duplicates, for the points above |
| G9 | Field guide | None | Not repeated: Gravitational Waves 1's guide covers the field |
| G10 | Source rereading | Existing links read by a helper, and 70.0 +12.0/−8.0, 43.8 Mpc and 3,017 ± 166 km/s from a PDF's text (the abstract page returned only metadata) | Re-read what the new points use; recheck the paper's three numbers directly if the new text leans on them |

## Findings to put to the owner (read-only observations, not changed)
1. **Stale specification header.** `07-standard-sirens.md` line 3 still says the owner's wording approval "has not yet been done", although the wording was approved on 2026-10-13 and again on 2026-11-07. The Results paragraph near line 135 also still describes the old "roughly ±15%, 62–170 km/s/Mpc" line that the audit replaced with 70.0 +12.0/−8.0. I did not edit either; §28.2 says to ask first. Proposal: correct both in the docs step.
2. **The page's round trip.** Tutor point 4 already says the recovered distance is the one the page started from. That wording is sound; no change proposed.
3. **40 Mpc against 43.8 Mpc.** The run uses the detection paper's 40 Mpc and Part 3 shows the Hubble paper's 43.8 Mpc. The page already notes both. No change proposed.

## Boundaries (so this pass does not collide with other experiments or §12)
- **§12:** the predictions are *near or far looks stronger* and *can distance be found from detected amplitude alone*. Nothing before the run may answer either. New content goes in the tutor or after the run; the recap paragraph and any picture must be neutral. A picture of the host galaxy is fine only if the caption does not mention distance, brightness or standard sirens.
- **Do not repeat or pre-empt:** Gravitational Waves 4 (what GW170817 was, kilonova), Gravitational Waves 6 (finding the galaxy by direction), Cosmology 1 (Hubble's law) and Cosmic Horizons 1 (the Hubble tension): point to them.
- **No physics changes.** Any new number gets a tested function in `standardSirenExperiment.ts` (the module's formulas stay as they are).
- **Do not claim the toy is the real analysis.** Real standard sirens fit the whole waveform for the masses, distance and tilt together; the toy uses one number. The page's last tutor point already says so; new points must keep that line clear.

## Proposed content (to be drafted in Step 2)
1. **Introduction:** a recap paragraph (G2) and, if a licence can be read, one credited neutral picture of GW170817's host galaxy (G1), with a caption written after viewing it.
2. **Tutor, after point 7:** (8) why the real distance has a wide range (G3); (9) wave for the distance, light for the velocity (G4); (10) why it matters and since then, if sourced, with a forward pointer to Cosmic Horizons 1 (G5).
3. **Flags:** the bulb comparison credited or kept flagged (G7).
4. **Gaps:** the two §29 3(c) gaps searched again and recorded (G6).
5. **Links after the tutor:** two to four new ones, read first (G8).
6. **Physics module:** small tested functions for any new number, such as the published interval's width and its share of the central value (G3).

## Decisions needed from the owner
1. **Introduction picture.** One credited neutral picture of the host galaxy if a licence can be read (*recommended*), or none.
2. **Why the real number is uncertain (G3).** Add a sourced tutor point on the tilt of the orbit and the width of the range (*recommended*).
3. **Wave and light together (G4).** Add the tutor point if a source already read supports it (*recommended*).
4. **Why it matters and since then (G5).** Add a sourced point with a forward pointer to Cosmic Horizons 1, only if an official source is read; otherwise leave out and record the gap (*recommended*).
5. **The two flagged gaps (G6).** Search once more; keep the gaps if nothing is found (*recommended*).
6. **Comparisons (G7).** Credit the bulb comparison only if an official page says it; otherwise keep it flagged (*recommended*).
7. **Specification header (finding 1).** Correct the stale header and the old ±15% line in the docs step (*recommended*), or leave.
8. **Scope, sources and pace.** Introduction, tutor and links only; no field guide; read every source first, record disagreements; then draft, your approval, physics, interface, your review of the page; specification, status file and commits only after you have reviewed the page (*recommended*).

## Not checked in this step
No browser view; no new source fetched; no tests run (nothing was changed). Every real number beyond what the page already holds **must be read in a source before any wording uses it**; none is written here from memory. The candidate pictures in G1 are unverified suggestions, not found pages. I did not read `PROJECT.md` or `AGENTS.md` in this step beyond what CLAUDE.md quotes.
