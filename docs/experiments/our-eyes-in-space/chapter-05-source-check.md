# Our Eyes in Space, Chapter 5 (TESS): source check

Read on 2026-12-22 by three research agents (spacecraft and mission; the transit method and what a transit tells us; images, licences and links), each through a tool that **summarises** pages, so quotations are close, not exact, and every line that will be printed for the learner must be re-checked on its page before the wording is approved (§28.6). "R" means the page was fetched and read; "S" means a search snippet only (never a source); "gap" means not found. **Nothing here is approved.**

## Five things the owner should know first

1. **No plain-language NASA page states the depth rule.** The official wording is on two other pages: the NASA Exoplanet Archive ("The predicted transit depth, δ, is given by the ratio of the projected area of the planet to that of the star", "How Predicted Observables for Exoplanets are Calculated", last updated 2 Nov 2016; and "δcalc = Rp² / R*²", Transit Algorithms, 15 Jan 2020) and ESA's Hack an Exoplanet ("the ratio of the area of the planet's disc and the area of the star's disc"). The chapter would credit those two and say that no plain NASA page was found (§29 rule 3(c)).
2. **No official page read gives "Jupiter dims the Sun by about 1 percent" or "Earth by about 0.01 percent".** Those percentages are **calculated here** from NASA's radii (Sun 695,700 km; Jupiter 71,492 km equatorial; Earth 6,378.137 km equatorial): Jupiter 1.056 percent, Earth **0.0084** percent (84 parts per million), which is "about 0.01 percent" only roughly. Using volumetric mean radii (Jupiter 69,911 km; Earth 6,371.000 km) gives 1.01 and 0.0084 percent.
3. **Pages disagree** on the launch date (NASA 18 April 2018; MIT 20 April 2018), the cameras' combined field (24 × 96 degrees, NASA; 24 × 90, MIT), and the share of sky surveyed (85 percent, NASA 2018 release and HEASARC; about 75 percent, NASA's 2020 mosaics page). The page would show both and take no side.
4. **A sector's length is not stated as 27.4 days on any page read.** Pages say "at least 27 days", "27 days" and "two 13.7-day orbits per sector". 2 × 13.7 = 27.4 is this page's own sum.
5. **No official page read says how many transits are needed to call a candidate real, how long a typical transit lasts, how precisely TESS measures brightness, or why only some planets are seen to transit.** The chapter would show how many dips fall in one sector for a chosen period (a count from the page's own sum) and would not say how many are enough.

## The mission and the spacecraft

| Fact | Value (as relayed) | Source (page, date shown) | Status |
|---|---|---|---|
| Launch | 18 April 2018, a SpaceX Falcon 9, from Cape Canaveral Air Force Station (the site is on HEASARC's page only). **MIT's page says 20 April 2018** | heasarc.gsfc.nasa.gov/docs/tess/what-is-tess.html (© 2026); nasa.gov/reference/the-transiting-exoplanet-survey-satellite/ (7 Mar 2023); science.nasa.gov/mission/tess/ (15 Dec 2026); tess.mit.edu/tess-spacecraft (no date) | R (the disagreement is MIT's) |
| Lead | "a NASA Astrophysics Explorer mission led and operated by MIT and managed by Goddard"; PI Dr G. Ricker, MIT; partners MIT, the Kavli Institute, Goddard and MIT's Lincoln Laboratory | nasa.gov reference page; science.gsfc.nasa.gov/astrophysics/projects/388/ | R (the lead line S in one place) |
| Orbit | "elliptical high Earth orbit"; perigee and apogee "17 Earth radii and 59 Earth radii"; period "~13.7 day"; "a 2:1 resonance with the moon" (two orbits for every one of the Moon's); "will remain stable for several decades". **Why this orbit was chosen: not on any page read** | HEASARC what-is-tess; tess.mit.edu/tess-spacecraft; tess.mit.edu/science | R; the reason = gap |
| Downlink | "downlinked every 13.7 days at orbit perigee" | HEASARC "telescope_information" (© 2026) | R |
| Size and mass | "362-kilogram", "3.9 × 1.2 × 1.5 meters when fully deployed" | a search snippet; the page was not identified | **S only: not used** |
| Cameras | four identical wide-field cameras; "10.5 cm diameter entrance pupil and a focal ratio f/1.4"; "seven lenses mounted into two separate aluminum barrels" (MIT: "about 10 cm"); each camera "24 × 24 degrees" | HEASARC telescope_information; tess.mit.edu/tess-spacecraft | R |
| Field of view, all four | **24 × 96 degrees** ("known as an observing sector", HEASARC; "24° × 96° sector", NASA reference page) **or 24 × 90** (MIT mission-overview and science pages). 4 × 24 = 96 | as listed | R; **pages disagree** |
| Detectors | each camera's CCD array is four back-illuminated CCDs, each "2048 × 2048 imaging array" (16 CCDs in all is arithmetic, not stated); "192 megapixels" (Goddard); "stable −75 degrees C operation of the CCDs" | HEASARC; tess.mit.edu; science.gsfc.nasa.gov/astrophysics/projects/388/ | R |
| Light | "600 - 1000 nm", "centered on the traditional Cousins I-band" (HEASARC); "red-optical" (MIT); NASA's mission page says only "visible light" | HEASARC telescope_information; MIT | R |
| Sectors | 26 sectors (13 per hemisphere), each 24 × 96 degrees, "at least 27 days" each; south in year 1, north in year 2; "Two 13.7 day orbits per observation sector". **27.4 days is not stated** | nasa.gov reference page; HEASARC; asd.gsfc.nasa.gov/archive/tess/overview.html | R; 27.4 = this page's own sum |
| Overlap | "Sectors overlap at ecliptic poles for sensitivity to smaller and longer period planets" | asd.gsfc.nasa.gov/archive/tess/overview.html (undated, pre-launch) | R. "Continuous viewing zone" is S only |
| Sky covered | "performs a photometric survey over 85% of the sky" (HEASARC); "85 percent" (2018 release); **about 75 percent** (2020 mosaics page); "96 sectors" between April 2018 and September 2025 | HEASARC; science.nasa.gov/svs pages | R; **pages differ** |
| Cadence | prime mission 2-minute "postage stamps" and full-frame images "returned every 200 seconds" (MIT); later 20-second mode and 10-minute or 200-second full-frame images (HEASARC). MIT's science page also says "2 second", **probably a slip: not used** | HEASARC; tess.mit.edu/mission-overview | R |
| Mission stages | "two-year prime mission will end in July 2020"; first extended mission "approximately two years ending in September 2022"; second extended mission "adding 3 years"; NASA's page (15 Dec 2026): "Currently on extended mission (second extended mission completed as of September 2025)". **Third extension's dates and status: not on any page read** | HEASARC (anniversary page, 16 Apr 2020; what-is-tess); science.nasa.gov/mission/tess/ | R; third extension = gap |
| Current sector | "TESS is in Orbit 229, Sector 109. Sector 110 begins on October 31, 2026." | heasarc.gsfc.nasa.gov/docs/tess/sector.html (live page) | R |
| Data | SPOC at NASA Ames makes the data products; archived at MAST | HEASARC what-is-tess | R |
| Design goals (pre-launch) | "200,000 of the brightest stars near the sun", "400 times larger" sky area than Kepler, "approximately 300 … Earth-sized and super-Earth-sized" planets expected | nasa.gov reference page (2023, pre-launch wording) | R |

## Counts and results

| Fact | Value | Source | Status |
|---|---|---|---|
| NASA, as of 9 Sep 2025 | 679 confirmed planets and 5,165 candidates; "over 6,270" confirmed planets from all missions; "Over the last eight years, TESS has become a fire hose of exoplanet science" (Rebekah Hounsell) | science.nasa.gov/missions/tess/nasas-planet-hunting-tess-reveals-dazzling-night-sky/ (13 May 2026) | R |
| NASA mission page | "Nearly 6,000 colored dots … confirmed or candidate exoplanets … as of September 2025" | science.nasa.gov/mission/tess/ (15 Dec 2026) | R |
| Exoplanet Archive, 8 Oct 2026 | "1,000 planets have been discovered with data from … TESS", "4,823 TESS Project Candidates waiting to be confirmed", 6,445 confirmed planets from all missions | exoplanetarchive.ipac.caltech.edu/docs/exonews_archive.html; heasarc.gsfc.nasa.gov/docs/tess/tess-reaches-1000-confirmed-exoplanets.html | R |
| Exoplanet Archive counts page | 1,031 confirmed TESS planets, 8,183 TESS Project Candidates, 4,796 not yet confirmed (no date on the page) | exoplanetarchive.ipac.caltech.edu/docs/counts_detail.html | R; **undated and unlike the 8 Oct figures: not used** |
| What a TOI is | "TESS Objects of Interest", "consisting primarily of planetary candidates", also "previously known transiting planets and false positives"; disposition codes PC (planetary candidate), CP (confirmed planet), KP (known planet), FP (false positive), APC (ambiguous) | exoplanetarchive.ipac.caltech.edu/docs/TESSMission.html (22 Sep 2025); API_TOI_columns.html | R |
| Follow-up | "this community has dedicated tens of thousands of hours to follow-up observations" using "photometry, spectroscopy, high-resolution imaging, and precise radial-velocity measurements to turn distant signals into confirmed worlds" | HEASARC "TESS reaches 1000 confirmed exoplanets" (8 Oct 2026) | R |
| TOI-700 | "first Earth-size planet in its star's habitable zone"; M dwarf "just over 100 light-years away", constellation Dorado; b "almost exactly Earth-size", "every 10 days"; c "2.6 times larger than Earth", "every 16 days"; d "20% larger than Earth", "orbits every 37 days", "86% of the energy that the Sun provides to Earth"; "a prime candidate for precise mass measurements" | nasa.gov/universe/nasa-planet-hunter-finds-its-1st-earth-size-habitable-zone-world/ (7 Jan 2020) | R. The star's radius is **not** on the page |
| TOI-1338 b | "first circumbinary planetary system" for TESS, 2019 | HEASARC anniversary page (16 Apr 2020) | R |
| TOI-791 b and c ("puffiest") | about 3.0 and 5.9 percent of Jupiter's mass; orbits 139 and 232 days; star about 1,113 light-years away | science.nasa.gov/missions/tess/nasas-tess-mission-reveals-the-puffiest-planets-ever-found/ (24 Jun 2026) | R (one summary; **not used until re-read**) |
| TOI-270, LHS 3844 b, Pi Mensae c | not read | snippets only | S / gap: not used |

## The transit method and the numbers behind it

| Fact | Value | Source | Status |
|---|---|---|---|
| NASA, TESS | "TESS stares at patches of the sky, watching for dips in starlight caused by orbiting planets, an event called a transit — the detection method that gave TESS its name." | science.nasa.gov/exoplanets/ | R |
| NASA, transit (plain) | "What's a transit?": a planet crossing its star dims the light, and the dip tells about the planet's size and orbit; has a TRAPPIST animation, no light-curve diagram | science.nasa.gov/exoplanets/whats-a-transit (8 Nov 2024); spaceplace.nasa.gov/transits/en/ (29 Mar 2024) | R |
| NASA, orbit size | the orbit follows from "the period (how long it takes the planet to circle once around the star) and the mass of the star" | science.nasa.gov/exoplanets/how-we-find-and-characterize/ (14 Sep 2026) | R |
| Depth rule (official wording) | see "Five things", point 1: area ratio (Archive "How Predicted Observables…"; ESA Hack an Exoplanet, "depth (%) ≈ [π·Rp² / π·Rs²]·100"; Archive "Transit Algorithms", Rp²/R*²) | exoplanetarchive.ipac.caltech.edu/docs/poet_calculations.html, /transit/transit_algorithms.html; hackanexoplanet.esa.int/challenges-size/ | R |
| Archive's wording for depth | "The size of the relative flux decrement caused by the orbiting body transiting in front of the star." (and transit duration: "from the moment the planet begins to cross the stellar limb to the moment the planet finishes crossing") | exoplanetarchive.ipac.caltech.edu/docs/API_TOI_columns.html (22 Sep 2025) | R |
| Radii | Sun 695,700 km (volumetric mean, the only radius listed); Jupiter 71,492 km (equatorial, 1 bar) and 69,911 km (volumetric mean); Earth 6,378.137 km (equatorial) and 6,371.000 km (volumetric mean); Jupiter's diameter 11.21 times Earth's | nssdc.gsfc.nasa.gov/planetary/factsheet/ (sunfact, jupiterfact, earthfact, planet_table_ratio) (May to Nov 2024) | R |
| Jupiter about 1 percent, Earth about 0.01 percent | **no official page read** (a snippet attributed to a NASA technical paper on Kepler, unconfirmed) | — | gap (see point 2) |
| Alignment, how many transits, how long, TESS's brightness precision | **no official page read** | — | gap (see point 5) |
| Habitable zone | "The distance from a star at which liquid water could exist on orbiting planets' surfaces." | science.nasa.gov/exoplanets/habitable-zone/ (3 Sep 2025) | R |
| Exoplanet | "any planet beyond our solar system. Most of them orbit other stars, but some free-floating exoplanets, called rogue planets, are untethered to any star." | science.nasa.gov/exoplanets/ ; /what-is-an-exoplanet/ (18 May 2026) | R |
| Paper | Ricker, Winn, Vanderspek, Latham et al., "The Transiting Exoplanet Survey Satellite", J. Astron. Telesc. Instrum. Syst. 1(1), 014003 (2015), arXiv:1406.0151 (submitted 1 Jun 2014; v3 28 Oct 2014): "will search for planets transiting bright and nearby stars", about 200,000 main-sequence dwarf stars | arxiv.org/abs/1406.0151 | R |

## Images and licences

| Candidate | Credit and usage as shown | Date | Labels? | Status |
|---|---|---|---|---|
| **"TESS Reveals Dazzling Night Sky"** (science.nasa.gov/svs/tess-reveals-dazzling-night-sky, SVS 14985): an all-sky map with confirmed planets (blue) and candidates (orange) | "NASA/MIT/TESS and Veselin Kostov (University of Maryland College Park)"; no usage line on the page (a summary said "public use with appropriate attribution": a paraphrase, not a quote) | 13 May 2026 | markers and a key | R |
| "TESS Artist Concept Images" (science.nasa.gov/svs/tess-artist-concept-images): the spacecraft, and with an M dwarf and a lava planet | "Scientific Visualization Studio, NASA's Goddard Space Flight Center", designer Britt Griswold (Maslow Media Group); no usage line | 22 Sep 2017 | no printed labels | R |
| "NASA's TESS Presents Panorama of Southern Sky" | "NASA/MIT/TESS and Ethan Kruse (USRA)"; "Public domain NASA material" (the summary's wording) | 5 Nov 2019 | unclear | R |
| "TESS Northern and Southern Mosaics" | "NASA/MIT/TESS and Ethan Kruse (USRA)"; "Standard NASA media usage guidelines apply" (summary's wording) | 5 Oct 2020 | captioned: Milky Way and ecliptic marked | R |
| "NASA's TESS Releases First Science Image" | "NASA/MIT/TESS"; no usage line | 17 Sep 2018 | unclear | R |
| Transit light curve | **no clearly labelled NASA dip diagram found**; Space Place's "What Is a Transit?" has a brightness graph, labelling unconfirmed | 29 Mar 2024 | ? | gap: the dip would be drawn by this page |
| Labelled spacecraft diagram | **none found** | — | — | gap: the labelled drawing would be this page's |

**NASA's media guidelines** (nasa.gov/nasa-brand-center/images-and-media/, page dated 27 Oct 2026, R): NASA content "generally [is] not subject to copyright in the United States"; "NASA should be acknowledged as the source of the material"; use "for educational or informational purposes, including … Internet Web pages" is allowed; the NASA insignia and logotypes "are not in the public domain"; third-party images carry the holder's name. No SVS image page gives its own licence line, so the credit is shown as printed and the guidelines are linked. The images have **not** been downloaded or viewed.

## "Want to know more?" candidates

| Link | What the learner finds | Status |
|---|---|---|
| science.nasa.gov/exoplanets/whats-a-transit (8 Nov 2024) | NASA's plain explanation of a transit | R |
| spaceplace.nasa.gov/transits/en/ (29 Mar 2024) | a kid-level "What Is a Transit?" with a brightness graph | R |
| science.nasa.gov/exoplanets/what-is-an-exoplanet/ (18 May 2026) | what an exoplanet is | R |
| science.nasa.gov/exoplanets/how-we-find-and-characterize/ (14 Sep 2026) | how planets are found, with the TESS dip | R |
| science.nasa.gov/mission/tess/ (15 Dec 2026) | NASA's TESS home page | R |
| heasarc.gsfc.nasa.gov/docs/tess/what-is-tess.html; /sector.html | the TESS Science Support Center's overview and sector pages | R |
| tess.mit.edu | MIT's TESS site | R |
| exoplanetarchive.ipac.caltech.edu/docs/poet_calculations.html and ESA's hackanexoplanet.esa.int/challenges-size/ | the official wording of the depth rule | R |
| science.nasa.gov/svs/tess-reveals-dazzling-night-sky (13 May 2026) | the all-sky map | R |
| heasarc.gsfc.nasa.gov/docs/tess/tess-reaches-1000-confirmed-exoplanets.html (8 Oct 2026) | the 1,000-planet milestone and the follow-up network | R |
| nasa.gov/universe/nasa-planet-hunter-finds-its-1st-earth-size-habitable-zone-world/ (7 Jan 2020) | TOI-700 | R |
| arxiv.org/abs/1406.0151 | the TESS paper | R |
| nssdc.gsfc.nasa.gov/planetary/factsheet/ (Sun, Jupiter, Earth) | the radii | R |
| science.nasa.gov/exoplanets/habitable-zone/ (3 Sep 2025) | the habitable zone | R |

## Errors seen (HTTP 404 or redirect, 2026-12-22)

heasarc.gsfc.nasa.gov/docs/tess/the-spacecraft.html, /observing-strategy.html, /observing.html, /observing-technical.html, /the-tess-science-processing-operations-center.html; science.nasa.gov/exoplanets/transit-method/ and /methods/; esa.int .../Cheops/How_Cheops_works; exoplanets.nasa.gov/resources/2332/what-is-a-transit/ redirects to the exoplanets home page; spacemath.gsfc.nasa.gov did not resolve; two PDFs gave no readable text.

## Gaps to carry into the specification (§29 rule 3(c))

A plain NASA page for the depth rule; Jupiter's and Earth's percentages on a page; why TESS's orbit was chosen; the spacecraft's mass and size; the sector length as 27.4 days; how many transits make a candidate; a typical transit length; why only some orbits are seen to transit; TESS's brightness precision; the third extended mission; TOI-700's star radius; TOI-270; a labelled spacecraft drawing and a labelled transit diagram. The page says nothing about any of them unless it labels the line as the page's own.
