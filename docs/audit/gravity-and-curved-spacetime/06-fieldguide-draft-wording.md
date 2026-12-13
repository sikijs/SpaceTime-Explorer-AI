# Draft wording: Gravity and Curved Spacetime Experiment 6, field guide ("orbits")
Date: 2026-12-13 | Status: **BUILT on 2026-12-13 on the owner's "all defaults" (all nine decisions on their defaults); NOT committed; specification and `PROGRESS.md` not yet updated (waiting for the owner's review); wording approved by the owner after review (2026-12-13); specification and PROGRESS.md updated.** Built: `keplerPeriodYears`, `halleyCheck`, `ellipseShape`, `moonAreaRuleCheck`, `earthEscapeCheck`, `gravityAssistCartoon` and a facts table in `orbitExperiment.ts` (8 new tests), `OrbitFieldGuide.tsx` (our own three-oval diagram, no copied image), wired after the tutor's links, 7 new render tests. **Changes at the quote re-check and the build:** every quoted fragment was re-checked against the live page and matched (Voyager's "17.0 km/second" has a closing bracket before "relative to the Sun", kept as printed); the escape-speed ratio is explained as slightly different heights, with no claimed cause. Fourth experiment of Step 10 of the clean-up plan (Gravity 3, 4 and 5 are done: `470a2ec`, `069b35a`, `e469d89`). Pattern: their nine-section guides and the Gravity 7 standard.

## 0. What this adds, and what it leaves alone
- **Adds** one field guide, "The orbits field guide", shown after the tutor's explanation (so nothing in it gives away the three predictions, §12), with a short "Going further" list of links.
- **Leaves alone:** the introduction, Parts 1 to 3, the Words and formulas box, the tutor's eight points, the five "More to read" links already after the tutor, every existing number and the physics.
- **Does not repeat** what the tutor already says: Newton's cannonball, the space station (5 miles a second, 90 minutes, 7.8 km/s), 'Oumuamua, the square root of 2 escape ratio. The guide adds what the page does not have: the real *shape* of orbits (ellipses), how speed changes round an ellipse, the period rule, a real comet, a real escape speed, gravity assists, and what first-order gravity leaves out.
- **New physics-module numbers (tested):** (1) Kepler's third law check for Halley's comet; (2) the far point of an orbit from its near point and size (Halley's aphelion, calculated here); (3) speeds at the near and far points from the area rule for the Moon and Earth (checked against NASA's printed max and min); (4) a facts table. All other figures are quoted from a page that was read.
- **A limit on the whole guide:** every page was read through a summarising fetch tool. **Every quoted fragment must be re-checked on the live page before it is printed** (first step of the build). No source gives reuse terms for its images, so **no image is copied**; the one diagram is our own.

## 1. Where each claim comes from (read status, 2026-12-13)
| # | Source (official) | What it gives the guide | Read | Notes |
|---|---|---|---|---|
| K1 | NASA, "Orbits and Kepler's Laws" (science.nasa.gov/solar-system/orbits-and-keplers-laws/; byline 2 May 2024, updated 28 October 2024) | the three laws in words; "a planet is moving fastest when it is at perihelion and slowest at aphelion"; eccentricity "between zero (a circle), and one"; Kepler's "Astronomia Nova" 1609 and "Harmonices Mundi" 1619; Kepler 1571 to 1630; "Mercury ... 88 days ... Earth takes 365 days, while distant Saturn requires 10,759 days" | Summarised, quotes taken verbatim | **The exponents in the third law were garbled to "p2=a3" by the fetch; re-read on the page.** The page calls eccentricity one a "parabola" (strictly a line-like ellipse limit); the guide does not repeat that. No Newton date on this page. |
| K2 | NASA, "Chapter 3: Gravity & Mechanics" (Basics of Space Flight, page 1; updated 16 January 2025) | Kepler 1571 to 1630, Newton 1643 to 1727; "a circle is an ellipse with an eccentricity of zero" | Summarised | Already linked in this chapter (the cannonball page is chapter3-4, a different page). |
| K3 | NASA Planetary Fact Sheet, metric table (nssdc.gsfc.nasa.gov/planetary/factsheet/index.html; updated 13 November 2026) | eccentricity Mercury 0.206, Earth 0.017, Mars 0.094, Neptune 0.010; Mercury perihelion 46.0 and aphelion 69.8 million km; Earth escape velocity 11.2 km/s | Summarised | **The address `planetfact.html` returns 404; use `index.html`.** Values are rounded as printed. |
| K4 | NASA Earth Fact Sheet (updated 15 November 2024) | escape velocity 11.186 km/s; eccentricity 0.0167; mean orbital speed 29.78; max 30.29; min 29.29 km/s | Summarised | |
| K5 | NASA Moon Fact Sheet (updated 11 January 2024) | eccentricity 0.0549; perigee 0.3633 and apogee 0.4055 million km; mean speed 1.022, max 1.082, min 0.970 km/s | Summarised | Footnote: the distance "roughly ranges from 357,000 km to 407,000 km, giving velocities ranging from 1.100 to 0.966 km/s". Max and min speeds are NASA's, calculated from the mean apogee and perigee. |
| K6 | NASA Comet Fact Sheet (updated 4 January 2016) | Halley: period 76.1 yrs, last perihelion 1986-02-09, perihelion distance 0.587 AU, semi-major axis 17.94 AU, eccentricity 0.967 | Summarised | **No aphelion, no speeds, no next-return date on this page**: the guide calculates the far point and labels it "calculated here". An old page (2016); the numbers are fixed historical values. |
| K7 | NASA, "Chapter 4: Trajectories" (updated 4 November 2024) | gravity assist: "angular momentum is transferred from the orbiting planet to a spacecraft"; "The massive planet's loss is too small to be measured, but the tiny spacecraft's gain can be very great"; "free-fall, coasting all the way"; a craft that "more than doubled its speed ... you would feel only a continuous sense of falling" | Summarised | The page's sentence on Voyager 2 is the cleanest "falling" quote on a NASA page. |
| K8 | NASA, "Basics of Spaceflight: A Gravity Assist Primer" (science.nasa.gov/learn/basics-of-space-flight/primer/; updated 4 November 2024) | the train-and-tennis-ball cartoon: ball at 30 mph, train 50 mph, result "approaches a total of 130 MPH"; Voyager 2's launcher could reach Jupiter only (about 5 AU) | Summarised | The page's arithmetic: 50 + 30 = 80 on the way in, then 80 + 50 = 130 on the rebound. |
| K9 | NASA, "Voyager 1: The Farthest Spacecraft" (science.nasa.gov/mission/voyager/voyager-1/; updated 11 December 2026) | launched 5 September 1977; entered interstellar space 25 August 2012 (left the heliosphere); "As of Aug. 21, 2024 ... 17.0 km/second relative to the Sun"; flybys of Jupiter (5 March 1979) and Saturn (12 November 1980) | Summarised | **The page says "interstellar space" (the Sun's bubble of particles), never "escaped the Sun's gravity". The guide must not say Voyager left the Sun's gravity.** The speed is a dated snapshot, not current. |

**Gaps, per §29 rule 3(c) ("no plain official page found"; searched 2026-12-13):**
1. **Sputnik 1 (4 October 1957)**: NASA's `sputnik-and-the-dawn-of-the-space-age` address returned 404 and no replacement was fetched. **Default: leave Sputnik out of the guide and timeline** (the timeline starts with Kepler).
2. **Newton's *Principia* date (1687)**: not printed on any page read (K1 and K2 give Newton's life dates only). **Default: the timeline says "Newton explains why Kepler's laws work" with no year,** or I search once more for a plain NASA/ESA page and add it only after reading it.
3. **A NASA sentence saying Voyager 1 left the Sun's gravity**: none. Not claimed.
4. **A NASA sentence saying a planet is "falling" round the Sun**: K7 says it for a spacecraft ("free-fall"); the cannonball page (already linked) says it for orbits. The guide uses those and no other.
5. **A page listing the speed of Voyager 1 now**: the fast-facts and fact-sheet pages were seen linked but not read. Only the dated snapshot (K9) is used.
6. **Mercury's 43 arcseconds a century** (general relativity's extra turn of Mercury's orbit): no plain official page read (same gap as Gravity 4). The guide says only that the exact theory adds small effects this page leaves out, **with no number**.

## 2. The guide

**Heading:** The orbits field guide
**Lead line:** "On the page you pushed an object and watched it fall in, fly away or go round. This guide shows what real orbits look like: they are not circles but slightly squashed ovals called ellipses; a planet speeds up as it nears the Sun; the size of an orbit decides how long it takes; and a spacecraft can borrow a planet's motion to go faster. Every item is marked as a measurement, a calculation made on this page, or something still open."

### Section 1: Myth, fact or still a mystery?
| Claim | Verdict | Plain reading |
|---|---|---|
| "Planets go round the Sun in perfect circles." | **Myth** | NASA: Kepler "realized that the orbits of the planets are not perfect circles" (K1). Earth's is very close: eccentricity 0.017 (K3). |
| "A planet moves at the same speed all the way round." | **Myth** | NASA: a planet "is moving fastest when it is at perihelion and slowest at aphelion" (K1). Earth: 30.29 km/s nearest the Sun, 29.29 farthest (K4). |
| "Something must keep pushing a planet to stop it falling in." | **Myth** | In orbit only gravity acts. NASA says a craft that doubles its speed "would feel only a continuous sense of falling" (K7) and is in "free-fall" (K7). |
| "An orbit is a different kind of motion from falling." | **Fact (what the page showed)** | The same pull acts all the time; the sideways speed decides the path (this page, tutor point 1). |
| "Heavier planets take longer to go round." | **Myth** | Kepler's rule links the time to the *size* of the orbit, not the planet's weight (K1: Mercury 88 days, Earth 365, Saturn 10,759). |
| "A spacecraft needs fuel to speed up at every planet." | **Myth** | A gravity assist changes its speed with no fuel (K7, K8). |

### Section 2: What real orbits look like: ellipses
Draft: "Kepler published the first two of his laws in 1609 and the third in 1619 (K1). The first says each planet's orbit is an *ellipse* (an oval) with the Sun at one of its two special points, called *foci*. NASA measures how squashed an ellipse is with its *eccentricity*: zero is a circle, and the nearer to one, the flatter (K1, K2). Earth's is 0.017: you could not tell it from a circle by eye. Mercury's is 0.206, Mars's 0.094, the Moon's round the Earth 0.055 (K3, K5). Halley's comet has 0.967, an oval so long that the comet is 0.587 times the Earth's distance from the Sun at its nearest and about 35 times at its farthest (the far figure is calculated here, section 4)."
**Picture (our own):** three ovals drawn to scale on one eccentricity axis, each with the Sun at a labelled focus and the near and far points marked: eccentricity 0.206 (Mercury), 0.5 (an *imagined* example, drawn in another colour and labelled "imagined"), 0.967 (Halley's comet). All labelled "calculated here from NASA's numbers". The Earth's is mentioned in words (it would look like a circle).
**Caption:** *How to read this diagram* (what an ellipse is, what each dot and label is, what the eccentricity number is, what "near point" and "far point" mean); a worked moment (Mercury: 46.0 million km nearest, 69.8 million km farthest, so the far point is 1.5 times the near point); three look-at / what-it-means / why-it-matters items (the gap between the Sun and the centre of each oval; the length of Halley's oval; the imagined one); and a "Where the real picture comes from" line (*Measured:* the eccentricities and distances, by NASA; *Calculated here:* the drawn ovals; *Imagined:* the 0.5 one).

### Section 3: Faster when near, slower when far
Draft: "Kepler's second law: an imaginary line from the Sun to the planet sweeps out equal areas in equal times (K1). To cover the same area when it is close to the Sun, the planet has to move faster (K1). Check it with the Moon. NASA's Moon sheet prints a mean distance range and a fastest and slowest speed: 1.082 km/s at the near point, 0.970 km/s at the far point (K5). The area rule says speed times distance stays the same, so the near-to-far speed ratio should equal the far-to-near distance ratio: 0.4055 ÷ 0.3633 = 1.116, and 1.082 ÷ 0.970 = 1.115. The two agree to about a tenth of a percent. (This check is calculated here; NASA's speeds were themselves calculated from the distances, K5, so this confirms NASA's table is consistent rather than being a fresh measurement.)"
**Everyday comparison (this page's own):** "A skater spins faster when she pulls her arms in. A planet is the same kind of thing: the closer it is, the faster it goes round."  *(Not on any source page; marked as this page's comparison.)*
**Where it comes from:** *Stated:* K1. *Calculated here:* the ratio check from K5's numbers.

### Section 4: How long a year is: size decides the time
Draft: "Kepler's third law: the time for one trip, squared, goes with the size of the orbit, cubed (K1). In years and astronomical units (AU, the Earth's distance from the Sun) it is just *period² = size³*. Test it on Halley's comet. NASA gives its size (semi-major axis, half the length of the oval) as 17.94 AU (K6). 17.94³ = 5,774; the square root of that is 75.99 years. NASA prints 76.1 years (K6). They agree to about 0.2 percent. The same size rule also gives the far point: the oval's length is 2 × 17.94 = 35.88 AU; take away the near point of 0.587 AU and you get about 35.3 AU, about 35 times the Earth's distance and further than Neptune's average distance of 30 AU. *(Neptune's 30 AU is stated on NASA's sheet as 4515 million km ÷ 149.6; calculated here: 30.2.)* NASA's page does not print Halley's far point or its speed there (K6): both are calculated here or left out."
**Where it comes from:** *Measured:* the 17.94 AU, the 76.1 years, the 0.587 AU (NASA, K6; last near point 9 February 1986). *Calculated here:* the 75.99 years and the 35.3 AU.

### Section 5: Escaping for real
Draft: "The tutor showed that the escape push is 1.414 times the circular one. Here is a real number. NASA's Earth sheet gives an escape velocity of 11.186 kilometres a second (K4): launch faster than that from the Earth's surface, ignoring air, and you do not come back. Compare: the speed of a craft in a low orbit is about 7.8 km/s (the tutor's ESA figure), and 11.186 ÷ 7.8 = 1.43, near the 1.414 of the page (the small gap is because the escape number is from the Earth's *surface* and the 7.8 is for a craft a little above it). Voyager 1 left in 1977, crossed into interstellar space on 25 August 2012 and by 21 August 2024 was moving at 17.0 km/s relative to the Sun (K9). NASA's page says it left the heliosphere, the Sun's bubble of particles; it does not say it has left the Sun's gravity, and this guide does not say so either."
**Where it comes from:** *Measured:* NASA's Earth and Voyager pages. *Calculated here:* the 1.43.

### Section 6: Borrowing a planet's motion (gravity assist)
Draft: "Voyager 2's rocket could only reach Jupiter, about 5 AU from the Sun, halfway to Saturn (K8). So the spacecraft flew past Jupiter and used it. NASA explains with a cartoon (K8): a train goes at 50 mph; a kid on a bridge throws a tennis ball at it at 30 mph; it bounces off the front and comes back at about 80 mph relative to the ground... the page says the result 'approaches a total of 130 MPH' (80 on the way in, plus the train's 50 on the rebound). In a real flyby, NASA says 'angular momentum is transferred from the orbiting planet to a spacecraft' and 'the massive planet's loss is too small to be measured, but the tiny spacecraft's gain can be very great' (K7). And because the spacecraft is falling the whole time, a craft that more than doubled its speed 'would feel only a continuous sense of falling' (K7): speeding up by gravity feels like nothing at all."
**Where it comes from:** *Stated:* K7, K8. The guide does not give Voyager's actual speed gain at Jupiter (no page read states it).

### Section 7: A timeline
1571 Kepler born (K1) · 1609 Kepler publishes his first two laws (K1) · 1619 he publishes the third (K1) · 1630 Kepler dies (K1) · **Newton explains why the laws work (no year: gap 2)** · 1977 (5 September) Voyager 1 launches (K9) · 1979 (5 March) Voyager 1 flies by Jupiter (K9) · 1980 (12 November) Saturn (K9) · 1986 (9 February) Halley's comet at its nearest the Sun (K6) · 2012 (25 August) Voyager 1 leaves the heliosphere (K9). **Only dates that appear on a page that was read.**

### Section 8: How sure are we?
| Finding | How it is known | How sure |
|---|---|---|
| Planets move in ellipses and sweep equal areas in equal times | Kepler's laws from observation, explained by Newton's gravity (NASA) | **Settled** |
| Period² goes with size³ | Kepler's third law; checked here against Halley (0.2 percent) | **Settled; our check agrees** |
| An orbit is falling plus sideways speed | Newton's cannonball, as on the page | **Settled (in this page's first-order gravity)** |
| Earth's escape velocity, 11.186 km/s | NASA's fact sheet | **Calculated by NASA from measured mass and size** |
| Voyager 1's speed, 17.0 km/s relative to the Sun on 21 August 2024 | Tracking by NASA | **Measured, a dated snapshot** |
| Exact orbits near a strong source | The exact theory of general relativity | **Not covered: this page uses first-order gravity** |

### Section 9: Where the sources differ, and what this guide does not tell you
- **The comparison table vs the sheets:** the comparison sheet rounds (Earth 0.017, escape 11.2); the Earth sheet prints 0.0167 and 11.186. The guide uses the longer ones where it can and says which.
- **Distance of the Moon:** NASA's Moon sheet gives both a semi-major axis (0.3844 million km) and a nearest and farthest (0.3633 and 0.4055); the footnote says the real nearest and farthest range wider (357,000 to 407,000 km). The ratio check in section 3 uses NASA's own mean values and says so.
- **Not covered:** that the exact theory adds small extra effects (for example, Mercury's oval slowly turns), because no plain official page was read (gap 6); more than one body at a time; why Kepler's laws hold in full (the tutor points to Newton's rule).

## 3. "Going further" (links after the guide)
NASA, "Orbits and Kepler's Laws" (K1) · NASA, "Basics of Spaceflight: A Gravity Assist Primer" (K8) · NASA, "Chapter 4: Trajectories" (K7) · NASA, Planetary Fact Sheet (K3) · NASA, "Voyager 1: The Farthest Spacecraft" (K9) · NASA Comet Fact Sheet (K6). **Not repeated:** the five links already shown after the tutor. **Each is re-read before its link text is approved (§29).**

## 4. Decisions for the owner (defaults marked)
1. **Pictures. Default: our own ellipse diagram only** (section 2); no copied image.
2. **The ellipse diagram's imagined 0.5 oval. Default: keep,** in another colour labelled "imagined" (so the learner sees a middle case; the Moon's and Earth's are too round to see).
3. **The Moon area-rule check** (section 3). **Default: keep,** with the honesty line that NASA's speeds were themselves calculated. Alternative: only state the area rule.
4. **The Halley check and calculated far point** (section 4). **Default: keep,** labelled "calculated here" (tested functions).
5. **Voyager 1** (section 5). **Default: keep,** exactly as the page says (heliosphere, not "left the Sun's gravity"), with the speed marked a dated snapshot.
6. **Gravity assist with the tennis-ball cartoon** (section 6). **Default: keep,** quoting NASA's numbers; no invented Jupiter speed gain.
7. **Sputnik and Newton's date** (gaps 1 and 2). **Default: leave both out** of the guide. Alternative: one more search before the build.
8. **Links. Default: six,** none repeated from the five already after the tutor.
9. **Length.** Nine sections. **Default:** as drafted.

## 5. Planned steps after approval (one at a time)
1. Re-check every quoted fragment on the live page (K1's exponents, K3's rows, K5's footnote, K6's Halley row, K7 and K8's quotes, K9's snapshot line); settle decisions 1 to 9.
2. Module functions and tests (Kepler period check, far point, area-rule check, facts table).
3. Build the guide component and wire it after the tutor's explanation; render tests.
4. Chrome check; specification ("Audit Update: field guide"); tracker; commit only when asked.
