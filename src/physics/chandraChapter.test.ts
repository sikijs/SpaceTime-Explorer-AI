import { describe, it, expect } from 'vitest'
import {
  angleGuessDeg,
  ANGLE_CHOICES,
  BAND_KEV,
  bandKelvin,
  bandPlace,
  BOLTZMANN_EV_PER_K,
  CLUSTER_GAS_K,
  CLUSTER_RANGE_K,
  chandraNumbers,
  CORONA_K,
  coneCheckDeg,
  ENERGY_CHOICES,
  energyGuessKeV,
  FOCAL_LENGTH_M,
  grazingAngleDeg,
  halfMileWidthMm,
  markGuesses,
  nearestChoiceId,
  shallowerThanHeadOn,
  SHELLS,
  shellGrazingAngleDeg,
  temperatureFromKeV,
  thermalEnergyKeV,
  wavelengthNmFromKeV,
} from './chandraChapter'
import { wavelengthToEnergyEV } from './whyGoToSpace'

describe('Chandra: constants as sourced', () => {
  it('holds the NIST Boltzmann constant, the published focal length and the four published shells', () => {
    expect(BOLTZMANN_EV_PER_K).toBeCloseTo(8.617333262e-5, 14)
    expect(FOCAL_LENGTH_M).toBe(10.07)
    expect(SHELLS.map((s) => s.id)).toEqual([1, 3, 4, 6])
    expect(SHELLS.map((s) => s.diameterM)).toEqual([1.23, 0.99, 0.87, 0.65])
    expect(BAND_KEV).toEqual({ min: 0.2, max: 10 })
  })
})

describe('Chandra: temperature and photon energy', () => {
  it('gives 4.31 keV for gas at 50 million degrees', () => {
    expect(thermalEnergyKeV(CLUSTER_GAS_K)).toBeCloseTo(4.3087, 3)
  })

  it('gives 2.6 to 8.6 keV for the cluster range and 0.17 keV for the Sun’s corona', () => {
    expect(thermalEnergyKeV(CLUSTER_RANGE_K.min)).toBeCloseTo(2.585, 2)
    expect(thermalEnergyKeV(CLUSTER_RANGE_K.max)).toBeCloseTo(8.617, 2)
    expect(thermalEnergyKeV(CORONA_K)).toBeCloseTo(0.1723, 3)
  })

  it('doubling the temperature doubles the energy', () => {
    expect(thermalEnergyKeV(2e7)).toBeCloseTo(2 * thermalEnergyKeV(1e7), 12)
  })

  it('says 1 keV is about 11.6 million kelvin, and the round trip returns the temperature', () => {
    expect(temperatureFromKeV(1)).toBeCloseTo(11.6045e6, -2)
    expect(temperatureFromKeV(thermalEnergyKeV(37e6))).toBeCloseTo(37e6, 0)
  })

  it('expresses Chandra’s 0.2 to 10 keV band as 2.3 to 116 million kelvin', () => {
    const band = bandKelvin()
    expect(band.min).toBeCloseTo(2.321e6, -3)
    expect(band.max).toBeCloseTo(1.16045e8, -4)
  })

  it('puts the cluster gas inside the band, the corona just below it, and counts the edges as inside', () => {
    expect(bandPlace(thermalEnergyKeV(CLUSTER_GAS_K))).toBe('inside')
    expect(bandPlace(thermalEnergyKeV(CLUSTER_RANGE_K.min))).toBe('inside')
    expect(bandPlace(thermalEnergyKeV(CLUSTER_RANGE_K.max))).toBe('inside')
    expect(bandPlace(thermalEnergyKeV(CORONA_K))).toBe('below')
    expect(bandPlace(0.2)).toBe('inside')
    expect(bandPlace(10)).toBe('inside')
    expect(bandPlace(10.0001)).toBe('above')
    expect(bandPlace(0.19999)).toBe('below')
  })

  it('turns 4.31 keV into 0.29 nm, the same conversion as Chapter 0', () => {
    const nm = wavelengthNmFromKeV(thermalEnergyKeV(CLUSTER_GAS_K))
    expect(nm).toBeCloseTo(0.2878, 3)
    expect(wavelengthToEnergyEV(nm * 1e-9)).toBeCloseTo(4308.7, 0)
  })
})

describe('Chandra: the grazing angle', () => {
  it('is about 0.875 degree for the outer shell (radius 0.615 m, focal length 10.07 m)', () => {
    expect(shellGrazingAngleDeg(1)).toBeCloseTo(0.8748, 3)
    expect(grazingAngleDeg(0.615, 10.07)).toBeCloseTo(0.8748, 3)
  })

  it('halves when the shell’s radius halves, and each real shell is shallower than the one outside it', () => {
    expect(grazingAngleDeg(0.3075)).toBeCloseTo(grazingAngleDeg(0.615) / 2, 12)
    const angles = SHELLS.map((s) => shellGrazingAngleDeg(s.id))
    for (let i = 1; i < angles.length; i++) expect(angles[i]).toBeLessThan(angles[i - 1])
    expect(shellGrazingAngleDeg(6)).toBeCloseTo(0.4623, 3)
  })

  it('agrees within about 3 percent with the published exit-cone angles divided by four, for every shell', () => {
    for (const s of SHELLS) {
      const [fromC, fromD] = coneCheckDeg(s.id)
      const ours = shellGrazingAngleDeg(s.id)
      expect(ours).toBeGreaterThanOrEqual(fromC * 0.97)
      expect(ours).toBeLessThanOrEqual(fromD * 1.03)
    }
  })

  it('is about 103 times shallower than a head-on beam', () => {
    expect(shallowerThanHeadOn(shellGrazingAngleDeg(1))).toBeCloseTo(102.9, 0)
    expect(shallowerThanHeadOn(90)).toBe(1)
  })
})

describe('Chandra: sharpness in daily life', () => {
  it('makes 0.5 arcsecond about 1.95 mm wide at half a mile', () => {
    expect(halfMileWidthMm()).toBeCloseTo(1.951, 2)
  })
})

describe('Chandra: the guesses', () => {
  it('has the seven energy choices and the five angle choices from the specification', () => {
    expect(ENERGY_CHOICES.map((c) => c.factor)).toEqual([0.1, 0.3, 1, 3, 10, 30, 100])
    expect(ANGLE_CHOICES.map((c) => c.factor)).toEqual([0.1, 1, 10, 45, 90])
  })

  it('finds the nearest choice on a log scale: 4.31 keV is nearest 3 keV, and 0.875 degree is nearest 1 degree', () => {
    expect(nearestChoiceId(ENERGY_CHOICES, 4.3087)).toBe('k3')
    expect(nearestChoiceId(ENERGY_CHOICES, 6)).toBe('k10')
    expect(nearestChoiceId(ANGLE_CHOICES, 0.8748)).toBe('a1')
    expect(nearestChoiceId(ANGLE_CHOICES, 20)).toBe('a10')
  })

  it('draws a different guess at a different position', () => {
    const energies = ENERGY_CHOICES.map((c) => energyGuessKeV(c.id))
    expect(new Set(energies).size).toBe(ENERGY_CHOICES.length)
    const angles = ANGLE_CHOICES.map((c) => angleGuessDeg(c.id))
    expect(new Set(angles).size).toBe(ANGLE_CHOICES.length)
  })

  it('collects the real numbers in one place, with the nearest choices', () => {
    const n = chandraNumbers()
    expect(n.clusterEnergyKeV).toBeCloseTo(4.3087, 3)
    expect(n.clusterWavelengthNm).toBeCloseTo(0.2878, 3)
    expect(n.outerShellAngleDeg).toBeCloseTo(0.8748, 3)
    expect(n.energyChoice).toBe('k3')
    expect(n.angleChoice).toBe('a1')
  })

  it('marks a guess only against the nearest choice, and a missing guess as not matched', () => {
    const right = markGuesses('k3', 'a1')
    expect(right.energy.matched).toBe(true)
    expect(right.angle.matched).toBe(true)
    const wrong = markGuesses('k100', 'a90')
    expect(wrong.energy.matched).toBe(false)
    expect(wrong.angle.matched).toBe(false)
    expect(wrong.energy.answer).toBe('k3')
    expect(markGuesses(null, null).energy.matched).toBe(false)
  })

  it('does not change the real numbers whatever is guessed', () => {
    const a = JSON.stringify(chandraNumbers())
    markGuesses('k0_1', 'a90')
    expect(JSON.stringify(chandraNumbers())).toBe(a)
  })
})
