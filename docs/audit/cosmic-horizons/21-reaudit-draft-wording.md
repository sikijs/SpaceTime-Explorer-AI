# Re-audit draft wording: Cosmic Horizons 21 (specification), Experiment 20 for the learner. DRAFT, for the owner's approval (CLAUDE.md §28.1). Nothing below is built yet except section 0.
Date: 2026-12-11 | Sources: `21-reaudit-source-recheck.md` and the two follow-up reads of 2026-12-11 (ESO eso2208 raw, NSF and NRAO pages raw, the NASA and Chandra release raw). Every figure below was read in a source; the agents' reads are summarised in the source re-check, and I have not re-read the papers myself.

## 0. Already done (awaiting your review, not wording you must approve line by line)
- **Start over** is now always visible, greyed out until there is a guess or a run and while a run plays; after Run the page says "Your prediction is locked while you try other settings. To change it, press Start over." (your fixed wording, used on Experiment 19). `BlackHoleShadowExperiment.tsx`, and a new test file `BlackHoleShadowExperiment.test.tsx` (the button is disabled on the first screen; no "Change prediction"; no lock note before Run). Type check passes; the physics and render tests (50) pass. **Not yet viewed in a browser. Uncommitted.**

## 1. Opening hook (replaces the bold "Where this stands (as of October 2026)" paragraph at the top; the status moves down into "Where the question stands")
It gives away neither Prediction 1 (which shadow looks wider) nor Prediction 2 (the shadow against the black hole's edge).

> **You cannot photograph a black hole, but in 2019 astronomers photographed what it does to the glow around it.** The picture is a bright ring of glowing gas round a dark patch. It was taken by a telescope as wide as the Earth, of a black hole 55 million light-years away. In 2022 the same team did it again for the black hole at the centre of our own galaxy. This experiment asks two things: how big should such a dark patch look in our sky, and does the size that was measured match what Einstein's theory says?

(Facts: "2019", "55 million light-years" and "the first image" from the NASA page already linked, read raw; "2022" and "the black hole at the centre of our galaxy" from ESO eso2208, read raw; "telescope as wide as the Earth" is ESO's "Earth-sized virtual telescope". The last sentence repeats the page's own two questions.)

## 2. Picture 0, in the introduction under the hook: the first image of M87*
Real picture, **the EHT's 2019 image of M87***, ESO image eso1907a, **CC BY 4.0**, credit "EHT Collaboration", from ESO's copyright page (read raw). I opened and looked at it: a black frame with a glowing orange and yellow ring in the middle, brightest along the lower part, a dark patch in its centre, and a faint reddish haze round the ring. It shows **one** black hole only, so it gives nothing away about Prediction 1. I will use ESO's file and **not** ESO's caption (it says the horizon is "around 2.5 times smaller than the shadow", which is Prediction 2's answer).

Alt text: "A blurred, glowing ring of orange and yellow light on a black background, brightest along its lower side, with a dark round patch in the middle."

Caption draft:
> **The first picture of a black hole's surroundings (M87\*, made from 2017 observations and released in 2019).** This is a picture made from radio waves that our eyes cannot see. The colours were added to show brightness: the brighter the radio signal, the yellower the colour.
> **What to look for.**
> • **Look at** the dark patch in the middle. **What it means:** a part of the sky from which almost no light reaches the telescope. **Why it matters:** this dark patch is the black hole's shadow, the thing this page calculates and asks you about.
> • **Look at** the bright ring round it. **What it means:** hot gas, swirling round the black hole, glowing in radio waves. **Why it matters:** the telescope measures this ring. The ring is the glowing gas, and it is not the same thing as the shadow (see "The ring and the shadow are two different things" below).
> • **Look at** the lower part of the ring, which is brighter than the top. **What it means:** the gas does not glow evenly all round. **Why it matters:** this bright patch moves from year to year while the ring's size stays the same, as the introduction explains.
> **Where the real picture comes from.** *Measured:* by the Event Horizon Telescope (EHT) Collaboration, in April 2017, then turned into a picture by computer methods. *Calculated here:* nothing. *Imagined:* nothing; the colours are a way of showing brightness. The black space round the ring is part of the frame and does not show the size of anything. Credit: EHT Collaboration (ESO, CC BY 4.0).

(Facts to check: "released in 2019" and "2017 campaign" are on the ESO page, read raw; "April 2017" is **not** on that page, so I have written "2017 observations" in the title and dropped "April" here. The colour sentence is my wording, from general knowledge of radio images, **not from a source read**. Please approve or strike it.)

## 3. "As of" wording
Every "as of October 2026" and "(October 2026)" becomes **"as of December 2026"** (four places: the top paragraph, "Where the question stands", the links line, the Results status box).

## 4. "Where the question stands (December 2026)": added sentences
> **New in the last year.** In 2026 the EHT team observed M87* about twice a week from March to May and took a first-look picture within months, not years (*Research Notes of the AAS*, November 2026). It shows the same lopsided ring as 2017, 2018 and 2021, and no 2026 ring size has been published yet. A separate group, working from the 2017 data with a different method, also found a ring about 42 microarcseconds across (arXiv, November 2026; it is not an EHT paper). No new mass, distance or ring size has been published for either black hole.

(Facts: all from page summaries and the arXiv abstract (agent report); the 2026 campaign note page loaded but its last part was not read. The independent paper's journal (said to be *Nature* 659, 317) was **not** confirmed, so the draft does not name a journal. "About twice a week from March to May" came from a search snippet, so I have dropped the number of observations. To be checked again before this is approved.)

## 5. The baseline correction (introduction, "Why an Earth-sized telescope")
Now: "dishes on several continents ... act like one telescope as wide as the Earth, about 12,700 kilometres. Put in numbers: ... 12,700,000 metres; 0.0013 ÷ 12,700,000 is about 1 × 10⁻¹⁰ ... about 20 millionths of an arcsecond."

Proposed:
> ... dishes on several continents, with their signals combined, act like one telescope nearly as wide as the Earth (the Earth is about 12,700 kilometres across). What counts is the longest distance between two of the dishes. In the 2017 observations of M87\* it was **10,700 kilometres**. Put in numbers:
> • 1.3 millimetres is 0.0013 metres, and 10,700 kilometres is 10,700,000 metres;
> • 0.0013 ÷ 10,700,000 is about 1.2 × 10⁻¹⁰ in radians, which is about **25** millionths of an arcsecond.
> So an Earth-sized telescope at this wavelength can just pick out features a few tens of microarcseconds across. (The EHT's own paper gives about 25 microarcseconds.)

(Check: 1 radian is about 206,265 arcseconds, so 1.2 × 10⁻¹⁰ rad ≈ 25 µas. M87* Paper I: "Baseline lengths ranged from 160 m to 10,700 km ... a theoretical diffraction-limit resolution of ~25 μas"; wavelength "1.3 mm (230 GHz)". Read raw.) This also removes the "20 µas" claim, which ESO states and Paper I does not; ESO's release says 20, the paper 25, and the page now follows the paper.

## 6. The sentence at `:629` (possible early hint at Prediction 2): three options
Now: "Light has to be captured from some distance out from the black hole, not only at the edge itself."
- **(a) Keep.** It does not give the number.
- **(b) Soften (my default):** "The black hole's edge (the event horizon) and the dark patch are two different things. How the two compare in width is one of the questions you will be asked to guess." (Same ending as now; drops the hint.)
- **(c) Move** the sentence after the run (Picture 2's caption would carry it).

## 7. "Words and formulas" and the Table 1 note: the ring is not the shadow (with a sourced number)
Table 1's "Why it matters" now says: "the ring is glowing gas, not the shadow itself, and the formula is the simple one that leaves out spin." Proposed addition:
> The EHT teams know this. Their ring measurements describe "the emitting regions that surround the shadows and not the sizes of the shadows themselves" (M87\* Paper I), so they use computer models of the gas to turn a ring size into a shadow size. For M87\* the models put the ring about **10 percent** wider than the shadow (a scaling of about 11, against about 10 for the thinnest ring of light alone). Our calculated shadows are about 10 percent (M87\*) and 3 percent (Sagittarius A\*) smaller than the rings, so gaps of this size are what the teams expect.

(Check: 39.7 against 43.9 is 9.6 percent smaller than the ring, and 50.3 against 51.8 is 2.8 percent; the build will read both from the module. Sources: M87\* Paper I and Paper VI (α ≈ 11, photon ring ≈ 10, errors about 10 percent), Sgr A\* Paper VI ("within ~10%"). Read raw by an agent.) **Question for you:** whether this goes in the Results note (as drafted) or is left for the tutor's explanation (which is where mechanism usually goes, §12, §13). I have drafted the fact and the number, not the why (the gas glowing outside the thinnest ring of light), which stays with the tutor.

## 8. A new row in Table 1: the EHT's own shadow estimate for Sgr A*
> **Sagittarius A\*, the EHT's own estimate of its shadow:** calculated here **50.3 µas**; the EHT's estimate **48.7 ± 7.0 µas**; reading: "1.6 µas larger than the EHT's estimate (3.4 percent, 0.2 give-or-takes). Inside the estimate's give-or-take."

(Source: Sgr A\* Paper I, Table 1, "angular shadow diameter dsh 48.7 ± 7.0 µas", read raw. This is the one place where a published *shadow* size, not a ring size, can sit beside our calculation. M87\* has no such published figure in the papers read. **This needs a small, tested physics-module change** (a new constant and one comparison, with tests); no existing function or number changes.) Table note, one line: "This is the shadow as the EHT team estimates it from the ring, with its own give-or-take; it is not a measurement of the shadow."

## 9. Links
**Before the run (unchanged):** NASA "Black Hole Image Makes History" and NASA "Black Holes, Seeing the Invisible" (both read raw: no early reveal).
**New pre-run candidate, to be decided:** NSF "Event Horizon Telescope" toolkit and NRAO "Radio Astronomy and Black Holes" (both read for the passages above, **not read in full for early reveal**). My default is to put them after the results, until I have read them raw for the ratio and the "same size" result.
**After the results (kept):** M87\* Paper I, Sgr A\* Paper I, the 2025 variability paper, ESO eso2208. **Changes:** each paper line now says it was **read in full text** (Paper I of M87\* and of Sgr A\*, Paper VI of both, the variability paper) instead of "only its abstract was read". **Added:** ESO eso1907 ("first image of a black hole", the plain 2019 story, with the line "2.5 times smaller"); the Max Planck (MPIfR) release of 18 January 2024 on the ring staying the same size while the bright part moved about 30 degrees; the Sgr A\* Paper VI (arXiv:2311.09484) and M87\* Paper VI (arXiv:1906.11243) for how a ring is turned into a shadow; the AAS Research Note on the 2026 campaign (doi 10.3847/2515-5172/aebd91); the independent check (arXiv:2611.20418), described as not an EHT paper. **Gap, §29 rule 3(c):** no plain page from the EHT's own site could be read (every page returned 403).

## 10. Pictures after the results (Part 3, below the links, or in the field guide)
- **Sgr A\* (ESO eso2208-eht-mwa)**, credit EHT Collaboration, CC BY 4.0, viewed: a larger, rounder, more lumpy ring with two bright patches (upper right and lower right) and a dark patch off-centre. Caption written from what the file shows, with this warning: **the two photographs are cropped to different sizes**, so the Sgr A\* ring fills its frame while the M87\* ring sits small in its frame. **How big a ring looks in its photograph says nothing about its size in the sky.** That is exactly what Prediction 1 is about, so the pictures come after the results, with Table 1's real sizes beside them.
- ESO's own side-by-side picture (eso2208-eht-mwd) and size comparison (-mwe) are available but their captions give the answer; I would use them only in the field guide, after the tutor.

## 11. Field guide (after the tutor), to the Gravity 7 pattern: proposed sections
1. **The two pictures, side by side** (the Sgr A* and M87* images, with the "frames are cropped differently" warning and the real sizes: ring 51.8 and 43.9 µas).
2. **Myth, fact or still open?** Four statements: "The picture is a photograph of the black hole" (No: it shows the glowing gas and the dark patch round it); "The dark patch is the event horizon" (No: the shadow is about 2.6 times as wide for no spin); "The ring changes size from year to year" (No: the size holds at 43.9 ± 0.6 µas, the bright patch moves); "The size match proves general relativity" (it fits it to about 10 percent; the teams say how tightly it tests gravity is still being worked out).
3. **From ring to shadow: a worked sum** for M87\* with the numbers (ring 43.9 µas ÷ scale 11 = 4.0 µas for the black hole's own size scale, against 3.8 from mass and distance); simple, from the paper's own calibration, to be checked.
4. **A timeline** (each row with how it was read): 2017 observations; April 2019 M87\* image; May 2022 Sgr A\* image; January 2024 the 2018 ring (same size); 2025 the variability paper (2017 to 2021); 2026 the monitoring campaign and the independent check.
5. **How sure are we?** Strong: two rings measured, sizes about right. Weak links: the mass of each black hole carries its own give-or-take; ring-to-shadow conversion about 10 percent; the page's formula leaves out spin; the independent check is not by the EHT; nothing was read on the EHT's own site.
6. **Where the sources differ:** ESO "2.5 times smaller" against this page's 2.6 (a rounding, for no spin); baseline 10,700 km against the Earth's 12,700; resolution 20 µas (ESO) against 25 µas (the paper); M87\* Paper I's own predicted shadow 37.6 (+3.5, −6.2) against this page's 39.7 (a different mass and distance).
7. **What this guide does not tell you.**

## 12. Not proposed
The artist's concept "Anatomy of a Black Hole" (its labels were never read); the two-black-hole illustration (`black holes.avif`), held for the learner's Experiment 21. NASA's artwork credit and terms are now known ("Illustration: NASA/CXC/SAO/M.Weiss", Chandra image policy: no copyright asserted, NASA guidelines, acknowledgement) and recorded in my notes.

## 13. Decisions for the owner
1. **Hook** (section 1). 2. **Picture 0 and its caption** (section 2), including the colour sentence. 3. **"As of December 2026"** (section 3). 4. **New-in-2026 paragraph** (section 4). 5. **Baseline correction** (section 5). 6. **The `:629` sentence**: (a), (b) or (c) (section 6; my default is (b)). 7. **The sourced 10 percent in the Table 1 note** (section 7): in the Results note, or left to the tutor; also confirm the figure reads "about 10 and 3 percent". 8. **The Sgr A\* row** (section 8) and its small physics-module change. 9. **Links** (section 9), including keeping the NSF and NRAO pages until read for early reveal. 10. **Pictures after the results** (section 10). 11. **Field guide** sections 1 to 7 (section 11). Say "all defaults" to take everything as drafted (the defaults are my recommendations above). Nothing will be built, and nothing committed, until you approve.

## 14. What changed while building (owner approved "all defaults", 2026-12-11)
- **Arithmetic corrected from the draft:** the module gives the calculated shadows as 9.6 percent (M87*, later ring) and 2.8 percent (Sagittarius A*) narrower than the rings, and the Sagittarius A* row against the EHT's own estimate as 1.6 µas larger, **3.4** percent, 0.2 give-or-takes. The draft said 2.9 and 3.3. The page reads these from the module, so only the draft was wrong. The note under Table 1 says "about 10 percent (M87*, later ring) and 3 percent (Sagittarius A*)".
- **The hook's picture is shown at the top; the "status" paragraph is gone,** its content now sits in "Where the question stands (December 2026)" and the new "New in the last year" paragraph. "Many times from March to May" replaces "about twice a week" (the number was a snippet only).
- **The picture caption's "April 2017" became "2017"** (ESO's page does not give the month).
- **The doughnut sentence now uses ESO's own wording** ("about the same size as a doughnut would on the Moon"); the agent re-read it on eso2208.
- **Tutor and summary wording changed (not in the approved draft; please approve or revert):** (a) tutor item 4's last sentence ("This page does not say why...") now says the note under Table 1 gives the teams' reason: the gas shines from outside the thinnest ring of light, so the ring comes out about a tenth wider; (b) tutor item 6 no longer says "no paper was read in full"; (c) tutor item 7 no longer says "or a reason for the gap in Table 1"; (d) the Results status box and the chapter summary in `src/App.tsx` no longer say "no paper was read in full". All five lines were made false by the approved changes.
- **New physics-module items:** `SGR_A_EHT_SHADOW`, `sgrAShadowAgainstEht()`, `roughResolutionMicroarcsec()`, `EHT_WAVELENGTH_METRES`, `EHT_LONGEST_BASELINE_M87_KM`, `EARTH_DIAMETER_KM`, tested; and a new data module `blackHoleShadowGuide.ts` (the scaling ranges, the four source differences, the seven timeline rows), tested. No existing function or number changed.
- **Field guide:** seven sections as drafted. Section 1 uses ESO's same-scale picture (eso2208-eht-mwd), which I viewed: two labelled frames, M87* left and Sgr A* right. The ESO "Anatomy of a Black Hole" artwork was not used.
- **Not added to the page, by the default:** the NSF and NRAO pages (held until read for early reveal), the Lai et al. 42.2 ± 1.5 figure (snippet only), the journal name for the independent check.
