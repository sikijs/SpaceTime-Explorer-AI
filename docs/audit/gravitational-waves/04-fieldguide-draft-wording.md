# Draft wording: Gravitational Waves Experiment 4, field guide ("the multi-messenger field guide")
Date: 2026-12-14 | Status: **BUILT on 2026-12-14 on the owner's "all defaults" (all nine decisions on their defaults); committed `589bbf2` (code); specification and `PROGRESS.md` updated; wording not yet approved line by line (§28.1).** Built: `MULTI_MESSENGER_FACTS`, `LIGHT_ARRIVALS`, `ARRIVAL_AXIS`, `arrivalLogFraction`, `speedGapEstimate` and `arrivalMultipleOfGamma` in `gravitationalWaveRealEventsExperiment.ts` (6 new tests), `GravitationalWaveRealEventsFieldGuide.tsx` (our own log-ruler, no copied image), wired inside the tutor's explanation after its links, 7 new render tests. **Changes from this draft made at the build:** the trip time uses "about 130 million light-years" (ESO, NASA) only, as 31.6 million seconds a year, not the 40 megaparsecs in metres first written; the myth table has five rows (decision 7); the ruler's labels were moved after the first browser view (a footnote line ran off the edge; stems cut through label text; the radio stem crossed a tick label); the quoted fragments are verbatim from the 2026-12-14 read. Step 10 of the clean-up plan; Gravity 1, 3, 4, 5, 6, 8, 9 and Gravitational Waves 2 and 3 are done (last commits `c3d4970`, `fdac3a8`). Pattern: the Gravitational Waves 2 and 3 guides and the Gravity 7 standard.

## 0. What this adds, and what it leaves alone
- **Adds** one field guide, "The multi-messenger field guide", shown after the tutor's explanation (so nothing in it gives away the guess about which event was louder and faster, §12), with a short "Going further" list.
- **Leaves alone:** the introduction, Parts 1 to 3, the Words and formulas box, the tutor's points 0 to 11 (including the light's 1.7 seconds, NGC 4993, the kilonova's blue-to-red change, gold and platinum, the real signals' 100 seconds and 3,000 cycles, the catalogue of 390 events and GW230529), the three link lists, the toy chirp and energy models and every existing number.
- **Does not repeat** those points. It adds what the page does not have: **how the hunt for the light unfolded hour by hour and day by day** (with our own picture), **what the 1.7-second gap says about the speed of gravity** (a calculation made on this page, beside the published limit), the **size of the search** (31 square degrees) and how it was narrowed, a timeline, and where the sources differ.
- **New physics-module numbers (tested):** the time light (or a wave) takes to cross a distance in megaparsecs; the fractional difference in speed that a 1.74-second gap would allow (calculated); the published limits as constants; the six arrival marks in seconds and their log-axis positions; a facts table.
- **A limit on the whole guide:** every page was read through a summarising fetch tool. Quotes below are verbatim from that read (2026-12-14); each must be re-checked on the live page before it is printed. No source gives reuse terms for its images, so **no image is copied**; the one diagram is our own.
- **Scope note.** The specification's "Not introduced" list excludes new physics formulas. The guide's one formula is a division (distance ÷ speed), marked "calculated here"; the published limit's own derivation is not reproduced.

## 1. Where each claim comes from (read status, 2026-12-14)
| # | Source (official) | What it gives the guide | Read | Notes |
|---|---|---|---|---|
| M1 | LIGO, Virgo, Fermi GBM and INTEGRAL, "Gravitational Waves and Gamma-rays from a Binary Neutron Star Merger: GW170817 and GRB 170817A", arXiv:1710.05834 (submitted 16 Oct 2017; ApJL 848:L13, 20 Oct 2017) | "observed time delay of (+1.74 ± 0.05) s between GRB 170817A and GW170817"; "constrain the difference between the speed of gravity and the speed of light to be between −3×10⁻¹⁵ and +7×10⁻¹⁶ times the speed of light"; "The probability of the near-simultaneous temporal and spatial observation ... occurring by chance is 5.0×10⁻⁸"; "the closest short GRB with a known distance" | Abstract read | **The abstract gives neither the distance travelled nor the emission-delay assumption behind the limit's two ends.** The body was not read. |
| M2 | LIGO Scientific Collaboration, Virgo and partners, "Multi-messenger Observations of a Binary Neutron Star Merger", arXiv:1710.05833 (submitted 16 Oct 2017; ApJL 848:L12) | merger time 12:41:04 UTC; "~1.7 s"; "initially localized to a sky region of 31 deg² at a luminosity distance of 40 (+8, −8) Mpc"; the optical transient "(SSS17a, now ... AT 2017gfo) in NGC 4993 ... less than 11 hours after the merger by the One-Meter, Two Hemisphere (1M2H) team using the 1 m Swope Telescope"; "independently detected by multiple teams within an hour"; "a blue transient that faded within 48 hours"; "redward evolution over ~10 days"; X-ray and radio "~9 and ~16 days, respectively, after the merger" | Abstract read | The abstract names no X-ray or radio telescope. |
| M3 | LIGO Scientific Collaboration, science summary "The dawn of multi-messenger astrophysics" (ligo.org/science-summaries/GW170817MMA/; no date, © 2024; already on this page's START list) | "within minutes of these initial detections telescopes around the world began an extensive observing campaign"; "about 6 minutes for automated LIGO data analysis to find" the candidate; Swope image "at 10.9 hours after the merger"; "x-ray image was taken 9 days after the merger by NASA's Chandra"; "16 days after the merger NRAO's Jansky Very Large Array (VLA) captured the radio image"; "The Swope telescope in Chile was the first to report a bright optical source" | Read | |
| M4 | NASA Science, "NASA Missions Catch First Light from a Gravitational-Wave Event" (science.nasa.gov/missions/chandra/...; 16 Oct 2017; already on the page's list) | Swift imaged the kilonova "on Aug. 18, 2017, about 15 hours after gravitational waves and the gamma-ray burst were detected"; "unexpectedly bright in ultraviolet light. It faded rapidly"; "Within 12 hours, observatories had identified the source"; Chandra "nine days after the source was discovered"; "We had to wait for nine days to detect it because we viewed it from the side" (Eleonora Troja); Hubble began imaging on 22 Aug; "dozens of ground-based observatories" | Read | The page's own "nine days after the source was discovered" differs from the papers' "after the merger" (section 8). |
| M5 | NASA Scientific Visualization Studio 12740, "Doomed Neutron Stars Create Blast of Light and Gravitational Waves" (16 Oct 2017; already on the page's list) | "Just 1.7 seconds after that, NASA's Fermi saw a gamma-ray burst"; Chandra "first detected X-rays ... On Aug. 26, 2017"; "Earlier observations did not see X-ray emission" | Read | One of its graph captions uses "first sign" and "shortly after" for the order of **reports**, not of arrival; not used. |
| M6 | ESO, press release eso1733 (16 Oct 2017; already after the tutor) | "About two seconds later" (gamma-ray burst); "About 70 observatories around the world also observed the event"; localisation "about 35 square degrees" (note 1); the source "about 130 million light-years" away | Read | 35 against the paper's 31 (section 8). |
| M7 | Already in the module and the page | 1.7 seconds; NGC 4993; 40 Mpc; 130 million light-years (`REAL_EVENT_FACTS`) | Already read | |

**Gaps, per §29 rule 3(c) ("no plain official page found"; searched 2026-12-14):**
1. **The distance used for the published speed limit, and the emission-delay assumption behind its asymmetric ends (−3×10⁻¹⁵ and +7×10⁻¹⁶):** not on the abstract page. The guide shows only the published limits and its own plain division, and says it does **not** reproduce the paper's derivation. The paper's body (arxiv.org/pdf/1710.05834) could be read in the build step if the owner wants the assumption stated.
2. **The telescopes that first saw the X-ray and the radio light:** M3 names Chandra and the VLA (in a figure caption); the papers' abstracts name none. Used as M3 prints them.
3. **A plain official page on why the X-rays were late,** beyond NASA's one quoted sentence ("because we viewed it from the side"). Quoted as NASA's words only; the mechanism is left to the tutor.
4. **A plain official page on the speed of gravity** (what the test means in simple words): none read besides the abstract. The guide explains it in its own words, marked.

## 2. The guide

**Heading:** The multi-messenger field guide
**Lead line:** "On the page you saw that the neutron-star merger GW170817 gave light as well as a gravitational wave. This guide follows the hunt for that light, hour by hour and day by day, asks what a gap of less than two seconds between the wave and the first light can tell us about gravity, and shows where the sources give slightly different numbers. Every item is marked as a measurement, a calculation made on this page, or something still open."

### Section 1: Myth, fact or still a mystery?
| Claim | Verdict | Plain reading |
|---|---|---|
| "The light and the wave arrived at the same moment." | **Myth** | The gamma-ray burst came "(+1.74 ± 0.05) s" after the wave (M1). Close, but not the same moment. |
| "Gravitational waves travel slower than light." | **Not found** | The published test puts any difference between their speeds between −3×10⁻¹⁵ and +7×10⁻¹⁶ times the speed of light (M1): at most a few parts in a thousand trillion. |
| "One telescope found the light." | **Myth** | One telescope, the 1 m Swope in Chile, was first, "less than 11 hours" after the merger, but "multiple teams" found it "within an hour" and about 70 observatories took part (M2, M6). |
| "All the light arrived at once." | **Myth** | Gamma rays after 1.7 seconds; visible light within hours; ultraviolet about 15 hours; X-rays about 9 days; radio about 16 days (M2, M3, M4). |
| "The gravitational-wave detectors pointed at the galaxy." | **Half right** | They gave a patch of sky of about 31 square degrees; the light found the galaxy, NGC 4993 (M2). |
| "The two events seen so far with light and wave together were both neutron-star mergers." | **Do not claim.** | Only GW170817 has been confirmed with light on this page's sources; the tutor already covers the Fermi report on GW150914 that was never confirmed. (Dropped from the table if the owner prefers; see decision 7.) |

### Section 2: How the hunt unfolded, with a picture
Draft: "The merger time was 12:41:04 UTC on 17 August 2017 (M2). The picture below puts the main arrivals on one ruler. Because the gaps run from under two seconds to over two weeks, the ruler is **logarithmic**: each step to the right is ten times longer than the one before."
**Steps (all from M2 to M5):** 1.7 seconds: Fermi's Gamma-ray Burst Monitor sees a burst (INTEGRAL's shield also sees it). About 6 minutes: LIGO's automated analysis finds the wave candidate (M3); "within minutes" telescopes begin a campaign (M3). Initial position: 31 square degrees at 40 Mpc (M2). Less than 11 hours (10.9 hours in the image): the Swope telescope reports a bright optical source in NGC 4993; "multiple teams" confirm it "within an hour" (M2, M3). About 15 hours: Swift sees it "unexpectedly bright in ultraviolet" (M4); it "faded within 48 hours" (M2). 22 August: Hubble begins imaging (M4). About 9 days: Chandra sees X-rays (M2, M3). About 16 days: the VLA sees radio (M2, M3).
**Picture (our own):** a horizontal ruler on a log scale of **time since the merger**, from 1 second to about 20 days, with five labelled marks: Fermi GBM (gamma rays) 1.7 s; Swope (visible light) 10.9 hours; Swift (ultraviolet) about 15 hours; Chandra (X-rays) 9 days; the VLA (radio) 16 days. Each mark has its own colour and its own label with its time in plain units. A seventh item, "the wave itself, time zero", is described but not drawn (it cannot sit on a log scale). Labelled "times as published; ruler drawn here".
**Caption:** *How to read this picture* (what the ruler is; why logarithmic; what each mark and colour is; "since the merger" means time after the wave arrived; the instrument beneath each label); a worked moment (10.9 hours is 39,240 seconds, about 23,000 times as long as the 1.7 seconds); three look-at / what-it-means / why-it-matters items (the huge spread from 1.7 seconds to 16 days; the order of the marks; the one telescope named under each mark); a "Where the real picture comes from" line (*Measured:* all five times, by Fermi, Swope, Swift, Chandra and the VLA, as published; *Calculated here:* the seconds and the ruler positions; *Imagined:* nothing).

### Section 3: What a gap of 1.7 seconds says about gravity
Draft: "The wave and the gamma rays travelled for about 130 million years (M6) and arrived 1.74 seconds apart (M1). That is a very small gap for a very long trip. Calculated here: 130 million years is about 4 × 10¹⁵ seconds (40 Mpc, about 1.2 × 10²⁴ metres, at the speed of light), so 1.74 seconds out of 4 × 10¹⁵ is about 4 × 10⁻¹⁶ of the trip. If gravitational waves went even a little faster or slower than light, the gap would have grown to be far more than that. The published test turns this into a limit on the difference between the speed of gravity and the speed of light: between −3×10⁻¹⁵ and +7×10⁻¹⁶ times the speed of light (M1), the same size as the number we just found, to within a few. (The paper also allows for the two signals leaving the merger at slightly different moments, so its limit is not just this division; we do not reproduce that part.)"
**Where it comes from:** *Measured:* the delay and the limit (M1), the distance (M2, M6). *Calculated here:* the trip time and the 4 × 10⁻¹⁶. *Not claimed:* the paper's emission-delay assumption (gap 1).

### Section 4: How big was the search?
Draft: "From the waves alone, LIGO and Virgo placed the source in a patch of sky of about 31 square degrees (M2); ESO says about 35 (M6). That is the 'large region of the southern sky' within which telescopes had to find one new point of light. The light found it in under 11 hours, in a galaxy at about the same distance (M2, M6). The distance from the waves (40 Mpc, with a spread of 8 either way) and the distance of NGC 4993 (about 40 Mpc) agreed (M2, M6), which is how astronomers knew they had the right galaxy."
**Where it comes from:** *Measured:* 31 or 35 square degrees, the distances. No calculation. (The comparison with the number of full Moons or the share of the sky is left out: decision 5.)

### Section 5: A timeline
14 September 2015 GW150914 (the Fermi report of a 0.4-second flash, never confirmed, is on the page) · 17 August 2017 GW170817 and its light · 16 October 2017 the announcements (NASA, ESO; the two papers are submitted to arXiv) · 20 October 2017 the gamma-ray paper is published in ApJL (M1) · 26 May 2026 the catalogue of 390 events (already on the page). **Only dates on pages read.**

### Section 6: How sure are we?
| Finding | How it is known | How sure |
|---|---|---|
| The gamma-ray burst came 1.74 ± 0.05 s after the wave | Fermi, INTEGRAL, LIGO, Virgo | **Measured** |
| The speed of gravity differs from the speed of light by between −3×10⁻¹⁵ and +7×10⁻¹⁶ | The paper | **A published limit**, with assumptions we did not read |
| About 4 × 10⁻¹⁶ of the trip | Calculated here | **A rough calculation**, not the paper's |
| Optical light within 11 hours; X-rays ~9 days; radio ~16 days | Swope, Chandra, VLA | **Measured**, rounded |
| Why the X-rays were late | NASA's one sentence | **Not settled here:** left to the tutor |

### Section 7: Where the sources differ, and what this guide does not tell you
- **The gap:** (+1.74 ± 0.05) s (M1), "~1.7 s" (M2), "Just 1.7 seconds" (M5), "About two seconds" (M6), "Less than two seconds" (M3): roundings of one measurement.
- **The search area:** 31 square degrees (M2) against about 35 (M6): the sources do not say why; the paper's abstract says "initially".
- **The first optical sighting:** "less than 11 hours" (M2), "10.9 hours" (M3), "Within 12 hours" (M4, M5).
- **The X-rays:** "~9 days after the merger" (M2, M3) against NASA's "nine days after the source was discovered" (M4) and a first detection dated 26 August 2017 (M5): the first and the last agree on nine days after 17 August; NASA's phrase measures from a different starting point.
- **The ultraviolet:** Swift's first look at "about 15 hours" (M4) against the paper's "a blue transient that faded within 48 hours" (M2): two different statements, not a clash.
- **How many observatories:** "About 70" (M6) against "dozens" (M4).
- **Not covered:** why the X-rays came late (the tutor and NASA's one sentence), the kilonova and gold (the page's points 10), the speed-limit derivation (gap 1), tests of Lorentz invariance and the equivalence principle (the paper also reports these), the distance from the waves as a way to measure the Universe (Gravitational Waves 7), and later events.

## 3. "Going further" (links after the guide)
1. LIGO, Virgo, Fermi GBM and INTEGRAL, "Gravitational Waves and Gamma-rays from a Binary Neutron Star Merger: GW170817 and GRB 170817A" (arXiv:1710.05834): "the gamma-ray paper: the 1.74-second delay and what it says about the speed of gravity (the abstract is a few lines)."
**Only one new link, because the page's three lists already carry LIGO's press release and science summaries (including the multi-messenger one, M3), the multi-messenger paper (M2), NASA's Chandra release and visualisation (M4, M5) and ESO's release (M6).** Each is re-read before its link text is approved (§29).

## 4. Decisions for the owner (defaults marked)
1. **Picture. Default: our own log-ruler of arrival times** (section 2), five marks, no copied image. Alternative: a plain table of the five times.
2. **The speed-of-gravity section** (section 3), with the plain division as "a calculation made on this page" beside the published limit. **Default: yes.** Alternative: quote the published limit only and leave out the division.
3. **Reading the body of arXiv:1710.05834** to state the distance and emission-delay assumption behind the limit. **Default: no;** say plainly that the guide does not reproduce the derivation (gap 1).
4. **The ultraviolet mark (Swift, about 15 hours)** on the ruler. **Default: yes,** from NASA (M4).
5. **A full-Moon or share-of-sky comparison for the 31 square degrees.** **Default: leave out** (it needs a number, the Moon's or the sky's area, from a page not read; ESO's "several hundred full Moons" for 35 square degrees is the only comparison on a page read, and it does not match a simple sum).
6. **The first row of the myth table ("time zero")**, the order of reports vs arrival. **Default: left out** (M5's caption is ambiguous).
7. **The last myth row (other events seen with light).** **Default: drop it** (the page's tutor already covers GW150914's unconfirmed flash; the claim "only one so far" would need a dated count). Table has five rows.
8. **Links. Default: one** (above). Alternative: also repeat the page's own list.
9. **Length.** Seven numbered sections, as drafted (this tutor already carries eleven points).

## 5. Planned steps after approval (one at a time)
1. Re-check every quoted fragment on the live pages (M1 to M6); settle decisions 1 to 9.
2. Module functions and tests in `gravitationalWaveRealEventsExperiment.ts` (the trip time and the fractional gap, the published limits, the arrival marks and log positions, the facts table).
3. Build the guide component and wire it inside the tutor's explanation after its links; render tests.
4. Chrome check; specification ("Audit Update: field guide"); tracker; commit only when asked.
