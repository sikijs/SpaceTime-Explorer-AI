import { describe, expect, it } from 'vitest'
import { whiteDwarfRadiusKm } from './blackHoleFormationExperiment'
import { lightYears, pickerRows, shellWorkedMoment, WHITE_DWARF_TIMELINE } from './whiteDwarfGuide'

describe('Cosmic Horizons 14 field guide: the mass picker', () => {
  const rows = pickerRows()
  const byId = (id: string) => rows.find((r) => r.id === id)!

  it('has seven rows in the drafted order', () => {
    expect(rows.map((r) => r.id)).toEqual(['typical', 'analysis-core', 'simulation', 'analysis-2026', 'heavier', 'near-limit', 'limit'])
  })
  it('takes every radius from the Black Holes 9 function', () => {
    for (const r of rows.filter((x) => x.radiusKm !== null)) expect(r.radiusKm).toBe(whiteDwarfRadiusKm(r.massSolar))
  })
  it('gives the drafted radii: 8,970, 5,660, 5,220, 3,980 and 1,560 km for 0.6, 1.0, 1.055, 1.2 and 1.4', () => {
    expect(Math.round(byId('typical').radiusKm! / 10) * 10).toBe(8970)
    expect(Math.round(byId('analysis-core').radiusKm! / 10) * 10).toBe(5660)
    expect(Math.round(byId('simulation').radiusKm! / 10) * 10).toBe(5220)
    expect(Math.round(byId('heavier').radiusKm! / 10) * 10).toBe(3980)
    expect(Math.round(byId('near-limit').radiusKm! / 10) * 10).toBe(1560)
    expect(byId('typical').radiusEarths).toBeCloseTo(1.41, 2)
  })
  it('weighs the simulation at 1.055 and the 2026 analysis at least 1.05, not the same', () => {
    expect(byId('simulation').massSolar).toBeCloseTo(1.055, 10)
    expect(byId('analysis-2026').massSolar).toBeCloseTo(1.05, 10)
    expect(byId('analysis-2026').massSolar).toBeLessThan(byId('simulation').massSolar)
  })
  it('has no radius at the limit, and a gap below it for every other row', () => {
    expect(byId('limit').radiusKm).toBeNull()
    expect(byId('limit').gapBelowLimitSolar).toBeNull()
    expect(byId('simulation').gapBelowLimitSolar).toBeCloseTo(0.385, 10)
  })
  it('marks no row as the answer or the learner\'s guess', () => {
    for (const r of rows) {
      expect(Object.keys(r)).not.toContain('answer')
      expect(Object.keys(r)).not.toContain('guess')
    }
  })
  it('gets smaller as it gets heavier, below the limit', () => {
    const r = rows.filter((x) => x.radiusKm !== null).sort((a, b) => a.massSolar - b.massSolar)
    for (let i = 1; i < r.length; i++) expect(r[i].radiusKm!).toBeLessThan(r[i - 1].radiusKm!)
  })
})

describe('Cosmic Horizons 14 field guide: the worked moment', () => {
  const w = shellWorkedMoment()
  it('converts the radii to light-years with the parsec written out', () => {
    expect(lightYears(1)).toBeCloseTo(3.26156, 5)
    expect(w.innerLightYears).toBeCloseTo(1.73 * 3.26156, 6)
    expect(w.innerLightYears).toBeCloseTo(5.64, 2)
    expect(w.outerLightYears).toBeCloseTo(6.72, 2)
  })
  it('has a gap of 0.33 parsecs, about 1.08 light-years', () => {
    expect(w.gapPc).toBeCloseTo(0.33, 10)
    expect(w.gapLightYears).toBeCloseTo(1.076, 2)
  })
  it('gives the inner shell about 0.0188 of the speed of light, about 5,640 km/s, over 300 years', () => {
    expect(w.ageYears).toBe(300)
    expect(w.fractionOfLightSpeed).toBeCloseTo(0.0188, 4)
    expect(w.speedKmS).toBeGreaterThan(5630)
    expect(w.speedKmS).toBeLessThan(5650)
    // separate calculation: 1.73 pc in km over 300 Julian years in seconds
    expect(w.speedKmS).toBeCloseTo((1.73 * 3.0856775814913673e13) / (300 * 365.25 * 24 * 3600), 6)
  })
})

describe('Cosmic Horizons 14 field guide: the timeline', () => {
  it('is in date order and every row names a source and how it was read', () => {
    const keys = WHITE_DWARF_TIMELINE.map((e) => e.sortKey)
    expect([...keys].sort()).toEqual(keys)
    for (const e of WHITE_DWARF_TIMELINE) {
      expect(e.source.length).toBeGreaterThan(2)
      expect(e.readHow.length).toBeGreaterThan(2)
    }
  })
  it('frames the 2010 text as a reading from before the 2025 result, and does not call Soker\'s first paper a reply', () => {
    expect(WHITE_DWARF_TIMELINE[0].what).toContain('from before the 2025 result')
    const soker = WHITE_DWARF_TIMELINE.find((e) => e.sortKey === '2025-03')!
    expect(soker.what).toContain('posts a paper')
    expect(soker.what).not.toMatch(/repl/i)
  })
})
