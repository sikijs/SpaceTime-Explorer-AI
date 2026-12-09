# Draft wording: Cosmic Horizons 7 re-audit, items 3 and 4 (the hook and the Gravity 7 standard)
Date: 2026-12-09 | Status: **Approved by the owner on 2026-12-09 ("all defaults" at each step) and built (physics `68bc85d`, interface `9ffac3d`). Differences from this draft are in the specification's Implementation Notes ("Re-audit, items 1 to 4").** Items 1 and 2 (Start over always visible, the lock note) were built in the same interface commit and are not part of this draft. | Report: `07-reaudit-gap-report.md`

## What the source re-check (2026-12-09, read through a summarising tool, not raw pages) found
- **Still Contested.** Chae et al. (2601.21728) revised 5 Nov 2026 (γ = 1.60; 1.26 if two systems are left out). Chae and Yoon (2607.14450, 16 Jul 2026) say the anomaly survives quality cuts and triple modelling. Saad and Ting (2603.11015) revised 9 Sep 2026, published in the Open Journal of Astrophysics, γ = 1.00. Banik et al. (2311.03436) revised 28 Sep 2026. Shepherd, Sutherland and Pittordis (2612.01848, 1 Dec 2026): undetected triples can mimic a modified-gravity signal. No verdict from Gaia's new data was found. **The status label stands.**
- **Gaia Data Release 4 came out on 2 December 2026** (ESA's DR4 page; ~2 billion stars, 66 months of data, includes tables for non-single stars). The page's "what would settle it" lines need an "as of December 2026" update.
- **The ESA Gaia link (esa.int/Science_Exploration/Space_Science/Gaia) is a 404.** Replacements that loaded: cosmos.esa.int/web/gaia/dr4 and cosmos.esa.int/web/gaia/dr3-non-single-stars.
- **MOND and the wide-binary test: no plain NASA, ESA or observatory page found** (§29 rule 3(c)). Two university pages were read: St Andrews' student magazine (Newton side) and Sejong University's press release (Chae's side).
- **To recheck at build, because the revisions may have changed numbers:** the page's γ = 1.60 (+0.24, −0.14) and the 36-binary figures against the November 2026 version, and Banik's 19 sigma against the September 2026 version.

## A. The new opening of the introduction (goes first, above "The question")

> **Two suns, two months of light apart.** Picture two stars so far apart that a beam of light takes about two months to cross the gap between them. Yet they are still tied together by gravity, each slowly circling the other, and one lap takes roughly 800,000 years. ESA's Gaia spacecraft has found thousands of pairs like this. They are a rare test lab: gravity between them is so feeble that if the law of gravity needs changing anywhere, it might show up here. But careful teams, using the same kind of data, have reached opposite answers. In December 2026 Gaia released its biggest batch of data yet. So who is right, and how can two careful teams disagree?

Facts: the pair is the page's own example (1.5 Suns at 10,000 AU). Light time: 10,000 AU × 8.3 minutes ≈ 58 days. Lap time: √(s³ ÷ M) = √(10,000³ ÷ 1.5) ≈ 816,000 years (circular orbit, Kepler's third law in AU, years and Suns). "Thousands of pairs" follows the page's 8,611 and 26,615 binaries. "Opposite answers" is already the Contested label. It does not give the 1.4, the speed ratio or the 18 to 20 percent (Prediction 1), or the hidden-companion effect (Prediction 2) (§12). Both numbers will come from the module (see F).

## B. Picture (held for the owner's decision)
**Default proposed:** ESA's "The Milky Way in full colour from Gaia's Data Release 4" (credit "ESA/Gaia/DPAC", licence "CC BY-SA 3.0 IGO or ESA Standard Licence", read on ESA's page by the helper), placed after the hook's paragraph about Gaia. Caption, written for this page:

> **How to read this picture.** This is the whole sky as Gaia saw it, flattened into an oval like a world map. The bright band is the disc of our Galaxy seen from inside; the dark lanes are dust. Every speck is made of stars that Gaia measured, and most are far too small to pick out. Wide binaries are in here too: a pair 10,000 AU apart is far too close together on this scale to see as two dots. **Where the real picture comes from:** *measured* by ESA's Gaia (positions, motions and colours of about two billion stars); *calculated here:* nothing; *imagined:* nothing. The picture was assembled by Gaia's data team from the DR4 release of 2 December 2026.
> **Look at** the thickest part of the band. **What it means:** each speck there is dozens or hundreds of stars. **Why it matters:** the wide-binary test needs very exact motions for stars one by one, and Gaia is the only survey that has them for so many.

No wide-binary still found; the image file is not yet downloaded and its licence is to be re-read on the page at build. Alternative: no picture.

## C. Dates and links
- "as of October 2026" becomes "as of December 2026" in the status line, the links line and Picture 3.
- **"Where the question stands (December 2026)"**, rewritten paragraph:
  > Banik and colleagues analysed 8,611 wide binaries and report that Newton's law is preferred at 19 sigma. Chae and colleagues report a boost: about 5 sigma in a paper on 2,463 binaries, and a gravity boost factor of γ = 1.60 from 36 binaries whose velocities were measured in three dimensions (revised in November 2026). Saad and Ting analysed those same 36 binaries in a different way and found no boost. Cookson and colleagues reported in February 2026 that their cleanest sample shows none either. In July 2026 Chae and Yoon replied that the boost survives their quality checks, and on 1 December 2026 Shepherd, Sutherland and Pittordis showed how triple stars that nobody noticed could mimic a boost. On 2 December 2026 Gaia released its fourth data set; at the time of writing we have not found a wide-binary result from it. Because careful teams disagree, the label is **Contested**.
- **Before the run (plain pages):** NASA multiple star systems (kept; says nothing about *wide* binaries, so its line will say "what binary and multiple star systems are"); CERN dark matter (kept); **ESA Gaia DR4** (cosmos.esa.int/web/gaia/dr4): the release of 2 December 2026, what Gaia measured and how many stars; **ESA Gaia DR3 non-single stars** (cosmos.esa.int/web/gaia/dr3-non-single-stars): the catalogue of more than 800,000 double and multiple stars. The 404 link is dropped.
- **After the results (they state what the predictions ask, §12):** the nine existing papers; **new:** Chae and Yoon (arXiv:2607.14450), Shepherd and colleagues (arXiv:2612.01848), Saad and Ting's radial-velocity paper (arXiv:2512.19652, 57 bound systems, published 2026); plus the two university pages, each labelled for what it is: **St Andrews student magazine** ("a plain explanation of MOND and of the Newton side's result, written by a student with Dr Banik") and **Sejong University's press release** ("a plain explanation from the other side, Chae's group"). Each says which team's view it gives.
- **Left out on purpose:** Boufourou (arXiv:2608.24556), a single-author preprint that is not from a major group. It can be added if you prefer.
- **No plain official page on MOND or the wide-binary test:** recorded as a §29 rule 3(c) gap in the specification, with the date (2026-12-09) and what was tried (NASA, ESA, ESA/Hubble, CERN, NOIRLab, ESO). Two NASA pages that a search snippet tied to MOND were not fetched and are not linked.

## D. The field guide after the tutor (outline; wording follows once the outline is approved)
Six sections, numbers from the module:
1. **Myth quiz**, three cards: "If the stars move faster than Newton says, it must be MOND" (no: hidden stars and the Galaxy's pull can also change the speed, which is why the teams argue); "Dark matter and modified gravity are the same idea" (no: one adds unseen matter, the other changes the law); "A bigger sigma means the analysis is more correct" (no: sigma says how sure a result is *given the analysis's own assumptions*, and 19 sigma and 10 sigma point opposite ways).
2. **A small calculator** (the one interactive piece): choose a separation and see the light-crossing time, the lap time, the speed and the pull in a₀ for the page's 1.5-Sun pair. It shows why "wide" means "slow and weak".
3. **A timeline** (dates read from the arXiv pages): Banik et al. (6 Nov 2023), Chae's 36 binaries (29 Jan 2026), Cookson et al. (27 Feb 2026), Saad and Ting (11 Mar 2026), Chae and Yoon (16 Jul 2026), Shepherd et al. (1 Dec 2026), Gaia DR4 (2 Dec 2026). Each with its source.
4. **How sure are we?** What sigma means; why 19 sigma (Newton) and 10 sigma (boost) can both appear; the share of hidden triples that Shepherd et al. give (about 18 percent in one sample, about 10 percent in another, about 37 percent of triples going undetected, read from an abstract through a summarising tool, so to be rechecked before printing).
5. **What the teams say**, in our words, with sources named and no word-for-word quotes: the boost side, the Newton side, and what both sides agree on (the effect is only about a fifth in the speed; triples matter; better data are needed).
6. **What this guide does not tell you:** no DR4 wide-binary verdict was found; this page does not analyse data or choose a side.

## E. Decisions for the owner
1. Approve the hook (A), the dates and links (C) and the field-guide outline (D)? Say "all defaults" to approve as drafted.
2. **Picture:** the default above (ESA's DR4 Milky Way picture), or none.
3. **The university pages** as the plain-language sources for MOND, with the 3(c) gap recorded. Excluding Boufourou. (Defaults.)
4. The tutor's explanation and Picture 3 say "what would settle it" in October 2026 terms; I have not read the tutor in full. I propose to read it at build and bring any change in wording to you before building it.

## F. The physics step (before the interface, with tests)
New module functions in `wideBinaries.ts`: light-crossing time in days for a separation, and orbital period in years for a mass and separation; and a timeline list of the seven dated events with their sources. Existing functions stay unchanged.

## Not read
The tutor in full, Picture 3's caption, the arXiv abstracts beyond the summaries, the ESA DR4 image file and its page's licence line (read by the helper, not by me), the two university pages (read by the helper).
