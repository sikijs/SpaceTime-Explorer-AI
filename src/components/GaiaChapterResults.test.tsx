import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { GaiaChapterResults } from './GaiaChapterResults'
import { GaiaChapterExperiment } from './GaiaChapterExperiment'

// Render checks only (no browser): Our Eyes in Space, Chapter 4 (Gaia), build step 5: Part 3, the results and their reading guide.
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const text = (html: string) => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')
const count = (s: string, t: string) => s.split(t).length - 1
const render = (props: Partial<{ shiftGuess: 'p0_01' | 'p0_1' | null; reachGuess: 'r10k' | 'r100k' | null; distancePc: number; errorMicro: number }> = {}) =>
  clean(renderToStaticMarkup(createElement(GaiaChapterResults, { shiftGuess: 'p0_01', reachGuess: 'r10k', distancePc: 10, errorMicro: 24, ...props })))

describe('Gaia Part 3 at the starting values', () => {
  const html = render()
  const body = text(html)

  it('has the teal Part 3 heading, its lead and the "Where this stands" box', () => {
    expect(html).toContain('Part 3: The results')
    expect(html).toContain('#0f766e')
    expect(body).toContain('What we are about to do.')
    expect(body).toContain('Where this stands (as of December 2026).')
    expect(body).toContain('Predictions, not measurements:')
    expect(body).toContain('Not checked:')
  })

  it('shows the learner’s guesses beside the results, never marked, with a tag on the table row', () => {
    expect(body).toContain('Your predictions, beside the results.')
    expect(body).toContain('you guessed about 0.01 arcseconds')
    expect(body).toContain('you guessed about 10,000 light-years')
    expect(body).toContain('They are not marked here.')
    expect(body).toContain('[your guess for Prediction 1: about 0.01 arcseconds]')
    expect(body).toContain('[your guess for Prediction 2: about 10,000 light-years]')
    for (const phrase of ['is right', 'was right', 'wrong', 'matched', 'correct']) expect(body.toLowerCase()).not.toContain(phrase)
  })

  it('has Table 1 with six rows, each reading "more", "less" or "the same", and a note with the four parts', () => {
    expect(body).toContain('Table 1. Check-up')
    expect(body).toContain('The same: the two routes give the same number')
    expect(body).toContain('Less: 0.769 times one arcsecond')
    expect(body).toContain('Less: 0.9973 times')
    expect(body).toContain('More: 1.0005 times')
    for (const phrase of ['healthy', 'abnormal']) expect(body).not.toContain(phrase)
    expect(body).toContain('It does not say “close enough” or “good”')
    expect(count(body, 'What this table tells us.')).toBe(3)
    for (const label of ['What it is:', 'Why it matters:', 'How sure the numbers are:']) expect(count(body, label)).toBe(3)
    expect(count(body, 'What it means:')).toBe(2)
    expect(body).toContain('What your numbers show:')
  })

  it('has Table 2 with the five stars and the numbers the pictures show', () => {
    expect(body).toContain('Table 2. The yearly shift of real and chosen stars')
    expect(body).toContain('Proxima Centauri, the nearest star')
    expect(body).toContain('0.769 arcsecond')
    expect(body).toContain('100 mas = 100,000 µas')
    expect(body).toContain('1 milliarcsecond')
    expect(body).toContain('41,667 parsecs (136,000 light-years)')
    expect(body).toContain('24 µas')
  })

  it('has Table 3 reading "the same" in every row at the starting values, and ESA’s predicted errors as predictions', () => {
    expect(body).toContain('Table 3. Your trial values beside the starting values')
    expect(body).toContain('so every row of Table 3 reads “the same”')
    expect(count(body, 'The same.')).toBeGreaterThanOrEqual(5)
    expect(body).toContain('Predictions made before Release 4, not measured values.')
    expect(body).toContain('0.024 percent')
    expect(body).toContain('4,167 times')
    expect(body).toContain('Brightness of the star (a bigger number is a fainter star)')
    expect(body).not.toContain('what if')
    expect(body).not.toContain('What if')
  })

  it('names no cut-off for a good measurement', () => {
    for (const phrase of ['good enough', 'useful if', 'at least ten times', 'ten times the error']) expect(body).not.toContain(phrase)
  })
})

describe('Gaia Part 3 follows the settings only in Table 3', () => {
  const start = text(render())
  const moved = text(render({ distancePc: 1000, errorMicro: 59 }))

  it('moves Table 3 and its paragraph when the settings move, and leaves Tables 1 and 2 alone', () => {
    expect(moved).not.toContain('reads “the same”')
    expect(moved).toContain('Your star, at 1,000 parsecs, is 100 times the starting distance')
    expect(moved).toContain('is 0.01 times the starting shift')
    expect(moved).toContain('Your error, 59 µas, is 2.46 times the starting 24 µas')
    expect(moved).toContain('The error is now 5.9 percent of the shift')
    expect(moved).toContain('nearer than that, so its shift is bigger than the error')
    const table = (s: string, a: string, b: string) => s.slice(s.indexOf(a), s.indexOf(b))
    expect(table(moved, 'Table 1.', 'Table 3.')).toEqual(table(start, 'Table 1.', 'Table 3.'))
  })

  it('says a star beyond the edge has a shift smaller than the error', () => {
    const far = text(render({ distancePc: 100_000, errorMicro: 24 }))
    expect(far).toContain('At your error of 24 µas, a star’s shift would equal the error at 41,667 parsecs; your star is farther than that, so its shift is smaller than the error')
  })

  it('is not changed by the guesses', () => {
    const a = text(render({ shiftGuess: 'p0_01', reachGuess: 'r10k' }))
    const b = text(render({ shiftGuess: 'p0_1', reachGuess: 'r100k' }))
    const tables = (s: string) => s.slice(s.indexOf('Table 1.'), s.indexOf('Tables 1 and 2 are the real numbers: they do not change'))
    const strip = (s: string) => s.replace(/\[your guess for Prediction \d: [^\]]*\]/g, '')
    expect(strip(tables(a))).toEqual(strip(tables(b)))
  })
})

describe('Gaia chapter shows Part 3 only after the first run', () => {
  it('is not in the page at rest', () => {
    const html = clean(renderToStaticMarkup(createElement(GaiaChapterExperiment, {})))
    expect(html).not.toContain('Part 3: The results')
  })
})
