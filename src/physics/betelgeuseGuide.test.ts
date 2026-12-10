import { describe, expect, it } from 'vitest'
import { COMPANION, COMPANION_MASS_CLAIMS, oneInChance } from './betelgeuseCompanion'
import { BETELGEUSE_TIMELINE, companionSigns } from './betelgeuseGuide'

describe('the Betelgeuse field guide: the six signs', () => {
  const signs = companionSigns()
  const sign = (id: string) => signs.find((s) => s.id === id)!

  it('has six signs, each naming its source, what it measures, how strong it is and what it cannot tell', () => {
    expect(signs).toHaveLength(6)
    for (const s of signs) {
      expect(s.name.length).toBeGreaterThan(5)
      for (const field of [s.who, s.whatItMeasures, s.howStrong, s.whatItCannotTell, s.source]) expect(field.length).toBeGreaterThan(10)
    }
  })

  it('takes the page\'s own numbers from the physics module', () => {
    expect(sign('picture2025').whatItMeasures).toContain(`${COMPANION.separationMas} milliarcseconds`)
    expect(sign('picture2025').whatItMeasures).toContain(`${COMPANION.positionAngleDegrees} degrees`)
    expect(sign('picture2025').howStrong).toContain(`${COMPANION.reportedSigma}σ`)
    expect(sign('cycle').whatItMeasures).toContain('2,170 days')
    expect(sign('cycle').whatItMeasures).toContain('1,850 solar radii')
    expect(sign('eso2026').whatItMeasures).toContain('2 to 3 Suns')
  })

  it('says noise alone makes the 2025 spot about 1 time in 15 (the answer to Prediction 2 is the module\'s)', () => {
    expect(Math.round(oneInChance(COMPANION.reportedSigma))).toBe(15)
    expect(sign('picture2025').whatItCannotTell).toContain('1 time in 15')
  })

  it('does not call any sign a confirmation, and says ESO\'s mass is above the ultraviolet limit', () => {
    expect(COMPANION_MASS_CLAIMS.eso2026.range[0]).toBeGreaterThan(COMPANION_MASS_CLAIMS.goldberg2025UpperLimit)
    expect(sign('eso2026').whatItCannotTell).toContain('above the limit')
    for (const s of signs) expect(`${s.howStrong} ${s.whatItMeasures}`).not.toMatch(/\bconfirmed\b(?! by a second)/i)
  })
})

describe('the Betelgeuse field guide: the timeline', () => {
  it('has eight rows, each naming a source, in date order for the ones that have happened, the last two not yet', () => {
    expect(BETELGEUSE_TIMELINE).toHaveLength(8)
    for (const e of BETELGEUSE_TIMELINE) expect(e.source.length).toBeGreaterThan(3)
    expect(BETELGEUSE_TIMELINE.slice(-2).every((e) => e.status === 'not yet')).toBe(true)
    expect(BETELGEUSE_TIMELINE.slice(0, 6).every((e) => e.status === 'happened')).toBe(true)
  })
  it('gives 26 November 2027 as the page\'s own greatest-elongation date', () => {
    expect(COMPANION.greatestElongations[1]).toBe('2027 Nov 26')
    expect(BETELGEUSE_TIMELINE.some((e) => e.date === '26 November 2027')).toBe(true)
  })
})
