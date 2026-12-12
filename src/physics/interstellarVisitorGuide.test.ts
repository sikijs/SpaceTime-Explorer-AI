import { describe, expect, it } from 'vitest'
import { ATLAS_3I, atlasBendDegrees } from './interstellarVisitor'
import { GUIDE_TIMELINE, JPL_LATER_FIT, SPADA_FITS, discoverySpeedCheck, gasPushShareAt1Au, guideWorkedSum, orbitFitRows } from './interstellarVisitorGuide'

describe('the field guide data (Cosmic Horizons 24 in the specification, 23 for the learner)', () => {
  it('holds the page’s orbit as Spada and others’ fit with the gas push, inside its formal error', () => {
    const f = SPADA_FITS[1]
    expect(Math.abs(ATLAS_3I.eccentricity - f.eccentricity)).toBeLessThan(2e-5)
    expect(Math.abs(ATLAS_3I.closestApproachAu - f.closestApproachAu)).toBeLessThan(1e-4)
  })
  it('gives the same speeds and bend for the page’s orbit as the main module', () => {
    const s = guideWorkedSum()
    expect(s.bendDegrees).toBe(atlasBendDegrees())
    expect(s.speedFarAwayKmS).toBeCloseTo(58, 0)
    expect(s.speedAtClosestKmS).toBeCloseTo(68.3, 1)
    expect(s.escapeSpeedAtClosestKmS).toBeCloseTo(36.2, 1)
    expect(s.asymptoteAngleDegrees).toBeCloseTo(198.7, 1)
    expect(s.oumuamuaBendDegrees).toBeGreaterThan(s.borisovBendDegrees)
    expect(s.borisovBendDegrees).toBeGreaterThan(s.bendDegrees)
  })
  it('puts JPL’s later fit at a slightly lower eccentricity, with the same speeds to 0.1 km/s and a bend 0.1 degrees larger', () => {
    const [a, b] = orbitFitRows()
    expect(JPL_LATER_FIT.eccentricity).toBeLessThan(ATLAS_3I.eccentricity)
    expect(Math.abs(a.speedFarAwayKmS - b.speedFarAwayKmS)).toBeLessThan(0.1)
    expect(Math.abs(a.speedAtClosestKmS - b.speedAtClosestKmS)).toBeLessThan(0.1)
    expect(b.bendDegrees - a.bendDegrees).toBeGreaterThan(0.03)
    expect(b.bendDegrees - a.bendDegrees).toBeLessThan(0.1)
    expect(b.bendDegrees).toBeCloseTo(18.8, 1)
  })
  it('reproduces NASA’s discovery speed (61.4 km/s at 670 million km from the Sun) from the Sun’s gravity alone, and shows it is not the speed far away', () => {
    const d = discoverySpeedCheck()
    expect(d.distanceAu).toBeCloseTo(4.48, 1)
    expect(Math.abs(d.modelKmS - d.nasaKmS)).toBeLessThan(0.3)
    expect(d.nasaKmS).toBeGreaterThan(d.speedFarAwayKmS + 3)
  })
  it('puts the measured gas push at about 0.017 percent of the Sun’s pull at 1 AU', () => {
    const g = gasPushShareAt1Au()
    expect(g.sunPullAuPerDay2).toBeCloseTo(2.9591e-4, 7)
    expect(g.share * 100).toBeCloseTo(0.0167, 3)
  })
  it('lists seven timeline rows, each with a date and a note of how its source was read', () => {
    expect(GUIDE_TIMELINE).toHaveLength(7)
    for (const r of GUIDE_TIMELINE) {
      expect(r.when.length).toBeGreaterThan(0)
      expect(r.how.length).toBeGreaterThan(0)
    }
  })
})
