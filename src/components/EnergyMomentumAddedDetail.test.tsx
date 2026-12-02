import { createElement } from 'react'
import { readFileSync } from 'node:fs'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import {
  SECTION_B_PASSING_SPEED,
  SECTION_B_SPEED,
  SECTION_C_PASSING_SPEED,
  SECTION_C_SPEED,
} from '../physics/energyMomentum'
import { EnergyMomentumCollisionTutor } from './EnergyMomentumCollisionTutor'
import { GoingFurtherB, GoingFurtherC, EnergyMomentumSourceNote } from './EnergyMomentumIntro'
import { EnergyMomentumReactionsTutor } from './EnergyMomentumReactionsTutor'
import { EnergyMomentumTutor } from './EnergyMomentumTutor'

// Render and source checks (no browser) for the added detail of 2 December 2026
// (docs/audit/spacetime-geometry/05-enrichment-draft-wording.md). The tutors show their explanation only after three steps, which the
// browser checks; here the text is read from the source, and the first step is rendered to check that nothing new appears early (§12).
const source = (name: string) => readFileSync(new URL(`./${name}`, import.meta.url), 'utf8')

describe('Added detail: Going further and the source note', () => {
  const b = renderToStaticMarkup(createElement(GoingFurtherB))
  const c = renderToStaticMarkup(createElement(GoingFurtherC))
  const note = renderToStaticMarkup(createElement(EnergyMomentumSourceNote))

  it('Section B lists the Durr and others abstract, opening in a new tab', () => {
    expect(b).toContain('Going further')
    expect(b).toContain('href="https://arxiv.org/abs/0906.3599"')
    expect(b).toContain('target="_blank"')
  })

  it('Section C lists the Brookhaven release, the STAR paper and the NASA Sun Fact Sheet, each in a new tab', () => {
    expect(c).toContain('href="https://www.bnl.gov/newsroom/news.php?a=119023"')
    expect(c).toContain('href="https://arxiv.org/abs/1910.12400"')
    expect(c).toContain('href="https://nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html"')
    expect((c.match(/target="_blank"/g) ?? []).length).toBe(3)
  })

  it('links no page that was not read (Anderson, Dirac, Rainville, ALPHA-g, the journal pages; section 7 of the draft)', () => {
    for (const html of [b, c]) {
      for (const unread of ['nobelprize.org', 'royalsocietypublishing', 'nature.com', 'journals.aps.org', 'science.org']) {
        expect(html).not.toContain(unread)
      }
    }
  })

  it('the source note says what is ours and that only the abstract of Durr and others was read', () => {
    expect(note).toContain('Source note.')
    expect(note).toContain('Our own words')
    expect(note).toContain('1.022 MeV')
    expect(note).toContain('abstract only')
  })
})

describe('Added detail: the tutor points', () => {
  it('Section A: the real-machine paragraph quotes Brookhaven and uses the module for its numbers', () => {
    const text = source('EnergyMomentumTutor.tsx')
    expect(text).toContain('A real machine')
    expect(text).toContain('"to 99.995% of the speed of light"')
    expect(text).toContain('speedDeficit(100)')
    expect(text).toContain('What this means.')
    expect(text).toContain('Why it matters.')
    expect(text).toContain('EnergyMomentumSourceNote')
  })

  it('Section B: the proton paragraph quotes the abstract and does not claim a Higgs share', () => {
    const text = source('EnergyMomentumCollisionTutor.tsx')
    expect(text).toContain('More than 99% of the mass of the visible universe')
    expect(text).toContain('the full text was not')
    expect(text).toContain('GoingFurtherB')
    expect(text).not.toMatch(/Higgs/)
  })

  it('Section C: four new points (real light collision, the Sun, how sure, where next) with the quotations as read', () => {
    const text = source('EnergyMomentumReactionsTutor.tsx')
    for (const piece of [
      'A real version: light colliding with light.',
      'more than 6,000 pairs of electrons and positrons',
      'clear evidence of direct, one-step creation of matter-antimatter pairs',
      'This is not quite the page',
      'The Sun, with NASA',
      'the two NASA pages differ a little',
      'How sure are we, and what is still open.',
      "don't have enough energy yet",
      'Where next?',
      'Making new particles',
      'GoingFurtherC',
    ]) {
      expect(text).toContain(piece)
    }
  })

  it('claims nothing that was not read: no Rainville precision, no Anderson or Dirac claim, no Higgs share', () => {
    const all = source('EnergyMomentumReactionsTutor.tsx') + source('EnergyMomentumCollisionTutor.tsx') + source('EnergyMomentumTutor.tsx')
    expect(all).not.toContain('4 × 10⁻⁷')
    expect(all).not.toMatch(/1 percent from Higgs/i)
    expect(all).not.toMatch(/Anderson (discovered|found|showed)/)
  })

  it('shows none of the new content before the explanation (§12): the first tutor step has no Brookhaven, RHIC, NASA or Durr', () => {
    const first = [
      renderToStaticMarkup(createElement(EnergyMomentumTutor, { kind: 'particle', speed: 0.6, passingSpeed: 0.3, predicted: 'same' })),
      renderToStaticMarkup(createElement(EnergyMomentumCollisionTutor, { speed: SECTION_B_SPEED, passingSpeed: SECTION_B_PASSING_SPEED, predicted: 'same', everydayPredicted: 'same' })),
      renderToStaticMarkup(
        createElement(EnergyMomentumReactionsTutor, { kind: 'annihilation', setting: SECTION_C_SPEED, passingSpeed: SECTION_C_PASSING_SPEED, predicted: 'less', systemMassPredicted: 'same' }),
      ),
    ].join('\n')
    for (const word of ['Brookhaven', 'RHIC', 'NASA', 'D&uuml;rr', 'Dürr', 'Going further']) {
      expect(first).not.toContain(word)
    }
  })
})
