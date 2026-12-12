import { describe, expect, it } from 'vitest'
import { MONTE_CARLO_TRIALS_2025, PUBLISHED_2025, APPROACH_SPEED_KM_S, APPROACH_SPEED_2026_PAPER_KM_S } from './localGroupCollision'
import { GAIA_DR4, GUIDE_TIMELINE, NASA_2012, SAWALA_2025, SAWALA_DR4, WU_2026, WU_DR4, fallSum, sidewaysTable } from './localGroupCollisionGuide'

describe('the field guide data (Cosmic Horizons 25 in the specification, 24 for the learner)', () => {
  it('holds the 2025 study’s own counts and the page’s module agrees with them', () => {
    expect(SAWALA_2025.fiducialSamples).toBe(50000)
    expect(MONTE_CARLO_TRIALS_2025).toBe(SAWALA_2025.fiducialSamples)
    expect(PUBLISHED_2025.fourBodyPercent).toBe(SAWALA_2025.fourBodyPercent)
    expect(PUBLISHED_2025.twoBodyPercent).toBe(SAWALA_2025.twoBodyPercent)
  })
  it('has the satellites push the odds in opposite directions from the two-body 44 percent', () => {
    expect(SAWALA_2025.withM33Percent).toBeGreaterThan(SAWALA_2025.twoBodyPercent)
    expect(SAWALA_2025.withLmcPercent).toBeLessThan(SAWALA_2025.twoBodyPercent)
    expect(SAWALA_2025.fourBodyPercent).toBeGreaterThan(SAWALA_2025.withLmcPercent)
    expect(SAWALA_2025.fourBodyPercent).toBeLessThan(SAWALA_2025.withM33Percent)
  })
  it('has the 2026 range as an input range around the 90 percent, widening with the sigma', () => {
    expect(WU_2026.rangePercent.twoSigma[0]).toBe(64.7)
    expect(WU_2026.rangePercent.oneSigma[0]).toBeGreaterThan(WU_2026.rangePercent.twoSigma[0])
    expect(WU_2026.rangePercent.threeSigma[0]).toBeLessThan(WU_2026.rangePercent.twoSigma[0])
    expect(WU_2026.mergerPercent).toBeGreaterThan(WU_2026.rangePercent.twoSigma[0])
  })
  it('holds the two Data Release 4 papers’ numbers as read, and the speeds differ by nearly a factor of ten', () => {
    expect(WU_DR4.transverseKmS).toBe(19.4)
    expect(WU_DR4.mergerPercent).toBeGreaterThan(WU_DR4.rangePercent[0])
    expect(WU_DR4.mergerPercent).toBeLessThan(WU_DR4.rangePercent[1])
    expect(SAWALA_DR4.transverseKmS / WU_DR4.transverseKmS).toBeCloseTo(9.3, 1)
    expect(GAIA_DR4.months).toBeGreaterThan(GAIA_DR4.previousMonths)
  })
  it('gives the page’s two-body first passes for the five trial speeds: about 12 kpc at 19.4, 20 at 26, 66.5 at 46.7, 183 at 76, and an unbound pass at 181', () => {
    const t = sidewaysTable()
    expect(t.map((r) => r.sidewaysKmS)).toEqual([19.4, 26, 46.7, 76, 181])
    expect(t[0].firstPassKpc).toBeLessThan(20)
    expect(t[0].firstPassKpc).toBeGreaterThan(5)
    expect(t[1].firstPassKpc).toBeCloseTo(20.06, 1)
    expect(t[2].firstPassKpc).toBeCloseTo(66.5, 1)
    expect(t[3].firstPassKpc).toBeCloseTo(183.2, 1)
    expect(t[3].bound).toBe(true)
    expect(t[4].bound).toBe(false)
    expect(t[4].firstPassKpc).toBeGreaterThan(t[3].firstPassKpc)
    for (let i = 1; i < t.length; i++) expect(t[i].firstPassKpc).toBeGreaterThan(t[i - 1].firstPassKpc)
  })
  it('gives the straight fall as 3.8 Gyr against 6.8 for a constant speed, and the speed above which the pair is not bound', () => {
    const f = fallSum()
    expect(f.straightFallGyr).toBeCloseTo(3.81, 2)
    expect(f.constantSpeedGyr).toBeCloseTo(6.83, 2)
    expect(f.unboundAboveKmS).toBeGreaterThan(76)
    expect(f.unboundAboveKmS).toBeLessThan(181)
    expect(f.firstPass2026Kpc).toBeCloseTo(66.5, 1)
  })
  it('keeps 109 km/s and records that the 2026 paper says about 110', () => {
    expect(APPROACH_SPEED_KM_S).toBe(109)
    expect(APPROACH_SPEED_2026_PAPER_KM_S).toBe(110)
  })
  it('holds NASA’s 2012 forecast: an encounter in four billion years and a merger around six', () => {
    expect(NASA_2012.encounterGyr).toBe(4)
    expect(NASA_2012.mergeGyr).toBeGreaterThan(NASA_2012.encounterGyr)
  })
  it('lists seven timeline rows, each with a date and a note of how it was read', () => {
    expect(GUIDE_TIMELINE).toHaveLength(7)
    for (const r of GUIDE_TIMELINE) {
      expect(r.when.length).toBeGreaterThan(0)
      expect(r.how.length).toBeGreaterThan(0)
    }
  })
})
