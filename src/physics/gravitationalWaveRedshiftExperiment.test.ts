import { describe, expect, it } from 'vitest'
import { chirpRunFor, chirpStateAt } from './gravitationalWaveChirpExperiment'
import { timeDilationFactorFor } from './movingClockExperiment'
import {
  GW150914_REDSHIFT,
  GW190521_FACTS,
  REDSHIFT_BASE_AMPLITUDE,
  REDSHIFT_BASE_FREQUENCY,
  REDSHIFT_MASS,
  REDSHIFT_MAX_SPEED,
  REDSHIFT_PART1_SPEED,
  REDSHIFT_STRETCH_SCALE_MAX,
  classicalDopplerFactorFor,
  classicalStretchFor,
  compareWord,
  equivalentSpeeds,
  gw190521Facts,
  speedForStretch,
  stretchBars,
  detectorFrameMass,
  directionGuessMarker,
  directionGuessMatches,
  directionOutcome,
  dopplerFactorFor,
  magnitudeGuessMarker,
  magnitudeGuessMatches,
  magnitudeOutcome,
  realRedshiftFacts,
  realStretchFor,
  redshiftRunSummary,
  stretchFor,
  stretchForRedshift,
  yourSpeedComparison,
} from './gravitationalWaveRedshiftExperiment'
import type { DirectionChoice, MagnitudeChoice } from './gravitationalWaveRedshiftExperiment'

describe('dopplerFactorFor', () => {
  it('equals exactly 1 at zero speed (no motion, no shift)', () => {
    expect(dopplerFactorFor(0)).toBe(1)
  })

  it('is strictly less than 1 for any receding speed between 0 and 0.9', () => {
    for (const speed of [0.1, 0.3, 0.5, 0.7, 0.9]) {
      expect(dopplerFactorFor(speed)).toBeLessThan(1)
    }
  })

  it('strictly decreases as speed increases', () => {
    const speeds = [0.1, 0.3, 0.5, 0.7, 0.9]
    const factors = speeds.map(dopplerFactorFor)
    for (let i = 1; i < factors.length; i++) {
      expect(factors[i]).toBeLessThan(factors[i - 1])
    }
  })

  it('is strictly less than the classical-alone factor for any speed greater than 0', () => {
    for (const speed of [0.1, 0.3, 0.5, 0.7, 0.9]) {
      expect(dopplerFactorFor(speed)).toBeLessThan(classicalDopplerFactorFor(speed))
    }
  })
})

describe('classicalDopplerFactorFor', () => {
  it('matches 1 / (1 + speed) exactly', () => {
    expect(classicalDopplerFactorFor(0.5)).toBeCloseTo(1 / 1.5, 10)
    expect(classicalDopplerFactorFor(0.2)).toBeCloseTo(1 / 1.2, 10)
  })
})

const DIRECTIONS: DirectionChoice[] = ['higher', 'lower', 'same']
const MAGNITUDES: MagnitudeChoice[] = ['exact', 'more', 'less']

describe('stretch (1 divided by the factor)', () => {
  it('is 1 at zero speed and the everyday stretch is 1 + speed', () => {
    expect(stretchFor(1)).toBe(1)
    expect(classicalStretchFor(0)).toBe(1)
    for (const speed of [0.1, 0.3, 0.5, 0.7, 0.9]) expect(classicalStretchFor(speed)).toBeCloseTo(1 + speed, 12)
  })

  it('gives the numbers the page quotes at 0.3c, 0.5c, 0.7c and 0.9c', () => {
    const expected: Array<[number, number, number]> = [
      [0.3, 1.3, 1.36],
      [0.5, 1.5, 1.73],
      [0.7, 1.7, 2.38],
      [0.9, 1.9, 4.36],
    ]
    for (const [speed, everyday, real] of expected) {
      expect(classicalStretchFor(speed)).toBeCloseTo(everyday, 2)
      expect(realStretchFor(speed)).toBeCloseTo(real, 2)
    }
  })

  it('is never less for the real stretch than for the everyday one, and the gap grows with speed', () => {
    let previousExtra = 1
    for (const speed of [0.05, 0.2, 0.4, 0.6, 0.8, 0.9]) {
      const extra = realStretchFor(speed) / classicalStretchFor(speed)
      expect(extra).toBeGreaterThan(1)
      expect(extra).toBeGreaterThan(previousExtra)
      previousExtra = extra
    }
  })

  it('rejects a factor that is not positive', () => {
    expect(() => stretchFor(0)).toThrow(RangeError)
    expect(() => stretchFor(-1)).toThrow(RangeError)
  })

  it('fits on the panel scale at every speed on the slider', () => {
    expect(realStretchFor(REDSHIFT_MAX_SPEED)).toBeLessThan(REDSHIFT_STRETCH_SCALE_MAX)
    expect(REDSHIFT_STRETCH_SCALE_MAX - realStretchFor(REDSHIFT_MAX_SPEED)).toBeLessThan(0.2)
  })
})

describe('redshiftRunSummary', () => {
  it('reproduces the Part 1 numbers the draft wording quotes (0.5c)', () => {
    const run = redshiftRunSummary(REDSHIFT_PART1_SPEED)
    expect(REDSHIFT_PART1_SPEED).toBe(0.5)
    expect(run.observerWindow).toBeCloseTo(0.45, 3)
    expect(run.startPitch).toBeCloseTo(1, 12)
    expect(run.classicalFactor).toBeCloseTo(0.667, 3)
    expect(run.realFactor).toBeCloseTo(0.577, 3)
    expect(run.timeDilationFactor).toBeCloseTo(0.866, 3)
    expect(run.classicalFactor * run.timeDilationFactor).toBeCloseTo(run.realFactor, 12)
    expect(run.classicalStretch).toBeCloseTo(1.5, 12)
    expect(run.realStretch).toBeCloseTo(1.732, 3)
    expect(run.extraStretch).toBeCloseTo(1.155, 3)
    expect(run.extraStretchPercent).toBeCloseTo(15.47, 1)
    expect(run.finalEmittedFrequency).toBeCloseTo(1.443, 3)
    expect(run.finalDetectedFrequency).toBeCloseTo(0.833, 3)
  })

  it('has detected = emitted x the real factor, so the two waves differ by exactly the factor', () => {
    for (const speed of [0, 0.3, 0.5, 0.9]) {
      const run = redshiftRunSummary(speed)
      expect(run.finalDetectedFrequency / run.finalEmittedFrequency).toBeCloseTo(run.realFactor, 12)
    }
  })

  it('matches the chirp module for the emitted pitch and the window', () => {
    const run = redshiftRunSummary(0.7)
    const window = chirpRunFor(REDSHIFT_MASS, REDSHIFT_BASE_FREQUENCY, REDSHIFT_BASE_AMPLITUDE).cutoffTime
    const atSource = chirpStateAt(window * dopplerFactorFor(0.7), REDSHIFT_MASS, REDSHIFT_BASE_FREQUENCY, REDSHIFT_BASE_AMPLITUDE)
    expect(run.observerWindow).toBe(window)
    expect(run.finalEmittedFrequency).toBe(atSource.frequency)
    expect(run.timeDilationFactor).toBe(timeDilationFactorFor(0.7))
  })

  it('at zero speed nothing is stretched: both factors 1, both stretches 1, emitted = detected = the no-motion final pitch', () => {
    const run = redshiftRunSummary(0)
    expect(run.realFactor).toBe(1)
    expect(run.realStretch).toBe(1)
    expect(run.extraStretch).toBe(1)
    expect(run.extraStretchPercent).toBe(0)
    expect(run.finalEmittedFrequency).toBe(run.finalDetectedFrequency)
    expect(run.finalEmittedFrequency).toBeCloseTo(3.162, 3)
  })

  it('gives the 0.9c numbers the draft wording quotes (real stretch 4.36 against 1.90, a ratio of 2.29)', () => {
    const run = redshiftRunSummary(0.9)
    expect(run.classicalStretch).toBeCloseTo(1.9, 12)
    expect(run.realStretch).toBeCloseTo(4.36, 2)
    expect(run.extraStretch).toBeCloseTo(2.29, 2)
    expect(run.finalDetectedFrequency).toBeCloseTo(0.258, 3)
  })
})

describe('the two guesses', () => {
  it('has the answers "lower" and "more" at every receding speed on the slider', () => {
    for (const speed of [0.05, 0.3, 0.5, 0.9]) {
      expect(directionOutcome(speed)).toBe('lower')
      expect(magnitudeOutcome(speed)).toBe('more')
    }
  })

  it('has the answers "the same" and "exactly" at zero speed', () => {
    expect(directionOutcome(0)).toBe('same')
    expect(magnitudeOutcome(0)).toBe('exact')
  })

  it('matches exactly one choice for each question, at the Part 1 speed and at zero', () => {
    for (const speed of [REDSHIFT_PART1_SPEED, 0]) {
      expect(DIRECTIONS.filter((choice) => directionGuessMatches(choice, speed))).toHaveLength(1)
      expect(MAGNITUDES.filter((choice) => magnitudeGuessMatches(choice, speed))).toHaveLength(1)
    }
    expect(directionGuessMatches('lower', 0.5)).toBe(true)
    expect(directionGuessMatches('higher', 0.5)).toBe(false)
    expect(magnitudeGuessMatches('more', 0.5)).toBe(true)
    expect(magnitudeGuessMatches('exact', 0.5)).toBe(false)
  })
})

describe('the guess markers (markers only: they carry a choice, not a size)', () => {
  it('give a different marker for each choice, and never read the speed', () => {
    expect(new Set(DIRECTIONS.map(directionGuessMarker)).size).toBe(3)
    expect(new Set(MAGNITUDES.map(magnitudeGuessMarker)).size).toBe(3)
    expect(directionGuessMarker('lower')).toBe('down')
    expect(directionGuessMarker('higher')).toBe('up')
    expect(directionGuessMarker('same')).toBe('equals')
    expect(magnitudeGuessMarker('more')).toBe('past')
    expect(magnitudeGuessMarker('less')).toBe('inside')
    expect(magnitudeGuessMarker('exact')).toBe('closed')
  })
})

describe('Table 2 (your speed beside the Part 1 speed)', () => {
  it('says "the same" in every row while the slider is on the Part 1 speed', () => {
    const cmp = yourSpeedComparison(REDSHIFT_PART1_SPEED)
    expect(cmp.atPart1Speed).toBe(true)
    for (const word of Object.values(cmp.words)) expect(word).toBe('the same')
  })

  it('says "more" or "less" in every row once the slider moves away, and keeps check 1 true', () => {
    const faster = yourSpeedComparison(0.9)
    expect(faster.atPart1Speed).toBe(false)
    expect(faster.words.speed).toBe('more')
    expect(faster.words.classicalStretch).toBe('more')
    expect(faster.words.realStretch).toBe('more')
    expect(faster.words.extraStretch).toBe('more')
    expect(faster.words.realFactor).toBe('less')
    expect(faster.words.finalDetectedFrequency).toBe('less')
    expect(faster.realStretchExceedsEveryday).toBe(true)
    const slower = yourSpeedComparison(0.3)
    expect(slower.words.speed).toBe('less')
    expect(slower.words.realStretch).toBe('less')
    expect(slower.words.realFactor).toBe('more')
    expect(slower.realStretchExceedsEveryday).toBe(true)
  })

  it('has check 1 false at zero speed (no stretch to exceed)', () => {
    expect(yourSpeedComparison(0).realStretchExceedsEveryday).toBe(false)
  })

  it('compareWord uses only equality for "the same"', () => {
    expect(compareWord(1, 1)).toBe('the same')
    expect(compareWord(1.0001, 1)).toBe('more')
    expect(compareWord(0.9999, 1)).toBe('less')
  })
})

describe('GW150914 beside the toy run (added detail, 2026-11-29)', () => {
  it('a redshift of zero is a stretch of 1 and leaves a mass unchanged', () => {
    expect(stretchForRedshift(0)).toBe(1)
    expect(detectorFrameMass(36, 0)).toBe(36)
  })

  it('the stretch and the detector-frame mass both grow with the redshift', () => {
    expect(stretchForRedshift(0.2)).toBeGreaterThan(stretchForRedshift(0.1))
    expect(detectorFrameMass(30, 0.2)).toBeGreaterThan(detectorFrameMass(30, 0.1))
  })

  it('rejects a negative redshift and a non-positive mass', () => {
    expect(() => stretchForRedshift(-0.1)).toThrow(RangeError)
    expect(() => detectorFrameMass(0, 0.09)).toThrow(RangeError)
  })

  it("gives GW150914's stretch of about 1.09 (range 1.05 to 1.12), in order", () => {
    const f = realRedshiftFacts()
    expect(f.z).toBe(0.09)
    expect(f.stretch).toBeCloseTo(1.09, 10)
    expect(f.stretchLow).toBeCloseTo(1.05, 10)
    expect(f.stretchHigh).toBeCloseTo(1.12, 10)
    expect(GW150914_REDSHIFT.zLow).toBeLessThan(GW150914_REDSHIFT.z)
    expect(f.stretchLow).toBeLessThan(f.stretch)
    expect(f.stretch).toBeLessThan(f.stretchHigh)
  })

  it('turns the paper\'s source-frame masses of 36 and 29 Suns into about 39 and 32 in the detector frame', () => {
    const f = realRedshiftFacts()
    expect(f.sourceFrameMasses).toEqual({ primary: 36, secondary: 29 })
    expect(f.detectorFrameMasses.primary).toBeCloseTo(39.24, 6)
    expect(f.detectorFrameMasses.secondary).toBeCloseTo(31.61, 6)
    expect(f.detectorFrameMasses.primary).toBeGreaterThan(f.sourceFrameMasses.primary)
  })

  it("the toy's real stretch at the Part 1 speed is far above GW150914's, about eight times as much beyond 1", () => {
    const f = realRedshiftFacts()
    expect(f.toyRealStretch).toBeCloseTo(realStretchFor(REDSHIFT_PART1_SPEED), 12)
    expect(f.toyRealStretch).toBeGreaterThan(f.stretchHigh)
    expect(f.toyExcess).toBeCloseTo(0.732, 3)
    expect(f.excessRatio).toBeCloseTo(f.toyExcess / 0.09, 10)
    expect(f.excessRatio).toBeGreaterThan(8)
    expect(f.excessRatio).toBeLessThan(8.2)
  })
})

describe('field guide numbers (Step 10)', () => {
  it('turns GW190521’s z = 0.82 into a stretch of 1.82, with a range of 1.48 to 2.10', () => {
    const f = gw190521Facts()
    expect(f.stretch).toBeCloseTo(1.82, 10)
    expect(f.stretchLow).toBeCloseTo(1.48, 10)
    expect(f.stretchHigh).toBeCloseTo(2.1, 10)
  })

  it('makes GW190521’s masses about 155 and 120 Suns in the detector frame, and keeps the source-frame ones as published', () => {
    const f = gw190521Facts()
    expect(f.sourceFrameMasses).toEqual({ primary: 85, secondary: 66 })
    expect(f.detectorFrameMasses.primary).toBeCloseTo(154.7, 1)
    expect(f.detectorFrameMasses.secondary).toBeCloseTo(120.12, 2)
    expect(f.massMisreadFactor).toBeCloseTo(1.82, 10)
  })

  it('inverts the real Doppler formula: the speed for the toy run’s stretch is 0.5c, and speedForStretch(1) is 0', () => {
    expect(speedForStretch(realStretchFor(0.5))).toBeCloseTo(0.5, 10)
    expect(speedForStretch(realStretchFor(0.9))).toBeCloseTo(0.9, 10)
    expect(speedForStretch(1)).toBe(0)
    expect(() => speedForStretch(0.9)).toThrow(RangeError)
  })

  it('finds the imagined speeds: about 0.086c for GW150914 and 0.54c for GW190521', () => {
    const s = equivalentSpeeds()
    expect(s.gw150914).toBeCloseTo(0.0859, 3)
    expect(s.gw190521).toBeCloseTo(0.5365, 3)
    expect(s.toy).toBeCloseTo(0.5, 10)
  })

  it('lists four bars in order, with ranges only on the two real events, and every real range around its value', () => {
    const bars = stretchBars()
    expect(bars.map((b) => b.id)).toEqual(['toyEveryday', 'toyReal', 'gw150914', 'gw190521'])
    expect(bars[0].stretch).toBeCloseTo(1.5, 10)
    expect(bars[1].stretch).toBeCloseTo(1.732, 3)
    expect(bars[2].stretch).toBeCloseTo(1.09, 10)
    for (const b of bars.filter((x) => x.kind === 'real')) {
      expect(b.low!).toBeLessThan(b.stretch)
      expect(b.high!).toBeGreaterThan(b.stretch)
    }
    expect(bars.filter((x) => x.kind === 'toy').every((b) => b.low === null && b.high === null)).toBe(true)
  })

  it('keeps GW190521’s published figures as the abstract prints them', () => {
    expect(GW190521_FACTS.sourceFrameMasses).toEqual({ primary: 85, secondary: 66 })
    expect(GW190521_FACTS.remnantMass).toBe(142)
    expect(GW190521_FACTS.distanceGigaparsecs).toBe(5.3)
    expect([GW190521_FACTS.redshift.z, GW190521_FACTS.redshift.zLow, GW190521_FACTS.redshift.zHigh]).toEqual([0.82, 0.48, 1.1])
  })
})
