import { describe, expect, it } from 'vitest'
import { GUIDE_TIMELINE, PULSAR_COUNTS, STRENGTH_ROWS, WIDE_PAIR, shiftWorkedSum, widePairSum } from './pulsarTimingBackgroundGuide'
import { exampleTimingShiftSeconds } from './pulsarTimingBackground'

describe('the field guide data (Cosmic Horizons 22 in the specification, 21 for the learner)', () => {
  it('works the shift sum from the module: 2.4e-15 divided by 2 pi times 1 per year, about 12 nanoseconds', () => {
    const s = shiftWorkedSum()
    expect(s.strain).toBe(2.4e-15)
    expect(s.shiftSeconds).toBeCloseTo(exampleTimingShiftSeconds(), 20)
    expect(s.shiftSeconds).toBeCloseTo(s.strain / s.twoPiF, 20)
    expect(s.shiftNanoseconds).toBeCloseTo(12.1, 1)
    expect(s.shiftNanoseconds).toBeLessThan(s.epta.lessThanNanoseconds)
  })
  it('lists each array\'s strength as its paper states it, and the Fermi limit as an upper limit only', () => {
    expect(STRENGTH_ROWS.map((r) => r.array)).toEqual(['NANOGrav', 'EPTA', 'PPTA', 'MeerKAT', 'Fermi gamma-ray array'])
    expect(STRENGTH_ROWS[0].value).toContain('2.4 (+0.7, −0.6)')
    expect(STRENGTH_ROWS[3].value).toContain('4.8')
    expect(STRENGTH_ROWS[4].value).toContain('upper limit')
    expect(STRENGTH_ROWS[4].how).toContain('summary only')
  })
  it('lists the pulsar counts and spans for six searches', () => {
    expect(PULSAR_COUNTS.map((r) => r.pulsars)).toEqual(['67 used (68 observed)', '25', '30 (of 32)', '57', '83', '121'])
    expect(PULSAR_COUNTS[0].span).toContain('16.03')
  })
  it('has a five-row timeline in date order, each saying how it was read', () => {
    expect(GUIDE_TIMELINE.length).toBe(5)
    expect(GUIDE_TIMELINE[0].when).toBe('June 2023')
    expect(GUIDE_TIMELINE[GUIDE_TIMELINE.length - 1].when).toBe('6 December 2026')
    for (const r of GUIDE_TIMELINE) expect(r.how.length).toBeGreaterThan(10)
  })

  describe('section 7: a pair too wide to hum', () => {
    const w = widePairSum()
    it('converts 570 light-years to about 175 parsecs and compares it with the example pair', () => {
      expect(w.separationPc).toBeCloseTo(174.8, 0)
      expect(w.separationOverExample).toBeCloseTo(17480, -1)
    })
    it('gives an orbit of about 48 million years and a wave cycle of half that, for 10 million Suns each', () => {
      expect(w.orbitYears / 1e6).toBeCloseTo(48.4, 0)
      expect(w.waveCycleYears).toBeCloseTo(w.orbitYears / 2, 3)
      expect(w.waveFrequencyHz).toBeCloseTo(1.31e-15, 17)
    })
    it('puts the wave about 1.6 million times below the lowest frequency a 15-year array can pick out, and still 160,000 times below for 1 billion Suns each', () => {
      expect(w.lowestArrayFrequencyHz).toBeCloseTo(2.11e-9, 11)
      expect(w.belowLowestByFactor / 1e6).toBeCloseTo(1.61, 1)
      expect(w.heavierBelowLowestByFactor / 1e5).toBeCloseTo(1.61, 1)
      expect(w.heavierBelowLowestByFactor).toBeGreaterThan(1e5)
    })
    it('has a heavier pair circle faster (period falls as the square root of the mass)', () => {
      const a = widePairSum(1e7)
      const b = widePairSum(4e7)
      expect(b.orbitYears).toBeCloseTo(a.orbitYears / 2, 3)
      expect(b.waveFrequencyHz).toBeGreaterThan(a.waveFrequencyHz)
    })
    it('gives the example pair\'s orbit (about 2.09 years) and wave cycle (1.05 years) for comparison', () => {
      expect(w.exampleOrbitYears).toBeCloseTo(2.09, 2)
      expect(w.exampleWaveCycleYears).toBeCloseTo(1.05, 2)
    })
    it('holds NASA\'s own statements: not bound, bound only well under 100 light-years, about two billion years to spiral in', () => {
      expect(WIDE_PAIR.boundBelowLightYears).toBe(100)
      expect(WIDE_PAIR.spiralInwardBillionYears).toBe(2)
      expect(WIDE_PAIR.separationLightYears).toBeGreaterThan(WIDE_PAIR.boundBelowLightYears)
    })
  })
})
