# Draft wording: Evidence and Imagination 5, Stage 2 (G3 Words and formulas, G4 links, G8 source statements, and the Picture 2 correction)
Date: 2026-12-05 | Status: **DRAFT for the owner's approval. Nothing built.** Section C (links) is added when the link research is read. Stage 1 is built and awaiting the owner's review and commit.

## A. The "how the tests find it" correction (owner's default on Will's finding, 2026-12-05)
Will's review says: "one does not have access to a 'Newtonian' signal against which to compare the round-trip travel time", so the tests follow how the round-trip time **changes** as the target passes through conjunction, fitting the shape of the logarithm in his Eq. 63. The target's orbit is first worked out from measurements taken when it is far from the Sun, where the delay is negligible. The page now says the real tests compare with a time worked out for no Sun effect. **Two places say it.**

**A1. Picture 2's first look-for item, "Why it matters" (now `SunDelayPictures.tsx:264`)**
- *Now:* "the extra time is the Sun's effect, taken as the difference between two trip times. This is how it is found in the real tests too: the real trip is timed, and compared with the time worked out for no effect from the Sun."
- *Draft:* "the extra time is the Sun's effect, taken as the difference between two trip times. That is how this page works it out. The real tests could not do exactly this, because nobody can time a trip with the Sun's gravity switched off. Instead, as Clifford Will's review of the tests explains, they followed how the trip time changed as Venus or a spacecraft moved round behind the Sun, and looked for the pattern that the theory predicts. Before that, the orbit was worked out from timings made when the target was far from the Sun."

**A2. Tutor item 1 (now `SunDelayTutor.tsx:124`)**
- *Now:* "...It is very small, and it was found by timing the real trip and comparing it with the time worked out for no effect from the Sun."
- *Draft:* "...It is very small. In the real tests it could not be found by one timing alone. It was found from how the trip time changed as the target moved behind the Sun."
*(A daily-life comparison for the learner, to approve or strike: "It is like finding out whether a river current affects a boat when you cannot switch the river off. You do not time one trip. You watch how the trip time changes as the boat moves into a part of the river where the current is stronger.")* — **this is my own comparison, with no source.**

**Also to change at the same time (G8, text that says the tests "compared"):** none found by search beyond A1 and A2. `SunDelayResults.tsx` Table 3's note and the papers list say the Cassini team measured "the frequency shift", which Will's text also supports ("Doppler tracking"); no change.

## B. "Words and formulas" box (collapsed, above Part 1; the page's "Some new words" line in the introduction names its entries)

### B1. Words, shown from the start (nothing here gives either answer)
- **Radio wave, radar, echo, round trip, c, microsecond (µs), astronomical unit (AU), solar radius, closest distance, general relativity, parts per million:** each a short form of what the introduction's "Words you will need" already says (same meanings, no new claims).
- **Deep Space Network:** NASA's worldwide set of giant radio antennas that send signals to spacecraft and listen for their replies.
- **Corona:** the Sun's hot outer atmosphere, which glows faintly and which radio signals pass through when they go close to the Sun. *(This page leaves out its effect; see the introduction's Assumptions.)*
- **Superior conjunction:** when a planet or spacecraft is on the far side of the Sun as seen from the Earth, so that signals between them pass close to the Sun. *(Used by the links and the field guide.)*
- **Give-or-take:** the size of the doubt that the people who made a measurement give with it. *(Same meaning as the results use.)*
- **Shapiro delay:** the name of the effect these tests look for, after Irwin Shapiro, who suggested the test in 1964.
- **Ranging:** timing a signal to find a distance.

### B2. Formulas, shown from the start (the page's own numbers)
1. **Time = distance ÷ speed.** Light crosses 1 AU, 149,597,870,700 m, at 299,792,458 m a second: 149,597,870,700 ÷ 299,792,458 = **499 seconds** (8.3 minutes).
2. **Light's path in a microsecond.** 299,792,458 m a second × one millionth of a second = **about 300 metres**.
3. **Parts per million.** 1 part per million is 1 in 1,000,000, which is 0.0001 percent. 20 parts per million of a number is 20 ÷ 1,000,000 of it: of 1,000,000 µs, 20 µs.

### B3. Formulas, **shown only after the run** (they would give the answer or the mechanism, §12)
A line before the run: "More formulas appear here after you run the experiment, because they would give away what you are asked to guess."
4. **The extra time in a round trip, to leading order** (Will's review, Eq. 62, the round-trip form): extra time = 2 × (1 + γ) × (GM ÷ c³) × ln[ (r_Earth + x_Earth) × (r_target + x_target) ÷ closest² ]. In words: γ is 1 in general relativity and 0 in the ordinary picture; GM ÷ c³ for the Sun is **4.9255 µs**; r is each end's distance from the Sun's centre, x is how far it is along the path from the closest point, and ln is the natural logarithm (explained in a line: a way of counting how many times a number has been multiplied by about 2.72).
5. **Worked example, Venus, path touching the Sun's surface (the page's own figures):** each end's distance and path length are about the same, so the bracket is about (2 × 215.0) × (2 × 154.8) ÷ 1² = 133,000 (distances in solar radii: Earth 215.0, Venus 154.8); ln 133,000 = 11.80; extra time = 2 × 2 × 4.9255 × 11.80 = **232.5 µs**. *(All figures come from the module at build.)*
6. **Will's rounded form for a signal passing close to the Sun** (Eq. 63): extra time ≈ ½(1 + γ) × [240 − 20 × ln(d² ÷ r)] µs, with d in solar radii and r the target's distance from the Sun in AU. Worked for Venus, d = 1, r = 0.72, γ = 1: ln(1 ÷ 0.72) = 0.329; 240 − 20 × 0.329 = 240 − 6.6 = **233.4 µs**. This is 0.9 µs from 232.5 µs because Will rounds his two numbers; the page's exact figures are 238.9 and 19.70, and 238.9 − 19.70 × 0.329 = 232.4. *(Rechecked by hand; the module gives the figure at build.)*
7. **Why the delay is not in proportion to the closeness:** the ln. *(Shown only after the run; the tutor explains it.)*
8. **The test's size in time and length** (extends the "for scale" row): a test good to P parts per million of a delay D gives D × P ÷ 1,000,000. For 20 ppm of 232.5 µs this is 0.00465 µs, which is 4.65 billionths of a second, or about 1.4 metres of light path. *(The row already exists in Table 1; the box repeats it with the worked arithmetic.)*

## C. Links (research read 2026-12-05; what I read myself is marked **read**, what only a helper read is marked **helper**)

### C0. Status of what was built so far (this session, after "all defaults")
Built and tested, **not committed**: A1 and A2 (with the river comparison, my own and unsourced), the Words and formulas box (B1 to B3 as drafted, plus Will's equation numbers 62/63 in the arXiv version and 64/65 in the journal, **checked by me on the Springer page**), 12 new tests (module 5, render 7), all passing (5,490 in the project); checked in Chrome. Links (C1 to C3) and G8 (D) are **not built**; they need your approval.

### C1. Before the run (plain, no test outcome). The five existing links stay.
Add:
1. **NRAO, "Astronomical Radar: Illuminating our Understanding of the Solar System"** (`public.nrao.edu/news/astronomical-radar-illuminating-our-understanding-of-the-solar-system/`, NSF-funded observatory, 15 Dec 2021; **read**): "how astronomers send radio signals to the Moon, asteroids and planets and time the echo to find distances." *(It does not cover Venus or Mercury ranging or relativity.)*
2. **JPL, "What's Mars Solar Conjunction, and Why Does It Matter?"** (`jpl.nasa.gov/news/whats-mars-solar-conjunction-and-why-does-it-matter/`, 23 Aug 2019; **read in Chrome**): "what happens when the Sun is between the Earth and a spacecraft, and how the Sun's hot gas can interfere with radio signals." *(No relativity.)*
3. **Caltech's SXS project, "The Warped Point of View"** (`black-holes.org/the-science/relativity/warped-point-of-view`; **read**, first lines): "gravity described as the curvature of space and time." *Labelled as from a Caltech-affiliated research project, not an agency.*
4. **NOAA, "Measuring & Analyzing Greenhouse Gases: Behind the Scenes"** (`gml.noaa.gov/ccgg/behind_the_scenes/meas_stds.html`; **helper**): "its opening explains what 'parts per million' means." *Marginal, about carbon dioxide; I would strike it unless you want it. Default: strike.*
*(Not added: the NASA 1961 Goldstone radar page, which is thin; the Stanford Gravity Probe B page, which mentions Cassini's result.)*

### C2. After the run (these state, or point to, the outcome)
1. **Einstein-Online, "Shapiro delay"** (Max Planck Institute for Gravitational Physics, `einstein-online.info/en/explandict/shapiro-delay/`; **read**): "a short dictionary entry: the delay has been measured many times, for example with radar to Venus, and is called the fourth test of general relativity." *This is the plain official page the 1 Nov 2026 search missed; it says the delay exists and was measured, so it goes after the run. §29 rule 3(c)'s sentence about "no plain official page found" is replaced.*
2. **NASA/JPL, "Saturn-Bound Spacecraft Tests Einstein's Theory"** (existing; **opened in Chrome 2026-11-01**; 403 to a command-line fetch today, a bot block).
3. **NASA, "Insider's Cassini: Radio Science at Solar Conjunction"** (`science.nasa.gov/missions/cassini/insiders-cassini-radio-science-at-solar-conjunction`; **read**, opens): "how Cassini's two-band radio link was used near the Sun, with comparisons to snails and sprinters; says the test was about 50 times more accurate than before." *Plain.*
4. **Bertotti, Iess and Tortora**, Nature 425, 374 (25 Sep 2003) (existing; abstract **read** today: "γ = 1 + (2.1 ± 2.3) × 10⁻⁵ ... approaches the level at which, theoretically, deviations are expected in some cosmological models"). No free copy found.
5. **Clifford Will, "The Confrontation between General Relativity and Experiment"**, *Living Reviews in Relativity* 17 (2014) 4 (`link.springer.com/article/10.12942/lrr-2014-4`; **read** in Chrome today, section 4.1.2; Creative Commons Attribution 4.0 licence line **read on the page**): "the formula this page uses, the 240 µs scale, and the Viking and Cassini results as a physicist summarises them. Technical; section 4.1.2 is the part to read." *Equation numbers 64 and 65 in the journal, 62 and 63 in the arXiv version.* The arXiv version (`arxiv.org/abs/1403.7377`) is the one I read in full, and the page says so.
6. **NASA, "The Viking Relativity Experiment"** (NASA Technical Reports Server abstract, `ntrs.nasa.gov/citations/19780027515`, 30 Sep 1977; **opened by me, first lines read; the rest helper**): "a scholarly abstract of the first Viking report, from before the final analysis." *States a preliminary agreement of about 0.5 percent and expects a delay of about 250 µs (helper reading; I will open it in Chrome before the wording is final).* Labelled scholarly, not plain.
7. **JPL, "Einstein's General Relativity Theory Upheld"** (13 Nov 1970; **read in Chrome**): "a 1970 news release on radio tests with two Mariner spacecraft, which found the delay in the signals that Einstein's theory predicts." *It states a result, so after the run. I read its opening only; its percentages were not read here (helper says 2 to 4 percent) and are **not printed**.*
8. **Wikipedia, "Shapiro time delay"** (existing, labelled not official).

### C3. "Not linked" and rule 3(c) (the page says so, never suggests a source it does not have)
- **Shapiro 1964**, *Phys. Rev. Lett.* 13, 789: the APS page is blocked (403); OpenAlex has only the title and pages (closed access, no abstract). Also **Shapiro and others 1968** (PRL 20, 1265) and **1971** (PRL 26, 1132): metadata only. **Reasenberg and others 1979** (*ApJ* 234, L219): the IOP page returned 404 and ADS returned a blank page. **Anderson and others 1975** (Mariner 6 and 7): ADS blank. None opened.
- **Rule 3(c) gaps:** no plain official page found for the Viking radio test (only the NTRS abstracts); none for a planned new conjunction test (BepiColombo's MORE experiment appears in papers, which were not read, and in an ESA factsheet that says nothing about relativity); no plain official page for parts per million apart from the NOAA page, which is about gases.

## D. G8: source statements to update (wording)
- `SunDelayResults.tsx` "What was read": **now** "NASA's release about the Cassini test, Wikipedia's account of the delay and its history, and the abstract of the Cassini paper." **Draft:** "NASA's release about the Cassini test, Einstein-Online's dictionary page, Clifford Will's review (section 4.1.2, the formula and the Viking and Cassini figures), and the abstract of the Cassini paper. Shapiro's own papers were not read."
- Picture 2 caption's "Estimated by someone else": Shapiro's figure stays "as quoted by Wikipedia"; the formula's source line says "the leading term of Will's formula; Will's own form for a path close to the Sun gives 233.4 µs".
- Open list (`Where this stands`): add "the 20 µs fuller term, 'remembered, not read', is not in Will's formula".

## Findings to carry to the next stage (not Stage 2 wording)
- The NTRS 1977 abstract (helper) says the Viking team **expected a delay of about 250 µs** for its geometry, which is Mars, not this page's Venus case. I will not use it until it is read in Chrome and its geometry is clear.
- Will's journal and arXiv texts agree on the formulas and the 240 and 20 coefficients (journal equation numbers 64 and 65).

## Questions for the owner
1. Approve A1 and A2 as drafted, with or without the river comparison?
2. Approve the list in B1 to B3, and the hold-back of items 4 to 8 until after the run?
3. Approve C1 (without NOAA by default), C2 (eight links, with Einstein-Online after the run), C3 and D as drafted?
