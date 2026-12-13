# Draft wording: Gravity and Curved Spacetime Experiment 9, field guide ("real clocks in orbit: GPS")
Date: 2026-12-13 | Status: **BUILT on 2026-12-13 on the owner's "all defaults" (all nine decisions on their defaults); committed `5f9eef5` (code); specification and `PROGRESS.md` updated; wording not yet approved line by line (§28.1).** Built: `lightDistanceMetres`, `uncorrectedClockCheck`, `galileoHeightNet`, `clockSteadinessRatios`, `logFraction`, `clockCostBars` and a facts table in `gpsTimeDilationExperiment.ts` (6 new tests), `GpsTimeDilationFieldGuide.tsx` (our own log-scale bar diagram, no copied image), wired after the tutor's links, 7 new render tests. **Changes from this draft made at the quote re-check and the build:** every quoted fragment matched the live page (GPS.gov's figures carry a "≤" before 2.0 m and 30 nanoseconds, kept); the draft's "1.8 over 12 hours" and other figures are as printed; the diagram's footnote was shortened to fit; the page's net at GPS height is 4.46 × 10⁻¹⁰ (38.5 µs a day), so the time to reach 4.9 m is about 37 seconds. Sixth and last Gravity experiment of Step 10 of the clean-up plan (Gravity 3, 4, 5, 6 and 8 are done: `470a2ec`, `069b35a`, `e469d89`, `d097e37`, `995e00b`). Pattern: their guides and the Gravity 7 standard.

## 0. What this adds, and what it leaves alone
- **Adds** one field guide, "The GPS field guide", shown after the tutor's explanation (so nothing in it gives away the three predictions, §12), with a short "Going further" list of links.
- **Leaves alone:** the introduction, Parts 1 to 3, the Words and formulas box, the tutor's nine points (including the factory frequency offset, NTS-2 in 1977, Galileo 5 and 6 in 2018 and Gravity Probe A), the "Go deeper" box and the closing synthesis, the seven links already on the page, every existing number and the physics.
- **Does not repeat** what the page already covers: the 30 cm per nanosecond and 1 microsecond = 300 m, the 31 satellites at 20,200 km, the 38 microseconds a day and its 11 km, the NTS-2 and Galileo tests. The guide adds what the page does not have: how a phone finds its place and its own clock, what a small clock error costs in distance (with the smartphone's published accuracy turned into a time), how steady the clocks are compared with the effect, the other navigation systems and their heights, uses of GPS time beyond maps, and a timeline.
- **New physics-module numbers (tested):** (1) the distance light covers in a given time; (2) how long an uncorrected clock gaining the page's relativity net would take to reach the smartphone's 4.9 m; (3) the same net for a Galileo-height orbit, from the page's own formula; (4) how many times larger the relativity shift over 12 hours is than a Galileo clock's own wander; (5) the log-axis bar positions; (6) a facts table. Everything else is quoted from a page that was read.
- **A limit on the whole guide:** every page was read through a summarising fetch tool. **Every quoted fragment must be re-checked on the live page before it is printed** (the first step of the build). No source gives reuse terms for its images, so **no image is copied**; the one diagram is our own.

## 1. Where each claim comes from (read status, 2026-12-13)
| # | Source (official) | What it gives the guide | Read | Notes |
|---|---|---|---|---|
| G1 | GPS.gov, "GPS Accuracy" (www.gps.gov/gps-accuracy) | "GPS-enabled smartphones are typically accurate to within a 4.9 m (16 ft.) radius under open sky"; signal-in-space error "≤2.0 m ... with 95% probability" and "URE is not user accuracy"; "time transfer accuracy relative to UTC(USNO) of ≤30 nanoseconds ... 95% of the time" with "a specialized time transfer receiver at a fixed location" | Summarised | **The old addresses (`/systems/gps/performance/accuracy/` and others) return 404; these are the current ones, found from GPS.gov's own home page.** The page prints no date and gives no confidence level for the 4.9 m. |
| G2 | GPS.gov, "GPS and Telling Time" (www.gps.gov/gps-and-telling-time) | "determine the time to within 100 billionths of a second"; synchronisation of "communications systems, power grids, financial networks, and other critical infrastructure" | Summarised | No date printed. |
| G3 | GPS.gov, "What Is GPS?" (www.gps.gov/what-gps) | "Major communications networks, banking systems, financial markets, and power grids depend heavily on GPS for precise timing and time synchronization." | Summarised | No date printed. |
| G4 | GPS.gov, "Space Segment" (www.gps.gov/space-segment) | "As of July 3, 2023, there were a total of 31 operational satellites"; "approximately 20,200 km"; "circles the Earth twice a day"; "at least four satellites from virtually any point on the planet" | Summarised | The page never says why four are needed. Already used on this page's intro (31 on 3 July 2023). |
| G5 | GPS.gov, "Other Global Navigation Satellite Systems (GNSS)" | BeiDou "35 satellites"; Galileo "24+"; GLONASS "24+"; NavIC "7"; QZSS "7+" | Summarised | **Counts carry no date on the page**: the guide says "as that page lists them". |
| G6 | NASA, "GPS" (nasa.gov/directorates/somd/space-communications-navigation-program/gps/; "Page Last Updated: Sep 25, 2023") | first NAVSTAR satellite launched "in 1978"; "The 24 satellite system became fully operational in 1993"; "over 30 operational satellites, each equipped with redundant atomic clocks"; "Each satellite transmits its position and time"; "The receiver is able to determine its position by calculating how long it took for the signals to reach it" | Summarised | **No page I read gives the "initial operational capability" or the 2000 civilian-accuracy date; the guide does not claim them.** NASA's page says nothing of four satellites or relativity. |
| G7 | ESA, "What about errors?" (esa.int/articles/what-about-errors; 3 August 2011) | the receiver's clock is "a small quartz oscillator like those found in a wristwatch"; "The solution is to re-set the receiver's time to the satellite's time continuously"; done "using an approximation method involving signals from at least four satellites"; "one second in 100 million years" for the satellites' clocks | Summarised | An old (2011) page. It does not explain why four. |
| G8 | ESA, "What is Galileo?" and "Galileo satellites and constellation" (17 November 2026) and "Galileo's clocks" (1 August 2011) | altitude "23 222 km", "three equally spaced orbital planes", 56 degrees, "24 satellites plus 6 spares"; passive hydrogen maser "to within 0.45 nanoseconds over 12 hours"; rubidium "1.8 nanoseconds over 12 hours"; "metre-level accuracy" | Summarised | The orbital period is not printed. The ESA 2018 Einstein page (already linked on our site) says "one second in three million years" for the maser. |
| G9 | NIST, "Putting Einstein to the Test" (created 3 April 2025, updated 17 April 2025; already linked) | 7 microseconds slow, 45 faster, "38 microseconds per day faster" | Summarised | Already used in the tutor. |
| G10 | NASA Space Place, "How Does GPS Work?" (article updated 27 June 2019) | "within a few yards"; "distance from four or more GPS satellites" | Summarised | Used only for the "few yards" difference. |

**Gaps, per §29 rule 3(c) ("no plain official page found"; searched 2026-12-13):**
1. **No page read explains why four satellites are needed** (three for a place, a fourth for the receiver's clock). G7 says the receiver sets its clock from "at least four satellites"; the reasoning is the guide's own and is marked as such.
2. **GPS.gov's dates for the first operation, full operation and the end of intentional degradation of civilian GPS (the early 1990s and 2000)**: not found. The guide uses NASA's 1978 and 1993 and claims no more.
3. **Galileo's orbital period** (ESA's pages do not print it).
4. **The confidence level of GPS.gov's 4.9 m**: not printed.
5. **A dated count of other systems' satellites**: GPS.gov prints none.
6. **GPS.gov's pages carry no update dates** in the fetch; the guide says "read 13 December 2026" and prints no GPS.gov date.

## 2. The guide

**Heading:** The GPS field guide
**Lead line:** "On the page you saw why a satellite's clock runs fast, and how scientists checked it. This guide shows how a phone uses those clocks: how it finds its place and its own time, what a small clock error costs in metres, how steady the clocks are, which other satellite systems exist, and what else GPS time is used for. Every item is marked as a measurement, a calculation made on this page, or something still open."

### Section 1: Myth, fact or still a mystery?
| Claim | Verdict | Plain reading |
|---|---|---|
| "Your phone needs an atomic clock to use GPS." | **Myth** | ESA: a receiver has "a small quartz oscillator like those found in a wristwatch" and re-sets its time to the satellites' continuously (G7). |
| "The satellites track your phone." | **Myth** | NASA: "Each satellite transmits its position and time" and receivers pick the signals up (G6). The phone only listens. |
| "Only the United States has satellite navigation." | **Myth** | GPS.gov lists BeiDou, Galileo, GLONASS, NavIC and QZSS (G5). |
| "GPS is only for maps." | **Myth** | GPS.gov: networks, banks, markets and power grids rely on it for timing (G2, G3). |
| "Without the relativity correction GPS would be a little off." | **Myth** | ESA says uncorrected relativity would cause navigation errors of around 10 km a day (ESA 2018 page, already linked; the page's own figure is about 11 km). |
| "GPS is a recent invention." | **Fact, partly** | The first NAVSTAR satellite launched in 1978 and the 24-satellite system was fully operational in 1993 (NASA, G6). |

### Section 2: How a phone finds its place and its own time
Draft: "Each satellite sends out its position and the time (NASA, G6). The receiver compares that time with the time on its own clock to find how long the signal took, and since the speed of light is known, that gives a distance (ESA, G7; NASA, G6). Distances from several satellites pin the receiver down (ESA, G8). But the receiver's own clock is only a wristwatch-grade quartz clock, so its times are a little wrong. ESA says the solution is to re-set the receiver's time to the satellites' time continuously, using signals from at least four satellites (G7). **Our own explanation, not a source's:** a position needs three numbers (how far east, north and up) and the receiver's clock error is a fourth unknown, so four signals are needed. GPS.gov says the 24-slot arrangement lets a user see at least four satellites from nearly anywhere (G4)."
**Where it comes from:** *Stated:* NASA, ESA, GPS.gov. *Our explanation:* the count of unknowns (gap 1).

### Section 3: What a clock error costs in metres
Draft: "Light goes about 30 centimetres in a nanosecond, so a timing error turns into a distance error (the page's introduction says so). GPS.gov says smartphones are typically accurate to within a 4.9 m radius under open sky (G1). 4.9 m is the distance light covers in 16 nanoseconds, so a clock error of about 16 nanoseconds is already as large as the smartphone's typical error. Now put in the page's own relativity number. A satellite clock that gains 4.46 × 10⁻¹⁰ of a second each second (the page's net, tutor point 4) would add 16 nanoseconds in about 37 seconds. So, left uncorrected, the relativity effect alone would use up the smartphone's whole 4.9 m in well under a minute. (This is a calculation made on this page. The 4.9 m includes errors from other causes, so it shows how fast the one effect adds up, not a precise budget.)"
**Picture (our own):** a horizontal bar diagram on a **logarithmic axis**: how far light travels in four times: 16 nanoseconds (4.9 m, the smartphone's typical error), 100 nanoseconds (30 m, GPS.gov's "within 100 billionths of a second" for time), 1 microsecond (300 m), and one day of the page's relativity gain, 38.5 microseconds (about 11.5 km). Labelled "calculated here".
**Caption:** *How to read this diagram* (what a bar is, what a nanosecond and a microsecond are, why the axis is logarithmic), a worked moment (16 ns × 0.3 m per ns = 4.9 m; 1 µs × 300 m = 300 m), three look-at / what-it-means / why-it-matters items (the shortest bar; the step from 100 ns to 1 µs; the longest bar), and a "Where the real picture comes from" line (*Measured:* GPS.gov's 4.9 m and 100 billionths of a second; *Calculated here:* every bar; *Imagined:* nothing).

### Section 4: How steady are the clocks?
Draft: "ESA says a Galileo satellite's passive hydrogen maser clock measures time to within 0.45 nanoseconds over 12 hours, and its rubidium back-up to within 1.8 nanoseconds (G8). Over the same 12 hours the page's relativity gain for a satellite adds up to about 19 microseconds (38.5 ÷ 2). That is about 43,000 times the maser's wander and about 11,000 times the rubidium's. (Calculated here.) The effect is far bigger than the clocks' own errors, which is why it has to be corrected, and why a clock this steady can see it. NASA says each GPS satellite has redundant atomic clocks (G6)."
**Where it comes from:** *Stated:* ESA (G8), NASA (G6). *Calculated here:* the two ratios, from the module.

### Section 5: Not only GPS: other systems and their heights
Draft: "GPS.gov lists other systems: BeiDou, Galileo, GLONASS, NavIC and QZSS, with satellite counts it does not date (G5). ESA says Galileo's satellites fly in three orbital planes at 23,222 km, with 24 satellites and 6 spares (G8); GPS flies at about 20,200 km (G4). The balance altitude on this page, where the speed and height effects cancel, is about 3,185 km. Both systems are far above it, so the height effect wins and their clocks run fast. With this page's own formula for a circular orbit, a Galileo-height clock gains about 40.7 microseconds a day, a little more than the GPS-height 38.5. (Calculated here: these are the page's simplified numbers, and Galileo's actual correction is not stated by a source we read.)"
**Where it comes from:** *Stated:* GPS.gov, ESA. *Calculated here:* the 40.7, from the page's formula.

### Section 6: Beyond maps: GPS as a clock
Draft: "GPS.gov says users can determine the time to within 100 billionths of a second (G2), and that major communications networks, banking systems, financial markets and power grids depend heavily on GPS for precise timing and synchronisation (G3). A specialised receiver at a fixed location can reach a time accurate to ≤30 nanoseconds of UTC(USNO), 95 percent of the time (G1). So the same relativity correction that keeps your blue dot right also keeps those networks' clocks in step."
**Where it comes from:** *Stated:* GPS.gov (G1 to G3). The "keeps networks' clocks in step" link is our summary of what the pages say (the pages do not name the relativity correction in this context).

### Section 7: A timeline
23 June 1977 NTS-2 launched with the first caesium clock in orbit (the tutor's point 8) · 1978 first NAVSTAR satellite launched (G6) · 1993 the 24-satellite system fully operational (G6) · 2014 Galileo 5 and 6 put in the wrong orbits (ESA 2018 page) · 4 December 2018 ESA's release of the Galileo relativity result · 3 July 2023 GPS counted 31 operational satellites (G4). **Only dates that appear on a page that was read.**

### Section 8: How sure are we?
| Finding | How it is known | How sure |
|---|---|---|
| GPS satellite clocks run about 38 microseconds a day fast | NIST; the page's own calculation; NTS-2 and Galileo checks | **Settled; tested to about 1 percent (NTS-2) and 0.0002 percent (Galileo, height effect only)** (the page's own figures) |
| A smartphone is typically within 4.9 m under open sky | GPS.gov | **Stated, no confidence level given** |
| An uncorrected 38.5 µs a day would add 4.9 m in about 37 seconds | Calculated here | **A calculation**, using one effect only |
| Galileo-height clocks gain about 40.7 µs a day | Calculated here with the page's formula | **A calculation, not a published figure** |
| A receiver needs at least four satellites | ESA, GPS.gov | **Stated; the reason (an extra unknown for the clock) is our explanation** |

### Section 9: Where the sources differ, and what this guide does not tell you
- **How many satellites:** NASA says "over 30" and Space Place "30+" (both undated or older); GPS.gov counted 31 operational on 3 July 2023 and says GPS "now effectively operates as a 27-slot constellation". The guide says 31, dated.
- **How accurate:** Space Place says "within a few yards" (2019); GPS.gov says 4.9 m (a smartphone, open sky) and that the 2.0 m signal-in-space error "is not user accuracy". The guide uses 4.9 m.
- **How steady a clock is:** ESA's 2018 page says "one second in three million years" for the hydrogen maser; ESA's 2011 "What about errors?" page says "one second in 100 million years" for the "super-accurate" satellite clocks. They are different claims about different clocks; the guide quotes neither as a general rule.
- **Not covered:** why the Earth's spin and the oval orbit add small corrections (the tutor's point 7), other error sources (the atmosphere, buildings), augmentation systems, the full receiver arithmetic, and the dates when GPS was first declared operational beyond NASA's 1993.

## 3. "Going further" (links after the guide)
GPS.gov, "GPS Accuracy" (G1) · GPS.gov, "GPS and Telling Time" (G2) · GPS.gov, "Space Segment" (G4) · NASA, "GPS" (G6) · ESA, "What about errors?" (G7) · ESA, "Galileo satellites and constellation" (G8). **Not repeated:** the seven links already on the page. **Each is re-read before its link text is approved (§29).**

## 4. Decisions for the owner (defaults marked)
1. **Pictures. Default: our own log-scale bar diagram only** (section 3); no copied image. Alternative: a map-style drawing with circles.
2. **The "about 37 seconds" calculation** (section 3). **Default: keep,** with the honesty line that the 4.9 m includes other errors.
3. **The Galileo-height calculation (40.7 µs a day)** (section 5). **Default: keep,** marked "calculated here, not a published figure".
4. **The clock-steadiness comparison** (section 4: 43,000 and 11,000 times). **Default: keep.**
5. **"Why four satellites"** (section 2) as our own explanation, marked as ours. **Default: keep, marked.** Alternative: say only that sources require at least four.
6. **Dates** (1978, 1993; no 1995 or 2000). **Default: only the dates on pages read.**
7. **GPS.gov pages without dates.** **Default: say "read 13 December 2026" and print no date for them.**
8. **Links. Default: six,** none repeated from the seven already on the page.
9. **Length.** Nine sections. **Default:** as drafted.

## 5. Planned steps after approval (one at a time)
1. Re-check every quoted fragment on the live page (G1 to G8 and the NASA and NIST lines); settle decisions 1 to 9.
2. Module functions and tests (the distance-in-time function, the uncorrected-clock time, the Galileo-height net, the maser ratios, the log-axis bar positions, a facts table).
3. Build the guide component and wire it after the tutor's explanation; render tests.
4. Chrome check; specification ("Audit Update: field guide"); tracker; commit only when asked.
