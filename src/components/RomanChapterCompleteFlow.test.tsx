import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { PictureField, PicturePixels } from './RomanChapterPictures'
import { RomanChapterResults } from './RomanChapterResults'
import { RomanChapterTutor } from './RomanChapterTutor'
import { RomanChapterExperiment } from './RomanChapterExperiment'
import { RomanChapterPartTwo, ROMAN_TRIAL_START } from './RomanChapterPartTwo'
import { FIELD_CHOICES, markGuesses, PIXEL_CHOICES, type FieldChoiceId, type PixelChoiceId } from '../physics/romanChapter'

// Build step 8 (2026-12-23): the complete-flow check for Our Eyes in Space, Chapter 8 (Roman). Every one of the 36 sets of guesses (6 choices for Prediction 1 x 6 for Prediction 2) is carried through Picture 1,
// Picture 2, Part 3 and the tutor's explanation without error, with the right marking each time, and with the real marks and Tables 1 and 2 unchanged by any guess (CLAUDE.md §14, "Predictions and the Real
// Results"). Render checks only.
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const count = (html: string, text: string) => html.split(text).length - 1
const text = (html: string) => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')
const everySet: [FieldChoiceId, PixelChoiceId][] = FIELD_CHOICES.flatMap((f) => PIXEL_CHOICES.map((p): [FieldChoiceId, PixelChoiceId] => [f.id, p.id]))
// The real marks are the cyan and amber ones and the grey reference shapes: they must not move with a guess.
const REAL = '#(22d3ee|f59e0b|94a3b8|cbd5e1|9ca3af|0b1630)'
const real = (html: string) => (html.match(new RegExp(`<(polygon|rect|line|path|circle)[^>]*(fill|stroke)="${REAL}"[^>]*>`, 'g')) ?? []).join('')
const white = (html: string) => (html.match(/<(polygon|rect|line|path)[^>]*(fill|stroke)="#ffffff"[^>]*>/g) ?? []).join('')
const tablesOneTwo = (html: string) => html.slice(html.indexOf('Table 1. Check-up'), html.indexOf('Table 3. Your trial camera'))
const stripTags = (html: string) => html.replace(/ \[your guess for Prediction \d: [^\]]*\]/g, '')
const results = (f: FieldChoiceId | null, p: PixelChoiceId | null) => clean(renderToStaticMarkup(createElement(RomanChapterResults, { fieldGuess: f, pixelGuess: p, trial: ROMAN_TRIAL_START })))
const tutor = (f: FieldChoiceId | null, p: PixelChoiceId | null, step: 'observe' | 'compare' | 'conceptual' | 'explained') => clean(renderToStaticMarkup(createElement(RomanChapterTutor, { fieldGuess: f, pixelGuess: p, initialStep: step })))

describe('Roman chapter: every set of guesses, start to finish', () => {
  it('has the 36 sets the specification describes', () => {
    expect(FIELD_CHOICES).toHaveLength(6)
    expect(PIXEL_CHOICES).toHaveLength(6)
    expect(everySet).toHaveLength(36)
  })

  it('draws the YOUR GUESS marks for each guess on each picture, at a place that follows the guess, and never moves a real mark', () => {
    const baseOne = real(clean(renderToStaticMarkup(createElement(PictureField, { guessId: null }))))
    const baseTwo = real(clean(renderToStaticMarkup(createElement(PicturePixels, { guessId: null }))))
    const whiteOne = new Set<string>()
    const whiteTwo = new Set<string>()
    for (const [f, p] of everySet) {
      const p1 = clean(renderToStaticMarkup(createElement(PictureField, { guessId: f })))
      const p2 = clean(renderToStaticMarkup(createElement(PicturePixels, { guessId: p })))
      expect(count(p1, 'YOUR GUESS (Prediction 1):')).toBe(1)
      expect(count(p2, 'YOUR GUESS (Prediction 2):')).toBe(1)
      expect(count(p1, 'stroke-dasharray="8 5"')).toBe(1)
      expect(real(p1)).toBe(baseOne)
      expect(real(p2)).toBe(baseTwo)
      whiteOne.add(white(p1))
      whiteTwo.add(white(p2))
    }
    expect(baseOne.length).toBeGreaterThan(100)
    expect(baseTwo.length).toBeGreaterThan(100)
    expect(whiteOne.size).toBe(6)
    expect(whiteTwo.size).toBe(6)
  })

  it('shows every guess in Part 3 as a guess only, tags only its own two Table 1 rows, and leaves Tables 1 and 2 otherwise unchanged', () => {
    const base = tablesOneTwo(text(results(null, null)))
    expect(base.length).toBeGreaterThan(500)
    for (const [f, p] of everySet) {
      const html = results(f, p)
      const t = tablesOneTwo(text(html))
      expect(count(t, '[your guess for Prediction 1:')).toBe(1)
      expect(count(t, '[your guess for Prediction 2:')).toBe(1)
      expect(stripTags(t)).toBe(stripTags(base))
      expect(text(html)).not.toMatch(/\b(matched|correct|wrong)\b/i)
    }
  })

  it('makes Table 3 depend on the settings and never on a guess', () => {
    const t3 = (html: string) => text(html.slice(html.indexOf('Table 3. Your trial camera')))
    const a = t3(results(null, null))
    for (const [f, p] of everySet) expect(t3(results(f, p)).replace(/ \[your guess for Prediction \d: [^\]]*\]/g, '')).toBe(a.replace(/ \[your guess for Prediction \d: [^\]]*\]/g, ''))
  })

  it('marks each guess in the tutor’s explanation against the nearest choice, and nowhere before it', () => {
    let fieldMatched = 0
    let pixelMatched = 0
    for (const [f, p] of everySet) {
      const explained = text(tutor(f, p, 'explained'))
      const marks = markGuesses(f, p)
      expect(explained).toContain(`For Prediction 1 you answered ${FIELD_CHOICES.find((c) => c.id === f)!.label.replace('About', 'about')}`)
      expect(explained).toContain(`For Prediction 2 you answered ${PIXEL_CHOICES.find((c) => c.id === p)!.label.replace('About', 'about')}`)
      expect((explained.match(/your prediction (matched|did not match)\./g) ?? []).length).toBe(2)
      expect(explained).toMatch(marks.field.matched ? /so your prediction matched\./ : /so your prediction did not match\./)
      if (marks.field.matched) fieldMatched++
      if (marks.pixels.matched) pixelMatched++
      for (const step of ['observe', 'compare', 'conceptual'] as const) expect(tutor(f, p, step)).not.toMatch(/matched/)
    }
    expect(fieldMatched).toBe(6)
    expect(pixelMatched).toBe(6)
  })

  it('has exactly one nearest choice for each prediction', () => {
    expect(FIELD_CHOICES.filter((c) => markGuesses(c.id, null).field.matched)).toHaveLength(1)
    expect(PIXEL_CHOICES.filter((c) => markGuesses(null, c.id).pixels.matched)).toHaveLength(1)
  })

  it('shows the field guide after the explanation for every set, and never before it', () => {
    for (const [f, p] of everySet) expect(tutor(f, p, 'explained')).toContain('data-testid="roman-guide-patch"')
    for (const step of ['observe', 'compare', 'conceptual'] as const) expect(tutor('f30', 'p100', step)).not.toContain('roman-guide-patch')
  })

  it('carries no temporary build note in any component, and none on the page', () => {
    for (const file of ['RomanChapterExperiment', 'RomanChapterIntroMore', 'RomanChapterPicture', 'RomanChapterPictures', 'RomanChapterPartTwo', 'RomanChapterDrawings', 'RomanChapterResults', 'RomanChapterTutor', 'RomanChapterFieldGuide', 'RomanChapterWordsBox']) {
      expect(readFileSync(`src/components/${file}.tsx`, 'utf8')).not.toMatch(/Build note|roman-build-note/)
    }
    expect(clean(renderToStaticMarkup(createElement(RomanChapterExperiment, {})))).not.toContain('Build note')
  })

  it('shows Start over from the first screen, greyed out, and never offers "Change prediction"', () => {
    const html = clean(renderToStaticMarkup(createElement(RomanChapterExperiment, {})))
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
    expect(html).not.toContain('Change prediction')
    expect(readFileSync('src/components/RomanChapterExperiment.tsx', 'utf8')).toContain('Your prediction is locked while you try other settings. To change it, press Start over.')
  })

  it('has the four Parts in the specified colours and order once the code is read', () => {
    const exp = readFileSync('src/components/RomanChapterExperiment.tsx', 'utf8')
    const src = exp + readFileSync('src/components/RomanChapterPartTwo.tsx', 'utf8') + readFileSync('src/components/RomanChapterResults.tsx', 'utf8')
    for (const colour of ['#d97706', '#be185d', '#0f766e', '#0066cc']) expect(src).toContain(colour)
    expect(exp.indexOf('Part 1: Predict, then watch')).toBeLessThan(exp.indexOf('<RomanChapterPartTwo'))
    expect(exp.indexOf('<RomanChapterPartTwo')).toBeLessThan(exp.indexOf('<RomanChapterResults'))
    expect(exp.indexOf('<RomanChapterResults')).toBeLessThan(exp.indexOf('Part 4: The tutor'))
    // Parts 2 to 4 appear as soon as the first Run has finished (CLAUDE.md §14), and not behind any other step.
    expect(exp).toMatch(/\{done && \(\s*<>[\s\S]*<RomanChapterPartTwo/)
  })

  it('has Part 2 telling the learner that the guesses change nothing and the settings do', () => {
    expect(clean(renderToStaticMarkup(createElement(RomanChapterPartTwo, {})))).toContain('Your guesses do not change the drawings or any table, but these settings do.')
  })

  it('keeps the introduction free of the answers: none of the real numbers appears before the run', () => {
    const html = clean(renderToStaticMarkup(createElement(RomanChapterExperiment, {})))
    const intro = text(html.slice(0, html.indexOf('Part 1: Predict, then watch')))
    for (const forbidden of ['217.7', '293.7', '218 ', '294 ', '1,028,196', 'at least 100', '432 pointings', '÷ 0.00129']) expect(intro).not.toContain(forbidden)
  })

  it('registers the chapter in the app after Euclid, in the Our Eyes in Space group, with a summary and a next line', () => {
    const app = readFileSync('src/App.tsx', 'utf8')
    expect(app).toContain("import { RomanChapterExperiment } from './components/RomanChapterExperiment'")
    const at = app.indexOf('Component: RomanChapterExperiment')
    expect(at).toBeGreaterThan(app.indexOf('Component: EuclidChapterExperiment'))
    const entry = app.slice(app.lastIndexOf('{', at), app.indexOf('},', at))
    expect(entry).toContain("group: 'Our Eyes in Space'")
    expect(entry).toContain('learned: romanChapterSummary()')
    expect(entry).toContain('next:')
  })
})
