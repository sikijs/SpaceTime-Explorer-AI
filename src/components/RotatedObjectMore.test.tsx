import { createElement } from 'react'
import { readFileSync, statSync } from 'node:fs'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { MoreOnRotatedObject } from './RotatedObjectMore'
import { RotatedObjectTutor } from './RotatedObjectTutor'

// Render and source checks (no browser) for the added detail of 2 December 2026 (docs/audit/spacetime-geometry/10-enrichment-draft-wording.md): tutor points 8 to 11, one real
// picture with its caption, the source note and the "Going further" list. The tutor shows them only after its explanation (checked in the browser); here the first step is
// rendered to check that nothing new appears early (§12).
const html = renderToStaticMarkup(createElement(MoreOnRotatedObject))
const text = html.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&lt;/g, '<').replace(/\s+/g, ' ')

describe('tutor points 8 to 11', () => {
  it('has the four numbered points', () => {
    for (const heading of ['8. A real photograph, taken in a laboratory.', '9. What the paper says about distance.', '10. How sure are we, and what is still open.', '11. Where next?']) {
      expect(text).toContain(heading)
    }
  })

  it('quotes TU Wien and the paper as read, with the numbers from the physics module', () => {
    for (const piece of [
      'independently concluded',
      'this effect has never been demonstrated',
      'the first experimental evidence of the Terrell effect in a laboratory setup',
      'fs-laser pulses and a gated intensified camera that allows gating times as short as 300 ps',
      'a virtual reduction of the speed of light to less than 2 m/s',
      'deliberately Lorentz-contracted objects',
      'So nothing was moved close to the speed of light',
      'D = 0.60',
      'the trailing face is 0.80',
      '= 1.40 wide',
      'turned by 53.1°',
      'D = 0.045',
      'about 4.5 cm',
      'the sphere has to be virtually flat',
      'sin α = Δx/Δz = v/c',
      'So β = α',
      'α = 36.9°',
      'β = 36.9° too',
      'applies only for parallel ray projections',
      'at 100 m "almost parallel illumination"',
      'at 5 m "the distorted vertical edges are hyperbolae"',
    ]) {
      expect(text).toContain(piece)
    }
  })

  it('labels our arithmetic and what was not read, and points on to the closing page by its title', () => {
    expect(text).toContain('(Our arithmetic')
    expect(text).toContain('Source note.')
    expect(text).toContain('Not read:')
    expect(text).toContain("Terrell's and Penrose's 1959 papers")
    expect(text).toContain('"Putting It All Together"')
  })

  it('claims nothing that was not read: no 1959 result, no claim that a cube was moved fast, no licence for the published version', () => {
    expect(text).toContain('so its licence is not known')
    expect(text).toContain('a measurement of a recreation')
    expect(text).not.toMatch(/Terrell (found|showed|wrote) that/)
    expect(text).not.toMatch(/a cube moving at 0\.8c was photographed/)
  })
})

describe('the laboratory picture', () => {
  it('shows one picture with alt text, credit, licence, the unaltered note and the measured / calculated / imagined split', () => {
    expect((html.match(/<img /g) ?? []).length).toBe(1)
    expect(html).toContain('images/spacetime-rotated-cube/hornof-2024-fig5-cube-0p8c.png')
    expect(html).toMatch(/alt="[^"]{60,}"/)
    expect(text).toContain('D. Hornof, V. Helm, E. de Dios Rodriguez, T. Juffmann, P. Haslinger and P. Schattschneider, arXiv:2409.04296 (2024), CC BY 4.0')
    expect(text).toContain('shown as the authors made it, unaltered')
    expect(text).toContain('Where the real picture comes from.')
    expect(text).toContain('Measured: the glowing picture')
    expect(text).toContain('Calculated here: nothing; the white lines were calculated by the authors')
    expect(text).toContain('Imagined: the cube is not really moving')
  })

  it('says plainly that the picture is hard to read, why, that the white lines are a simulation, and that the faces are not labelled', () => {
    expect(text).toContain('harder to read than this page')
    expect(text).toContain('the doubling of the front and back faces and the triplicate left upper front corner are confusing')
    expect(text).toContain('the assumption of parallel ray projection is not valid')
    expect(text).toContain('The thin white lines are not part of the photograph')
    expect(text).toContain('The paper does not label the faces in its caption, so this page does not either')
  })

  it('has three-part look-fors (Look at, What it means, Why it matters) for both items', () => {
    const caption = text.slice(text.indexOf('How to read this picture.'), text.indexOf('9. What the paper says about distance.'))
    expect((caption.match(/Look at/g) ?? []).length).toBe(2)
    expect((caption.match(/What it means:/g) ?? []).length).toBe(2)
    expect((caption.match(/Why it matters:/g) ?? []).length).toBe(2)
  })

  it('keeps the image file in place and unaltered (771 by 583 pixels, 104,471 bytes)', () => {
    const file = new URL('../../public/images/spacetime-rotated-cube/hornof-2024-fig5-cube-0p8c.png', import.meta.url)
    expect(statSync(file).size).toBe(104471)
    const png = readFileSync(file)
    expect(png.readUInt32BE(16)).toBe(771)
    expect(png.readUInt32BE(20)).toBe(583)
  })
})

describe('Going further, and nothing early', () => {
  it('lists four pages that were read or cited, each in a new tab, and no page that was not read', () => {
    for (const href of [
      'https://arxiv.org/abs/2409.04296',
      'https://arxiv.org/html/2409.04296v1',
      'https://www.tuwien.at/en/all-news/news/spezielle-relativitaetstheorie-sichtbar-gemacht',
      'https://www.cambridge.org/core/journals/mathematical-proceedings-of-the-cambridge-philosophical-society/article/abs/apparent-shape-of-a-relativistically-moving-sphere/DD30A7EBF858269BB2B258C29037AC67',
    ]) {
      expect(html).toContain(`href="${href}"`)
    }
    expect((html.match(/target="_blank"/g) ?? []).length).toBe(4)
    for (const unread of ['journals.aps.org', 'physicstoday', 'wikipedia', 'nature.com']) expect(html).not.toContain(unread)
  })

  it("wires the new points into the tutor's explanation only, and shows none of them on the first step (§12)", () => {
    const tutor = readFileSync(new URL('./RotatedObjectTutor.tsx', import.meta.url), 'utf8')
    expect(tutor).toContain('<MoreOnRotatedObject />')
    const first = renderToStaticMarkup(createElement(RotatedObjectTutor, { speed: 0.6, predictedShape: 'turned', predictedFace: 'trailing' }))
    for (const word of ['Hornof', 'TU Wien', 'laboratory', 'Going further', 'Where next?', 'Putting It All Together']) expect(first).not.toContain(word)
  })
})
