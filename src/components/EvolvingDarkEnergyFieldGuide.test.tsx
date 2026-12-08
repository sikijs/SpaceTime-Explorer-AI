import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { EvolvingDarkEnergyFieldGuide, GUIDE_LINKS } from './EvolvingDarkEnergyFieldGuide'
import { EvolvingDarkEnergyExperiment } from './EvolvingDarkEnergyExperiment'
import { DARK_ENERGY_TIMELINE, PUBLISHED_SIGMAS } from '../physics/evolvingDarkEnergy'

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el).replace(/<!-- -->/g, '')

describe('Cosmic Horizons 2: the field guide (re-audit step 3)', () => {
  const guide = html(createElement(EvolvingDarkEnergyFieldGuide))

  it('has six numbered sections and an opening that dates the guide', () => {
    for (let n = 1; n <= 6; n++) expect(guide).toContain(`<h4 style="margin:0 0 0.75rem;color:#7c3aed;font-size:1.125rem">${n}. `)
    expect(guide).toContain('Everything here is as of December 2026')
    expect(guide).toContain('What this guide does not tell you')
  })

  it('hides the quiz answers until the button is pressed', () => {
    expect(guide.match(/Show the answer/g)?.length).toBe(3)
    const quiz = guide.slice(guide.indexOf('1. Myth, fact or still a mystery?'), guide.indexOf('2. The map and the ruler'))
    expect(quiz).not.toContain('Not so.')
    expect(quiz).not.toContain('only a weak preference')
    expect(quiz).not.toContain('may fade away')
  })

  it('credits the BAO picture, marks "our reading", and says where each part comes from', () => {
    expect(guide).toContain('images/cosmic-horizons-2/bao-bubbles-noirlab2408e.jpg')
    expect(guide).toContain('Credit: DESI collaboration/A. de Mattia')
    expect(guide).toContain('Creative Commons Attribution 4.0 (CC BY 4.0)')
    expect(guide).toContain('Our reading.')
    expect(guide).toContain('Where the real picture comes from')
    expect(guide).toContain('Look at</strong> how far the dashed line is from the solid line at 1.0')
  })

  it('puts every link in a new tab, with no duplicates and none of the pages that could not be read', () => {
    const hrefs = Object.values(GUIDE_LINKS).map((l) => l.href)
    expect(hrefs).toHaveLength(10)
    expect(new Set(hrefs).size).toBe(hrefs.length)
    expect(guide).toMatch(/href="https:\/\/www\.desi\.lbl\.gov\/2026\/07\/30\/[^"]*"[^>]*target="_blank"/)
    for (const bad of ['newscenter', 'noirlab2610', 'hubblesite', 'arxiv.org/abs/2508.10514']) expect(hrefs.join(' ')).not.toContain(bad)
  })

  it('takes the slider\'s start, labels and chances from the module: 3 sigma is evidence, about 1 in 740, and every published result has a button', () => {
    expect(guide).toContain('3.0 sigma')
    expect(guide).toContain('1 in 740')
    expect(guide).toContain('what is often called evidence')
    for (const p of PUBLISHED_SIGMAS) expect(guide).toContain(`${p.name}, ${p.sigma}`)
  })

  it('lists the seven timeline events with sigma only where the module has one, and quotes no Year-6 number', () => {
    expect(guide.match(/<li style="margin:0 0 0\.6rem/g)?.length).toBe(DARK_ENERGY_TIMELINE.length)
    expect(guide.match(/Preference over a constant dark energy:/g)?.length).toBe(3)
    const y6 = guide.slice(guide.indexOf('January 2026.'), guide.indexOf('July 2026.'))
    expect(y6).not.toMatch(/\d\.\d sigma/)
    expect(y6).toContain('gives no sigma, so none is quoted')
  })
})

describe('Cosmic Horizons 2: the field guide appears only after the tutor', () => {
  it('is not on the page before the run, and Lookback time and Tracer are not in the words box before the tutor', () => {
    const page = html(createElement(EvolvingDarkEnergyExperiment))
    expect(page).not.toContain('The dark energy field guide')
    expect(page).not.toContain('Lookback time')
    expect(page).not.toContain('Tracer')
  })
})
