import { describe, it, expect } from 'vitest'
import { CHASER_FRACTION_OF_C, SHEET_DIP_WIDTH, chaseArrowsFor, sheetDip } from './twoTheoriesDrawings'

describe('The two-minute map drawings', () => {
  it('the chaser of the guide\'s example moves at half the speed of light', () => {
    expect(CHASER_FRACTION_OF_C).toBe(0.5)
    expect(chaseArrowsFor().chaser).toBe(0.5)
  })

  it('the light arrow is the same length for the chaser as for the lamp at rest, at every chaser speed', () => {
    for (const f of [0, 0.1, 0.5, 0.9, 0.999]) {
      const a = chaseArrowsFor(f)
      expect(a.lightAtRest).toBe(1)
      expect(a.lightAsChaserMeasures).toBe(a.lightAtRest)
      expect(a.chaser).toBe(f)
    }
  })

  it('the chaser is always drawn shorter than the light, and never at or past the speed of light', () => {
    for (const f of [0, 0.5, 0.99]) expect(chaseArrowsFor(f).chaser).toBeLessThan(chaseArrowsFor(f).lightAtRest)
    for (const bad of [1, 1.5, -0.1, NaN, Infinity]) expect(() => chaseArrowsFor(bad)).toThrow(RangeError)
  })

  it('does not compute the tempting wrong answer (1 minus the chaser\'s speed)', () => {
    const keys = Object.keys(chaseArrowsFor(0.5)).sort()
    expect(keys).toEqual(['chaser', 'lightAsChaserMeasures', 'lightAtRest'])
    expect(Object.values(chaseArrowsFor(0.5))).not.toContain(0.5 - 1)
    expect(chaseArrowsFor(0.5).lightAsChaserMeasures).not.toBe(1 - 0.5)
  })

  it('the sheet is deepest under the ball, the same on both sides, and flat far away', () => {
    expect(sheetDip(0)).toBe(1)
    for (const x of [0.1, 0.35, 0.7, 1]) {
      expect(sheetDip(x)).toBeCloseTo(sheetDip(-x), 12)
      expect(sheetDip(x)).toBeLessThan(1)
      expect(sheetDip(x)).toBeGreaterThan(0)
    }
    expect(sheetDip(1)).toBeLessThan(0.01)
  })

  it('the dip gets shallower the further from the ball, smoothly', () => {
    const xs = [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.7, 0.9]
    for (let i = 1; i < xs.length; i++) expect(sheetDip(xs[i])).toBeLessThan(sheetDip(xs[i - 1]))
    expect(sheetDip(SHEET_DIP_WIDTH)).toBeCloseTo(Math.exp(-1), 12)
  })

  it('refuses a position that is not a number', () => {
    for (const bad of [NaN, Infinity, -Infinity]) expect(() => sheetDip(bad)).toThrow(RangeError)
  })

  it('is deterministic', () => {
    expect(chaseArrowsFor(0.3)).toEqual(chaseArrowsFor(0.3))
    expect(sheetDip(0.42)).toBe(sheetDip(0.42))
  })
})
