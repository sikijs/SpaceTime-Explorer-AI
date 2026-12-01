# Gap report: Black Holes Experiment 10 (Hawking radiation: does a black hole slowly disappear?), added detail (Gravity 7 standard)
Date: 2026-12-01 | Status: **Done: "all defaults" answered 2026-12-01 (twice), built and tested the same day, documents and commits at the owner's request (see `10-enrichment-draft-wording.md` and "Added detail" in the specification). Differences from this draft are listed there: no new words-box entry (one existed), a tidied last sentence in point 9, and the age shown as 1.38 × 10¹⁰.** Was: Step 1 only. Nothing is built, no tests were run, no wording is drafted. Pattern: Black Holes 1 to 9's added-detail passes (`01-` to `09-enrichment-*.md`). Its main audit (2026-11-19) is finished (`10-gap-report.md`, `10-draft-wording.md`). I took "audit exp 10 of black holes" to mean this pass. Tell me if you meant a re-audit.

## What is already met (read from the specification's Audit Update, the tutor file and the introduction's text from "Where this idea comes from" to the end; not by viewing the page)
Four Parts with one Run on a 10-Suns black hole; an introduction with four figures (three drawn for the page, and the two EHT photographs with credit after the first Run); a dated "As of November 2026" list; a laboratory-copies section; a "Want to know more?" list (three before the run, five after); the shared words box; three guesses with white marks on the thermometer, the heat picture and the lifetime graph (with a zoom panel); Pictures 4 to 6 in Part 2; a check-up against NASA's and Hawking's published figures; Tables 2 and 3 with notes; a search block on tiny black holes (NASA, KM3NeT, two papers); and a tutor with three questions and an eight-point explanation. This pass does not touch any of that unless you say so.

## Gaps against the standard
| # | Gap | Now | Standard, and what I found |
|---|---|---|---|
| G1 | **Images** | Three drawings and the EHT pair. | **Add none (default).** Same default as Black Holes 9. |
| G2 | **Tutor: no "how sure" point and no "where next" point** | Point 7 says what is settled; point 8 gives the limits. The tutor ends there, with nothing after it for a learner who wants more. | Candidates: (9) **How sure are the numbers?** Point 8 says the times are "good to within a few times". The reason is the greybody factor. Page's 1976 calculation (his Caltech thesis is on the search results) refined the simple formula, and the page's "5120π" form is the simplest one. Also: Hawking's own 1974 abstract gives rounder figures that differ from this page's (already in the check-up). (10) **What is still open, and where next?** The information paradox in one plain paragraph. The "memory burden" idea, which the 2026 search snippets say could slow evaporation and so loosen limits on primordial black holes. Then the group's next page, Black Holes 11 (how a *fed* black hole can outshine a galaxy). **Traps:** teach neither the paradox's solutions nor memory burden beyond one sentence each; do not teach Black Holes 11. |
| G3 | **Formulas** | Still not checked at Hawking 1975 or a textbook (the spec's Decision 9, open since 2026-10-12). | Not closed by this pass's searches. Page 1976's thesis exists as a PDF; **I have not read it.** Reading it is the way to narrow Decision 9. Offered as a decision below. |
| G4 | **Links after the tutor** | Five links after the run; none after the explanation. | Add a short "Going further" list. Candidates **from search results only, none fetched**: Page 1976 (Caltech thesis); the 2026 *Physical Review D* and arXiv papers on evaporating primordial black holes and reionization; a plain page on the information paradox. **No plain official page** (NASA, ESA, CERN or an institute) came back for the paradox. The results were Universe Today, *Scientific American*, *Sky at Night* and *Plus* magazines, so §29 rule 3(c) applies unless a fetch finds one. |
| G5 | **News block is dated November 2026** | "As of November 2026" in the introduction; the search block in Part 3 has its own date. | Re-date to December 2026 **only after re-reading** the sources behind it. The memory-burden papers are new, but I have only seen snippets of them. |
| G6 | **Figures to re-read** | NASA Goddard's "one ten-millionth of a degree", Hawking 1974's abstract, the *Nature* 1 July 2026 quotation, KM3NeT and the two papers on it. | Not re-read this pass. Do this at draft time. |
| G7 | **Guide** | None. | **Leave.** |
| G8 | **Browser check was partial** | 2026-11-19 log: Part 1, one Part 2 run, the tutor and the top of Part 3 were seen. Tables 1 to 3, the EHT photos, the search block, the words box and the links were not. | After any build, view as much as possible and say what was not seen. |
| G9 | **No deliberate-break record for the existing physics** | The Audit Update says none was recorded; 43 physics tests, 28 render tests. | Deliberate breaks on **new** code only (default). |

## Findings to put to the owner (read-only, not changed)
1. **The tutor's point 6 calls 1.73 × 10¹¹ kg "the mass of a small mountain"**, while the mountain-sized preset is 10¹² kg, six times more. This has been open since 2026-10-12. A one-line fix is possible; it is approved wording, so I will not change it unless you say so.
2. **"About 0.6 of the Moon's mass"** is typed in the introduction and the tutor from memory; no module defines the Moon's mass. It could come from the module with a tested constant.
3. **The group's tutors point forward.** Black Holes 9's point 10 says Black Holes 10 is the other end of the story; a "where next" point here would point to Black Holes 11, which exists.
4. **Overlap.** Black Holes 9 owns how a black hole forms; 11 owns feeding and the quasar. New points name them and do not teach them.
5. **The specification has no "Added detail" section yet.**
6. **Sign-off.** The Audit Update says you have not reviewed the finished page as a whole.

## Boundaries
- **§12:** nothing before the run may give guess 1 (smaller is hotter), guess 2 (the direction) or guess 3 (the cube law). The new tutor points sit after the explanation, as now.
- No physics changes. The 43 tests and the model's numbers stay. Any new published number goes in as a small tested function.
- The approved wording stays unless you say otherwise.

## Proposed content (Step 2, drafted only after your answers)
1. **Tutor:** points 9 and 10 as in G2, after "8. The honest limits".
2. **Sources:** every source fetched and read first. Anything unread is left off the page and recorded under "Open".
3. **Links:** a short "Going further" list after the explanation (G4), with the paradox gap recorded if no plain official page is found.
4. **News:** re-dated only if the sources are re-read (G5, G6).
5. **Picture:** none. **Physics module:** none expected.

## Decisions needed from the owner ("all defaults" is a valid answer)
1. **Which pass.** This added-detail pass (*assumed*), or a re-audit.
2. **Image (G1).** Add none (*default*).
3. **Tutor additions (G2).** Add points 9 and 10 (*recommended*).
4. **Formulas (G3).** Read Page's 1976 thesis (and, if reachable, Hawking 1975) to narrow Decision 9 (*recommended*), or leave it open.
5. **Links after the tutor (G4).** A "Going further" list of two to four pages I have fetched and read (*recommended*).
6. **News (G5, G6).** Re-read the sources and re-date to December 2026 only if they hold (*recommended*).
7. **Finding 1 (small mountain).** Leave it and record it (*default*), or let the draft offer a one-line fix.
8. **Finding 2 (Moon's mass).** Leave it (*default*), or move it to the module as a tested constant.
9. **Existing physics tests (G9).** Deliberate breaks on new code only (*default*).
10. **Scope and pace.** Tutor, links, news and sources only; draft, your approval, build, your review; specification, status file and commits only after you have reviewed the page (*recommended*).

## Not checked
No browser view; no tests run; nothing in the code was changed. **Every external finding above is from search-result snippets only. I fetched no page.** Page 1976, the memory-burden papers and the 2026 reionization papers were not opened. I did not read the Results or Pictures files, the specification's sections above its Audit Update beyond the first read, or the introduction's text before "Where this idea comes from". I did not check whether the "small mountain" and "0.6 of the Moon" wording is still as I saw it in the tutor and introduction beyond those two files.
