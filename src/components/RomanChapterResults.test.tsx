import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { RomanChapterResults } from './RomanChapterResults'
import { ROMAN_TRIAL_START, type RomanTrialState } from './RomanChapterPartTwo'
import { TRIAL_JUMPS } from '../physics/romanChapter'

// Render checks only (no browser): Our Eyes in Space, Chapter 8 (Roman), build step 5: Part 3, the results.
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const text = (html: string) => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')
const render = (props: { fieldGuess?: 'f3' | 'f10' | 'f30' | 'f100' | 'f300' | 'f1000' | null; pixelGuess?: 'p10' | 'p30' | 'p100' | 'p300' | 'p1000' | 'p3000' | null; trial?: RomanTrialState }) =>
  text(clean(renderToStaticMarkup(createElement(RomanChapterResults, { fieldGuess: null, pixelGuess: null, trial: ROMAN_TRIAL_START, ...props }))))

describe('Roman results (Part 3)', () => {
  const t = render({})

  it('has the teal Part 3 heading, its lead and a note under each of the three tables', () => {
    expect(t).toContain('Part 3: The results')
    expect(t).toContain('What we are about to do.')
    expect(t).toContain('Table 1. Check-up')
    expect(t).toContain('Table 2. The four big space telescopes')
    expect(t).toContain('Table 3. Your trial camera')
    expect(t.split('What this table tells us.').length - 1).toBe(3)
    expect(t).toContain('What your numbers show')
  })

  it('Table 1 has the real numbers beside the pages’ figures, with more, less or the same and no cut-off', () => {
    expect(t).toContain('217.7 times')
    expect(t).toContain('≈200× larger than Hubble’s WFC3-IR camera')
    expect(t).toContain('432 ÷ 2 = 216')
    expect(t).toContain('301,989,888')
    expect(t).toContain('288-megapixel')
    expect(t).toContain('17,377')
    expect(t).toContain('104.5 times')
    expect(t).toContain('0.2246')
    expect(t).toContain('1.375 terabytes')
    expect(t).toContain('12.36 percent')
    expect(t).toContain('More:')
    expect(t).toContain('Less:')
    expect(t).not.toMatch(/close enough|\bhealthy\b|\bnormal\b/)
  })

  it('Table 2 has the four telescopes and the ratio of each field to Hubble’s', () => {
    for (const name of ['Hubble', 'Webb', 'Euclid', 'Roman']) expect(t).toContain(name)
    expect(t).toContain('2.083 times')
    expect(t).toContain('387.4 times')
    expect(t).toContain('not found on any page read')
  })

  it('shows the predictions as guesses only, tagged on their rows, never marked', () => {
    const g = render({ fieldGuess: 'f30', pixelGuess: 'p1000' })
    expect(g).toContain('[your guess for Prediction 1: about 30 Hubble pictures]')
    expect(g).toContain('[your guess for Prediction 2: about 1,000 times as many]')
    expect(g).toContain('They are not marked here.')
    expect(g).not.toMatch(/\bright\b|\bwrong\b|\bmatched\b|\bclose\b|\bcorrect\b/)
    expect(t).not.toMatch(/\bright\b|\bwrong\b|\bmatched\b|\bclose\b|\bcorrect\b/)
    expect(t).not.toContain('[your guess')
  })

  it('does not change with the guesses (Tables 1 and 2 are the same text, apart from the tags)', () => {
    const strip = (s: string) => s.replace(/\[your guess[^\]]*\]/g, '').replace(/you guessed [^.]*\./g, '')
    expect(strip(render({ fieldGuess: 'f3', pixelGuess: 'p10' }))).toEqual(strip(render({ fieldGuess: 'f1000', pixelGuess: 'p3000' })))
  })

  it('Table 3 reads “the same” at the starting values, and moves with the settings, never with a guess', () => {
    const start = t.slice(t.indexOf('Table 3.'))
    expect(start).toContain('every row of Table 3 reads “the same”')
    expect(start.split('The same.').length - 1).toBeGreaterThanOrEqual(6)
    const moved = render({ trial: { camera: { detectors: 9, pixelsPerSide: 4096, pixelScaleArcsec: 0.11 }, jump: null } }).slice(t.indexOf('Table 3.'))
    expect(moved).toContain('You changed: 9 detectors instead of 18')
    expect(moved).toContain('0.5 times')
    expect(moved).toContain('Less: 0.5 times.')
    expect(moved).not.toContain('every row of Table 3 reads “the same”')
    const withGuess = render({ fieldGuess: 'f1000', pixelGuess: 'p3000' }).slice(t.indexOf('Table 3.'))
    expect(withGuess).toContain('every row of Table 3 reads “the same”')
    const hubblePixels = render({ trial: { camera: TRIAL_JUMPS[2].camera, jump: 'romanHubblePixels' } })
    expect(hubblePixels).toContain('You changed: 0.13 arcsecond for one pixel instead of 0.11')
    expect(hubblePixels).toContain('1.397 times')
    expect(hubblePixels).not.toMatch(/what-?if/i)
    expect(hubblePixels).toContain('These are trial values: they do not say that any real camera is like this.')
  })
})
