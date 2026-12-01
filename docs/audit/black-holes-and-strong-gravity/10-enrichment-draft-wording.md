# Draft wording: Black Holes 10 (Hawking radiation), added detail (Gravity 7 standard)
Date: 2026-12-01 | Status: **Done: "all defaults" answered 2026-12-01 (twice), built and tested the same day, documents and commits at the owner's request (see `10-enrichment-draft-wording.md` and "Added detail" in the specification). Differences from this draft are listed there: no new words-box entry (one existed), a tidied last sentence in point 9, and the age shown as 1.38 × 10¹⁰.** Was: DRAFT for the owner's line-by-line approval (§28.1). Nothing is built. Answers: "all defaults" to the ten decisions of `10-enrichment-gap-report.md` (add no picture; tutor points 9 and 10; read Page 1976; a "Going further" list of read pages; re-date only what is re-read; leave the "small mountain" and "Moon's mass" findings; deliberate breaks on new code only).

## What the source reading found (2026-12-01)
| Source | How it was read | What it gave |
|---|---|---|
| Page 1976, thesis (Caltech, 140 pages; contains *Phys. Rev. D* **13**, 198) | I downloaded the 20 MB PDF and extracted its text with macOS PDFKit (the fetch tool's 10 MB limit failed). The text has OCR noise; I used only numbers that I re-computed. | Eq. 27: for M far above 10¹⁷ g, **T = 8.66 × 10⁻²⁷ (M/g)³ s = 2.16 × 10⁶⁶ (M/M☉)³ yr** (I re-computed 8.66 × 10⁻²⁷ × (1.989 × 10³³)³ ÷ 3.156 × 10⁷ = 2.16 × 10⁶⁶: it agrees). Abstract: "a primordial black hole will have decayed away within the present age of the universe if and only if its initial mass was M < (5 ± 1) × 10¹⁴ g" (the OCR reads "(5 ± I) X w••"; the "5" and "14" are confirmed by Eq. 29's later text, "4.7 × 10¹⁴ g", but the "± 1" is OCR-read). Introduction: "the lifetime will be less than the age of the universe only if M ≲ 10¹⁵ g". |
| **This page's** formula | Module, run in Node | 1 Sun: **2.096 × 10⁶⁷ yr**. Ratio to Page's: **9.70** (our arithmetic). The page's "evaporating now" mass, 1.73 × 10¹¹ kg = 1.73 × 10¹⁴ g; Page's is about 5 × 10¹⁴ g, **about 3 times more**. |
| Yin, Cheng and Visinelli, "Primordial Black Hole Abundance from Reionization", *Phys. Dark Univ.* **54**, 102487 (2026) (arXiv 2602.06794, v2 19 Oct 2026) | arXiv abstract page, in full | Limits on how many evaporating primordial black holes there could be, for masses 3.2 × 10¹³ g to 5 × 10¹⁴ g (3.2 × 10¹⁰ to 5 × 10¹¹ kg, our conversion), from the universe's reionization and Planck's CMB data. The page's 1.7 × 10¹¹ kg lies inside this range (our arithmetic). |
| De la Torre Luque, Koechler and Balaji, arXiv 2406.11949 (v2 25 Mar 2026) | abstract page, in full | Limits on the share of dark matter that tiny black holes could make, from Voyager 1, XMM-Newton and INTEGRAL. No journal reference listed. |
| NASA Science, "Black Hole Types" | fetched, in full; "Page Last Updated: Aug 12, 2026" | Primordial black holes: formed "in the first second", "haven't yet found definitive proof"; those with "less mass than a mountain" would evaporate faster. As the page already says. |
| KM3NeT release (12 Feb 2025); Klipfel and Kaiser (*PRL* 135, 121003, 2025); Airoldi et al. (accepted by *PRL*, v2 13 Jan 2026) | fetched | As already on the page. The KM3NeT release does not mention primordial black holes; Airoldi's abstract says the missing signal "strongly disfavors" the explosion reading. Nothing new. |
| **Not read this pass** | | **Both *Nature* pages** (Hawking 1974 and the 1 July 2026 paper): the server loops on a cookie check, so neither could be fetched. Their text stays as read on 2026-11-19. **The information paradox: no plain official page.** I fetched NASA's black holes page (updated 17 Nov 2026), NASA Goddard's "Ask an Astrophysicist" (2001), and the home pages of NASA, Perimeter Institute and CERN: none mentions the paradox. §29 rule 3(c) applies; nothing is linked. **"Memory burden":** it appeared in a search summary only. None of the four abstracts above mentions it, so it is **left out**. |

## One finding that bears on approved wording (needs your decision)
Tutor point 8 says the times "are rough, good to within a few times". Against Page's 1976 numbers, this page's time for 1 Sun is **about 10 times longer**, not a few. The conclusion does not change (both are about 10⁵⁷ times the universe's age). Point 9 below states the 10 times. I have **not** changed point 8. Decision 1 below.

## Draft wording

### Tutor point 9 (after "8. The honest limits")
> **9. How sure are these numbers?** The temperature formula is the standard one. The time to evaporate is the shakier number. This page used the simplest form of the formula, which treats the black hole as a perfect glowing body and counts only the glow itself. For 1 Sun it gives {2.1 × 10⁶⁷} years. In 1976 the physicist Don Page did a more careful calculation. It allows for the fact that a real black hole is not a perfect glowing body, and for the other kinds of particle it can give off, such as neutrinos and gravitons. For 1 Sun he found {2.16 × 10⁶⁶} years. That is about {9.7} times shorter: {2.1 × 10⁶⁷} ÷ {2.16 × 10⁶⁶} ≈ {9.7} (our own arithmetic). So the times on this page may be as much as about ten times too long. Both are still far beyond the age of the universe, about {1.4 × 10¹⁰} years, and in both the time grows as the cube of the mass. A daily-life comparison: it is like guessing a journey time by dividing the distance by the top speed. It gives the right size of answer, but the real journey is a little different.
>
> The same careful calculation gives a different "evaporating now" mass. Page found that a black hole would have disappeared within the age of the universe only if it started with less than about 5 × 10¹⁴ grams, which is about 5 × 10¹¹ kg. This page's figure is {1.73 × 10¹¹} kg, about 3 times smaller. Both are the mass of a mountain or so. The measured quantities this page does not have are the real ones: nobody has seen Hawking radiation from a real black hole, so these are all results of calculation.

(Figures in {braces} come from the module, as the rest of the tutor does. New module items: `PAGE_1976_LIFETIME_OF_ONE_SUN_YEARS = 2.16e66`, `PAGE_1976_EVAPORATED_BY_NOW_MASS_KG = 5e11`, and `lifetimeRatioToPage()` (about 9.7), each with a test.)

### Tutor point 10
> **10. What is still open, and where next.** Three things are not settled. First, nobody has seen Hawking radiation from a real black hole. Second, nobody has found a primordial black hole, though astronomers keep searching. A 2026 study of the universe's reionization sets limits on how many evaporating black holes of 3.2 × 10¹⁰ to 5 × 10¹¹ kg there could be; the mass this page worked out for "evaporating now" falls inside that range. Third, what becomes of the information that fell in is the information paradox, and it is not solved. This page does not try to solve it. Black Holes 11 turns to the other side of the story: a black hole that is being fed gas, and how it can outshine a whole galaxy.

(The paradox is described only in the words the page already uses. No source is quoted for it: §29 rule 3(c).)

### Words box: one new entry
> **Greybody factor.** A black hole's edge is not a perfect glowing body, so some of the glow does not get out. The correction for this is called the greybody factor. The simple formula leaves it out.

### "Going further" list (after the explanation)
- **Page, "Particle emission rates from a black hole: massless particles from an uncharged, nonrotating hole"**, *Physical Review D* 13, 198 (1976), as chapter (c) of his Caltech thesis (a 20 MB scanned PDF): the careful calculation behind point 9. A paper, not a plain page.
- **Yin, Cheng and Visinelli, "Primordial Black Hole Abundance from Reionization"**, *Physics of the Dark Universe* 54 (2026): a 2026 paper that sets limits on how many tiny black holes could be ending now. A paper, not a plain page.
- **De la Torre Luque, Koechler and Balaji, "Refining Galactic primordial black hole evaporation constraints"** (arXiv, revised March 2026): limits from Voyager 1, XMM-Newton and INTEGRAL data. A paper; no journal reference found.

(The text states plainly that the three are papers and that no plain official page on the information paradox was found. Page's thesis link: `https://thesis.caltech.edu/7179/1/Page_dn_1976.pdf`.)

### Dates
The introduction's "As of November 2026" heading and the Part 3 search block are **left as they are**. Their *Nature* sources could not be re-read, so I cannot say they still hold. The new items are dated "December 2026" where they appear (points 9 and 10, and the list).

## Tests to add (new code only, deliberate breaks recorded)
- Physics: `lifetimeRatioToPage()` is about 9.7 (within 1%) and equals `lifetimeYears(SUN_MASS_KG) / 2.16e66`; the Page constants equal the published values; Page's cube law check (ten times the mass, 1,000 times the time) holds for both.
- Render (about 5): points 9 and 10 absent before the explanation step and present after; the numbers in point 9 equal the module's; "Going further" absent before and present after, with three links, each `target="_blank"`; the words box has the greybody entry; point 8's text is unchanged.

## Decisions (answer "all defaults" if you like)
1. **Point 8's "good to within a few times"** (default: leave it, and let point 9 say "about ten times"; the alternative is a one-word change in point 8, for example "good to within about ten times").
2. **Point 9's daily-life comparison** (the journey-time one): keep, change or drop.
3. **Point 10's use of Yin et al.'s mass range**, with our own grams-to-kilograms conversion: keep or drop.
4. **Links:** three papers, each said to be a paper; no paradox link; no memory-burden mention (default). Change anything?
5. **Dates:** leave the November 2026 headings (default), or re-date after you open the *Nature* pages in a browser.

## After approval
Physics (new constants, the ratio function, tests, deliberate breaks) → interface (tutor points, words entry, links, render tests) → `npm run build`, type check, full suite → a browser check of the tutor, the new links and the words box (and as many other views as the window allows) → report and **stop**. The specification's "Added detail" section, the status file and any commit wait for your review of the page.
