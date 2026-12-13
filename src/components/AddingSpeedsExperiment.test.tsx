import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { AddingSpeedsExperiment } from './AddingSpeedsExperiment'
import { AddingSpeedsFermiFigure } from './AddingSpeedsImages'
import { PictureThree, PictureTwo, pictureThreeCaption, pictureTwoCaption } from './AddingSpeedsPictures'
import { AddingSpeedsResults } from './AddingSpeedsResults'
import { AddingSpeedsWordsBox } from './AddingSpeedsWordsBox'

// Render checks only (no browser): the audit's Stage 1 additions (the Fermi all-sky picture, the always-visible Start over, the reworded Prediction 2 step). They do not check how the page looks.
const clean = (html: string) => html.replace(/<!-- -->/g, '')

describe('Evidence 3 renders at rest (audit, Stage 1)', () => {
  const html = clean(renderToStaticMarkup(createElement(AddingSpeedsExperiment, {})))
  const figure = clean(renderToStaticMarkup(createElement(AddingSpeedsFermiFigure)))

  it('shows the Fermi all-sky picture with its credit, guidelines link and a "Where the real picture comes from" line, marked measured', () => {
    expect(html).toContain('images/evidence-adding-speeds/fermi-all-sky.jpg')
    expect(figure).toContain('NASA/DOE/Fermi LAT Collaboration')
    expect(figure).toContain('nasa.gov/universe/fermi-telescope-caps-first-year-with-glimpse-of-space-time')
    expect(figure).toContain('nasa.gov/multimedia/guidelines')
    expect(figure).toContain('Where the real picture comes from')
    expect(figure).toContain('Measured')
    expect(figure).toContain('Not drawn here:')
  })

  it('keeps the picture before Part 1, after the words list and before "Where the question comes from"', () => {
    const at = ['Words you will need', 'fermi-all-sky.jpg', 'Where the question comes from', 'Part 1: Predict, then watch'].map((x) => html.indexOf(x))
    expect(at.every((i) => i >= 0)).toBe(true)
    expect([...at].sort((a, b) => a - b)).toEqual(at)
  })

  it('gives neither prediction’s answer in the picture’s caption (CLAUDE.md §12)', () => {
    expect(figure).not.toMatch(/0\.8 c|0\.99975|same for (every|any)|speed limit|cannot|impossible/i)
    // Nothing is drawn in white: it is a plain photo-style picture with a text caption.
    expect(figure).not.toMatch(/YOUR GUESS/)
  })

  it('shows Start over from the first screen, greyed out, and no locked note yet', () => {
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
    expect(html).not.toContain('Your prediction is locked')
  })

  it('words Prediction 2 so that the pions’ speed is worked out from their energy, not measured', () => {
    expect(html).toContain('From their energy, their speed works out to be 0.99975 c')
    expect(html).not.toContain('The lab measures their speed as')
  })

  it('does not show Part 2, 3 or 4 before the first run', () => {
    expect(html).not.toContain('Part 2: Now try it yourself')
    expect(html).not.toContain('Part 3: The results')
    expect(html).not.toContain('Part 4: The tutor')
  })
})

describe('Evidence 3 Words and formulas box, links and sources (audit, Stage 2)', () => {
  const html = clean(renderToStaticMarkup(createElement(AddingSpeedsExperiment, {})))
  const before = clean(renderToStaticMarkup(createElement(AddingSpeedsWordsBox, { afterRun: false })))
  const after = clean(renderToStaticMarkup(createElement(AddingSpeedsWordsBox, { afterRun: true })))
  const part1 = html.indexOf('Part 1: Predict, then watch')

  it('puts a collapsed box above Part 1 (a details element with no "open" attribute)', () => {
    const at = html.indexOf('Words and formulas')
    expect(at).toBeGreaterThan(0)
    expect(at).toBeLessThan(part1)
    expect(before).toMatch(/^<details style="[^"]*">/)
    expect(before).not.toMatch(/<details[^>]* open/)
  })

  it('shows the words and the basic formulas from the start, and says more appear after the run', () => {
    for (const w of ['Relative to', 'Reference frame', 'Fraction of c', 'The speed of light, exactly', '299,792,458', 'Particle accelerator', 'Proton synchrotron', 'Detector', 'GeV', 'Model']) expect(before).toContain(w)
    expect(before).toContain('More words appear here after the run')
    expect(before).toContain('appear here after the run')
    expect(before).toMatch(/1 \+ 20 = 21 metres a second/) // the train
  })

  it('holds back every word and formula that names what a prediction asks, until after the run (CLAUDE.md §12)', () => {
    for (const held of ['Refractive index', 'Drag (of light', 'Fringe', 'Give-or-take', 'Second postulate', 'independent of the motion of the source', 'The rule.', 'A flash of light.', 'Fizeau’s own numbers', 'The 1964 timing', '0.438', '0.435', '2.9977', '104.9']) {
      expect(before).not.toContain(held)
    }
    expect(before).not.toMatch(/0\.8 c|= 0\.8|\b0\.50\b/)
  })

  it('shows the page\u2019s own formulas after the run, with the numbers from the physics module', () => {
    expect(after).toContain('The rule.')
    expect(after).toMatch(/top = 0\.5 \+ 0\.5 = 1, bottom = 1 \+ 0\.5 × 0\.5 = 1\.25, result = 1 ÷ 1\.25 = <strong>0\.8 c<\/strong>/)
    expect(after).toContain('0.750 c')
    expect(after).toContain('0.438')
    expect(after).toContain('0.46')
    expect(after).toContain('0.92')
    expect(after).toContain('observed 0.46 ÷ 0.92 = <strong>0.50</strong>')
    expect(after).toContain('0.40 ÷ 0.92 = <strong>0.435</strong>')
    expect(after).toContain('31.450 m')
    expect(after).toContain('104.9')
    expect(after).toContain('2.9977')
    expect(after).toContain('2.9979')
    expect(after).toContain('independent of the motion of the source')
    expect(after).toContain('Refractive index')
  })

  it('adds the four new plain links before Part 1, and keeps the NASA gamma-ray link', () => {
    for (const href of ['nist.gov/pml/owm/si-units-length', 'home.cern/science/accelerators/how-accelerator-works', 'home.cern/science/accelerators/proton-synchrotron', 'energy.gov/science/henp/articles/precise-measurement-pions', 'science.nasa.gov/ems/12_gammarays']) {
      expect(html).toContain(href)
      expect(html.indexOf(href)).toBeLessThan(part1)
    }
  })

  it('holds the plain pages that hint at Prediction 2 until after the run', () => {
    for (const href of ['nasa.gov/solar-system/three-ways-to-travel', 'energy.gov/science/doe-explainsrelativity', 'science.nasa.gov/solar-system/10-things-einstein-got-right']) expect(html).not.toContain(href)
  })

  it('says it searched again on 13 December 2026 and names the four gaps, and names the new words', () => {
    expect(html).toContain('Searched again on 13 December 2026')
    expect(html).toContain('John Norton')
    for (const gap of ['how to add speeds near the speed of light', 'Fizeau’s water experiment', 'refractive index in text', 'a neutral pion falling apart while it is moving']) expect(html).toContain(gap)
    expect(html).toContain('Some new words')
  })

  it('lists the new papers and pages after the run, updates the source statements, and no longer says the 1964 figures are machine-read', () => {
    const results = clean(renderToStaticMarkup(createElement(AddingSpeedsResults, { shipGuess: 'point8', flashGuess: 'about-c' })))
    for (const href of ['academie-sciences.fr/pdf/dossiers/Fizeau/Fizeau_pdf/CR1851_p349.pdf', 'arxiv.org/abs/0908.1832', 'nasa.gov/universe/fermi-telescope-caps-first-year', 'nasa.gov/solar-system/three-ways-to-travel', 'energy.gov/science/doe-explainsrelativity', 'bipm.org/en/si-base-units/metre', 'doi.org/10.1016/0031-9163(64)91095-9']) {
      expect(results).toContain(href)
    }
    expect(results).toContain('in French')
    expect(results).toContain('Not read:')
    expect(results).toContain('von Laue')
    expect(results).toContain('according to special relativity')
    expect(results).not.toMatch(/computer turned into text|still need checking against its pages|Fizeau’s own number was not read/)
  })
})

describe('Evidence 3 Picture 2, Picture 3 and Table 1 source statements (audit, Stage 3)', () => {
  const pic2 = clean(renderToStaticMarkup(createElement('div', null, createElement(PictureTwo), pictureTwoCaption())))
  const pic3 = clean(renderToStaticMarkup(createElement('div', null, createElement(PictureThree, { stage: 5, flashGuessId: 'about-c' }), pictureThreeCaption(5))))
  const results = clean(renderToStaticMarkup(createElement(AddingSpeedsResults, { shipGuess: 'point8', flashGuess: 'about-c' })))

  it('Picture 2\u2019s green box gives Fizeau\u2019s own numbers, not words only', () => {
    for (const f of ['water at 7.069 m/s in glass tubes 1.487 m long', 'The stripes moved 0.46 of a stripe’s width', 'complete carrying would give 0.92', 'Fresnel’s rule gave 0.40', 'observed 0.50, Fresnel 0.435 (our own division)']) expect(pic2).toContain(f)
    expect(pic2).not.toMatch(/no number from his paper/i)
    expect(pic2).not.toContain('Fizeau first measured this in 1851')
    expect(pic2).not.toContain('in words only')
  })

  it('Picture 2\u2019s caption explains the green box and says the division is ours, and its source line says the paper was read as page images', () => {
    expect(pic2).toContain('gives the numbers from Fizeau’s own 1851 paper')
    expect(pic2).toContain('that division is ours, not his')
    expect(pic2).toContain('read as page images of the Académie des sciences’ scan of his paper, in French, with our own translation')
    expect(pic2).not.toContain('his own paper was not opened')
    expect(pic2).not.toContain('Wikipedia account; his own paper')
  })

  it('Picture 3\u2019s source line says the figures were checked against the page and that the pions\u2019 speed is worked out from their energy', () => {
    expect(pic3).toContain('read as page images on 4 December 2026')
    expect(pic3).toContain('according to special relativity')
    expect(pic3).not.toContain('machine-read')
    expect(pic3).not.toContain('still to be checked')
  })

  it('Table 1\u2019s note adds Fizeau\u2019s own numbers and keeps the table\u2019s numbers as Michelson and Morley\u2019s', () => {
    expect(results).toContain('Fizeau’s own 1851 paper, read as page images, prints a shift of 0.46 against 0.92 for complete carrying, about half (0.50; our division), and 0.40 by Fresnel’s rule. The table’s numbers are Michelson and Morley’s.')
  })
})

describe('Evidence 3 re-audit (Step 7c, 13 December 2026)', () => {
  const html = clean(renderToStaticMarkup(createElement(AddingSpeedsExperiment, {})))
  const results = clean(renderToStaticMarkup(createElement(AddingSpeedsResults, { shipGuess: 'point8', flashGuess: 'about-c' })))
  const words = clean(renderToStaticMarkup(createElement(AddingSpeedsWordsBox, { afterRun: false })))

  it('opens with the hook, before "The question", and gives neither prediction’s answer', () => {
    const at = ['Status as of December 2026', 'A sum you have used all your life.', 'The question.'].map((x) => html.indexOf(x))
    expect(at.every((i) => i >= 0)).toBe(true)
    expect([...at].sort((a, b) => a - b)).toEqual(at)
    const hook = html.slice(html.indexOf('A sum you have used all your life.'), html.indexOf('The question.'))
    expect(hook).toContain('exactly')
    expect(hook).not.toMatch(/0\.8 c|0\.99975 c|same for (every|any)|cannot|speed limit/i)
  })

  it('says "as of December 2026" in every place and no longer "as of October 2026"', () => {
    expect(html).toContain('This page was checked as of December 2026.')
    expect(results).toContain('(as of December 2026): Settled.')
    expect(html + results).not.toMatch(/as of October 2026/)
  })

  it('no longer says "Since 1983" or that a neutral pion "falls apart", and says what the pion page shows', () => {
    expect(words + html + results).not.toContain('Since 1983')
    expect(words).toContain('Today the metre is')
    expect(html).not.toContain('a neutral pion falls apart')
    expect(html).toContain('shows a pion falling apart into two photons')
  })

  it('says the rule was checked against OpenStax and describes the two DOE and NASA pages as read', () => {
    expect(results).toContain('OpenStax University Physics Volume 3, section 5.6')
    expect(results).not.toContain('Wikipedia article, not a textbook')
    expect(results).toContain('whatever the motion of the observer or of the light’s source')
    expect(results).not.toContain('cannot be passed')
  })

  it('links OpenStax, the von Laue translation and LHAASO after the run only, and marks Mattingly not read', () => {
    for (const href of ['openstax.org/books/university-physics-volume-3/pages/5-6-relativistic-velocity-transformation', 'wikisource.org/wiki/Translation:The_Entrainment_of_Light', 'arxiv.org/abs/2402.06009']) {
      expect(results).toContain(href)
      expect(html).not.toContain(href)
    }
    expect(results).toContain('may be behind a paywall')
    expect(results).toContain('Mattingly')
    expect(results).toContain('could not be extracted')
  })
})
