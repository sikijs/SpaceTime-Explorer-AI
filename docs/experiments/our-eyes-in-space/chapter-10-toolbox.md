# Our Eyes in Space, Chapter 10: "The Toolbox: How the Eight Telescopes Look"

**Status: PROPOSED by Claude on 2026-12-24 per `CLAUDE.md` §23 Stages 1 to 3, at the owner's request ("add content explaining each technique ... telling the user which telescopes use each technique"; placement chosen by the owner: option 1, a new chapter after the closing map; "research and add all techniques including the latest"). APPROVED by the owner on 2026-12-24 ("approved with defaults": all eight decisions on their defaults). Build steps 1 and 2 are done; step 3 (introduction, grid, lensing family) was approved by the owner on 2026-12-24 ("approved"); step 4 (families 2 to 4) was approved by the owner on 2026-12-24 ("approved, start step 5"); step 5 (families 5 to 8) was approved by the owner on 2026-12-24 ("approved, start step 6"); step 6 (families 9 to 12, the Words box, the links list and the closing note) was approved by the owner on 2026-12-24 ("approved, start step 7, 8"); steps 7 and 8 are built. The six daily-life pictures added afterwards (direct imaging, astrometric wobble, ultraviolet spectroscopy, X-ray imaging spectroscopy, prism spectroscopy, scanning law) were approved by the owner on 2026-12-24 ("approved"). The chapter is complete; the owner approved the wording of all three pointers on 2026-12-24 (Chapter 0's introduction, the end of Chapter 9's map and Roman's "What's next"), and decided on 2026-12-24 to keep "Used by" as plain text (option A; no clickable links, no change to `App.tsx`'s chapter props). Committed on 2026-12-24 in four commits at the owner's request.**

An earlier idea, a "Seen by" panel on other chapters, was dropped by the owner on 2026-12-24 and removed. It is not part of this chapter.

---

## Overview

Chapters 1 to 8 each took one telescope apart, and Chapter 9 put the eight on one map. Those chapters name many methods in passing (a transit, a coronagraph, microlensing, weak lensing, a grating). This chapter is the reference shelf for them. Each technique gets its own card that says, in simple terms:

1. **What the technique is**, with a daily-life comparison (§15).
2. **How it works, in simple technical detail**, with a drawing and a short worked calculation where a number makes it clearer.
3. **Which of the eight telescopes use it**, named plainly, with a link to the chapter where the learner met that telescope. The owner asked that the telescopes be "just mentioned", so this line carries no ranking and no comparison.
4. **What it has been used to find**, only where an official page says so.

It has no prediction and no tutor (it is a reference chapter, like the closing recap, see "Decisions", number 3).

## Learning objective

A learner who has met the eight telescopes should see that **a few ideas are shared across many telescopes** (a gravitational lens is used by Hubble, Webb, Euclid, Roman and Gaia; spectroscopy by nearly all), and that **each telescope is a particular combination of those ideas**, built to answer particular questions.

## Placement (owner's choice, option 1)

A new sidebar chapter, "The Toolbox", **after** the closing map, as Chapter 10 of "Our Eyes in Space". Reasons already given to the owner: by then the learner has met parallax (Chapter 4), the transit (Chapter 5), redshift (Chapter 6), survey fields (Chapter 7) and the coronagraph and microlensing (Chapter 8), so each card can point back to a chapter. A one-line pointer from Chapter 0's introduction ("the methods are collected in Chapter 10") is proposed as an optional decision (number 7), not assumed.

---

## The techniques, grouped into twelve families

**How this was researched.** On 2026-12-24 five research agents read official NASA and ESA pages (one pair of telescopes each, plus one master checklist of techniques across astronomy). A pairing is listed below as **verified** only where an agent fetched an official page that says the telescope does it. Pairings marked **to check** rest on a search snippet, a paper or a page that could not be opened, and are **not shown to learners** until an official page is read. Quotes were produced by a fetch tool that summarises pages, so every quote is re-read before it is printed.

### 1. Bending light with gravity (gravitational lensing)

Gravitational lensing gets one overview card ("Mass bends light: what a gravitational lens is") and then five variants, so the learner sees the idea once and its uses after.

| Variant | Plain idea | Verified: used by | To check (not shown) |
|---|---|---|---|
| **Strong lensing** | A massive galaxy or cluster makes arcs, rings or several images of a farther object, and magnifies it | Hubble (NASA lenses page), Webb (ESA first deep field), Euclid (about 15,000 candidates in its November 2026 release; AI, then volunteer "Space Warps" checks, then experts), Gaia (search of more than 3.7 million quasars for lensed copies) | Roman (listed as future use on one page only) |
| **Weak lensing** | Tiny, statistical stretching of the shapes of many galaxies maps mass, including dark matter | Euclid, Roman, Hubble (NASA's 3-D dark-matter map from COSMOS) | Webb (a 2026 paper only) |
| **Microlensing** | A passing star briefly brightens a background star; an extra bump can reveal a planet or a lone black hole | Roman (Galactic Bulge survey), Gaia (alerts for stars that brighten, 363 events in Data Release 3), TESS (one planetary system found when its dense coverage showed the extra bump), Hubble (the white dwarf Stein 2051 B, below) | Euclid, Webb |
| **Astrometric microlensing** | The lens does not just brighten the star but shifts its position by a tiny amount, which weighs the lens | Hubble (Wide Field Camera 3, a shift of about 2 milliarcseconds for Stein 2051 B) | Gaia (a paper only) |
| **CMB lensing** | Mass along the way slightly distorts the pattern of the oldest light | Planck (ESA's page; lensing maps in the 2018 release) | none |
| **Time delays and lensed supernovae** | The images of one lensed explosion arrive at different times, and the delays give the Hubble constant | Webb (the triple-imaged supernova H0pe, NASA page) | Hubble (supernova Refsdal: the instrument and the delay measurement are not on a page read), Gaia (lensed quasar pairs) |

*Note:* Chandra is **not** listed under lensing. NASA's Bullet Cluster page shows Chandra mapping the cluster's hot gas, which is then compared with lensing maps made by other telescopes. That comparison is its own card (family 11).

### 2. Blocking a star's glare

| Technique | Plain idea | Verified: used by |
|---|---|---|
| **Coronagraph** | A mask inside the camera blocks the star so a faint planet or dust disc beside it shows | Webb (NIRCam and MIRI), Hubble (STIS, Beta Pictoris disc), Roman (Coronagraph Instrument, a technology demonstration) |
| **Aperture-masking interferometry** (new mode, NASA, 4 August 2026) | A mask with seven hexagonal holes makes light-wave fringes that give finer detail | Webb (NIRISS) |

*Not on these eight:* a **starshade** (a separate petal-shaped spacecraft flown in front of a telescope) is still technology development per NASA, and no telescope in this chapter uses one. A short "not used by these eight" note says so, so the learner is not left wondering.

### 3. Finding and studying planets

| Technique | Plain idea | Verified: used by |
|---|---|---|
| **Transit photometry** | A planet crossing its star dims it (taught in Chapter 5) | TESS, Roman (Bulge survey, expected transiting planets) |
| **Transmission spectroscopy** | Starlight passing through a planet's air carries the fingerprints of its gases | Webb (NIRISS, WASP-96 b), Hubble (STIS, the first detection of an atmosphere) |
| **Emission spectroscopy and phase curves** | The planet's own heat is tracked around its orbit | Webb (MIRI, WASP-43 b) |
| **Direct imaging** | A picture of the planet itself | Webb, Hubble, Roman (coronagraph) |
| **Astrometric wobble** | A hidden companion tugs a star's position | Gaia (tens of thousands of planets expected within 500 parsecs, ESA) |
| **Eclipse timing** | Tiny shifts in the eclipses of a double star reveal an unseen planet | TESS (27 systems with candidate planets) |
| *(microlensing planets are in family 1)* | | |

Radial velocity (a star's wobble in speed) is **not** named by any official page read as a planet method for these eight. Gaia's Radial Velocity Spectrometer measures star speeds for the Milky Way map (family 4).

### 4. Splitting light into colours (spectroscopy)

| Technique | Plain idea | Verified: used by |
|---|---|---|
| **Slit spectroscopy** | One object's light through a narrow slit | Webb (NIRSpec fixed slit, MIRI), Hubble (STIS) |
| **Multi-object spectroscopy** | Many tiny doors open on chosen objects, many spectra in one exposure | Webb (NIRSpec microshutters; NASA says 100 targets, ESA says up to 200, so the page quotes neither without a note) |
| **Integral-field spectroscopy** | A spectrum for every pixel of a small patch | Webb (NIRSpec, MIRI) |
| **Slitless (grism) spectroscopy** | A prism-and-grating splits every object in the field with no slit | Euclid (NISP), Roman (grism, 1.0 to 1.93 micrometres), Webb (NIRCam, NIRISS) |
| **Ultraviolet spectroscopy** | Spectra in light the air blocks | Hubble (COS, STIS) |
| **Radial-velocity spectroscopy** | The Doppler shift gives speed toward or away from us | Gaia (RVS) |
| **Low-resolution colour spectra** | Two coarse spectra per star give colour and temperature | Gaia (BP and RP) |
| **X-ray gratings** | A grating spreads X-rays by energy, showing individual lines | Chandra (HETG, LETG) |
| **X-ray CCD imaging spectroscopy** | A picture and each photon's energy at once | Chandra (ACIS) |
| **Prism spectroscopy** | A low-resolution spectrum to type a supernova | Roman (prism) |

### 5. Measuring distance

| Technique | Plain idea | Verified: used by |
|---|---|---|
| **Parallax** (Chapter 4) | A star's apparent shift as we move gives its distance | Gaia, Hubble |
| **Standard candles: Cepheids and supernovae** (the distance ladder) | Known true brightness plus measured dimness gives distance | Hubble, Webb (NASA's distance-ladder page names both), Roman (Type Ia supernova survey) |
| **Redshift** (Chapter 6) | Stretched light shows how far and how long ago | Webb, Hubble, Euclid (the spectra give redshift), Roman |
| **Baryon acoustic oscillations** | A preferred spacing between galaxies, left by sound waves in the early universe, is a ruler | Roman (NASA dark-energy page) |

To check: Euclid's use of baryon acoustic oscillations, redshift-space distortions and photometric redshifts rests on pages not opened (Euclid's own site refused connections).

### 6. Position and motion

| Technique | Plain idea | Verified: used by |
|---|---|---|
| **Astrometry and proper motion** | Where stars are, and how they drift | Gaia, Roman (Galactic Plane survey), Hubble (Fine Guidance Sensors) |
| **Scanning law** | A spinning, slowly wobbling spacecraft sweeps the whole sky many times | Gaia (6-hour spin, about 63-day precession) |

### 7. Watching things change (time-domain)

| Technique | Plain idea | Verified: used by |
|---|---|---|
| **Light curves and sector monitoring** | Brightness over time, patch by patch | TESS (27-day sectors; 200-second full-frame images in the current cycles) |
| **Alerts for sudden brightening** | A pipeline flags a star that suddenly changes | Gaia (Science Alerts, as of the mission; whether alerts continue after observing ended is **to check**) |
| **Supernova and transient surveys** | Repeated looks at one patch | Roman (High Latitude Time Domain Survey), TESS (hundreds of supernovae in its fifth-year page) |
| **Asteroseismology** | A star's brightness flickers from "starquakes" and reveal its inside | TESS, Roman (Bulge survey: masses of over 10,000 evolved stars) |
| **Difference imaging** | Subtract an old picture from a new one to see only what changed | Roman (planned; named only in a search snippet, so **to check**) |

### 8. Big surveys and deep looks

| Technique | Plain idea | Verified: used by |
|---|---|---|
| **Wide surveys** | Cover a large share of the sky evenly | Euclid (at least 14,000 square degrees), Roman, Gaia, TESS |
| **Galaxy clustering** | How galaxies are spread in 3-D | Euclid, Roman |
| **Deep fields** | Stare a long time at one patch | Hubble (400 orbits, Ultra Deep Field), Webb (12.5 hours, first deep field), Chandra (7 million seconds) |
| **Stacking** | Add the counts at many faint known positions | Chandra |
| **Machine-learning and volunteer classification** | AI narrows millions of candidates; people check | Euclid (72 million galaxies narrowed to about 300,000 with Space Warps) |

### 9. The oldest light

| Technique | Plain idea | Verified: used by |
|---|---|---|
| **Microwave mapping with coherent radiometers and bolometers** | Two kinds of detector for different frequencies | Planck (LFI, HFI) |
| **Polarisation mapping** | Which way the light's waves vibrate | Planck (LFI all channels, four HFI channels) |
| **Component separation** | Subtract dust, gas and radio glow to leave the oldest light | Planck |
| **Sunyaev-Zeldovich cluster detection** | Hot gas in a cluster slightly changes the oldest light passing through | Planck (more than 1,600 detections, per the survey agent; **to re-read**) |
| **Dipole calibration** | A signal of known size from our own motion sets the scale | Planck |

### 10. X-ray tricks

| Technique | Plain idea | Verified: used by |
|---|---|---|
| **Grazing-incidence mirrors** | X-rays skip off nested mirrors like a stone on water | Chandra (four nested pairs) |
| **Continuous-clocking mode** | For very bright sources, read the detector continuously so photons are not counted as one | Chandra (**to check**: one calibration document, not fetched in full) |

### 11. Putting two kinds of evidence together

| Technique | Plain idea | Verified: used by |
|---|---|---|
| **Hot gas against lensing mass** (Bullet Cluster) | X-ray gas map beside a lensing mass map shows normal matter and dark matter in different places | Chandra (gas) with Hubble and Webb (mass); NASA's 2025 Bullet Cluster release |
| **Multi-messenger follow-up** | Light from the source of a gravitational wave | Hubble (the 2017 kilonova; NASA's Hubble gravitational-wave page) |

### 12. The craft inside the telescope

| Technique | Plain idea | Verified: used by |
|---|---|---|
| **Wavefront sensing and mirror phasing** | Eighteen segments are aligned to a fraction of a wavelength | Webb (NASA's alignment page) |
| **Deformable mirrors** | Small mirrors reshape the light to cancel errors | Roman (Coronagraph Instrument) |
| **Cooling detectors** | Detectors held a tenth of a degree above absolute zero | Planck (HFI) |

**Count:** about 60 techniques in twelve families, of which roughly 45 are verified as above. Some (Chandra timing, Chandra variability, the Chandra Sunyaev-Zeldovich cross-check, Gaia's oscillation modes, drizzling, polarimetry on Hubble and Chandra, Hubble emission spectroscopy) are **to check** and shown to nobody until read on an official page. Candidates not yet researched: transit timing, phase curves for TESS, Hubble's ultraviolet absorption-line quasar sightlines, Hubble galaxy motions.

**Not used by these eight (a short note, so the learner is not misled):** starshades; multi-spacecraft space interferometry; X-ray polarimetry (done by the separate IXPE mission, not Chandra).

---

## How a card would look (the pattern)

Every card has the same five parts, in this order, so the learner learns to scan them:

1. **One-line name and plain meaning.**
2. **A daily-life comparison** (for example, microlensing: a car's headlights sweeping past a distant lamp post make the lamp seem to flare as the car goes by; weak lensing: looking through a rippled window and measuring how the pattern in the far wall is stretched, over many tiles).
3. **How it works in simple technical detail,** with a labelled drawing and its "How to read this diagram" caption (§14), plus a worked example from numbers already on the site (for example, Chapter 5's dip depth of 1.056 percent for a Jupiter-size planet, Chapter 4's parallax, Chapter 6's redshift stretch).
4. **Used by:** the telescope names (as links to their chapters), nothing else.
5. **Want to know more:** one or two official links, opened in a new tab.

**Drawings.** Two sources, both stated on the page: (a) our own labelled SVG drawings for the ideas with a mechanism a picture shows well (lens geometry, a transit dip, a grating splitting light, parallax, a coronagraph mask, a grazing mirror, a light curve of a microlensing bump); (b) credited NASA or ESA pictures where an official picture is better than ours (the Hubble lens arcs, the Bullet Cluster, Webb's deep field), used unchanged with the credit as printed, as in earlier chapters. Drawings of our own are labelled "drawn for this page; not to scale". Roughly 20 own drawings are proposed (one per family at least; lensing four).

## Page structure

1. **Introduction** (owner's rule: exciting, up to date, simple): a hook, why every telescope needs more than a lens, the idea of a "technique", and a short "how to use this page".
2. **A big "who uses what" grid** at the top: rows are the techniques, columns the eight telescopes, a mark where a telescope is verified to use it. The grid is the whole chapter at a glance. Clicking a row jumps to its card.
3. **The twelve families**, each with its cards.
4. **"Not used by these eight"** note.
5. **Words and formulas** box and **Want to know more?** list (the standing rule, §14), with a one-line note if short.
6. **"Where the facts come from and when"**: the date each status was read (a snapshot of December 2026).

No prediction, no Part 1 to 4 layout and no tutor: see decision 3.

## Decisions for the owner (each with a default)

1. **How many techniques.** Default: all the verified ones above (about 45), in twelve families. Option: only the most important 25 now, the rest later.
2. **The "who uses what" grid.** Default: include it, with only verified marks.
3. **A reference chapter, with no prediction or tutor.** Default: none, like the closing recap, because it adds no new physics to predict. Option: add three tutor questions and a field guide, as the telescope chapters have (the owner's rule of 2026-12-21).
4. **Own drawings versus credited pictures.** Default: both, as above.
5. **Unverified pairings.** Default: shown to nobody; kept in a "to check" list in this file until read.
6. **Wording of "used by".** Default: bare names plus the chapter link, as the owner asked ("just mention them"). No ranking, no "best at", no counts of discoveries as a comparison.
7. **A pointer from Chapter 0** and **from the end of Chapter 9**. Default: yes, one sentence each, at the build step that touches those pages, with the owner's approval of the exact wording.
8. **Status refreshes found in the research (not part of this chapter).** Gaia's Data Release 4 (2 December 2026), Euclid's first big release (12 November 2026) and Roman's launch (30 August 2026) came up in the research. **Checked on 2026-12-24 after the chapter was built: Chapters 4, 7, 8 and 9 already carry all three** (Chapter 4's source check and field guide, Chapter 7's `FIRST_RELEASE`, Chapter 8's mission dates and Chapter 9's table of statuses). The earlier wording that they were "newer than our chapters" was a mistake. Nothing needs to change.

## Physics and tests

There is no new physics and no new computed result, so no prediction tests. Proposed tests (§10) for the data module (`src/physics/techniqueToolbox.ts`, no React):

- every technique names only telescopes from the eight;
- every "used by" entry has an evidence row (the official page and the date read);
- no "to check" entry appears in the learner-facing data;
- every telescope link points at an existing chapter;
- no entry's text contains a ranking word ("best", "most capable", "unique") or a count used as a comparison;
- the grid is generated from the same data as the cards, so they cannot disagree;
- the worked examples reuse the numbers already tested in earlier chapters (dip depth, parallax, stretch factor) and add none that are not computed in a module.

## Build order (one step at a time, §6; nothing before approval)

1. Source check file for this chapter (`chapter-10-source-check.md`): every page re-fetched and read, quotes re-read, each to-check item resolved or left out.
2. Data module and tests.
3. Introduction, the grid and the first family (lensing), then **stop for the owner's review of wording and drawings**.
4. Families 2 to 4, review.
5. Families 5 to 8, review.
6. Families 9 to 12, the "not used" note, Words box and links, review.
7. Pointers on Chapters 0 and 9 (decision 7).
8. Complete-flow check in a browser; specification and group proposal brought up to date.

## Sources (found 2026-12-24; to be re-fetched at build step 1)

Official pages read by the research agents include NASA's Hubble gravitational-lenses page, Roman's weak-lensing, microlensing, dark-energy, direct-imaging and Galactic Bulge pages, ESA's Planck lensing and Sunyaev-Zeldovich pages, ESA's Euclid instruments and survey pages, NASA's Webb coronagraph, aperture-masking and spectroscopy pages, Chandra's telescope-system and instruments pages, ESA's Gaia science-performance, scanning-law, alerts and exoplanet pages, and NASA's TESS pages. **Plain official explainers still missing or unread** (so §29 rule 3(c) applies): a plain page for the transit method from Hubble or Webb, plain pages for Gaia's RVS and BP/RP, TESS flares, and several lensing variants on Euclid's own site.

## Not built

Everything. This file is a proposal only.

---

## Implementation Notes: Build Step 1 (2026-12-24, awaiting the owner's review)

The source check is `chapter-10-source-check.md`. It confirms most of the pairings above and **corrects or drops these claims in the draft tables** (the build uses the corrected wording; this file's tables above are the pre-check draft):

- Planck's "1,600+ detections" is not supported by any page read and is dropped.
- Gaia's lensed-quasar search found 381 candidates from 3,760,032 quasar candidates (DR3), and 445 from about 4.5 million (DR4); it did not find "3.7 million" lensed quasars. Gaia microlensing: 363 events (DR3), 1,360 (DR4).
- Webb weak lensing, Roman strong lensing (as an expectation), Gaia lensed-quasar time delays and Euclid's baryon acoustic oscillations are **now confirmed** on official pages (moved out of "to check").
- Hubble's Refsdal time delay, Euclid and Webb microlensing, radial velocity as a planet method, Chandra continuous clocking, timing and variability, Roman difference imaging, TESS flares, COS quasar absorption and Euclid's photometric redshifts stay **out**.
- Euclid's "slitless" becomes "grism spectroscopy"; "72 million narrowed to 300,000" becomes "300,000 images pre-selected by AI will be shown"; TWA 7 b is a candidate; aperture masking has "pinholes" and is not said to find planets; Roman's wide survey area is quoted from each of two pages; the NIRSpec multi-object count is given as NASA's 100 and ESA's 200; Chandra's mirrors are "four pairs ... ricochet", with "grazing incidence" credited to NASA Imagine; the Webb mirror card is limited to ground alignment and the actuators.
- Status refresh items (Gaia Data Release 4, Euclid's first big release, Roman's launch, a TESS disagreement) are recorded only.

Not run: no page was viewed in a browser by a person; the quotes are tool extracts and are re-read at the build step that prints them. Next step, **not started**: build step 2 (the data module and tests), on the owner's go-ahead.

## Implementation Notes: Build Step 3 (2026-12-24, awaiting the owner's review of the wording and the drawings)

Built: `src/components/ToolboxChapter.tsx` (the introduction, "How to use this page", the "who uses what" grid of all 50 techniques, and the lensing family: the overview card and six cards), `src/components/ToolboxChapterPictures.tsx` (four drawings of our own with full captions: what a lens does; strong and weak lensing; a microlensing light curve; a time delay), `src/components/ToolboxChapter.test.tsx` (17 render checks), and the chapter entry in `src/App.tsx` (appended after Roman, with no summary because it has no tutor). The coin comparison for Hubble's 2 milliarcsecond shift is computed in the module (`distanceForAngleKm`: a 1 cm coin at about 1,031 km, tested). `TelescopeMapCompleteFlow.test.tsx` expected nine chapters in the group; it now expects ten and checks that the tenth is the toolbox.

Decisions taken in this step that the owner may change: "Used by" names the chapter as text ("Hubble (Chapter 1)"), as Chapter 9's table does, and is **not a clickable link**, because a link needs a small change to `App.tsx`'s chapter props (ask); a card with no drawing (astrometric microlensing, lensing of the oldest light) is text only; the daily-life pictures are a wine glass, grass in the wind, a magnifying glass over print, a rippled window and two roads. Quotes are the fetch tool's extracts and are re-read before the chapter is approved. One quote (the H0pe "time delays" sentence) came from a second fetch, not the first. Not checked: the narrow-screen layout in a browser (the window could not be resized).

## Implementation Notes: Build Step 3 approved; Build Step 4 (2026-12-24, awaiting the owner's review of the wording and the drawings)

The owner approved step 3's wording and drawings on 2026-12-24 ("approved"). Open from step 3: whether "Used by" should become a clickable link to the telescope's chapter (needs a small change to how `App.tsx` passes props to a chapter); the owner has not answered, so it stays plain text.

Step 4 built: families 2 to 4. `src/components/ToolboxFamilies.tsx` (family 2: coronagraph, aperture masking and the starshade note; family 3: transit, transmission spectroscopy, phase curve, direct imaging, astrometric wobble, eclipse timing; family 4: a short lead with a spectrum drawing, then slit, multi-object, integral-field, grism, ultraviolet, radial-velocity, colour spectra, X-ray gratings, X-ray imaging spectroscopy and prism cards: 18 cards), `src/components/ToolboxChapterPictures2.tsx` (Drawings 5 to 10, our own, with full captions), `src/components/ToolboxCard.tsx` (the card pieces shared with step 3, moved out of `ToolboxChapter.tsx`), the grid now links rows of all four built families, and `techniqueToolbox.ts` gained four sources (NASA's two Webb explainers, NASA's spectroscopy page and NASA's "What's a transit?") and the worked numbers (Chapter 5's two dips; NASA's 99.99999999 percent as one part in ten billion), all tested. Tests: `ToolboxFamilies.test.tsx` (15), and the step 3 tests updated.

Wording choices for the owner to confirm: the daily-life pictures (a car's headlights and a hand; two stones in a pond; a moth and a lamp; stained glass; the Moon's phases; a person walking a dog; a bus timetable; a keyhole; Venetian blinds; city lights through a CD; an ambulance siren; a CD's rainbow); that the card for aperture masking gives a plain explanation (fringes) that NASA's page does not, and says so; that the radial-velocity card says the speed towards or away from us gives motion "in all three directions" together with position and sideways motion; and that the colour-spectra card calls the result "a rough temperature". Quotes re-read before final approval: NASA's "a leap of 100 to 1,000 times" was not used; "digitally subtract more starlight", "the light from the central star was blocked by a coronagraph" and the Roman "Jupiter's size circling Sun-like stars" phrase come from tool extracts. Not checked: the narrow-screen layout.

## Implementation Notes: Build Step 4 approved; Build Step 5 (2026-12-24, awaiting the owner's review of the wording and the drawings)

The owner approved step 4 on 2026-12-24 ("approved, start step 5"). Still open from step 3: whether "Used by" should be a clickable link (no answer; it stays plain text).

Step 5 built: families 5 to 8. `src/components/ToolboxFamilies2.tsx` (15 cards: parallax, standard candles and the distance ladder, redshift, baryon acoustic oscillations; astrometry and proper motion, scanning law; light curves and sectors, alerts, supernova and transient surveys, asteroseismology; wide surveys, galaxy clustering, deep fields, stacking, artificial intelligence and volunteers) and `src/components/ToolboxChapterPictures3.tsx` (Drawings 11 to 18, our own: the distance ladder; redshift with the 121.6 nm line landing at 972.8 nm; a standard ruler; Gaia's scanning; starquakes; wide and deep; stacking; the funnel of AI and volunteers). The grid now links the rows of families 1 to 8. `techniqueToolbox.ts` gained two sources (NASA's Cepheid page; NASA's Roman planned-observations page) and the worked numbers, all tested: Chapter 4's 0.1 and 0.77 arcsecond, Chapter 6's 972.8 nm, the inverse-square factors (4 and 9), Gaia's 4 turns a day and 5.8 slow turns a year, TESS's 11,664 pictures in a sector, Roman's 146 visits, Chapter 7's 33.9 percent, Chandra's 81 days and 254 years (NASA rounds to about 260), and 0.0005 arcsecond a year. Tests: `ToolboxFamilies2.test.tsx` (16). Page now: 40 cards, 18 drawings.

Decisions for the owner: the card for standard candles gives "this page's plain reading" of how the rungs hand their scale up (NASA's pages say Cepheids and supernovae "have known brightnesses" and give the Cepheid link, but not the whole hand-up in these words); the redshift card tells the Maisie's Galaxy story from NASA's Webb page (z = 11.4 confirmed, another candidate at 4.9) with no verdict beyond what the page says; the funnel's last bar is ESA's expectation (more than 10,000 candidates) and not a count; the Euclid "first big release" is described as AI-classified from 72 million galaxies, with the volunteer step in the future tense as the page words it; asteroseismology says Gaia saw about 24,376 oscillators in its brightness data (Data Release 3) and that this was not an aim of the mission; the Hubble and Roman "ladder" statements say Roman's supernova numbers are expectations. Daily-life pictures used: a moving train; a street lamp; a rubber band; a coin; cars on a motorway; a time-lapse film; a smoke alarm; a melon; a map of a country; lights seen from space; a long-exposure photograph; tracing paper; a library catalogue.

Not checked: the narrow-screen layout in a browser. Quotes are the fetch tool's extracts and are re-read before final approval.

## Implementation Notes: Build Step 5 approved; Build Step 6 (2026-12-24, awaiting the owner's review of the wording and the drawings)

The owner approved step 5 on 2026-12-24 ("approved, start step 6"). Still open from step 3: whether "Used by" should be a clickable link (no answer; it stays plain text).

Step 6 built: `src/components/ToolboxFamilies3.tsx` (families 9 to 12: radiometers and bolometers, polarisation, component separation, Sunyaev-Zeldovich clusters, dipole calibration; nested X-ray mirrors; the Bullet Cluster and following up a gravitational-wave source; aligning mirror segments, deformable mirrors and cooled detectors: 11 cards), `src/components/ToolboxChapterPictures4.tsx` (Drawings 19 to 24, our own, with full captions), `src/components/ToolboxExtras.tsx` (a collapsed "Words and formulas" box of 25 words and 7 formulas with worked numbers from the modules; a "Want to know more?" list of 11 plain pages that were read, which sits before the grid with the box; and a closing "What this page is, and when it was true" note) and `src/components/ToolboxFamilies3.test.tsx` (21). The grid links rows of all twelve families. Page now: 51 cards, 24 drawings, 50 grid rows.

**A change from the source check, from re-reading the Bullet Cluster page (30 June 2025) on 2026-12-24:** the page credits **Webb** for the galaxies and for the dark-matter map (blue) and Chandra for the hot gas (pink); it names no other telescope for the map in this image. The module now lists both Chandra and Webb under "Hot gas against lensing mass" (the earlier draft of this specification said Hubble and Webb for the mass). The page gives about 3.7 billion light-years and 140 hours of Chandra time; it gives no collision speed, mass or time. The Hubble kilonova page (3 June 2025) gives 22 to 28 August 2017 for the fading over six days and no first-look date, and calls it "the first time the optical counterpart of a gravitational wave event was observed".

`techniqueToolbox.ts` gained worked numbers from Chapter 3 (22 receivers over 27 to 77 GHz, 52 bolometers over 84 GHz to 1 THz, 0.1 K as -273.05 °C, 27 times colder than the sky, 27 millionths of a degree), 217 GHz, and the Sun-motion dipole as about 3.4 thousandths of a degree (from the Cosmology group's module), all tested.

Wording the owner may want to change: ESA's word "unique" (for the Sunyaev-Zeldovich effect) is not repeated, to keep to the rule against ranking; the component-separation card gives "this page's plain account" of why many frequencies allow the glows to be told apart (ESA's pages name the methods but not this reason); the dipole card says the sky is "a little hotter in the direction we are moving towards", which is this page's plain explanation; the cooled-detector card gives "this page's plain reason" for cooling; the polarisation card says only that Planck measured polarisation, because ESA's page is a table of figures; the daily-life pictures are headlights and a hand; a car radio and a thermometer in the sun; polarised sunglasses; a hum in a recording; warm air over a road; falling snow on a windscreen; a skipped stone; two vans with feathers and marbles; a smoke alarm; a jigsaw; a funhouse mirror; a whisper in a noisy room.

Not checked: the narrow-screen layout. Quotes are the fetch tool's extracts; the Bullet Cluster and kilonova quotes were re-read on 2026-12-24 (the fetcher limits quotes to 125 characters, so longer sentences were checked as paraphrase) and the others are re-read before final approval.

Steps 7 (one-line pointers from Chapters 0 and 9, with the owner's approval of the exact wording) and 8 (the complete-flow check and the group proposal brought up to date) are not started.

## Implementation Notes: Build Step 6 approved; Build Steps 7 and 8 (2026-12-24, awaiting the owner's review of the pointers' wording)

The owner approved step 6 on 2026-12-24 ("approved, start step 7, 8"). Still open: whether "Used by" should be a clickable link (no answer; it stays plain text).

**Step 7, the pointers** (one sentence each, drafted here for the owner's approval, decision 7):
- Chapter 0's introduction (`WhyGoToSpaceExperiment.tsx`), a short paragraph after "What you will do": "**Where this group goes.** The telescopes in the chapters that follow use many techniques, such as gravitational lensing, coronagraphs and splitting light into spectra. They are explained, with the telescopes that use each, in the last chapter of this group, “The Toolbox”." It names no answer to Chapter 0's predictions.
- The end of Chapter 9's map (`TelescopeMap.tsx`), after "What this page is": "The map shows what each telescope sees and where it flies. How each one looks, with techniques such as lensing, coronagraphs and spectra, is in the next chapter, “The Toolbox”."
- Roman's "What's next" in `App.tsx`: the old sentence is kept and one is added: "The next chapter, “The Toolbox”, explains the techniques that they use."
No other text on those pages was changed; their existing tests pass unchanged. Chapter 9's map shows only after Roman's tutor step, so its pointer was checked by a render test and not by eye.

**Step 8, the complete-flow check:** `ToolboxCompleteFlow.test.tsx` (15 checks) tests the whole page against the module: a card for every technique in the module's order and in the right family; every "Used by" line equal to the module's for all 50 techniques, with planned uses marked; every card has "What it is", "How it works", "Why it matters" (not the overview) and "Want to know more?"; every link on the page is a page in the module's source list and every grid link reaches a card; the grid agrees with the module row by row; the drawings run from 1 to 24 in order; nothing from the left-out list appears; Chandra is never under lensing, Webb never on the distance ladder, and neither Euclid nor Roman under redshift; every correction from the source check is in the text; no ranking word, no white, no prediction, run button or tutor; the order of the sections; and the two pointers and the chapter's place in the app. A browser check of the whole page was done step by step (all 24 drawings and the grid, Words box, links list and closing note were looked at; the pointer on Chapter 0 was seen).

**A note for the owner.** Learner-facing text calls the telescope chapters "Chapter 0" to "Chapter 8" (as Chapter 9's table does), while the sidebar numbers the group 1 to 10 ("2. Hubble"). The toolbox follows the existing text convention. This was not changed.

**Not checked:** the narrow-screen layout (the browser window could not be resized); Chapter 9's pointer in a browser; the quotes beyond the Bullet Cluster and kilonova pages, which are re-read on the live pages before final approval; and the older status lines in the telescope chapters, which the record lists as newer news and which were not changed.

**Open, outside this chapter:** `docs/DEVELOPMENT-STATE.md` has not been updated for Chapter 10 (it was not part of the approved plan); the owner may want it added.

## Addition, 2026-12-24: six missing daily-life pictures (approved by the owner the same day)

The owner noticed that six cards had no daily-life picture. Each now has one, before "How it works": direct imaging (a firefly beside a floodlight), astrometric wobble (a parent swinging a small child by the hands), ultraviolet spectroscopy (a banknote under an ultraviolet lamp), X-ray imaging spectroscopy (a speed camera), prism spectroscopy (two coins that ring differently) and the scanning law (mowing a lawn in overlapping strips). All 51 cards now have the picture, and `ToolboxCompleteFlow.test.tsx` checks it.

## Decision, 2026-12-24: "Used by" stays plain text

The owner chose option A: keep "Used by" as plain text, for example "Hubble (Chapter 1)". The options considered were: A keep plain text; B make each name a link that opens that telescope's chapter (a small change to how `App.tsx` gives chapters a "go to chapter" function); C B plus links in Chapter 9's table; D a row of eight telescope buttons at the top of the toolbox. Nothing was changed. If it is revisited, the numbering mismatch (the text says "Chapter 1" for Hubble and the sidebar says "2. Hubble") should be settled first.
