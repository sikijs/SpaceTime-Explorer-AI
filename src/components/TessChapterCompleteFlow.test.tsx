import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { PictureEarthDip, PictureJupiterDip } from './TessChapterPictures'
import { TessChapterResults } from './TessChapterResults'
import { TessChapterTutor } from './TessChapterTutor'
import { TessChapterExperiment } from './TessChapterExperiment'
import { TessChapterPartTwo } from './TessChapterPartTwo'
import { DEPTH_CHOICES, markGuesses, PART_TWO_DEFAULTS, type DepthChoiceId } from '../physics/tessChapter'

// Build step 8 (2026-12-22): the complete-flow check for Our Eyes in Space, Chapter 5 (TESS). Every one of the 36 sets of guesses (6 choices for Prediction 1 x 6 for Prediction 2) is carried through Picture 1,
// Picture 2, Part 3 and the tutor's explanation without error, with the right marking each time, and with the real marks and Tables 1 and 2 unchanged by any guess (CLAUDE.md §14, "Predictions and the Real
// Results"). Render checks only.
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const count = (html: string, text: string) => html.split(text).length - 1
const text = (html: string) => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')
const everySet: [DepthChoiceId, DepthChoiceId][] = DEPTH_CHOICES.flatMap((j) => DEPTH_CHOICES.map((e): [DepthChoiceId, DepthChoiceId] => [j.id, e.id]))
// The real marks are the cyan and the grey ones: they must not move with a guess.
const real = (html: string) => (html.match(/<(polygon|rect|line|path)[^>]*(fill|stroke)="#(22d3ee|94a3b8|64748b)"[^>]*>/g) ?? []).join('')
const white = (html: string) => (html.match(/<(polygon|rect|line|path)[^>]*(fill|stroke)="#ffffff"[^>]*>/g) ?? []).join('')
const tablesOneTwo = (html: string) => html.slice(html.indexOf('Table 1. Check-up'), html.indexOf('Table 3. Your trial values'))
const stripTags = (html: string) => html.replace(/ \[your guess for Prediction \d: [^\]]*\]/g, '')
const results = (j: DepthChoiceId | null, e: DepthChoiceId | null) =>
  clean(renderToStaticMarkup(createElement(TessChapterResults, { jupiterGuess: j, earthGuess: e, planetEarthRadii: PART_TWO_DEFAULTS.planetEarthRadii, starSunRadii: PART_TWO_DEFAULTS.starSunRadii, periodDays: PART_TWO_DEFAULTS.periodDays })))

describe('TESS chapter: every set of guesses, start to finish', () => {
  it('has the 36 sets the specification describes', () => {
    expect(DEPTH_CHOICES).toHaveLength(6)
    expect(everySet).toHaveLength(36)
  })

  it('draws one YOUR GUESS mark for each guess on each picture (two on Picture 2), at a place that follows the guess, and never moves a real mark', () => {
    const baseOne = real(clean(renderToStaticMarkup(createElement(PictureJupiterDip, { guessId: null }))))
    const baseTwo = real(clean(renderToStaticMarkup(createElement(PictureEarthDip, { guessId: null }))))
    const whiteOne = new Set<string>()
    const whiteTwo = new Set<string>()
    for (const [j, e] of everySet) {
      const p1 = clean(renderToStaticMarkup(createElement(PictureJupiterDip, { guessId: j })))
      const p2 = clean(renderToStaticMarkup(createElement(PictureEarthDip, { guessId: e })))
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
    for (const [j, e] of everySet) {
      const html = results(j, e)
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
    let jupiterMatched = 0
    let earthMatched = 0
    for (const [j, e] of everySet) {
      const explained = text(clean(renderToStaticMarkup(createElement(TessChapterTutor, { jupiterGuess: j, earthGuess: e, initialStep: 'explained' }))))
      const marks = markGuesses(j, e)
      expect(explained).toContain(`For Prediction 1 you answered ${DEPTH_CHOICES.find((c) => c.id === j)!.label.replace('About', 'about')}`)
      expect(explained).toContain(`For Prediction 2 you answered ${DEPTH_CHOICES.find((c) => c.id === e)!.label.replace('About', 'about')}`)
      expect((explained.match(/your prediction (matched|did not match)\./g) ?? []).length).toBe(2)
      expect(explained).toMatch(marks.jupiter.matched ? /nearest to about 1 percent ?, so your prediction matched\./ : /so your prediction did not match\./)
      expect(explained).toMatch(marks.earth.matched ? /nearest to about 0\.01 percent ?, so your prediction matched\./ : /so your prediction did not match\./)
      if (marks.jupiter.matched) jupiterMatched++
      if (marks.earth.matched) earthMatched++
      for (const step of ['observe', 'compare', 'conceptual'] as const) {
        expect(clean(renderToStaticMarkup(createElement(TessChapterTutor, { jupiterGuess: j, earthGuess: e, initialStep: step })))).not.toMatch(/matched/)
      }
    }
    expect(jupiterMatched).toBe(6)
    expect(earthMatched).toBe(6)
  })

  it('has exactly one nearest choice for each prediction', () => {
    expect(DEPTH_CHOICES.filter((c) => markGuesses(c.id, null).jupiter.matched)).toHaveLength(1)
    expect(DEPTH_CHOICES.filter((c) => markGuesses(null, c.id).earth.matched)).toHaveLength(1)
  })

  it('shows the field guide after the explanation for every set, and never before it', () => {
    for (const [j, e] of everySet) {
      expect(clean(renderToStaticMarkup(createElement(TessChapterTutor, { jupiterGuess: j, earthGuess: e, initialStep: 'explained' })))).toContain('data-testid="tess-field-guide"')
    }
    for (const step of ['observe', 'compare', 'conceptual'] as const) {
      expect(clean(renderToStaticMarkup(createElement(TessChapterTutor, { jupiterGuess: 'd1', earthGuess: 'd0_01', initialStep: step })))).not.toContain('tess-field-guide')
    }
  })

  it('carries no temporary build note in any component', () => {
    for (const file of ['TessChapterExperiment', 'TessChapterPictures', 'TessChapterPartTwo', 'TessChapterResults', 'TessChapterTutor', 'TessChapterFieldGuide', 'TessChapterDrawings', 'TessChapterWordsBox']) {
      expect(readFileSync(`src/components/${file}.tsx`, 'utf8')).not.toMatch(/Build note|tess-build-note/)
    }
    expect(clean(renderToStaticMarkup(createElement(TessChapterExperiment, {})))).not.toContain('Build note')
  })

  it('shows Start over from the first screen, greyed out, and never offers "Change prediction"', () => {
    const html = clean(renderToStaticMarkup(createElement(TessChapterExperiment, {})))
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
    expect(html).not.toContain('Change prediction')
  })

  it('has the four Parts in the specified colours and order once the code is read', () => {
    const src = readFileSync('src/components/TessChapterExperiment.tsx', 'utf8') + readFileSync('src/components/TessChapterPartTwo.tsx', 'utf8') + readFileSync('src/components/TessChapterResults.tsx', 'utf8')
    for (const colour of ['#d97706', '#be185d', '#0f766e', '#0066cc']) expect(src).toContain(colour)
    expect(src.indexOf('Part 1: Predict, then watch')).toBeLessThan(src.indexOf('<TessChapterPartTwo'))
    expect(src.indexOf('<TessChapterPartTwo')).toBeLessThan(src.indexOf('<TessChapterResults'))
    expect(src.indexOf('<TessChapterResults')).toBeLessThan(src.indexOf('Part 4: The tutor'))
  })

  it('has Part 2 telling the learner that the guesses change nothing and the settings do', () => {
    expect(clean(renderToStaticMarkup(createElement(TessChapterPartTwo, {})))).toContain('Your guesses do not change the drawings or any table, but these settings do.')
  })

  it('registers the chapter in the app after Gaia, in the Our Eyes in Space group, with a summary and a next line', () => {
    const app = readFileSync('src/App.tsx', 'utf8')
    expect(app).toContain("import { TessChapterExperiment } from './components/TessChapterExperiment'")
    const at = app.indexOf('Component: TessChapterExperiment')
    expect(at).toBeGreaterThan(app.indexOf('Component: GaiaChapterExperiment'))
    const entry = app.slice(app.lastIndexOf('{', at), app.indexOf('},', at))
    expect(entry).toContain("group: 'Our Eyes in Space'")
    expect(entry).toContain('learned: tessChapterSummary()')
    expect(entry).toContain('next:')
  })
})
