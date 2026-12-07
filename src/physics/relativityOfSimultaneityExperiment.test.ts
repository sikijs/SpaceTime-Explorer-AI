import { describe, it, expect } from 'vitest'
import {
  runSimultaneityExperiment,
  labViewStateAt,
  rodViewStateAt,
  actualOrderFor,
  agreementMarkerTarget,
  eventStripPositions,
  markGuesses,
  orderMarkerTarget,
  PART1_STRIP_SCALE_END,
  PART2_STRIP_SCALE_END,
  LIGHT_SECOND_KM,
  SPEED_OF_LIGHT_METRES_PER_SECOND,
  lightDistanceMetres,
  lightSecondsToRoundedKm,
  restLengthKm,
  simultaneityForBlock,
  wallSnapshots,
} from './relativityOfSimultaneityExperiment'
import type { OrderChoice } from './relativityOfSimultaneityExperiment'
import { runLengthContractionExperiment, REST_LENGTH } from './lengthContractionExperiment'

const SPEEDS = [0.01, 0.1, 0.3, 0.5, 0.6, 0.8, 0.9]

describe('Relativity of Simultaneity Experiment Physics', () => {
  it('at v = 0 both events occur at the same lab time and the same rod-frame time', () => {
    const r = runSimultaneityExperiment(0)
    expect(r.backEventLabTime).toBeCloseTo(REST_LENGTH / 2, 12)
    expect(r.frontEventLabTime).toBeCloseTo(REST_LENGTH / 2, 12)
    expect(r.labTimeGap).toBeCloseTo(0, 12)
    expect(r.rodFrameEventTime).toBeCloseTo(REST_LENGTH / 2, 12)
  })

  it('the back event happens before the front event for every tested v > 0', () => {
    SPEEDS.forEach((v) => {
      const r = runSimultaneityExperiment(v)
      expect(r.backEventLabTime).toBeLessThan(r.frontEventLabTime)
    })
  })

  it('event times follow (L/2)/(1+v) and (L/2)/(1-v), using the contracted lab length', () => {
    SPEEDS.forEach((v) => {
      const r = runSimultaneityExperiment(v)
      const halfLength = r.labLength / 2
      expect(r.backEventLabTime).toBeCloseTo(halfLength / (1 + v), 12)
      expect(r.frontEventLabTime).toBeCloseTo(halfLength / (1 - v), 12)
    })
  })

  it('the rod-frame event time is independent of v and equal for both events', () => {
    SPEEDS.forEach((v) => {
      const r = runSimultaneityExperiment(v)
      expect(r.rodFrameEventTime).toBeCloseTo(REST_LENGTH / 2, 12)
    })
    // Same value at every speed, including 0.
    const values = [0, ...SPEEDS].map((v) => runSimultaneityExperiment(v).rodFrameEventTime)
    values.forEach((value) => expect(value).toBeCloseTo(values[0], 12))
  })

  it('the lab-frame time gap is strictly increasing with speed', () => {
    const gaps = [0, ...SPEEDS].map((v) => runSimultaneityExperiment(v).labTimeGap)
    for (let i = 1; i < gaps.length; i++) {
      expect(gaps[i]).toBeGreaterThan(gaps[i - 1])
    }
  })

  it('reuses Experiment 6 length contraction for the lab-frame rod length', () => {
    SPEEDS.forEach((v) => {
      const r = runSimultaneityExperiment(v)
      const contraction = runLengthContractionExperiment(v)
      expect(r.labLength).toBe(contraction.shorterLength.lengthInLab)
    })
  })

  it('matches the worked preset table', () => {
    const cases: Array<[number, number, number, number, number]> = [
      // v, labLength, backEventLabTime, frontEventLabTime, labTimeGap
      [0, 0.5, 0.25, 0.25, 0],
      [0.1, 0.497494, 0.226134, 0.276385, 0.050252],
      [0.3, 0.47697, 0.18345, 0.340693, 0.157243],
      [0.5, 0.433013, 0.144338, 0.433013, 0.288675],
      [0.8, 0.3, 0.083333, 0.75, 0.666667],
      [0.9, 0.217945, 0.057354, 1.089725, 1.032371],
    ]
    cases.forEach(([v, labLength, backTime, frontTime, gap]) => {
      const r = runSimultaneityExperiment(v)
      expect(r.labLength).toBeCloseTo(labLength, 5)
      expect(r.backEventLabTime).toBeCloseTo(backTime, 5)
      expect(r.frontEventLabTime).toBeCloseTo(frontTime, 5)
      expect(r.labTimeGap).toBeCloseTo(gap, 5)
    })
  })

  it('rejects velocities outside 0 <= v < c', () => {
    expect(() => runSimultaneityExperiment(-0.1)).toThrow()
    expect(() => runSimultaneityExperiment(1)).toThrow()
    expect(() => runSimultaneityExperiment(1.5)).toThrow()
  })

  it('is deterministic and independent of any UI or animation state', () => {
    for (let v = 0.01; v < 0.99; v += 0.01) {
      const a = runSimultaneityExperiment(v)
      const b = runSimultaneityExperiment(v)
      expect(a).toEqual(b)
    }
  })

  describe('lab view playback state', () => {
    it('starts at the emission point with both mirrors at their initial positions', () => {
      const r = runSimultaneityExperiment(0.5)
      const s = labViewStateAt(r, 0)
      expect(s.leftPulsePosition).toBeCloseTo(0, 12)
      expect(s.rightPulsePosition).toBeCloseTo(0, 12)
      expect(s.backMirrorPosition).toBeCloseTo(-r.labLength / 2, 12)
      expect(s.frontMirrorPosition).toBeCloseTo(r.labLength / 2, 12)
      expect(s.backEventFired).toBe(false)
      expect(s.frontEventFired).toBe(false)
    })

    it('fires the back event before the front event and holds each pulse where it met its mirror', () => {
      const r = runSimultaneityExperiment(0.5)
      const midway = labViewStateAt(r, (r.backEventLabTime + r.frontEventLabTime) / 2)
      expect(midway.backEventFired).toBe(true)
      expect(midway.frontEventFired).toBe(false)
      // The pulse freezes where it met the back mirror; the mirror itself keeps moving afterward.
      expect(midway.leftPulsePosition).toBeCloseTo(
        -r.labLength / 2 + r.velocity * r.backEventLabTime,
        12
      )

      const end = labViewStateAt(r, r.frontEventLabTime)
      expect(end.backEventFired).toBe(true)
      expect(end.frontEventFired).toBe(true)
      expect(end.leftPulsePosition).toBeCloseTo(
        -r.labLength / 2 + r.velocity * r.backEventLabTime,
        12
      )
      expect(end.rightPulsePosition).toBeCloseTo(end.frontMirrorPosition, 12)
    })

    it('rejects a negative or non-finite lab time', () => {
      const r = runSimultaneityExperiment(0.5)
      expect(() => labViewStateAt(r, -1)).toThrow()
      expect(() => labViewStateAt(r, NaN)).toThrow()
    })
  })

  describe('rod view playback state', () => {
    it('the rod does not move and both events fire together', () => {
      const r = runSimultaneityExperiment(0.5)
      const before = rodViewStateAt(r, r.rodFrameEventTime / 2)
      expect(before.backMirrorPosition).toBe(-r.restLength / 2)
      expect(before.frontMirrorPosition).toBe(r.restLength / 2)
      expect(before.backEventFired).toBe(false)
      expect(before.frontEventFired).toBe(false)

      const after = rodViewStateAt(r, r.rodFrameEventTime)
      expect(after.backEventFired).toBe(true)
      expect(after.frontEventFired).toBe(true)
      expect(after.leftPulsePosition).toBe(-r.restLength / 2)
      expect(after.rightPulsePosition).toBe(r.restLength / 2)
    })

    it('rejects a negative or non-finite own time', () => {
      const r = runSimultaneityExperiment(0.5)
      expect(() => rodViewStateAt(r, -1)).toThrow()
      expect(() => rodViewStateAt(r, NaN)).toThrow()
    })
  })
})

describe('the strip of event times and the guesses (audit update)', () => {
  const choices: OrderChoice[] = ['same', 'back', 'front']

  it('the strip positions are the module\'s own event times divided by the scale', () => {
    const r = runSimultaneityExperiment(0.5)
    const p = eventStripPositions(r, PART1_STRIP_SCALE_END)
    expect(p.labBack).toBeCloseTo(r.backEventLabTime / 0.5, 12)
    expect(p.labFront).toBeCloseTo(r.frontEventLabTime / 0.5, 12)
    expect(p.rod).toBeCloseTo(r.rodFrameEventTime / 0.5, 12)
    expect(p.labGap).toBeCloseTo(0.28868, 5)
    // The worked numbers of the caption at 0.5c: 0.144 s, 0.433 s, 0.250 s.
    expect(r.backEventLabTime).toBeCloseTo(0.14434, 5)
    expect(r.frontEventLabTime).toBeCloseTo(0.43301, 5)
    expect(r.rodFrameEventTime).toBeCloseTo(0.25, 12)
  })

  it('at 0c the two lab dots sit on top of each other and on the rod\'s dot, and the gap is 0', () => {
    const p = eventStripPositions(runSimultaneityExperiment(0), PART2_STRIP_SCALE_END)
    expect(p.labBack).toBeCloseTo(p.labFront, 12)
    expect(p.labBack).toBeCloseTo(p.rod, 12)
    expect(p.labGap).toBe(0)
  })

  it('the rod row does not move with the speed, and the lab gap grows with it (the Part 2 values)', () => {
    const speeds = [0, 0.1, 0.3, 0.5, 0.8, 0.9]
    const gaps = speeds.map((v) => eventStripPositions(runSimultaneityExperiment(v), PART2_STRIP_SCALE_END))
    for (const g of gaps) expect(g.rod).toBeCloseTo(0.25 / 1.2, 12)
    for (let i = 1; i < gaps.length; i++) expect(gaps[i].labGap).toBeGreaterThan(gaps[i - 1].labGap)
    expect(gaps.map((g) => g.labGap.toFixed(3))).toEqual(['0.000', '0.050', '0.157', '0.289', '0.667', '1.032'])
  })

  it('every speed up to 0.9c fits the Part 2 scale, and a 0.9c run does not fit Part 1\'s scale', () => {
    for (let v = 0; v <= 0.9 + 1e-9; v += 0.01) {
      expect(() => eventStripPositions(runSimultaneityExperiment(v), PART2_STRIP_SCALE_END)).not.toThrow()
    }
    expect(() => eventStripPositions(runSimultaneityExperiment(0.9), PART1_STRIP_SCALE_END)).toThrow(RangeError)
    expect(() => eventStripPositions(runSimultaneityExperiment(0.5), 0)).toThrow(RangeError)
    expect(() => eventStripPositions(runSimultaneityExperiment(0.5), NaN)).toThrow(RangeError)
  })

  it('the order marker points at the guessed end, or joins both dots for "at the same time"', () => {
    const r = runSimultaneityExperiment(0.5)
    const p = eventStripPositions(r, PART1_STRIP_SCALE_END)
    expect(orderMarkerTarget(r, 'back', PART1_STRIP_SCALE_END)).toEqual({ pointsAt: 'backDot', fractions: [p.labBack] })
    expect(orderMarkerTarget(r, 'front', PART1_STRIP_SCALE_END)).toEqual({ pointsAt: 'frontDot', fractions: [p.labFront] })
    expect(orderMarkerTarget(r, 'same', PART1_STRIP_SCALE_END)).toEqual({ pointsAt: 'bothDots', fractions: [p.labBack, p.labFront] })
  })

  it('the agreement marker joins both rows and has no size', () => {
    expect(agreementMarkerTarget('agree')).toEqual({ joins: 'bothRows', choice: 'agree' })
    expect(agreementMarkerTarget('disagree')).toEqual({ joins: 'bothRows', choice: 'disagree' })
  })

  it('a guess never changes a real value: the result is identical before and after every marker is built', () => {
    for (const v of [0, 0.5, 0.9]) {
      const before = runSimultaneityExperiment(v)
      const copy = JSON.parse(JSON.stringify(before))
      for (const c of choices) orderMarkerTarget(before, c, PART2_STRIP_SCALE_END)
      for (const a of ['agree', 'disagree'] as const) {
        agreementMarkerTarget(a)
        markGuesses(before, 'back', a)
      }
      expect(before).toEqual(copy)
      expect(runSimultaneityExperiment(v)).toEqual(copy)
    }
  })

  it('the actual order is "at the same time" only at 0c, and the back end first at every speed above 0', () => {
    expect(actualOrderFor(runSimultaneityExperiment(0))).toBe('same')
    for (const v of [0.01, 0.1, 0.5, 0.9]) expect(actualOrderFor(runSimultaneityExperiment(v))).toBe('back')
  })

  it('the marking says which choice was made and what the run showed, with no score', () => {
    const r = runSimultaneityExperiment(0.5)
    const m = markGuesses(r, 'same', 'agree')
    expect(m.orderChoice).toBe('same')
    expect(m.actualOrder).toBe('back')
    expect(m.labGap).toBeCloseTo(0.28868, 5)
    expect(m.rodGap).toBe(0)
    expect(m.agreementChoice).toBe('agree')
    expect(m.rowsAgree).toBe(false)
    expect(Object.keys(m).some((k) => /score|right|wrong|correct/i.test(k))).toBe(false)
    // At 0c both rows put the two arrivals together.
    expect(markGuesses(runSimultaneityExperiment(0), 'same', 'agree').rowsAgree).toBe(true)
  })
})

describe('Relativity of Simultaneity, added detail', () => {
  it('the light-second is 299,792.458 km and half of it, the rest length, is about 150,000 km', () => {
    expect(SPEED_OF_LIGHT_METRES_PER_SECOND).toBe(299792458)
    expect(LIGHT_SECOND_KM).toBeCloseTo(299792.458, 6)
    expect(restLengthKm()).toBeCloseTo(149896.229, 3)
    expect(Math.round(restLengthKm() / 1000) * 1000).toBe(150000)
  })

  it('light goes about 62 metres in the 207.4 ns of Ashby\'s one trip round the equator', () => {
    expect(lightDistanceMetres(207.4e-9)).toBeCloseTo(62.177, 3)
    expect(lightDistanceMetres(0)).toBe(0)
    expect(lightDistanceMetres(1)).toBe(299792458)
    expect(() => lightDistanceMetres(-1)).toThrow(RangeError)
    expect(() => lightDistanceMetres(Number.NaN)).toThrow(RangeError)
    expect(() => lightDistanceMetres(Infinity)).toThrow(RangeError)
  })

  it('for the page\'s own block the scaled run is the existing run', () => {
    const own = REST_LENGTH * SPEED_OF_LIGHT_METRES_PER_SECOND
    for (const v of [0, 0.1, 0.5, 0.9]) {
      const run = runSimultaneityExperiment(v)
      const b = simultaneityForBlock(own, v)
      expect(b.backEventSeconds).toBeCloseTo(run.backEventLabTime, 12)
      expect(b.frontEventSeconds).toBeCloseTo(run.frontEventLabTime, 12)
      expect(b.gapSeconds).toBeCloseTo(run.labTimeGap, 12)
      expect(b.labLengthMetres).toBeCloseTo(run.labLength * SPEED_OF_LIGHT_METRES_PER_SECOND, 3)
    }
    expect(simultaneityForBlock(own, 0.5).gapSeconds).toBeCloseTo(0.28868, 5)
  })

  it('a 1-metre stick at 0.5c has a gap of about 1.926 ns, a 20-metre car 38.52 ns, and the stick at 0.9c 6.887 ns', () => {
    expect(simultaneityForBlock(1, 0.5).gapSeconds * 1e9).toBeCloseTo(1.92583, 4)
    expect(simultaneityForBlock(20, 0.5).gapSeconds * 1e9).toBeCloseTo(38.51667, 4)
    expect(simultaneityForBlock(1, 0.9).gapSeconds * 1e9).toBeCloseTo(6.88724, 4)
  })

  it('the gap equals L0 x v / sqrt(1 - v^2) / c, is zero at rest and grows with speed and with length', () => {
    for (const [len, v] of [[1, 0.3], [20, 0.5], [1e6, 0.8]] as const) {
      const expected = (len * v) / Math.sqrt(1 - v * v) / SPEED_OF_LIGHT_METRES_PER_SECOND
      expect(simultaneityForBlock(len, v).gapSeconds).toBeCloseTo(expected, 15)
    }
    expect(simultaneityForBlock(20, 0).gapSeconds).toBe(0)
    expect(simultaneityForBlock(20, 0.2).gapSeconds).toBeLessThan(simultaneityForBlock(20, 0.5).gapSeconds)
    expect(simultaneityForBlock(20, 0.5).gapSeconds).toBeLessThan(simultaneityForBlock(40, 0.5).gapSeconds)
    expect(simultaneityForBlock(40, 0.5).gapSeconds).toBeCloseTo(2 * simultaneityForBlock(20, 0.5).gapSeconds, 15)
  })

  it('the lab length is the shorter length, and the back end is always reached first', () => {
    const b = simultaneityForBlock(20, 0.6)
    expect(b.labLengthMetres).toBeCloseTo(16, 9)
    expect(b.backEventSeconds).toBeLessThan(b.frontEventSeconds)
    expect(b.gapSeconds).toBeCloseTo(b.frontEventSeconds - b.backEventSeconds, 18)
  })

  it('a block must have a positive, finite length and a speed from 0 up to but not including c', () => {
    expect(() => simultaneityForBlock(0, 0.5)).toThrow(RangeError)
    expect(() => simultaneityForBlock(-1, 0.5)).toThrow(RangeError)
    expect(() => simultaneityForBlock(Infinity, 0.5)).toThrow(RangeError)
    expect(() => simultaneityForBlock(Number.NaN, 0.5)).toThrow(RangeError)
    expect(() => simultaneityForBlock(1, 1)).toThrow(RangeError)
    expect(() => simultaneityForBlock(1, -0.1)).toThrow(RangeError)
  })

  it('the three snapshots are the start, the back end reached and the front end reached, from labViewStateAt', () => {
    const r = runSimultaneityExperiment(0.5)
    const [start, back, front] = wallSnapshots(r)
    expect([start.label, back.label, front.label]).toEqual(['start', 'back end reached', 'front end reached'])
    expect([start.time, back.time, front.time]).toEqual([0, r.backEventLabTime, r.frontEventLabTime])
    expect(back.time).toBeCloseTo(0.14434, 5)
    expect(front.time).toBeCloseTo(0.43301, 5)
    expect(start.state).toEqual(labViewStateAt(r, 0))
    // At the start the walls are at +-L/2 and nothing has been reached.
    expect(start.state.backMirrorPosition).toBeCloseTo(-r.labLength / 2, 12)
    expect(start.state.frontMirrorPosition).toBeCloseTo(r.labLength / 2, 12)
    expect(start.state.backEventFired || start.state.frontEventFired).toBe(false)
    // The back wall has moved toward the flash by the time it is reached; the flash is on the wall.
    expect(back.state.backEventFired).toBe(true)
    expect(back.state.frontEventFired).toBe(false)
    expect(back.state.leftPulsePosition).toBeCloseTo(back.state.backMirrorPosition, 12)
    expect(back.state.backMirrorPosition).toBeGreaterThan(start.state.backMirrorPosition)
    // The right flash is on the front wall at the last snapshot, which is at x = c x t.
    expect(front.state.frontEventFired).toBe(true)
    expect(front.state.rightPulsePosition).toBeCloseTo(front.state.frontMirrorPosition, 12)
    expect(front.state.rightPulsePosition).toBeCloseTo(front.time, 12)
  })

  it('at 0c the back and front snapshots fall at the same time', () => {
    const [, back, front] = wallSnapshots(runSimultaneityExperiment(0))
    expect(back.time).toBe(front.time)
  })
})

describe('Relativity of Simultaneity, added detail: rounded kilometres', () => {
  it('a light-second is about 300,000 km, half is 150,000, a tenth 30,000 and a fifth 60,000', () => {
    expect(lightSecondsToRoundedKm(1)).toBe(300000)
    expect(lightSecondsToRoundedKm(0.5)).toBe(150000)
    expect(lightSecondsToRoundedKm(0.1)).toBe(30000)
    expect(lightSecondsToRoundedKm(0.2)).toBe(60000)
    expect(lightSecondsToRoundedKm(0)).toBe(0)
    expect(lightSecondsToRoundedKm(0.5)).toBe(Math.round(restLengthKm() / 1000) * 1000)
  })

  it('it is rounded to the nearest thousand and refuses a negative or non-finite distance', () => {
    expect(lightSecondsToRoundedKm(0.0016)).toBe(0) // 479.7 km
    expect(lightSecondsToRoundedKm(0.0017)).toBe(1000) // 509.6 km
    expect(lightSecondsToRoundedKm(2)).toBe(600000)
    for (const bad of [-1, Number.NaN, Infinity]) expect(() => lightSecondsToRoundedKm(bad)).toThrow(RangeError)
  })
})
