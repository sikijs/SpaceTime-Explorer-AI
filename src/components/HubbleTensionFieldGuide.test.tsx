import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { HubbleTensionFieldGuide, GUIDE_LINKS } from './HubbleTensionFieldGuide'
import { HubbleTensionExperiment } from './HubbleTensionExperiment'
import { LATE_MEASUREMENTS } from '../physics/hubbleTension'

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el).replace(/<!-- -->/g, '')

describe('Cosmic Horizons 1: the field guide (re-audit step 3)', () => {
  const guide = html(createElement(HubbleTensionFieldGuide))

  it('has six numbered sections and an opening that dates the guide', () => {
    for (let n = 1; n <= 6; n++) expect(guide).toContain(`<h4 style="margin:0 0 0.75rem;color:#7c3aed;font-size:1.125rem">${n}. `)
    expect(guide).toContain('Everything here is as of December 2026')
    expect(guide).toContain('What this guide does not tell you')
  })

  it('hides the quiz answers until the button is pressed, and the Webb numbers sit in a hidden answer', () => {
    expect(guide.match(/Show the answer/g)?.length).toBe(3)
    expect(guide).not.toContain('Not so.')
    expect(guide).not.toContain('8.2 sigma')
  })

  it('credits the Webb picture and says where each part comes from', () => {
    expect(guide).toContain('NASA, ESA, CSA, Adam Riess (JHU, STScI); Illustration: Joyce Kang (STScI)')
    expect(guide).toContain('images/cosmic-horizons-1/uncrowding-cepheids-webb-hubble.jpg')
    expect(guide).toContain('Where the real picture comes from')
  })

  it('puts every link in a new tab, and never links the Planck ESA Standard Licence image or the 403 and 307 pages', () => {
    const hrefs = Object.values(GUIDE_LINKS).map((l) => l.href)
    expect(hrefs).toHaveLength(16)
    expect(new Set(hrefs).size).toBe(hrefs.length)
    expect(guide).toMatch(/href="https:\/\/noirlab\.edu\/public\/news\/noirlab2611\/"[^>]*target="_blank"/)
    for (const bad of ['symmetrymagazine', 'hub.jhu.edu', 'cern-courier', 'carnegiescience']) expect(hrefs.join(' ')).not.toContain(bad)
  })

  it('takes the camp numbers from the module: the three nearby values, the sigma column and the report\'s own 7.1 and 5.0', () => {
    for (const m of LATE_MEASUREMENTS) expect(guide).toContain(m.name)
    expect(guide).toContain('6.41') // H0DN against Planck by this page's rule
    expect(guide).toContain('7.1 sigma')
    expect(guide).toContain('5 sigma') // SH0ES's own, and 5 sigma of the report
  })

  it('names early dark energy without explaining it or linking a page for it (§29 rule 3(c))', () => {
    expect(guide).toContain('No plain page from an official source that explains early dark energy could be read')
  })

  it('draws the ladder slider with its three rungs and starts on a rung', () => {
    expect(guide).toContain('Parallax')
    expect(guide).toContain('Cepheid stars')
    expect(guide).toContain('Type Ia supernovae')
    expect(guide).toContain('This is the rung for this distance')
  })
})

describe('Cosmic Horizons 1: the field guide appears only after the tutor, and the small wording changes', () => {
  it('is not on the page before the run', () => {
    const page = html(createElement(HubbleTensionExperiment))
    expect(page).not.toContain('The Hubble tension field guide')
    expect(page).toContain('as of December 2026')
    expect(page).not.toContain('as of October 2026')
  })

  it('has the tutor say "community report (2025, published 2026)" and "As of December 2026" (the explanation is behind three questions, so the source is read)', () => {
    const source = readFileSync(join(__dirname, 'HubbleTensionTutor.tsx'), 'utf8')
    expect(source).toContain('the community report (2025, published 2026)')
    expect(source).not.toContain('the 2026 community report')
    expect(source).toContain('As of December 2026, it is still an open question.')
    expect(source).not.toContain('As of October 2026')
  })
})
