# Draft wording: Gravity and Curved Spacetime Experiment 4, field guide ("curved spacetime")
Date: 2026-12-13 | Status: **BUILT on 2026-12-13 on the owner's "use all defaults and build the guide" (all eight decisions on their defaults); committed `069b35a` (code); the specification ("Audit Update: field guide") and `PROGRESS.md` updated 2026-12-13; wording not yet approved line by line (§28.1).** Built: `greatCircleExample`, `gravityProbeBFrameDragging` and a facts table in `curvedSpacetimeExperiment.ts` (10 new tests), `CurvedSpacetimeFieldGuide.tsx` (our own diagram, no copied image), wired after the tutor's explanation, 7 new render tests. **Changes from this draft made at the quote re-check and the build:** ESA's geodesics page is dated "Last Update: 1 September 2019" (not November 2015) and says its site is under review; Stanford calls the uncertainties "statistical"; the 2020 S2 abstract states no sigma; claims that rested on pages not re-checked (NASA Imagine's rubber-sheet comparison, ESA's 2004 "warps space" page, the GRACE-FO physicist quote) are not made in the guide. Second experiment of Step 10 of the clean-up plan (field guides for the 43 chapters that lack one; one experiment at a time; Gravity 3 was the pilot, `470a2ec`). Pattern: Gravity 3's nine-section guide (`TidalEffectFieldGuide.tsx`) and the Gravity 7 standard.

## 0. What this adds, and what it leaves alone
- **Adds** one field guide, "The curved spacetime field guide", shown after the tutor's explanation (so nothing in it gives away the two predictions, §12), and a short "Going further" list of links.
- **Leaves alone:** the introduction, Parts 1 to 3, the Words and formulas box, the tutor's six points (including point 6, Gravity Probe B's geodetic result, which the guide refers to and does not repeat), every existing number and the physics.
- **New physics-module numbers:** one tested function for the great-circle worked example in section 2 (two imagined cities), and a few quoted facts. Everything else is quoted from a page that was read.
- **A limit that applies to the whole guide:** every page below was read through a summarising fetch tool, not as raw text. **Every quoted fragment must be re-checked on the live page before it is printed** (the first step of the build, as for Gravity 3). No page states reuse terms, so **no image from any of them is copied.**

## 1. Where each claim comes from (read status, 2026-12-13)
| # | Source (official) | What it gives the guide | Read | Notes |
|---|---|---|---|---|
| G1 | USGS, "Great Circle" (usgs.gov/media/images/great-circlegif; credit "Earthquake Hazards Program"; "Public Domain" as the summary returned it) | "The shortest path between two points on the surface of a sphere lies along a great circle." | Summarised | Dated about 2021 (uncertain); no numbers. Earlier audits found this page returns 403 to a command-line request. |
| G2 | NASA Goddard (archived), "As the Crow Flies on a Spherical Planet" (science.gsfc.nasa.gov/attic/eclipse2017…) | the shortest distance between two points on a sphere lies along a great circle; all lines of longitude are great circles; Earth's great-circle circumference 40,000 km | Summarised | An archived eclipse-challenge page; the original address redirects. |
| G3 | NASA, "What is Microgravity?" (updated 25 July 2023) | "They're all falling together: the apple, the astronaut and the station."; about 17,500 miles an hour; gravity about 250 miles up at 88.8 percent of its surface strength | Summarised | The last sentence is long: **quote only after checking the page.** Gravity 1's guide already covers the 90 percent point. |
| G4 | Einstein Online (Max Planck Society), "Elementary Tour part 1: Einstein's geometric gravity" | gravity "is not an ordinary force, but rather a property of spacetime geometry"; bodies move "along the straightest possible lines"; it calls the plane and sphere a "simplified analogy" for four-dimensional spacetime | Summarised (said to be read fully) | Three drawings, each credited "© Daniela Leitner, Markus Pössel – Einstein Online"; reuse terms not printed. **The best single source for the chapter's idea.** |
| G5 | Einstein Online, "Elementary Tour part 2: The cosmic dance" | "Spacetime in the presence of a mass is curved."; the closest thing to a straight line in curved spacetime is a geodesic; "certain distortions of time" | Summarised (said incomplete for these points) | The only source found that touches time being curved. |
| G6 | NASA Cosmicopia, "Properties of the Universe" (archived copy; last updated 19 March 2010; answer by Dr. Lauren Scott, 2003) | the rubber sheet "provides a good visual representation" but is "an analogy that should not be taken too literally"; it is "a two-dimensional view" and the "tension" is "not pertinent" | Summarised | **The only official page found that states a limit of the rubber sheet.** An old archived page. |
| G7 | NASA Imagine the Universe, "Ask an Astrophysicist: Relativity" (updated 22 October 2020) | "matter tells spacetime how to curve and curved spacetime, then, tells matter how to move"; "the Earth is merely traveling along the shortest path in curved spacetime" | Summarised | Gives the rubber sheet with no caveats; not used for the caution. |
| G8 | ESA Science & Technology, "100 Years of General Relativity" (November 2015) | "free-falling objects subject to gravity alone move along geodesics – the equivalent of straight lines in curved geometry" | Summarised | Credits on its images listed (ESA–C.Carreau and others); reuse terms not printed. |
| G9 | Stanford, "Gravity Probe B Final Results" (4 May 2011) and Everitt and others, PRL 106, 221101 (2011), arXiv:1105.3456 | geodetic −6,601.8 ± 18.3 against −6,606.1 predicted (milliarcseconds a year); **frame dragging −37.2 ± 7.2 against −39.2 predicted** | Summarised (page and abstract) | Stanford's page prints "37:2" with a typo; the paper has 37.2. The frame-dragging value is about **19 percent** uncertain (7.2 ÷ 37.2: calculated here). The geodetic result is the tutor's point 6. |
| G10 | ESO release eso2006, "ESO Telescope Sees Star Dance Around Supermassive Black Hole, Proves Einstein Right" (16 April 2020) | the star S2's orbit does not close: "creating a rosette shape"; the star senses the effects | Summarised | Credit "ESO/L. Calçada" (artist's impression); ESO says images need attribution and links its copyright page (not read). The numbers the tool gave (16-year orbit, closest approach under 20 billion km, nearly 3 percent of light speed, 26,000 light-years) are **paraphrased: check on the page.** |
| G11 | GRAVITY Collaboration 2020 (A&A, arXiv:2004.07187) and 2024 (arXiv:2409.12261) | 2020: precession "12' per orbital period", f_SP = 1.10 ± 0.19; 2024: the detection strengthened to "approximately 10 σ" | Abstracts, summarised | **The fetch tool called the 2020 value "about 1.1 sigma", which is wrong** (1.10 ± 0.19 is the parameter and its error, about 5.8 sigma from zero). The 2020 "5 sigma" is superseded by the 2024 paper; the guide uses the paper's wording once re-read. No newer 2025 or 2026 S2 result was found. |
| G12 | NASA, "General Relativity and the Nature of Spacetime" (updated 16 September 2025) | "Most tests of General Relativity have been done in low gravitational fields"; "the best tests would be in the most extreme conditions, near the event horizons of black holes"; the theory is "widely expected to be incomplete because of its lack of a quantum foundation" | Summarised | Credit "NASA" on Gravity Probe B artwork. Slightly dated in spirit: gravitational-wave observations now test strong fields (see gap 3). |

**Gaps, per §29 rule 3(c) ("no plain official page found"; searched 2026-12-13):**
1. **No official page with an airline-route great-circle example.** A New York to Tokyo claim appeared only in a search summary that could not be tied to a page; not used. The guide's worked example uses **two imagined cities** instead and says so.
2. **No plain NASA, ESA or MESSENGER page that prints Mercury's 43 arcseconds per century.** The number came only from non-official snippets. **Mercury is left out** (decision 3).
3. **No official plain-language page that says general relativity "has passed every test",** and no 2025 or 2026 plain page on gravitational-wave tests. A March 2026 LIGO–Virgo–KAGRA paper (arXiv:2603.19019) was seen only as a title; its claims are unverified and **not used**.
4. **No official page for the rubber sheet's other two limits** (it needs gravity to pull the ball down; it shows only space). **Not stated on the page.** Only G6's two limits are.
5. **No dedicated official page that time itself is curved,** only G5's "certain distortions of time". The guide says "spacetime", as G4, G7 and G8 do.

## 2. The guide

**Heading:** The curved spacetime field guide
**Lead line:** "You have seen two travelers who walk as straight as they can still end up closer together on a sphere. This guide shows where that idea turns up outside the page: on the Earth, in orbit and in real measurements. It also says where it stops being an exact description. Every item is marked as a measurement, a calculation made on this page, or something still debated."

### Section 1: Myth, fact or still a mystery?
| Claim | Verdict | Plain reading |
|---|---|---|
| "Gravity is a force that bends the path of things." | **Depends on the picture** | Einstein Online says that in general relativity gravity "is not an ordinary force": falling things follow the straightest possible paths in curved spacetime (G4, G7, G8). |
| "Space is bent like a stretched rubber sheet." | **Only an analogy** | NASA says the picture "should not be taken too literally": it is a two-dimensional view, and its "tension" is not part of the idea (G6). |
| "Only space is curved." | **Myth** | The theory curves *spacetime*: ESA says "spacetime is not 'flat' but is curved by the presence of massive bodies" (G8). |
| "Astronauts float because there is no gravity up there." | **Myth** | They float because they and the station are falling together (NASA, G3). |
| "Einstein's theory has been tested everywhere." | **Still being tested** | NASA says most tests have been in weak gravity; the best tests would be near black holes (G12). |

### Section 2: Straight paths on a curved surface
Draft: "The two travelers on the sphere are following *great circles*: USGS says the shortest path between two points on a sphere lies along a great circle (G1). NASA says all lines of longitude are great circles (G2). Here is an example with numbers."
"Imagine two cities, A and B, both at latitude 45 degrees north, a quarter of the way round the world from each other (90 degrees of longitude apart). They are **imagined**: they are not real places. One way to go from A to B is to follow the 45th parallel, the circle of latitude, a path that never turns north or south. That is {parallel} km on the Earth's mean radius of 6,371 km. The *straightest* path is the great circle through A and B: {great-circle} km, about {saving} km or {pct} percent shorter. It bows toward the pole and climbs to {maxLat} degrees north, farther north than either city. On a flat map it looks curved. On the globe it is as straight as a path on a sphere can be."
**Picture (our own, decision 2):** the northern hemisphere seen from above the pole, with the two imagined cities, the parallel (amber) and the great circle (teal). Both paths are computed by the module (module function, decision 4). Labelled "calculated here".
**Caption:** *How to read this diagram*: names every element (the pole at the centre, the circles of latitude, city A, city B, the amber path, the teal path, what a longer path means), the worked moment above, and three look-at / what-it-means / why-it-matters items: (1) the two paths between the same two cities, (2) where the teal path bows, (3) why the straightest path is not the one that never turns.
**Where the real picture comes from:** *Calculated here* (spherical geometry, the Earth's mean radius from NASA's Earth Fact Sheet); *Imagined for the question:* the two cities; *Measured:* nothing.
**Link to this chapter:** "This is the same fact the page shows: two paths that start side by side, each as straight as it can be, do not stay the same distance apart on a sphere."

### Section 3: Free fall is a straight path too
Draft: "In general relativity, something that is only falling, with nothing pushing it, follows the straightest possible path in curved spacetime: ESA calls these paths geodesics, 'the equivalent of straight lines in curved geometry' (G8). The International Space Station is such a case. NASA says the apple, the astronaut and the station are 'all falling together' (G3), at about 17,500 miles an hour. That is why the astronaut floats: not because gravity is missing, but because nothing is holding the astronaut up. Chapter 1 of this group (the equivalence principle) has the same idea in a sealed cabin."
No picture. **Where it comes from:** *Measured:* the station's speed and the astronauts floating, as NASA states them; *Interpretation:* the "straightest path" reading is Einstein Online's and ESA's, not NASA's microgravity page's.

### Section 4: A star that follows a curved path
Draft: "The strongest test of this kind we found: a star called S2 orbits the black hole at the centre of our galaxy about 26,000 light-years away (ESO). In Newton's gravity its orbit would close up, tracing the same oval each time. General relativity says the orbit does not close: it turns a little each time round, 'creating a rosette shape' (ESO, G10). In 2020 the GRAVITY team reported that the turn is there, 12 arcminutes each orbit (G11); in 2024 the same team reported the detection at about 10 sigma (G11)."
**Everyday comparison:** "Walk the second great circle of section 2 and you come back to your start: on a sphere the straightest paths close up. S2's orbit does not close, and that is the sign that the space it moves in is curved in a way Newton's gravity does not describe." **[Check: this comparison is this page's own; it needs your approval.]**
**Note to define "sigma":** "Sigma is a way of saying how unlikely it is that a result is a fluke. About 5 is the usual bar for a discovery in physics; 10 is far past it." **[Sources: not read from an official page; decision 6.]**
**Where it comes from:** *Measured:* the GRAVITY collaboration, with ESO's telescopes; ESO's artist's impression is not copied.

### Section 5: A second result from Gravity Probe B
Draft (default, decision 5): "The tutor's point 6 gave Gravity Probe B's first result, the geodetic effect: −6,601.8 ± 18.3 milliarcseconds a year, against −6,606.1 predicted (Stanford). The same team measured a second, smaller effect that the theory also predicts: −37.2 ± 7.2 against −39.2 predicted (Stanford). Its give-or-take is about 19 percent of the value, much looser than the first (about 0.3 percent), so it is a weaker test. This guide says what was measured and not what the second effect is, because no plain official page explaining it was read."
**Where it comes from:** *Measured:* the Gravity Probe B team (Stanford and NASA); the 19 and 0.3 percent are *calculated here* from the printed numbers.

### Section 6: Where the theory is least tested
Draft: "NASA says most tests of general relativity have been done in weak gravity, and that the best tests would be near the event horizons of black holes. It also says the theory is widely expected to be incomplete because it has no quantum part (G12). S2 is not that close: its closest approach is about 120 times the Earth–Sun distance (ESO)." **[Check on the page; the ESO figure is paraphrased.]**
**Not used:** gravitational-wave tests (see gap 3); the guide does not say they exist, because no plain page was read.

### Section 7: A timeline
2004 Gravity Probe B launched (20 April; from the earlier audit, NASA) · 2005 its data-taking ends (14 August; Stanford) · 2011 final results published (4 May; Stanford) · 2020 the star S2 shown to turn (16 April; ESO) · 2024 the detection strengthened to about 10 sigma (18 September; arXiv). **Only dates on pages that were read.**

### Section 8: How sure are we?
| Finding | How it is known | How sure |
|---|---|---|
| Straight paths on a sphere are great circles | Geometry | **Settled** |
| Free fall as a straight path in curved spacetime | The theory, as Einstein Online and ESA state it | **The theory's description**, tested in the cases below |
| The geodetic effect | Gravity Probe B, about 0.3 percent | **Measured** |
| Frame dragging | Gravity Probe B, about 19 percent | **Measured, but loosely** |
| S2's orbit turns | GRAVITY, 2020 and 2024 | **Measured**, about 10 sigma in 2024 |
| Strong gravity, near horizons; quantum gravity | NASA: mostly untested | **Open** |

### Section 9: Where the sources differ, and what this guide does not tell you
- **"Warps space" or "warps spacetime."** Two older pages say space; the newer ones say spacetime. This guide says spacetime.
- **Is gravity a force?** Einstein Online and NASA's Imagine page say it is not, in general relativity. One NASA mission page quotes a physicist who calls it "ordinary gravity with a funny kind of source", which is about the field's source, not about paths. The guide follows the first two.
- **The rubber sheet.** NASA's own pages differ: one presents it with no caveat, another says it is only an analogy.
- **S2's significance.** 2020: a detection; 2024: about 10 sigma. The earlier number is out of date.
- **Not covered:** the field equations, light bending (Gravity 8), GPS clocks (Gravity 9), gravitational waves (the Gravitational Waves group), Mercury's orbit (no plain official page found).

## 3. "Going further" (links after the guide)
Einstein Online, "Elementary Tour part 1" (G4) · NASA Cosmicopia, "Properties of the Universe" (G6, the rubber-sheet caution, an archived 2010 copy) · ESO, "ESO Telescope Sees Star Dance Around Supermassive Black Hole" (G10) · NASA, "General Relativity and the Nature of Spacetime" (G12) · NASA, "What is Microgravity?" (G3). **Each is re-read before its link text is approved (§29).**

## 4. Decisions for the owner (defaults marked)
1. **Which pictures.** **Default: our own diagram only** (section 2), no copied image, since no source states reuse terms. Alternative: read Einstein Online's copyright policy and embed one of its credited drawings (they show a plane and a sphere, the chapter's own idea).
2. **The worked example.** **Default: two imagined cities** at 45 degrees north, 90 degrees of longitude apart (a tested module function). Alternative: real cities, but no official source gives their coordinates or an airline route, so it would need a source first.
3. **Mercury's orbit.** **Default: leave it out** (no plain official page). Alternative: wait until one is found.
4. **The module function** for the great-circle numbers and the diagram's points. **Default: yes,** with tests (shortest path is shorter than the parallel; the great circle through two points at the same latitude peaks between them; the numbers 6,671 km, 7,076 km, 54.7 degrees).
5. **Gravity Probe B's frame dragging** (section 5). **Default: numbers only, no mechanism,** as above. The owner earlier left frame dragging out of the tutor (2026-11-26). Alternative: drop section 5.
6. **"Sigma" in plain words** (section 4). **Default: keep it,** with the draft's one-line definition, and say it is this page's wording. Alternative: avoid the word and say "a very strong detection".
7. **The S2 "orbit does not close" comparison** (section 4's everyday comparison). **Default: keep,** as this page's own comparison.
8. **Length.** Nine sections. **Default:** as drafted.

## 5. Planned steps after approval (one at a time)
1. Re-check every quoted sentence on the live page (the ESO numbers, G11's sigma wording, G3's long sentence, G9's values); read ESO's copyright page if a picture is wanted.
2. Module function and tests (decision 4).
3. Build the guide component and wire it after the tutor; render tests.
4. Chrome check; specification; tracker; commit only when asked.
