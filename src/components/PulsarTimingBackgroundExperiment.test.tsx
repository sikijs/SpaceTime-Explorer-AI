import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { PulsarTimingBackgroundExperiment } from './PulsarTimingBackgroundExperiment'

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el).replace(/<!-- -->/g, '')

describe('Cosmic Horizons 22 (learner 21): Start over on the first screen', () => {
  const page = html(createElement(PulsarTimingBackgroundExperiment))

  it('shows a Start over button from the start, greyed out because there is nothing to clear', () => {
    expect(page).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
  })

  it('has no "Change prediction" button and no lock note before the first Run', () => {
    expect(page).not.toContain('Change prediction')
    expect(page).not.toContain('Your prediction is locked')
  })
})

describe('Cosmic Horizons 22 (learner 21): the re-audit hook, picture, dates and links', () => {
  const page = html(createElement(PulsarTimingBackgroundExperiment))
  const text = page.replace(/<[^>]+>/g, '')
  const intro = page.slice(0, page.indexOf('Part 1: Predict, then watch'))

  it('opens with the hook, then the NANOGrav picture, before "The question", and gives away neither prediction (§12)', () => {
    const hook = page.indexOf('Dozens of dead stars, each spinning hundreds of times a second, are being used as clocks to listen for a hum in space itself.')
    expect(hook).toBeGreaterThan(-1)
    const img = page.indexOf('<img')
    expect(img).toBeGreaterThan(hook)
    expect(img).toBeLessThan(page.indexOf('The question.'))
    const opening = page.slice(hook, img).replace(/<[^>]+>/g, '')
    expect(opening).not.toMatch(/nanosecond|billionth|about a year|cycle lasts/i)
  })

  it('credits the picture and says everything in it is imagined', () => {
    expect(page).toContain('Aurore Simonnet for the NANOGrav Collaboration')
    expect(page).toContain('<em>Imagined:</em> everything')
    expect(page).toMatch(/<img[^>]*alt="[^"]{40,}"/)
    expect(page).toContain('images/cosmic-horizons-22/nanograv-pta-artists-concept.jpg')
  })

  it('says "December 2026" and no longer "October 2026", and says where the question stands, with the five-array search and MeerKAT from the module', () => {
    expect(text).not.toContain('as of October 2026')
    expect(text).not.toContain('(October 2026).')
    expect(text).toContain('This page was written as of December 2026.')
    expect(text).toContain('Where the question stands (December 2026).')
    expect(text).toContain('the MeerKAT array found about 3.2 to 3.4 sigma in 4.5 years')
    expect(text).toContain('about 3.9 to 4.8 sigma depending on the method')
    expect(text).toContain('Where scientists disagree.')
  })

  it('has the four pre-run links (two NASA, NANOGrav\'s summary, the EPTA news) and keeps NRAO, the team press pages and the papers out of the introduction (§12)', () => {
    expect(intro).toContain('https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-pulsars/')
    expect(intro).toContain('https://science.nasa.gov/universe/black-holes/')
    expect(intro).toContain('https://nanograv.org/15yr/Summary/Background')
    expect(intro).toContain('https://www.epta.eu.org/news/ipta-dr2-gw.html')
    expect(intro).not.toContain('public.nrao.edu')
    expect(intro).not.toContain('arxiv.org')
    expect(intro).not.toContain('nanograv.org/news')
    expect(intro).not.toContain('mpifr-bonn')
  })
})
