import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { EuclidChapterResults } from './EuclidChapterResults'
import { EuclidChapterTutor } from './EuclidChapterTutor'
import { EuclidChapterFieldGuide } from './EuclidChapterFieldGuide'
import { MOON_CHOICES, SHARE_CHOICES, type MoonChoiceId, type ShareChoiceId } from '../physics/euclidChapter'

// Render checks only (no browser): Our Eyes in Space, Chapter 7 (Euclid), build steps 5 to 7: Part 3 (the results), Part 4 (the tutor) and the field guide.
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const count = (html: string, text: string) => html.split(text).length - 1
const text = (html: string) => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')
const results = (props: Partial<Parameters<typeof EuclidChapterResults>[0]> = {}) =>
  clean(renderToStaticMarkup(createElement(EuclidChapterResults, { shareGuess: 's10', moonGuess: 'm1k', areaDeg2: 1900, camera: 'uvis', ...props })))

describe('Euclid Part 3, the results', () => {
  const html = results()
  const t = text(html)

  it('is the teal Part 3 with its lead, its status box and the predictions beside the results (guesses only, never marked)', () => {
    expect(html).toContain('data-testid="euclid-results"')
    expect(html).toContain('#0f766e')
    expect(t).toContain('Part 3: The results')
    expect(t).toContain('Where this stands (as of December 2026).')
    for (const part of ['Measured or stated:', 'Worked out on this page, not stated by any official page:', 'Pages disagree or round:', 'Not found on any page read:', 'Not checked:']) expect(t).toContain(part)
    expect(t).toContain('Your predictions, beside the results.')
    expect(t).toContain('you guessed about 10 percent')
    expect(t).toContain('you guessed about 1,000 full Moons')
    expect(t).toContain('They are not marked here.')
    for (const word of ['matched', 'right', 'wrong', 'correct']) expect(t).not.toContain(` ${word} `)
  })

  it('has a nine-row check-up with readings in words only and no cut-off', () => {
    expect(t).toContain('Table 1. Check-up')
    expect(t).toContain('The same: two routes, one number')
    expect(t).toContain('More: 1.0181 times')
    expect(t).toContain('More: 1.0186 times')
    expect(t).toContain('Less: 0.9694 times')
    expect(t).toContain('Less: 0.9145 times')
    expect(t).toContain('More: 1.0059 times')
    expect(t).toContain('Less: 0.9333 times')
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

  it('tags the survey and first-release rows of Table 2 with the guesses, and nothing else', () => {
    expect(t).toContain('The planned survey (the overview paper) [your guess for Prediction 1: about 10 percent of the whole sky]')
    expect(t).toContain('The first big release (12 November 2026) [your guess for Prediction 2: about 1,000 full Moons]')
    expect(count(t, '[your guess for')).toBe(2)
    expect(t).toContain('33.9 percent')
    expect(t).toContain('9,677')
  })

  it('leaves Tables 1 and 2 unchanged by the guesses and the settings, and reads "the same" in Table 3 at the start', () => {
    const tables = (h: string) => {
      const x = text(h)
      return x.slice(x.indexOf('Table 1. Check-up'), x.indexOf('Table 3. Your trial values')).replace(/\[your guess for[^\]]*\]/g, '')
    }
    const base = tables(html)
    for (const g of SHARE_CHOICES) expect(tables(results({ shareGuess: g.id, moonGuess: MOON_CHOICES[0].id }))).toBe(base)
    for (const g of MOON_CHOICES) expect(tables(results({ moonGuess: g.id }))).toBe(base)
    expect(tables(results({ areaDeg2: 14000, camera: 'acs' }))).toBe(base)
    expect(count(t.slice(t.indexOf('Table 3. Your trial values')), 'The same')).toBeGreaterThanOrEqual(6)
    expect(t).toContain('so every row of Table 3 reads “the same”')
  })

  it('makes Table 3 and its paragraph follow the settings', () => {
    const moved = text(results({ areaDeg2: 14000, camera: 'uvis' }))
    expect(moved).toContain('More: 7.37 times')
    expect(moved).toContain('71,301')
    expect(moved).not.toContain('so every row of Table 3 reads “the same”')
    expect(moved).toContain('they do not say that any real survey is like this')
    const cam = text(results({ areaDeg2: 1900, camera: 'ir' }))
    expect(cam).toContain('Different: 0.637 times the field.')
    expect(cam).toContain('You chose Hubble’s WFC3/IR camera instead of WFC3/UVIS.')
  })
})

describe('Euclid Part 4, the tutor', () => {
  const mk = (initialStep?: 'observe' | 'compare' | 'conceptual' | 'explained', s: ShareChoiceId | null = 's30', m: MoonChoiceId | null = 'm10k') =>
    clean(renderToStaticMarkup(createElement(EuclidChapterTutor, { shareGuess: s, moonGuess: m, initialStep })))

  it('asks the three questions one at a time, and names the marks by name, before any verdict', () => {
    const observe = text(mk('observe'))
    expect(observe).toContain('Look at Picture 1 and Picture 2')
    expect(observe).not.toContain('did not match')
    const compare = text(mk('compare'))
    expect(compare).toContain('YOUR GUESS (Prediction 1)')
    expect(compare).toContain('YOUR GUESS (Prediction 2)')
    expect(compare).toContain('white dashed patch')
    expect(compare).toContain('I won’t say yet whether your guesses were close')
    expect(compare).not.toContain('matched')
    const concept = text(mk('conceptual'))
    expect(concept).toContain('Why would anyone build a telescope that sees less detail?')
    expect(concept).not.toContain('matched')
    expect(mk('observe')).toContain('Continue')
  })

  it('marks both guesses first in the explanation, with the nearest-choice rule, and says nothing is graded', () => {
    const ex = text(mk('explained'))
    expect(ex).toContain('Your predictions.')
    expect(ex).toContain('you answered about 30 percent')
    expect(ex).toContain('your prediction matched.')
    expect(ex).toContain('Nothing here is graded.')
    expect(count(text(mk('explained', 's1', 'm10')), 'your prediction did not match.')).toBe(2)
  })

  it('works every number from the module, with the whole sky’s area as this page’s own sum', () => {
    const ex = text(mk('explained'))
    expect(ex).toContain('4π × (180 ÷ π)² = 41,253 square degrees')
    expect(ex).toContain('No official page read states that number')
    expect(ex).toContain('14,000 ÷ 41,253 = 0.3394')
    expect(ex).toContain('33.9 percent')
    expect(ex).toContain('1,900 ÷ 0.19635 = 9,677 Moons')
    expect(ex).toContain('0.5 ÷ 0.19635 = 2.55 Moons')
    expect(ex).toContain('247 times that')
    expect(ex).toContain('272 times')
  })

  it('states the limits: no "as sharp as Hubble", no December 2026 progress figure, no funding, the page’s own comparisons said to be', () => {
    const ex = text(mk('explained'))
    expect(ex).toContain('This page does not say that Euclid is as sharp as Hubble, because no page read says it.')
    expect(ex).toContain('No page read gives how much of the survey is done in December 2026')
    expect(ex).toContain('This page says nothing about Euclid’s funding.')
    expect(ex).toContain('(this comparison is this page’s own)')
    expect(ex).toContain('A comparison, this page’s own')
    expect(ex).toContain('this page takes no side')
    expect(ex).toContain('Where next?')
    expect(ex).toContain('Roman')
  })

  it('shows the field guide only after the explanation', () => {
    expect(mk('observe')).not.toContain('data-testid="euclid-field-guide"')
    expect(mk('conceptual')).not.toContain('data-testid="euclid-field-guide"')
    expect(mk('explained')).toContain('data-testid="euclid-field-guide"')
  })
})

describe('Euclid field guide', () => {
  const html = clean(renderToStaticMarkup(createElement(EuclidChapterFieldGuide)))
  const t = text(html)

  it('has its six sections, two try-its and the where-this-comes-from note', () => {
    for (const title of ['1. How much sky? (try it)', '2. Wide or sharp? (try it)', '3. Euclid’s story', '4. What Euclid found', '5. Where Euclid stands in December 2026', '6. Next']) expect(t).toContain(title)
    expect(html).toContain('data-testid="euclid-guide-area"')
    expect(html).toContain('data-testid="euclid-guide-fields"')
    expect(t).toContain('Where this guide comes from.')
    expect(t).toContain('Facts that may change:')
    expect(t).toContain('1,900 square degrees is 4.61 percent of the whole sky, 9,677 full Moons')
  })

  it('shows three pictures with the credit as printed, the licence line, and how each was changed', () => {
    expect(count(html, '<img')).toBeGreaterThanOrEqual(3)
    for (const file of ['euclid-dr1-northern-mosaic-3840.jpg', 'euclid-moon-and-field-1920.png', 'euclid-perseus-cluster-1600.jpg']) expect(html).toContain(`images/our-eyes-euclid/${file}`)
    expect(t).toContain('ESA/Euclid/Euclid Consortium/NASA, image processing by J.-C. Cuillandre and E. Bertin')
    expect(t).toContain('ESA/ESA/Euclid/Euclid Consortium/NASA, S. Brunier (credit printed with the doubled “ESA/ESA”)')
    expect(t).toContain('ESA/Euclid/Euclid Consortium/NASA, image processing by J.-C. Cuillandre (CEA Paris-Saclay), G. Anselmi')
    expect(count(t, 'licence “CC BY-SA 3.0 IGO or ESA Standard Licence”')).toBe(3)
    expect(t).toContain('shown unchanged at the size that ESA offers, 3,840 × 2,160 pixels')
    expect(t).toContain('shown unchanged at the size that ESA offers, 1,920 × 2,138 pixels')
    expect(t).toContain('reduced in size (from 8,800 × 8,800 to 1,600 × 1,600 pixels) with nothing else changed')
    expect(html).toContain('https://www.esa.int/terms-and-conditions/terms-and-conditions-for-images-and-videos')
  })

  it('gives the release’s numbers and the dates as the pages give them, with the limits', () => {
    expect(t).toContain('over 900 million galaxies')
    expect(t).toContain('around 15,000 strong gravitational lensing candidates')
    expect(t).toContain('1.7 million gigabytes')
    expect(t).toContain('630 million years after the Big Bang')
    expect(t).toContain('data release dates are tentative and will have to be confirmed')
    expect(t).toContain('This page takes those dates as a plan, not as a fact.')
    expect(t).toContain('No page read gives how much of the survey is done in December 2026')
    expect(t).toContain('Nothing is said here about Euclid’s funding')
    expect(t).toContain('This page did not read how much of the release this mosaic is, so it gives no figure for it.')
  })
})
