import { describe, expect, it } from 'vitest'
import { areaChange, GW250114, horizonAreaKm2, pressAreaChange } from './horizonAreaLaw'
import { AREA_LAW_CONFIDENCE, AREA_LAW_TIMELINE, areaPickerRows, pickerTotals, roundedPressRatio } from './horizonAreaGuide'

describe('Cosmic Horizons 17 (specification 18) field guide: the area picker', () => {
  const rows = areaPickerRows()
  it('has the two black holes before and the merged one after, in that order', () => {
    expect(rows.map((r) => r.id)).toEqual(['first', 'second', 'merged'])
  })
  it('takes the masses and the spin from the page\'s own data, not retyped', () => {
    expect(rows[0].steps.massSolar).toBe(GW250114.massesSolar[0])
    expect(rows[1].steps.massSolar).toBe(GW250114.massesSolar[1])
    expect(rows[2].steps.massSolar).toBe(GW250114.finalMassSolar)
    expect(rows[2].steps.spin).toBe(GW250114.finalSpin)
    expect(rows[0].steps.spin).toBe(0)
  })
  it('gives areas equal to a separate calculation of 8 pi (G M / c^2)^2 (1 + sqrt(1 - chi^2)) with G M_sun / c^2 = 1.4766 km', () => {
    const gm = 1.4766
    const area = (m: number, chi: number) => 8 * Math.PI * (gm * m) ** 2 * (1 + Math.sqrt(1 - chi * chi))
    expect(rows[0].steps.areaKm2).toBeCloseTo(area(33.6, 0), -3)
    expect(rows[1].steps.areaKm2).toBeCloseTo(area(32.2, 0), -3)
    expect(rows[2].steps.areaKm2).toBeCloseTo(area(62.7, 0.68), -3)
    expect(rows[0].steps.areaKm2).toBe(horizonAreaKm2(33.6, 0))
  })
  it('totals about 237,000 km2 before and 373,000 after, a ratio of 1.57, equal to the page\'s areaChange()', () => {
    const t = pickerTotals()
    expect(Math.round(t.beforeKm2 / 1000)).toBe(237)
    expect(Math.round(t.afterKm2 / 1000)).toBe(373)
    expect(t.ratio).toBeCloseTo(1.573, 2)
    expect(t.beforeKm2).toBeCloseTo(areaChange().beforeKm2, 6)
    expect(t.afterKm2).toBeCloseTo(areaChange().afterKm2, 6)
  })
  it('says the press ratio is 1.67 and that the spins\' upper limits lower the area before by about 1.6 percent', () => {
    expect(roundedPressRatio()).toBeCloseTo(400000 / 240000, 10)
    expect(roundedPressRatio()).toBe(pressAreaChange().ratio)
    expect(pickerTotals().spinsLowerBeforeByPercent).toBeGreaterThan(1.4)
    expect(pickerTotals().spinsLowerBeforeByPercent).toBeLessThan(1.8)
  })
  it('marks no row as the answer or the learner\'s guess', () => {
    for (const r of rows) {
      expect(Object.keys(r)).not.toContain('answer')
      expect(Object.keys(r)).not.toContain('guess')
    }
  })
})

describe('Cosmic Horizons 17 (specification 18) field guide: the confidence figures and the timeline', () => {
  it('holds the published figures: 4.4 sigma, at least 3.4, 4.61 independent, 99.999 percent, 92 percent', () => {
    expect(AREA_LAW_CONFIDENCE.mainSigma).toBe(4.4)
    expect(AREA_LAW_CONFIDENCE.everyCutAtLeastSigma).toBe(3.4)
    expect(AREA_LAW_CONFIDENCE.independentSigma).toBe(4.61)
    expect(AREA_LAW_CONFIDENCE.pressPercent).toBe(99.999)
    expect(AREA_LAW_CONFIDENCE.bosonStarPercent).toBe(92)
    expect(AREA_LAW_CONFIDENCE.independentSigma).toBeGreaterThan(AREA_LAW_CONFIDENCE.mainSigma)
    expect(AREA_LAW_CONFIDENCE.mainSigma).toBeGreaterThan(AREA_LAW_CONFIDENCE.everyCutAtLeastSigma)
  })
  it('has a timeline in date order with eight rows, each with a source and how it was read', () => {
    const keys = AREA_LAW_TIMELINE.map((e) => e.sortKey)
    expect([...keys].sort()).toEqual(keys)
    expect(AREA_LAW_TIMELINE).toHaveLength(8)
    for (const e of AREA_LAW_TIMELINE) {
      expect(e.source.length).toBeGreaterThan(2)
      expect(e.readHow.length).toBeGreaterThan(2)
    }
  })
  it('marks the catalogue row as not read', () => {
    expect(AREA_LAW_TIMELINE.find((e) => e.sortKey === '2026-05-26')!.readHow).toContain('not read')
  })
})
