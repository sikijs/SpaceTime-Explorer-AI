# Re-audit gap report: Cosmic Horizons Experiment 4 (Can the universe weigh a neutrino?)
Date: 2026-12-08 | Specification: `docs/experiments/cosmic-horizons/04-can-the-universe-weigh-a-neutrino.md` | Components: `src/components/NeutrinoMassExperiment.tsx` (1720 lines), `NeutrinoMassTutor.tsx` (237 lines) | Physics module: `src/physics/neutrinoMass.ts` | Status: read-only, nothing changed, no tests run

## Why a second audit
Experiment 4 was audited on 2026-11-03 (`6827361`, `8b8fefd`; first report `04-gap-report.md`) and met Rules A to E as they stood. The owner set further rules after that date: Start over always visible and the lock note (2026-11-07), links and words (2026-11-07), Gravity 7 as the standard (2026-11-28) and exciting introductions (2026-12-06). This report checks the page against those. It follows the re-audits of Experiments 1 to 3.

## Gaps
| # | Rule (date set) | Result | Evidence |
|---|---|---|---|
| 1 | Start over always visible, greyed out until there is something to clear and while a run plays (2026-11-07) | **Not met.** The button renders only when `status === 'complete'`. | `NeutrinoMassExperiment.tsx:672` |
| 2 | Locked-prediction note (2026-11-07) | **Not met.** No such text. | `:669` area |
| 3 | Introduction hooks and excites the learner (2026-12-06) | **Not met.** Opens with the status line and "The question. Can the whole universe, by the way it expands and clumps, tell us how much a neutrino weighs?", then "Where we left off" (a recap of Experiments 1 to 3). The hook that fits is the two sides measuring the *same particle*, one in a laboratory and one in the sky; it appears only in the second paragraph. | `:350`-`:366` |
| 4 | Gravity 7 standard: credited public images, a field guide after the tutor, a generous link list (2026-11-28) | **Not met.** No images and no field guide. The link list is already fairly full: nine plain pages before the run (Fermilab ×3, CERN, ESA ×2, NASA, DESI, KATRIN) and eight papers and DESI pages after the results. | `:556`-`:597`, `:1659`-`:1696` |
| 5 | Parts 2 to 4 appear after the first Run (2026-11-07) | **Met.** | `:1303`, `:1704` |
| 6 | Links and Words above Part 1 (2026-11-07) | **Met, by the owner's earlier design.** The words box is above Part 1; the papers and DESI pages are kept until after the results because their summaries state what the predictions ask (§12), and the introduction says so. | `:553`-`:555`, `:600` |
| 7 | "As of" dates | **Stale.** The status line and the links line say "as of October 2026". The tutor has no such date. | `:350`, `:555` |

## Other findings
- **A real error in the inverted-ordering floor (found by the source re-check, 2026-12-08).** NuFIT 6.0's Table 1 (read directly from arxiv.org/html/2410.05380) gives Δm²₂₁ = 7.49 × 10⁻⁵ eV², and Δm²₃ℓ = **+2.513** × 10⁻³ eV² for the normal ordering and **−2.484** × 10⁻³ eV² for the inverted ordering. The note under the table says Δm²₃ℓ ≡ Δm²₃₁ for the normal ordering and Δm²₃ℓ ≡ **Δm²₃₂** for the inverted ordering.
  - **Normal floor: correct.** √(7.49 × 10⁻⁵) + √(2.513 × 10⁻³) = **0.0588 eV**, which is what the module, its tests and the specification give.
  - **Inverted floor: the module treats the −2.484 as Δm²₃₁, but NuFIT tabulates it as Δm²₃₂.** With the lightest mass at zero, the two heavier masses are then √(2.484 × 10⁻³) = 0.04984 and √(2.484 × 10⁻³ − 7.49 × 10⁻⁵) = 0.04909, so the floor is **0.0989 eV**. The module's `oscillationFloor('inverted')` (`neutrinoMass.ts:40-43`) uses √|Δm²| + √(|Δm²| + Δm²₂₁) = **0.1004 eV**. The difference is about 1.5 percent. The specification's table row and rule (lines 83 and 99), the module comment and a test (`neutrinoMass.test.ts:126, 278`) all use the Δm²₃₁ form. DESI's papers say "0.10", which fits either.
  - **What it would touch if corrected:** the inverted-floor figure on Picture 3 and in Table 2, the "0.10 eV (about the inverted-ordering floor)" control option (it rounds to 0.10 either way), the room numbers for the inverted ordering, and the module's tests. The qualitative conclusion is unchanged: DESI's July 2026 ceiling (0.0592 eV) is far below the inverted floor either way.
  - **Under the owner's rule this is not changed silently.** It is a physics-number change, so it is the owner's decision (see below).
- **The specification's other source gaps stand.** Several general facts remain "Not checked" or search-summary only (the relic-neutrino counts, the typical energy, Ω_ν h² = Σm ÷ 93.14 eV). The module's comment on the gaps ("taken from a search result, not read at the paper's table") is now out of date for the **with-SK-atmospheric** column: the values 7.49 × 10⁻⁵, 2.513 × 10⁻³ and 2.484 × 10⁻³ match Table 1. (Without the SK-atmospheric data the paper gives 2.534 and −2.510.)
- **One link carries a notice.** The ESA BAO page (`sci.esa.int/web/euclid/-/46681`) says ESA's science pages are under review and not being updated (the page already tells the learner so).
- **A title and recap check (§12).** The title ("Can the Universe Weigh a Neutrino?") and the "What's next" line of Experiment 3's summary do not say what DESI found, and the introduction states that it leaves out DESI's limit and the "negative mass" statistics. I did not find a spoiler.

## Smaller points, not re-verified
- The DESI numbers (0.0642 eV for DESI DR2 + CMB in March 2025; 0.0592 eV for the July 2026 analysis; 0.163 eV with evolving dark energy), Planck's 0.12 eV, KATRIN's 0.45 eV and the "Negative neutrino mass or negative dark energy?" paper (arXiv:2605.21456) were checked in October and November and not re-read since.
- Worked moments in the three picture captions: not re-read this time.
- Tutor not read in full.

## Decisions for the owner
1. **Scope.** Items 1 and 2 first as one small step; items 3 and 4 later as separate steps, each with wording drafted and approved first. (Recommended.)
2. **Source re-check** (read-only) of the links and key numbers before any wording is drafted, including the NuFIT 6.0 mass-squared gaps at the paper's table and whether anything newer than DESI's July 2026 limit exists (KATRIN, Planck, ACT, SPT, Euclid, cosmology-versus-lab papers). (Recommended.)
3. **The inverted floor (0.1004 → 0.0989 eV):** the re-check found it (above). Options: (a) correct the module, its tests and the specification to the Δm²₃₂ form, with a note of the change (recommended: it follows the source's own definition, and nothing qualitative changes); (b) leave it and record the difference. **Not changed; waiting for the owner.**
4. **Save this report:** done.

## Not checked
The page in a browser, the tutor in full, the picture captions, narrow widths, other browsers, keyboard use.
