import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { BlackHoleRingdownExperiment } from './BlackHoleRingdownExperiment'

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el).replace(/<!-- -->/g, '')

describe('Cosmic Horizons 19 (learner 18): Start over on the first screen', () => {
  const page = html(createElement(BlackHoleRingdownExperiment))

  it('shows a Start over button from the start, greyed out because there is nothing to clear', () => {
    expect(page).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
  })

  it('has no "Change prediction" button and no lock note before the first Run', () => {
    expect(page).not.toContain('Change prediction')
    expect(page).not.toContain('Your prediction is locked')
  })

  it('no longer says that pictures are "not built yet"', () => {
    expect(page).not.toContain('not built yet')
  })
})

describe('Cosmic Horizons 19 (learner 18): the re-audit hook, dates, figures and links', () => {
  const page = html(createElement(BlackHoleRingdownExperiment))
  const intro = page.slice(0, page.indexOf('Part 1: Predict, then watch'))

  it('opens with the hook, before "The question", and gives away neither prediction (§12)', () => {
    const hook = page.indexOf('A black hole has just been born, and it is still shaking.')
    expect(hook).toBeGreaterThan(-1)
    expect(hook).toBeLessThan(page.indexOf('The question.'))
    const text = page.slice(hook, page.indexOf('The question.')).replace(/<[^>]+>/g, '')
    expect(text).toContain('each about 30 times the mass of the Sun')
    expect(text).not.toMatch(/higher|lower|pitch|swing|hertz|spin|fade/i)
  })

  it('says "December 2026" and no longer "October 2026"', () => {
    expect(page).toContain('Where the question stands (December 2026)')
    expect(page).toContain('as of December 2026')
    expect(page).not.toContain('October 2026')
  })

  it('states the fit\'s published errors, 1.85 and 0.88 percent, and no longer says its coefficients were not found', () => {
    expect(page).toContain('1.85 percent for the pitch and 0.88 percent for the fade')
    expect(page).not.toContain('did not find the formula')
  })

  it('keeps both NASA pages before the run and the new LIGO and Caltech pages out of the introduction (§12)', () => {
    expect(intro).toContain('https://science.nasa.gov/universe/black-holes/')
    expect(intro).toContain('https://spaceplace.nasa.gov/gravitational-waves/en/')
    expect(intro).not.toContain('ligo.caltech.edu')
    expect(intro).not.toContain('pma.caltech.edu')
  })

  it('does not show the field guide, or the results, before a run', () => {
    expect(page).not.toContain('The ringing field guide')
    expect(page).not.toContain('86.2')
  })

  it('shows the artist\'s picture under the hook, credited, labelled imagined, and before "The question"', () => {
    const img = page.indexOf('<img')
    expect(img).toBeGreaterThan(page.indexOf('A black hole has just been born'))
    expect(img).toBeLessThan(page.indexOf('The question.'))
    expect(page).toContain('Aurore Simonnet (SSU/EdEon)/LVK/URI')
    expect(page).toContain('<em>Imagined:</em> all of it.')
    expect(page).toMatch(/<img[^>]*alt="[^"]{40,}"/)
  })
})
