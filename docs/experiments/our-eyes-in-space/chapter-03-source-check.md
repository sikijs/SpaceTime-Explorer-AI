# Our Eyes in Space, Chapter 3 (Planck): source check

Read on 2026-12-21 by three research agents (spacecraft; science; images and links), through a tool that summarises pages, so quotations are close, not exact, and must be re-checked on the page before any wording is approved. "R" means the page was fetched and read; "S" means a search snippet only; "gap" means not found. **Nothing here is approved.**

## Two things the owner should know first

1. **Planck did not measure the afterglow's temperature of 2.725 K.** Planck measured tiny differences from place to place across the sky (about one part in 100,000). The 2.72548 K figure is from the COBE satellite's FIRAS instrument (Fixsen 2009, arXiv 0911.1955). ESA's page quotes 2.726 K. Any page we write must credit the temperature to COBE and ESA's quote, never to "what Planck measured". (The existing module `cosmicMicrowaveBackgroundExperiment.ts` already says the same in a comment.)
2. **ESA's pages give no licence line for its spacecraft drawings or photographs** (credits "ESA/AOES Medialab" and "ESA/Thales", footer "All rights reserved"). Only the CMB map and the nine-frequency map are marked "CC BY-SA 3.0 IGO or ESA Standard Licence". ESA's own terms page returned 404, so the Standard Licence wording is from a search snippet only. See "Images" below.

## The telescope

| Fact | Value (as relayed) | Source (page, date shown) | Status |
|---|---|---|---|
| Launch | 14 May 2009, 13:12 UT, Ariane 5 ECA, from Kourou; launched with ESA's Herschel | sci.esa.int/web/planck/-/47365-fact-sheet (last updated 1 Sep 2019); wiki.cosmos.esa.int/planckpla/index.php/The_Planck_mission (no date) | R |
| Orbit | "Lissajous orbit about the second Lagrange point of the Earth-Sun system (L2), with an average amplitude of about 400 000 km"; L2 is about 1.5 million km from Earth | fact sheet; esa.int/Science_Exploration/Space_Science/Planck_in_a_nutshell (page date 31 Dec 2003) | R (the 1.5 million km is from the nutshell page) |
| Size and mass | 4.2 m high and 4.2 m across; "about 1900 kg at launch" (fact sheet) or 1,912 kg (wiki) | fact sheet; wiki.cosmos.esa.int/planckpla/index.php/The_spacecraft (22 Jul 2014) | R; the two masses are the same figure rounded |
| Telescope | "1.9 m x 1.5 m primary mirror (1.5 m projected aperture)"; off-axis, two reflectors; primary an off-axis paraboloid, secondary an off-axis ellipsoid; light falls on a focal plane below the primary | fact sheet; The_spacecraft; sci.esa.int/web/planck/-/40388 (caption, 14 Nov 2006) | R. **Mirror material not on any page read** |
| LFI | 27 to 77 GHz (11.1 to 3.9 mm), 22 radio receivers, operated at 20 K | esa.int/.../Planck/Instruments (8 May 2008); fact sheet | R |
| HFI | 84 GHz to 1 THz (3.6 to 0.3 mm), 52 bolometers, operated at **0.1 K** | Instruments page; fact sheet | R. **The fact sheet says 83 GHz, the Instruments page 84 GHz** |
| Nine frequencies | "nine frequencies"; LFI 30 to 70 GHz, HFI 100 to 857 GHz (centres 30, 44, 70, 100, 143, 217, 353, 545, 857 GHz); best beam about 4.6 to 5 arcminutes | esa.int image "Planck all-sky frequency maps" (25 Apr 2013) for the bands; PLA "Effective Beams" for the beam sizes | R for the bands; **S for the beam table** |
| Spin and scan | spin rate 1 rpm; "cycloidal path on the sky by step-wise displacements of 2 arcmin approximately every 50 min" | The_spacecraft; The_Planck_mission | R |
| Surveys | "Planck completed five full-sky surveys with both instruments"; LFI eight in all | esa.int/.../Last_command_sent_to_ESA_s_Planck_space_telescope | R (raw page re-read by the main session; see the addendum) |
| Observing | began 13 Aug 2009; LFI observed to 3 Oct 2013; routine operations ended 4 Oct 2013 | The_Planck_mission; Last_command | R |
| HFI coolant | "exhausted its liquid helium coolant in January 2012, just as expected"; dilution cooler ran 30.5 months against a nominal 16 | Last_command; wiki.cosmos.esa.int/planckpla/index.php/HFI_cryogenics | R |
| Shutdown | LFI switched off 19 Oct 2013; final command 23 Oct 2013, 12:10:27 UT; fuel used up; moved to a "more distant long-term stable parking orbit around the Sun"; transmitter switched off | Last_command | R |
| Sensitivity | "could measure temperature variations in the sky of millionths of a degree" (no micro-kelvin figure) | Instruments page | R |
| Spacecraft layout | solar panel at the bottom of the service module, always facing the Sun and shadowing the rest; "three reflective thermal shields" (three V-groove radiators) and a large telescope baffle; mean solar panel temperature 384 K | The_spacecraft; esa.int/.../Sophisticated_spacecraft (8 May 2008) | R |
| Cooling chain | passive cooling to "about -223 C (or 50 K)" (Sophisticated spacecraft) or "about -230 C" (Coolest spacecraft); measured baffle 42.3 K and primary mirror 35.9 K (wiki); LFI 20 K; a 4 K stage (operated at 4.81 K); an intermediate plate at 1.4 K; the dilution cooler (3He into 4He) at 0.1 K (about 101 mK); "an astounding 300 K" between the warm and the cold ends | Sophisticated_spacecraft; esa.int/Enabling_Support/Operations/Coolest_spacecraft_ever_in_orbit_around_L2 (no date captured); HFI_cryogenics | R. **The 50 K, -230 C, 42.3 K and 35.9 K figures describe different parts; the page must say which.** The 20 K hydrogen sorption cooler itself is **S** only |
| Why so cold | Detectors "required extreme cooling because 'their own heat did not swamp the signal from the sky'"; the signal is "variations in the temperature of the CMB that are about a million times smaller than one degree - this is comparable to measuring from Earth the heat produced by a rabbit sitting on the Moon". HFI's bolometers "must be cooled and operated at 0.1 Kelvin in order to minimize sources of noise" | Sophisticated_spacecraft; Coolest_spacecraft; planck.ipac.caltech.edu/page/high_frequency_instrument (no date) | R |
| Bolometer | "detects infrared and mm-wave light by detecting its heat, much like feeling the warmth of sunlight with your hand"; spider-web design, a thermistor at the centre; a silicon nitride web 1 micrometre thick | planck.ipac.caltech.edu (R for the first; **S for the web details**) | R / S |
| Data releases | 2018 papers: Planck 2018 results I (overview, arXiv 1807.06205, A&A 641 A1) and VI (cosmological parameters, arXiv 1807.06209, A&A 641 A6); NPIPE, the common LFI and HFI pipeline, A&A 643 A42 (2020) | arxiv.org; wiki.cosmos.esa.int/planck-legacy-archive/index.php/NPIPE_Introduction | R. **The words "PR3 is the final legacy release" and "PR4 is the latest" were not seen on any page read: gap** |
| Mission name | ESA: "Named in his honour, ESA's Planck mission..."; Max Planck (1858 to 1947), German Nobel laureate | esa.int/.../Max_Planck_Originator_of_quantum_theory (12 Aug 2012); fact sheet | R. **The blackbody reason came only from a search snippet: do not use** |
| NASA's page | launched 14 May 2009; "observe radiation from the beginnings of the universe"; thin, does not say ESA led | science.nasa.gov/mission/planck/ (updated 26 Oct 2023) | R |
| Status in Dec 2026 | spacecraft switched off in 2013; data and papers continue (2018 papers, NPIPE 2020) | as above | R for the 2013 shutdown; **no page found about the archive's present status** (the PLA page returned only a loading screen) |

## The afterglow and its light

| Fact | Value | Source | Status |
|---|---|---|---|
| What it is | "The cosmic microwave background (or CMB) fills the entire Universe and is leftover radiation from the Big Bang." | esa.int/.../Planck_and_the_cosmic_microwave_background (21 Mar 2013) | R |
| Temperature | ESA: "2.726 Kelvin (approximately -270 degrees Celsius)"; "just 2.7 degrees above absolute zero" (2013 results page); Fixsen 2009: "2.72548 +/- 0.00057 K", with a separate recalibration against WMAP giving 2.7260 +/- 0.0013 K | ESA page; arxiv.org/abs/0911.1955 (10 Nov 2009) | R. 2.7255 K was not seen on a page read |
| Blackbody | "black body", "pure thermal radiation" | ESA page | R |
| When released | "After about 380,000 years, it had cooled to around 3000 Kelvin"; "redshift z ~ 1100" (LAMBDA) | ESA page; lambda.gsfc.nasa.gov/education/graphic_history/microwaves.html (no date) | R |
| Why microwaves | wavelengths "have grown (they have been 'redshifted') to roughly 1 millimetre" | ESA page | R. The wording "stretching of space" is not on the page |
| Tiny differences | "very small temperature fluctuations on the order of 1 part in 100,000"; LAMBDA the same | ESA page; LAMBDA | R. **No micro-kelvin figure on any page; 27 micro-kelvin is our calculation** |
| 2013 results | age 13.82 billion years; 67.15 km/s/Mpc; ordinary matter 4.9 percent, dark matter 26.8 percent (dark energy about 68.3 percent was returned as "the remainder", so recheck); anomalies (a hemisphere asymmetry, a large cold spot) | esa.int/.../Planck_reveals_an_almost_perfect_Universe (21 Mar 2013) | R (68.3 uncertain) |
| 2018 results | H0 = 67.4 +/- 0.5 km/s/Mpc, matter density 0.315 +/- 0.007, sigma8 0.811 +/- 0.006; five of six parameters to better than 1 percent | arxiv.org/abs/1807.06209 (v4, 9 Aug 2021); 1807.06205 | R (abstracts) |
| NASA wording | "the oldest light we can observe in the universe" | science.nasa.gov/universe/overview/ (updated 12 Aug 2026) | R |
| Wien's law constants | b = 2.897 771 955... x 10^-3 m K (exact); frequency constant 5.878 925 757... x 10^10 Hz/K (exact); CODATA 2022 | physics.nist.gov/cgi-bin/cuu/Value?bwien and ?bpwien | R |
| h/k, h, k | **not yet fetched**: the Planck constant and the h/k ratio are needed for the glow comparison | NIST (physics.nist.gov/cgi-bin/cuu/Value?h and ?hkhz) | to fetch at build step 1 |
| The peak of a 2.7 K glow (about 1 mm; 160 GHz) | | **gap: no official page states it; it follows from NIST's b and is computed here, labelled "this page's own"** | gap |
| Microwave range | "1 mm to 1 m" | search snippet of science.nasa.gov/ems/06_microwaves/ (3 Aug 2023); the fetched page gave only sub-bands | S |
| Plain page on Wien's law (a hot thing glows at shorter waves) | | **gap: none searched on a NASA or ESA page; the Chandra chapter's "Another form of light" is the only official page already read for "hotter means more energetic"** | gap |

## Images and their terms

| Item | Credit and terms as printed | Status |
|---|---|---|
| ESA's Planck CMB oval map, 21 Mar 2013 (esa.int/ESA_Multimedia/Images/2013/03/Planck_CMB) | credit "ESA and the Planck Collaboration"; licence "CC BY-SA 3.0 IGO or ESA Standard Licence"; pixel size not shown (2.3 MB file); caption "a snapshot of the oldest light in our Universe, imprinted on the sky when the Universe was just 380 000 years old" | R |
| ESA's nine-frequency sky maps, 25 Apr 2013 (esa.int/ESA_Multimedia/Images/2013/04/Planck_all-sky_frequency_maps) | credit "ESA and the Planck Collaboration"; the same dual licence; 1.2 MB; "The Cosmic Microwave Background is most evident in the frequency bands between 70 and 217 GHz" | R |
| 2018 CMB map, equirectangular (sci.esa.int/web/planck/-/60505) | "Copyright ESA/Planck Collaboration"; the caption says it "is unsuitable for scientific analysis"; no oval 2018 page found | R; licence unclear, not recommended |
| Artist's impression with light path (sci.esa.int/web/planck/-/40388), 14 Nov 2006 | credit "ESA/AOES Medialab"; **no licence line**; 800 x 800 px JPG; **whether labels are drawn inside the picture is not verified** | R (page); picture not viewed |
| Cut-away view (sci.esa.int/web/planck/-/44151), 3 Feb 2009; build-up (44149) | "ESA/AOES Medialab"; no licence line; labels unverified | R (page); pictures not viewed |
| Focal plane unit during a test (sci.esa.int/web/planck/-/42812-focal-plane-unit-box), 18 May 2008 | "ESA/Thales"; no licence line; 2816 x 2112 px | R |
| ESA multimedia terms | "Images and videos ... can be used ... for educational, editorial or informational purposes" with "ESA copyright - (c)ESA" credited; no commercial use; derivatives "under the same licence terms" | **S only; the terms page returned 404** |
| ESA's CC BY-SA 3.0 IGO page | reuse, adapt and distribute "without explicit permission"; credit with the licence named (for example "ESA/DLR/FU Berlin, CC BY-SA 3.0 IGO"); derivatives under the same licence; do not imply ESA endorses changes | R (esa.int/Services/Creative_Commons_...) |
| ESA site terms | personal non-commercial use of site material; points to the image terms | R (esa.int/Services/Terms_and_conditions) |
| NASA's media guidelines | already read for Chapter 2 (27 Oct 2026); the NASA Planck page's image credit is not shown | R for the guidelines |

**Reading of the terms (the owner decides):** an unchanged copy of the CMB map or the nine-frequency map, at its original size, with the credit "ESA and the Planck Collaboration, CC BY-SA 3.0 IGO" and a link to the page, is the safest use. Cropping, recolouring or drawing on it would be an adaptation and would have to be shared under the same licence, so the page would not do that: the learner's white guess marks and any labels go in a separate layer drawn over the picture by the page, not in an edited file. ESA's labelled drawings have no licence line; see decision 5 in the specification.

## Links ("Want to know more?"): what was read

| Link | Date shown | Status | What a learner finds |
|---|---|---|---|
| ESA, "Planck and the cosmic microwave background" | 21 Mar 2013 | R, works | what the afterglow is, its temperature, when it was released |
| ESA, "Planck in a nutshell" (esa.int/Science_Exploration/Space_Science/Planck_in_a_nutshell; the URL under /Planck/ is 404) | 31 Dec 2003 | R, works | launch, orbit at L2, the telescope, nine bands |
| ESA, "Sophisticated spacecraft" | 8 May 2008 | R | how Planck was kept cold, and why |
| ESA, "Coolest spacecraft ever in orbit around L2" | no date captured | R | passive and active cooling, 0.1 K |
| ESA, "Planck reveals an almost perfect Universe" | 21 Mar 2013 | R | the first results |
| ESA, "Last command sent to ESA's Planck space telescope" | no date captured | R | how the mission ended |
| Planck US Data Center, High Frequency Instrument (planck.ipac.caltech.edu) | none shown | R | what a bolometer is, 0.1 K |
| NASA LAMBDA, "microwaves" history page | none shown | R | the afterglow, z about 1100 |
| NIST, Wien displacement law constant | CODATA 2022 | R | the constant, exact |
| arXiv 1807.06209 and 1807.06205 (Planck 2018 papers VI and I) | 2018 and 2021 | R (abstracts) | the final results |
| ESA, "Max Planck, originator of quantum theory" | 12 Aug 2012 | R | who Planck was |
| NASA's Planck page | 26 Oct 2023 | R, thin | a short summary |
| ESA's Planck overview and mission pages (esa.int/.../Planck_overview, .../Planck) | | 404 | not linked |
| NASA Imagine the Universe, cosmic microwave background (imagine.gsfc.nasa.gov/science/toolbox/cmb.html) | | 404 | not linked |
| Planck Legacy Archive (pla.esac.esa.int) | | loads, but returned only "Loading..." | not linked until read |
| ESA's 2013 first-results press release | | not found as a separate page; the "almost perfect Universe" page is the match | |

## Gaps (CLAUDE.md section 29 rule 3(c)), to carry to the status entry

1. ~~A plain official page on Wien's law.~~ **Closed in the addendum:** ESA Education's "Blackbody radiation" and NASA GSFC's "Radiation Laws" were read.
2. The peak of a 2.7 K glow (about 1 mm, 160 GHz) is calculated here, not stated by any page, though ESA says the wavelength "has grown ... to roughly 1 millimetre".
3. The mirror material, the individual band wavelengths, the micro-kelvin sensitivity, the 20 K sorption cooler, the data downlink and the present state of the archive: not found. The page says none of them.
4. The "legacy release" wording for the 2018 data (PR3) and the NPIPE (2020) reprocessing: only the papers and the NPIPE page were read.
5. The name's blackbody reason (search snippet only): left out.
6. A published microwave range (1 mm to 1 m), snippet only: the page may say "about a millimetre" for this glow and give no range, or use the instrument ranges that ESA states.

## Where pages disagree (the page must say so, not choose silently)

- The afterglow's temperature: 2.726 K (ESA), 2.72548 +/- 0.00057 K (Fixsen 2009), 2.7260 +/- 0.0013 K (a WMAP-calibrated recalibration in the same abstract), "2.7 K" (rounded, several pages). The page uses 2.725 K for its sums and shows the others.
- HFI's lower frequency: 83 GHz (fact sheet) or 84 GHz (Instruments page).
- Mass: about 1,900 kg or 1,912 kg.
- "How cold is the cold part": about 50 K (-223 C), about -230 C, a baffle at 42.3 K, a primary mirror at 35.9 K. These are different parts or different times; the page must name the part.
- The 2013 results (67.15 km/s/Mpc, 13.82 billion years) against the 2018 results (67.4 km/s/Mpc); 2018's age and composition were not read, so no comparison is drawn beyond the Hubble constant.
- The mission's planned end (fact sheet: "end 2011" and "mid-2013") against what happened (HFI January 2012, LFI 3 October 2013, final command 23 October 2013): the page uses what happened.

## Not fetched (suggested for the build steps)

NIST pages for the Planck constant and the h/k ratio; the ESA Planck "payload", "scanning strategy" and "orbit" pages (404 or not found); cosmos.esa.int/web/planck; the ESA Bulletin 138 PDF and fact sheet text for the name; the labelled drawings themselves (view them, to learn whether they carry printed labels); Planck's own published temperature-difference figures (the 1-in-100,000 comes only from ESA and LAMBDA pages); the Planck Legacy Archive's "PR3" and "PR4" pages.

## Addendum, 2026-12-21 (second pass): gaps closed or narrowed

A fourth agent searched the gaps; the agent's summaries are marked as before, and three items were checked by the main session on the raw page or file.

| Item | Result | Source | Status |
|---|---|---|---|
| **Plain page: a hotter body glows at shorter waves (gap 1, now closed)** | "the hotter an object, the shorter the wavelength of its peak emission"; the hottest stars (10,000 K or more) emit mostly in the ultraviolet, the Sun (about 6,000 K) mostly in visible light, cooler stars mostly in the infrared; Wien's law given as "lambda_max T = 2.898 x 10^-3 m K" | ESA Education, "Blackbody radiation" (sci.esa.int/web/education/-/48986-blackbody-radiation; last update 1 Sep 2019) | R |
| A second one | "The cooler the object, the longer the wavelength at which most of the radiation is emitted"; curves for 12,000, 6,000 and 3,000 K | NASA GSFC, "Radiation Laws" (asd.gsfc.nasa.gov/archive/mwmw/mmw_bbody.html; last updated 8 Feb 2018) | R. A university-era NASA archive page, plain but dated |
| NASA Imagine the Universe, electromagnetic spectrum | no temperature statement | imagine.gsfc.nasa.gov/science/toolbox/emspectrum1.html | R (nothing useful) |
| **Planck constant** | h = 6.626 070 15 x 10^-34 J/Hz, "(exact)", 2022 CODATA. The h/k page id (`hkhz`) returned no value; h/k is worked out from the two exact constants (4.799 x 10^-11 K s) | NIST, physics.nist.gov/cgi-bin/cuu/Value?h (read raw by the main session) | R |
| **Wien constants, raw check** | b = 2.897 771 955... x 10^-3 m K and 5.878 925 757... x 10^10 Hz/K, both "(exact)" | NIST ?bwien and ?bpwien (read raw by the main session) | R |
| **Microwave range (gap 6)** | still no definition. NASA's page gives only examples (a 12 cm oven wave; C-band 5.7 cm; L-band 20 cm). **ESA's nutshell says Planck's nine bands run "from one centimetre to one third of a millimetre, corresponding to a range of wavelengths from microwaves to the very-far-infrared"**: so Planck's top bands are far-infrared, not only microwaves, and the page must not call every Planck band a microwave | ESA, "Planck in a nutshell" (31 Dec 2003); NASA microwaves page (3 Aug 2023) | R |
| **Band centres** | HFI 100, 143, 217, 353, 545 and 857 GHz; LFI 30, 44 and 70 GHz | wiki.cosmos.esa.int/planckpla/index.php/Frequency_Maps (no date) | R (the agent's summary mislabelled the HFI group as "nine"; six plus three is nine) |
| **Number of surveys (settled)** | "The mission's original target was to complete two whole surveys of the sky but, in the end, Planck completed five full-sky surveys with both instruments. Moreover, by mid-August, LFI had completed its eighth survey" | ESA, "Last command sent to ESA's Planck space telescope", read raw by the main session on 2026-12-21 (HTTP 200) | R. The 15-month plan "to survey the whole sky twice over" is the nutshell's. No official "about six" was found |
| **Name** | "originally named COBRAS/SAMBA, was renamed on approval of the mission in 1996 in honour of the German scientist Max Planck (1858-1947)"; "Named after the German Nobel laureate Max Planck (1858-1947)". Neither says blackbody or quantum theory | fact sheet (1 Sep 2019); nutshell (31 Dec 2003) | R. The blackbody reason is still a snippet only: left out |
| **L2 distance** | "around 1.5 million km from Earth" (fact sheet); "L2 is located 1.5 million km from Earth" (nutshell) | both | R |
| **Data releases** | "PR3 in 2018", "PR4 (NPIPE) in 2020"; "the so-called 'Planck Legacy Release' is a combination of PR1+PR2+PR3 products that have been tagged as 'Legacy'". No ESA wording calls PR3 "final" (a search snippet from another site does); no dated statement that the archive is online in 2026 | wiki.cosmos.esa.int/planck-legacy-archive/ | R for the quotes; the "final" wording is S |
| **ESA's drawing: labels (gap, now answered)** | **The picture has no printed labels.** The main session downloaded the 800 x 800 JPEG (`sci.esa.int/documents/34222/35279/1567218231524-Planck-Instruments-lightpath.jpg`), confirmed it is a real JPEG, and viewed it: a dark rendering of the spacecraft with the baffle removed, the three silver V-groove shields, the service module, the focal plane box and a translucent light path, and **no text at all** | the file itself; caption on sci.esa.int/web/planck/-/40388 | viewed |
| **ESA image terms (gap 3a, still open)** | every candidate URL returned 404 when fetched (the main session confirmed `ESA_Multimedia/Terms_and_Conditions` and `ESA_Multimedia/Copyright_Notice_Images`); only the general site terms load (200). The educational-use wording is a search snippet: "can be used, reproduced, broadcasted and publicly performed for educational, editorial or informational purposes ... free of charge and without requesting a separate authorisation from ESA"; credit "Photo: (c)ESA; Image: ESA/NASA - SOHO/LASCO" style; no use that implies endorsement | search snippet of the ESA multimedia terms | S only |
| **"ESA Standard Licence" (gap 3c)** | no page read names it or says what it requires | | gap |

### What this changes in the specification

1. **A labelled drawing must be our own, or ESA's picture with our own labels drawn over it.** ESA's picture has no labels. An overlay drawn by the page over an unchanged picture is not an edit of the file, but ESA's drawings have no licence line and the terms page cannot be read, so the safer course is a schematic drawn for this page from the sourced layout (the Chandra pattern allows it: "or, if none exists, one we draw and say so"), with a link to ESA's picture. Decision 5.
2. **The page must not call the whole instrument a "microwave telescope".** ESA says Planck's nine bands run "from microwaves to the very-far-infrared". The afterglow is the microwave part; the highest bands (545 and 857 GHz) look at dust.
3. **Five surveys is now sourced.** Wien's law has two official plain pages, so gap 1 is closed. The Planck constant is read.
4. **Still open:** the ESA image terms and "ESA Standard Licence" wording (only the unchanged CC BY-SA maps rest on a page that was read: the licence is printed on the image pages and on ESA's CC BY-SA page); the microwave definition; the blackbody reason for the name; PR3 "final"; the archive's present state; the mirror material; the data downlink.

## Addendum, 2026-12-21 (build step 2): two findings from reading the pages while choosing links

| Item | Result | Source | Status |
|---|---|---|---|
| **A third value for the release time** | ESA Education's "Blackbody radiation" says the afterglow was released "just 400,000 years after" the Big Bang and gives its temperature now as "~2.7 K"; ESA's "Planck and the cosmic microwave background" and its nutshell say 380,000 years. The page uses 380,000 years (ESA's Planck pages and NASA LAMBDA) and does not repeat 400,000 | sci.esa.int/web/education/-/48986-blackbody-radiation (1 Sep 2019), read raw by the main session | R |
| **"Planck in a nutshell" is a pre-launch page** | It speaks in the future tense ("will carry", "Status: In operation") and says the instruments operate "at temperatures close to absolute zero" (no number). The page takes launched facts from the fact sheet and uses the nutshell only for the nine bands and the L2 distance; it is linked only after the run | esa.int/.../Planck_in_a_nutshell, read raw by the main session | R |
| **NASA GSFC "Radiation Laws"** | no mention of Planck or the afterglow; its curves are for 12,000, 6,000 and 3,000 K; safe to link before the run | asd.gsfc.nasa.gov/archive/mwmw/mmw_bbody.html (last updated 8 Feb 2018), read raw | R |

## Addendum, 2026-12-21 (build step 7): the field guide's sources, read raw

| Item | Result | Source | Status |
|---|---|---|---|
| **2013 first results** | "The data imply that the age of the Universe is 13.82 billion years"; Hubble constant "67.15 kilometres per second per megaparsec ... significantly less than the current standard value in astronomy"; "Normal matter ... contributes just 4.9% of the mass/energy density of the Universe. Dark matter ... makes up 26.8%"; dark energy "accounts for less than previously"; an asymmetry between opposite hemispheres and a cold spot "much larger than expected", both hinted at by "Planck's predecessor, NASA's WMAP mission". **68.3 percent for dark energy was not seen on the page** | esa.int/.../Planck_reveals_an_almost_perfect_Universe, read raw | R |
| **Planck CMB picture** | credit "ESA and the Planck Collaboration"; licence "CC BY-SA 3.0 IGO or ESA Standard Licence"; source file 2.3 MB; downloaded, JPEG, 1920 x 960 pixels, viewed | esa.int/ESA_Multimedia/Images/2013/03/Planck_CMB (21 Mar 2013), read raw | R, viewed |
| **Nine-frequency picture** | the same credit and licence; 1.2 MB, 1920 x 1256 pixels, viewed; it contains the Planck and ESA logos and the labels 30, 44, 70, 100, 143, 217, 353, 545 and 857 GHz; caption: CMB "most evident in the frequency bands between 70 and 217 GHz"; the lowest frequencies "polluted" by radio emission from the Milky Way; the highest "influenced by foreground emission from interstellar dust" | esa.int/ESA_Multimedia/Images/2013/04/Planck_all-sky_frequency_maps (25 Apr 2013), read raw | R, viewed |
| **Reuse** | ESA's CC BY-SA 3.0 IGO page (read in the images pass): reuse and adaptation allowed with the credit and the licence named; adaptations under the same licence. The pictures are used unchanged, with the licence named in the credit. The "ESA Standard Licence" wording is still unread | esa.int/Services/Creative_Commons_... | R / gap for the Standard Licence |
| **The 2018 values** | H0 = 67.4 +/- 0.5, matter density 0.315 +/- 0.007, sigma8 0.811 +/- 0.006 (paper VI abstract); "five of six parameters determined to better than 1%" (Overview abstract, summarised). The 2018 age and composition were not read | arxiv.org/abs/1807.06209 and 1807.06205 | R (abstracts) |
| **Two peaks of a glow** | per unit wavelength, b = 2.897 771 955... x 10^-3 m K gives 1.063 mm (282 GHz) for 2.725 K; per unit frequency, 5.878 925 757... x 10^10 Hz/K gives 160.2 GHz; both exact NIST constants. No official page states either for the afterglow; ESA says the waves are "roughly 1 millimetre" and the maps' caption says the afterglow is most evident between 70 and 217 GHz | NIST (read raw); ESA | R; the peaks are this page's own sums |

Gaps carried: the "ESA Standard Licence" wording; the 2013 dark-energy percentage as the page prints it; the 2018 age and composition; how LFI's receivers cope with their own glow; the present state of the Planck Legacy Archive; the mirror material and the data downlink.
