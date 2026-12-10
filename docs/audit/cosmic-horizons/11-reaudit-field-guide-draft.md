# Re-audit draft wording: Cosmic Horizons Experiment 11, the field guide (step 3 of the second pass)
Date: 2026-12-10 | **DRAFT for the owner's line-by-line approval (CLAUDE.md §28.1). Nothing here is built.** | Pattern: Experiments 9 and 10 (`ClockHeightFieldGuide.tsx`, `LunarClocksFieldGuide.tsx`): six sections after the tutor's explanation, labelled by kind, with links beside them. Shown only after the tutor's explanation (§12).

Sources read on 2026-12-10 by helpers through a summarising fetch tool (not word for word, except where marked): NASA's mission page (updated 19 Mar 2026), NASA's article of 14 Dec 2021, NASA's blog posts of 23 Jun 2025, 10 Sep 2026 and 9 Dec 2026, NASA/JPL NAIF's "Time" document (first 39,000 of 104,000 characters verbatim), NIST's lunar-time page, the Fox and others 2016 abstract. **Not read (fetch failed): the Johns Hopkins APL mission site (timed out twice) and Ashby's "Relativity in the Global Positioning System" (a certificate error).** Neither is linked.

---
## Heading (above the guide)
> **The fastest-spacecraft field guide.** For when you want more. It opens after the tutor's explanation, so nothing here gives away what you were asked to predict. Each part says whether its numbers come from this page's own formulas, from what the sources say (in our words), or are a list made for this page.

## 1. Myth, fact or still a mystery? (a quiz of three cards; the answer is hidden until pressed) — label: "Statements people make, checked against the sources"
**Card 1: "The closer a clock is to the Sun, the slower it ticks, always."**
> **Not always.** Table 2 shows the probe's clock behind the Earth's clock at every point from the closest point out to 0.40 AU (35.0, 14.6, 6.1 and 1.8 milliseconds a day), level with it at about 0.70 AU, and 0.10 milliseconds a day *ahead* of it at the far end of the orbit. The Earth's clock has its own speed and its own place in the Sun's gravity, so what matters is how the two compare, and that changes round the orbit. [numbers from the module: `lagMillisecondsPerDay`, `earthMatchDistance`]

**Card 2: "Scientists have measured the probe's clock falling 35 milliseconds a day behind."**
> **Not as far as the sources we read say.** The 35 milliseconds is a calculation from NASA's distance and speed with a formula that has been tested with clocks on the Earth and in orbit. NASA's mission pages and blog posts that we read describe the distance, the speed, the shield and the science, and none of them reports the probe's clock being compared with a clock on the Earth. Our searches on 10 December 2026 found no such report either, but a search that finds nothing does not prove there is none.

**Card 3: "The heat shield is hit by 2,500-degree heat on every pass."**
> **Not quite.** NASA's mission page says the shield "can withstand" temperatures reaching nearly 2,500 degrees Fahrenheit (1,377 Celsius). That is what it is built for. NASA's post of 23 June 2025 says operators expected the shield to have faced 1,600 to 1,700 degrees Fahrenheit (870 to 930 Celsius) at that pass's closest approach. Heat matters here for a reason that is not about clocks: it is why the probe hides behind a shield, and why it can only be that close for a few hours at a time.

(Card 3 is about the mission, not clocks. It is there because NASA's own two pages differ and the learner may meet either figure. **Owner's choice:** keep it, or replace it with a clock card, for example "Gravity and speed are the only two things that matter" (not supported by a source I have read; I would not use it).)

## 2. "A ladder of clocks" (the one interactive piece) — label: "Real figures from this page's own formulas"
> **How far apart are the clocks you have met?** Pick a place. The page shows how many microseconds a day a clock there gains (+) or loses (−) against a clock on the Earth's equator, and what that adds up to over a year. A microsecond is a millionth of a second; 1,000 microseconds make one millisecond.

Places (numbers from the modules): the Earth's equator (the reference, 0); a GPS orbit (about +38 microseconds a day, from Experiment 10's module); the Moon's surface (about +56); a geostationary orbit; Parker at the far end of its orbit (+0.10 milliseconds, that is +100 microseconds, a day); Parker at 0.20 AU (−6.1 ms, that is −6,090 microseconds); **Parker at its closest point (−35.01 ms, that is −35,009 microseconds, a day)**. A line under it: "That is about N times the Moon's gain" (computed).

> **What to notice.** The Moon's clock gains about fifty-six microseconds a day, and the probe's loses about thirty-five thousand, roughly six hundred times as much and in the other direction. That is the "opposite extreme" the introduction promised, shown as a ladder.

Notes for the owner on this section:
- **References.** Experiment 10's places are measured against the Earth's equator with only the Earth's own gravity and spin. This page's Earth clock also includes the Sun's gravity and the Earth's journey round the Sun. The Sun's part is the same for every clock in the Earth–Moon system, so it cancels in their gains, and the gains against the Earth's equator are the same either way; this is my reasoning and the physics step must test it (for example that the Moon's gain is unchanged within the module's tolerance when the Sun's terms are added to both clocks).
- **New physics module function** (tested first, §9, §10): `fastestGuidePlaces()`, combining Experiment 10's `lunarGuidePlaces()` with the probe's three points from this module, as microseconds a day and seconds over a year. No existing function or result changes.
- A year-long figure for the probe is a rate times a time and is **not** a prediction for a real year (the rate changes round the orbit). The page says so beside it, as Table 4 does.

## 3. What has happened, and what has not — label: "A list made for this page, not data" (each row names its source)
| Date | What | Source | Status |
|---|---|---|---|
| 12 August 2018 | Launch from Cape Canaveral | NASA mission page | happened |
| 28 April 2021 | During its eighth flyby, flew through the Sun's upper atmosphere (the corona), at about 18.8 solar radii; NASA's words: "a spacecraft has touched the Sun" (announced 14 December 2021) | NASA, 14 Dec 2021 | happened |
| 24 December 2024 | Closest approach and top speed so far: 6.17 million km above the surface, 192.22 km/s | Guinness World Records; NASA | happened |
| 19 June 2025 | 24th close approach, "the last of the spacecraft's baseline mission plan" | NASA, 23 Jun 2025 | happened |
| 4 September 2026 | 29th close approach, record distance and speed matched; mission "extended into 2029" after the 2026 Heliophysics Senior Review | NASA, 10 Sep 2026 | happened |
| 1 December 2026 | 30th close approach, within 3.8 million miles "for the ninth time" (no speed given) | NASA, 9 Dec 2026 | happened |
| Through 2029 | More close approaches, as the extended mission allows | NASA, 10 Sep 2026 | not yet |
| Not yet found | A published comparison of the probe's own clock with a clock on the Earth | none found in the sources read | not yet |

(Dropped from my first thought: "first perihelion, November 2018" and "seven Venus flybys", because no page I read states them.)

## 4. How sure are we? — label: "What the sources say, in our words" (plus our own explanation, marked as ours)
> **A calculation we trust, and one we have not seen measured.** The rule that gives the 35 milliseconds (a clock is slowed by GM ÷ (r × c²) plus v² ÷ (2 × c²)) is the one that has been tested with clocks on the Earth and in orbit, the same rule you used for the height and the Moon (Gravity 2 and 9, Experiments 9 and 10). The two inputs, the closest height (6,167,590 km) and the speed (192.22 km/s), are the Guinness World Records entry's and NASA's. So the number is only as sure as that rule and those two figures. We have not found a published comparison of the probe's own clock with a clock on the Earth.
>
> **Three weak links, said plainly.** (1) The points away from the closest one come from a plain oval with a period of about 88 days; the 88 days is the figure usually given and is **not** read from a NASA page, and the oval's speed at the closest point is 190.7 km/s against NASA's 192.22 (0.8 percent less). (2) The Earth's clock is the Earth's equator with the Sun's gravity at 1 AU and the Earth's speed round the Sun added; other choices of reference clock would change the numbers a little. (3) The page does not say how the probe's own clock is kept or corrected.

(The wording in (1) repeats what Table 3's note already says. The "our explanation" tag marks this section as ours, not a source's.)

## 5. What the bodies say — label: "What the sources say, in our words"
- **NASA (mission pages and blog posts):** the mission's facts, as in the timeline; the shield's design limit and the temperature operators expected in June 2025. None of the pages we read says anything about the probe's clock.
- **NASA/JPL's NAIF "Time" document (general, not about Parker):** says that the time kept by an Earth clock and the time kept by a clock at the centre of the solar system differ by a small repeating amount, about 0.0017 seconds, "due to relativistic effects"; and that most spacecraft carry an onboard clock whose readings are related to Earth time through a table of coefficients. It says nothing in the part we read about relativity on a spacecraft's own clock, and nothing about Parker. **This is the nearest official page we found for the idea that mission teams handle clocks carefully; it is not evidence about Parker's clock.**
- **NIST:** clocks at different heights and speeds tick at different rates; on the Moon's surface a clock gains about 56 microseconds a day on the Earth's (Experiment 10).
- **Fox and others (2016, the mission's own scientific paper):** the mission's plan and science goals; this guide uses it for the plan only.

## 6. What this guide does not tell you
Whether anyone has measured the probe's clock; how the mission keeps and corrects its clock; what any later close approach will bring; and any result after December 2026.

---
## Links (each opens in a new tab; the ones marked ✔ were fetched and read as summaries on 2026-12-10)
- ✔ NASA, Parker Solar Probe mission page (`https://science.nasa.gov/mission/parker-solar-probe/`): shown "last updated 19 March 2026"; **its text is partly out of date** (24 orbits; 3.9 million miles), which the link line should say.
- ✔ NASA, "NASA Enters the Solar Atmosphere for the First Time" (`https://www.nasa.gov/feature/goddard/2021/nasa-enters-the-solar-atmosphere-for-the-first-time-bringing-new-discoveries`).
- ✔ NASA blog, 24th close approach (`https://science.nasa.gov/blogs/parker-solar-probe/2025/06/23/parker-solar-probe-completes-24th-close-approach-to-sun/`).
- ✔ NASA blog, 29th (already linked above) and 30th (new this pass) close approaches.
- ✔ NASA/JPL NAIF, "SPICE Time Subsystem" (`https://naif.jpl.nasa.gov/pub/naif/toolkit_docs/C/req/time.html`): a technical document for mission teams, partly read word for word; the link line must say it is technical and general.
- ✔ NIST, "What time is it on the Moon?" (already linked).
- ✔ Fox and others, Space Science Reviews 2016 (already linked after the results).
- **Not linked:** the Johns Hopkins APL mission site (fetch timed out), Ashby's GPS review (fetch failed: a certificate error), any Senior Review page (NASA's blog links none).
- **§29 rule 3(c) gaps to record:** no plain official page found for (a) the probe's 88-day orbit period, (b) relativity acting on the clock of a Sun-orbiting spacecraft. Recorded as gaps, not linked.

## Tests the build would add
- the guide is absent before the tutor's explanation and present after it (as for Experiment 10);
- six sections with their titles; every link opens in a new tab; the page says "as of December 2026";
- the picker's first view uses the module's numbers (closest point: −35.01 ms, i.e. −35,009 microseconds, a day); the Moon's gain in the picker matches `lunarGuidePlaces()`;
- the module test above (the Sun's terms cancel in the Moon's gain), the ratio "about 600 times the Moon's gain", and the timeline's eight rows each naming a source;
- no file says the probe's clock "has been measured".

## Decisions for the owner
1. **Quiz:** keep Card 3 (the shield's temperature) or replace it?
2. **Picker:** approve "A ladder of clocks" with the seven places, and a new tested module function (recommended)? Or only the probe's own points (that would repeat Picture 2 and Table 2)?
3. **Timeline:** approve the eight rows (the last two marked "not yet")?
4. **NAIF page:** approve linking it with the plain caveat that it is technical, general and not about Parker (recommended), or leave it out?
5. **Section 4's three weak links:** keep all three, or shorten?
6. **After approval:** the physics step with tests first, then the build, then a Chrome check, then the docs and a commit when you ask.

## Not read or not verified
The APL mission site and the Ashby review (fetch failed); the NAIF document's last 65,000 characters (summary only); the 30th-encounter post by me (read by a helper; the mission page's "ninth time" figure comes from that); the Heliophysics Senior Review itself; whether the Sun's terms cancel in the Moon's gain at the module's tolerance (reasoned, not tested).
