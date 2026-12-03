# Gap report: Evidence and Imagination Experiment 1 (Can a Wormhole Exist?)
Date: 2026-12-03 | Specification: `docs/experiments/evidence-and-imagination/01-can-a-wormhole-exist.md` | Components: `src/components/WormholeExperiment.tsx`, `WormholePictures.tsx`, `WormholeResults.tsx`, `WormholeTutor.tsx` | Physics module: `src/physics/wormholes.ts` (+ `.test.ts`, 39 cases) | Status: **Done 2026-12-03: all defaults answered, wording approved, built in three stages and committed (see `01-draft-wording.md`). Was: Step 1 only.** G1 to G9 are met: G1 and G2 (Stage 1), G3 and G4 (Stage 2), G5 to G9 (Stages 1 to 3). G7: Fuller–Wheeler and Einstein–Rosen read as abstracts; **Morris and Thorne still unread** (a text-copy fetch was blocked and not pursued).

## Summary
The group was built (2026-10-29) to Rule A, Rule B, Rule C and the four Parts, so `AUDIT-PLAN.md` §2 lists it as "not audited". Several owner rules were set *after* it was built (2026-11-07: Start over, Links and Words; 2026-11-28: the Gravity 7 standard). This report checks the page against those. The core learning flow is sound. The gaps are mostly **wording and additions**, with a few **small interface fixes**. Size: **Medium** (no new physics; a few sourced constants and tests; several new tutor points, a field guide, pictures and links). Nothing needs to change in the approved physics.

## What is already met (read in the code)
| Rule | Result | Evidence |
|---|---|---|
| A0 two predictions (cross: yes/no; mass: five log buttons) | Met | `WormholeExperiment.tsx:83-108` |
| A1 real pictures never read the guess | Met | guesses only passed to `PictureTwo` / `PictureThree` as marks (`:264`, `:270`) |
| A2–A4 white "YOUR GUESS" box + line; yes/no is a marker; drawn only once the feature is drawn (Picture 2 at stage 3, Picture 3 at stage 4) | Met | `WormholePictures.tsx:187,194,259`; `WormholeExperiment.tsx:262-272`; caption `:381` says "only a marker" |
| A6 "Where the real picture comes from" | Met (spec) — **I did not re-read each caption's line**; to confirm in the draft pass |
| A7 introduction + controls note | Met | `:177`, `:303-305` |
| A9 tutor points to the marks by name, marks guesses only in the explanation | Met | `WormholeTutor.tsx:63-82, 123-127` |
| B Results: check-up (Table 1), steps (Table 2), searches (Table 3), "What this table tells us" notes, predictions beside results, no verdict | Met (read the headings and structure; not every note line) | `WormholeResults.tsx:60-255` |
| C captions: three-part look-fors (`look / means / matters`) shown only once their feature is drawn (stage-dependent) | Met (Picture 1 read; Pictures 2, 3 and Drawing A not read line by line) | `WormholePictures.tsx:303-335` |
| E Four Parts, colours, leads; Parts 2 and 3 appear when the first Run finishes | Met | `:206, :277, :337, :340` |

## Gaps
| # | Rule or standard | Now | Gap and what would fix it |
|---|---|---|---|
| **G1** | **Start over (rule of 2026-11-07): "always visible from the first screen, greyed out until there is something to clear and while a run plays"** | The button is drawn only `{recorded && ...}` (`WormholeExperiment.tsx:241-245`) and is **not** disabled while running | Show it from the start, disabled until a guess is chosen or a run exists, and disabled while a run plays. Small. |
| **G2** | **Prediction locked note** ("Your prediction is locked while you try other settings. To change it, press Start over.") | Guess buttons become disabled after Run (`:224`) but the page never says why | Add the one-line note after Run. Small. |
| **G3** | **"Words and formulas" box (rule of 2026-11-07): collapsed, every specialised term, formulas with a worked example** | None. Terms are an inline bullet list in the introduction (`:130-159`); no formulas are explained anywhere above Part 1 | Add a collapsed box above Part 1; list every term (incl. *flare-out*, *shape function*, *proper volume*, *dyn/cm²*, *pascal*, *Kruskal*, *Planck*, *qubit*, *null energy condition*); formulas with worked numbers (b₀c²/G, tension c⁴/(8πG b₀²), Casimir −π²ħc/(720 d³)). **§12:** the mass and tension formulas would give away Prediction 2's answer and the Casimir shortfall, so they must be **withheld until after the run** (shown in Part 3 or after the tutor), as the GW1 pilot did. The introduction's "Some new words" line would name the entries. Medium wording. |
| **G4** | **"Want to know more?" — original paper or release for each result, and a plain page for each background idea** | Three NASA links before Part 1; eight papers after the run (arXiv/DOI) | The links before the run are fine and the papers are held back for §12. **Missing:** Einstein–Rosen 1935, Fuller–Wheeler 1962 and Morris–Thorne 1988 are named without links (publisher pages gave 403 on 2026-10-29); plain official pages for the Casimir effect / negative energy remain unfound (§29 rule 3(c) note is already on the page). Needs a fresh search and **fetching every link before approval**. |
| **G5** | **Gravity 7 standard: a long, illustrated introduction with credited public images** | Text only, plus the page's own labelled drawings | Candidates to look for (none fetched yet, so none verified): a NASA/ESA black-hole or gravitational-lensing image for the "curved space" idea; an official picture or video for LIGO/Virgo/KAGRA events (GW150914, GW231123); a photograph or diagram of a Casimir-force measurement. Each needs licence and credit fetched first, and only free-licence/NASA images are embedded. Tell the owner to **restart the dev server** after images are added. |
| **G6** | **Gravity 7 standard: a field guide after the tutor's explanation** | The tutor ends at point 7 (`WormholeTutor.tsx:152-155`); nothing after it | A field guide (Gravity 7 has nine sections, each with links and one interactive element built from the physics module, plus a source note). Candidate sections: Einstein–Rosen 1935 (a particle model, not a tunnel); Fuller and Wheeler; Morris and Thorne ("a tool for teaching"); the null energy condition and what quantum inequalities (Ford and Roman) limit; the Casimir effect; echo searches; the 2022 quantum-processor "wormhole" and the later debate; "How to read a wormhole headline". Do not duplicate Evidence 2 (time travel): point forward to it. Large wording. |
| **G7** | **Tutor depth** | Seven points; items 5 and 7 admit that no source was read for the magnifying-glass comparison, the collapsing-bridge comparison or the 2022 description (spec Open f) | New tutor points could use sources I read in the draft pass. **Two Open items from the spec can only be closed if the papers are read:** (a) Morris–Thorne's shape and the "about one Jupiter" claim; (b) Fuller–Wheeler. I will try the Morris–Thorne text on a non-blocked mirror, and the Fuller–Wheeler paper. If either cannot be read, they stay in "Open", never linked. |
| **G8** | **An honest "Open" list on the page** | Tutor point 7 states what was not checked | Keep, and extend with whatever the new reading changes. |
| **G9** | **Cross-references / "What's next"** | Summary text in `src/App.tsx:332-349` | Recheck when new wording is added; no change expected. |

## Questions I would like decided (default in brackets)
1. **Scope.** Do the full Gravity 7 pass (G3 to G7) in one go, or split it: first the small fixes (G1, G2), then the Words box and links, then the images and field guide? [Split, in that order: smaller reviews.]
2. **Words box and §12.** Hold back the mass, tension and Casimir formulas until after the run? [Yes.]
3. **The mass formula.** The spec records two formulas (π/2 apart: 1.11 or 0.71 Jupiters). If the Morris–Thorne text can now be read, should the page follow the paper's own statement if it differs from the derivation? [Yes, but I report the difference before building.]
4. **Images.** Only fetched, free-licence or NASA/ESA images, each with its credit line and licence? [Yes.]
5. **Tutor wording.** Existing wording approved on 2026-10-29 stays unchanged; new points only appended? [Yes.]
6. **Process.** Draft wording first in `docs/audit/evidence-and-imagination/01-draft-wording.md`; no build until approved; spec, `DEVELOPMENT-STATE.md` and commits only after you have reviewed the finished page. [Yes.]

## Boundaries
- No change to the approved physics, the predictions, the pictures' numbers, the three tables or the existing tutor points.
- §12: nothing new before the explanation reveals the answers to Prediction 1 or 2.
- New numbers (if any) go in `wormholes.ts` with tests first.

## Not checked
No browser view (appearance, narrow width, keyboard). No tests, type check or build run. I read all four component files' structure and the tutor and experiment files in full, and Picture 1's caption and the Results headings; I did **not** read every line of Pictures 2 and 3, Drawing A's caption, the three results notes, the Table 1 reading cells, or the physics module and its tests. I read no external source this pass: every candidate link, image and paper above is **unverified** until fetched. I did not read `docs/PROJECT.md` or `AGENTS.md` beyond what `CLAUDE.md` quotes.
