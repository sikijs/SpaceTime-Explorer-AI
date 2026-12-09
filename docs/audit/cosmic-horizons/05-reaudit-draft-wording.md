# Draft wording: Cosmic Horizons 5 re-audit, items 3 and 4 (the hook and the Gravity 7 standard)
Date: 2026-12-09 | Status: **Approved by the owner on 2026-12-09 ("all defaults" at each step) and built in three steps (`ee1ca57`, `fae0011`). The differences between this draft and the build are listed in the specification's Implementation Notes ("Re-audit, items 1 to 4"). Section E1's worry about 14.32 turned out to need no change: the page's record table already used 14.18.** | Report: `05-reaudit-gap-report.md`
Items 1 and 2 (Start over always visible, the lock note) are already built, not committed, and are not part of this draft.

## Rules this draft follows
- §12: the predictions are "what share of today's age had passed" and "how many bright galaxies compared with the models". So **before the run** nothing gives the age (280 million years, about 2 percent), the share, or the count (182 times, "100 times"). The hook uses only what the introduction already says before the run: the redshift 14.44 and "a few hundred million years" are already in the approved text.
- Every image has to be **viewed** and its licence page read before it is built. The two images below were fetched by a subagent (credit and licence wording from esawebb.org), **but I have not looked at the pictures themselves.** That is a step before building.
- Every link was fetched on 2026-12-09 (summaries only; see "Not read").

---

## A. The new opening of the introduction (goes first, above "The question")

> **A telescope that looks back in time.** Light takes time to travel. The light the James Webb Space Telescope caught from one small, faint smudge left it more than 13 billion years ago, when the universe was still very young. It had been crossing space ever since, and while it travelled the universe itself stretched, pulling the light's waves out longer and longer, until what left as ultraviolet arrived as infrared. In 2025 astronomers measured that stretching exactly and gave the smudge a name: MoM-z14. So how early can a galaxy exist, and how do you know the smudge really is that far away?

Facts used: redshift 14.44 and the stretching idea are already in the approved introduction; "more than 13 billion years" is the light travel time in Table 1 (13.51 billion years, from the module), so the hook says only "more than 13 billion". It does not give the age at the time, the share, the brightness or the count (§12). Its words "a name: MoM-z14" repeat the approved record paragraph.

## B. Two pictures in the introduction

### B1. Beside "The record": MoM-z14 (ESA/Webb weic2603a)
**Credit line (as on the ESA/Webb page, shown unshortened):** NASA, ESA, CSA, STScI, R. Naidu (MIT), Image Processing: J. DePasquale (STScI). **Licence:** ESA/Webb images are "released under the Creative Commons Attribution 4.0 International license" (esawebb.org/copyright, as read 2026-12-09). Source page: esawebb.org/images/weic2603a/. Direct file: cdn.esawebb.org/archives/images/screen/weic2603a.jpg.

**How to read this picture.** A wide Webb infrared picture of one patch of sky, with a magnified box.
- **The wide field** is many galaxies at once; most are nearer than MoM-z14.
- **The magnified box** is MoM-z14 close up: a small blurry yellow blob with a little red at the top (ESA's description). It is a few hundred million years' worth of change away from the Big Bang, so it looks tiny and faint.
- **Colours are not what an eye would see.** Webb sees infrared; the colours are assigned by the image team.
- **Look at** the magnified blob. **What it means:** the farthest galaxy confirmed with a spectrum is a smear of only a few pixels. **Why it matters:** everything the page says about it (its redshift, its age) comes from its light's spectrum, not from details in a picture.
- **Where the real picture comes from.** *Measured:* the light, by Webb's NIRCam. *Calculated here:* nothing. *Imagined for the question:* nothing.

### B2. After the Lyman-break paragraph: JADES-GS-z14-0 (ESA/Webb jades4), **only if the owner wants it**
Credit: NASA, ESA, CSA, STScI, B. Robertson (UC Santa Cruz), B. Johnson (CfA), S. Tacchella (Cambridge), P. Cargile (CfA). Same CC BY 4.0 notice. ESA's page says "work in progress pending peer review" and gives z = 14.32; **the redshift of this galaxy may have been revised (see the open question below), so I propose to hold this picture back until that is settled.**

## C. Dates and links
- "as of October 2026" becomes "as of December 2026" in the status line, the record paragraph and the links line.
- **New link before the run:** NASA, "Webb Spectra Reach New Milestone in Redshift Frontier" (science.nasa.gov/asset/webb/webb-spectra-reach-new-milestone-in-redshift-frontier/, 9 Dec 2022, updated 18 Aug 2026): how Webb's camera finds faint candidates by the Lyman break and its spectrograph then gives the exact redshift. Our reading: it states no age and no count; it gives the 2022 JADES record. **Check before building:** that it names no number the learner is asked to predict.
- The Lyman-break technique itself still has **no plain official page** (§29 rule 3(c)); the status entry records the search of 2026-12-09.
- Optional: NASA's "Early Universe" hub (updated 16 Nov 2026) already sits after the run.

## D. The field guide after the tutor (outline, wording to follow once the outline is approved)
Six sections, as in Experiments 1 to 4, each with links beside it, built from the module:
1. **Myth quiz** (three true-or-false cards: "the galaxy we see is as it is today"; "bigger redshift means farther in space only"; "the models predicted these galaxies").
2. **The stretch, hands on:** a slider from redshift 1 to 30 showing where Lyman-alpha lands (the module's function; the existing Part 2 slider does something close, so this one would instead show the *camera's* range reaching the limit).
3. **The record ladder:** GN-z11 (10.603), JADES-GS-z13-0, JADES-GS-z14-0, MoM-z14 in a timeline of confirmations (2022 to 2026).
4. **How sure are we?** The photometric-versus-spectroscopic point and the damped Lyman-alpha caveat (Heintz et al. 2026), and the unconfirmed candidates beyond z = 15 (Fontana et al. 2026 review).
5. **What the teams say** (Naidu et al.; the Zhang et al. "Cosmic Daybreak" claim, labelled as a speculative proposal).
6. **Where to go next** (links).

## E. Open questions for the owner
1. **JADES-GS-z14-0's value** (14.32 on the page, possibly revised to about 14.18 in arXiv 2512.19695). **Read 2026-12-09 (Helton et al., arXiv:2512.19695, v2 of 23 Nov 2026, through a summarising tool; table values not yet checked verbatim):** the abstract gives z = 14.18; the text gives about 14.20 from rest-frame optical emission lines, 14.178 from [CIII] and 14.1796 from ALMA [OIII], and says damped Lyman-alpha absorption explains why the Lyman-alpha break gave the higher 14.32. So the earlier value was in effect revised. ESA's and NASA's release pages still say 14.32. **Nothing is changed until you decide.** Options: (a) keep 14.32 as the 2024 release value and add a note that a 2026 paper gives about 14.18 (recommended; the physics module's numbers do not change, only the wording, and the record-holder table's note); (b) change the value in the module and tests.
2. **JADES-GS-z13-0's 13.20** is still unconfirmed at the paper: the HTML is gone (404) and the PDF could not be read. Secondary sources give 13.20 with two different uncertainties, so I would not cite either. A step with a PDF reader is needed.
3. **ESA's "100 times"** against the paper's 182: the page already shows both; no change proposed.
4. Approve the hook (A), the picture (B1) and its caption, and the outline (D)? Say "all defaults" to approve as drafted, B2 held back.

## Not read
The two pictures by eye, ESA's licence page beyond the sentence quoted, the NASA Lyman-break page beyond the summary, the EPOCHS-DR2 and arXiv:2610.18960 papers.
