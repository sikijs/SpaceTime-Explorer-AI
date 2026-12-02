import { createElement } from 'react'
import { readFileSync, statSync } from 'node:fs'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { DopplerShiftTutor } from './DopplerShiftTutor'
import { MoreOnDoppler } from './DopplerShiftMore'

// Render and source checks (no browser) for the added detail of 2 December 2026 (docs/audit/spacetime-geometry/08-enrichment-draft-wording.md): tutor points 9 to 13, one
// real picture with its caption, the source note and the "Going further" list. The tutor shows them only after its explanation (checked in the browser); here the first
// step is rendered to check that nothing new appears early (§12).
const html = renderToStaticMarkup(createElement(MoreOnDoppler))
const text = html.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&lt;/g, '<').replace(/\s+/g, ' ')

describe('tutor points 9 to 13', () => {
  it('has the five numbered points', () => {
    for (const heading of ['9. A laboratory test of the extra factor.', '10. A real object with both: SS 433.', '11. The same shift as a tool.', '12. How sure are we, and what is still open.', '13. Where next?']) {
      expect(text).toContain(heading)
    }
  })

  it('quotes the Botermann abstract, HEASARC, NRAO and Fabrika as read, with the numbers from the physics module', () => {
    for (const piece of [
      'β = 0.338',
      'measured with an accuracy of < 4 ppb',
      'to within 2.3 ppb',
      'Ives-Stilwell-type',
      'with lasers ahead and behind, not sideways',
      '1.4217',
      '0.7034',
      '= 1.0000',
      '0.886',
      '11 percent away',
      'The jet pointing towards us produces highly blueshifted emission',
      'about a quarter of the speed of light',
      'the actual speed varies between 24 percent to 28 percent of light speed',
      'trace a corkscrew in the sky every 162 days',
      'β = 0.2647',
      'This is due to the well known transverse Doppler effect, or time dilation',
      'Vr±/c = γ − 1',
      'γ = 1.0370',
      'γ − 1 = 0.0370',
      'about 11,100 km/s',
      '4.9 × 10⁻⁹',
      "by measuring changes in the spacecraft's radio signal frequency",
      'The wobble method measures changes in a star',
    ]) {
      expect(text).toContain(piece)
    }
  })

  it('labels our own arithmetic and says what was not read', () => {
    expect(text).toContain('(Our arithmetic')
    expect(text).toContain('Source note.')
    expect(text).toContain('Not read:')
    expect(text).toContain('Ives and Stilwell')
    expect(text).toContain('I have not read the 1938 paper')
  })

  it('states no speed for the Deep Space Network or exoplanet examples, no cosmic microwave background claim and no unread test result', () => {
    expect(text).toContain('Neither page gives a speed, so none is stated')
    expect(text).toContain('this page leaves it out')
    expect(text).not.toMatch(/Ives and Stilwell (found|showed|measured)/)
    expect(text).not.toMatch(/370 km\/s|3\.4 mK|millikelvin/)
  })

  it('points on to Spacetime Geometry 9 by its title', () => {
    expect(text).toContain('Spacetime Geometry 9, "The traveler\'s whole sky"')
  })
})

describe('the SS 433 picture', () => {
  it('shows one picture with alt text, credit, terms and the measured / calculated / imagined split', () => {
    expect((html.match(/<img /g) ?? []).length).toBe(1)
    expect(html).toContain('images/spacetime-doppler/ss433-chandra-composite-heasarc.jpg')
    expect(html).toMatch(/alt="[^"]{60,}"/)
    expect(text).toContain('NASA/CXC/U.Amsterdam/S.Migliari et al.')
    expect(text).toContain('no claim to copyright is being asserted and the material may be used in accordance with NASA guidelines')
    expect(text).toContain('Where the real picture comes from.')
    expect(text).toContain('Measured: the X-ray inset')
    expect(text).toContain('Imagined: the lower drawing, an artist')
    expect(text).toContain('Calculated here: nothing in the picture')
  })

  it('says the lower drawing is an artist\'s picture and not a photograph, and that the drawing does not mark which jet is which', () => {
    expect(text).toMatch(/artist's picture ?, not a photograph/)
    expect(text).toContain('the drawing itself does not mark which is which')
  })

  it('has three-part look-fors (Look at, What it means, Why it matters) for both items of the picture', () => {
    const caption = text.slice(text.indexOf('How to read this picture.'), text.indexOf('11. The same shift as a tool.'))
    expect((caption.match(/Look at/g) ?? []).length).toBe(2)
    expect((caption.match(/What it means:/g) ?? []).length).toBe(2)
    expect((caption.match(/Why it matters:/g) ?? []).length).toBe(2)
  })

  it('keeps the image file in place and unaltered in size (650 by 620 pixels, under 100 KB)', () => {
    const file = new URL('../../public/images/spacetime-doppler/ss433-chandra-composite-heasarc.jpg', import.meta.url)
    expect(statSync(file).size).toBeLessThan(100_000)
    const bytes = readFileSync(file)
    // Find the JPEG start-of-frame marker to read the size.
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
    expect(width).toBe(650)
    expect(height).toBe(620)
  })
})

describe('Going further, and nothing early', () => {
  it('lists seven pages that were read, each in a new tab, and no page that was not read', () => {
    for (const href of [
      'https://arxiv.org/abs/1409.7951',
      'https://heasarc.gsfc.nasa.gov/docs/objects/heapow/archive/compact_objects/ss433_chandra.html',
      'http://chandra.harvard.edu/photo/2002/0214/index.html',
      'http://www.nrao.edu/pr/2004/ss433corkscrew/',
      'https://arxiv.org/abs/astro-ph/0603390',
      'https://www.nasa.gov/communicating-with-missions/dsn/',
      'https://science.nasa.gov/exoplanets/how-we-find-and-characterize/',
    ]) {
      expect(html).toContain(`href="${href}"`)
    }
    expect((html.match(/target="_blank"/g) ?? []).length).toBe(7)
    for (const unread of ['journals.aps.org', 'opg.optica.org', 'wikipedia', 'nobelprize']) expect(html).not.toContain(unread)
  })

  it("wires the new points into the tutor's explanation only, and shows none of them on the first step (§12)", () => {
    const tutor = readFileSync(new URL('./DopplerShiftTutor.tsx', import.meta.url), 'utf8')
    expect(tutor).toContain('<MoreOnDoppler />')
    const first = renderToStaticMarkup(createElement(DopplerShiftTutor, { speed: 0.6, predictedAhead: 'bluer', predictedSideways: 'same' }))
    for (const word of ['Botermann', 'SS 433', 'Chandra', 'Deep Space Network', 'Going further', 'Where next?']) expect(first).not.toContain(word)
  })
})
