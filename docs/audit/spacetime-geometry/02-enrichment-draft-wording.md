# Draft wording: Spacetime Geometry Experiment 2 (Light cones), added detail (Gravity 7 standard)
Date: 2026-12-02 | Status: **BUILT on 2026-12-02 after the owner's "all defaults" to questions A to E and "wordings approved" on the built page; documents next, commits only at the owner's request.** Differences from this draft, as built: (1) **the causes.** The raw text of CERN's page (read with `curl`, not through the summarising tool) lists the oscillator and the optical-fibre connector as two *possible* effects, and its 8 June 2012 update says the original result "can be attributed to a faulty element of the experiment's fibre optic timing system". Point 8 says "two possible problems" and quotes that update, not "found two faults". (2) The source note says which pages were read in raw text. (3) "Going further" says the figures and quotations in the tutor were checked against the pages' own text. *Was:* DRAFT, nothing built. Answers received: "all defaults" to the nine decisions of `02-enrichment-gap-report.md`. Defaults applied: the lighter pass (tutor points, a real-life example, a "Going further" list; no field guide); no image; GW170817 as one sentence with a pointer to Spacetime Geometry 1; the Mars delay as a range from NASA's two pages; no Sun example; unsourced items kept flagged; paperwork updated in the docs step.

**One change from the gap report's numbering.** The report called the real-life example part of point 8 and "where next" point 9. This draft makes them three separate points: **8** (how sure we are), **9** (a cone engineers use: Mars), **10** (where next). Nothing else differs.

## What this change would do (and leave alone)
- **Adds** three tutor points after point 7 ("What was shown, and what was not"); a "Going further" list after the explanation; one clause in the links paragraph; a small set of tested constants and functions in the physics module; a source note.
- **Leaves alone:** the introduction (including today's right-angle paragraphs), the prediction, Parts 1 to 3, the guess ring, points 1 to 7, the words box and every approved figure. Everything new comes after the tutor's explanation, because it says the rule about nothing outrunning light has held up (§12). **No image. No field guide.**

## Findings from the source reading (please read first)
All figures were relayed by helpers through a fetch tool that **summarises** pages. **I will re-check each quotation against the live page before you review the built page.**
1. **OPERA's early arrival.** The paper (arXiv 1109.4897, version 1) gives (60.7 ± 6.9 (stat.) ± 7.4 (sys.)) ns early and a velocity difference of (2.48 ± 0.28 (stat.) ± 0.30 (sys.)) × 10⁻⁵. **CERN's release says "20 parts per million."** The two differ, so the draft quotes the paper and names it. My own check (below, in the physics section): 60.7 ns divided by the neutrinos' light-travel time over 730 km is 2.49 × 10⁻⁵, which agrees with the paper. The unversioned arXiv page shows a later version's different figure; the draft uses version 1 only.
2. **The causes.** CERN's page (as summarised) says two faults were found: a faulty oscillator providing GPS time stamps, and a malfunctioning optical-fibre connector bringing the GPS signal to the master clock. **No official page I read gives the size of either fault in nanoseconds, and the summary gave opposite directions for the two, so the draft states neither a size nor a direction.** A "73 ns" figure from a search snippet is not used.
3. **The final results.** OPERA's 2012 paper (arXiv 1212.1276): 0.6 ± 0.4 (stat.) ± 3.0 (syst.) ns, and −1.8 × 10⁻⁶ < (v−c)/c < 2.3 × 10⁻⁶ at 90 percent confidence. ICARUS (arXiv 1208.2629): 0.10 ± 0.67 ± 2.39 ns. CERN's page: on 8 June 2012 four experiments, Borexino, ICARUS, LVD and OPERA, measured a flight time "consistent with the speed of light". **CERN's own 8 June release returned 404; the date and the four names come from the 2011 page's update.**
4. **The Mars delay.** NASA's "Speaking Percy's Language" (2021) says it takes "between 3 and 22 minutes" for commands to reach Perseverance. NASA's "Space Communications: 7 Things You Need to Know" (2020) says about four minutes at the closest approach (about 35 million miles) and about 24 at the greatest distance (about 250 million miles). **My own arithmetic gives 3.1 and 22.4 minutes for those distances at the speed of light**, so the 3 to 22 range fits and "about four" and "about 24" look rounded. The draft uses "between about 3 and 22 minutes" and names the first page.
5. **GW170817.** LIGO's summary: "Only 1.7 seconds after the gravitational-wave signal was detected ... a short gamma-ray burst"; NASA: 130 million light-years. One sentence; the numbers come from Spacetime Geometry 1's pass, which already holds them.

## 1. Physics module additions (tested before the interface, §9, §10)
Constants, each with its source in a comment: OPERA 2011 early arrival 60.7 ns (6.9 stat, 7.4 sys), velocity difference 2.48 × 10⁻⁵ (0.28, 0.30), baseline 730 km; OPERA 2012 delay 0.6 ns (0.4, 3.0) and bound −1.8 × 10⁻⁶ to 2.3 × 10⁻⁶; ICARUS 0.10 ns (0.67, 2.39); Mars distances 35 and 250 million miles (NASA, 2020) and NASA's "3 to 22 minutes" (2021).
Functions:
- `earlyArrivalFraction(nanoseconds, kilometres)` = the early arrival as a fraction of the light-travel time. **Test:** 60.7 ns over 730 km gives 2.49 × 10⁻⁵, within 1 percent of the paper's 2.48 × 10⁻⁵.
- `consistentWithLightSpeed(delay, stat, sys)` = |delay| ≤ √(stat² + sys²). **Tests:** 2011's 60.7 ns is **not** consistent (10.1); OPERA 2012 (0.6) and ICARUS (0.10) **are**.
- `claimToBoundRatio()` = 2.48 × 10⁻⁵ ÷ 2.3 × 10⁻⁶, about 11 (the 2012 limit is about 11 times tighter than the 2011 claim). *This page's arithmetic.*
- `lightTimeMinutes(miles)` = miles × 1.609344 km ÷ 299,792.458 km/s ÷ 60. **Tests:** 35 million miles gives 3.1 minutes, 250 million gives 22.4, both inside NASA's "3 to 22".
- `lightTravelSeconds(kilometres)` for the 730 km baseline (2.4 milliseconds).
Deliberate breaks on the new functions (§10); no existing function changes.

## 2. Tutor: three new points after point 7, before the end of the explanation

### Point 8, "How sure are we that nothing outruns light?"
> **8. How sure are we that nothing outruns light?** The edges of the cone are the paths of light, and the whole cone rests on one claim: nothing can carry an effect faster than light. Has anyone checked? Yes, and one check made the news.
>
> **The claim.** In September 2011 a team called OPERA fired tiny particles called neutrinos from CERN, near Geneva, to a detector under the Gran Sasso mountain in Italy, 730 kilometers away. The neutrinos seemed to arrive about 60.7 billionths of a second earlier than light would have. That is early by about 2.5 parts in 100,000 (2.48 × 10⁻⁵, from the team's paper). If it were true, the neutrinos would have gone outside the edge of the cone. CERN's release said the team had "not found any instrumental effect that could explain the result" and asked other scientists to check.
>
> **The check.** They were checked. CERN says the OPERA team found two faults in its timing equipment: a faulty oscillator that provided the time stamps from GPS, and a malfunctioning optical-fiber connector that brought the GPS signal to the master clock. In 2012 OPERA measured again, with a better beam: the neutrinos arrived 0.6 billionths of a second from the light-speed time, with an uncertainty of about 3 billionths (0.6 ± 0.4 ± 3.0). A different detector, ICARUS, found 0.10 ± 0.67 ± 2.39. CERN says four experiments (Borexino, ICARUS, LVD and OPERA) all found a flight time consistent with the speed of light.
>
> **A worked check.** Light needs 730,000 meters ÷ 299,792,458 meters per second = 2.4 milliseconds to cover 730 kilometers. An early arrival of 60.7 billionths of a second is 60.7 × 10⁻⁹ ÷ 0.0024 = about 0.000025 of that time, which is the paper's 2.5 parts in 100,000. *(Our arithmetic.)*
>
> **What this means.** The early arrival was a timing fault. With the fault fixed, the neutrinos' trip agrees with light's to within a few billionths of a second over 730 kilometers. **Why it matters.** The rule behind the cone has been tested, and when a result seemed to break it, labs around the world checked it and found the cause. A rule that survives a test like that is more believable, though no test can prove it for all time.
>
> **Gravity respects the same edge.** In 2017 a gravitational wave and a flash of gamma rays from one collision of two neutron stars, 130 million light-years away, arrived only 1.7 seconds apart (NASA; LIGO). "The Interval" tells that story.

### Point 9, "A cone engineers use"
> **9. A cone engineers use.** The cone is not only a drawing. Mission teams plan with it. NASA says it takes between 3 and 22 minutes for a command to reach the Perseverance rover on Mars, depending on where Earth and Mars are in their orbits. Radio waves travel at the speed of light, so a command sent from Earth right now is outside the rover's cone for those minutes: nothing the team does now can be the cause of anything the rover does before the command arrives. It is the shout across the field again, with the sound replaced by radio. (The shout comparison is ours.)
>
> **A worked check.** NASA says Mars is about 35 million miles away at its closest and about 250 million at its farthest. 35 million miles is 56 million kilometers. Light covers that in 56,000,000 ÷ 299,792 = 188 seconds, about 3.1 minutes. At 250 million miles it is about 22.4 minutes. Both fit NASA's "3 to 22". *(Our arithmetic; NASA's other page rounds these to "about four" and "about 24".)*

### Point 10, "Where next?"
> **10. Where next?** In this experiment you saw which events a flash can reach. In **Spacetime Geometry 3, "Cause before effect"**, the same cone is used to ask whether two observers could disagree about which of two events came first. In **Spacetime Geometry 4, "What you see is the past"**, it explains why every picture of the sky shows the past. This experiment drew only one direction of space, so the cone was a flat V; in three directions of space it is a growing ball of light, and the later experiments use that picture.

## 3. Links
**One clause in the links paragraph (a change to approved wording, offered for your decision):** "This page has no real experimental result; the first link is the original lecture behind the idea." becomes "...the first link is the original lecture behind the idea, and after your run the tutor points to real tests of it." (neutral; it does not say what they found).

**"Going further" list, shown only after the explanation (read 2 December 2026 through a summarising tool; each opens in a new tab):**
| Link | What the learner finds |
|---|---|
| CERN, "OPERA experiment reports anomaly in flight time of neutrinos from CERN to Gran Sasso" (23 September 2011; its update records the 2012 outcome) | The announcement, the 730 km distance, the cross-checks and the later explanation |
| OPERA, arXiv 1109.4897 (version 1, 22 September 2011) | The original measurement, 60.7 ns early |
| OPERA, arXiv 1212.1276 (December 2012) | The re-measurement with a dedicated beam, consistent with light speed |
| ICARUS, arXiv 1208.2629 | An independent detector's result at the same beam |
| LIGO, "Gravitational waves and gamma-rays from a binary neutron star merger: GW170817 and GRB 170817A" | The 1.7 seconds, and the bound on any difference between gravity's speed and light's |
| NASA, "Speaking Percy's Language: How to Talk so Perseverance Will Listen" (14 September 2021) | Why commands to Mars take minutes |
| NASA, "Space Communications: 7 Things You Need to Know" (6 October 2020) | The delay at Mars's closest and farthest |
| US Department of Energy, "DOE Explains...Spacetime" (updated 6 November 2026) | A plain page on the speed limit and on never seeing causally connected events in the wrong order (**it does not discuss light cones**) |

**§29 rule 3(c) gap (kept).** No plain official page on the light cone itself was found (searched 19 November and again 2 December). The page says so and does not suggest one.

## 4. Source note (placed under the new points)
> **Our own words, not from a page:** the shout comparison in point 9; the worked check in point 8 and the minute figures in point 9 (our arithmetic on NASA's and the paper's numbers); "about 11 times tighter" if used; the plain-words glosses. **Figures are from pages read on 2 December 2026 through a tool that summarises, so a quotation may not be word for word.** **Not read:** CERN's 8 June 2012 release, the March 2012 ICARUS paper, any official page giving the size of OPERA's two faults, and the publisher pages of the journals. The lamp comparison and the shout's timings in the introduction and tutor point 2 still have no source (carried).

## Questions for the owner
A. **Wording.** Approve points 8, 9 and 10, the clause in the links paragraph and the list above, or tell me what to change.
B. **CERN's "20 parts per million" against the paper's 2.48 × 10⁻⁵.** Quote the paper and name it (*default*), or quote CERN's and say the paper gives more digits?
C. **Faults.** Name the two faults as CERN's page does, with no sizes and no directions (*default*), or leave the causes out and say only "a timing fault".
D. **Point 10's last sentence** ("the later experiments use that picture") is vague about where the three-dimensional cone returns. Keep it vague (*default*, I have not confirmed which experiment does), or I check and name it.
E. **The clause in the links paragraph.** Make the change (*default*), or leave the approved sentence alone.

## Not checked
No browser view; no code written; no tests run. Nothing here has been re-read against a live page by me. The numbers in the worked checks are my arithmetic and still need their tests (§10) before the interface is built.
