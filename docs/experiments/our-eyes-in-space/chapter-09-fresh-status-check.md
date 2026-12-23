# Our Eyes in Space, Chapter 9 (the telescope map): fresh status check

Read on **2026-12-23** for the closing recap's source check. **Method:** each page was fetched with `curl` (HTTP status noted) and its text extracted with a small script, so quotations below are close to the page's text but were cut by hand; the pages should still be re-read before any wording is approved (§28.6). "Page date" is the `dateModified` in the page's own metadata where it has one, otherwise "none shown". Nothing here is approved. **No page read gives a day-by-day status**: where a page only says "Active", "Extended mission" or lists news, that is all that is recorded.

## One line per telescope (status as of 2026-12-23)

| Telescope | Status in the page's words | Page (HTTP; page date) |
|---|---|---|
| **Hubble** | The mission page lists recent Hubble news up to 24 November 2026 and says nothing about trouble. Its FAQ: "All indications are that the telescope will continue operating into the next decade"; re-entry "not expected … until the mid 2030s at the earliest"; no servicing is possible. No page read gives the gyroscope count, safe-mode events or a reboost. | science.nasa.gov/mission/hubble/ (200; 2026-12-21); …/overview/faqs/ (200; 2026-06-15) |
| **Chandra** | "Active Mission" (NASA's page). No page read mentions the budget. | science.nasa.gov/mission/chandra/ (200; 2026-04-14) |
| **TESS** | "Status: Extended mission"; "Active Mission"; the sky map shows "nearly 6,000" confirmed or candidate planets "as of September 2025 at the end of TESS's second extended mission". | science.nasa.gov/mission/tess/ (200; 2026-12-15) |
| **Webb** | "Active Mission"; a "Webb: 5 Years Since Launch" section; the page's own words say "serving thousands of astronomers worldwide". No page read states the current observing cycle. | science.nasa.gov/mission/webb/ (200; 2026-12-23) |
| **Gaia** | Observations ended 15 January 2025 ("From 27 July 2014 to 15 January 2025"); the Gaia Cosmos status panel says "Technology testing concluded and spacecraft passivated" (no date on that page), "3827 days of science operations concluded". **Data Release 4 was published on 2 December 2026** (Cosmos news item, same date). **Pages disagree:** the ESA mission page still lists "Data Release 4 (based on 66 months of data): December 2026" in the future tense, and the Cosmos DR4 content page says "The original Gaia DR4 data is now available" but also "pending one final update". DR5: "not before the end of 2030" (ESA) and "in preparation" (Cosmos). | esa.int/missions/about-us/directorates/science/gaia (200; none shown); cosmos.esa.int/web/gaia/ (200; news to 2026-12-18); cosmos.esa.int/web/gaia/dr4 (200; table "Last update: 14 September 2026") |
| **Planck** | Switched off: ESA's page dated **23 October 2013**: "ESA's Planck space telescope has been turned off after nearly 4.5 years"; "Project scientist Jan Tauber sent the final command … at 12:10:27 UT"; "Launched in 2009". The 2018 final-papers date was **not** fetched in this check (it is in `chapter-03-source-check.md`). | esa.int/articles/about-us/directorates/science/planck/last-command-sent-to-esa-s-planck-space-telescope (200; "23 OCT. 2013", archive) |
| **Euclid** | ESA's mission page (no status word, no page date): news of **24 November 2026** ("Euclid breaks own quasar record by 40 million years") and **12 November 2026** (the first major batch of data, "an area of sky as big as 9500 full Moons"). Timeline (dates "tentative"): Quick Data Release 2 on 24 June 2026; DR1-Foundation 12 November 2026; **Data Release 1: 16 June 2027**; DR2 June 2029; DR3 October 2031. The ESA page says "Upcoming data releases: See schedule". | esa.int/missions/about-us/directorates/science/euclid (200; none shown); cosmos.esa.int/web/euclid/timeline (200; none shown) |
| **Roman** | No status word on the mission page; its listing includes "NASA's Roman Completes Orbital Insertion Burn, Arrives at L2", "NASA Releases First Images From Nancy Grace Roman Space Telescope" (7 December 2026) and "NASA's Roman Coronagraph Achieves Key Goal". See `chapter-08-source-check.md` for the full status. | science.nasa.gov/mission/roman-space-telescope/ (200; 2026-12-17) |

## Disagreements and oddities between pages

- **Gaia DR4** (above): the ESA mission page and the Cosmos pages disagree on whether it has come out. The Cosmos news item is dated 2 December 2026 and the status panel lists DR4 as released. The recap should say "released on 2 December 2026 (ESA Cosmos)" and note that ESA's mission page still names December 2026 as the plan.
- **Euclid's DR1:** two different things are called "Data Release 1": DR1-Foundation (12 November 2026, a first major batch) and the later "Data Release 1 (DR1)" planned for 16 June 2027. Chapter 7 already uses "first big release"; the recap should keep that wording.
- **Hubble's orbit height:** NASA's FAQ and "Hubble by the numbers" give "approximately 300 miles (483 km)" (the numbers page says its statistics are "as of 3/1/2024 unless otherwise indicated"). Chapter 1 already records that another NASA page says 560 km.
- **Chandra's farthest point:** the Chandra X-ray Center says "up to an altitude of 139,000 km (86,500 mi)" and its specifications page says an orbit of "10,000 km x 140,161 km (6,200 x 86,900 miles); 28.5 degree inclination" (a different figure from "139,000", the first being the height above Earth, the second the far end of the orbit as that page gives it; this page takes no side).
- **Webb's page** says "Active Mission" and the NASA FAQ page was modified on the day of this check (2026-12-23); its content was not examined beyond that.

## The light each telescope sees, and the spectrum page

| Page | What it says (a line) | HTTP; date |
|---|---|---|
| NASA, "The Electromagnetic Spectrum" (science.nasa.gov/ems/) | A series that "introduces electromagnetic waves, their behaviors, and how scientists visualize these data", with a page each for radio waves, microwaves, infrared, visible light, ultraviolet, X-rays and gamma rays; "spans a broad spectrum from very long radio waves to very short gamma rays". Sub-pages exist, for example science.nasa.gov/ems/01_intro/ (200). | 200; 2025-11-14 |
| ESA's own spectrum page | **Not searched for by address and not found.** No ESA page of this kind was fetched in this check. | gap |

The wavelength range of each of the eight telescopes is already sourced in `01-source-check.md` (addendum of 2026-12-21) and each chapter's source check; this check adds nothing to those ranges.

## The orbit pages (for the map's orbit panel)

| Telescope | Page that says it | What it says (a line) | HTTP; date |
|---|---|---|---|
| Hubble | science.nasa.gov/mission/hubble/overview/faqs/ ; …/overview/about-hubble/hubble-by-the-numbers/ | "orbits just above Earth's atmosphere at an altitude of approximately 300 miles (483 km)"; "one orbit approximately every 95 minutes"; speed about 17,000 miles per hour; low-Earth orbit | 200; 2026-06-15 and 2026-11-16 |
| Chandra | chandra.harvard.edu/about/ ; chandra.harvard.edu/about/specs.html | "Chandra must orbit above [the atmosphere], up to an altitude of 139,000 km"; "Orbit: 10,000 km x 140,161 km … 28.5 degree inclination" | 200; none shown |
| TESS | **not found.** science.nasa.gov/mission/tess/orbit/ and /about/, and two HEASARC addresses, returned 404; the TESS mission page read says nothing about the orbit. | the orbit is described in `chapter-05-source-check.md`, from its own pages | gap |
| Webb | science.nasa.gov/mission/webb/orbit/ | "orbits the Sun, 1.5 million kilometers (1 million miles) away from the Earth at what is called the second Lagrange point or L2"; "not in orbit around the Earth, like the Hubble Space Telescope is" | 200; 2025-04-30 |
| L2 in general | esa.int/articles/about-us/directorates/science/l2-the-second-lagrangian-point | "L2 is located 1.5 million kilometres directly 'behind' the Earth as viewed from the Sun. It is about four times further away from the Earth than the Moon ever gets"; names Gaia and Webb as ESA missions that use it | 200; "04 JUN. 2003" (an old archive page) |
| Planck | esa.int/articles/about-us/directorates/operations/coolest-spacecraft-ever-in-orbit-around-l2 | Planck "has also just entered its final orbit around the second Lagrange point of the Sun-Earth system, L2" | 200; archive (date not extracted) |
| Gaia, Euclid | the ESA mission pages above | "Orbit: L2 Lagrange point" (Gaia); "Destination: Sun-Earth Lagrange point 2, 1.5 million km from Earth" (Euclid) | 200 |
| Roman | NASA's L2 blog, in `chapter-08-source-check.md` | "about 930,000 miles (1.5 million km) away" | read 2026-12-23 |

## Addresses that failed (404 or not found; 2026-12-23)

science.nasa.gov/mission/hubble/observatory/hubble-operations-status/ ; …/hubble/observatory/design/orbit/ ; science.nasa.gov/mission/chandra-x-ray-observatory/ (the right address is /mission/chandra/) ; science.nasa.gov/mission/tess/orbit/ and /about/ ; chandra.harvard.edu/about/orbit.html ; esa.int/Science_Exploration/Space_Science/ addresses for Gaia, Planck and Webb ("Gaia_overview", "Planck_overview", "Farewell_Gaia", "L2_the_second_Lagrangian_Point"; ESA's site has moved to `/articles/about-us/directorates/…` addresses) ; two heasarc.gsfc.nasa.gov TESS addresses.

## Gaps to carry into the recap's source table (§29 rule 3(c))

1. **Hubble's current gyroscope and safe-mode status**, and any reboost: no page read. The recap should say only that NASA's FAQ expects it to operate "into the next decade".
2. **Chandra's budget or extended-mission status** in 2026: not found; NASA calls it an "Active Mission".
3. **Webb's current observing cycle** and a numbered status: not found.
4. **TESS's orbit** from a current NASA page: not found (404 on the addresses tried); the recap should use `chapter-05-source-check.md`.
5. **Gaia's passivation date (27 March 2025)**: the Cosmos page says "spacecraft passivated" with no date; the date is not confirmed by a page read in this check.
6. **Planck's final data release (2018 papers):** not re-fetched here.
7. **An ESA plain "electromagnetic spectrum" page**: not looked for by address; none found.
8. **A single page that gives all eight telescopes' status** does not exist among those read; the recap's status column would be assembled from the eight mission pages above and dated "as of 23 December 2026".
