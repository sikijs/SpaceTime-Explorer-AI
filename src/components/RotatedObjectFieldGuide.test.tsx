import { createElement } from 'react'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { RotatedObjectFieldGuide, RotatedObjectHook } from './RotatedObjectFieldGuide'
import { RotatedObjectTutor } from './RotatedObjectTutor'
import { RotatedObjectExperiment } from './RotatedObjectExperiment'

// Render and source checks (no browser) for the opening hook and field guide of 19 December 2026 (docs/audit/spacetime-geometry/10-fieldguide-draft-wording.md).
const source = (name: string) => readFileSync(new URL(`./${name}`, import.meta.url), 'utf8')
const flat = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/\s+/g, ' ')

describe('The opening hook', () => {
  const hook = renderToStaticMarkup(createElement(RotatedObjectHook))
  const text = flat(hook)

  it('opens with Brookhaven\'s footnote and Berkeley Lab\'s energy, and a question', () => {
    expect(text).toContain('Brookhaven National Laboratory shows two gold ions about to collide as flat disks.')
    expect(text).toContain('The ions appear as flat disks because of a relativistic effect called')
    expect(text).toContain('Ions about to collide')
    expect(text).toContain('to energies as high as 100 billion electron volts (100 GeV) per nucleon')
    expect(text).toContain('12 June 2000')
    expect(text).toContain('Would the photograph show a flat disk?')
    expect(text).toContain('Guess first')
  })

  it('does not say what a photograph shows, nor name Terrell, Penrose, a turn, a circle or a trailing face (§12)', () => {
    for (const banned of [/circle/i, /round/i, /rotat/i, /turned/i, /trailing/i, /terrell/i, /penrose/i, /ellipsoid/i, /squash/i, /not a flat/i]) {
      expect(text).not.toMatch(banned)
    }
  })

  it('is the first thing in the introduction', () => {
    expect(source('RotatedObjectIntro.tsx')).toMatch(/<RotatedObjectHook \/>\s*<p style=\{para\}>/)
  })
})

describe('The field guide', () => {
  const guide = renderToStaticMarkup(createElement(RotatedObjectFieldGuide))
  const text = flat(guide)

  it('has its title and seven numbered sections', () => {
    expect(text).toContain('The measured and the photographed field guide')
    for (const t of ['1. Myth, fact or still a mystery?', '2. Measured and photographed', '3. Published statements', '4. A timeline', '5. How sure are we?', '6. Where the sources differ', '7. Going further']) {
      expect(text).toContain(t)
    }
  })

  it('draws its own labelled picture with a caption of three-part look-fors and a where-from line', () => {
    expect(guide).toContain('<svg')
    expect(text).toContain('Measured and photographed: a cube and a sphere at the speed you choose')
    expect(text).toContain('How to read this picture.')
    expect(text).toContain('Where the real picture comes from.')
    expect(text).toContain('Look at')
    expect(text).toContain('Why it matters')
    expect(text).toContain('A worked moment.')
  })

  it('shows the module\'s numbers: γ = 107.6 and 0.93 percent for a gold ion, 64.16 degrees and 0.436 at 0.9c, a sphere outline of 1', () => {
    expect(text).toContain('107.6')
    expect(text).toContain('0.93 percent')
    expect(text).toContain('64.16°')
    expect(text).toContain('0.436')
    expect(text).toContain('a circle of radius 1')
    expect(text).toContain('0.99995')
  })

  it('has the buttons and slider, and calls the settings trial values', () => {
    expect(text).toContain('The page’s cube (0.6c)')
    expect(text).toContain('The widest photograph (0.707c)')
    expect(text).toContain('A gold ion at RHIC (100 GeV a nucleon)')
    expect(guide).toContain('type="range"')
    expect(text).toContain('trial values')
  })

  it('quotes the sources, gives both of Physics World\'s statements without reconciling them, and says what was not read', () => {
    expect(text).toContain('had said that such a sphere would look like an ellipsoid')
    expect(text).toContain('erroneously claimed')
    expect(text).toContain('retain a circular outline no matter what its speed')
    expect(text).toContain('there is little doubt that Lorentz contraction occurs if length is measured')
    expect(text).toContain('Length contraction has never been directly measured')
    expect(text).toContain('does not reconcile them')
    expect(text).toContain('Only the opening of the Physics Today article was readable')
    expect(text).toContain('Not read.')
  })

  it('embeds exactly one image, the Commons animation, with its credit, licence link, camera distance and what was viewed', () => {
    expect((guide.match(/<img/g) ?? []).length).toBe(1)
    expect(guide).toContain('terrell-rotation-sphere-wikimedia.gif')
    expect(text).toContain('Prokaryotic Caspase Homolog')
    expect(text).toContain('CC BY-SA 4.0')
    expect(guide).toContain('https://creativecommons.org/licenses/by-sa/4.0/')
    expect(text).toContain('three diameters distance')
    expect(text).toContain('0.999999c')
    expect(text).toContain('A computer drawing, not a photograph or a measurement')
    expect(guide).toMatch(/<img[^>]* alt="An animation with two wire-grid globes/)
    const path = new URL('../../public/images/spacetime-rotated-cube/terrell-rotation-sphere-wikimedia.gif', import.meta.url)
    expect(existsSync(path)).toBe(true)
    expect(statSync(path).size).toBeGreaterThan(500_000)
  })

  it('links five pages, each in a new tab', () => {
    expect(guide).toContain('https://physicsworld.com/a/the-invisibility-of-length-contraction/')
    expect(guide).toContain('https://physicstoday.aip.org/features/the-visual-appearance-of-rapidly-moving-objects')
    expect(guide).toContain('https://www.bnl.gov/RHIC/physics.php')
    expect(guide).toContain('https://www2.lbl.gov/Science-Articles/Archive/RHIC-first.html')
    expect(guide).toContain('https://commons.wikimedia.org/wiki/File:Terrell_Rotation_Sphere.gif')
    expect((guide.match(/target="_blank"/g) ?? []).length).toBe(6)
  })
})

describe('Placement (§12)', () => {
  it('is wired after the tutor\'s added detail, and not in the first steps of the tutor or the experiment', () => {
    expect(source('RotatedObjectTutor.tsx')).toMatch(/<MoreOnRotatedObject \/>\s*<RotatedObjectFieldGuide \/>/)
    const a = renderToStaticMarkup(createElement(RotatedObjectExperiment, {}))
    expect(a).not.toContain('rotated-object-field-guide')
    const b = renderToStaticMarkup(createElement(RotatedObjectTutor, { speed: 0.6, predictedShape: 'squashed', predictedFace: 'none' }))
    expect(b).not.toContain('rotated-object-field-guide')
  })
})
