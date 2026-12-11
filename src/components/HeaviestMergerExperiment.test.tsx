import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { HeaviestMergerExperiment } from './HeaviestMergerExperiment'

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el).replace(/<!-- -->/g, '')

describe('Cosmic Horizons 20 (learner 19): Start over on the first screen', () => {
  const page = html(createElement(HeaviestMergerExperiment))

  it('shows a Start over button from the start, greyed out because there is nothing to clear', () => {
    expect(page).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
  })

  it('has no "Change prediction" button and no lock note before the first Run', () => {
    expect(page).not.toContain('Change prediction')
    expect(page).not.toContain('Your prediction is locked')
  })
})

describe('Cosmic Horizons 20 (learner 19): the re-audit hook, picture, dates, numbers and links', () => {
  const page = html(createElement(HeaviestMergerExperiment))
  const intro = page.slice(0, page.indexOf('Part 1: Predict, then watch'))

  it('opens with the hook and then the photograph, before "The question", and gives away neither prediction (§12)', () => {
    const hook = page.indexOf('Two black holes, each too heavy to have come from a single star, collided, and we heard it.')
    expect(hook).toBeGreaterThan(-1)
    const img = page.indexOf('<img')
    expect(img).toBeGreaterThan(hook)
    const question = page.indexOf('The question.')
    expect(question === -1 || img < question).toBe(true)
    const text = page.slice(hook, img).replace(/<[^>]+>/g, '')
    expect(text).not.toMatch(/lost|radiat|spin|0\.69|percent/i)
  })

  it('credits the photograph, labels it as measured nothing, and gives alt text', () => {
    expect(page).toContain('LIGO Lab/Caltech/MIT')
    expect(page).toContain('<em>Measured:</em> nothing (it is a photograph of the buildings).')
    expect(page).toMatch(/<img[^>]*alt="[^"]{40,}"/)
  })

  it('says "December 2026" and no longer "October 2026"', () => {
    expect(page).toContain('Where the question stands (December 2026)')
    expect(page).toContain('as of December 2026')
    expect(page).not.toContain('October 2026')
  })

  it('no longer says the numbers come from search summaries or a 2025 catalogue analysis, and uses the published version', () => {
    expect(page).not.toContain('search summary of the paper')
    expect(page).not.toContain('a 2025 catalogue analysis')
    expect(page).not.toContain('heavier than 225')
    expect(page).not.toContain('A 2025 study')
    expect(page).toContain('An outside study published in 2026')
  })

  it('keeps both NASA pages before the run and the LIGO, Caltech and paper links out of the introduction (§12)', () => {
    expect(intro).toContain('https://science.nasa.gov/universe/black-holes/')
    expect(intro).toContain('https://spaceplace.nasa.gov/gravitational-waves/en/')
    expect(intro).not.toContain('ligo.caltech.edu/news')
    expect(intro).not.toContain('arxiv.org')
  })

  it('does not show the field guide, or the results, before a run', () => {
    expect(page).not.toContain('The heaviest merger field guide')
    expect(page).not.toContain('Table 5')
  })
})

