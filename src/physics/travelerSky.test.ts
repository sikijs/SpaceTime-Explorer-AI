import { describe, it, expect } from 'vitest'
import { frequencyFactorFromTravelerAngle } from './dopplerShift'
import {
  brightnessFactorFromTravelerAngle,
  brightnessFactorOf,
  everydayBrightnessFactorOf,
  runTravelerSky,
  ASSUMED_SPECTRAL_SLOPE,
  FAIGLER_MAZEH_SMALLEST_AMPLITUDE,
  VAN_KERKWIJK_RADIAL_VELOCITY_ACCURACY_KM_PER_S,
  movingStarBrightnessChange,
  travelerSmallSpeedBrightnessChange,
} from './travelerSky'
import { frequencyFactorOf, labCrossingAngle, runDoppler } from './dopplerShift'
import { rayAsMeasuredByTraveler, travelerAngleOf } from './aberration'

// Tests for Experiment 9 (docs/experiments/spacetime-geometry/09-the-travelers-whole-sky.md, "Required Physics Tests"). The numbers in the
// specification's table are written out here by hand, so a wrong formula in the module cannot make a test pass.

const SPEEDS = [0.3, 0.6, 0.9, 0.99]
const LAB_ANGLES = [0, 15, 30, 45, 60, 75, 90, 105, 120, 135, 150, 165, 180]
const dilation = (speed: number) => Math.sqrt(1 - speed * speed)

describe('speed 0 changes nothing (test 1)', () => {
  it('has factor 1 at every angle, on both sides of the line of travel', () => {
    for (const angle of [...LAB_ANGLES, 195, 270, 345]) {
      expect(brightnessFactorOf(angle, 0)).toBe(1)
      expect(everydayBrightnessFactorOf(angle, 0)).toBe(1)
    }
  })
})

describe('the brightness factor is the square of the color factor (test 2)', () => {
  it('equals frequencyFactorOf squared at several angles and speeds', () => {
    for (const speed of SPEEDS) {
      for (const angle of LAB_ANGLES) {
        expect(brightnessFactorOf(angle, speed)).toBeCloseTo(frequencyFactorOf(angle, speed) ** 2, 9)
      }
    }
  })
})

describe('the other routes to the same factor (tests 3 and 4)', () => {
  it('the lab-angle form equals the traveler-angle form for the same star', () => {
    for (const speed of SPEEDS) {
      for (const angle of LAB_ANGLES) {
        const viaTraveler = brightnessFactorFromTravelerAngle(travelerAngleOf(angle, speed), speed)
        expect(viaTraveler).toBeCloseTo(brightnessFactorOf(angle, speed), 6)
      }
    }
  })

  it('equals the square of the energy of the ray as the traveler measures it (Experiment 5)', () => {
    for (const speed of SPEEDS) {
      for (const angle of LAB_ANGLES) {
        expect(rayAsMeasuredByTraveler(angle, speed).energy ** 2).toBeCloseTo(brightnessFactorOf(angle, speed), 8)
      }
    }
  })
})

describe('straight ahead and straight behind (test 5)', () => {
  it('has (1 + β) ÷ (1 − β) straight ahead and (1 − β) ÷ (1 + β) straight behind, as in the specification table', () => {
    const ahead = [1.857, 4.0, 19.0, 199.0]
    const behind = [0.538, 0.25, 0.053, 0.005]
    SPEEDS.forEach((speed, i) => {
      expect(brightnessFactorOf(0, speed)).toBeCloseTo(ahead[i], 3)
      expect(brightnessFactorOf(180, speed)).toBeCloseTo(behind[i], 3)
      expect(brightnessFactorOf(0, speed)).toBeCloseTo((1 + speed) / (1 - speed), 9)
      expect(brightnessFactorOf(180, speed)).toBeCloseTo((1 - speed) / (1 + speed), 9)
    })
  })
})

describe('the star the lab sees sideways (test 6)', () => {
  it('has the factor 1 ÷ D², and the everyday factor is exactly 1', () => {
    const expected = [1.099, 1.563, 5.263, 50.251]
    SPEEDS.forEach((speed, i) => {
      expect(brightnessFactorOf(90, speed)).toBeCloseTo(expected[i], 3)
      expect(brightnessFactorOf(90, speed)).toBeCloseTo(1 / dilation(speed) ** 2, 9)
      expect(everydayBrightnessFactorOf(90, speed)).toBe(1)
    })
  })
})

describe('the factor falls from straight ahead to straight behind (test 7)', () => {
  it('falls steadily as the angle rises from 0 to 180 degrees, at every speed above 0', () => {
    for (const speed of SPEEDS) {
      let previous = Infinity
      for (const angle of LAB_ANGLES) {
        const factor = brightnessFactorOf(angle, speed)
        expect(factor).toBeLessThan(previous)
        previous = factor
      }
    }
  })
})

describe('the specification table (test 8)', () => {
  const angles = [0, 30, 60, 90, 120, 150, 180]
  const table: Record<number, number[]> = {
    0.3: [1.857, 1.744, 1.453, 1.099, 0.794, 0.602, 0.538],
    0.6: [4.0, 3.608, 2.641, 1.563, 0.766, 0.361, 0.25],
    0.9: [19.0, 16.665, 11.066, 5.263, 1.592, 0.256, 0.053],
    0.99: [199.0, 173.357, 112.313, 50.251, 12.815, 1.022, 0.005],
  }
  it('matches the table to the digits written there', () => {
    for (const speed of SPEEDS) {
      angles.forEach((angle, i) => {
        const factor = brightnessFactorOf(angle, speed)
        // The table gives three decimals, except the last digits of the largest values, so compare to a relative tolerance.
        expect(Math.abs(factor - table[speed][i]) / table[speed][i]).toBeLessThan(0.01)
      })
    }
  })
})

describe('counts and the crossing line (test 9)', () => {
  it('has 13/11, 15/9, 17/7 and 21/3 stars brighter/dimmer, the same as the blueshifted and redshifted counts of Experiment 8', () => {
    const expected: [number, number][] = [
      [13, 11],
      [15, 9],
      [17, 7],
      [21, 3],
    ]
    SPEEDS.forEach((speed, i) => {
      const sky = runTravelerSky(speed)
      expect(sky.stars).toHaveLength(24)
      expect([sky.brighterCount, sky.dimmerCount]).toEqual(expected[i])
      expect(sky.brighterCount).toBe(sky.towardBlueCount)
      expect(sky.dimmerCount).toBe(sky.towardRedCount)
    })
  })

  it('is exactly 1 at the crossing angle of Experiment 8', () => {
    for (const speed of SPEEDS) {
      const crossing = labCrossingAngle(speed) as number
      expect(brightnessFactorOf(crossing, speed)).toBeCloseTo(1, 9)
      expect(runTravelerSky(speed).labCrossingAngle).toBeCloseTo(crossing, 9)
    }
  })

  it('has every star at factor 1 for the lab (speed 0)', () => {
    const sky = runTravelerSky(0)
    for (const star of sky.stars) expect(star.brightnessFactor).toBe(1)
    expect(sky.brighterCount).toBe(0)
    expect(sky.dimmerCount).toBe(0)
  })
})

describe('relativistic factor against the everyday one (test 10)', () => {
  it('is the everyday factor divided by D², at every angle and speed', () => {
    for (const speed of SPEEDS) {
      for (const angle of LAB_ANGLES) {
        expect(brightnessFactorOf(angle, speed)).toBeCloseTo(everydayBrightnessFactorOf(angle, speed) / dilation(speed) ** 2, 8)
      }
    }
  })

  it('has the everyday factor (1 + β cos θ)² written out by hand', () => {
    expect(everydayBrightnessFactorOf(0, 0.6)).toBeCloseTo(2.56, 9)
    expect(everydayBrightnessFactorOf(180, 0.6)).toBeCloseTo(0.16, 9)
    expect(everydayBrightnessFactorOf(60, 0.6)).toBeCloseTo(1.69, 9)
  })
})

describe('brighter exactly when bluer (test 11)', () => {
  it('has a factor above 1 for the brightness exactly where the color factor is above 1, and below 1 exactly where it is below 1', () => {
    for (const speed of SPEEDS) {
      const sky = runTravelerSky(speed)
      const doppler = runDoppler(speed)
      sky.stars.forEach((star, i) => {
        const color = doppler.stars[i].factor
        expect(star.brightnessFactor > 1).toBe(color > 1)
        expect(star.brightnessFactor < 1).toBe(color < 1)
        expect(star.brightnessFactor).toBeCloseTo(color * color, 9)
        expect(star.labAngle).toBe(doppler.stars[i].labAngle)
        expect(star.wavelengthNm).toBe(doppler.stars[i].wavelengthNm)
      })
    }
  })
})

describe('symmetry about the line of travel (test 12)', () => {
  it('gives the same factor at θ and 360° − θ', () => {
    for (const speed of SPEEDS) {
      for (const angle of [15, 30, 60, 90, 120, 150, 165]) {
        expect(brightnessFactorOf(360 - angle, speed)).toBeCloseTo(brightnessFactorOf(angle, speed), 12)
      }
    }
  })
})

describe('out-of-range input (test 13)', () => {
  it('throws RangeError for a speed below 0 or at or above 1, and for a non-finite angle', () => {
    expect(() => brightnessFactorOf(0, -0.1)).toThrow(RangeError)
    expect(() => brightnessFactorOf(0, 1)).toThrow(RangeError)
    expect(() => brightnessFactorOf(0, 1.5)).toThrow(RangeError)
    expect(() => brightnessFactorOf(Number.NaN, 0.5)).toThrow(RangeError)
    expect(() => brightnessFactorOf(Number.POSITIVE_INFINITY, 0.5)).toThrow(RangeError)
    expect(() => brightnessFactorFromTravelerAngle(0, 1)).toThrow(RangeError)
    expect(() => everydayBrightnessFactorOf(0, -1)).toThrow(RangeError)
    expect(() => runTravelerSky(1)).toThrow(RangeError)
  })
})

// ---- Audit additions (docs/audit/spacetime-geometry/09-draft-wording.md, section 8) ----
import { checkUpRows, guessMarkerFactor, outcomeOfFactor, waveStrengthRatioOf } from './travelerSky'

describe('the guess markers on the brightness bar', () => {
  it('stands at x10, x1 and x0.1, on the side of the lab line that matches the guess', () => {
    expect(guessMarkerFactor('brighter')).toBe(10)
    expect(guessMarkerFactor('same')).toBe(1)
    expect(guessMarkerFactor('dimmer')).toBe(0.1)
    expect(guessMarkerFactor('brighter')).toBeGreaterThan(1)
    expect(guessMarkerFactor('dimmer')).toBeLessThan(1)
  })
})

describe('outcomeOfFactor', () => {
  it('reads a factor as brighter, the same or dimmer', () => {
    expect(outcomeOfFactor(4)).toBe('brighter')
    expect(outcomeOfFactor(1)).toBe('same')
    expect(outcomeOfFactor(1 + 1e-12)).toBe('same')
    expect(outcomeOfFactor(0.25)).toBe('dimmer')
  })
  it('gives brighter for the star ahead and the sideways star, and dimmer behind, at every speed', () => {
    for (const speed of SPEEDS) {
      const stars = runTravelerSky(speed).stars
      expect(outcomeOfFactor(stars[0].brightnessFactor)).toBe('brighter')
      expect(outcomeOfFactor(stars[6].brightnessFactor)).toBe('brighter')
      expect(outcomeOfFactor(stars[12].brightnessFactor)).toBe('dimmer')
    }
  })
})

describe("Einstein's 1905 wave-strength ratio (section 7)", () => {
  it('equals the brightness factor at every star and speed', () => {
    for (const speed of SPEEDS) {
      for (const angle of [...LAB_ANGLES, 195, 270, 345]) {
        expect(waveStrengthRatioOf(angle, speed)).toBeCloseTo(brightnessFactorOf(angle, speed), 9)
      }
    }
  })
  it('gives 4.00, 1.5625 and 0.25 at 0.6c ahead, sideways and behind (written by hand)', () => {
    expect(waveStrengthRatioOf(0, 0.6)).toBeCloseTo(4, 9)
    expect(waveStrengthRatioOf(90, 0.6)).toBeCloseTo(1.5625, 9)
    expect(waveStrengthRatioOf(180, 0.6)).toBeCloseTo(0.25, 9)
  })
  it('is 1 at speed 0 and throws for a bad speed or angle', () => {
    expect(waveStrengthRatioOf(37, 0)).toBe(1)
    expect(() => waveStrengthRatioOf(0, -0.1)).toThrow(RangeError)
    expect(() => waveStrengthRatioOf(0, 1)).toThrow(RangeError)
    expect(() => waveStrengthRatioOf(Number.NaN, 0.5)).toThrow(RangeError)
  })
})

describe('the check-up rows', () => {
  it('has three rows, all "the same", at the four speeds', () => {
    for (const speed of SPEEDS) {
      const rows = checkUpRows(speed)
      expect(rows.map((row) => row.labAngle)).toEqual([0, 90, 180])
      for (const row of rows) expect(row.reading).toBe('the same')
    }
  })
  it('carries the 0.6c numbers', () => {
    const rows = checkUpRows(0.6)
    expect(rows[0].found).toBeCloseTo(4, 9)
    expect(rows[1].found).toBeCloseTo(1.5625, 9)
    expect(rows[2].found).toBeCloseTo(0.25, 9)
  })
})

describe('added detail (Gravity 7 pass): Einstein\'s statements, Kepler stars and the small-speed rule (docs/audit/spacetime-geometry/09-enrichment-draft-wording.md)', () => {
  it('M1. at 0.6c straight ahead the factor is 4.00, equal to (1 + β) ÷ (1 − β), and straight behind it is 0.25', () => {
    expect(brightnessFactorOf(0, 0.6)).toBeCloseTo(4, 12)
    expect(brightnessFactorOf(0, 0.6)).toBeCloseTo((1 + 0.6) / (1 - 0.6), 12)
    expect(brightnessFactorOf(180, 0.6)).toBeCloseTo(0.25, 12)
  })

  it('M2. for every speed the factor ahead equals (1 + β) ÷ (1 − β) and the factor behind equals (1 − β) ÷ (1 + β)', () => {
    for (const speed of [0.1, 0.3, 0.6, 0.9, 0.99]) {
      expect(brightnessFactorOf(0, speed)).toBeCloseTo((1 + speed) / (1 - speed), 9)
      expect(brightnessFactorOf(180, speed)).toBeCloseTo((1 - speed) / (1 + speed), 9)
    }
  })

  it('M3. the factor ahead grows without limit as the speed approaches c: 199 at 0.99c and above 100,000 at 0.99999c', () => {
    expect(brightnessFactorOf(0, 0.99)).toBeCloseTo(199, 6)
    expect(brightnessFactorOf(0, 0.99999)).toBeGreaterThan(1e5)
    expect(brightnessFactorOf(0, 0.999)).toBeGreaterThan(brightnessFactorOf(0, 0.99))
  })

  it('M4. a star moving at 10 km/s with (3 − α) = 3 changes by 1.0 × 10⁻⁴, one part in 10,000', () => {
    const change = movingStarBrightnessChange(10, ASSUMED_SPECTRAL_SLOPE)
    expect(change).toBeCloseTo(1.0e-4, 6)
    expect(change / FAIGLER_MAZEH_SMALLEST_AMPLITUDE).toBeGreaterThan(0.99)
    expect(change / FAIGLER_MAZEH_SMALLEST_AMPLITUDE).toBeLessThan(1.04)
  })

  it('M5. the change is proportional to the speed and falls as α rises, and the speed of 1 km/s that Kepler could infer gives one tenth of that', () => {
    expect(movingStarBrightnessChange(20, 0)).toBeCloseTo(2 * movingStarBrightnessChange(10, 0), 15)
    expect(movingStarBrightnessChange(10, 1)).toBeLessThan(movingStarBrightnessChange(10, 0))
    expect(movingStarBrightnessChange(VAN_KERKWIJK_RADIAL_VELOCITY_ACCURACY_KM_PER_S, 0)).toBeCloseTo(movingStarBrightnessChange(10, 0) / 10, 15)
  })

  it('M6. the moving-star and moving-traveler small-speed forms agree only when (3 − α) = 2, that is α = 1', () => {
    const speedKmPerS = 10
    const beta = speedKmPerS / 299792.458
    expect(movingStarBrightnessChange(speedKmPerS, 1)).toBeCloseTo(travelerSmallSpeedBrightnessChange(beta), 15)
    expect(movingStarBrightnessChange(speedKmPerS, 0)).not.toBeCloseTo(travelerSmallSpeedBrightnessChange(beta), 8)
  })

  it('M7. this page\'s factor straight ahead at a small speed is about 1 + 2β, within 0.1 percent of the change at β = 0.001', () => {
    const beta = 0.001
    expect((brightnessFactorOf(0, beta) - 1) / travelerSmallSpeedBrightnessChange(beta)).toBeCloseTo(1, 2)
    expect(travelerSmallSpeedBrightnessChange(0)).toBe(0)
  })

  it('M8. bad inputs are refused', () => {
    expect(() => movingStarBrightnessChange(-1, 0)).toThrow(RangeError)
    expect(() => movingStarBrightnessChange(299792.458, 0)).toThrow(RangeError)
    expect(() => movingStarBrightnessChange(10, NaN)).toThrow(RangeError)
    expect(() => travelerSmallSpeedBrightnessChange(1)).toThrow(RangeError)
  })
})


import {
  BRANDEKER_CONE_DEGREES,
  BRANDEKER_CONE_SPEED,
  BRANDEKER_STREAK_ONE_MINUS_SPEED,
  CMB_ANISOTROPY_FRACTION,
  CMB_TEMPERATURE_KELVIN,
  NASA_LOCAL_GROUP_SPEED_KM_PER_S,
  SUN_SPEED_THROUGH_CMB_KM_PER_S,
  dipoleAmplitudeMilliKelvin,
  dipoleToAnisotropyRatio,
  evenGlowEnergyShareWithin,
  evenGlowRingShares,
  glowTemperatureKelvin,
  lightYearsPerShipSecondFromGap,
} from './travelerSky'

describe('Field guide: the microwave sky and an even glow (19 December 2026)', () => {
  const sun = SUN_SPEED_THROUGH_CMB_KM_PER_S / 299792.458

  it('N1. 369 km/s through a 2.728 K glow gives a dipole of 3.36 mK, and NASA\'s 600 km/s for the Local Group 5.46 mK', () => {
    expect(dipoleAmplitudeMilliKelvin(SUN_SPEED_THROUGH_CMB_KM_PER_S)).toBeCloseTo(3.358, 2)
    expect(dipoleAmplitudeMilliKelvin(NASA_LOCAL_GROUP_SPEED_KM_PER_S)).toBeCloseTo(5.46, 2)
  })

  it('N2. the Sun\'s speed is 0.12 percent of c ("one thousandth"), about 120 times the one-part-in-100,000 fluctuations ("about a hundred times")', () => {
    expect(sun).toBeCloseTo(0.00123, 5)
    expect(dipoleToAnisotropyRatio(SUN_SPEED_THROUGH_CMB_KM_PER_S, CMB_ANISOTROPY_FRACTION)).toBeGreaterThan(100)
    expect(dipoleToAnisotropyRatio(SUN_SPEED_THROUGH_CMB_KM_PER_S)).toBeLessThan(150)
  })

  it('N3. straight ahead the glow is warmer by 3.36 mK and straight behind cooler by 3.36 mK, to a hundredth of a millikelvin', () => {
    const ahead = glowTemperatureKelvin(sun, 0) - CMB_TEMPERATURE_KELVIN
    const behind = CMB_TEMPERATURE_KELVIN - glowTemperatureKelvin(sun, 180)
    expect(ahead * 1000).toBeCloseTo(3.36, 2)
    expect(behind * 1000).toBeCloseTo(3.356, 2)
    expect(ahead).toBeGreaterThan(behind)
  })

  it('N4. the direction the lab sees sideways is warmer by about 2 millionths of a kelvin: the page\'s sideways effect, at second order', () => {
    const sideways = glowTemperatureKelvin(sun, Math.acos(sun) * (180 / Math.PI)) - CMB_TEMPERATURE_KELVIN
    expect(sideways * 1e6).toBeCloseTo(2.07, 1)
  })

  it('N5. with no speed the rings of the sky share an even glow by solid angle: 0.76, 5.94, 43.3 and 50 percent', () => {
    const rings = evenGlowRingShares(0)
    expect(rings.map((r) => r.travelerShare)).toEqual(rings.map((r) => r.labShare))
    expect(rings[0].labShare).toBeCloseTo(0.0076, 4)
    expect(rings[1].labShare).toBeCloseTo(0.0594, 4)
    expect(rings[2].labShare).toBeCloseTo(0.4330, 4)
    expect(rings[3].labShare).toBeCloseTo(0.5, 12)
  })

  it('N6. the shares of the traveler and of the lab each add up to 1 at every speed, and the limit of a tiny speed matches no speed', () => {
    for (const speed of [1e-12, 0.0012, 0.3, 0.6, 0.9, 0.99]) {
      const rings = evenGlowRingShares(speed)
      expect(rings.reduce((a, r) => a + r.travelerShare, 0)).toBeCloseTo(1, 9)
      expect(rings.reduce((a, r) => a + r.labShare, 0)).toBeCloseTo(1, 9)
    }
    expect(evenGlowEnergyShareWithin(1e-12, 30)).toBeCloseTo(evenGlowEnergyShareWithin(0, 30), 6)
  })

  it('N7. the closed form agrees with adding up (f\' ÷ f)⁴ over the traveler\'s sky by an independent numerical sum', () => {
    for (const speed of [0.3, 0.6, 0.9]) {
      for (const cone of [10, 45, 120]) {
        const steps = 20000
        let part = 0
        let whole = 0
        for (let i = 0; i < steps; i++) {
          const angle = ((i + 0.5) / steps) * 180
          const weight = frequencyFactorFromTravelerAngle(angle, speed) ** 4 * Math.sin((angle * Math.PI) / 180)
          whole += weight
          if (angle <= cone) part += weight
        }
        expect(evenGlowEnergyShareWithin(speed, cone)).toBeCloseTo(part / whole, 3)
      }
    }
  })

  it('N8. at 0.99c, 93.6 percent of an even glow\'s energy is within 10 degrees of straight ahead: "almost all", as Brandeker says', () => {
    const share = evenGlowEnergyShareWithin(BRANDEKER_CONE_SPEED, BRANDEKER_CONE_DEGREES)
    expect(share).toBeCloseTo(0.936, 2)
    expect(share).toBeGreaterThan(0.9)
  })

  it('N9. the forward cone\'s share grows with speed; Brandeker\'s film speed is about 0.9 light-years per ship second', () => {
    const shares = [0.1, 0.3, 0.6, 0.9, 0.99].map((s) => evenGlowEnergyShareWithin(s, 10))
    for (let i = 1; i < shares.length; i++) expect(shares[i]).toBeGreaterThan(shares[i - 1])
    expect(lightYearsPerShipSecondFromGap(BRANDEKER_STREAK_ONE_MINUS_SPEED)).toBeCloseTo(0.915, 2)
    expect(() => lightYearsPerShipSecondFromGap(0)).toThrow()
    expect(() => evenGlowEnergyShareWithin(1, 10)).toThrow()
    expect(() => evenGlowEnergyShareWithin(0.5, 200)).toThrow()
  })
})
