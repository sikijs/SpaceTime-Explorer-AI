import { describe, it, expect } from 'vitest'
import {
  AXES_SKETCH_EXTENT,
  AXES_SKETCH_LEAN,
  EVENT_INPUT_LIMIT,
  EXAMPLE_TICK_GAP,
  GRID_FRAME,
  GRID_SPACING,
  GRID_SPEED,
  PART1_CLOCKS_SCALE_END,
  PART2_CLOCKS_SCALE_END,
  TRANSLATE_MAX_SPEED,
  TRY_SPEEDS,
  axesSketchFor,
  blockFrameEventsFor,
  blockGridLinesFor,
  clampEventCoordinate,
  checkUpRowsFor,
  clockRowsFor,
  lorentzTransform,
  lorentzWorkedNumbers,
  markTimeGuess,
  timeGuessMarkerFor,
  translateEventFor,
} from './lorentzTransform'
import { spacetimeDiagramFor } from './spacetimeDiagramView'
import { runSimultaneityExperiment } from './relativityOfSimultaneityExperiment'
import { REST_LENGTH } from './lengthContractionExperiment'

const SPEEDS = [0.01, 0.1, 0.3, 0.5, 0.6, 0.8, 0.9]
const TEST_EVENTS = [
  { position: 0, time: 0 },
  { position: 1.5, time: 2 },
  { position: -0.7, time: 3.2 },
  { position: 2.4, time: 0.1 },
]

describe('Lorentz Transform Physics (Experiment 11)', () => {
  it('is the identity at v = 0, for arbitrary events', () => {
    TEST_EVENTS.forEach((event) => {
      const transformed = lorentzTransform(event, 0)
      expect(transformed.time).toBeCloseTo(event.time, 12)
      expect(transformed.position).toBeCloseTo(event.position, 12)
    })
  })

  it('preserves the invariant interval (time^2 - position^2) for arbitrary events and speeds', () => {
    TEST_EVENTS.forEach((event) => {
      SPEEDS.forEach((v) => {
        const transformed = lorentzTransform(event, v)
        const originalInterval = event.time * event.time - event.position * event.position
        const transformedInterval = transformed.time * transformed.time - transformed.position * transformed.position
        expect(transformedInterval).toBeCloseTo(originalInterval, 10)
      })
    })
  })

  it("matches Experiment 7's own rodFrameEventTime for both back and front events, at every tested speed", () => {
    SPEEDS.forEach((v) => {
      const result = runSimultaneityExperiment(v)
      const diagram = spacetimeDiagramFor(result)

      const transformedBack = lorentzTransform(diagram.backEvent, v)
      const transformedFront = lorentzTransform(diagram.frontEvent, v)

      expect(transformedBack.time).toBeCloseTo(result.rodFrameEventTime, 10)
      expect(transformedFront.time).toBeCloseTo(result.rodFrameEventTime, 10)
      expect(transformedBack.time).toBeCloseTo(transformedFront.time, 10)
    })
  })

  it("gives a constant rod-frame position for the rod's own worldline endpoints, matching its rest length", () => {
    SPEEDS.forEach((v) => {
      const result = runSimultaneityExperiment(v)
      const diagram = spacetimeDiagramFor(result)

      const backStart = lorentzTransform(diagram.backWorldline[0], v)
      const backEnd = lorentzTransform(diagram.backWorldline[1], v)
      const frontStart = lorentzTransform(diagram.frontWorldline[0], v)
      const frontEnd = lorentzTransform(diagram.frontWorldline[1], v)

      expect(backStart.position).toBeCloseTo(-REST_LENGTH / 2, 10)
      expect(backEnd.position).toBeCloseTo(-REST_LENGTH / 2, 10)
      expect(frontStart.position).toBeCloseTo(REST_LENGTH / 2, 10)
      expect(frontEnd.position).toBeCloseTo(REST_LENGTH / 2, 10)
    })
  })

  it('is deterministic across repeated calls', () => {
    TEST_EVENTS.forEach((event) => {
      SPEEDS.forEach((v) => {
        const a = lorentzTransform(event, v)
        const b = lorentzTransform(event, v)
        expect(a).toEqual(b)
      })
    })
  })
})

describe('Experiment 11, audit update: the panel, the marker, the check-up and the worked numbers', () => {
  const ALL = [0, ...SPEEDS]

  it('the block-frame times agree at every speed, and equal Experiment 7 (read from the numbers, not fixed)', () => {
    ALL.forEach((v) => {
      const result = runSimultaneityExperiment(v)
      const events = blockFrameEventsFor(result)
      expect(events.timesAgree).toBe(true)
      expect(events.block.back.time).toBeCloseTo(result.rodFrameEventTime, 10)
      expect(events.block.front.time).toBeCloseTo(result.rodFrameEventTime, 10)
    })
  })

  it('timesAgree is read from the transformed times: it is true only when they match', () => {
    const result = runSimultaneityExperiment(0.5)
    const events = blockFrameEventsFor(result)
    expect(events.timesAgree).toBe(Math.abs(events.block.back.time - events.block.front.time) <= 1e-9)
    const lab = events.lab
    expect(lab.back.time).toBeLessThan(lab.front.time)
  })

  it('the block-frame positions are minus and plus half the rest length', () => {
    ALL.forEach((v) => {
      const result = runSimultaneityExperiment(v)
      const events = blockFrameEventsFor(result)
      expect(events.block.back.position).toBeCloseTo(-REST_LENGTH / 2, 10)
      expect(events.block.front.position).toBeCloseTo(REST_LENGTH / 2, 10)
    })
  })

  it('the panel rows give the quoted numbers at 0.5c and fit the Part 1 scale', () => {
    const rows = clockRowsFor(runSimultaneityExperiment(0.5), PART1_CLOCKS_SCALE_END)
    expect(rows.lab.back.time).toBeCloseTo(0.144, 3)
    expect(rows.lab.front.time).toBeCloseTo(0.433, 3)
    expect(rows.block.back.time).toBeCloseTo(0.25, 10)
    expect(rows.block.front.time).toBeCloseTo(0.25, 10)
    expect(rows.block.back.fraction).toBeCloseTo(0.5, 10)
    expect(rows.fits).toBe(true)
  })

  it('every Part 2 speed fits the Part 2 scale, and a too-short scale is reported, not hidden', () => {
    ;[0, 0.1, 0.3, 0.5, 0.8, 0.9].forEach((v) => {
      expect(clockRowsFor(runSimultaneityExperiment(v), PART2_CLOCKS_SCALE_END).fits).toBe(true)
    })
    expect(clockRowsFor(runSimultaneityExperiment(0.9), PART1_CLOCKS_SCALE_END).fits).toBe(false)
    expect(() => clockRowsFor(runSimultaneityExperiment(0.5), 0)).toThrow(RangeError)
  })

  it('the lab times are spread apart and the block times are not, at 0.8c and 0.9c', () => {
    ;[0.8, 0.9].forEach((v) => {
      const rows = clockRowsFor(runSimultaneityExperiment(v), PART2_CLOCKS_SCALE_END)
      expect(rows.lab.front.time - rows.lab.back.time).toBeGreaterThan(0.5)
      expect(rows.block.front.time - rows.block.back.time).toBeCloseTo(0, 10)
    })
    const at0 = clockRowsFor(runSimultaneityExperiment(0), PART2_CLOCKS_SCALE_END)
    expect(at0.lab.back.time).toBeCloseTo(at0.lab.front.time, 10)
  })

  it('the guess marker points by choice and changes no real value', () => {
    expect(timeGuessMarkerFor('same')).toEqual({ kind: 'level', gap: 0 })
    expect(timeGuessMarkerFor('different')).toEqual({ kind: 'apart', gap: EXAMPLE_TICK_GAP })
    const before = blockFrameEventsFor(runSimultaneityExperiment(0.5))
    timeGuessMarkerFor('same')
    timeGuessMarkerFor('different')
    expect(blockFrameEventsFor(runSimultaneityExperiment(0.5))).toEqual(before)
  })

  it('the tutor marking compares the guess with the block clocks, for both guesses, with the numbers behind it', () => {
    const result = runSimultaneityExperiment(0.5)
    const same = markTimeGuess('same', result)
    expect(same.actual).toBe('same')
    expect(same.chosen).toBe('same')
    expect(same.blockBackTime).toBeCloseTo(0.25, 10)
    expect(same.labFrontTime).toBeCloseTo(0.433, 3)
    expect(markTimeGuess('different', result).actual).toBe('same')
    expect(markTimeGuess('different', result).chosen).toBe('different')
  })

  it('the check-up rows read "the same" against Experiment 7 and the rest length, at every speed', () => {
    ALL.forEach((v) => {
      const rows = checkUpRowsFor(runSimultaneityExperiment(v))
      expect(rows).toHaveLength(4)
      rows.forEach((row) => expect(row.reading).toBe('the same'))
      expect(rows[0].expected).toBeCloseTo(0.25, 10)
      expect(rows[2].expected).toBeCloseTo(-0.25, 10)
      expect(rows[3].expected).toBeCloseTo(0.25, 10)
    })
  })

  it('the check-up says "more" or "less" when a found number is off', () => {
    const result = runSimultaneityExperiment(0.5)
    const off = { ...result, rodFrameEventTime: 0.2 }
    expect(checkUpRowsFor(off)[0].reading).toBe('more')
    const off2 = { ...result, rodFrameEventTime: 0.3 }
    expect(checkUpRowsFor(off2)[0].reading).toBe('less')
  })

  it('the worked numbers reproduce the figures quoted on the page', () => {
    const result = runSimultaneityExperiment(0.5)
    const events = blockFrameEventsFor(result)
    const back = lorentzWorkedNumbers(events.lab.back, 0.5)
    expect(back.inverseFactor).toBeCloseTo(1.155, 3)
    expect(back.timeTerm).toBeCloseTo(0.2165, 3)
    expect(back.blockTime).toBeCloseTo(0.25, 10)
    const front = lorentzWorkedNumbers(events.lab.front, 0.5)
    expect(front.timeTerm).toBeCloseTo(0.2165, 3)
    expect(front.blockTime).toBeCloseTo(0.25, 10)

    const fast = runSimultaneityExperiment(0.8)
    const fastEvents = blockFrameEventsFor(fast)
    const fb = lorentzWorkedNumbers(fastEvents.lab.back, 0.8)
    expect(fb.inverseFactor).toBeCloseTo(1.6667, 4)
    expect(fb.blockTime).toBeCloseTo(0.25, 10)

    const example = lorentzWorkedNumbers({ position: 0.2, time: 0.5 }, 0.6)
    expect(example.factor).toBeCloseTo(0.8, 12)
    expect(example.inverseFactor).toBeCloseTo(1.25, 12)
    expect(example.blockTime).toBeCloseTo(0.475, 12)
    expect(example.blockPosition).toBeCloseTo(-0.125, 12)
  })

  it('the worked numbers agree with lorentzTransform itself', () => {
    TEST_EVENTS.forEach((event) => {
      SPEEDS.forEach((v) => {
        const w = lorentzWorkedNumbers(event, v)
        const t = lorentzTransform(event, v)
        expect(w.blockTime).toBeCloseTo(t.time, 12)
        expect(w.blockPosition).toBeCloseTo(t.position, 12)
      })
    })
  })

  it('the axes sketch has the lab pair upright and level and the moving pair leaning by 0.25 each', () => {
    const sketch = axesSketchFor()
    expect(sketch.lean).toBe(AXES_SKETCH_LEAN)
    expect(sketch.labTimeAxis[1].position).toBe(0)
    expect(sketch.labSpaceAxis[1].time).toBe(0)
    const [tStart, tEnd] = sketch.movingTimeAxis
    const [sStart, sEnd] = sketch.movingSpaceAxis
    expect((tEnd.position - tStart.position) / (tEnd.time - tStart.time)).toBeCloseTo(0.25, 12)
    expect((sEnd.time - sStart.time) / (sEnd.position - sStart.position)).toBeCloseTo(0.25, 12)
    expect(tEnd.time).toBe(AXES_SKETCH_EXTENT)
    expect(sEnd.position).toBe(AXES_SKETCH_EXTENT)
  })
})

describe('Added detail: the block\'s own graph paper, Translate an event, the tutor\'s speeds', () => {
  const inFrame = (p: { position: number; time: number }) =>
    p.position >= GRID_FRAME.positionMin - 1e-9 &&
    p.position <= GRID_FRAME.positionMax + 1e-9 &&
    p.time >= GRID_FRAME.timeMin - 1e-9 &&
    p.time <= GRID_FRAME.timeMax + 1e-9

  it('the tutor\'s speeds are the four it names, each a speed the page allows', () => {
    expect(TRY_SPEEDS).toEqual([0, 0.1, 0.8, 0.9])
    TRY_SPEEDS.forEach((v) => {
      expect(v).toBeGreaterThanOrEqual(0)
      expect(v).toBeLessThanOrEqual(0.9)
    })
  })

  it('every grid line lies inside the drawing frame', () => {
    const grid = blockGridLinesFor(GRID_SPEED)
    const all = [...grid.lab.positionLines, ...grid.lab.timeLines, ...grid.block.positionLines, ...grid.block.timeLines]
    expect(all.length).toBeGreaterThan(8)
    all.forEach((line) => line.segment.forEach((end) => expect(inFrame(end)).toBe(true)))
  })

  it('every block line is a line of constant block time or constant block position', () => {
    ;[0.1, 0.5, 0.8, 0.9].forEach((v) => {
      const grid = blockGridLinesFor(v)
      grid.block.timeLines.forEach((line) =>
        line.segment.forEach((end) => expect(lorentzTransform(end, v).time).toBeCloseTo(line.value, 9)),
      )
      grid.block.positionLines.forEach((line) =>
        line.segment.forEach((end) => expect(lorentzTransform(end, v).position).toBeCloseTo(line.value, 9)),
      )
    })
  })

  it('the lab lines are upright and level: constant position or constant time', () => {
    const grid = blockGridLinesFor(GRID_SPEED)
    grid.lab.positionLines.forEach((line) => line.segment.forEach((end) => expect(end.position).toBeCloseTo(line.value, 12)))
    grid.lab.timeLines.forEach((line) => line.segment.forEach((end) => expect(end.time).toBeCloseTo(line.value, 12)))
  })

  it('at v = 0 the block\'s grid is the lab\'s grid', () => {
    const grid = blockGridLinesFor(0)
    expect(grid.block.timeLines.map((l) => l.value)).toEqual(grid.lab.timeLines.map((l) => l.value))
    grid.block.timeLines.forEach((line) => line.segment.forEach((end) => expect(end.time).toBeCloseTo(line.value, 12)))
    grid.block.positionLines.forEach((line) => line.segment.forEach((end) => expect(end.position).toBeCloseTo(line.value, 12)))
  })

  it('lines are drawn at the spacing asked for, in each frame\'s own numbers', () => {
    const grid = blockGridLinesFor(GRID_SPEED, GRID_SPACING)
    const values = grid.block.timeLines.map((l) => l.value)
    for (let i = 1; i < values.length; i++) expect(values[i] - values[i - 1]).toBeCloseTo(GRID_SPACING, 9)
    expect(blockGridLinesFor(GRID_SPEED, 0.5).block.timeLines.length).toBeLessThan(values.length)
    expect(() => blockGridLinesFor(GRID_SPEED, 0)).toThrow(RangeError)
  })

  it('the block\'s time axis leans right and its space axis leans up, by the same amount (the scissors)', () => {
    const v = 0.5
    const grid = blockGridLinesFor(v)
    const positionZero = grid.block.positionLines.find((l) => Math.abs(l.value) < 1e-9)!.segment
    const timeZero = grid.block.timeLines.find((l) => Math.abs(l.value) < 1e-9)!.segment
    const rightLean = (positionZero[1].position - positionZero[0].position) / (positionZero[1].time - positionZero[0].time)
    const upLean = (timeZero[1].time - timeZero[0].time) / (timeZero[1].position - timeZero[0].position)
    expect(rightLean).toBeCloseTo(v, 9)
    expect(upLean).toBeCloseTo(v, 9)
  })

  it('both flash events lie on one block-time line, and its block time is Experiment 7\'s', () => {
    ;[0.1, 0.3, 0.5, 0.8].forEach((v) => {
      const grid = blockGridLinesFor(v)
      const result = runSimultaneityExperiment(v)
      expect(grid.eventsBlockTime).toBeCloseTo(result.rodFrameEventTime, 9)
      expect(grid.events.timesAgree).toBe(true)
      expect(lorentzTransform(grid.events.lab.back, v).time).toBeCloseTo(grid.eventsBlockTime, 9)
      expect(lorentzTransform(grid.events.lab.front, v).time).toBeCloseTo(grid.eventsBlockTime, 9)
      const line = grid.eventsBlockTimeLine
      expect(line).not.toBeNull()
      line!.segment.forEach((end) => expect(lorentzTransform(end, v).time).toBeCloseTo(grid.eventsBlockTime, 9))
    })
  })

  it('the two events are at different lab times on the grey grid but one block time on the orange', () => {
    const grid = blockGridLinesFor(GRID_SPEED)
    expect(grid.events.lab.front.time - grid.events.lab.back.time).toBeGreaterThan(0.2)
    expect(grid.events.block.front.time - grid.events.block.back.time).toBeCloseTo(0, 9)
  })

  it('translateEventFor gives the worked example quoted on the page: 0.475 s, -0.125 light-seconds, 0.21 both ways', () => {
    const r = translateEventFor({ position: 0.2, time: 0.5 }, 0.6)
    expect(r.worked.inverseFactor).toBeCloseTo(1.25, 12)
    expect(r.block.time).toBeCloseTo(0.475, 12)
    expect(r.block.position).toBeCloseTo(-0.125, 12)
    expect(r.labInvariant).toBeCloseTo(0.21, 12)
    expect(r.blockInvariant).toBeCloseTo(0.21, 12)
    expect(r.block).toEqual(lorentzTransform({ position: 0.2, time: 0.5 }, 0.6))
  })

  it('translateEventFor keeps the invariant the same for events and speeds across the whole input range', () => {
    const limits = [-EVENT_INPUT_LIMIT, -1.3, 0, 0.7, EVENT_INPUT_LIMIT]
    limits.forEach((position) =>
      limits.forEach((time) =>
        [0, 0.01, 0.3, 0.6, TRANSLATE_MAX_SPEED].forEach((v) => {
          const r = translateEventFor({ position, time }, v)
          expect(r.blockInvariant).toBeCloseTo(r.labInvariant, 9)
        }),
      ),
    )
  })

  it('translateEventFor changes nothing at v = 0', () => {
    const r = translateEventFor({ position: 1.5, time: -2 }, 0)
    expect(r.block.position).toBeCloseTo(1.5, 12)
    expect(r.block.time).toBeCloseTo(-2, 12)
  })

  it('translateEventFor refuses a speed outside 0 to 0.9 and a coordinate outside plus or minus 5, and anything that is not a number', () => {
    const ok = { position: 1, time: 1 }
    expect(() => translateEventFor(ok, -0.1)).toThrow(RangeError)
    expect(() => translateEventFor(ok, 0.91)).toThrow(RangeError)
    expect(() => translateEventFor(ok, NaN)).toThrow(RangeError)
    expect(() => translateEventFor({ position: 5.01, time: 0 }, 0.5)).toThrow(RangeError)
    expect(() => translateEventFor({ position: 0, time: -5.01 }, 0.5)).toThrow(RangeError)
    expect(() => translateEventFor({ position: NaN, time: 0 }, 0.5)).toThrow(RangeError)
    expect(() => translateEventFor({ position: 5, time: -5 }, 0.9)).not.toThrow()
  })

  it('clampEventCoordinate holds a typed number within plus or minus 5 and treats a non-number as 0', () => {
    expect(clampEventCoordinate(3.2)).toBe(3.2)
    expect(clampEventCoordinate(99)).toBe(EVENT_INPUT_LIMIT)
    expect(clampEventCoordinate(-99)).toBe(-EVENT_INPUT_LIMIT)
    expect(clampEventCoordinate(NaN)).toBe(0)
    expect(clampEventCoordinate(Infinity)).toBe(0)
  })

  it('is deterministic', () => {
    expect(blockGridLinesFor(0.8)).toEqual(blockGridLinesFor(0.8))
    expect(translateEventFor({ position: 1, time: 2 }, 0.3)).toEqual(translateEventFor({ position: 1, time: 2 }, 0.3))
  })

  it('one cell of the block\'s grid has the same area as one cell of the lab\'s grid, at every speed (the caption says so)', () => {
    ;[0, 0.1, 0.5, 0.8, 0.9].forEach((v) => {
      // The lab-frame points of the block's unit steps in position and in time, found with the inverse transformation (minus the speed).
      const across = lorentzTransform({ position: 1, time: 0 }, -v)
      const up = lorentzTransform({ position: 0, time: 1 }, -v)
      const area = Math.abs(across.position * up.time - up.position * across.time)
      expect(area).toBeCloseTo(1, 12)
    })
  })
})
