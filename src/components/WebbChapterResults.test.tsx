import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { WebbChapterResults } from './WebbChapterResults'
import { WebbChapterTutor } from './WebbChapterTutor'
import { WebbChapterFieldGuide } from './WebbChapterFieldGuide'
import { WAVELENGTH_CHOICES } from '../physics/webbChapter'

// Render checks only (no browser): Our Eyes in Space, Chapter 6 (Webb), build steps 5 to 7: Part 3 (the results), Part 4 (the tutor) and the field guide.
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const count = (html: string, text: string) => html.split(text).length - 1
const text = (html: string) => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')
const results = (props: Partial<Parameters<typeof WebbChapterResults>[0]> = {}) =>
  clean(renderToStaticMarkup(createElement(WebbChapterResults, { greenGuess: 'w2', ultravioletGuess: 'w1', z: 14.44, emittedNm: 550, ...props })))

describe('Webb Part 3, the results', () => {
  const html = results()
  const t = text(html)

  it('is the teal Part 3 with its lead, its status box and the predictions beside the results (guesses only, never marked)', () => {
    expect(html).toContain('data-testid="webb-results"')
    expect(html).toContain('#0f766e')
    expect(t).toContain('Part 3: The results')
    expect(t).toContain('Where this stands (as of December 2026).')
    for (const part of ['Measured or stated:', 'Worked out on this page, not stated by any official page:', 'Pages disagree or round:', 'Not found on any page read:', 'Not checked:']) expect(t).toContain(part)
    expect(t).toContain('Your predictions, beside the results.')
    expect(t).toContain('you guessed about 2 micrometres')
    expect(t).toContain('you guessed about 1 micrometre')
    expect(t).toContain('They are not marked here.')
    for (const word of ['matched', 'right', 'wrong', 'correct']) expect(t).not.toContain(` ${word} `)
  })

  it('has a seven-row check-up with readings in words only and no cut-off', () => {
    expect(t).toContain('Table 1. Check-up')
    expect(t).toContain('The same: the definition gives back the redshift that was put in')
    expect(t).toContain('The same: counting waves gives the same factor as the stretch.')
    expect(t).toContain('Less: 0.9805 times')
    expect(t).toContain('More: 1.0099 times')
    expect(t).toContain('Less: 0.9986 times')
    expect(t).toContain('More: 3.4 times')
    expect(t).toContain('More: 1.33 times')
    // the only mention is the sentence that says the page does not use such a reading
    expect(count(t, 'close enough')).toBe(1)
    expect(t).toContain('It does not say “close enough” or “good”')
    expect(t).not.toContain('healthy')
    expect(t).not.toContain('abnormal')
  })

  it('gives each table a note headed "What this table tells us" with the parts the owner asked for', () => {
    expect(count(t, 'What this table tells us.')).toBe(3)
    expect(count(t, 'What it is:')).toBe(3)
    expect(count(t, 'Why it matters:')).toBe(3)
    expect(count(t, 'How sure the numbers are:')).toBe(3)
    expect(t).toContain('What it means:')
    expect(t).toContain('What your numbers show:')
  })

  it('tags the green and ultraviolet rows of Table 2 with the guesses, and nothing else', () => {
    expect(t).toContain('Green [your guess for Prediction 1: about 2 micrometres]')
    expect(t).toContain('The ultraviolet line (Lyman alpha) [your guess for Prediction 2: about 1 micrometre]')
    expect(count(t, '[your guess for')).toBe(2)
    expect(t).toContain('8.49 micrometres (MIRI)')
    expect(t).toContain('1.88 micrometres (NIRCam, NIRSpec, NIRISS)')
  })

  it('leaves Tables 1 and 2 unchanged by the guesses and the settings, and reads "the same" in Table 3 at the start', () => {
    const tables = (h: string) => {
      const x = text(h)
      return x.slice(x.indexOf('Table 1. Check-up'), x.indexOf('Table 3. Your trial values')).replace(/\[your guess for[^\]]*\]/g, '')
    }
    const base = tables(html)
    for (const g of WAVELENGTH_CHOICES) {
      expect(tables(results({ greenGuess: g.id, ultravioletGuess: g.id }))).toBe(base)
    }
    expect(tables(results({ z: 3, emittedNm: 300 }))).toBe(base)
    expect(count(t.slice(t.indexOf('Table 3. Your trial values')), 'The same')).toBeGreaterThanOrEqual(5)
    expect(t).toContain('so every row of Table 3 reads “the same”')
  })

  it('makes Table 3 and its paragraph follow the settings', () => {
    const moved = text(results({ z: 5, emittedNm: 550 }))
    expect(moved).toContain('Less: 0.346 times')
    expect(moved).toContain('3.3 micrometres')
    expect(moved).toContain('is stretched 6.00 times and arrives at 3.3 micrometres')
    expect(moved).toContain('Different (see below)')
    expect(moved).not.toContain('so every row of Table 3 reads “the same”')
    expect(moved).toContain('they do not say that any real galaxy is like this')
  })
})

describe('Webb Part 4, the tutor', () => {
  const mk = (initialStep?: 'observe' | 'compare' | 'conceptual' | 'explained', g: 'w10' | 'w1' | null = 'w10', u: 'w2' | 'w25' | null = 'w2') =>
    clean(renderToStaticMarkup(createElement(WebbChapterTutor, { greenGuess: g, ultravioletGuess: u, initialStep })))

  it('asks the three questions one at a time, and names the marks by name, before any verdict', () => {
    const observe = text(mk('observe'))
    expect(observe).toContain('Look at Picture 1 and Picture 2')
    expect(observe).not.toContain('did not match')
    const compare = text(mk('compare'))
    expect(compare).toContain('YOUR GUESS (Prediction 1)')
    expect(compare).toContain('YOUR GUESS (Prediction 2)')
    expect(compare).toContain('white dashed wave')
    expect(compare).toContain('I won’t say yet whether your guesses were close')
    expect(compare).not.toContain('matched')
    const concept = text(mk('conceptual'))
    expect(concept).toContain('Why would a telescope built to see the oldest light in the universe need to look in the infrared, and to be kept very cold?')
    expect(concept).not.toContain('matched')
    expect(mk('observe')).toContain('Continue')
  })

  it('marks both guesses first in the explanation, with the nearest-choice rule, and says nothing is graded', () => {
    const ex = text(mk('explained'))
    expect(ex).toContain('Your predictions.')
    expect(ex).toContain('you answered about 10 micrometres')
    expect(ex).toContain('your prediction matched.')
    expect(ex).toContain('Nothing here is graded.')
    const miss = text(mk('explained', 'w1', 'w25'))
    expect(count(miss, 'your prediction did not match.')).toBe(2)
  })

  it('works every number from the module, with the formula as this page’s own working', () => {
    const ex = text(mk('explained'))
    expect(ex).toContain('550 × 15.44 = 8,492 nm, which is 8.49 micrometres')
    expect(ex).toContain('121.6 × 15.44 = 1,877.5 nm, which is 1.88 micrometres')
    expect(ex).toContain('No NASA, ESA or STScI page read states this rule')
    expect(ex).toContain('David Jeffery')
    expect(ex).toContain('about 19.7 of the ultraviolet waves')
    expect(ex).toContain('about 1.28 of the arriving waves')
    expect(ex).toContain('5.87 micrometres and 10.8 micrometres')
  })

  it('states the limits: no claim about why Hubble did or did not find them, no funding, formula and green are this page’s own', () => {
    const ex = text(mk('explained'))
    expect(ex).toContain('no page read says, and this page makes no claim about it')
    expect(ex).toContain('This page says nothing about Webb’s funding.')
    expect(ex).toContain('is this page’s own working from the definition')
    expect(ex).toContain('The colour called green, 550 nm, is this page’s own.')
    expect(ex).toContain('No newer record than MoM-z14 was found on an official page, which does not prove there is none')
    expect(ex).toContain('Where next?')
    expect(ex).toContain('Euclid')
  })

  it('shows the field guide only after the explanation', () => {
    expect(mk('observe')).not.toContain('data-testid="webb-field-guide"')
    expect(mk('conceptual')).not.toContain('data-testid="webb-field-guide"')
    expect(mk('explained')).toContain('data-testid="webb-field-guide"')
  })
})

describe('Webb field guide', () => {
  const html = clean(renderToStaticMarkup(createElement(WebbChapterFieldGuide)))
  const t = text(html)

  it('has its six sections, two try-its and the where-this-comes-from note', () => {
    for (const title of ['1. Where does a colour land? (try it)', '2. How does a wave stretch? (try it)', '3. Webb’s story', '4. What Webb found', '5. Where Webb stands in December 2026', '6. Next']) expect(t).toContain(title)
    expect(html).toContain('data-testid="webb-guide-landing"')
    expect(html).toContain('data-testid="webb-guide-waves"')
    expect(t).toContain('Where this guide comes from.')
    expect(t).toContain('Facts that may change:')
    expect(t).toContain('8.49 micrometres')
  })

  it('shows three pictures with the credit as printed, and says how each was changed', () => {
    expect(count(html, '<img')).toBeGreaterThanOrEqual(3)
    for (const file of ['mom-z14-pullout-1280.jpg', 'jades-gs-z14-0-annotated-1400.jpg', 'webb-first-deep-field-1400.jpg']) expect(html).toContain(`images/our-eyes-webb/${file}`)
    expect(t).toContain('NASA, ESA, CSA, STScI, R. Naidu (MIT); image processing: J. DePasquale (STScI)')
    expect(t).toContain('shown unchanged at the screen size that ESA/Webb offers')
    expect(t).toContain('Creative Commons Attribution 4.0')
    expect(t).toContain('Brant Robertson (UC Santa Cruz), Ben Johnson (CfA), Sandro Tacchella (Cambridge), Phill Cargile (CfA)')
    expect(t).toContain('reduced in size (from 2,000 to 1,400 pixels wide and saved as a JPEG) with nothing else changed')
    expect(t).toContain('Image: NASA, ESA, CSA, STScI. “Webb’s First Deep Field (NIRCam Image)”')
    expect(html).toContain('https://www.nasa.gov/nasa-brand-center/images-and-media/')
    expect(html).toContain('https://esawebb.org/copyright/')
  })

  it('says the two redshifts of the earlier galaxy and the break at the stretched Lyman-alpha wavelength, with the limits', () => {
    expect(t).toContain('14.32')
    expect(t).toContain('14.18')
    expect(t).toContain('1.88 micrometres for MoM-z14 (calculated here)')
    expect(t).toContain('Why the light is cut off at that wavelength is not explained on any plain page read, so this page does not explain it.')
    expect(t).toContain('It says nothing about Webb’s funding, because no page read does.')
    expect(t).toContain('This page takes no side.')
  })
})
