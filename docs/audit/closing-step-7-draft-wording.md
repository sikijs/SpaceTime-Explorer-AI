# Draft wording: the closing step of Step 7 (the Evidence and Imagination group blurb and the Frontier recap)
Date: 2026-12-13 | Status: **BUILT and approved by the owner on 2026-12-15 (CLAUDE.md §28.1): the Evidence and Imagination blurb in `src/App.tsx` and the Frontier recap's opening paragraph in `src/components/FrontierRecap.tsx` now say "December 2026", with a render test in `FrontierRecap.test.tsx`.** Was: draft for the owner's approval. Written after Step 7g, because the Step 7a to 7g gap reports said the group blurb "waits for the end of Step 7".

## What was checked (and what turned out different from what I said earlier)
- **The Evidence and Imagination group has one blurb and no separate group recap.** My earlier message called "the group blurb and recap" a pair in `App.tsx`; the repository has only the blurb (`groupOverviews` in `src/App.tsx`, line 161). The recap in the plan is the **Cosmic Horizons "Frontier recap"** (`src/components/FrontierRecap.tsx`, with its claims in `src/physics/frontierRecap.ts`), which quotes figures from experiments the December re-audits changed. The Evidence and Imagination group's closing pages are its seven chapter summaries ("What you learned / What's next"), which each re-audit already checked, and the last chapter's "What's next", which points to Cosmic Horizons (still correct: its first experiment is the two disagreeing expansion-rate measurements).
- **All seven Evidence and Imagination pages now say "Status as of December 2026"** (checked by search on 13 December 2026). Only the blurb still says October.
- **The Frontier recap has one clear error:** its opening paragraph says everything is "as of November 2026", while its section 4 says "as of December 2026".

## 1. The Evidence and Imagination blurb (`groupOverviews`, `src/App.tsx:161`)
**Now:** "This group asks what has been tested in relativity and cosmology and what has not: real measurements of effects the theories predict, and ideas that the mathematics allows but that nobody has seen. Each experiment says how settled its result is, as of October 2026."

**Default (the one-word change):** "…Each experiment says how settled its result is, as of December 2026."

**Alternative (adds what the re-audits added; for the owner to choose):** "…Each experiment says how settled its result is, as of December 2026, and says which of its sources were read in full and which only as summaries."

*Why the alternative is offered:* the re-audits made each page say how its sources were read; the blurb does not say so. *Why the default is recommended:* it changes only what is stale, and the page-level statements already carry the detail.

## 2. The Frontier recap (`src/components/FrontierRecap.tsx`)
### 2.1 Fix the opening date (line 50 to 51)
**Now:** "…every number below is one you have already seen, and everything is "as of November 2026"."
**Default:** "…every number below is one you have already seen, and everything is "as of December 2026"."
It then agrees with section 4 of the same page.

### 2.2 Section 4's sentence about the experiments' own dates (line 127)
**Now:** "Each experiment's own page carries its own date ("as of October", "November" or "December 2026"), the month its sources were last checked."
**Default: no change.** It is still true of the Cosmic Horizons pages not yet re-audited (1 to 11 and 13), which keep their October or November dates.

### 2.3 Claims whose wording the December re-audits may have outdated (the owner decides each; none is changed by default)
The recap's figures are read from each experiment's module, so numbers that changed in a re-audit follow automatically (Experiment 20's 222 Suns, Experiment 24's orbit). The claim **wording** is typed in `frontierRecap.ts` and is not tied to the re-audits. These four may now be incomplete:
| Experiment (learner's number) | Recap claim now | What the re-audit found | Suggested change |
|---|---|---|---|
| **12 (Betelgeuse's companion)** | "Strong evidence: Betelgeuse has a companion" and "Open: the companion's mass and nature" | ESO's 28 July 2026 release (about two to three Suns, "the strongest evidence yet", a second look still needed); the page now gives the mass as four claims | Leave "Strong evidence", and let "Open" read "the companion's mass and nature (ESO's July 2026 release gives about two to three Suns; a second look is still needed)". |
| **14 (the double detonation)** | "Contested: a 2025 paper reads the two shells of calcium in the remnant another way" | The page's status now covers the same team's August 2026 companion paper and Soker's August 2026 reply | "…a 2025 paper, and a reply in August 2026, read the two shells of calcium another way". |
| **19 (the ringing, learner's 18)** | one claim, "Strong evidence: the main tone … matches" | A second tone is claimed at 86.2 percent (after version 2 of the paper, published) and a 19 November 2026 paper questions it | An added **Contested** claim: "Whether a second, fainter tone is also there: a 2026 analysis says so and a November 2026 paper questions it". (A new claim; adds one to the Contested count.) |
| **25 (Andromeda, learner's 24)** | already says Gaia's Data Release 4 came out on 2 December 2026 | the page's re-audit of 12 December added exactly this | **No change** (already current). |

*Not suggested:* anything about Experiments 15, 17, 18, 20, 21, 22, 23 or 24; their re-audit changes were to sources, pictures and field guides and not to what the recap claims.

## 3. Things noticed and not drafted (outside this step)
- **Two Cosmology pages still say "as of November 2026":** Gravitational lensing and The age of the universe. They belong to a different group and were not in the Step 7 list.
- **A recap for Evidence and Imagination** does not exist and was not proposed in the group's proposal as a requirement (its proposal says the Frontier recap and the Conclusion page "follow" and left the group's overview sentence undecided). Not drafted.

## Questions for the owner (defaults in italics)
1. **The blurb:** *change the date only.* Alternative: the longer sentence above.
2. **The recap's opening date:** *change "November" to "December".*
3. **The three claim wordings** (Experiments 12, 14, 19): *leave them unchanged* (they are the owner's approved wording, and the recap's test suite checks the claim counts). Say "change 12", "change 14" or "change 19" for any you want.
4. **Verification** if you approve a change: the recap's tests, the type check and the build, and a look in Chrome at the recap and the group's blurb.
