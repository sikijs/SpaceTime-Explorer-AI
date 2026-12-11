import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { BlackHoleShadowExperiment } from './BlackHoleShadowExperiment'

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el).replace(/<!-- -->/g, '')

describe('Cosmic Horizons 21 (learner 20): Start over on the first screen', () => {
  const page = html(createElement(BlackHoleShadowExperiment))

  it('shows a Start over button from the start, greyed out because there is nothing to clear', () => {
    expect(page).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
  })

  it('has no "Change prediction" button and no lock note before the first Run', () => {
    expect(page).not.toContain('Change prediction')
    expect(page).not.toContain('Your prediction is locked')
  })
})

describe('Cosmic Horizons 21 (learner 20): the re-audit hook, picture, dates, baseline and links', () => {
  const page = html(createElement(BlackHoleShadowExperiment))
  const text = page.replace(/<[^>]+>/g, '')
  const intro = page.slice(0, page.indexOf('Part 1: Predict, then watch'))

  it('opens with the hook, then the M87* picture, before "The question", and gives away neither prediction (§12)', () => {
    const hook = page.indexOf('You cannot photograph a black hole, but in 2019 astronomers photographed what it does to the glow around it.')
    expect(hook).toBeGreaterThan(-1)
    const img = page.indexOf('<img')
    expect(img).toBeGreaterThan(hook)
    const question = page.indexOf('The question.')
    expect(img).toBeLessThan(question)
    const opening = page.slice(hook, img).replace(/<[^>]+>/g, '')
    expect(opening).not.toMatch(/2\.6|times as wide|bigger|smaller|same size|ratio/i)
  })

  it('credits the picture, says what was measured, calculated and imagined, and gives alt text', () => {
    expect(page).toContain('EHT Collaboration')
    expect(page).toContain('Creative Commons Attribution 4.0')
    expect(page).toContain('<em>Calculated here:</em> nothing.')
    expect(page).toMatch(/<img[^>]*alt="[^"]{40,}"/)
    expect(page).toContain('images/cosmic-horizons-21/eso1907a-m87-first-image.jpg')
  })

  it('shows only the M87* picture before the run, not the Sagittarius A* picture or the side-by-side (§12)', () => {
    expect(intro).not.toContain('eso2208')
    expect(intro).not.toContain('side-by-side')
  })

  it('says "December 2026" and no longer "October 2026"', () => {
    expect(page).toContain('Where the question stands (December 2026)')
    expect(page).toContain('as of December 2026')
    expect(page).not.toContain('October 2026')
  })

  it('corrects the baseline: 10,700 km and about 25 microarcseconds, and no longer says the dishes are 12,700 km apart', () => {
    expect(text).toContain('10,700 kilometres')
    expect(text).toContain('0.0013 ÷ 10,700,000')
    expect(text).toContain('about 25 millionths of an arcsecond')
    expect(text).not.toContain('0.0013 ÷ 12,700,000')
    expect(text).not.toContain('about 20 millionths of an arcsecond')
  })

  it('uses ESO\'s own doughnut wording and adds the new-in-the-last-year paragraph without naming a journal for the independent check', () => {
    expect(text).toContain('about the same size as a doughnut would on the Moon')
    expect(text).toContain('New in the last year.')
    expect(text).toContain('it is not an EHT paper')
    expect(text).not.toContain('Nature')
  })

  it('no longer says light must be captured "from some distance out", which hinted at Prediction 2', () => {
    expect(text).not.toContain('some distance out')
    expect(text).toContain('How the two compare in width is one of the questions you will be asked to guess.')
  })

  it('keeps both NASA pages before the run and the papers out of the introduction (§12)', () => {
    expect(intro).toContain('https://www.nasa.gov/universe/black-hole-image-makes-history-nasa-telescopes-coordinated-observations/')
    expect(intro).toContain('https://science.nasa.gov/universe/stories/quick-reads/black-holes-seeing-the-invisible/')
    expect(intro).not.toContain('arxiv.org')
    expect(intro).not.toContain('eso.org/public/news')
  })
})
