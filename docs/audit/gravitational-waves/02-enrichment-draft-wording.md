# Draft wording: Gravitational Waves Experiment 2, added detail
Date: 2026-11-29 | Status: **BUILT on 2026-11-29; the owner approved the wording ('wording approved') and then the finished page ('approved'); committed `e2f541d` and `1a0a474`.** Decisions as built: A(a) the 35 to 250 Hz wording left alone, B the drawing's second look-for dropped, C the London-to-Paris comparison kept (flagged as this page's own). Was: **DRAFT, not built, nothing approved.** You answered "all defaults" to the six decisions of `02-enrichment-gap-report.md`: your own neutral drawing only (no LIGO signal image), introduction + tutor + links only (no field guide), the paper's own numbers, every source fetched and read first. Follows `01-enrichment-draft-wording.md`.

## Sources read on 2026-11-29 (what was and was not read)
| Source | What was read | Used for |
|---|---|---|
| Abbott et al., PRL 116, 061102 (2016), arXiv:1602.03837 | Abstract, and the body through a locally decoded PDF (the fetch tool could not read the PDF; the formula's symbols are partly lost, so no formula is shown with numbers) | masses, 0.2 s, 8 cycles, 35 to 150 Hz, chirp mass, 350 km |
| LIGO Lab, "Sources and Types of Gravitational Waves" | read | chirp, inspiral, "last few orbits", a fraction of a second to tens of seconds |
| LIGO Lab video "The Sound of Two Black Holes Colliding" (11 Feb 2016) | read | the chirp as sound; the audio is credited "Caltech/MIT/LIGO Lab" (no licence stated on the page, so it is **linked, not embedded**) |
| LIGO Lab press release, 11 Feb 2016 | read | 29 and 36 Suns, 3 Suns converted, final fraction of a second |
| LSC "Gravitational-Wave Science" and LSC science summary of GW150914 | read (both are redirects from the old ligo.org addresses) | chirp as sound; the summary's own figure caption (see finding 1) |
| GWOSC learning path | read; says "Data released under a CC BY 4.0 License" | a link to hear and fit real data |
| NASA Space Place, "What Is an Orbit?" (updated 29 Sep 2023) | read, this session | the plain page for "orbit" that was missing |
| **Not read:** LIGO Lab "gw-sounds" and "ligo-gw-chirp" (HTTP 500 twice), ESA gravitational-waves page (404), NASA science gravitational-waves page (404), the PRL page (403) | | not linked |

## Findings (please read first)
1. **The page's real-chirp numbers mix two things in the paper.** The abstract says the signal "sweeps upwards in frequency from 35 to 250 Hz". The body says "Over 0.2 s, the signal increases in frequency and amplitude in about 8 cycles from 35 to 150 Hz, where the amplitude reaches a maximum", and LSC's summary caption says the same ("35 Hz to about 150 Hz over two tenths of a second"). So 35 to 150 Hz is the 0.2 s of the inspiral; 250 Hz is reached in the whole signal, as the merger and ringdown follow. The existing page (Part 3's "A real chirp", Table 3's check-up, tutor point 5) says "from 35 to 250 hertz, about 7 times higher, in about two-tenths of a second". That is the abstract's frequency joined to the body's duration. **I have not changed it** (it is approved wording and its 7.1 comes from `REAL_CHIRP` in the module). **Decision A for you.**
2. **How long the inspiral lasts depends on the page.** LIGO Lab: "occurs over millions of years"; the press release: "over billions of years"; the same LIGO page also says the objects had likely orbited "for billions of years". The draft says only "a very long time, then a fraction of a second in LIGO's range", which every page supports.
3. **Not used, because not read:** the paper's formula with numbers (symbols lost in decoding); how the page's toy mass scale maps to real Suns (it does not; the page says so).
4. **"Spiral":** still no plain official page, so rule 3(c) applies: the introduction defines it in its own words (it already does). Gap stays open.
5. **Mass values differ by frame.** The paper's total of about 70 Suns is "in the detector frame"; the abstract's 36 + 29 = 65 is the source frame. Both are right for their frame; the draft says "about 65 Suns" (source frame) and uses 70 only with its label.

## 1. Introduction (added after "What a chirp is")
Nothing here says whether pitch or loudness rise, or which mass is quicker (§12).

> **What this page builds on.** Two earlier pages matter here. In **"Ripples in Spacetime: Gravitational Waves"** you saw how a passing wave stretches and squeezes the distance between the ends of two arms. In **"Why Do Planets Orbit Instead of Falling In?"** you saw what an orbit is. An **orbit** is a regular, repeating path that one object in space takes around another (NASA Space Place). Here the two objects are very heavy and they circle *each other*.
>
> **A real signal is only the very end of a long story.** Two black holes can circle each other for a very long time. LIGO can catch only the last stretch, which lasts "from a fraction of a second to tens of seconds" (LIGO Lab). The first black-hole signal it caught lasted two-tenths of a second. That is why this page lets you watch a short run that ends at a "final moment".

**New drawing: "Two objects on a shrinking spiral",** dark background, labelled, "not to scale, drawn for the idea". A spiral path drawn in grey, three loops, each smaller than the last; two dots, **Object 1** and **Object 2**, on opposite sides of the middle; a label "centre they circle"; an arrow to the right edge labelled "to the detector, very far away (about 1.3 billion light-years for the first signal LIGO caught)". Nothing white; no wave, no arms, no numbers of pitch or size.
> **How to read this drawing.** It is a sketch made for this page, not a photograph and not a measurement.
> - **The two dots** are the two heavy objects. **The grey line** is the path they follow: round and round, with each loop a little smaller than the one before. That is a spiral.
> - **The arrow** points to where a detector on Earth would be. The real distance is so large that the drawing cannot show it.
>
> **Look at:** the loops getting smaller. **What it means:** the two objects get closer as they circle. **Why it matters:** this is the story the run below tells in the arms, and it ends when the loops would reach zero: your "final moment".
> **Look at:** the long arrow. **What it means:** the detector is very far from the pair. **Why it matters:** the wave is spread out by the time it arrives, which is why the real change in an arm is so tiny.
> **Where the real picture comes from.** *Imagined for explanation:* a drawing made for this page. It is not a measurement and carries no guess mark.

*(Check: "why it matters" item 2 says the wave is spread out. That is a mechanism the introduction would be stating without a source I read. **I suggest dropping that second look-for**, or replacing "why it matters" with "so the detector's arms, not this page's drawing, are where you can see the wave". Decision B.)*

**New link line in the introduction's list:** NASA Space Place, "What Is an Orbit?": "what an orbit is and why a satellite keeps falling toward Earth without hitting it" (page says: "the object is always falling toward the planet, but because it's moving sideways fast enough, it never hits the planet").

**New words** (added to the "Some new words" line and the box): **orbital period** is not needed. Add only **"spiral"** (already there), nothing new. *So no new term this time.*

## 2. Tutor: three new points after point 5
Shown only after the learner reaches the explanation, so they may say what the run showed.

> **6. How scientists read a chirp.** In their report on the first detection the LIGO and Virgo scientists measured two things about the rising signal: the pitch at a moment, and how fast the pitch was rising at that moment. Together these give a number called the **chirp mass**, which is set by the two masses. For GW150914 they found about **30 Suns** (in the detector's frame), which means the two black holes together weigh about 70 Suns in that frame. The same idea is in this page: you saw that the heavy pair (mass {3.0}) reached its final moment in {0.300} against {3.000} for the light pair (mass {0.3}), so its pitch rose {10} times faster. *(Both numbers from the module.)* In the real system a faster rise, at the same pitch, also means a heavier pair. This page's mass-to-chirp rule is a made-up stand-in, so the *direction* matches the real one but the numbers do not.
> **7. What the real inspiral looked like.** The paper says that over **0.2 seconds** the signal rose in pitch and strength through about **8 cycles**, from **35 to 150 hertz**, where its strength was largest. After that the two black holes merged and the single black hole they made rang down. (The paper's abstract gives 250 hertz for the whole signal.) At 75 orbits each second (half the wave's 150) the paper says two equal point masses would be only about **350 kilometres apart**. *(A 350 km gap is about the distance from London to Paris; that comparison is this page's own, not the paper's.)* So a pair about 65 Suns in total was circling in a space the size of a country.
> **8. Hear it.** LIGO turns the signal into sound, and calls the result a "chirp" because it can sound like a bird's chirp (LIGO Lab). In the Lab's video the first two runs use the real frequencies and the next two raise them so they are easier to hear. The page links to it, so you can compare it with the rise you watched.

*(Daily-life check for point 6: "a faster rise at the same pitch means a heavier pair" has no daily comparison I can source. I suggest leaving it plain.)*

## 3. Links after the tutor (new, each read this session)
| Link | One-line description |
|---|---|
| NASA Space Place, "What Is an Orbit?" | what an orbit is and why a satellite does not fall in (also in the introduction) |
| LIGO Lab video, "The Sound of Two Black Holes Colliding" | the first detection turned into sound, with the frequencies raised in the last two runs so they are easier to hear |
| LIGO Lab news release, 11 Feb 2016 | the announcement: 29 and 36 Suns, about 3 Suns turned into waves |
| LSC science summary of GW150914 | a plain summary of the paper, with the signal's frequency against time |
| LSC, "Gravitational-Wave Science" | what the waves are and how the chirp is heard when they are turned into sound |
| GWOSC learning path | a path of short steps and tutorials for working with the real data (data released under CC BY 4.0) |

The existing paper link's text is kept: it quotes the abstract's "35 to 250 hertz" (true of the abstract). A sentence is added: "The body gives the inspiral as 35 to 150 hertz in about 8 cycles over 0.2 seconds."

## 4. Physics module: two small tested functions (`gravitationalWaveChirpExperiment.ts`)
- `realInspiralFacts()` returns the paper's numbers: `{ cycles: 8, seconds: 0.2, startHz: 35, endHz: 150, orbitalHz: 75, separationKm: 350, chirpMassSuns: 30, totalMassSunsDetectorFrame: 70 }`, with `orbitalHz = endHz / 2` computed, not typed. **Tests:** orbitalHz is half the end frequency; the end frequency is above the start; the chirp mass is below the total; the values equal the paper's.
- `heavyOverLightRiseSpeed()` returns `chirpRunSummary(light).cutoffTime / chirpRunSummary(heavy).cutoffTime` (3.000 / 0.300 = 10). **Tests:** equals 10 within rounding; equals `REFERENCE_PAIRS` cutoff ratio; both pairs' rises are equal (3.16), so the speed-up is in time only.
- Existing functions and `REAL_CHIRP` unchanged.

## 5. What this does not change
Predictions, the arms and graph, guess marks, Parts 1 to 4's existing text, the five existing points, the check-up (until you decide A), or any number. No field guide, no embedded LIGO images (LIGO's audio and signal pictures are credited to LIGO with no licence shown on the pages I read).

## Decisions for you
- **A. The 35 to 250 Hz wording (finding 1).** (a) Leave it, keep the check-up, add the paper link's sentence and point 7's correction (*recommended for now*); (b) correct Part 3, Table 3 and point 5 to "35 to 150 Hz in 0.2 s" (the check-up's real rise becomes 4.3, not 7.1, and `REAL_CHIRP` and its tests change); (c) correct them to "35 to 250 Hz" with no duration. (b) changes an approved number and needs your say.
- **B. The drawing's second look-for item** (drop it, or replace it as suggested).
- **C. London to Paris comparison** in point 7, or leave it out.
- **D. All wording above**, line by line (§28.1).

**Not checked:** the draft is not built, so no browser view and no tests were run. The agent-written page summaries are model output; I re-read the paper's body myself, and the NASA orbit page myself. The other pages' quotes come from the helpers and should be rechecked against the live pages before being shown (as in Experiment 1).
