# Our Eyes in Space — Source Check (searched 2026-12-20)

**Status: DRAFT for the owner's review. Step 4 of the plan (CLAUDE.md §29 rules 3 and 3(c)).**

## How this was done, and its limits

Five research agents searched and fetched official NASA, ESA, STScI and mission pages on 2026-12-20. **Every page was read through a summarising fetch tool, not as raw text**, so quotations are as that tool returned them and must be re-checked against the page before they go into learner-facing wording (§28.6). "Snippet" means search-result text only; a snippet is never a source for the page. No figure below is approved for the learner yet.

## Corrections to the group proposal

1. **Roman has launched** (30 August 2026; at L2 on 8 December 2026). The proposal's "launch pending" is wrong and has been changed. Chapter 8 can now describe a working telescope, with its science starting on 1 January 2027.
2. **The sky's afterglow temperature:** ESA's page gives **2.726 K**, not the 2.725 K in the proposal. 2.725 K was found only in a snippet attributed to COBE. Use 2.726 K with the ESA citation, or "about 2.7 K".
3. **Gaia's Data Release 4 happened on 2 December 2026**, so the "date pending" note is out of date.
4. **Euclid's first big data release (DR1-Foundation) happened on 12 November 2026.**

## Per-telescope facts and sources

Marks: **R** = fetched and read through the summary tool; **S** = search snippet only (do not cite).

### Why go to space (chapter 0)
| Fact | Source | Read |
|---|---|---|
| "Earth's atmosphere stops certain wavelengths of light"; also blur from air, light pollution, serviceability | NASA, "Why Have a Telescope in Space?", science.nasa.gov/mission/hubble/overview/why-have-a-telescope-in-space/ (13 Nov 2026) | R |
| Atmosphere absorbs ultraviolet and X-rays | NASA Goddard "Imagine the Universe" (old page, updated 2014) | R |
| Atmospheric absorption bands, with a chart | NASA Earth Observatory, science.nasa.gov/earth/earth-observatory/remote-sensing (updated Nov 2025); the chart's licence was not stated | R |
| "Atmospheric electromagnetic opacity" chart, vector copy of a NASA image, marked public domain on Wikimedia Commons | commons.wikimedia.org/wiki/File:Atmospheric_electromagnetic_opacity.svg; the original source is not confirmed | R |
| Infrared absorbed by water vapour | **No fetched official page.** Snippet only | S |
| Numeric transmission dataset | **None found.** Only charts | — |

**Gap (§29 3(c)):** no official numeric dataset. Chapter 0 should use a labelled schematic and say so.

### Hubble (chapter 1)
| Fact | Value | Source | Read |
|---|---|---|---|
| Launch | 24 April 1990 | science.nasa.gov/mission/hubble/ (16 Dec 2026); hst-docs.stsci.edu/hstos | R |
| Mirror | 2.4 m (94.5 in) | science.nasa.gov/mission/hubble/overview/ | R |
| Orbit | about 483 km (NASA), 480 km (STScI, Dec 2025); 28.5° inclination | same, and NASA FAQ | R |
| Light | ultraviolet to near-infrared, 115 to 2,500 nm | NASA overview | R |
| Instruments | ACS, COS, STIS, WFC3 operating | STScI, Dec 2025 | R |
| Gyros | two working; reduced-gyro mode since June 2024; STScI says 90% chance of at least one gyro through 2030 | STScI, **Dec 2025, the newest found** | R |
| Re-entry | mid-2033 (STScI) to 2033-2034 (NASA, Oct 2026) | as cited | R |
| Servicing | NASA request for information, 29 Oct 2026, closed 30 Nov 2026; no decision seen | science.nasa.gov/missions/hubble/nasa-explores-potential-commercial-servicing-for-hubble-telescope/ | R |
| H0 | 73.04 ± 1.04 km/s/Mpc (SH0ES, Riess et al., ApJ Letters 934 L7); NASA release (May 2022) says 73 ± 1 against 67.5 from the afterglow | arxiv.org/abs/2112.04510; NASA release | R |
| Image terms | NASA: generally not copyrighted, credit NASA. ESA/Hubble: CC BY 4.0 | NASA brand centre (R); esahubble.org/copyright/ returned **403, snippet only** | R / S |

### Chandra (chapter 2)
| Fact | Value | Source | Read |
|---|---|---|---|
| Launch | 23 July 1999 | chandra.harvard.edu/about/specs.html | R |
| Mirrors | four nested pairs; X-rays "ricochet" at grazing angles; 1.2 m outer diameter; focal length 10 m | chandra.harvard.edu/about/telescope_system.html, specs.html | R |
| Orbit | 10,000 × 140,161 km (specs page) against 139,000 km (about page): **disagree**; say "about 140,000 km" | as cited | R |
| Energy range | instrument ranges only (ACIS 0.2 to 10 keV); no telescope-wide figure | specs.html | R |
| Why space | "The Earth's atmosphere absorbs x-rays" | chandra.harvard.edu/edu/chandra101.html | R |
| Status | "Active Mission" (NASA page, 14 Apr 2026) | science.nasa.gov/mission/chandra | R |
| Funding | The only source read was a Planetary Society article (14 May 2026) about a House committee bill; not enacted law, not an official NASA source. **Say only "its funding is being debated", dated, or omit.** *Update 2026-12-21: the sentence was removed from Chapter 0's table, because on a second search no official NASA or Chandra X-ray Center page states anything about Chandra's budget, and a news article about a committee bill is not enough to put on a learner's page.* | planetary.org | R |

**Open:** Chandra's image-use policy text was never read (usage page 404). The Cassiopeia A image candidate (chandra.harvard.edu/photo/2025/casa/) cannot be used until it is.

### Planck (chapter 3)
| Fact | Value | Source | Read |
|---|---|---|---|
| Launch | 14 May 2009, Ariane 5 | sci.esa.int/web/planck/47365-fact-sheet | R |
| End | spacecraft turned off 23 October 2013 | **snippet only**; the fact sheet gives only a phase table | S |
| Orbit | around L2, 1.5 million km from Earth | ESA, Planck in a nutshell | R |
| Detectors | HFI at 0.1 K (52 detectors, 83 GHz to 1 THz); LFI at 20 K (27 to 77 GHz) | fact sheet | R |
| Mirror | 1.9 × 1.5 m | fact sheet | R |
| Afterglow temperature | **2.726 K** (ESA, 21 Mar 2013) | esa.int, "Planck and the cosmic microwave background" | R |
| H0 | 67.4 ± 0.5 km/s/Mpc (Planck 2018 VI, A&A 641 A6) | arxiv.org/abs/1807.06209 | R |
| Final data release | "PR3 is the final legacy release" | **snippet only** | S |

### Gaia (chapter 4)
| Fact | Value | Source | Read |
|---|---|---|---|
| Launch | 19 December 2013; orbit around L2 | esa.int Gaia factsheet | R |
| End | science observing ended January 2025 (last observation 10 Jan, from the article's snippet); retired 27 March 2025 | Farewell Gaia page R; "Last starlight" article **snippet only** | R / S |
| DR3 | 13 June 2022; 1,811,709,771 sources; 1,467,744,818 with full parallax; parallax uncertainty 0.02 to 0.03 mas for G<15 | cosmos.esa.int/web/gaia/dr3 | R |
| DR4 | **released 2 December 2026**; about 2.8 billion sources processed, about 2 billion in the main table; data 25 Jul 2014 to 20 Jan 2020 | cosmos.esa.int/web/gaia/data-release-4 and news-2026 | R |
| DR5 | "expected at the end of 2030" (DLR press page); ESA's Farewell page says "no earlier than the end of 2030" | dlr.de; esa.int | R |
| Parallax, in plain words | finger held at arm's length, one eye then the other; Earth's position six months apart | esa.int/…/Gaia/Parallax (2013) | R |
| Parsec | distance at which the parallax angle is one arcsecond; 3.26 light-years | esa.int/…/Gaia/Cosmic_distances (15 Aug 2025) | R |

**Gaps:** DR4's typical parallax precision was not found (use DR3's). The ESA DR4 press release and the DR5 page (behind a login) were not read. ESA reuse terms were not fetched.

### TESS (chapter 5)
| Fact | Value | Source | Read |
|---|---|---|---|
| Launch | 18 April 2018, Falcon 9 | heasarc.gsfc.nasa.gov/docs/tess/what-is-tess.html; science.nasa.gov/mission/tess/ | R |
| Orbit | 2:1 resonance with the Moon; period about 13.7 days | HEASARC | R |
| Cameras | four; 24 × 90 degrees (MIT) against 24 × 96 (snippet): **disagree** | tess.mit.edu/mission-overview | R / S |
| Counts | 679 confirmed planets and 5,165 candidates **as of 9 September 2025** | science.nasa.gov/missions/tess/nasas-planet-hunting-tess-reveals-dazzling-night-sky (13 May 2026) | R |
| Newer count | about 1,000 planets (Oct 2026) | via a copy on astrobiology.com; NASA page not read | S |
| Transit method | the planet dims the star; size from the dimming | science.nasa.gov/exoplanets/whats-a-transit (8 Nov 2024) | R |
| depth = (Rp/Rs)² | **no NASA page found**; snippets from open.edu and astro.unl.edu only | — | S |
| Paper | Ricker et al. 2015, JATIS 1, 014003; arXiv:1406.0151 | arxiv.org | R |

**Gap (§29 3(c)):** no official page states the depth formula. The chapter must derive it in plain words from areas (planet disc ÷ star disc) and say it is a calculation, not a cited statement.

### Webb (chapter 6)
| Fact | Value | Source | Read |
|---|---|---|---|
| Launch | 25 December 2021 | science.nasa.gov/mission/webb/; FAQ | R |
| Mirror | about 6.5 m; 18 beryllium segments | science.nasa.gov/mission/webb/faqs-full | R |
| Light | 0.6 to 28 micrometres | same | R |
| Orbit | L2, about 1.5 million km | same | R |
| Temperature | telescope below 50 K; MIRI 7 K | same | R |
| Distance record | **MoM-z14, redshift 14.44**, about 280 million years after the Big Bang, announced 28 Jan 2026 | esawebb.org/news/weic2603/ and esa.int (redshift); stsci.edu news-2026-107 (no redshift) | R |
| Previous record | JADES-GS-z14-0, 14.18 or 14.32: **disagree, snippet only** | — | S |
| Why infrared | "light … emitted in shorter ultraviolet and visible wavelengths is stretched to longer wavelengths of infrared light" | science.nasa.gov/…/infrared-astronomy (14 Jan 2026) | R |
| Fuel | the 2021 FAQ says "more than a 20-year" life; no official 2026 statement read | FAQ | R |

**Open:** the MoM-z14 paper's own URL (only the journal name is known); image terms for NASA/ESA-Webb were not read. An unread candidate redshift explainer: science.nasa.gov/asset/webb/what-is-cosmological-redshift/.

### Euclid (chapter 7)
| Fact | Value | Source | Read |
|---|---|---|---|
| Launch | 1 July 2023, Falcon 9 | esa.int/…/Euclid | R |
| Mirror, orbit | 1.2 m; L2, 1.5 million km | ESA, Euclid in a nutshell (16 May 2023) | R |
| Cameras | VIS (visible), NISP (near-infrared) | same | R |
| Survey | "more than a third of the sky"; about 15,000 square degrees and six years (**snippet only**) | ESA page R; the figure S | R / S |
| Q1 | March 2025; 63.1 square degrees (snippet; arXiv:2503.15302 not fetched) | — | S |
| DR1-Foundation | **12 November 2026**; about 1,900 square degrees (about 14%); more than 900 million galaxies; full DR1 mid-2027 | cosmos.esa.int/web/euclid/euclid-dr1 and dr1-timeline | R |
| Weak lensing, plain | "background sources appear only mildly stretched or displaced … detect … by analysing large numbers of sources in a statistical way" | ESA video page (11 Sep 2024) | R |
| Wavelength range | **not found** | — | — |

### Roman (chapter 8)
| Fact | Value | Source | Read |
|---|---|---|---|
| Launch | **30 August 2026**, Falcon Heavy, Kennedy Space Center | science.nasa.gov/mission/roman-space-telescope/roman-launch/ (7 Dec 2026) | R |
| Orbit | reached L2 on **8 December 2026** | NASA blog, 11 Dec 2026 | R |
| Science | full operations from **1 January 2027**; fuel for "more than two decades" | same blog | R |
| Mirror | 2.4 m, the same size as Hubble's | NASA introducing page and FAQ (17 Dec 2026) | R |
| Field | 0.281 square degrees; 18 detectors; about 300 megapixels (FAQ says 288) | wfi-technical (v1.4, Mar 2026) | R |
| **Field against Hubble** | "at least 100 times" (mission page, introducing page, FAQ, 2016 NASA visualisation); **"200×" in the technical sheet**; Hubble's own infrared field (136 × 123 arcsec) came only from a snippet, and a rough check gives about 60 | as cited | R / S |
| Surveys | three core surveys: wide-area (over 5,000 square degrees), supernova time-domain, galactic bulge | core-community-surveys (21 Aug 2026) | R |

**Settled 2026-12-20 (owner asked for it before chapter 0):** the field-of-view ratio for chapter 8.
- Hubble's WFC3 infrared channel: "136 × 123 arcsec, or 4.65 arcmin²" (STScI WFC3 Instrument Handbook §7.4.1, fetched; verbatim). That is the light-sensitive 1014 × 1014 pixel area, no gaps.
- Roman's Wide Field Instrument: "0.4 × 0.8 deg (0.281 deg² excluding detector gaps) … ≈200× larger than Hubble's WFC3-IR camera" (NASA WFI technical page, v1.4, March 2026; fetched; verbatim).
- Calculation here (not a page quote): 4.65 arcmin² ÷ 3,600 = 0.00129 deg²; 0.281 ÷ 0.00129 ≈ **218**. So NASA's "≈200×" is confirmed by the two official figures. NASA's "at least 100 times" (mission, introducing and FAQ pages; the 2016 visualisation) is also true but understated.
- The earlier "about 60" was an arithmetic slip by a research agent (it used 0.0046 deg² for Hubble's field; the correct value is 0.00129). It is withdrawn.
- Cross-check, unverified: the 2016 visualisation is summarised as "432 Hubble pointings … that Roman can capture in 2", which is 216 per Roman field. It matches 218, but the figure was not seen verbatim, so it is not used.
- **Chapter 8 should use about 200 (calculated as 218 from the two sourced fields), and say that NASA's headline pages say "at least 100".**

## Image candidates (none yet cleared)

| Picture | Credit line seen | Terms read? |
|---|---|---|
| Hubble, Pillars of Creation | NASA, ESA, Hubble Heritage Team (snippet) | NASA: not copyrighted (R); credit is snippet only |
| Atmospheric opacity chart | NASA, vectorised by Mysid, public domain (Wikimedia Commons) | marked public domain; original source unconfirmed |
| Planck CMB map | ESA and the Planck Collaboration | CC BY-SA 3.0 IGO or ESA Standard Licence, as shown on the page |
| Euclid in a nutshell | ESA (work performed by ATG under contract to ESA) | same licence line; ESA terms page 404 |
| Webb MoM-z14 | NASA, ESA, CSA, STScI, R. Naidu (MIT); processing J. DePasquale (STScI) | **terms not read** |
| TESS all-sky mosaic | NASA/MIT/TESS, V. Kostov (Univ. of Maryland) | **terms not read** |
| Roman in the clean room | NASA/Jolearra Tshiteya (25 Nov 2025); launch photo NASA/John Kraus | **terms not read**; direct image URLs not obtained |
| Chandra, Cassiopeia A | NASA/CXC/Meiji Univ./T. Sato et al.; NASA/CXC/SAO/N. Wolk | **policy not read** |
| Gaia parallax diagram | ESA multimedia 2013 | **terms not read** |

No image may be added until its terms are read and the owner approves it.

## Gaps list (§29 rule 3(c)) and facts that may change

**Gaps:** numeric atmospheric transmission data; infrared absorption by water vapour on an official page; a page stating the transit depth formula; Euclid's wavelength range; DR4 parallax precision; the Hubble infrared field size; image terms listed above; a 2026 official statement of Webb's fuel and Hubble's gyro status.

**May change:** Roman's first-images date and survey times; Gaia's DR5 date; Euclid's full DR1 (mid-2027) and survey progress; TESS counts and extended mission; Chandra's funding (no longer on any page); Hubble's gyros, servicing decision and re-entry date; Webb's distance record.

## Not checked

The pages were read through a summarising tool, not raw. No browser view. Papers' full texts were not opened (abstract pages only).

## Addendum, 2026-12-21: wavelength ranges for Gaia, TESS and Euclid

Found by a research agent (pages read through a summarising tool). They close the gap noted for chapter 0's telescope buttons.

| Telescope | Range | Source | Read |
|---|---|---|---|
| Gaia | G band and photometers 330 to 1,050 nm (BP 330 to 680 nm, RP 640 to 1,050 nm); RVS spectrometer 845 to 872 nm | ESA Gaia pages (gea.esac.esa.int, sci.esa.int/web/gaia/-/47354-fact-sheet, cosmos.esa.int/web/gaia/photometric-instrument) | R. The Gaia DR2 documentation gives RP as 630 to 1,050 nm: the two differ; the combined 330 to 1,050 nm agrees. Two mirrors, each 1.45 × 0.5 m |
| TESS | bandpass 600 to 1,000 nm, centred on the Cousins I band (786.5 nm); four cameras, each with an opening 10.5 cm across | NASA HEASARC, "TESS Telescope Information" | R |
| Euclid | VIS 550 to 900 nm; NISP 900 to 2,000 nm (Y, J and H filters; grisms); mirror 1.2 m | ESA, "Euclid's instruments" (2 February 2023) | R. The ESA Science & Technology page for NISP gives two different sets of filter edges (920/1,146/1,372/2,000 nm and 900/1,192/1,544/2,000 nm): they cannot both be right, so only the combined range is used |

Not fetched or not found: the Gaia overview page (404); the arXiv papers (binary files, unreadable here); a plain-language official page for TESS's wavelengths (the HEASARC page is technical).

## Addendum, 2026-12-21: L2 and the Lagrange points (for chapter 0's introduction)

| Idea | Page | Read |
|---|---|---|
| L2: 1.5 million km, "behind" Earth as seen from the Sun, about four times the Moon's distance; orbits the Sun at Earth's rate; no Earth-shadow swings | ESA, "L2, the second Lagrangian Point" (esa.int, Herschel section; published 2003) | R |
| Combined Sun and Earth gravity balances at L2 so Webb "keeps up with the Earth"; Sun, Earth and Moon in one direction, one sunshield; orbit around L2; metastable, small thrusts; L1 is 1.5 million km towards the Sun | NASA, "Webb's Orbit" (science.nasa.gov/mission/webb/orbit/; updated 30 April 2025) | R |
| Lagrange points in general | NASA, "What is a Lagrange Point?" (updated 1 November 2024) | R, not linked: it calls Webb a "future home" and gives no L2 distance |

Not found or not fetched: a step-by-step official explanation of why the balance matches Earth's year; ESA's Gaia and Euclid orbit pages (404, ESA appears to have changed its addresses); ESA's new L2 address (named on the old page, not fetched). The positions of L3, L4 and L5 and the SOHO example are not from any page read.

