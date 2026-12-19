import { createElement } from 'react'
import { readFileSync } from 'node:fs'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { MakingNewParticlesFieldGuide, MakingNewParticlesHook } from './MakingNewParticlesFieldGuide'
import { MakingNewParticlesDecayTutor } from './MakingNewParticlesDecayTutor'
import { MakingNewParticlesExperiment } from './MakingNewParticlesExperiment'

// Render and source checks (no browser) for the opening hook and field guide of 19 December 2026 (docs/audit/spacetime-geometry/06-fieldguide-draft-wording.md).
const source = (name: string) => readFileSync(new URL(`./${name}`, import.meta.url), 'utf8')

describe('The opening hook', () => {
  const hook = renderToStaticMarkup(createElement(MakingNewParticlesHook))

  it('opens with CERN Courier\'s Bevatron facts and a question', () => {
    expect(hook).toContain('built to reach 6.5 billion electron volts')
    expect(hook).toContain('Though never its officially stated purpose, the Bevatron was built to go after the antiproton.')
    expect(hook).toContain('60 antiprotons')
    expect(hook).toContain('40,000 other particles')
    expect(hook).toContain('Guess first')
  })

  it('gives nothing away about what the energy pays for or why a stationary target costs more (§12)', () => {
    for (const banned of ['2 billion', 'pair', 'threshold', 'locked', 'usable', 'head-on', 'stationary', 'twice', 'rest energy', 'times as much']) {
      expect(hook.toLowerCase()).not.toContain(banned)
    }
  })

  it('is the first thing in Section A\'s introduction', () => {
    expect(source('MakingNewParticlesIntro.tsx')).toMatch(/<MakingNewParticlesHook \/>\s*<p style=\{P\}>\s*<strong>The question\.<\/strong>/)
  })
})

describe('The field guide', () => {
  const guide = renderToStaticMarkup(createElement(MakingNewParticlesFieldGuide))

  it('has its title and seven numbered sections', () => {
    expect(guide).toContain('The price of a new particle field guide')
    for (const t of ['1. Myth, fact or still a mystery?', '2. The price of a new particle', '3. The Bevatron', '4. A timeline', '5. How sure are we?', '6. Where the sources differ', '7. Going further']) {
      expect(guide).toContain(t)
    }
  })

  it('draws its own labelled picture with a caption of three-part look-fors and a where-from line', () => {
    expect(guide).toContain('<svg')
    expect(guide).toContain('Bevatron design energy, 6.5 GeV')
    expect(guide).toContain('one LHC beam proton, 6.8 TeV')
    expect(guide).toContain('How to read this picture.')
    expect(guide).toContain('Where the real picture comes from.')
    expect(guide).toContain('Look at')
    expect(guide).toContain('Why it matters')
  })

  it('shows the module\'s numbers: 1.88 and 5.63 GeV for the antiproton, 279 MeV for the pion, 8.59 TeV for the Higgs', () => {
    expect(guide).toContain('1.88 GeV')
    expect(guide).toContain('5.63 GeV')
    expect(guide).toContain('280 MeV')
    expect(guide).toContain('8.59 TeV')
    expect(guide).toContain('6.57 GeV')
  })

  it('has the buttons and slider, and calls the settings trial values', () => {
    expect(guide).toContain('A neutral pion')
    expect(guide).toContain('A Higgs boson')
    expect(guide).toContain('type="range"')
    expect(guide).toContain('trial values')
  })

  it('says what was not read and embeds exactly one image, with its credit and licence position', () => {
    expect(guide).toContain('403')
    expect(guide).toContain('does not decide')
    expect((guide.match(/<img/g) ?? []).length).toBe(1)
    expect(guide).toContain('bevatron-antiproton-setup-1955.jpg')
    expect(guide).toContain('HAER CAL,1-BERK,4-34')
    expect(guide).toContain('public domain in the United States')
    expect(guide).toContain('Photographer unknown')
    expect(guide).toContain('does not say which man is which')
    expect(guide).toContain('could not be read')
    expect(guide).toMatch(/<img[^>]* alt="A black and white photograph/)
  })

  it('the image file exists in public', () => {
    expect(() => readFileSync(new URL('../../public/images/spacetime-geometry-6/bevatron-antiproton-setup-1955.jpg', import.meta.url))).not.toThrow()
  })

  it('links two pages, each in a new tab', () => {
    expect(guide).toContain('https://cerncourier.com/a/fifty-years-of-antiprotons/')
    expect(guide).toContain('https://home.cern/science/accelerators/antiproton-decelerator')
    expect((guide.match(/target="_blank"/g) ?? []).length).toBe(2)
  })
})

describe('Placement (§12)', () => {
  it('is wired after Section B\'s tutor explanation and not in the first steps of either tutor or Section A', () => {
    expect(source('MakingNewParticlesDecayTutor.tsx')).toMatch(/<HiggsSourceNote \/>\s*<MakingNewParticlesFieldGuide \/>/)
    const a = renderToStaticMarkup(createElement(MakingNewParticlesExperiment, {}))
    expect(a).not.toContain('field-guide')
    const b = renderToStaticMarkup(createElement(MakingNewParticlesDecayTutor, { pieceMass: 0.25, passingSpeed: 0.3, predicted: 'less', passingPredicted: 'same', onExplained: () => {} }))
    expect(b).not.toContain('making-new-particles-field-guide')
  })
})
