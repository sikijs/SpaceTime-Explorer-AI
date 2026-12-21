import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { PictureAngle, PictureEnergy } from './ChandraChapterPictures'
import { ChandraChapterResults } from './ChandraChapterResults'
import { ChandraChapterTutor } from './ChandraChapterTutor'
import { ANGLE_CHOICES, chandraNumbers, ENERGY_CHOICES, markGuesses, PART_TWO_DEFAULTS, type AngleChoiceId, type EnergyChoiceId } from '../physics/chandraChapter'

// Build step 8 (2026-12-21): the complete-flow check for Our Eyes in Space, Chapter 2 (Chandra). Every one of the 35 sets of guesses (7 energy choices x 5 angle choices) is carried through Picture 1, Picture 2, Part 3 and
// the tutor's explanation without error, with the right marking each time, and with the real marks and Table 1 unchanged by any guess (CLAUDE.md §14, "Predictions and the Real Results"). Render checks only.
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const count = (html: string, text: string) => html.split(text).length - 1
const everySet: [EnergyChoiceId, AngleChoiceId][] = ENERGY_CHOICES.flatMap((e) => ANGLE_CHOICES.map((a): [EnergyChoiceId, AngleChoiceId] => [e.id, a.id]))
const real = (html: string) => (html.match(/<(polygon|rect|line)[^>]*(fill|stroke)="#(22d3ee|94a3b8)"[^>]*>/g) ?? []).join('')
const tableOne = (html: string) => html.slice(html.indexOf('Table 1. Check-up'), html.indexOf('Table 2. Your trial values'))

describe('Chandra chapter: every set of guesses, start to finish', () => {
  it('has the 35 sets the specification describes', () => {
    expect(ENERGY_CHOICES).toHaveLength(7)
    expect(ANGLE_CHOICES).toHaveLength(5)
    expect(everySet).toHaveLength(35)
  })

  it('draws one YOUR GUESS box on each picture for every set, at a position that follows the guess, and never moves a real mark', () => {
    const baseEnergy = real(clean(renderToStaticMarkup(createElement(PictureEnergy, { guessId: null }))))
    const baseAngle = real(clean(renderToStaticMarkup(createElement(PictureAngle, { guessId: null }))))
    const arrowX = (html: string) => html.match(/<polygon points="([\d.]+),\d+ [\d.]+,\d+ [\d.]+,\d+" fill="#ffffff"/)?.[1]
    const energyXs = new Set<string>()
    const angleXs = new Set<string>()
    for (const [e, a] of everySet) {
      const p1 = clean(renderToStaticMarkup(createElement(PictureEnergy, { guessId: e })))
      const p2 = clean(renderToStaticMarkup(createElement(PictureAngle, { guessId: a })))
      expect(count(p1, 'YOUR GUESS (Prediction 1):')).toBe(1)
      expect(count(p2, 'YOUR GUESS (Prediction 2):')).toBe(1)
      expect(real(p1)).toBe(baseEnergy)
      expect(real(p2)).toBe(baseAngle)
      energyXs.add(arrowX(p1)!)
      angleXs.add(arrowX(p2)!)
    }
    expect(energyXs.size).toBe(7)
    expect(angleXs.size).toBe(5)
  })

  it('shows every guess in Part 3 as a guess only, tags only its own two Table 1 rows, and leaves Table 1 otherwise unchanged', () => {
    const none = clean(renderToStaticMarkup(createElement(ChandraChapterResults, { energyGuess: null, angleGuess: null, temperatureK: PART_TWO_DEFAULTS.temperatureK, widthM: PART_TWO_DEFAULTS.shellWidthM })))
    const base = tableOne(none)
    for (const [e, a] of everySet) {
      const html = clean(renderToStaticMarkup(createElement(ChandraChapterResults, { energyGuess: e, angleGuess: a, temperatureK: PART_TWO_DEFAULTS.temperatureK, widthM: PART_TWO_DEFAULTS.shellWidthM })))
      const t = tableOne(html)
      expect(count(t, '[your guess for Prediction 1:')).toBe(1)
      expect(count(t, '[your guess for Prediction 2:')).toBe(1)
      expect(t.replace(/ \[your guess for Prediction [12]: [^\]]*\]/g, '')).toBe(base)
      expect(html).not.toMatch(/\b(you were right|wrong|matched|correct|well done)\b/i)
    }
  })

  it('marks both guesses correctly in the tutor’s explanation for every set, and only there', () => {
    for (const [e, a] of everySet) {
      const marks = markGuesses(e, a)
      const html = clean(renderToStaticMarkup(createElement(ChandraChapterTutor, { energyGuess: e, angleGuess: a, initialStep: 'explained' })))
      expect(count(html, 'your prediction matched.')).toBe((marks.energy.matched ? 1 : 0) + (marks.angle.matched ? 1 : 0))
      expect(count(html, 'your prediction did not match.')).toBe((marks.energy.matched ? 0 : 1) + (marks.angle.matched ? 0 : 1))
      expect(html).toContain('4.31 keV, which is nearest to <em>about 3 keV</em>')
      expect(html).toContain('0.875 degrees, which is nearest to <em>about 1 degree</em>')
      expect(html).toContain('data-testid="chandra-field-guide"')
      for (const step of ['observe', 'compare', 'conceptual'] as const) {
        const q = clean(renderToStaticMarkup(createElement(ChandraChapterTutor, { energyGuess: e, angleGuess: a, initialStep: step })))
        expect(q).not.toContain('your prediction')
      }
    }
  }, 120000)

  it('has exactly one right answer for each prediction among the choices, whatever else is guessed', () => {
    const n = chandraNumbers()
    expect(ENERGY_CHOICES.filter((c) => markGuesses(c.id, null).energy.matched).map((c) => c.id)).toEqual([n.energyChoice])
    expect(ANGLE_CHOICES.filter((c) => markGuesses(null, c.id).angle.matched).map((c) => c.id)).toEqual([n.angleChoice])
    expect(markGuesses(null, null).energy.matched).toBe(false)
    expect(markGuesses(null, null).angle.matched).toBe(false)
  })
})

describe('Chandra chapter: the finished chapter carries no temporary scaffolding', () => {
  it('has no "Build note" and no "to be removed" text in any Chandra component (the note was shown after the run while the chapter was being built)', () => {
    for (const f of ['ChandraChapterExperiment', 'ChandraChapterPictures', 'ChandraChapterDrawings', 'ChandraChapterPartTwo', 'ChandraChapterResults', 'ChandraChapterTutor', 'ChandraChapterFieldGuide', 'ChandraChapterWordsBox']) {
      const source = readFileSync(`src/components/${f}.tsx`, 'utf8')
      expect(source, f).not.toContain('Build note')
      expect(source, f).not.toContain('to be removed')
      expect(source, f).not.toContain('chandra-build-note')
    }
  })
})

