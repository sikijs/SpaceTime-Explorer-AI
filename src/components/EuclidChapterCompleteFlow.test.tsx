import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { PictureMoonCount, PictureSurveyShare } from './EuclidChapterPictures'
import { EuclidChapterResults } from './EuclidChapterResults'
import { EuclidChapterTutor } from './EuclidChapterTutor'
import { EuclidChapterExperiment } from './EuclidChapterExperiment'
import { EuclidChapterPartTwo } from './EuclidChapterPartTwo'
import { markGuesses, MOON_CHOICES, SHARE_CHOICES, type MoonChoiceId, type ShareChoiceId } from '../physics/euclidChapter'

// Build step 8 (2026-12-23): the complete-flow check for Our Eyes in Space, Chapter 7 (Euclid). Every one of the 36 sets of guesses (6 choices for Prediction 1 x 6 for Prediction 2) is carried through Picture 1,
// Picture 2, Part 3 and the tutor's explanation without error, with the right marking each time, and with the real marks and Tables 1 and 2 unchanged by any guess (CLAUDE.md §14, "Predictions and the Real
// Results"). Render checks only.
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const count = (html: string, text: string) => html.split(text).length - 1
const text = (html: string) => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')
const everySet: [ShareChoiceId, MoonChoiceId][] = SHARE_CHOICES.flatMap((s) => MOON_CHOICES.map((m): [ShareChoiceId, MoonChoiceId] => [s.id, m.id]))
// The real marks are the cyan ones, the Moon and the grey axis lines: they must not move with a guess.
const REAL = '#(22d3ee|94a3b8|cbd5e1|e2e8f0)'
const real = (html: string) => (html.match(new RegExp(`<(polygon|rect|line|path|circle)[^>]*(fill|stroke)="${REAL}"[^>]*>`, 'g')) ?? []).join('')
const white = (html: string) => (html.match(/<(polygon|rect|line|path)[^>]*(fill|stroke)="#ffffff"[^>]*>/g) ?? []).join('')
const tablesOneTwo = (html: string) => html.slice(html.indexOf('Table 1. Check-up'), html.indexOf('Table 3. Your trial values'))
const stripTags = (html: string) => html.replace(/ \[your guess for Prediction \d: [^\]]*\]/g, '')
const results = (s: ShareChoiceId | null, m: MoonChoiceId | null) => clean(renderToStaticMarkup(createElement(EuclidChapterResults, { shareGuess: s, moonGuess: m, areaDeg2: 1900, camera: 'uvis' })))
const tutor = (s: ShareChoiceId | null, m: MoonChoiceId | null, step: 'observe' | 'compare' | 'conceptual' | 'explained') => clean(renderToStaticMarkup(createElement(EuclidChapterTutor, { shareGuess: s, moonGuess: m, initialStep: step })))

describe('Euclid chapter: every set of guesses, start to finish', () => {
  it('has the 36 sets the specification describes', () => {
    expect(SHARE_CHOICES).toHaveLength(6)
    expect(MOON_CHOICES).toHaveLength(6)
    expect(everySet).toHaveLength(36)
  })

  it('draws the YOUR GUESS marks for each guess on each picture, at a place that follows the guess, and never moves a real mark', () => {
    const baseOne = real(clean(renderToStaticMarkup(createElement(PictureSurveyShare, { guessId: null }))))
    const baseTwo = real(clean(renderToStaticMarkup(createElement(PictureMoonCount, { guessId: null }))))
    const whiteOne = new Set<string>()
    const whiteTwo = new Set<string>()
    for (const [s, m] of everySet) {
      const p1 = clean(renderToStaticMarkup(createElement(PictureSurveyShare, { guessId: s })))
      const p2 = clean(renderToStaticMarkup(createElement(PictureMoonCount, { guessId: m })))
      expect(count(p1, 'YOUR GUESS (Prediction 1):')).toBe(1)
      expect(count(p2, 'YOUR GUESS (Prediction 2):')).toBe(1)
      expect(count(p1, 'stroke-dasharray="8 5"')).toBe(1)
      expect(count(p2, 'stroke-dasharray="8 5"')).toBe(1)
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
    for (const [s, m] of everySet) {
      const html = results(s, m)
      const t = tablesOneTwo(text(html))
      expect(count(t, '[your guess for Prediction 1:')).toBe(1)
      expect(count(t, '[your guess for Prediction 2:')).toBe(1)
      expect(stripTags(t)).toBe(stripTags(base))
      expect(text(html)).not.toMatch(/\b(matched|correct|wrong)\b/i)
      const t3 = text(html.slice(html.indexOf('Table 3. Your trial values')))
      expect(t3.match(/The same\./g)?.length).toBeGreaterThanOrEqual(6)
    }
  })

  it('marks each guess in the tutor’s explanation against the nearest choice, and nowhere before it', () => {
    let shareMatched = 0
    let moonMatched = 0
    for (const [s, m] of everySet) {
      const explained = text(tutor(s, m, 'explained'))
      const marks = markGuesses(s, m)
      expect(explained).toContain(`For Prediction 1 you answered ${SHARE_CHOICES.find((c) => c.id === s)!.label.replace('About', 'about')}`)
      expect(explained).toContain(`For Prediction 2 you answered ${MOON_CHOICES.find((c) => c.id === m)!.label.replace('About', 'about')}`)
      expect((explained.match(/your prediction (matched|did not match)\./g) ?? []).length).toBe(2)
      expect(explained).toMatch(marks.share.matched ? /nearest to about 30 percent ?, so your prediction matched\./ : /so your prediction did not match\./)
      expect(explained).toMatch(marks.moons.matched ? /nearest to about 10,000 full Moons ?, so your prediction matched\./ : /so your prediction did not match\./)
      if (marks.share.matched) shareMatched++
      if (marks.moons.matched) moonMatched++
      for (const step of ['observe', 'compare', 'conceptual'] as const) expect(tutor(s, m, step)).not.toMatch(/matched/)
    }
    expect(shareMatched).toBe(6)
    expect(moonMatched).toBe(6)
  })

  it('has exactly one nearest choice for each prediction', () => {
    expect(SHARE_CHOICES.filter((c) => markGuesses(c.id, null).share.matched)).toHaveLength(1)
    expect(MOON_CHOICES.filter((c) => markGuesses(null, c.id).moons.matched)).toHaveLength(1)
  })

  it('shows the field guide after the explanation for every set, and never before it', () => {
    for (const [s, m] of everySet) expect(tutor(s, m, 'explained')).toContain('data-testid="euclid-field-guide"')
    for (const step of ['observe', 'compare', 'conceptual'] as const) expect(tutor('s30', 'm10k', step)).not.toContain('euclid-field-guide')
  })

  it('carries no temporary build note in any component, and none on the page', () => {
    for (const file of ['EuclidChapterExperiment', 'EuclidChapterPictures', 'EuclidChapterPartTwo', 'EuclidChapterDrawings', 'EuclidChapterResults', 'EuclidChapterTutor', 'EuclidChapterFieldGuide', 'EuclidChapterWordsBox']) {
      expect(readFileSync(`src/components/${file}.tsx`, 'utf8')).not.toMatch(/Build note|euclid-build-note/)
    }
    expect(clean(renderToStaticMarkup(createElement(EuclidChapterExperiment, {})))).not.toContain('Build note')
  })

  it('shows Start over from the first screen, greyed out, and never offers "Change prediction"', () => {
    const html = clean(renderToStaticMarkup(createElement(EuclidChapterExperiment, {})))
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
    expect(html).not.toContain('Change prediction')
    expect(readFileSync('src/components/EuclidChapterExperiment.tsx', 'utf8')).toContain('Your prediction is locked while you try other settings. To change it, press Start over.')
  })

  it('has the four Parts in the specified colours and order once the code is read', () => {
    const exp = readFileSync('src/components/EuclidChapterExperiment.tsx', 'utf8')
    const src = exp + readFileSync('src/components/EuclidChapterPartTwo.tsx', 'utf8') + readFileSync('src/components/EuclidChapterResults.tsx', 'utf8')
    for (const colour of ['#d97706', '#be185d', '#0f766e', '#0066cc']) expect(src).toContain(colour)
    expect(exp.indexOf('Part 1: Predict, then watch')).toBeLessThan(exp.indexOf('<EuclidChapterPartTwo'))
    expect(exp.indexOf('<EuclidChapterPartTwo')).toBeLessThan(exp.indexOf('<EuclidChapterResults'))
    expect(exp.indexOf('<EuclidChapterResults')).toBeLessThan(exp.indexOf('Part 4: The tutor'))
    // Parts 2 to 4 appear as soon as the first Run has finished (CLAUDE.md §14), and not behind any other step.
    expect(exp).toMatch(/\{done && \(\s*<>[\s\S]*<EuclidChapterPartTwo/)
  })

  it('has Part 2 telling the learner that the guesses change nothing and the settings do', () => {
    expect(clean(renderToStaticMarkup(createElement(EuclidChapterPartTwo, {})))).toContain('Your guesses do not change the drawings or any table, but these settings do.')
  })

  it('keeps the introduction free of the answers: none of the real numbers appears before the run', () => {
    const html = clean(renderToStaticMarkup(createElement(EuclidChapterExperiment, {})))
    const intro = text(html.slice(0, html.indexOf('Part 1: Predict, then watch')))
    for (const forbidden of ['33.9', '33.94', '9,67', '9,500', '9500', 'more than a third', '13.6', '÷ 41', '4π × (180']) expect(intro).not.toContain(forbidden)
  })

  it('registers the chapter in the app after Webb, in the Our Eyes in Space group, with a summary and a next line', () => {
    const app = readFileSync('src/App.tsx', 'utf8')
    expect(app).toContain("import { EuclidChapterExperiment } from './components/EuclidChapterExperiment'")
    const at = app.indexOf('Component: EuclidChapterExperiment')
    expect(at).toBeGreaterThan(app.indexOf('Component: WebbChapterExperiment'))
    const entry = app.slice(app.lastIndexOf('{', at), app.indexOf('},', at))
    expect(entry).toContain("group: 'Our Eyes in Space'")
    expect(entry).toContain('learned: euclidChapterSummary()')
    expect(entry).toContain('next:')
  })
})
