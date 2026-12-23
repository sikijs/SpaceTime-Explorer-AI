import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { EuclidChapterExperiment } from './EuclidChapterExperiment'
import { EuclidDiagram, euclidDiagramCaption, percentOfSkyText, PictureMoonCount, pictureMoonCountCaption, PictureSurveyShare, pictureSurveyShareCaption, squareDegreesText } from './EuclidChapterPictures'
import { EuclidChapterWordsBox } from './EuclidChapterWordsBox'
import { EuclidChapterPartTwo, TRIAL_START, trialAreaDeg2 } from './EuclidChapterPartTwo'
import { DrawingArea, drawingAreaCaption, DrawingFields, drawingFieldsCaption } from './EuclidChapterDrawings'
import { MOON_CHOICES, SHARE_CHOICES } from '../physics/euclidChapter'

// Render checks only (no browser): Our Eyes in Space, Chapter 7 (Euclid), build steps 2 to 4 (Part 2), step 3 (Picture 2 and the second guess's marks), and step 2: the introduction, ESA's labelled infographic, "Euclid at a glance", "How Euclid works", the links, the Words box, Part 1 and Picture 1 with its caption.
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const count = (html: string, text: string) => html.split(text).length - 1
const text = (html: string) => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')

describe('Euclid chapter renders at rest', () => {
  const html = clean(renderToStaticMarkup(createElement(EuclidChapterExperiment, {})))
  const intro = html.slice(0, html.indexOf('Part 1: Predict, then watch'))
  const introText = text(intro)

  it('has its title, the opening hook (with ESA as its source) and Part 1 with its lead', () => {
    expect(html).toContain('Euclid: the Wide Sky and the Moon')
    expect(html).toContain('data-testid="euclid-chapter-hook"')
    expect(html).toContain('A map of the dark universe')
    expect(html).toContain('ESA, the Euclid mission page')
    expect(html).toContain('Part 1: Predict, then watch')
    expect(html).toContain('What we are about to do.')
  })

  it('offers six choices for each prediction, and Run is not yet available', () => {
    for (const choice of SHARE_CHOICES) expect(count(html, `aria-label="Prediction 1: ${choice.label}"`)).toBe(1)
    for (const choice of MOON_CHOICES) expect(count(html, `aria-label="Prediction 2: ${choice.label}"`)).toBe(1)
    expect(html).toMatch(/<button[^>]*disabled[^>]*>Run<\/button>/)
    expect(html).toContain('Answer both predictions above to run the experiment.')
  })

  it('has Start over from the first screen, greyed out, and no "Change prediction"', () => {
    expect(html).toMatch(/<button[^>]*disabled[^>]*>Start over<\/button>/)
    expect(html).not.toContain('Change prediction')
  })

  it('shows ESA’s labelled infographic unchanged, with the credit and licence as printed and the terms linked', () => {
    expect(html).toContain('data-testid="euclid-intro-picture"')
    expect(html).toContain('/images/our-eyes-euclid/euclid-spacecraft-8000.png')
    expect(html).toContain('loading="lazy"')
    expect(introText).toContain('Image: ESA (acknowledgement: work performed by ATG under contract to ESA)')
    expect(introText).toContain('licence “CC BY-SA 3.0 IGO or ESA Standard Licence”')
    expect(introText).toContain('Used unchanged and uncropped')
    expect(html).toContain('https://www.esa.int/terms-and-conditions/terms-and-conditions-for-images-and-videos')
    expect(html).toContain('https://www.esa.int/ESA_Multimedia/Images/2023/05/Euclid_spacecraft')
    const cap = text(renderToStaticMarkup(euclidDiagramCaption()))
    for (const label of ['Telescope, 1.2 m diameter', 'Sunshield', 'Solar panels', 'Service module', 'Instruments VIS and NISP']) expect(cap).toContain(label)
    expect(cap).toContain('What it does not label')
    expect(cap).toContain('no label for the “payload module” or for an antenna')
    expect(renderToStaticMarkup(createElement(EuclidDiagram))).toContain('alt="ESA')
  })

  it('has "Euclid at a glance" with nine rows, a swipe hint and a note on where pages disagree', () => {
    expect(html).toContain('data-testid="euclid-intro-detail"')
    for (const row of ['Launched', 'Who runs it', 'The telescope', 'The two cameras', 'The sunshield and the cold', 'Where it flies', 'The survey', 'The releases', 'Where it stands']) expect(introText).toContain(row)
    expect(introText).toContain('slide the table sideways')
    expect(introText).toContain('this page shows both and takes no side')
    expect(introText).toContain('No page read says anything about Euclid’s funding')
    expect(introText).toContain('ESA’s old pre-launch page names a Soyuz rocket and Kourou; it is out of date')
  })

  it('explains a survey with a daily-life comparison and a numbered "How Euclid works" that follows the labels', () => {
    expect(introText).toContain('What a survey is.')
    expect(introText).toContain('tiling a floor')
    expect(introText).toContain('this page’s own')
    expect(html).toContain('data-testid="euclid-how-it-works"')
    for (const step of ['The telescope', 'The instruments, VIS and NISP', 'The sunshield and the solar panels', 'The service module', 'The orbit at L2 (not drawn)']) expect(introText).toContain(step)
  })

  it('gives no answer before the run: no share, no Moon count, no "more than a third", no formula, and no link to a page that does', () => {
    for (const forbidden of ['33.9', '33.94', '9,67', '9,500', '9500', '2.5 full', 'more than a third', '13.6', '÷ 41', '4π × (180', '(180 ÷ π)² ', 'frequently-asked-questions', 'euclid/the-dark-universe" target="_blank" rel="noopener noreferrer">ESA: the Euclid mission']) {
      expect(introText).not.toContain(forbidden)
    }
    expect(intro).not.toContain('esa.int/missions/about-us/directorates/science/euclid"')
    expect(intro).not.toContain('euclid-s-instruments')
    expect(introText).toContain('is left for later in the chapter')
    expect(html).toContain('They appear here after you press Run')
  })

  it('says in plain words that predictions never change the pictures and which settings do', () => {
    expect(introText).toContain('Your predictions never change the real pictures or tables.')
    expect(introText).toContain('drawn on them in white')
  })

  it('has the neutral links before the run and the answer-giving links only after it', () => {
    expect(introText).toContain('Want to know more?')
    expect(html).toContain('https://www.esa.int/articles/about-us/directorates/science/euclid/the-dark-universe')
    expect(html).toContain('https://science.nasa.gov/universe/overview/building-blocks/')
    expect(html).not.toContain('arxiv.org/abs/2405.13491')
    expect(html).not.toContain('euclid-dr1')
    expect(count(html, 'target="_blank"')).toBe(count(html, 'rel="noopener noreferrer"'))
  })

  it('has no temporary build note before the run', () => {
    expect(html).not.toContain('Build note')
  })

  it('gives the two predictions their questions with the areas, and no answer', () => {
    const part1 = text(html.slice(html.indexOf('Part 1: Predict, then watch')))
    expect(part1).toContain('Euclid is planned to photograph about 14,000 square degrees of sky over six years.')
    expect(part1).toContain('The whole sky, all the way round, is about 41,253 square degrees.')
    expect(part1).toContain('covering about 1,900 square degrees of sky')
    expect(part1).not.toContain('33.9')
    expect(part1).not.toContain('9,677')
  })
})

describe('Euclid Words and formulas box', () => {
  it('holds back the formulas until after the run, and gives them with worked examples after', () => {
    const before = clean(renderToStaticMarkup(createElement(EuclidChapterWordsBox, { afterRun: false })))
    const after = clean(renderToStaticMarkup(createElement(EuclidChapterWordsBox, { afterRun: true })))
    for (const word of ['Degree and square degree', 'Arcsecond', 'Field of view', 'Survey', 'Galaxy', 'Dark matter and dark energy', 'Weak gravitational lensing', 'The cosmic web', 'Data release', 'L2', 'Log scale']) expect(before).toContain(word)
    expect(text(before)).toContain('They appear here after you press Run')
    expect(before).not.toContain('41,253')
    expect(before).not.toContain('9,677')
    const t = text(after)
    expect(t).toContain('4 × 180 × 180 ÷ π = 129,600 ÷ 3.1416 = 41,253 square degrees')
    expect(t).toContain('14,000 ÷ 41,253 = 0.3394, which is 33.9 percent')
    expect(t).toContain('π × 0.25² = 0.19635 square degrees')
    expect(t).toContain('1,900 ÷ 0.19635 = 9,677 full Moons')
    expect(t).toContain('162 × 162 ÷ 12,960,000 = 0.002025 square degrees')
    expect(t).toContain('this page’s own sum')
  })
})

describe('Euclid Picture 1', () => {
  const pic = (id: 's1' | 's3' | 's10' | 's30' | 's60' | 's100' | null) => clean(renderToStaticMarkup(createElement(PictureSurveyShare, { guessId: id })))

  it('draws the box, the real patch, the scale and the real diamond, with the numbers from the module', () => {
    const t = text(pic(null))
    expect(t).toContain('Picture 1. What share of the whole sky does Euclid’s six-year survey cover?')
    expect(t).toContain('The whole sky: 41,253 square degrees (this page’s own sum), drawn as a box of equal area')
    expect(t).toContain('The six-year survey 14,000 square degrees')
    expect(t).toContain('The planned survey covers 33.9 percent of the whole sky (calculated here)')
    expect(t).toContain('one third (a reference)')
    expect(t).not.toContain('YOUR GUESS')
  })

  it('draws a white YOUR GUESS box and a white dashed patch that follow the guess and leave the real marks where they are', () => {
    const real = (svg: string) => (svg.match(/<(polygon|rect|line)[^>]*(fill|stroke)="#22d3ee"[^>]*>/g) ?? []).join('')
    const white = (svg: string) => (svg.match(/<(polygon|rect|line)[^>]*(fill|stroke)="#ffffff"[^>]*>/g) ?? []).join('')
    const a = pic('s10')
    const b = pic('s60')
    expect(text(a)).toContain('YOUR GUESS (Prediction 1): about 10 percent of the whole sky')
    expect(text(b)).toContain('YOUR GUESS (Prediction 1): about 60 percent of the whole sky')
    expect(count(a, 'stroke-dasharray="8 5"')).toBe(1)
    expect(real(a)).toBe(real(pic(null)))
    expect(real(b)).toBe(real(pic(null)))
    expect(white(a)).not.toBe(white(b))
  })

  it('has a caption that names every element, works the sum, and gives four look-fors in three parts', () => {
    const cap = text(renderToStaticMarkup(pictureSurveyShareCaption()))
    expect(cap).toContain('How to read Picture 1.')
    for (const part of ['The large box', 'The cyan patch', 'The line of numbers', 'The cyan diamond', 'The grey dashed mark', 'The white arrow and its YOUR GUESS box', 'the white dashed patch in the box']) expect(cap).toContain(part)
    expect(cap).toContain('A worked moment.')
    expect(cap).toContain('14,000 ÷ 41,253 = 0.3394, which is 33.9 percent')
    expect(count(cap, 'Look at')).toBe(4)
    expect(count(cap, 'What it means')).toBe(4)
    expect(count(cap, 'Why it matters')).toBe(4)
    expect(cap).toContain('Where the real picture comes from.')
    for (const part of ['Stated by ESA and the discovery team:', 'Calculated here:', 'Imagined:']) expect(cap).toContain(part)
    expect(cap).toContain('not its real shape'.replace('not its real shape', 'it does not show where in the sky the survey lies'))
    expect(cap).not.toContain('Moons')
  })

  it('writes numbers with a sensible number of figures', () => {
    expect(percentOfSkyText(33.94)).toBe('33.9 percent')
    expect(percentOfSkyText(4.606)).toBe('4.61 percent')
    expect(percentOfSkyText(100)).toBe('100 percent')
    expect(squareDegreesText(41252.96)).toBe('41,253 square degrees')
    expect(squareDegreesText(0.5)).toBe('0.5 square degrees')
  })
})

describe('Euclid Picture 2', () => {
  const pic = (id: 'm10' | 'm100' | 'm1k' | 'm10k' | 'm100k' | 'm1m' | null) => clean(renderToStaticMarkup(createElement(PictureMoonCount, { guessId: id })))

  it('draws panel A (the box, the patch and the scale of Moons) and panel B (the Moon beside one picture), with the numbers from the module', () => {
    const t = text(pic(null))
    expect(t).toContain('Picture 2. How many full Moons would it take to cover the area of Euclid’s first big release?')
    expect(t).toContain('The first big release: 1,900 square degrees, 4.61 percent of the whole sky (calculated here)')
    expect(t).toContain('It takes about 9,677 full Moons')
    expect(t).toContain('(calculated here: 1,900 ÷ 0.19635)')
    expect(t).toContain('Panel B. One Euclid picture beside the full Moon, to one scale')
    expect(t).toContain('One Euclid picture 0.5 square degrees (ESA) a square 0.71° on a side')
    expect(t).toContain('The full Moon 0.5° across 0.196 square degrees')
    expect(t).toContain('One Euclid picture is about 2.55 full Moons')
    expect(t).toContain('ESA says “2.5 full moons”')
    expect(t).not.toContain('YOUR GUESS')
  })

  it('draws a white YOUR GUESS box and a white dashed patch that follow the guess and leave every real mark where it is', () => {
    const real = (svg: string) => (svg.match(/<(polygon|rect|line|circle)[^>]*(fill|stroke)="#(22d3ee|94a3b8|cbd5e1|e2e8f0)"[^>]*>/g) ?? []).join('')
    const white = (svg: string) => (svg.match(/<(polygon|rect|line)[^>]*(fill|stroke)="#ffffff"[^>]*>/g) ?? []).join('')
    const a = pic('m1k')
    const b = pic('m100k')
    expect(text(a)).toContain('YOUR GUESS (Prediction 2): about 1,000 full Moons')
    expect(text(b)).toContain('YOUR GUESS (Prediction 2): about 100,000 full Moons')
    expect(count(a, 'stroke-dasharray="8 5"')).toBe(1)
    expect(real(a)).toBe(real(pic(null)))
    expect(real(b)).toBe(real(pic(null)))
    expect(white(a)).not.toBe(white(b))
    expect(text(a)).toContain('your guess’s area')
  })

  it('says so when a guess is more Moons than the whole sky holds, and draws the whole box', () => {
    const t = text(pic('m1m'))
    expect(t).toContain('your guess: more than the whole sky, so the whole box')
    expect(text(pic('m100k'))).not.toContain('more than the whole sky')
    // the box is 700 wide; a guess of the whole sky draws a second rectangle as wide as the box
    expect(count(pic('m1m'), 'width="700"')).toBe(2)
    expect(count(pic('m100k'), 'width="700"')).toBe(1)
  })

  it('has a caption that names every element, works the sum, and gives four look-fors in three parts', () => {
    const cap = text(renderToStaticMarkup(pictureMoonCountCaption()))
    expect(cap).toContain('How to read Picture 2.')
    for (const part of ['Panel A, the box:', 'The thin cyan patch', 'The scale below it', 'The cyan diamond', 'the grey disc', 'The cyan square', 'The white marks', 'Panel B has no guess']) expect(cap).toContain(part)
    expect(cap).toContain('A worked moment.')
    expect(cap).toContain('1,900 ÷ 0.19635 = 9,677')
    expect(cap).toContain('0.5 ÷ 0.19635 = 2.55 Moons')
    expect(count(cap, 'Look at')).toBe(4)
    expect(count(cap, 'What it means')).toBe(4)
    expect(count(cap, 'Why it matters')).toBe(4)
    expect(cap).toContain('Where the real picture comes from.')
    for (const part of ['Stated by ESA:', 'Stated by NASA:', 'Calculated here:', 'Drawn here:', 'Imagined:']) expect(cap).toContain(part)
    expect(cap).toContain('9500 full Moons')
    expect(cap).not.toContain('Hubble')
  })
})

describe('Euclid Part 2', () => {
  const part = clean(renderToStaticMarkup(createElement(EuclidChapterPartTwo, {})))
  const partText = text(part)

  it('is the pink Part 2 with its lead, which says what changes and what does not (rule 7)', () => {
    expect(part).toContain('data-testid="euclid-part-two"')
    expect(part).toContain('#be185d')
    expect(partText).toContain('Part 2: Now try it yourself')
    expect(partText).toContain('What we are about to do.')
    expect(partText).toContain('Your guesses do not change the drawings or any table, but these settings do.')
    expect(partText).toContain('while every setting is on its starting value it says “the same”, so change a setting to see it move')
    expect(partText).toContain('they do not say that any real survey is like this')
    expect(partText).not.toContain('what if')
  })

  it('has an area slider with a jump button for every area the pages give, and a choice of three Hubble cameras', () => {
    expect(part).toContain('aria-label="Area of sky, from 0.5 to 41,253 square degrees, on a log scale"')
    for (const label of ['One Euclid picture (0.5)', 'The quick release (March 2025) (63.1)', 'The first big release (November 2026) (1,900)', 'The planned survey (the paper) (14,000)', 'The planned survey (ESA’s older page) (15,000)', 'The whole sky (41,253)']) expect(partText).toContain(label)
    for (const label of ['WFC3/UVIS (162 × 162 arcseconds)', 'WFC3/IR (136 × 123 arcseconds)', 'ACS/WFC (202 × 202 arcseconds)']) expect(partText).toContain(label)
    expect(partText).toContain('NASA’s own WFC3 page rounds UVIS to 160 × 160 arcseconds')
  })

  it('starts on the first big release and the UVIS camera, with the readouts from the module', () => {
    expect(trialAreaDeg2(TRIAL_START)).toBe(1900)
    expect(TRIAL_START.camera).toBe('uvis')
    const noSpaces = (x: string) => x.replace(/ ([.,)])/g, '$1')
    expect(noSpaces(partText)).toContain('1,900 square degrees is 4.61 percent of the whole sky. It would take 9,677 full Moons, 3,800 Euclid pictures of 0.5 square degrees (with no overlap) or 938,272 pictures of Hubble’s WFC3/UVIS camera to cover it.')
    expect(noSpaces(partText)).toContain('Hubble’s WFC3/UVIS camera sees 162 by 162 arcseconds, which is 0.002025 square degrees. Euclid’s picture is 247 times as big with ESA’s 0.5 square degrees, and 272 times with about 0.55.')
  })

  it('reads the other trial values from the module, and rounds a slider position so no float noise appears', () => {
    const whole = text(clean(renderToStaticMarkup(createElement(EuclidChapterPartTwo, { trial: { areaLog: Math.log10(41252.96), areaJump: 'sky', camera: 'acs' } }))))
    expect(whole).toContain('41,253 square degrees is 100 percent of the whole sky')
    expect(whole).toContain('210,100 full Moons')
    expect(whole).toContain('Hubble’s ACS/WFC camera sees 202 by 202 arcseconds')
    expect(trialAreaDeg2({ areaLog: Math.log10(1234.5678), areaJump: null, camera: 'uvis' })).toBe(1230)
    expect(trialAreaDeg2({ areaLog: Math.log10(0.5), areaJump: null, camera: 'uvis' })).toBe(0.5)
  })

  it('has both drawings with full captions, in three-part look-fors, and no white guess marks', () => {
    expect(part).toContain('Drawing A. Your chosen area as a patch of the whole sky')
    expect(part).toContain('Drawing B. One Euclid picture, the full Moon and one Hubble picture, to one scale')
    expect(part).not.toContain('YOUR GUESS')
    expect(part).not.toContain('#ffffff')
    for (const cap of [drawingAreaCaption(), drawingFieldsCaption()]) {
      const t = text(renderToStaticMarkup(cap))
      expect(t).toContain('A worked moment.')
      expect(count(t, 'Look at')).toBe(3)
      expect(count(t, 'What it means')).toBe(3)
      expect(count(t, 'Why it matters')).toBe(3)
      expect(t).toContain('Where the real picture comes from.')
      expect(t).toContain('Imagined for the question:')
    }
  })

  it('draws Drawing A and Drawing B from the settings', () => {
    const a1 = text(clean(renderToStaticMarkup(createElement(DrawingArea, { areaDeg2: 14000, camera: 'uvis' }))))
    expect(a1).toContain('Your area: 14,000 square degrees')
    expect(a1).toContain('That is 33.9 percent of the whole sky (calculated here).')
    expect(a1).toContain('It would take 71,301 full Moons')
    expect(a1).toContain('28,000 Euclid pictures')
    const tiny = text(clean(renderToStaticMarkup(createElement(DrawingArea, { areaDeg2: 0.5, camera: 'uvis' }))))
    expect(tiny).toContain('far less than a pixel wide, so it is drawn 2 pixels wide')
    expect(text(clean(renderToStaticMarkup(createElement(DrawingArea, { areaDeg2: 1900, camera: 'uvis' }))))).not.toContain('far less than a pixel')
    const b = text(clean(renderToStaticMarkup(createElement(DrawingFields, { camera: 'uvis' }))))
    expect(b).toContain('One picture of Hubble’s WFC3/UVIS camera 162 by 162 arcseconds = 0.045° by 0.045° = 0.002025 square degrees')
    expect(b).toContain('Euclid’s picture is 247 times this camera’s (with ESA’s 0.5 square degrees) or 272 times (with about 0.55 square degrees). ESA says “270 times”, without naming a camera.')
    const ir = text(clean(renderToStaticMarkup(createElement(DrawingFields, { camera: 'ir' }))))
    expect(ir).toContain('WFC3/IR camera 136 by 123 arcseconds')
    expect(ir).toContain('387 times')
    expect(a1).not.toBe(text(clean(renderToStaticMarkup(createElement(DrawingArea, { areaDeg2: 14000, camera: 'ir' })))))
  })

  it('keeps the real pictures unchanged by the settings: Picture 1 is the same whatever Part 2 holds', () => {
    const p1 = renderToStaticMarkup(createElement(PictureSurveyShare, { guessId: 's10' }))
    renderToStaticMarkup(createElement(EuclidChapterPartTwo, { trial: { areaLog: 3, areaJump: null, camera: 'acs' } }))
    expect(renderToStaticMarkup(createElement(PictureSurveyShare, { guessId: 's10' }))).toBe(p1)
  })
})
