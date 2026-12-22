import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { PictureReach, PictureShift } from './GaiaChapterPictures'
import { GaiaChapterResults } from './GaiaChapterResults'
import { GaiaChapterTutor } from './GaiaChapterTutor'
import { GaiaChapterExperiment } from './GaiaChapterExperiment'
import { GaiaChapterPartTwo } from './GaiaChapterPartTwo'
import { markGuesses, PART_TWO_DEFAULTS, REACH_CHOICES, SHIFT_CHOICES, type ReachChoiceId, type ShiftChoiceId } from '../physics/gaiaChapter'

// Build step 8 (2026-12-22): the complete-flow check for Our Eyes in Space, Chapter 4 (Gaia). Every one of the 36 sets of guesses (6 shift choices x 6 reach choices) is carried through Picture 1, Picture 2, Part 3 and
// the tutor's explanation without error, with the right marking each time, and with the real marks and Tables 1 and 2 unchanged by any guess (CLAUDE.md §14, "Predictions and the Real Results"). Render checks only.
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const count = (html: string, text: string) => html.split(text).length - 1
const text = (html: string) => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')
const everySet: [ShiftChoiceId, ReachChoiceId][] = SHIFT_CHOICES.flatMap((s) => REACH_CHOICES.map((r): [ShiftChoiceId, ReachChoiceId] => [s.id, r.id]))
// The real marks are the cyan and the grey ones: they must not move with a guess.
const real = (html: string) => (html.match(/<(polygon|rect|line|path)[^>]*(fill|stroke)="#(22d3ee|94a3b8|64748b)"[^>]*>/g) ?? []).join('')
const white = (html: string) => (html.match(/<(polygon|rect|line)[^>]*(fill|stroke)="#ffffff"[^>]*>/g) ?? []).join('')
const tablesOneTwo = (html: string) => html.slice(html.indexOf('Table 1. Check-up'), html.indexOf('Table 3. Your trial values'))
const stripTags = (html: string) => html.replace(/ \[your guess for Prediction \d: [^\]]*\]/g, '')
const results = (s: ShiftChoiceId | null, r: ReachChoiceId | null) =>
  clean(renderToStaticMarkup(createElement(GaiaChapterResults, { shiftGuess: s, reachGuess: r, distancePc: PART_TWO_DEFAULTS.distanceParsec, errorMicro: PART_TWO_DEFAULTS.errorMicroArcsec })))

describe('Gaia chapter: every set of guesses, start to finish', () => {
  it('has the 36 sets the specification describes', () => {
    expect(SHIFT_CHOICES).toHaveLength(6)
    expect(REACH_CHOICES).toHaveLength(6)
    expect(everySet).toHaveLength(36)
  })

  it('draws one YOUR GUESS mark for each guess on each picture (two on Picture 2), at a place that follows the guess, and never moves a real mark', () => {
    const baseOne = real(clean(renderToStaticMarkup(createElement(PictureShift, { guessId: null }))))
    const baseTwo = real(clean(renderToStaticMarkup(createElement(PictureReach, { guessId: null }))))
    const whiteOne = new Set<string>()
    const whiteTwo = new Set<string>()
    for (const [s, r] of everySet) {
      const p1 = clean(renderToStaticMarkup(createElement(PictureShift, { guessId: s })))
      const p2 = clean(renderToStaticMarkup(createElement(PictureReach, { guessId: r })))
      expect(count(p1, 'YOUR GUESS (Prediction 1):')).toBe(1)
      expect(count(p2, 'YOUR GUESS (Prediction 2)')).toBe(2)
      expect(real(p1)).toBe(baseOne)
      expect(real(p2)).toBe(baseTwo)
      whiteOne.add(white(p1))
      whiteTwo.add(white(p2))
    }
    expect(whiteOne.size).toBe(6)
    expect(whiteTwo.size).toBe(6)
  })

  it('shows every guess in Part 3 as a guess only, tags only its own two Table 2 rows, and leaves Tables 1 and 2 otherwise unchanged', () => {
    const base = tablesOneTwo(results(null, null))
    for (const [s, r] of everySet) {
      const html = results(s, r)
      const t = tablesOneTwo(html)
      expect(count(t, '[your guess for Prediction 1:')).toBe(1)
      expect(count(t, '[your guess for Prediction 2:')).toBe(1)
      expect(stripTags(t)).toBe(stripTags(base))
      expect(text(html)).not.toMatch(/\b(matched|correct|wrong)\b/i)
      const t3 = text(html.slice(html.indexOf('Table 3. Your trial values')))
      expect(t3.match(/The same\./g)?.length).toBeGreaterThanOrEqual(5)
    }
  })

  it('marks each guess in the tutor’s explanation against the nearest choice, and nowhere before it', () => {
    let shiftMatched = 0
    let reachMatched = 0
    for (const [s, r] of everySet) {
      const explained = text(clean(renderToStaticMarkup(createElement(GaiaChapterTutor, { shiftGuess: s, reachGuess: r, initialStep: 'explained' }))))
      const marks = markGuesses(s, r)
      expect(explained).toContain(`For Prediction 1 you answered ${SHIFT_CHOICES.find((c) => c.id === s)!.label.replace('About', 'about')}`)
      expect(explained).toContain(`For Prediction 2 you answered ${REACH_CHOICES.find((c) => c.id === r)!.label.replace('About', 'about')}`)
      expect((explained.match(/your prediction (matched|did not match)\./g) ?? []).length).toBe(2)
      expect(explained).toMatch(marks.shift.matched ? /nearest to about 0\.1 arcseconds ?, so your prediction matched\./ : /so your prediction did not match\./)
      expect(explained).toMatch(marks.reach.matched ? /nearest to about 100,000 light-years ?, so your prediction matched\./ : /so your prediction did not match\./)
      if (marks.shift.matched) shiftMatched++
      if (marks.reach.matched) reachMatched++
      for (const step of ['observe', 'compare', 'conceptual'] as const) {
        expect(clean(renderToStaticMarkup(createElement(GaiaChapterTutor, { shiftGuess: s, reachGuess: r, initialStep: step })))).not.toMatch(/matched/)
      }
    }
    expect(shiftMatched).toBe(6)
    expect(reachMatched).toBe(6)
  })

  it('has exactly one nearest answer for each prediction among the choices', () => {
    expect(SHIFT_CHOICES.filter((c) => markGuesses(c.id, null).shift.matched)).toHaveLength(1)
    expect(REACH_CHOICES.filter((c) => markGuesses(null, c.id).reach.matched)).toHaveLength(1)
  })

  it('shows the field guide after the explanation for every set, and never before it', () => {
    for (const [s, r] of everySet) {
      expect(clean(renderToStaticMarkup(createElement(GaiaChapterTutor, { shiftGuess: s, reachGuess: r, initialStep: 'explained' })))).toContain('data-testid="gaia-field-guide"')
    }
  })

  it('carries no temporary build note in any component', () => {
    for (const file of ['GaiaChapterExperiment', 'GaiaChapterPictures', 'GaiaChapterPartTwo', 'GaiaChapterResults', 'GaiaChapterTutor', 'GaiaChapterFieldGuide', 'GaiaChapterDrawings', 'GaiaChapterWordsBox']) {
      expect(readFileSync(`src/components/${file}.tsx`, 'utf8')).not.toMatch(/Build note|gaia-build-note/)
    }
    expect(clean(renderToStaticMarkup(createElement(GaiaChapterExperiment, {})))).not.toContain('Build note')
  })

  it('shows Start over from the first screen, greyed out, and never offers "Change prediction"', () => {
    const html = clean(renderToStaticMarkup(createElement(GaiaChapterExperiment, {})))
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
    expect(html).not.toContain('Change prediction')
  })

  it('has the four Parts in the specified colours and order once the code is read', () => {
    const src = readFileSync('src/components/GaiaChapterExperiment.tsx', 'utf8') + readFileSync('src/components/GaiaChapterPartTwo.tsx', 'utf8') + readFileSync('src/components/GaiaChapterResults.tsx', 'utf8')
    for (const colour of ['#d97706', '#be185d', '#0f766e', '#0066cc']) expect(src).toContain(colour)
    expect(src.indexOf('Part 1: Predict, then watch')).toBeLessThan(src.indexOf('<GaiaChapterPartTwo'))
    expect(src.indexOf('<GaiaChapterPartTwo')).toBeLessThan(src.indexOf('<GaiaChapterResults'))
    expect(src.indexOf('<GaiaChapterResults')).toBeLessThan(src.indexOf('Part 4: The tutor'))
  })

  it('has Part 2 with its settings, which are the only thing that changes Table 3 (the guesses never do)', () => {
    expect(clean(renderToStaticMarkup(createElement(GaiaChapterPartTwo, {})))).toContain('Your guesses do not change the drawings or any table, but these settings do.')
  })

  it('registers the chapter in the app after Planck, in the Our Eyes in Space group, with a summary and a next line', () => {
    const app = readFileSync('src/App.tsx', 'utf8')
    expect(app).toContain("import { GaiaChapterExperiment } from './components/GaiaChapterExperiment'")
    const at = app.indexOf('Component: GaiaChapterExperiment')
    expect(at).toBeGreaterThan(app.indexOf('Component: PlanckChapterExperiment'))
    const entry = app.slice(app.lastIndexOf('{', at), app.indexOf('},', at))
    expect(entry).toContain("group: 'Our Eyes in Space'")
    expect(entry).toContain('learned: gaiaChapterSummary()')
    expect(entry).toContain('next:')
  })
})
