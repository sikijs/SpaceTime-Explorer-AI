# Draft wording: Cosmic Horizons 6 re-audit, items 3 and 4 (the hook and the Gravity 7 standard)
Date: 2026-12-09 | Status: **Approved by the owner on 2026-12-09 ("all defaults" at each step) and built in three steps (`a2ca147`, `d892efb`). The differences between this draft and the build are listed in the specification's Implementation Notes ("Re-audit, items 1 to 4").** | Report: `06-reaudit-gap-report.md`
Items 1 and 2 (Start over always visible, the lock note) are already built, tested and checked in Chrome, not committed, and are not part of this draft.

## What the source re-check (2026-12-09, read through a summarising tool) found
- **Nothing newer changes the page's facts.** The ten links except Imperial's (HTTP 403, unread) were fetched and none is stale. LZ's own site says (1 September 2026) one event at 248 ± 23 keV, 2.6 sigma global, 2.84 tonne-years; arXiv:2609.02823 confirms 2.84 tonne-years, 3.4 sigma local and 2.6 sigma global. The SLAC release confirms 417 live days, 3 to 9 GeV/c², 4.5 sigma for boron-8 neutrinos, 2.64 and 2.73 sigma for PandaX-4T and XENONnT, and over 1,000 live days planned by 2028. No claim of a dark-matter detection and no official follow-up or explanation of the event was found; many theory papers exist. **The status label stands.**
- **Newly found, not yet on the page:** LZ's own paper for the December 2025 results (arXiv:2512.08065, 5.7 tonne-year exposure); the 1 September 2026 announcement at the TeVPA conference (BNL news page).
- **Three different "live days" figures must not be mixed:** 417 (the December 2025 light-dark-matter and neutrino search), 280 (the 4.2 tonne-year limit the page uses) and 220 (BNL says the 248 keV analysis used 220 days, March 2023 to April 2024). The page uses 280 and 2.84 tonne-years; I propose a small table in the field guide so the learner is not confused by the three.
- **Name of the event:** the abstract of 2609.02823 does not use "LZ230616"; the two theory papers' titles do. The page already uses it; the guide would cite the theory papers for the name.
- **Images:** no LZ detector picture found has a stated licence (SLAC's release states none; EurekAlert's fields say "Usage Restrictions: None" and credit Matthew Kapust/Sanford Underground Research Facility; SURF's press-kit pages returned 404). See decision 2.

## A. The new opening of the introduction (goes first, above "The question")

> **Waiting for one atom to move.** Dark matter is thought to make up most of the matter in the universe, and if it is made of particles, they are passing through you as you read this. Nobody has ever caught one. So physicists built one of the world's most sensitive detectors, a tank of about ten tonnes of liquid xenon, and put it nearly a mile underground, to wait for a single particle to bump a single atom. In September 2026 they reported that in one search a single flash looked odd. What does a search that finds nothing teach us? And what should we make of one odd flash?

Facts: "most of the matter" and "passing through the Earth all the time" are already in the approved introduction (the status line and The question). "One of the world's most sensitive" follows SLAC's "world's best" for its limit; "about ten tonnes" is the module's `detectorTonnesOfXenon` (the cryostat; 7 tonnes are active, LZ UK page); "nearly a mile underground" is SLAC's wording. The single odd flash is already in the approved status label. It does not give the counts, the limit or the significance (§12). I left out where the mine is, because no page read gives it.

## B. Pictures (held back until the owner decides)
**Default proposed:** reuse the Hubble picture of NGC 4414 from Cosmology 4 (`public/images/cosmology-darkmatter/ngc4414-hubble-potw2444a.jpg`, with its already approved caption and credit) in "Where we left off", where the paragraph recaps galaxies that spin too fast. **No detector photograph is proposed**, because none has a stated licence. Our own labelled drawing of the detector stays as the introduction's picture.

## C. Dates and links
- "as of October 2026" becomes "as of December 2026" in the status line and the links line.
- **New link before the run:** the LZ UK "How it works" page (lz.ac.uk/?p=3660): how a liquid-xenon detector sees a flash of light and a cloud of electrons, and how it tells a nuclear recoil from an electron recoil. Collaboration-owned, read 2026-12-09. **Check before building:** that it gives no counts or limits.
- **Kept before the run, with a note:** Imperial's news article could not be read again (HTTP 403 today); it was read in October. The links line would say so.
- **New links after the results (they state what the predictions ask, §12):** LZ's December 2025 paper (arXiv:2512.08065) and the 1 September 2026 announcement (BNL news, which gives the 0.5 percent chance and the 220 days).
- **Still no NASA or ESA page** on underground detectors, liquid xenon or the neutrino fog (searched 2026-12-09); the SLAC release states the fog in plain words. §29 rule 3(c) stays recorded.

## D. The field guide after the tutor (outline; wording follows once the outline is approved)
Six sections, built from the module:
1. **Myth quiz**, three cards: "No detection means dark matter does not exist" (no: a limit rules out some strengths and masses); "A limit is a measurement of the particle" (no: it is a ceiling); "The 248 keV event is dark matter" (not settled; local 3.4 and global 2.6 sigma, below the 5 sigma bar; a theory paper finds no neutrino-scattering explanation viable; others propose different ones).
2. **Which "live days" is which:** a small table of 417, 280 and 220 days with the analysis each belongs to and its exposure.
3. **A timeline**, October 2024 (LZ's 4.2 tonne-year limit), February 2025 (XENONnT), December 2025 (LZ light dark matter and boron-8), 1 and 2 September 2026 (the event and its paper), 8 and 9 September 2026 (two theory papers), and "by 2028" (over 1,000 live days planned). Each with its source, from the module.
4. **How sure are we?** The difference between local and global significance with the page's own numbers (3.4 and 2.6), and why the global number is lower (the search looked in many places).
5. **What the teams say**, in our words, with the sources named and read through a summarising tool; no word-for-word quotes.
6. **What this guide does not tell you.**

## E. Decisions for the owner
1. Approve the hook (A), the links (C) and the field-guide outline (D)? Say "all defaults" to approve as drafted.
2. **Pictures:** the default above (the NGC 4414 picture reused, no detector photograph). Alternatives: ask SURF or SLAC for permission for the detector photographs, or use none.
3. The physics step: a timeline and a live-days table in `darkMatterSearches.ts`, with tests, before the interface.

## Not read
The Imperial article (403 today), the BNL page's wording beyond the summary, the LZ UK page's full text for counts and limits, the NGC 4414 caption in place.
