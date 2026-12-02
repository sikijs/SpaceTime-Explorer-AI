# Draft wording: Spacetime Geometry Experiment 5 (Energy, momentum and mass), added detail (Gravity 7 standard)
Date: 2026-12-02 | Status: **BUILT on 2026-12-02 after the owner's "all defaults" and "wording approved"; documents and commits at the owner's request.** Differences from this draft, as built: Section A's point appears for particle runs only; the "more than 6,000 pairs" quotation is written as text with the paper's 6,085 beside it; the source note is one shared component after each tutor; Question B was not answered separately, so the default (keep the sentence, flagged) stands.

## What this change would do (and leave alone)
- **Adds** one tutor point to Section A, one to Section B, four to Section C (all after each tutor's explanation, before or in place of nothing existing), a "Going further" list after each explanation, a source note, and a few tested constants in the physics module.
- **Leaves alone:** all introductions, predictions, Parts 1 to 3 of each section, the white guess marks, the 17 existing links, every existing tutor paragraph, the words box. No image (Decision 2: none found).
- **Does not touch** the sentence "they are tested in particle accelerators" in Section A (Question B).

## Numbers (read on 2 December 2026, by helpers)
- **NASA NSSDCA Sun Fact Sheet** (updated 9 May 2024): luminosity 3.828 × 10²⁶ W; mass conversion 4260 × 10⁶ kg/s. **My arithmetic (will be a test):** 3.828 × 10²⁶ ÷ (299,792,458)² = 4.259 × 10⁹ kg/s, within 0.1 percent of NASA's 4.26.
- **Brookhaven, 28 July 2021:** more than 6,000 pairs; gold ions at 99.995% of c; "clear evidence of direct, one-step creation of matter-antimatter pairs" from "collisions of light as originally predicted by Breit and Wheeler". **STAR paper (arXiv 1910.12400, PRL 127, 052302):** 6085 pairs, Au+Au at 200 GeV per nucleon pair.
- **Dürr and others, Science 322, 1224 (2008), arXiv abstract:** "More than 99% of the mass of the visible universe is made up of protons and neutrons. Both particles are much heavier than their quark and gluon constituents."
- **My arithmetic (will be a test):** an energy of 100 rest energies gives 1 − v/c = 1 ÷ (2 × 100²) = 5 × 10⁻⁵, so v = 99.995% of c.

## 1. Physics module additions (before the interface, §9, §10)
In `src/physics/energyMomentum.ts` (existing functions unchanged). Constants with their source in a comment: NASA's Sun Fact Sheet luminosity (replacing "from memory, to be confirmed") and mass conversion rate; the RHIC gold-ion speed (0.99995) and BNL/STAR counts (6085 pairs; 200 GeV per nucleon pair); the Goddard "4.4 billion" figure kept as the older page's.
Tests: the computed mass loss agrees with NASA's 4260 × 10⁶ kg/s to 1 percent; `speedDeficit(100)` is 5 × 10⁻⁵ (so 99.995%); the Sun's mass loss and luminosity ratio unchanged. Deliberate breaks (§10).

## 2. Section A tutor: one new point, after "What was shown, and what was not"

> **A real machine's speed.** The paragraph on the Large Hadron Collider gave the energy of a proton beam. Brookhaven National Laboratory's Relativistic Heavy Ion Collider (RHIC) says it accelerates gold ions "to 99.995% of the speed of light". A worked check with this page's rule: an energy of 100 rest energies gives 1 − v/c = 1 ÷ (2 × 100²) = 0.00005, so v is 99.995% of c. *(Our arithmetic; Brookhaven does not say what energy that is.)* **What this means.** Doubling the energy does not double the speed: at these energies almost all the extra energy goes into the energy, not the speed. **Why it matters.** It is the speed limit of Picture 1 seen in a real machine.

## 3. Section B tutor: one new point, after "What was shown, and what was not"

> **A real lump: the proton.** A proton is a bit like this section's lump. A 2008 calculation by Dürr and others, published in *Science*, begins: "More than 99% of the mass of the visible universe is made up of protons and neutrons. Both particles are much heavier than their quark and gluon constituents". Their computer calculation of the strong force reproduced the measured masses. **What this means.** What a proton weighs is far more than what its parts would weigh alone, as the lump weighed more than two separate lumps. **Why it matters.** It shows that a thing's mass includes the energy inside it, not only the stuff it is made of. *(The paper's abstract was read; the full text was not, and the page says nothing here about "1 percent from Higgs".)*

## 4. Section C tutor: four new points, after "What was shown, and what was not"

> **A real version: light colliding with light.** In 2021 Brookhaven's STAR experiment reported "more than 6,000 pairs of electrons and positrons" made in collisions at RHIC, and Brookhaven calls the result "clear evidence of direct, one-step creation of matter-antimatter pairs ... from collisions of light as originally predicted by Breit and Wheeler" in 1934. **This is not quite the page's two-beam picture:** the light came from the fields around gold ions moving at 99.995% of the speed of light, not from two beams, and the energies were far above this page's threshold. **What this means.** Light really can be turned into a particle and its antiparticle. **Why it matters.** It is the real counterpart of the "two beams of light meet" run.
>
> **The Sun, with NASA's numbers.** NASA's Sun Fact Sheet gives the Sun's power as 3.828 × 10²⁶ watts and a mass conversion of 4,260 million kilograms a second. Dividing as this page does: 3.828 × 10²⁶ ÷ (299,792,458)² = 4.26 × 10⁹ kg, the same. NASA's older Goddard page said "about 4.4 billion"; the two NASA pages differ a little. **What this means.** The Sun loses about 4.3 million tonnes of mass every second. **Why it matters.** It is Section C's helium run on a huge scale.
>
> **How sure are we, and what is still open.** What is firm: light colliding with light makes pairs (Brookhaven, the STAR paper). What is our own arithmetic: the 1.022 MeV threshold (2 × 0.511 MeV). Brookhaven says laser beams "don't have enough energy yet" for single photons to do it, and SLAC's E144 in the 1990s used a more complicated route (as the existing link says). **Not read:** Anderson's 1932 discovery of the positron, Dirac's 1928 prediction, a 2005 test of E = mc² and a 2023 antimatter-gravity experiment (their pages were blocked or not found), so none is described. **What this means.** The idea is firm; some figures are ours. **Why it matters.** A careful reader says which are which.
>
> **Where next?** Spacetime Geometry 6, "Making new particles", asks how much energy a collision needs to make a particle, which is this section's threshold idea with real numbers.

## 5. Source note (after the new points)

> **Source note.** Our own words, not from a page: the worked checks, the sentences tying each source to this page, the threshold arithmetic, the skater and coin comparisons and the tea cup figures from the earlier tutor points. Quotations and figures from NASA, Brookhaven, CERN and the papers are marked and were read on 2 December 2026 (abstract only for Dürr 2008).

## 6. Links: "Going further" after each section's explanation (read on 2 December 2026; each opens in a new tab)
| Link | Where | What the learner finds |
|---|---|---|
| Brookhaven, "Collisions of Light Produce Matter/Antimatter from Pure Energy" (28 July 2021) | C | The 2021 STAR result in plain language |
| STAR Collaboration, PRL 127, 052302 (2021), arXiv 1910.12400 | C | The paper behind it (hard to read; abstract read) |
| NASA Goddard, "Sun Fact Sheet" (updated 9 May 2024) | C | The Sun's power and mass conversion rate (a table of numbers) |
| Dürr and others, "Ab-initio Determination of Light Hadron Masses" (arXiv 0906.3599; *Science* 322, 2008) | B | The proton and neutron masses from the strong force (abstract read) |
| CERN, "Large Hadron Collider" (already on the page) | A | Not repeated |

## 7. Gaps kept (§29 rule 3(c)), for the status entry
No plain official page found for: the 1.022 MeV threshold; the proton's mass in plain words; the electron-volt; binding energy and mass defect. Not read: Anderson 1932 and the 1936 Nobel page (403), Dirac 1928 and the 1933 Nobel page (403), Rainville 2005 (login redirect), ALPHA-g 2023 (404), the PRL and Breit-Wheeler journal pages (403). Searched 2 December 2026.

## 8. Order of work, after your approval
Physics constants and tests; then the three tutors and the links (new files unchanged otherwise); then your review in the browser (the dev server address); then the specification, status and commits only on your approval.

## Questions for the owner
- **A.** Do you approve this wording, line by line? (§28.1)
- **B.** Section A's existing line "they are tested in particle accelerators" has no source. Keep it, soften it, or replace it? (Default: keep it, flagged in the source note.)
- **C.** The gap report's Question A (2026-11-22 wording) was answered "all defaults" (record as approved); the specification will say so only when you approve this draft.

## Not checked
No browser view; no tests run. Helpers read the pages; I did not open them. Dürr 2008 was read from its arXiv abstract only.
