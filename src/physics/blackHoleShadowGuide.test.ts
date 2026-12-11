import { describe, expect, it } from 'vitest'
import { GUIDE_TIMELINE, PHOTON_RING_SCALE, RING_SCALE_M87, gravitationalAngleMicroarcsec, ringToShadowSum, sourceDifferences } from './blackHoleShadowGuide'
import { M87_STAR, SGR_A_STAR, realShadowMicroarcsec } from './blackHoleShadow'

describe('the field guide data (Cosmic Horizons 21 in the specification, 20 for the learner)', () => {
  it('gets GM/(Dc^2) from the shadow: the shadow is 6 sqrt(3) times it', () => {
    expect(gravitationalAngleMicroarcsec(M87_STAR) * 6 * Math.sqrt(3)).toBeCloseTo(realShadowMicroarcsec(M87_STAR), 9)
    expect(gravitationalAngleMicroarcsec(M87_STAR)).toBeCloseTo(3.82, 2)
    expect(gravitationalAngleMicroarcsec(SGR_A_STAR)).toBeCloseTo(4.84, 2)
  })
  it('works the ring-to-shadow sum for M87*: 43.9 / 11 is about 4.0, against 3.8 from mass and distance and 3.8 in the paper', () => {
    const s = ringToShadowSum()
    expect(s.ring).toBe(43.9)
    expect(s.scale).toBe(11)
    expect(s.fromRing).toBeCloseTo(3.99, 2)
    expect(s.fromMass).toBeCloseTo(3.82, 2)
    expect(s.paper).toEqual({ value: 3.8, uncertainty: 0.4 })
    expect(Math.abs(s.fromRing - s.paper.value)).toBeLessThan(s.paper.uncertainty)
  })
  it('holds the paper\'s scaling ranges as published, with the thinnest ring of light below', () => {
    expect(RING_SCALE_M87).toEqual({ low: 10.7, high: 11.5, typical: 11 })
    expect(PHOTON_RING_SCALE).toEqual({ low: 9.6, high: 10.4 })
    expect(PHOTON_RING_SCALE.high).toBeLessThan(RING_SCALE_M87.low)
  })
  it('lists four differences between sources, with this page\'s own numbers read from the module', () => {
    const rows = sourceDifferences()
    expect(rows.map((r) => r.id)).toEqual(['horizon', 'baseline', 'resolution', 'predicted'])
    expect(rows[0].other).toContain('2.60 times')
    expect(rows[1].other).toContain('10,700')
    expect(rows[2].other).toContain('25')
    expect(rows[3].other).toContain('39.7')
    expect(rows[3].one).toContain('37.6')
  })
  it('has a timeline in date order, each row saying how it was read', () => {
    expect(GUIDE_TIMELINE.length).toBe(7)
    for (const row of GUIDE_TIMELINE) {
      expect(row.how.length).toBeGreaterThan(10)
    }
    expect(GUIDE_TIMELINE[0].when).toBe('2017')
    expect(GUIDE_TIMELINE[GUIDE_TIMELINE.length - 1].when).toBe('November 2026')
  })
})
