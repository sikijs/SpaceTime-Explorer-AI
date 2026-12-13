import { describe, expect, it } from 'vitest'
import {
  ABSOLUTE_ZERO_CELSIUS,
  SPEED_LADDER,
  ladderRatios,
  speedLadderPosition,
  SPEED_LADDER_MIN_KM_S,
  SPEED_LADDER_MAX_KM_S,
  TEMPERATURE_LADDER,
  temperatureLadderPosition,
  coolingFactor,
  GLOW_RELEASE_TEMPERATURE_K,
  TEMPERATURE_LADDER_MIN_K,
  TEMPERATURE_LADDER_MAX_K,
  RADIO_GALAXY_SIGMA_WAGENVELD,
  COMBINED_RADIO_QUASAR_SIGMA_COLLOQUIUM,
  QUASAR_SIGNIFICANCE as QUASAR_SIGNIFICANCE_FIGURES,
  DIPOLE_MEASUREMENTS,
  dipoleMeasurementsAgreement,
  rangesReach,
  RELATIVE_VELOCITIES,
  FIRAS_DIPOLE_AMPLITUDE_MK,
  FIRAS_DIPOLE_TEMPERATURE_K,
  MONOPOLE_TEMPERATURE,
  firasTemperatureReachesMonopole,
  GUIDE_SPEED_MIN_KM_S,
  GUIDE_SPEED_MAX_KM_S,
  guideSpeedFigures,
  GUIDE_X_PRESET,
  GUIDE_ALPHA_PRESET,
  guideQuasarExpectation,
  PLANCK_OVERVIEW_AMPLITUDE_GIVE_OR_TAKE_UK,
  doubtPercent,
  KINEMATIC_X_RANGE,
  KINEMATIC_ALPHA_RANGE,
  kinematicDipole,
  kinematicDipoleRange,
  NASA_DIPOLE_SHARE_OF_SKY,
  NASA_RIPPLE_SHARE_OF_SKY,
  dipoleOverRippleRatio,
  DIFFERENCE_RULER_K,
  MEASURED_SPEED_KM_S,
  SPEED_RULER_KM_S,
  angularSeparationDegrees,
  betaFromAmplitude,
  logFraction,
  oneInParts,
  pictureOneFigures,
  quasarCmbSeparationDegrees,
  skyColourFraction,
  ANGLE_CHOICES_DEGREES,
  differenceGuessResult,
  speedGuessResult,
  tutorFigures,
  QUASAR_2021_CHANCE,
  coinFlipsInARow,
  pairReading,
  resultsCheckUp,
  stepsTable,
  COLOUR_FULL_SCALE_K,
  trialFigures,
  trialSkyColourFraction,
  COMPARE_RELATIVE_TOLERANCE,
  DIFFERENCE_ANSWER_CHOICES,
  EARTH_ORBITAL_SPEED_KM_S,
  MEASURED_SPEED_CHOICE,
  MICROWAVE_TEMPERATURE_K,
  PLANCK_DIPOLE_AMPLITUDE_UK,
  PUBLISHED_SPEED_KM_S,
  QUASAR_COUNT,
  QUASAR_DIRECTION_GALACTIC,
  QUASAR_EXPECTED_AMPLITUDE,
  QUASAR_OBSERVED_AMPLITUDE,
  QUASAR_OFFSET_DEGREES,
  QUASAR_SIGNIFICANCE,
  SPEED_ANSWER_CHOICES,
  SPEED_CHOICES_KM_S,
  SPEED_OF_LIGHT_KM_S,
  SROLL_DIPOLE_AMPLITUDE_UK,
  betaOf,
  celsiusOfKelvin,
  compare,
  differenceAnswerIdFor,
  differenceGuessKelvin,
  dipole,
  firstOrderAmplitudeK,
  insideGiveOrTake,
  predictionOneAnswerId,
  predictionTwoAnswerId,
  quasarObservedOverExpected,
  speedAnswerIdFor,
  speedForChoice,
  speedFromAmplitudeKmS,
  speedGuessKmS,
  temperatureAtAngle,
} from './microwaveDipole'
import { frequencyFactorFromTravelerAngle } from './dopplerShift'

// A separate calculation, written here and not in the module: T = T0 sqrt(1 - b^2) / (1 - b cos(theta)).
function independentTemperature(angleDegrees: number, speedKmS: number): number {
  const b = speedKmS / 299792.458
  return (2.72548 * Math.sqrt(1 - b * b)) / (1 - b * Math.cos((angleDegrees * Math.PI) / 180))
}

describe('constants as stored (test 1)', () => {
  it('stores the published figures as quoted', () => {
    expect(SPEED_OF_LIGHT_KM_S).toBe(299792.458)
    expect(MICROWAVE_TEMPERATURE_K).toBe(2.72548)
    expect(PUBLISHED_SPEED_KM_S).toEqual({ value: 369.82, giveOrTake: 0.11 })
    expect(PLANCK_DIPOLE_AMPLITUDE_UK).toEqual({ value: 3362.08, giveOrTake: 0.64 })
    expect(SROLL_DIPOLE_AMPLITUDE_UK).toEqual({ value: 3361.9, giveOrTake: 0.36 })
  })
  it("reads Earth's orbital speed from Frontier 11's module", () => {
    expect(EARTH_ORBITAL_SPEED_KM_S).toBeCloseTo(29.78, 10)
  })
  it('turns the 370 button into the published 369.82 km/s and leaves the other buttons alone', () => {
    expect(speedForChoice(MEASURED_SPEED_CHOICE)).toBe(369.82)
    expect(speedForChoice(30)).toBe(30)
    expect(speedForChoice(30000)).toBe(30000)
  })
  it('puts the average microwave temperature at about -270.4 degrees Celsius', () => {
    expect(ABSOLUTE_ZERO_CELSIUS).toBe(-273.15)
    expect(celsiusOfKelvin(0)).toBe(-273.15)
    expect(celsiusOfKelvin(MICROWAVE_TEMPERATURE_K)).toBeCloseTo(-270.42452, 5)
  })
  it('rejects a speed that is negative, not finite or at least c', () => {
    expect(() => betaOf(-1)).toThrow(RangeError)
    expect(() => betaOf(Number.NaN)).toThrow(RangeError)
    expect(() => betaOf(SPEED_OF_LIGHT_KM_S)).toThrow(RangeError)
  })
})

describe('temperature at an angle (tests 2, 3, 4, 7)', () => {
  const v = 369.82
  const b = v / 299792.458
  const d = Math.sqrt(1 - b * b)
  it('is T0 times D sideways, T0 D / (1 - b) ahead and T0 D / (1 + b) behind', () => {
    expect(temperatureAtAngle(90, v)).toBeCloseTo(2.72548 * d, 12)
    expect(temperatureAtAngle(0, v)).toBeCloseTo((2.72548 * d) / (1 - b), 12)
    expect(temperatureAtAngle(180, v)).toBeCloseTo((2.72548 * d) / (1 + b), 12)
    expect(temperatureAtAngle(90, v)).not.toBeCloseTo(2.72548, 8)
  })
  it("equals T0 times Experiment 8's factor at every control setting", () => {
    for (const speed of SPEED_CHOICES_KM_S) {
      const kmS = speedForChoice(speed)
      for (const angle of ANGLE_CHOICES_DEGREES) {
        const expected = 2.72548 * frequencyFactorFromTravelerAngle(angle, kmS / SPEED_OF_LIGHT_KM_S)
        expect(Math.abs(temperatureAtAngle(angle, kmS) - expected)).toBeLessThan(1e-12)
      }
    }
  })
  it('is warmer than the average ahead and cooler behind at every speed above 0, and the average at 0', () => {
    for (const speed of [30, 370, 1000, 3000, 30000]) {
      expect(temperatureAtAngle(0, speed)).toBeGreaterThan(MICROWAVE_TEMPERATURE_K)
      expect(temperatureAtAngle(180, speed)).toBeLessThan(MICROWAVE_TEMPERATURE_K)
    }
    for (const angle of ANGLE_CHOICES_DEGREES) expect(temperatureAtAngle(angle, 0)).toBe(MICROWAVE_TEMPERATURE_K)
  })
  it('departs from the average by only D - 1 sideways, under one part in a million at 370 km/s', () => {
    const relative = Math.abs(temperatureAtAngle(90, v) / MICROWAVE_TEMPERATURE_K - 1)
    expect(relative).toBeCloseTo(1 - d, 15)
    expect(relative).toBeLessThan(1e-6)
  })
  it('falls steadily from straight ahead to straight behind', () => {
    const temps = ANGLE_CHOICES_DEGREES.map((a) => temperatureAtAngle(a, 3000))
    for (let i = 1; i < temps.length; i++) expect(temps[i]).toBeLessThan(temps[i - 1])
  })
})

describe('ahead, behind and the difference (test 5)', () => {
  it('gives 2.7288, 2.7221 and a difference of 6.7242 mK at 369.82 km/s', () => {
    const f = dipole(369.82)
    expect(f.aheadK).toBeCloseTo(2.728844, 6)
    expect(f.behindK).toBeCloseTo(2.72212, 6)
    expect(f.aheadMinusBehindK * 1000).toBeCloseTo(6.7242, 4)
  })
  it('gives the specification table at the other speeds', () => {
    expect(dipole(29.78).aheadMinusBehindK * 1000).toBeCloseTo(0.5415, 4)
    expect(dipole(1000).aheadMinusBehindK * 1000).toBeCloseTo(18.1825, 4)
    expect(dipole(3000).aheadMinusBehindK * 1000).toBeCloseTo(54.5501, 4)
    expect(dipole(30000).aheadMinusBehindK * 1000).toBeCloseTo(548.2252, 4)
  })
  it('grows with speed and is zero at speed 0', () => {
    expect(dipole(0).aheadMinusBehindK).toBe(0)
    let last = 0
    for (const s of SPEED_CHOICES_KM_S) {
      const diff = dipole(speedForChoice(s)).aheadMinusBehindK
      expect(diff).toBeGreaterThan(last)
      last = diff
    }
  })
  it('reports the sideways temperature as T0 times D, not the plain average', () => {
    const f = dipole(30000)
    expect(f.sidewaysK).toBeCloseTo(temperatureAtAngle(90, 30000), 12)
    expect(f.sidewaysK).toBeLessThan(MICROWAVE_TEMPERATURE_K)
    expect(f.sidewaysK).toBeCloseTo(2.711799, 6)
  })
  it('reports ahead minus the average and the average minus behind consistently', () => {
    const f = dipole(1000)
    expect(f.aheadWarmerThanAverageK + f.behindCoolerThanAverageK).toBeCloseTo(f.aheadMinusBehindK, 12)
    expect(f.aheadWarmerThanAverageK).toBeGreaterThan(f.behindCoolerThanAverageK) // the exact formula is not symmetric about the average
  })
})

describe('the amplitude and the speed (test 6)', () => {
  it('has a first-order amplitude of 3.3621 mK at 369.82 km/s', () => {
    expect(firstOrderAmplitudeK(369.82) * 1000).toBeCloseTo(3.3621, 4)
    expect(betaOf(369.82)).toBeCloseTo(1.2336e-3, 7)
  })
  it('turns the Planck amplitude back into 369.82 km/s to 0.01 km/s', () => {
    expect(Math.abs(speedFromAmplitudeKmS(3362.08) - 369.82)).toBeLessThan(0.01)
  })
  it('turns the SRoll2.2 amplitude into 369.80 km/s', () => {
    expect(Math.abs(speedFromAmplitudeKmS(3361.9) - 369.8)).toBeLessThan(0.01)
  })
  it('is inverted by the amplitude: speed -> amplitude -> speed', () => {
    for (const v of [30, 369.82, 3000]) {
      expect(speedFromAmplitudeKmS(firstOrderAmplitudeK(v) * 1e6)).toBeCloseTo(v, 9)
    }
  })
  it('puts the amplitude inside the published speed give-or-take of 0.11 km/s', () => {
    expect(insideGiveOrTake(speedFromAmplitudeKmS(PLANCK_DIPOLE_AMPLITUDE_UK.value), PUBLISHED_SPEED_KM_S)).toBe(true)
  })
})

describe('agreement with a separate calculation (test 8)', () => {
  it('matches at every control setting to 1 part in a million', () => {
    for (const speed of SPEED_CHOICES_KM_S) {
      const kmS = speedForChoice(speed)
      for (const angle of ANGLE_CHOICES_DEGREES) {
        const mine = temperatureAtAngle(angle, kmS)
        const other = independentTemperature(angle, kmS)
        expect(Math.abs(mine - other) / other).toBeLessThan(1e-6)
      }
    }
  })
})

describe('quasar figures as quoted (test 9)', () => {
  it('stores the paper figures', () => {
    expect(QUASAR_OBSERVED_AMPLITUDE).toBe(0.01554)
    expect(QUASAR_EXPECTED_AMPLITUDE).toBe(0.007)
    expect(QUASAR_COUNT).toBe(1355352)
    expect(QUASAR_OFFSET_DEGREES).toBe(27.8)
    expect(QUASAR_DIRECTION_GALACTIC).toEqual({ l: 238.2, b: 28.8 })
  })
  it('stores the significances as each source states them', () => {
    expect(QUASAR_SIGNIFICANCE.secrest2021).toBe(4.9)
    expect([...QUASAR_SIGNIFICANCE.bashir2026]).toEqual([3.63, 3.44, 3.27])
    expect(QUASAR_SIGNIFICANCE.secrest2025AtLeast).toBe(5)
  })
  it('gives a ratio of 2.22, not rounded', () => {
    expect(quasarObservedOverExpected()).toBeCloseTo(2.22, 10)
    expect(quasarObservedOverExpected()).not.toBe(2)
  })
})

describe('comparison helpers (test 10)', () => {
  it('says "the same" only inside the tolerance', () => {
    expect(compare(2.5, 2.5)).toBe('the same')
    expect(compare(2.5 * (1 + COMPARE_RELATIVE_TOLERANCE / 10), 2.5)).toBe('the same')
    expect(compare(2.6, 2.5)).toBe('more')
    expect(compare(2.4, 2.5)).toBe('less')
  })
  it('fails a tolerance ten times wider than the give-or-take', () => {
    const wide = { value: 369.82, giveOrTake: 1.1 }
    expect(insideGiveOrTake(370.5, PUBLISHED_SPEED_KM_S)).toBe(false)
    expect(insideGiveOrTake(370.5, wide)).toBe(true)
  })
})

describe('the predictions (test 11)', () => {
  it("has Prediction 1's answer on 0.007 K and Prediction 2's on 300 km/s", () => {
    expect(predictionOneAnswerId()).toBe('about-0.007')
    expect(predictionTwoAnswerId()).toBe('about-300')
  })
  it('finds the nearest button on a log scale, which differs from a linear scale', () => {
    // 0.03 K is nearer 0.007 on a linear ruler (0.023 away against 0.04) but nearer 0.07 on a log ruler (a factor of 2.4 away against 4.3).
    expect(differenceAnswerIdFor(0.03)).toBe('about-0.07')
    const linear = DIFFERENCE_ANSWER_CHOICES.reduce((best, c) => (Math.abs(c.kelvin - 0.03) < Math.abs(best.kelvin - 0.03) ? c : best))
    expect(linear.id).toBe('about-0.007')
    // 1000 km/s is nearer 300 on a linear ruler (700 away against 2000) but nearer 3000 on a log ruler (a factor of 3.0 away against 3.3).
    expect(speedAnswerIdFor(1000)).toBe('about-3000')
    const linearSpeed = SPEED_ANSWER_CHOICES.reduce((best, c) => (Math.abs(c.kmS - 1000) < Math.abs(best.kmS - 1000) ? c : best))
    expect(linearSpeed.id).toBe('about-300')
  })
  it('takes each answer from the measured motion, not from a trial value', () => {
    // Both answers hold whatever trial speed the learner has chosen: they take no input.
    expect(predictionOneAnswerId()).toBe(differenceAnswerIdFor(dipole(369.82).aheadMinusBehindK))
    expect(predictionOneAnswerId()).not.toBe(differenceAnswerIdFor(dipole(30000).aheadMinusBehindK))
    expect(predictionTwoAnswerId()).not.toBe(speedAnswerIdFor(30000))
  })
  it('turns a button into the value its white mark stands for, and rejects an unknown one', () => {
    expect(differenceGuessKelvin('about-0.07')).toBe(0.07)
    expect(speedGuessKmS('about-3000')).toBe(3000)
    expect(() => differenceGuessKelvin('nope')).toThrow(RangeError)
    expect(() => speedGuessKmS('nope')).toThrow(RangeError)
  })
  it('has five buttons a power of ten apart for each prediction', () => {
    for (let i = 1; i < 5; i++) {
      expect(DIFFERENCE_ANSWER_CHOICES[i].kelvin / DIFFERENCE_ANSWER_CHOICES[i - 1].kelvin).toBeCloseTo(10, 10)
      expect(SPEED_ANSWER_CHOICES[i].kmS / SPEED_ANSWER_CHOICES[i - 1].kmS).toBeCloseTo(10, 10)
    }
  })
})

describe('the module does not change with predictions (test 12)', () => {
  it('gives the same figures whichever answer a learner picks (the module takes no guess as an input)', () => {
    const before = JSON.stringify(dipole(369.82))
    for (const choice of DIFFERENCE_ANSWER_CHOICES) differenceGuessKelvin(choice.id)
    for (const choice of SPEED_ANSWER_CHOICES) speedGuessKmS(choice.id)
    expect(JSON.stringify(dipole(369.82))).toBe(before)
    expect(predictionOneAnswerId()).toBe('about-0.007')
  })
})

describe('figures for the pictures (Step 4)', () => {
  it('uses the published speed, not the rounded button', () => {
    expect(MEASURED_SPEED_KM_S).toBe(369.82)
    expect(pictureOneFigures().dipole.speedKmS).toBe(369.82)
  })
  it('gets beta from the Planck amplitude, 1.2336e-3', () => {
    expect(betaFromAmplitude(3362.08)).toBeCloseTo(1.2336e-3, 7)
    expect(betaFromAmplitude(3362.08) * SPEED_OF_LIGHT_KM_S).toBeCloseTo(369.82, 1)
  })
  it('places a value on a log ruler: ends at 0 and 1, a decade a fixed step', () => {
    expect(logFraction(1e-5, 1e-5, 1)).toBeCloseTo(0, 12)
    expect(logFraction(1, 1e-5, 1)).toBeCloseTo(1, 12)
    expect(logFraction(1e-3, 1e-5, 1)).toBeCloseTo(0.4, 12)
    expect(logFraction(0.00672, DIFFERENCE_RULER_K.min, DIFFERENCE_RULER_K.max)).toBeGreaterThan(logFraction(0.0007, DIFFERENCE_RULER_K.min, DIFFERENCE_RULER_K.max))
    expect(logFraction(369.82, SPEED_RULER_KM_S.min, SPEED_RULER_KM_S.max)).toBeCloseTo(Math.log10(369.82) / 5, 12)
    expect(() => logFraction(0, 1, 10)).toThrow(RangeError)
    expect(() => logFraction(5, 10, 1)).toThrow(RangeError)
  })
  it('has rulers that hold every guess button and the real values, and stores their ends', () => {
    expect(DIFFERENCE_RULER_K).toEqual({ min: 0.00001, max: 1 })
    expect(SPEED_RULER_KM_S).toEqual({ min: 1, max: 100000 })
    const real = pictureOneFigures().dipole.aheadMinusBehindK
    for (const c of DIFFERENCE_ANSWER_CHOICES) {
      const t = logFraction(c.kelvin, DIFFERENCE_RULER_K.min, DIFFERENCE_RULER_K.max)
      expect(t).toBeGreaterThan(0)
      expect(t).toBeLessThan(1)
    }
    for (const c of SPEED_ANSWER_CHOICES) {
      const t = logFraction(c.kmS, SPEED_RULER_KM_S.min, SPEED_RULER_KM_S.max)
      expect(t).toBeGreaterThan(0)
      expect(t).toBeLessThan(1)
    }
    expect(logFraction(real, DIFFERENCE_RULER_K.min, DIFFERENCE_RULER_K.max)).toBeGreaterThan(0)
    expect(logFraction(EARTH_ORBITAL_SPEED_KM_S, SPEED_RULER_KM_S.min, SPEED_RULER_KM_S.max)).toBeGreaterThan(0)
    expect(logFraction(PUBLISHED_SPEED_KM_S.value, SPEED_RULER_KM_S.min, SPEED_RULER_KM_S.max)).toBeLessThan(1)
  })
  it('gives the sky colour +1 ahead, about 0 sideways and about -1 behind, falling steadily', () => {
    expect(skyColourFraction(0)).toBeCloseTo(1, 12)
    expect(Math.abs(skyColourFraction(90))).toBeLessThan(1e-3)
    expect(skyColourFraction(180)).toBeCloseTo(-0.99877, 4)
    const fractions = [0, 30, 60, 90, 120, 150, 180].map((a) => skyColourFraction(a))
    for (let i = 1; i < fractions.length; i++) expect(fractions[i]).toBeLessThan(fractions[i - 1])
    expect(skyColourFraction(0, 0)).toBe(0)
  })
  it('says the warm pole is about 1 part in 810 above the average, and the difference about 1 part in 405', () => {
    const f = pictureOneFigures()
    expect(f.aheadOneInParts).toBeCloseTo(810.2, 0)
    expect(f.differenceOneInParts).toBeCloseTo(405.3, 0)
    expect(oneInParts(0.5)).toBe(2)
    expect(oneInParts(-0.25)).toBe(4)
    expect(() => oneInParts(0)).toThrow(RangeError)
  })
  it('measures the angle between two directions on the sphere', () => {
    expect(angularSeparationDegrees(10, 20, 10, 20)).toBeCloseTo(0, 6)
    expect(angularSeparationDegrees(0, 0, 90, 0)).toBeCloseTo(90, 10)
    expect(angularSeparationDegrees(0, 0, 180, 0)).toBeCloseTo(180, 10)
    expect(angularSeparationDegrees(0, 90, 123, -90)).toBeCloseTo(180, 10)
    expect(angularSeparationDegrees(264.02, 48.253, 238.2, 28.8)).toBeCloseTo(angularSeparationDegrees(238.2, 28.8, 264.02, 48.253), 12)
  })
  it("works out the quasar dipole's offset from the microwave dipole as the paper's 27.8 degrees", () => {
    expect(Math.abs(quasarCmbSeparationDegrees() - QUASAR_OFFSET_DEGREES)).toBeLessThan(0.05)
    expect(quasarCmbSeparationDegrees()).toBeCloseTo(27.79, 2)
  })
})

describe("Drawing A's trial settings (Step 5)", () => {
  it('fixes the colour scale at the measured motion\'s warm excess, 3.3642 mK', () => {
    expect(COLOUR_FULL_SCALE_K * 1000).toBeCloseTo(3.3642, 4)
    expect(COLOUR_FULL_SCALE_K).toBeCloseTo(dipole(369.82).aheadWarmerThanAverageK, 15)
  })
  it('gives the same colours as Picture 1 at the measured speed', () => {
    for (const angle of [0, 45, 90, 135, 180]) expect(trialSkyColourFraction(angle, 369.82)).toBeCloseTo(skyColourFraction(angle), 12)
  })
  it('is pale at a slow trial speed and cut off at full colour at a fast one', () => {
    expect(trialSkyColourFraction(0, 29.78)).toBeCloseTo(0.0806, 3)
    expect(trialSkyColourFraction(0, 1000)).toBe(1)
    expect(trialSkyColourFraction(180, 1000)).toBe(-1)
    expect(trialSkyColourFraction(0, 30000)).toBe(1)
    // Sideways the temperature is T0 * D, below the average by T0 * (1 - D): tiny at 370 km/s, but at 30,000 km/s (a tenth of c) it is 13.7 mK, past the colour scale.
    expect(Math.abs(trialSkyColourFraction(90, 3000))).toBeLessThan(0.1)
    expect(trialSkyColourFraction(90, 3000)).toBeLessThan(0)
    expect(trialSkyColourFraction(90, 30000)).toBe(-1)
  })
  it('shows a faster trial as a stronger colour straight ahead until it is cut off', () => {
    const a = trialSkyColourFraction(0, 30)
    const b = trialSkyColourFraction(0, 100)
    const c = trialSkyColourFraction(0, 300)
    expect(a).toBeLessThan(b)
    expect(b).toBeLessThan(c)
    expect(c).toBeLessThan(1)
  })
  it('gives the real settings back for the measured speed: ratios 1, same flag, ahead at angle 0', () => {
    const f = trialFigures(369.82, 0)
    expect(f.isMeasuredSpeed).toBe(true)
    expect(f.speedOverReal).toBe(1)
    expect(f.differenceOverReal).toBe(1)
    expect(f.temperatureAtAngleK).toBeCloseTo(f.real.aheadK, 12)
    expect(f.atAngleMinusAverageK).toBeCloseTo(f.real.aheadWarmerThanAverageK, 12)
  })
  it('gives the specification\'s difference ratios: 8.11 at 3,000 km/s and 81.5 at 30,000 km/s, and 0.0805 at 29.78 km/s', () => {
    expect(trialFigures(3000, 0).differenceOverReal).toBeCloseTo(8.1124, 3)
    expect(trialFigures(30000, 0).differenceOverReal).toBeCloseTo(81.53, 1)
    expect(trialFigures(29.78, 0).differenceOverReal).toBeCloseTo(0.0805, 3)
    expect(trialFigures(3000, 0).isMeasuredSpeed).toBe(false)
  })
  it('gives the speed ratio: 3000 km/s is 8.112 times the measured speed, and 30 km/s is 0.0811 times it', () => {
    expect(trialFigures(3000, 0).speedOverReal).toBeCloseTo(3000 / 369.82, 10)
    expect(trialFigures(3000, 0).speedOverReal).toBeCloseTo(8.1121, 3)
    expect(trialFigures(30, 0).speedOverReal).toBeCloseTo(0.0811, 3)
  })
  it('gives the temperature in the chosen direction: ahead warmer, sideways about the average, behind cooler', () => {
    const t0 = trialFigures(1000, 0)
    const t90 = trialFigures(1000, 90)
    const t180 = trialFigures(1000, 180)
    expect(t0.atAngleMinusAverageK).toBeGreaterThan(0)
    expect(t90.atAngleMinusAverageK).toBeCloseTo(2.72548 * (Math.sqrt(1 - (1000 / 299792.458) ** 2) - 1), 12)
    expect(Math.abs(t90.atAngleMinusAverageK)).toBeLessThan(1e-4)
    expect(t180.atAngleMinusAverageK).toBeLessThan(0)
    expect(t180.temperatureAtAngleK).toBeCloseTo(t180.trial.behindK, 12)
    expect(trialFigures(1000, 45).temperatureAtAngleK).toBeCloseTo(independentTemperature(45, 1000), 9)
  })
  it('matches a separate calculation at every control setting', () => {
    for (const speed of SPEED_CHOICES_KM_S) {
      const kmS = speedForChoice(speed)
      for (const angle of ANGLE_CHOICES_DEGREES) {
        const f = trialFigures(kmS, angle)
        expect(Math.abs(f.temperatureAtAngleK - independentTemperature(angle, kmS)) / f.temperatureAtAngleK).toBeLessThan(1e-6)
        const diff = independentTemperature(0, kmS) - independentTemperature(180, kmS)
        expect(Math.abs(f.trial.aheadMinusBehindK - diff) / diff).toBeLessThan(1e-6)
      }
    }
  })
})

describe('the results (Step 6)', () => {
  it('reads two numbers as "the same" only when their give-or-takes reach each other', () => {
    expect(pairReading({ value: 10, giveOrTake: 1 }, { value: 11, giveOrTake: 1 }).reading).toBe('the same')
    expect(pairReading({ value: 10, giveOrTake: 1 }, { value: 12, giveOrTake: 1 }).reading).toBe('the same') // 2 = 1 + 1, they just touch
    expect(pairReading({ value: 10, giveOrTake: 1 }, { value: 12.5, giveOrTake: 1 }).reading).toBe('less')
    expect(pairReading({ value: 13, giveOrTake: 1 }, { value: 10, giveOrTake: 1 }).reading).toBe('more')
    const p = pairReading({ value: 10, giveOrTake: 0.5 }, { value: 11, giveOrTake: 0.25 })
    expect(p.difference).toBe(1)
    expect(p.combinedGiveOrTake).toBe(0.75)
    expect(p.overlap).toBe(false)
  })
  it('fails a give-or-take ten times too wide: a tenfold looser pair that should be apart reads "the same"', () => {
    expect(pairReading({ value: 370, giveOrTake: 0.11 }, { value: 369.82, giveOrTake: 0.01 }).reading).toBe('more')
    expect(pairReading({ value: 370, giveOrTake: 1.1 }, { value: 369.82, giveOrTake: 0.1 }).reading).toBe('the same')
  })
  it('finds the speed from the Planck amplitude the same as the published speed', () => {
    const r = resultsCheckUp().speedFromAmplitude
    expect(r.reading).toBe('the same')
    expect(r.found.value).toBeCloseTo(369.816, 3)
    expect(r.found.giveOrTake).toBeCloseTo(0.0704, 3)
    expect(r.reference).toEqual(PUBLISHED_SPEED_KM_S)
    expect(r.difference).toBeLessThan(0.01)
  })
  it('finds the two analyses of the Planck amplitude the same: they differ by 0.18 and their give-or-takes add to 1.00', () => {
    const r = resultsCheckUp().twoAnalyses
    expect(r.reading).toBe('the same')
    expect(r.difference).toBeCloseTo(0.18, 10)
    expect(r.combinedGiveOrTake).toBeCloseTo(1.0, 10)
  })
  it("finds the page's first-order amplitude (3362.12 uK) the same as Planck's, inside its 0.64", () => {
    const r = resultsCheckUp().pageAmplitude
    expect(r.found.value).toBeCloseTo(3362.116, 2)
    expect(r.reading).toBe('the same')
    expect(r.difference).toBeCloseTo(0.036, 2)
  })
  it('reads the quasar dipole as more than expected, 2.22 times', () => {
    const q = resultsCheckUp().quasarSize
    expect(q.reading).toBe('more')
    expect(q.timesExpected).toBeCloseTo(2.22, 10)
    expect(q.found).toBe(0.01554)
    expect(q.expected).toBe(0.007)
  })
  it('gives the direction offset as 27.79 degrees beside the paper\'s 27.8', () => {
    const d = resultsCheckUp().direction
    expect(d.separationDegrees).toBeCloseTo(27.79, 2)
    expect(d.paperStatesDegrees).toBe(27.8)
  })
  it('gives the steps table: beta 0.0012336 (1 part in 810.6), the temperatures, 6.7242 mK and 369.82 km/s', () => {
    const t = stepsTable()
    expect(t.averageK).toBe(2.72548)
    expect(t.speedKmS).toBe(369.82)
    expect(t.beta).toBeCloseTo(1.2336e-3, 7)
    expect(t.betaOneInParts).toBeCloseTo(810.6, 1)
    expect(t.aheadK).toBeCloseTo(2.728844, 6)
    expect(t.behindK).toBeCloseTo(2.72212, 6)
    expect(t.sidewaysK).toBeCloseTo(2.725478, 6)
    expect(t.aheadMinusBehindK * 1000).toBeCloseTo(6.7242, 4)
    expect(t.amplitudeFirstOrderMicrokelvin).toBeCloseTo(3362.116, 2)
    expect(t.speedFromPublishedAmplitudeKmS).toBeCloseTo(369.816, 3)
  })
  it('turns a chance of 1 in N into a run of coin flips: the 2021 chance of 5 in 10 million is about 21 heads in a row', () => {
    expect(QUASAR_2021_CHANCE).toBe(5e-7)
    expect(coinFlipsInARow(0.5)).toBe(1)
    expect(coinFlipsInARow(0.125)).toBeCloseTo(3, 12)
    expect(coinFlipsInARow(QUASAR_2021_CHANCE)).toBeCloseTo(20.93, 2)
    expect(() => coinFlipsInARow(0)).toThrow(RangeError)
    expect(() => coinFlipsInARow(1)).toThrow(RangeError)
  })
})

describe('the tutor (Step 7)', () => {
  it('marks a guess as matched only when it is the button nearest the real value', () => {
    for (const c of DIFFERENCE_ANSWER_CHOICES) expect(differenceGuessResult(c.id)).toBe(c.id === 'about-0.007' ? 'matched' : 'did not match')
    for (const c of SPEED_ANSWER_CHOICES) expect(speedGuessResult(c.id)).toBe(c.id === 'about-300' ? 'matched' : 'did not match')
    expect(() => differenceGuessResult('nope')).toThrow(RangeError)
    expect(() => speedGuessResult('nope')).toThrow(RangeError)
  })
  it('gives the worked count: simple ahead 2.7288 K and behind 2.7221 K, within 2 millionths of a kelvin of the exact rule', () => {
    const t = tutorFigures()
    expect(t.simpleAheadK).toBeCloseTo(2.7288425, 6)
    expect(t.simpleBehindK).toBeCloseTo(2.7221175, 6)
    expect(t.simpleAheadK.toFixed(4)).toBe('2.7288')
    expect(t.simpleBehindK.toFixed(4)).toBe('2.7221')
    expect(Math.abs(t.exactMinusSimpleAheadK)).toBeLessThan(3e-6)
    expect(t.exactMinusSimpleAheadK).toBeGreaterThan(0)
  })
  it('gives twice the speed as about twice the difference, 2.00001 times', () => {
    const t = tutorFigures()
    expect(t.doubleSpeedKmS).toBeCloseTo(739.64, 10)
    expect(t.doubleSpeedDifferenceOverReal).toBeCloseTo(2, 4)
    expect(t.doubleSpeedDifferenceOverReal).toBeGreaterThan(2)
  })
  it('compares the measured speed with the Earth and with light: 12.4 times and 0.123 percent', () => {
    const t = tutorFigures()
    expect(t.timesEarthSpeed).toBeCloseTo(12.418, 2)
    expect(t.percentOfLightSpeed).toBeCloseTo(0.12336, 4)
    expect(t.planckSpeedKmS).toBeCloseTo(369.816, 3)
    expect(t.betaOneInParts).toBeCloseTo(810.6, 1)
    expect(t.differenceOneInParts).toBeCloseTo(405.3, 1)
  })
  it('carries the results check-up for the explanation to quote', () => {
    const t = tutorFigures()
    expect(t.check.quasarSize.timesExpected).toBeCloseTo(2.22, 10)
    expect(t.check.direction.separationDegrees).toBeCloseTo(27.79, 2)
    expect(t.real.aheadMinusBehindK * 1000).toBeCloseTo(6.7242, 4)
  })
})

describe('NASA\'s COBE figures for the three-map picture (Stage 1)', () => {
  it('stores "one thousandth" and "one part in 100,000" as quoted', () => {
    expect(NASA_DIPOLE_SHARE_OF_SKY).toBe(0.001)
    expect(NASA_RIPPLE_SHARE_OF_SKY).toBe(0.00001)
  })
  it('the dipole is 100 times the ripples, computed and not rounded in the module', () => {
    expect(dipoleOverRippleRatio()).toBeCloseTo(100, 10)
    expect(NASA_DIPOLE_SHARE_OF_SKY).toBeGreaterThan(NASA_RIPPLE_SHARE_OF_SKY)
  })
  it('the page\'s own beta (1.2336e-3) is about "one thousandth", within a factor of 1.3', () => {
    const beta = betaOf(MEASURED_SPEED_KM_S)
    expect(beta / NASA_DIPOLE_SHARE_OF_SKY).toBeGreaterThan(1)
    expect(beta / NASA_DIPOLE_SHARE_OF_SKY).toBeLessThan(1.3)
  })
})

describe('Stage 2: the Planck overview\'s amplitude doubt and the quasar formula', () => {
  it('stores the overview\'s +-0.99 beside NASA\'s +-0.64, leaving NASA\'s value as it was', () => {
    expect(PLANCK_OVERVIEW_AMPLITUDE_GIVE_OR_TAKE_UK).toBe(0.99)
    expect(PLANCK_DIPOLE_AMPLITUDE_UK).toEqual({ value: 3362.08, giveOrTake: 0.64 })
  })
  it('either doubt is under 0.03 percent of the amplitude (0.99 over 3362.08 is 0.0294)', () => {
    expect(doubtPercent(0.99, 3362.08)).toBeCloseTo(0.029448, 5)
    expect(doubtPercent(0.64, 3362.08)).toBeCloseTo(0.019036, 5)
    expect(doubtPercent(PLANCK_OVERVIEW_AMPLITUDE_GIVE_OR_TAKE_UK, PLANCK_DIPOLE_AMPLITUDE_UK.value)).toBeLessThan(0.03)
    expect(() => doubtPercent(-1, 3362)).toThrow(RangeError)
    expect(() => doubtPercent(1, 0)).toThrow(RangeError)
  })
  it('the kinematic dipole is [2 + x(1 + alpha)] beta: 3.5 beta for x = 1, alpha = 0.5 and 7 beta for x = 2, alpha = 1.5', () => {
    const beta = betaOf(MEASURED_SPEED_KM_S)
    expect(kinematicDipole(1, 0.5, beta)).toBeCloseTo(3.5 * beta, 12)
    expect(kinematicDipole(2, 1.5, beta)).toBeCloseTo(7 * beta, 12)
    expect(kinematicDipole(0, 0, beta)).toBeCloseTo(2 * beta, 12)
    expect(kinematicDipole(1, 1, 0)).toBe(0)
  })
  it('over the review\'s ranges at the measured speed it runs from 0.0043 to 0.0086, and the paper\'s "about 0.007" lies inside', () => {
    expect(KINEMATIC_X_RANGE).toEqual({ low: 1, high: 2 })
    expect(KINEMATIC_ALPHA_RANGE).toEqual({ low: 0.5, high: 1.5 })
    const r = kinematicDipoleRange(betaOf(MEASURED_SPEED_KM_S))
    expect(r.low).toBeCloseTo(0.0043177, 6)
    expect(r.high).toBeCloseTo(0.0086354, 6)
    expect(QUASAR_EXPECTED_AMPLITUDE).toBeGreaterThan(r.low)
    expect(QUASAR_EXPECTED_AMPLITUDE).toBeLessThan(r.high)
    expect(QUASAR_OBSERVED_AMPLITUDE).toBeGreaterThan(r.high)
  })
  it('the observed quasar dipole is above the whole shaded range, not only above "about 0.007"', () => {
    expect(QUASAR_OBSERVED_AMPLITUDE / kinematicDipoleRange(betaOf(MEASURED_SPEED_KM_S)).high).toBeGreaterThan(1.7)
  })
  it('refuses a bad beta', () => {
    expect(() => kinematicDipole(1, 1, -0.1)).toThrow(RangeError)
    expect(() => kinematicDipole(Number.NaN, 1, 0.001)).toThrow(RangeError)
  })
})

describe('Stage 3: the Planck overview\'s tables, the colour test and the field guide\'s sliders', () => {
  it('stores the five Table 2 rows as quoted (amplitude, give-or-take, direction)', () => {
    expect(DIPOLE_MEASUREMENTS.map((m) => [m.label, m.amplitudeUk.value, m.amplitudeUk.giveOrTake])).toEqual([
      ['COBE', 3358, 24],
      ['WMAP', 3355, 8],
      ['Planck 2015 (nominal)', 3364.5, 2],
      ['Planck LFI (2018)', 3364.4, 3.1],
      ['Planck HFI (2018)', 3362.08, 0.99],
    ])
    const hfi = DIPOLE_MEASUREMENTS[4]
    expect([hfi.longitudeDegrees, hfi.latitudeDegrees]).toEqual([264.021, 48.253])
    expect(DIPOLE_MEASUREMENTS[0].latitudeDegrees).toBe(48.05)
  })
  it('every one of the five reaches the HFI 2018 range, and they span 9.5 uK, 0.28 percent of it', () => {
    const a = dipoleMeasurementsAgreement()
    expect(a.reachesHfi.every((r) => r.reaches)).toBe(true)
    expect(a.reachesHfi).toHaveLength(5)
    expect(a.spreadUk).toBeCloseTo(9.5, 10)
    expect(a.spreadPercentOfHfi).toBeCloseTo(0.2826, 3)
  })
  it('a range ten times tighter would not reach (the helper is not just returning true)', () => {
    expect(rangesReach({ value: 3358, giveOrTake: 2.4 }, { value: 3362.08, giveOrTake: 0.099 })).toBe(false)
    expect(rangesReach({ value: 3358, giveOrTake: 24 }, { value: 3362.08, giveOrTake: 0.99 })).toBe(true)
  })
  it('stores the six Table 3 speeds as quoted, with the Sun\'s equal to the page\'s published speed', () => {
    expect(RELATIVE_VELOCITIES.map((v) => [v.id, v.speedKmS.value, v.speedKmS.giveOrTake])).toEqual([
      ['sun-cmb', 369.82, 0.11],
      ['sun-lsr', 17.9, 2],
      ['lsr-gc', 239, 5],
      ['gc-cmb', 565, 5],
      ['sun-lg', 299, 15],
      ['lg-cmb', 620, 15],
    ])
    expect(RELATIVE_VELOCITIES[0].speedKmS).toEqual(PUBLISHED_SPEED_KM_S)
    const gc = RELATIVE_VELOCITIES.find((v) => v.id === 'gc-cmb')!
    expect([gc.longitudeDegrees, gc.latitudeDegrees]).toEqual([265.76, 28.38])
    const lg = RELATIVE_VELOCITIES.find((v) => v.id === 'lg-cmb')!
    expect([lg.longitudeDegrees, lg.latitudeDegrees]).toEqual([271.9, 29.6])
  })
  it('the Local Group moves faster than the Sun relative to the glow, and the Galactic centre faster still than the Sun', () => {
    const speed = (id: string) => RELATIVE_VELOCITIES.find((v) => v.id === id)!.speedKmS.value
    expect(speed('lg-cmb')).toBeGreaterThan(speed('sun-cmb'))
    expect(speed('gc-cmb')).toBeGreaterThan(speed('sun-cmb'))
  })
  it('stores the FIRAS colour test as the 1994 paper gives it (2.714 +/- 0.022 K), and its range, 2.692 to 2.736 K, includes the monopole', () => {
    expect(FIRAS_DIPOLE_AMPLITUDE_MK).toEqual({ value: 3.343, giveOrTake: 0.016 })
    expect(FIRAS_DIPOLE_TEMPERATURE_K).toEqual({ value: 2.714, giveOrTake: 0.022 })
    expect(MONOPOLE_TEMPERATURE).toEqual({ value: 2.72548, giveOrTake: 0.00057 })
    expect(firasTemperatureReachesMonopole()).toBe(true)
    expect(firasTemperatureReachesMonopole(2.8)).toBe(false)
    expect(firasTemperatureReachesMonopole(2.737)).toBe(false)
    expect(firasTemperatureReachesMonopole(2.7)).toBe(true)
    expect(firasTemperatureReachesMonopole(2.693)).toBe(true)
    expect(firasTemperatureReachesMonopole(2.69)).toBe(false)
    expect(FIRAS_DIPOLE_TEMPERATURE_K.value).toBeLessThan(MONOPOLE_TEMPERATURE.value)
  })
  it('"Try it" 1 at the measured speed equals the dipole() figures, and refuses a speed outside 1 to 30,000 km/s', () => {
    const g = guideSpeedFigures(369.82)
    const d = dipole(369.82)
    expect(g.aheadK).toBeCloseTo(d.aheadK, 12)
    expect(g.behindK).toBeCloseTo(d.behindK, 12)
    expect(g.differenceMk).toBeCloseTo(6.7242, 3)
    expect(g.overMeasured).toBeCloseTo(1, 12)
    expect(guideSpeedFigures(30000).differenceMk).toBeCloseTo(548.2252, 2)
    expect(GUIDE_SPEED_MIN_KM_S).toBe(1)
    expect(GUIDE_SPEED_MAX_KM_S).toBe(30000)
    expect(() => guideSpeedFigures(0)).toThrow(RangeError)
    expect(() => guideSpeedFigures(30001)).toThrow(RangeError)
  })
  it('"Try it" 1: a bigger speed gives a bigger difference at every step of the slider', () => {
    let previous = -1
    for (const v of [1, 30, 370, 1000, 3000, 10000, 30000]) {
      const g = guideSpeedFigures(v)
      expect(g.differenceMk).toBeGreaterThan(previous)
      previous = g.differenceMk
    }
  })
  it('"Try it" 2 at the preset (x 1.5, alpha 1.0) gives 0.0062 and 2.52 times; at the top of both ranges 0.0086 and 1.80 times', () => {
    expect([GUIDE_X_PRESET, GUIDE_ALPHA_PRESET]).toEqual([1.5, 1])
    const mid = guideQuasarExpectation(GUIDE_X_PRESET, GUIDE_ALPHA_PRESET)
    expect(mid.expected).toBeCloseTo(0.0061680, 6)
    expect(mid.observedOverExpected).toBeCloseTo(2.5195, 3)
    expect(mid.factorOverCmbDipole).toBe(5)
    const top = guideQuasarExpectation(2, 1.5)
    expect(top.expected).toBeCloseTo(0.0086354, 6)
    expect(top.observedOverExpected).toBeCloseTo(1.7996, 3)
    expect(top.observedOverExpected).toBeGreaterThan(1.7)
    const bottom = guideQuasarExpectation(1, 0.5)
    expect(bottom.observedOverExpected).toBeGreaterThan(top.observedOverExpected)
  })
  it('"Try it" 2 refuses an x or alpha outside the review\'s shaded ranges', () => {
    expect(() => guideQuasarExpectation(0.9, 1)).toThrow(RangeError)
    expect(() => guideQuasarExpectation(2.1, 1)).toThrow(RangeError)
    expect(() => guideQuasarExpectation(1.5, 0.4)).toThrow(RangeError)
    expect(() => guideQuasarExpectation(1.5, 1.6)).toThrow(RangeError)
  })
})

describe('Stage 3: the review\'s radio-galaxy sigmas, stored as quoted', () => {
  it('stores 4.8 and 6.4 as the review gives them, and the combined is bigger than the radio-only', () => {
    expect(RADIO_GALAXY_SIGMA_WAGENVELD).toBe(4.8)
    expect(COMBINED_RADIO_QUASAR_SIGMA_COLLOQUIUM).toBe(6.4)
    expect(COMBINED_RADIO_QUASAR_SIGMA_COLLOQUIUM).toBeGreaterThan(RADIO_GALAXY_SIGMA_WAGENVELD)
  })
  it('the 2026 quasar reanalysis is lower than the 2021 figure and neither is changed by these', () => {
    expect(Math.max(...QUASAR_SIGNIFICANCE_FIGURES.bashir2026)).toBeLessThan(QUASAR_SIGNIFICANCE_FIGURES.secrest2021)
    expect(QUASAR_SIGNIFICANCE_FIGURES.secrest2021).toBe(4.9)
  })
})

describe('Introduction additions: the ladders of speeds and temperatures and the cooling factor', () => {
  const speed = (id: string) => SPEED_LADDER.find((r) => r.id === id)!.speedKmS
  it('converts the car and the jet from km/h to km/s (110 and 900 over 3,600)', () => {
    expect(speed('car')).toBeCloseTo(110 / 3600, 12)
    expect(speed('jet')).toBeCloseTo(0.25, 12)
    expect(speed('car')).toBeCloseTo(0.0306, 4)
  })
  it('takes the Earth\'s turning (0.4651 km/s) and orbit (29.78 km/s) from Frontier 11\'s figures', () => {
    expect(speed('spin')).toBeCloseTo(0.4651, 4)
    expect(speed('orbit')).toBeCloseTo(29.78, 10)
  })
  it('the rungs rise from the car to the orbit, and none is the Solar System relative to the glow', () => {
    const v = SPEED_LADDER.map((r) => r.speedKmS)
    for (let i = 1; i < v.length; i++) expect(v[i]).toBeGreaterThan(v[i - 1])
    expect(SPEED_LADDER.map((r) => r.id)).toEqual(['car', 'jet', 'spin', 'orbit'])
    for (const r of SPEED_LADDER) expect(Math.abs(r.speedKmS - MEASURED_SPEED_KM_S)).toBeGreaterThan(300)
  })
  it('the ratios: orbit over jet 119, spin over jet 1.86, orbit over spin 64', () => {
    const r = ladderRatios()
    expect(r.orbitOverJet).toBeCloseTo(119.12, 2)
    expect(r.spinOverJet).toBeCloseTo(1.8604, 3)
    expect(r.orbitOverSpin).toBeCloseTo(64.03, 2)
    expect(Math.round(r.orbitOverJet)).toBeGreaterThan(100)
  })
  it('positions on the speed ladder run from 0 at 0.01 km/s to 1 at 100 km/s on a squeezed scale, and refuse a speed off it', () => {
    expect(SPEED_LADDER_MIN_KM_S).toBe(0.01)
    expect(SPEED_LADDER_MAX_KM_S).toBe(100)
    expect(speedLadderPosition(0.01)).toBeCloseTo(0, 12)
    expect(speedLadderPosition(100)).toBeCloseTo(1, 12)
    expect(speedLadderPosition(1)).toBeCloseTo(0.5, 12)
    expect(speedLadderPosition(29.78)).toBeCloseTo((Math.log10(29.78) + 2) / 4, 12)
    expect(() => speedLadderPosition(0.001)).toThrow(RangeError)
    expect(() => speedLadderPosition(370)).toThrow(RangeError)
  })
  it('the glow was set free at 3,000 K and is now 1,100.7 times colder, not rounded in the module', () => {
    expect(GLOW_RELEASE_TEMPERATURE_K).toBe(3000)
    expect(coolingFactor()).toBeCloseTo(3000 / 2.72548, 10)
    expect(coolingFactor()).toBeCloseTo(1100.7, 1)
    expect(coolingFactor(2.72548, 2.72548)).toBe(1)
    expect(() => coolingFactor(0, 2.7)).toThrow(RangeError)
    expect(() => coolingFactor(3000, -1)).toThrow(RangeError)
  })
  it('stores the temperature ladder as quoted: 4.2, 294, 3,000 twice, 5,800, and the glow today', () => {
    const k = (id: string) => TEMPERATURE_LADDER.find((r) => r.id === id)!.kelvin
    expect(k('glow-today')).toBe(MICROWAVE_TEMPERATURE_K)
    expect(k('mercury')).toBe(4.2)
    expect(k('room')).toBe(294)
    expect(k('glow-released')).toBe(3000)
    expect(k('bulb')).toBe(3000)
    expect(k('sun')).toBe(5800)
    expect(TEMPERATURE_LADDER.filter((r) => r.glow).map((r) => r.id)).toEqual(['glow-today', 'glow-released'])
    expect(TEMPERATURE_LADDER.find((r) => r.id === 'mercury')!.source).toBe('NIST')
    expect(TEMPERATURE_LADDER.find((r) => r.id === 'glow-released')!.source).toBe('ESA')
  })
  it('the glow today sits below mercury\'s 4.2 K and about 0.73 K above 2 K', () => {
    expect(MICROWAVE_TEMPERATURE_K).toBeLessThan(4.2)
    expect(MICROWAVE_TEMPERATURE_K - 2).toBeCloseTo(0.72548, 5)
  })
  it('positions on the temperature ladder run from 0 at 1 K to 1 at 10,000 K, and refuse zero or a value off it', () => {
    expect(TEMPERATURE_LADDER_MIN_K).toBe(1)
    expect(TEMPERATURE_LADDER_MAX_K).toBe(10000)
    expect(temperatureLadderPosition(1)).toBe(0)
    expect(temperatureLadderPosition(10000)).toBeCloseTo(1, 12)
    expect(temperatureLadderPosition(100)).toBeCloseTo(0.5, 12)
    expect(temperatureLadderPosition(3000)).toBeCloseTo(Math.log10(3000) / 4, 12)
    expect(() => temperatureLadderPosition(0)).toThrow(RangeError)
    expect(() => temperatureLadderPosition(20000)).toThrow(RangeError)
    expect(temperatureLadderPosition(MICROWAVE_TEMPERATURE_K)).toBeLessThan(temperatureLadderPosition(4.2))
  })
})
