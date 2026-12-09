# Draft wording: Cosmic Horizons 4 re-audit, items 3 and 4 (the hook and the Gravity 7 standard)
Date: 2026-12-08 | Status: **Approved by the owner on 2026-12-08 ("all defaults" and "approved") and built in three steps. The differences between this draft and the build are listed in the specification's Implementation Notes ("Re-audit, items 1 to 4, and a correction").** | Report: `04-reaudit-gap-report.md`
Items 1 and 2 (Start over, lock note) and the inverted-floor correction (0.1004 → 0.0989 eV) are already built (not yet committed) and are not part of this draft. This follows the pattern of the Experiment 1, 2 and 3 drafts, approved and built.

## Rules this draft follows
- §12: this experiment's predictions are "do the neutrinos turn heavy before or after the microwave background was released (for 0.06 eV)" and "how far above the oscillation minimum is DESI's 2026 maximum". So **before the run** nothing gives DESI's limit, how it compares with the laboratory floor, that the two nearly meet, or that the statistics lean toward a negative mass. The page also keeps KATRIN's own limit (0.45 eV) off until Picture 3 after the run, so pages that state it go **after the results**, with the papers.
- Every image was fetched and **viewed** before its caption was written. Every link was fetched and read on 2026-12-08, except the ones named under "Not read".
- The floors on the page are 0.0588 eV (normal) and 0.0989 eV (inverted), as corrected. Nothing here uses 0.1004.

---

## A. The new opening of the introduction (goes first, above "The question")

> **Weighing a ghost.** Neutrinos are the ghosts of particle physics. They have no electric charge and almost no mass, so they glide through planets, and through you, without a trace. Yet they are everywhere: the Big Bang left a cold sea of them filling all of space. And they are not quite weightless. Two completely different kinds of experiment are trying to say how much they weigh. One is a laboratory in Germany, where the KATRIN experiment tries to weigh a neutrino directly. The other is the sky itself: the neutrino sea has a tiny effect on how the universe expanded and clumped, so a survey of millions of galaxies can weigh the whole sea at once. Do the laboratory and the sky agree? As of December 2026, that is still being argued. On this page you will make two guesses, then see the real limits and judge for yourself.

Facts: "no electric charge", "almost no mass", "hardly ever interacts" and "a cold sea left from the Big Bang" are already in the approved introduction. KATRIN is in Germany (KIT, Karlsruhe; the KIT release, read 2026-12-08). "A survey of millions of galaxies" is DESI (the introduction says more than 14 million objects). "Still being argued" matches the status label Contested. It does not give DESI's limit, KATRIN's limit, the floor, or whether the two agree (§12).

---

## B. Three pictures in the introduction (each credited; each with its own caption)

### B1. In the "Weighing one directly (the KATRIN experiment)" bullet: inside the KATRIN main spectrometer (KIT)
**Credit line (as on KIT's press page):** M. Zacher / KATRIN Coll. Source: KIT press release PI 2025_029, kit.edu/kit/english/pi_2025_029_astroparticle-physics-neutrinos-weigh-less-than-0-45-electronvolts.php (11 April 2025; its caption reads "Interior view of the KATRIN main spectrometer"). **Licence: none is stated for this image.** KIT's site rule (kit.edu/legals.php, read 2026-12-08) allows further use "for pedagogic, scientific or private purposes" with the source indicated, and asks for KIT's approval for commercial use. The image is 1230 × 692 pixels; we would use it as it is, with no change. **Decision for the owner:** use it on that basis (default), or email presse@kit.edu to ask first, or leave it out.

**How to read this picture.** A photograph taken inside the main vessel of the KATRIN experiment.
- **The huge curved wall of polished steel**, with rings running round it, is the inside of the vessel. The rings get smaller toward the bright round end at the right.
- **The one person in a white cleanroom suit** at the left, face covered, shows how big the vessel is.
- **The bright round end** at the far right is where the vessel narrows.
- **Look at** the person next to the wall. **What it means:** the instrument is very large. **Why it matters:** this is the laboratory side of the question, an experiment built to weigh a neutrino directly. (That the size is needed to weigh one is our summary, not a sentence from KIT's page.)
- **Where the real picture comes from.** *Measured:* nothing; it is a photograph. *Calculated here:* nothing. *Imagined for the question:* nothing.

### B2. In the "What is DESI?" bullet: DESI on the Mayall telescope (reused from Experiment 2)
Reuse `public/images/cosmic-horizons-2/desi-on-mayall-telescope-noirlab-mayall-desi-1.jpg` and the caption already approved and built there (credit KPNO/NOIRLab/NSF/AURA/P. Marenfeld; CC BY 4.0 per noirlab.edu/public/copyright). One check carried forward: whether the small figure at the bottom is identifiable (it is a few pixels tall and not recognisable), since NOIRLab bars commercial use of an image of an identifiable person.

### B3. In the paragraph about the microwave background: the COBE, WMAP and Planck maps (reused from Cosmology 3)
Reuse `SatelliteMapsFigure` and its approved caption from `CosmicMicrowaveBackgroundFigures.tsx` (credit NASA/JPL-Caltech/ESA; used under JPL's image-use policy, as there). The NASA page states no licence sentence, so the status entry says "not verified on the page", as the agent that read it reported.

**Held back, with reasons:** Super-Kamiokande photos (ICRR asks for permission first and refuses commercial use); the IceCube photo (credited to IceCube/NSF, so NASA's public-domain status may not cover it); anything from Fermilab (its terms pages returned HTTP 403, so unread); the ESA Planck map (CC BY-SA 3.0 IGO or ESA Standard Licence, conditions unread). **No plain official relic-neutrino illustration** was found (§29 rule 3(c)); the page's own drawing of the neutrino sea stays.

---

## C. Links

**Before the run:** the nine plain pages stay, with two changes.
- **Replaced:** ESA's baryonic acoustic oscillations page (sci.esa.int, dated 2010, under a "not being updated" notice) is replaced by Fermilab's "DESI opens access to the largest 3D map of the universe yet" (19 March 2025; read in the Experiment 2 and 3 re-audits; it does not mention neutrinos or BAO, and says how DESI turns redshifts into a 3D map).
- **Flagged, not changed:** the three Fermilab neutrino pages (What's a neutrino?; What are neutrino oscillations?; Which neutrino is the lightest?) were read in October. On 2026-12-08 they return a Cloudflare block (HTTP 403) to my tools, so I **could not re-read them**. **Decision for the owner:** keep them (default) and open them in a browser to confirm, or replace them.
- The links line now says "this page was written as of December 2026". Because three links could not be re-read, it says "each link was read on 8 December 2026, except three Fermilab pages that could not be opened that day" (wording for approval).

**After the results**, where the papers already sit: the existing eight stay (DESI July 2026 paper; DESI neutrino paper arXiv:2503.14744; DESI DR2 BAO paper arXiv:2503.14738, described as the dark-energy and BAO paper, since it is not a neutrino paper; DESI's March 2025 guide; NuFIT 6.0; KATRIN's 2024 paper, now noted as published in *Science* in 2025; Planck 2018; Allali and Notari, now noted as "0.10 to 0.12 eV, depending on the supernova set"; the 2026 "negative neutrino mass" paper). These are added because they state results the predictions ask or the page keeps back:
- KIT, "Neutrinos weigh less than 0.45 electronvolts" (press release 029/2025, 11 April 2025): KATRIN's result in plain words. It uses terms such as "beta decay" without explaining them.

**Not linked:** the US Department of Energy page on KATRIN (its date could not be confirmed: the fetched copy showed 7 April 2026 while searches suggested 2025); the KATRIN website (its front page gives an old design goal and a wrong date for the *Science* paper; used only as a home page link, as now, with no numbers quoted); the Berkeley Lab newscenter pages (HTTP 403); the Nobel pages.

---

## D. "Words and formulas": one entry to add (after the run)
**Lightest neutrino:** the smallest of the three masses. It can be nearly zero, and the guide's slider moves it. "Mass ordering" is already defined on the page. No new formula beyond the field guide's own worked line.

---

## E. The field guide, after the tutor's explanation ("The neutrino mass field guide")
Opening: "You have seen how a tiny mass leaves a mark on the sky, and how the floor and the ceilings compare. Now meet the story around it. Everything here is as of December 2026, and the dates sit beside the figures, because this is a field that keeps changing. A label shows what kind of fact each section holds: **real measurements, as published**; **real figures from this page's own formula**; or **a sketch** drawn for this page. Every link opens in a new tab and was read on 8 December 2026 (three Fermilab pages excepted, see the introduction)."

**1. Myth, fact or still a mystery?** (three cards, each answered by a button)
- "Neutrinos weigh nothing." *Answer: no.* Oscillation experiments show that the masses are not zero: the three together cannot be less than about 0.0588 eV if the pattern is the normal ordering, or 0.0989 eV if it is inverted (the page's own floors, from NuFIT 6.0).
- "Cosmology has measured the neutrino mass." *Answer: no.* It has set an upper limit, a ceiling. DESI's July 2026 ceiling is 0.0592 eV, just 1.007 times the normal-ordering floor. A limit says "less than", not "equal to".
- "The laboratory and the sky now disagree." *Answer: not yet settled.* With the standard model of the universe, the sky's ceiling sits at the floor, and the DESI paper says that the posterior "is inconsistent with both mass orderings" in most of its volume, but also that its preference for the normal ordering "should not be interpreted as strong evidence". It may mean an error, new physics, or that the standard model needs a small change. (Quoted from the paper's HTML, read in October; the quotes were not re-read on 2026-12-08.)

**2. The sky's map** *(Real measurements; one picture)*
Picture: "DESI Year-3 Data Slice" (NOIRLab noirlab2512b; "Artwork", released 19 March 2025). Credit: DESI Collaboration/DOE/KPNO/NOIRLab/NSF/AURA/R. Proctor. Licence: CC BY 4.0 per noirlab.edu/public/copyright. A smaller copy. NOIRLab's page describes it as "the largest 3D map of the Universe ever made", with most galaxies and clusters along the strands of a web shaped by gravity and voids between them.
*How to read this picture.* A rendering made from DESI's data (NOIRLab labels it "Artwork").
- **The fan-shaped wedge** is a slice through the 3D map. *Our reading:* the narrow point at the bottom is where we are, and the fan opens toward more distant space. NOIRLab's page does not say this.
- **The fine blue and white threads** make up the map. NOIRLab's page says that most galaxies lie along strands, with voids between.
- **The dark curved gaps** inside the wedge are visible in the picture; NOIRLab's page does not explain them, so we do not either.
- **Look at** the web of strands and the dark gaps. **What it means:** matter is gathered into threads, with empty voids between. **Why it matters:** the neutrino sea very slightly smooths the smallest clumps, and DESI measures the pattern of the clumps to look for that smoothing.
- *Where the real picture comes from.* *Measured:* the galaxy positions behind it, by DESI. *Calculated here:* nothing. *Imagined:* the rendering is an artist's image made from that data.
- Links: DESI's March 2025 guide; Fermilab's DESI map page.

**3. Build your own neutrinos** *(Real figures from this page's own formula; one interactive piece)*
A slider for the lightest neutrino's mass (0 to 0.05 eV) and a switch for the ordering (normal or inverted). The three masses are worked out from the gaps in the module and shown as three bars, with their total. A line says whether that total is below DESI's July 2026 ceiling (0.0592 eV), and, for the normal ordering, the largest lightest mass the ceiling allows (from a new tested function). For the inverted ordering the line says that even a massless lightest neutrino gives 0.0989 eV, above the ceiling. A note says the lightest mass at zero gives the floors. **New tested module functions:** the three masses for a lightest mass and an ordering, and the largest lightest mass under a ceiling.

**4. Who found what, and when** *(A sketch: a timeline, oldest first and not to scale)* Each line names its source and the page's number.
- **July 2018:** Planck 2018 with BAO: sum below 0.12 eV (arXiv:1807.06209).
- **June 2024:** KATRIN's 259-day result, 0.45 eV for one kind of neutrino (arXiv:2406.13516; published in *Science* in April 2025; KIT release 11 April 2025).
- **December 2024:** NuFIT 6.0, the oscillation gaps behind the floors (arXiv:2410.05380; data to September 2024).
- **March 2025:** DESI DR2: sum below 0.0642 eV (arXiv:2503.14744; DESI guide, 19 March 2025).
- **May 2026:** a paper asks whether a negative neutrino mass or negative dark energy fits better (arXiv:2605.21456).
- **June 2026:** the JUNO neutrino experiment publishes its first result in *Nature* (10 June 2026): the two key oscillation parameters are 1.6 times better known, and the mass ordering is not settled (the IHEP page was read; no link until its address is confirmed).
- **July 2026:** DESI with the Lyman-alpha forest: sum below 0.0592 eV (arXiv:2607.27410).
Numbers come from the module; the timeline is new data in the module with a test.

**5. What the teams themselves say** *(Real statements, from pages read)* The July 2026 DESI paper says its ceiling is "nearly identical to the lower limit from oscillations under normal ordering", and that the inverted ordering is "excluded at more than 3σ" in this analysis. The KIT release says KATRIN found neutrinos weigh less than 0.45 eV, nearly half the earlier limit. The guide does not say who is right.

**6. What this guide does not tell you:** whether the sky and the laboratory really disagree; which mass ordering is true; KATRIN's final result (about a quarter of its data had been analysed in April 2025, per the KIT release); and anything published after the sources above were read.

---

## F. Small changes to existing wording
- Status line "as of October 2026" → "as of December 2026".
- Links line "This page was written as of October 2026" → "December 2026, and each link was read on 8 December 2026, except three Fermilab pages that could not be opened that day".
- The tutor has no October date. The floor and ceiling figures it prints come from the module, so they pick up 0.0989 eV automatically.
- Two classifications move because of the floor correction (already built): Planck's 0.12 eV against the inverted ordering is now "plenty of room" (ratio 1.213), and the 0.10 eV preset is now above the inverted floor (1.011). The page's wording for them is generated from the module, so no sentence is typed.
- `App.tsx`: the chapter summary says "(0.06 eV)…" and does not quote the inverted floor, so it is unchanged; the owner may want it re-read.

---

## G. Open items and what was not read
- **Fermilab neutrino pages:** blocked (HTTP 403) on 2026-12-08; read in October. Also unread: the Fermilab graphics and legal pages (so no Fermilab image).
- **Quotes from the DESI July 2026 paper** are from the paper's HTML as read in October (recorded in the specification). One passage in the HTML attaches 0.0565 eV to supernovae where another attaches it to the data without the Lyman-alpha forest; **to be verified at the paper's table before the wording is approved.**
- **Snippet only, not used:** a 53 meV limit from DESI + Planck PR4 + CMB lensing; an SPT-3G limit of 0.11 eV; the JUNO ordering p-value; KATRIN's sterile-neutrino result (December 2025).
- **Held back:** Super-Kamiokande, IceCube, Fermilab images; the ESA Planck map; the DOE KATRIN page.
- **No plain official page found for:** how cosmology weighs neutrinos (free-streaming suppresses clumping); the cosmic neutrino background (the only candidate is a Fermilab page that could not be read).
- **Checked and settled:** NuFIT 6.0's Table 1 values match the module (7.49×10⁻⁵; 2.513×10⁻³; 2.484×10⁻³) and the inverted gap is Δm²₃₂; the page now uses 0.0989 eV (the specification still has to be updated for it, with the docs step).
- **Not checked:** the page in a browser (nothing is built); narrow widths; other browsers; keyboard use; a real learner.

## Build plan once approved (one step at a time, each reported before the next)
1. Physics: the three-masses function, the largest-lightest-mass function and the timeline in `neutrinoMass.ts`, with tests.
2. Interface: the hook, the three introduction pictures, the replaced link, the notes on the existing links, the date changes.
3. Interface: the field guide after the tutor, and the new word.
4. Browser check. After the images are added, restart the Vite dev server and hard-reload.
5. Specification (including the inverted-floor correction) and status updates only after the owner's review. No commit until asked.
