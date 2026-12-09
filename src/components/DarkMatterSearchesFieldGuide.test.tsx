import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { DarkMatterSearchesFieldGuide, GUIDE_LINKS } from './DarkMatterSearchesFieldGuide'
import { DarkMatterSearchesExperiment } from './DarkMatterSearchesExperiment'
import { DARK_MATTER_TIMELINE } from '../physics/darkMatterSearches'

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el).replace(/<!-- -->/g, '')

describe('Cosmic Horizons 6: the field guide (re-audit step 3)', () => {
  const guide = html(createElement(DarkMatterSearchesFieldGuide))

  it('has six numbered sections and an opening that dates the guide', () => {
    for (let n = 1; n <= 6; n++) expect(guide).toContain(`<h4 style="margin:0 0 0.75rem;color:#7c3aed;font-size:1.125rem">${n}. `)
    expect(guide).toContain('Everything here is as of December 2026')
    expect(guide).toContain('What this guide does not tell you')
  })

  it('hides the quiz answers until the button is pressed', () => {
    expect(guide.match(/Show the answer/g)?.length).toBe(3)
    const quiz = guide.slice(guide.indexOf('1. Myth, fact or still a mystery?'), guide.indexOf('2. Which'))
    expect(quiz).not.toContain('Not settled.')
    expect(quiz).not.toContain('2.6 sigma')
    expect(quiz).not.toContain('ceiling')
  })

  it('shows the three live-days figures side by side, with the page\'s own 280 first', () => {
    expect(guide).toContain('<td style="padding:0.35rem 0.6rem;border-bottom:1px solid var(--border-color, #ddd);text-align:left;vertical-align:top">280</td>')
    for (const n of ['417', '220', '5.7', '2.84']) expect(guide).toContain(`>${n}</td>`)
  })

  it('lists every timeline event and marks the 2028 line as a plan', () => {
    for (const e of DARK_MATTER_TIMELINE) expect(guide).toContain(`${e.label}.`)
    expect(guide).toContain('The 2028 line is a plan, not a result.')
  })

  it('gives the page\'s own local and global numbers and the discovery bar in section 4', () => {
    expect(guide).toContain('3.4 sigma')
    expect(guide).toContain('2.6 sigma')
    expect(guide).toContain('5 sigma')
    expect(guide).toContain('about 14 independent tries')
  })

  it('puts every link in a new tab, with no duplicates and none to the page that could not be read', () => {
    const hrefs = Object.values(GUIDE_LINKS).map((l) => l.href)
    expect(hrefs).toHaveLength(10)
    expect(new Set(hrefs).size).toBe(hrefs.length)
    expect(hrefs.join(' ')).not.toContain('imperial.ac.uk')
    for (const h of hrefs) expect(guide).toMatch(new RegExp(`href="${h.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}"[^>]*target="_blank"`))
    expect(guide).toContain('About these sources')
  })

  it('appears on the page only after the tutor\'s explanation', () => {
    expect(html(createElement(DarkMatterSearchesExperiment))).not.toContain('The dark-matter search field guide')
  })
})
