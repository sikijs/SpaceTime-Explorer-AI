# Source re-check: Cosmic Horizons Experiment 10 (Does time tick faster on the Moon?), re-audit step 2
Date: 2026-12-09 | Read-only: no page, test or specification changed | Companion to `10-reaudit-gap-report.md`

## How this was done, and its limit
Three research helpers fetched the pages below on 2026-12-09. **Every page was read through a fetch tool that summarises the page, not as raw text.** The quoted wording is the summariser's, so each quote must be checked on the live page before it goes into learner-facing text. The two arXiv PDFs could not be parsed; the HTML versions were used. Nothing was read in full, as the specification already notes for the October read.

## 1. The page's "as of October 2026" claims
| # | Claim on the page | Result | Page read |
|---|---|---|---|
| 1 | No clock on the Moon has been compared with one on the Earth | **Not verified, no contrary evidence.** NASA says it *will* deploy an ensemble of atomic clocks at the Moon. Two lander flights (Blue Ghost 2, Griffin, "no earlier than November 2026") were seen only as search snippets and not read. | NASA "Lunar Time", updated 28 Oct 2026 |
| 2 | ACES has published no result | **Still true.** CNES (23 Oct 2026): no gravity result; next step is the final in-orbit checkout review. Nothing found for 23 Oct to 9 Dec; absence is not proof. | CNES news 23 Oct 2026; ESA ACES page 20 Aug 2025 |
| 3 | Artemis II: launched 1 April, flew round the Moon 6 and 7 April, returned 10 April 2026 | **Mostly confirmed.** Launch 1 April and splashdown 10 April confirmed. NASA's release gives the flyby as 6 April only, so "6 and 7 April" is **unconfirmed**. Avoid quoting a time zone (the sources disagree on PDT and EDT). | NASA news release; NASA Artemis II page (updated 6 Oct 2026) |
| 4 | CGPM, 13 to 15 Oct 2026, Resolution 6 asks for a lunar reference time scale and gives no rate difference | **Still true.** Title: "On the definition of an international lunar reference time scale and its traceability to UTC". A secondary page (23 Oct 2026) says it does not choose between TCL and a scaled version. The resolution text itself was not read (DOI 10.59161/CGPM2026RES6E). | BIPM `cgpm-2026`; lilting.ch (secondary) |
| 5 | April 2024: White House asked NASA for a "Coordinated Lunar Time" plan by end of 2026 | **True, with a wording fix.** The request is for an "implementation strategy for Coordinated Lunar Time (LTC) by December 31, 2026", with four other departments. No sign it is published yet. The page's "plan" should read "implementation strategy". | OSTP release 2 April 2024 (archived `bidenwhitehouse.archives.gov`; the `whitehouse.gov` URL gives 404) |
| 6 | IAU defined TCL in 2024 | **True, via NASA only.** Both iau.org PDF URLs gave 404; the resolution was not read. | NASA "Lunar Time" |
| 7 | NIST: about 56 microseconds a day | **Still true.** | NIST news, 12 Aug 2024 |

**Nothing new found between October and 9 December 2026:** no ACES result, no lunar-surface clock result, no published NASA time standard (NASA's page, 28 Oct, says it is still coordinating), no BIPM follow-up. Not read: the CIPM 2026 decision documents and the arXiv paper NovaMoon (2602.08432), both seen only as search results.

**So the status label and the "as of" lines probably need only the date changed to December 2026, plus the two wording fixes (item 3's "6 and 7 April" and item 5's "implementation strategy").** The owner decides.

## 2. The page's links
| Link on the page | Loads | Description still accurate? |
|---|---|---|
| NIST: What time is it on the Moon? | Yes (12 Aug 2024) | Yes |
| BIPM: 28th CGPM | Yes (13 to 15 Oct 2026, seven resolutions) | Yes. It names Resolution 6; nothing to fix. |
| NASA: Artemis II | Yes (updated 6 Oct 2026) | Yes, but the flight is over, so no wording may sound upcoming |
| NASA: Moon fact sheet | Yes (updated 11 Jan 2024) | Yes. Radius 1,737.4 km, gravity 1.62 m/s², 1.022 km/s. The 384,400 km figure was not shown in the summary, and nothing contradicts it. |
| ESA: ACES finds its home in orbit | Yes (25 April 2025) | Mostly. It gives "results shared after validation" and no date; the link text "when their results are expected" over-promises. Reword. |
| arXiv:2402.11150 (Ashby and Patla) | Yes, still version 1 | Yes. The journal version (Astronomical Journal, DOI 10.3847/1538-3881/ad643a) comes from the specification and was **not re-verified**. |
| arXiv:2511.02709 ("Lunar Time") | Yes, still version 1 (4 Nov 2025), no journal version found | Yes |

## 3. The 56 against 58.7 microseconds question (open since October)
What the page says now (note under Table 3): some sources quote 58.7, and that compares two **coordinate time scales** (TCL and TT), not two clocks. The specification (row 241) says 58.7 is "56 plus 2.7".

What the re-check found:
- **Ashby and Patla (arXiv:2402.11150)** give "an extra 56.02 microseconds per day" for a clock near the Moon's equator, and **58.707278 for clocks at the L4 and L5 points**, with 58.612 and 58.620 for L1 and L2. So 58.7 appears there as a different quantity (clocks at Lagrange points), not as the surface figure.
- **"Lunar Time" (arXiv:2511.02709):** the helper could not find the string "58.7". It found about 56 and about 2.7 microseconds a day, and a section saying a universal TCL to TT difference does not exist.
- **NASA's "Lunar Time" page** says that, seen from the Moon, an Earth clock appears to **lose an average of 58.7 microseconds per Earth day**.

**Conclusion:** our explanation of 58.7 (the sum of 56 and 2.7 as a coordinate-time difference) is not supported by either paper, and NASA uses 58.7 on a different footing again. I do not know the correct explanation. **Before any wording is drafted, the 58.7 note needs a read of NASA's page and the two papers as whole texts, not summaries.** Until then the page's note may be wrong, and I would say that to the learner rather than guess. (CLAUDE.md §8, §20.)

## 4. Plain official pages for the ideas the introduction explains (§29 rule 3, 3(c))
| Idea | Result |
|---|---|
| Lunar time scale, UTC counterpart, TCL | **Found:** NASA "A Time Standard for the Moon" (28 Oct 2026; very plain, best fit; mentions TCL in one line, not TT). NIST (2024). ESA "Telling time on the Moon" (27 Feb 2023; plain but thin and dated). |
| Coordinate time and Terrestrial Time (TT) | **No plain official page found** (searched 2026-12-09, "NASA Lunar Coordinate Time LCRS lunar time standard" and the NASA page). Candidate found but not fetched: Ashby's NIST paper, https://tf.nist.gov/general/pdf/3278.pdf (technical, not plain). Under rule 3(c) the introduction defines it in its own words, as it does now. |
| UTC and why the world follows it | **Found:** BIPM "Coordinated Universal Time (UTC)" (undated; about 80 laboratories, about 450 clocks) and NIST "Introduction to UTC(NIST)" (updated 29 May 2026; does not say why the world follows it). Best used together. |
| Geostationary orbit | **Found:** NASA Earth Observatory "Catalog of Earth Satellite Orbits" (updated 14 Nov 2025; 42,164 km from the centre, about 36,000 km up). |
| Lunar navigation (LunaNet) | **Found:** NASA "LunaNet" (updated 18 Aug 2026; NASA, ESA and JAXA framework). It does **not** explain why timing needs clocks. **No plain official page found for that point** (searched; technical candidates not fetched: a NASA LCRNS paper and arXiv 2509.08871). |
| ESA Moonlight | **Found:** ESA "Moonlight programme" (15 Oct 2024; five satellites, initial services end of 2028). It does not mention clocks, and its schedule should be re-checked before quoting. |
| Relativity and GPS clocks | **Found:** NIST "Putting Einstein to the Test" (April 2025: GPS clocks lose 7 and gain 45 microseconds a day, net 38). No NASA page fetched. |

## 5. Image candidates for the hook (none downloaded)
| Candidate | Source and terms as shown | Shows | Fit |
|---|---|---|---|
| "Hello, Moon" (art002e004411), 1920×1440 | NASA, credit "JSC"; no usage text on the page | The Orion spacecraft with the Moon in the distance, 3 April 2026 | Good hook image; licence line needs NASA's guidelines page read |
| "Seriously Moonstruck" (art002e012129), 1920×1280 | NASA, "Credit: NASA"; no usage text | The lower half of the Moon at the flyby, 6 April 2026 | Good |
| "A Moodier Moon" (art002e012178), 1920×1280 | NASA; no usage text | The Moon at the flyby, darker exposure | Alternative |
| ACES in space | ESA/NASA, "ESA Standard Licence"; size not shown, file 54 KB, likely small | A camera still of ACES on Columbus, 25 April 2025 | Fits the clocks, but low resolution |
| ACES on Columbus | ESA-D. Ducros, "ESA Standard Licence"; about 0.28 megapixel | ACES mounted on Columbus; photograph or illustration not confirmed | Too small |

**Licence points to settle before using any image:** NASA's pages show no licence line, so NASA's media usage guidelines must be fetched and read; the "ESA Standard Licence" terms must be read before an ESA image is used. What each file shows rests on the page descriptions, not on opening the file. No Wikimedia Commons page was checked.

## What this means for step 3 (wording)
1. A hook that fits the facts: people have just flown round the Moon (confirmed) and the world's timekeepers have asked for a clock for the Moon (confirmed). It must not give the sign or size (§12).
2. Dates to "December 2026", with the two wording fixes (6 April only, "implementation strategy"). The status label can stay as it is, unless the owner wants "no clock on the Moon" softened, since it is "not verified" rather than confirmed.
3. The ACES link text and an Artemis II tense need small fixes.
4. The 58.7 note stays flagged until the sources are read in full (section 3).
5. Plain pages to add (all read): NASA "A Time Standard for the Moon", ESA "Telling time on the Moon", BIPM UTC, NIST UTC(NIST), NASA's orbit catalogue, NASA LunaNet, ESA Moonlight, NIST "Putting Einstein to the Test".
6. §29 3(c) rows to record: coordinate time and TT; why lunar navigation needs clocks; ESA Moonlight timing.

## Not checked
Any page as raw text; the two papers in full; the BIPM resolution text; the IAU resolution; the licence terms for any image; whether any lander has flown a clock (snippets only); the ESA Moonlight schedule; the journal DOI for Ashby and Patla.
