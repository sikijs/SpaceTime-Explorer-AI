# Draft wording: Spacetime Geometry Experiment 6 (Making New Particles), opening hook and field guide ("the price of a new particle field guide")
Date: 2026-12-19 | Status: **BUILT on 2026-12-19 on the owner's standing "approve all defaults" (Step 10 instructions of 2026-12-15). APPROVED by the owner on 2026-12-19 ("approved. update specs and commit"), after reviewing the page and the 1955 photograph and its credit line, including accepting the public-domain basis with its stated caveat.** Commit `8b8f16c`. Step 10 of the clean-up plan, the sixth of Spacetime Geometry's ten experiments. The page has Section A (making a particle) and Section B (decay); the hook sits at the top of Section A's introduction and the guide after Section B's tutor explanation.

## 1. The opening hook
**Heading:** "In 1955, a machine built to reach 6.5 billion electron volts found 60 particles in seven hours."
**Text:** CERN Courier says the Bevatron "was designed to accelerate protons up to 6.5 GeV" and "Though never its officially stated purpose, the Bevatron was built to go after the antiproton"; one run of about 7 hours counted 60 antiprotons; "For every antiproton created, 40,000 other particles would be created". Then: why so big a machine for one particle, what does it take to make a new particle, does the arrangement of the collision matter? Guess first.
**Spoiler rule (§12):** no "2 billion", pair, threshold, locked, usable, head-on, stationary, twice, rest energy. A render test checks this.

## 2. What the field guide adds and what it leaves alone
- **Adds** a seven-section guide after Section B's explanation (after the Higgs source note). **Leaves alone:** both sections' introductions, predictions, pictures, tables, white marks, tutors, particle guide and earlier links.
- **Our own picture** "The price of a new particle": a logarithmic ruler of energy of motion, 0.1 to 10,000 GeV; for a neutral pion, an antiproton made with a proton (X = 2 proton masses), a Higgs boson and the learner's trial mass, a teal dot (head-on) and an orange dot (stationary target) joined by a grey line; gold dashed lines at the Bevatron's 6.5 GeV and one LHC beam proton's 6.8 TeV. Buttons (the three particles), a slider (0.1 to 1000 proton masses), a table, full caption with three-part look-fors and a "Where the real picture comes from" line.
- **Numbers (all from the module):** antiproton 1.88 GeV head-on, 5.63 GeV of motion (6.57 GeV total) on a stationary target, ratio 3; pion 279.65 MeV (the specification's figure); Higgs 8.59 TeV on a stationary target (the earlier tutor's 8.6 TeV), 125.13 GeV head-on. Ratio is always 2 + X/2.
- **One photograph embedded (added 2026-12-19 after the owner's "go ahead with the 1955 photo"):** in section 3, "The antiproton experiment's set-up at the Bevatron, 6 October 1955" (record title "Anti-proton set-up with work group", naming Segrè, Wiegand, Lofgren, Chamberlain and Ypsilantis; the caption does not say who is who). Photographer unknown; copy made for the Historic American Engineering Record, Library of Congress, HAER CAL,1-BERK,4-34; Wikimedia Commons tags it public domain as a National Park Service work. File `public/images/spacetime-geometry-6/bevatron-antiproton-setup-1955.jpg` (960 x 765, the Commons JPEG preview, no other change). Viewed by me before the caption was written. Caption has three look-fors and a "where the picture comes from" line. **Caveats stated on the page:** the public-domain status rests on the copying, not on the original print; Berkeley Lab's own reuse policy could not be read (404 and 403; search summaries disagreed). Rejected: the 1950 model photo (not the machine), the 1994 aerial (building only), the 2010 interior (ring removed, CC BY 2.0).
- **Physics module (9 new tests G1 to G9, 64 in the file):** `newMassInProtonMasses`, `priceInGeV`, `fixedTargetBeamTotalGeV`, `priceRatio`, `GUIDE_PARTICLES`, `guidePrice`, `guidePrices`, `GUIDE_X_SLIDER`, `guideNewMass`, the CERN Courier constants. No existing function changed. Render tests: `MakingNewParticlesFieldGuide.test.tsx` (11).

## 3. Where each claim comes from (read 2026-12-19 through helpers, not by me)
| # | Source | Status | What it gives |
|---|---|---|---|
| C1 | CERN Courier, "Fifty years of antiprotons", Lynn Yarris (Berkeley Lab), 2 Nov 2005 | **read** | Bevatron designed for 6.5 GeV; "twice the proton rest energy, or about 2 billion eV"; "about 6 billion eV" on a stationary target (and "6.5 GeV needed" in a caption); copper block target; 60 antiprotons in about 7 h; 40,000 other particles each; dates 1954, Aug, 21 Sep, 1 Nov 1955; Nobel 1959; antiproton annihilates within about 10^-7 s |
| C2 | CERN, "The Antiproton Decelerator" | **read** | proton beam from the PS fired "into a block of metal"; **no beam energy, metal or yield given** |
| C3 | CERN, "Antimatter" | read (already used for Experiment 5) | lorry, trap size, asymmetry |
| C5 | Wikimedia Commons file page for the 1955 photo | **read through a helper; picture viewed by me** | public domain tag (PD US NPS), HAER credit box, "This tag does not indicate the copyright status of the attached work" |
| C4 | Berkeley Lab, "The golden anniversary of the antiproton" | **403, not read** | not used |
| Earlier | PDG 2026 (pion, Higgs masses); CERN LHC page (6.8 TeV) | read earlier | already on this page |

**Gaps (§29 rule 3(c)):** no plain official page for why head-on beams give more than a fixed target (also open since 2 December); no readable page for the beam energy CERN's AD uses (26 GeV came from a search snippet, **not used**); the 1955 paper not read; "6.2 GeV" appeared only in a search snippet and is mentioned only as unread.

## 4. What the checking found (stated in the guide)
- The article's "about 2 billion eV" matches head-on 1.88 GeV (6 percent low). Its "about 6" and "6.5" sit near our 5.63 GeV of motion and 6.57 GeV total; the article does not say which it means, and the guide says it does not decide.
- Real copper nuclei have moving protons, which general physics says lowers the need; labelled "general physics, not from a page read".

## 5. Open
- **Not checked:** the photograph on screen in a browser (the owner must restart the dev server and hard-reload); a browser view by me (the hook, the guide after the tutor, the slider and buttons, narrow widths, dark mode); the ruler's labels may overlap for some slider values; links not opened; no deliberate-break pass on the new tests; the guide's wording not read by the owner.
