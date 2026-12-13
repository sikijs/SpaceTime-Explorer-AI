# Source re-check: Evidence and Imagination Experiment 4 (How Long Does a Muon Live?)
Date: 2026-12-13 | Step 7d, stage 2, run on the owner's instruction to go end to end without stopping or committing | Status: read-only. No page, code or specification was changed in this step.

## How this was done (and its limits)
Two research agents, working at the same time, re-read the papers and the plain pages. **The papers agent read Frisch and Smith as rendered page images (8 of its 14 pages) and the other papers as abstracts; its arXiv, MuLan and PDG reads came through a fetch tool that returns a model-written summary.** The pages agent fetched the plain pages with `curl` and a browser user-agent and read the stripped text itself (raw page text, not a summary), except the Fermilab Muons page (read from a Wayback copy) and the PDG cosmic-ray review (read by decompressing the PDF's text streams). I did not read any source myself in this step. Where a row says "(summary)" the quotes are close paraphrase.

## The papers
| # | Source | Loads | How read | What it says, against the page | Result |
|---|---|---|---|---|---|
| 1 | **Frisch and Smith, *Am. J. Phys.* 31, 342 (1963)** (the Wayback copy of an MIT teaching scan) | 200 (14 pages, no text layer); the journal's own page and the DOI return **403** | Rendered page images, **pages 342, 343, 346 to 348 and 353 to 355** (8 of 14); pp. 344 to 345 and 349 to 352 not read | Every constant matches: 1907 m (6265 ft); speeds 0.9950 to 0.9954 c, average 0.9952 c, about 0.992 c in flight; 6 hours at the top and 5 at sea level; Table I's hourly counts (568, 554, 582, 527, 588, 559 and 412, 403, 436, 395, 393); 563 ± 10 and 408 ± 9 an hour; backgrounds 13 ± 2 and 11 ± 2; net 397 ± 9 over 550 ± 10 = 0.722 ± 0.021; measured factor 8.8 ± 0.8, predicted 8.4 ± 2. Quote confirmed: "This is eminently satisfactory agreement, easily compatible with the errors in both the theoretical and experimental numbers." The paper says its quoted error "is probably an underestimate" and that "the over-all error in the experimental value of γ is probably somewhat greater than the 0.8 quoted". **New fact: the paper's own calculation uses a rest lifetime of 2.211 µs (2.21 ± .003), not the Particle Data Group's 2.197 µs that the page uses.** | **Re-confirmed, no constant wrong.** The page should say that the paper's printed predictions rest on 2.211 µs. There is no 1,917 m in the paper. |
| 2 | **Bailey and others, *Nature* 268, 301 (1977)** | Nature page 200, full text not accessible; CERN Document Server and STFC ePubs record pages load but no file link was found | **Abstract only** (raw HTML metadata) | γ = 29.33; τ⁺ = 64.419 (58) µs; τ⁻ = 64.368 (29) µs; "in accordance with special relativity and the measured lifetime at rest: the Einstein time dilation factor agrees with experiment with a fractional error of 2×10⁻³ at 95% confidence"; τ₀⁻ = 2.1948 (10) µs "assuming special relativity". **β = 0.99942 is not in the abstract; it is calculated from γ = 29.33.** | **Re-confirmed as far as the abstract goes.** The page should say that the 0.99942 c is its own arithmetic from the paper's γ. Full text still not read. |
| 3 | **Rossi and Hall, *Phys. Rev.* 59, 223 (1941)** | The Wayback copy of the APS page loads; the live APS link returns 403 | **Abstract only** (raw HTML); the full text is behind a paywall | "The softer group… disintegrate at a rate about three times faster than the more penetrating group, in agreement with the theoretical predictions based on the relativity change in rate of a moving clock. A new value of the proper lifetime of mesotrons of (2.4±0.3)×10⁻⁶ sec. is determined." Published 1 February 1941. | **Matches** the page's 2.4 ± 0.3 µs and "about three times faster". Full text not read. |
| 4 | **Lobo, Pfeifer and Morais, arXiv:2406.05150** | Yes | Abstract (summary) | As the page says (CERN Muon Storage Ring data, a first constraint of its kind). Versions v1 3 Jun 2024, v2 8 Jan 2025, v3 4 May 2025. Journal reference *Phys. Lett. B* 866 (2025) 139511, DOI 10.1016/j.physletb.2025.139511. | **Confirmed.** Version 3 not read; the journal page not opened. |
| 5 | **MuLan, arXiv:2108.09182** | Yes | Abstract (summary) | "Mulan: a part-per-million measurement of the muon lifetime and determination of the Fermi constant"; lifetime 2,196,980.3 (2.2) ps; listed as one version of 20 Aug 2021 with no journal reference. The refereed paper behind the PDG average is Tishchenko and others, *Phys. Rev. D* 87, 052003 (2013) (from a search summary and the PDG listing; not opened). | **Confirmed** as the page gives it. |
| 6 | **Particle Data Group, the muon's mean life** (pdglive.lbl.gov) | 200, redirects | Fetch-tool summary and the agent's own read | "2.1969811 ± 0.0000022 OUR AVERAGE" (×10⁻⁶ s), PDG **2026 release**; cite *Int. J. Mod. Phys. A* 41, 2630011 (2026). | **Matches** `REST_LIFETIME_US`. |

## The plain pages and the pictures (raw page text unless noted)
| # | Page | Loads | Date on the page | What it says, against the page's description | Result |
|---|---|---|---|---|---|
| 7 | **Fermilab, "Muons"** | Live page: **403** to automated requests (a Cloudflare check); read from a Wayback copy of 5 Nov 2026 | "Last modified 04/23/2026" | "They are heavy, ephemeral cousins of the electron, living for two millionths of a second before decaying." Matches exactly. It also says Mu2e is "under construction" and that in 2026 Muon g-2 "received the prestigious Breakthrough Prize". | **Confirmed.** A reader's browser should load it; the page says automated requests are refused. |
| 8 | **Pierre Auger Observatory, "The Mystery of High-Energy Cosmic Rays"** | 200 | footer "© 2025" | "An air shower occurs when a fast-moving cosmic ray particle strikes an air molecule high in the atmosphere, creating a violent collision." The word "muon" does not appear. CC BY-SA 4.0. | **Confirmed.** |
| 9 | **Berkeley Lab, "Radioactivity" wall chart** | 200 **through a redirect** (www2.lbl.gov goes to abc.lbl.gov) | "last updated: August 9, 2000" | N = N₀ e^-(t/T), T the mean lifetime; "t 1/2 = 0.693T". | **Confirmed.** Canonical address is `abc.lbl.gov`; the page should link that. |
| 10 | **DOE, "Explains…Muons"** | 200 | updated 16 March 2026 | "weigh more than 207 times as much" as electrons; "Muons exist for only 2.2 microseconds before they decay"; "Approximately one muon hits every square centimeter of the Earth every minute at sea level." | **Confirmed.** |
| 11 | **DOE, "Explains…Relativity"** | 200 | updated 6 November 2026 | "a muon should travel only 0.4 miles over the course of its 2.2 microsecond life"; "about 40 times slower"; the muon "can travel 16 miles". | **Confirmed** as the page describes it. |
| 12 | **CERN, "Cosmic rays, particles from outer space"** | 200 | none; footer "© 1954-2026" | "The charged pions can swiftly decay, emitting particles called muons"; "about one per second passes through a volume the size of a person's head". | **Confirmed.** |
| 13 | **HyperPhysics, "Atmospheric Muons"** (Georgia State) | 200 | none | "Most muons are thought to be created at altitudes of about 15000 meters"; about 1 muon per cm² per minute; mean energy about 4 GeV at sea level. | **Confirmed**; still an educational page. |
| 14 | **CERN Courier, 24 April 2023** (cultural heritage) and **15 April 2021** (g-2) | 200 both | as stated | "cosmogenic muons are becoming powerful tools for non-destructive imaging of large structures such as pyramids"; the g-2 article contains neither "lifetime" nor "dilat". | **Confirmed.** |
| 15 | **Fermilab, Muon g-2 final-result release** | 200 | 3 June 2025 | "precision of 127 parts-per-billion"; no "relativ" or "dilat". | **Confirmed**: the release does not mention time dilation. |
| 16 | **Internet Archive film "TimeDilation"** (Friedman, 1963) | 200 | 1963 (added 2015) | "Time dilation, an experiment with mu-mesons"; run time 35:54; "Mt. Washington, N.H. and at M.I.T." | **Confirmed** ("36-minute" and the rights note are right). |
| 17 | **The two pictures** (Commons API metadata) | n/a | n/a | Mount Washington tower: Famartin, own work, taken 2016-09-03, **CC BY-SA 4.0**. Cloud chamber: Cloudylabs, own work, taken 2014-01-05, **CC BY-SA 3.0**; the Commons description says "muons (probably)" and names a Phywe PJ45 at the Pic du Midi. | **Credits and licences correct.** The page never says a trail is a muon. The crops and resizes were not re-checked. |

## The official source for the birth height and the sea-level flux (new)
- **Particle Data Group, "Cosmic Rays" review, section 30.3.1 "Muons", revised October 2021** (Beatty, Matthews, Wakely; `pdg.lbl.gov/2021/reviews/rpp2021-rev-cosmic-rays.pdf`), read by the agent from the PDF's decompressed text (rough spacing, numbers clear): "Most muons are produced high in the atmosphere (typically 15 km) and lose about 2 GeV to ionization before reaching the ground." "The mean energy of muons at the ground is ≈ 4 GeV." "The integral intensity of vertical muons above 1 GeV/c at sea level is ≈ 70 m⁻² s⁻¹ sr⁻¹… I ≈ 1 cm⁻² min⁻¹ for horizontal detectors."
- **The 2024, 2025 and 2026 editions were rewritten by new authors and no longer carry this passage.** The page must cite the October 2021 edition, with its date, and must not say "current".
- **Effect:** the "15 km" now has an official source. The "from an educational page" statements become "from the Particle Data Group's cosmic-ray review (October 2021 edition); HyperPhysics gives the same". The link goes after the run (the sea-level flux hints at how many muons arrive).

## Plain official pages, searched again on 13 December 2026
- **Found and read (raw text): NASA Imagine the Universe, "Ask an Astrophysicist" on relativity** (`imagine.gsfc.nasa.gov/ask_astro/relativity.html`, last updated 22 October 2020): "muons… are unstable and fall apart after a short period of time. However because they move close to the speed of light, their lifetimes are longer, at least as seen by us on the Earth's surface. This extended life, is also consistent with the prediction of time dilation." This is a plain official page on muons and time dilation. **It states the answer to Prediction 2's direction, so it goes after the run.** It is not linked now.
- NASA Stargaze (GSFC, "archival reference only", 5-20-2008) has one sentence on 2-microsecond muons surviving to the ground; not linked. NASA Cosmicopia's muon Q&A could not be read (the text dump showed only the heading).
- **Still none found:** a storage ring showing time dilation, or a decaying particle used as a clock (§29 rule 3(c) stays). One Brookhaven technote and a Fermilab high-school lab write-up turned up in searches and were not read.

## New work since 5 December 2026
- **Nothing found:** no new muon time-dilation test, lifetime-in-flight test or counts-against-altitude measurement. Search summaries claimed a "November 2026" time-dilation report; **it could not be tied to any paper and is not used.**
- Seen as titles or abstracts: arXiv:2506.03069 (the Muon g-2 final-result paper, already covered by the Fermilab link); arXiv:2611.23043 "Precision Muon Physics" (a review chapter; does not announce a new time-dilation test); arXiv:2602.12442 (title only).

## Corrections the draft wording should make
1. **Dates:** "as of December 2026" in the status line and Part 3's status box.
2. **15 km and the flux:** the "from an educational page" wording becomes the Particle Data Group's cosmic-ray review (October 2021 edition, section 30.3.1), with HyperPhysics as a second source; the "Not checked here" bullet in Part 3 is updated; the PDG review is linked after the run.
3. **The paper's own rest lifetime (2.211 µs)** is said once, where the page compares its figures with the paper's (the Table 1 note and the tutor's point 8).
4. **The ring's speed:** the 0.99942 c is the page's own arithmetic from the paper's γ = 29.33.
5. **Frisch and Smith:** "read from a scan" becomes "read from a scan of a teaching copy; pages 342 to 343, 346 to 348 and 353 to 355 viewed as images".
6. **Berkeley Lab's link** goes to `abc.lbl.gov` (the old address redirects to it); the Fermilab link note says automated requests are refused.
7. **Lobo and others** carry the article number (139511) and the PDG listing the *Int. J. Mod. Phys. A* 41 reference; MuLan's refereed report (Tishchenko and others, 2013) is named as the PDG's basis.
8. **A new link after the run:** NASA's "Ask an Astrophysicist" page on relativity and muons.
9. **The rule 3(c) note** is dated 13 December 2026 and names what turned up and was not read.
10. **The chapter summary and tutor** statements of what was read are updated to match.

## Source status after this check
| Idea | Source | Status |
|---|---|---|
| The mountain counts, factors, height | Frisch and Smith (1963) | **Re-read as page images (8 of 14 pages), all constants matched** |
| The ring lifetimes and γ | Bailey and others (1977) | Abstract only |
| Rossi and Hall's lifetime and "three times" | Rossi and Hall (1941) | Abstract only |
| The rest lifetime 2.1969811 µs | Particle Data Group 2026 | Read (summary) |
| Where muons are made (15 km) and the sea-level flux | PDG Cosmic Rays review, October 2021 | **Read (PDF text, by the agent)** |
| Muon basics, cosmic rays, relativity puzzle | Fermilab, Auger, DOE (two), CERN | **Read as raw page text** (Fermilab via a Wayback copy) |
| Muons and time dilation (plain official) | NASA Imagine the Universe (2020) | **Read as raw page text; not yet linked** |
| Pictures' credits and licences | Wikimedia Commons metadata | Confirmed |
| A storage ring; a decaying particle as a clock | none | **None found** (§29 rule 3(c)) |

## What was not checked
- Any page directly by me; frisch-smith pp. 344 to 345 and 349 to 352; the full text of Bailey and others, Rossi and Hall and Lobo and others (v3); the Nature, APS, AIP and DOI pages; the PDG pages for 2024 to 2026 beyond their lacking the passage; the pictures' files against the page's stated crops and resizes; Cosmicopia's muon answer.
- The agents' own limits: a fetch tool summarised the arXiv, MuLan and PDG live pages; a few pages needed a browser user-agent or a Wayback copy.
