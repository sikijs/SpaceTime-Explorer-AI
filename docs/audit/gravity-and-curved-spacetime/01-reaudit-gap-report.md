# Re-audit gap report: Gravity and Curved Spacetime Experiment 1 (The Equivalence Principle)
Date: 2026-12-12 | Specification: `docs/experiments/gravity-and-curved-spacetime/01-equivalence-principle.md` | Components: `src/components/EquivalencePrincipleExperiment.tsx` (1,113 lines), `EquivalencePrincipleTutor.tsx` (193) and `EquivalencePrincipleExperiment.test.tsx` | Physics module: `src/physics/equivalencePrincipleExperiment.ts` (+ `.test.ts`, 26 tests) | Status: read-only. Nothing was changed. Not yet checked in a browser, and no source was re-fetched (that is the next step, the source re-check).

Asked for by the owner on 2026-12-12 ("all defaults, do the full re-audit cycle"), after the Step 6 report found that Gravity 1 had an added-detail build (`83f8589`, 2026-11-26) that no document records. The cycle is: this gap report, a source re-check, draft wording, and a build, with the owner's approval after each, as for the Cosmic Horizons re-audits.

## What is already in place (so it is not redone)
- **The 2026-11-11 audit** (`01-gap-report.md`, `01-draft-wording.md`, the specification's "Audit Update"): four Parts, white guess marker, "Where the real picture comes from" lines, three-part captions, Drawing A, Start over, tutor that marks the guess. Committed (`d86455c` to `a6f24b0`).
- **The 2026-11-26 added detail** (`83f8589`): tutor point 3 ("The same idea, the other way round: free fall"), NASA's water-bubble photograph with a three-part caption and credit, two NASA microgravity links after the tutor, and black cabin boxes with a bright ball and lighter arrow colours. Not recorded in the specification, `DEVELOPMENT-STATE.md` or the tracker.

## Gaps against the rules in force
| # | Rule (date set) | Result | Evidence |
|---|---|---|---|
| 1 | Start over always visible, greyed out until there is something to clear and while the ball falls (2026-11-07) | **Met as built.** `hasAnythingToClear` and `startOverDisabled` drive a button that is always rendered; the test "Start over is greyed out at rest" passes. To be seen in a browser. | `EquivalencePrincipleExperiment.tsx:697`-`698`, `:872`-`:886`; test `:53` |
| 2 | Locked-prediction note (2026-11-07) | **Met.** "Your prediction is locked while you try other accelerations. To change it, press Start over." | `:854`-`:858` |
| 3 | Parts 2 to 4 after the first Run (2026-11-07) | **Met as built** (`part1Done &&`). Part 4 also waits for a submitted prediction. | `:931`, `:1050`, `:1079` |
| 4 | Links and Words above Part 1, no Part heading (2026-11-07) | **Met, with one link before the run.** One plain page (NASA Glenn) is listed before Part 1; six more are held until after the tutor, because they say the answer. The "Words and formulas" box is collapsed above Part 1. | `:114`-`:121`, `:806`-`:821` |
| 5 | Introduction hooks and excites the learner (2026-12-06) | **Not met.** It opens "The question. Imagine you're sealed inside a windowless cabin…", a fair setup but not a hook, and it is followed by seven more paragraphs before Part 1. The topic has strong hooks (see Decision 3), but the introduction's own question is the same one the learner is asked to predict, so a hook must not answer it (§12). | `:741`-`:742` |
| 6 | Gravity 7 standard: credited public pictures, per-picture captions, a generous link list, a field guide after the tutor (2026-11-28) | **Not met.** One credited photograph (NASA, in the tutor), none in the introduction (kept out on purpose: a free-fall picture shows the answer's cousin, §12). One link before the run, six after: fewer than Gravity 7. **No field guide** (`ls src/components` has no `EquivalencePrincipleFieldGuide.tsx`). | `EquivalencePrincipleTutor.tsx:65`-`:86`; `EquivalencePrincipleExperiment.tsx:114`-`:166` |
| 7 | Source and date currency | **Not re-checked.** The links say "Checked on 11 November 2026" (NASA pages 26 November). The one "as of" claim is the MICROSCOPE result "as of the 2022 paper". A newer result, a changed NASA page (the NASA STEM page is listed as "updated 18 November 2026") or a dead link is possible. | `:808`-`:810`, `:1095`-`:1099` |
| 8 | Specification and the build agree (§3, §28.2) | **Not met.** Decision 5 of the specification says "stays strictly to the ball-drop comparison; no mention of orbit, weightlessness, or free fall as a separate idea. Confirmed." The built tutor point 3 is about exactly that (the space station, free fall, orbit at 17,500 mph, "weighs about 90 pounds"). The specification's tutor description (explanation points 1 to 3) also omits the added points. See Decision 1. | spec `:214`; `Tutor.tsx:52`-`:64` |
| 9 | The records agree with the code | **Not met.** `DEVELOPMENT-STATE.md` row 1 (Gravity) and `docs/audit/PROGRESS.md` row "Gravity 1" do not mention `83f8589`. The draft `01-enrichment-draft-wording.md` still says "DRAFT… Nothing here is built" and leaves four owner questions open (see "The added-detail draft against the build"). | |
| 10 | Rules A and B (predictions and results) | **Met as built** per the Audit Update. Part 3 has no check-up or setting-following table, by decision (both cabins' numbers come from one call, so a table would compare a number with itself). Not re-read line by line. | spec "Audit Update" |
| 11 | Rule C (labelled diagrams, three-part captions) | **Met as built** per the Audit Update. Two captions (Part 1 graph, Drawing A) and the new photograph's caption have the three parts. The cabin pictures carry their own note, not a "How to read" caption. Not re-read. | |
| 12 | Render tests | **Present.** 17 tests plus one for the free-fall point. No test for the cabin colours added in `83f8589`, which are cosmetic. | `EquivalencePrincipleExperiment.test.tsx` |

## The added-detail draft against the build
`01-enrichment-draft-wording.md` (2026-11-26) asked the owner four things. The build answered them without a recorded reply:
| Draft question | What was built | Recorded approval? |
|---|---|---|
| Owner decision 1: keep or cut "in free fall, gravity can seem to disappear" | **Cut.** The sentence is not in the tutor. | Not recorded. |
| Owner decision 2: name the astronaut in the caption | **Named** ("NASA astronaut Karen Nyberg"). The draft noted the NASA record spells her name "Nyberger". | Not recorded. |
| Embed the photograph or link only | **Embedded** (one 83 KB file in `public/images/gravity-equivalence/`). | Not recorded. |
| ESA, CNES and "Cabin B from outside" extras | **Not built.** | Not applicable. |
| (not in the draft) black cabin boxes, bright cyan ball, lighter arrow colours, lighter label colours | **Built** in the same commit; the draft says it changes no drawing. | Not recorded. |
| NASA media guidelines "re-read before building" | **Unrecorded** whether done. | Not recorded. |

I cannot tell from the repository whether the owner approved these choices in conversation. Decision 2 asks the owner to say.

## Other findings (not rule failures)
- **A physics claim in the new photograph's caption needs a source check.** The caption says "Nothing presses the water against a floor, so it keeps its round shape and hangs there." A water bubble's round shape comes from **surface tension**; what free fall removes is the weight that would flatten it. The sentence as written can be read as "no floor causes the round shape". CLAUDE.md §8 (no invented physics) means the re-check should fix this, using a plain source.
- **The tutor's free-fall numbers rest on two NASA pages** read by a helper (about 90 percent; 100 pounds becomes about 90; 17,500 miles an hour; 88.8 percent at about 250 miles). The two pages quote slightly different heights. The re-check should read both and, where practical, check the 89 to 90 percent against the module's own relation (g at the station's height from GM/r², which needs a new tested function if it is shown).
- **The introduction asks the predicted question.** The introduction's question and the learner's prediction are the same ("could you tell… whether your cabin is sitting still on a planet, or racing through empty space with a rocket?"). It was approved on 2026-11-11 and is borderline under §12; noted in the 2026-11-26 draft. A hook should not make it worse.
- **The introduction is long and abstract before any picture or action.** It has nine paragraphs and a list before Part 1. A hook and a picture would help, but each added paragraph lengthens it. Part of the length is the "How this page is laid out" and "Your guess and the real pictures" paragraphs, which §14 requires.
- **Words box.** Terms used only after the tutor (free fall, orbit, weight, surface tension if kept) are defined inline in the tutor, not in the box, because the box is open from the start (§12). Entries shown after the explanation (as in Evidence and Imagination 4) are an option.
- **Source gaps carried over** (§29 rule 3(c)): no plain ESA or CNES page for MICROSCOPE (the 2026-11-11 search found none; an ESA and a NASA "What is gravity?" page returned 404, and no CNES or ESA MICROSCOPE page was tried); no plain official page for Einstein's "happiest thought"; the MICROSCOPE paper read as an abstract page only. The search is to be repeated.
- **Overlap.** Gravity 2 (gravitational time dilation), 3 (tidal effects) and 4 (curved spacetime) come next, and Gravity 3 reads the equivalence principle's limits ("a large enough cabin can tell"). A field guide here should point forward to them and not teach tides or curvature (the specification's Success Criterion 5).
- **Chapter summary and "What's next"** (`src/App.tsx`, the Gravity 1 entry): not re-read. Both should be rechecked after any change.
- **Not checked in a browser** at any width since the 2026-11-26 build (the draft says the same), including the new photograph and the black cabin boxes.

## What a field guide could hold (a proposal, in the Gravity 7 pattern, after the tutor)
Everything below sits after the tutor's explanation so that nothing is revealed early (§12). None of it is drafted yet.
1. **A myth quiz:** "There is no gravity in space", "heavier objects fall faster", "a rocket's push and gravity feel different inside a sealed room", each with a plain answer and its source.
2. **How much gravity is there up there?** A height slider from the ground to the Moon, giving the pull as a share of Earth's surface value (about 89 percent at the station's height). It needs a new, tested module function; the NASA numbers become the check.
3. **A real fall on the Moon:** NASA's Apollo 15 hammer-and-feather drop (a public NASA page is already linked). A picture only if its licence is clear.
4. **The test that matters:** what MICROSCOPE did, in plain words, with the real number (1 part in 10^15) and how sure it is. Needs the paper's full text and a CNES or ESA page if one exists.
5. **A timeline:** Galileo, Newton, Eötvös, Einstein 1907, Apollo 15 1971, MICROSCOPE 2022, each dated from a read source.
6. **How sure are we?** What the equivalence principle has been tested to, what it has not (very large cabins: tides, which Gravity 3 takes up), and where the tests are still being improved.
7. **Where this goes next:** a pointer to Gravity 2, 3 and 4, without teaching them.

## Decisions for the owner (the defaults, used if the owner answers "all defaults")
1. **Specification Decision 5 versus the built free-fall point.** Default: the free-fall point stays, because it comes after the explanation and does not reveal the prediction's answer; the specification's Decision 5 and tutor description are updated to say "free fall appears in the tutor's explanation, after the guess and the run" (wording drafted for approval, §28.2). *Alternative:* remove tutor point 3, the photograph and the two links.
2. **The unrecorded choices in `83f8589`** (astronaut named, photograph embedded, "gravity can seem to disappear" cut, black cabin boxes). Default: record them as the built state, and ask the owner once whether they were approved and wish to keep them.
3. **A hook.** Default: add an opening hook that raises the puzzle without answering it, written as in the Cosmic Horizons re-audits and checked for §12 against both predictions. Einstein's "happiest thought" is used only if a plain, readable source is found in the re-check; otherwise the hook is built from the sealed-cabin puzzle alone.
4. **Pictures.** Default: no new picture in the introduction (it would show the answer's cousin); credited pictures go in the field guide and after the tutor. Candidates (none fetched, so no licence known): NASA's Apollo 15 hammer-and-feather frame, NASA's image of astronauts floating, ESA's parabolic-flight picture, CNES's MICROSCOPE satellite image. Each is read for its licence before use.
5. **A field guide after the tutor** with the sections above (1 to 7). Default: yes, as proposed. The slider (section 2) needs a new tested module function; the rest need no new physics.
6. **"Cabin B seen from outside"** (the spec's Option A). Default: not built; the owner chose Option B on 2026-11-11 and this stays a possible later extra.
7. **Links.** Default: add, for each background idea the page explains, at least one plain official page (g and free fall: NASA Glenn, two NASA microgravity pages, already linked; the equivalence principle: Einstein Online; the real test: an ESA or CNES page if found; Apollo 15: NASA's page), keep the ones that say the answer after the tutor, and re-fetch every link before the wording is approved.
8. **The tutor.** Default: keep the 2026-11-11 steps; fix the photograph caption's surface-tension sentence; add at most one or two points (how sure we are; where next), each with its numbers from the module.
9. **Records.** Default: after the build, update the specification (with the owner's approval), `DEVELOPMENT-STATE.md` and the tracker, listing `83f8589` and the new commits.

## Smaller points, not re-verified
- The worked numbers in the two captions (1g gives 0.64 s for a 2 m fall) and the module's numbers beyond the 26 tests.
- The "Words and formulas" entries, the Part leads, and the tutor's first three prompts.
- The page at narrow widths and in dark mode.

## What was and was not checked in this report
- **Read in full:** the introduction, Parts 1 to 4 and the links in `EquivalencePrincipleExperiment.tsx`; the tutor; the specification's Audit Update, decisions and source table; the added-detail draft; the commit `83f8589`.
- **Not read:** the physics module's code (only its test file's titles and the specification's description of it), the Words box entries line by line, the two captions' full text.
- **Not done:** any browser view; any source fetch; any change to the code or the documents.
