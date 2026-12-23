# Our Eyes in Space, Closing Recap (Chapter 9, "the telescope map"): source check

Searched and compiled on 2026-12-23. This recap adds almost no new facts: it puts the eight chapters side by side. So this check has three parts: (1) every value that the earlier chapters already sourced, compiled with its file, page, date and mark (**R** = page fetched and read; **V** = also viewed; **S** = search snippet only, never a source; **gap** = not found) in `chapter-09-compiled-from-earlier-checks.md`; (2) a fresh read of each mission's status page for December 2026, plus the spectrum and orbit pages for the map, in `chapter-09-fresh-status-check.md` (fetched with `curl` and cut by hand, not through a summarising tool, but quotations are still close and not exact, and the pages must be re-read before the wording is approved, §28.6); (3) this page, which says what the recap may and may not claim. **Nothing here is approved.**

## What the recap can say, and its sources

| Item | Source | Status |
|---|---|---|
| Launch dates, operators, orbits, mirror sizes, kinds of light and ranges, main instruments of all eight | `chapter-09-compiled-from-earlier-checks.md` §1 (from chapter checks 1 to 8 and `01-source-check.md`) | R, as marked there |
| **Status in December 2026** of each | `chapter-09-fresh-status-check.md`. Hubble: operating (NASA's page lists news to 24 Nov 2026; no gyro or safe-mode statement found). Chandra: "Active Mission" (14 Apr 2026). TESS: "Extended mission". Webb: "Active Mission". Gaia: observations ended 15 Jan 2025, passivated (27 Mar 2025 not confirmed by a page read), **Data Release 4 published 2 Dec 2026** (the mission page still says "December 2026"; the DR4 page says "pending one final update"). Planck: switched off 23 Oct 2013. Euclid: surveying; first big release 12 Nov 2026; DR1 due 16 Jun 2027 (tentative). Roman: arrived at L2 8 Dec 2026, first images 7 Dec 2026, science operations by 1 Jan 2027 | R (fresh) |
| Headline finding for each (one each, with its page) | the compiled file, row "Headline findings" | R |
| The Moon's distance, as a yardstick for the orbit map | NASA, "Moon facts" (science.nasa.gov/moon/facts/, fetched 2026-12-23, HTTP 200): the Moon "goes around the Earth at a distance of about 239,000 miles (385,000 kilometers)"; ESA's L2 page: L2 is "about four times further away from the Earth than the Moon ever gets" | R |
| The electromagnetic spectrum, for the range map | NASA, "Electromagnetic Spectrum" (science.nasa.gov/ems/, HTTP 200, found live by the fresh check); Chapter 0's own sourced wavelength table (`01-source-check.md`) | R |
| Orbits: Hubble 483 km (NASA; STScI 480 km), Chandra 10,000 by 140,161 km (specs page; the "about" page says up to 139,000), TESS perigee 17 and apogee 59 Earth radii, the five at L2 about 1.5 million km | compiled file §1; fresh check (Webb's orbit page, ESA's L2 page, Hubble FAQ, Chandra specifications) | R |

## Where the pages disagree (all values to be shown, no side taken)

The full list is in `chapter-09-compiled-from-earlier-checks.md` §3. The ones that touch the map: Hubble's height (483, 480 km) and its range (0.1 to 2.5, 2.4 or 0.2 to 1.7 micrometres on three NASA pages); Chandra's far point (139,000 or 140,161 km); Webb's upper limit (28.5, 28.8 or 28 micrometres); Planck's lowest frequency band edge (83 or 84 GHz); Euclid's survey area (14,000 or 15,000 deg²) and orbit size; Roman's survey areas; Gaia's DR4 status (released, or "pending one final update"); TESS's launch day (18 or 20 April 2018); the wavelength "range" of one telescope is not always the same kind of number as another's (an instrument's range for Chandra, combined ranges for Gaia and Euclid), so a single range column is not strictly like for like.

## Gaps (§29 rule 3(c): the page says nothing about them unless it labels the line as its own)

- **Hubble:** no 2026 gyro or safe-mode statement; the outcome of NASA's request for information on boost, service or re-entry (closed 30 Nov 2026); the 1998 acceleration discovery (the Nobel page returned 403; no NASA page found): the recap would not use it as Hubble's headline unless a page is read.
- **Chandra:** no budget or funding statement; the instrument list beyond ACIS; why the orbit is elliptical; headline findings beyond the galaxy-cluster gas and Cassiopeia A.
- **Planck:** the archive's present state; the 2018 final-papers date not re-fetched.
- **Gaia:** launch site; distance from Earth on a Gaia page (the 1.5 million km is from ESA's L2 page); the 27 March 2025 retirement date as a page-read fact.
- **TESS:** the orbit page returned 404 at every address tried; why the 2:1 resonance was chosen; the third extension's dates; no plain page on its orbit shape in this check.
- **Webb:** the current observing cycle was not found by the fresh check (an earlier check records Cycle 5 from 1 July 2026).
- **Euclid:** the December 2026 survey progress.
- **Roman:** no explicit status word on its mission page (the first images and arrival are dated).
- **Across the eight:** no single page gives all eight; no ESA plain page on the electromagnetic spectrum found; Earth's radius (to turn TESS's "Earth radii" into kilometres) has not been fetched on a page read for this check (the map can instead mark TESS in Earth radii on a second scale, or the build fetches NASA's Earth facts page for it); **which other experiments' real results come from which telescope's data**: not checked (see below).
- The old ESA `Science_Exploration/Space_Science/...` addresses now return 404; the site uses `/articles/about-us/directorates/...`.

## The experiment cross-reference: not safe to use yet

The compiled file's §2 is a plain-name search, so it lists files that merely mention a telescope's name (and "Planck" also matches Planck's constant and the Planck length). **No earlier check asked which experiment's real result comes from which telescope's data.** A "Where you will meet its results" column therefore needs its own pass: for each of the eight, read the source table of each experiment named, and keep only the experiments whose page says that the telescope's data are behind a result it uses. Until then the recap links to the eight chapters only (decision 5 of the specification).

## Pages to fetch again before the wording is approved

NASA's Hubble, Chandra, TESS, Webb, Roman and Euclid mission pages (status words and dates), ESA's Gaia DR4 page (the two pages that disagree), ESA's L2 page, NASA's Moon facts and Electromagnetic Spectrum pages, and NASA's Earth facts page (radius).
