import { describe, expect, it } from 'vitest'
import source from './blackHolesFieldGuide.ts?raw'
import { horizonRadiusKm } from './blackHoleSizeExperiment'
import {
  GUIDE_OBJECTS,
  GUIDE_SLIDER,
  REFERENCE_MASS_SOLAR,
  massSnapshot,
  objectSnapshots,
  relativeToReference,
  scalingExponents,
  trialSnapshot,
} from './blackHolesFieldGuide'

describe('the Black Holes field guide numbers (Step 10, 2026-12-18)', () => {
  it('what changes with the mass follows simple laws, read from the earlier modules: the horizon radius as mass, the stretch as 1 over mass squared, the temperature as 1 over mass, the lifetime as mass cubed', () => {
    const n = scalingExponents()
    expect(n.horizonRadius).toBeCloseTo(1, 4)
    expect(n.stretchAtHorizon).toBeCloseTo(-2, 4)
    expect(n.temperature).toBeCloseTo(-1, 9)
    expect(n.lifetime).toBeCloseTo(3, 9)
  })

  it('the reference black hole is 10 Suns and every ratio to itself is 1', () => {
    expect(REFERENCE_MASS_SOLAR).toBe(10)
    const r = relativeToReference(10)
    for (const v of Object.values(r)) expect(v).toBeCloseTo(1, 12)
  })

  it('what does not change with the mass is the same for every black hole: the clock factor, the last safe orbit, the capture circle, the energy shares and the quasar fuel', () => {
    const a = massSnapshot(10)
    const b = massSnapshot(6.5e9)
    expect(b.clockFactorAt2Radii).toBe(a.clockFactorAt2Radii)
    expect(a.clockFactorAt2Radii).toBeCloseTo(Math.sqrt(0.5), 9)
    expect(b.lastSafeOrbitRadii).toBe(3)
    expect(b.captureCircleRadii).toBeCloseTo(2.598, 3)
    expect(b.energyNoSpin).toBe(a.energyNoSpin)
    expect(b.energyAtSpin).toBe(a.energyAtSpin)
    expect(b.quasarFuelSolarPerYear).toBe(a.quasarFuelSolarPerYear)
    expect(a.quasarFuelSolarPerYear).toBeGreaterThan(4.5)
    expect(a.quasarFuelSolarPerYear).toBeLessThan(4.9)
  })

  it('the distances in kilometers are the horizon radius times the radii, and the fall takes the page\'s 4.8 thousandths of a second for 10 Suns and about 35 minutes for Sagittarius A*', () => {
    const a = massSnapshot(10)
    expect(a.horizonRadiusKm).toBeCloseTo(horizonRadiusKm(10), 9)
    expect(a.lastSafeOrbitKm / a.horizonRadiusKm).toBeCloseTo(3, 12)
    expect(a.captureCircleKm / a.horizonRadiusKm).toBeCloseTo(a.captureCircleRadii, 12)
    expect(a.fallSecondsFrom10Radii).toBeGreaterThan(0.0047)
    expect(a.fallSecondsFrom10Radii).toBeLessThan(0.0049)
    const sgr = massSnapshot(4.3e6)
    expect(sgr.fallSecondsFrom10Radii / 60).toBeGreaterThan(34)
    expect(sgr.fallSecondsFrom10Radii / 60).toBeLessThan(35.5)
  })

  it('the stretch at the horizon, the temperature and the direction agree with the earlier chapters for the page\'s black holes', () => {
    const a = massSnapshot(10)
    expect(a.stretchAtHorizonInG).toBeGreaterThan(2.0e7)
    expect(a.stretchAtHorizonInG).toBeLessThan(2.2e7)
    expect(a.temperatureKelvin).toBeGreaterThan(5e-9)
    expect(a.temperatureKelvin).toBeLessThan(7e-9)
    expect(a.direction).toBe('gains')
    expect(a.formation).toBe('black-hole')
    expect(massSnapshot(3.5).formation).toBe('black-hole')
    expect(massSnapshot(2.5).formation).toBe('uncertain')
  })

  it('the objects and the slider: five black holes in order of mass, a slider that starts at 10 Suns and refuses positions outside its range', () => {
    expect(GUIDE_OBJECTS.map((o) => o.id)).toEqual(['stellar', 'gaia-bh3', 'gw231123', 'sgr-a-star', 'm87'])
    const m = GUIDE_OBJECTS.map((o) => o.massSolarMasses)
    for (let i = 1; i < m.length; i++) expect(m[i]).toBeGreaterThan(m[i - 1])
    expect(objectSnapshots().length).toBe(5)
    expect(trialSnapshot(GUIDE_SLIDER.startExponent).massSolarMasses).toBeCloseTo(10, 9)
    expect(() => trialSnapshot(0)).toThrow(RangeError)
    expect(() => trialSnapshot(11)).toThrow(RangeError)
    expect(() => massSnapshot(0)).toThrow(RangeError)
  })

  it('defines no physics of its own: it imports only the earlier experiments\' exports and has no constant of the physical kind', () => {
    const importLines = source.split('\n').filter((line: string) => line.trim().startsWith('import'))
    expect(importLines.length).toBe(12)
    expect(source).not.toMatch(/6\.674|1\.380649|1\.054571817|299_?792/)
  })
})
