import { describe, expect, it } from 'vitest'
import { NEUTRON_STAR_DATA, radiusRatio } from './neutronStarSize'
import { commonInterval, NEUTRON_STAR_TIMELINE, radiusPickerRows } from './neutronStarGuide'

describe('Cosmic Horizons 15 field guide: the radius picker', () => {
  const rows = radiusPickerRows()
  const byId = (id: string) => rows.find((r) => r.id === id)!

  it('has six rows in the drafted order', () => {
    expect(rows.map((r) => r.id)).toEqual(['j0437-2024', 'j0437-2026', 'j0030-2026', 'j0614-2026', 'j0740-2021', 'nasa-round'])
  })
  it('gives each range from its central value and its plus and minus, against a separate calculation', () => {
    expect(byId('j0437-2024').lowKm).toBeCloseTo(10.73, 10)
    expect(byId('j0437-2024').highKm).toBeCloseTo(12.31, 10)
    expect(byId('j0437-2026').lowKm).toBeCloseTo(10.96, 10)
    expect(byId('j0437-2026').highKm).toBeCloseTo(11.75, 10)
    expect(byId('j0030-2026').lowKm).toBeCloseTo(11.64, 10)
    expect(byId('j0030-2026').highKm).toBeCloseTo(13.99, 10)
    expect(byId('j0614-2026').lowKm).toBe(9.88)
    expect(byId('j0614-2026').highKm).toBe(12.77)
  })
  it('takes the 2024 figures from the page\'s own data, not retyped', () => {
    expect(byId('j0437-2024').centralKm).toBe(NEUTRON_STAR_DATA.j0437.radiusKm)
    expect(byId('j0614-2026').lowKm).toBe(NEUTRON_STAR_DATA.j0614RadiusRangeKm[0])
  })
  it('halves NASA\'s widths once, and only for the two flagged rows: 12.4 and 13.7 km, and 10 km', () => {
    expect(rows.filter((r) => r.halvedFromWidth).map((r) => r.id)).toEqual(['j0740-2021', 'nasa-round'])
    expect(byId('j0740-2021').lowKm).toBeCloseTo(12.4, 10)
    expect(byId('j0740-2021').highKm).toBeCloseTo(13.7, 10)
    expect(byId('nasa-round').centralKm).toBe(10)
  })
  it('marks no row as the answer or the learner\'s guess', () => {
    for (const r of rows) {
      expect(Object.keys(r)).not.toContain('answer')
      expect(Object.keys(r)).not.toContain('guess')
    }
  })
})

describe('Cosmic Horizons 15 field guide: the common interval', () => {
  const rows = radiusPickerRows()
  it('is 11.64 to 11.75 km for the four ranges', () => {
    const c = commonInterval(rows)!
    expect(c[0]).toBeCloseTo(11.64, 10)
    expect(c[1]).toBeCloseTo(11.75, 10)
  })
  it('is null when ranges do not meet, and ignores the single and two-value rows', () => {
    expect(commonInterval([{ ...rows[0], lowKm: 1, highKm: 2 }, { ...rows[1], lowKm: 3, highKm: 4 }])).toBeNull()
    expect(commonInterval([rows[4], rows[5]])).toBeNull()
  })
  it('each of the four ranges lies within about 2 km of the common band', () => {
    const c = commonInterval(rows)!
    for (const r of rows.filter((x) => x.kind === 'range')) {
      expect(Math.max(0, c[0] - r.highKm, r.lowKm - c[1])).toBe(0) // each contains the band
      expect(Math.max(c[0] - r.lowKm, r.highKm - c[1])).toBeLessThan(2.3)
    }
  })
})

describe('Cosmic Horizons 15 field guide: the black-hole ratio and the timeline', () => {
  it('puts the 2024 pulsar at about 2.7 times its black-hole radius', () => {
    expect(radiusRatio(NEUTRON_STAR_DATA.j0437.massSolar, NEUTRON_STAR_DATA.j0437.radiusKm)).toBeCloseTo(2.7, 1)
  })
  it('has a timeline in date order, with a source and how it was read on every row', () => {
    const keys = NEUTRON_STAR_TIMELINE.map((e) => e.sortKey)
    expect([...keys].sort()).toEqual(keys)
    for (const e of NEUTRON_STAR_TIMELINE) {
      expect(e.source.length).toBeGreaterThan(2)
      expect(e.readHow.length).toBeGreaterThan(2)
    }
    expect(NEUTRON_STAR_TIMELINE).toHaveLength(10)
  })
})
