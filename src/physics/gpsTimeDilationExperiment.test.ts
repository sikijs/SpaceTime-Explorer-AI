import { describe, expect, it } from 'vitest'
import {
  CROSSOVER_ORBITAL_RADIUS_METERS,
  EARTH_GM,
  EARTH_RADIUS_METERS,
  runGpsTimeDilationExperiment,
} from './gpsTimeDilationExperiment'

const ISS_ORBITAL_RADIUS_METERS = EARTH_RADIUS_METERS + 400_000
const GPS_ORBITAL_RADIUS_METERS = EARTH_RADIUS_METERS + 20_200_000

describe('runGpsTimeDilationExperiment', () => {
  it('computes orbital speed from sqrt(EARTH_GM / orbitalRadiusMeters)', () => {
    for (const radius of [7e6, 1e7, 2.6571e7, 4.2164e7]) {
      const result = runGpsTimeDilationExperiment(radius)
      expect(result.orbitalSpeedMetersPerSecond).toBeCloseTo(Math.sqrt(EARTH_GM / radius), 6)
    }
  })

  it('orbital speed strictly decreases as orbital radius increases', () => {
    const radii = [7e6, 1e7, 1.5e7, 2.6571e7, 4.2164e7]
    const speeds = radii.map((r) => runGpsTimeDilationExperiment(r).orbitalSpeedMetersPerSecond)
    for (let i = 1; i < speeds.length; i++) {
      expect(speeds[i]).toBeLessThan(speeds[i - 1])
    }
  })

  it('speed effect is always negative, and its magnitude strictly decreases as radius increases', () => {
    const radii = [7e6, 1e7, 1.5e7, 2.6571e7, 4.2164e7]
    const magnitudes = radii.map((r) => {
      const result = runGpsTimeDilationExperiment(r)
      expect(result.speedEffectFraction).toBeLessThan(0)
      return Math.abs(result.speedEffectFraction)
    })
    for (let i = 1; i < magnitudes.length; i++) {
      expect(magnitudes[i]).toBeLessThan(magnitudes[i - 1])
    }
  })

  it('gravity effect is always positive, and strictly increases as radius increases', () => {
    const radii = [7e6, 1e7, 1.5e7, 2.6571e7, 4.2164e7]
    const values = radii.map((r) => {
      const result = runGpsTimeDilationExperiment(r)
      expect(result.gravityEffectFraction).toBeGreaterThan(0)
      return result.gravityEffectFraction
    })
    for (let i = 1; i < values.length; i++) {
      expect(values[i]).toBeGreaterThan(values[i - 1])
    }
  })

  it('net effect is approximately zero at the crossover orbital radius', () => {
    const result = runGpsTimeDilationExperiment(CROSSOVER_ORBITAL_RADIUS_METERS)
    expect(result.netEffectFraction).toBeCloseTo(0, 9)
  })

  it('crossover orbital radius equals 1.5 * EARTH_RADIUS_METERS exactly', () => {
    expect(CROSSOVER_ORBITAL_RADIUS_METERS).toBe(1.5 * EARTH_RADIUS_METERS)
  })

  it('net effect is negative at the ISS\'s real altitude and positive at GPS altitude', () => {
    const iss = runGpsTimeDilationExperiment(ISS_ORBITAL_RADIUS_METERS)
    const gps = runGpsTimeDilationExperiment(GPS_ORBITAL_RADIUS_METERS)
    expect(iss.netEffectFraction).toBeLessThan(0)
    expect(gps.netEffectFraction).toBeGreaterThan(0)
  })

  it('matches the real, published GPS correction of approximately +38 microseconds/day', () => {
    const gps = runGpsTimeDilationExperiment(GPS_ORBITAL_RADIUS_METERS)
    expect(gps.netMicrosecondsPerDay).toBeCloseTo(38.5, 0)
    expect(gps.speedEffectFraction * 86400 * 1_000_000).toBeCloseTo(-7.2, 0)
    expect(gps.gravityEffectFraction * 86400 * 1_000_000).toBeCloseTo(45.7, 0)
  })

  it('rejects an orbital radius at or below Earth\'s radius', () => {
    expect(() => runGpsTimeDilationExperiment(EARTH_RADIUS_METERS)).toThrow(RangeError)
    expect(() => runGpsTimeDilationExperiment(EARTH_RADIUS_METERS - 1)).toThrow(RangeError)
  })

  it('is deterministic across repeated calls for the same input', () => {
    const a = runGpsTimeDilationExperiment(GPS_ORBITAL_RADIUS_METERS)
    const b = runGpsTimeDilationExperiment(GPS_ORBITAL_RADIUS_METERS)
    expect(a).toEqual(b)
  })
})

// ---- audit update, 2026-11-13 ----
import {
  ALTITUDE_MAX_KM,
  ALTITUDE_MIN_KM,
  ASHBY_PUBLISHED,
  GUESS_FLAG_ALTITUDE_KM,
  GUESS_LINE_OFFSET_MICROSECONDS,
  GUESS_LINE_TILT_MICROSECONDS,
  GUESS_RING_ALTITUDE_KM,
  GUESS_RING_HEIGHT_MICROSECONDS,
  ORBIT_PRESETS_KM,
  altitudeToRadiusMeters,
  ashbyDistanceKm,
  balanceAltitudeKm,
  balanceRadiusCheck,
  deeperNumbers,
  distanceEquivalentKm,
  effectSweep,
  fileWorkedNumbers,
  gpsDirectionCheck,
  guessMarkers,
  hasBalanceAltitude,
  lowOrbitDirectionCheck,
  microsecondsPerDay,
  netFractionCheck,
  orbitSummary,
  realTestNumbers,
  signalTravelNumbers,
  tutorMarking,
  workedNumbers,
} from './gpsTimeDilationExperiment'

describe('Gravity 9 audit update: pictures, marks and check-ups', () => {
  it('orbit summary reproduces the values the page and specification already quote', () => {
    const gps = orbitSummary(ORBIT_PRESETS_KM.gps)
    expect(gps.speedKmPerSecond).toBeCloseTo(3.873, 3)
    expect(gps.speedEffectMicrosecondsPerDay).toBeCloseTo(-7.21, 2)
    expect(gps.gravityEffectMicrosecondsPerDay).toBeCloseTo(45.72, 2)
    expect(gps.netMicrosecondsPerDay).toBeCloseTo(38.51, 2)
    const iss = orbitSummary(ORBIT_PRESETS_KM.iss)
    expect(iss.speedKmPerSecond).toBeCloseTo(7.673, 3)
    expect(iss.netMicrosecondsPerDay).toBeCloseTo(-24.74, 2)
    const geo = orbitSummary(ORBIT_PRESETS_KM.geostationary)
    expect(geo.speedEffectMicrosecondsPerDay).toBeCloseTo(-4.54, 2)
    expect(geo.gravityEffectMicrosecondsPerDay).toBeCloseTo(51.06, 2)
    expect(geo.netMicrosecondsPerDay).toBeCloseTo(46.51, 2)
  })

  it('km/h is the km/s speed times 3600 and the radius is altitude plus Earth radius', () => {
    const s = orbitSummary(20_200)
    expect(s.speedKmPerHour).toBeCloseTo(s.speedKmPerSecond * 3600, 6)
    expect(s.radiusKm).toBeCloseTo(26_571, 6)
    expect(altitudeToRadiusMeters(20_200)).toBeCloseTo(26_571_000, 3)
  })

  it('the unit conversion matches the module result', () => {
    const r = runGpsTimeDilationExperiment(GPS_ORBITAL_RADIUS_METERS)
    expect(microsecondsPerDay(r.netEffectFraction)).toBeCloseTo(r.netMicrosecondsPerDay, 9)
  })

  it('the balance altitude is half an Earth radius up, about 3,186 km, and has net zero', () => {
    expect(balanceAltitudeKm()).toBeCloseTo(EARTH_RADIUS_METERS / 2000, 6)
    expect(Math.round(balanceAltitudeKm())).toBe(3186)
    // The module uses the exact time-dilation factor, so the first-order balance is zero to about a millionth of a µs/day.
    expect(orbitSummary(balanceAltitudeKm()).netMicrosecondsPerDay).toBeCloseTo(0, 4)
    expect(orbitSummary(balanceAltitudeKm()).speedEffectMicrosecondsPerDay).toBeCloseTo(-20.05, 2)
    expect(orbitSummary(balanceAltitudeKm()).gravityEffectMicrosecondsPerDay).toBeCloseTo(20.05, 2)
  })

  it('the sweep covers the slider range, the speed slowing shrinks, gravity grows, and net crosses zero once', () => {
    const sweep = effectSweep()
    expect(sweep[0].altitudeKm).toBe(ALTITUDE_MIN_KM)
    expect(sweep[sweep.length - 1].altitudeKm).toBe(ALTITUDE_MAX_KM)
    for (let i = 1; i < sweep.length; i++) {
      expect(Math.abs(sweep[i].speedEffectMicrosecondsPerDay)).toBeLessThan(
        Math.abs(sweep[i - 1].speedEffectMicrosecondsPerDay)
      )
      expect(sweep[i].gravityEffectMicrosecondsPerDay).toBeGreaterThan(sweep[i - 1].gravityEffectMicrosecondsPerDay)
      expect(sweep[i].netMicrosecondsPerDay).toBeGreaterThan(sweep[i - 1].netMicrosecondsPerDay)
    }
    const crossings = sweep.filter((p, i) => i > 0 && Math.sign(p.netMicrosecondsPerDay) !== Math.sign(sweep[i - 1].netMicrosecondsPerDay))
    expect(crossings).toHaveLength(1)
    expect(hasBalanceAltitude()).toBe(true)
  })

  it('guess marks follow the guess and do not follow any real value', () => {
    const more = guessMarkers('more', 'yes', 'more')
    const less = guessMarkers('less', 'no', 'less')
    const same = guessMarkers('same', 'yes', 'same')
    // Guess 1: direction only, centred just below the speed curve.
    expect(more.speedTrend.microsecondsTo).toBeLessThan(more.speedTrend.microsecondsFrom)
    expect(less.speedTrend.microsecondsTo).toBeGreaterThan(less.speedTrend.microsecondsFrom)
    expect(same.speedTrend.microsecondsTo).toBe(same.speedTrend.microsecondsFrom)
    expect(Math.abs(more.speedTrend.microsecondsTo - more.speedTrend.microsecondsFrom)).toBeCloseTo(
      GUESS_LINE_TILT_MICROSECONDS,
      9
    )
    const midpoint = (more.speedTrend.microsecondsFrom + more.speedTrend.microsecondsTo) / 2
    expect(midpoint).toBeCloseTo(orbitSummary(11_000).speedEffectMicrosecondsPerDay + GUESS_LINE_OFFSET_MICROSECONDS, 9)
    // Guess 2: a flag on the zero line at a fixed altitude, whatever the answer.
    expect(more.balance.altitudeKm).toBe(GUESS_FLAG_ALTITUDE_KM)
    expect(more.balance.microseconds).toBe(0)
    expect(less.balance.altitudeKm).toBe(more.balance.altitudeKm)
    expect(less.balance.choice).toBe('no')
    // Guess 3: above, below, on the zero line at the GPS altitude.
    expect(more.gpsClock.altitudeKm).toBe(GUESS_RING_ALTITUDE_KM)
    expect(more.gpsClock.microseconds).toBe(GUESS_RING_HEIGHT_MICROSECONDS)
    expect(less.gpsClock.microseconds).toBe(-GUESS_RING_HEIGHT_MICROSECONDS)
    expect(same.gpsClock.microseconds).toBe(0)
  })

  it('the tutor marks each guess against the module values', () => {
    const right = tutorMarking('less', 'yes', 'more')
    expect(right.speedTrend.actual).toBe('less')
    expect(right.speedTrend.matches).toBe(true)
    expect(right.speedTrend.issMicroseconds).toBeCloseTo(-28.3, 1)
    expect(right.speedTrend.geostationaryMicroseconds).toBeCloseTo(-4.54, 2)
    expect(right.balance.actual).toBe('yes')
    expect(right.balance.matches).toBe(true)
    expect(Math.round(right.balance.altitudeKm)).toBe(3186)
    expect(right.gpsClock.actual).toBe('more')
    expect(right.gpsClock.matches).toBe(true)
    expect(right.gpsClock.netMicroseconds).toBeCloseTo(38.51, 2)
    const wrong = tutorMarking('more', 'no', 'less')
    expect(wrong.speedTrend.matches).toBe(false)
    expect(wrong.balance.matches).toBe(false)
    expect(wrong.gpsClock.matches).toBe(false)
    expect(tutorMarking('same', 'yes', 'same').speedTrend.matches).toBe(false)
  })

  it('the check-up rows compare the page with the published values', () => {
    const net = netFractionCheck()
    expect(net.expected).toBe(ASHBY_PUBLISHED.netFractionFaster)
    expect(net.found).toBeCloseTo(4.4576e-10, 14)
    expect(net.percentApart).toBeCloseTo(0.16, 2)
    const balance = balanceRadiusCheck()
    expect(balance.expected).toBe(9545)
    expect(balance.found).toBeCloseTo(9556.5, 6)
    expect(balance.percentApart).toBeCloseTo(0.12, 2)
    expect(gpsDirectionCheck()).toEqual({ expected: 'faster', found: 'faster', same: true })
    expect(lowOrbitDirectionCheck()).toEqual({ expected: 'slower', found: 'slower', same: true })
  })

  it('a clock error becomes a distance: about 300 m per microsecond, and 30 cm per nanosecond', () => {
    expect(distanceEquivalentKm(1)).toBeCloseTo(0.2998, 4)
    expect(distanceEquivalentKm(38.51)).toBeCloseTo(11.54, 1)
    expect(ashbyDistanceKm(1)).toBeCloseTo(0.3, 9)
    expect(ashbyDistanceKm(38.51)).toBeCloseTo(11.553, 3)
  })

  it('the worked numbers agree with the module and with the page\'s printed arithmetic', () => {
    const w = workedNumbers()
    const r = runGpsTimeDilationExperiment(GPS_ORBITAL_RADIUS_METERS)
    expect(w.speedMetersPerSecond).toBeCloseTo(3873, -1)
    expect(w.speedFractionApprox).toBeCloseTo(-8.35e-11, 13)
    expect(w.speedFractionApprox / r.speedEffectFraction).toBeCloseTo(1, 5)
    expect(w.gmOverCSquaredMeters).toBeCloseTo(4.435e-3, 6)
    expect(w.inverseRadiusDifferencePerMeter).toBeCloseTo(1.1932e-7, 10)
    expect(w.gravityFractionApprox).toBeCloseTo(5.29e-10, 12)
    expect(w.gravityFractionApprox).toBeCloseTo(r.gravityEffectFraction, 18)
    expect(w.speedMicroseconds + w.gravityMicroseconds).toBeCloseTo(w.netMicroseconds, 9)
  })
})

describe('added detail (2026-11-28): signal travel and the real tests', () => {
  it('signalTravelNumbers: the overhead signal at 20,200 km takes about 0.067 s, and 1 ns is about 30 cm', () => {
    const s = signalTravelNumbers()
    expect(s.speedOfLightMetersPerSecond).toBe(299_792_458)
    expect(s.overheadAltitudeKm).toBe(20_200)
    expect(s.overheadTravelSeconds).toBeCloseTo(0.0674, 4)
    expect(Math.abs(s.metersPerNanosecond - 0.3) / 0.3).toBeLessThan(0.01)
    expect(s.metersPerMicrosecond).toBeCloseTo(299.79, 1)
  })

  it('NTS-2 (Ashby 2003): the source figures, the gap and the daily size', () => {
    const n = realTestNumbers().nts2
    expect(n.measuredPartsIn1e12).toBe(442.5)
    expect(n.predictedPartsIn1e12).toBe(446.5)
    expect(n.gapPartsIn1e12).toBeCloseTo(4.0, 9)
    expect(n.gapPercent).toBeCloseTo(0.896, 3)
    expect(n.gapPercent).toBeLessThan(1)
    expect(n.predictedFraction).toBeCloseTo(4.465e-10, 13)
    expect(n.predictedMicrosecondsPerDay).toBeCloseTo(38.58, 2)
  })

  it('NTS-2 daily size is within 0.1 µs of the page\'s own GPS net, and its orbit is almost the GPS height', () => {
    const n = realTestNumbers().nts2
    expect(Math.abs(n.predictedMicrosecondsPerDay - orbitSummary(ORBIT_PRESETS_KM.gps).netMicrosecondsPerDay)).toBeLessThan(0.1)
    expect(n.gpsEarthRadiiFromCentre).toBeCloseTo(4.17, 2)
    expect(Math.abs(n.gpsEarthRadiiFromCentre - n.earthRadiiFromCentre)).toBeLessThan(0.05)
  })

  it('Galileo 5 and 6: the source figures and what 2.48e-5 means', () => {
    const g = realTestNumbers().galileo
    expect(g.days).toBe(1008)
    expect(g.deviation).toBeCloseTo(0.19e-5, 12)
    expect(g.uncertainty).toBeCloseTo(2.48e-5, 12)
    expect(g.deviation).toBeLessThan(g.uncertainty)
    expect(g.uncertaintyPercent).toBeCloseTo(0.00248, 6)
    expect(g.improvementFactor).toBe(5.6)
    expect(g.scaleErrorGrams).toBeCloseTo(1.736, 3)
    expect(g.herrmannValue).toBeCloseTo(4.5e-5, 12)
    expect(g.herrmannUncertainty).toBeCloseTo(3.1e-5, 12)
    expect(g.swingKm).toBe(8500)
  })

  it('the three bars are in order, shortest last, and 2018 is about 360 times closer than 1977', () => {
    const t = realTestNumbers()
    expect(t.gravityProbeA.uncertaintyPercent).toBeCloseTo(0.014, 6)
    const [nts2, gpa, galileo] = t.barPercents
    expect(nts2).toBeGreaterThan(gpa)
    expect(gpa).toBeGreaterThan(galileo)
    expect(t.galileoOverNts2).toBeGreaterThan(355)
    expect(t.galileoOverNts2).toBeLessThan(365)
  })

  it('NIST\'s 7, 45 and 38 agree with the page\'s own split to within 1 µs/day (they do not equal it rounded: 45.72 rounds to 46)', () => {
    const nist = realTestNumbers().nist
    const gps = orbitSummary(ORBIT_PRESETS_KM.gps)
    expect(Math.abs(Math.abs(gps.speedEffectMicrosecondsPerDay) - nist.speedMicroseconds)).toBeLessThan(1)
    expect(Math.abs(gps.gravityEffectMicrosecondsPerDay - nist.heightMicroseconds)).toBeLessThan(1)
    expect(Math.abs(gps.netMicrosecondsPerDay - nist.netMicroseconds)).toBeLessThan(1)
    expect(nist.heightMicroseconds - nist.speedMicroseconds).toBe(nist.netMicroseconds)
  })

  it('is deterministic', () => {
    expect(realTestNumbers()).toEqual(realTestNumbers())
    expect(signalTravelNumbers()).toEqual(signalTravelNumbers())
  })
})

describe('added detail (2026-11-28): the "Go deeper" numbers', () => {
  const d = deeperNumbers()

  it('the old rule would give a closing speed of 0.4c for a train at 0.6c, not c', () => {
    expect(d.oldRuleClosingSpeedFractionOfC).toBeCloseTo(0.4, 12)
  })

  it('gamma at 0.6c is 1.25, and gamma squared times (1 - 0.36) is 1', () => {
    expect(d.simultaneity.gamma).toBeCloseTo(1.25, 12)
    expect(d.simultaneity.gamma ** 2 * (1 - 0.36)).toBeCloseTo(1, 12)
  })

  it('the picture\'s flashes (4 light-seconds apart) are 3 seconds apart in the moving frame: A at +1.5, B at -1.5', () => {
    const s = d.simultaneity
    expect(s.timeOfAInSPrime).toBeCloseTo(1.5, 12)
    expect(s.timeOfBInSPrime).toBeCloseTo(-1.5, 12)
    expect(s.differenceSeconds).toBeCloseTo(-3, 12)
  })

  it('flashes 1 light-second apart give -0.75 s, and the time difference is shorter than the light-travel time (cause cannot follow effect)', () => {
    const s = d.simultaneity
    expect(s.oneLightSecondDifferenceSeconds).toBeCloseTo(-0.75, 12)
    expect(Math.abs(s.oneLightSecondDifferenceSeconds)).toBeLessThan(1)
    expect(Math.abs(s.differenceSeconds)).toBeLessThan(s.separationLightSeconds)
  })

  it('the 10 m rod at 0.8c measures 6 m; the twins count 10 and 6 years with a turnaround 4 light-years away', () => {
    expect(d.lengthContraction.measuredLengthMetres).toBeCloseTo(6, 12)
    expect(d.twins.earthYears).toBe(10)
    expect(d.twins.travellerYears).toBeCloseTo(6, 12)
    expect(d.twins.turnaroundLightYears).toBeCloseTo(4, 12)
  })

  it('one gram has 9e13 J of rest energy, and gamma grows without limit toward c', () => {
    expect(d.energy.oneGramJoules).toBeCloseTo(9e13, 0)
    expect(d.energy.gammaAt08).toBeCloseTo(5 / 3, 12)
    expect(d.energy.gammaAt098).toBeGreaterThan(5)
    expect(d.energy.gammaAt098).toBeGreaterThan(d.energy.gammaAt08)
  })

  it('a shelf accelerometer reads 9.81 and a freely falling one 0', () => {
    expect(d.accelerometer.shelfMetresPerSecondSquared).toBe(9.81)
    expect(d.accelerometer.freeFallMetresPerSecondSquared).toBe(0)
  })

  it('a clock 100 m higher gains 0.94 ns a day; the gain is in proportion to the height', () => {
    expect(d.height.nanosecondsPerDayAt100m).toBeCloseTo(0.94, 2)
    expect(d.height.nanosecondsPerDayAt200m).toBeCloseTo(2 * d.height.nanosecondsPerDayAt100m, 12)
    expect(d.height.nanosecondsPerDayAt1000m).toBeCloseTo(9.43, 2)
  })

  it('the exercises: 16 s, 0.8c, and 0.976c (never c or more)', () => {
    expect(d.exercises.movingClockSeconds).toBeCloseTo(16, 12)
    expect(d.exercises.twoSpeedsFractionOfC).toBeCloseTo(0.8, 12)
    expect(d.exercises.twoFastSpeedsFractionOfC).toBeCloseTo(0.9756, 4)
    expect(d.exercises.twoFastSpeedsFractionOfC).toBeLessThan(1)
  })

  it('is deterministic', () => {
    expect(deeperNumbers()).toEqual(deeperNumbers())
  })
})

describe('added detail (2026-11-28): the figures in the owner\'s Introduction A and B', () => {
  const f = fileWorkedNumbers()

  it('a mirror 150 m away gives a round trip of 1 microsecond (A2.3), and the synchronization example reads 0.5 microseconds', () => {
    expect(f.lightSpeedMeasurement.roundTripSeconds).toBeCloseTo(1e-6, 15)
    expect(f.lightSpeedMeasurement.synchronizationReflectionMicroseconds).toBe(0.5)
  })

  it('the light clock at 0.6c has factor 0.8, so 10 seconds becomes 8 (A4)', () => {
    expect(f.lightClock.factor).toBeCloseTo(0.8, 12)
    expect(f.lightClock.tenSecondsBecomesSeconds).toBeCloseTo(8, 12)
  })

  it('the interval example is 25 − 9 = 16 (light-seconds)², an interval of 4 light-seconds and 4 seconds on the clock (A7)', () => {
    expect(f.interval.intervalSquared).toBe(16)
    expect(f.interval.intervalLightSeconds).toBe(4)
    expect(f.interval.properTimeSeconds).toBe(4)
    expect(f.interval.properTimeSeconds).toBeLessThan(f.interval.elapsedSeconds)
  })

  it('factors 0.80 and 0.90 give 8 and 9 seconds for a 10-second coordinate interval (B2.3), and the higher factor records more', () => {
    expect(f.staticClockFactors.aRecordsSeconds).toBeCloseTo(8, 12)
    expect(f.staticClockFactors.bRecordsSeconds).toBeCloseTo(9, 12)
    expect(f.staticClockFactors.bRecordsSeconds).toBeGreaterThan(f.staticClockFactors.aRecordsSeconds)
  })

  it('is deterministic', () => {
    expect(fileWorkedNumbers()).toEqual(fileWorkedNumbers())
  })
})

import {
  CLOCK_COST_AXIS,
  GPS_GUIDE_FACTS,
  clockCostBars,
  clockSteadinessRatios,
  galileoHeightNet,
  lightDistanceMetres,
  logFraction,
  uncorrectedClockCheck,
} from './gpsTimeDilationExperiment'

describe('Gravity 9 field guide numbers (Step 10)', () => {
  it('light goes about 0.3 m in a nanosecond and 300 m in a microsecond', () => {
    expect(lightDistanceMetres(1e-9)).toBeCloseTo(0.2998, 4)
    expect(lightDistanceMetres(1e-6)).toBeCloseTo(299.79, 2)
  })

  it("the smartphone's 4.9 m is about 16 nanoseconds of light travel, and the page's net at GPS height would add that in about 37 seconds", () => {
    const c = uncorrectedClockCheck()
    expect(c.equivalentNanoseconds).toBeCloseTo(16.34, 2)
    expect(c.netFraction).toBeCloseTo(4.4576e-10, 13)
    expect(c.secondsToReach).toBeGreaterThan(36)
    expect(c.secondsToReach).toBeLessThan(38)
  })

  it('Galileo-height clocks gain about 40.7 microseconds a day, a little more than GPS height (38.5), both far above the balance altitude', () => {
    const g = galileoHeightNet()
    expect(g.netMicrosecondsPerDay).toBeCloseTo(40.72, 1)
    expect(g.gpsNetMicrosecondsPerDay).toBeCloseTo(38.51, 1)
    expect(g.netMicrosecondsPerDay).toBeGreaterThan(g.gpsNetMicrosecondsPerDay)
    expect(g.balanceAltitudeKm).toBeCloseTo(3185.5, 1)
    expect(g.altitudeKm).toBeGreaterThan(g.balanceAltitudeKm)
  })

  it("over 12 hours the relativity shift is about 19 microseconds: about 43,000 times the maser's 0.45 ns and about 11,000 times the rubidium's 1.8 ns", () => {
    const r = clockSteadinessRatios()
    expect(r.shiftOver12HoursNanoseconds / 1000).toBeCloseTo(19.26, 1)
    expect(r.overMaser).toBeGreaterThan(42_000)
    expect(r.overMaser).toBeLessThan(44_000)
    expect(r.overRubidium).toBeGreaterThan(10_500)
    expect(r.overRubidium).toBeLessThan(11_000)
  })

  it('the four bars fall inside the log axis in increasing order: 4.9 m, 30 m, 300 m and about 11.5 km', () => {
    const bars = clockCostBars()
    expect(bars.map((b) => Math.round(b.metres))).toEqual([5, 30, 300, 11_546])
    for (let i = 0; i < bars.length; i++) {
      const f = logFraction(bars[i].metres, CLOCK_COST_AXIS.minMetres, CLOCK_COST_AXIS.maxMetres)
      expect(f).toBeGreaterThan(0)
      expect(f).toBeLessThan(1)
      if (i > 0) expect(bars[i].metres).toBeGreaterThan(bars[i - 1].metres)
    }
    expect(logFraction(10, 1, 100_000)).toBeCloseTo(0.2, 12)
  })

  it("the page's day-long gain in metres agrees with ESA's 'around 10 km daily' to within the rounding (11.5 km)", () => {
    expect(clockCostBars()[3].metres / 1000).toBeGreaterThan(GPS_GUIDE_FACTS.esa.uncorrectedErrorKmPerDay)
    expect(clockCostBars()[3].metres / 1000).toBeLessThan(13)
  })
})
