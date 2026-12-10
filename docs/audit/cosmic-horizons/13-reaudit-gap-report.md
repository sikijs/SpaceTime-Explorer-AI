# Re-audit gap report: Cosmic Horizons Experiment 13 (Catching a supernova in the act: what exploded, and where did the energy go?)
Date: 2026-12-10 | Specification: `docs/experiments/cosmic-horizons/13-catching-a-supernova.md` | Components: `src/components/CatchingASupernovaExperiment.tsx` (1686 lines), `CatchingASupernovaTutor.tsx` (236 lines) | Physics module: `src/physics/catchingASupernova.ts` (+ `.test.ts`) | Status: read-only, nothing changed, no tests run

## Why a second audit
Experiment 13 was audited on 2026-11-02 and 2026-11-03 (`13-gap-report.md`, `13-draft-wording.md`; commits `7a19bb9`, `48b58bd`) and met Rules A to E as they stood. The owner set further rules after that: Start over always visible and the lock note (2026-11-07), links and words (2026-11-07), Gravity 7 as the standard (2026-11-28) and exciting introductions (2026-12-06). This report checks the page against those. It follows the re-audits of Experiments 1 to 12.

## Gaps
| # | Rule (date set) | Result | Evidence |
|---|---|---|---|
| 1 | Start over always visible, disabled until there is something to clear (a chosen guess or a run) and while a run plays (2026-11-07) | **Not met.** The button renders only after the first Run (`hasRun`), and is not disabled while the run plays. | `CatchingASupernovaExperiment.tsx:1118`-`1122` |
| 2 | Locked-prediction note (2026-11-07) | **Partly met.** The answer buttons are disabled after Run (`disabled={hasRun}`, `:1099`), but the page only says "Your predictions are recorded and not marked here" and never that they are locked until Start over. | `:1133`, `:1099` |
| 3 | Introduction hooks and excites the learner (2026-12-06) | **Not met.** It opens with a status line ("Where this stands (as of October 2026): in May 2023 a red supergiant exploded in a galaxy called M101...") and then the question. Clear, not a hook. The topic has strong ones: a supernova found by an amateur astronomer in May 2023, in a galaxy whose old photographs let astronomers see the star before it blew up, and a blast in which almost all the energy leaves as particles that pass through everything. A hook must not give the answers to Prediction 1 (what share of the energy is visible light) or Prediction 2 (how long before May 2023 the star really exploded), §12. | `:849`-`:855` |
| 4 | Gravity 7 standard: credited public images, per-picture captions, a generous link list, a field guide after the tutor (2026-11-28) | **Not met.** No photographs (no `public/images/cosmic-horizons-13` folder) and no field guide. Links before the run: six (NASA star types, Chandra twice, Burrows and Vartanyan 2021 review, NASA Space Place, CERN neutrinos); after the results: eight (Jacobson-Galán 2023 and 2025, Pledger and Shara, Kilpatrick, Niu, Soraisam, an A&A paper on the progenitor's dust, the IceCube follow-up). Per-picture captions and "Where the real picture comes from" lines exist from the first audit and are not re-read here. | `:1021`-`:1050`, `:1646`-`:1669` |
| 5 | Parts 2 to 4 appear after the first Run (2026-11-07) | **Met.** All three are gated on `done`; Part 4 also on both predictions. | `:1290`, `:1325`, `:1674`-`:1680` |
| 6 | Links and Words above Part 1 (2026-11-07) | **Met as built.** The list and the "Words and formulas" panel sit above Part 1; the papers wait until after the results because their summaries state the progenitor's mass (§12). Not re-read line by line. | `:1021`, `:1646` |
| 7 | "As of" dates | **Stale.** "As of October 2026" appears in the status line, "Where the question stands", the links line and the Results status label. | `:850`, `:975`, `:1021`, `:1336` |
| 8 | Predictions (Rule A, 2026-10-24) | **Met as built** (white guess marks, source lines, the tutor marks both guesses). Not re-read this time. | |
| 9 | Reading the results (Rule B) | **Met as built.** Not re-read. | `:1332`-`:1350` |
| 10 | Rule E (four Parts) | **Met.** Part headers for Parts 1, 2, 3 and 4 with the shared component. Leads' accuracy (E4) not re-read. | `:1054`, `:1291`, `:1326`, `:1675` |

## Other findings
- **This experiment is time-sensitive.** The status label calls four things "strong evidence", "contested" or "open": that a red supergiant exploded in M101 in May 2023; that nearly all the energy leaves as neutrinos (none was detected from SN 2023ixf itself); how heavy the star was (estimates from about 8 to about 24 Suns, and a paper that says dust may have fooled the low ones); and why the star shed so much gas in its last years. Since October 2026 there may be a new mass estimate, a new look at the place where the star used to be (to see whether it has gone), a neutrino result or a revised review. I have not re-fetched anything.
- **The check most likely to have changed: whether the progenitor has disappeared.** Supernova sites are re-photographed years later; a "the star is gone" result would settle the progenitor question and could change the status label. Not in the page as I read it; the re-check should search for it.
- **Open source items already recorded in the specification:** no paper was read in full (every number came from search results or abstracts on 2026-10-23); the status label's "about 8 to about 24 Suns" and the "2026 paper on dust" rest on abstracts. The re-check should read the key papers (Jacobson-Galán 2025 review; Pledger and Shara; the A&A dust paper) as whole text, as for Experiment 10's two papers.
- **Links not re-fetched.** The three Chandra and NASA pages, the CERN neutrino article and the A&A paper are the likeliest to have moved.
- **No §29 rule 3(c) rows** checked this pass (core collapse, neutrinos, what a red supergiant is, circumstellar material). NASA's star-types and Chandra pages are linked; the re-check should say for each background idea whether a plain official page exists.
- **Image candidates (none fetched, so no licence known):** NASA/ESA Hubble and Webb pictures of M101, the Pinwheel Galaxy (NASA/ESA/CSA images are generally under NASA's or ESA/Hubble's terms, to be confirmed on each page); the Hubble pre-explosion image of the star's site; any NASA, Chandra or NSF NOIRLab picture of SN 2023ixf itself; the amateur discovery. No existing image in `public/images/` fits.
- **Overlap with other experiments.** Experiment 12 (Betelgeuse, a red supergiant near its end) comes before. The failed-supernova chapter (specification number 17, the learner's 16, "A star that vanished") and the white-dwarf explosion chapter (specification 14, the learner's 14) come after; the field guide should point to them, not repeat them. The cross-references use the learner's numbers (CLAUDE.md §27).
- **The chapter summary in `src/App.tsx`** carries the status and the mass range; not read this time.
- **Group overview.** The Cosmic Horizons overview in `src/App.tsx` still says "as of October 2026"; I propose fixing it once, after the group's second pass.

## Smaller points, not re-verified
- The worked numbers in the picture captions, the four tables and the "Words and formulas" entries (the 4 × 10⁴⁶ joules, the 0.2 percent, the light share, the travel time).
- The tutor in full, including whether its observe and compare prompts name the white YOUR GUESS marks.
- The Part leads' accuracy (E4) and the page at narrow widths.

## Decisions for the owner
1. **Scope.** Items 1 and 2 first as one small step (Start over always visible and the lock note); items 3, 4 and 7 later as separate steps, each with wording drafted and approved first. (Recommended, as for Experiments 1 to 12.)
2. **Source re-check** (read-only) before any wording: any new mass estimate, progenitor-disappearance or late-time result since October 2026; the key papers read as whole text; the status label's four claims; neutrino detections; plain pages for core collapse and neutrinos (§29 rule 3(c)); and image candidates with licences (Hubble, Webb, NOIRLab, Chandra) for the hook. (Recommended.)
3. **Save this report:** done (this file). Nothing is committed.

## Not checked
The page in a browser, the tutor in full, the picture captions, the tables' numbers, narrow widths, other browsers, keyboard use, the test suite, every link, and the specification's "Facts that may change" table.
