import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { BlackHoleGrowthExperiment } from './BlackHoleGrowthExperiment'

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el).replace(/<!-- -->/g, '')

describe('Cosmic Horizons 23 (learner 22): Start over on the first screen', () => {
  const page = html(createElement(BlackHoleGrowthExperiment))

  it('shows a Start over button from the start, greyed out because there is nothing to clear', () => {
    expect(page).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
  })

  it('has no "Change prediction" button and no lock note before the first Run', () => {
    expect(page).not.toContain('Change prediction')
    expect(page).not.toContain('Your prediction is locked')
  })
})

describe('Cosmic Horizons 23 (learner 22): the re-audited introduction', () => {
  const page = html(createElement(BlackHoleGrowthExperiment))

  it('opens with the hook and the credited picture of six little red dots', () => {
    expect(page).toContain('A tiny red dot in a telescope image may be a black hole')
    expect(page).toContain('webb-little-red-dots.jpg')
    expect(page).toContain('NASA, ESA, CSA, STScI, D. Kocevski (Colby College)')
    expect(page).toContain('Where the picture comes from')
    expect(page).toMatch(/<strong>not<\/strong> one of these six/)
  })

  it('says the page is as of December 2026, and no longer as of October', () => {
    expect(page).toContain('as of December 2026')
    expect(page).not.toContain('as of October 2026')
  })

  it('states the discovery paper’s range and its uncertainty', () => {
    expect(page).toContain('factor of 3 to 5')
    expect(page).toContain('4.5 million to 316 million Suns')
  })

  it('lists NASA’s Chandra little-red-dots page before the run and keeps the Euclid release out of the first screen', () => {
    expect(page).toContain('nasa-connects-little-red-dots-with-chandra-webb')
    expect(page).not.toContain('euclid-breaks-own-quasar-record')
  })

  it('shows no field guide, no results and no tutor before the first Run', () => {
    expect(page).not.toContain('Field guide:')
    expect(page).not.toContain('Part 3: The results')
    expect(page).not.toContain('Part 4: The tutor')
  })
})
