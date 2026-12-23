# Our Eyes in Space, Chapter 6 (Webb): source check

Read on 2026-12-23 by three research agents (the spacecraft and mission; redshift and the record galaxies; images, licences and status), each through a tool that **summarises** pages, so quotations are close, not exact, and every line that will be printed for the learner must be re-checked on its page before the wording is approved (§28.6). "R" means the page was fetched and read; "S" means a search snippet only (never a source); "gap" means not found. Earlier Webb rows are in `01-source-check.md` (2026-12-20/21) and Chapter 0. **Nothing here is approved.**

## Six things the owner should know first

1. **No official page gives the redshift formula.** NASA's "What Is Cosmological Redshift?" (updated 18 Sep 2025), "Redshifted Light from Distant Galaxies", NASA's Hubble vs. Webb page, ESA's "What is red shift" (28 Apr 2003) and ESA/Webb's JADES page all say only that expanding space stretches the light. The only page read that writes the rule is a university page (David Jeffery, UNLV: "z = (λ₀ − λ)/λ = a₀/a(t) − 1", "a₀/a(t) = z + 1", undated, about 2004). NASA's Imagine the Universe entry "Z" gives z = Δλ/λ, but for motion (Doppler), not for stretching space. **§29 rule 3(c) applies:** the chapter shows observed = (1 + z) × emitted as a consequence of the definition z = Δλ ÷ λ, says it is this page's own working, and credits the UNLV page by name for the (1 + z) form.
2. **The rest wavelength of the ultraviolet line (121.6 nm, hydrogen's Lyman-alpha) is on no page read.** The MoM-z14 paper says the galaxy is confirmed "through a sharp Lyman-α break" and the NASA JADES page says "the location of a critical wavelength known as the Lyman-alpha break", but neither gives 121.6 nm in the text read. **Resolved 2026-12-23:** NASA, "Distant Galaxy Group Caught Driving Ancient Cosmic Makeover" (5 Jan 2020): "Lyman alpha emission, which has a wavelength of 121.6 nanometers"; NIST's hydrogen table 2 gives 1215.66824 angstroms (vacuum); ESA (26 Mar 2025) gives what the line is. No plain official page on the Lyman break exists among those read (gap stays).
3. **No official page says Hubble cannot see MoM-z14.** Pages give the two ranges (Hubble 0.1 to 2.5 micrometres, Webb 0.6 to 28.5, NASA "Hubble vs. Webb", 5 Aug 2026), but the break lands near 1.9 micrometres, which is inside Hubble's stated range. The chapter therefore makes **no claim** about why Hubble did not find these galaxies. It shows only where light of a chosen colour lands against each telescope's stated range.
4. **Webb's own numbers disagree between NASA pages** (table below): the upper end of its range (28.5 or 28.8 micrometres; Chapter 0 used 28), the mirror diameter (6.5 or 6.6 m), the area compared with Hubble (6, "more than six" or 5.6 times), the cold temperature (under 50 K, about 40 K, or −220 °C), the lifetime (5 to 10 years, "more than 20-year", "into the 2040s") and the instrument ranges. The page shows both and takes no side.
5. **The distance record is MoM-z14 at z = 14.44** (NASA and ESA, 28 Jan 2026; paper arXiv:2505.11263, Naidu, Oesch, Brammer et al., Open Journal of Astrophysics). No newer official record was found, which is not a proof that none exists. The previous holder, JADES-GS-z14-0, is z = 14.32 (+0.08, −0.20) on NASA's and ESA's May 2024 pages and in Carniani et al. (Nature 633, 318, 2024, arXiv:2405.18485), and **14.18** (14.1793 ± 0.0007 and 14.1796 ± 0.0007) in two later ALMA-based papers (arXiv:2409.20549, arXiv:2409.20533). The same galaxy, two methods; no NASA or ESA page was found quoting 14.18.
6. **No official page on funding.** The only statements found are snippets of budget documents and unreadable PDFs. The chapter says nothing about Webb's funding.

## Where official pages disagree (both values shown, no side taken)

| Quantity | Page A | Page B | Page C |
|---|---|---|---|
| Upper end of the range | NASA Fact Sheet (20 Nov 2026): 0.6 to 28.5 micrometres; Hubble vs. Webb (5 Aug 2026): 28.5; Infrared Astronomy (14 Jan 2026): 28,500 nm | NASA Telescope Overview (14 Jan 2026): 0.6 to 28.8 micrometres | Chapter 0 (NASA FAQ, earlier): 28 |
| Mirror diameter | Mirrors page, Fact Sheet, ESA FAQ, CSA: 6.5 m | Telescope Overview: 6.6 m | the pages do not say whether they measure different things |
| Area against Hubble | Hubble vs. Webb: "more than six times" | FAQ: "2.7 times larger in diameter, or about 6 times larger in area" | Overview: 2.75 and 5.6 times; ESA FAQ 2.75 times the diameter |
| Cold side | NASA and ESA FAQs: "50 Kelvin (−223 °C)" (an upper limit); Sunshield page: "under 50K" | "How does Webb stay cold" (14 Jan 2026): about 40 K (−233 °C); CSA −233.2 °C | Hubble vs. Webb: −220 °C |
| Lifetime | NASA FAQ (8 Dec 2026): at least five years, goal ten; propellant for "more than a 20-year science lifetime" | NASA Fact Sheet (20 Nov 2026): 5 to 10 years | ESA FAQ (undated): 5 to 12 years, fuel for "around 20 years"; STScI newsletter (28 Jul 2026): "expected to extend into the 2040s" |
| NIRSpec | NIRSpec page (2 Jun 2025): 0.6 to 5 micrometres | Instruments page (10 Sep 2025): 0.6 to 5.3 | |
| MIRI | MIRI page (2 Jun 2025): "5 to 28" and "4.9 to 28.8" | Instruments page (10 Sep 2025): 4.9 to 27.9 | |
| Sunshield | "roughly the size of a tennis court" (21.197 × 14.162 m) | "about the size of a 20-car parking lot" | |
| Cycle 5 | STScI (13 Mar 2026): 254 programs, 8,009 hours, 2,855 proposals; "225 GO programs" | a snippet: "227" (S, not used) | |

## Mission and spacecraft

| Fact | Value (as relayed) | Source (date shown) | Status |
|---|---|---|---|
| Launch | 25 Dec 2021, 07:20 EST (12:20 UTC), Ariane 5 ECA, from Europe's Spaceport near Kourou, French Guiana | NASA Fact Sheet (20 Nov 2026); NASA Launch page (21 Dec 2026) | R |
| Journey and arrival | a 29-day, million-mile journey; final insertion burn at L2 on 24 Jan 2022, 297 seconds, a "halo" orbit | NASA blog 24 Jan 2022 (updated 4 Dec 2025); ESA, "Webb has arrived at L2" (24 Jan 2022) | R |
| First images | 12 Jul 2022 (ESA); NASA says "July 2022" | esawebb.org/initiatives/webbs-first-images/; NASA FAQ | R |
| Partners and operator | NASA, ESA and the CSA; CSA supplied NIRISS and the Fine Guidance Sensor; "operated by AURA's Space Telescope Science Institute" | asc-csa.gc.ca (14 Dec 2023); esawebb.org FAQ; stsci.edu/jwst (18 Dec 2026) | R |
| Mirror | 6.5 m; 18 hexagonal segments of beryllium, each 1.32 m flat to flat, with a thin gold coating "improves the mirror's reflection of infrared light"; clear aperture 25 m² (Fact Sheet) or 25.37 m² (Overview); Hubble 2.4 m | NASA Webb's Mirrors (17 Mar 2026); Fact Sheet; Hubble vs. Webb | R; see the disagreements |
| Light | 0.6 to 28.5 micrometres (see the disagreements); Hubble 0.1 to 2.5 | NASA Hubble vs. Webb (5 Aug 2026) | R |
| Instruments | NIRCam 0.6 to 5 µm; NIRSpec 0.6 to 5 (or 5.3); MIRI 5 to 28 (or 4.9 to 27.9 or 28.8); FGS/NIRISS 0.6 to 5.0 | NASA instrument pages (2 Jun 2025; 10 Sep 2025) | R; see the disagreements |
| Sunshield | five membrane layers, each thinner than a human hair, Kapton coated with metal; cuts the temperature by about 299 °C; the layers "do not touch, because that would allow the transfer of heat"; hot side as high as 358 K | NASA Webb's Sunshield (17 Mar 2026); How does Webb stay cold (14 Jan 2026) | R |
| Why cold | "Infrared is heat radiation, so all warm things, including telescopes, emit infrared light"; the telescope must be very cold so as not to swamp faint signals; MIRI about 7 K with a cryocooler | NASA FAQ (8 Dec 2026); ESA FAQ; NASA Cryocooler (12 Aug 2024) | R |
| Orbit | about 1.5 million km from Earth at L2; "orbits around L2; it does not sit stationary precisely at L2"; about 6 months for one loop; L2 is "metastable", needing small thrusts | NASA Webb's orbit (30 Apr 2025) | R |
| Status | "Active Mission"; science operations began July 2022; Cycle 5 selected 13 Mar 2026 (254 programs, 8,009 hours) and observations began 1 Jul 2026 (snippet S, newsletter R); Cycle 6 proposals due 30 Sep 2026, selections March 2027, observations from 1 Jul 2027; "In July 2027, Webb moves from 'prime' to 'extended' mission and will be subject to the 2028 NASA Senior Review" | NASA mission page; stsci.edu (13 Mar, 20 Jul 2026); STScI newsletter (28 Jul 2026; the last 4,655 characters not read) | R |

## Redshift and the record galaxies

| Fact | Value | Source | Status |
|---|---|---|---|
| NASA, plain | "The universe is expanding, and that expansion stretches light traveling through space in a phenomenon known as cosmological redshift." "Stars and galaxies maintain their size, but the space between them grows." | science.nasa.gov/asset/webb/what-is-cosmological-redshift/ (updated 18 Sep 2025) | R |
| NASA, Hubble vs. Webb | "Shorter, bluer wavelengths of light get stretched toward longer, redder wavelengths." | science.nasa.gov/mission/hubble/observatory/hubble-vs-webb/ (5 Aug 2026) | R |
| NASA, early universe | the era "approximately 50 million to 1 billion years after the Big Bang", called "Cosmic Dawn"; "its color or wavelength has been shifted towards the red, something we call a 'redshift.'" | science.nasa.gov/mission/webb/early-universe/ (16 Nov 2026) | R |
| ESA, plain | "the wavelength of the light is stretched, so the light is seen as 'shifted' towards the red"; raisin-bread comparison | esa.int/…/What_is_red_shift (28 Apr 2003) | R (old page) |
| The formula | **no official page** (see point 1) | UNLV page (undated) | gap |
| MoM-z14 | z = 14.44 ± 0.02, "280 million years after the Big Bang", light travelling "for about 13.5 of the universe's estimated 13.8 billion years"; "100 times more than theoretical studies predicted before the launch of Webb"; confirmed through the Lyman-α break and ≈3σ detections of five rest-UV emission lines; redshift from the break alone 14.42 (−0.09, +0.10); "the disappearance of the source below 2 μm in the imaging" | NASA release and ESA release, 28 Jan 2026; arXiv:2505.11263 | R |
| JADES-GS-z14-0 | 14.32 (+0.08, −0.20); "less than 300 million years after the big bang" (NASA), "290 million" (ESA/Webb); NIRSpec about ten hours in Jan 2024; NASA's spectrum graphic marks the break near 1.9 micrometres | NASA blog 30 May 2024; esawebb.org/images/jades4/; Nature 633, 318 | R; the page said "z = 14.32" beside 1.9 µm, which agrees with 121.6 nm × 15.32 = 1.86 µm (calculated) |
| Universe's age | "about 13.8 billion years old" | science.nasa.gov/exoplanets/what-is-the-universe/ (29 Oct 2024) | R |
| Hubble cannot see it | **no official page** (see point 3) | — | gap |
| Newer record in 2026 | none found; PAN-z14-1 at z = 13.53 (S) is not a record | search | gap, not a proof |

## Images and licences (not downloaded or viewed)

| Candidate | Credit as printed | Date | Labels? | Status |
|---|---|---|---|---|
| **Webb Telescope Spacecraft Diagram** (science.nasa.gov/asset/webb/webb-telescope-spacecraft-diagram/): hot side and cold side, 18-segment mirror, secondary mirror, ISIM, five-layer sunshield, antenna, solar panel, star trackers | "STScI, NASA, ESA, CSA"; 2,400 × 1,265, JPG 1.72 MB | released 31 May 2018, updated 28 Aug 2025 | **yes** (printed) | R; label text to be read when viewed |
| Webb Telescope Observing Side and Sun-facing Side | "NASA, ESA, CSA, Christine Klicka (STScI)"; 4,000 × 1,700 PNG | 31 May 2018 | yes | R |
| **The Electromagnetic Spectrum (with Hubble, Webb, and Spitzer Highlights)** | "NASA, ESA, CSA, Joseph Olmsted (STScI)"; 5,000 × 2,007 PNG; ranges Hubble 90 to 2,500 nm, Webb 600 to 28,500 nm | 30 May 2018 | yes | R (note: 90 nm here against 0.1 µm elsewhere) |
| Redshifted Light from Distant Galaxies | caption "The expanding universe stretches light into the infrared" | 31 May 2018 | ? | R, credit not read |
| **MoM-z14 pullout** (esawebb.org/images/weic2603a/) | "NASA, ESA, CSA, STScI, R. Naidu (MIT), Image Processing: J. DePasquale (STScI)"; a screen-size JPEG of 136 KB is offered | 28 Jan 2026 | yes, the box carries "MoM-z14" | R |
| JADES-GS-z14-0 pullout (NASA) | "NASA, ESA, CSA, STScI, Brant Robertson (UC Santa Cruz), Ben Johnson (CfA), Sandro Tacchella (Cambridge), Phill Cargile (CfA)"; annotated PNG 2,000 × 1,954 | 30 May 2024 (updated 30 Jul 2026) | annotated | R |
| Webb's First Deep Field (SMACS 0723) | "NASA, ESA, CSA, STScI"; 1,960 × 2,000 PNG | 12 Jul 2022 | none | R |
| Hubble-Webb Mirror Comparison | "NASA, ESA, CSA, STScI" | 28 Jul 2016 | unknown | R (labels not confirmed) |

**Terms.** NASA's media guidelines (nasa.gov/nasa-brand-center/images-and-media/): NASA content "generally [is] not subject to copyright in the United States"; "NASA should be acknowledged as the source"; educational and informational web use is allowed; the NASA insignia and logotypes "are not in the public domain". ESA/Webb (esawebb.org/copyright/): **CC BY 4.0**; the credit shown "clearly and visibly", wording unaltered; changes are noted after the credit; the ESA/Webb logos need written permission. `webbtelescope.org/copyright` only redirects to NASA's page. No NASA asset page printed its own licence line. Whether a reduced-size copy counts as a change to be declared is **not stated** on either site: this page would say "reduced in size" beside the credit, as in TESS.

## "Want to know more?" candidates (all R, to be re-read before approval)

NASA: What Is Cosmological Redshift? (science.nasa.gov/asset/webb/what-is-cosmological-redshift/, 18 Sep 2025); Early Universe (…/mission/webb/early-universe/, 16 Nov 2026); Infrared Astronomy (…/science-explainers/infrared-astronomy/, 14 Jan 2026); How Does Webb Stay Cold? (14 Jan 2026); Webb's Mirrors (17 Mar 2026); Webb's Sunshield (17 Mar 2026); Webb's orbit (30 Apr 2025); Hubble vs. Webb (5 Aug 2026); Webb FAQs (8 Dec 2026); Fact Sheet (20 Nov 2026); the MoM-z14 release (28 Jan 2026); Galaxy Basics (science.nasa.gov/universe/galaxies/, 12 Aug 2026); What is the universe? (29 Oct 2024). ESA: "What is red shift" (2003), "Webb gazes further back in time" (28 Jan 2026), "Why study the Universe in infrared?" (1 Jun 2021). STScI: stsci.edu/jwst. Papers: arXiv:2505.11263 (MoM-z14); arXiv:2405.18485 (JADES-GS-z14-0). A physics page for the formula: UNLV (named as a university page, not an agency).

## Errors seen (404 or redirect, 2026-12-23)

science.nasa.gov/mission/webb/facts/, /observatory/, /webb-timeline/, /infrared-astronomy/, /why-webb-wants-to-see-infrared/; science.nasa.gov/webb/news-and-media/media-usage-policy/; esawebb.org/copyright_and_links/ (the working address is /copyright/); esa.int …/Webb_arrives_at_L2 and …/Science_Exploration/…/Why_study_the_Universe_in_infrared; imagine.gsfc.nasa.gov/…/redshift.html; science.nasa.gov/universe/the-big-bang/ (no usable definition); webbtelescope.org pages redirect to NASA's Webb home page; one UNIGE page 403; two STScI committee PDFs unreadable.

## Gaps to carry into the specification (§29 rule 3(c))

The (1 + z) formula on any official page; hydrogen's Lyman-alpha wavelength (121.6 nm) on any page read; a plain official page on the Lyman break; why Hubble did not find these galaxies; an official statement of Webb's funding; a newer record than MoM-z14 (none found); a standalone STScI "Why infrared?" page; the MoM-z14 break's observed wavelength as a stated number (it is calculated here: 121.6 × 15.44 = about 1.88 micrometres, and NASA's graphic gives about 1.9 for the earlier galaxy); the labels printed on the NASA spacecraft diagram (to be read when it is viewed).
