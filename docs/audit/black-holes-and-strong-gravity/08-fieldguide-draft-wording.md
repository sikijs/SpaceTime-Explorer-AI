# Draft wording: Black Holes Experiment 8, opening hook and field guide ("the Spinning Black Holes field guide")
Date: 2026-12-18 | Status: **BUILT on 2026-12-18 on the owner's standing "approve all defaults" (Step 10 instructions of 2026-12-15). APPROVED by the owner on 2026-12-18 ("wordings approved. update specs and commit").** Step 10 of the clean-up plan, the eighth of the Black Holes group.

## 1. The opening hook (introduction)
**Placement:** a callout at the top of the introduction, amber bar, before any definition. **Heading:** "A black hole's edge, 300 times wider than the Earth, turns once every two minutes."
**Text:** NASA's Chandra X-ray Observatory studied a black hole in another galaxy that had ripped a star apart. Chandra's team says its event horizon (its point of no return) is "about 300 times the diameter of the Earth, yet rotates once every two minutes", and that it is "spinning at least half as fast as the speed of light". Then: a black hole can spin and the earlier experiments left that out; does spin change anything about where a probe can safely circle? Guess first.
**Spoiler rule (§12):** nothing about which way the last safe orbit moves, the horizon's size as the spin grows, or which probe gives up more energy; a render test checks "closer in", "farther", "shrink", "smaller", "more energy", "last safe" and "frame dragging" are absent.
**Correction made on the way:** a first draft said astronomers "read the pattern of flickering X-rays"; no page read says so, so it was removed from the hook and from the picture's caption.
**Source:** NASA/Chandra's press release of 9 January 2019 (ASASSN-14li), raw HTML through a helper.

## 2. What the field guide adds and what it leaves alone
- **Adds** "The Spinning Black Holes field guide" at the end of the tutor's explanation (after point 10), seven sections. **Leaves alone:** Parts 1 to 3, the Words box, the real-black-holes block, the link lists, tutor points 1 to 10 and every earlier number.
- **Our own picture** "What do the measured spins mean in this page's numbers?": the page's energy-share curves against spin (green with the spin, red against), a dashed amber line for hydrogen fusion (0.7%), and teal marks for the spins the real-black-holes block already quotes (Cygnus X-1 above 0.9985; GW231123 0.90 +0.10 −0.19 and 0.80 +0.20 −0.52; NGC 1365 from the disk's inner edge), a spin slider and a table of four published spins read through the page's formulas. Cygnus X-1 comes out at a last safe orbit of about 0.6 reference radii and about 33% or more. Full caption, worked moment, three-part look-fors, "Where the real picture comes from".
- **Two pictures:** `public/images/black-holes/spinning-black-hole-disk-illustration-chandra-weiss.jpg` (Chandra's illustration of a hot spot in the disk of ASASSN-14li; credit "Illustration: NASA/CXC/M.Weiss"; Chandra's image-use page: no claim to copyright, use per NASA guidelines with acknowledgement; 1,200 pixels wide, original 5,100 by 3,300) and `public/images/black-holes/supermassive-black-hole-artist-concept-nasa-jpl-hurt.jpg` (NuSTAR's artist's concept; credit "NASA/JPL-Caltech/R. Hurt (IPAC)"; NuSTAR's image-use policy: any purpose without prior permission with a credit line; 1,280 pixels wide). Both viewed before the captions were written. **Restart the dev server and hard-reload if they do not show.**
- **New physics-module numbers (8 new tests, 56 in the file):** `spinForLastSafeOrbit`, `MEASURED_SPINS`, `NGC1365_INNER_EDGE_IN_REFERENCE_RADII`, `measuredSpinRows`, `HELIUM_MASS_SHARE_OF_FOUR_PROTONS`, `HYDROGEN_FUSION_SHARE`, `timesHydrogenFusion`, `CHANDRA_TIMES_NO_SPIN`, `CHANDRA_TIMES_MAX_SPIN`. No existing function changed; no new physics: the page's own last safe orbit and energy share applied to published spins.

## 3. Where each claim comes from (read 2026-12-18 unless noted)
| # | Source | Read how | What it gives |
|---|---|---|---|
| C1 | NASA/Chandra press release, 9 Jan 2019 | raw HTML, helper | the hook's quotes; "six times" and "42 times"; "the most efficient known way to produce energy, with the exception of matter and antimatter annihilation" |
| C2 | Chandra photo page and image-use page | raw HTML, helper | the illustration, its credit, the reuse rule |
| U1 | NuSTAR release (27 Feb 2013), image page, image-use policy | raw HTML, helper | "spinning almost as fast as Einstein's theory of gravity will allow"; the concept's credit and caption; reuse rule |
| E1 | ESA "Speedy black hole holds galaxy's history" (27 Feb 2013) | raw HTML, helper | the same sentence |
| E2 | ESA "Stellar Radiation & Stellar Types"; NASA StarChild "What makes stars shine" | raw HTML, helper | helium is about 99.3% of four protons' mass; the 0.7% is our subtraction |
| L1 | LIGO GW231123 summary | a helper that summarises, quotes as relayed | masses 103 and 137 Suns; "almost as fast as black holes can theoretically spin"; no spin numbers |
| Earlier | the real-black-holes block's sources, Reynolds' 2020 review, the tutor's point 9 | read 2026-12-01 | the measured spins and cautions |

**Gaps (§29 rule 3(c)):** no official page says "0.7%" in so many words; no official page gives an NGC 1365 spin number; no official page found for "up to 40 percent"; LIGO's page could not be read as raw HTML and gave no spin numbers; the NuSTAR paper and the GW231123 paper were not re-read in full.

## 4. The guide (as built)
Seven sections: (1) myth, fact or mystery (six rows); (2) the chart, slider and table; (3) the two pictures with full captions; (4) a seven-row timeline (1963 to 28 Jan 2026); (5) how sure; (6) where the sources differ (Chandra's "six times" and "42 times" against this page's 5.7% and 42%; the Sun's 0.7%; NGC 1365's number; LIGO's two masses; which way the gas circles; not covered); (7) three new links (ESA's NGC 1365 page, NASA StarChild, ESA's stellar-radiation page) and a source note.

## 5. An honest finding the guide states
This page's shares (5.7% with no spin, about 42% near spin 1; Reynolds' review) divided by the Sun's 0.7% are about 8 and about 60 times, not Chandra's "six times" and "42 times". The numbers 6 and 42 are close to 5.7 and 42, so Chandra may be quoting percentages as multiples, but its page does not say. The guide reports both and does not settle it.

## 6. Corrections made on the way
- A worked moment said 1,800 turns an hour for a once-every-two-minutes edge; it is 30 (corrected, from the module's arithmetic 3,600 ÷ 120).
- The chart's labels collided (GW231123 labels clipped at the right, the red label over the fusion text, the trial marker over the real ones); labels moved and the slider now starts at 0.5, after viewing in Chrome.

## 7. Open
- Not checked: sections 1 and 4 to 7 by eye, the slider by hand, narrow widths, dark mode, other browsers, whether the three new links open; no deliberate-break pass on the new render tests.
- NGC 1365's spin (about 0.90) is this page's reading of "within 2.5 gravitational radii", not a published value.
