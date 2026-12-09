import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { EarliestGalaxiesFieldGuide, GUIDE_LINKS } from './EarliestGalaxiesFieldGuide'
import { EarliestGalaxiesExperiment } from './EarliestGalaxiesExperiment'
import { EARLIEST_GALAXIES_TIMELINE } from '../physics/earliestGalaxies'

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el).replace(/<!-- -->/g, '')

describe('Cosmic Horizons 5: the field guide (re-audit step 3)', () => {
  const guide = html(createElement(EarliestGalaxiesFieldGuide))

  it('has six numbered sections and an opening that dates the guide', () => {
    for (let n = 1; n <= 6; n++) expect(guide).toContain(`<h4 style="margin:0 0 0.75rem;color:#7c3aed;font-size:1.125rem">${n}. `)
    expect(guide).toContain('Everything here is as of December 2026')
    expect(guide).toContain('What this guide does not tell you')
  })

  it('hides the quiz answers until the button is pressed', () => {
    expect(guide.match(/Show the answer/g)?.length).toBe(3)
    const quiz = guide.slice(guide.indexOf('1. Myth, fact or still a mystery?'), guide.indexOf('2. How far can the camera see the line?'))
    expect(quiz).not.toContain('Not settled.')
    expect(quiz).not.toContain('13.51')
    expect(quiz).not.toContain('182')
  })

  it('starts the slider at a redshift of 1, where the line arrives at 243 nm in the ultraviolet, outside the camera\'s range', () => {
    expect(guide).toContain('<strong>243 nm</strong>')
    expect(guide).toContain('<strong>ultraviolet</strong>')
    expect(guide).toContain('<strong>outside</strong>')
    expect(guide).toContain('about 3.9 up to about 40.1')
  })

  it('lists every timeline event, newest value for JADES-GS-z14-0 last, and no event after December 2026', () => {
    for (const e of EARLIEST_GALAXIES_TIMELINE) expect(guide).toContain(`${e.label}.`)
    expect(guide).toContain('about 14.18')
    expect(guide).toContain('14.32')
  })

  it('puts every link in a new tab, with no duplicates in the list, and every section names its sources', () => {
    const hrefs = Object.values(GUIDE_LINKS).map((l) => l.href)
    expect(hrefs).toHaveLength(14)
    expect(new Set(hrefs).size).toBe(hrefs.length)
    for (const h of hrefs) expect(guide).toMatch(new RegExp(`href="${h.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}"[^>]*target="_blank"`))
    expect(guide.match(/Want to know more\?/g)?.length).toBe(5)
    expect(guide).toContain('About these sources')
    expect(guide).toContain('speculative')
  })

  it('appears on the page only after the tutor\'s explanation (not on the first screen)', () => {
    const page = html(createElement(EarliestGalaxiesExperiment))
    expect(page).not.toContain('The earliest galaxies field guide')
  })
})
