import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { ClockHeightExperiment } from './ClockHeightExperiment'
import { ClockHeightFieldGuide, GUIDE_LINKS } from './ClockHeightFieldGuide'
import { JilaStrontiumFigure } from './ClockHeightFigures'

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el).replace(/<!-- -->/g, '')

describe('Cosmic Horizons 9: Start over on the first screen', () => {
  const page = html(createElement(ClockHeightExperiment))

  it('shows a Start over button from the start, greyed out because there is nothing to clear', () => {
    expect(page).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
  })

  it('has no "Change prediction" button and no lock note before the first Run', () => {
    expect(page).not.toContain('Change prediction')
    expect(page).not.toContain('Your predictions are locked')
  })
})

describe('Cosmic Horizons 9: the re-audit hook, picture, dates and links', () => {
  const page = html(createElement(ClockHeightExperiment))
  const intro = page.slice(0, page.indexOf('Part 1: Predict, then watch'))

  it('opens with the hook, before "The question", with the module\'s two numbers, and gives no answer to either prediction (§12)', () => {
    const hook = page.indexOf('A clock that would be right to the second for twenty times the age of the universe.')
    expect(hook).toBeGreaterThan(-1)
    expect(hook).toBeLessThan(page.indexOf('The question.'))
    const text = page.slice(hook, page.indexOf('now notice?') + 'now notice?'.length).replace(/<[^>]+>/g, '')
    expect(text.length).toBeGreaterThan(300)
    expect(text).toContain('about 317 billion years')
    expect(text).toContain('about 23 times the age of the universe')
    expect(text).not.toMatch(/nanosecond|picosecond|microsecond|centimetre|millimetre|7\.6/i)
  })

  it('shows the JILA picture with credit, licence, what is visible and the "Where the real picture comes from" line', () => {
    const fig = html(createElement(JilaStrontiumFigure)).replace(/<[^>]+>/g, '')
    expect(page).toContain('jila-strontium-clock-blatt-2009.jpg')
    expect(fig).toContain('Credit: Sebastian Blatt, JILA, University of Colorado')
    expect(fig).toContain('public domain')
    expect(fig).toContain('Where the real picture comes from.')
    expect(fig).toContain('Look at')
    expect(fig).toContain('Why it matters')
  })

  it('says "as of December 2026" and no longer says "as of October 2026" or "(October 2026)"', () => {
    expect(page).toContain('as of December 2026')
    expect(page).toContain('Where the question stands (December 2026)')
    expect(page).not.toContain('as of October 2026')
    expect(page).not.toContain('(October 2026)')
  })

  it('adds the three plain pages and the NIST caveat before the run', () => {
    expect(intro).toContain('https://www.nist.gov/atomic-clocks/how-atomic-clocks-work/optical-clocks-future-time')
    expect(intro).toContain('https://www.nist.gov/optical-physics-and-communications/optical-lattices')
    expect(intro).toContain('https://www.ptb.de/cms/en/ptb/fachabteilungen/abt4/fb-43/ag-432.html')
    expect(intro).toContain('voted to redefine')
  })

  it('keeps the new papers out of the introduction until after the run (§12)', () => {
    for (const x of ['2611.27588', '2502.06104', '2505.06763']) expect(intro).not.toContain(x)
  })
})

describe('Cosmic Horizons 9: the field guide', () => {
  const guide = html(createElement(ClockHeightFieldGuide))
  const text = guide.replace(/<[^>]+>/g, '')

  it('is not on the first screen (it follows the tutor)', () => {
    expect(html(createElement(ClockHeightExperiment))).not.toContain('The optical-clock field guide')
  })

  it('has six sections and the drift picker with the module\'s numbers (317 billion years, 23.0 times, for 1e-19)', () => {
    for (let n = 1; n <= 6; n++) expect(text).toContain(`${n}. `)
    expect(text).toContain('317 billion years')
    expect(text).toContain('23.0 times the age of the universe')
  })

  it('lists the timeline from the module, with 2030 marked as a plan and the November 2026 result called a preprint', () => {
    expect(text).toContain('28 September 2010')
    expect(text).toContain('2030 (planned)')
    expect(text).toContain('(preprint)')
  })

  it('follows the BIPM over NIST on the 2022 vote, and opens every link in a new tab', () => {
    expect(text).toContain('so we follow the BIPM')
    const links = guide.match(/<a [^>]*>/g) ?? []
    expect(links.length).toBeGreaterThanOrEqual(Object.keys(GUIDE_LINKS).length)
    for (const a of links) expect(a).toContain('target="_blank"')
  })

  it('does not claim the second has been redefined', () => {
    expect(text).toContain('does not adopt a new definition')
    expect(text).not.toMatch(/has been redefined|was redefined/i)
  })
})
