import { describe, it, expect } from 'vitest'
import {
  BOTERMANN_FREQUENCY_ACCURACY_PPB,
  BOTERMANN_ION_SPEED_FRACTION,
  BOTERMANN_TIME_DILATION_PRECISION_PPB,
  SS433_JET_SPEED_FRACTION,
  SS433_JET_SPEED_RANGE_FRACTION,
  aheadBehindFactorProduct,
  crossingShiftFraction,
  crossingShiftSpeedKmPerS,
  smallSpeedSidewaysShift,
  colorSideOf,
  dopplerCheckUpRows,
  einsteinFrequencyFactor,
  everydayFrequencyFactorOf,
  factorCurve,
  frequencyFactorFromTravelerAngle,
  frequencyFactorOf,
  guessMarkWavelength,
  labCrossingAngle,
  predictionMatches,
  rangeOf,
  runDoppler,
  travelerCrossingAngle,
  wavelengthNm,
} from './dopplerShift'
import { rayAsMeasuredByTraveler, travelerAngleOf } from './aberration'
import { dopplerFactorFor } from './gravitationalWaveRedshiftExperiment'

// Tests for Experiment 8 (docs/experiments/spacetime-geometry/08-doppler-shift.md, "Required Physics Tests"). The numbers in the
// tables of the specification are written out here by hand, so a wrong formula in the module cannot make a test pass.

const SPEEDS = [0.3, 0.6, 0.9, 0.99]
const LAB_ANGLES = [0, 15, 30, 45, 60, 75, 90, 105, 120, 135, 150, 165, 180]
const dilation = (speed: number) => Math.sqrt(1 - speed * speed)

describe('speed 0 changes nothing (test 1)', () => {
  it('has factor 1 at every angle, on both sides of the line of travel', () => {
    for (const angle of [...LAB_ANGLES, 195, 270, 345]) {
      expect(frequencyFactorOf(angle, 0)).toBe(1)
      expect(everydayFrequencyFactorOf(angle, 0)).toBe(1)
    }
  })
})

describe('the three routes to the same factor (tests 2 and 3)', () => {
  it('the lab-angle form equals the traveler-angle form for the same star', () => {
    for (const speed of SPEEDS) {
      for (const angle of LAB_ANGLES) {
        const viaTraveler = frequencyFactorFromTravelerAngle(travelerAngleOf(angle, speed), speed)
        expect(viaTraveler).toBeCloseTo(frequencyFactorOf(angle, speed), 7)
      }
    }
  })

  it('equals the energy of the ray as the traveler measures it (the energy-and-momentum route of Experiment 5)', () => {
    for (const speed of SPEEDS) {
      for (const angle of LAB_ANGLES) {
        expect(rayAsMeasuredByTraveler(angle, speed).energy).toBeCloseTo(frequencyFactorOf(angle, speed), 9)
      }
    }
  })
})

describe('straight ahead and straight behind (test 4)', () => {
  const ahead = [1.363, 2.0, 4.359, 14.107]
  const behind = [0.734, 0.5, 0.229, 0.071]
  it('has (1 + β) ÷ D straight ahead and (1 − β) ÷ D straight behind, as in the specification table', () => {
    SPEEDS.forEach((speed, i) => {
      expect(frequencyFactorOf(0, speed)).toBeCloseTo(ahead[i], 3)
      expect(frequencyFactorOf(180, speed)).toBeCloseTo(behind[i], 3)
      expect(frequencyFactorOf(0, speed)).toBeCloseTo((1 + speed) / dilation(speed), 9)
      expect(frequencyFactorOf(180, speed)).toBeCloseTo((1 - speed) / dilation(speed), 9)
    })
  })

  it('the factor straight behind is the receding-source factor of Gravitational Waves Experiment 5', () => {
    for (const speed of SPEEDS) {
      expect(frequencyFactorOf(180, speed)).toBeCloseTo(dopplerFactorFor(speed), 9)
    }
  })
})

describe('the sideways star (test 5)', () => {
  const expected = [1.048, 1.25, 2.294, 7.089]
  it('has factor 1 ÷ D, while the everyday factor is exactly 1', () => {
    SPEEDS.forEach((speed, i) => {
      expect(frequencyFactorOf(90, speed)).toBeCloseTo(expected[i], 3)
      expect(frequencyFactorOf(90, speed)).toBeCloseTo(1 / dilation(speed), 9)
      expect(everydayFrequencyFactorOf(90, speed)).toBe(1)
    })
  })
})

describe('the factor falls steadily as the angle rises (test 6)', () => {
  it('is strictly lower at every larger angle from 0 to 180 degrees', () => {
    for (const speed of SPEEDS) {
      for (let i = 1; i < LAB_ANGLES.length; i += 1) {
        expect(frequencyFactorOf(LAB_ANGLES[i], speed)).toBeLessThan(frequencyFactorOf(LAB_ANGLES[i - 1], speed))
      }
    }
  })
})

describe('the table of factors (test 7)', () => {
  // Written out by hand from the specification, for lab angles 0, 30, 60, 90, 120, 150, 180.
  const table: Record<number, number[]> = {
    0.3: [1.363, 1.321, 1.206, 1.048, 0.891, 0.776, 0.734],
    0.6: [2.0, 1.9, 1.625, 1.25, 0.875, 0.6, 0.5],
    0.9: [4.359, 4.082, 3.327, 2.294, 1.262, 0.506, 0.229],
    0.99: [14.107, 13.167, 10.598, 7.089, 3.58, 1.011, 0.071],
  }
  it('matches the specification to three decimal places', () => {
    for (const speed of SPEEDS) {
      ;[0, 30, 60, 90, 120, 150, 180].forEach((angle, i) => {
        expect(frequencyFactorOf(angle, speed)).toBeCloseTo(table[speed][i], 3)
      })
    }
  })
})

describe('where blue turns to red (test 8)', () => {
  it('is at 98.8, 109.5, 128.8 and 150.2 degrees in the lab’s sky', () => {
    const expected = [98.8, 109.5, 128.8, 150.2]
    SPEEDS.forEach((speed, i) => expect(labCrossingAngle(speed) as number).toBeCloseTo(expected[i], 1))
  })

  it('is ahead of sideways in the traveler’s sky, at arccos((1 − D) ÷ β), and the factor is 1 there', () => {
    const expected = [Math.acos((1 - dilation(0.3)) / 0.3), Math.acos((1 - dilation(0.6)) / 0.6), Math.acos((1 - dilation(0.9)) / 0.9), Math.acos((1 - dilation(0.99)) / 0.99)]
    SPEEDS.forEach((speed, i) => {
      const angle = travelerCrossingAngle(speed) as number
      expect(angle).toBeLessThan(90)
      expect(angle).toBeCloseTo((expected[i] * 180) / Math.PI, 9)
      expect(frequencyFactorFromTravelerAngle(angle, speed)).toBeCloseTo(1, 9)
      expect(frequencyFactorOf(labCrossingAngle(speed) as number, speed)).toBeCloseTo(1, 9)
      // 70.5 degrees at 0.6c, from the specification's worked example
    })
    expect(travelerCrossingAngle(0.6) as number).toBeCloseTo(70.5, 1)
  })

  it('is null at speed 0, where there is no shift', () => {
    expect(labCrossingAngle(0)).toBeNull()
    expect(travelerCrossingAngle(0)).toBeNull()
  })
})

describe('the ring of 24 stars (test 9)', () => {
  it('has 13, 15, 17 and 21 stars shifted toward blue and 11, 9, 7 and 3 toward red', () => {
    const blue = [13, 15, 17, 21]
    const red = [11, 9, 7, 3]
    SPEEDS.forEach((speed, i) => {
      const result = runDoppler(speed)
      expect(result.stars).toHaveLength(24)
      expect(result.towardBlueCount).toBe(blue[i])
      expect(result.towardRedCount).toBe(red[i])
    })
  })

  it('has no shift at all for the lab itself (speed 0): all 24 stars at factor 1', () => {
    const result = runDoppler(0)
    expect(result.towardBlueCount).toBe(0)
    expect(result.towardRedCount).toBe(0)
    result.stars.forEach((star) => expect(star.factor).toBe(1))
  })
})

describe('relativistic = everyday ÷ D (test 10)', () => {
  it('holds at every angle and speed', () => {
    for (const speed of SPEEDS) {
      for (const angle of LAB_ANGLES) {
        expect(frequencyFactorOf(angle, speed)).toBeCloseTo(everydayFrequencyFactorOf(angle, speed) / dilation(speed), 9)
      }
    }
  })

  it('gives the everyday numbers of the specification at 0.6c: 1.6 ahead, 1.0 sideways, 0.4 behind', () => {
    expect(everydayFrequencyFactorOf(0, 0.6)).toBeCloseTo(1.6, 12)
    expect(everydayFrequencyFactorOf(90, 0.6)).toBeCloseTo(1, 12)
    expect(everydayFrequencyFactorOf(180, 0.6)).toBeCloseTo(0.4, 12)
  })
})

describe('wavelength and range (test 11)', () => {
  it('has the wavelengths of the specification for a 550-nanometre source', () => {
    const ahead = [404, 275, 126, 39]
    const sideways = [525, 440, 240, 78]
    const behind = [750, 1100, 2397, 7759]
    SPEEDS.forEach((speed, i) => {
      const result = runDoppler(speed)
      expect(result.stars[0].wavelengthNm).toBeCloseTo(ahead[i], 0)
      expect(result.stars[6].wavelengthNm).toBeCloseTo(sideways[i], 0)
      expect(result.stars[12].wavelengthNm).toBeCloseTo(behind[i], 0)
    })
  })

  it('divides the wavelength by the factor', () => {
    expect(wavelengthNm(550, 2)).toBe(275)
    expect(wavelengthNm(550, 0.5)).toBe(1100)
  })

  it('includes both ends of the visible range at 400 and 700 nanometres', () => {
    expect(rangeOf(399.9)).toBe('ultraviolet')
    expect(rangeOf(400)).toBe('visible')
    expect(rangeOf(550)).toBe('visible')
    expect(rangeOf(700)).toBe('visible')
    expect(rangeOf(700.1)).toBe('infrared')
  })

  it('puts the 0.6c stars straight ahead in the ultraviolet and straight behind in the infrared, and the sideways one in the visible', () => {
    const result = runDoppler(0.6)
    expect(result.stars[0].range).toBe('ultraviolet')
    expect(result.stars[6].range).toBe('visible')
    expect(result.stars[12].range).toBe('infrared')
  })
})

describe('symmetry above and below the line of travel (test 12)', () => {
  it('gives the same factor for θ and 360 − θ', () => {
    for (const speed of SPEEDS) {
      for (const angle of LAB_ANGLES) {
        expect(frequencyFactorOf(360 - angle, speed)).toBeCloseTo(frequencyFactorOf(angle, speed), 12)
      }
    }
  })
})

describe('out-of-range inputs (test 13)', () => {
  it('throws a RangeError for a speed below 0 or at or above c', () => {
    for (const bad of [-0.1, 1, 1.5, Number.NaN]) {
      expect(() => frequencyFactorOf(90, bad)).toThrow(RangeError)
      expect(() => frequencyFactorFromTravelerAngle(90, bad)).toThrow(RangeError)
      expect(() => everydayFrequencyFactorOf(90, bad)).toThrow(RangeError)
      expect(() => runDoppler(bad)).toThrow(RangeError)
      expect(() => labCrossingAngle(bad)).toThrow(RangeError)
    }
  })

  it('throws a RangeError for a non-positive wavelength or factor', () => {
    expect(() => wavelengthNm(0, 1)).toThrow(RangeError)
    expect(() => wavelengthNm(550, 0)).toThrow(RangeError)
    expect(() => rangeOf(-5)).toThrow(RangeError)
    expect(() => runDoppler(0.6, 0)).toThrow(RangeError)
  })

  it('throws a RangeError for an angle that is not a number', () => {
    expect(() => frequencyFactorOf(Number.NaN, 0.6)).toThrow(RangeError)
  })
})

describe('every star has a positive factor', () => {
  it('has a positive factor for every star at every speed', () => {
    for (const speed of SPEEDS) {
      runDoppler(speed).stars.forEach((star) => expect(star.factor).toBeGreaterThan(0))
    }
  })
})

// Added for the audit (docs/audit/spacetime-geometry/08-draft-wording.md, section 8).

describe('colorSideOf and predictionMatches', () => {
  it('is bluer straight ahead and sideways, and redder straight behind, at every speed offered', () => {
    for (const speed of SPEEDS) {
      expect(colorSideOf(frequencyFactorOf(0, speed))).toBe('bluer')
      expect(colorSideOf(frequencyFactorOf(90, speed))).toBe('bluer')
      expect(colorSideOf(frequencyFactorOf(180, speed))).toBe('redder')
    }
  })
  it('says same only for a factor of 1, and rejects a non-positive factor', () => {
    expect(colorSideOf(1)).toBe('same')
    expect(colorSideOf(1.000001)).toBe('bluer')
    expect(colorSideOf(0.999999)).toBe('redder')
    expect(() => colorSideOf(0)).toThrow(RangeError)
  })
  it('matches a guess only when it is on the real side, for all nine combinations at 0.6c', () => {
    const sides = ['bluer', 'same', 'redder'] as const
    for (const guess of sides) {
      expect(predictionMatches(guess, frequencyFactorOf(0, 0.6))).toBe(guess === 'bluer')
      expect(predictionMatches(guess, frequencyFactorOf(90, 0.6))).toBe(guess === 'bluer')
      expect(predictionMatches(guess, frequencyFactorOf(180, 0.6))).toBe(guess === 'redder')
    }
  })
})

describe('guessMarkWavelength', () => {
  it('puts bluer on the short side, same on the lab line and redder on the long side', () => {
    expect(guessMarkWavelength('bluer')).toBe(480)
    expect(guessMarkWavelength('same')).toBe(550)
    expect(guessMarkWavelength('redder')).toBe(620)
    expect(guessMarkWavelength('bluer', 600)).toBe(530)
  })
  it('rejects a non-positive source wavelength', () => {
    expect(() => guessMarkWavelength('same', 0)).toThrow(RangeError)
  })
})

describe('einsteinFrequencyFactor (1905, section 7)', () => {
  it('gives 2.0 for an observer moving straight toward the source and 0.5 straight away, at 0.6c', () => {
    expect(einsteinFrequencyFactor(180, 0.6)).toBeCloseTo(2, 12)
    expect(einsteinFrequencyFactor(0, 0.6)).toBeCloseTo(0.5, 12)
    expect(einsteinFrequencyFactor(90, 0.6)).toBeCloseTo(1.25, 12)
  })
  it('equals the module’s factor for the star at lab angle θ when φ = 180° − θ', () => {
    for (const speed of SPEEDS) {
      for (const angle of LAB_ANGLES) expect(einsteinFrequencyFactor(180 - angle, speed)).toBeCloseTo(frequencyFactorOf(angle, speed), 10)
    }
  })
  it('rejects a speed of c or more', () => {
    expect(() => einsteinFrequencyFactor(0, 1)).toThrow(RangeError)
  })
})

describe('dopplerCheckUpRows', () => {
  it('has six rows, all agreeing, at every speed offered', () => {
    for (const speed of SPEEDS) {
      const rows = dopplerCheckUpRows(speed)
      expect(rows).toHaveLength(6)
      for (const row of rows) {
        expect(row.agrees).toBe(true)
        expect(row.reading).toBe('the same')
      }
    }
  })
  it('gives the 0.6c numbers: straight behind 0.5, sideways 1.25, crossing factor 1', () => {
    const rows = dopplerCheckUpRows(0.6)
    expect(rows[3].expected).toBeCloseTo(0.5, 12)
    expect(rows[3].found).toBeCloseTo(0.5, 12)
    expect(rows[4].expected).toBeCloseTo(1.25, 12)
    expect(rows[5].found).toBeCloseTo(1, 12)
  })
})

describe('factorCurve', () => {
  it('starts at (1 + β) ÷ D, ends at (1 − β) ÷ D, falls steadily, and crosses 1 at the lab crossing angle', () => {
    for (const speed of SPEEDS) {
      const curve = factorCurve(speed, 180)
      expect(curve[0].factor).toBeCloseTo((1 + speed) / dilation(speed), 10)
      expect(curve[180].factor).toBeCloseTo((1 - speed) / dilation(speed), 10)
      for (let i = 1; i < curve.length; i++) expect(curve[i].factor).toBeLessThan(curve[i - 1].factor)
      const cross = labCrossingAngle(speed) as number
      expect(frequencyFactorOf(cross, speed)).toBeCloseTo(1, 10)
    }
  })
  it('has the everyday factor equal to the real factor times D, and 1 at sideways', () => {
    const curve = factorCurve(0.6, 90)
    for (const point of curve) expect(point.everydayFactor).toBeCloseTo(point.factor * 0.8, 10)
    expect(curve[45].labAngle).toBe(90)
    expect(curve[45].everydayFactor).toBe(1)
  })
  it('rejects bad steps', () => {
    expect(() => factorCurve(0.6, 0)).toThrow(RangeError)
    expect(() => factorCurve(0.6, 2.5)).toThrow(RangeError)
  })
})

describe('added detail (Gravity 7 pass): a laboratory test, SS 433 and small speeds (docs/audit/spacetime-geometry/08-enrichment-draft-wording.md)', () => {
  it('L1. at the Botermann speed the factors ahead and behind are 1.4217 and 0.7034, and their product is 1', () => {
    const beta = BOTERMANN_ION_SPEED_FRACTION
    expect(frequencyFactorOf(0, beta)).toBeCloseTo(1.4217, 4)
    expect(frequencyFactorOf(180, beta)).toBeCloseTo(0.7034, 4)
    expect(aheadBehindFactorProduct(beta)).toBeCloseTo(1, 12)
  })

  it('L2. without time dilation the product is 1 − β², 0.886 at the Botermann speed, 11 percent short of 1', () => {
    const beta = BOTERMANN_ION_SPEED_FRACTION
    expect(aheadBehindFactorProduct(beta, false)).toBeCloseTo(0.8858, 4)
    expect(aheadBehindFactorProduct(beta, false)).toBeCloseTo(1 - beta * beta, 12)
    expect(1 - aheadBehindFactorProduct(beta, false)).toBeGreaterThan(0.11)
  })

  it('L3. the product is exactly 1 with time dilation at every speed, and below 1 without it for every speed above 0', () => {
    for (const speed of [0.1, 0.3, 0.6, 0.9, 0.99]) {
      expect(aheadBehindFactorProduct(speed)).toBeCloseTo(1, 12)
      expect(aheadBehindFactorProduct(speed, false)).toBeLessThan(1)
    }
    expect(aheadBehindFactorProduct(0, false)).toBe(1)
    expect(() => aheadBehindFactorProduct(1)).toThrow(RangeError)
  })

  it('L4. the Botermann figures are as the abstract states', () => {
    expect(BOTERMANN_ION_SPEED_FRACTION).toBe(0.338)
    expect(BOTERMANN_FREQUENCY_ACCURACY_PPB).toBe(4)
    expect(BOTERMANN_TIME_DILATION_PRECISION_PPB).toBe(2.3)
  })

  it('L5. at the SS 433 speed the crossing shift is γ − 1 = 0.0370, about 11,100 km/s', () => {
    expect(crossingShiftFraction(SS433_JET_SPEED_FRACTION)).toBeCloseTo(0.0370, 4)
    expect(crossingShiftSpeedKmPerS(SS433_JET_SPEED_FRACTION)).toBeCloseTo(11089, -1)
    expect(SS433_JET_SPEED_RANGE_FRACTION[0]).toBeLessThan(SS433_JET_SPEED_FRACTION)
    expect(SS433_JET_SPEED_RANGE_FRACTION[1]).toBeGreaterThan(SS433_JET_SPEED_FRACTION)
  })

  it('L6. the crossing shift is the page\'s own sideways-star result: 1 ÷ D − 1 equals frequencyFactorOf(90) − 1 at every speed', () => {
    for (const speed of [0.1, 0.3, 0.6, 0.9, 0.99]) {
      expect(crossingShiftFraction(speed)).toBeCloseTo(frequencyFactorOf(90, speed) - 1, 12)
    }
    expect(crossingShiftFraction(0.6)).toBeCloseTo(0.25, 12)
    expect(crossingShiftFraction(0)).toBe(0)
  })

  it('L7. for 29.78 km/s the sideways shift is about 4.9 × 10⁻⁹, within 0.1 percent of γ − 1', () => {
    const small = smallSpeedSidewaysShift(29.78)
    expect(small / 4.93e-9).toBeCloseTo(1, 2)
    const exact = crossingShiftFraction(29.78 / 299792.458)
    expect(Math.abs(small / exact - 1)).toBeLessThan(0.001)
    expect(() => smallSpeedSidewaysShift(-1)).toThrow(RangeError)
    expect(() => smallSpeedSidewaysShift(299792.458)).toThrow(RangeError)
  })
})

