import { describe, it, expect } from 'vitest'
import {
  BOUNDS,
  CEILINGS,
  clumpSmoothing,
  neutrinoCheckUp,
  roomGuessBand,
  timingGuessSide,
  energyDensityShare,
  heavyBeforeRelease,
  heavyRedshift,
  heavyTimeYears,
  MASS_SQUARED_GAPS,
  matterShare,
  neutrinoTemperatureKelvin,
  oscillationFloor,
  PREDICTION_TOTAL_MASS_EV,
  roomRange,
  roomUnder,
  runNeutrinoMass,
  typicalEnergyEv,
  largestLightestUnder,
  massesForLightest,
  NEUTRINO_TIMELINE,
} from './neutrinoMass'

// Tests for Cosmic Horizons Experiment 4 (docs/experiments/cosmic-horizons/04-can-the-universe-weigh-a-neutrino.md, "Required Physics Tests").
// The numbers below were worked out separately, by an independent script and by hand, so a wrong formula in the module cannot make a test pass.

const bound = (name: string) => BOUNDS.find((b) => b.name === name)!
const desiJuly2026 = bound('DESI DR2 + CMB (July 2026)').value
const desiMarch2025 = bound('DESI DR2 + CMB (March 2025)').value

describe('the neutrino temperature (test 1)', () => {
  it('is 1.945 K for a 2.725 K microwave background', () => {
    expect(neutrinoTemperatureKelvin(2.725)).toBeCloseTo(1.945, 3)
  })

  it('is (4/11)^(1/3) = 0.714 of the photon temperature', () => {
    expect(neutrinoTemperatureKelvin(1)).toBeCloseTo(0.7138, 4)
    expect(neutrinoTemperatureKelvin(10) / neutrinoTemperatureKelvin(5)).toBeCloseTo(2, 10)
  })
})

describe('the typical energy (test 2)', () => {
  it('is 5.28e-4 eV at the neutrino temperature of today', () => {
    // 3.151 x 8.617333e-5 eV/K x 1.94501 K = 5.2813e-4 eV (2.715e-4 eV per kelvin)
    expect(typicalEnergyEv(1.94501)).toBeCloseTo(5.2813e-4, 7)
  })
})

describe('when the neutrinos turn heavy (tests 3 to 5)', () => {
  it('gives the redshifts worked out by hand', () => {
    expect(heavyRedshift(0.0592 / 3)).toBeCloseTo(36.36, 1) // 0.019733 / 5.2823e-4 = 37.36
    expect(heavyRedshift(0.1 / 3)).toBeCloseTo(62.1, 1)
    expect(heavyRedshift(1)).toBeCloseTo(1892.1, 0)
  })

  it('is strictly increasing with mass', () => {
    const masses = [0.01, 0.02, 0.05, 0.1, 0.3, 1]
    for (let i = 1; i < masses.length; i += 1) {
      expect(heavyRedshift(masses[i])).toBeGreaterThan(heavyRedshift(masses[i - 1]))
    }
  })

  it("a mass of 0.576 eV turns heavy at the microwave background's redshift, lighter ones later and heavier ones earlier", () => {
    expect(Math.abs(heavyRedshift(0.576088) - 1089.8)).toBeLessThan(1)
    expect(heavyRedshift(0.4)).toBeLessThan(1089.8)
    expect(heavyRedshift(0.8)).toBeGreaterThan(1089.8)
  })

  it('takes about 75 million years for 0.0197 eV, and is strictly decreasing with mass', () => {
    // Worked out by a separate numerical integration of the matter plus dark energy universe: 75.4 million years.
    expect(heavyTimeYears(0.0592 / 3) / 1e6).toBeGreaterThan(75.4 * 0.98)
    expect(heavyTimeYears(0.0592 / 3) / 1e6).toBeLessThan(75.4 * 1.02)
    expect(heavyTimeYears(0.1 / 3) / 1e6).toBeCloseTo(34.4, 0)
    const masses = [0.01, 0.02, 0.05, 0.1, 0.3]
    for (let i = 1; i < masses.length; i += 1) {
      expect(heavyTimeYears(masses[i])).toBeLessThan(heavyTimeYears(masses[i - 1]))
    }
  })
})

describe('the neutrinos\' share of the whole energy (added at the final review)', () => {
  it('is (total / 93.14) / h^2: 0.00140 for 0.0592 eV', () => {
    // 0.0592 / 93.14 = 6.3560e-4; / 0.674^2 (= 0.454276) = 1.39915e-3
    expect(energyDensityShare(0.0592)).toBeCloseTo(1.39915e-3, 7)
  })

  it('is proportional to the total, and the matter share is it divided by the matter fraction 0.315', () => {
    expect(energyDensityShare(0.2) / energyDensityShare(0.1)).toBeCloseTo(2, 10)
    expect(matterShare(0.0592)).toBeCloseTo(energyDensityShare(0.0592) / 0.315, 12)
  })

  it('throws RangeError for a total that is not above zero', () => {
    expect(() => energyDensityShare(0)).toThrow(RangeError)
    expect(() => energyDensityShare(-0.1)).toThrow(RangeError)
  })

  it('names the predictions\' total as 0.06 eV', () => {
    expect(PREDICTION_TOTAL_MASS_EV).toBe(0.06)
    expect(heavyBeforeRelease(PREDICTION_TOTAL_MASS_EV)).toBe('after')
  })
})

describe('the matter share and the smoothing (tests 6 and 7)', () => {
  it('gives 0.44 percent at 0.0592 eV and 0.90 percent at 0.12 eV', () => {
    // 0.0592 / 93.14 / 0.674^2 / 0.315 = 0.004442
    expect(matterShare(0.0592) * 100).toBeCloseTo(0.444, 2)
    expect(matterShare(0.12) * 100).toBeCloseTo(0.900, 2)
  })

  it('is proportional to the total mass', () => {
    expect(matterShare(0.2) / matterShare(0.1)).toBeCloseTo(2, 10)
  })

  it('smooths small clumps by eight times the share (3.55 percent at 0.0592 eV)', () => {
    expect(clumpSmoothing(0.0592) * 100).toBeCloseTo(3.55, 2)
    expect(clumpSmoothing(0.3)).toBeCloseTo(8 * matterShare(0.3), 12)
    expect(clumpSmoothing(0.5) * 100).toBeCloseTo(30.0, 1)
  })

  it('refuses totals above 0.5 eV', () => {
    expect(() => clumpSmoothing(0.51)).toThrow(RangeError)
  })
})

describe('the oscillation floors (tests 8 and 13)', () => {
  // Worked by hand from NuFIT 6.0's Table 1 (the "with SK-atmospheric data" column): normal = sqrt(7.49e-5) + sqrt(2.513e-3) = 0.008654 + 0.050130 = 0.058784;
  // inverted, where the tabulated -2.484e-3 is dm32^2 (not dm31^2): sqrt(2.484e-3) + sqrt(2.484e-3 - 7.49e-5) = 0.049840 + 0.049088 = 0.098928.
  // (Before 2026-12-08 the inverted floor was computed as if the gap were dm31^2, which gave 0.1004.)
  it('are 0.0588 and 0.0989 eV', () => {
    expect(oscillationFloor('normal')).toBeCloseTo(0.0588, 4)
    expect(oscillationFloor('inverted')).toBeCloseTo(0.0989, 4)
  })

  it('has the inverted floor above the normal one, and each rounding to the value the DESI papers quote (0.059 and 0.10)', () => {
    expect(oscillationFloor('inverted')).toBeGreaterThan(oscillationFloor('normal'))
    expect(Math.abs(oscillationFloor('normal') - 0.059)).toBeLessThan(0.001)
    expect(Number(oscillationFloor('inverted').toFixed(2))).toBe(0.1)
  })

  it('are made of the two gaps and nothing else (the lightest neutrino is massless)', () => {
    // normal: 0 + sqrt(7.49e-5) + sqrt(2.513e-3) = 0.0086545 + 0.0501299
    expect(oscillationFloor('normal')).toBeCloseTo(Math.sqrt(MASS_SQUARED_GAPS.solar) + Math.sqrt(MASS_SQUARED_GAPS.atmosphericNormal), 12)
    expect(Math.sqrt(MASS_SQUARED_GAPS.solar)).toBeCloseTo(8.6545e-3, 7)
    expect(Math.sqrt(MASS_SQUARED_GAPS.atmosphericNormal)).toBeCloseTo(5.01299e-2, 6)
  })
})

describe('the room under a ceiling (tests 9 and 10)', () => {
  it('gives the ratios worked out by hand', () => {
    expect(roomUnder(0.0592, 'normal').ratio).toBeCloseTo(1.0071, 3) // 0.0592 / 0.058784
    expect(roomUnder(0.0642, 'normal').ratio).toBeCloseTo(1.0921, 3)
    expect(roomUnder(0.12, 'normal').ratio).toBeCloseTo(2.041, 2)
    expect(roomUnder(0.163, 'normal').ratio).toBeCloseTo(2.773, 2)
  })

  it('has a negative difference when the ceiling is below the floor', () => {
    expect(roomUnder(0.0565, 'normal').difference).toBeLessThan(0)
    expect(roomUnder(0.0642, 'inverted').difference).toBeLessThan(0)
    expect(roomUnder(0.0592, 'normal').difference).toBeGreaterThan(0)
  })

  it('sorts the ceilings into the three ranges', () => {
    expect(roomRange(0.0592, 'normal')).toBe('veryLittle')
    expect(roomRange(0.0642, 'normal')).toBe('veryLittle')
    expect(roomRange(0.0565, 'normal')).toBe('none')
    expect(roomRange(0.12, 'normal')).toBe('plenty')
    expect(roomRange(0.163, 'normal')).toBe('plenty')
  })

  it('has its edges at the floor and at 1.2 times the floor', () => {
    const floor = oscillationFloor('normal')
    expect(roomRange(floor * 0.999, 'normal')).toBe('none')
    expect(roomRange(floor * 1.001, 'normal')).toBe('veryLittle')
    expect(roomRange(floor * 1.199, 'normal')).toBe('veryLittle')
    expect(roomRange(floor * 1.201, 'normal')).toBe('plenty')
  })

  it('gives no room under the inverted floor for any DESI ceiling of the standard model', () => {
    expect(roomRange(desiMarch2025, 'inverted')).toBe('none')
    expect(roomRange(desiJuly2026, 'inverted')).toBe('none')
    expect(roomRange(0.0565, 'inverted')).toBe('none')
  })
})

describe('Prediction 1 (test 11)', () => {
  it('is "after" for 0.06 eV and "before" for 2 eV', () => {
    expect(heavyBeforeRelease(0.06)).toBe('after')
    expect(heavyBeforeRelease(2)).toBe('before')
  })

  it('uses the equal split of three: the answer for a total of 1 eV is "after" (0.33 eV each), but "before" if it were carried by one neutrino', () => {
    expect(heavyRedshift(1 / 3)).toBeCloseTo(630.2, 0) // 0.33333 / 5.2813e-4 = 631.2
    expect(heavyBeforeRelease(1)).toBe('after')
    expect(heavyRedshift(1)).toBeGreaterThan(1089.8)
    expect(heavyBeforeRelease(1.8)).toBe('before') // 0.6 eV each: 1 + z = 1136
  })

  it('does not depend on the split for 0.06 eV: even one neutrino carrying it all turns heavy after the release', () => {
    expect(heavyRedshift(0.06 / 3)).toBeLessThan(1089.8)
    expect(heavyRedshift(0.06)).toBeLessThan(1089.8)
    expect(heavyRedshift(0.06)).toBeCloseTo(112.6, 0)
  })
})

describe('the data (tests 12 and 14)', () => {
  it('equals the published values', () => {
    expect(bound('KATRIN (one neutrino kind)').value).toBe(0.45)
    expect(bound('Planck 2018 + BAO').value).toBe(0.12)
    expect(bound('DESI + CMB with Planck PR4').value).toBe(0.1)
    expect(desiMarch2025).toBe(0.0642)
    expect(bound('DESI DR2 + CMB, evolving dark energy').value).toBe(0.163)
    expect(bound('DESI DR2 + CMB, no Lyman-alpha full shape (July 2026)').value).toBe(0.0565)
    expect(desiJuly2026).toBe(0.0592)
    expect(bound('Planck 2018 + BAO').year).toBe(2018)
    expect(desiMarch2025).not.toBe(desiJuly2026)
    expect(bound('DESI DR2 + CMB (March 2025)').year).toBe(2025)
    expect(bound('DESI DR2 + CMB (July 2026)').year).toBe(2026)
    for (const b of BOUNDS) expect(b.source.length).toBeGreaterThan(5)
  })

  it('has the ceilings come down in date order to the floor', () => {
    const floor = oscillationFloor('normal')
    const planck = bound('Planck 2018 + BAO').value
    expect(planck).toBeGreaterThan(desiMarch2025)
    expect(desiMarch2025).toBeGreaterThan(desiJuly2026)
    expect(desiJuly2026).toBeGreaterThan(floor)
  })

  it('draws the ceilings the specification names and leaves the others for the table', () => {
    const drawn = CEILINGS.filter((b) => b.drawn).map((b) => b.value).sort()
    expect(drawn).toEqual([0.0592, 0.0642, 0.12, 0.163].sort())
    expect(bound('KATRIN (one neutrino kind)').drawn).toBe(false)
  })
})

describe('the result for a chosen total', () => {
  it('collects the numbers the results show, for 0.0592 eV', () => {
    const r = runNeutrinoMass(0.0592)
    expect(r.massEachEv).toBeCloseTo(0.019733, 6)
    expect(r.heavyRedshift).toBeCloseTo(36.36, 1)
    expect(r.heavyTiming).toBe('after')
    expect(r.timesLaterThanRelease).toBeGreaterThan(190)
    expect(r.timesLaterThanRelease).toBeLessThan(205)
    expect(r.releaseRedshift).toBe(1089.8)
    expect(r.releaseYears).toBe(380000)
    expect(r.heavyRedshiftOneNeutrino).toBeCloseTo(111.07, 1)
    expect(r.share).toBe(matterShare(0.0592))
    expect(r.smoothing).toBe(8 * r.share)
    expect(r.floors.normal).toBeCloseTo(0.0588, 4)
    expect(r.rooms.length).toBe(CEILINGS.length)
  })

  it('gives each ceiling its room under both orderings', () => {
    const r = runNeutrinoMass(0.1)
    const july = r.rooms.find((x) => x.bound.value === 0.0592)!
    expect(july.normal.range).toBe('veryLittle')
    expect(july.inverted.range).toBe('none')
    const planck = r.rooms.find((x) => x.bound.value === 0.12)!
    expect(planck.normal.range).toBe('plenty')
    expect(planck.inverted.range).toBe('plenty') // 0.12 / 0.0989 = 1.213, above the 1.2 line (it was 'veryLittle' when the floor was 0.1004, ratio 1.195)
  })
})

describe('out-of-range inputs (test 15)', () => {
  it('throws RangeError', () => {
    expect(() => neutrinoTemperatureKelvin(0)).toThrow(RangeError)
    expect(() => typicalEnergyEv(-1)).toThrow(RangeError)
    expect(() => heavyRedshift(0)).toThrow(RangeError)
    expect(() => heavyRedshift(-0.01)).toThrow(RangeError)
    expect(() => matterShare(0)).toThrow(RangeError)
    expect(() => clumpSmoothing(0.6)).toThrow(RangeError)
    expect(() => roomUnder(0, 'normal')).toThrow(RangeError)
    expect(() => oscillationFloor('sideways' as 'normal')).toThrow(RangeError)
    expect(() => heavyBeforeRelease(0)).toThrow(RangeError)
    expect(() => runNeutrinoMass(-1)).toThrow(RangeError)
    expect(() => heavyTimeYears(0.0001)).toThrow(RangeError) // below the typical energy today, so not yet matter-like
  })
})

// Audit update: numbers for the guess marks and the check-up. Expected values were worked out by hand: floor normal = sqrt(7.49e-5) + sqrt(2.513e-3) =
// 0.008655 + 0.050130 = 0.058785; floor inverted = sqrt(2.484e-3) + sqrt(2.484e-3 - 7.49e-5) = 0.049840 + 0.049088 = 0.098928 (the inverted gap is dm32^2; see the test of the floors).
describe('guess marks and check-up (audit update)', () => {
  it('gives each Prediction 2 answer its band along the eV line: 0 to the floor, floor to 1.2 floor, above', () => {
    const floor = 0.058785
    const none = roomGuessBand('none', 'normal')
    const little = roomGuessBand('veryLittle', 'normal')
    const plenty = roomGuessBand('plenty', 'normal')
    expect(none.lo).toBe(0)
    expect(none.hi).toBeCloseTo(floor, 5)
    expect(little.lo).toBeCloseTo(floor, 5)
    expect(little.hi).toBeCloseTo(floor * 1.2, 5)
    expect(plenty.lo).toBeCloseTo(0.07054, 4)
    expect(plenty.hi).toBeNull()
    expect(none.hi).toBe(little.lo)
    expect(little.hi).toBe(plenty.lo)
  })

  it('the bands agree with roomRange at their edges, for the normal and the inverted floor', () => {
    for (const ordering of ['normal', 'inverted'] as const) {
      const floor = oscillationFloor(ordering)
      expect(roomRange(floor * 0.999, ordering)).toBe('none')
      expect(roomRange(floor, ordering)).toBe('veryLittle')
      expect(roomRange(floor * 1.2, ordering)).toBe('veryLittle')
      expect(roomRange(floor * 1.201, ordering)).toBe('plenty')
      expect(roomGuessBand('plenty', ordering).lo).toBeCloseTo(floor * 1.2, 10)
    }
  })

  it('the real answer, the July 2026 ceiling against the normal floor, is in the "very little" band', () => {
    const band = roomGuessBand('veryLittle', 'normal')
    expect(desiJuly2026).toBeGreaterThanOrEqual(band.lo)
    expect(desiJuly2026).toBeLessThanOrEqual(band.hi!)
  })

  it('puts the Prediction 1 marker to the left for "before" and to the right for "after"', () => {
    expect(timingGuessSide('before')).toBe(-1)
    expect(timingGuessSide('after')).toBe(1)
  })

  it('the check-up has four rows with the ratios 1.007, 0.598, 1.092 and 2.041, and no cut-off invented', () => {
    const rows = neutrinoCheckUp()
    expect(rows).toHaveLength(4)
    expect(rows[0].floor).toBeCloseTo(0.0588, 4)
    expect(rows[0].ceiling).toBe(0.0592)
    expect(rows[0].ratio).toBeCloseTo(1.007, 3)
    expect(rows[0].reading).toBe('more')
    expect(rows[1].floor).toBeCloseTo(0.0989, 4)
    expect(rows[1].ratio).toBeCloseTo(0.598, 3) // 0.0592 / 0.098922
    expect(rows[1].reading).toBe('less')
    expect(rows[2].ratio).toBeCloseTo(1.092, 3)
    expect(rows[2].reading).toBe('more')
    expect(rows[3].ceiling).toBe(0.12)
    expect(rows[3].ratio).toBeCloseTo(2.041, 3)
    expect(rows[3].reading).toBe('more')
  })

  it('the draft numbers for the pink total at 0.1 and 0.5 eV are right: z 62.1 and 314.7, share 0.75 and 3.75 percent, smoothing 6.0 and 30.0 percent', () => {
    const a = runNeutrinoMass(0.1)
    expect(a.heavyRedshift).toBeCloseTo(62.1, 1)
    expect(a.share * 100).toBeCloseTo(0.75, 2)
    expect(a.smoothing * 100).toBeCloseTo(6.0, 1)
    const b = runNeutrinoMass(0.5)
    expect(b.heavyRedshift).toBeCloseTo(314.7, 0)
    expect(b.share * 100).toBeCloseTo(3.75, 2)
    expect(b.smoothing * 100).toBeCloseTo(30, 0)
  })

  it("DESI's limit gives z 36.4, a share of 0.44 percent and a smoothing of 3.55 percent", () => {
    const r = runNeutrinoMass(desiJuly2026)
    expect(r.heavyRedshift).toBeCloseTo(36.4, 1)
    expect(r.share * 100).toBeCloseTo(0.44, 2)
    expect(r.smoothing * 100).toBeCloseTo(3.55, 2)
  })
})

describe('the inverted floor follows NuFIT\'s definition of the gap (correction of 2026-12-08)', () => {
  it('uses the tabulated gap as dm32^2, so the lighter of the two heavy masses is sqrt(dm32^2 - dm21^2)', () => {
    const dm21 = 7.49e-5
    const dm32 = 2.484e-3
    const m2 = Math.sqrt(dm32)
    const m1 = Math.sqrt(dm32 - dm21)
    expect(oscillationFloor('inverted')).toBeCloseTo(m1 + m2, 12)
    // m2^2 - m1^2 is the solar gap dm21^2, as it must be: the two heavy masses differ by it
    expect(m2 ** 2 - m1 ** 2).toBeCloseTo(dm21, 12)
  })

  it('moves two classifications across their lines, and nothing else: Planck 0.12 eV against the inverted floor is now "plenty" (1.213), and 0.10 eV is now above the inverted floor (1.011)', () => {
    const floor = oscillationFloor('inverted')
    expect(0.12 / floor).toBeCloseTo(1.213, 3)
    expect(roomRange(0.12, 'inverted')).toBe('plenty')
    expect(0.1 / floor).toBeCloseTo(1.011, 3)
    expect(roomRange(0.1, 'inverted')).toBe('veryLittle')
    // the ceilings below 0.1 are still below it, so none has room under the inverted ordering
    for (const c of [0.0565, 0.0592, 0.0642]) expect(roomRange(c, 'inverted')).toBe('none')
  })
})

describe('the field guide numbers (re-audit)', () => {
  const dm21 = 7.49e-5
  const dm31 = 2.513e-3
  const dm32 = 2.484e-3

  it('gives, for a massless lightest neutrino, exactly the two floors', () => {
    expect(massesForLightest(0, 'normal').sum).toBeCloseTo(oscillationFloor('normal'), 12)
    expect(massesForLightest(0, 'inverted').sum).toBeCloseTo(oscillationFloor('inverted'), 12)
  })

  it('works out the three masses by hand: normal with a lightest of 0.01 eV is 0.01, 0.013225 and 0.051118 (total 0.074342); inverted is 0.050091, 0.050833 and 0.01 (total 0.110924)', () => {
    const n = massesForLightest(0.01, 'normal')
    expect([n.m1, n.m2, n.m3, n.sum].map((x) => Number(x.toFixed(6)))).toEqual([0.01, 0.013225, 0.051118, 0.074342])
    const i = massesForLightest(0.01, 'inverted')
    expect([i.m1, i.m2, i.m3, i.sum].map((x) => Number(x.toFixed(6)))).toEqual([0.050091, 0.050833, 0.01, 0.110924])
  })

  it('reproduces the mass-squared gaps at any lightest mass, in each ordering', () => {
    for (const lightest of [0, 0.003, 0.02, 0.05]) {
      const n = massesForLightest(lightest, 'normal')
      expect(n.m2 ** 2 - n.m1 ** 2).toBeCloseTo(dm21, 12)
      expect(n.m3 ** 2 - n.m1 ** 2).toBeCloseTo(dm31, 12)
      const i = massesForLightest(lightest, 'inverted')
      expect(i.m2 ** 2 - i.m3 ** 2).toBeCloseTo(dm32, 12)
      expect(i.m2 ** 2 - i.m1 ** 2).toBeCloseTo(dm21, 12)
    }
  })

  it('has the total rise with the lightest mass, and the inverted total above the normal one at the same lightest mass', () => {
    let previous = 0
    for (const lightest of [0, 0.001, 0.01, 0.05]) {
      const total = massesForLightest(lightest, 'normal').sum
      expect(total).toBeGreaterThan(previous)
      previous = total
      expect(massesForLightest(lightest, 'inverted').sum).toBeGreaterThan(total)
    }
  })

  it('refuses a negative or non-finite lightest mass and an unknown ordering', () => {
    expect(() => massesForLightest(-0.001, 'normal')).toThrow(RangeError)
    expect(() => massesForLightest(Number.NaN, 'normal')).toThrow(RangeError)
    expect(() => massesForLightest(0.01, 'sideways' as never)).toThrow(RangeError)
  })

  it('finds the largest lightest mass a ceiling allows: 0.0592 gives about 0.0004 eV and 0.0642 about 0.0042 eV (normal ordering), and the total there equals the ceiling', () => {
    expect(largestLightestUnder(0.0592, 'normal')).toBeCloseTo(0.000405, 5)
    expect(largestLightestUnder(0.0642, 'normal')).toBeCloseTo(0.004249, 5)
    for (const c of [0.0592, 0.0642, 0.12, 0.163]) expect(massesForLightest(largestLightestUnder(c, 'normal')!, 'normal').sum).toBeCloseTo(c, 9)
    expect(largestLightestUnder(0.12, 'inverted')).toBeCloseTo(0.016019, 5)
  })

  it('says null where even a massless lightest neutrino is above the ceiling: every DESI ceiling for the inverted ordering, and 0.0565 for the normal one', () => {
    for (const c of [0.0565, 0.0592, 0.0642]) expect(largestLightestUnder(c, 'inverted')).toBeNull()
    expect(largestLightestUnder(0.0565, 'normal')).toBeNull()
    expect(largestLightestUnder(oscillationFloor('normal'), 'normal')).toBeCloseTo(0, 9)
    expect(() => largestLightestUnder(0, 'normal')).toThrow(RangeError)
  })

  it('lists seven timeline events, oldest first, each with a source, and every named bound existing with its value', () => {
    const keys = NEUTRINO_TIMELINE.map((e) => e.year * 100 + e.month)
    expect(keys).toEqual([...keys].sort((a, b) => a - b))
    expect(NEUTRINO_TIMELINE).toHaveLength(7)
    for (const e of NEUTRINO_TIMELINE) {
      expect(e.source.length).toBeGreaterThan(0)
      if (e.boundName) expect(BOUNDS.some((b) => b.name === e.boundName)).toBe(true)
    }
    expect(NEUTRINO_TIMELINE.filter((e) => e.boundName).map((e) => BOUNDS.find((b) => b.name === e.boundName)!.value)).toEqual([0.12, 0.45, 0.0642, 0.0592])
  })
})
