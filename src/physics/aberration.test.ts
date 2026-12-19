import { describe, it, expect } from 'vitest'
import {
  GAIA_SOLAR_ACCELERATION_KM_PER_S_PER_MYR,
  GAIA_SOLAR_ACCELERATION_M_PER_S2,
  PLANCK_CMB_SPEED_FRACTION,
  PLANCK_CMB_SPEED_KM_PER_S,
  SECONDS_PER_YEAR,
  SPEED_OF_LIGHT_KM_PER_S,
  accelerationKmPerSPerMillionYears,
  sidewaysLightFromFastSourceDegrees,
  aberrationCheckUp,
  angleFromAhead,
  guessMarkFor,
  labAngleOf,
  predictionMatches,
  rainRuleSidewaysAngle,
  rayAsMeasuredByTraveler,
  realSidewaysSide,
  runSky,
  sidewaysRayPush,
  smallSpeedShiftArcseconds,
  travelerAngleOf,
  wedgeCounts,
} from './aberration'
import type { SidewaysGuess } from './aberration'

// Tests for Experiment 7 (docs/experiments/spacetime-geometry/07-aberration.md, "Required Physics Tests"). The numbers in the tables
// of the specification are written out here by hand, so a wrong formula in the module cannot make a test pass.

const SPEEDS = [0.3, 0.6, 0.9, 0.99]
const LAB_ANGLES = [0, 15, 30, 45, 60, 75, 90, 105, 120, 135, 150, 165, 180]
const degrees = (radians: number) => (radians * 180) / Math.PI
const radians = (deg: number) => (deg * Math.PI) / 180

// The closed form cos θ' = (cos θ + β) ÷ (1 + β cos θ), written independently of the module (it uses acos, the module uses atan2).
function closedForm(angle: number, speed: number): number {
  return degrees(Math.acos((Math.cos(radians(angle)) + speed) / (1 + speed * Math.cos(radians(angle)))))
}

describe('speed 0 changes nothing (test 1)', () => {
  it('returns the lab angle for every angle, on both sides of the line of travel', () => {
    for (const angle of [...LAB_ANGLES, 195, 210, 270, 300, 345]) {
      expect(travelerAngleOf(angle, 0)).toBeCloseTo(angle, 9)
    }
  })
})

describe('the two routes to the same angle (test 2)', () => {
  it('the closed form agrees with the energy-and-momentum route for several angles and speeds', () => {
    for (const speed of SPEEDS) {
      for (const angle of LAB_ANGLES) {
        const viaFormula = travelerAngleOf(angle, speed)
        const viaMomentum = rayAsMeasuredByTraveler(angle, speed).starAngle
        expect(viaMomentum).toBeCloseTo(viaFormula, 7)
        expect(viaFormula).toBeCloseTo(closedForm(angle, speed), 7)
      }
    }
  })

  it('the ray keeps its momentum across the line of travel and has momentum equal to energy', () => {
    for (const speed of SPEEDS) {
      const ray = rayAsMeasuredByTraveler(60, speed)
      expect(ray.momentumAcrossTravelTimesC).toBeCloseTo(-Math.sin(radians(60)), 12)
      // a pulse of light: E = p × c for every observer
      expect(Math.hypot(ray.momentumAlongTravelTimesC, ray.momentumAcrossTravelTimesC)).toBeCloseTo(ray.energy, 9)
    }
  })
})

describe('straight ahead and straight behind do not move (test 3)', () => {
  it('stay at 0 and 180 degrees at every speed', () => {
    for (const speed of SPEEDS) {
      expect(travelerAngleOf(0, speed)).toBe(0)
      expect(travelerAngleOf(180, speed)).toBe(180)
    }
  })
})

describe('every other star moves toward the front, and the order is kept (test 4)', () => {
  it('θ is smaller for the traveler than for the lab, for 0 < θ < 180', () => {
    for (const speed of SPEEDS) {
      for (const angle of LAB_ANGLES.filter((a) => a > 0 && a < 180)) {
        expect(travelerAngleOf(angle, speed)).toBeLessThan(angle)
      }
    }
  })

  it('the traveler angle rises steadily as the lab angle rises', () => {
    for (const speed of SPEEDS) {
      let previous = -1
      for (let angle = 0; angle <= 180; angle += 5) {
        const current = travelerAngleOf(angle, speed)
        expect(current).toBeGreaterThan(previous)
        previous = current
      }
    }
  })

  it('a faster traveler moves a star further forward', () => {
    for (const angle of [30, 60, 90, 120, 150]) {
      const angles = SPEEDS.map((speed) => travelerAngleOf(angle, speed))
      for (let i = 1; i < angles.length; i += 1) expect(angles[i]).toBeLessThan(angles[i - 1])
    }
  })
})

describe('the star the lab sees sideways (test 5)', () => {
  it('is seen at arccos β: 72.5, 53.1, 25.8 and 8.1 degrees', () => {
    expect(travelerAngleOf(90, 0.3)).toBeCloseTo(72.5424, 3)
    expect(travelerAngleOf(90, 0.6)).toBeCloseTo(53.1301, 3)
    expect(travelerAngleOf(90, 0.9)).toBeCloseTo(25.8419, 3)
    expect(travelerAngleOf(90, 0.99)).toBeCloseTo(8.1096, 3)
  })

  it('equals degrees(acos(β)) at every speed', () => {
    for (const speed of SPEEDS) expect(travelerAngleOf(90, speed)).toBeCloseTo(degrees(Math.acos(speed)), 9)
  })
})

describe("the specification's table of traveler angles (test 6)", () => {
  // rows: lab angle; columns: β = 0.3, 0.6, 0.9, 0.99 (degrees), written out by hand from the specification
  const TABLE: Record<number, number[]> = {
    0: [0.0, 0.0, 0.0, 0.0],
    30: [22.2, 15.3, 7.0, 2.2],
    60: [45.9, 32.2, 15.1, 4.7],
    90: [72.5, 53.1, 25.8, 8.1],
    120: [103.6, 81.8, 43.3, 14.0],
    150: [139.9, 123.6, 81.1, 29.6],
    180: [180.0, 180.0, 180.0, 180.0],
  }

  it('matches to a tenth of a degree', () => {
    for (const [angle, expected] of Object.entries(TABLE)) {
      SPEEDS.forEach((speed, i) => {
        expect(Math.abs(travelerAngleOf(Number(angle), speed) - expected[i])).toBeLessThan(0.051)
      })
    }
  })

  it("matches the specification's worked example: β = 0.6, θ = 150 gives 123.6 degrees (a move of 26.4)", () => {
    expect(travelerAngleOf(150, 0.6)).toBeCloseTo(123.6, 1)
    expect(150 - travelerAngleOf(150, 0.6)).toBeCloseTo(26.4, 1)
  })
})

describe('round trip (test 7)', () => {
  it('labAngleOf undoes travelerAngleOf', () => {
    for (const speed of SPEEDS) {
      for (const angle of [...LAB_ANGLES, 195, 240, 300, 345]) {
        expect(labAngleOf(travelerAngleOf(angle, speed), speed)).toBeCloseTo(angle === 360 ? 0 : angle, 7)
      }
    }
  })
})

describe('symmetry about the line of travel (test 8)', () => {
  it('a star below the line is the mirror image of the one above', () => {
    for (const speed of SPEEDS) {
      for (const angle of [15, 45, 90, 135, 165]) {
        expect(travelerAngleOf(360 - angle, speed)).toBeCloseTo(360 - travelerAngleOf(angle, speed), 9)
      }
    }
  })
})

describe('the ring of 24 stars (test 9)', () => {
  it('the lab sees 11 ahead of sideways, 5 within 30 degrees of ahead and 5 within 30 degrees of behind', () => {
    const sky = runSky(0.3)
    expect(sky.stars).toHaveLength(24)
    expect(sky.countsLab).toEqual({ aheadOfSideways: 11, within30OfAhead: 5, within30OfBehind: 5 })
  })

  it("the traveler's counts match the specification's second table", () => {
    // [β, ahead of sideways, within 30 of ahead, within 30 of behind]
    const EXPECTED: [number, number, number, number][] = [
      [0.3, 15, 5, 3],
      [0.6, 17, 7, 3],
      [0.9, 21, 13, 1],
      [0.99, 23, 21, 1],
    ]
    for (const [speed, ahead, front, back] of EXPECTED) {
      expect(runSky(speed).countsTraveler).toEqual({ aheadOfSideways: ahead, within30OfAhead: front, within30OfBehind: back })
    }
  })

  it('at speed 0 the two skies are the same', () => {
    const sky = runSky(0)
    expect(sky.countsTraveler).toEqual(sky.countsLab)
    for (const star of sky.stars) expect(star.travelerAngle).toBeCloseTo(star.labAngle, 9)
  })

  it('the stars are 15 degrees apart in the lab, starting straight ahead, and a ring of 12 is 30 degrees apart', () => {
    expect(runSky(0.6).stars.map((s) => s.labAngle).slice(0, 4)).toEqual([0, 15, 30, 45])
    expect(runSky(0.6, 12).stars.map((s) => s.labAngle).slice(0, 4)).toEqual([0, 30, 60, 90])
  })

  it('the wedge counts treat stars exactly at 90, 30 and 150 degrees as the specification does', () => {
    expect(wedgeCounts([90, 270])).toEqual({ aheadOfSideways: 0, within30OfAhead: 0, within30OfBehind: 0 })
    expect(wedgeCounts([30, 330])).toEqual({ aheadOfSideways: 2, within30OfAhead: 2, within30OfBehind: 0 })
    expect(wedgeCounts([150, 210])).toEqual({ aheadOfSideways: 0, within30OfAhead: 0, within30OfBehind: 2 })
    expect(angleFromAhead(345)).toBeCloseTo(15, 9)
  })
})

describe('the lab angle that the traveler sees sideways (test 10)', () => {
  it('is arccos(−β): 107.5, 126.9, 154.2 and 171.9 degrees', () => {
    expect(runSky(0.3).labAngleSeenAsSideways).toBeCloseTo(107.4576, 3)
    expect(runSky(0.6).labAngleSeenAsSideways).toBeCloseTo(126.8699, 3)
    expect(runSky(0.9).labAngleSeenAsSideways).toBeCloseTo(154.1581, 3)
    expect(runSky(0.99).labAngleSeenAsSideways).toBeCloseTo(171.8904, 3)
    for (const speed of SPEEDS) expect(runSky(speed).labAngleSeenAsSideways).toBeCloseTo(degrees(Math.acos(-speed)), 9)
  })

  it('and the traveler then sees it at exactly 90 degrees', () => {
    for (const speed of SPEEDS) expect(travelerAngleOf(runSky(speed).labAngleSeenAsSideways, speed)).toBeCloseTo(90, 7)
  })
})

describe('the transformed ray is a consistent ray (test 11)', () => {
  it('sin² θ′ + cos² θ′ = 1 and the energy is positive for every angle and speed offered', () => {
    for (const speed of SPEEDS) {
      for (let angle = 0; angle < 360; angle += 7.5) {
        const ray = rayAsMeasuredByTraveler(angle, speed)
        expect(ray.energy).toBeGreaterThan(0)
        const cos = -ray.momentumAlongTravelTimesC / ray.energy
        const sin = -ray.momentumAcrossTravelTimesC / ray.energy
        expect(cos * cos + sin * sin).toBeCloseTo(1, 9)
      }
    }
  })

  it('the light energy ratio is (1 + β cos θ) ÷ D, as the specification says (shown in Experiment 8, not here)', () => {
    const speed = 0.6
    expect(rayAsMeasuredByTraveler(0, speed).energy).toBeCloseTo(2, 9)
    expect(rayAsMeasuredByTraveler(90, speed).energy).toBeCloseTo(1.25, 9)
    expect(rayAsMeasuredByTraveler(180, speed).energy).toBeCloseTo(0.5, 9)
  })
})

describe('out-of-range input (test 12)', () => {
  it('throws a RangeError for a speed below 0 or at or above c', () => {
    for (const speed of [-0.1, 1, 1.2, NaN, Infinity]) {
      expect(() => travelerAngleOf(90, speed)).toThrow(RangeError)
      expect(() => labAngleOf(90, speed)).toThrow(RangeError)
      expect(() => runSky(speed)).toThrow(RangeError)
      expect(() => rayAsMeasuredByTraveler(90, speed)).toThrow(RangeError)
    }
  })

  it('throws a RangeError for a star count below 1 or not a whole number, and for an angle that is not a number', () => {
    for (const count of [0, -3, 2.5, NaN]) expect(() => runSky(0.6, count)).toThrow(RangeError)
    expect(() => travelerAngleOf(NaN, 0.6)).toThrow(RangeError)
  })
})

describe('the everyday rain comparison (test 13)', () => {
  it('gives 73.3, 59.0, 48.0 and 45.3 degrees', () => {
    expect(rainRuleSidewaysAngle(0.3)).toBeCloseTo(73.3, 1)
    expect(rainRuleSidewaysAngle(0.6)).toBeCloseTo(59.0, 1)
    expect(rainRuleSidewaysAngle(0.9)).toBeCloseTo(48.0, 1)
    expect(rainRuleSidewaysAngle(0.99)).toBeCloseTo(45.3, 1)
  })

  it('agrees with the real answer within a degree at 0.3c and not at 0.9c', () => {
    expect(Math.abs(rainRuleSidewaysAngle(0.3) - travelerAngleOf(90, 0.3))).toBeLessThan(1)
    expect(Math.abs(rainRuleSidewaysAngle(0.9) - travelerAngleOf(90, 0.9))).toBeGreaterThan(20)
  })
})

// ---- The audit of 2026-11-23: the guess mark and the check-up (docs/audit/spacetime-geometry/07-draft-wording.md, section 8)
const GUESSES: SidewaysGuess[] = ['same', 'ahead', 'behind']

describe('the real side of sideways (audit test a)', () => {
  it('is "ahead" at every speed offered and "same" at speed 0', () => {
    for (const speed of SPEEDS) expect(realSidewaysSide(speed)).toBe('ahead')
    expect(realSidewaysSide(0)).toBe('same')
  })
})

describe('the white guess mark (audit test b)', () => {
  it('starts at the sideways position for every guess', () => {
    for (const guess of GUESSES) expect(guessMarkFor(guess).startAngle).toBe(90)
  })

  it('has no arrow for "same", and an arrow toward straight ahead (smaller angle) or straight behind (larger angle)', () => {
    expect(guessMarkFor('same')).toEqual({ startAngle: 90, endAngle: 90, hasArrow: false })
    const ahead = guessMarkFor('ahead')
    const behind = guessMarkFor('behind')
    expect(ahead.hasArrow).toBe(true)
    expect(ahead.endAngle).toBeLessThan(90)
    expect(behind.hasArrow).toBe(true)
    expect(behind.endAngle).toBeGreaterThan(90)
  })

  it('is the same object for the same guess whatever the speed (it takes no speed)', () => {
    expect(guessMarkFor.length).toBe(1)
    expect(guessMarkFor('ahead')).toEqual(guessMarkFor('ahead'))
  })
})

describe('whether a guess matched, for the tutor (audit test c)', () => {
  it('is true only for "ahead" at 0.3c, 0.6c, 0.9c and 0.99c', () => {
    for (const speed of SPEEDS) {
      expect(predictionMatches('ahead', speed)).toBe(true)
      expect(predictionMatches('same', speed)).toBe(false)
      expect(predictionMatches('behind', speed)).toBe(false)
    }
  })

  it('is true only for "same" at speed 0', () => {
    expect(predictionMatches('same', 0)).toBe(true)
    expect(predictionMatches('ahead', 0)).toBe(false)
  })
})

describe('the check-up (audit test d)', () => {
  it('agrees between the formula and the energy-and-momentum route, at every speed offered', () => {
    for (const speed of SPEEDS) expect(aberrationCheckUp(speed).largestRouteDifference).toBeLessThan(1e-9)
  })

  it('leaves the star straight ahead at 0 and the star straight behind at 180', () => {
    for (const speed of SPEEDS) {
      const check = aberrationCheckUp(speed)
      expect(check.aheadStarTravelerAngle).toBe(0)
      expect(check.behindStarTravelerAngle).toBe(180)
    }
  })

  it('keeps all 24 stars and their order round the ring', () => {
    for (const speed of SPEEDS) {
      const check = aberrationCheckUp(speed)
      expect(check.labStarCount).toBe(24)
      expect(check.travelerStarCount).toBe(24)
      expect(check.orderUnchanged).toBe(true)
    }
  })

  it('rejects a speed that is not allowed', () => {
    expect(() => aberrationCheckUp(1)).toThrow(RangeError)
    expect(() => aberrationCheckUp(-0.1)).toThrow(RangeError)
  })
})

describe('the tutor’s Earth example (audit test e)', () => {
  it('gives about 20.5 arcseconds for Earth’s mean orbital speed of 29.78 km/s, computed from speed ÷ c', () => {
    expect(smallSpeedShiftArcseconds(29.78)).toBeCloseTo((29.78 / 299792.458) * (180 / Math.PI) * 3600, 3)
    expect(smallSpeedShiftArcseconds(29.78)).toBeGreaterThan(20.4)
    expect(smallSpeedShiftArcseconds(29.78)).toBeLessThan(20.6)
    expect(smallSpeedShiftArcseconds(0)).toBe(0)
  })

  it('throws a RangeError for a negative speed or one at or above c', () => {
    expect(() => smallSpeedShiftArcseconds(-1)).toThrow(RangeError)
    expect(() => smallSpeedShiftArcseconds(299792.458)).toThrow(RangeError)
  })
})

describe('the push of the sideways star\u2019s ray, for the tutor\u2019s explanation (audit test f)', () => {
  // [speed, D, push toward the back = speed / D, energy = 1 / D, angle, rain-rule angle], written out by hand from the draft wording's table.
  const TABLE: [number, number, number, number, number, number][] = [
    [0.3, 0.954, 0.314, 1.048, 72.5, 73.3],
    [0.6, 0.8, 0.75, 1.25, 53.1, 59.0],
    [0.9, 0.436, 2.065, 2.294, 25.8, 48.0],
    [0.99, 0.141, 7.018, 7.089, 8.1, 45.3],
  ]

  it('matches the table: the push across is 1, the push toward the back is speed / D, the energy is 1 / D', () => {
    for (const [speed, , backward, energy, angle, rain] of TABLE) {
      const push = sidewaysRayPush(speed)
      expect(push.labPushAcross).toBe(1)
      expect(push.labPushAlong).toBe(0)
      expect(push.travelerPushAcross).toBeCloseTo(1, 9)
      expect(push.travelerPushBackward).toBeCloseTo(backward, 2)
      expect(push.travelerEnergy).toBeCloseTo(energy, 2)
      expect(push.starAngle).toBeCloseTo(angle, 1)
      expect(push.rainRuleAngle).toBeCloseTo(rain, 1)
    }
  })

  it('has an energy equal to the size of the push, as it must for light', () => {
    for (const speed of [0.1, ...SPEEDS]) {
      const push = sidewaysRayPush(speed)
      expect(push.travelerPushSize).toBeCloseTo(push.travelerEnergy, 9)
    }
  })

  it('turns the push round to the same angle as the formula: atan2(across, backward) is the traveler\u2019s angle for the sideways star', () => {
    for (const speed of SPEEDS) {
      const push = sidewaysRayPush(speed)
      const angle = degrees(Math.atan2(push.travelerPushAcross, push.travelerPushBackward))
      expect(angle).toBeCloseTo(travelerAngleOf(90, speed), 9)
      expect(push.starAngle).toBeCloseTo(travelerAngleOf(90, speed), 9)
    }
  })

  it('gives the rain rule a push toward the back equal to the speed itself, smaller than the real one', () => {
    for (const speed of SPEEDS) {
      const push = sidewaysRayPush(speed)
      expect(push.rainRulePushBackward).toBe(speed)
      expect(push.travelerPushBackward).toBeGreaterThan(push.rainRulePushBackward)
    }
  })

  it('throws a RangeError for a speed that is not allowed', () => {
    expect(() => sidewaysRayPush(1)).toThrow(RangeError)
    expect(() => sidewaysRayPush(-0.5)).toThrow(RangeError)
  })
})

describe('added detail (Gravity 7 pass): the microwave background, Gaia and a fast source (docs/audit/spacetime-geometry/07-enrichment-draft-wording.md)', () => {
  it('K1. the Planck speed of 369 km/s shifts a sideways star by about 254 arcseconds, 12.4 times the Earth\'s 20.49', () => {
    const planck = smallSpeedShiftArcseconds(PLANCK_CMB_SPEED_KM_PER_S)
    expect(planck).toBeCloseTo(253.9, 1)
    expect(planck / smallSpeedShiftArcseconds(29.78)).toBeCloseTo(12.4, 1)
    expect(planck / 60).toBeCloseTo(4.23, 2) // arcminutes
  })

  it('K2. Planck\'s 369 km/s and its 0.00123 c agree to 0.2 percent', () => {
    expect(PLANCK_CMB_SPEED_KM_PER_S / SPEED_OF_LIGHT_KM_PER_S / PLANCK_CMB_SPEED_FRACTION).toBeGreaterThan(0.998)
    expect(PLANCK_CMB_SPEED_KM_PER_S / SPEED_OF_LIGHT_KM_PER_S / PLANCK_CMB_SPEED_FRACTION).toBeLessThan(1.002)
  })

  it('K3. Gaia\'s acceleration is about 7.3 mm/s more each year and 7.32 km/s per million years, within 1 percent of the paper\'s 7.33', () => {
    expect(GAIA_SOLAR_ACCELERATION_M_PER_S2 * SECONDS_PER_YEAR * 1000).toBeCloseTo(7.32, 2) // millimetres per second a year
    const perMyr = accelerationKmPerSPerMillionYears(GAIA_SOLAR_ACCELERATION_M_PER_S2)
    expect(perMyr).toBeCloseTo(7.32, 2)
    expect(Math.abs(perMyr / GAIA_SOLAR_ACCELERATION_KM_PER_S_PER_MYR - 1)).toBeLessThan(0.01)
  })

  it('K4. no acceleration gives no change, a larger one gives a larger change, and a bad value is refused', () => {
    expect(accelerationKmPerSPerMillionYears(0)).toBe(0)
    expect(accelerationKmPerSPerMillionYears(2e-10)).toBeLessThan(accelerationKmPerSPerMillionYears(4e-10))
    expect(() => accelerationKmPerSPerMillionYears(-1)).toThrow(RangeError)
    expect(() => accelerationKmPerSPerMillionYears(NaN)).toThrow(RangeError)
  })

  it('K5. light a fast source sends sideways leaves at 53.13, 25.84, 8.11 and 2.56 degrees from its motion at 0.6c, 0.9c, 0.99c and 0.999c', () => {
    expect(sidewaysLightFromFastSourceDegrees(0.6)).toBeCloseTo(53.13, 2)
    expect(sidewaysLightFromFastSourceDegrees(0.9)).toBeCloseTo(25.84, 2)
    expect(sidewaysLightFromFastSourceDegrees(0.99)).toBeCloseTo(8.11, 2)
    expect(sidewaysLightFromFastSourceDegrees(0.999)).toBeCloseTo(2.56, 2)
  })

  it('K6. it agrees with this page\'s own sideways-star result and with the closed form', () => {
    for (const speed of [0.3, 0.6, 0.9, 0.99]) {
      expect(sidewaysLightFromFastSourceDegrees(speed)).toBeCloseTo(travelerAngleOf(90, speed), 6)
      expect(closedForm(90, speed)).toBeCloseTo(sidewaysLightFromFastSourceDegrees(speed), 6) // cos θ' = β, written independently
    }
  })

  it('K7. it is 90 degrees at rest, shrinks as the speed grows, and is close to 1 ÷ γ (in radians) for large speeds', () => {
    expect(sidewaysLightFromFastSourceDegrees(0)).toBeCloseTo(90, 9)
    expect(sidewaysLightFromFastSourceDegrees(0.9)).toBeLessThan(sidewaysLightFromFastSourceDegrees(0.6))
    const speed = 0.999
    const oneOverGamma = Math.sqrt(1 - speed * speed)
    expect(Math.abs(radians(sidewaysLightFromFastSourceDegrees(speed)) / oneOverGamma - 1)).toBeLessThan(0.02)
    expect(() => sidewaysLightFromFastSourceDegrees(1)).toThrow(RangeError)
  })
})


import {
  BRADLEY_SIX_MONTH_CHANGE_DEGREES,
  EARTH_ORBITAL_SPEED_KM_PER_S,
  GUIDE_SPEED_SLIDER,
  bradleySunlightTimeShortfall,
  guideSpeedFraction,
  guideSpeedMarks,
  parkerSpeedKmPerS,
  protonSpeedFractionFromKineticGeV,
  sidewaysShiftArcseconds,
  speedFractionOfKmPerS,
} from './aberration'

describe('Field guide: how big is the shift? (19 December 2026)', () => {
  const mark = (id: string) => guideSpeedMarks().find((m) => m.id === id)!

  it('L1. Earth\'s 29.78 km/s shifts a sideways star by 20.49 arcseconds, which the page already says is about 20.5', () => {
    expect(sidewaysShiftArcseconds(mark('earth').speed)).toBeCloseTo(20.49, 1)
  })

  it('L2. the exact shift is 90 degrees minus the traveler\'s angle, for every speed, and agrees with the small-speed version to within 10 parts per million up to 400 km/s', () => {
    for (const speed of [0.001, 0.3, 0.6, 0.9, 0.99]) {
      expect(sidewaysShiftArcseconds(speed) / 3600).toBeCloseTo(90 - travelerAngleOf(90, speed), 9)
    }
    for (const kmPerS of [10, 29.78, 192, 369]) {
      expect(sidewaysShiftArcseconds(speedFractionOfKmPerS(kmPerS)) / smallSpeedShiftArcseconds(kmPerS)).toBeCloseTo(1, 5)
    }
  })

  it('L3. NASA\'s 430,000 miles per hour is 192.2 km/s, and shifts a sideways star by 132 arcseconds', () => {
    expect(parkerSpeedKmPerS()).toBeCloseTo(192.23, 1)
    expect(sidewaysShiftArcseconds(mark('parker').speed)).toBeCloseTo(132.3, 0)
  })

  it('L4. the Sun\'s 369 km/s through the microwave background shifts it by 254 arcseconds, the page\'s figure', () => {
    expect(sidewaysShiftArcseconds(mark('cmb').speed)).toBeCloseTo(254, 0)
  })

  it('L5. 0.6c shifts the sideways star by 36.87 degrees, so the traveler sees it 53.13 degrees from straight ahead', () => {
    expect(sidewaysShiftArcseconds(0.6) / 3600).toBeCloseTo(36.87, 2)
    expect(travelerAngleOf(90, 0.6)).toBeCloseTo(53.13, 2)
  })

  it('L6. a 6.8 TeV proton has a speed within 10^-8 of c, and sees the sideways star about 28.5 arcseconds from straight ahead', () => {
    const beta = protonSpeedFractionFromKineticGeV(6800)
    expect(1 - beta).toBeLessThan(1e-8)
    expect(1 - beta).toBeGreaterThan(5e-9)
    expect(90 * 3600 - sidewaysShiftArcseconds(beta)).toBeCloseTo(28.46, 1)
    expect(() => protonSpeedFractionFromKineticGeV(-1)).toThrow()
  })

  it('L7. the shift grows with speed but never reaches 90 degrees; speeds at or above c are refused', () => {
    const marks = guideSpeedMarks().map((m) => sidewaysShiftArcseconds(m.speed))
    expect(marks.every((s) => s < 90 * 3600)).toBe(true)
    expect(sidewaysShiftArcseconds(0.99)).toBeGreaterThan(sidewaysShiftArcseconds(0.6))
    expect(() => sidewaysShiftArcseconds(1)).toThrow()
    expect(() => speedFractionOfKmPerS(299792.458)).toThrow()
  })

  it('L8. the slider runs from 1 km/s to just under c, starts at Earth\'s speed, and never returns a speed of 1', () => {
    expect(guideSpeedFraction(GUIDE_SPEED_SLIDER.minExponent) * 299792.458).toBeCloseTo(1, 9)
    expect(guideSpeedFraction(GUIDE_SPEED_SLIDER.startExponent) * 299792.458).toBeCloseTo(EARTH_ORBITAL_SPEED_KM_PER_S, 9)
    expect(guideSpeedFraction(GUIDE_SPEED_SLIDER.maxExponent)).toBeLessThan(1)
    expect(() => sidewaysShiftArcseconds(guideSpeedFraction(GUIDE_SPEED_SLIDER.maxExponent))).not.toThrow()
  })

  it('L9. MacTutor\'s two sunlight times differ by 1.6 percent, and Bradley\'s six-month change of 0.01 degree is 36 arcseconds, near twice Earth\'s 20.5 (41)', () => {
    expect(bradleySunlightTimeShortfall()).toBeCloseTo(0.016, 3)
    const sixMonths = BRADLEY_SIX_MONTH_CHANGE_DEGREES * 3600
    expect(sixMonths).toBeCloseTo(36, 9)
    expect(Math.abs(sixMonths - 2 * sidewaysShiftArcseconds(mark('earth').speed)) / sixMonths).toBeLessThan(0.2)
  })
})
