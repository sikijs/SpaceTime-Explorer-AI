import { createElement } from 'react'
import { readFileSync, statSync } from 'node:fs'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { MoreOnTravelerSky } from './TravelerSkyMore'
import { TravelerSkyTutor } from './TravelerSkyTutor'

// Render and source checks (no browser) for the added detail of 2 December 2026 (docs/audit/spacetime-geometry/09-enrichment-draft-wording.md): tutor points 8 to 13, one real
// picture with its caption, the source note and the "Going further" list. The tutor shows them only after its explanation (checked in the browser); here the first step is
// rendered to check that nothing new appears early (§12).
const html = renderToStaticMarkup(createElement(MoreOnTravelerSky))
const text = html.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&lt;/g, '<').replace(/\s+/g, ' ')

describe('tutor points 8 to 13', () => {
  it('has the six numbered points', () => {
    for (const heading of ['8. Einstein, in his own words.', '9. A real star that brightens as it comes toward us.', '10. A real jet pointed at us.', '11. The real sky, from the lab.', '12. How sure are we, and what is still open.', '13. Where next?']) {
      expect(text).toContain(heading)
    }
  })

  it("quotes Einstein, the Kepler papers and NASA as read, with the numbers from the physics module", () => {
    for (const piece of [
      'to an observer approaching a source of light with the velocity c, this source of light must appear of infinite intensity',
      'the energy and the frequency of a light complex vary with the state of motion of the observer in accordance with the same law',
      '= 4.00',
      'Straight behind it is 0.25',
      'above 100,000 at 0.99999c',
      'due to Doppler boosting',
      'accurate to 1 km/s',
      'the first time a radial-velocity curve has been measured photometrically',
      'the increase (decrease) of the brightness of any light source approaching (receding from) the observer',
      'as small as one part in 10,000 of the stellar flux',
      '(3 − α) K ÷ c',
      '1.0 × 10⁻⁴',
      '199 times',
      'AGN with jets that are coincidentally pointed at the Earth are extremely bright',
      'due to Doppler beaming',
    ]) {
      expect(text).toContain(piece)
    }
  })

  it('separates the Kepler stars from the page\'s traveler, and labels our arithmetic, our assumption and what was not read', () => {
    expect(text).toContain("This page's traveler moves past stars that stand still")
    expect(text).toContain('the formula is not this page')
    expect(text).toContain('(Our arithmetic')
    expect(text).toContain('(our assumption)')
    expect(text).toContain('our explanation')
    expect(text).toContain('Source note.')
    expect(text).toContain('Not read:')
  })

  it('claims nothing that was not read: no KOI 74 amplitude, no blazar number, no copied Einstein equation', () => {
    expect(text).toContain('NASA\'s page gives no number')
    expect(text).toContain('so none is copied here')
    expect(text).not.toMatch(/A.\s*²\s*=|cos φ|cos phi/)
  })

  it('points on to Spacetime Geometry 10 by its title', () => {
    expect(text).toContain('Spacetime Geometry 10, "What does a fast cube look like?"')
  })
})

describe('the Gaia all-sky picture', () => {
  it('shows one picture with alt text, credit, licence, the resize note and the measured / calculated / imagined split', () => {
    expect((html.match(/<img /g) ?? []).length).toBe(1)
    expect(html).toContain('images/spacetime-traveler-sky/gaia-edr3-all-sky-colour-esa.jpg')
    expect(html).toMatch(/alt="[^"]{60,}"/)
    expect(text).toContain('ESA/Gaia/DPAC; CC BY-SA 3.0 IGO. Acknowledgement: A. Moitinho')
    expect(text).toContain('from a 2000 by 1000 pixel PNG to a 1400 by 700 pixel JPEG')
    expect(text).toContain('Where the real picture comes from.')
    expect(text).toContain('Measured: the stars')
    expect(text).toContain('Calculated here: nothing in the picture')
    expect(text).toContain('Imagined: nothing')
  })

  it("says the map is the lab's sky and that the sentence applying the chapter to it is our wording", () => {
    expect(text).toContain('the sky as seen from our own Sun')
    expect(text).toContain("our wording; nothing like it was computed for the map")
  })

  it('has three-part look-fors (Look at, What it means, Why it matters) for both items', () => {
    const caption = text.slice(text.indexOf('How to read this picture.'), text.indexOf('12. How sure are we'))
    expect((caption.match(/Look at/g) ?? []).length).toBe(2)
    expect((caption.match(/What it means:/g) ?? []).length).toBe(2)
    expect((caption.match(/Why it matters:/g) ?? []).length).toBe(2)
  })

  it('keeps the image file in place (1400 by 700 pixels, under 400 KB)', () => {
    const file = new URL('../../public/images/spacetime-traveler-sky/gaia-edr3-all-sky-colour-esa.jpg', import.meta.url)
    expect(statSync(file).size).toBeLessThan(400_000)
    const bytes = readFileSync(file)
    let i = 2
    let width = 0
    let height = 0
    while (i < bytes.length) {
      if (bytes[i] !== 0xff) break
      const marker = bytes[i + 1]
      const length = bytes.readUInt16BE(i + 2)
      if (marker >= 0xc0 && marker <= 0xc3) {
        height = bytes.readUInt16BE(i + 5)
        width = bytes.readUInt16BE(i + 7)
        break
      }
      i += 2 + length
    }
    expect(width).toBe(1400)
    expect(height).toBe(700)
  })
})

describe('Going further, and nothing early', () => {
  it('lists ten pages that were read, each in a new tab, and no page that was not read', () => {
    for (const href of [
      'https://arxiv.org/abs/1001.4539',
      'https://arxiv.org/abs/1106.2713',
      'https://arxiv.org/abs/0708.2100',
      'https://arxiv.org/abs/astro-ph/0303212',
      'https://fermi.gsfc.nasa.gov/science/eteu/agn/',
      'https://www.energy.gov/science/doe-explainsphotons',
      'https://imagine.gsfc.nasa.gov/science/toolbox/emspectrum2.html',
      'https://science.nasa.gov/ems/07_infraredwaves/',
      'https://physics.nist.gov/cgi-bin/cuu/Value?h',
      'https://sci.esa.int/web/gaia/-/the-colour-of-the-sky-from-gaia-s-early-data-release-3',
    ]) {
      expect(html).toContain(`href="${href}"`)
    }
    expect((html.match(/target="_blank"/g) ?? []).length).toBe(10)
    for (const unread of ['wikipedia', 'journals.aps.org', 'realtimerelativity']) expect(html).not.toContain(unread)
  })

  it("wires the new points into the tutor's explanation only, and shows none of them on the first step (§12)", () => {
    const tutor = readFileSync(new URL('./TravelerSkyTutor.tsx', import.meta.url), 'utf8')
    expect(tutor).toContain('<MoreOnTravelerSky />')
    const first = renderToStaticMarkup(createElement(TravelerSkyTutor, { speed: 0.6, predictedAhead: 'brighter', predictedSideways: 'dimmer' }))
    for (const word of ['Kepler', 'Fermi', 'Gaia', 'Going further', 'Where next?', 'infinite intensity']) expect(first).not.toContain(word)
  })
})
