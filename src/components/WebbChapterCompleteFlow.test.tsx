import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { PictureGreenLanding, PictureUltravioletLanding } from './WebbChapterPictures'
import { WebbChapterResults } from './WebbChapterResults'
import { WebbChapterTutor } from './WebbChapterTutor'
import { WebbChapterExperiment } from './WebbChapterExperiment'
import { WebbChapterPartTwo } from './WebbChapterPartTwo'
import { markGuesses, WAVELENGTH_CHOICES, WEBB_PART_TWO_DEFAULTS, type WavelengthChoiceId } from '../physics/webbChapter'

// Build step 8 (2026-12-23): the complete-flow check for Our Eyes in Space, Chapter 6 (Webb). Every one of the 36 sets of guesses (6 choices for Prediction 1 x 6 for Prediction 2) is carried through Picture 1,
// Picture 2, Part 3 and the tutor's explanation without error, with the right marking each time, and with the real marks and Tables 1 and 2 unchanged by any guess (CLAUDE.md §14, "Predictions and the Real
// Results"). Render checks only.
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const count = (html: string, text: string) => html.split(text).length - 1
const text = (html: string) => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')
const everySet: [WavelengthChoiceId, WavelengthChoiceId][] = WAVELENGTH_CHOICES.flatMap((g) => WAVELENGTH_CHOICES.map((u): [WavelengthChoiceId, WavelengthChoiceId] => [g.id, u.id]))
// The real marks are the cyan, the violet, the green and the grey and violet range bars: they must not move with a guess.
const REAL = '#(22d3ee|a78bfa|4ade80|94a3b8|475569|7c3aed|4c1d95|5b21b6)'
const real = (html: string) => (html.match(new RegExp(`<(polygon|rect|line|path|circle)[^>]*(fill|stroke)="${REAL}"[^>]*>`, 'g')) ?? []).join('')
const white = (html: string) => (html.match(/<(polygon|rect|line|path)[^>]*(fill|stroke)="#ffffff"[^>]*>/g) ?? []).join('')
const tablesOneTwo = (html: string) => html.slice(html.indexOf('Table 1. Check-up'), html.indexOf('Table 3. Your trial values'))
const stripTags = (html: string) => html.replace(/ \[your guess for Prediction \d: [^\]]*\]/g, '')
const results = (g: WavelengthChoiceId | null, u: WavelengthChoiceId | null) =>
  clean(renderToStaticMarkup(createElement(WebbChapterResults, { greenGuess: g, ultravioletGuess: u, z: WEBB_PART_TWO_DEFAULTS.z, emittedNm: WEBB_PART_TWO_DEFAULTS.emittedNm })))
const tutor = (g: WavelengthChoiceId | null, u: WavelengthChoiceId | null, step: 'observe' | 'compare' | 'conceptual' | 'explained') =>
  clean(renderToStaticMarkup(createElement(WebbChapterTutor, { greenGuess: g, ultravioletGuess: u, initialStep: step })))

describe('Webb chapter: every set of guesses, start to finish', () => {
  it('has the 36 sets the specification describes', () => {
    expect(WAVELENGTH_CHOICES).toHaveLength(6)
    expect(everySet).toHaveLength(36)
  })

  it('draws the YOUR GUESS marks for each guess on each picture (one on Picture 1, two on Picture 2), at a place that follows the guess, and never moves a real mark', () => {
    const baseOne = real(clean(renderToStaticMarkup(createElement(PictureGreenLanding, { guessId: null }))))
    const baseTwo = real(clean(renderToStaticMarkup(createElement(PictureUltravioletLanding, { guessId: null }))))
    const whiteOne = new Set<string>()
    const whiteTwo = new Set<string>()
    for (const [g, u] of everySet) {
      const p1 = clean(renderToStaticMarkup(createElement(PictureGreenLanding, { guessId: g })))
      const p2 = clean(renderToStaticMarkup(createElement(PictureUltravioletLanding, { guessId: u })))
      expect(count(p1, 'YOUR GUESS (Prediction 1):')).toBe(1)
      expect(count(p2, 'YOUR GUESS (Prediction 2)')).toBe(2)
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

  it('shows every guess in Part 3 as a guess only, tags only its own two Table 2 rows, and leaves Tables 1 and 2 otherwise unchanged', () => {
    const base = tablesOneTwo(text(results(null, null)))
    for (const [g, u] of everySet) {
      const html = results(g, u)
      const t = tablesOneTwo(text(html))
      expect(count(t, '[your guess for Prediction 1:')).toBe(1)
      expect(count(t, '[your guess for Prediction 2:')).toBe(1)
      expect(stripTags(t)).toBe(stripTags(base))
      expect(text(html)).not.toMatch(/\b(matched|correct|wrong)\b/i)
      const t3 = text(html.slice(html.indexOf('Table 3. Your trial values')))
      expect(t3.match(/The same\./g)?.length).toBeGreaterThanOrEqual(5)
    }
  })

  it('marks each guess in the tutor’s explanation against the nearest choice, and nowhere before it', () => {
    let greenMatched = 0
    let uvMatched = 0
    for (const [g, u] of everySet) {
      const explained = text(tutor(g, u, 'explained'))
      const marks = markGuesses(g, u)
      expect(explained).toContain(`For Prediction 1 you answered ${WAVELENGTH_CHOICES.find((c) => c.id === g)!.label.replace('About', 'about')}`)
      expect(explained).toContain(`For Prediction 2 you answered ${WAVELENGTH_CHOICES.find((c) => c.id === u)!.label.replace('About', 'about')}`)
      expect((explained.match(/your prediction (matched|did not match)\./g) ?? []).length).toBe(2)
      expect(explained).toMatch(marks.green.matched ? /nearest to about 10 micrometres ?, so your prediction matched\./ : /so your prediction did not match\./)
      expect(explained).toMatch(marks.ultraviolet.matched ? /nearest to about 2 micrometres ?, so your prediction matched\./ : /so your prediction did not match\./)
      if (marks.green.matched) greenMatched++
      if (marks.ultraviolet.matched) uvMatched++
      for (const step of ['observe', 'compare', 'conceptual'] as const) {
        expect(tutor(g, u, step)).not.toMatch(/matched/)
      }
    }
    expect(greenMatched).toBe(6)
    expect(uvMatched).toBe(6)
  })

  it('has exactly one nearest choice for each prediction', () => {
    expect(WAVELENGTH_CHOICES.filter((c) => markGuesses(c.id, null).green.matched)).toHaveLength(1)
    expect(WAVELENGTH_CHOICES.filter((c) => markGuesses(null, c.id).ultraviolet.matched)).toHaveLength(1)
  })

  it('shows the field guide after the explanation for every set, and never before it', () => {
    for (const [g, u] of everySet) expect(tutor(g, u, 'explained')).toContain('data-testid="webb-field-guide"')
    for (const step of ['observe', 'compare', 'conceptual'] as const) expect(tutor('w10', 'w2', step)).not.toContain('webb-field-guide')
  })

  it('carries no temporary build note in any component, and none on the page', () => {
    for (const file of ['WebbChapterExperiment', 'WebbChapterPictures', 'WebbChapterPartTwo', 'WebbChapterDrawings', 'WebbChapterResults', 'WebbChapterTutor', 'WebbChapterFieldGuide', 'WebbChapterWordsBox']) {
      expect(readFileSync(`src/components/${file}.tsx`, 'utf8')).not.toMatch(/Build note|webb-build-note/)
    }
    expect(clean(renderToStaticMarkup(createElement(WebbChapterExperiment, {})))).not.toContain('Build note')
  })

  it('shows Start over from the first screen, greyed out, and never offers "Change prediction"', () => {
    const html = clean(renderToStaticMarkup(createElement(WebbChapterExperiment, {})))
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
    expect(html).not.toContain('Change prediction')
    expect(readFileSync('src/components/WebbChapterExperiment.tsx', 'utf8')).toContain('Your prediction is locked while you try other settings. To change it, press Start over.')
  })

  it('has the four Parts in the specified colours and order once the code is read', () => {
    const exp = readFileSync('src/components/WebbChapterExperiment.tsx', 'utf8')
    const src = exp + readFileSync('src/components/WebbChapterPartTwo.tsx', 'utf8') + readFileSync('src/components/WebbChapterResults.tsx', 'utf8')
    for (const colour of ['#d97706', '#be185d', '#0f766e', '#0066cc']) expect(src).toContain(colour)
    expect(exp.indexOf('Part 1: Predict, then watch')).toBeLessThan(exp.indexOf('<WebbChapterPartTwo'))
    expect(exp.indexOf('<WebbChapterPartTwo')).toBeLessThan(exp.indexOf('<WebbChapterResults'))
    expect(exp.indexOf('<WebbChapterResults')).toBeLessThan(exp.indexOf('Part 4: The tutor'))
    // Parts 2 to 4 appear as soon as the first Run has finished (CLAUDE.md §14), and not behind any other step.
    expect(exp).toMatch(/\{done && \(\s*<>[\s\S]*<WebbChapterPartTwo/)
  })

  it('has Part 2 telling the learner that the guesses change nothing and the settings do', () => {
    expect(clean(renderToStaticMarkup(createElement(WebbChapterPartTwo, {})))).toContain('Your guesses do not change the drawings or any table, but these settings do.')
  })

  it('keeps the introduction free of the answers: none of the real numbers appears before the run', () => {
    const html = clean(renderToStaticMarkup(createElement(WebbChapterExperiment, {})))
    const intro = text(html.slice(0, html.indexOf('Part 1: Predict, then watch')))
    for (const forbidden of ['15.44', '8.49', '8,492', '1.88', '1,877', '(1 + z) ×', 'Hubble: 0.1']) expect(intro).not.toContain(forbidden)
  })

  it('registers the chapter in the app after TESS, in the Our Eyes in Space group, with a summary and a next line', () => {
    const app = readFileSync('src/App.tsx', 'utf8')
    expect(app).toContain("import { WebbChapterExperiment } from './components/WebbChapterExperiment'")
    const at = app.indexOf('Component: WebbChapterExperiment')
    expect(at).toBeGreaterThan(app.indexOf('Component: TessChapterExperiment'))
    const entry = app.slice(app.lastIndexOf('{', at), app.indexOf('},', at))
    expect(entry).toContain("group: 'Our Eyes in Space'")
    expect(entry).toContain('learned: webbChapterSummary()')
    expect(entry).toContain('next:')
  })
})
