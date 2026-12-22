import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { GaiaChapterExperiment } from './GaiaChapterExperiment'
import { distanceText, GaiaDrawing, PictureReach, pictureReachCaption, PictureShift, pictureShiftCaption, shiftText, shortShiftText } from './GaiaChapterPictures'
import { GaiaChapterWordsBox } from './GaiaChapterWordsBox'
import { GaiaChapterPartTwo, TRIAL_START } from './GaiaChapterPartTwo'
import { drawingRulerCaption, drawingViewsCaption, DrawingRuler, DrawingViews, drawnHalfAngleDegrees } from './GaiaChapterDrawings'
import { gaiaNumbers, REACH_CHOICES, SHIFT_CHOICES } from '../physics/gaiaChapter'

// Render checks only (no browser): Our Eyes in Space, Chapter 4 (Gaia), build step 2: the introduction, the labelled drawing, "Gaia at a glance", "How Gaia works", the links, the Words box, Part 1 and Picture 1 with its caption.
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const count = (html: string, text: string) => html.split(text).length - 1
const text = (html: string) => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')

describe('Gaia chapter renders at rest', () => {
  const html = clean(renderToStaticMarkup(createElement(GaiaChapterExperiment, {})))
  const intro = html.slice(0, html.indexOf('Part 1: Predict, then watch'))
  const introText = text(intro)

  it('has its title, the opening hook (with ESA as its source) and Part 1 with its lead', () => {
    expect(html).toContain('Gaia: the Yearly Shift and the Map of the Milky Way')
    expect(html).toContain('data-testid="gaia-chapter-hook"')
    expect(html).toContain('The same trick as your two eyes')
    expect(html).toContain('ESA, “Parallax”')
    expect(html).toContain('Part 1: Predict, then watch')
    expect(html).toContain('What we are about to do.')
  })

  it('offers six choices for each prediction, and Run is not yet available', () => {
    for (const c of SHIFT_CHOICES) expect(html).toContain(`aria-label="Prediction 1: ${c.label}"`)
    for (const c of REACH_CHOICES) expect(html).toContain(`aria-label="Prediction 2: ${c.label}"`)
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
    expect(html).not.toContain('Picture 1. How big')
    expect(html).not.toContain('Part 2: Now try it yourself')
    expect(html).not.toContain('Part 3: The results')
    expect(html).not.toContain('Part 4: The tutor')
    expect(html).not.toContain('Build note')
  })

  it('follows the introduction pattern: question, what you will do, meet Gaia, drawing, "Gaia at a glance", parallax, steps, new words, assumptions, links', () => {
    const order = ['The question.', 'What you will do.', 'Meet Gaia.', 'data-testid="gaia-intro-picture"', 'Gaia at a glance.', 'Parallax.', 'Tiny angles.', 'How Gaia works, step by step.', 'Some new words', 'Assumptions.', 'Want to know more?']
    let last = -1
    for (const marker of order) {
      const at = intro.indexOf(marker)
      expect(at).toBeGreaterThan(last)
      last = at
    }
  })

  it('has a "Gaia at a glance" table with a swipe hint and eleven-or-fewer rows, and a numbered "How Gaia works" that follows the drawing', () => {
    expect(introText).toContain('Where it comes from')
    expect(introText).toContain('slide the table sideways')
    expect((intro.match(/<tr[ >]/g) ?? []).length - 1).toBe(10)
    const steps = intro.slice(intro.indexOf('data-testid="gaia-how-it-works"'))
    expect(count(steps, '<ol')).toBe(1)
    for (const label of ['The sunshield and solar panels.', 'The service module.', 'The payload module.', 'Two telescopes.', 'The camera, in groups of chips.', 'Spinning and scanning (not drawn).']) expect(steps).toContain(label)
  })

  it('draws the labelled drawing with its five labels and the angle between the lines of sight', () => {
    const svg = clean(renderToStaticMarkup(createElement(GaiaDrawing)))
    for (const label of ['1  Sunshield with solar panels', '2  Service module', '3  Payload module', '4  Two telescopes', '5  Focal plane']) expect(svg).toContain(label)
    expect(svg).toContain('106.5°')
    expect(introText).toContain('How to read this drawing.')
    expect(introText).toContain('Where the real picture comes from.')
  })

  it('gives neither answer before the run (CLAUDE.md §12): no shift for any star, no "less than one arcsecond", no formula, no reach', () => {
    for (const phrase of ['less than one arcsecond', '1 ÷', 'shift = ', '0.1 arcsecond', '0.77', '136,000', '41,6', 'Proxima Centauri, the nearest star', 'hair']) expect(introText).not.toContain(phrase)
    const words = text(clean(renderToStaticMarkup(createElement(GaiaChapterWordsBox, { afterRun: false }))))
    expect(words).toContain('appears here after you press Run')
    expect(words).not.toContain('1 ÷')
    expect(words).not.toContain('0.1 arcsecond')
  })

  it('has only neutral links before the run, each opening in a new tab', () => {
    const links = intro.slice(intro.indexOf('Want to know more?'))
    expect(count(links, 'target="_blank"')).toBe(3)
    expect(links).toContain('science.nasa.gov/universe/cosmic-distances')
    expect(links).not.toContain('Parallax</a>')
    expect(links).not.toContain('arxiv.org')
  })

  it('says in plain words that the guesses never change the pictures or tables', () => {
    expect(introText).toContain('Your predictions never change the real pictures or tables.')
    expect(introText).toContain('drawn on them in white')
  })
})

describe('Gaia Picture 1 and its caption', () => {
  const n = gaiaNumbers()
  const svg = clean(renderToStaticMarkup(createElement(PictureShift, { guessId: 'p0_01' })))
  const caption = text(clean(renderToStaticMarkup(createElement('div', null, pictureShiftCaption()))))

  it('draws the real star and Proxima in the real values, and the white guess with its YOUR GUESS box', () => {
    expect(svg).toContain('Picture 1. How big is a star’s yearly shift')
    expect(svg).toContain('YOUR GUESS (Prediction 1):')
    expect(svg).toContain('about 0.01 arcseconds for a star 10 parsecs away')
    expect(svg).toContain('shift 0.1″')
    expect(svg).toContain('shift 0.769″')
    expect(svg).toContain('(calculated here)')
  })

  it('draws no guess mark when nothing is chosen, and a different guess gives a different mark', () => {
    const none = clean(renderToStaticMarkup(createElement(PictureShift, { guessId: null })))
    expect(none).not.toContain('YOUR GUESS')
    const other = clean(renderToStaticMarkup(createElement(PictureShift, { guessId: 'p1' })))
    expect(other).not.toEqual(svg)
    expect(other).toContain('about 1 arcsecond for a star 10 parsecs away')
  })

  it('names a verdict nowhere: no "right", "wrong" or "matched"', () => {
    for (const phrase of ['is right', 'was right', 'wrong', 'matched', 'correct']) expect(svg.toLowerCase()).not.toContain(phrase)
  })

  it('has a full caption: definitions, a worked moment, three-part look-fors and where the picture comes from', () => {
    expect(caption).toContain('How to read Picture 1.')
    expect(caption).toContain('milliarcsecond')
    expect(caption).toContain('microarcsecond')
    expect(caption).toContain('A worked moment.')
    expect(caption).toContain('1 ÷ 10 = 0.1 arcsecond')
    expect(caption).toContain('this page’s own sum')
    expect(count(caption, 'Look at:')).toBe(4)
    expect(count(caption, 'What it means:')).toBe(4)
    expect(count(caption, 'Why it matters:')).toBe(4)
    expect(caption).toContain('Where the real picture comes from.')
    expect(caption).toContain('Measured:')
    expect(caption).toContain('Calculated here:')
    expect(caption).toContain('Imagined:')
  })

  it('does not explain the reach before it is drawn (Picture 2 comes in the next step)', () => {
    for (const phrase of ['24 micro', '136,000', 'reach', 'hair']) expect(caption).not.toContain(phrase)
    expect(n.reachLightYears).toBeGreaterThan(0)
  })
})

describe('text helpers', () => {
  it('reads shifts and distances in the unit that suits them', () => {
    expect(shiftText(0.1)).toBe('0.1 arcsecond')
    expect(shiftText(1)).toBe('1 arcsecond')
    expect(shiftText(0.01)).toBe('10 milliarcseconds')
    expect(shiftText(0.000024)).toBe('24 microarcseconds')
    expect(shiftText(0.001)).toBe('1 milliarcsecond')
    expect(shiftText(0.000001)).toBe('1 microarcsecond')
    expect(shortShiftText(0.1)).toBe('0.1″')
    expect(shortShiftText(0.001)).toBe('1 mas')
    expect(shortShiftText(0.000024)).toBe('24 µas')
    expect(distanceText(10)).toBe('10 parsecs (32.6 light-years)')
    expect(distanceText(1)).toBe('1 parsec (3.26 light-years)')
  })
})

describe('Gaia Words box after the run', () => {
  const words = text(clean(renderToStaticMarkup(createElement(GaiaChapterWordsBox, { afterRun: true }))))
  it('adds the formula with worked examples, labelled as the page’s own', () => {
    expect(words).toContain('Yearly shift (in arcseconds) = 1 ÷ distance (in parsecs).')
    expect(words).toContain('this page’s own formula')
    expect(words).toContain('1 ÷ 10 = 0.1 arcsecond')
    expect(words).toContain('10 parsecs × 3.26 = 32.6 light-years')
    expect(words).toContain('2.2 percent')
  })
})

describe('Gaia Picture 2 and its caption', () => {
  const n = gaiaNumbers()
  const svg = clean(renderToStaticMarkup(createElement(PictureReach, { guessId: 'r10k' })))
  const caption = text(clean(renderToStaticMarkup(createElement('div', null, pictureReachCaption()))))

  it('has two panels with their own titles and scales, and the real values', () => {
    expect(svg).toContain('Picture 2. How far away is a star whose shift is as small as Gaia’s smallest?')
    expect(svg).toContain('A. How far away is a star whose yearly shift is 24 microarcseconds?')
    expect(svg).toContain('B. How small a shift can Gaia measure, beside the shifts of some stars?')
    expect(svg).toContain('about 136,000 light-years')
    expect(svg).toContain('41,667 parsecs away')
    expect(svg).toContain('Gaia’s smallest: 24 µas')
    expect(svg).toContain('predictions made before the release, not measured values')
    expect(svg).toContain('(calculated here)')
  })

  it('draws the white guess on both panels, and a different guess gives different marks', () => {
    expect(count(svg, 'YOUR GUESS (Prediction 2)')).toBe(2)
    expect(svg).toContain('326 µas (calculated here)')
    const other = clean(renderToStaticMarkup(createElement(PictureReach, { guessId: 'r1m' })))
    expect(other).not.toEqual(svg)
    expect(other).toContain('3.26 µas (calculated here)')
    const none = clean(renderToStaticMarkup(createElement(PictureReach, { guessId: null })))
    expect(none).not.toContain('YOUR GUESS')
  })

  it('names no verdict', () => {
    for (const phrase of ['is right', 'was right', 'wrong', 'matched', 'correct']) expect(svg.toLowerCase()).not.toContain(phrase)
  })

  it('has a full caption with a worked moment, three-part look-fors and where the picture comes from', () => {
    expect(caption).toContain('How to read Picture 2.')
    expect(caption).toContain('1,000,000 ÷ 24 = 41,667 parsecs')
    expect(caption).toContain('this page’s own sum')
    expect(count(caption, 'Look at:')).toBe(4)
    expect(count(caption, 'What it means:')).toBe(4)
    expect(count(caption, 'Why it matters:')).toBe(4)
    expect(caption).toContain('predictions and not measured values')
    expect(caption).toContain('Stated by ESA:')
    expect(caption).toContain('Calculated here:')
    expect(caption).toContain('Imagined:')
    expect(n.reachLightYears).toBeGreaterThan(135_000)
  })
})

describe('Gaia Part 2 (the learner’s trial values)', () => {
  const html = clean(renderToStaticMarkup(createElement(GaiaChapterPartTwo, {})))
  const body = text(html)

  it('has the pink Part 2 heading, its lead, and the note that the guesses change nothing but the settings do', () => {
    expect(html).toContain('Part 2: Now try it yourself')
    expect(html).toContain('#be185d')
    expect(body).toContain('What we are about to do.')
    expect(body).toContain('Your guesses do not change the drawings or any table, but these settings do.')
    expect(body).toContain('while both are on their starting values it says “the same”')
    expect(body).toContain('These are trial values.')
    expect(body).not.toContain('what if')
    expect(body).not.toContain('What if')
  })

  it('starts on the star of Picture 1 and the precision of Picture 2, with both sliders and their jump buttons', () => {
    expect(TRIAL_START.distanceJump).toBe('pc10')
    expect(TRIAL_START.errorJump).toBe('factsheet')
    expect(html).toContain('id="gaia-distance-slider"')
    expect(html).toContain('id="gaia-error-slider"')
    for (const label of ['Proxima Centauri, the nearest star', 'The star of Picture 1', 'A star 100 parsecs away', 'A star 1,000 parsecs away', 'Gaia’s smallest (ESA factsheet)', 'ESA’s prediction, brightness 13', 'ESA’s prediction, brightness 20']) expect(body).toContain(label)
    expect(body).toContain('predictions made before Release 4')
  })

  it('reads out the starting numbers from the physics module', () => {
    expect(body).toMatch(/a star 10 parsecs away shifts by 0\.1 arcsecond ?, which is 100 milliarcseconds or 100,000 microarcseconds/)
    expect(body).toMatch(/differ by twice that, 0\.2 arcsecond/)
    expect(body).toContain('an error of 24 µas on a star 10 parsecs away is 0.024 percent of its shift')
    expect(body).toContain('4,167 times')
  })

  it('draws both drawings with their captions, and no white guess mark', () => {
    expect(body).toContain('Drawing A. The two views of a star six months apart')
    expect(body).toContain('Drawing B. How big is the shift beside the error of the measurement?')
    expect(body).toContain('How to read Drawing A.')
    expect(body).toContain('How to read Drawing B.')
    expect(html).not.toContain('YOUR GUESS')
    expect(html).not.toContain('#ffffff')
  })
})

describe('Gaia Drawing A and Drawing B follow the settings', () => {
  it('draws a smaller angle for a farther star, and the true swing twice the shift', () => {
    expect(drawnHalfAngleDegrees(0.5)).toBeCloseTo(30, 9)
    expect(drawnHalfAngleDegrees(100_000)).toBeCloseTo(1.5, 9)
    expect(drawnHalfAngleDegrees(10)).toBeGreaterThan(drawnHalfAngleDegrees(100))
    const near = text(clean(renderToStaticMarkup(createElement(DrawingViews, { distanceParsec: 10 }))))
    expect(near).toContain('True angle between the two lines of sight: 0.2 arcsecond')
    expect(near).toContain('twice the star’s shift of 0.1 arcsecond')
    expect(near).toContain('The parallax p, the star’s shift, is half of it: 0.1 arcsecond')
    const far = text(clean(renderToStaticMarkup(createElement(DrawingViews, { distanceParsec: 10_000 }))))
    expect(far).toContain('far off the top of this drawing')
    expect(near).not.toContain('far off the top of this drawing')
    expect(far).not.toEqual(near)
  })
  it('moves the ruler’s marks and words with the settings', () => {
    const a = text(clean(renderToStaticMarkup(createElement(DrawingRuler, { distanceParsec: 10, errorMicroArcsec: 24 }))))
    const b = text(clean(renderToStaticMarkup(createElement(DrawingRuler, { distanceParsec: 10_000, errorMicroArcsec: 24 }))))
    expect(a).toContain('The shift is 4,167 times the error')
    expect(b).toContain('The shift is 4.2 times the error')
    expect(b).toContain('The error is 24 percent of the shift.')
    expect(a).toContain('YOUR TRIAL STAR’S SHIFT')
    expect(a).toContain('YOUR TRIAL ERROR')
    expect(a).toContain('predictions made before the release, not measured values')
  })
  it('has full captions: a worked moment, three-part look-fors and where the drawing comes from', () => {
    for (const cap of [drawingViewsCaption(), drawingRulerCaption()]) {
      const t = text(clean(renderToStaticMarkup(createElement('div', null, cap))))
      expect(t).toContain('A worked moment.')
      expect(count(t, 'Look at:')).toBe(3)
      expect(count(t, 'What it means:')).toBe(3)
      expect(count(t, 'Why it matters:')).toBe(3)
      expect(t).toContain('Where the real picture comes from.')
      expect(t).toContain('Imagined for the question:')
    }
  })
})
