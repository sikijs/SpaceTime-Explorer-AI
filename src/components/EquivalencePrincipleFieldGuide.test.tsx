import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { existsSync } from 'node:fs'
import { EQUIVALENCE_TEST_LADDER, EQUIVALENCE_TIMELINE, GRAVITY_SHARE_STOPS, gravityShareAtHeight } from '../physics/equivalencePrincipleExperiment'
import { EquivalencePrincipleFieldGuide, GUIDE_LINKS, formatPrecision } from './EquivalencePrincipleFieldGuide'

// Render checks only (no browser) for the field guide of the re-audit of 2026-12-12 (docs/audit/gravity-and-curved-spacetime/01-reaudit-draft-wording.md, section 8):
// nothing crashes, no "NaN" is drawn, the numbers come from the physics module, nothing the sources do not support is claimed, and the picture and links are as approved.
const clean = (html: string) => html.replace(/<!-- -->/g, '')
const guide = () => clean(renderToStaticMarkup(createElement(EquivalencePrincipleFieldGuide)))
const text = () => guide().replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')

describe('Gravity 1 field guide', () => {
  it('has the seven sections in order, and no NaN', () => {
    const html = guide()
    const titles = ['1. True or false?', '2. How much gravity is there up there?', '3. A fall on the Moon', '4. The best test: MICROSCOPE', '5. A timeline', '6. How sure are we?', '7. Where next?']
    let last = -1
    for (const t of titles) {
      const i = html.indexOf(t)
      expect(i, t).toBeGreaterThan(last)
      last = i
    }
    expect(html).not.toContain('NaN')
    expect(html).not.toContain('undefined')
  })

  it('the quiz shows three statements with True and False buttons and gives no answer before a choice', () => {
    const html = guide()
    expect((html.match(/>True</g) ?? []).length).toBe(3)
    expect((html.match(/>False</g) ?? []).length).toBe(3)
    expect(html).toContain('There is no gravity on the space station.')
    expect(html).not.toContain('You said')
    expect(html).not.toContain('strike the lunar surface simultaneously”. On the Moon')
  })

  it('the slider opens at the station with the module\'s numbers, and the table has the three lines', () => {
    const t = text()
    const station = GRAVITY_SHARE_STOPS.find((s) => s.key === 'station')!
    expect(t).toContain('Where: The space station (about 400 km up)')
    expect(t).toContain((gravityShareAtHeight(station.heightMeters) * 100).toFixed(1) + ' percent')
    expect(t).toContain('88.5 percent')
    expect(t).toContain('7.67 km/s (17,160 miles an hour)')
    expect(guide()).toContain('type="range"')
    expect(t).toContain('The two rounded differently.')
  })

  it('the slider\'s caption is in three parts and the photograph carries its credit, ID and the "no guess mark" line', () => {
    const html = guide()
    const t = text()
    for (const part of ['Look at:', 'What it means:', 'Why it matters:']) expect(t).toContain(part)
    expect(html).toContain('images/gravity-equivalence/s132e009140-nasa-iss-crew.jpg')
    expect(t).toContain('Image: NASA, NASA Image and Video Library, ID s132e009140')
    expect(t).toContain('it carries no guess mark')
    expect(existsSync('public/images/gravity-equivalence/s132e009140-nasa-iss-crew.jpg')).toBe(true)
  })

  it('the Moon section quotes NASA, shows no still, and says the date comes from the Image Library, not the Archive page', () => {
    const t = text()
    expect(t).toContain('“strike the lunar surface simultaneously”')
    expect(t).toContain('2 August 1971 (ID S71-43788)')
    expect(t).toContain('The Archive page itself gives no date')
    expect(t).toContain('likely typo')
    expect(guide().match(/<img/g)?.length).toBe(1)
  })

  it('the MICROSCOPE section gives the module\'s figures, the same-metal check, and the five months of data', () => {
    const t = text()
    expect(t).toContain('−1.5 ± 2.3 ± 1.5 parts in 10¹⁵')
    expect(t).toContain('0.0 ± 1.1 ± 2.3 parts in 10¹⁵')
    expect(t).toContain('lasted 2.5 years but gathered about 5 months')
    expect(t).toContain('a ratio of about 1.4 in 10¹⁵')
    expect(t).toContain('about 710 kilometres up')
  })

  it('the timeline lists every event of the module with its source, and does not use the "happiest thought" as an event', () => {
    const html = guide()
    for (const e of EQUIVALENCE_TIMELINE) {
      expect(html).toContain(e.what.replace(/’/g, '’'))
    }
    const t = text()
    expect(t).toContain('Not on the timeline: Einstein’s “happiest thought”')
    expect(t.split('happiest thought').length - 1).toBe(1)
  })

  it('the ladder has a row for every test, with precision written the way the module stores it', () => {
    const html = guide()
    for (const test of EQUIVALENCE_TEST_LADDER) expect(html).toContain(formatPrecision(test.precision))
    expect(formatPrecision(2.7e-15)).toBe('2.7 × 10⁻¹⁵')
    expect(formatPrecision(7.1e-14)).toBe('7.1 × 10⁻¹⁴')
    expect(formatPrecision(1e-8)).toBe('1 × 10⁻⁸')
  })

  it('"how sure" names the dissent as a disagreement about method, and what has not been tested', () => {
    const t = text()
    expect(t).toContain('a disagreement about method, not a competing result')
    expect(t).toContain('Cosmic Horizons 8')
    expect(t).toContain('As of December 2026')
  })

  it('says where it is unsure: the source note lists what was read in full, through a summary and not at all, and where sources disagree', () => {
    const t = text()
    expect(t).toContain('Source note.')
    expect(t).toContain('Read in full:')
    expect(t).toContain('Read only through a summarising tool')
    expect(t).toContain('Not read:')
    expect(t).toContain('Where sources disagree')
    expect(t).toContain('88.5 percent and about 17,160 miles an hour')
  })

  it('every link is an https address that opens in a new tab, with a few plain words on what it is', () => {
    for (const [id, link] of Object.entries(GUIDE_LINKS)) {
      expect(link.href, id).toMatch(/^https:\/\//)
      expect(link.label.length, id).toBeGreaterThan(5)
      expect(link.what.length, id).toBeGreaterThan(20)
    }
    const html = guide()
    expect(html).toContain('target="_blank"')
    expect(html).toContain('einstein-online.info')
    expect(html).toContain('cnes.fr/en/projects/microscope')
  })

  it('names no source it did not read as linked: no ESA licence page, no unread journal page, no ONERA, no APS', () => {
    const html = guide()
    for (const bad of ['onera.fr', 'aps.org', 'journals.aps.org', 'presse.cnes.fr', 'esa.int/ESA_Multimedia']) expect(html).not.toContain(bad)
  })
})
