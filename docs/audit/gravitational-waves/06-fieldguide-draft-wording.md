# Draft wording: Gravitational Waves Experiment 6, field guide ("the sky-localisation field guide")
Date: 2026-12-15 | Status: **BUILT on 2026-12-15 on the owner's "all defaults"; committed (code) `0425b9c`; specification and `PROGRESS.md` updated at the owner's "update specs and commit"; wording approved by the owner on 2026-12-15 (§28.1).** Step 10 of the clean-up plan; Gravity 1, 3, 4, 5, 6, 8, 9 and Gravitational Waves 2 to 5 are done (the owner approved the Gravitational Waves 5 wording on 2026-12-15). Pattern: the Gravitational Waves 2 to 5 guides and the Gravity 7 standard. The owner asked to complete the audit and content without waiting and to wait only before updating specifications and committing.

## 0. What this adds, and what it leaves alone
- **Adds** one field guide, "The sky-localisation field guide", shown after the tutor's explanation (after its points 0 to 9), so it gives nothing away before the guesses (§12).
- **Leaves alone:** the introduction, Parts 1 to 3, the Words and formulas box, the tutor's points 0 to 9 (GW170814's timings, the mirror ring, GW170817's patch, GW240615's 6 square degrees), the link lists, the toy map and every existing number.
- **Does not repeat** those points. It adds: **six real sky areas on one picture** (our own log-scale bars, with each area's share of the whole sky); **GW150914's real 6.9 ms gap** worked into a ring angle and a band width; **what a third detector bought** (like with like); **Virgo, KAGRA and LIGO-India**; a timeline; how sure; where the sources differ.
- **New physics-module numbers (tested):** `GW150914_TIMING`, `WHOLE_SKY_SQUARE_DEGREES`, `ringAngleDegrees`, `gw150914Ring`, `SKY_AREAS`, `SKY_AXIS`, `skyLogFraction`, `skySharePercent`, `shrinkFactor`, `GW170814_FULL_TWO_LIGO_SQUARE_DEGREES`.
- **No picture is copied.** The one diagram is our own. **No new physics:** the ring angle is the same cosine rule as the page's map (gap = separation ÷ c × cos(angle)); the whole sky is 4π × (180 ÷ π)² square degrees.

## 1. Where each claim comes from (read status, 2026-12-15)
| # | Source | What it gives the guide | Read | Notes |
|---|---|---|---|---|
| S1 | GW150914 paper, arXiv 1602.03837 (PRL 116, 061102) | Fig. 1 caption: "GW150914 arrived first at L1 and 6.9 (+0.5, −0.4) ms later at H1"; "within the 10-ms intersite propagation time"; "With only two detectors the source position is primarily determined by the relative arrival time and localized to an area of approximately 600 deg2 (90% credible region)"; 14 Sep 2015 09:50:45 UTC | **Full text, from the PDF** (macOS PDFKit, by an agent) | The paper does not say "ring" or "arc"; the 10 ms is called "intersite propagation time", not "light travel time". Table I has no sky area. |
| S2 | GW170814 paper, arXiv 1709.09660 (PRL 119, 141101; journal copy CC BY 4.0) | 14 Aug 2017 10:30:43 UTC; abstract "from 1160 deg2 using only the two LIGO detectors to 60 deg2 using all three"; Section IV "rapid localization ... 1160 deg2 and shrinks to 100 deg2 when including Virgo ... full parameter estimation ... 60 deg2"; delays "∼8 ms and ∼14 ms"; "joined the second observation run on August 1, 2017"; "any single detector provides only minimal position information"; "sky position can be inferred by triangulation employing the time differences, phase differences, and amplitude ratios" | **Full text, from the PDF** | Delays have no uncertainties in the text. First posted 27 Sep 2017 (abs page, a summary). arXiv's own licence line is non-exclusive. |
| S3 | LSC science summary "GW170814" | "8 ms ... 6 ms after that"; 1160 and 100 (rapid); 700 (full, two LIGO) and 60 (full, three); "more than one order of magnitude smaller"; "first confirmed gravitational-wave event to be observed by three detectors"; "circle in the sky"; Virgo joined 1 Aug 2017 | Summary (fetch tool), whole page | No image terms stated. |
| S4 | LIGO Lab, "LIGO's Dual Detectors" | 3002 km; "about 10 milliseconds"; "two can begin to narrow-down the region"; "The more GW detectors there are operating in unison ... the narrower the 'localized' patch of sky will be" | Summary | |
| S5 | LIGO Lab, "LIGO-India" (no date; image timestamp about Aug 2023) | "at least four comparable detectors need to be operating simultaneously around the globe"; site in Maharashtra | Summary | No official sentence on what a fourth detector removes. |
| S6 | LIGO Lab news, 17 Apr 2023, "India Approves Construction of Its Own LIGO" | "first observations expected by the end of the decade"; "increase the precision ... by an order of magnitude"; joins Virgo and KAGRA | Summary | **Status as of April 2023;** no newer page read. |
| S7 | LIGO Lab, "Our Sister Facilities" | Virgo "outside of Pisa, Italy"; KAGRA a 3 km interferometer in the Kamioka mine | Summary | No image terms. |
| S8 | LSC science summary, "Results from the O3 GEO-KAGRA observing run" | KAGRA "joined the international network of detectors ... as of October 2019" | Summary | No printed date. NASA GCN's page says 2020 (differ). |
| S9 | LIGO Lab news, 26 May 2026 (GWTC-5.0) | GW240615: 6 square degrees; "the most precise sky localization"; Virgo "rejoined ... in April 2024 at the beginning of O4b"; 15 Jun 2024 | Summary | Already on the page. |
| S10 | NASA GCN, "LIGO/Virgo/KAGRA" | KAGRA "joined the network in 2020" | Summary | Technical alert page; used only to mark the difference. |

**Gaps, per §29 rule 3(c) ("no plain official page found"; searched 2026-12-15):**
1. A plain official page saying what a fourth detector removes (the mirror-image ambiguity): none; the LIGO-India sentence is the nearest. (The 2026-11-29 note recorded a footnote on the GW170814 summary giving a single point for four or more detectors; the summary was not seen to say so on 15 December.)
2. Virgo's distances from the LIGO sites: not on any official page read.
3. LIGO-India's status after April 2023.
4. GW170814's delays with uncertainties.

## 2. The guide (as built)
Seven sections: (1) myth, fact or mystery (five rows: one detector, same moment, two detectors, Virgo made a small difference, three give a single point); (2) six real sky areas on one picture (GW150914 600; GW170814 rapid two-detector 1,160, rapid with Virgo 100, full 60; GW170817 28; GW240615 6), with a full caption, worked moment (1,160 ÷ 100 = 11.6; 600 ÷ 6 = 100) and three look-at items; (3) GW150914's 6.9 (+0.5, −0.4) ms of 10.01 ms: cos(angle) = 0.69, angle 46.4°, 49.5° to 42.4°, a band about 7.2° wide, marked calculated here and not the paper's patch; (4) Virgo, KAGRA, LIGO-India; (5) timeline; (6) how sure; (7) where the sources differ and what the guide does not tell you. Then "Going further" (five links: the GW170814 paper, the GW150914 paper, LIGO-India, India's approval, Our Sister Facilities) and a source note.

## 3. Corrections made on the way
- Three claims with no source were removed or softened: that Virgo "did more than any improvement in a month"; that a hundred-times smaller patch is "a hundred times easier"; that the paper's 600 square degrees "also uses" signal strength and phase (the paper says only "primarily determined by the relative arrival time").
- The ring angle is 46.4°, not 46.5° (the first draft's rounding); the band is 7.2°, not 7.
- The picture's last footnote ran past the frame; the frame was made taller after the browser view.
- The loose "700" in the page became a named module constant.

## 4. Decisions taken on the owner's "all defaults"
1. Our own log-scale bar picture, no copied image. 2. GW150914's real gap as the worked ring (the paper gives the gap; the ring wording is the LSC's). 3. The whole-sky share, which is geometry and so needs no source (GW4's Moon comparison was left out because it needed a number from an unread page). 4. Rapid and full analyses drawn separately, like with like. 5. Five links, none repeated. 6. LIGO-India given as a dated status. 7. Seven sections, after the tutor's explanation.
