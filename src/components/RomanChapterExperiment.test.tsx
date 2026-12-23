import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { RomanChapterExperiment } from './RomanChapterExperiment'
import { PictureField, pictureFieldCaption, PicturePixels, picturePixelsCaption } from './RomanChapterPictures'
import { RomanChapterWordsBox } from './RomanChapterWordsBox'
import { RomanChapterPartTwo } from './RomanChapterPartTwo'
import { DrawingDetectors, drawingDetectorsCaption, DrawingYardsticks, drawingYardsticksCaption } from './RomanChapterDrawings'
import { TRIAL_JUMPS } from '../physics/romanChapter'
import { FIELD_CHOICES, PIXEL_CHOICES } from '../physics/romanChapter'

// Render checks only (no browser): Our Eyes in Space, Chapter 8 (Roman), build step 2a: the opening, Dr. Roman, the dated road to space with its photographs, and the gifted telescope.
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const text = (html: string) => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')

describe('Roman chapter, step 2a, renders at rest', () => {
  const html = clean(renderToStaticMarkup(createElement(RomanChapterExperiment, {})))
  const t = text(html)

  it('has its title, the hook with its source and the question', () => {
    expect(html).toContain('Roman: Hubble’s Sharpness over a Much Wider View')
    expect(html).toContain('data-testid="roman-chapter-hook"')
    expect(t).toContain('What is different about Roman')
  })

  it('tells the story of Dr. Roman and the dated road to space', () => {
    expect(t).toContain('Nancy Grace Roman')
    expect(t).toContain('16 May 1925')
    expect(t).toContain('2 March 2020')
    expect(t).toContain('30 August 2026')
    expect(t).toContain('25 November or 4 December 2025')
  })

  it('shows ten credited pictures, each with its credit and a link to NASA', () => {
    expect(html.split('data-testid="roman-picture"').length - 1).toBe(10)
    expect(t).toContain('NASA/Joel Kowsky')
    expect(t).toContain('NASA’s media guidelines')
    expect(html).toContain('images/our-eyes-roman/roman-launch-2000.jpg')
  })

  it('has Roman at a glance, how Roman works step by step, the systems infographic and the eight filters', () => {
    expect(html).toContain('data-testid="roman-intro-detail"')
    expect(html).toContain('data-testid="roman-how-it-works"')
    expect(t).toContain('Roman at a glance')
    expect(t).toContain('How Roman works, step by step')
    expect(html).toContain('roman-systems-infographic-2400.jpg')
    for (const f of ['F062', 'F087', 'F106', 'F129', 'F146', 'F158', 'F184', 'F213']) expect(t).toContain(f)
    expect(t).toContain('301,989,888')
  })

  it('does not give away either answer before the run', () => {
    for (const answer of ['218', '294', '217.7', '293.7', '1,014', 'at least 100', '432', '1,000 times faster']) expect(t).not.toContain(answer)
  })

  it('has Part 1 with its lead, six choices for each prediction, Run unavailable and Start over greyed out from the first screen', () => {
    expect(t).toContain('Part 1: Predict, then watch')
    expect(t).toContain('What we are about to do.')
    for (const c of FIELD_CHOICES) expect(html.split(`aria-label="Prediction 1: ${c.label}"`).length - 1).toBe(1)
    for (const c of PIXEL_CHOICES) expect(html.split(`aria-label="Prediction 2: ${c.label}"`).length - 1).toBe(1)
    expect(html).toMatch(/<button[^>]*disabled[^>]*>Run<\/button>/)
    expect(html).toMatch(/<button[^>]*disabled[^>]*>Start over<\/button>/)
    expect(html).not.toContain('Change prediction')
    expect(t).toContain('Answer both predictions above to run the experiment.')
  })

  it('draws no picture before the run, and the Words box holds back the formulas', () => {
    expect(html).not.toContain('Picture 1. How many')
    expect(t).toContain('they are the answers to the predictions in disguise')
    expect(t).not.toContain('How many times larger one field is than another')
  })

  it('has the neutral links before the run and none of the comparison pages', () => {
    expect(html).toContain('roman-observatory/')
    expect(html).toContain('wfi-systems/')
    expect(html).not.toContain('why-the-roman-space-telescope')
    expect(html).not.toContain('roman-and-hubble')
    expect(html).not.toContain('1902.05569')
  })
})

describe('Roman Picture 1 and the Words box after the run', () => {
  it('draws the real count and the white guess mark that follows the guess, and the formulas appear', () => {
    const a = clean(renderToStaticMarkup(createElement(PictureField, { guessId: 'f30' })))
    const b = clean(renderToStaticMarkup(createElement(PictureField, { guessId: 'f1000' })))
    const none = clean(renderToStaticMarkup(createElement(PictureField, { guessId: null })))
    expect(text(a)).toContain('Real: about 218')
    expect(text(a)).toContain('YOUR GUESS (Prediction 1)')
    expect(text(none)).not.toContain('YOUR GUESS')
    expect(a).not.toEqual(b)
    expect(text(b)).toContain('cut off at the box')
    expect(text(a)).not.toContain('cut off')
    const caption = text(clean(renderToStaticMarkup(pictureFieldCaption() as never)))
    expect(caption).toContain('How to read Picture 1.')
    expect(caption).toContain('Where the real picture comes from.')
    expect(caption).toContain('Look at:')
    expect(caption).toContain('Why it matters:')
    expect(caption).not.toMatch(/\bright\b|\bwrong\b|matched/)
    const words = text(clean(renderToStaticMarkup(createElement(RomanChapterWordsBox, { afterRun: true }))))
    expect(words).toContain('= 217.7')
    expect(words).toContain('= 293.7')
  })

  it('draws Picture 2 with the real ratio, a white guess block that follows the guess, and a caption in the same form', () => {
    const a = clean(renderToStaticMarkup(createElement(PicturePixels, { guessId: 'p100' })))
    const b = clean(renderToStaticMarkup(createElement(PicturePixels, { guessId: 'p1000' })))
    const none = clean(renderToStaticMarkup(createElement(PicturePixels, { guessId: null })))
    expect(text(a)).toContain('Real: about 294')
    expect(text(a)).toContain('YOUR GUESS (Prediction 2)')
    expect(text(none)).not.toContain('YOUR GUESS')
    expect(a).not.toEqual(b)
    expect(text(b)).toContain('the drawing stops at 600')
    expect(text(a)).not.toContain('the drawing stops')
    const caption = text(clean(renderToStaticMarkup(picturePixelsCaption() as never)))
    expect(caption).toContain('How to read Picture 2.')
    expect(caption).toContain('Where the real picture comes from.')
    expect(caption).toContain('Why it matters:')
    expect(caption).not.toMatch(/\bright\b|\bwrong\b|matched/)
  })

  it('hides Part 2 until the first run has finished', () => {
    const rest = text(clean(renderToStaticMarkup(createElement(RomanChapterExperiment, {}))))
    expect(rest).not.toContain('Part 2: Now try it yourself')
  })

  it('Part 2: has its lead, the note on guesses and settings, three sliders and three jump buttons, and starts on Roman’s own numbers', () => {
    const html2 = clean(renderToStaticMarkup(createElement(RomanChapterPartTwo, {})))
    const t2 = text(html2)
    expect(t2).toContain('Part 2: Now try it yourself')
    expect(t2).toContain('What we are about to do.')
    expect(t2).toContain('Your guesses do not change the drawings or any table, but these settings do.')
    expect(t2).toContain('while every setting is on its starting value (Roman’s camera) it says “the same”')
    expect(t2).toContain('These are your own trial values')
    expect((html2.match(/type="range"/g) ?? []).length).toBe(3)
    for (const j of TRIAL_JUMPS) expect(t2).toContain(j.label)
    expect(t2).toContain('301,989,888 pixels')
    expect(t2).toContain('1 times Roman’s picture')
    expect(html2).not.toContain('YOUR GUESS')
  })

  it('Part 2: the drawings follow the settings, never a guess, and both captions have every part', () => {
    const roman = clean(renderToStaticMarkup(createElement(DrawingDetectors, { camera: TRIAL_JUMPS[0].camera })))
    const hubble = clean(renderToStaticMarkup(createElement(DrawingDetectors, { camera: TRIAL_JUMPS[1].camera })))
    expect(roman).not.toEqual(hubble)
    expect(text(hubble)).toContain('1,028,196 (1.028 megapixels)')
    expect((roman.match(/<rect/g) ?? []).length).toBeGreaterThan((hubble.match(/<rect/g) ?? []).length)
    const yard = clean(renderToStaticMarkup(createElement(DrawingYardsticks, { camera: TRIAL_JUMPS[2].camera })))
    expect(text(yard)).toContain('1.4 times Roman’s picture')
    for (const caption of [drawingDetectorsCaption(), drawingYardsticksCaption()]) {
      const c = text(clean(renderToStaticMarkup(caption as never)))
      expect(c).toContain('How to read Drawing')
      expect(c).toContain('Where the real picture comes from.')
      expect(c).toContain('Look at:')
      expect(c).toContain('Why it matters:')
      expect(c).not.toMatch(/\bwrong\b|matched|your guess was/)
    }
  })
})
