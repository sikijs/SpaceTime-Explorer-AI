import { createElement } from 'react'
import { readFileSync } from 'node:fs'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { SECTION_A_ENERGY_OF_MOTION, SECTION_A_NEW_MASS, SECTION_B_PASSING_SPEED, SECTION_B_PIECE_MASS } from '../physics/makingNewParticles'
import { MakingNewParticlesDecayTutor } from './MakingNewParticlesDecayTutor'
import { MakingNewParticlesExperiment } from './MakingNewParticlesExperiment'
import {
  HiggsGoingFurtherA,
  HiggsGoingFurtherB,
  HiggsSourceNote,
  NeutronDecayPanel,
  ProtonMassPanel,
} from './MakingNewParticlesAddedDetail'
import { MakingNewParticlesTutor } from './MakingNewParticlesTutor'
import { PARTICLE_GUIDE_WORDS, ParticleGuide } from './ParticleGuide'

// Render and source checks (no browser) for the added detail of 2 December 2026 (docs/audit/spacetime-geometry/06-enrichment-draft-wording.md): the particle guide, the
// two panels, the Higgs tutor points, the changed sentence, the links and the source note. The tutors show their explanation only after three steps, which the browser checks;
// here the text is read from the source and the first step is rendered to check that nothing new appears early (§12).
const source = (name: string) => readFileSync(new URL(`./${name}`, import.meta.url), 'utf8')

describe('The particle guide', () => {
  const guide = renderToStaticMarkup(createElement(ParticleGuide))

  it('is collapsed and has a sub-box for each part, the mix-ups and a closing paragraph', () => {
    expect(guide).toContain('A guide to the particles')
    expect(guide).not.toMatch(/<details[^>]* open/)
    for (const title of ['1. The map', '2. The six quarks', '3. What a proton and a neutron are made of', '4. Why quarks stay inside', '5. The leptons', '6. The force carriers and the Higgs', '7. Antiparticles', '8. From quarks to atoms', '9. What we do not know', 'Common mix-ups']) {
      expect(guide).toContain(title)
    }
    expect(guide).toContain('In one paragraph.')
  })

  it('does the charge arithmetic of the draft (proton +1, neutron 0)', () => {
    expect(guide).toContain('+2/3 + 2/3 − 1/3 = <strong>+1</strong>')
    expect(guide).toContain('+2/3 − 1/3 − 1/3 = <strong>0</strong>')
  })

  it('links the six pages that were read, each in a new tab, and none that was not', () => {
    for (const href of [
      'https://home.cern/science/physics/standard-model',
      'https://www.energy.gov/science/doe-explainsquarks-and-gluons',
      'https://www.energy.gov/science/doe-explainsprotons',
      'https://www.energy.gov/science/doe-explainsneutrinos',
      'https://home.cern/science/physics/higgs-boson',
      'https://home.cern/science/physics/antimatter',
    ]) {
      expect(guide).toContain(`href="${href}"`)
    }
    expect((guide.match(/target="_blank"/g) ?? []).length).toBe(6)
  })

  it('gives no percentage for a proton\'s mass and no quark mass in MeV', () => {
    expect(guide).not.toMatch(/99\s?%|99 percent|1 percent|few MeV/)
  })

  it('says nothing that would give a guess away (§12): no decay of a neutron, no "lighter than its parts", no "total energy as seen at rest"', () => {
    for (const hint of ['proton, an electron and an antineutrino', 'lighter than its separate', 'total energy as seen', 'sum of the rest masses', 'rest masses compare']) {
      expect(guide).not.toContain(hint)
    }
  })

  it('labels what no page read supports', () => {
    expect(guide).toContain('General physics, not from a page read')
  })

  it('adds words entries for the new terms, each with a meaning', () => {
    const terms = PARTICLE_GUIDE_WORDS.map((entry) => entry.term)
    for (const term of ['Quark', 'Lepton', 'Hadron', 'Colour charge', 'Confinement', 'Higgs field', 'Antiparticle', 'Nucleus']) {
      expect(terms).toContain(term)
    }
    expect(PARTICLE_GUIDE_WORDS.every((entry) => entry.meaning.length > 20)).toBe(true)
  })
})

describe('Section A: the guide sits above Part 1, and the panels come only after the explanation', () => {
  const html = renderToStaticMarkup(createElement(MakingNewParticlesExperiment))

  it('shows the guide before Part 1 and no panel or Higgs point on the first screen', () => {
    expect(html.indexOf('A guide to the particles')).toBeGreaterThan(-1)
    expect(html.indexOf('A guide to the particles')).toBeLessThan(html.indexOf('Part 1: Predict, then watch'))
    for (const word of ['Where does a proton', 'A real decay: a neutron', 'Higgs boson announced', 'Going further']) {
      expect(html).not.toContain(word)
    }
  })

  it('adds the new words to the words box', () => {
    expect(html).toContain('<strong>Quark:</strong>')
  })
})

describe('The panels and lists', () => {
  const proton = renderToStaticMarkup(createElement(ProtonMassPanel))
  const neutron = renderToStaticMarkup(createElement(NeutronDecayPanel))
  const a = renderToStaticMarkup(createElement(HiggsGoingFurtherA))
  const b = renderToStaticMarkup(createElement(HiggsGoingFurtherB))
  const note = renderToStaticMarkup(createElement(HiggsSourceNote))

  it("the proton-mass panel quotes DOE, uses the page's 938 MeV and states no percentage", () => {
    expect(proton).toContain('almost all the perceived mass of protons and neutrons')
    expect(proton).toContain('938 MeV')
    expect(proton).not.toMatch(/\d\s?(%|percent)/)
  })

  it('the neutron panel quotes DOE, checks the charge and gives no lifetime', () => {
    expect(neutron).toContain('break down due to radioactive decay')
    expect(neutron).toContain('+1 − 1 + 0 = 0')
    expect(neutron).not.toMatch(/\b(880|15 minutes|fifteen minutes)\b/)
  })

  it('Section A and B lists link the papers and the PDG listing in new tabs, and no page that was not read', () => {
    expect(a).toContain('href="https://arxiv.org/abs/1207.7214"')
    expect(a).toContain('href="https://arxiv.org/abs/1207.7235"')
    expect(a).toContain('pdglive.lbl.gov/Particle.action?node=S126')
    expect((a.match(/target="_blank"/g) ?? []).length).toBe(5)
    expect(b).toContain('href="https://arxiv.org/abs/1207.7235"')
    expect((b.match(/target="_blank"/g) ?? []).length).toBe(2)
    for (const html of [a, b, proton, neutron]) {
      for (const unread of ['nobelprize.org', 'journals.aps.org', 'nature.com', 'lbl.gov/news']) expect(html).not.toContain(unread)
    }
  })

  it('the source note says what is ours and what was not read', () => {
    expect(note).toContain('Source note.')
    expect(note).toContain('Our own words')
    expect(note).toContain('Not read:')
    expect(note).toContain('abstracts only')
  })
})

describe('The tutor points (source and first step)', () => {
  it('Section A: the Higgs points use the module, quote CERN and the papers as read, and the head-on sentence is changed', () => {
    const text = source('MakingNewParticlesTutor.tsx')
    for (const piece of [
      'A real new particle: the Higgs boson.',
      'only appears in about one in a billion LHC collisions',
      'higgsProductionThresholdGeV()',
      '126.0 ± 0.4 (statistical) ± 0.4 (systematic)',
      '125.3 ± 0.4 (statistical) ± 0.5 (systematic)',
      'simplified threshold, not CERN',
      'How sure are we, and what is still open.',
      '<ProtonMassPanel />',
      '<HiggsGoingFurtherA />',
      "When two beams meet head-on, their energies add",
    ]) {
      expect(text).toContain(piece)
    }
    expect(text).not.toContain('CERN says that colliders give a higher collision energy')
  })

  it('Section B: the Higgs decay point works the lifetime from the width with the module and claims it as our arithmetic; no neutron lifetime anywhere', () => {
    const text = source('MakingNewParticlesDecayTutor.tsx')
    for (const piece of ['A real decay: the Higgs boson.', 'meanLifeFromWidthSeconds', 'Our arithmetic', 'Where next?', 'Where is the star?', '<NeutronDecayPanel />', '<HiggsGoingFurtherB />']) {
      expect(text).toContain(piece)
    }
    expect(text).not.toContain('"Aberration"') // the old title gave Spacetime Geometry 7's answer away (§12)
    const all = text + source('MakingNewParticlesAddedDetail.tsx') + source('ParticleGuide.tsx')
    expect(all).not.toMatch(/880 s|15 minutes/)
  })

  it('claims nothing that was not read: no W or Z mass, no Rainville-style precision, no antiproton claim', () => {
    const all = source('MakingNewParticlesTutor.tsx') + source('MakingNewParticlesDecayTutor.tsx') + source('MakingNewParticlesAddedDetail.tsx')
    expect(all).not.toMatch(/80\.4|91\.2|91 GeV|80 GeV/)
    expect(all).not.toMatch(/Chamberlain|Segr[eè]/)
  })

  it('shows none of the new content before the explanation (§12)', () => {
    const first = [
      renderToStaticMarkup(createElement(MakingNewParticlesTutor, { energyOfMotion: SECTION_A_ENERGY_OF_MOTION, newMass: SECTION_A_NEW_MASS, predicted: 'same', ownObserverPredicted: 'same' })),
      renderToStaticMarkup(createElement(MakingNewParticlesDecayTutor, { pieceMass: SECTION_B_PIECE_MASS, passingSpeed: SECTION_B_PASSING_SPEED, predicted: 'same', passingPredicted: 'same' })),
    ].join('\n')
    for (const word of ['Higgs', 'Going further', 'Where does a proton', 'neutron becomes']) expect(first).not.toContain(word)
  })
})
