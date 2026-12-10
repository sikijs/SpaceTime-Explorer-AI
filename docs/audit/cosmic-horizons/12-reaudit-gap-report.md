# Re-audit gap report: Cosmic Horizons Experiment 12 (A star near the end of its life: what is Betelgeuse, and does it have a companion?)
Date: 2026-12-10 | Specification: `docs/experiments/cosmic-horizons/12-betelgeuse-and-its-companion.md` | Components: `src/components/BetelgeuseCompanionExperiment.tsx` (1780 lines), `BetelgeuseCompanionTutor.tsx` (256 lines) | Physics module: `src/physics/betelgeuseCompanion.ts` (+ `.test.ts`) | Status: read-only, nothing changed, no tests run

## Why a second audit
Experiment 12 was the pilot for the reading guide and the four Parts (2026-11-02, `12-gap-report.md`, `12-update-draft.md`; commits `c0e2776`, `45e0edc`, `f0149c2`, `4f00a1e`). The owner set further rules after that: Start over always visible and the lock note (2026-11-07), links and words (2026-11-07), Gravity 7 as the standard (2026-11-28) and exciting introductions (2026-12-06). This report checks the page against those. It follows the re-audits of Experiments 1 to 11.

## Gaps
| # | Rule (date set) | Result | Evidence |
|---|---|---|---|
| 1 | Start over always visible, disabled until there is something to clear (a chosen guess or a run) and while a run plays (2026-11-07) | **Not met.** The button renders only after the first Run (`hasRun`), and is not disabled while the run plays. | `BetelgeuseCompanionExperiment.tsx:1149`-`1153` |
| 2 | Locked-prediction note (2026-11-07) | **Partly met.** The answer buttons are disabled after Run (`disabled={hasRun}`, `:1130`), but the page only says "Your predictions are recorded and not marked here" and never that they are locked until Start over. | `:1164`, `:1130` |
| 3 | Introduction hooks and excites the learner (2026-12-06) | **Not met.** It opens with a status line, then "The question. Betelgeuse is one of the brightest stars in the winter sky...". Clear, not a hook. The topic has natural ones: a star so large that, put where the Sun is, it would swallow the inner planets, and a companion that astronomers predicted, then "probably saw" in 2025 at the very edge of what a telescope can do. A hook must not give the answers to Prediction 1 (how far out the surface reaches) or Prediction 2 (how often noise alone looks this strong), §12. | `:884`-`:900` |
| 4 | Gravity 7 standard: credited public images, per-picture captions, a generous link list, a field guide after the tutor (2026-11-28) | **Not met.** No photographs (no `public/images/cosmic-horizons-12` folder) and no field guide. Links before the run: seven (NASA JPL release, NASA Betelgeuse page, StarChild, NASA "Aging into gianthood", NASA Stars, ESA Parallax, ESA/Hubble dust cloud) and a CfA page; after the results: seven papers (Howell 2025 and its journal page, Goldberg 2024 and 2025, O'Grady 2025, Dupree 2026, Matthews 2026, Joyce 2020). Per-picture captions and "Where the real picture comes from" lines exist from the pilot and are not re-read here. | `:1034`-`:1075`, `:1734`-`:1753` |
| 5 | Parts 2 to 4 appear after the first Run (2026-11-07) | **Met.** Parts 2 and 3 are gated on `done`, the end of the first run; Part 4 on `done` and both predictions. | `:1300`, `:1404`, `:1760` |
| 6 | Links and Words above Part 1 (2026-11-07) | **Met as built** (a list and the "Words and formulas" panel sit above Part 1). The papers wait until after the results, as their summaries give the answers (§12). Not re-read line by line. | `:1034`, `:1734` |
| 7 | "As of" dates | **Stale.** "As of October 2026" appears in the status line, the links line and the Results status label. | `:887`, `:1034`, `:1411` |
| 8 | Predictions (Rule A, 2026-10-24) | **Met as built** (white YOUR GUESS boxes drawn in code, "Where the real picture comes from" under Pictures 1 to 3 and Drawing A, the introduction's sentence at `:1024`). Not re-read. | `:181`-`:189`, `:1212`, `:1285`, `:1392` |
| 9 | Reading the results (Rule B) | **Met as built** (the page that began Rule B). Not re-read. | `:1404`-`:1432` |
| 10 | Rule E (the page in four Parts) | **Met** (Part headers with the four colours; Part 3's header is built inline rather than with the shared header, and is not otherwise different). Not re-read for the leads' accuracy. | `:1300`, `:1404` |

## Other findings
- **This experiment is time-sensitive, probably the most of any so far.** The status label says "Strong evidence" for a companion, with "Open" for its mass, and gives 26 November 2027 as the next good chance for a direct look. It cites papers up to 2026 (Dupree on the wake; Matthews and others on a VLA and ALMA radio shape, arXiv:2608.02847). Between October and December 2026 there may be a new paper, a new image or a revised mass; the Matthews number puts that paper in August 2026 and I have not checked it exists as cited. These need a source re-check before any wording. I have not re-fetched anything, so I cannot vouch for any of it beyond what the specification records.
- **The status label's wording is the owner's.** "Strong evidence" is the sentence most likely to need a change.
- **Open source items already recorded in the specification:** no paper was read in full (the Howell paper's numbers are from its arXiv HTML through a summary); the IOP page's "0.31 AU" for 52 mas is wrong and unexplained; Goldberg's mass uncertainty is ±0.7 in the abstract and ±0.07 elsewhere; the "as predicted" tags rest on a summary of Howell's list of five predictions. The re-check should read the Howell paper and the Goldberg abstract as whole text, as was done for Experiment 10's two papers.
- **Links not re-fetched.** The NASA JPL release, the CfA page, the NASA Betelgeuse page and the ESA/Hubble page are the ones most likely to have changed.
- **No §29 rule 3(c) rows** were checked for this pass (red supergiant, speckle imaging, "sigma" and statistical significance). NASA's Betelgeuse page and ESA/Hubble cover the star; a plain official page for what "sigma" means may not exist and should be searched again and recorded as "found" or "no plain official page found".
- **Image candidates (none fetched, so no licence known):** ESO and ALMA pictures of Betelgeuse's surface and its "dust cloud" (ESO's usual licence is CC BY 4.0, to be confirmed on each page); ESA/Hubble's Betelgeuse images; the Gemini North and 'Alopeke speckle release image (NSF NOIRLab, CC BY 4.0 usual, to be confirmed). No existing image in `public/images/` fits.
- **Overlap with other experiments.** Experiment 11 (the fastest spacecraft) comes before; Experiment 13 (Catching a supernova) and 14 (What makes a white dwarf explode?) follow and also cover stars' ends. The field guide should point forward, not repeat.
- **Group overview.** The Cosmic Horizons overview in `src/App.tsx` still says "as of October 2026". It covers the group; I propose fixing it once, after the group's second pass.
- **Another number that may be stale: the chapter summary in `src/App.tsx`** (the Experiment 12 entry) states the status and the 2027 date and was not read this time.

## Smaller points, not re-verified
- The worked numbers in the picture captions, the four tables and the "Words and formulas" entries.
- The tutor in full, including whether its observe and compare prompts name the white YOUR GUESS marks (the lines at `BetelgeuseCompanionTutor.tsx:116`-`118` refer to the pictures).
- The Part leads' accuracy (E4), and the page at narrow widths.

## Decisions for the owner
1. **Scope.** Items 1 and 2 first as one small step (Start over always visible and the lock note); items 3, 4 and 7 later as separate steps, each with wording drafted and approved first. (Recommended, as for Experiments 1 to 11.)
2. **Source re-check** (read-only) before any wording: anything new on Betelgeuse's companion since October 2026, the Matthews 2026 and Dupree 2026 papers, the Howell and Goldberg papers read whole, the status label's claims, the 26 November 2027 date, plain pages for "sigma" and for red supergiants (§29 rule 3(c)), and image candidates with licences for the hook. (Recommended.)
3. **Save this report:** done (this file). Nothing is committed.

## Not checked
The page in a browser, the tutor in full, the picture captions, the tables' numbers, narrow widths, other browsers, keyboard use, the test suite, every link, and the specification's "Facts that may change" table.
