import { describe, expect, it } from 'vitest'
import {
  COLLISION_RADIUS_FACTOR,
  PART_ONE_PUSHES,
  circularSpeedFor,
  closestApproachFraction,
  edgeCheck,
  farthestPointFraction,
  guessMarkers,
  outcomeForPush,
  outcomeSweep,
  partOneOutcomes,
  pushEdgeForCollisionSize,
  pushEdges,
  pushSummary,
  realOrbitNumbers,
  runOrbitExperiment,
  tutorMarking,
} from './orbitExperiment'
import type { OrbitOutcome, YesNo } from './orbitExperiment'

function specificEnergy(x: number, y: number, vx: number, vy: number, gm: number): number {
  const r = Math.hypot(x, y)
  return 0.5 * (vx * vx + vy * vy) - gm / r
}

function velocityAt(
  trajectory: { t: number; x: number; y: number }[],
  index: number
): { vx: number; vy: number } {
  const a = trajectory[index - 1]
  const b = trajectory[index + 1]
  const dt = b.t - a.t
  return { vx: (b.x - a.x) / dt, vy: (b.y - a.y) / dt }
}

describe('runOrbitExperiment', () => {
  it('falls straight in (no sideways deviation) at zero initial speed', () => {
    const result = runOrbitExperiment(1, 1, 0)

    expect(result.outcome).toBe('falls-in')
    for (const point of result.trajectory) {
      expect(point.y).toBeCloseTo(0, 9)
    }
    const last = result.trajectory[result.trajectory.length - 1]
    expect(last.x).toBeGreaterThan(0)
    expect(last.x).toBeLessThanOrEqual(0.1 * 1 + 1e-6)
  })

  it('stays at essentially constant distance for a full circular orbit at circularSpeed', () => {
    const result = runOrbitExperiment(1, 1, 1)

    expect(result.outcome).toBe('orbits')
    expect(result.circularSpeed).toBeCloseTo(1, 9)
    for (const point of result.trajectory) {
      const r = Math.hypot(point.x, point.y)
      expect(r).toBeCloseTo(1, 2)
    }
  })

  it('escapes when launched well above escape speed', () => {
    const result = runOrbitExperiment(1, 1, 3)

    expect(result.escapeSpeed).toBeCloseTo(Math.SQRT2, 9)
    expect(result.outcome).toBe('escapes')
  })

  it('falls in when launched below circular speed but above zero', () => {
    const result = runOrbitExperiment(1, 1, 0.3)

    expect(result.outcome).toBe('falls-in')
  })

  it('computes circularSpeed and escapeSpeed from the standard closed-form formulas', () => {
    const cases: [number, number][] = [
      [1, 1],
      [4, 1],
      [1, 2],
      [9, 3],
    ]
    for (const [gm, r] of cases) {
      const result = runOrbitExperiment(gm, r, 0.01)
      expect(result.circularSpeed).toBeCloseTo(Math.sqrt(gm / r), 9)
      expect(result.escapeSpeed).toBeCloseTo(Math.sqrt((2 * gm) / r), 9)
    }
  })

  it('conserves total orbital energy over one full circular orbit within a small tolerance', () => {
    const gm = 1
    const r = 1
    const result = runOrbitExperiment(gm, r, 1)
    const initialEnergy = specificEnergy(r, 0, 0, 1, gm)

    // Sample interior points (skip the first/last, which have no symmetric neighbor for
    // the finite-difference velocity estimate).
    for (let i = 10; i < result.trajectory.length - 10; i += 25) {
      const point = result.trajectory[i]
      const { vx, vy } = velocityAt(result.trajectory, i)
      const energy = specificEnergy(point.x, point.y, vx, vy, gm)
      expect(Math.abs(energy - initialEnergy)).toBeLessThan(1e-3)
    }
  })

  it('is deterministic across repeated calls for the same inputs', () => {
    const a = runOrbitExperiment(1, 1, 0.8)
    const b = runOrbitExperiment(1, 1, 0.8)

    expect(a.outcome).toBe(b.outcome)
    expect(a.trajectory.length).toBe(b.trajectory.length)
    for (let i = 0; i < a.trajectory.length; i++) {
      expect(a.trajectory[i]).toEqual(b.trajectory[i])
    }
  })

  it('throws for invalid inputs', () => {
    expect(() => runOrbitExperiment(0, 1, 1)).toThrow(RangeError)
    expect(() => runOrbitExperiment(-1, 1, 1)).toThrow(RangeError)
    expect(() => runOrbitExperiment(1, 0, 1)).toThrow(RangeError)
    expect(() => runOrbitExperiment(1, -1, 1)).toThrow(RangeError)
    expect(() => runOrbitExperiment(1, 1, -1)).toThrow(RangeError)
  })
})

describe('audit update: outcome graph numbers (Gravity 6)', () => {
  it('finds the three outcomes in order along the sweep, with nothing out of order', () => {
    const sweep = outcomeSweep(0.05, 2)
    expect(sweep).toHaveLength(41)
    expect(sweep[0].fraction).toBe(0)
    expect(sweep[sweep.length - 1].fraction).toBe(2)
    const rank = { 'falls-in': 0, orbits: 1, escapes: 2 } as const
    for (let i = 1; i < sweep.length; i++) {
      expect(rank[sweep[i].outcome]).toBeGreaterThanOrEqual(rank[sweep[i - 1].outcome])
    }
    const at = (percent: number) => sweep.find((row) => Math.round(row.fraction * 100) === percent)!
    expect(at(40).outcome).toBe('falls-in')
    expect(at(45).outcome).toBe('orbits')
    expect(at(140).outcome).toBe('orbits')
    expect(at(145).outcome).toBe('escapes')
  })

  it('puts the edges where the closed forms say: about 42.6 and 141.4 percent', () => {
    const edges = pushEdges()
    expect(edges.fallsInBelow).toBeCloseTo(Math.sqrt(0.2 / 1.1), 12)
    expect(edges.fallsInBelow).toBeCloseTo(0.4264, 4)
    expect(edges.escapesFrom).toBeCloseTo(Math.SQRT2, 12)
    expect(outcomeForPush(0.42)).toBe('falls-in')
    expect(outcomeForPush(0.43)).toBe('orbits')
    expect(outcomeForPush(1.41)).toBe('orbits')
    expect(outcomeForPush(1.42)).toBe('escapes')
  })

  it('check-up: the formula lies between the two whole-number pushes either side of each edge', () => {
    const check = edgeCheck()
    expect(check.fallsIn.lastBefore).toBeCloseTo(0.42, 9)
    expect(check.fallsIn.firstAfter).toBeCloseTo(0.43, 9)
    expect(check.fallsIn.lastBeforeOutcome).toBe('falls-in')
    expect(check.fallsIn.firstAfterOutcome).toBe('orbits')
    expect(check.fallsIn.formulaInside).toBe(true)
    expect(check.escape.lastBefore).toBeCloseTo(1.41, 9)
    expect(check.escape.firstAfter).toBeCloseTo(1.42, 9)
    expect(check.escape.lastBeforeOutcome).toBe('orbits')
    expect(check.escape.firstAfterOutcome).toBe('escapes')
    expect(check.escape.formulaInside).toBe(true)
  })

  it('check-up: a push of exactly 1 stays at the start distance all the way round', () => {
    const { circle } = edgeCheck()
    expect(circle.closest).toBeCloseTo(1, 2)
    expect(circle.farthest).toBeCloseTo(1, 2)
  })

  it('closest-approach and farthest-point formulas agree with the integrator', () => {
    for (const fraction of [0.45, 0.6, 0.8]) {
      const result = runOrbitExperiment(1, 1, fraction)
      const minimum = Math.min(...result.trajectory.map((p) => Math.hypot(p.x, p.y)))
      expect(minimum).toBeCloseTo(closestApproachFraction(fraction), 2)
      expect(farthestPointFraction(fraction)).toBe(1)
    }
    // Above the circular speed the start is the closest point, and the farthest point is
    // f^2 / (2 - f^2); 105 and 120 percent finish a full lap inside the run's time limit.
    for (const fraction of [1.05, 1.2]) {
      const result = runOrbitExperiment(1, 1, fraction)
      const maximum = Math.max(...result.trajectory.map((p) => Math.hypot(p.x, p.y)))
      const minimum = Math.min(...result.trajectory.map((p) => Math.hypot(p.x, p.y)))
      expect(minimum).toBeCloseTo(1, 2)
      expect(maximum).toBeCloseTo(farthestPointFraction(fraction), 1)
    }
    expect(farthestPointFraction(1.05)).toBeCloseTo(1.2, 1)
    expect(farthestPointFraction(1.2)).toBeCloseTo(2.571, 3)
    expect(farthestPointFraction(1.35)).toBeCloseTo(10.27, 2)
    expect(farthestPointFraction(1.4)).toBeCloseTo(49, 6)
    expect(farthestPointFraction(Math.SQRT2)).toBe(Infinity)
    expect(farthestPointFraction(2)).toBe(Infinity)
  })

  it('a falling-in push comes inside the collision size', () => {
    expect(closestApproachFraction(0.2)).toBeCloseTo(0.0204, 4)
    expect(closestApproachFraction(0.2)).toBeLessThan(COLLISION_RADIUS_FACTOR)
    expect(closestApproachFraction(0.45)).toBeCloseTo(0.1127, 4)
    expect(closestApproachFraction(0.45)).toBeGreaterThan(COLLISION_RADIUS_FACTOR)
    expect(closestApproachFraction(0)).toBe(0)
    expect(closestApproachFraction(1)).toBe(1)
    expect(closestApproachFraction(2)).toBe(1)
  })

  it('the edge for other collision sizes (for the check-up note): 0.2 gives 0.577, 0.05 gives 0.309', () => {
    expect(pushEdgeForCollisionSize(0.2)).toBeCloseTo(0.5774, 4)
    expect(pushEdgeForCollisionSize(0.05)).toBeCloseTo(0.3086, 4)
    expect(pushEdgeForCollisionSize(COLLISION_RADIUS_FACTOR)).toBeCloseTo(pushEdges().fallsInBelow, 12)
    expect(() => pushEdgeForCollisionSize(0)).toThrow(RangeError)
    expect(() => pushEdgeForCollisionSize(1)).toThrow(RangeError)
  })

  it('Part 1: a very weak push falls in, a very strong one flies away, and the middle one orbits', () => {
    expect(PART_ONE_PUSHES).toEqual({ weak: 0.2, strong: 2, inBetween: 1 })
    const real = partOneOutcomes()
    expect(real.weak).toBe('falls-in')
    expect(real.strong).toBe('escapes')
    expect(real.inBetween).toBe('orbits')
    expect(real.somethingDifferentInBetween).toBe(true)
  })

  it('guess markers follow every guess and never depend on the real results', () => {
    const outcomes: OrbitOutcome[] = ['falls-in', 'escapes', 'orbits']
    const answers: YesNo[] = ['yes', 'no']
    for (const weak of outcomes) {
      for (const strong of outcomes) {
        for (const middle of answers) {
          const marks = guessMarkers(weak, strong, middle)
          expect(marks.weak).toEqual({ pushFraction: 0.2, row: weak })
          expect(marks.strong).toEqual({ pushFraction: 2, row: strong })
          expect(marks.inBetween).toEqual({ pushFraction: 1, choice: middle })
        }
      }
    }
  })

  it('tutor marking checks each guess against the real result, in all combinations', () => {
    const outcomes: OrbitOutcome[] = ['falls-in', 'escapes', 'orbits']
    const answers: YesNo[] = ['yes', 'no']
    for (const weak of outcomes) {
      for (const strong of outcomes) {
        for (const middle of answers) {
          const marking = tutorMarking(weak, strong, middle)
          expect(marking.weak.actual).toBe('falls-in')
          expect(marking.weak.matches).toBe(weak === 'falls-in')
          expect(marking.strong.actual).toBe('escapes')
          expect(marking.strong.matches).toBe(strong === 'escapes')
          expect(marking.inBetween.actual).toBe('yes')
          expect(marking.inBetween.matches).toBe(middle === 'yes')
        }
      }
    }
  })

  it('pushSummary gathers one push in one record, for the results and captions', () => {
    const summary = pushSummary(0.6)
    expect(summary.outcome).toBe('orbits')
    expect(summary.closestApproach).toBeCloseTo(0.36 / 1.64, 9)
    expect(summary.farthestPoint).toBe(1)
    expect(pushSummary(2)).toMatchObject({ outcome: 'escapes', closestApproach: 1, farthestPoint: Infinity })
  })

  it('circular speed matches the closed form and invalid inputs throw', () => {
    expect(circularSpeedFor(1, 1)).toBe(1)
    expect(circularSpeedFor(4, 1)).toBe(2)
    expect(circularSpeedFor(1, 4)).toBeCloseTo(0.5, 12)
    expect(() => circularSpeedFor(0, 1)).toThrow(RangeError)
    expect(() => circularSpeedFor(1, 0)).toThrow(RangeError)
    expect(() => outcomeForPush(-0.1)).toThrow(RangeError)
    expect(() => outcomeForPush(Number.NaN)).toThrow(RangeError)
    expect(() => outcomeSweep(0)).toThrow(RangeError)
    expect(() => closestApproachFraction(-1)).toThrow(RangeError)
    expect(() => farthestPointFraction(-1)).toThrow(RangeError)
  })

  it('away from the edges, the outcome does not depend on the mass\'s pull or the start distance, only on the push as a fraction of circular speed', () => {
    // The closed forms for the edges contain no pull and no distance. The stepping uses one fixed time step, so right at an edge it
    // can differ by a point or so when the pull is 4 (faster motion, coarser steps); the checks therefore stay a few points away.
    for (const gm of [0.5, 1, 4]) {
      for (const distance of [1, 3]) {
        const circular = circularSpeedFor(gm, distance)
        const outcomeAt = (fraction: number) => runOrbitExperiment(gm, distance, fraction * circular).outcome
        expect(outcomeAt(0.38)).toBe('falls-in')
        expect(outcomeAt(0.45)).toBe('orbits')
        expect(outcomeAt(1.38)).toBe('orbits')
        expect(outcomeAt(1.46)).toBe('escapes')
      }
    }
    expect(circularSpeedFor(4, 1)).toBe(2)
  })

  it('is deterministic across repeated calls', () => {
    expect(outcomeSweep(0.1)).toEqual(outcomeSweep(0.1))
    expect(edgeCheck()).toEqual(edgeCheck())
  })

  describe('real orbits and a real escape (tutor point 8)', () => {
    it('holds the sources\' figures', () => {
      const n = realOrbitNumbers()
      expect(n.stationNasaMilesPerSecond).toBe(5)
      expect(n.stationPeriodMinutes).toBe(90)
      expect(n.stationOrbitsPerDay).toBe(16)
      expect(n.lowOrbitKmPerSecond).toBe(7.8)
      expect(n.at800KmPerSecond).toBe(7.5)
      expect(n.geostationaryKmPerSecond).toBe(3)
      expect(n.geostationaryAltitudeKm).toBe(35786)
      expect(n.oumuamuaClosestKmPerSecond).toBe(87.3)
      expect(n.oumuamuaOutboundKmPerSecond).toBe(38.3)
    })

    it('16 orbits of 90 minutes make exactly 24 hours', () => {
      expect(realOrbitNumbers().minutesInTheOrbits).toBe(24 * 60)
    })

    it('NASA\'s five miles a second is about 8 km/s, a little above ESA\'s 7.8', () => {
      const n = realOrbitNumbers()
      expect(n.stationNasaKmPerSecond.toFixed(2)).toBe('8.05')
      expect(n.stationNasaKmPerSecond).toBeGreaterThan(n.lowOrbitKmPerSecond)
      expect(n.stationNasaKmPerSecond - n.lowOrbitKmPerSecond).toBeLessThan(0.5)
    })

    it('7.8 km/s is 28,080 km/h', () => {
      expect(realOrbitNumbers().lowOrbitKmPerHour).toBe(28080)
    })

    it('a higher orbit is slower, as ESA gives (7.8, 7.5, 3)', () => {
      const n = realOrbitNumbers()
      expect(n.lowOrbitKmPerSecond).toBeGreaterThan(n.at800KmPerSecond)
      expect(n.at800KmPerSecond).toBeGreaterThan(n.geostationaryKmPerSecond)
    })

    it('uses the page\'s own escape ratio, the square root of 2, and gets about 11 km/s for the station', () => {
      const n = realOrbitNumbers()
      expect(n.escapeRatio).toBe(pushEdges().escapesFrom)
      expect(n.escapeRatio).toBeCloseTo(1.41421, 4)
      expect(n.escapeKmPerSecond.toFixed(2)).toBe('11.03')
      expect(Math.round(n.escapeKmPerSecond)).toBe(11)
    })

    it('the escape speed is above the station\'s own speed (so a push of 141 percent leaves)', () => {
      const n = realOrbitNumbers()
      expect(n.escapeKmPerSecond).toBeGreaterThan(n.lowOrbitKmPerSecond)
      expect(outcomeForPush(n.escapeRatio + 0.01)).toBe('escapes')
      expect(outcomeForPush(1)).toBe('orbits')
    })

    it('ʻOumuamua moves faster at its closest to the Sun than on the way out', () => {
      const n = realOrbitNumbers()
      expect(n.oumuamuaClosestKmPerSecond).toBeGreaterThan(n.oumuamuaOutboundKmPerSecond)
    })

    it('is deterministic', () => {
      expect(realOrbitNumbers()).toEqual(realOrbitNumbers())
    })
  })
})

import { DIAGRAM_ECCENTRICITIES, ORBIT_GUIDE_FACTS, earthEscapeCheck, ellipseShape, gravityAssistCartoon, halleyCheck, keplerPeriodYears, moonAreaRuleCheck } from './orbitExperiment'

describe('Gravity 6 field guide numbers (Step 10)', () => {
  it("Kepler's third law: 1 AU takes 1 year, 4 AU takes 8 years", () => {
    expect(keplerPeriodYears(1)).toBeCloseTo(1, 10)
    expect(keplerPeriodYears(4)).toBeCloseTo(8, 10)
  })

  it("Halley's comet: the rule gives 75.99 years against NASA's 76.1, within 0.2 percent; the far point is about 35.3 AU, about 60 times the near point, beyond Neptune", () => {
    const h = halleyCheck()
    expect(h.periodFromRuleYears).toBeCloseTo(75.99, 2)
    expect(Math.abs(h.differencePercent)).toBeLessThan(0.2)
    expect(h.farPointAu).toBeCloseTo(35.293, 3)
    expect(h.farOverNear).toBeGreaterThan(59)
    expect(h.farOverNear).toBeLessThan(61)
    expect(h.neptuneAu).toBeCloseTo(30.18, 2)
    expect(h.farPointAu).toBeGreaterThan(h.neptuneAu)
  })

  it('ellipse shape: a circle has e = 0, near = far = 1 and half-width 1; the near and far points add to the long width', () => {
    const c = ellipseShape(0)
    expect(c.nearPoint).toBe(1)
    expect(c.farPoint).toBe(1)
    expect(c.semiMinor).toBe(1)
    for (const e of Object.values(DIAGRAM_ECCENTRICITIES)) {
      const s = ellipseShape(e)
      expect(s.nearPoint + s.farPoint).toBeCloseTo(2, 12)
      expect(s.semiMinor).toBeLessThan(1)
    }
    expect(ellipseShape(0.5).farOverNear).toBeCloseTo(3, 12)
  })

  it("ellipse shape reproduces NASA's Mercury near and far distances from its eccentricity and 57.9 million km (46.0 and 69.8) within 0.2 percent", () => {
    const s = ellipseShape(DIAGRAM_ECCENTRICITIES.mercury)
    expect(Math.abs((57.9 * s.nearPoint) / ORBIT_GUIDE_FACTS.mercury.perihelionMillionKm - 1)).toBeLessThan(0.002)
    expect(Math.abs((57.9 * s.farPoint) / ORBIT_GUIDE_FACTS.mercury.aphelionMillionKm - 1)).toBeLessThan(0.002)
  })

  it("the Moon's area-rule check: distances' ratio 1.116 and speeds' ratio 1.115, within 0.2 percent", () => {
    const m = moonAreaRuleCheck()
    expect(m.distanceRatio).toBeCloseTo(1.116, 3)
    expect(m.speedRatio).toBeCloseTo(1.1155, 3)
    expect(Math.abs(m.differencePercent)).toBeLessThan(0.2)
  })

  it("Earth's escape velocity is about 1.43 times the low-orbit speed, near this page's square root of 2", () => {
    const e = earthEscapeCheck()
    expect(e.ratio).toBeCloseTo(1.434, 3)
    expect(Math.abs(e.ratio - e.pageRatio)).toBeLessThan(0.03)
  })

  it("NASA's train cartoon: 50 + 30 = 80 on the way in and 80 + 50 = 130 on the rebound", () => {
    const g = gravityAssistCartoon()
    expect(g.closingMph).toBe(80)
    expect(g.reboundMph).toBe(130)
  })

  it('facts: Earth is nearly a circle (0.0167), Halley is far from one (0.967); the fastest Earth speed exceeds the slowest', () => {
    expect(ORBIT_GUIDE_FACTS.eccentricity.earth).toBeLessThan(0.02)
    expect(ORBIT_GUIDE_FACTS.eccentricity.halley).toBeGreaterThan(0.9)
    expect(ORBIT_GUIDE_FACTS.earthSpeedKmPerS.max).toBeGreaterThan(ORBIT_GUIDE_FACTS.earthSpeedKmPerS.min)
  })
})
