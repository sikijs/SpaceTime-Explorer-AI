import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { EarliestGalaxiesExperiment } from './EarliestGalaxiesExperiment'

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el).replace(/<!-- -->/g, '')

describe('Cosmic Horizons 5: Start over on the first screen', () => {
  const page = html(createElement(EarliestGalaxiesExperiment))

  it('shows a Start over button from the start, greyed out because there is nothing to clear', () => {
    expect(page).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
  })

  it('has no "Change prediction" button and no lock note before the first Run', () => {
    expect(page).not.toContain('Change prediction')
    expect(page).not.toContain('Your predictions are locked')
  })
})

describe('Cosmic Horizons 5: the re-audit hook, dates and link', () => {
  const page = html(createElement(EarliestGalaxiesExperiment))
  const intro = page.slice(0, page.indexOf('Part 1: Predict, then watch'))

  it('opens with the hook, before "The question", and gives no age, share or count (§12)', () => {
    const hook = page.indexOf('A telescope that looks back in time.')
    expect(hook).toBeGreaterThan(-1)
    expect(hook).toBeLessThan(page.indexOf('The question.'))
    const text = page.slice(hook, page.indexOf('The question.')).replace(/<[^>]+>/g, '')
    expect(text).toContain('MoM-z14')
    expect(text).not.toMatch(/280|284|182|hundred times|percent|\b2\.06\b/i)
  })

  it('is dated December 2026 everywhere in the introduction', () => {
    expect(intro).not.toContain('as of October 2026')
    expect(intro).not.toContain('As of October 2026')
    // 4 in the introduction's own text plus 1 in the opening hook's source line (added 2026-12-20)
    expect(intro.match(/as of December 2026|As of December 2026/gi)?.length).toBe(5)
  })

  it('links NASA\'s Lyman-break page before the run', () => {
    expect(intro).toContain('https://science.nasa.gov/asset/webb/webb-spectra-reach-new-milestone-in-redshift-frontier/')
  })
})

describe('Cosmic Horizons 5: the MoM-z14 picture in the introduction', () => {
  const page = html(createElement(EarliestGalaxiesExperiment))
  const intro = page.slice(0, page.indexOf('Part 1: Predict, then watch'))

  it('shows the credited picture above Part 1 with its licence and its "Where the real picture comes from"', () => {
    expect(intro).toContain('cosmic-horizons-5/mom-z14-esa-webb-weic2603a.jpg')
    expect(intro).toContain('Credit: NASA, ESA, CSA, STScI, R. Naidu (MIT), Image Processing: J. DePasquale (STScI)')
    expect(intro).toContain('Creative Commons Attribution 4.0 International licence')
    expect(intro).toContain('https://esawebb.org/images/weic2603a/')
    expect(intro.match(/Where the real picture comes from/g)?.length).toBe(1)
  })

  it('gives no age, share or count in the caption (§12)', () => {
    const start = intro.indexOf('The galaxy MoM-z14 in a Webb picture')
    const cap = intro.slice(start, intro.indexOf('Some new words', start)).replace(/<[^>]+>/g, '')
    expect(cap).not.toMatch(/\b280\b|\b284\b|\b182\b|hundred times|percent|million years/i)
  })
})
