import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { GUIDE_LINKS, LumpinessFieldGuide } from './LumpinessFieldGuide'
import { LumpinessExperiment } from './LumpinessExperiment'
import { LUMPINESS_TIMELINE, OTHER_SURVEYS } from '../physics/lumpiness'

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el).replace(/<!-- -->/g, '')

describe('Cosmic Horizons 3: the field guide (re-audit step 3)', () => {
  const guide = html(createElement(LumpinessFieldGuide))

  it('has six numbered sections and an opening that dates the guide', () => {
    for (let n = 1; n <= 6; n++) expect(guide).toContain(`<h4 style="margin:0 0 0.75rem;color:#7c3aed;font-size:1.125rem">${n}. `)
    expect(guide).toContain('Everything here is as of December 2026')
    expect(guide).toContain('What this guide does not tell you')
  })

  it('hides the quiz answers until the button is pressed', () => {
    expect(guide.match(/Show the answer/g)?.length).toBe(3)
    const quiz = guide.slice(guide.indexOf('1. Myth, fact or still a mystery?'), guide.indexOf('2. How DES maps matter'))
    expect(quiz).not.toContain('Not so.')
    expect(quiz).not.toContain('not definitively enough')
    expect(quiz).not.toContain('2.4 to 2.7')
  })

  it('credits the DES picture, says where each part comes from, and does not claim a figure for it', () => {
    expect(guide).toContain('images/cosmic-horizons-3/des-mapping-matter-noirlab2603c.jpg')
    expect(guide).toContain('Credit: Jessie Muir, DES Collaboration.')
    expect(guide).toContain('Creative Commons Attribution 4.0 (CC BY 4.0)')
    expect(guide).toContain('Where the real picture comes from')
  })

  it('puts every link in a new tab, with no duplicates and none of the pages that could not be read or were held back', () => {
    const hrefs = Object.values(GUIDE_LINKS).map((l) => l.href)
    expect(hrefs).toHaveLength(9)
    expect(new Set(hrefs).size).toBe(hrefs.length)
    expect(guide).toMatch(/href="https:\/\/arxiv\.org\/abs\/2511\.18134"[^>]*target="_blank"/)
    for (const bad of ['astro.fnal.gov', 'noirlab2603', 'newcastle', 'bochum', 'ncl.ac.uk', 'arxiv.org/abs/2606.12389', 'arxiv.org/abs/2601.14559']) expect(hrefs.join(' ')).not.toContain(bad)
  })

  it('starts the sliders at S₈ = 0.8 × √(0.3 ÷ 0.3) = 0.800 and names the bars that cover it, from the module', () => {
    expect(guide).toContain('= <strong>0.800</strong>')
    expect(guide).toContain('KiDS-Legacy, DES Y6 (NLA), DES Y6 (TATT)')
    expect(guide).toContain('Set to Planck’s own σ₈ (0.811) and Ωm (0.315)')
  })

  it('lists the seven timeline events with the values from the module, and no figure for the Year-6 press release', () => {
    expect(guide.match(/<li style="margin:0 0 0\.6rem/g)?.length).toBe(LUMPINESS_TIMELINE.length)
    expect(guide).toContain('Planck Legacy 0.834')
    expect(guide).toContain('KiDS-1000 0.759')
    expect(guide).toContain('KiDS-Legacy 0.815')
    expect(guide).toContain('DES Y6 (NLA) 0.798, DES Y6 (TATT) 0.783')
    const jan = guide.slice(guide.indexOf('January 2026.'), guide.indexOf('February 2026.'))
    expect(jan).not.toContain('S₈ used on this page')
    expect(jan).toContain('the release gives no S₈, so none is quoted')
  })

  it('shows the two extra surveys with their sigma from Planck by the page rule, and says the abstracts went through a summarising tool', () => {
    for (const m of OTHER_SURVEYS) expect(guide).toContain(m.name)
    expect(guide).toContain('0.804 +0.019 −0.018')
    expect(guide).toContain('0.831 +0.067 −0.078')
    expect(guide).toContain('>1.21<')
    expect(guide).toContain('through a summarising tool')
  })
})

describe('Cosmic Horizons 3: the field guide appears only after the tutor', () => {
  it('is not on the page before the run, and the words entry is not in the words box before the tutor', () => {
    const page = html(createElement(LumpinessExperiment))
    expect(page).not.toContain('The lumpiness field guide')
    expect(page).not.toContain('Source galaxies and lens galaxies')
  })
})
