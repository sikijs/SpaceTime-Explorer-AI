import { describe, expect, it } from 'vitest'
import { horizonRadiusKm } from './blackHoleSizeExperiment'
import source from './seeingTheFallExperiment.ts?raw'
import {
  BLACK_HOLE_PRESETS,
  FLASH_COUNT,
  MAX_START_IN_HORIZON_RADII,
  MIN_START_IN_HORIZON_RADII,
  SMALLEST_GAP_IN_HORIZON_RADII,
  PART_ONE_BLACK_HOLE_ID,
  PART_ONE_START_IN_HORIZON_RADII,
  LN_10,
  SAME_WITHIN_PERCENT,
  SOON_WITHIN_LIGHT_TIMES,
  arrivalIncreasesPerTenfoldGap,
  arrivalTime,
  causeGuessIsModelAnswer,
  causeGuessMarker,
  checkUpRows,
  curveEnd,
  fallRow,
  gravityPart,
  lastFlashGuessIsModelAnswer,
  lastFlashGuessMarker,
  lastFlashSteps,
  modelCauseAnswer,
  modelLastFlashAnswer,
  modelSpacingAnswer,
  nearHorizonReadings,
  partOneRow,
  readAgainstRounded,
  runPartOne,
  spacingGuessIsModelAnswer,
  spacingGuessMarker,
  spacingSummary,
  stretchRatiosPerTenfoldGap,
  workedDistance,
  workedSteps,
  motionPart,
  runSeeingTheFallExperiment,
  stretchFactor,
  stretchFactorSteps,
  travelerWatch,
  ONE_LIGHT_DAY_KM,
  SECONDS_PER_YEAR,
  WAIT_ROWS,
  WAIT_SLIDER,
  horizonLightTimeSeconds,
  lastFlashReached,
  lastFlashRows,
  lightTravelDays,
  trialWait,
} from './seeingTheFallExperiment'

const SPEED_OF_LIGHT = 299_792_458

// ---- independent descriptions, in horizon radii (r_s = 1, c = 1) ----

// The receding-source factor from the traveler's speed relative to an observer at rest at r: gamma (1 + beta), with
// gamma = E / sqrt(1 - 1/r) (the energy per unit mass E is conserved in the fall) and gamma beta = sqrt(gamma^2 - 1).
function motionPartFromSpeed(r0: number, r: number): number {
  const energy = Math.sqrt(1 - 1 / r0)
  const gamma = energy / Math.sqrt(1 - 1 / r)
  return gamma + Math.sqrt(Math.max(0, gamma * gamma - 1))
}

// The far-away clock at sending from Experiment 5's figures, restated in the test only as the integral of the clock-rate
// ratio against the closed-form watch, in the cycloid parameter (not from the module's own integrand).
function farAwayClockByRates(r0: number, r: number): number {
  const energy = Math.sqrt(1 - 1 / r0)
  const etaEnd = Math.acos((2 * r) / r0 - 1)
  const steps = 200000
  let sum = 0
  for (let i = 0; i < steps; i++) {
    const eta = ((i + 0.5) / steps) * etaEnd
    const radius = (r0 / 2) * (1 + Math.cos(eta))
    sum += (energy / (1 - 1 / radius)) * ((r0 ** 1.5 / 2) * (1 + Math.cos(eta)))
  }
  return (sum * etaEnd) / steps
}

const delay = (r0: number, r: number) => r0 + Math.log(r0 - 1) - (r + Math.log(r - 1))

describe('the two parts of the stretch factor', () => {
  it('has the gravity part equal 1 / sqrt(1 - 1/r), and reject a distance at or inside the horizon', () => {
    for (const r of [1.0001, 1.5, 2, 10, 100]) expect(gravityPart(r)).toBeCloseTo(1 / Math.sqrt(1 - 1 / r), 12)
    expect(() => gravityPart(1)).toThrow(RangeError)
    expect(() => gravityPart(0.5)).toThrow(RangeError)
    expect(() => gravityPart(Number.NaN)).toThrow(RangeError)
  })

  it('has the motion part equal the receding-source factor written from the traveler\'s speed', () => {
    for (const r0 of [2, 5, 10, 100]) {
      for (const fraction of [0.99, 0.7, 0.3, 0.05, 0.001]) {
        const r = 1 + (r0 - 1) * fraction
        expect(motionPart(r0, r) / motionPartFromSpeed(r0, r)).toBeCloseTo(1, 9)
      }
    }
  })

  it('has the stretch factor equal gravity part times motion part, and the direct formula, at every distance', () => {
    for (const r0 of [2, 10, 100]) {
      for (const fraction of [1, 0.6, 0.2, 0.01, 0.0001]) {
        const r = 1 + (r0 - 1) * fraction
        const energy = Math.sqrt(1 - 1 / r0)
        const direct = (energy + Math.sqrt(Math.max(0, 1 / r - 1 / r0))) / (1 - 1 / r)
        expect(stretchFactor(r0, r) / (gravityPart(r) * motionPart(r0, r))).toBeCloseTo(1, 9)
        expect(stretchFactor(r0, r) / direct).toBeCloseTo(1, 9)
      }
    }
  })

  it('is gravity only at the release: the factor is 1 / sqrt(1 - 1/r0) and the motion part is exactly 1', () => {
    for (const r0 of [2, 10, 100]) {
      expect(stretchFactor(r0, r0)).toBeCloseTo(1 / Math.sqrt(1 - 1 / r0), 12)
      expect(motionPart(r0, r0)).toBeCloseTo(1, 12)
    }
  })

  it('rejects a distance beyond the release distance and a release point that is not outside the horizon', () => {
    expect(() => stretchFactor(10, 10.5)).toThrow(RangeError)
    expect(() => motionPart(1, 1.5)).toThrow(RangeError)
    expect(() => stretchFactor(10, 1)).toThrow(RangeError)
  })
})

describe('the worked steps of the stretch factor', () => {
  it('reproduces the specification\'s figures at 2 horizon radii from a release at 10 (1.414 x 2.236 = 3.162)', () => {
    const steps = stretchFactorSteps(10, 2)
    expect(steps.gravity).toBeCloseTo(1.414, 3)
    expect(steps.motion).toBeCloseTo(2.236, 3)
    expect(steps.total).toBeCloseTo(3.162, 3)
  })

  it('has the steps agree with the formula written in one piece, and with the energy and roots they show', () => {
    for (const [r0, r] of [[10, 5], [100, 1.5], [2, 1.5], [20, 1.0001]]) {
      const steps = stretchFactorSteps(r0, r)
      expect(steps.total / stretchFactor(r0, r)).toBeCloseTo(1, 12)
      expect(steps.energy).toBeCloseTo(Math.sqrt(1 - 1 / r0), 12)
      expect(steps.speedTerm).toBeCloseTo(Math.sqrt(1 / r - 1 / r0), 12)
      expect(steps.gravity * steps.rootGravity).toBeCloseTo(1, 12)
      expect(steps.motion * steps.rootGravity).toBeCloseTo(steps.energy + steps.speedTerm, 12)
    }
  })

  it('rejects a distance at the horizon or beyond the release distance', () => {
    expect(() => stretchFactorSteps(10, 1)).toThrow(RangeError)
    expect(() => stretchFactorSteps(10, 11)).toThrow(RangeError)
  })
})

describe('the stretch factor, found independently of its formula', () => {
  it('agrees with how fast the observer\'s clock at arrival runs against the traveler\'s watch', () => {
    // A central difference of the module's own arrival time against its own watch, a different route from the formula.
    for (const [r0, r] of [[10, 5], [10, 2], [10, 1.5], [20, 3], [100, 10], [5, 1.2]]) {
      const delta = 1e-4 * (r - 1)
      const numerical =
        (arrivalTime(r0, r - delta) - arrivalTime(r0, r + delta)) / (travelerWatch(r0, r - delta) - travelerWatch(r0, r + delta))
      expect(numerical / stretchFactor(r0, r)).toBeGreaterThan(0.999)
      expect(numerical / stretchFactor(r0, r)).toBeLessThan(1.001)
    }
  })
})

describe('near the horizon', () => {
  it('has a stretch factor with no limit: times (r - 1) it approaches 2E, and each tenfold closing multiplies it by 10', () => {
    const r0 = 10
    const energy = Math.sqrt(1 - 1 / r0)
    const factors = [1.1, 1.01, 1.001, 1.0001, 1.00001].map((r) => stretchFactor(r0, r))
    for (let i = 1; i < factors.length; i++) expect(factors[i]).toBeGreaterThan(factors[i - 1])
    for (const r of [1.01, 1.001, 1.0001]) expect(Math.abs((stretchFactor(r0, r) * (r - 1)) / (2 * energy) - 1)).toBeLessThan(0.01)
    for (const [a, b] of [[1.01, 1.001], [1.001, 1.0001], [1.0001, 1.00001]]) {
      expect(Math.abs(stretchFactor(r0, b) / stretchFactor(r0, a) / 10 - 1)).toBeLessThan(0.01)
    }
  })

  it('has an arrival time with no limit: each tenfold closing of the gap adds about 2 ln 10', () => {
    const readings = [1.01, 1.001, 1.0001, 1.00001].map((r) => arrivalTime(10, r))
    for (let i = 1; i < readings.length; i++) expect(readings[i]).toBeGreaterThan(readings[i - 1])
    expect(Math.abs(readings[2] - readings[1] - 2 * Math.LN10)).toBeLessThan(0.02)
    expect(Math.abs(readings[3] - readings[2] - 2 * Math.LN10)).toBeLessThan(0.02)
  })

  it('has no arrival time at or inside the horizon', () => {
    expect(() => arrivalTime(10, 1)).toThrow(RangeError)
    expect(() => arrivalTime(10, 0.5)).toThrow(RangeError)
  })

  it('has the arrival time equal the far-away clock of Experiment 5 plus the delay, without importing it', () => {
    // Experiment 5's specification table (from 10): 59.8, 62.1 and 64.4 at 1.01, 1.001 and 1.0001, to within 0.2.
    for (const [r, expected] of [[1.01, 59.8], [1.001, 62.1], [1.0001, 64.4]]) {
      expect(Math.abs(arrivalTime(10, r) - delay(10, r) - expected)).toBeLessThan(0.2)
    }
    // And against an independent integration of the ratio of clock rates.
    for (const r of [3, 2, 1.5, 1.1]) {
      expect((arrivalTime(10, r) - delay(10, r)) / farAwayClockByRates(10, r)).toBeCloseTo(1, 3)
    }
  })
})

describe('the specification\'s illustrative values (a fall from rest at 10 horizon radii)', () => {
  it('matches the arrival times and stretch factors', () => {
    for (const [r, arrival, factor] of [[5, 49.78, 1.581], [2, 63.66, 3.162], [1.01, 75.63, 191.1], [1.0001, 84.86, 18975]]) {
      expect(Math.abs(arrivalTime(10, r) - arrival)).toBeLessThan(0.1)
      expect(Math.abs(stretchFactor(10, r) / factor - 1)).toBeLessThan(0.005)
    }
    expect(Math.abs(travelerWatch(10, 5) - 40.65)).toBeLessThan(0.05)
    expect(Math.abs(travelerWatch(10, 1) - 48.985)).toBeLessThan(0.01)
    expect(gravityPart(2)).toBeCloseTo(1.414, 3)
    expect(motionPart(10, 2)).toBeCloseTo(2.236, 3)
    expect(motionPart(10, 1.01)).toBeCloseTo(19.02, 1)
  })
})

describe('the flashes', () => {
  const run = runSeeingTheFallExperiment('stellar-black-hole', 10)

  it('has FLASH_COUNT + 1 flashes, evenly spaced on the traveler\'s watch', () => {
    expect(run.flashes).toHaveLength(FLASH_COUNT + 1)
    const step = run.travelerWatchAtHorizon / FLASH_COUNT
    run.flashes.forEach((flash, k) => {
      expect(flash.index).toBe(k)
      expect(Math.abs(flash.sentWatch - k * step)).toBeLessThan(1e-9)
    })
    for (let k = 1; k <= FLASH_COUNT; k++) expect(run.flashes[k].spacingAsSent).toBeCloseTo(step, 9)
    expect(run.flashes[0].spacingAsSent).toBeNull()
  })

  it('has the first flash arrive at 0 and the one sent at the horizon never arrive', () => {
    expect(run.flashes[0].arrival).toBe(0)
    expect(run.flashes[FLASH_COUNT].arrival).toBeNull()
    expect(run.flashes[FLASH_COUNT].distance).toBe(1)
    expect(run.flashes[FLASH_COUNT].spacingAsReceived).toBeNull()
    expect(run.flashes[FLASH_COUNT].stretchFactor).toBeNull()
  })

  it('has the arrival spacing grow from flash to flash, from 2.60 to 5.03 (a fall from 10)', () => {
    let previous = 0
    for (let k = 1; k < FLASH_COUNT; k++) {
      const spacing = run.flashes[k].spacingAsReceived as number
      expect(spacing).toBeGreaterThan(previous)
      previous = spacing
      expect(run.flashes[k].stretchFactor as number).toBeCloseTo(spacing / (run.travelerWatchAtHorizon / FLASH_COUNT), 12)
    }
    expect(Math.abs((run.flashes[1].spacingAsReceived as number) - 2.6)).toBeLessThan(0.05)
    expect(Math.abs((run.flashes[19].spacingAsReceived as number) - 5.03)).toBeLessThan(0.05)
    expect(Math.abs((run.flashes[19].arrival as number) - 60.64)).toBeLessThan(0.1)
  })

  it('has every flash after the first arrive later than it was sent, by a growing delay', () => {
    let previousDelay = 0
    for (let k = 1; k < FLASH_COUNT; k++) {
      const flash = run.flashes[k]
      const flashDelay = (flash.arrival as number) - flash.sentWatch
      expect(flashDelay).toBeGreaterThan(0)
      expect(flashDelay).toBeGreaterThan(previousDelay)
      previousDelay = flashDelay
    }
  })

  it('has each flash\'s stretch factor lie between its neighbours\' instantaneous factors', () => {
    // The spacing between flashes k-1 and k averages the instantaneous factor over that stretch of the fall.
    for (let k = 1; k < FLASH_COUNT; k++) {
      const low = stretchFactor(10, run.flashes[k - 1].distance)
      const high = stretchFactor(10, run.flashes[k].distance)
      const factor = run.flashes[k].stretchFactor as number
      expect(factor).toBeGreaterThanOrEqual(low - 1e-9)
      expect(factor).toBeLessThanOrEqual(high + 1e-9)
    }
  })
})

describe('the experiment as run', () => {
  it('depends only on the release distance in horizon radii for the flashes in light-times; the seconds scale with the mass', () => {
    const a = runSeeingTheFallExperiment('stellar-black-hole', 5)
    const b = runSeeingTheFallExperiment('m87-star', 5)
    expect(a.flashes).toEqual(b.flashes)
    expect(a.curve).toEqual(b.curve)
    for (const preset of BLACK_HOLE_PRESETS) {
      const run = runSeeingTheFallExperiment(preset.id, 10)
      expect(run.lightTimeSeconds / ((horizonRadiusKm(preset.massSolarMasses) * 1000) / SPEED_OF_LIGHT)).toBeCloseTo(1, 3)
    }
    expect(runSeeingTheFallExperiment('stellar-black-hole', 10).lightTimeSeconds).toBeCloseTo(9.85e-5, 7)
    expect(Math.abs(runSeeingTheFallExperiment('sgr-a-star', 10).lightTimeSeconds / 42.4 - 1)).toBeLessThan(0.01)
    expect(Math.abs(runSeeingTheFallExperiment('m87-star', 10).lightTimeSeconds / 64_000 - 1)).toBeLessThan(0.01)
  })

  it('gives a curve for the graphs from the release down to the smallest gap, with consistent values', () => {
    const run = runSeeingTheFallExperiment('sgr-a-star', 10)
    const first = run.curve[0]
    const last = run.curve[run.curve.length - 1]
    expect(first.gap).toBeCloseTo(9, 9)
    expect(first.arrival).toBe(0)
    expect(first.motion).toBeCloseTo(1, 9)
    expect(first.total).toBeCloseTo(1 / Math.sqrt(0.9), 9)
    expect(last.gap).toBeCloseTo(SMALLEST_GAP_IN_HORIZON_RADII, 12)
    expect(Math.abs(last.total / 18975 - 1)).toBeLessThan(0.005)
    for (let i = 1; i < run.curve.length; i++) {
      expect(run.curve[i].gap).toBeLessThan(run.curve[i - 1].gap)
      expect(run.curve[i].arrival).toBeGreaterThan(run.curve[i - 1].arrival)
      expect(run.curve[i].total).toBeGreaterThan(run.curve[i - 1].total)
      expect(run.curve[i].total / (run.curve[i].gravity * run.curve[i].motion)).toBeCloseTo(1, 9)
    }
  })

  it('rejects a release distance outside the controls\' range, one that is not finite, and an unknown black hole', () => {
    expect(() => runSeeingTheFallExperiment('stellar-black-hole', MIN_START_IN_HORIZON_RADII - 0.5)).toThrow(RangeError)
    expect(() => runSeeingTheFallExperiment('stellar-black-hole', MAX_START_IN_HORIZON_RADII + 1)).toThrow(RangeError)
    expect(() => runSeeingTheFallExperiment('stellar-black-hole', Number.NaN)).toThrow(RangeError)
    expect(() => runSeeingTheFallExperiment('sun' as never, 10)).toThrow()
    expect(() => travelerWatch(10, 11)).toThrow(RangeError)
    expect(() => travelerWatch(1, 1)).toThrow(RangeError)
  })

  it('works at the ends of the controls\' range', () => {
    for (const start of [MIN_START_IN_HORIZON_RADII, MAX_START_IN_HORIZON_RADII]) {
      const run = runSeeingTheFallExperiment('stellar-black-hole', start)
      expect(run.flashes[FLASH_COUNT - 1].arrival).toBeGreaterThan(0)
      expect(Number.isFinite(run.flashes[FLASH_COUNT - 1].arrival as number)).toBe(true)
    }
    expect(Math.abs(runSeeingTheFallExperiment('stellar-black-hole', 100).curve.at(-1)!.total / 19901 - 1)).toBeLessThan(0.005)
    expect(Math.abs(runSeeingTheFallExperiment('stellar-black-hole', 2).curve.at(-1)!.total / 14143 - 1)).toBeLessThan(0.005)
  })
})

describe('determinism and playback speed', () => {
  it('gives the same flashes for the same inputs', () => {
    expect(runSeeingTheFallExperiment('sgr-a-star', 20)).toEqual(runSeeingTheFallExperiment('sgr-a-star', 20))
  })

  it('uses no wall-clock time or randomness, so playback speed cannot change a result (CLAUDE.md §11)', () => {
    expect(source).not.toMatch(/performance\.now|Date\.now|new Date|Math\.random|requestAnimationFrame|setTimeout/)
  })
})

describe('reuse (CLAUDE.md §8)', () => {
  it('imports from blackHoleSizeExperiment and from none of the other experiments\' modules', () => {
    const importLines = source.split('\n').filter((line: string) => line.trim().startsWith('import'))
    const from = (name: string) => importLines.filter((line: string) => line.includes(name)).join(' ')
    expect(from('blackHoleSizeExperiment')).toContain('horizonRadiusKm')
    expect(from('blackHoleSizeExperiment')).toContain('OBJECT_PRESETS')
    for (const other of [
      'fallingInExperiment',
      'timeNearBlackHoleExperiment',
      'orbitsNearBlackHoleExperiment',
      'lightNearBlackHoleExperiment',
      'blackHoleExperiment',
      'orbitExperiment',
    ]) {
      expect(importLines.some((line: string) => line.includes(`/${other}'`))).toBe(false)
    }
  })
})


// ---------------------------------------------------------------------------------------------------------------
// Audit update (2026-11-17): the fixed Part 1 fall, the guess markers and their marking, the check-up, the readings
// near the horizon and the numbers the interface used to work out itself.
// ---------------------------------------------------------------------------------------------------------------

describe('the fixed Part 1 fall', () => {
  it('is the 10-Sun black hole released from rest at 10 horizon radii, and is the same every time', () => {
    const part = runPartOne()
    expect(part.preset.id).toBe(PART_ONE_BLACK_HOLE_ID)
    expect(part.startInHorizonRadii).toBe(PART_ONE_START_IN_HORIZON_RADII)
    expect(PART_ONE_START_IN_HORIZON_RADII).toBe(10)
    expect(runPartOne()).toBe(part)
    expect(part.flashes.map((f) => f.arrival)).toEqual(runSeeingTheFallExperiment(PART_ONE_BLACK_HOLE_ID, 10).flashes.map((f) => f.arrival))
  })

  it("gives the specification's spacings: 2.449 as sent, 2.60 first and 5.03 last as received", () => {
    const spacing = spacingSummary()
    expect(spacing.firstSent).toBeCloseTo(2.449, 3)
    expect(spacing.lastSent).toBeCloseTo(2.449, 3)
    expect(spacing.firstReceived).toBeCloseTo(2.6, 1)
    expect(spacing.lastReceived).toBeCloseTo(5.03, 1)
    expect(spacing.firstStretch).toBeCloseTo(spacing.firstReceived / spacing.firstSent, 12)
    expect(spacing.lastStretch).toBeCloseTo(spacing.lastReceived / spacing.lastSent, 12)
    expect(spacing.lastStretch).toBeGreaterThan(spacing.firstStretch)
  })

  it('has its curve end at the smallest gap, where the stretch is about 19,000 and the arrival about 84.9', () => {
    const end = curveEnd()
    expect(end.gap).toBeCloseTo(SMALLEST_GAP_IN_HORIZON_RADII, 10)
    expect(end.total).toBeGreaterThan(18_900)
    expect(end.total).toBeLessThan(19_050)
    expect(end.arrival).toBeCloseTo(84.86, 1)
  })
})

describe('the three guesses: their marking', () => {
  it('marks the guesses against the model: further apart, never arrives, both effects', () => {
    expect(modelSpacingAnswer()).toBe('further')
    expect(modelLastFlashAnswer()).toBe('never')
    expect(modelCauseAnswer()).toBe('both')
  })

  it('agrees with the last pair of flashes: both are stretched, so the marker at the curve end and the rows tell one story', () => {
    expect(spacingSummary().lastStretch).toBeGreaterThan(1)
    expect(spacingSummary().lastStretch).toBeGreaterThan(spacingSummary().firstStretch)
    expect(curveEnd().total).toBeGreaterThan(spacingSummary().lastStretch)
  })

  it('marks every other choice as not the model answer, and only the model answer as right', () => {
    expect(spacingGuessIsModelAnswer('further')).toBe(true)
    expect(spacingGuessIsModelAnswer('same')).toBe(false)
    expect(spacingGuessIsModelAnswer('closer')).toBe(false)
    expect(lastFlashGuessIsModelAnswer('never')).toBe(true)
    expect(lastFlashGuessIsModelAnswer('soon')).toBe(false)
    expect(lastFlashGuessIsModelAnswer('long-wait')).toBe(false)
    expect(causeGuessIsModelAnswer('both')).toBe(true)
    expect(causeGuessIsModelAnswer('gravity')).toBe(false)
    expect(causeGuessIsModelAnswer('motion')).toBe(false)
  })

  it('reads the answers from the result: a flash that does arrive, or a part that is 1, gives a different answer', () => {
    const part = runPartOne()
    // A pretend result in which the flash sent at the horizon arrives 0.5 light-times after it is sent, then 40 later.
    const sentWatch = part.flashes[FLASH_COUNT].sentWatch
    const withArrival = (arrival: number | null) => ({
      ...part,
      flashes: part.flashes.map((f) => (f.index === FLASH_COUNT ? { ...f, arrival } : f)),
    })
    expect(modelLastFlashAnswer(withArrival(sentWatch + SOON_WITHIN_LIGHT_TIMES / 2))).toBe('soon')
    expect(modelLastFlashAnswer(withArrival(sentWatch + 40))).toBe('long-wait')
    expect(modelLastFlashAnswer(withArrival(null))).toBe('never')
    // A pretend result whose curve ends with a motion part of exactly 1, then a gravity part of exactly 1, then both below 1.
    const withEnd = (gravity: number, motion: number, total: number) => ({
      ...part,
      curve: part.curve.map((c, i) => (i === part.curve.length - 1 ? { ...c, gravity, motion, total } : c)),
    })
    expect(modelCauseAnswer(withEnd(50, 1, 50))).toBe('gravity')
    expect(modelCauseAnswer(withEnd(1, 50, 50))).toBe('motion')
    expect(modelCauseAnswer(withEnd(50, 50, 2500))).toBe('both')
    expect(modelSpacingAnswer(withEnd(1, 1, 1))).toBe('same')
    expect(modelSpacingAnswer(withEnd(1, 1, 0.5))).toBe('closer')
    expect(modelSpacingAnswer(withEnd(1, 1, 1.005))).toBe('same')
    expect(modelSpacingAnswer(withEnd(1, 1, 1.5))).toBe('further')
    expect(SAME_WITHIN_PERCENT).toBeGreaterThan(0)
  })

  it('gives each choice its own marker, a place and not a size', () => {
    const spacing = (['same', 'closer', 'further'] as const).map((c) => JSON.stringify(spacingGuessMarker(c)))
    const last = (['soon', 'long-wait', 'never'] as const).map((c) => JSON.stringify(lastFlashGuessMarker(c)))
    const cause = (['gravity', 'motion', 'both'] as const).map((c) => JSON.stringify(causeGuessMarker(c)))
    expect(new Set(spacing).size).toBe(3)
    expect(new Set(last).size).toBe(3)
    expect(new Set(cause).size).toBe(3)
    expect(spacingGuessMarker('same')).toEqual({ kind: 'at-one' })
    expect(lastFlashGuessMarker('never')).toEqual({ kind: 'arrow-off-top' })
    expect(causeGuessMarker('both')).toEqual({ target: 'total-curve' })
  })

  it('does not read any guess: no function takes a prediction from outside, and the real result does not move', () => {
    const before = JSON.stringify(runPartOne().flashes)
    spacingGuessMarker('closer')
    lastFlashGuessMarker('soon')
    causeGuessMarker('gravity')
    expect(JSON.stringify(runPartOne().flashes)).toBe(before)
  })
})

describe('the worked calculation and the readings near the horizon', () => {
  it('works the stretch at 2 horizon radii as 1.414 × 2.236 = 3.162, and at 1.5 when released at 2', () => {
    expect(workedDistance(10)).toBe(2)
    expect(workedDistance(100)).toBe(2)
    expect(workedDistance(2)).toBe(1.5)
    const steps = workedSteps(10)
    expect(steps.gravity).toBeCloseTo(1.414, 3)
    expect(steps.motion).toBeCloseTo(2.236, 3)
    expect(steps.total).toBeCloseTo(3.162, 3)
    expect(workedSteps(2).total).toBeCloseTo(stretchFactor(2, 1.5), 12)
  })

  it('gives the pieces at the last flash before the horizon', () => {
    const part = runPartOne()
    const steps = lastFlashSteps(part)
    expect(steps.total).toBeCloseTo(stretchFactor(10, part.flashes[FLASH_COUNT - 1].distance), 12)
  })

  it("gives the specification's table at gaps of 0.01, 0.001 and 0.0001: stretch 191, 1,899, 18,975; arrival 75.63, 80.26, 84.86", () => {
    const [a, b, c] = nearHorizonReadings(10)
    expect(a.stretch).toBeCloseTo(191.1, 0)
    expect(b.stretch).toBeCloseTo(1899, -1)
    expect(c.stretch).toBeCloseTo(18975, -2)
    expect(a.arrival).toBeCloseTo(75.63, 1)
    expect(b.arrival).toBeCloseTo(80.26, 1)
    expect(c.arrival).toBeCloseTo(84.86, 1)
  })

  it('shows the tenfold rule: the stretch is ten times larger and the arrival about 2 ln 10 later at each tenfold closing', () => {
    for (const start of [2, 10, 100]) {
      for (const ratio of stretchRatiosPerTenfoldGap(start)) expect(ratio).toBeGreaterThan(9.9)
      for (const ratio of stretchRatiosPerTenfoldGap(start)) expect(ratio).toBeLessThan(10.1)
      const increases = arrivalIncreasesPerTenfoldGap(start)
      expect(increases[increases.length - 1]).toBeCloseTo(2 * LN_10, 1)
    }
  })
})

describe('the check-up: each row against a formula or a separate route, with no measurement', () => {
  const rows = checkUpRows()

  it('has four rows and reads each one as "the same"', () => {
    expect(rows).toHaveLength(4)
    for (const row of rows) expect(row.reading).toBe('the same')
  })

  it('puts the gap in percent beside each row, and the gaps are small', () => {
    for (const row of rows) {
      expect(Number.isFinite(row.percentAbove)).toBe(true)
      expect(Math.abs(row.percentAbove)).toBeLessThan(0.2)
    }
  })

  it('uses the right references: gravity × motion, 1 ÷ √(1 − 1/r0), 2E and 2 ln 10', () => {
    expect(rows[0].expected).toBeCloseTo(3.162, 3)
    expect(rows[1].expected).toBeCloseTo(1 / Math.sqrt(0.9), 12)
    expect(rows[1].expected).toBeCloseTo(1.054, 3)
    expect(rows[2].expected).toBeCloseTo(2 * Math.sqrt(0.9), 12)
    expect(rows[3].expected).toBeCloseTo(2 * LN_10, 12)
    expect(rows[3].found).toBeCloseTo(4.6, 1)
  })

  it('reads a number that differs as "more" or "less", not "the same"', () => {
    expect(readAgainstRounded(4.7, 4.605, 3)).toBe('more')
    expect(readAgainstRounded(4.5, 4.605, 3)).toBe('less')
    expect(readAgainstRounded(4.6051, 4.605, 3)).toBe('the same')
  })
})

describe('Table 2: the Part 1 fall in one row', () => {
  it('has the release at 10 radii in kilometers, the watch at the horizon in light-times and seconds, and the flash arrivals', () => {
    const row = partOneRow()
    expect(row.startInHorizonRadii).toBe(10)
    expect(row.startKm).toBeCloseTo(10 * horizonRadiusKm(BLACK_HOLE_PRESETS[0].massSolarMasses), 6)
    expect(row.travelerWatchAtHorizon).toBeCloseTo(48.985, 2)
    expect(row.travelerSecondsAtHorizon).toBeCloseTo(row.travelerWatchAtHorizon * row.lightTimeSeconds, 12)
    expect(row.lastFlashBeforeHorizonArrival).toBeCloseTo(60.64, 1)
    expect(row.spacing.lastReceived).toBeGreaterThan(row.spacing.firstReceived)
  })

  it('gives the other black holes the same light-time numbers and different seconds', () => {
    const sgr = fallRow(runSeeingTheFallExperiment('sgr-a-star', 10))
    const row = partOneRow()
    expect(sgr.travelerWatchAtHorizon).toBeCloseTo(row.travelerWatchAtHorizon, 9)
    expect(sgr.travelerSecondsAtHorizon).toBeGreaterThan(row.travelerSecondsAtHorizon * 1000)
  })
})

describe('field guide numbers (Step 10, 2026-12-18)', () => {
  it('a light-day is about 25.9 billion km (NASA\'s Voyager 1 page), and a distance in light-days divides by it', () => {
    expect(ONE_LIGHT_DAY_KM).toBeGreaterThan(2.58e10)
    expect(ONE_LIGHT_DAY_KM).toBeLessThan(2.60e10)
    expect(lightTravelDays(ONE_LIGHT_DAY_KM)).toBeCloseTo(1, 12)
    expect(lightTravelDays(0)).toBe(0)
    expect(() => lightTravelDays(-1)).toThrow(RangeError)
  })

  it('one horizon light-time is about 0.0000985 s, 42.4 s and 64,000 s for the three black holes', () => {
    expect(horizonLightTimeSeconds('stellar-black-hole')).toBeCloseTo(horizonRadiusKm(10) / 299_792.458, 9)
    expect(horizonLightTimeSeconds('sgr-a-star')).toBeGreaterThan(42)
    expect(horizonLightTimeSeconds('sgr-a-star')).toBeLessThan(43)
    expect(horizonLightTimeSeconds('m87-star')).toBeGreaterThan(63_000)
    expect(horizonLightTimeSeconds('m87-star')).toBeLessThan(65_000)
    expect(() => horizonLightTimeSeconds('sun' as never)).toThrow(RangeError)
  })

  it('a wait of one year reaches a gap of about 10^-93 horizon radii for M87*, and about 10^-6.9e10 for the 10-Sun black hole', () => {
    const m87 = lastFlashReached('m87-star', SECONDS_PER_YEAR)
    expect(m87.gapExponent).toBeGreaterThan(90)
    expect(m87.gapExponent).toBeLessThan(96)
    const ten = lastFlashReached('stellar-black-hole', SECONDS_PER_YEAR)
    expect(ten.gapExponent).toBeGreaterThan(6e10)
    expect(ten.gapExponent).toBeLessThan(8e10)
  })

  it('agrees with the page\'s own arrival time: a flash sent from the gap the function returns arrives at the wait', () => {
    // pick a wait whose gap is within the range the arrival time can be computed: 10^-6 horizon radii (about 1000 s for M87*... use light-times)
    const lt = horizonLightTimeSeconds('sgr-a-star')
    const wait = arrivalTime(10, 1 + 1e-5) * lt
    expect(lastFlashReached('sgr-a-star', wait).gapExponent).toBeCloseTo(5, 1)
    const shorter = arrivalTime(10, 1.5) * lt
    expect(lastFlashReached('sgr-a-star', shorter).gapExponent).toBeCloseTo(-Math.log10(0.5), 4)
  })

  it('each tenfold closing of the gap costs 2 ln 10 light-times of waiting, and the gap exponent rises with the wait and falls with the size of the black hole', () => {
    const lt = horizonLightTimeSeconds('sgr-a-star')
    const a = lastFlashReached('sgr-a-star', 1000 * lt)
    const b = lastFlashReached('sgr-a-star', (1000 + 2 * Math.LN10) * lt)
    expect(b.gapExponent - a.gapExponent).toBeCloseTo(1, 9)
    for (const w of WAIT_ROWS) {
      const stellar = lastFlashReached('stellar-black-hole', w.seconds).gapExponent
      const sgr = lastFlashReached('sgr-a-star', w.seconds).gapExponent
      const m87 = lastFlashReached('m87-star', w.seconds).gapExponent
      expect(stellar).toBeGreaterThan(sgr)
      expect(sgr).toBeGreaterThan(m87)
    }
    expect(lastFlashReached('m87-star', 1).gapExponent).toBeLessThan(0)
  })

  it('the table has five waits and three black holes in the page\'s order, and the slider refuses positions outside its range', () => {
    const rows = lastFlashRows()
    expect(rows.length).toBe(5)
    expect(rows[0].byHole.map((r) => r.presetId)).toEqual(['stellar-black-hole', 'sgr-a-star', 'm87-star'])
    expect(trialWait('sgr-a-star', WAIT_SLIDER.startExponent).waitSeconds).toBeCloseTo(SECONDS_PER_YEAR, 3)
    expect(() => trialWait('sgr-a-star', 18)).toThrow(RangeError)
    expect(() => lastFlashReached('sgr-a-star', 0)).toThrow(RangeError)
  })
})
