import { describe, expect, it } from 'vitest'
import { GW250114_RINGDOWN, SECOND_TONE_SIGNIFICANCE, gw250114Ringing, ringing } from './blackHoleRingdown'
import { RINGDOWN_CONFIDENCE, RINGDOWN_TIMELINE, ringdownPickerRows, ringdownSourcesDiffer } from './blackHoleRingdownGuide'

describe('Cosmic Horizons 18 (specification 19) field guide: the pitch picker', () => {
  const rows = ringdownPickerRows()
  it('has GW250114\'s black hole, a lighter one and a heavier one, in that order', () => {
    expect(rows.map((r) => r.id)).toEqual(['gw250114', 'lighter', 'heavier'])
  })
  it('takes the mass and spin of the first from the page\'s own data and uses the same spin for all three', () => {
    expect(rows[0].ringing.massSolar).toBe(GW250114_RINGDOWN.finalMassSolar)
    rows.forEach((r) => expect(r.ringing.spin).toBe(GW250114_RINGDOWN.finalSpin))
  })
  it('gives 271 Hz and 3.76 ms for GW250114, 249 Hz and 4.10 ms at the detectors', () => {
    expect(rows[0].ringing.frequencyHz).toBeCloseTo(271.5, 0)
    expect(rows[0].ringing.dampingTimeMs).toBeCloseTo(3.76, 2)
    expect(rows[0].detectedFrequencyHz).toBeCloseTo(249.1, 0)
    expect(rows[0].detectedDampingTimeMs).toBeCloseTo(4.1, 1)
  })
  it('agrees with a separate calculation: f = (1.5251 - 1.1568 (1 - chi)^0.1292) / (2 pi G M / c^3) with G M_sun / c^3 = 4.9255 microseconds', () => {
    const f = (m: number) => (1.5251 - 1.1568 * 0.32 ** 0.1292) / (2 * Math.PI * 4.9255e-6 * m)
    expect(rows[0].ringing.frequencyHz).toBeCloseTo(f(62.7), 0)
    expect(rows[1].ringing.frequencyHz).toBeCloseTo(f(10), -1)
    expect(rows[2].ringing.frequencyHz).toBeCloseTo(f(100), 0)
  })
  it('has a lighter black hole ring higher and fade sooner, with frequency times mass fixed', () => {
    expect(rows[1].ringing.frequencyHz).toBeGreaterThan(rows[0].ringing.frequencyHz)
    expect(rows[2].ringing.frequencyHz).toBeLessThan(rows[0].ringing.frequencyHz)
    expect(rows[1].ringing.dampingTimeMs).toBeLessThan(rows[0].ringing.dampingTimeMs)
    expect(rows[1].ringing.frequencyHz * 10).toBeCloseTo(rows[2].ringing.frequencyHz * 100, 3)
    expect(rows[1].ringing.swingsToFade).toBeCloseTo(rows[2].ringing.swingsToFade, 6)
  })
  it('takes each row from ringing(), not retyped', () => {
    expect(rows[1].ringing).toEqual(ringing(10, GW250114_RINGDOWN.finalSpin))
  })
  it('has the paper\'s light-crossing time of 0.337 ms at the detectors, equal to the module\'s own value times 1 + z', () => {
    expect(rows[0].lightCrossingTimeMs * (1 + GW250114_RINGDOWN.redshift)).toBeCloseTo(RINGDOWN_CONFIDENCE.paperTMfMs, 2)
  })
})

describe('Cosmic Horizons 18 (specification 19) field guide: published figures', () => {
  it('keeps the two second-tone figures of the two versions apart, 82.5 for version 1 and 86.2 for the module', () => {
    expect(RINGDOWN_CONFIDENCE.secondToneEarlierVersion1Percent).toBe(82.5)
    expect(RINGDOWN_CONFIDENCE.secondToneEarlierPercent).toBe(86.2)
    expect(RINGDOWN_CONFIDENCE.secondToneEarlierPercent).toBe(SECOND_TONE_SIGNIFICANCE.earlierPercent)
    expect(RINGDOWN_CONFIDENCE.secondToneLaterPercent).toBe(99.9)
  })
  it('has the fit\'s published errors, 1.85 and 0.88 percent, and the paper\'s 3.5 sigma at 6 tM', () => {
    expect(RINGDOWN_CONFIDENCE.fitMaxErrorPitchPercent).toBe(1.85)
    expect(RINGDOWN_CONFIDENCE.fitMaxErrorQualityPercent).toBe(0.88)
    expect(RINGDOWN_CONFIDENCE.secondToneSigma).toBe(3.5)
    expect(RINGDOWN_CONFIDENCE.secondToneStartTM).toBe(6)
  })
  it('gives the frame difference as 1 + z: about 271 Hz in the black hole\'s frame and 249 Hz at the detectors', () => {
    const d = ringdownSourcesDiffer()
    expect(d.ratio).toBeCloseTo(1 + GW250114_RINGDOWN.redshift, 6)
    expect(d.ownFrameHz).toBe(gw250114Ringing().frequencyHz)
    expect(d.detectorHz).toBeCloseTo(249.1, 0)
  })
})

describe('Cosmic Horizons 18 (specification 19) field guide: the timeline', () => {
  it('is in date order, every row naming a source and how it was read', () => {
    const keys = RINGDOWN_TIMELINE.map((e) => e.sortKey)
    expect(keys.slice(0, 7)).toEqual([...keys.slice(0, 7)].sort())
    RINGDOWN_TIMELINE.forEach((e) => {
      expect(e.source.length).toBeGreaterThan(0)
      expect(e.readHow.length).toBeGreaterThan(0)
    })
  })
  it('states the revision from 82.5 to 86.2 and the unread published text', () => {
    const all = RINGDOWN_TIMELINE.map((e) => e.what).join(' ')
    expect(all).toContain('82.5 to 86.2')
    expect(all).toContain('published text was not read')
  })
})
