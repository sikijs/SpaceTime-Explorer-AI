# Draft wording: Gravity and Curved Spacetime Experiment 8, field guide ("does gravity bend light?")
Date: 2026-12-13 | Status: **BUILT on 2026-12-13 on the owner's "all defaults" (all nine decisions on their defaults); committed `995e00b` (code); specification and `PROGRESS.md` updated; wording not yet approved line by line (§28.1).** Built: `lightBendArcseconds`, `sunBendCheck`, `earthBendCheck`, `coinDistanceMetres`, `logAxisFraction`, `bendDiagramBars` and a facts table in `lightBendingExperiment.ts` (5 new tests), `LightBendingFieldGuide.tsx` (our own log-scale bar diagram, no copied image), wired after the tutor's links, 7 new render tests. **Changes from this draft made at the quote re-check and the build:** the draft's "better than 0.05 percent" was wrong for Physics Today's rounded 1.75 (the calculation is 0.07 percent from it, 0.04 percent from Will's 1.7505), so the guide says within 0.1 and within 0.05 percent; the "a thousand times smaller" for the Earth became about 3,000; the sentence that a planet adds a second blip was dropped (NASA's Roman page does not say it); the coin comparison's units were fixed; every other quoted fragment matched the live page. Fifth experiment of Step 10 of the clean-up plan (Gravity 3, 4, 5 and 6 are done: `470a2ec`, `069b35a`, `e469d89`, `d097e37`). Pattern: their nine-section guides and the Gravity 7 standard.

## 0. What this adds, and what it leaves alone
- **Adds** one field guide, "The light-bending field guide", shown after the tutor's explanation (so nothing in it gives away the three predictions, §12), with a short "Going further" list of links.
- **Leaves alone:** the introduction, Parts 1 to 3, the Words and formulas box, the tutor's points 1 to 6 (including the factor of two, the radio-telescope tests, the 1919 eclipse, the lensing diagram, the Cosmic Horseshoe and Cluster 0024 pictures), the START and after-tutor link lists, every existing number and the physics.
- **Does not repeat** what the tutor already covers: the 1919 eclipse story, the 0.87 and 1.75 arcseconds, the 0.99992 radio result, how lensing makes rings and arcs. The guide adds what the page does not have: the size of the bend worked out from the Sun's and the Earth's mass and size (and why the Earth's is almost nothing), a lensed exploding star seen four times and then again, a real deep field that uses a cluster as a lens, microlensing by single stars and planets, a timeline, and where the sources differ.
- **New physics-module numbers (tested):** (1) the bend of a light ray passing a body, from its GM and the distance: 4GM ÷ (c² × distance); (2) a check for the Sun against two published values; (3) the same for the Earth; (4) a size comparison (a coin); (5) a facts table. Everything else is quoted from a page that was read.
- **A limit on the whole guide:** every page was read through a summarising fetch tool. **Every quoted fragment must be re-checked on the live page before it is printed** (the first step of the build). No source gives reuse terms for its images, so **no image is copied**; the one diagram is our own.

## 1. Where each claim comes from (read status, 2026-12-13)
| # | Source (official) | What it gives the guide | Read | Notes |
|---|---|---|---|---|
| L1 | NASA Sun Fact Sheet (nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html; "Last Updated: 9 May 2024") | Sun GM 132,712 (× 10⁶ km³/s²); volumetric mean radius 695,700 km; mass 332,900 Earths | Summarised | **Exponents were dropped by the fetch ("1024", "106"); the units are the sheet's convention and must be re-read on the page.** The sheet has no separate equatorial-radius row. |
| L2 | NASA Earth Fact Sheet ("Last Updated: 15 November 2024") | Earth GM 0.39860 (× 10⁶ km³/s²); volumetric mean radius 6371.000 km; equatorial radius 6378.137 km | Summarised (read before for Gravity 5, 6) | The Sun sheet's Earth column agrees on radius and GM. |
| L3 | NASA Science, "Sun: Facts" (science.nasa.gov/sun/facts/) | radius "about 435,000 miles (700,000 kilometers)" (a rounding of L1's 695,700); "more than 330,000 Earths" in mass | Summarised (verbatim part only) | The page's date was not seen verbatim; do not print one. |
| L4 | Royal Museums Greenwich, "The 1919 solar eclipse" (already linked on this page; no printed date) | "In both Newton's and Einstein's views, the path of light can be bent by gravity"; "Einstein predicting twice the deflection of Newton's view"; "a little under 2 arcseconds"; Einstein 1915, Dyson 1917 | Summarised (read before, re-read 13 December) | No sentence for Einstein's 1911 or 1936 work. |
| L5 | Kennefick, Physics Today, 1 March 2009 (already linked) and Will, Living Reviews in Relativity 17 (2014) (already linked) | 1.75 arcseconds at the Sun's edge (Kennefick); (1 + γ)/2 × 1.7505 arcseconds (Will's Eq. 60) | Used in the page already | The guide's check compares the calculated value with both. |
| L6 | ESA/Hubble, "An explosive quartet", heic1505 (5 March 2015) | "for the first time, spotted four images of a distant exploding star"; "an Einstein cross"; nicknamed Refsdal; "in 1964, first proposed using time-delayed images from a lensed supernova to study the expansion of the Universe"; "expected to reappear once more in the next one to five years" | Summarised | **The page does not say "November 2014" or "predicted for 2015"** (L7 does say November 2014). The NASA Hubble copy of this story returned 404. |
| L7 | ESA/Hubble, "Caught in the act", heic1525 (16 December 2015) | discovery "in November 2014"; "On 11 December Refsdal finally made its predicted ... reappearance"; seven cluster models used for the prediction; images seen "at different times" because each light path "takes a different path with a different length" | Summarised | |
| L8 | NASA Science, "NASA's Webb Delivers Deepest Infrared Image of Universe Yet" (12 July 2022; "Last Updated Sep 21, 2026") | galaxy cluster SMACS 0723 "acts as a gravitational lens, magnifying more distant galaxies", some "seen when the universe was less than a billion years old"; "approximately the size of a grain of sand held at arm's length"; "prominent arcs"; cluster "as it appeared 4.6 billion years ago"; a galaxy's light "traveled for 13.1 billion years"; 12.5 hours | Summarised | The page's other URL (first images) returned 404. |
| L9 | NASA Science, Roman Space Telescope, "Exoplanets" (science.nasa.gov/mission/roman-space-telescope/exoplanets/; "Page Last Updated Aug 23, 2026") | microlensing explained in two sentences ("acts as a natural magnifying glass, creating a temporary spike in the brightness"); signals "lasting between a few hours and a couple of days"; "microlensing has only revealed about 2 percent of known exoplanets"; "Roman will monitor 200 million stars" | Summarised | The 2 percent has no date on the page; the guide says "as NASA's page says" and prints no year. The dedicated Roman microlensing page was seen linked and not fetched. |

**Gaps, per §29 rule 3(c) ("no plain official page found"; searched 2026-12-13):**
1. **No plain official page states the rule "bend = 4GM ÷ (c² × distance)"** (the general-relativity bend). The guide calls it a calculation made on this page, "the standard result of general relativity", and **checks it against two published Sun values** (it does not source the formula itself). Will's review (already linked) gives the factor (1+γ)/2 × 1.7505 arcseconds, which is the same quantity.
2. **The first gravitational lens (the 1979 "Twin Quasar")**: no page read states it; left out.
3. **NASA's own Refsdal page** returned 404; the guide cites ESA/Hubble's two pages (ESA is an official agency).
4. **A current count of microlensing planets**: none with a date; the guide uses NASA's "about 2 percent" and says it is undated.
5. **A plain page on photon rings round black holes** (the strongest light bending): not searched here; Cosmic Horizons covers the black-hole shadow. The guide only points to that chapter.

## 2. The guide

**Heading:** The light-bending field guide
**Lead line:** "On the page you aimed light past a mass and measured how much it turned. This guide shows how big that turn really is for the Sun and for the Earth, how the same bending lets us see one exploding star four times, how a cluster of galaxies acted as a telescope in Webb's first deep field, and how a single star passing in front of another can reveal a planet. Every item is marked as a measurement, a calculation made on this page, or something still open."

### Section 1: Myth, fact or still a mystery?
| Claim | Verdict | Plain reading |
|---|---|---|
| "Light has no mass, so gravity cannot bend it." | **Myth** | Royal Museums Greenwich: "In both Newton's and Einstein's views, the path of light can be bent by gravity"; Einstein predicted twice Newton's amount (L4). |
| "You could see the bend with your eyes." | **Myth** | At the Sun's edge it is about 1.75 arcseconds, 1.75 ÷ 3600 of a degree; the 1919 team measured "a little under 2 arcseconds" (L4, L5). |
| "The Earth bends light too, only less." | **Fact (calculated here)** | About 0.0006 arcseconds at the Earth's surface (section 2). |
| "Only huge clusters of galaxies act as lenses." | **Myth** | NASA says a star or planet passing in front of a background star also acts as "a natural magnifying glass" (L9). |
| "A lensed exploding star shows up once." | **Myth** | Hubble saw one in four places at once, then saw it again (L6, L7). |
| "Gravitational lenses are only for pretty pictures." | **Myth** | Webb's first deep field uses one to magnify galaxies from when the universe was less than a billion years old (L8). |

### Section 2: How big is the bend?
Draft: "Einstein's theory gives a simple result for light passing a mass at some distance from its centre. The turn, in radians, is 4 × GM ÷ (c² × distance), where GM records the mass (NASA's fact sheets give it directly) and c is the speed of light. (This is the standard result of the theory. No plain official page states it, so this guide calls it a calculation made on this page and checks it.) For the Sun, NASA's sheet gives GM = 132,712 × 10⁶ km³/s² and a radius of 695,700 km (L1). For light grazing the Sun's edge the result is 1.751 arcseconds. Physics Today gives 1.75 (L5, already on this page) and Will's review 1.7505 (L5): the three agree to better than 0.05 percent. The rule also says the bend is **inversely proportional to the distance**, as the page's slider showed: twice as far from the Sun's centre leaves half the bend (0.876 arcseconds), ten Sun-radii leaves a tenth (0.175). For the Earth (GM 0.39860 × 10⁶ km³/s², radius 6,371 km, L2), light grazing its surface turns by about 0.00057 arcseconds, a thousand times smaller than the Sun's bend, because the Sun's GM is 332,900 times the Earth's and its radius only 109 times bigger: 332,900 ÷ 109.2 is about 3,050."
**Picture (our own):** a horizontal bar diagram on a **logarithmic axis** ("each step to the right is ten times more"), four bars: light grazing the Earth's surface (0.00057 arcsec), passing the Sun at ten Sun-radii (0.175), at two Sun-radii (0.876), grazing the Sun's edge (1.751). Labelled "calculated here". A thin marker beside the Sun's edge bar reads "Physics Today: 1.75" and "Will: 1.7505" (published values, drawn in another colour).
**Caption:** *How to read this diagram* (what a bar is, what "arcsecond" is, why the axis is logarithmic and what that does to the bar lengths); a worked moment (1.751 ÷ 2 = 0.876: twice as far, half the bend); three look-at / what-it-means / why-it-matters items (the length of the Earth's bar; the step from two to ten Sun-radii; the published markers); and a "Where the real picture comes from" line (*Measured:* GM and radius by NASA, the 1.75 and 1.7505 by their authors; *Calculated here:* every bar, from the rule; *Imagined:* nothing).
**An everyday comparison (this page's own):** "1.75 arcseconds is about the width of a 1-centimetre coin seen from 1.2 kilometres away." *(Calculated: 0.01 ÷ 1,200 radians.)*

### Section 3: One exploding star, four pictures
Draft: "In 2014 Hubble astronomers spotted four separate images of one exploding star, arranged around a galaxy cluster: ESA/Hubble calls the pattern an *Einstein cross* (L6, L7). The cluster's gravity bent the star's light along several different routes, and each route is a different length. So each picture shows the star at a different moment: ESA/Hubble says the light 'takes a different path with a different length' (L7). Astronomers used seven models of the cluster to predict when and where it would show up again, and on 11 December 2015 the supernova, nicknamed Refsdal, reappeared as predicted (L7). The Norwegian astronomer after whom it is named had proposed in 1964 using time-delayed images of a lensed supernova to study how the universe expands (L6)."
**Everyday comparison (ours):** "It is like watching a firework through a bumpy window, where the light from one burst reaches you by several routes of different lengths, so you see the same burst at slightly different times."
**Where it comes from:** *Measured:* Hubble (L6, L7). We do not give the time delays, because the pages we read do not.

### Section 4: A cluster as a telescope: Webb's first deep field
Draft: "Webb's first deep field, released on 12 July 2022, is a patch of sky about the size of a grain of sand held at arm's length, with a galaxy cluster, SMACS 0723, in the middle (L8). NASA says the cluster's combined mass 'acts as a gravitational lens, magnifying more distant galaxies', some seen when the universe was less than a billion years old, and that the prominent arcs in the image are part of this (L8). The cluster itself is shown as it was 4.6 billion years ago; the light of one lensed galaxy travelled for 13.1 billion years before it reached Webb (L8)."
**Where it comes from:** *Measured:* NASA, from Webb's data. We copy no image.

### Section 5: Lensing by a single star or planet (microlensing)
Draft: "A lens does not have to be a cluster. NASA's Roman telescope page says that when a star or planet lines up almost perfectly with a more distant star, its gravity bends the distant star's light so that it acts as 'a natural magnifying glass', making the distant star briefly brighter (L9). The brightening is short: 'between a few hours and a couple of days' (L9). A planet around the nearer star adds a second, even shorter blip, which is how planets can be found this way. NASA says microlensing has so far found only about 2 percent of known exoplanets because the signals are so hard to catch, and that Roman will monitor 200 million stars (L9)."
**Everyday comparison (ours):** "It is like a lamp-post passing in front of a distant car's headlight: for a moment the light seems to brighten, then it fades as they move out of line."
**Where it comes from:** *Stated:* NASA (L9). We give no planet count with a date.

### Section 6: A timeline
1915 Einstein publishes the theory of general relativity (L4) · 1917 Dyson plans the eclipse test (L4) · 1919 the eclipse test, "a little under 2 arcseconds" (L4) · 1964 Refsdal proposes lensed supernovae for measuring the expansion of the universe (L6) · November 2014 Hubble spots four images of a supernova (L7) · 11 December 2015 it reappears as predicted (L7) · 12 July 2022 Webb's first deep field (L8). **Only dates that appear on a page that was read.** (The 1919 date is the page's own subject and is in the tutor.)

### Section 7: How sure are we?
| Finding | How it is known | How sure |
|---|---|---|
| Gravity bends light by twice the ordinary amount at the Sun | 1919 eclipse; radio telescopes (the tutor's numbers) | **Measured, to a few parts in ten thousand for radio waves** (the tutor says this) |
| The bend falls in proportion to the distance | The page's slider; general relativity; the 1.751 ÷ 2 check | **Settled in the theory; the calculation agrees with published values** |
| The Earth's bend is about 0.0006 arcseconds | Calculated here from NASA's GM and radius | **A calculation, not a measurement** |
| Four images of one supernova, then its return | Hubble, 2014 and 2015 | **Observed**; the prediction was made from seven cluster models (L7) |
| SMACS 0723 magnifies galaxies behind it | Webb, 2022 | **Observed** |
| Microlensing finds planets | NASA, Roman page | **Observed; about 2 percent of known planets so far** |

### Section 8: Where the sources differ, and what this guide does not tell you
- **The Sun's bend:** 1.75 arcseconds (Physics Today), 1.7505 (Will) and 1.751 (calculated here from NASA's sheet): the same to 0.05 percent. The ordinary-gravity value is half of each.
- **The Sun's radius:** NASA's sheet gives 695,700 km; NASA's "Sun: Facts" page rounds it to "700,000 kilometers". The guide uses the sheet's figure.
- **The Earth's radius:** 6,371 km (mean) and 6,378.137 km (equatorial) are both on NASA's sheet. The guide uses 6,371 and says so.
- **Refsdal's dates:** ESA/Hubble's 2015 pages differ in what they say (the March 2015 release gives a window of "one to five years"; the December 2015 release gives the actual date).
- **Not covered:** the strongest bending near black holes (Cosmic Horizons covers the shadow of a black hole); using lensing to map dark matter (the ESA/Hubble page already linked says so); time-delay measurements of how fast the universe expands; the full theory behind the rule in section 2.

## 3. "Going further" (links after the guide)
ESA/Hubble, "An explosive quartet" (L6) · ESA/Hubble, "Caught in the act" (L7) · NASA, "NASA's Webb Delivers Deepest Infrared Image of Universe Yet" (L8) · NASA Roman, "Exoplanets" (L9) · NASA Sun Fact Sheet (L1) · NASA Earth Fact Sheet (L2). **Not repeated:** the eight links already on the page. **Each is re-read before its link text is approved (§29).**

## 4. Decisions for the owner (defaults marked)
1. **Pictures. Default: our own log-scale bar diagram only** (section 2); no copied image. Alternative: a linear bar diagram (the Earth's bar would be invisible).
2. **The formula 4GM ÷ (c² × distance) as "a calculation made on this page", checked against two published Sun values. Default: yes.** Alternative: show only the published numbers and no formula.
3. **The Earth's bend (0.00057 arcseconds) and the coin comparison. Default: keep both,** the coin marked as this page's own.
4. **Supernova Refsdal section. Default: keep,** from the two ESA/Hubble pages. Alternative: drop it.
5. **Webb's deep field section. Default: keep,** short.
6. **Microlensing section** (with NASA's undated "about 2 percent"). **Default: keep,** with no year printed for the 2 percent.
7. **The first lens (1979) and photon rings. Default: leave out** (gaps 2 and 5).
8. **Links. Default: six,** none repeated from the eight already on the page.
9. **Length.** Eight numbered sections here (the myth table, the bend, the supernova, the deep field, microlensing, the timeline, how sure, where sources differ) plus links and a source note. **Default:** as drafted; Gravity 3 to 6 had nine, but this chapter's tutor already covers more, so there are fewer new topics.

## 5. Planned steps after approval (one at a time)
1. Re-check every quoted fragment on the live page (L1's exponents and rows, L2's rows, L4's quotes, L6, L7, L8 and L9's quotes); settle decisions 1 to 9.
2. Module functions and tests (the bend rule, the Sun and Earth checks, the log-axis bar positions, the coin comparison, a facts table).
3. Build the guide component and wire it after the tutor's explanation; render tests.
4. Chrome check; specification ("Audit Update: field guide"); tracker; commit only when asked.
