import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { TessChapterTutor } from './TessChapterTutor'
import { TessChapterExperiment } from './TessChapterExperiment'
import type { DepthChoiceId } from '../physics/tessChapter'

// Render checks only (no browser): Our Eyes in Space, Chapter 5 (TESS), build step 6: Part 4, the tutor (three questions, then the explanation). They do not check how the page looks.
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const text = (html: string) => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')
type Step = 'observe' | 'compare' | 'conceptual' | 'explained'
const render = (step: Step, j: DepthChoiceId | null = 'd1', e: DepthChoiceId | null = 'd0_01') => clean(renderToStaticMarkup(createElement(TessChapterTutor, { jupiterGuess: j, earthGuess: e, initialStep: step })))

describe('TESS chapter: the tutor’s three questions', () => {
  it('first asks the learner to observe Pictures 1 and 2, and marks nothing', () => {
    const html = render('observe')
    expect(html).toContain('Look at <strong>Picture 1</strong>')
    expect(html).toContain('what is it measuring?')
    expect(html).toContain('what do the two curves in panel B show?')
    expect(html).toContain('There is no wrong answer here.')
    expect(html).toContain('<textarea')
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Continue<\/button>/)
    expect(html).not.toContain('Your predictions.')
    expect(html).not.toMatch(/matched/)
  })

  it('then names the white marks (the box and arrow in each picture and the dashed dip) and Table 2, and says no verdict yet', () => {
    const html = render('compare')
    expect(html).toContain('YOUR GUESS (Prediction 1)')
    expect(html).toContain('YOUR GUESS (Prediction 2)')
    expect(html).toContain('the white dashed dip in panel B')
    expect(html).toContain('<strong>Table 2</strong>')
    expect(html).toContain('I won’t say yet whether your guesses were close')
    expect(html).not.toContain('Your predictions.')
    expect(html).not.toMatch(/matched/)
  })

  it('then asks the conceptual question about a deeper dip and a heavier planet, and still marks nothing', () => {
    const html = render('conceptual')
    expect(html).toContain('A deeper dip means a heavier planet.')
    expect(html).toContain('what does it not tell us')
    expect(html).toContain('Drawing A in Part 2')
    expect(html).not.toContain('Your predictions.')
    expect(html).not.toMatch(/matched/)
  })
})

describe('TESS chapter: the tutor’s explanation', () => {
  const html = render('explained')
  const t = text(html)

  it('marks both guesses first, with the nearest choice, and says nothing is graded', () => {
    expect(t.indexOf('Your predictions.')).toBeLessThan(t.indexOf('1. What a transit is.'))
    expect(t).toContain('For Prediction 1 you answered about 1 percent')
    expect(t).toMatch(/nearest to about 1 percent ?, so your prediction matched\./)
    expect(t).toContain('For Prediction 2 you answered about 0.01 percent')
    expect(t).toMatch(/nearest to about 0\.01 percent ?, so your prediction matched\./)
    expect(t).toContain('Nothing here is graded.')
  })

  it('says a wrong guess did not match, and handles no guess', () => {
    expect(text(render('explained', 'd10', 'd0_1'))).toContain('so your prediction did not match.')
    expect(text(render('explained', null, null))).toContain('you answered nothing')
  })

  it('covers the eight points in order', () => {
    let last = -1
    for (const marker of ['1. What a transit is.', '2. How deep the dip is.', '3. Why a small planet is hard to find.', '4. The orbit and the sector.', '5. From a dip to a planet.', '6. About the question you were asked.', '7. How sure are we?', '8. Where next?']) {
      const at = t.indexOf(marker)
      expect(at).toBeGreaterThan(last)
      last = at
    }
  })

  it('works the sums with the module’s numbers, credits the area rule and labels the page’s own ones', () => {
    expect(t).toContain('the ratio of the projected area of the planet to that of the star')
    expect(t).toContain('no plain NASA page was found that states it, so the sums here are this page’s own')
    expect(t).toContain('71,492 ÷ 695,700 = 0.1028, and 0.1028 × 0.1028 = 0.01056, which is 1.06 percent')
    expect(t).toContain('6378.137 ÷ 695,700 = 0.009168')
    expect(t).toContain('0.0084 percent, or 84 parts per million')
    expect(t).toContain('Jupiter’s dip is 125.6 times Earth’s')
    expect(t).toContain('Doubling a planet’s width makes the dip 4 times as deep')
    expect(t).toContain('would dim a star half as wide by 0.034 percent')
  })

  it('does not say whether TESS could see an Earth-size dip, nor how many dips make a candidate', () => {
    expect(t).toContain('How precisely TESS does that is not given on any page read, so this page does not say whether TESS could see a dip of this size.')
    expect(t).toContain('No page read says how many dips are needed to call a candidate real, so this page does not.')
    for (const phrase of ['TESS can see', 'TESS could see an Earth', 'enough dips']) expect(t).not.toContain(phrase)
  })

  it('gives TOI-700’s orbit times and the dips in a sector, the sector as a sum and the overlap as NASA words it', () => {
    expect(t).toContain('orbit times of 10, 16, 37 days')
    expect(t).toContain('2 to 3, 1 to 2, 0 to 1 dips')
    expect(t).toContain('the 27.4 is two of its own 13.7-day orbits, this page’s own sum')
    expect(t).toContain('“for sensitivity to smaller and longer period planets”')
  })

  it('gives the two dated counts and the follow-up in NASA’s words', () => {
    expect(t).toContain('9 September 2025 was 679 confirmed planets and 5,165 candidates')
    expect(t).toContain('8 October 2026 that 1,000 planets')
    expect(t).toContain('4,823 candidates')
    expect(t).toContain('tens of thousands of hours')
    expect(t).toContain('precise radial-velocity measurements')
  })

  it('answers the question: a dip tells the size, not the weight, with the feather and lead comparison labelled as the page’s own', () => {
    expect(t).toContain('It does not give the planet’s weight.')
    expect(t).toContain('A ball of feathers and a ball of lead of the same width cast the same shadow')
    expect(t).toContain('this comparison is this page’s own')
    expect(t).toContain('a prime candidate for precise mass measurements')
  })

  it('names no verdict between sources', () => {
    for (const phrase of ['clearly wrong', 'the right figure', 'NASA is wrong']) expect(t).not.toContain(phrase)
  })
})

describe('TESS chapter shows Part 4 only after the first run', () => {
  it('is not in the page at rest', () => {
    expect(clean(renderToStaticMarkup(createElement(TessChapterExperiment, {})))).not.toContain('Part 4: The tutor')
  })
})
