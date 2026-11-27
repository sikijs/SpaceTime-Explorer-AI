import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import type { BendChoice, MoreLessSameChoice } from '../physics/lightBendingExperiment'
import { LightBendingExperiment } from './LightBendingExperiment'
import { LightBendingExplanation, LightBendingTutor } from './LightBendingTutor'
import { Cluster0024Figure, CosmicHorseshoeFigure, LensingDiagramFigure } from './LightBendingLensingPictures'

// Render checks only (no browser): the tutor's first question gives no answer, and the explanation marks each guess with the real numbers.
const explanation = (b: BendChoice, c: MoreLessSameChoice, r: MoreLessSameChoice) =>
  renderToStaticMarkup(createElement(LightBendingExplanation, { bentGuess: b, closerGuess: c, realGuess: r })).replace(/<!-- -->/g, '')

describe('Gravity 8 tutor (Part 4)', () => {
  it('Part 4 is not on the page before the first pass has finished', () => {
    const page = renderToStaticMarkup(createElement(LightBendingExperiment, {}))
    expect(page).not.toContain('Part 4: The tutor')
  })

  it('the first question points to the pictures and gives no outcome, no marking and no number', () => {
    const html = renderToStaticMarkup(createElement(LightBendingTutor, { bentGuess: 'yes', closerGuess: 'more', realGuess: 'more' }))
    expect(html).toContain('What happened to the light')
    expect(html).not.toContain('Your guesses, marked')
    expect(html).not.toContain('twice')
    expect(html).not.toContain('1919')
    expect(html).not.toContain('That was right')
    expect(html).not.toContain('bent, but kept going')
  })

  it('three right guesses are marked right, with the real numbers', () => {
    const h = explanation('yes', 'more', 'more')
    expect((h.match(/That was right\./g) ?? []).length).toBe(3)
    expect(h).not.toContain('That was not right')
    expect(h).toContain('9.5°')
    expect(h).toContain('7.0°')
    expect(h).toContain('35.2°')
    expect(h).toContain('28.6°')
    expect(h).toContain('14.3°')
    expect(h).not.toContain('NaN')
  })

  it('three wrong guesses are marked not right, and the numbers do not change', () => {
    const h = explanation('no', 'less', 'same')
    expect((h.match(/That was not right\./g) ?? []).length).toBe(3)
    expect(h).toContain('28.6°')
    expect(h).toContain('no, it stays straight')
  })

  it('the explanation gives the real Sun numbers, the 1919 eclipse and lensing, with their sources named', () => {
    const h = explanation('yes', 'more', 'more')
    expect(h).toContain('0.87 arcseconds')
    expect(h).toContain('1.75 arcseconds')
    expect(h).toContain('Physics Today')
    expect(h).toContain('a little under 2 arcseconds')
    expect(h).toContain('Sobral')
    expect(h).toContain('ESA/Hubble')
    expect(h).toContain('exactly twice')
    expect(h).toContain('space itself is curved')
    // point 3: two effects, a daily-life picture, and the sum with the module's numbers
    expect(h).toContain('Effect 1: the pull')
    expect(h).toContain('Effect 2: the curving of space')
    expect(h).toContain('London to New York')
    expect(h).toContain('14.3° + 14.3° = 28.6°')
    expect(h).toContain('about 2.0')
    // point 6: what lensing is, how it works with this page's numbers, and three uses
    expect(h).toContain('wine glass')
    expect(h).toContain('two different routes')
    expect(h).toContain('turns by 9.5°')
    expect(h).toContain('Einstein ring')
    expect(h).toContain('Mapping hidden matter.')
    expect(h).toContain('Why the images are stretched into arcs')
    expect(h).toContain('Why lensed galaxies look brighter')
    expect(h).toContain('Weighing a cluster, step by step')
    expect(h).toContain('Double the mass to 2 and the bend doubles to 28.6°')
    expect(h).toContain('0.5 × 4 × 2 ÷ 4 = 1.0')
    expect(h).toContain('mass twice as big')
    expect(h).toContain('Gravitational Lensing')
    expect(h).toContain('9.5° at aim 3.0')
    expect(h).not.toContain('NaN')
  })

  it('point 3 says how well the factor of two has been tested, with the module\'s numbers and the two limits', () => {
    const h = explanation('yes', 'more', 'more')
    expect(h).toContain('How well has the factor of two been tested?')
    expect(h).toContain('1 means exactly twice the ordinary-gravity bend')
    expect(h).toContain('0.5 would mean only the ordinary bend')
    expect(h).toContain('541 faraway radio sources')
    expect(h).toContain('0.99992, give or take 0.00023')
    expect(h).toContain('≈ 0.023 percent')
    expect(h).toContain('about 0.02 percent')
    expect(h).toContain('within <strong>0.0012 percent</strong>')
    expect(h).toContain('Einstein did it in 1911, before general relativity was finished')
    expect(h).toContain('Two limits.')
    expect(h).toContain('not for visible light')
    expect(h).not.toContain('VLBI')
    expect(h).not.toContain('NaN')
  })

  it('point 4 gives the second source for the Sun\'s numbers', () => {
    const h = explanation('yes', 'more', 'more')
    expect(h).toContain('A second source gives the same numbers.')
    expect(h).toContain('1.7505 arcseconds')
    expect(h).toContain('0.875')
    expect(h).toContain('Physics Today gives as 0.87')
  })

  it('point 6 has the three lensing pictures with their credits, and each caption has look-at items in three parts and no guess mark', () => {
    const h = explanation('yes', 'more', 'more')
    for (const file of ['lensing-diagram-nasa-stsci.png', 'cosmic-horseshoe-esa-hubble-potw1151a-crop.jpg', 'cluster-0024-1654-esa-hubble-opo9610a.jpg']) {
      expect(h).toContain(`images/lensing/${file}`)
    }
    expect(h).toContain('Credit: NASA, ESA, Ann Feild (STScI), Frank Summers (STScI).')
    expect(h).toContain('Credit: ESA/Hubble &amp; NASA.')
    expect(h).toContain('Credit: W.N. Colley and E. Turner')
    expect((h.match(/CC BY 4\.0/g) ?? []).length).toBe(2)
    const figs = [LensingDiagramFigure, CosmicHorseshoeFigure, Cluster0024Figure].map((F) => renderToStaticMarkup(createElement(F, {})).replace(/<!-- -->/g, ''))
    for (const f of figs) {
      expect(f).toContain('Where the real picture comes from.')
      expect(f).toContain('carries no guess mark')
      expect(f).toMatch(/Look at:/)
      expect(f.match(/Look at:/g)?.length).toBe(f.match(/What it means:/g)?.length)
      expect(f.match(/Look at:/g)?.length).toBe(f.match(/Why it matters:/g)?.length)
      expect(f).not.toContain('YOUR GUESS')
    }
    expect(figs[0]).toContain('single sharp turn')
    expect(figs[1]).toContain('faint stretch of the ring across the top')
    expect(figs[1]).not.toContain('horseshoe shape')
  })

  it('the new link to Will\'s review is not shown before the tutor', () => {
    const page = renderToStaticMarkup(createElement(LightBendingExperiment, {}))
    expect(page).not.toContain('arxiv.org/abs/1403.7377')
    expect(page).not.toContain('lensing-diagram-nasa-stsci')
  })
})
