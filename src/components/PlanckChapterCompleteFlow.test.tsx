import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { PictureDetector, PictureSky } from './PlanckChapterPictures'
import { PlanckChapterResults } from './PlanckChapterResults'
import { PlanckChapterTutor } from './PlanckChapterTutor'
import { PlanckChapterExperiment } from './PlanckChapterExperiment'
import { DETECTOR_CHOICES, markGuesses, PART_TWO_DEFAULTS, SKY_CHOICES, type DetectorChoiceId, type SkyChoiceId } from '../physics/planckChapter'

// Build step 8 (2026-12-21): the complete-flow check for Our Eyes in Space, Chapter 3 (Planck). Every one of the 36 sets of guesses (6 sky choices x 6 detector choices) is carried through Picture 1, Picture 2, Part 3 and
// the tutor's explanation without error, with the right marking each time, and with the real marks and Table 1 unchanged by any guess (CLAUDE.md §14, "Predictions and the Real Results"). Render checks only.
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const count = (html: string, text: string) => html.split(text).length - 1
const text = (html: string) => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')
const everySet: [SkyChoiceId, DetectorChoiceId][] = SKY_CHOICES.flatMap((s) => DETECTOR_CHOICES.map((d): [SkyChoiceId, DetectorChoiceId] => [s.id, d.id]))
// The real marks are the cyan and the grey ones: they must not move with a guess.
const real = (html: string) => (html.match(/<(polygon|rect|line|path)[^>]*(fill|stroke)="#(22d3ee|94a3b8|64748b)"[^>]*>/g) ?? []).join('')
const tableOne = (html: string) => html.slice(html.indexOf('Table 1. Check-up'), html.indexOf('Table 2. Your trial values'))
const stripTags = (html: string) => html.replace(/ \[your guess for Prediction \d: [^\]]*\]/g, '')
const results = (s: SkyChoiceId | null, d: DetectorChoiceId | null) => clean(renderToStaticMarkup(createElement(PlanckChapterResults, { skyGuess: s, detectorGuess: d, glowK: PART_TWO_DEFAULTS.glowK, detectorK: PART_TWO_DEFAULTS.detectorK })))

describe('Planck chapter: every set of guesses, start to finish', () => {
  it('has the 36 sets the specification describes', () => {
    expect(SKY_CHOICES).toHaveLength(6)
    expect(DETECTOR_CHOICES).toHaveLength(6)
    expect(everySet).toHaveLength(36)
  })

  it('draws one YOUR GUESS box on each picture for every set, at a place that follows the guess, and never moves a real mark', () => {
    const baseSky = real(clean(renderToStaticMarkup(createElement(PictureSky, { guessId: null }))))
    const baseDet = real(clean(renderToStaticMarkup(createElement(PictureDetector, { guessId: null }))))
    const arrowX = (html: string, y: number) => new RegExp(`<polygon points="([\\d.]+),${y} [\\d.]+,${y} [\\d.]+,${y + 18}" fill="#ffffff"`).exec(html)?.[1]
    const skyXs = new Set<string>()
    const detXs = new Set<string>()
    const detBars = new Set<string>()
    for (const [s, d] of everySet) {
      const p1 = clean(renderToStaticMarkup(createElement(PictureSky, { guessId: s })))
      const p2 = clean(renderToStaticMarkup(createElement(PictureDetector, { guessId: d })))
      expect(count(p1, 'YOUR GUESS (Prediction 1):')).toBe(1)
      expect(count(p2, 'YOUR GUESS (Prediction 2):')).toBe(1)
      expect(count(p2, 'YOUR GUESS, ')).toBe(1)
      expect(real(p1)).toBe(baseSky)
      expect(real(p2)).toBe(baseDet)
      skyXs.add(arrowX(p1, 178)!)
      detXs.add(arrowX(p2, 188)!)
      detBars.add(p2.slice(p2.indexOf('YOUR GUESS, '), p2.indexOf('YOUR GUESS, ') + 40))
    }
    expect(skyXs.size).toBe(6)
    expect(detXs.size).toBe(6)
    expect(detBars.size).toBe(6)
  })

  it('shows every guess in Part 3 as a guess only, tags only its own two Table 1 rows, and leaves Table 1 otherwise unchanged', () => {
    const base = tableOne(results(null, null))
    for (const [s, d] of everySet) {
      const html = results(s, d)
      const t = tableOne(html)
      expect(count(t, '[your guess for Prediction 1:')).toBe(1)
      expect(count(t, '[your guess for Prediction 2:')).toBe(1)
      expect(stripTags(t)).toBe(stripTags(base))
      expect(text(html)).not.toMatch(/\b(matched|correct|wrong)\b/i)
      const t2 = text(html.slice(html.indexOf('Table 2. Your trial values')))
      expect(t2.match(/The same\./g)?.length).toBeGreaterThanOrEqual(6)
    }
  })

  it('marks each guess in the tutor’s explanation against the nearest choice, and nowhere before it', () => {
    let skyMatched = 0
    let detMatched = 0
    for (const [s, d] of everySet) {
      const explained = text(clean(renderToStaticMarkup(createElement(PlanckChapterTutor, { skyGuess: s, detectorGuess: d, initialStep: 'explained' }))))
      const marks = markGuesses(s, d)
      expect(explained).toContain(marks.sky.matched ? 'about 3 K , so your prediction matched.' : 'so your prediction did not match.')
      expect(explained).toContain(`For Prediction 1 you answered ${SKY_CHOICES.find((c) => c.id === s)!.label.replace('About', 'about')}`)
      expect(explained).toContain(`For Prediction 2 you answered ${DETECTOR_CHOICES.find((c) => c.id === d)!.label.replace('About', 'about')}`)
      expect((explained.match(/your prediction (matched|did not match)\./g) ?? []).length).toBe(2)
      if (marks.sky.matched) skyMatched++
      if (marks.detector.matched) detMatched++
      for (const step of ['observe', 'compare', 'conceptual'] as const) {
        expect(clean(renderToStaticMarkup(createElement(PlanckChapterTutor, { skyGuess: s, detectorGuess: d, initialStep: step })))).not.toMatch(/matched/)
      }
    }
    expect(skyMatched).toBe(6)
    expect(detMatched).toBe(6)
  })

  it('has exactly one right answer for each prediction among the choices', () => {
    expect(SKY_CHOICES.filter((c) => markGuesses(c.id, null).sky.matched)).toHaveLength(1)
    expect(DETECTOR_CHOICES.filter((c) => markGuesses(null, c.id).detector.matched)).toHaveLength(1)
  })

  it('carries no temporary build note in any component', () => {
    for (const file of ['PlanckChapterExperiment', 'PlanckChapterPictures', 'PlanckChapterPartTwo', 'PlanckChapterResults', 'PlanckChapterTutor', 'PlanckChapterFieldGuide', 'PlanckChapterDrawings', 'PlanckChapterWordsBox']) {
      expect(readFileSync(`src/components/${file}.tsx`, 'utf8')).not.toMatch(/Build note|planck-build-note/)
    }
    expect(clean(renderToStaticMarkup(createElement(PlanckChapterExperiment, {})))).not.toContain('Build note')
  })

  it('shows Start over from the first screen, greyed out, and never offers "Change prediction"', () => {
    const html = clean(renderToStaticMarkup(createElement(PlanckChapterExperiment, {})))
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
    expect(html).not.toContain('Change prediction')
  })

  it('has the four Parts in the specified colours and order once the code is read', () => {
    const src = readFileSync('src/components/PlanckChapterExperiment.tsx', 'utf8') + readFileSync('src/components/PlanckChapterPartTwo.tsx', 'utf8') + readFileSync('src/components/PlanckChapterResults.tsx', 'utf8')
    for (const colour of ['#d97706', '#be185d', '#0f766e', '#0066cc']) expect(src).toContain(colour)
    expect(src.indexOf('Part 1: Predict, then watch')).toBeLessThan(src.indexOf('<PlanckChapterPartTwo'))
    expect(src.indexOf('<PlanckChapterPartTwo')).toBeLessThan(src.indexOf('<PlanckChapterResults'))
    expect(src.indexOf('<PlanckChapterResults')).toBeLessThan(src.indexOf('Part 4: The tutor'))
  })
})
