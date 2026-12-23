import { describe, expect, it } from 'vitest'
import { compareTelescopes, PATCH_JUMPS, PATCH_SLIDER, patchReadout, TELESCOPES, telescope } from './romanFieldGuide'

describe('the field guide: cover a patch of sky', () => {
  it('the full Moon is 0.196 square degrees, 1 Moon, and takes about 152 Hubble infrared pictures and 0.70 Roman pictures', () => {
    const moon = PATCH_JUMPS.find((j) => j.id === 'moon')!
    expect(moon.areaDeg2).toBeCloseTo(0.19635, 4)
    const r = patchReadout(moon.areaDeg2)
    expect(r.moons).toBeCloseTo(1, 10)
    expect(r.pictures.hubble).toBeCloseTo(152.1, 1)
    expect(r.pictures.roman).toBeCloseTo(0.6987, 3)
    expect(r.pictures.euclid).toBeCloseTo(0.3927, 3)
  })
  it('NASA’s Andromeda comparison, 432 Hubble pictures, is 0.558 square degrees and takes 432 Hubble and about 2 Roman pictures', () => {
    const a = PATCH_JUMPS.find((j) => j.id === 'andromeda')!
    expect(a.areaDeg2).toBeCloseTo(0.5576, 3)
    const r = patchReadout(a.areaDeg2)
    expect(r.pictures.hubble).toBeCloseTo(432, 6)
    expect(r.pictures.roman).toBeCloseTo(1.984, 2)
  })
  it('Euclid’s first release is 1,900 square degrees: 4.6 percent of the sky, 9,677 Moons, 6,762 Roman pictures', () => {
    const r = patchReadout(PATCH_JUMPS.find((j) => j.id === 'release')!.areaDeg2)
    expect(r.sharePercent).toBeCloseTo(4.606, 2)
    expect(r.moons).toBeCloseTo(9676.6, 0)
    expect(r.pictures.roman).toBeCloseTo(6761.9, 0)
    expect(r.pictures.euclid).toBeCloseTo(3800, 6)
  })
  it('the slider covers every jump, and a bigger area always takes more pictures', () => {
    for (const j of PATCH_JUMPS) {
      expect(j.areaDeg2).toBeGreaterThanOrEqual(PATCH_SLIDER.min)
      expect(j.areaDeg2).toBeLessThanOrEqual(PATCH_SLIDER.max)
    }
    expect(patchReadout(2).pictures.roman).toBeGreaterThan(patchReadout(1).pictures.roman)
  })
})

describe('the field guide: pick two telescopes', () => {
  it('has four telescopes with their mirrors and fields, and no pixel count for Webb', () => {
    expect(TELESCOPES.map((t) => t.id)).toEqual(['hubble', 'webb', 'euclid', 'roman'])
    expect(telescope('webb').pixels).toBeNull()
    expect(telescope('roman').pixels).toBe(301_989_888)
    expect(telescope('hubble').pixels).toBe(1_028_196)
    expect(telescope('webb').fieldDeg2).toBeCloseTo(0.002689, 5)
  })
  it('Roman against Hubble: the same mirror, 217.7 times the field, 293.7 times the pixels', () => {
    const r = compareTelescopes('roman', 'hubble')
    expect(r.mirrorDiameter).toBe(1)
    expect(r.mirrorArea).toBe(1)
    expect(r.field).toBeCloseTo(217.7, 1)
    expect(r.pixels).toBeCloseTo(293.7, 1)
  })
  it('Roman against Webb: 104.5 times Webb’s two NIRCam modules’ field, a mirror 0.37 times as wide, and no pixel ratio', () => {
    const r = compareTelescopes('roman', 'webb')
    expect(r.field).toBeCloseTo(104.5, 1)
    expect(r.mirrorDiameter).toBeCloseTo(0.3692, 3)
    expect(r.mirrorArea).toBeCloseTo(0.1363, 3)
    expect(r.pixels).toBeNull()
  })
  it('Roman against Euclid: 0.56 times the field, twice the mirror, and about half the pixels', () => {
    const r = compareTelescopes('roman', 'euclid')
    expect(r.field).toBeCloseTo(0.562, 3)
    expect(r.mirrorDiameter).toBe(2)
    expect(r.pixels).toBeCloseTo(0.5033, 3)
  })
  it('swapping the two gives the reciprocal', () => {
    const a = compareTelescopes('euclid', 'hubble')
    const b = compareTelescopes('hubble', 'euclid')
    expect(a.field * b.field).toBeCloseTo(1, 12)
    expect(a.pixels! * b.pixels!).toBeCloseTo(1, 12)
  })
})
