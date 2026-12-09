import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import {
  ALPHA_2023,
  ANTIMATTER_TIMELINE,
  GUIDE_GIVE_OR_TAKES,
  guidePrecisionRows,
  PAPER_CHANCE_REPULSIVE_BELOW,
  antimatterCheckUp,
  antimatterDrawingReference,
  antimatterDrawingValues,
  combinedUncertainty,
  compatibility,
  fallDistance,
  DRAWING_SCALES,
  fallsUpAnswer,
  FALLS_UP_RATIO,
  G_EARTH,
  LIKE_MATTER_RATIO,
  NO_GRAVITY_RATIO,
  PAPER_CHANCE_NO_GRAVITY,
  readingAnswer,
  runAntimatterGravity,
  sigmaNeeded,
  sigmasFrom,
  timeToFall,
  TRAP_LENGTH_M,
  twoSidedChance,
  upOrDown,
} from './antimatterGravity'

// Tests for Cosmic Horizons Experiment 8 (docs/experiments/cosmic-horizons/08-does-antimatter-fall-down.md, "Required Physics Tests").
// The expected values are worked out by hand with g = 9.81 m/s^2, so a wrong formula in the module cannot make a test pass. For example, in one
// second a ratio of 1 falls 0.5 x 1 x 9.81 x 1^2 = 4.905 m, and a ratio of 0.75 falls 0.5 x 0.75 x 9.81 = 3.67875 m. The time to fall 0.256 m at
// ratio 1 is sqrt(2 x 0.256 / 9.81) = sqrt(0.052192) = 0.22845 s, and at 0.75 it is sqrt(0.512 / 7.3575) = sqrt(0.069589) = 0.26380 s. The combined
// uncertainty is sqrt(0.13^2 + 0.16^2) = sqrt(0.0169 + 0.0256) = sqrt(0.0425) = 0.20616, and (1 - 0.75) / 0.20616 = 1.2126, 0.75 / 0.20616 = 3.638,
// 1.75 / 0.20616 = 8.488.

const SIGMA = 0.2062 // the combined uncertainty, as the specification writes it

describe('the distance fallen (test 1)', () => {
  it('is 4.905 m for ratio 1, 3.679 m for 0.75, 0 for ratio 0 and -4.905 m for ratio -1, in one second', () => {
    expect(fallDistance(1, 1)).toBeCloseTo(4.905, 3)
    expect(fallDistance(0.75, 1)).toBeCloseTo(3.67875, 4)
    expect(fallDistance(0, 1)).toBe(0)
    expect(fallDistance(-1, 1)).toBeCloseTo(-4.905, 3)
  })
  it('grows as the square of the time and in proportion to the ratio', () => {
    expect(fallDistance(1, 2)).toBeCloseTo(4 * fallDistance(1, 1), 9)
    expect(fallDistance(0.5, 3)).toBeCloseTo(0.5 * fallDistance(1, 3), 9)
    expect(fallDistance(1, 0)).toBe(0)
  })
})

describe('the time to fall a height (test 2)', () => {
  it('is 0.2285 s for ratio 1 and 0.2638 s for 0.75, over the trap length', () => {
    expect(timeToFall(1, TRAP_LENGTH_M)).toBeCloseTo(0.22845, 4)
    expect(timeToFall(0.75, TRAP_LENGTH_M)).toBeCloseTo(0.2638, 4)
  })
  it('is null when the ratio is zero or negative (it does not fall)', () => {
    expect(timeToFall(0, 0.256)).toBeNull()
    expect(timeToFall(-1, 0.256)).toBeNull()
  })
  it('falls as 1 over the square root of the ratio, and fits the distance formula', () => {
    expect(timeToFall(0.25, 1)! / timeToFall(1, 1)!).toBeCloseTo(2, 9)
    const t = timeToFall(0.6, 0.5)!
    expect(fallDistance(0.6, t)).toBeCloseTo(0.5, 9)
  })
})

describe('the combined uncertainty (test 3)', () => {
  it('is 0.2062 for 0.13 and 0.16', () => {
    expect(combinedUncertainty(0.13, 0.16)).toBeCloseTo(0.2062, 4)
  })
  it('is at least the larger of the two, and equals one when the other is zero', () => {
    expect(combinedUncertainty(0.13, 0.16)).toBeGreaterThanOrEqual(0.16)
    expect(combinedUncertainty(0.3, 0)).toBeCloseTo(0.3, 12)
    expect(combinedUncertainty(0, 0.3)).toBeCloseTo(0.3, 12)
  })
})

describe('the sigma from a possibility (tests 4 and 5)', () => {
  it('is 1.21 from 1, 3.64 from 0 and 8.49 from -1 for 0.75 with 0.2062', () => {
    expect(sigmasFrom(0.75, SIGMA, 1)).toBeCloseTo(1.2124, 2)
    expect(sigmasFrom(0.75, SIGMA, 0)).toBeCloseTo(3.6372, 2)
    expect(sigmasFrom(0.75, SIGMA, -1)).toBeCloseTo(8.4869, 2)
  })
  it('is symmetric, and doubles when the uncertainty halves', () => {
    expect(sigmasFrom(0.75, SIGMA, 1)).toBeCloseTo(sigmasFrom(1, SIGMA, 0.75), 12)
    expect(sigmasFrom(0.75, SIGMA / 2, 1)).toBeCloseTo(2 * sigmasFrom(0.75, SIGMA, 1), 9)
  })
  it('is 2.5 from 1 for 0.75 with an uncertainty of 0.10', () => {
    expect(sigmasFrom(0.75, 0.1, 1)).toBeCloseTo(2.5, 9)
  })
})

describe('the compatibility edges (test 6)', () => {
  it('is compatible below 2, borderline from 2 to below 3, disfavoured from 3 to below 5 and ruled out from 5', () => {
    expect(compatibility(0)).toBe('compatible')
    expect(compatibility(1.99)).toBe('compatible')
    expect(compatibility(2)).toBe('borderline')
    expect(compatibility(2.99)).toBe('borderline')
    expect(compatibility(3)).toBe('disfavoured')
    expect(compatibility(4.99)).toBe('disfavoured')
    expect(compatibility(5)).toBe('ruledOut')
    expect(compatibility(100)).toBe('ruledOut')
  })
  it('gives compatible, disfavoured and ruled out for 1, 0 and -1 with the published value', () => {
    expect(compatibility(sigmasFrom(0.75, SIGMA, 1))).toBe('compatible')
    expect(compatibility(sigmasFrom(0.75, SIGMA, 0))).toBe('disfavoured')
    expect(compatibility(sigmasFrom(0.75, SIGMA, -1))).toBe('ruledOut')
  })
})

describe('the precision a test needs (test 7)', () => {
  it('is 0.00333 for a difference of 0.01 at 3 sigma, and 0.04 for 0.2 at 5 sigma', () => {
    expect(sigmaNeeded(0.01, 3)).toBeCloseTo(0.003333, 5)
    expect(sigmaNeeded(0.2, 5)).toBeCloseTo(0.04, 9)
  })
  it('is proportional to the difference and inversely proportional to the sigma', () => {
    expect(sigmaNeeded(0.2, 3)).toBeCloseTo(2 * sigmaNeeded(0.1, 3), 12)
    expect(sigmaNeeded(0.1, 6)).toBeCloseTo(sigmaNeeded(0.1, 3) / 2, 12)
  })
})

describe('up or down (test 8)', () => {
  it('is down for 1, stays for 0 and up for a negative ratio', () => {
    expect(upOrDown(1)).toBe('down')
    expect(upOrDown(0.001)).toBe('down')
    expect(upOrDown(0)).toBe('stays')
    expect(upOrDown(-0.2)).toBe('up')
  })
})

describe('the published data (test 9)', () => {
  it('matches the specification, so that a typing error is caught', () => {
    expect(ALPHA_2023.ratio).toBe(0.75)
    expect(ALPHA_2023.statSys).toBe(0.13)
    expect(ALPHA_2023.simulation).toBe(0.16)
    expect(G_EARTH).toBe(9.81)
    expect(TRAP_LENGTH_M).toBe(0.256)
    expect(ALPHA_2023.source).toContain('Nature 621')
  })
})

describe('the answers to the predictions', () => {
  it('Prediction 1: falling up is ruled out; Prediction 2: the measurement cannot tell a slower fall', () => {
    expect(fallsUpAnswer()).toBe('ruledOut')
    expect(readingAnswer()).toBe('cannotTell')
  })
})

describe('the learner\'s own numbers', () => {
  it('collects the fall, the sigma and the precision for a ratio, an error bar and a difference', () => {
    const r = runAntimatterGravity(0.75, SIGMA, 0.01)
    expect(r.distanceInOneSecond).toBeCloseTo(3.67875, 4)
    expect(r.timeToFallTrap).toBeCloseTo(0.2638, 4)
    expect(r.direction).toBe('down')
    expect(r.sigmasFromMatter).toBeCloseTo(1.2124, 2)
    expect(r.verdictMatter).toBe('compatible')
    expect(r.verdictNoGravity).toBe('disfavoured')
    expect(r.verdictFallingUp).toBe('ruledOut')
    expect(r.sigmaNeededAt3).toBeCloseTo(0.003333, 5)
    expect(r.sigmaNeededAt5).toBeCloseTo(0.002, 9)
  })
  it('reads a smaller error bar as a bigger number of sigma, and a rising ratio as null time', () => {
    const r = runAntimatterGravity(-1, 0.1, 0.2)
    expect(r.sigmasFromMatter).toBeCloseTo(2.5, 9)
    expect(r.verdictMatter).toBe('borderline')
    expect(r.timeToFallTrap).toBeNull()
    expect(r.direction).toBe('up')
    expect(r.distanceInOneSecond).toBeCloseTo(-4.905, 3)
  })
})

describe('out-of-range input (test 10)', () => {
  it('throws a RangeError', () => {
    expect(() => fallDistance(1, -1)).toThrow(RangeError)
    expect(() => fallDistance(Number.NaN, 1)).toThrow(RangeError)
    expect(() => timeToFall(1, 0)).toThrow(RangeError)
    expect(() => timeToFall(1, -2)).toThrow(RangeError)
    expect(() => combinedUncertainty(-0.1, 0.2)).toThrow(RangeError)
    expect(() => sigmasFrom(0.75, 0, 1)).toThrow(RangeError)
    expect(() => sigmasFrom(0.75, -0.1, 1)).toThrow(RangeError)
    expect(() => compatibility(-1)).toThrow(RangeError)
    expect(() => sigmaNeeded(0, 3)).toThrow(RangeError)
    expect(() => sigmaNeeded(0.1, 0)).toThrow(RangeError)
    expect(() => upOrDown(Number.POSITIVE_INFINITY)).toThrow(RangeError)
    expect(() => runAntimatterGravity(1, 0, 0.1)).toThrow(RangeError)
  })
})

describe('the chance from a bell curve (added in Step 5)', () => {
  // The reference values come from Python's math.erfc(z / sqrt 2), not from this module.
  it('is 1 at 0 sigma and falls as the number of sigma grows', () => {
    expect(twoSidedChance(0)).toBeCloseTo(1, 7)
    expect(twoSidedChance(1)).toBeGreaterThan(twoSidedChance(2))
    expect(twoSidedChance(2)).toBeGreaterThan(twoSidedChance(5))
  })
  it('matches the reference values, including the far tail', () => {
    const rel = (value: number, reference: number) => Math.abs(value - reference) / reference
    expect(rel(twoSidedChance(1.2126), 0.2252827889)).toBeLessThan(1e-5)
    expect(rel(twoSidedChance(1.96), 0.0499957903)).toBeLessThan(1e-5)
    expect(rel(twoSidedChance(3), 0.002699796063)).toBeLessThan(1e-5)
    expect(rel(twoSidedChance(3.638), 0.0002747634252)).toBeLessThan(1e-5)
    expect(rel(twoSidedChance(5), 5.733031438e-7)).toBeLessThan(1e-5)
    expect(rel(twoSidedChance(8.488), 2.102235705e-17)).toBeLessThan(1e-5)
  })
  it('throws a RangeError for a negative or non-finite number of sigma', () => {
    expect(() => twoSidedChance(-1)).toThrow(RangeError)
    expect(() => twoSidedChance(Number.NaN)).toThrow(RangeError)
  })
})

describe('the module stands alone (test 11)', () => {
  it('imports nothing from the other experiments\' physics modules', () => {
    const source = readFileSync(new URL('./antimatterGravity.ts', import.meta.url), 'utf8')
    expect(source).not.toMatch(/^import /m)
  })
})

describe('audit update: the guess marks, the check-up and Part 2 drawing', () => {
  it('the possibilities the two predictions are about are -1 and 1, and their answers come from the verdicts at those possibilities', () => {
    expect(FALLS_UP_RATIO).toBe(-1)
    expect(LIKE_MATTER_RATIO).toBe(1)
    expect(NO_GRAVITY_RATIO).toBe(0)
    const combined = combinedUncertainty(ALPHA_2023.statSys, ALPHA_2023.simulation)
    expect(compatibility(sigmasFrom(ALPHA_2023.ratio, combined, FALLS_UP_RATIO))).toBe('ruledOut')
    expect(fallsUpAnswer()).toBe('ruledOut')
    expect(compatibility(sigmasFrom(ALPHA_2023.ratio, combined, LIKE_MATTER_RATIO))).toBe('compatible')
    expect(readingAnswer()).toBe('cannotTell')
  })
  it('the check-up has four rows: 0.75 is less than 1, more than 0 and more than -1, at 1.2, 3.6 and 8.5 sigma, and the chance for no gravity is below the paper\'s', () => {
    const rows = antimatterCheckUp()
    expect(rows).toHaveLength(4)
    expect(rows[0]).toMatchObject({ expected: 1, found: 0.75, reading: 'less', verdict: 'compatible' })
    expect(rows[0].sigmas).toBeCloseTo(0.25 / Math.sqrt(0.13 ** 2 + 0.16 ** 2), 10)
    expect(rows[0].sigmas).toBeCloseTo(1.21, 2)
    expect(rows[1]).toMatchObject({ expected: 0, found: 0.75, reading: 'more', verdict: 'disfavoured' })
    expect(rows[1].sigmas).toBeCloseTo(3.64, 2)
    expect(rows[2]).toMatchObject({ expected: -1, found: 0.75, reading: 'more', verdict: 'ruledOut' })
    expect(rows[2].sigmas).toBeCloseTo(8.49, 2)
    expect(rows[3].expected).toBe(PAPER_CHANCE_NO_GRAVITY)
    expect(rows[3].expected).toBe(2.9e-4)
    expect(rows[3].found).toBeCloseTo(twoSidedChance(rows[1].sigmas as number), 15)
    expect(rows[3].reading).toBe(rows[3].found > 2.9e-4 ? 'more' : 'less')
  })
  it('Part 2\'s drawing: the values match the run, the references are ordinary matter\'s 4.905 m, ALPHA\'s own sigma and its 0.205 error bar, and every control setting fits the scales', () => {
    const ref = antimatterDrawingReference(1)
    expect(ref.distanceInOneSecond).toBeCloseTo(4.905, 10)
    expect(ref.sigmas).toBeCloseTo(1.21, 2)
    expect(ref.errorBarNeeded).toBeCloseTo(Math.sqrt(0.13 ** 2 + 0.16 ** 2), 12)
    const v = antimatterDrawingValues(0.75, 0.205, 1, 0.2, 3)
    expect(v.distanceInOneSecond).toBeCloseTo(0.5 * 0.75 * 9.81, 10)
    expect(v.errorBarNeeded).toBeCloseTo(0.2 / 3, 12)
    for (const ratio of [-1.5, 0, 2]) {
      for (const sigma of [0.01, 0.205, 0.5]) {
        for (const possibility of [-1, 0, 1]) {
          for (const [difference, n] of [[0.01, 5], [0.5, 3]]) {
            const d = antimatterDrawingValues(ratio, sigma, possibility, difference, n)
            expect(d.distanceInOneSecond).toBeGreaterThanOrEqual(DRAWING_SCALES.distanceM.min)
            expect(d.distanceInOneSecond).toBeLessThanOrEqual(DRAWING_SCALES.distanceM.max)
            expect(d.sigmas).toBeGreaterThanOrEqual(DRAWING_SCALES.sigmas.min)
            expect(d.sigmas).toBeLessThanOrEqual(DRAWING_SCALES.sigmas.max)
            expect(d.errorBarNeeded).toBeGreaterThanOrEqual(DRAWING_SCALES.errorBar.min)
            expect(d.errorBarNeeded).toBeLessThanOrEqual(DRAWING_SCALES.errorBar.max)
          }
        }
      }
    }
  })
})

// Re-audit: the field guide's numbers.
describe('the guide precision rows', () => {
  const rows = guidePrecisionRows()
  it('has the page\'s own combined give or take first (0.206), then 0.1, 0.01 and one part in 100,000', () => {
    expect(rows[0].sigma).toBeCloseTo(0.206, 3)
    expect(rows.slice(1).map((r) => r.sigma)).toEqual([0.1, 0.01, 0.00001])
  })
  it('agrees with sigmasFrom and by hand: 0.25 / 0.206 = 1.21 sigma from 1; 0.75 / 0.206 = 3.6 sigma from 0; 1.75 / 0.206 = 8.5 sigma from -1', () => {
    expect(rows[0].sigmasFromMatter).toBeCloseTo(sigmasFrom(0.75, rows[0].sigma, 1), 12)
    expect(rows[0].sigmasFromMatter).toBeCloseTo(1.21, 2)
    expect(rows[0].sigmasFromNone).toBeCloseTo(3.64, 2)
    expect(rows[0].sigmasFromUp).toBeCloseTo(8.5, 1)
  })
  it('a smaller give or take puts every possibility further away (by hand at 0.01: 25, 75 and 175 sigma)', () => {
    expect(rows[2].sigmasFromMatter).toBeCloseTo(25, 6)
    expect(rows[2].sigmasFromNone).toBeCloseTo(75, 6)
    expect(rows[2].sigmasFromUp).toBeCloseTo(175, 6)
    for (let i = 1; i < rows.length; i++) expect(rows[i].sigmasFromMatter).toBeGreaterThan(rows[i - 1].sigmasFromMatter)
  })
  it('is built from the same list the guide shows, and the paper\'s bound is tiny', () => {
    expect(rows.length).toBe(GUIDE_GIVE_OR_TAKES.length)
    expect(PAPER_CHANCE_REPULSIVE_BELOW).toBeLessThan(1e-14)
  })
})

describe('the guide timeline', () => {
  it('is in date order, oldest first, and every event names a source', () => {
    const t = ANTIMATTER_TIMELINE.map((e) => e.year * 100 + e.month)
    expect([...t].sort((a, b) => a - b)).toEqual(t)
    for (const e of ANTIMATTER_TIMELINE) expect(e.source.length).toBeGreaterThan(0)
  })
  it('marks only the restart from 2028 as planned, and states the 2023 value the page uses', () => {
    expect(ANTIMATTER_TIMELINE.filter((e) => e.planned).map((e) => e.year)).toEqual([2028])
    expect(ANTIMATTER_TIMELINE.find((e) => e.year === 2023)?.what).toContain('(0.75 ± 0.13 ± 0.16) g')
  })
  it('does not call the May 2026 result a gravity result and says the 2024 repeat has no separate paper', () => {
    expect(ANTIMATTER_TIMELINE.find((e) => e.year === 2026 && e.month === 5)?.what).toContain('not a gravity result')
    expect(ANTIMATTER_TIMELINE.find((e) => e.year === 2024)?.what).toContain('no separate paper')
  })
})
