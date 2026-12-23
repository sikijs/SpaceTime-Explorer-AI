# Our Eyes in Space (as of December 2026) — Group Proposal

**Status: DRAFT for the owner's review (CLAUDE.md §23 Stage 2 and 4). Nothing here is approved, built or source-checked.** Every number below is a working figure from the agent's memory and must be fetched from an official page before any wording is approved (§29, "Keeping the facts honest").

## Overview

Almost every result in the project was measured by a telescope in space: the Hubble tension (Hubble, Planck), early galaxies (Webb), the sky's afterglow (Planck), star maps (Gaia), a vanished star (Hubble, Webb), black hole X-rays (Chandra), dark matter maps (Euclid), exploding stars and planets (TESS, Roman). This group puts those instruments on stage, early in the journey, so that a learner meets them before the results that depend on them.

Each chapter is a real experiment, not a gallery: the learner predicts one number about what the telescope can do, runs a tested model of it, and compares. Each chapter also carries the telescope's data, credited NASA/ESA images and links (the Gravity 7 standard: rich introduction, credited pictures, per-picture captions, many links, a field guide after the tutor).

## Proposed chapters (learner's numbering; sidebar position: second group, after "Relativity of Time and Motion")

The order is by launch date, so the learner also sees how instruments improved.

| # | Title (working) | The learner predicts | Physics model (all tested, in `src/physics/`) | Working facts to verify |
|---|---|---|---|---|
| 0 | Why go to space? | Which colours of light reach the ground | Atmospheric transmission by wavelength (published windows, simplified) | Atmosphere blocks most X-ray, UV, much infrared |
| 1 | Hubble (1990) | How many times more light its mirror gathers than an eye | Light gathering ∝ D²; sharpness θ ≈ 1.22 λ/D | 2.4 m mirror; about 540 km orbit |
| 2 | Chandra (1999) | How energetic an X-ray photon from hot gas is | E = hc/λ; gas temperature to photon energy | Grazing-incidence mirrors; elliptical orbit |
| 3 | Planck (2009–2013) | How cold the sky's afterglow is, and why detectors must be colder | Wien peak of a 2.725 K glow; cooling | Microwave sky; L2; detectors near 0.1 K |
| 4 | Gaia (2013–2025) | How big a star's yearly shift is at a given distance | Parallax, d = 1/p | About 1.8 billion stars; mission end dates |
| 5 | TESS (2018) | How much a planet dims its star | Transit depth = (Rp/Rs)² | Orbit, sky coverage, planets found |
| 6 | Webb (2021) | Where visible light from an early galaxy lands | Redshift stretch, λ_obs = (1+z) λ_emit | 6.5 m; infrared; L2 at 1.5 million km |
| 7 | Euclid (2023) | How much sky it can map against Hubble | Survey area, field of view | 1.2 m; L2; planned survey area; data releases |
| 8 | Roman (launched 30 Aug 2026; science from 1 Jan 2027) | How many Hubble pictures cover one Roman picture | Field-of-view ratio | Ratio settled at about 200 (218 from two sourced fields; NASA's headline says "at least 100"); see `01-source-check.md` |
| 9 | Closing recap: the telescope map | (no new prediction; a comparison of all eight by colour, size, orbit and what each found) | Data table only | — |

Each of chapters 1 to 8 also has: Four Parts layout, a labelled diagram with a "How to read this diagram" caption, a white YOUR GUESS mark drawn on the real picture (§14, from Experiment 17 onward rule), a Start over button, a results reading guide, a tutor, a "Want to know more?" list, a "Words and formulas" box, and a telescope field guide after the tutor (instruments, dates, key results, credited images, a "facts that may change" note).

## The "Seen by" panel (second deliverable, Phase D)

A small panel above Part 1 of existing experiments naming the telescope behind the page's real result and linking to its chapter. Pilot on one experiment first; roll out only with approval. No existing physics or learning sequence changes.

## Issues for the owner to decide

1. **Early placement versus prerequisites.** Placed second, these chapters come before the learner has met redshift, the microwave background, lensing or dark matter. Each chapter must define such terms in plain words at the point of need (§15) and may not rely on later chapters. Webb (redshift), Planck (afterglow) and Euclid (dark matter, lensing) are the hardest. Alternative: keep the group early but give those three a lighter "what it is" framing, with the deeper results left to the existing chapters.
2. **Scope fit.** `PROJECT.md` makes relativity the central subject and treats other space topics as applications (AGENTS.md). This group is application-heavy. Relativity links to mention: Planck and Webb and redshift (stretching of space), Gaia and gravity (star motions), Euclid and gravitational lensing, Chandra and black holes. Please confirm this fits.
3. **Ten chapters is large.** One chapter at a time with review each time, as agreed. You may stop after any chapter.
4. **Atmosphere chapter (0).** A "transmission by wavelength" model needs published data. If no clean official dataset is found, it becomes a labelled schematic and the page says so.
5. **Roman, Gaia and Euclid statuses** change quickly (launch, end of mission, data releases) and need dated wording ("as of December 2026").
6. **Progress storage.** New chapters are appended at the end of the `chapters` list and placed by `groupOrder`, as Cosmic Horizons was, so saved progress is not disturbed.
7. **Images.** Only NASA, ESA or STScI images whose terms permit reuse, credited on the page; new files need a Vite restart.

## Next steps once this proposal is approved

1. Source check (step 4): fetch the official pages for each telescope, fill a source table with dates and note gaps (§29 rule 3(c)).
2. Draft the specification for chapter 0 (and later each chapter), for your approval. No code before approval.

## Not built

Everything. No code, no images, no `App.tsx` change.

## Update, 2026-12-21

Chapter 0 is built and committed (see `chapter-00-why-go-to-space.md`). All eight telescopes now have a sourced wavelength range (`01-source-check.md`, addendum). The draft specification for Chapter 1 (Hubble) is `chapter-01-hubble.md`, with its source check `chapter-01-source-check.md`; it is awaiting the owner's review. From the first draft each chapter's specification includes a three-question tutor and a field guide.

Update, 2026-12-21 (later): Chapter 2 (Chandra) is built through its eight steps (`chapter-02-chandra.md`, `chapter-02-source-check.md`). Next in order: Chapter 3 (Planck), which needs its own proposal, source check and approved specification first (§23 Stages 1 to 4).

Update, 2026-12-21 (latest): Chapter 3 (Planck) is built through its eight steps (`chapter-03-planck.md`, `chapter-03-source-check.md`), approved by the owner and committed on 2026-12-22. Next in order: Chapter 4 (Gaia), which needs its own proposal, source check and approved specification first (§23 Stages 1 to 4). Planck's pattern: its two ESA pictures are reused unchanged under CC BY-SA 3.0 IGO with the licence named in the credit, and its drawing of the spacecraft is our own, because ESA's has no printed labels and no licence line. Two points that carry to the later chapters: a physical claim must be limited to what a page supports (Planck's glow comparison is for a heat-sensing detector, not for LFI's radio receivers), and a source's own temperatures or figures are checked against each other before they are used (Planck did not measure the afterglow's temperature, COBE did).

Update, 2026-12-22: Chapter 4 (Gaia) is specified and approved by the owner (`chapter-04-gaia.md`, `chapter-04-source-check.md`); build steps 1 and 2 (the physics model and tests; the basic UI) are done and committed 2026-12-22. Corrections to this proposal: Gaia's scan precesses about every 63 **days** (not "63 degrees"), and the earlier DR3 precision figure (0.02 to 0.03 mas) was not found again and is dropped. Gaia's pattern: the formula p = 1 ÷ d is on no official page, so it is shown as the page's own consequence of ESA's parsec definition; ESA's Gaia drawings are "All rights reserved" or credit-only, so the spacecraft and parallax drawings are our own; the December 2026 data-release pictures are CC BY-SA 3.0 IGO or ESA Standard Licence.

Update, 2026-12-22 (later): Chapter 4 (Gaia) is built through its eight steps (`chapter-04-gaia.md`, `chapter-04-source-check.md`); steps 1 to 4 and steps 5 to 8 are committed (the second commit approved by the owner on 2026-12-22). Next in order: Chapter 5 (TESS), which needs its own proposal, source check and approved specification first (§23 Stages 1 to 4). Gaia's pattern: a formula that no official page states is shown as the page's own consequence of a definition that a page does state (p = 1 ÷ d from ESA's parsec), and the learner-facing text says so; a precision figure is never shown as measured when ESA's page gives only a prediction; a numerical edge (where the shift equals the error) is not presented as a usable limit, and no cut-off for a good measurement is named; a second white guess mark is drawn on the ruler where the guess's consequence lives (Picture 2, panel B); the largest picture file (8.7 MB) is used unchanged and loaded lazily. A point of physics found while building Drawing A: the parallax p is half of the jump between two views six months apart, which the introduction now says.

Update, 2026-12-22 (latest): the draft specification for Chapter 5 (TESS) is `chapter-05-tess.md`, with its source check `chapter-05-source-check.md`; it is approved by the owner (2026-12-22) and all eight build steps are done and committed (2026-12-22). Next in order: Chapter 6 (Webb), which needs its own proposal, source check and approved specification first (§23 Stages 1 to 4). TESS's pattern: a rule worded by official pages but stated by no plain one (the dip as the ratio of areas, from the NASA Exoplanet Archive and ESA) is shown as such, with the sums labelled the page's own; percentages that no page gives are calculated from NASA's radii (1.056 and 0.0084 percent for a Jupiter- and an Earth-size planet in front of the Sun); a count that changes is given with its date and the two dates are never set in conflict; where a page's picture is large, it is reduced in size with the credit as printed and NASA's guidelines linked; and nothing is claimed about a precision, a number of transits or a length of dip that no page gives. Two predictions (how much a Jupiter-size and an Earth-size planet dim a Sun-size star: 1.056 and 0.0084 percent, calculated from NASA's radii); controls for planet size, star size and orbit time; the depth rule credited to the NASA Exoplanet Archive and ESA because no plain NASA page states it.

## Standing pattern for every telescope's introduction (owner, 2026-12-21)

Each telescope chapter's introduction follows the pattern of Chapter 2 (Chandra), which is the pilot: **(1)** a labelled drawing of the telescope (a NASA or ESA drawing whose credit has been read, or, if none exists, one we draw and say so); **(2)** the telescope in detail, as an "at a glance" table (what / the facts / where it comes from) with a swipe hint, a note on where the pages disagree and on which comparisons are the page's own; **(3)** how the telescope works, step by step, as a numbered list that follows the drawing's labels, with sub-points for the instruments. The order is the opening fact, the question, what you will do, meet the telescope, the drawing, the table, the chapter's concepts, the steps, then the new words. Hubble (Chapter 1) was changed to match first (2026-12-21); Planck, Gaia, TESS, Webb, Euclid and Roman follow it from their first draft. Numbers a prediction asks for are held back from the introduction, and no funding claim is made without an official dated page.

Update, 2026-12-23: the draft specification for Chapter 6 (Webb) is `chapter-06-webb.md`, with its source check `chapter-06-source-check.md`; it is approved by the owner (2026-12-23, "approved with your recommendations") and all eight build steps are done (not committed). Next in order: Chapter 7 (Euclid), which needs its own proposal, source check and approved specification first (§23 Stages 1 to 4). Webb's pattern: a rule worded by no agency page (observed = (1 + z) x emitted) is shown as this page's own working from the definition, with the one page that writes it (a university page) named; an ultraviolet wavelength is sourced from NASA and NIST before it is used; NASA's labelled spacecraft diagram is used unchanged with its credit as printed; one galaxy with two published redshifts is shown with both and no side taken; and no claim is made about why any telescope did or did not find a galaxy, because no page read says. Two predictions (where green light and ultraviolet light from MoM-z14 arrive: 8.49 and 1.88 micrometres, calculated); controls for a galaxy's redshift and a colour; Chapter 0 still gives Webb's range as 28 micrometres where NASA's Fact Sheet gives 28.5.

Update, 2026-12-23 (later): the draft specification for Chapter 7 (Euclid) is `chapter-07-euclid.md`, with its source check `chapter-07-source-check.md`; it is a DRAFT awaiting the owner's review (§23 Stage 4), and nothing is built. Its two predictions are the share of the whole sky that the six-year survey covers (33.9 percent, calculated) and the number of full Moons that the first big release's area would take (9,677, calculated; ESA says 9,500); the comparison with Hubble's field of view is in Part 2, so that Chapter 8 (Roman) can make its own. Corrections to this proposal's table: Euclid's survey area is about 14,000 square degrees in the overview paper (not the 15,000 of ESA's pre-launch page, which is shown beside it), and ESA's "270 times Hubble's field" can be reproduced with Hubble's WFC3/UVIS camera.

Update, 2026-12-23 (latest): Chapter 7 (Euclid) is approved by the owner (2026-12-23, "approved") and all eight build steps are done (not committed); see `chapter-07-euclid.md`. Next in order: Chapter 8 (Roman), which needs its own proposal, source check and approved specification first (§23 Stages 1 to 4), and then the closing recap (Chapter 9). Euclid's pattern: an area that no official page states (the whole sky's 41,253 square degrees) is shown as this page's own sum from geometry, with a second route (adding up bands of sky); a ratio in ESA's text that names no camera ("270 times Hubble's field") is reproduced with one camera and shown beside this page's sums for all three; two pages' survey areas (14,000 and 15,000) are both shown with no verdict; ESA's labelled infographic is used unchanged with its ESA logo; and nothing is said about why Euclid's pictures are less sharp than Hubble's beyond ESA's own words. Two predictions (the share of the sky the six-year survey covers, 33.9 percent, and the full Moons that the first big release would take, 9,677, both calculated; ESA says 9,500); Roman's chapter should make its own comparison of fields, since Euclid's chapter keeps the Hubble comparison in Part 2.

