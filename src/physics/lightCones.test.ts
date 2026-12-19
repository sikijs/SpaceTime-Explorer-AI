import { describe, it, expect } from 'vitest'
import {
  EVENT_O,
  PART1_EVENT_INDEX,
  PART1_PASSING_SPEED,
  PRESET_EVENTS,
  answerRegion,
  checkUpRows,
  classifyEventPair,
  guessMarkerPosition,
  runLightConeExperiment,
  speedNeeded,
  OPERA_BASELINE_KM,
  OPERA_2011,
  OPERA_2012,
  ICARUS_2012,
  MARS_CLOSEST_MILES,
  MARS_FARTHEST_MILES,
  NASA_PERSEVERANCE_DELAY_MINUTES,
  lightTravelSeconds,
  lightTimeMinutes,
  earlyArrivalFraction,
  consistentWithLightSpeed,
  claimToBoundRatio,
  kilometresToLightSeconds,
  VOYAGER_1_LIGHT_DAY_SECONDS,
  SUN_MEAN_DISTANCE_KM,
  PLACES,
  placeReach,
  reachForAllPlaces,
  REACH_TIME_BUTTONS,
  REACH_SLIDER,
  reachSliderSeconds,
  earliestArrivalSeconds,
  countReachable,
  SPEED_OF_LIGHT_KM_PER_SECOND,
  VOYAGER_1_SPEED_KM_PER_HOUR,
  speedAsFractionOfLight,
} from './lightCones'
import type { EventRelation, LightConeGuess } from './lightCones'

const PASSING_SPEEDS = [-0.99, -0.8, -0.5, -0.3, 0, 0.3, 0.5, 0.8, 0.99]
const OFFERED_SPEEDS = [-0.5, -0.3, 0, 0.3, 0.5]
const EXPECTED: { relation: EventRelation; interval: number; speed: number }[] = [
  { relation: 'reachable', interval: 16, speed: 0.6 },
  { relation: 'reachable', interval: 9, speed: 0.8 },
  { relation: 'light-only', interval: 0, speed: 1 },
  { relation: 'unreachable', interval: -16, speed: 5 / 3 },
  { relation: 'unreachable', interval: -9, speed: 1.25 },
]

describe('Light cone physics (Spacetime Geometry, Experiment 2)', () => {
  it('classifies the five preset events as in the specification table', () => {
    PRESET_EVENTS.forEach((event, i) => {
      expect(classifyEventPair(EVENT_O, event)).toBe(EXPECTED[i].relation)
      expect(runLightConeExperiment(event, 0).lab.intervalSquared).toBeCloseTo(EXPECTED[i].interval, 12)
    })
  })

  it('speedNeeded is |x| ÷ t, and Infinity for distance with no time', () => {
    PRESET_EVENTS.forEach((event, i) => {
      expect(speedNeeded(EVENT_O, event)).toBeCloseTo(EXPECTED[i].speed, 12)
    })
    expect(speedNeeded({ time: 2, position: 0 }, { time: 2, position: 3 })).toBe(Infinity)
  })

  it("the passing observer's interval squared equals the lab's, for every preset and speed", () => {
    for (const event of PRESET_EVENTS) {
      for (const u of PASSING_SPEEDS) {
        const result = runLightConeExperiment(event, u)
        expect(result.passing.intervalSquared).toBeCloseTo(result.lab.intervalSquared, 6)
      }
    }
  })

  it("the passing observer's relation equals the lab's, for every preset and speed", () => {
    for (const event of PRESET_EVENTS) {
      for (const u of PASSING_SPEEDS) {
        const result = runLightConeExperiment(event, u)
        expect(result.passing.relation).toBe(result.lab.relation)
      }
    }
  })

  it('a light-only pair stays light-only: transformed time and distance are equal in size', () => {
    const lightOnly = PRESET_EVENTS[2]
    for (const u of PASSING_SPEEDS) {
      const { passing } = runLightConeExperiment(lightOnly, u)
      expect(passing.relation).toBe('light-only')
      expect(Math.abs(passing.distanceBetween)).toBeCloseTo(Math.abs(passing.timeBetween), 9)
    }
  })

  it('speed needed is below 1 for reachable pairs and above 1 for unreachable pairs, for both observers', () => {
    for (const event of PRESET_EVENTS) {
      for (const u of PASSING_SPEEDS) {
        const { lab, passing } = runLightConeExperiment(event, u)
        if (lab.relation === 'reachable') {
          expect(lab.speedNeeded).toBeLessThan(1)
          expect(passing.speedNeeded).toBeLessThan(1)
        } else if (lab.relation === 'unreachable') {
          expect(lab.speedNeeded).toBeGreaterThan(1)
          expect(passing.speedNeeded).toBeGreaterThan(1)
        }
      }
    }
  })

  it("the passing observer's time and distance differ from the lab's when u is not 0", () => {
    for (const event of PRESET_EVENTS) {
      const { lab, passing } = runLightConeExperiment(event, 0.5)
      expect(Math.abs(passing.timeBetween - lab.timeBetween)).toBeGreaterThan(0.1)
      expect(Math.abs(passing.distanceBetween - lab.distanceBetween)).toBeGreaterThan(0.1)
    }
  })

  it('at u = 0 the passing observer agrees with the lab on everything', () => {
    for (const event of PRESET_EVENTS) {
      const { lab, passing } = runLightConeExperiment(event, 0)
      expect(passing.timeBetween).toBeCloseTo(lab.timeBetween, 12)
      expect(passing.distanceBetween).toBeCloseTo(lab.distanceBetween, 12)
    }
  })

  it('the time between the events keeps its sign for reachable and light-only pairs; for unreachable pairs it can flip', () => {
    for (const event of PRESET_EVENTS) {
      const relation = runLightConeExperiment(event, 0).lab.relation
      if (relation === 'unreachable') continue
      for (const u of PASSING_SPEEDS) {
        expect(runLightConeExperiment(event, u).passing.timeBetween).toBeGreaterThan(0)
      }
    }
    // Documents what the next experiment needs. Not shown to the learner here (Decision 6).
    expect(runLightConeExperiment(PRESET_EVENTS[3], 0.8).passing.timeBetween).toBeLessThan(0)
    expect(runLightConeExperiment(PRESET_EVENTS[4], -0.99).passing.timeBetween).toBeLessThan(0)
  })

  it('at the offered passing speeds (|u| <= 0.5), no preset event changes its order', () => {
    for (const event of PRESET_EVENTS) {
      for (const u of OFFERED_SPEEDS) {
        expect(runLightConeExperiment(event, u).passing.timeBetween).toBeGreaterThan(0)
      }
    }
  })

  it('the light front at the event time is t on the side of B, and its position matches the relation', () => {
    PRESET_EVENTS.forEach((event, i) => {
      const { lightFrontPositionAtEventTime: front } = runLightConeExperiment(event, 0)
      expect(Math.abs(front)).toBe(event.time)
      expect(Math.sign(front)).toBe(Math.sign(event.position))
      const frontReachedB = Math.abs(front) - Math.abs(event.position)
      const relation = EXPECTED[i].relation
      if (relation === 'reachable') expect(frontReachedB).toBeGreaterThan(0)
      if (relation === 'light-only') expect(frontReachedB).toBe(0)
      if (relation === 'unreachable') expect(frontReachedB).toBeLessThan(0)
    })
  })

  it('throws RangeError for out-of-range input', () => {
    expect(() => runLightConeExperiment(PRESET_EVENTS[0], 1)).toThrow(RangeError)
    expect(() => runLightConeExperiment(PRESET_EVENTS[0], -1)).toThrow(RangeError)
    expect(() => runLightConeExperiment(PRESET_EVENTS[0], 1.2)).toThrow(RangeError)
    expect(() => runLightConeExperiment({ time: 0, position: 2 }, 0)).toThrow(RangeError)
    expect(() => runLightConeExperiment({ time: -1, position: 2 }, 0)).toThrow(RangeError)
  })

  it('the result is a pure function of (event, u)', () => {
    expect(runLightConeExperiment(PRESET_EVENTS[3], 0.3)).toEqual(runLightConeExperiment(PRESET_EVENTS[3], 0.3))
  })

  describe('audit update: Part 1, the answers and the check-up', () => {
    const GUESSES: LightConeGuess[] = ['slower', 'light-only', 'no']

    it('answerRegion maps the three answers to the three cases and refuses an unknown answer', () => {
      expect(answerRegion('slower')).toBe('reachable')
      expect(answerRegion('light-only')).toBe('light-only')
      expect(answerRegion('no')).toBe('unreachable')
      expect(() => answerRegion('maybe' as LightConeGuess)).toThrow(RangeError)
    })

    it('each guess marker lies in the region its answer names, and never on an event B', () => {
      GUESSES.forEach((guess) => {
        const marker = guessMarkerPosition(guess)
        expect(classifyEventPair(EVENT_O, marker)).toBe(answerRegion(guess))
        PRESET_EVENTS.forEach((event) => {
          expect(marker.time === event.time && marker.position === event.position).toBe(false)
        })
      })
      expect(() => guessMarkerPosition('maybe' as LightConeGuess)).toThrow(RangeError)
    })

    it('the marker is a copy, so changing it cannot move the real marker', () => {
      const marker = guessMarkerPosition('slower')
      marker.time = 99
      expect(guessMarkerPosition('slower').time).toBe(4)
    })

    it('the Part 1 values are the first preset and +0.3c, and the real result does not depend on any guess', () => {
      expect(PART1_EVENT_INDEX).toBe(0)
      expect(PART1_PASSING_SPEED).toBe(0.3)
      const result = runLightConeExperiment(PRESET_EVENTS[PART1_EVENT_INDEX], PART1_PASSING_SPEED)
      expect(result.lab.timeBetween).toBe(5)
      expect(result.lab.distanceBetween).toBe(3)
      expect(result.lab.intervalSquared).toBeCloseTo(16, 12)
      expect(result.lab.speedNeeded).toBeCloseTo(0.6, 12)
      expect(result.lab.relation).toBe('reachable')
      expect(result.passing.timeBetween).toBeCloseTo(4.298, 3)
      expect(result.passing.distanceBetween).toBeCloseTo(1.572, 3)
      expect(result.passing.intervalSquared).toBeCloseTo(16, 9)
      expect(result.passing.speedNeeded).toBeCloseTo(0.366, 3)
      expect(result.passing.relation).toBe('reachable')
      GUESSES.forEach((guess) => {
        guessMarkerPosition(guess)
        answerRegion(guess)
        expect(runLightConeExperiment(PRESET_EVENTS[PART1_EVENT_INDEX], PART1_PASSING_SPEED)).toEqual(result)
      })
    })

    it('the check-up reads "the same" for every offered event and speed, and every speed in range', () => {
      PRESET_EVENTS.forEach((event) => {
        ;[...OFFERED_SPEEDS, ...PASSING_SPEEDS].forEach((u) => {
          const rows = checkUpRows(runLightConeExperiment(event, u))
          expect(rows).toHaveLength(3)
          expect(rows[0].reading).toBe('the same')
          expect(rows[1].reading).toBe('the same')
          expect(rows[2].reading).toBe('the same side of 1')
        })
      })
    })

    it('the check-up shows the Part 1 numbers: 16.00, reachable, 0.60 and 0.37', () => {
      const rows = checkUpRows(runLightConeExperiment(PRESET_EVENTS[PART1_EVENT_INDEX], PART1_PASSING_SPEED))
      expect(rows[0].expected).toBe('16.00')
      expect(rows[0].found).toBe('16.00')
      expect(rows[1].expected).toBe('reachable')
      expect(rows[1].found).toBe('reachable')
      expect(rows[2].expected).toBe('below 1, as for the lab (0.60)')
      expect(rows[2].found).toBe('0.37')
    })

    it('the check-up says "different" when two readings really differ (a deliberate-break check)', () => {
      const result = runLightConeExperiment(PRESET_EVENTS[0], 0.3)
      const broken = { ...result, passing: { ...result.passing, intervalSquared: 15, relation: 'unreachable' as const, speedNeeded: 1.5 } }
      const rows = checkUpRows(broken)
      expect(rows[0].reading).toBe('different')
      expect(rows[1].reading).toBe('different')
      expect(rows[2].reading).toBe('different sides of 1')
    })
  })
})

describe('Light cones: real-world numbers for tutor points 8 and 9 (2 December 2026)', () => {
  it('light needs about 2.4 milliseconds to cover the 730 km from CERN to Gran Sasso', () => {
    expect(lightTravelSeconds(OPERA_BASELINE_KM) * 1000).toBeCloseTo(2.435, 3)
  })

  it('60.7 ns over 730 km is about 2.49e-5 of the light-travel time, within 1 percent of the paper\'s 2.48e-5', () => {
    const fraction = earlyArrivalFraction(OPERA_2011.earlyNanoseconds, OPERA_BASELINE_KM)
    expect(fraction).toBeCloseTo(2.49e-5, 7)
    expect(Math.abs(fraction - OPERA_2011.velocityDifference) / OPERA_2011.velocityDifference).toBeLessThan(0.01)
  })

  it('the 2011 claim is not consistent with light speed, while OPERA 2012 and ICARUS are', () => {
    expect(consistentWithLightSpeed(OPERA_2011.earlyNanoseconds, OPERA_2011.stat, OPERA_2011.sys)).toBe(false)
    expect(consistentWithLightSpeed(OPERA_2012.delayNanoseconds, OPERA_2012.stat, OPERA_2012.sys)).toBe(true)
    expect(consistentWithLightSpeed(ICARUS_2012.delayNanoseconds, ICARUS_2012.stat, ICARUS_2012.sys)).toBe(true)
    // sign does not matter, and a result just outside the quadrature sum is not consistent
    expect(consistentWithLightSpeed(-0.6, 0.4, 3.0)).toBe(true)
    expect(consistentWithLightSpeed(3.1, 0.4, 3.0)).toBe(false)
  })

  it('the 2011 claim was about 11 times larger than the 2012 upper bound, and the 2012 bounds straddle zero', () => {
    expect(claimToBoundRatio()).toBeCloseTo(10.8, 1)
    expect(OPERA_2012.lowerBound).toBeLessThan(0)
    expect(OPERA_2012.upperBound).toBeGreaterThan(0)
  })

  it('Mars is about 3.1 minutes away at light speed when closest and 22.4 when farthest, both inside NASA\'s 3 to 22', () => {
    const closest = lightTimeMinutes(MARS_CLOSEST_MILES)
    const farthest = lightTimeMinutes(MARS_FARTHEST_MILES)
    expect(closest).toBeCloseTo(3.13, 2)
    expect(farthest).toBeCloseTo(22.4, 1)
    expect(Math.round(closest)).toBeGreaterThanOrEqual(NASA_PERSEVERANCE_DELAY_MINUTES.min)
    expect(farthest).toBeLessThan(NASA_PERSEVERANCE_DELAY_MINUTES.max + 1)
    // 35 million miles is about 56 million kilometers, and 188 seconds
    expect(lightTravelSeconds(MARS_CLOSEST_MILES * 1.609344)).toBeCloseTo(188, 0)
  })

  it('light time grows in proportion to distance', () => {
    expect(lightTimeMinutes(2e7)).toBeCloseTo(2 * lightTimeMinutes(1e7), 12)
    expect(lightTimeMinutes(0)).toBe(0)
  })
})

describe('real places on the cone (Step 10, 2026-12-19)', () => {
  const place = (id: string) => PLACES.find((p) => p.id === id)!

  it('the places sit where NASA puts them: the Moon 1.28 light-seconds, the Sun about 8 min 20 s, Mars 3.1 and 22.4 minutes, Voyager 1 one light-day', () => {
    expect(place('moon').distanceLightSeconds).toBeCloseTo(1.2822, 3)
    expect(place('sun').distanceLightSeconds / 60).toBeGreaterThan(8.2)
    expect(place('sun').distanceLightSeconds / 60).toBeLessThan(8.4)
    expect(place('mars-closest').distanceLightSeconds / 60).toBeCloseTo(lightTimeMinutes(MARS_CLOSEST_MILES), 9)
    expect(place('mars-farthest').distanceLightSeconds / 60).toBeCloseTo(lightTimeMinutes(MARS_FARTHEST_MILES), 9)
    expect(place('voyager-1').distanceLightSeconds).toBe(86_400)
    // NASA: a light-day is about 25.9 billion kilometres (exactly 25,902,068,356 km on its explainer page).
    expect(VOYAGER_1_LIGHT_DAY_SECONDS * SPEED_OF_LIGHT_KM_PER_SECOND).toBeCloseTo(25_902_068_356, -2)
    expect(SUN_MEAN_DISTANCE_KM).toBe(149.6e6)
    expect(kilometresToLightSeconds(SPEED_OF_LIGHT_KM_PER_SECOND)).toBe(1)
  })

  it('the places are listed from the nearest to the farthest', () => {
    const d = PLACES.map((p) => p.distanceLightSeconds)
    expect([...d].sort((a, b) => a - b)).toEqual(d)
  })

  it('in exactly one day, Voyager 1 is the light-only case; in less it is unreachable; in more it is reachable', () => {
    expect(placeReach(place('voyager-1'), 86_400).relation).toBe('light-only')
    expect(placeReach(place('voyager-1'), 86_400).speedNeeded).toBe(1)
    expect(placeReach(place('voyager-1'), 3_600).relation).toBe('unreachable')
    expect(placeReach(place('voyager-1'), 172_800).relation).toBe('reachable')
    expect(placeReach(place('voyager-1'), 3_600).speedNeeded).toBeCloseTo(24, 9)
    expect(placeReach(place('voyager-1'), 172_800).speedNeeded).toBeCloseTo(0.5, 9)
  })

  it('the verdict agrees with "light needs at least the distance in seconds"', () => {
    for (const p of PLACES) {
      expect(placeReach(p, earliestArrivalSeconds(p) * 0.99).relation).toBe('unreachable')
      expect(placeReach(p, earliestArrivalSeconds(p) * 1.01).relation).toBe('reachable')
    }
  })

  it('the buttons: one second reaches nothing, one minute only the Moon, one hour all but Voyager 1, a day and two days everything (a day only just)', () => {
    const counts = REACH_TIME_BUTTONS.map((b) => countReachable(b.seconds))
    expect(counts).toEqual([0, 1, 4, 5, 5])
    expect(reachForAllPlaces(1).every((r) => r.relation === 'unreachable')).toBe(true)
    expect(reachForAllPlaces(172_800).every((r) => r.relation === 'reachable')).toBe(true)
  })

  it('the slider runs from 1 second to about 11.6 days and steps through the buttons\' times', () => {
    expect(reachSliderSeconds(REACH_SLIDER.minExponent)).toBe(1)
    expect(reachSliderSeconds(REACH_SLIDER.maxExponent)).toBe(1_000_000)
    expect(reachSliderSeconds(REACH_SLIDER.startExponent)).toBe(100)
  })

  it('rejects a time that is not positive and finite', () => {
    expect(() => placeReach(PLACES[0], 0)).toThrow(RangeError)
    expect(() => placeReach(PLACES[0], Infinity)).toThrow(RangeError)
  })
})

describe('Voyager 1\'s speed beside light\'s (Step 10, 2026-12-19)', () => {
  it('61,155 km/h is about 17 km/s, 5.7 parts in 100,000 of the speed of light', () => {
    expect(VOYAGER_1_SPEED_KM_PER_HOUR).toBe(61_155)
    expect(speedAsFractionOfLight(VOYAGER_1_SPEED_KM_PER_HOUR)).toBeGreaterThan(5.6e-5)
    expect(speedAsFractionOfLight(VOYAGER_1_SPEED_KM_PER_HOUR)).toBeLessThan(5.8e-5)
    expect(speedAsFractionOfLight(SPEED_OF_LIGHT_KM_PER_SECOND * 3_600)).toBe(1)
    expect(speedAsFractionOfLight(0)).toBe(0)
    expect(() => speedAsFractionOfLight(-1)).toThrow(RangeError)
  })
})
