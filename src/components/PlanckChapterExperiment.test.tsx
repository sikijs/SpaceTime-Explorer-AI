import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { PlanckChapterExperiment } from './PlanckChapterExperiment'
import { glowText, kelvinText, PictureDetector, pictureDetectorCaption, PictureSky, pictureSkyCaption, PlanckDrawing, wavelengthText } from './PlanckChapterPictures'
import { PlanckChapterWordsBox } from './PlanckChapterWordsBox'
import { DETECTOR_CHOICES, SKY_CHOICES, planckNumbers, stageGlowRows } from '../physics/planckChapter'

// Render checks only (no browser): Our Eyes in Space, Chapter 3 (Planck), build step 2: the introduction, the labelled drawing, "Planck at a glance", "How Planck works", the links, the Words box, Part 1 and Picture 1 with its caption.
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const count = (html: string, text: string) => html.split(text).length - 1
const text = (html: string) => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')

describe('Planck chapter renders at rest', () => {
  const html = clean(renderToStaticMarkup(createElement(PlanckChapterExperiment, {})))
  const intro = html.slice(0, html.indexOf('Part 1: Predict, then watch'))
  const introText = text(intro)

  it('has its title, the opening hook (with ESA and NASA as its sources) and Part 1 with its lead', () => {
    expect(html).toContain('Planck: the Afterglow and the Coldest Detectors')
    expect(html).toContain('data-testid="planck-chapter-hook"')
    expect(html).toContain('The oldest light in the sky')
    expect(html).toContain('about 380,000 years old')
    expect(html).toContain('ESA, “Planck and the cosmic microwave background”')
    expect(count(html, 'As of December 2026')).toBe(1)
    expect(html).toContain('Part 1: Predict, then watch')
    expect(html).toContain('What we are about to do.')
  })

  it('offers six choices for each prediction, and Run is not yet available', () => {
    for (const c of SKY_CHOICES) expect(html).toContain(`aria-label="Prediction 1: ${c.label}"`)
    for (const c of DETECTOR_CHOICES) expect(html).toContain(`aria-label="Prediction 2: ${c.label}"`)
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
    expect(html).not.toContain('Picture 1. How cold')
    expect(html).not.toContain('Part 2: Now try it yourself')
    expect(html).not.toContain('Part 3: The results')
    expect(html).not.toContain('Part 4: The tutor')
    expect(html).not.toContain('Build note')
  })

  it('follows the introduction pattern: question, what you will do, meet Planck, drawing, "Planck at a glance", ideas, steps, new words, assumptions, links', () => {
    const order = ['The question.', 'What you will do.', 'Meet Planck.', 'data-testid="planck-intro-picture"', 'Planck at a glance.', 'Everything glows.', 'Microwaves.', 'Detectors that sense heat.', 'How Planck works, step by step.', 'Some new words', 'Assumptions.', 'Want to know more?']
    let last = -1
    for (const marker of order) {
      const at = intro.indexOf(marker)
      expect(at).toBeGreaterThan(last)
      last = at
    }
  })

  it('states the facts as the pages state them', () => {
    for (const s of ['14 May 2009', 'Ariane 5 ECA', 'Herschel', 'about 1.5 million kilometres', '1.9 by 1.5 metres', 'completed 5 with both of its instruments', '22 radio receivers', '52 bolometers', '27 to 77 GHz', '84 GHz to 1 THz', 'from microwaves to the very-far-infrared',
      '23 October 2013', 'just as expected', 'parking orbit round the Sun', 'millionths of a degree', 'the hotter an object, the shorter the wavelength of its peak emission', 'read on 21 December 2026', 'this page’s own']) {
      expect(introText).toContain(s)
    }
  })

  it('has the labelled drawing, with all seven labels and its credit, and says that ESA’s own picture has no printed labels and is linked, not copied', () => {
    const drawing = renderToStaticMarkup(createElement(PlanckDrawing))
    for (const label of ['Solar panel and sunshield', 'Service module', 'V-groove', 'Baffle', 'Two mirrors', 'Focal plane', 'Wave guides', 'Light from the sky', 'Sunlight']) expect(drawing).toContain(label)
    expect(introText).toContain('credit ESA/AOES Medialab')
    expect(introText).toContain('which has no printed labels and is linked, not copied')
    expect(introText).toContain('How to read this drawing.')
    expect(intro).not.toContain('<img')
  })

  it('has eight numbered steps that follow the drawing', () => {
    const steps = intro.slice(intro.indexOf('data-testid="planck-how-it-works"'), intro.indexOf('Some new words'))
    expect(count(steps, '<ol')).toBe(1)
    expect(count(steps, '<li style="margin-bottom:0.4rem">')).toBe(8)
    for (const s of ['The solar panel and sunshield.', 'The service module.', 'Three V-groove shields.', 'The baffle.', 'Two mirrors.', 'The focal plane and the two instruments.', 'Wave guides.', 'Spinning and scanning (not drawn).']) expect(steps).toContain(s)
  })

  it('has the 12-row "Planck at a glance" table with a source on every row, a swipe hint, and the pages that differ named', () => {
    const table = intro.slice(intro.indexOf('Planck at a glance.'), intro.indexOf('Everything glows.'))
    expect(count(table, '<tr')).toBe(13)
    expect(table).toContain('On a narrow screen, slide the table sideways')
    expect(table).toContain('The fact sheet gives 83 GHz')
    expect(text(table)).toContain('1,912 kg')
  })

  it('gives neither answer, nor either instrument’s temperature, nor any cooling stage, nor the afterglow’s wavelength or release temperature (§12)', () => {
    for (const banned of ['2.7', '2.725', '2.726', '1.06 mm', '1.063', '3,000 K', '3000 K', '0.1 K', '0.1 kelvin', '100 mK', '101 mK', '20 K', '4 K', '50 K', '300 K', '-273', '–273', 'absolute zero (', 'close to absolute', '1 part in 100,000', '27 micro']) {
      expect(introText).not.toContain(banned)
    }
    expect(introText).not.toContain('about 1 millimetre')
    expect(introText).not.toContain('roughly 1')
  })

  it('has only neutral links before the run, and none to a page that gives an answer', () => {
    const before = intro.slice(intro.indexOf('Want to know more?'))
    expect(count(before, 'target="_blank"')).toBe(2)
    expect(before).toContain('asd.gsfc.nasa.gov/archive/mwmw/mmw_bbody.html')
    expect(before).toContain('Max_Planck_Originator_of_quantum_theory')
    expect(before).not.toContain('Planck_and_the_cosmic_microwave_background')
    expect(before).not.toContain('Sophisticated_spacecraft')
    expect(before).not.toContain('48986-blackbody-radiation')
  })

  it('tells the learner that predictions never change the real pictures or tables, and where the guesses appear', () => {
    expect(introText).toContain('Your predictions never change the real pictures or tables.')
    expect(introText).toContain('drawn on them in white and shown again beside the results')
  })
})

describe('Planck chapter, Words and formulas', () => {
  const before = text(clean(renderToStaticMarkup(createElement(PlanckChapterWordsBox, { afterRun: false }))))
  const after = text(clean(renderToStaticMarkup(createElement(PlanckChapterWordsBox, { afterRun: true }))))
  it('defines every term the introduction names, and works Wien’s law with a neutral example before the run', () => {
    for (const w of ['Afterglow:', 'Microwave:', 'Wavelength and frequency:', 'Millimetre (mm) and micrometre (µm):', 'Kelvin (K) and absolute zero:', 'Blackbody:', 'Wien’s law:', 'Planck’s law:', 'Bolometer:', 'L2 and Lissajous orbit:', 'Baffle:', 'V-groove shield:', 'Focal plane:', 'Micro-kelvin:', 'Log scale:']) expect(before).toContain(w)
    expect(before).toContain('imagined glow at 1,000 K')
    expect(before).toContain('2.9 µm')
  })
  it('does not give either answer before the run, and works the formulas with the page’s numbers after it', () => {
    for (const banned of ['2.725', '1.06 mm', '3,000 K', '0.1 K']) expect(before).not.toContain(banned)
    expect(after).toContain('The same formulas with this page’s numbers')
    expect(after).toContain('1.06 mm')
    expect(after).toContain('282 GHz')
    expect(after).toContain('27.3 micro-kelvin')
  })
})

describe('Planck chapter, Picture 1 and its caption', () => {
  const n = planckNumbers()
  const html = clean(renderToStaticMarkup(createElement(PictureSky, { guessId: 's3' })))
  const caption = text(clean(renderToStaticMarkup(pictureSkyCaption() as never)))

  it('draws the real marks, the references, the two instruments’ ranges, and one white guess box', () => {
    expect(html).toContain('Picture 1. How cold is the sky’s afterglow, and what waves does it give off?')
    expect(html).toContain(`The sky’s afterglow: ${kelvinText(n.afterglowK)}`)
    expect(html).toContain('Measured by COBE’s FIRAS')
    expect(html).toContain('ESA quotes 2.726 K')
    expect(html).toContain(`${wavelengthText(n.peakWavelengthMm)} (calculated here)`)
    expect(html).toContain('LFI looks at 11.1 to 3.9 mm')
    expect(html).toContain('HFI looks at 3.6 to 0.3 mm')
    expect(html).toContain('Water freezes (273 K) to a person')
    expect(count(html, 'YOUR GUESS (Prediction 1):')).toBe(1)
    expect(html).toContain('about 3 K for the afterglow')
  })

  it('moves the guess mark with the guess and leaves the real marks where they are', () => {
    const xOfBox = (id: 's0_03' | 's3' | 's3000') => {
      const h = clean(renderToStaticMarkup(createElement(PictureSky, { guessId: id })))
      return { box: /<rect x="([\d.]+)" y="74"/.exec(h)![1], real: h.slice(h.indexOf('The sky’s afterglow:'), h.indexOf('The sky’s afterglow:') + 60) }
    }
    const a = xOfBox('s0_03')
    const b = xOfBox('s3')
    const c = xOfBox('s3000')
    expect(new Set([a.box, b.box, c.box]).size).toBe(3)
    expect(a.real).toBe(b.real)
    expect(b.real).toBe(c.real)
  })

  it('draws no guess before a guess is made', () => {
    expect(renderToStaticMarkup(createElement(PictureSky, { guessId: null }))).not.toContain('YOUR GUESS')
  })

  it('has a caption with every element named, a worked moment, three-part look-fors, and a "Where the real picture comes from" line', () => {
    for (const s of ['How to read Picture 1.', 'The upper line with numbers', 'The lower line', 'The cyan diamonds', 'The white arrow and its YOUR GUESS box', 'Units.', 'A worked moment.', 'What to look for.', 'Look at', 'What it means', 'Why it matters', 'Where the real picture comes from.', 'Measured:', 'Calculated here:', 'Imagined:']) {
      expect(caption).toContain(s)
    }
    expect(caption).toContain('Planck did not measure the temperature itself')
    expect(caption).toContain('Fixsen 2009')
    expect(caption).toContain('about 100 times colder than ice')
    expect(caption).toContain('1.06 mm')
    expect(caption).not.toMatch(/\b(matched|correct|wrong)\b/i)
  })
})

describe('Planck chapter, Picture 2 and its caption', () => {
  const n = planckNumbers()
  const html = clean(renderToStaticMarkup(createElement(PictureDetector, { guessId: 'd1' })))
  const caption = text(clean(renderToStaticMarkup(pictureDetectorCaption() as never)))

  it('draws panel A (the detectors beside the sky) and panel B (each stage’s glow beside the sky’s), each with its own title', () => {
    expect(html).toContain('Picture 2. How cold were Planck’s detectors, and what does that do to their own glow?')
    expect(html).toContain('A. How cold were the High Frequency Instrument’s detectors?')
    expect(html).toContain('B. How bright is each stage’s own glow, beside the sky’s, at the afterglow’s brightest wavelength?')
    expect(html).toContain(`HFI’s detectors: ${kelvinText(n.detectorK)}`)
    expect(html).toContain('ESA: “operated at 0.1K”')
    expect(html).toContain(`The sky’s afterglow: ${kelvinText(n.afterglowK)}`)
    expect(html).toContain('about 27 times colder than the sky (calculated here)')
    for (const r of stageGlowRows()) expect(html).toContain(glowText(r.times))
    expect(html).toContain('1 = the same as the sky’s own glow')
  })

  it('draws one YOUR GUESS box and one white bar, both following the guess, and the real marks stay put', () => {
    expect(count(html, 'YOUR GUESS (Prediction 2):')).toBe(1)
    expect(html).toContain('about 1 K for HFI’s detectors')
    expect(html).toContain('YOUR GUESS, 1 K')
    const pick = (id: 'd0_01' | 'd1' | 'd300') => {
      const h = clean(renderToStaticMarkup(createElement(PictureDetector, { guessId: id })))
      return { box: /<rect x="([\d.]+)" y="84"/.exec(h)![1], bar: h.slice(h.indexOf('YOUR GUESS, ')), real: h.slice(0, h.indexOf('YOUR GUESS')) }
    }
    const a = pick('d0_01')
    const b = pick('d1')
    const c = pick('d300')
    expect(new Set([a.box, b.box, c.box]).size).toBe(3)
    expect(new Set([a.bar, b.bar, c.bar]).size).toBe(3)
    expect(renderToStaticMarkup(createElement(PictureDetector, { guessId: null }))).not.toContain('YOUR GUESS')
  })

  it('has a caption with every element named, a worked moment with real numbers, three-part look-fors, the limit of the illustration, and a "Where the real picture comes from" line', () => {
    for (const s of ['How to read Picture 2.', 'Panel A’s line with numbers', 'Panel B’s rows', 'The cyan bar', 'The white box and the white bar', 'Units and terms.', 'A worked moment.', 'What to look for.', 'Look at', 'What it means', 'Why it matters', 'Where the real picture comes from.', 'Measured or stated:', 'Calculated here:', 'Imagined:']) {
      expect(caption).toContain(s)
    }
    expect(caption).toContain('it does not explain why exactly 0.1 K was needed')
    expect(caption).toContain('a 20 K body glows about 147 times as brightly as the sky')
    expect(caption).toContain('Planck’s law')
    expect(caption).not.toMatch(/\b(matched|correct|wrong)\b/i)
  })

  it('is drawn only after Picture 1 in the run (the page shows two stages)', () => {
    const page = clean(renderToStaticMarkup(createElement(PlanckChapterExperiment, {})))
    expect(page).not.toContain('Picture 2. How cold')
    expect(page).toContain('The pictures fill in, one at a time')
  })
})
