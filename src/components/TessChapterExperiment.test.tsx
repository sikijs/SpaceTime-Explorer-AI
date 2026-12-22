import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { TessChapterExperiment } from './TessChapterExperiment'
import { percentText, PictureEarthDip, pictureEarthDipCaption, PictureJupiterDip, pictureJupiterDipCaption, ppmText, TessDrawing } from './TessChapterPictures'
import { TessChapterWordsBox } from './TessChapterWordsBox'
import { DEPTH_CHOICES } from '../physics/tessChapter'

// Render checks only (no browser): Our Eyes in Space, Chapter 5 (TESS), build step 2: the introduction, the labelled drawing, "TESS at a glance", "How TESS works", the links, the Words box, Part 1 and Picture 1 with its caption.
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const count = (html: string, text: string) => html.split(text).length - 1
const text = (html: string) => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')

describe('TESS chapter renders at rest', () => {
  const html = clean(renderToStaticMarkup(createElement(TessChapterExperiment, {})))
  const intro = html.slice(0, html.indexOf('Part 1: Predict, then watch'))
  const introText = text(intro)

  it('has its title, the opening hook (with NASA as its source) and Part 1 with its lead', () => {
    expect(html).toContain('TESS: the Dip and the Planet')
    expect(html).toContain('data-testid="tess-chapter-hook"')
    expect(html).toContain('A shadow too small to see')
    expect(html).toContain('NASA, “Exoplanets”')
    expect(html).toContain('Part 1: Predict, then watch')
    expect(html).toContain('What we are about to do.')
  })

  it('offers six choices for each prediction, and Run is not yet available', () => {
    for (const c of DEPTH_CHOICES) {
      expect(html).toContain(`aria-label="Prediction 1: ${c.label}"`)
      expect(html).toContain(`aria-label="Prediction 2: ${c.label}"`)
    }
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Run<\/button>/)
    expect(html).toContain('Answer both predictions above to run the experiment.')
  })

  it('shows Start over from the first screen, greyed out, no locked note and no "Change prediction"', () => {
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
    expect(html).not.toContain('Your prediction is locked')
    expect(html).not.toContain('Change prediction')
  })

  it('shows no picture of the real result, no guess mark and no Part 2, 3 or 4 before the first run (the introduction has its own drawing)', () => {
    expect(count(html, '<svg')).toBe(1)
    expect(html).not.toContain('YOUR GUESS')
    expect(html).not.toContain('Picture 1. How much does a Jupiter-size planet dim')
    expect(html).not.toContain('Part 2: Now try it yourself')
    expect(html).not.toContain('Part 3: The results')
    expect(html).not.toContain('Part 4: The tutor')
    expect(html).not.toContain('Build note')
  })

  it('follows the introduction pattern: question, what you will do, meet TESS, drawing, "TESS at a glance", what a transit is, steps, new words, assumptions, links', () => {
    const order = ['The question.', 'What you will do.', 'Meet TESS.', 'data-testid="tess-intro-picture"', 'TESS at a glance.', 'What a transit is.', 'How TESS works, step by step.', 'Some new words', 'Assumptions.', 'Want to know more?']
    let last = -1
    for (const marker of order) {
      const at = intro.indexOf(marker)
      expect(at).toBeGreaterThan(last)
      last = at
    }
  })

  it('has an eleven-row "TESS at a glance" table with a swipe hint, and a six-step "How TESS works" that follows the drawing', () => {
    expect(introText).toContain('Where it comes from')
    expect(introText).toContain('slide the table sideways')
    expect((intro.match(/<tr[ >]/g) ?? []).length - 1).toBe(11)
    const steps = intro.slice(intro.indexOf('data-testid="tess-how-it-works"'))
    expect(count(steps, '<ol')).toBe(1)
    for (const label of ['Four cameras.', 'The detectors.', 'The body and the downlink.', 'The orbit (not drawn).', 'Staring at a sector (not drawn).', 'From pictures to planets (not drawn).']) expect(steps).toContain(label)
  })

  it('shows where the pages disagree: the launch date, the strip, the share of the sky, and the two dated counts', () => {
    expect(introText).toContain('MIT’s page says 20 April 2018; every NASA page read says 18 April 2018')
    expect(introText).toContain('24° × 90°')
    expect(introText).toContain('about 75 percent')
    expect(introText).toContain('9 September 2025')
    expect(introText).toContain('8 October 2026')
    expect(introText).toContain('27.4 days (this page’s own sum)')
  })

  it('draws the labelled drawing with its three labels, the detector and the strip of sky', () => {
    const svg = clean(renderToStaticMarkup(createElement(TessDrawing)))
    for (const label of ['1  Four identical cameras', '2  One camera’s detector', '3  Spacecraft body', 'The strip of sky the four make']) expect(svg).toContain(label)
    expect(svg).toContain('24° × 96° together')
    expect(introText).toContain('How to read this drawing.')
    expect(introText).toContain('Where the real picture comes from.')
  })

  it('gives neither answer before the run (CLAUDE.md §12): no dip for any planet, no formula, no area rule', () => {
    for (const phrase of ['1.06 percent', '0.0084', '84 parts per million', '10,560', 'radius ÷', 'squared', 'ratio of the two discs', 'ratio of the projected area', 'area ratio', '125']) expect(introText).not.toContain(phrase)
    const words = text(clean(renderToStaticMarkup(createElement(TessChapterWordsBox, { afterRun: false }))))
    expect(words).toContain('appears here after you press Run')
    expect(words).not.toContain('squared')
    expect(words).not.toContain('0.01056')
  })

  it('has only neutral links before the run, each opening in a new tab', () => {
    const links = intro.slice(intro.indexOf('Want to know more?'))
    expect(count(links, 'target="_blank"')).toBe(5)
    expect(links).toContain('science.nasa.gov/exoplanets/whats-a-transit')
    expect(links).not.toContain('poet_calculations')
    expect(links).not.toContain('hackanexoplanet')
    expect(links).not.toContain('arxiv.org')
  })

  it('says in plain words that the guesses never change the pictures or tables', () => {
    expect(introText).toContain('Your predictions never change the real pictures or tables.')
    expect(introText).toContain('drawn on them in white')
  })
})

describe('TESS Picture 1 and its caption', () => {
  const svg = clean(renderToStaticMarkup(createElement(PictureJupiterDip, { guessId: 'd0_1' })))
  const caption = text(clean(renderToStaticMarkup(createElement('div', null, pictureJupiterDipCaption()))))

  it('draws the star and the planet to scale, the real dip on both scales, and the white guess with its YOUR GUESS box', () => {
    expect(svg).toContain('Picture 1. How much does a Jupiter-size planet dim a Sun-size star?')
    expect(svg).toContain('YOUR GUESS (Prediction 1):')
    expect(svg).toContain('about 0.1 percent for a Jupiter-size planet')
    expect(svg).toContain('1.06 percent of its light')
    expect(svg).toContain('10,600 ppm')
    expect(svg).toContain('(calculated here)')
    expect(svg).toContain('radius 695,700 km')
    expect(svg).toContain('radius 71,492 km')
  })

  it('draws no guess mark when nothing is chosen, and a different guess gives a different mark', () => {
    const none = clean(renderToStaticMarkup(createElement(PictureJupiterDip, { guessId: null })))
    expect(none).not.toContain('YOUR GUESS')
    const other = clean(renderToStaticMarkup(createElement(PictureJupiterDip, { guessId: 'd10' })))
    expect(other).not.toEqual(svg)
    expect(other).toContain('about 10 percent for a Jupiter-size planet')
  })

  it('names no verdict', () => {
    for (const phrase of ['is right', 'was right', 'wrong', 'matched', 'correct']) expect(svg.toLowerCase()).not.toContain(phrase)
  })

  it('has a full caption: terms, a worked moment with the rule credited, three-part look-fors and where it comes from', () => {
    expect(caption).toContain('How to read Picture 1.')
    expect(caption).toContain('parts per million')
    expect(caption).toContain('A worked moment.')
    expect(caption).toContain('71,492 ÷ 695,700 = 0.1028')
    expect(caption).toContain('0.1028 × 0.1028 = 0.01056')
    expect(caption).toContain('the ratio of the projected area of the planet to that of the star')
    expect(caption).toContain('no plain NASA page was found')
    expect(count(caption, 'Look at:')).toBe(4)
    expect(count(caption, 'What it means:')).toBe(4)
    expect(count(caption, 'Why it matters:')).toBe(4)
    expect(caption).toContain('Where the real picture comes from.')
    expect(caption).toContain('Stated by NASA:')
    expect(caption).toContain('Calculated here:')
    expect(caption).toContain('Imagined:')
  })

  it('does not reveal Earth’s dip in Picture 1 (that is Prediction 2)', () => {
    for (const phrase of ['0.0084', '84 parts', 'Earth-size']) expect(text(svg) + caption).not.toContain(phrase)
  })
})

describe('text helpers', () => {
  it('reads a dip in percent and in parts per million', () => {
    expect(percentText(1.056)).toBe('1.06 percent')
    expect(percentText(0.0084)).toBe('0.0084 percent')
    expect(percentText(10)).toBe('10 percent')
    expect(ppmText(84.05)).toBe('84 parts per million')
    expect(ppmText(10_560)).toBe('10,600 parts per million')
  })
})

describe('TESS Words box after the run', () => {
  const words = text(clean(renderToStaticMarkup(createElement(TessChapterWordsBox, { afterRun: true }))))
  it('adds the formula with worked examples, the rule credited and the sums called the page’s own', () => {
    expect(words).toContain('Light blocked = (planet’s radius ÷ star’s radius) × (planet’s radius ÷ star’s radius).')
    expect(words).toContain('how the NASA Exoplanet Archive and ESA word it')
    expect(words).toContain('no plain NASA page states it')
    expect(words).toContain('71,492 ÷ 695,700 = 0.1028')
    expect(words).toContain('0.01056')
    expect(words).toContain('1.01 percent')
  })
})

describe('TESS Picture 2 and its caption', () => {
  const svg = clean(renderToStaticMarkup(createElement(PictureEarthDip, { guessId: 'd0_1' })))
  const caption = text(clean(renderToStaticMarkup(createElement('div', null, pictureEarthDipCaption()))))

  it('has two panels with their own titles and scales, and the real values', () => {
    expect(svg).toContain('Picture 2. How much does an Earth-size planet dim the same star?')
    expect(svg).toContain('A. How much of the star’s light does an Earth-size planet block?')
    expect(svg).toContain('B. The two dips drawn to one scale')
    expect(svg).toContain('0.0084 percent of the light')
    expect(svg).toContain('84 parts per million')
    expect(svg).toContain('Jupiter’s dip is 125.6 times Earth’s (calculated here)')
    expect(svg).toContain('A Jupiter-size planet: 1.06 percent')
    expect(svg).toContain('An Earth-size planet:')
    expect(svg).toContain('0.0084 percent, a dip')
    expect(svg).toContain('125.6 times shorter')
    expect(svg).toContain('the shape and the length of a real dip are not given on any page read')
  })

  it('draws the white guess on both panels, and a different guess gives different marks, with a note when it is taller than the scale', () => {
    expect(count(svg, 'YOUR GUESS (Prediction 2)')).toBe(2)
    expect(svg).toContain('a dip of 0.1 percent')
    const small = clean(renderToStaticMarkup(createElement(PictureEarthDip, { guessId: 'd0_001' })))
    expect(small).not.toEqual(svg)
    expect(small).not.toContain('runs off the bottom')
    const big = clean(renderToStaticMarkup(createElement(PictureEarthDip, { guessId: 'd10' })))
    expect(big).toContain('taller than this scale, so it runs off the bottom')
    const none = clean(renderToStaticMarkup(createElement(PictureEarthDip, { guessId: null })))
    expect(none).not.toContain('YOUR GUESS')
  })

  it('names no verdict, and Picture 2 does not claim to say whether TESS can see the dip', () => {
    for (const phrase of ['is right', 'was right', 'wrong', 'matched', 'correct']) expect((text(svg) + caption).toLowerCase()).not.toContain(phrase)
    expect(caption).toContain('no page read gives how precisely TESS measures a star’s brightness, so this page does not say')
  })

  it('has a full caption with a worked moment, three-part look-fors and where the picture comes from', () => {
    expect(caption).toContain('How to read Picture 2.')
    expect(caption).toContain('6378.137 ÷ 695,700 = 0.009168')
    expect(caption).toContain('light curves')
    expect(count(caption, 'Look at:')).toBe(4)
    expect(count(caption, 'What it means:')).toBe(4)
    expect(count(caption, 'Why it matters:')).toBe(4)
    expect(caption).toContain('Stated by NASA:')
    expect(caption).toContain('Calculated here:')
    expect(caption).toContain('Imagined:')
  })
})
