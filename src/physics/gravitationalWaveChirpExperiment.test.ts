import { describe, expect, it } from 'vitest'
import { BASE_ARM_LENGTH } from './gravitationalWaveExperiment'
import {
  chirpArmTrace,
  chirpCheckUp,
  REAL_CHIRP,
  chirpRunFor,
  chirpStateAt,
  BASE_AMPLITUDE,
  BASE_FREQUENCY,
  PART1_MASS,
  REFERENCE_PAIRS,
  armMoveForStrain,
  chirpRunSummary,
  heavyOverLightRiseSpeed,
  realInspiralFacts,
  firstAndLastSwing,
  graphHalfRange,
  loudnessGuessMatches,
  loudnessGuessRatio,
  loudnessOutcome,
  pitchGuessMatches,
  pitchGuessRatio,
  pitchOutcome,
  timingGuessMatches,
  timingGuessTargets,
  timingGuessTargetsBetween,
  timingOutcome,
} from './gravitationalWaveChirpExperiment'

describe('chirpStateAt', () => {
  it('at time = 0, frequency and amplitude equal their base values, for any valid mass', () => {
    for (const mass of [0.2, 1, 3.5, 6]) {
      const state = chirpStateAt(0, mass, 2, 0.1)
      expect(state.frequency).toBeCloseTo(2, 10)
      expect(state.amplitude).toBeCloseTo(0.1 * mass, 10)
    }
  })

  it('frequency and amplitude are strictly increasing over the run', () => {
    const mass = 1.5
    const baseFrequency = 2
    const baseAmplitude = 0.1
    const { cutoffTime } = chirpRunFor(mass, baseFrequency, baseAmplitude)
    let previous = chirpStateAt(0, mass, baseFrequency, baseAmplitude)
    for (let i = 1; i <= 20; i++) {
      const time = (i / 20) * cutoffTime
      const current = chirpStateAt(time, mass, baseFrequency, baseAmplitude)
      expect(current.frequency).toBeGreaterThan(previous.frequency)
      expect(current.amplitude).toBeGreaterThan(previous.amplitude)
      previous = current
    }
  })

  it('the two arms deviate from the rest length by exactly equal and opposite amounts', () => {
    const mass = 1
    const baseFrequency = 3
    const baseAmplitude = 0.1
    const { cutoffTime } = chirpRunFor(mass, baseFrequency, baseAmplitude)
    for (const fraction of [0, 0.1, 0.4, 0.7, 0.99]) {
      const { armXLength, armYLength } = chirpStateAt(fraction * cutoffTime, mass, baseFrequency, baseAmplitude)
      const xDeviation = armXLength - BASE_ARM_LENGTH
      const yDeviation = armYLength - BASE_ARM_LENGTH
      expect(xDeviation).toBeCloseTo(-yDeviation, 10)
    }
  })

  it('a larger mass produces a strictly shorter cutoffTime', () => {
    const baseFrequency = 2
    const baseAmplitude = 0.1
    const small = chirpRunFor(0.5, baseFrequency, baseAmplitude)
    const large = chirpRunFor(2, baseFrequency, baseAmplitude)
    expect(large.cutoffTime).toBeLessThan(small.cutoffTime)
  })

  it('a larger mass produces a strictly larger amplitude at the same fraction of its own run', () => {
    const baseFrequency = 2
    const baseAmplitude = 0.1
    const fraction = 0.5
    const smallMass = 0.5
    const largeMass = 2
    const smallRun = chirpRunFor(smallMass, baseFrequency, baseAmplitude)
    const largeRun = chirpRunFor(largeMass, baseFrequency, baseAmplitude)
    const smallState = chirpStateAt(fraction * smallRun.cutoffTime, smallMass, baseFrequency, baseAmplitude)
    const largeState = chirpStateAt(fraction * largeRun.cutoffTime, largeMass, baseFrequency, baseAmplitude)
    expect(largeState.amplitude).toBeGreaterThan(smallState.amplitude)
  })

  it('cutoffTime is strictly less than mergerTime, for any valid mass', () => {
    for (const mass of [0.2, 1, 3.5, 6]) {
      const { mergerTime, cutoffTime } = chirpRunFor(mass, 2, 0.1)
      expect(cutoffTime).toBeLessThan(mergerTime)
    }
  })

  it('rejects a non-positive mass, baseFrequency, baseAmplitude, or a negative time', () => {
    expect(() => chirpRunFor(0, 2, 0.1)).toThrow(RangeError)
    expect(() => chirpRunFor(-1, 2, 0.1)).toThrow(RangeError)
    expect(() => chirpRunFor(1, 0, 0.1)).toThrow(RangeError)
    expect(() => chirpRunFor(1, -2, 0.1)).toThrow(RangeError)
    expect(() => chirpRunFor(1, 2, 0)).toThrow(RangeError)
    expect(() => chirpRunFor(1, 2, -0.1)).toThrow(RangeError)

    expect(() => chirpStateAt(0, 0, 2, 0.1)).toThrow(RangeError)
    expect(() => chirpStateAt(0, -1, 2, 0.1)).toThrow(RangeError)
    expect(() => chirpStateAt(0, 1, 0, 0.1)).toThrow(RangeError)
    expect(() => chirpStateAt(0, 1, -2, 0.1)).toThrow(RangeError)
    expect(() => chirpStateAt(0, 1, 2, 0)).toThrow(RangeError)
    expect(() => chirpStateAt(0, 1, 2, -0.1)).toThrow(RangeError)
    expect(() => chirpStateAt(-0.01, 1, 2, 0.1)).toThrow(RangeError)
  })

  it('rejects a time greater than the run\'s own cutoffTime', () => {
    const mass = 1
    const baseFrequency = 2
    const baseAmplitude = 0.1
    const { cutoffTime } = chirpRunFor(mass, baseFrequency, baseAmplitude)
    expect(() => chirpStateAt(cutoffTime * 1.01, mass, baseFrequency, baseAmplitude)).toThrow(RangeError)
  })

  it('is deterministic across repeated calls for the same inputs', () => {
    const a = chirpStateAt(0.2, 1.3, 2, 0.1)
    const b = chirpStateAt(0.2, 1.3, 2, 0.1)
    expect(a).toEqual(b)
  })

  it('scaling baseFrequency or baseAmplitude alone scales frequency/amplitude proportionally, without changing mergerTime or cutoffTime', () => {
    const mass = 1.2
    const baseFrequency = 2
    const baseAmplitude = 0.1
    const time = 0.3

    const base = chirpRunFor(mass, baseFrequency, baseAmplitude)
    const baseState = chirpStateAt(time, mass, baseFrequency, baseAmplitude)

    const scaledFrequencyRun = chirpRunFor(mass, baseFrequency * 3, baseAmplitude)
    const scaledFrequencyState = chirpStateAt(time, mass, baseFrequency * 3, baseAmplitude)
    expect(scaledFrequencyRun.mergerTime).toBeCloseTo(base.mergerTime, 10)
    expect(scaledFrequencyRun.cutoffTime).toBeCloseTo(base.cutoffTime, 10)
    expect(scaledFrequencyState.frequency).toBeCloseTo(baseState.frequency * 3, 8)

    const scaledAmplitudeRun = chirpRunFor(mass, baseFrequency, baseAmplitude * 4)
    const scaledAmplitudeState = chirpStateAt(time, mass, baseFrequency, baseAmplitude * 4)
    expect(scaledAmplitudeRun.mergerTime).toBeCloseTo(base.mergerTime, 10)
    expect(scaledAmplitudeRun.cutoffTime).toBeCloseTo(base.cutoffTime, 10)
    expect(scaledAmplitudeState.amplitude).toBeCloseTo(baseState.amplitude * 4, 8)
  })
})

describe('chirpRunSummary (audit additions)', () => {
  it('Part 1 uses mass 0.3 and the two reference pairs are 0.3 and 3.0', () => {
    expect(PART1_MASS).toBe(0.3)
    expect([...REFERENCE_PAIRS]).toEqual([0.3, 3.0])
  })

  it('mass 0.3: final moment 3.000, 4.56 swings, frequency 1 to 3.162, amplitude 0.009 to 0.028', () => {
    const s = chirpRunSummary(0.3)
    expect(s.cutoffTime).toBeCloseTo(3, 10)
    expect(s.swings).toBeCloseTo(4.558, 2)
    expect(s.startFrequency).toBeCloseTo(1, 10)
    expect(s.endFrequency).toBeCloseTo(3.1623, 3)
    expect(s.startAmplitude).toBeCloseTo(0.009, 10)
    expect(s.endAmplitude).toBeCloseTo(0.02846, 4)
  })

  it('the rise is 1 ÷ √0.1 = 3.162 for every mass, for both frequency and amplitude', () => {
    for (const mass of [0.2, 0.3, 0.5, 1, 3, 6]) {
      const s = chirpRunSummary(mass)
      expect(s.rise).toBeCloseTo(1 / Math.sqrt(0.1), 6)
      expect(s.endAmplitude / s.startAmplitude).toBeCloseTo(1 / Math.sqrt(0.1), 6)
    }
  })

  it('the arms at the final moment are not at an extreme (mass 0.3: strain about −0.010, 0.995 and 1.005)', () => {
    const s = chirpRunSummary(0.3)
    expect(s.finalStrain).toBeCloseTo(-0.0102, 3)
    expect(s.finalArmXLength).toBeCloseTo(0.9949, 3)
    expect(s.finalArmYLength).toBeCloseTo(1.0051, 3)
    expect(s.armXMin).toBeCloseTo(0.9897, 3)
    expect(s.armXMax).toBeCloseTo(1.0124, 3)
    // the shortest and longest lengths are not the final lengths, and not ± half the final amplitude
    expect(s.armXMax - 1).not.toBeCloseTo(s.endAmplitude / 2, 3)
  })

  it('Arm Y is Arm X mirrored about the rest length', () => {
    const s = chirpRunSummary(0.3)
    expect(s.armYMin).toBeCloseTo(0.9876, 3)
    expect(s.armYMax).toBeCloseTo(1.0103, 3)
    expect(s.armXMin + s.armYMax).toBeCloseTo(2, 10)
    expect(s.finalArmXLength + s.finalArmYLength).toBeCloseTo(2, 10)
  })

  it('mass 3.0 has 0.46 of a swing and mass 6 has 0.23 of a swing (less than a quarter)', () => {
    expect(chirpRunSummary(3).swings).toBeCloseTo(0.456, 2)
    expect(chirpRunSummary(3).cutoffTime).toBeCloseTo(0.3, 10)
    const heavy = chirpRunSummary(6)
    expect(heavy.swings).toBeCloseTo(0.228, 2)
    expect(heavy.swings).toBeLessThan(0.25)
  })

  it('mass 6: Arm X only rises (never below 1.000) and ends near 1.28; Arm Y only falls', () => {
    const s = chirpRunSummary(6)
    expect(s.armXMin).toBeGreaterThanOrEqual(1)
    expect(s.armXMin).toBeLessThan(1.001)
    expect(s.finalArmXLength).toBeCloseTo(1.282, 2)
    expect(s.armYMax).toBeLessThanOrEqual(1)
    expect(s.finalArmYLength).toBeCloseTo(0.718, 2)
  })

  it('a heavier pair is shorter and louder: amplitude at the final moment is ten times larger for 3.0 than 0.3', () => {
    const light = chirpRunSummary(0.3)
    const heavy = chirpRunSummary(3)
    expect(heavy.cutoffTime).toBeLessThan(light.cutoffTime)
    expect(heavy.cutoffTime).toBeCloseTo(light.cutoffTime / 10, 10)
    expect(heavy.endAmplitude / light.endAmplitude).toBeCloseTo(10, 6)
  })

  it('every number matches chirpStateAt at the same time', () => {
    const s = chirpRunSummary(0.3)
    const end = chirpStateAt(s.cutoffTime, 0.3, BASE_FREQUENCY, BASE_AMPLITUDE)
    expect(s.finalStrain).toBeCloseTo(end.strain, 6)
    expect(s.endFrequency).toBeCloseTo(end.frequency, 10)
    expect(s.endAmplitude).toBeCloseTo(end.amplitude, 10)
  })
})

describe('graphHalfRange', () => {
  it('is the largest move from rest, rounded up to the next 0.01', () => {
    expect(graphHalfRange(0.2)).toBeCloseTo(0.01, 10)
    expect(graphHalfRange(0.3)).toBeCloseTo(0.02, 10)
    expect(graphHalfRange(6)).toBeCloseTo(0.29, 10)
  })

  it('always contains both arms for the whole run, at every slider mass', () => {
    for (const mass of [0.2, 0.3, 0.5, 1, 2, 3, 4.5, 6]) {
      const s = chirpRunSummary(mass)
      const half = graphHalfRange(mass)
      expect(half).toBeGreaterThanOrEqual(s.largestMoveFromRest - 1e-9)
      expect(half - s.largestMoveFromRest).toBeLessThan(0.0100001)
    }
  })
})

describe('firstAndLastSwing', () => {
  it('mass 0.3: first swing about 0.93, one swing at the final moment 1 ÷ 3.162 = 0.316', () => {
    const f = firstAndLastSwing(0.3)
    expect(f.firstSwingLength).toBeCloseTo(0.925, 2)
    expect(f.lastSwingLength).toBeCloseTo(1 / 3.16228, 3)
    expect(f.lastSwingLength).toBeLessThan(f.firstSwingLength)
  })

  it('mass 0.3: first peak at time 0.25 moving each arm 0.0047; last peak at time 2.9 moving it 0.0124', () => {
    const f = firstAndLastSwing(0.3)
    expect(f.firstPeak!.time).toBeCloseTo(0.25, 2)
    expect(f.firstPeak!.armMove).toBeCloseTo(0.0047, 3)
    expect(f.lastPeak!.time).toBeCloseTo(2.9, 1)
    expect(f.lastPeak!.armMove).toBeCloseTo(0.0124, 3)
    expect(f.lastPeak!.armMove / f.firstPeak!.armMove).toBeGreaterThan(2.5)
    expect(f.lastPeak!.armMove / f.firstPeak!.armMove).toBeLessThan(2.7)
  })

  it('a run shorter than a quarter of a swing has no peak', () => {
    const f = firstAndLastSwing(6)
    expect(f.firstPeak).toBeNull()
    expect(f.lastPeak).toBeNull()
  })
})

describe('guess marks and outcomes', () => {
  it('each choice gives a different marker size, and "same" is exactly 1', () => {
    expect(pitchGuessRatio('speeds-up')).toBe(0.5)
    expect(pitchGuessRatio('slows-down')).toBe(2)
    expect(pitchGuessRatio('stays-the-same')).toBe(1)
    expect(loudnessGuessRatio('stronger')).toBe(2)
    expect(loudnessGuessRatio('weaker')).toBe(0.5)
    expect(loudnessGuessRatio('stays-the-same')).toBe(1)
  })

  it('the timing diamond sits on the small pair (0.3), the large pair (3.0) or both', () => {
    expect(timingGuessTargets('small-mass')).toEqual([0.3])
    expect(timingGuessTargets('large-mass')).toEqual([3.0])
    expect(timingGuessTargets('same-time')).toEqual([0.3, 3.0])
  })

  it('the real answers come from the model: pitch speeds up, louder, the large-mass pair sooner', () => {
    expect(pitchOutcome()).toBe('speeds-up')
    expect(loudnessOutcome()).toBe('stronger')
    expect(timingOutcome()).toBe('large-mass')
  })

  it('the match functions only say whether a guess equals the real answer', () => {
    expect(pitchGuessMatches('speeds-up')).toBe(true)
    expect(pitchGuessMatches('slows-down')).toBe(false)
    expect(loudnessGuessMatches('weaker')).toBe(false)
    expect(loudnessGuessMatches('stronger')).toBe(true)
    expect(timingGuessMatches('small-mass')).toBe(false)
    expect(timingGuessMatches('large-mass')).toBe(true)
  })

  it('a guess never changes the results: the summary is the same whatever was guessed', () => {
    const before = chirpRunSummary(0.3)
    pitchGuessRatio('slows-down')
    timingGuessTargets('same-time')
    expect(chirpRunSummary(0.3)).toEqual(before)
  })
})

describe('armMoveForStrain', () => {
  it('each arm moves by half the strain, whatever its sign', () => {
    expect(armMoveForStrain(0.028)).toBeCloseTo(0.014, 10)
    expect(armMoveForStrain(-0.028)).toBeCloseTo(0.014, 10)
    expect(armMoveForStrain(0)).toBe(0)
  })
})


describe('chirpArmTrace', () => {
  it('starts at rest, ends at the final moment, and matches chirpStateAt along the way', () => {
    const trace = chirpArmTrace(0.3, 300)
    expect(trace).toHaveLength(301)
    expect(trace[0].time).toBe(0)
    expect(trace[0].armXLength).toBeCloseTo(1, 10)
    expect(trace[300].time).toBeCloseTo(3, 10)
    for (const index of [60, 150, 300]) {
      const point = trace[index]
      const state = chirpStateAt(point.time, 0.3, BASE_FREQUENCY, BASE_AMPLITUDE)
      expect(point.armXLength).toBeCloseTo(state.armXLength, 6)
      expect(point.armYLength).toBeCloseTo(state.armYLength, 6)
    }
  })

  it('stays inside the graph range chosen for the run, at every slider mass', () => {
    for (const mass of [0.2, 0.5, 3, 6]) {
      const half = graphHalfRange(mass)
      for (const point of chirpArmTrace(mass)) {
        expect(Math.abs(point.armXLength - 1)).toBeLessThanOrEqual(half + 1e-9)
        expect(Math.abs(point.armYLength - 1)).toBeLessThanOrEqual(half + 1e-9)
      }
    }
  })
})

describe('chirpCheckUp', () => {
  it('GW150914 rose from 35 to 250 Hz, 7.14 times, about 2.84 octaves', () => {
    const c = chirpCheckUp()
    expect(REAL_CHIRP.startHz).toBe(35)
    expect(REAL_CHIRP.endHz).toBe(250)
    expect(c.realRise).toBeCloseTo(7.143, 3)
    expect(c.realOctaves).toBeCloseTo(2.837, 2)
  })

  it('this page rises 3.162 times, about 1.66 octaves, which is less than the real chirp', () => {
    const c = chirpCheckUp()
    expect(c.toyRise).toBeCloseTo(3.1623, 3)
    expect(c.toyOctaves).toBeCloseTo(1.66, 2)
    expect(c.toyRise).toBeLessThan(c.realRise)
  })

  it('the wave here is more than 10^19 times the real peak strain of 1.0e-21', () => {
    const c = chirpCheckUp()
    expect(c.toyEndAmplitude).toBeCloseTo(0.02846, 4)
    expect(c.timesLargerThanReal).toBeCloseTo(2.846e19, -17)
    expect(c.powerOfTenLarger).toBe(19)
  })
})

describe('timingGuessTargetsBetween (Drawing C)', () => {
  it('small-mass names the lighter pair and large-mass the heavier, whichever bar it is', () => {
    expect(timingGuessTargetsBetween('small-mass', 0.3, 3)).toEqual([0])
    expect(timingGuessTargetsBetween('large-mass', 0.3, 3)).toEqual([1])
    expect(timingGuessTargetsBetween('small-mass', 0.3, 0.2)).toEqual([1])
    expect(timingGuessTargetsBetween('large-mass', 0.3, 0.2)).toEqual([0])
  })

  it('"they take the same time", or two equal masses, put the guess on both bars', () => {
    expect(timingGuessTargetsBetween('same-time', 0.3, 3)).toEqual([0, 1])
    expect(timingGuessTargetsBetween('small-mass', 0.3, 0.3)).toEqual([0, 1])
    expect(timingGuessTargetsBetween('large-mass', 0.3, 0.3)).toEqual([0, 1])
  })

  it('the heavier pair is the one with the shorter time, so the real answer agrees with the targets', () => {
    for (const mass of [0.2, 0.5, 3, 6]) {
      const heavierIndex = timingGuessTargetsBetween('large-mass', 0.3, mass)[0]
      const times = [chirpRunSummary(0.3).cutoffTime, chirpRunSummary(mass).cutoffTime]
      expect(times[heavierIndex]).toBeLessThan(times[1 - heavierIndex])
    }
  })
})

describe('realInspiralFacts (the paper\'s inspiral numbers)', () => {
  it('equals the numbers the paper gives', () => {
    expect(realInspiralFacts()).toEqual({
      cycles: 8,
      seconds: 0.2,
      startHz: 35,
      endHz: 150,
      orbitalHz: 75,
      separationKm: 350,
      chirpMassSuns: 30,
      totalMassSunsDetectorFrame: 70,
    })
  })

  it('the orbital frequency is half the wave\'s end frequency', () => {
    const f = realInspiralFacts()
    expect(f.orbitalHz * 2).toBe(f.endHz)
  })

  it('the inspiral ends below the whole signal\'s 250 Hz and above where it starts', () => {
    const f = realInspiralFacts()
    expect(f.endHz).toBeGreaterThan(f.startHz)
    expect(f.endHz).toBeLessThan(REAL_CHIRP.endHz)
    expect(f.startHz).toBe(REAL_CHIRP.startHz)
    expect(f.seconds).toBe(REAL_CHIRP.signalSeconds)
  })

  it('the chirp mass is below the total mass', () => {
    const f = realInspiralFacts()
    expect(f.chirpMassSuns).toBeLessThan(f.totalMassSunsDetectorFrame)
  })
})

describe('heavyOverLightRiseSpeed', () => {
  it('the heavy pair reaches its final moment 10 times sooner: 3.000 against 0.300', () => {
    const h = heavyOverLightRiseSpeed()
    expect(h.lightTime).toBeCloseTo(3, 3)
    expect(h.heavyTime).toBeCloseTo(0.3, 3)
    expect(h.speedUp).toBeCloseTo(10, 6)
  })

  it('agrees with the reference pairs\' own cutoff times', () => {
    const h = heavyOverLightRiseSpeed()
    expect(h.lightTime).toBe(chirpRunSummary(REFERENCE_PAIRS[0]).cutoffTime)
    expect(h.heavyTime).toBe(chirpRunSummary(REFERENCE_PAIRS[1]).cutoffTime)
  })

  it('both pairs make the same rise, so the difference is in time only', () => {
    const h = heavyOverLightRiseSpeed()
    expect(h.heavyRise).toBeCloseTo(h.lightRise, 6)
    expect(h.lightRise).toBeCloseTo(3.16, 2)
  })
})

import {
  CHIRP_GRAPH_AXES,
  chirpCurve,
  chirpLogFraction,
  chirpMassSuns,
  cyclesBetween,
  gw150914Check,
  gw170817Check,
  lisaArmInEarthDiameters,
  pitchAtTimeLeft,
  timeLeftSeconds,
} from './gravitationalWaveChirpExperiment'

describe('Gravitational Waves 2 field guide numbers (Step 10)', () => {
  it('the chirp mass of two equal masses is each mass times 2^(-1/5), about 0.87 of one mass', () => {
    expect(chirpMassSuns(1, 1)).toBeCloseTo(2 ** -0.2, 12)
    expect(chirpMassSuns(10, 10)).toBeCloseTo(8.7055, 3)
  })

  it('pitch and time left are inverse to each other', () => {
    for (const mc of [1.19, 30]) {
      const t = timeLeftSeconds(mc, 50)
      expect(pitchAtTimeLeft(mc, t)).toBeCloseTo(50, 9)
    }
  })

  it('a heavier chirp mass leaves less time at the same pitch, in proportion to chirp mass^(-5/3)', () => {
    expect(timeLeftSeconds(30, 35) / timeLeftSeconds(1.188, 35)).toBeCloseTo((1.188 / 30) ** (5 / 3), 10)
    expect(timeLeftSeconds(30, 35)).toBeLessThan(timeLeftSeconds(1.188, 35))
  })

  it('GW150914: chirp mass about 28 (source frame) and 31 (detector frame); 0.17 s from 35 Hz; 8.7 cycles from 35 to 150 Hz', () => {
    const g = gw150914Check()
    expect(g.sourceFrameChirpMass).toBeCloseTo(28.1, 1)
    expect(g.detectorFrameChirpMass).toBeCloseTo(30.6, 1)
    expect(g.timeLeftFrom35HzSeconds).toBeCloseTo(0.1704, 3)
    expect(g.secondsFrom35To150Hz).toBeCloseTo(0.1669, 3)
    expect(g.cyclesFrom35To150Hz).toBeGreaterThan(8)
    expect(g.cyclesFrom35To150Hz).toBeLessThan(9)
    expect(Math.abs(g.timeLeftFrom35HzSeconds - 0.2)).toBeLessThan(0.05)
  })

  it('GW170817: chirp mass about 1.19; 12 orbits a second is 24 Hz; the rule gives about 101 s, near LIGO\'s about 100 s; 217 times longer than GW150914 at the same pitch', () => {
    const g = gw170817Check()
    expect(g.chirpMass).toBeCloseTo(1.188, 3)
    expect(g.pitchHz).toBe(24)
    expect(g.timeLeftSeconds).toBeGreaterThan(99)
    expect(g.timeLeftSeconds).toBeLessThan(103)
    expect(g.chirpMassRatioToGw150914).toBeCloseTo(25.25, 1)
    expect(g.timeLeftRatioAtSamePitch).toBeCloseTo(217.3, 0)
  })

  it('cycles between two pitches: more cycles for a lighter pair, and none when the pitches are equal', () => {
    expect(cyclesBetween(30, 40, 40)).toBeCloseTo(0, 12)
    expect(cyclesBetween(1.188, 24, 150)).toBeGreaterThan(cyclesBetween(30, 24, 150))
  })

  it('the two curves are straight and parallel on log-log axes (slope -3/8) and rise toward the merger', () => {
    const slope = (mc: number) => {
      const c = chirpCurve(mc, 30, 150)
      const a = c[0]
      const b = c[c.length - 1]
      return (Math.log10(b.pitchHz) - Math.log10(a.pitchHz)) / (Math.log10(b.secondsBeforeMerger) - Math.log10(a.secondsBeforeMerger))
    }
    expect(slope(30)).toBeCloseTo(-3 / 8, 10)
    expect(slope(1.188)).toBeCloseTo(-3 / 8, 10)
    const c = chirpCurve(30, 35, 150)
    for (let i = 1; i < c.length; i++) {
      expect(c[i].pitchHz).toBeGreaterThan(c[i - 1].pitchHz)
      expect(c[i].secondsBeforeMerger).toBeLessThan(c[i - 1].secondsBeforeMerger)
    }
  })

  it('both curves fall inside the graph axes, and the worked-moment pitches are about 101 Hz and 24 Hz', () => {
    const { minSeconds, maxSeconds, minHz, maxHz } = CHIRP_GRAPH_AXES
    for (const [mc, f0, f1] of [[30, 35, 150], [1.188, 24, 150]] as const) {
      for (const p of chirpCurve(mc, f0, f1)) {
        const x = chirpLogFraction(p.secondsBeforeMerger, minSeconds, maxSeconds)
        const y = chirpLogFraction(p.pitchHz, minHz, maxHz)
        expect(x).toBeGreaterThan(0)
        expect(x).toBeLessThan(1)
        expect(y).toBeGreaterThan(0)
        expect(y).toBeLessThan(1)
      }
    }
    expect(pitchAtTimeLeft(30, 0.01)).toBeCloseTo(101.4, 0)
    expect(pitchAtTimeLeft(1.188, 100)).toBeCloseTo(24.4, 0)
  })

  it("LISA's arm is about 196 Earth diameters", () => {
    expect(lisaArmInEarthDiameters()).toBeCloseTo(196.2, 1)
  })
})
