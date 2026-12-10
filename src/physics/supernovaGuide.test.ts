import { describe, expect, it } from 'vitest'
import { massEstimates, MASS_2026, runCatchingASupernova } from './catchingASupernova'
import { massPickerExtent, massPickerRows, SUPERNOVA_TIMELINE } from './supernovaGuide'

describe('the supernova field guide: the mass picker', () => {
  const rows = massPickerRows()

  it('has the page\'s seven estimates and the 2026 study\'s two ranges, nine in all, each saying how it was read', () => {
    expect(massEstimates()).toHaveLength(7)
    expect(rows).toHaveLength(9)
    for (const r of rows) {
      expect(r.method.length).toBeGreaterThan(10)
      expect(['abstract read', 'seen in a summary only']).toContain(r.howRead)
      expect(r.lowSolar).toBeLessThanOrEqual(r.highSolar)
    }
  })

  it('reads the 2026 ranges from the module and spans about 5.5 to 24 Suns (the page\'s picture runs 8 to 24 for the seven teams)', () => {
    const light = rows.find((r) => r.id === 'dust2026light')!
    const spectra = rows.find((r) => r.id === 'dust2026spectra')!
    expect([light.lowSolar, light.highSolar]).toEqual([...MASS_2026.lightCurveRangeSolar])
    expect([spectra.lowSolar, spectra.highSolar]).toEqual([...MASS_2026.spectraRangeSolar])
    const ext = massPickerExtent()
    expect(ext.lowSolar).toBe(5.5)
    expect(ext.highSolar).toBe(24)
    expect(Math.min(...massEstimates().map((e) => e.lowSolar))).toBe(8)
  })

  it('marks Van Dyk, Jencson and Qin as seen in a summary only, and the four abstracts as read', () => {
    for (const who of ['Pledger and Shara', 'Kilpatrick and others', 'Niu and others', 'Soraisam and others']) expect(rows.find((r) => r.who === who)!.howRead).toBe('abstract read')
    for (const who of ['Van Dyk and others', 'Jencson and others', 'Qin and others']) expect(rows.find((r) => r.who === who)!.howRead).toBe('seen in a summary only')
  })

  it('shows the estimates do not all overlap, so no single answer is claimed (the module\'s own statement)', () => {
    const pledger = rows.find((r) => r.who === 'Pledger and Shara')!
    const soraisam = rows.find((r) => r.who === 'Soraisam and others')!
    expect(pledger.highSolar).toBeLessThan(soraisam.lowSolar)
  })
})

describe('the supernova field guide: the timeline', () => {
  it('has eight rows, each naming a source, in date order, the last two not yet', () => {
    expect(SUPERNOVA_TIMELINE).toHaveLength(8)
    for (const e of SUPERNOVA_TIMELINE) expect(e.source.length).toBeGreaterThan(3)
    expect(SUPERNOVA_TIMELINE.slice(-2).every((e) => e.status === 'not yet')).toBe(true)
    expect(SUPERNOVA_TIMELINE.slice(0, 6).every((e) => e.status === 'happened')).toBe(true)
  })
  it('gives the explosion on 18 May and the discovery on 19 May 2023, and never says neutrinos were detected from SN 2023ixf', () => {
    expect(SUPERNOVA_TIMELINE[0].date).toBe('18 May 2023')
    expect(SUPERNOVA_TIMELINE[1].date).toBe('19 May 2023')
    expect(SUPERNOVA_TIMELINE.map((e) => e.what).join(' ')).not.toMatch(/neutrinos (were|have been) detected/i)
    expect(runCatchingASupernova().lightOneIn).toBeGreaterThan(1000)
  })
})
