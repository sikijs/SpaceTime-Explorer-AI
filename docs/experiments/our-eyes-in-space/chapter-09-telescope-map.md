# Our Eyes in Space, Closing Recap (Chapter 9): "The Telescope Map: Eight Eyes, One Sky"

**Status: PROPOSED by Claude on 2026-12-23 per `CLAUDE.md` §23 Stages 1 to 3, at the owner's request ("start the closing recap proposal and source check"). APPROVED by the owner on 2026-12-23 ("approved with defaults": all ten decisions on their defaults, including the two edits to Chapter 8's introduction and chapter summary, which are still to be made at the build step that touches Roman's page; Claude should say so when it makes them). Build step 1 (the data module and its tests) is BUILT; see Implementation Notes. Every wording line below is still draft for the owner's line-by-line approval (§28.1).** Every wording line is draft for the owner's line-by-line approval (§28.1). The source check is `chapter-09-source-check.md`, with `chapter-09-compiled-from-earlier-checks.md` and `chapter-09-fresh-status-check.md`.

This is the closing piece of the group "Our Eyes in Space", numbered 9 in the group proposal. It follows the precedent of the closing recaps of Spacetime Geometry, Cosmology and Cosmic Horizons (a section at the bottom of the last chapter's page, with no prediction). Whether it is a section or its own sidebar chapter is decision 1.

---

## Overview

Chapters 1 to 8 each took one telescope apart. This closing piece puts all eight on one map and asks the learner to look across them. It does four things:

1. **Which light each telescope sees.** A map of the electromagnetic spectrum, from radio to gamma rays, with Chapter 0's traced curve of how much the air blocks, and a bar for each telescope's range, so the learner can see that no telescope covers everything and that the ones that see the blocked kinds of light had to leave the ground.
2. **Where each telescope flies.** A map of distance from Earth on a log scale, with the Moon (about 385,000 km, NASA) as a yardstick: Hubble about 483 km up, Chandra's long ellipse out to about 140,000 km, TESS's high loop of 17 to 59 Earth radii (the far end is about the Moon's distance, this page's own sum, to be checked with a sourced Earth radius), and the five that sit about 1.5 million km away at L2 (Planck, Gaia, Webb, Euclid, Roman), which ESA says is about four times the Moon's distance.
3. **One table of the eight**, with the same columns for each: launched, kind of light, mirror, orbit, status in December 2026 and one headline finding, each with its chapter.
4. **What the telescopes are for, together.** A short reading: wide against sharp, near against far, and which questions need which kind of light, using only numbers that the eight chapters already showed.

It carries **no prediction, no controls, no new physics and no new term** beyond words the eight chapters already defined (decision 3). It is a statement to read, with two drawings and a table, not another round of predict, experiment, observe, explain.

---

## Learning Objective

After this closing piece, the learner should be able to:

1. Say that no one telescope sees every kind of light, and give two examples of a kind of light that must be seen from space (for example X-rays and most infrared) and why (the air blocks it).
2. Say where the eight telescopes are, in words and in rough distances (a few hundred kilometres up; a long ellipse; about 1.5 million km away at L2), and name one reason, from the chapters, why a telescope might go to L2.
3. Say which of the eight are still working in December 2026 and which have finished, and that "finished" does not mean that their data are no longer used.
4. Say that the telescopes complement each other: one is wide and one is sharp, one sees X-rays and one sees the microwave sky, and give one pair from the chapters (Roman and Hubble; Webb and Euclid).
5. Say that the page is a snapshot of December 2026.

---

## Placement and Display

- **Where (decision 1, default):** at the bottom of Chapter 8's page (`RomanChapterExperiment`), below the tutor and its field guide, shown only once the tutor's explanation step is reached (the same `onTutorComplete` marker), as in the earlier recaps. It is not a separate sidebar page, so a learner cannot read it before running anything.
- **A pointer in Chapter 8's introduction and chapter summary:** one sentence at the end of Roman's introduction, and a changed "What's next" (now: "The closing chapter of this group will bring the telescopes together on one map."), so the learner knows the map is there. Both are edits to wording the owner has already approved, so they need the owner's approval before they are made; proposed sentences are below.
- **Style:** a heading, short sub-headings, one table and two drawings (each with a "How to read this diagram" caption to the §14 standard, in three-part "Look at / What it means / Why it matters" items), styled distinctly from the tutor's panel (no text box, no "Continue" button). No completion callback. Because it has no prediction, the "Four Parts" layout and "Start over" do not apply, and the specification says so (as in the earlier recaps).
- **Where the code lives:** a small component of its own (proposed `TelescopeMap.tsx`, with `TelescopeMapPictures.tsx`) rendered by Roman's page, so Roman's component stays as it is. Its data come from a small pure module (proposed `src/physics/telescopeMap.ts`) that holds the eight telescopes' sourced values as data, each with its source and date, and imports Chapter 0's `groundOpacityAt` for the atmosphere curve and each chapter's module for any number that a module already computes (for example Roman's mirror and Webb's range), so the figures can be tested without the browser (§9).
- **Tests (§10):** every one of the eight appears once in each drawing and in the table; each range is ordered (short wavelength before long) and lies inside the chart's range; the conversions (a frequency in GHz or an energy in keV to a wavelength) are right; the distances are in the right order (Hubble's below TESS's far point, below the Moon's, below L2's) and the Moon's distance is NASA's 385,000 km; no telescope is shown as working that the status check marks ended (Planck, Gaia), and Gaia's DR4 is shown with both pages' wording; the table's chapter links match the group's chapter list; no wording contains "most capable", "best", "wide and deep" or any claim the source check marks as a gap.

---

## The table (the data the section would show)

Values are from `chapter-09-compiled-from-earlier-checks.md` and the fresh status check, marked R there. Where pages disagree, both values are shown. Wording of each cell is draft.

| | Hubble | Chandra | Planck | Gaia | TESS | Webb | Euclid | Roman |
|---|---|---|---|---|---|---|---|---|
| **Launched** | 24 Apr 1990 | 23 Jul 1999 | 14 May 2009 | 19 Dec 2013 | 18 Apr 2018 (MIT: 20 Apr) | 25 Dec 2021 | 1 Jul 2023 | 30 Aug 2026 |
| **Kind of light** | ultraviolet to near-infrared (0.1 to 2.5 µm; two other NASA pages differ) | X-rays (ACIS 0.2 to 10 keV) | microwaves (27 to 1,000 GHz) | visible to near-infrared (330 to 1,050 nm) | visible to near-infrared (600 to 1,000 nm) | infrared (0.6 to 28.5 µm; one page 28.8) | visible and near-infrared (550 to 2,000 nm) | near-infrared (0.48 to 2.3 µm) |
| **Mirror or opening** | 2.4 m | four nested pairs, 1.2 m outer | 1.9 × 1.5 m | two, each 1.45 × 0.5 m | four cameras, 10.5 cm each | 6.5 m (one page 6.6) | 1.2 m | 2.4 m |
| **Where** | about 483 km up (STScI: 480) | 10,000 × 140,161 km ellipse (one page: up to 139,000) | L2, about 1.5 million km | L2, about 1.5 million km (a Lissajous orbit) | high ellipse, 17 to 59 Earth radii, in step with the Moon | L2 | L2 | L2 |
| **Status, December 2026** | operating (NASA: "continue operating into the next decade") | "Active Mission" | ended 23 Oct 2013 | ended: observing to 15 Jan 2025; DR4 released 2 Dec 2026 | extended mission | "Active Mission" | surveying; first big release 12 Nov 2026 | at L2 since 8 Dec 2026; first images 7 Dec 2026 |
| **One headline finding** | to be chosen with the owner (decision 6) | hot gas of galaxy clusters, 30 to 100 million °C | the afterglow's map: age 13.82 billion years (2013), H0 67.4 ± 0.5 (2018) | 1.8 billion stars in DR3; 23 new dormant black holes in DR4 | 1,000 planets discovered with its data (8 Oct 2026) | MoM-z14, redshift 14.44 | over 900 million galaxies in the first big release | the first images; the coronagraph's 99.9999% block of Beta Carinae's light |
| **Chapter** | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |

(One headline per telescope. The Hubble cell is left open: the 1998 acceleration discovery was not read, and the deep fields and the H0 figure are both candidates. TESS's figure counts planets "discovered with data from" the mission, as NASA words it.)

---

## The two drawings

**Drawing 1, "Which light each telescope sees."** A log wavelength axis from 0.1 nm to 1 km (Chapter 0's chart range). Behind it, Chapter 0's traced "how much the air blocks" curve, drawn as a faint shaded band (from `groundOpacityAt`, labelled "the air's blocking at ground level, as traced from NASA's chart in Chapter 0"). One horizontal bar per telescope at its sourced range, coloured by the kind of light, labelled directly on the bar (name, range). Chandra's bar is converted from keV (E = hc/λ), Planck's from GHz (c = λν), both tested. A note names the three kinds of range (instrument, combined, band) so a bar is not read as more exact than it is. Marks: where the bars lie in the blocked part of the curve (Chandra, much of Hubble's ultraviolet, Webb's far infrared) are the ones that could not do their job from the ground; this is read from the curve and said in the caption in plain words, with no verdict beyond what Chapter 0 showed.

**Drawing 2, "Where each telescope flies."** A log axis of distance from Earth's centre or surface (decision 7), from 100 km to 2 million km, with the Moon marked at 385,000 km (NASA) and L2 at 1.5 million km (ESA, NASA). Each telescope is one labelled mark or one labelled stretch (Hubble about 483 km; Chandra 10,000 to 140,161 km; TESS 17 to 59 Earth radii, converted with a sourced Earth radius, which the build fetches; the five at L2). A note says that distance is not the whole orbit: L2 telescopes circle the point, and the picture shows distance only. The Moon's mark is a yardstick: L2 is "about four times further away from the Earth than the Moon ever gets" (ESA).

Both drawings are our own, because no agency drawing puts the eight together. Each caption names every drawn element, defines every unit (nanometre, micrometre, kilohertz and gigahertz, keV, kilometre, Earth radius), gives a worked moment (for example Chandra's 0.2 keV is 6.2 nm, from E = hc/λ with hc = 1.2398 keV·nm), "what to look for" items in three parts, and a "Where the real picture comes from" line separating what each page states, what is calculated here, what is traced from NASA's chart, what is drawn here and what is imagined (nothing).

---

## Wording (DRAFT, for the owner's line-by-line review, §28.1)

### The pointer sentence at the end of Chapter 8's introduction

> **One more thing.** Roman is the last of the eight telescopes in this group. Once you have run the experiment and talked to the tutor, scroll down to "The Telescope Map" below. It puts all eight on one page: which light each sees, where each flies and what each has found.

### Chapter 8's chapter summary, "What's next" (replacing "The closing chapter of this group will bring the telescopes together on one map.")

> "The Telescope Map", below on this page, puts all eight telescopes side by side.

### The section

> ## The Telescope Map: Eight Eyes, One Sky
>
> You have met eight telescopes. They are different sizes, they look at different kinds of light, and they fly in different places. This page puts them side by side. It adds no new experiment and no new idea: every number below is one you have already seen in a chapter, shown with the date it was checked (December 2026).
>
> ### 1. Which light each one sees
> *(Drawing 1 and its caption.)* No one telescope sees everything. The shaded band shows how much of each kind of light the air blocks before it reaches the ground, as you saw in Chapter 0. [A plain paragraph: Chandra sees X-rays, which the air blocks completely; Webb, Euclid and Roman look in the infrared, much of which the air blocks or drowns in its own glow; Planck sees microwaves, which the air lets some of through but whose faint signals are easier to measure from space; Hubble, Gaia and TESS see mostly visible light and near-infrared, where space gives a steady, sharp view. Each statement is limited to what Chapter 0 and the chapter for that telescope said.]
>
> ### 2. Where each one flies
> *(Drawing 2 and its caption.)* Hubble circles about 483 km above you, lower than the distance between London and Edinburgh is long... [daily-life comparison to be checked]. TESS swings far out on a long loop in step with the Moon. Five of the telescopes, Planck, Gaia, Webb, Euclid and Roman, sit near L2, about 1.5 million km away, four times as far as the Moon. NASA and ESA give the reasons: from L2 the Sun, Earth and Moon are all on the same side, so the telescope can stay cold and shaded.
>
> ### 3. The eight at a glance
> *(The table, with a swipe hint, and a note on where pages differ.)*
>
> ### 4. Looking across them
> Three short comparisons, each using only numbers from the chapters: **Wide and sharp.** Roman's picture holds about 218 of Hubble's infrared pictures (Chapter 8) and Euclid's is 0.5 square degrees (Chapter 7), while Hubble's and Webb's are small and sharp; NASA's words: "Roman will cast a wide net and see an enormous number of objects, and Webb will see fewer things in greater detail." **Near and far.** Gaia measured the distances of stars by their yearly shift (Chapter 4); Webb found a galaxy at redshift 14.44 (Chapter 6); the two answer different questions about distance. **Still working, and finished.** Planck and Gaia have finished observing; their maps are still being used (Gaia published its fourth data release on 2 December 2026). The other six are working or just starting.
>
> ### 5. What this page is
> A snapshot of December 2026. Missions end, are extended or are repaired; the "Want to know more?" links on each chapter, and NASA's and ESA's mission pages, are where to look for what is new. [A closing line, to be agreed with the owner, that points to the next group.]

(The prose above is a draft of the shape and the claims, not final wording. Each comparison's numbers are read from the earlier chapters' modules at build time.)

---

## Decisions for the owner (each with a default)

1. **Section or chapter.** *Default:* a section at the bottom of Roman's page, as the three earlier recaps are, with the pointer lines above. *Alternative:* its own sidebar chapter (the group proposal's "Chapter 9"), which would be reachable without finishing Roman.
2. **Two drawings or none.** *Default:* the two drawings above (the group is visual, and the map is the point). *Alternative:* the table only (the group proposal's "data table only"), as the earlier recaps were text.
3. **No prediction.** *Default:* none, no controls and no "Start over" (a recap, as before). *Alternative:* one try-it (for example "pick a question and find the telescope"); it would add claims and need its own sourcing.
4. **Which statuses to show.** *Default:* as in the table, each dated, with Gaia's DR4 shown with both pages' wording and Hubble's gyro status left out (no 2026 statement found).
5. **Cross-references to other experiments.** *Default:* link only to the group's eight chapters. A "where you will meet its results" column needs its own pass through each experiment's source table (the compiled file warns that a name search finds mentions, not data); the separate "Seen by" panel (group proposal, Phase D) is the right place for that, if the owner wants it.
6. **One headline finding for each telescope.** *Default:* as in the table, with Hubble's chosen with the owner (candidates: the deep fields, or the H0 figure of Chapter 1; the 1998 discovery is not used because it was not read).
7. **The distance axis.** *Default:* distance from Earth's surface in kilometres, log scale, with TESS converted from Earth radii using a sourced radius (the build fetches NASA's Earth page). *Alternative:* a second axis in Earth radii.
8. **The closing line.** *Default:* none beyond "a snapshot", because the next group is the owner's to decide. The owner may give a line.
9. **Wording of the two pointer edits** to approved text, as above.
10. **Daily-life comparisons** (for example Hubble's height) to be approved before use.

---

## Sources and checks

`chapter-09-source-check.md` (summary, claims allowed, gaps), `chapter-09-compiled-from-earlier-checks.md` (every value with its file, page and date) and `chapter-09-fresh-status-check.md` (December 2026 status, orbit and spectrum pages). Re-fetch before the wording is approved: the mission pages for status words, ESA's Gaia DR4 pages, NASA's Moon and Earth pages. The gaps are listed in the source check; the page says nothing about them.

## Build Order (one step at a time, §6)

1. The data module and its tests (`src/physics/telescopeMap.ts`). **Built.**
2. The component shell, the pointer edits to Roman's page, and the table with its note on where pages differ. **Built.**
3. Drawing 1 (which light each sees) with its caption. **Built.**
4. Drawing 2 (where each flies) with its caption. **Built.**
5. The "Looking across them" reading and the closing paragraph. **Built**, without the daily-life comparisons, which come to the owner for approval first (decision 10) and are then added.
6. The complete-flow check (it appears only after the tutor's explanation; every telescope in every part; no banned wording), then the specification and group proposal brought up to date. **Built.**

## Not built

Nothing: all six steps are built. No images were needed (both drawings are our own). 

## Implementation Notes: Build Step 1 (2026-12-23)

`src/physics/telescopeMap.ts` and `telescopeMap.test.ts` (14 tests). The module holds the eight telescopes' values (launch, mirror, status, one headline with its page, orbit distances with what each is measured from, the range of light), the Moon's distance (NASA: about 385,000 km), L2 (1.5 million km; 3.9 Moon distances, which agrees with ESA's "about four"), and Earth's radius (6,378 km, this page's own halving of NASA's 12,756 km equatorial diameter, fetched 2026-12-23) to turn TESS's 17 and 59 Earth radii into 108,426 and 376,302 km (the far end is 0.98 of the Moon's distance). The wavelength ranges are Chapter 0's (`TELESCOPE_BANDS`, with Chandra's keV and Planck's GHz converted), so that Chapter 0 and the map agree; Chapter 0 uses 28 micrometres for Webb's upper end where two other NASA pages say 28.5 and 28.8, and the table's words show all three. The air's blocking is Chapter 0's traced curve (`groundOpacityAt`). Findings for the later steps: (a) Chandra's two pages do not say whether 10,000 and 140,161 km are altitudes or distances from the centre, so its basis is "not stated" and the map will say so; Hubble's 483 km is an altitude; (b) Hubble's headline is left empty for the owner (decision 6); (c) the tests also check that Planck and Gaia are shown as finished, Gaia's status keeps both pages' wording on DR4, and no banned wording (such as "most capable") appears.

## Implementation Notes: Build Step 2 (2026-12-23, awaiting the owner's review of the wording)

Built: `TelescopeMap.tsx` (heading, opening, "The eight at a glance" table with a swipe hint, and the "Where pages differ" note, with a temporary build note), rendered by `RomanChapterExperiment` only after the tutor's explanation (`explained` state, cleared by Start over). **The two edits to Chapter 8's approved wording (decision 9, approved with defaults) are now made:** the pointer paragraph "One more thing. Roman is the last of the eight telescopes in this group..." at the end of the introduction, and the chapter summary's "What's next" in `src/App.tsx` ("“The Telescope Map”, below on this page, puts all eight telescopes side by side."). **Hubble's headline (decision 6) was not chosen by the owner, so Claude drafted one for confirmation: the Deep Fields (about 3,000 galaxies in 1995 and 10,000 in the Ultra Deep Field of 2004; NASA, "Hubble Deep Fields", 15 June 2026); the table's source cell says it is a draft choice.** The alternative is the Chapter 1 Hubble-constant figure. Tests: `TelescopeMap.test.tsx` (7). Viewed in Chrome: the map is absent before Run and during the tutor's questions, and appears after the third answer; the table has eight rows and scrolls sideways. Not built: Drawings 1 and 2, "Looking across them", the closing paragraph; the temporary build note remains.
Not checked: the wording; a phone-width window; dark mode.

## Implementation Notes: Build Step 3 (2026-12-23, awaiting the owner's review of the wording)

Built: **Drawing 1** ("Which light each telescope sees, and what the air lets through") and its full caption (`TelescopeMapPictures.tsx`, shown in section "1. Which light each one sees", above the table). A log wavelength axis from 0.1 nm to 1 km; a strip of Chapter 0's kinds of light (gamma rays are shorter than the chart goes, and the drawing says so); Chapter 0's traced air-blocking curve as a grey area; one bar for each telescope cut at the edges of the kinds of light and coloured by them (Chandra's and Planck's bars take one colour each, because their pages name one kind); each bar's label gives its range and the share of the range that gets through the air on Chapter 0's curve (the same rule as Chapter 0): Hubble 49%, Chandra 0%, Planck 4%, Gaia 90%, TESS 100%, Webb 49%, Euclid 87%, Roman 80%. The caption says plainly that Gaia, TESS, Euclid and Roman could look through the air by this curve alone and that the curve is only one reason (Chapter 0 named blur and the sky's glow, and the chapters gave their own); it says that the three kinds of range are not exact in the same way; it works out Chandra's 0.2 keV as 6.2 nm and Planck's 27 GHz as 11.1 mm. Physics added with tests: `shareThroughGround`, `barSegments`, `bandStrip`, and a short label for each range. Viewed in Chrome (two label overlaps found and fixed). Tests: the module's 17 and the map's 11 pass; the type check is clean. Hubble's headline remains Claude's draft choice for the owner to confirm. Not built: Drawing 2, "Looking across them", the closing paragraph; the temporary build note remains.
Not checked: the wording; a phone-width window; dark mode.

## Implementation Notes: Build Step 4 (2026-12-23, awaiting the owner's review of the wording)

Built: **Drawing 2** ("Where each telescope flies") and its full caption (`DrawingOrbits`, `drawingOrbitsCaption`; section "2. Where each one flies", between Drawing 1 and the table). A log distance axis from 100 km to 2 million km; three dashed yardsticks (Earth's width 12,756 km, the Moon about 385,000 km, L2 1.5 million km); a diamond for each telescope at one distance (Hubble 483 km up; Planck, Gaia, Webb, Euclid and Roman at L2) and a stretch for Chandra (10,000 to 140,161 km) and TESS (108,426 to 376,302 km, converted from 17 and 59 Earth radii with 6,378 km). The caption says that the drawing shows distance only; what each distance is measured from (Hubble: height above the surface; L2: from Earth; Chandra: not stated; TESS: converted here); works TESS's sums and L2's 3.9 Moon distances (ESA: "about four times further away from the Earth than the Moon ever gets"); and its look-for items are limited to what the chapters' pages say: Hubble is 3.8 percent of Earth's width up and circles in about 95 minutes; Chandra's far end is 0.36 of the Moon's distance and a quarter of each orbit is unusable for science near the closest point (the observers' guide); TESS's far end is 0.98 of the Moon's distance and its orbit is "stable for several decades" (HEASARC); five telescopes at L2. It says that why Chandra's orbit was made oval is not on any page read. Physics added with tests: a short label for each distance and `timesEarthWidth`. Viewed in Chrome. Tests: the map's 23 and the module's 19 pass; the type check is clean. Not built: "Looking across them", the closing paragraph, the daily-life comparisons; the temporary build note remains.
Not checked: the wording; a phone-width window; dark mode.

## Implementation Notes: Build Step 5 (2026-12-23, awaiting the owner's review of the wording)

Built (in `TelescopeMap.tsx`): section "3. The eight at a glance" (now numbered), **"4. Looking across them"** (four comparisons: wide and sharp, near and far, light the air allows and does not, still working and finished) and **"5. What this page is"** (a snapshot of December 2026, with where to look for what is new). Every number is read from the module (`acrossNumbers`, `GAIA_DR3_SOURCES`, `WEBB_FARTHEST`): Roman's picture is 218 times Hubble's infrared picture in area (Chapter 8), Euclid's 0.5 and one Webb NIRCam module's 0.0013 square degrees, Gaia's third release 1,811,709,771 sources, MoM-z14 at redshift 14.44 and 280 million years after the Big Bang, the shares from Drawing 1 (0%, 4%, 49%, 49%). The two quotations are NASA's about Roman and Webb ("Roman will cast a wide net and see an enormous number of objects, and Webb will see fewer things in greater detail") and ESA's about Euclid ("will resolve fewer fine details, but the image quality will be outstanding"). The status line keeps the pages' difference over DR4's completeness. **No daily-life comparison is in yet** (decision 10); proposed ones are in the build report, for the owner's approval. Tests: the map's 18 and the module's 20 pass; the type check is clean. Not built: the closing complete-flow check, the removal of the temporary build note, and the daily-life comparisons.
Not checked: the wording; a phone-width window; dark mode; this step's text was not viewed in Chrome after the last edit (the drawings above it were).

## Implementation Notes: Build Step 6 and the daily-life comparisons (2026-12-23)

**The three daily-life comparisons (decision 10), approved by the owner ("add all three") and added, each marked on the page as this page's own:** (1) a model Earth: shrink Earth to a 25 cm ball, and Hubble hovers about 1 cm above it, the Moon is about 7.5 m away and L2 about 29 m away (a little longer than a 25-metre swimming pool); each distance is its share of Earth's 12,756 km width times 25 cm (`modelEarth`, tested); in section 2; (2) a wide-angle lens takes in a whole room and a zoom lens shows one face in detail: Roman and Euclid are the wide lens, Hubble and Webb the zoom; in "Looking across them"; (3) the air is like a window that is clear for some colours and painted over for others; in section 1.
**Step 6:** `TelescopeMapCompleteFlow.test.tsx` (9 tests): all eight in the same launch order in the module, Drawing 1, Drawing 2 and the table; the table's chapters match the group's chapter list in `src/App.tsx`; every number on the page equals the module's (the shares, the distances, the counts, the model Earth); both captions have every part; the section has no prediction, guess mark, control or ranking and nothing the source check marks as a gap; no temporary note anywhere; it appears only after the tutor's explanation (not at rest, not in any of the three question steps) and Start over hides it; the pointer in Roman's introduction and the changed "What's next" are in place. The temporary build note was removed.
**Verification (2026-12-23):** the full suite passes (298 files, 8,496 tests), `tsc --noEmit -p tsconfig.app.json` is clean, `npm run build` succeeds, and the section was viewed in Chrome after the tutor's third answer (the model-Earth paragraph, both drawings and the table).
**Owner's approval:** the owner replied "approved" on 2026-12-23 after step 5 and the three comparisons were built; Claude has taken it as approval of the wording built so far (the opening, both captions, the table and its note, "Looking across them", "What this page is" and the three comparisons). Hubble's headline (the Deep Fields) was drafted by Claude and the owner did not name a different one, so it stands as approved unless the owner says otherwise.
**Still open (from the source check):** Hubble's gyroscope status and Chandra's and Webb's funding are not stated (no dated page read); Gaia's DR4 is shown with both pages' wording; the December survey progress of Euclid is not on any page read; Chandra's orbit basis (altitude or from the centre) is not stated by its pages, and why it is oval is not on any page read; the cross-reference to other experiments' telescopes is not done (decision 5: link only to the eight chapters).
**Not checked:** a phone-width window; dark mode; a real learner.
**Status: built, wording approved; not committed.**
