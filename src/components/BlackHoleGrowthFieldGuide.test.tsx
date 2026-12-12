import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { BlackHoleGrowthFieldGuide } from './BlackHoleGrowthFieldGuide'

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el).replace(/<!-- -->/g, '')

describe('Cosmic Horizons 23 (learner 22): the field guide', () => {
  const page = html(createElement(BlackHoleGrowthFieldGuide))

  it('has seven sections', () => {
    for (let n = 1; n <= 7; n++) expect(page).toContain(`${n}. `)
  })

  it('credits the Euclid picture, says it is a different object, and describes the dot', () => {
    expect(page).toContain('ESA/Euclid/Euclid Consortium/NASA, Wolf et al. 2026')
    expect(page).toContain('euclid-quasar-j1504.jpg')
    expect(page).toMatch(/not.*CAPERS-LRD-z9|different object from CAPERS-LRD-z9/)
    expect(page).toContain('Where the picture comes from')
  })

  it('gives each “what to look for” item in three parts', () => {
    expect((page.match(/Look at<\/strong>/g) ?? []).length).toBeGreaterThanOrEqual(2)
    expect((page.match(/What it means:<\/strong>/g) ?? []).length).toBeGreaterThanOrEqual(2)
    expect((page.match(/Why it matters:<\/strong>/g) ?? []).length).toBeGreaterThanOrEqual(2)
  })

  it('works the sum with the module’s numbers: 50 million years at 10 percent, 758 million years needed', () => {
    expect(page).toContain('50 million years')
    expect(page).toContain('758 million years')
  })

  it('says how the sources were read, and never says no paper was read in full', () => {
    expect(page).toContain('abstract only')
    expect(page).not.toContain('No paper was read')
    expect(page).not.toContain('no paper read in full')
  })
})
