import { describe, it, expect } from 'vitest'
import {
  CASA_COLOUR_BANDS,
  casaColour,
  CHANDRA_GUIDE,
  CHANDRA_WORKS,
  electronsFreed,
  bandRows,
  checkUp,
  HARVARD_SHARPER_TIMES,
  NASA_SHARPER_TIMES,
  trialComparison,
  exitAngleDeg,
  PART_TWO_DEFAULTS,
  SHELL_SLIDER_M,
  shellReadout,
  TEMPERATURE_JUMPS,
  TEMPERATURE_SLIDER_K,
  temperatureReadout,
  A4_AREA_CM2,
  angleGuessDeg,
  angleOfWidthArcsec,
  bullseyeArcsec,
  CHANDRA_TECH,
  effectiveAreaInSheets,
  fahrenheitToCelsius,
  timesDesignLife,
  yearsSinceLaunch,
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
  visibleLightEnergyKeV,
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

describe('Chandra: visible light as a reference', () => {
  it('gives green light 2.25 eV, about 1,900 times less than 50-million-degree gas gives', () => {
    expect(visibleLightEnergyKeV()).toBeCloseTo(0.002254, 5)
    expect(thermalEnergyKeV(CLUSTER_GAS_K) / visibleLightEnergyKeV()).toBeCloseTo(1911, -1)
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

describe('Chandra: the technical facts', () => {
  it('holds the figures as the pages state them, with the choice made where pages differ', () => {
    expect(CHANDRA_TECH.massKg).toBe(4800)
    expect(CHANDRA_TECH.widthWithArraysM).toBe(19.5)
    expect(CHANDRA_TECH.periodHours).toBe(63.5)
    expect(CHANDRA_TECH.perigeeKm).toBe(10_000)
    expect(CHANDRA_TECH.apogeeKm).toBe(140_000)
    expect(CHANDRA_TECH.powerKilowatts).toBe(2)
    expect(CHANDRA_TECH.acisChips).toBe(10)
    expect(CHANDRA_TECH.acisPixelArcsec).toBe(0.492)
    expect(CHANDRA_TECH.hrcTimeMicroseconds).toBe(16)
  })

  it('turns NASA’s bull’s-eye comparison (3 mm at 1 km) into about 0.62 arcsecond, and is the inverse of the width rule', () => {
    expect(bullseyeArcsec()).toBeCloseTo(0.6188, 3)
    expect(angleOfWidthArcsec(halfMileWidthMm(), 0.804672)).toBeCloseTo(0.5, 9)
  })

  it('makes 400 square centimetres about 0.64 of an A4 sheet, so less than one sheet', () => {
    expect(A4_AREA_CM2).toBeCloseTo(623.7, 1)
    expect(effectiveAreaInSheets()).toBeCloseTo(0.641, 2)
    expect(effectiveAreaInSheets()).toBeLessThan(1)
  })

  it('converts 71 degrees Fahrenheit to about 22 degrees Celsius', () => {
    expect(fahrenheitToCelsius(71)).toBeCloseTo(21.67, 2)
    expect(fahrenheitToCelsius(32)).toBe(0)
    expect(fahrenheitToCelsius(212)).toBe(100)
  })

  it('counts 27 whole years from launch to 21 December 2026, and 26 on 22 July 2026', () => {
    expect(yearsSinceLaunch(2026, 12, 21)).toBe(27)
    expect(yearsSinceLaunch(2026, 7, 22)).toBe(26)
    expect(yearsSinceLaunch(2026, 7, 23)).toBe(27)
    expect(timesDesignLife(27)).toBeCloseTo(5.4, 5)
  })

  it('gives neither prediction’s answer: no energy range and no angle among the facts', () => {
    const keys = Object.keys(CHANDRA_TECH).join(' ')
    expect(keys).not.toMatch(/energyRange|band|angle|grazing/i) // the one keV in a key is the 1 keV at which the mirrors' effective area is quoted, not a range
  })
})

describe('Chandra: Part 2, the trial values', () => {
  it('starts on the same gas and the same shell as the two pictures above it', () => {
    const n = chandraNumbers()
    expect(temperatureReadout(PART_TWO_DEFAULTS.temperatureK).energyKeV).toBe(n.clusterEnergyKeV)
    expect(shellReadout(PART_TWO_DEFAULTS.shellWidthM).angleDeg).toBe(n.outerShellAngleDeg)
    expect(shellReadout(PART_TWO_DEFAULTS.shellWidthM).headOnRatio).toBe(n.headOnRatio)
  })

  it('gives the readout for a trial temperature: energy, wavelength and where it falls against the band', () => {
    const corona = temperatureReadout(2e6)
    expect(corona.energyKeV).toBeCloseTo(0.1723, 3)
    expect(corona.place).toBe('below')
    const cluster = temperatureReadout(50e6)
    expect(cluster.place).toBe('inside')
    expect(cluster.wavelengthNm).toBeCloseTo(0.2878, 3)
    expect(temperatureReadout(1e9).place).toBe('above')
    expect(temperatureReadout(1e9).energyKeV).toBeCloseTo(86.17, 1)
    expect(temperatureReadout(1e5).place).toBe('below')
    expect(cluster.bandLowK).toBeCloseTo(2.321e6, -3)
    expect(cluster.bandHighK).toBeCloseTo(1.16045e8, -4)
  })

  it('has slider ends that are inside or at the edges of what is drawn, and jump buttons for the real cases', () => {
    expect(TEMPERATURE_SLIDER_K).toEqual({ min: 1e5, max: 1e9 })
    expect(SHELL_SLIDER_M).toEqual({ min: 0.2, max: 1.23 })
    expect(TEMPERATURE_JUMPS.map((j) => j.kelvin)).toEqual([2e6, 30e6, 50e6, 100e6])
    for (const j of TEMPERATURE_JUMPS) {
      expect(j.kelvin).toBeGreaterThanOrEqual(TEMPERATURE_SLIDER_K.min)
      expect(j.kelvin).toBeLessThanOrEqual(TEMPERATURE_SLIDER_K.max)
    }
  })

  it('gives the readout for a trial shell: a real shell is recognised, an imagined width is not, and the angle follows the radius', () => {
    for (const s of SHELLS) {
      const r = shellReadout(s.diameterM)
      expect(r.realShellId).toBe(s.id)
      expect(r.angleDeg).toBeCloseTo(shellGrazingAngleDeg(s.id), 12)
    }
    expect(shellReadout(0.5).realShellId).toBeNull()
    expect(shellReadout(0.5).angleDeg).toBeCloseTo(grazingAngleDeg(0.25), 12)
    expect(shellReadout(0.6).angleDeg).toBeLessThan(shellReadout(1.2).angleDeg)
    expect(shellReadout(SHELL_SLIDER_M.min).angleDeg).toBeLessThan(shellReadout(SHELL_SLIDER_M.max).angleDeg)
  })

  it('makes the ray that leaves a shell for the focus four times the grazing angle', () => {
    for (const s of SHELLS) expect(exitAngleDeg(s.diameterM / 2)).toBeCloseTo(4 * shellGrazingAngleDeg(s.id), 12)
    expect(exitAngleDeg(0.615)).toBeCloseTo(3.4994, 3)
  })
})

describe('Chandra: Part 3, the check-up', () => {
  it('puts each real gas against Chandra’s band: the cluster gas and both ends of its range inside, the corona below', () => {
    const rows = bandRows()
    const by = (id: string) => rows.find((r) => r.id === id)!
    expect(by('cluster').place).toBe('inside')
    expect(by('clusterLow').place).toBe('inside')
    expect(by('clusterHigh').place).toBe('inside')
    expect(by('corona').place).toBe('below')
    expect(by('cluster').energyKeV).toBeCloseTo(4.3087, 3)
    expect(by('cluster').ratioToLow).toBeCloseTo(21.54, 1)
    expect(by('cluster').ratioToHigh).toBeCloseTo(0.4309, 3)
    expect(by('corona').ratioToLow).toBeCloseTo(0.8616, 3)
    expect(by('corona').ratioToHigh).toBeLessThan(by('corona').ratioToLow)
  })

  it('sets the cluster gas’s photon energy beside green light (about 1,911 times more) and the angle beside head-on (about 103 times shallower)', () => {
    const rows = checkUp()
    const by = (id: string) => rows.find((r) => r.id === id)!
    expect(by('vsVisible').comparison).toBe('more')
    expect(by('vsVisible').ratio).toBeCloseTo(1911, -1)
    expect(by('angleVsHeadOn').comparison).toBe('less')
    expect(1 / by('angleVsHeadOn').ratio).toBeCloseTo(102.9, 0)
  })

  it('sets the angle beside the cross-check: more than the lower end, less than the upper end, each within about 2.5 percent', () => {
    const rows = checkUp()
    const low = rows.find((r) => r.id === 'angleVsConeLow')!
    const high = rows.find((r) => r.id === 'angleVsConeHigh')!
    expect(low.comparison).toBe('more')
    expect(high.comparison).toBe('less')
    expect(low.ratio).toBeCloseTo(1.0232, 3)
    expect(high.ratio).toBeCloseTo(0.9998, 3)
    expect(Math.abs(low.ratio - 1)).toBeLessThan(0.025)
    expect(Math.abs(high.ratio - 1)).toBeLessThan(0.025)
  })

  it('holds the two sharpness comparisons as the pages state them, 25 and 8, and reads the first as more than the second', () => {
    expect(HARVARD_SHARPER_TIMES).toBe(25)
    expect(NASA_SHARPER_TIMES).toBe(8)
    const row = checkUp().find((r) => r.id === 'sharpComparisons')!
    expect(row.comparison).toBe('more')
    expect(row.ratio).toBeCloseTo(3.125, 3)
  })
})

describe('Chandra: Part 3, the trial-values comparison (Table 2)', () => {
  it('says "the same" for every row while both settings are on their starting values', () => {
    const t = trialComparison(PART_TWO_DEFAULTS.temperatureK, PART_TWO_DEFAULTS.shellWidthM)
    expect(t.allStart).toBe(true)
    for (const v of [t.energy, t.wavelength, t.angle, t.headOnRatio]) expect(v.comparison).toBe('the same')
    expect(t.place).toBe(t.startPlace)
  })

  it('still says "the same" after the slider’s round trip through a logarithm', () => {
    const viaSlider = Math.pow(10, Math.log10(PART_TWO_DEFAULTS.temperatureK))
    expect(trialComparison(viaSlider, PART_TWO_DEFAULTS.shellWidthM).allStart).toBe(true)
  })

  it('moves when a setting moves: a hotter gas gives more energy and a shorter wavelength, a narrower shell a shallower angle', () => {
    const hot = trialComparison(100e6, PART_TWO_DEFAULTS.shellWidthM)
    expect(hot.allStart).toBe(false)
    expect(hot.energy.comparison).toBe('more')
    expect(hot.energy.ratio).toBeCloseTo(2, 9)
    expect(hot.wavelength.comparison).toBe('less')
    expect(hot.wavelength.ratio).toBeCloseTo(0.5, 9)
    expect(hot.angle.comparison).toBe('the same')
    const narrow = trialComparison(PART_TWO_DEFAULTS.temperatureK, 0.65)
    expect(narrow.angle.comparison).toBe('less')
    expect(narrow.headOnRatio.comparison).toBe('more')
    expect(narrow.angle.ratio).toBeCloseTo(0.65 / 1.23, 9)
    expect(narrow.energy.comparison).toBe('the same')
  })

  it('tracks where the trial gas falls against the band', () => {
    expect(trialComparison(2e6, 1.23).place).toBe('below')
    expect(trialComparison(5e8, 1.23).place).toBe('above')
    expect(trialComparison(2e6, 1.23).startPlace).toBe('inside')
  })
})

describe('Chandra: "How Chandra works", the numbers', () => {
  it('holds the figures as the pages state them', () => {
    expect(CHANDRA_WORKS.sunshadeDegreesFromSun).toBe(45)
    expect(CHANDRA_WORKS.hrcTubes).toBe(69_000_000)
    expect(CHANDRA_WORKS.hrcElectronCloud).toBe(30_000_000)
    expect(CHANDRA_WORKS.electronVoltsPerElectron).toBe(3.7)
    expect(CHANDRA_WORKS.ditherAcisArcsec).toBe(16)
    expect(CHANDRA_WORKS.downlinkEveryHours).toBe(8)
    expect(CHANDRA_WORKS.archiveAfterYears).toBe(1)
  })

  it('frees about 270 electrons for a 1 keV X-ray, in proportion to its energy', () => {
    expect(electronsFreed(1)).toBeCloseTo(270.27, 2)
    expect(Math.round(electronsFreed(CHANDRA_WORKS.exampleXrayKeV))).toBe(270)
    expect(electronsFreed(2)).toBeCloseTo(2 * electronsFreed(1), 9)
    expect(electronsFreed(0)).toBe(0)
  })

  it('uses an example that is not the answer to Prediction 1', () => {
    expect(CHANDRA_WORKS.exampleXrayKeV).not.toBeCloseTo(chandraNumbers().clusterEnergyKeV, 0)
    expect(Math.round(electronsFreed(chandraNumbers().clusterEnergyKeV))).not.toBe(270)
  })
})

describe('Chandra: the field guide’s numbers', () => {
  it('holds the Cassiopeia A colour code as the Center prints it: red 0.5 to 1.5, green 1.5 to 2.5, blue 4.0 to 6.0 keV', () => {
    expect(CASA_COLOUR_BANDS.map((b) => [b.colour, b.minKeV, b.maxKeV])).toEqual([['red', 0.5, 1.5], ['green', 1.5, 2.5], ['blue', 4, 6]])
  })

  it('says which colour a photon would be drawn in: the 50-million-degree gas (4.31 keV) is blue, the corona (0.17 keV) is outside the picture', () => {
    expect(casaColour(chandraNumbers().clusterEnergyKeV)).toBe('blue')
    expect(casaColour(chandraNumbers().coronaEnergyKeV)).toBe('outside')
    expect(casaColour(1)).toBe('red')
    expect(casaColour(2)).toBe('green')
    expect(casaColour(3)).toBe('gap')
    expect(casaColour(7)).toBe('outside')
  })

  it('counts a band’s edges as inside, and puts 1.5 keV in red', () => {
    expect(casaColour(0.5)).toBe('red')
    expect(casaColour(1.5)).toBe('red')
    expect(casaColour(2.5)).toBe('green')
    expect(casaColour(4)).toBe('blue')
    expect(casaColour(6)).toBe('blue')
    expect(casaColour(0.49)).toBe('outside')
    expect(casaColour(6.01)).toBe('outside')
  })

  it('holds the pages’ figures as stated', () => {
    expect(CHANDRA_GUIDE.casa.distanceLightYears).toBe(11_000)
    expect(CHANDRA_GUIDE.perseus.exposureHours).toBe(53)
    expect(CHANDRA_GUIDE.abell2142.temperaturesMillionDegrees).toEqual([50, 70, 100])
    expect(CHANDRA_GUIDE.story.proposedYear).toBe(1976)
    expect(CHANDRA_GUIDE.blackHolePair.separationLightYears).toBe(570)
    expect(CHANDRA_GUIDE.youngSun.distanceLightYears).toBe(120)
  })

  it('has cluster temperatures that fall inside Chandra’s band: 50, 70 and 100 million degrees give 4.3, 6.0 and 8.6 keV', () => {
    for (const million of CHANDRA_GUIDE.abell2142.temperaturesMillionDegrees) expect(bandPlace(thermalEnergyKeV(million * 1e6))).toBe('inside')
    expect(thermalEnergyKeV(70e6)).toBeCloseTo(6.032, 2)
  })
})

