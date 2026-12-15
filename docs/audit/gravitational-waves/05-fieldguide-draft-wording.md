# Draft wording: Gravitational Waves Experiment 5, field guide ("the redshift field guide")
Date: 2026-12-15 | Status: **BUILT on 2026-12-15 on the owner's "all defaults"; committed (code) `18a8a64`; specification and `PROGRESS.md` updated at the owner's "update specs and commit"; wording approved by the owner on 2026-12-15 (§28.1).** Step 10 of the clean-up plan; Gravity 1, 3, 4, 5, 6, 8, 9 and Gravitational Waves 2, 3 and 4 are done. Pattern: the Gravitational Waves 2 to 4 guides and the Gravity 7 standard. The owner's one instruction for this step was to complete the audit and the content without waiting, and to wait only before updating specifications and committing.

## 0. What this adds, and what it leaves alone
- **Adds** one field guide, "The redshift field guide", shown after the tutor's explanation (after its points 0 to 9), so it gives nothing away before the guesses (§12).
- **Leaves alone:** the introduction, Parts 1 to 3, the Words and formulas box, the tutor's points 0 to 9 (including GW150914's z of 0.09 and the source-frame masses 36 and 29), the page's link list, the toy model and every existing number.
- **Does not repeat** those points. It adds: a **second real event (GW190521)** whose stretch (1.82) is bigger than the toy's (1.73); **what z means** (NED's wavelength definition, so stretch = 1 + z, which closes the gap point 8 flagged); one **picture** (four stretch bars, our own); a **second worked mass** (85 and 66 Suns read as about 155 and 120); an **imagined-speed** section; a timeline; how sure; where sources differ.
- **New physics-module numbers (tested):** `GW190521_FACTS`, `gw190521Facts`, `speedForStretch` (the Doppler formula run backwards), `stretchBars`, `equivalentSpeeds`.
- **No picture is copied.** The one diagram is our own.

## 1. Where each claim comes from (read status, 2026-12-15)
| # | Source | What it gives the guide | Read | Notes |
|---|---|---|---|---|
| R1 | Abbott et al., PRL 116, 061102 (2016), arXiv:1602.03837 | z = 0.09 (+0.03, −0.04); 410 (+160, −180) Mpc; "Masses are given in the source frame; to convert to the detector frame multiply by (1 + z)"; "The source redshift assumes standard cosmology"; event 14 Sep 2015 09:50:45 UTC; received 21 Jan 2016, published 11 Feb 2016 | **Full text, from the PDF** (extracted locally by an agent) | **The paper does not say z is computed from the distance and gives no H0 or Ωm.** The guide says only "assumes standard cosmology". "Published 11 February 2016" is from the arXiv copy. |
| R2 | LIGO, Virgo, "GW190521: A Binary Black Hole Merger with a Total Mass of 150 Solar Masses", arXiv:2009.01075, PRL 125, 101102; page prints CC BY 4.0 | 21 May 2019 03:02:29 UTC; masses 85 (+21, −14) and 66 (+17, −18) Suns; remnant 142 (+28, −16); distance 5.3 (+2.4, −2.6) Gpc; z = 0.82 (+0.28, −0.34); submitted 2 Sep 2020 | Abstract page | The abstract does not say source-frame or detector-frame. The guide takes the masses as source-frame because the properties paper's body does (read only through a summary). |
| R3 | LIGO, Virgo, arXiv:2009.01190, ApJL 900, L13 | abstract: "redshift 0.8" | Abstract; the body only through a summary | The body's detector-frame masses (152, 120), total 150 and the other-waveform-model values of z came through a summary and **are not quoted**. |
| R4 | NASA/IPAC Extragalactic Database, J. Huchra, "Extragalactic Redshifts" (ned.ipac.caltech.edu/help/zdef.html; no date) | z defined in wavelength with observed and emitted subscripts (the equation is an image whose alt text reads z = (λo − λe)/λe = λo/λe − 1); "primarily due to the combination of Doppler motions and the general expansion of the Universe"; "dominated by the cosmological expansion" outside the nearby Universe; not generally possible to separate the two | Raw page, by curl | More technical than a plain page. |
| R5 | NASA Webb education, Space Math 45 PDF (science.nasa.gov/wp-content/uploads/2024/08/7page45.pdf; no date) | "L = 0.5 microns x (1+z) = 2.0 microns" at z = 3; "has nothing to do with the speed of the galaxy or star"; "Doppler-like" | Text extracted from the PDF | Some extracted spellings may be slightly off. |
| R6 | ESA, "What is 'red shift'?" (28 Apr 2003) | "not exactly due to the Doppler phenomenon, but are rather a result of the expansion of the Universe" | Summary only; not checked against raw HTML | Old page. |
| R7 | LIGO-Virgo-KAGRA flyer on the GWTC-3 Hubble-constant paper (ligo.org/wp-content/uploads/2023/09/flyer-2.pdf; no date) | "the BBH masses that we measure ... are redshifted by the cosmic expansion ... appear to be larger than they really are"; its glossary entry frames redshift as motion | Text extracted from the PDF | Quoted only for the first sentence; **not linked** (the page's own LIGO cosmology summary says the same). |

**Gaps, per §29 rule 3(c) ("no plain official page found"; searched 2026-12-15):**
1. A plain official page saying "z = 1 means the wave is twice as long": none. The guide works z = 0.82 itself from NED's definition and says so.
2. A plain official page saying gravitational waves themselves are stretched by the expansion: none read; the guide uses the masses, which LVK do say.
3. How the papers get z from a signal: not stated in the pages read (the Planck 2015 reference was not read).
4. NGC 4993's recession velocity (3017 km/s in the standard-siren paper's body) and the redshifts of other catalogue events: seen only through a summary or not read; **not used**.

## 2. The guide (as built)
Seven sections: (1) myth, fact or mystery (five rows); (2) four stretches on one picture, with a full caption (how to read, worked moment 1.09 and 1.82, three look-at / what-it-means / why-it-matters items, where the picture comes from); (3) what a stretch does to a measured mass (85 × 1.82 ≈ 155, 66 × 1.82 ≈ 120; no total, since the medians do not add to the paper's 150); (4) what speed would make that stretch, **imagined** (about 0.086c and 0.54c, marked "not how it happened"); (5) timeline; (6) how sure; (7) where the sources differ and what the guide does not tell you. Then "Going further" (four links: NED, NASA Space Math 45, ESA, the GW190521 paper) and a source note.

## 3. Corrections made on the way
- A sentence explaining the width of the ranges ("z is not measured directly from the wave's pitch") had no source and was removed.
- The paper's own detector-frame masses and a GW190521 total were left out (summary-only; medians do not add).
- The picture's right-hand label was cut off and the "1 = no stretch" tag overlapped the subtitle; both fixed after the browser view.

## 4. Decisions taken on the owner's "all defaults"
1. Our own bar picture, no copied image. 2. A second real event, GW190521, from its abstract only. 3. The imagined-speed section, labelled imagined and tied to the page's point that the larger part of a far source's stretch is expansion. 4. No total mass for GW190521. 5. Four links, none repeated. 6. No redshifts of catalogue events (not read). 7. Seven sections, after the tutor's explanation.
