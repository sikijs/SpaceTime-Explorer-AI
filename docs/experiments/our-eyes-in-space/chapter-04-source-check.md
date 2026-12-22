# Our Eyes in Space, Chapter 4 (Gaia): source check

Read on 2026-12-22 by three research agents (spacecraft and mission; science and parallax; images, licences and links), each through a tool that **summarises** pages, so quotations are close, not exact, and every line that will be printed for the learner must be re-checked on its page before the wording is approved (§28.6). "R" means the page was fetched and read; "S" means a search snippet only (never a source); "gap" means not found. **Nothing here is approved.**

## Four things the owner should know first

1. **No official page states the formula d = 1 ÷ p.** ESA's "Cosmic distances" page (15 Aug 2025) defines the parsec in words ("the distance at which the parallax angle is one arcsecond", "3.26 light-years") but gives no formula, and no page read gives a worked example. The chapter's formula is therefore **this page's own consequence of ESA's definition**, labelled as such (§29 rule 3(c) spirit: say what is ours).
2. **ESA's Gaia spacecraft drawings are not reusable as published.** The two drawings read ("Gaia Spacecraft Diagram", ESA/AOES Medialab, 2006; "Gaia spacecraft exploded diagram", ESA/ATG medialab, 2013) show "All rights reserved" or only a credit, and neither is known to carry printed labels. As with Planck, the labelled drawing would be **our own**. The December 2026 data-release pictures do carry "CC BY-SA 3.0 IGO or ESA Standard Licence" and can be reused unchanged.
3. **A figure in the group proposal was wrong:** Gaia's sky scan **precesses about every 63 days**, not "63 degrees" (sci.esa.int, "Gaia: scanning the sky"). The earlier check's DR3 parallax precision (0.02 to 0.03 mas for G < 15) was **not found again on any page read** this time; it is dropped until a page is read.
4. **No official page reports a Gaia test of relativity.** The only page found ("Fundamental physics", sci.esa.int, last updated 1 Sep 2019) states **aims set before launch**: to measure the light-bending parameter γ (general relativity predicts 1) to about 5 × 10⁻⁷. The chapter may say that, as an aim, and nothing more.

## The mission and the spacecraft

| Fact | Value (as relayed) | Source (page, date shown) | Status |
|---|---|---|---|
| Launch | 19 Dec 2013, Soyuz-Fregat. **Launch site not stated** on the pages read | esa.int .../Gaia/Gaia_factsheet (15 Aug 2025) | R; site = gap |
| Orbit | "Lissajous-type orbit around L2" of the Sun-Earth system. **Distance from Earth not stated** on the Gaia pages (1.5 million km for L2 is on Chapter 0's sources) | factsheet; sci.esa.int/web/gaia/-/51976-gaia-scanning-the-sky | R |
| Size | "10 m across, with solar array deployed"; the deployable sunshield about 10.2 m across (diagram caption) | factsheet; sci.esa.int/web/gaia/-/58253 (14 Jun 2013, updated 1 Sep 2019) | R |
| Mass | Factsheet: launch mass 2,030 kg (710 payload + 920 service module + 400 propellant). The sci.esa.int spacecraft page gives 2,029 kg and also "1934 kg", and says "sci.esa.int is under review and not being updated". **Prefer the factsheet** | factsheet; sci.esa.int/web/gaia/-/39993-spacecraft | R (the second page is inconsistent) |
| Two telescopes | Two identical telescopes sharing one focal plane; angle between them (the "basic angle") 106.5°; focal length 35 m | cosmos.esa.int/web/gaia/payload-module; sci.esa.int/web/gaia/-/51976 | R |
| Mirrors | Each of the two primary mirrors 1.45 m × 0.5 m; "ultra-stable silicon-carbide" (SiC) material, and a SiC structure; SiC "provides the dimensional stability necessary for precise astrometric measurements" | sci.esa.int/web/gaia/-/47331-gaia-optical-bench-and-telescopes (1 Jun 2010, updated 1 Sep 2019); cosmos.esa.int/web/gaia/astrometric-instrument | R. The longer reason ("low mass, isotropy, thermo-elastic stability") is **S only** |
| Optical bench | 3 m across, quasi-octagonal | sci.esa.int/web/gaia/-/40440 (10 Dec 2006) | R |
| Focal plane | 106 CCDs, "nearly one billion pixels" (a gigapixel camera), about 1.0 × 0.4 m (the other page: 0.42 × 0.92 m, **pages differ**); passively cooled to about 170 K. Breakdown: 4 wavefront/basic-angle, 14 sky-mapper, 62 astrometric, 14 photometer (BP and RP), 12 radial-velocity (the counts sum to 106) | cosmos.esa.int/web/gaia/focal-plane (no date); factsheet; sci.esa.int 39993 | R |
| Three instruments | **Astrometric**: "precisely determined the positions of stars", gives parallax and proper motion. **Photometric** (BP/RP): two low-resolution spectra, red and blue, giving temperature, mass and composition. **Radial-velocity spectrometer** (RVS): speed along the line of sight from the Doppler shift | esa.int/articles/about-us/directorates/science/gaia/science-instruments (no date) | R |
| Wavelengths | BP 330 to 680 nm, RP 640 to 1,050 nm (R); G-band 330 to 1,050 nm (S, as in `01-source-check.md`: ESA) | focal-plane page; Chapter 0's table | R / S |
| Scanning | Spin period 6 hours; the spin axis 45° from the Sun; the axis **precesses about every 63 days** (not degrees) | sci.esa.int/web/gaia/-/51976-gaia-scanning-the-sky | R |
| Observations per star | "around 70" astrometric and photometric transits over the nominal five years, 40 for the RVS. The FAQ page is partly outdated (it describes the mission as ending in 2019) | cosmos.esa.int/web/gaia/faqs; payload-module | R |
| Magnitude limit | Factsheet and focal-plane page: objects to **magnitude 20**. "G about 20.7" **not found**. DR3 page: G limit about 21, bright limit about 3 | factsheet; cosmos.esa.int/web/gaia/dr3 | R; 20.7 = gap |
| Planned precision | Factsheet: "24 microarcseconds for objects 4000× fainter than the naked-eye limit", "comparable to measuring the diameter of a human hair at a distance of 1000 km" (the same hair comparison is on the Cosmic distances page). A "coin on the Moon" comparison is **not on any ESA page read** | factsheet; esa.int .../Cosmic_distances | R; coin = gap |
| Science observing | 25 or 27 Jul 2014 (**pages differ**: the factsheet says 27, the FAQ and DR4 page 25) to 15 Jan 2025; "more than three trillion observations of two billion stars" | factsheet; esa.int/missions/.../gaia | R |
| Retirement | 27 Mar 2025: a final burn moved it out of L2 into an orbit around the Sun, staying at least 10 million km from Earth for at least a century; instruments switched off one by one | esa.int/Enabling_Support/Operations/Farewell_Gaia!_Spacecraft_operations_come_to_an_end | R for date and orbit; the rest S |

## The parallax method

| Fact | Value | Source | Status |
|---|---|---|---|
| Parallax in plain words | Finger held in front of the face, one eye closed then the other: "Your finger appears to move." "Every 6 months, Earth moves halfway around its orbit." The angle plus the Earth-Sun distance gives the distance by "simple trigonometry". "Even for the nearest stars the amount of apparent movement is tiny: less than one arcsecond." "Even the nearest star is 40 trillion kilometres away." (The page says "in front of your face", not "at arm's length".) | esa.int .../Gaia/Parallax (14 Jun 2013) | R |
| Baseline | ESA: the 6 cm gap between our eyes "expanded to some 300 million kilometres" (the width of Earth's orbit). **"2 AU" is our wording**: the AU is 149,597,870,700 m (sci.esa.int/web/gaia/-/53278, no date; R) | esa.int .../How_does_Gaia_study_the_Milky_Way (15 Aug 2025) | R (the 6 cm text S) |
| Parsec | "equal to 3.26 light-years, or nearly 31 trillion kilometres"; defined as the distance at which the parallax angle is one arcsecond. Light-year "about 9.5 million million kilometres" | esa.int .../Cosmic_distances (15 Aug 2025); NASA science.nasa.gov/universe/cosmic-distances/ (6 Nov 2024): light-year about 9 trillion km, "One parsec is 3.26 light years" | R |
| d = 1 ÷ p | **gap** (see above) | — | gap |
| Arcsecond, milliarcsecond | No official page read defines the arcsecond itself (1/3,600 of a degree). **Plain definition would be ours** | — | gap |
| Nearest star | Proxima Centauri 4.24 light-years (DR4 page). **Its parallax (about 0.77 arcsec) is on no official page read**; calculated here from 4.24 ÷ 3.26 = 1.30 parsecs → 0.77 arcsec | cosmos.esa.int/web/gaia/dr4-stars (2 Dec 2026) | R for 4.24; the parallax = calculated |
| Proxima's sideways speed | DR4 measures it to "±33 cm/s", "better than an average smartphone GPS" | dr4-stars | R |
| First parallaxes | Bessel, Struve and Henderson, late 1830s | sci.esa.int/web/gaia/-/53278 | R |
| Predicted parallax errors (µas) | G = 13: 10 (DR4), 7 (DR5); 14: 14, 10; 15: 22, 16; 16: 35, 25; 17: 59, 42; 18: 107, 75; 19: 211, 149; 20: 462, 325; 20.7: 835, 588. **Predictions made before the releases; the page says "last updated 2022"**, so they are not measured DR4 values | cosmos.esa.int/web/gaia/science-performance | R |
| DR3 / DR4 measured precision | DR3 "0.02 to 0.03 mas" **not found again**; DR4 measured precision **not found**. A snippet says DR4 improves parallax by √2 and proper motion by 2√2 (S, not ESA) | — | gap / S |

## The releases and the results

| Fact | Value | Source | Status |
|---|---|---|---|
| DR1, DR2, EDR3, FPR | 2016; 2018; Dec 2020; 2023 | factsheet; DR3 page | R |
| DR3 | 13 Jun 2022; about 1.81 billion sources (1,811,709,771); 1,467,744,818 with full astrometry (position, parallax, proper motion); radial velocities for 33,812,183; about 10 TB; over 800,000 binaries; 156,000 asteroids; 10 million variable stars | cosmos.esa.int/web/gaia/dr3; esa.int ".../Gaia_sees_strange_stars_in_most_detailed_Milky_Way_survey_to_date" (13 Jun 2022) | R |
| **DR4** | **Released 2 Dec 2026.** 66 months of data (25 Jul 2014 to 20 Jan 2020); about 2.8 billion objects processed, "nearly two billion stars" in the headline map and about 2 billion in the main table; over 400 TB (DR3: about 10 TB); 1.5 trillion observations; more than 400 million variable stars; the first release of the lower-level, observation-by-observation ("epoch") data. **Parallax for "more than 2 billion stars, about 1% of the stars in our Milky Way"** | esa.int/articles/.../gaia-unveils-two-billion-star-map-of-our-galaxy-and-beyond (2 Dec 2026); cosmos.esa.int/web/gaia/dr4-stars, news-2026 | R. **The pages use three counts** ("2.8 billion", "nearly two billion", "more than 2 billion"); the page must say which each is. A cosmos page said 14 Sep 2026 for availability: **unexplained, not used** |
| DR4 new findings | First direct 3D map of the Large Magellanic Cloud's disc from parallax (it is warped); "several thousand possible exoplanets, hundreds as good as confirmed", "the first comprehensive census of temperate giant planets"; **23 new dormant black holes**, 26 in all with BH1 to BH3; heaviest about 37 Suns, nearest about 650 light-years (names BH15 and BH21 are S only) | the press article; esa.int/media/.../gaia-s-new-data-release-reveals-23-dormant-black-holes | R (names S) |
| DR5 | "not before the end of 2030", with all 10.5 years of data | press article; esa.int mission page | R |
| Gaia BH1, BH2, BH3 | BH1 1,560 ly, about 10 Suns (Ophiuchus); BH2 3,800 ly, about 10 Suns (Centaurus), both from DR3's wobble data (30 Mar 2023); BH3 about 33 Suns, announced 16 Apr 2024, the heaviest known in the Milky Way then (Cyg X-1 about 20) | esa.int .../Gaia_discovers_a_new_family_of_black_holes; .../Sleeping_giant_surprises_Gaia_scientists | R (BH3 32.7 ± 0.82 and its distance S) |
| Milky Way history | The disc's warp (ESA: likely the Sagittarius dwarf galaxy, which has "smashed through our galaxy's disc three times"); the Gaia-Sausage-Enceladus merger about 10 billion years ago (about 30,000 oddly moving stars); streams of torn-up galaxies | esa.int/articles/.../gaia-s-decade-of-discoveries... (19 Dec 2023) | R |
| Barnard's Star | moves across the Moon's face in 180 years (proper motion) | How_does_Gaia_study_the_Milky_Way | R |
| Hypervelocity stars, Shakti and Shiva streams | not read | snippets only | S (not used) |

**Papers:** Gaia Collaboration, "The Gaia mission", arXiv:1609.04153 (abs page read; 14 Sep 2016; A&A 595, A1 is from the owner's brief, not on the page); Gaia Collaboration (Vallenari et al.), "Gaia Data Release 3: Summary of the content and survey properties", arXiv:2208.00211, DOI 10.1051/0004-6361/202243940 (abs page read); DR4: arXiv:2612.02808, "Gaia Data Release 4: The Gaia ESA archive", de Bruijne et al., 1 Dec 2026 (read; it is the **archive** paper, not a summary of contents). **A DR4 content-summary paper is a gap.**

## Images and licences

| Candidate | Credit and licence as shown | Date | Labels printed? | Status |
|---|---|---|---|---|
| **DR4 Milky Way in full colour** (esa.int/media/.../the-milky-way-in-full-colour-from-gaia-s-data-release-4) | ESA/Gaia/DPAC; **CC BY-SA 3.0 IGO or ESA Standard Licence** | 2 Dec 2026 | No | R |
| DR4 stars per pixel (.../gaia-data-release-4-stars-per-pixel-of-milky-way) | ESA/Gaia/DPAC (acknowledging Sandro Moreira, Andre Moitinho); same licence line | 2 Dec 2026 | No (check by eye) | R |
| DR4 "You are here in the Milky Way galaxy" (.../you-are-here-in-the-milky-way-galaxy) | ESA/Gaia/DPAC (Stefan Payne-Wardenaar); same licence line | 2 Dec 2026 | Yes, "YOU ARE HERE!" | R. An artist-style picture built with new data: its caption must say so |
| DR4 dormant black holes (.../gaia-s-new-data-release-reveals-23-dormant-black-holes) | ESA/Gaia/DPAC; same licence line | 2 Dec 2026 | not stated | R |
| DR4 extinction map (cosmos.esa.int/web/gaia/dr4-interstellar-medium) | "ESA/Gaia/DPAC - CC BY-SA 3.0 IGO" | 2 Dec 2026 | not stated | R |
| DR3 parallax sky map and animation (cosmos.esa.int/web/gaia/dr3-how-far-away-are-the-stars) | ESA/Gaia/DPAC, CC BY-SA 3.0 IGO (animation by Jos de Bruijne) | 13 Jun 2022 | not stated | R; the individual image pages not checked |
| DR2 "Gaia's sky in colour" (esa.int/media/gaia-s-sky-in-colour) | ESA/Gaia/DPAC; CC BY-SA 3.0 IGO or ESA Standard Licence | 25 Apr 2018 | No | R |
| Parallax diagram (sci.esa.int/web/gaia/-/53278) | ESA/ATG medialab; "Copyright: ESA", **no CC line** | 28 Nov 2013 | not stated | R: **not reusable as shown** |
| Spacecraft drawings (sci.esa.int 40440, 58253) | ESA/AOES Medialab, "All rights reserved"; ESA/ATG medialab, no licence line | 2006; 2013 | unknown | R: **not reusable as shown**; the esa.int multimedia version returned 404 |

**Licence wording.** ESA's CC BY-SA 3.0 IGO page (esa.int/Services/Creative_Commons_Attribution-ShareAlike_3.0_IGO_CC_BY-SA_3.0_IGO_licence, R): reuse "without explicit permission, provided that the content is accompanied by an acknowledgement that the source is duly credited"; give a link to the licence; say if changes were made; adaptations under the same licence. Credit pattern: "ESA/Gaia/DPAC, CC BY-SA 3.0 IGO". ESA's own image-terms pages (Copyright_Notice_Images and others) returned **404**; the "ESA Standard Licence" wording is still **not read** (a snippet says light edits are within CC BY-SA and commercial use needs ESA's authorisation, S only). Same decision as Planck: unchanged copies, the licence named, marks in a separate layer.

## "Want to know more?" candidates (all R unless marked)

| Link | What the learner finds | Status |
|---|---|---|
| esa.int/Science_Exploration/Space_Science/Gaia/Parallax (14 Jun 2013) | The finger-and-eye trick and why even the nearest star shifts by less than an arcsecond | R |
| esa.int/.../Gaia/Cosmic_distances (15 Aug 2025) | What a light-year and a parsec are | R |
| esa.int/.../Gaia/How_does_Gaia_study_the_Milky_Way (15 Aug 2025) | How Gaia stretches the eyes' 6 cm to 300 million km; proper motion and spectra | R |
| cosmos.esa.int/web/gaia/dr3-how-far-away-are-the-stars (13 Jun 2022) | "How far away are the stars?" with the parallax map and animation | R |
| esa.int/articles/.../gaia-unveils-two-billion-star-map-of-our-galaxy-and-beyond (2 Dec 2026) | The newest data release | R |
| esa.int/missions/.../gaia (ESA's Gaia page) | Mission facts and links to ESA's education pages | R |
| cosmos.esa.int/web/gaia/education-materials | Gaia Sky viewer, paper and LEGO models, teacher resources | R |
| cosmos.esa.int/web/gaia/dr4-stories | Twenty stories from the December 2026 release (titles only read) | R (titles) |
| science.nasa.gov/universe/cosmic-distances/ (6 Nov 2024) | NASA's light-year and parsec, with the same 3.26 | R |
| arxiv.org/abs/1609.04153; arxiv.org/abs/2208.00211 | The mission paper; the DR3 summary | R |
| sci.esa.int/web/gaia/-/31446-fundamental-physics (updated 1 Sep 2019) | What Gaia was designed to test about light bending (aims only) | R (said "under review") |
| NASA's Hubble-and-Gaia Hubble-tension page; NASA APOD 27 Apr 2018 | Gaia in the Hubble tension; Gaia's Milky Way | S: **not linked** until fetched |
| kids.esa.int, Little Books of Gaia | Kids' material | S (redirects only): **not linked** until read |

**No dedicated NASA parallax explainer was found.** NASA's Imagine the Universe "Nearest Neighbor Star" (8 Dec 2020, R) describes the six-month method but gives no parsec or number, so ESA's Parallax page is the plain official page for the background idea (§29 rule 3).

## Errors seen (HTTP 404, 2026-12-22)

esa.int/.../Gaia/Gaia_overview; esa.int/Science_Exploration/Space_Science/Gaia (use esa.int/gaia or /missions/.../gaia); esa.int/ESA_Multimedia/Copyright_Notice_Images; .../Terms_and_Conditions; .../Images/2007/01/Transparent_Gaia_spacecraft_diagram; .../Images/2017/06/Gaia_s_all-sky_view.

## Gaps to carry into the specification (§29 rule 3(c))

Launch site; distance of Gaia's orbit from Earth; "G about 20.7"; the formula d = 1 ÷ p; Proxima's parallax; a definition of the arcsecond; DR3's and DR4's measured parallax precision; a "coin on the Moon" comparison; a DR4 content paper; a Gaia relativity result; a labelled, licensed spacecraft drawing; ESA's own image-terms wording. The page says nothing about any of them unless it labels the line as the page's own calculation.
