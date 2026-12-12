import { describe, expect, it } from 'vitest'
import { DUN_AONGHASA } from './blackHoleGrowth'
import {
  DUN_AONGHASA_EDDINGTON_RATIO,
  DUN_AONGHASA_RANGE_SOLAR,
  GUIDE_TIMELINE,
  RACS_J0320_35,
  REVIEW_EXAMPLE,
  dunAonghasaFactor,
  guideAges,
  guideWorkedSum,
  reviewExampleYears,
  systematicFactors,
} from './blackHoleGrowthGuide'

describe('Cosmic Horizons 23: the field guide data', () => {
  it('agrees with the published review: 100 Suns to 10^9 Suns at 10 percent takes about 0.81 billion years', () => {
    expect(reviewExampleYears() / 1e9).toBeCloseTo(REVIEW_EXAMPLE.quotedGyr, 2)
  })

  it('gives one growth time of about 50 million years at 10 percent and about 27 million at 5.7 percent', () => {
    const s = guideWorkedSum()
    expect(s.growthTimeYears / 1e6).toBeCloseTo(50.05, 1)
    expect(s.lowGrowthTimeYears / 1e6).toBeCloseTo(27.3, 1)
  })

  it('works the sum: growth times needed times one growth time is the time needed', () => {
    const s = guideWorkedSum()
    expect(s.growthTimesNeeded).toBeCloseTo(Math.log(s.targetSolar / s.seedSolar), 10)
    expect(s.neededYears).toBeCloseTo(s.growthTimesNeeded * s.growthTimeYears, 3)
    expect(s.lowNeededYears).toBeCloseTo(s.growthTimesNeeded * s.lowGrowthTimeYears, 3)
    expect(s.lowNeededYears).toBeLessThan(s.neededYears)
  })

  it('has the smallest seed that fits exactly use the time available', () => {
    const s = guideWorkedSum()
    expect(s.smallestYears).toBeCloseTo(s.availableYears, 0)
    expect(s.smallestSeedSolar).toBeGreaterThan(s.seedSolar)
  })

  it('turns the mass uncertainties into factors', () => {
    expect(dunAonghasaFactor()).toBeCloseTo(2.69, 2)
    const f = systematicFactors()
    expect(f.low).toBeCloseTo(3.16, 2)
    expect(f.high).toBeCloseTo(5.01, 2)
  })

  it('holds the Euclid abstract’s range and feeding rates, and the range brackets the reference mass', () => {
    expect(DUN_AONGHASA_RANGE_SOLAR.low / 1e6).toBeCloseTo(214, -1)
    expect(DUN_AONGHASA_RANGE_SOLAR.high / 1e6).toBeCloseTo(776, -1)
    expect(DUN_AONGHASA.massSolar).toBeGreaterThan(DUN_AONGHASA_RANGE_SOLAR.low)
    expect(DUN_AONGHASA.massSolar).toBeLessThan(DUN_AONGHASA_RANGE_SOLAR.high)
    expect(DUN_AONGHASA_EDDINGTON_RATIO.high).toBeLessThan(1)
  })

  it('puts the two objects at different ages, and the Chandra object later still', () => {
    const a = guideAges()
    expect(a.capersYears).toBeLessThan(a.dunYears)
    // The module (Planck's values) gives about 624 million years; ESA's release rounds to 630 million. They agree to within 10 million years.
    expect(Math.abs(a.dunYears - DUN_AONGHASA.esaAgeYears)).toBeLessThan(10e6)
    expect(a.dunYears).toBeLessThan(RACS_J0320_35.ageYears)
  })

  it('lists at least eight timeline rows, each with a date and a note of how its source was read', () => {
    expect(GUIDE_TIMELINE.length).toBeGreaterThanOrEqual(8)
    for (const r of GUIDE_TIMELINE) {
      expect(r.when.length).toBeGreaterThan(0)
      expect(r.how.length).toBeGreaterThan(0)
    }
  })
})
