import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { AntimatterGravityExperiment } from './AntimatterGravityExperiment'
import { AntimatterGravityFieldGuide, GUIDE_LINKS } from './AntimatterGravityFieldGuide'

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el).replace(/<!-- -->/g, '')

describe('Cosmic Horizons 8: Start over on the first screen', () => {
  const page = html(createElement(AntimatterGravityExperiment))

  it('shows a Start over button from the start, greyed out because there is nothing to clear', () => {
    expect(page).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
  })

  it('has no "Change prediction" button and no lock note before the first Run', () => {
    expect(page).not.toContain('Change prediction')
    expect(page).not.toContain('Your predictions are locked')
  })
})

describe('Cosmic Horizons 8: the re-audit hook, dates and links', () => {
  const page = html(createElement(AntimatterGravityExperiment))
  const intro = page.slice(0, page.indexOf('Part 1: Predict, then watch'))

  it('opens with the hook, before "The question", and gives no ratio, precision or result (§12)', () => {
    const hook = page.indexOf('An atom that must never touch anything.')
    expect(hook).toBeGreaterThan(-1)
    expect(hook).toBeLessThan(page.indexOf('The question.'))
    const text = page.slice(hook, page.indexOf('The question.')).replace(/<[^>]+>/g, '')
    expect(text).toContain('about 100 atoms')
    expect(text).toContain('about 26 centimetres')
    expect(text).not.toMatch(/0\.75|percent|sigma|more slowly|falls up/i)
  })

  it('says "as of December 2026" and no longer "October 2026"', () => {
    expect(page).toContain('as of December 2026')
    expect(page).toContain('Where the question stands (December 2026)')
    expect(page).not.toContain('October 2026')
  })

  it('says where the 2024 repeat comes from and that no newer free-fall result was found', () => {
    expect(page).toContain('we found no separate paper or news item on that repeat')
    expect(page).toContain('no newer free-fall result has come from ALPHA-g, AEgIS or GBAR')
    expect(page).toContain('31 August 2026')
  })

  it('replaces the outdated schedule link with CERN\'s 31 August 2026 report and adds the ALPHA and Antiproton Decelerator pages before the run', () => {
    expect(intro).not.toContain('updated-schedule-cerns-accelerators')
    expect(intro).toContain('https://home.cern/all-cern-accelerators-now-on-the-road-to-hilumi/')
    expect(intro).toContain('https://home.cern/science/experiments/alpha')
    expect(intro).toContain('https://home.cern/science/accelerators/antiproton-decelerator')
  })

  it('keeps every paper, news item and press page out of the introduction until after the run (§12)', () => {
    for (const x of ['arxiv.org', 'pmc.ncbi', 'cerncourier', 'ubc.ca', 'alpha-experiment-at-cern-observes']) expect(intro).not.toContain(x)
  })
})

describe('Cosmic Horizons 8: the field guide', () => {
  const guide = html(createElement(AntimatterGravityFieldGuide))
  const text = guide.replace(/<[^>]+>/g, '')

  it('is not on the first screen (it follows the tutor)', () => {
    expect(html(createElement(AntimatterGravityExperiment))).not.toContain('The antimatter field guide')
  })

  it('has six sections and the precision picker with the module\'s numbers (1.21 sigma from 1 at the page\'s own give or take)', () => {
    for (let n = 1; n <= 6; n++) expect(text).toContain(`${n}. `)
    expect(text).toContain('1.21 sigma away')
    expect(text).toContain('3.64 sigma away')
    expect(text).toContain('This measurement’s own give or take')
    expect(text).toContain('±1 × 10⁻⁵'.replace('±', '±'))
  })

  it('lists the timeline from the module, with the restart from 2028 marked as a plan', () => {
    expect(text).toContain('June 2011')
    expect(text).toContain('From 2028 (planned)')
    expect(text).toContain('We found no separate paper or 2024 number')
  })

  it('says it left out the December 2025 preprint and found no plain page on the principle for antimatter, and opens every link in a new tab', () => {
    expect(text).toContain('We left out a December 2025 preprint')
    expect(text).toContain('weak equivalence principle for antimatter')
    const links = guide.match(/<a [^>]*>/g) ?? []
    expect(links.length).toBeGreaterThanOrEqual(Object.keys(GUIDE_LINKS).length)
    for (const a of links) expect(a).toContain('target="_blank"')
  })

  it('does not claim a verdict beyond the sources', () => {
    expect(text).not.toMatch(/\bproves?\b|\bproved\b/i)
  })
})
