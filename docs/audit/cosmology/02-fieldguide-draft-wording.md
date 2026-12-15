# Draft wording: Cosmology Experiment 2, opening hook and field guide ("the Big Bang field guide")
Date: 2026-12-15 | Status: **BUILT on 2026-12-15 on the owner's "all defaults" and approval of the draft; committed (code) `988a8a7`; specification and `PROGRESS.md` updated at the owner's "update specs and commit". Not yet approved line by line on the finished page (§28.1).** Owner answered "all defaults" to the Step 1 gap report: hook (a) if a source is read, otherwise (b); seven-section field guide with an H0 trial slider; our own drawing, no copied image; few new links, each read first; draft, approval, physics, interface, review, then spec and commit.

## 1. The opening hook (introduction)
**Placement:** a callout above "The question", amber bar, larger text, before any definition. **Heading:** "The most famous name in science, and the wrong one".
**Text:** "In 1949 a voice on BBC radio used two plain words for the idea that the universe had a beginning: 'big bang'. NASA's history page says the man who said it, the astronomer Fred Hoyle, 'was no fan' of that kind of universe. The name stuck anyway. Today NASA's John Mather, a Nobel laureate, calls it 'a really misleading name for the expanding universe that we see.' So what did the universe really do? You can test one famous way of finding out, in a few minutes: guess first, then watch three galaxies run backward in time."
**Hook choice:** (a) was possible because NASA's Cosmic Times page was read in full. It gives the BBC broadcast and 1949, and Hoyle "no fan". It does **not** say he meant it as an insult, so the hook does not say so.
**Spoiler rule (§12):** it answers neither prediction and prints no Hubble time; a render test checks it for "longer", "shorter", "same", "13.97", "Hubble time". It prints no age (the page's question already does, which is allowed).

## 2. The field guide: what it adds and what it leaves alone
- **Adds** "The Big Bang field guide" after the tutor's explanation (after its links), rendered inside the tutor, so nothing is given away before the guesses.
- **Leaves alone:** Parts 1 to 3, words box, link lists, tutor points 0 to 7, the rule 1 ÷ H0 and every earlier number.
- **Does not repeat** tutor point 6 (how the real age was measured) or point 7 (Hubble's 1929 constant giving 1.96 billion years); it points to them.
- **Physics module (tested):** a small `hubbleTimeTrial(h0)` giving the Hubble time in billions of years and its gap to 13.8 (wraps `hubbleTimeYearsForH0` and `relativeGapToMeasuredAge`); `ageRuler()` returning the four marked values and a log position for each; (the draft's `BIG_BANG_TIMELINE` constant was not built: the timeline is NASA's text). Existing: `hubbleTimeYearsForH0`, `hubble1929AgeFacts`, `GLOW_FACTS`, `glowCooling`. No new physics: a division and a list.

## 3. Where each claim comes from (read status, 2026-12-15)
| # | Source | What it gives | Read | Notes |
|---|---|---|---|---|
| S1 | NASA Goddard, Cosmic Times, "Sidebar: Hoyle Scoffs at 'Big Bang' Universe Theory" (page updated 8 Dec 2017) | "He coined the term 'Big Bang' on a BBC radio broadcast of The Nature of Things in 1949." "Hoyle was no fan of the 'evolutionary' model of the universe." "Attempts have been made to rename it, since it mistakenly leaves the impression that the universe started with an explosion." "The term took about another decade to really catch on." | **Raw text, whole page** (by a helper) | No month, no "The Listener", no word "insult". |
| S2 | NASA Science, "A Short Q&A with Nobel Laureate Dr. John Mather" (updated 20 Feb 2026) | "a really misleading name"; "The universe doesn't have a center. The Big Bang happened everywhere at once and was a process happening in time, not a point in time."; "No, the Big Bang itself is not something we can see."; 380,000 years after the expansion began 13.8 billion years ago | **Raw text, whole page** | Already linked. |
| S3 | NASA Science, "Cosmic History" (updated 12 Aug 2026) | one second: about 10 billion °C; minutes: hydrogen, helium, traces of lithium and beryllium; after five minutes most helium formed; about 380,000 years: atoms form (recombination), the glow; "For the next 200 million years the universe remained dark"; at 1 billion years stars and galaxies had made the universe transparent; "Scientists aren't sure what came before inflation or what powered it."; defines the big bang as "When cosmic inflation stopped, the energy driving it transferred to matter and light" | **Raw text, whole page** | Already linked. Its definition differs from Mather's (section 7 below). |
| S4 | NASA Webb, "Early Universe" | first galaxies about 280 million years after the big bang (a redshift record) | **First 39,405 of 68,893 characters raw; the rest a summary** | Used only for "we do not know exactly when or how the first stars formed", which is in the raw part. |
| S5 | Nature (d41586-024-00894-z), St John's College Cambridge exhibition, arXiv 2512.09950 | the date 28 March 1949, The Listener | **Not read** (login redirect; 404; PDF unreadable) | **Not used.** Search snippets only. Gap recorded. |

**Gaps, per §29 rule 3(c) (searched 2026-12-15):** no plain official page for the horizon problem or for "younger than the Earth" (unchanged); the exact date of Hoyle's broadcast and whether he meant it as a joke are not on any page read, so the page says neither.

## 4. The guide
Heading "The Big Bang field guide", seven sections, each with its links beside it.

**(1) Myth, fact or mystery.** A five-row table:
| Idea | Verdict | Plain reading |
|---|---|---|
| "It was an explosion in one place" | Myth | NASA's history page calls the explosion idea a "misconception"; Mather: it "happened everywhere at once". |
| "The universe has a centre" | Myth | Mather: "The universe doesn't have a center." Galaxies move away from each other, not from a central point. |
| "13.8 billion years comes from running Hubble's Law backward" | Not quite | This page's steady-speed run gives about 14.0, close but not the real method (tutor point 6). |
| "We can see the Big Bang itself" | No | Mather: "the Big Bang itself is not something we can see." The oldest light we see is the glow from about 380,000 years. |
| "We know what happened at time zero" | Mystery | NASA: "Scientists aren't sure what came before inflation or what powered it." |

**(2) Our own picture: four "answers" on one ruler** (own drawing, no copied image). A log ruler in billions of years from 1 to 30. Four labelled marks: Hubble's 1929 constant on this page's rule, **1.96**; the measured age, **13.8** (NASA, others' measurement); this page's answer at 70, **13.97**; the published constant range 73.04 to 67.4, drawn as a band **13.39 to 14.51**. Caption: how to read, a worked moment (1 ÷ 70 → 13.97; 1 ÷ 500 → 1.96, the ratio 7.1), three-part look-fors (Look at / What it means / Why it matters), and "Where the real picture comes from" (measured by others: 13.8; calculated here: the other three).

**(3) A trial slider: the constant and the time.** H0 from 40 to 110 km/s per Mpc, starting at 70 (13.97 billion years, 1.2 percent more than 13.8). Example read-outs: 40 → 24.4; 50 → 19.6; 60 → 16.3; 67.4 → 14.5; 73.04 → 13.4; 100 → 9.8. Marked "trial values; the real universe is not like these". A daily-life line: a faster car makes the same trip in less time.

**(4) Where the name came from.** "A radio broadcast in 1949 by Fred Hoyle, who NASA says was no fan of the model. NASA says it took about another decade to catch on, and that attempts have been made to rename it because it leaves the impression of an explosion." It says nothing about his intent. Link: NASA Cosmic Times (new).

**(5) A timeline** from NASA's Cosmic History: inflation; one second (about 10 billion °C); minutes (hydrogen, helium, traces of lithium and beryllium); about 380,000 years (the glow, the "baby picture", pointer to Cosmology 3); about 200 million years of darkness; 1 billion years (a transparent universe). Marked "NASA's account; times are rounded". No date for the first stars (NASA gives none: "We don't know exactly when or how").

**(6) How sure are we?** Sure: the universe is expanding and the glow exists. Fairly sure: about 13.8 billion years (published range 13.39 to 14.51 for the constants alone). Not sure: what came before inflation or what powered it; when and how the first stars formed.

**(7) Where the sources differ.** (i) NASA's Cosmic History defines "the big bang" as the end of inflation; Mather says it was "a process happening in time, not a point in time"; NASA's Hubble page calls the start "a point". (ii) NASA/JPL says 370,000 years where ESA says 380,000 (the page keeps ESA's and NASA's 380,000). (iii) Cosmic History puts inflation "around 13.8 billion years ago"; the 13.8 is rounded.

**Links in the guide:** one new (NASA Cosmic Times, S1, read); the others already on the page (S2, S3).

## 5. Open
- S5 not read, not used. Web quotations should be re-checked in a browser. I read pages through helpers; the agent viewed nothing yet. No image, so no dev-server restart needed.
- **Questions for the owner:** (1) approve the hook's wording? (2) the myth row "Not quite" for the 13.8 claim, or "Mystery/Myth"? (3) is one new link enough?

## 6. As built (2026-12-15)
Built to this draft with one change: no `BIG_BANG_TIMELINE` constant. Corrections after the browser view: the ruler's band and "this page's answer" labels overlapped and one ran off the edge (moved; the band label now sits above the ruler); the slider said "less the measured age" and now says "less than". Answers to the owner's questions: (1) hook approved as drafted; (2) the 13.8 row reads "Not quite"; (3) one new link.
