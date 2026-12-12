import { describe, it, expect } from 'vitest'
import { ORBIT_PRESETS_KM, EARTH_GM as GPS_EARTH_GM, EARTH_RADIUS_METERS as GPS_EARTH_RADIUS_METERS, altitudeToRadiusMeters } from './gpsTimeDilationExperiment'
import {
  runEquivalencePrincipleExperiment,
  ballHeightAboveFloorAt,
  EARTH_GRAVITY,
  actualOutcome,
  guessMarkerFor,
  markGuess,
  fixedTimeScaleEndSeconds,
  heightOnFixedScaleAt,
  fallTimeWorkedNumbers,
  EARTH_RADIUS_METERS,
  EARTH_GM,
  gravityShareAtHeight,
  circularOrbitSpeedAtHeight,
  metersPerSecondToMilesPerHour,
  GRAVITY_SHARE_STOPS,
  NASA_STATION_GRAVITY_PERCENT,
  NASA_GLENN_GRAVITY_PERCENT,
  NASA_GLENN_HEIGHT_MILES,
  NASA_STATION_SPEED_MPH,
  MICROSCOPE_RESULT,
  microscopeTotalUncertainty,
  EOTVOS_PRECISION_SOURCES,
  EQUIVALENCE_TEST_LADDER,
  timesTighterThan,
  EQUIVALENCE_TIMELINE,
} from './equivalencePrincipleExperiment'

describe('Equivalence Principle Experiment Physics', () => {
  it('reports the acceleration in both units', () => {
    const result = runEquivalencePrincipleExperiment(EARTH_GRAVITY, 2)
    expect(result.accelerationMetersPerSecondSquared).toBe(EARTH_GRAVITY)
    expect(result.accelerationInG).toBeCloseTo(1, 10)
  })

  it('accelerationInG scales with the chosen multiple of g', () => {
    expect(runEquivalencePrincipleExperiment(0.5 * EARTH_GRAVITY, 2).accelerationInG).toBeCloseTo(0.5, 10)
    expect(runEquivalencePrincipleExperiment(2 * EARTH_GRAVITY, 2).accelerationInG).toBeCloseTo(2, 10)
  })

  it('timeToFloorSeconds matches sqrt(2 * initialHeight / acceleration)', () => {
    const result = runEquivalencePrincipleExperiment(EARTH_GRAVITY, 2)
    expect(result.timeToFloorSeconds).toBeCloseTo(Math.sqrt((2 * 2) / EARTH_GRAVITY), 12)
  })

  it('a stronger acceleration reaches the floor sooner', () => {
    const weak = runEquivalencePrincipleExperiment(0.5 * EARTH_GRAVITY, 2)
    const strong = runEquivalencePrincipleExperiment(2 * EARTH_GRAVITY, 2)
    expect(strong.timeToFloorSeconds).toBeLessThan(weak.timeToFloorSeconds)
  })

  it('a greater starting height takes longer to reach the floor, at fixed acceleration', () => {
    const low = runEquivalencePrincipleExperiment(EARTH_GRAVITY, 1)
    const high = runEquivalencePrincipleExperiment(EARTH_GRAVITY, 4)
    expect(high.timeToFloorSeconds).toBeGreaterThan(low.timeToFloorSeconds)
  })

  it('is deterministic across repeated runs', () => {
    expect(runEquivalencePrincipleExperiment(EARTH_GRAVITY, 2)).toEqual(
      runEquivalencePrincipleExperiment(EARTH_GRAVITY, 2)
    )
  })

  it('rejects non-positive acceleration', () => {
    expect(() => runEquivalencePrincipleExperiment(0, 2)).toThrow(RangeError)
    expect(() => runEquivalencePrincipleExperiment(-1, 2)).toThrow(RangeError)
    expect(() => runEquivalencePrincipleExperiment(NaN, 2)).toThrow(RangeError)
  })

  it('rejects non-positive initial height', () => {
    expect(() => runEquivalencePrincipleExperiment(EARTH_GRAVITY, 0)).toThrow(RangeError)
    expect(() => runEquivalencePrincipleExperiment(EARTH_GRAVITY, -1)).toThrow(RangeError)
    expect(() => runEquivalencePrincipleExperiment(EARTH_GRAVITY, NaN)).toThrow(RangeError)
  })
})

describe('Ball Height Above Floor Over Time', () => {
  // Two "scenes" that a real UI would frame differently (gravity vs. an accelerating
  // cabin), but which must use this exact same calculation — that identity is the point.
  const sceneA = runEquivalencePrincipleExperiment(EARTH_GRAVITY, 2)
  const sceneB = runEquivalencePrincipleExperiment(EARTH_GRAVITY, 2)

  it('starts at the initial height', () => {
    expect(ballHeightAboveFloorAt(sceneA, 0)).toBe(2)
  })

  it('reaches (approximately) zero exactly at timeToFloorSeconds', () => {
    expect(ballHeightAboveFloorAt(sceneA, sceneA.timeToFloorSeconds)).toBeCloseTo(0, 10)
  })

  it('matches the same-acceleration formula: y0 - 0.5 * a * t^2', () => {
    ;[0.1, 0.2, 0.3].forEach((t) => {
      expect(ballHeightAboveFloorAt(sceneA, t)).toBeCloseTo(2 - 0.5 * EARTH_GRAVITY * t * t, 12)
    })
  })

  it('produces identical curves for two scenes given the same acceleration and height', () => {
    ;[0, 0.1, 0.2, 0.3, sceneA.timeToFloorSeconds].forEach((t) => {
      expect(ballHeightAboveFloorAt(sceneA, t)).toBeCloseTo(ballHeightAboveFloorAt(sceneB, t), 12)
    })
  })

  it('a stronger acceleration produces a lower height at the same elapsed time', () => {
    const weak = runEquivalencePrincipleExperiment(0.5 * EARTH_GRAVITY, 2)
    const strong = runEquivalencePrincipleExperiment(2 * EARTH_GRAVITY, 2)
    expect(ballHeightAboveFloorAt(strong, 0.2)).toBeLessThan(ballHeightAboveFloorAt(weak, 0.2))
  })

  it('height decreases monotonically over the run', () => {
    const times = [0, 0.05, 0.1, 0.15, 0.2]
    const heights = times.map((t) => ballHeightAboveFloorAt(sceneA, t))
    for (let i = 1; i < heights.length; i++) {
      expect(heights[i]).toBeLessThan(heights[i - 1])
    }
  })

  it('rejects elapsed times outside the run', () => {
    expect(() => ballHeightAboveFloorAt(sceneA, -0.1)).toThrow(RangeError)
    expect(() => ballHeightAboveFloorAt(sceneA, sceneA.timeToFloorSeconds + 0.1)).toThrow(RangeError)
    expect(() => ballHeightAboveFloorAt(sceneA, NaN)).toThrow(RangeError)
  })

  it('is deterministic', () => {
    expect(ballHeightAboveFloorAt(sceneA, 0.15)).toEqual(ballHeightAboveFloorAt(sceneA, 0.15))
  })
})

describe('Equivalence Principle audit update: guess, marker, marking, fixed scale', () => {
  const at = (g: number) => runEquivalencePrincipleExperiment(g * EARTH_GRAVITY, 2)

  it('the real outcome is "the same way" for every allowed acceleration', () => {
    for (const g of [0.1, 0.5, 1, 2, 5]) {
      const a = at(g)
      const b = at(g)
      for (let i = 0; i <= 10; i++) {
        const t = (i / 10) * a.timeToFloorSeconds
        expect(ballHeightAboveFloorAt(a, t)).toBe(ballHeightAboveFloorAt(b, t))
      }
      expect(actualOutcome()).toBe('sameWay')
    }
  })

  it('the marker sits at the end of the curves, in the same place for either guess', () => {
    const r = at(1)
    const same = guessMarkerFor(r, 'sameWay')
    const diff = guessMarkerFor(r, 'differently')
    expect(same.timeSeconds).toBe(r.timeToFloorSeconds)
    expect(same.heightMeters).toBe(0)
    expect([diff.timeSeconds, diff.heightMeters, diff.fractionAlongTime, diff.fractionDown]).toEqual([
      same.timeSeconds,
      same.heightMeters,
      same.fractionAlongTime,
      same.fractionDown,
    ])
  })

  it('the marker text names the choice and says it is only a marker', () => {
    const r = at(1)
    expect(guessMarkerFor(r, 'differently').boxText).toBe(
      'YOUR GUESS (a marker only): the ball moves differently in the two cabins'
    )
    expect(guessMarkerFor(r, 'sameWay').boxText).toBe(
      'YOUR GUESS (a marker only): the ball moves the same way in the two cabins'
    )
  })

  it('a guess never changes the real result', () => {
    const r = at(1)
    const before = JSON.stringify(r)
    guessMarkerFor(r, 'differently')
    markGuess(r, 'differently')
    expect(JSON.stringify(r)).toBe(before)
    expect(actualOutcome()).toBe('sameWay')
  })

  it('markGuess: "the same way" matches and "differently" does not', () => {
    const r = at(1)
    expect(markGuess(r, 'sameWay').matched).toBe(true)
    expect(markGuess(r, 'differently').matched).toBe(false)
  })

  it('markGuess text names the guess and gives the fall time from the result', () => {
    const r = at(1)
    expect(markGuess(r, 'sameWay').text).toContain('move the same way in the two cabins')
    expect(markGuess(r, 'differently').text).toContain('move differently in the two cabins')
    expect(markGuess(r, 'sameWay').text).toContain('0.64 seconds')
    expect(markGuess(at(2), 'sameWay').text).toContain('0.45 seconds')
  })

  it('the fixed time scale covers every allowed fall, the longest being about 2.02 s at 0.1g', () => {
    expect(fixedTimeScaleEndSeconds()).toBe(2.1)
    for (const g of [0.1, 0.5, 1, 2, 5]) {
      expect(at(g).timeToFloorSeconds).toBeLessThanOrEqual(fixedTimeScaleEndSeconds())
    }
    expect(at(0.1).timeToFloorSeconds).toBeCloseTo(2.02, 2)
  })

  it('on the fixed scale the height follows the same curve, then rests at 0 after landing', () => {
    const r = at(2)
    expect(heightOnFixedScaleAt(r, 0)).toBe(2)
    expect(heightOnFixedScaleAt(r, 0.2)).toBe(ballHeightAboveFloorAt(r, 0.2))
    expect(heightOnFixedScaleAt(r, r.timeToFloorSeconds)).toBe(0)
    expect(heightOnFixedScaleAt(r, 2.1)).toBe(0)
    expect(() => heightOnFixedScaleAt(r, 2.2)).toThrow(RangeError)
    expect(() => heightOnFixedScaleAt(r, -0.1)).toThrow(RangeError)
  })

  it('a stronger acceleration is lower than a weaker one at the same moment on the fixed scale', () => {
    expect(heightOnFixedScaleAt(at(2), 0.3)).toBeLessThan(heightOnFixedScaleAt(at(0.5), 0.3))
  })

  it('the worked numbers: 0.64 s at 1g, 0.45 s at 2g, and 1.50 m at 0.32 s', () => {
    expect(fallTimeWorkedNumbers()).toEqual({
      oneGFallSeconds: 0.64,
      twoGFallSeconds: 0.45,
      halfwayTimeSeconds: 0.32,
      halfwayHeightMeters: 1.5,
    })
  })
})

describe('the field guide: gravity at a height and orbital speed (re-audit 2026-12-12)', () => {
  const stop = (key: string) => GRAVITY_SHARE_STOPS.find((s) => s.key === key)!

  it('the pull is exactly its ground value on the ground and weakens with height', () => {
    expect(gravityShareAtHeight(0)).toBe(1)
    const shares = GRAVITY_SHARE_STOPS.map((s) => gravityShareAtHeight(s.heightMeters))
    for (let i = 1; i < shares.length; i++) expect(shares[i]).toBeLessThan(shares[i - 1])
    expect(shares[shares.length - 1]).toBeGreaterThan(0)
  })

  it('gives the values the draft states at each stop', () => {
    const pct = (k: string) => gravityShareAtHeight(stop(k).heightMeters) * 100
    expect(pct('airliner')).toBeCloseTo(99.7, 1)
    expect(pct('station')).toBeCloseTo(88.5, 1)
    expect(pct('gps')).toBeCloseTo(5.75, 2)
    expect(pct('geostationary')).toBeCloseTo(2.28, 2)
    expect(pct('moon')).toBeCloseTo(0.0275, 4)
  })

  it('the station figure lies within half a point of NASA Glenn\'s 88.8 percent, and NASA\'s "about 90" is met only below about 340 km', () => {
    const atGlennHeight = gravityShareAtHeight(NASA_GLENN_HEIGHT_MILES * 1609.344) * 100
    expect(Math.abs(atGlennHeight - NASA_GLENN_GRAVITY_PERCENT)).toBeLessThan(0.5)
    // the rounded "about 90 percent" is only an honest rounding of 88.5 if "about" is generous: the module is 1.5 points below it
    expect(NASA_STATION_GRAVITY_PERCENT - gravityShareAtHeight(stop('station').heightMeters) * 100).toBeLessThan(2)
    expect(gravityShareAtHeight(340_000) * 100).toBeGreaterThan(90)
    expect(gravityShareAtHeight(350_000) * 100).toBeLessThan(90)
  })

  it('a 100-pound person weighs about 88 to 89 pounds at the station', () => {
    const pounds = 100 * gravityShareAtHeight(stop('station').heightMeters)
    expect(pounds).toBeGreaterThan(88)
    expect(pounds).toBeLessThan(89)
  })

  it('the circular-orbit speed at the station is about 17,160 mph, within 2 percent of NASA\'s 17,500', () => {
    const v = circularOrbitSpeedAtHeight(stop('station').heightMeters)
    expect(v / 1000).toBeCloseTo(7.67, 2)
    const mph = metersPerSecondToMilesPerHour(v)
    expect(mph).toBeCloseTo(17160, -1)
    expect(Math.abs(mph - NASA_STATION_SPEED_MPH) / NASA_STATION_SPEED_MPH).toBeLessThan(0.025)
  })

  it('the orbital speeds at GPS and geostationary heights are 3.87 and 3.07 km/s', () => {
    expect(circularOrbitSpeedAtHeight(stop('gps').heightMeters) / 1000).toBeCloseTo(3.87, 2)
    expect(circularOrbitSpeedAtHeight(stop('geostationary').heightMeters) / 1000).toBeCloseTo(3.07, 2)
  })

  it('uses the same Earth radius, GM and station, GPS and geostationary heights as Gravity 9, so the pages agree', () => {
    expect(EARTH_RADIUS_METERS).toBe(GPS_EARTH_RADIUS_METERS)
    expect(EARTH_GM).toBe(GPS_EARTH_GM)
    expect(stop('station').heightMeters).toBe(ORBIT_PRESETS_KM.iss * 1000)
    expect(stop('gps').heightMeters).toBe(ORBIT_PRESETS_KM.gps * 1000)
    expect(stop('geostationary').heightMeters).toBe(ORBIT_PRESETS_KM.geostationary * 1000)
    // and the circular-orbit speed is the one Gravity 9 uses: v^2 = GM / r
    const r = altitudeToRadiusMeters(ORBIT_PRESETS_KM.gps)
    expect(circularOrbitSpeedAtHeight(stop('gps').heightMeters)).toBeCloseTo(Math.sqrt(GPS_EARTH_GM / r), 6)
  })

  it('refuses a negative height', () => {
    expect(() => gravityShareAtHeight(-1)).toThrow(RangeError)
    expect(() => circularOrbitSpeedAtHeight(-1)).toThrow(RangeError)
  })

  it('a mile-per-hour conversion: 9.8 m/s is 21.9 mph', () => {
    expect(metersPerSecondToMilesPerHour(9.8)).toBeCloseTo(21.92, 2)
  })
})

describe('the field guide: the tests of the equivalence principle (re-audit 2026-12-12)', () => {
  it('MICROSCOPE\'s two give-or-takes add to about CNES\'s 2.7 x 10^-15', () => {
    expect(microscopeTotalUncertainty()).toBeCloseTo(MICROSCOPE_RESULT.cnesPrecision, -16)
    expect(microscopeTotalUncertainty() / 1e-15).toBeCloseTo(2.75, 1)
  })

  it('the same-metal check shows a difference consistent with zero', () => {
    expect(MICROSCOPE_RESULT.referenceEta).toBe(0)
    expect(Math.abs(MICROSCOPE_RESULT.eta)).toBeLessThan(MICROSCOPE_RESULT.statistical)
  })

  it('"about five months of data" is a small part of two and a half years, and two thirds were two different metals', () => {
    expect(MICROSCOPE_RESULT.scienceMonths / (MICROSCOPE_RESULT.missionYears * 12)).toBeLessThan(0.2)
    expect(MICROSCOPE_RESULT.twoMetalShare).toBeCloseTo(2 / 3, 10)
  })

  it('MICROSCOPE is the tightest rung of the ladder; the 2026 tests are far less precise', () => {
    const tightest = EQUIVALENCE_TEST_LADDER.reduce((a, b) => (b.precision < a.precision ? b : a))
    expect(tightest.key).toBe('microscope2022')
    expect(EQUIVALENCE_TEST_LADDER.find((t) => t.key === 'eotwash2026')!.precision).toBeGreaterThan(tightest.precision * 50)
    expect(EQUIVALENCE_TEST_LADDER.find((t) => t.key === 'css2026')!.precision).toBeGreaterThan(tightest.precision * 1e6)
  })

  it('MICROSCOPE is roughly ten million times tighter than Eotvos, with the sources spread from 2 million to 20 million', () => {
    const micro = MICROSCOPE_RESULT.cnesPrecision
    const ratios = EOTVOS_PRECISION_SOURCES.map((s) => timesTighterThan(micro, s.precision))
    expect(Math.min(...ratios)).toBeGreaterThan(1.5e6)
    expect(Math.max(...ratios)).toBeLessThan(2e7)
    const middle = timesTighterThan(micro, 1e-8)
    expect(middle).toBeGreaterThan(3e6)
    expect(middle).toBeLessThan(1.2e7)
  })

  it('the lunar laser ranging and first MICROSCOPE figures are the paper\'s, and the final precision is more than 4 times tighter than the 2017 one', () => {
    expect(EQUIVALENCE_TEST_LADDER.find((t) => t.key === 'llr')!.precision).toBe(7.1e-14)
    expect(EQUIVALENCE_TEST_LADDER.find((t) => t.key === 'microscope2017')!.precision).toBe(2e-14)
    expect(2e-14 / 2.7e-15).toBeGreaterThan(4)
  })

  it('the timeline is in date order and every event names its source', () => {
    for (let i = 1; i < EQUIVALENCE_TIMELINE.length; i++) {
      expect(EQUIVALENCE_TIMELINE[i].sortKey).toBeGreaterThanOrEqual(EQUIVALENCE_TIMELINE[i - 1].sortKey)
    }
    for (const e of EQUIVALENCE_TIMELINE) {
      expect(e.source.length).toBeGreaterThan(3)
      expect(e.what.length).toBeGreaterThan(3)
    }
  })

  it('the Apollo 15 entry gives the date from the NASA Image Library, not the NSSDCA page that has none', () => {
    const apollo = EQUIVALENCE_TIMELINE.find((e) => e.when.includes('1971'))!
    expect(apollo.source).toContain('S71-43788')
    expect(apollo.source).toContain('no date')
  })
})

