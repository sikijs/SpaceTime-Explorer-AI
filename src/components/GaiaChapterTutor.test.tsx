import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { GaiaChapterTutor } from './GaiaChapterTutor'
import { GaiaChapterExperiment } from './GaiaChapterExperiment'
import type { ReachChoiceId, ShiftChoiceId } from '../physics/gaiaChapter'

// Render checks only (no browser): Our Eyes in Space, Chapter 4 (Gaia), build step 6: Part 4, the tutor (three questions, then the explanation). They do not check how the page looks.
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const text = (html: string) => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')
type Step = 'observe' | 'compare' | 'conceptual' | 'explained'
const render = (step: Step, shift: ShiftChoiceId | null = 'p0_1', reach: ReachChoiceId | null = 'r100k') =>
  clean(renderToStaticMarkup(createElement(GaiaChapterTutor, { shiftGuess: shift, reachGuess: reach, initialStep: step })))

describe('Gaia chapter: the tutor’s three questions', () => {
  it('first asks the learner to observe Pictures 1 and 2, and marks nothing', () => {
    const html = render('observe')
    expect(html).toContain('Look at <strong>Picture 1</strong>')
    expect(html).toContain('what is it measuring?')
    expect(html).toContain('Then look at <strong>Picture 2</strong>')
    expect(html).toContain('There is no wrong answer here.')
    expect(html).toContain('<textarea')
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Continue<\/button>/)
    expect(html).not.toContain('Your predictions.')
    expect(html).not.toMatch(/matched/)
  })

  it('then names the white guess marks (the box and arrow in each picture) and Table 2, and says no verdict yet', () => {
    const html = render('compare')
    expect(html).toContain('YOUR GUESS (Prediction 1)')
    expect(html).toContain('YOUR GUESS (Prediction 2)')
    expect(html).toContain('the white arrow below the ruler in panel B')
    expect(html).toContain('<strong>Table 2</strong>')
    expect(html).toContain('I won’t say yet whether your guesses were close')
    expect(html).not.toContain('Your predictions.')
    expect(html).not.toMatch(/matched/)
  })

  it('then asks the conceptual question about a day against six months, and still marks nothing', () => {
    const html = render('conceptual')
    expect(html).toContain('photograph a star twice, a day apart')
    expect(html).toContain('What would go wrong with that?')
    expect(html).toContain('Drawing A in Part 2')
    expect(html).not.toContain('Your predictions.')
    expect(html).not.toMatch(/matched/)
  })
})

describe('Gaia chapter: the tutor’s explanation', () => {
  const html = render('explained')
  const t = text(html)

  it('marks both guesses first, with the nearest choice, and says nothing is graded', () => {
    expect(t.indexOf('Your predictions.')).toBeLessThan(t.indexOf('1. The finger'))
    expect(t).toContain('For Prediction 1 you answered about 0.1 arcseconds')
    expect(t).toMatch(/nearest to about 0\.1 arcseconds ?, so your prediction matched\./)
    expect(t).toContain('For Prediction 2 you answered about 100,000 light-years')
    expect(t).toMatch(/nearest to about 100,000 light-years ?, so your prediction matched\./)
    expect(t).toContain('Nothing here is graded.')
  })

  it('says a wrong guess did not match, and handles no guess', () => {
    expect(text(render('explained', 'p1', 'r1m'))).toContain('so your prediction did not match.')
    expect(text(render('explained', null, null))).toContain('you answered nothing')
  })

  it('covers the eight points in order', () => {
    let last = -1
    for (const marker of ['1. The finger and Earth’s orbit.', '2. The size of the shift.', '3. Why such small angles are hard, and how far they reach.', '4. What Gaia found.', '5. Gaia and relativity.', '6. About the question you were asked.', '7. How sure are we?', '8. Where next?']) {
      const at = t.indexOf(marker)
      expect(at).toBeGreaterThan(last)
      last = at
    }
  })

  it('works the sums with the module’s numbers and labels the page’s own ones', () => {
    expect(t).toContain('some 300 million kilometres')
    expect(t).toContain('the jump is 0.2 arcsecond and p is 0.1 arcsecond')
    expect(t).toContain('1 ÷ 10 = 0.1 arcsecond, which is 100 milliarcseconds')
    expect(t).toContain('This formula is this page’s own')
    expect(t).toContain('1 ÷ 1.3 = 0.769 arcsecond (calculated here)')
    expect(t).toContain('1,000,000 ÷ 24 = 41,667')
    expect(t).toContain('41,667 × 3.26 = 135,833 light-years, about 136,000 (this page’s own sum)')
    expect(t).toContain('2.2 percent')
    expect(t).toContain('46 percent')
    expect(t).toContain('These are ESA’s predictions, made before Release 4, not measured values.')
    expect(t).toContain('This page names no cut-off for a good measurement.')
  })

  it('answers the question with the one-day baseline, labelled as the page’s own', () => {
    expect(t).toContain('2π ÷ 365.25 = 0.0172 astronomical units in a day')
    expect(t).toContain('about 116 times smaller')
    expect(t).toContain('this sum is this page’s own, for a circular orbit')
    expect(t).toContain('1.72 milliarcseconds a day apart')
  })

  it('states the finds with their dates and counts as ESA gives them, leaves the black holes to the field guide, and keeps the relativity link to an aim', () => {
    expect(t).toContain('13 June 2022')
    expect(t).toContain('1,811,709,771 sources')
    expect(t).toContain('2 December 2026')
    expect(t).toContain('about 2.8 billion objects processed')
    expect(t).toContain('about 1 percent of the stars in the Milky Way')
    expect(t).toContain('A few of its other finds are in the field guide.')
    expect(t.slice(0, t.indexOf('Field guide: Gaia'))).not.toContain('black hole')
    expect(t).toContain('That page gives the aims set before launch. No page read gives a result of that test')
  })

  it('names no verdict between sources and no cut-off', () => {
    const explanation = t.slice(0, t.indexOf('Field guide: Gaia'))
    for (const phrase of ['good enough', 'at least ten times', 'the shift must be']) expect(explanation).not.toContain(phrase)
  })
})

describe('Gaia chapter shows Part 4 only after the first run', () => {
  it('is not in the page at rest', () => {
    expect(clean(renderToStaticMarkup(createElement(GaiaChapterExperiment, {})))).not.toContain('Part 4: The tutor')
  })
})
