# Draft wording: Gravitational Waves Experiment 3, field guide ("the energy field guide")
Date: 2026-12-14 | Status: **BUILT on 2026-12-14 on the owner's "all defaults" (all nine decisions on their defaults); committed `c3d4970` (code); specification and `PROGRESS.md` updated; wording not yet approved line by line (§28.1).** Built: `PULSAR_PAIR_FACTS`, `pulsarShrinkNumbers`, `gw150914Bookkeeping`, `energyBars` and `ENERGY_BAR_AXIS_MAX` in `gravitationalWaveEnergyExperiment.ts` (7 new tests), `GravitationalWaveEnergyFieldGuide.tsx` (our own two-bar picture, no copied image), wired inside the tutor's explanation after its links, 6 new render tests. **Changes from this draft made at the build:** the per-orbit shrinking is "about 6 parts in a trillion" (3.1 mm of 500,000 km = 6.2 × 10⁻¹²), not the "0.0000000007 percent" first written; the quoted fragments are verbatim from the 2026-12-14 read. Step 10 of the clean-up plan; Gravity 1, 3, 4, 5, 6, 8, 9 and Gravitational Waves 2 are done (last commit `35d2654`, `5d3d409`). Pattern: the Gravitational Waves 2 guide (`02-fieldguide-draft-wording.md`) and the Gravity 7 standard.

## 0. What this adds, and what it leaves alone
- **Adds** one field guide, "The energy field guide", shown after the tutor's explanation (so it gives nothing away before the learner has guessed whether the orbital energy goes up, down or stays the same, §12), with a short "Going further" list.
- **Leaves alone:** the introduction, Parts 1 to 3, the Words and formulas box, the tutor's points 0 to 8 (point 6 already tells the Hulse-Taylor story: 1974, 21,000 light-years, the 1982 paper, "within one half of one percent", the 1993 Nobel Prize; point 7 the 3 Suns and E = mc²; point 8 the peak rate), both link lists, the toy energy formula (`orbitalEnergyStateAt`) and every existing number.
- **Does not repeat** those points. It adds what the page does not have: the **size of the shrinking** in the pulsar pair (millimetres per orbit, metres per year, calculated here), the **energy bookkeeping of GW150914** (65 Suns before, 62 after, 3 gone), a **side-by-side of the two pairs** (one that lost its energy over millions of years and was measured only indirectly, one that lost it in a fraction of a second and was heard directly), our own picture, a timeline, how sure each number is, and where the sources differ.
- **New physics-module numbers (tested):** orbits per year, metres of shrinking per year, the fraction of the orbit lost per orbit, the pulsar pair's total mass, the share of the GW150914 mass that left, the agreement ratio's distance from 1 against its own uncertainty, the bar positions for the picture, and a facts table.
- **A limit on the whole guide:** every page was read through a summarising fetch tool; **each quoted fragment must be re-checked on the live page before it is printed.** No source gives reuse terms for images, so **no image is copied**; the one diagram is our own.
- **Scope note.** The spec's "Not introduced" list excludes the real energy-flux equations. The guide uses **no** such equation: only published numbers and arithmetic on them.

## 1. Where each claim comes from (read status, 2026-12-14)
| # | Source | What it gives the guide | Read | Notes |
|---|---|---|---|---|
| P1 | Weisberg & Huang, "Relativistic Measurements from Timing the Binary Pulsar PSR B1913+16", arXiv:1606.02744 (submitted 3 Jun 2016; accepted by ApJ 2016 June 1) | 9257 timing measurements over "thirty-five years"; masses "1.438 ± 0.001 solar masses and 1.390 ± 0.001 solar masses"; ratio of observed orbital-period decrease to the general-relativity prediction "is 0.9983 ± 0.0016; thereby confirming the existence and strength of gravitational radiation" | Abstract read in full | The abstract gives no period, no shrink rate, no merger time, no distance and no Nobel Prize. The ratio is given as a ratio, not as a percent. |
| P2 | NASA Goddard, Imagine the Universe, Cosmic Times 1993 online edition, "Pulsar Gravitational Waves Win Nobel Prize" (imagine.gsfc.nasa.gov/educators/programs/cosmictimes/online_edition/1993/nobel.html; "Page Last Updated: Dec 08, 2017") | "every eight hours"; "about three millimeters per orbit"; "The 8-hour orbit should be 75 microseconds shorter every year"; "within 0.3 percent of general relativity's predictions" after "18 years"; neutron stars "1.4 times the mass of the Sun", "about a million miles apart"; "300 million years for the stars to collide"; "something was pulling energy out of the system" | Read in full | A 1993 newspaper-style piece. |
| P3 | NASA Goddard, Cosmic Times educator guide 1993, same title (imagine.gsfc.nasa.gov/educators/programs/cosmictimes/educators/guide/1993/gravitational_waves.html; "Page Last Updated: May 24, 2019") | "a period of 7.75 hours"; "semi-major axis of 500,000 km"; "shrinking by 3.1 mm each orbit"; "In order for the orbit to shrink, energy had to be leaving the binary system"; Nobel Prize 1993 to Hulse and Taylor | Read in full | **Dated content:** it says "Even today gravitational waves have not been directly observed" and gives LISA's launch as 2015, so it was written before 2015. Used only for the 1974-era numbers. |
| P4 | Already used by the tutor and the page: the discovery paper (arXiv:1602.03837), LIGO's GW150914 summary, LIGO Lab "What are Gravitational Waves?", the LIGO news release of 11 Feb 2016 | 36 and 29 Suns before, 62 after, "3.0 M⊙c²" radiated; peak "3.6 × 10⁵⁶ erg/s, equivalent to 200 M⊙c²/s" | Already read (29 Nov 2026) | Existing module constants (`REAL_GW150914_ENERGY`). |

**Gaps, per §29 rule 3(c) ("no plain official page found"; searched 2026-12-14):**
1. **The Nobel Prize's own 1993 press release** (nobelprize.org/prizes/physics/1993/press-release/) returned **403 Forbidden** and could not be read. **Not linked.** (NASA's Cosmic Times, which says the same about the prize, was read.)
2. **No official page read gives the pulsar pair's distance, the power in its gravitational waves, or its current orbital period.** One search result gave "7.35 × 10²⁴ watts" but it came from an encyclopedia, not an official source. **Not claimed.**
3. **No plain official page gives "time left before the merger" of the pulsar pair other than NASA's "300 million years"** (taken from 1993; the 2016 paper does not restate it). Used with its date.
4. **No plain official explainer of the energy of an orbit** (why a smaller orbit has less energy) was found among the pages read. The tutor's pendulum comparison covers it; the guide adds no mechanism.

## 2. The guide

**Heading:** The energy field guide
**Lead line:** "On the page you saw a pair lose orbital energy as its wave carried energy away. This guide puts real numbers on that: a pair of stars whose orbit has been measured to shrink by a few millimetres per orbit, the energy bookkeeping of the first black-hole merger LIGO heard, and a side-by-side of the two. Every item is marked as a measurement, a calculation made on this page, or something still open."

### Section 1: Myth, fact or still a mystery?
| Claim | Verdict | Plain reading |
|---|---|---|
| "Gravitational waves were first seen by LIGO in 2015." | **Half right** | LIGO was the first to sense the waves directly. The first evidence came earlier, in the shrinking orbit of a pair of stars found in 1974, which NASA calls "the first indirect evidence" (P2). |
| "A pair that sends out waves loses energy for free." | **Myth** | NASA: "In order for the orbit to shrink, energy had to be leaving the binary system" (P3). |
| "The shrinking of that pair was big and obvious." | **Myth** | About "three millimeters per orbit" (P2), on an orbit about 500,000 km across (P3). |
| "The pair will merge soon." | **Myth** | NASA gives "300 million years" (P2). |
| "Only a tiny part of a pair's mass turns into waves." | **Fact for GW150914: about 5 percent.** | 3 of the 65 Suns (the paper; calculated here). |
| "Hulse and Taylor's result agrees with Einstein to a small fraction of a percent." | **Fact** | "within 0.3 percent" in 1993 (P2); a ratio of 0.9983 ± 0.0016 with 35 years of data (P1). |

### Section 2: The pair of stars that is slowly shrinking
Draft: "In 1974 Hulse and Taylor found a pulsar orbiting another star (the page's tutor tells the story). NASA says the two orbit each other 'every eight hours' (P2), more exactly 7.75 hours, on an orbit about 500,000 km across (P3), and that the orbit shrinks by 'about three millimeters per orbit' (P2). Three millimetres sounds like nothing. Here is what it adds up to (calculated here from NASA's numbers): 7.75 hours per orbit means about 1,130 orbits a year, so about 3.1 mm × 1,130 ≈ 3.5 metres of shrinking per year, about 0.0000000007 percent of the orbit's size. The shrinking is small, but the pulsar is a very exact clock, so it shows up as time: NASA says 'the 8-hour orbit should be 75 microseconds shorter every year' (P2). That is about 3 parts in a billion of one orbit (75 millionths of a second against 27,900 seconds). In 1993 Taylor had found the orbit's period was 'within 0.3 percent' of what general relativity predicts (P2). Thirty-five years of timing, 9,257 measurements, gave a ratio of 'observed orbital period decrease due to gravitational wave damping' to the prediction of 0.9983 ± 0.0016 (P1): that is 0.17 percent below 1, about the size of its own uncertainty of 0.16 percent (calculated here)."
**Where it comes from:** *Measured:* the period, the 3.1 mm, the 75 microseconds, the 0.3 percent (NASA, from Taylor's timing) and the ratio 0.9983 ± 0.0016 (Weisberg and Huang). *Calculated here:* orbits per year, metres per year, fractions. *Not claimed:* the distance and the wave power (gap 2).

### Section 3: The energy bookkeeping of GW150914
Draft: "The discovery paper gives the two black holes' masses before the merger as about 36 and 29 Suns, the final black hole as about 62, and the energy radiated as '3.0 M⊙c²' (P4). Check the bookkeeping (calculated here): 36 + 29 = 65; 65 − 62 = 3; and 3 ÷ 65 is about 4.6 percent. The 3 Suns that are 'missing' from the final black hole are exactly the 3 Suns' worth of energy that left in the waves (the tutor's point 7 says what 'worth of mass' means). So the energy in the wave did not come from nowhere: it came out of the total mass-energy of the pair. (The paper's masses carry uncertainties, so 3 here is a round-number check, not an exact one.)"
**Picture (our own):** two horizontal bars on one scale from 0 to 70 Suns: **Before the merger** (a 36-Sun piece and a 29-Sun piece, total 65) and **After the merger** (a 62-Sun piece and a 3-Sun piece drawn in a different colour and labelled "left as gravitational waves"). Labelled "numbers from the discovery paper; bars drawn here".
**Caption:** *How to read this picture* (what each bar is; that one Sun-mass is the Sun's mass; the colours), a worked moment (65 − 62 = 3), three look-at / what-it-means / why-it-matters items (the two bars end at about the same length plus the 3-Sun piece; the size of the 3-Sun piece against the whole, about 1 part in 22; the colour of the gap), and a "Where the real picture comes from" line (*Measured:* the masses and 3.0 by LIGO; *Calculated here:* the sums and 4.6 percent; *Imagined:* nothing).

### Section 4: Two pairs, one process
Table, all values with their source:
| | Pulsar pair PSR B1913+16 | GW150914 |
|---|---|---|
| What it is | a pulsar and a neutron star, about 1.44 and 1.39 Suns (P1; total 2.83, calculated) | two black holes, about 36 and 29 Suns (P4) |
| How big the orbit is | about 500,000 km across (P3) | a few hundred km at the end (LIGO summary, already on this page) |
| How fast it loses energy | about 3 mm of orbit per orbit; 75 microseconds per year (P2) | about 3 Suns' worth in a fraction of a second (P4) |
| Time until the merger | about 300 million years (P2, 1993) | merged on 14 September 2015 |
| How the loss was found | **indirectly**, from pulse timing (P1, P2) | **directly**, as a wave (LIGO) |
Draft: "It is the same process, losing orbital energy to gravitational waves, at two very different speeds. The slow pair lets us watch the effect add up over decades, with a clock. The fast pair gives all of it in the time of a blink. This is the page's own point 1 and 2 on real systems. (The page's toy energy line is straight; the tutor's point 4 says a real inspiral loses energy faster as it closes in. The two real pairs are consistent with that, but this guide does not derive it.)"

### Section 5: A timeline
1974 Hulse and Taylor find the pair (P2, P3) · about four years later (1978, calculated from NASA's "Four years after") they see the orbit shrinking (P2) · 1982 Taylor and Weisberg's paper (tutor's point 6, LIGO Lab) · 1993 Nobel Prize (P2, P3) · 14 September 2015 GW150914 · 11 February 2016 LIGO's announcement · 3 June 2016 Weisberg and Huang submit their paper (P1). **Only dates on a page read.**

### Section 6: How sure are we?
| Finding | How it is known | How sure |
|---|---|---|
| The pulsar pair's orbit shrinks, and the rate matches general relativity | Pulse timing, 35 years | **Measured:** ratio 0.9983 ± 0.0016 |
| 3.1 mm per orbit; 75 microseconds per year | NASA, from Taylor's timing | **Measured** (1990s figures; rounded) |
| 3.5 metres per year | Calculated here | **A calculation on a rounded number** |
| 3 Suns left GW150914 | LIGO paper | **Measured** (3.0, ±0.5 at 90 percent) |
| The pair merges in 300 million years | NASA, 1993 | **Predicted, an old figure** |
| That the loss goes as gravitational waves | The above two | **Settled**, since both fit |

### Section 7: Where the sources differ, and what this guide does not tell you
- **The pair's size:** NASA's educator guide says a semi-major axis of "500,000 km" (P3); NASA's online edition says the stars are "about a million miles apart" (P2), about 1.6 million km. A semi-major axis is the average distance from the orbit's middle; the "apart" figure may be a different measure. The guide shows both and does not choose.
- **The period:** "7.75 hours" (P3) against "every eight hours" (P2): the second is a rounding.
- **How well it agrees:** "within 0.3 percent" (1993, 18 years) against 0.9983 ± 0.0016 (2016, 35 years): different data sets, both consistent with agreement.
- **The educator guide's date:** it predates 2015 and says gravitational waves had not been directly observed; the guide uses only its 1974-era numbers.
- **Not covered:** the pulsar's distance and wave power (no official page read); the real energy-flux equations; the other known pulsar pairs; why a smaller orbit has less energy (the tutor's point 2).

## 3. "Going further" (links after the guide)
1. Weisberg & Huang 2016, arXiv:1606.02744 (P1): "the 2016 paper: 35 years of timing the pulsar pair".
2. NASA Cosmic Times 1993, "Pulsar Gravitational Waves Win Nobel Prize" (P2): "the plain-language story of the shrinking orbit".
3. NASA Cosmic Times educator guide 1993 (P3): "the orbit numbers; written before 2015, so it says waves had not yet been directly seen".
**Only three, because the START and after-tutor lists already carry LIGO's pages and the discovery paper.** Each is re-read before its link text is approved (§29). The Nobel Prize page is not linked (gap 1).

## 4. Decisions for the owner (defaults marked)
1. **Picture. Default: our own two-bar energy-bookkeeping picture** (section 3), no copied image. Alternative: a plain table with no picture.
2. **Calculated shrinking per year (3.5 m) and per-orbit fraction.** Default: **yes**, marked as calculated from NASA's rounded numbers. Alternative: only NASA's published numbers.
3. **The 4.6 percent and the 65 − 62 = 3 check.** Default: **yes**, with the note on the paper's uncertainties.
4. **The 0.17 percent against 0.16 percent comparison of the ratio.** Default: **yes**, marked as calculated. Alternative: quote the ratio only.
5. **The "about 1978" in the timeline**, calculated from "four years after". Default: **say "about four years later" and give no year.**
6. **The side-by-side table (section 4).** Default: **keep**, with the "faster as it closes in" sentence marked as the tutor's, not derived here.
7. **The Nobel Prize page gap.** Default: **leave it unlinked**; NASA covers it.
8. **Links. Default: three** (above).
9. **Length.** Seven numbered sections (shorter than Gravitational Waves 2, because this tutor already carries three long points).

## 5. Planned steps after approval (one at a time)
1. Re-check every quoted fragment on the live pages (P1 to P3); settle decisions 1 to 9.
2. Module functions and tests in `gravitationalWaveEnergyExperiment.ts`.
3. Build the guide component, wire it inside the tutor's explanation after its links; render tests.
4. Chrome check; specification ("Audit Update: field guide"); tracker; commit only when asked.
