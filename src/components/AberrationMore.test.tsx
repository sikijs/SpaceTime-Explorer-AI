import { createElement } from 'react'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { AberrationTutor } from './AberrationTutor'
import { MoreOnAberration } from './AberrationMore'

// Render and source checks (no browser) for the added detail of 2 December 2026 (docs/audit/spacetime-geometry/07-enrichment-draft-wording.md): tutor points 10 to 14, three
// real pictures with captions, the source note and the "Going further" list. The tutor shows them only after its explanation (checked in the browser); here the first step is
// rendered to check that nothing new appears early (§12).
const html = renderToStaticMarkup(createElement(MoreOnAberration))
const text = html.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/\s+/g, ' ')

describe('tutor points 10 to 14', () => {
  it('has the five numbered points', () => {
    for (const heading of ['10. Aberration in the glow left from the early universe.', "11. Using aberration to measure the Sun's motion.", '12. A fast source of light: the same rule the other way round.', '13. How sure are we, and what is still open.', '14. Where next?']) {
      expect(text).toContain(heading)
    }
  })

  it('quotes Planck, Gaia and NASA as read, with the numbers from the physics module', () => {
    for (const piece of [
      'our motion also modulates and aberrates the CMB temperature fluctuations',
      'a first measurement',
      'an order 0.1% effect',
      'v/c = 0.00123, or 369 km/s',
      '384 km/s, give or take 78 (statistical) and 115 (systematic)',
      'about 254 arcseconds',
      '4.2 arcminutes',
      'about 12 times',
      'aberration causes the positions of celestial objects to appear to move in the direction of the observer',
      '(2.32 ± 0.16) × 10⁻¹⁰',
      '7.33 ± 0.51 km/s per million years',
      '5.05 ± 0.35 millionths of an arcsecond',
      'about 7 millimetres per second',
      '7.3 km/s',
      '53.1°',
      '25.8°',
      '8.1°',
      '2.6°',
      'emerge at nearly the speed of light',
      'we are looking down the jet',
    ]) {
      expect(text).toContain(piece)
    }
  })

  it('does not use ESA\'s 115 km a year, names the disagreement, and does not use the old title', () => {
    expect(text).toContain('so it is not used')
    expect(text).toContain('1727')
    expect(text).toContain('1729')
    expect(text).toContain('"Does the color change?"')
    expect(text).not.toContain('"Aberration"')
  })

  it('labels our own arithmetic and what was not read', () => {
    expect(text).toContain('(Our arithmetic')
    expect(text).toContain('Source note.')
    expect(text).toContain('Not read:')
    expect(text).toContain('Bradley')
  })

  it('claims nothing that was not read: no copied Einstein formula, no Bradley quotation, no beaming-cone claim from a page', () => {
    expect(text).toContain('the copy read shows its formulas as pictures, so none is copied here')
    expect(text).toContain('does not use the word "beaming"')
    expect(text).not.toMatch(/cos φ|cos phi/)
  })
})

describe('the three pictures', () => {
  it('shows the Planck map, the Gaia pattern and the Hubble jet, each with alt text and a "Where the real picture comes from" line', () => {
    expect((html.match(/<img /g) ?? []).length).toBe(3)
    expect((html.match(/alt="[^"]{40,}"/g) ?? []).length).toBe(3)
    expect((text.match(/Where the real picture comes from\./g) ?? []).length).toBe(3)
    expect(html).toContain('images/spacetime-aberration/planck-cmb-esa-2013.jpg')
    expect(html).toContain('images/spacetime-aberration/gaia-edr3-acceleration-pattern-esa.png')
    expect(html).toContain('images/spacetime-m87/m87-jet-hst1-esahubble-opo0916h.jpg')
  })

  it('credits each picture and states what was measured, calculated and imagined', () => {
    expect(text).toContain('ESA and the Planck Collaboration')
    expect(text).toContain('CC BY-SA 3.0 IGO or ESA Standard Licence')
    expect(text).toContain('reduced in size, from 1920 by 960 to 1400 by 700 pixels')
    expect(text).toContain('ESA/Gaia/DPAC - CC BY-SA 3.0 IGO')
    expect(text).toContain('Sergei Klioner')
    expect(text).toContain('NASA, ESA and J. Madrid (McMaster University, Canada)')
    expect(text).toContain('Creative Commons Attribution 4.0')
    expect((text.match(/Calculated here:/g) ?? []).length).toBe(3)
    expect((text.match(/Imagined:/g) ?? []).length).toBe(3)
  })

  it('says the Gaia arrows are a computed pattern, not individual quasars, and that the Planck shift is too small to see', () => {
    expect(text).toContain('so the arrows are not individual quasars')
    expect(text).toContain('far too small to see in the picture')
  })

  it('has three-part "what to look for" items (Look at, What it means, Why it matters) for every picture', () => {
    expect((text.match(/Look at/g) ?? []).length).toBe(4)
    expect((text.match(/What it means:/g) ?? []).length).toBe(4)
    expect((text.match(/Why it matters:/g) ?? []).length).toBe(4)
  })

  it('keeps the image files in place, unaltered except for the Planck resize (the Gaia figure is 1388 by 705, the Planck map 1400 by 700)', () => {
    const planck = new URL('../../public/images/spacetime-aberration/planck-cmb-esa-2013.jpg', import.meta.url)
    const gaia = new URL('../../public/images/spacetime-aberration/gaia-edr3-acceleration-pattern-esa.png', import.meta.url)
    expect(existsSync(planck)).toBe(true)
    expect(existsSync(gaia)).toBe(true)
    expect(statSync(planck).size).toBeLessThan(1_500_000)
    const png = readFileSync(gaia)
    expect(png.readUInt32BE(16)).toBe(1388)
    expect(png.readUInt32BE(20)).toBe(705)
  })
})

describe('Going further, and nothing early', () => {
  it('lists four pages that were read, each in a new tab, and no page that was not read', () => {
    for (const href of ['https://arxiv.org/abs/1303.5087', 'https://arxiv.org/abs/2012.02036', 'https://www.fourmilab.ch/etexts/einstein/specrel/www/', 'https://imagine.gsfc.nasa.gov/science/objects/active_galaxies1.html']) {
      expect(html).toContain(`href="${href}"`)
    }
    expect((html.match(/target="_blank"/g) ?? []).length).toBe(4)
    for (const unread of ['royalsocietypublishing', 'britannica', 'biodiversitylibrary', 'journals.aps.org']) expect(html).not.toContain(unread)
  })

  it('wires the new points into the tutor\'s explanation only, and shows none of them on the first step (§12)', () => {
    const tutor = readFileSync(new URL('./AberrationTutor.tsx', import.meta.url), 'utf8')
    expect(tutor).toContain('<MoreOnAberration />')
    const first = renderToStaticMarkup(createElement(AberrationTutor, { speed: 0.6, predicted: 'same' }))
    for (const word of ['Planck', 'Gaia', 'Going further', 'Where next?', 'cosmic microwave']) expect(first).not.toContain(word)
  })
})
