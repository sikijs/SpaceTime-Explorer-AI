import { describe, expect, it } from 'vitest'
import { GUIDE_TIMELINE, PULSAR_COUNTS, STRENGTH_ROWS, shiftWorkedSum } from './pulsarTimingBackgroundGuide'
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
})
