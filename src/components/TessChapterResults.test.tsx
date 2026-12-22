import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { TessChapterResults } from './TessChapterResults'
import { TessChapterExperiment } from './TessChapterExperiment'
import { PART_TWO_DEFAULTS, type DepthChoiceId } from '../physics/tessChapter'

// Render checks only (no browser): Our Eyes in Space, Chapter 5 (TESS), build step 5: Part 3, the results and their reading guide.
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const text = (html: string) => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')
const count = (s: string, t: string) => s.split(t).length - 1
type Props = { jupiterGuess: DepthChoiceId | null; earthGuess: DepthChoiceId | null; planetEarthRadii: number; starSunRadii: number; periodDays: number }
const START: Props = { jupiterGuess: 'd0_1', earthGuess: 'd0_001', planetEarthRadii: PART_TWO_DEFAULTS.planetEarthRadii, starSunRadii: 1, periodDays: 10 }
const render = (over: Partial<Props> = {}) => clean(renderToStaticMarkup(createElement(TessChapterResults, { ...START, ...over })))

describe('TESS Part 3 at the starting values', () => {
  const html = render()
  const body = text(html)

  it('has the teal Part 3 heading, its lead and the "Where this stands" box', () => {
    expect(html).toContain('Part 3: The results')
    expect(html).toContain('#0f766e')
    expect(body).toContain('What we are about to do.')
    expect(body).toContain('Where this stands (as of December 2026).')
    expect(body).toContain('Not found on any page read:')
    expect(body).toContain('Not checked:')
  })

  it('shows the guesses beside the results, never marked, with a tag on the table rows', () => {
    expect(body).toContain('Your predictions, beside the results.')
    expect(body).toContain('you guessed about 0.1 percent')
    expect(body).toContain('you guessed about 0.001 percent')
    expect(body).toContain('They are not marked here.')
    expect(body).toContain('[your guess for Prediction 1: about 0.1 percent]')
    expect(body).toContain('[your guess for Prediction 2: about 0.001 percent]')
    for (const phrase of ['is right', 'was right', 'wrong', 'matched', 'correct']) expect(body.toLowerCase()).not.toContain(phrase)
  })

  it('has Table 1 with seven rows, each reading "more", "less" or "the same", and a note with the four parts', () => {
    expect(body).toContain('Table 1. Check-up')
    expect(body).toContain('The same: the two routes give the same number')
    expect(body).toContain('Less: 0.9999 times')
    expect(body).toContain('Less: 0.9998 times')
    expect(body).toContain('More: 1.0148 times')
    expect(body).toContain('More: 1.47 times')
    expect(body).toContain('Less: 0.9563 times')
    expect(body).toContain('Less: 0.9978 times')
    expect(body).toContain('It does not say “close enough” or “good”')
    for (const phrase of ['healthy', 'abnormal']) expect(body).not.toContain(phrase)
    expect(count(body, 'What this table tells us.')).toBe(3)
    for (const label of ['What it is:', 'Why it matters:', 'How sure the numbers are:']) expect(count(body, label)).toBe(3)
    expect(count(body, 'What it means:')).toBe(2)
    expect(body).toContain('What your numbers show:')
  })

  it('has Table 2 with the five planets, the guess tags on the Jupiter and Earth rows and the sizes and times NASA gives', () => {
    expect(body).toContain('Table 2. The dip of real and chosen planets')
    for (const label of ['An Earth-size planet', 'TOI-700 b (NASA: “almost exactly Earth-size”)', 'TOI-700 d (NASA: “20% larger than Earth”)', 'TOI-700 c (NASA: “2.6 times larger than Earth”)', 'A Jupiter-size planet']) expect(body).toContain(label)
    expect(body).toContain('A Jupiter-size planet [your guess for Prediction 1')
    expect(body).toContain('An Earth-size planet [your guess for Prediction 2')
    expect(body).toContain('0.0084 percent')
    expect(body).toContain('1.06 percent')
    expect(body).toContain('37 days')
    expect(body).toContain('the real dips of its planets would be deeper')
  })

  it('has Table 3 reading "the same" in every row at the starting values, and the second table of dips in a sector', () => {
    expect(body).toContain('Table 3. Your trial values beside the starting values')
    expect(body).toContain('so every row of Table 3 reads “the same”')
    expect(count(body, 'The same.')).toBeGreaterThanOrEqual(5)
    expect(body).toContain('How many dips fall in one 27.4-day sector')
    expect(body).toContain('TOI-700 d (NASA) 37 days 0 1')
    expect(body).toContain('TOI-700 b (NASA) 10 days 2 3')
    expect(body).toContain('Your trial planet 10 days 2 3')
    expect(body).not.toContain('what if')
    expect(body).not.toContain('What if')
  })

  it('names no number of dips as enough and does not say whether TESS could find a planet', () => {
    for (const phrase of ['enough dips', 'at least two', 'at least three', 'TESS could find', 'TESS can find']) expect(body).not.toContain(phrase)
    expect(body).toContain('which no page read gives, so this table does not say whether a planet could be found')
    expect(body).toContain('names no number')
  })
})

describe('TESS Part 3 follows the settings only in Table 3', () => {
  const start = text(render())
  const moved = text(render({ planetEarthRadii: 1, starSunRadii: 0.5, periodDays: 37 }))

  it('moves Table 3 and its paragraph when the settings move, and leaves Tables 1 and 2 alone', () => {
    expect(moved).not.toContain('reads “the same”')
    expect(moved).toContain('Your planet and star give a dip of 0.034 percent')
    expect(moved).toContain('The planet is 0.0892 times as wide')
    expect(moved).toContain('The star is 0.5 times as wide, so the same planet covers 4 times as much of it')
    expect(moved).toContain('Your orbit takes 37 days, 3.7 times the starting 10')
    expect(moved).toContain('(it was 2 to 3 dips)')
    expect(moved).toContain('Its orbit takes longer than the sector, so the sector can hold at most one dip')
    const table = (s: string, a: string, b: string) => s.slice(s.indexOf(a), s.indexOf(b))
    expect(table(moved, 'Table 1.', 'Table 3.')).toEqual(table(start, 'Table 1.', 'Table 3.'))
  })

  it('is not changed by the guesses beyond the tags', () => {
    const a = text(render({ jupiterGuess: 'd1', earthGuess: 'd0_01' }))
    const b = text(render({ jupiterGuess: 'd10', earthGuess: 'd0_0001' }))
    const tables = (s: string) => s.slice(s.indexOf('Table 1.'), s.indexOf('Tables 1 and 2 are the real numbers: they do not change'))
    const strip = (s: string) => s.replace(/\[your guess for Prediction \d: [^\]]*\]/g, '')
    expect(strip(tables(a))).toEqual(strip(tables(b)))
  })
})

describe('TESS chapter shows Part 3 only after the first run', () => {
  it('is not in the page at rest', () => {
    expect(clean(renderToStaticMarkup(createElement(TessChapterExperiment, {})))).not.toContain('Part 3: The results')
  })
})
