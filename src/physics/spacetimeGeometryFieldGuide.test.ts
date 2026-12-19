import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { travelerAngleOf } from './aberration'
import { frequencyFactorOf } from './dopplerShift'
import { particleReading } from './energyMomentum'
import { frontFaceWidth, photographWidth, runRotatedCube } from './rotatedObject'
import { runSeeingExperiment } from './seeingThePast'
import { brightnessFactorOf } from './travelerSky'
import {
  CAUSAL_EVENT,
  GROUP_SLIDER,
  GROUP_SPEED_BUTTONS,
  SPACELIKE_EVENT,
  chapterAnchors,
  groupCurve,
  groupRows,
  pairTypeFor,
} from './spacetimeGeometryFieldGuide'

const row = (speed: number, id: string) => groupRows(speed).find((r) => r.id === id)!
const allSpeeds = () => {
  const out: number[] = []
  for (let s = GROUP_SLIDER.min; s <= GROUP_SLIDER.max + 1e-9; s += GROUP_SLIDER.step) out.push(Math.round(s * 100) / 100)
  return out
}

describe('Group field guide: one speed, ten chapters (19 December 2026)', () => {
  it('K1. at 0.6c the causal pair\'s time falls from 5 to 4 and its distance from 3 to 0, while its interval stays 4', () => {
    expect(row(0.6, 'interval-time')).toMatchObject({ lab: 5 })
    expect(row(0.6, 'interval-time').other).toBeCloseTo(4, 9)
    expect(row(0.6, 'interval-distance').other).toBeCloseTo(0, 9)
    expect(row(0.6, 'interval').lab).toBeCloseTo(4, 9)
    expect(row(0.6, 'interval').other).toBeCloseTo(4, 9)
  })

  it('K2. at every speed on the slider the "agree" rows agree and the "differ" rows are different from the lab\'s (except where a value happens to cross)', () => {
    for (const speed of allSpeeds()) {
      for (const r of groupRows(speed).filter((x) => x.kind === 'agree')) {
        if (r.id === 'order-causal') expect(Math.sign(r.other)).toBe(Math.sign(r.lab))
        else expect(r.other).toBeCloseTo(r.lab, 6)
      }
    }
    for (const id of ['energy', 'momentum', 'star-direction', 'frequency-ahead', 'brightness-ahead', 'cube-measured']) {
      expect(Math.abs(row(0.6, id).other - row(0.6, id).lab)).toBeGreaterThan(0.1)
    }
  })

  it('K3. the speed of light is 1 for the traveler at every speed, and the causal pair stays the same kind of pair', () => {
    for (const speed of allSpeeds()) expect(row(speed, 'light-speed').other).toBeCloseTo(1, 9)
    for (const speed of allSpeeds()) expect(pairTypeFor(speed).other).toBe(pairTypeFor(speed).lab)
    expect(pairTypeFor(0.6).lab).toBe('reachable')
  })

  it('K4. the order of the pair that could not be cause and effect flips above 0.6c (3 ÷ 5), and the order of the causal pair never does', () => {
    expect(SPACELIKE_EVENT).toEqual({ time: 3, position: 5 })
    expect(row(0.5, 'order-spacelike').other).toBeGreaterThan(0)
    expect(row(0.7, 'order-spacelike').other).toBeLessThan(0)
    expect(row(0.9, 'order-spacelike').other).toBeCloseTo(-3.44, 2)
    for (const speed of allSpeeds()) expect(row(speed, 'order-causal').other).toBeGreaterThan(0)
    expect(CAUSAL_EVENT.time).toBeGreaterThan(CAUSAL_EVENT.position)
  })

  it('K5. each row equals the earlier experiment\'s own function: the image speed, energy, direction, frequencies, brightness and cube', () => {
    for (const speed of [0.3, 0.6, 0.9]) {
      expect(row(speed, 'image-speed').other).toBe(runSeeingExperiment('approaching', speed).imageSpeed)
      expect(row(speed, 'energy').lab).toBe(particleReading(speed).energy)
      expect(row(speed, 'momentum').lab).toBe(particleReading(speed).momentumTimesC)
      expect(row(speed, 'star-direction').other).toBe(travelerAngleOf(90, speed))
      expect(row(speed, 'frequency-ahead').other).toBe(frequencyFactorOf(0, speed))
      expect(row(speed, 'frequency-sideways').other).toBe(frequencyFactorOf(90, speed))
      expect(row(speed, 'brightness-ahead').other).toBe(brightnessFactorOf(0, speed))
      expect(row(speed, 'brightness-behind').other).toBe(brightnessFactorOf(180, speed))
      expect(row(speed, 'cube-measured').other).toBe(frontFaceWidth(speed))
      expect(row(speed, 'cube-photographed').other).toBe(photographWidth(speed))
      expect(row(speed, 'cube-turn').other).toBe(runRotatedCube(speed).turnDegrees)
    }
  })

  it('K6. at 0.6c: image 1.5c; energy 1.25 and momentum 0.75; star at 53.13 degrees; frequency 2 and 1.25; brightness 4 and 0.25; cube 0.8, 1.4 and 36.87 degrees', () => {
    expect(row(0.6, 'image-speed').other).toBeCloseTo(1.5, 9)
    expect(row(0.6, 'energy').lab).toBeCloseTo(1.25, 9)
    expect(row(0.6, 'momentum').lab).toBeCloseTo(0.75, 9)
    expect(row(0.6, 'star-direction').other).toBeCloseTo(53.13, 2)
    expect(row(0.6, 'frequency-ahead').other).toBeCloseTo(2, 9)
    expect(row(0.6, 'frequency-sideways').other).toBeCloseTo(1.25, 9)
    expect(row(0.6, 'brightness-ahead').other).toBeCloseTo(4, 9)
    expect(row(0.6, 'brightness-behind').other).toBeCloseTo(0.25, 9)
    expect(row(0.6, 'cube-measured').other).toBeCloseTo(0.8, 9)
    expect(row(0.6, 'cube-photographed').other).toBeCloseTo(1.4, 9)
    expect(row(0.6, 'cube-turn').other).toBeCloseTo(36.87, 2)
  })

  it('K7. the system\'s mass in a stationary-target collision is the same for the lab and the system\'s own observer, and equals √(2 + 2γ) for a beam of energy γ', () => {
    for (const speed of [0.3, 0.6, 0.9, 0.99]) {
      const gamma = particleReading(speed).energy
      expect(row(speed, 'system-mass').lab).toBeCloseTo(Math.sqrt(2 + 2 * gamma), 9)
      expect(row(speed, 'system-mass').other).toBeCloseTo(row(speed, 'system-mass').lab, 9)
    }
  })

  it('K8. the chart\'s agreed line stays at 1 while the others leave it: at 0.6c 2, 4, 0.8, 1.4 and 2.5', () => {
    const c = groupCurve(0.6)
    expect(c.agree).toBe(1)
    expect(c.frequencyAhead).toBeCloseTo(2, 9)
    expect(c.brightnessAhead).toBeCloseTo(4, 9)
    expect(c.frontFace).toBeCloseTo(0.8, 9)
    expect(c.photograph).toBeCloseTo(1.4, 9)
    expect(c.imageSpeedOverShipSpeed).toBeCloseTo(2.5, 9)
  })

  it('K9. the ten real numbers: 5.4e-16, 25.9 billion km, 0.33 m/s, 2.6, 3.0e-7 J, 5.63 GeV, 20.5 arcseconds, 1.1e-4 nm, 3.36 mK, 0.93 percent', () => {
    const a = chapterAnchors()
    expect(a.map((x) => x.chapter)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])
    expect(a[0].value).toBeCloseTo(5.4e-16, 17)
    expect(a[1].value).toBeCloseTo(25.9, 1)
    expect(a[2].value).toBeCloseTo(0.33, 2)
    expect(a[3].value).toBeCloseTo(2.6, 0)
    expect(a[4].value).toBeCloseTo(3.0e-7, 8)
    expect(a[5].value).toBeCloseTo(5.63, 2)
    expect(a[6].value).toBeCloseTo(20.49, 1)
    expect(a[7].value).toBeCloseTo(1.1e-4, 5)
    expect(a[8].value).toBeCloseTo(3.36, 2)
    expect(a[9].value).toBeCloseTo(0.00930, 4)
  })

  it('K10. the file defines no physics of its own: no trigonometry, logarithm, power or exponent, and the only square root turns an interval squared into an interval', () => {
    const source = readFileSync(new URL('./spacetimeGeometryFieldGuide.ts', import.meta.url), 'utf8')
    expect(source).not.toMatch(/Math\.(sin|cos|tan|asin|acos|atan|log|exp|pow|cbrt)/)
    expect(source).not.toMatch(/\*\*/)
    expect((source.match(/Math\.sqrt/g) ?? []).length).toBe(1)
    expect(GROUP_SPEED_BUTTONS).toEqual([0.3, 0.6, 0.9, 0.99])
  })
})
