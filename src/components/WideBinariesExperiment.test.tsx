import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { WideBinariesExperiment } from './WideBinariesExperiment'
import { WideBinariesFieldGuide, GUIDE_LINKS } from './WideBinariesFieldGuide'
import { GaiaSkyFigure } from './WideBinariesFigures'

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el).replace(/<!-- -->/g, '')

describe('Cosmic Horizons 7: Start over on the first screen', () => {
  const page = html(createElement(WideBinariesExperiment))

  it('shows a Start over button from the start, greyed out because there is nothing to clear', () => {
    expect(page).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
  })

  it('has no "Change prediction" button and no lock note before the first Run', () => {
    expect(page).not.toContain('Change prediction')
    expect(page).not.toContain('Your predictions are locked')
  })
})

describe('Cosmic Horizons 7: the re-audit hook, picture, dates and links', () => {
  const page = html(createElement(WideBinariesExperiment))
  const intro = page.slice(0, page.indexOf('Part 1: Predict, then watch'))

  it('opens with the hook, before "The question", with the two numbers from the module, and gives no answer to either prediction (§12)', () => {
    const hook = page.indexOf('Two suns, two months of light apart.')
    expect(hook).toBeGreaterThan(-1)
    expect(hook).toBeLessThan(page.indexOf('The question.'))
    const text = page.slice(hook, page.indexOf('The question.')).replace(/<[^>]+>/g, '')
    expect(text).toContain('about 2 months')
    expect(text).toContain('roughly 800,000 years')
    expect(text).not.toMatch(/1\.4|1\.18|20 percent|square root|hidden companion/i)
  })

  it('shows the Gaia picture with its credit, licence and the "Where the real picture comes from" line', () => {
    const fig = html(createElement(GaiaSkyFigure)).replace(/<[^>]+>/g, '')
    expect(page).toContain('gaia-dr4-milky-way-hammer.png')
    expect(fig).toContain('Credit: ESA/Gaia/DPAC')
    expect(fig).toContain('CC BY-SA 3.0 IGO')
    expect(fig).toContain('Where the real picture comes from.')
    expect(fig).toContain('Look at')
    expect(fig).toContain('Why it matters')
  })

  it('says "as of December 2026" and no longer "October 2026"', () => {
    expect(page).toContain('as of December 2026')
    expect(page).toContain('Where the question stands (December 2026)')
    expect(page).not.toContain('October 2026')
  })

  it('drops the dead ESA Gaia link and links ESA Gaia DR4 and the DR3 non-single-stars page before the run', () => {
    expect(intro).not.toContain('esa.int/Science_Exploration/Space_Science/Gaia')
    expect(intro).toContain('https://www.cosmos.esa.int/web/gaia/dr4')
    expect(intro).toContain('https://www.cosmos.esa.int/web/gaia/dr3-non-single-stars')
  })

  it('keeps every paper and both university pages out of the introduction until after the run (§12)', () => {
    expect(intro).not.toContain('arxiv.org')
    expect(intro).not.toContain('eurekalert')
    expect(intro).not.toContain('st-andrews')
  })
})

describe('Cosmic Horizons 7: the field guide', () => {
  const guide = html(createElement(WideBinariesFieldGuide))
  const text = guide.replace(/<[^>]+>/g, '')

  it('is not on the first screen (it follows the tutor)', () => {
    expect(html(createElement(WideBinariesExperiment))).not.toContain('The wide-binary field guide')
  })

  it('has six sections and the calculator with the page\'s own numbers', () => {
    for (let n = 1; n <= 6; n++) expect(text).toContain(`${n}. `)
    expect(text).toContain('58 days'.replace('58', '57.8'))
    expect(text).toContain('816,')
  })

  it('lists the timeline from the module, ending with Gaia DR4', () => {
    expect(text).toContain('6 November 2023')
    expect(text).toContain('2 December 2026')
  })

  it('names which side each university page gives, says no NASA or ESA MOND page was found, and opens every link in a new tab', () => {
    expect(text).toContain('It gives that side’s view')
    expect(text).toContain('We found no plain-language page from NASA, ESA or an observatory on MOND')
    const links = guide.match(/<a [^>]*>/g) ?? []
    expect(links.length).toBeGreaterThanOrEqual(Object.keys(GUIDE_LINKS).length)
    for (const a of links) expect(a).toContain('target="_blank"')
  })

  it('does not claim a verdict between the teams', () => {
    expect(text).toContain('Who is right')
    expect(text).not.toMatch(/\bproves?\b|\bsettled\b/i)
  })
})
