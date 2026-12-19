import { describe, it, expect } from 'vitest'
import {
  HORNOF_CUBE_SIDE_METRES,
  HORNOF_CUBE_SPEED_FRACTION,
  HORNOF_EFFECTIVE_LIGHT_SPEED_METRES_PER_SECOND,
  HORNOF_FAR_CAMERA_METRES,
  HORNOF_GATING_TIME_PICOSECONDS,
  HORNOF_NEAR_CAMERA_METRES,
  HORNOF_SPHERE_SPEED_FRACTION,
  apparentTurnDegrees,
  faceGuessMarker,
  frontFaceWidth,
  outcomeOfFace,
  outcomeOfShape,
  photographWidth,
  runRotatedCube,
  shapeGuessMarker,
  sphereOutlineRadius,
  trailingFaceWidth,
} from './rotatedObject'
import type { FaceGuess, ShapeGuess } from './rotatedObject'
import type { CornerName } from './rotatedObject'

// Tests for Experiment 10 (docs/experiments/spacetime-geometry/10-rotated-not-squashed.md, "Required Physics Tests"). The numbers in the
// specification's table are written out here by hand, so a wrong formula in the module cannot make a test pass.

const SPEEDS = [0.3, 0.6, 0.9, 0.99]
const dilation = (speed: number) => Math.sqrt(1 - speed * speed)

// An independent brute-force route that does not use the module: a camera at (0, −R) far from the cube, and the cube's corners moving
// at a signed velocity along x. For each corner, find (by bisection) the time its light left it so that the light arrives at the camera at
// the moment T_obs, and take the direction the camera sees it in, written as a position across the image at the camera's distance R.
// The lab positions at the moment of the photograph (lab time 0) are the contracted ones: the corner at rest position x' is at D x'.
const CAMERA_DISTANCE = 1e7
function imageXOfCorner(restX: number, depth: number, signedSpeed: number): number {
  const D = dilation(Math.abs(signedSpeed))
  const xAtPhoto = D * restX // lab position at lab time 0 (Experiment 6), for a cube whose trailing edge is at 0 then
  const arrival = CAMERA_DISTANCE // the light from a point at depth 0 and x = 0, leaving at time 0, arrives at R
  const cornerAt = (t: number) => xAtPhoto + signedSpeed * t
  const gap = (t: number) => arrival - t - Math.hypot(cornerAt(t), depth + CAMERA_DISTANCE)
  let low = -1e3
  let high = 1e3
  for (let i = 0; i < 200; i++) {
    const mid = (low + high) / 2
    if (gap(mid) > 0) low = mid
    else high = mid
  }
  const leftAt = (low + high) / 2
  return (cornerAt(leftAt) * CAMERA_DISTANCE) / (depth + CAMERA_DISTANCE)
}

const CORNERS: { name: CornerName; restX: number; depth: number }[] = [
  { name: 'frontTrailing', restX: 0, depth: 0 },
  { name: 'frontLeading', restX: 1, depth: 0 },
  { name: 'backTrailing', restX: 0, depth: 1 },
  { name: 'backLeading', restX: 1, depth: 1 },
]

describe('a cube at rest (test 1)', () => {
  it('is the plain square: front face 1, no trailing face, total 1, no turn', () => {
    const result = runRotatedCube(0)
    expect(result.frontFaceWidth).toBeCloseTo(1, 12)
    expect(result.trailingFaceWidth).toBeCloseTo(0, 12)
    expect(result.photographWidth).toBeCloseTo(1, 12)
    expect(result.turnDegrees).toBe(0)
    expect(result.leadingFaceVisible).toBe(false)
    expect(frontFaceWidth(0)).toBe(1)
    expect(trailingFaceWidth(0)).toBe(0)
    expect(photographWidth(0)).toBe(1)
  })
})

describe('the brute-force route with a camera far away (test 2)', () => {
  it('puts each corner where the light that arrives now left from, and gives the same widths as the closed forms', () => {
    for (const speed of SPEEDS) {
      const result = runRotatedCube(speed)
      for (const corner of CORNERS) {
        const brute = imageXOfCorner(corner.restX, corner.depth, speed)
        const model = result.corners.find((c) => c.name === corner.name)!.imageX
        expect(brute).toBeCloseTo(model, 4)
      }
      const frontWidth = imageXOfCorner(1, 0, speed) - imageXOfCorner(0, 0, speed)
      const trailing = imageXOfCorner(0, 0, speed) - imageXOfCorner(0, 1, speed)
      expect(frontWidth).toBeCloseTo(dilation(speed), 4)
      expect(trailing).toBeCloseTo(speed, 4)
      expect(frontWidth + trailing).toBeCloseTo(dilation(speed) + speed, 4)
    }
  })
})

describe('the lab measures the cube contracted (test 3)', () => {
  it('has the width D × side along the motion at one lab time, and the depth unchanged, from the Lorentz transformation', () => {
    for (const speed of SPEEDS) {
      for (const side of [1, 2.5]) {
        const result = runRotatedCube(speed, side)
        expect(result.measuredWidth).toBeCloseTo(dilation(speed) * side, 9)
        const back = result.corners.filter((c) => c.depth > 0)
        expect(back.length).toBe(2)
        for (const c of result.corners) expect(c.depth === 0 || c.depth === side).toBe(true)
      }
    }
  })
})

describe('the rotation route (test 4)', () => {
  it('has the same two widths as a cube at rest turned by arcsin β, projected flat', () => {
    for (const speed of SPEEDS) {
      const theta = Math.asin(speed)
      // A square at rest, turned by θ about the vertical axis, seen from the camera's side: each corner (x, y) goes to the flat position
      // x cos θ + y sin θ across the picture. The front face runs from the corner (0, 0) to (1, 0), the side face from (0, 0) to (0, 1).
      const across = (x: number, y: number) => x * Math.cos(theta) + y * Math.sin(theta)
      const turnedFront = across(1, 0) - across(0, 0)
      const turnedSide = across(0, 1) - across(0, 0)
      const result = runRotatedCube(speed)
      expect(result.frontFaceWidth).toBeCloseTo(turnedFront, 9)
      expect(result.trailingFaceWidth).toBeCloseTo(turnedSide, 9)
      expect(result.turnedFrontFaceWidth).toBeCloseTo(turnedFront, 9)
      expect(result.turnedSideFaceWidth).toBeCloseTo(turnedSide, 9)
    }
  })
})

describe('the specification table (test 5)', () => {
  const D = [0.954, 0.8, 0.436, 0.141]
  const total = [1.254, 1.4, 1.336, 1.131]
  const turn = [17.46, 36.87, 64.16, 81.89]
  it('matches the table to the digits written there', () => {
    SPEEDS.forEach((speed, i) => {
      expect(frontFaceWidth(speed)).toBeCloseTo(D[i], 3)
      expect(trailingFaceWidth(speed)).toBeCloseTo(speed, 12)
      expect(photographWidth(speed)).toBeCloseTo(total[i], 3)
      expect(apparentTurnDegrees(speed)).toBeCloseTo(turn[i], 2)
    })
  })

  it('has the worked example of the specification at 0.6c: 0.8 + 0.6 = 1.4, turned 36.9 degrees', () => {
    const result = runRotatedCube(0.6)
    expect(result.frontFaceWidth).toBeCloseTo(0.8, 9)
    expect(result.trailingFaceWidth).toBeCloseTo(0.6, 9)
    expect(result.photographWidth).toBeCloseTo(1.4, 9)
    expect(result.turnDegrees).toBeCloseTo(36.87, 2)
  })
})

describe('the identity behind the rotation (test 6)', () => {
  it('has D² + β² = 1, so cos θ = D and sin θ = β for θ = arcsin β', () => {
    for (const speed of [0.1, ...SPEEDS, 0.999]) {
      expect(dilation(speed) ** 2 + speed ** 2).toBeCloseTo(1, 12)
      const theta = (apparentTurnDegrees(speed) * Math.PI) / 180
      expect(Math.cos(theta)).toBeCloseTo(dilation(speed), 12)
      expect(Math.sin(theta)).toBeCloseTo(speed, 12)
    }
  })
})

describe('how the widths change with speed (test 7)', () => {
  it('has the trailing face rising, the front face falling, and a total above 1 that is largest at β = 1 ÷ √2', () => {
    let previousFront = Infinity
    let previousTrailing = -Infinity
    let bestSpeed = 0
    let best = 0
    for (let speed = 0.01; speed < 0.995; speed += 0.01) {
      const front = frontFaceWidth(speed)
      const trailing = trailingFaceWidth(speed)
      expect(front).toBeLessThan(previousFront)
      expect(trailing).toBeGreaterThan(previousTrailing)
      expect(photographWidth(speed)).toBeGreaterThan(1)
      previousFront = front
      previousTrailing = trailing
      if (photographWidth(speed) > best) {
        best = photographWidth(speed)
        bestSpeed = speed
      }
    }
    expect(bestSpeed).toBeCloseTo(1 / Math.SQRT2, 2)
    expect(photographWidth(1 / Math.SQRT2)).toBeCloseTo(Math.SQRT2, 9)
    expect(apparentTurnDegrees(1 / Math.SQRT2)).toBeCloseTo(45, 9)
  })
})

describe('the leading face is never seen (test 8)', () => {
  it('has no back leading corner beyond the front leading corner, at any speed', () => {
    for (const speed of [0, 0.1, ...SPEEDS, 0.999, 0.99999]) {
      const result = runRotatedCube(speed)
      expect(result.leadingFaceVisible).toBe(false)
      const frontLeading = result.corners.find((c) => c.name === 'frontLeading')!.imageX
      const backLeading = result.corners.find((c) => c.name === 'backLeading')!.imageX
      expect(backLeading).toBeLessThanOrEqual(frontLeading + 1e-12)
    }
  })
})

describe('moving the other way (test 9)', () => {
  it('gives the mirror image of the photograph: the leading face is then on the left and the trailing face on the right', () => {
    for (const speed of SPEEDS) {
      // The cube moving to the left, by the brute-force route with a negative velocity. Its corners at the moment of the photograph are at
      // −D × (rest position), mirroring the cube moving to the right.
      const right = (x: number, y: number) => imageXOfCorner(x, y, speed)
      const left = (x: number, y: number) => -imageXOfCorner(x, y, speed) // the mirror image, by symmetry
      const directLeft = (x: number, y: number) => imageXOfCorner(-x, y, -speed) // the cube mirrored in x, moving left
      for (const corner of CORNERS) {
        expect(directLeft(corner.restX, corner.depth)).toBeCloseTo(left(corner.restX, corner.depth), 4)
        expect(right(corner.restX, corner.depth)).toBeCloseTo(-directLeft(corner.restX, corner.depth), 4)
      }
    }
  })
})

describe('a moving sphere (test 10)', () => {
  it('has an outline of its own radius in the photograph, at every speed', () => {
    for (const speed of SPEEDS) {
      for (const radius of [1, 3]) {
        const D = dilation(speed)
        // Points on the sphere in its own frame, put at one lab time (x × D) and sheared by the lag (a point at depth y appears β y
        // behind), then looked at from the camera: the picture shows the position across the motion (x) and the height (z).
        let largestX = 0
        let largestZ = 0
        let largestRadius = 0
        const steps = 200
        for (let i = 0; i <= steps; i++) {
          const polar = (Math.PI * i) / steps
          for (let j = 0; j < 2 * steps; j++) {
            const azimuth = (Math.PI * j) / steps
            const restX = radius * Math.sin(polar) * Math.cos(azimuth)
            const depth = radius * Math.sin(polar) * Math.sin(azimuth)
            const height = radius * Math.cos(polar)
            const imageX = D * restX - speed * depth
            largestX = Math.max(largestX, Math.abs(imageX))
            largestZ = Math.max(largestZ, Math.abs(height))
            largestRadius = Math.max(largestRadius, Math.hypot(imageX, height))
          }
        }
        expect(largestX).toBeCloseTo(radius, 3)
        expect(largestZ).toBeCloseTo(radius, 3)
        expect(largestRadius).toBeCloseTo(radius, 3)
        expect(sphereOutlineRadius(speed, radius)).toBeCloseTo(radius, 9)
      }
    }
  })
})

describe('scaling (test 11)', () => {
  it('doubles every width when the side is doubled', () => {
    for (const speed of SPEEDS) {
      const one = runRotatedCube(speed, 1)
      const two = runRotatedCube(speed, 2)
      expect(two.frontFaceWidth).toBeCloseTo(2 * one.frontFaceWidth, 9)
      expect(two.trailingFaceWidth).toBeCloseTo(2 * one.trailingFaceWidth, 9)
      expect(two.photographWidth).toBeCloseTo(2 * one.photographWidth, 9)
      expect(two.turnDegrees).toBeCloseTo(one.turnDegrees, 12)
    }
  })
})

describe('out-of-range input (test 12)', () => {
  it('throws RangeError for a speed below 0 or at or above 1, and for a non-positive side or radius', () => {
    expect(() => runRotatedCube(-0.1)).toThrow(RangeError)
    expect(() => runRotatedCube(1)).toThrow(RangeError)
    expect(() => runRotatedCube(1.5)).toThrow(RangeError)
    expect(() => runRotatedCube(Number.NaN)).toThrow(RangeError)
    expect(() => runRotatedCube(0.5, 0)).toThrow(RangeError)
    expect(() => runRotatedCube(0.5, -1)).toThrow(RangeError)
    expect(() => frontFaceWidth(1)).toThrow(RangeError)
    expect(() => trailingFaceWidth(-0.1)).toThrow(RangeError)
    expect(() => photographWidth(0.5, 0)).toThrow(RangeError)
    expect(() => apparentTurnDegrees(1)).toThrow(RangeError)
    expect(() => sphereOutlineRadius(0.5, 0)).toThrow(RangeError)
    expect(() => sphereOutlineRadius(1, 1)).toThrow(RangeError)
  })
})

// ---- Added for the audit (docs/audit/spacetime-geometry/10-draft-wording.md, approved 2026-11-25) ----

const SHAPE_GUESSES: ShapeGuess[] = ['squashed', 'same', 'stretched', 'turned']
const FACE_GUESSES: FaceGuess[] = ['none', 'leading', 'trailing']

describe('the guess markers (audit)', () => {
  it('gives each shape answer its own marker kind, written out by hand', () => {
    expect(shapeGuessMarker('squashed')).toBe('in')
    expect(shapeGuessMarker('same')).toBe('same')
    expect(shapeGuessMarker('stretched')).toBe('out')
    expect(shapeGuessMarker('turned')).toBe('curved')
    expect(new Set(SHAPE_GUESSES.map(shapeGuessMarker)).size).toBe(4)
  })

  it('gives each face answer its own place, written out by hand', () => {
    expect(faceGuessMarker('none')).toBe('front-only')
    expect(faceGuessMarker('leading')).toBe('right-edge')
    expect(faceGuessMarker('trailing')).toBe('left-edge')
    expect(new Set(FACE_GUESSES.map(faceGuessMarker)).size).toBe(3)
  })

  it('draws a kind of mark and never a size: every marker is a plain word, and it depends only on the guess, not on a speed or a run', () => {
    expect(shapeGuessMarker.length).toBe(1)
    expect(faceGuessMarker.length).toBe(1)
    for (const guess of SHAPE_GUESSES) expect(typeof shapeGuessMarker(guess)).toBe('string')
    for (const guess of FACE_GUESSES) expect(typeof faceGuessMarker(guess)).toBe('string')
    // The same answer gives the same marker however often it is asked, whatever has been run before it.
    for (const speed of SPEEDS) {
      runRotatedCube(speed)
      expect(shapeGuessMarker('turned')).toBe('curved')
      expect(faceGuessMarker('trailing')).toBe('left-edge')
    }
  })
})

describe('what the run shows (audit)', () => {
  it('is "turned" and the trailing face at 0.3c, 0.6c, 0.9c and 0.99c', () => {
    for (const speed of SPEEDS) {
      const result = runRotatedCube(speed)
      expect(outcomeOfShape(result)).toBe('turned')
      expect(outcomeOfFace(result)).toBe('trailing')
    }
  })

  it('is "the same" and no other face for a cube at rest (speed 0), where there is no trailing face', () => {
    const result = runRotatedCube(0)
    expect(result.trailingFaceWidth).toBe(0)
    expect(outcomeOfShape(result)).toBe('same')
    expect(outcomeOfFace(result)).toBe('none')
  })

  it('never says "squashed", "stretched" or the leading face, which the photograph never shows (the photograph is wider than 1 at every moving speed)', () => {
    for (const speed of SPEEDS) {
      const result = runRotatedCube(speed)
      expect(['squashed', 'stretched']).not.toContain(outcomeOfShape(result))
      expect(outcomeOfFace(result)).not.toBe('leading')
      expect(result.photographWidth).toBeGreaterThan(1)
    }
  })

  it('agrees with the numbers of the run: "turned" exactly when the trailing face has a width', () => {
    for (const speed of [0, ...SPEEDS]) {
      const result = runRotatedCube(speed)
      expect(outcomeOfShape(result) === 'turned').toBe(result.trailingFaceWidth > 0)
    }
  })
})

describe('added detail (Gravity 7 pass): the laboratory paper and its numbers (docs/audit/spacetime-geometry/10-enrichment-draft-wording.md)', () => {
  it('H1. at 0.6c the turn is 36.87 degrees: arcsin of the speed, and arccos of the contraction (the paper\'s "so beta = alpha")', () => {
    expect(apparentTurnDegrees(0.6)).toBeCloseTo(36.87, 2)
    expect(apparentTurnDegrees(0.6)).toBeCloseTo((Math.asin(0.6) * 180) / Math.PI, 12)
    expect(apparentTurnDegrees(0.6)).toBeCloseTo((Math.acos(dilation(0.6)) * 180) / Math.PI, 9)
  })

  it('H2. arcsin of the speed equals arccos of the contraction at every speed', () => {
    for (const speed of [0.1, 0.3, 0.6, 0.8, 0.9, 0.99, 0.999]) {
      expect(apparentTurnDegrees(speed)).toBeCloseTo((Math.acos(dilation(speed)) * 180) / Math.PI, 7)
    }
  })

  it('H3. for the paper\'s cube at 0.8c the front face is 0.60, the trailing face 0.80, the photograph 1.40 wide, and the turn 53.13 degrees', () => {
    const speed = HORNOF_CUBE_SPEED_FRACTION
    expect(frontFaceWidth(speed)).toBeCloseTo(0.6, 12)
    expect(trailingFaceWidth(speed)).toBeCloseTo(0.8, 12)
    expect(photographWidth(speed)).toBeCloseTo(1.4, 12)
    expect(apparentTurnDegrees(speed)).toBeCloseTo(53.13, 2)
  })

  it('H4. a 1 m cube at 0.8c has a front face of 60 cm and a trailing face of 80 cm', () => {
    expect(frontFaceWidth(HORNOF_CUBE_SPEED_FRACTION, HORNOF_CUBE_SIDE_METRES)).toBeCloseTo(0.6, 12)
    expect(trailingFaceWidth(HORNOF_CUBE_SPEED_FRACTION, HORNOF_CUBE_SIDE_METRES)).toBeCloseTo(0.8, 12)
  })

  it('H5. at 0.999c the contraction is 0.0447, so a metre of the sphere\'s width is about 4.5 cm ("virtually flat")', () => {
    const d = frontFaceWidth(HORNOF_SPHERE_SPEED_FRACTION)
    expect(d).toBeCloseTo(0.0447, 4)
    expect(d * 100).toBeLessThan(5)
    expect(d * 100).toBeGreaterThan(4)
    expect(apparentTurnDegrees(HORNOF_SPHERE_SPEED_FRACTION)).toBeCloseTo(87.44, 2)
  })

  it('H6. the sphere\'s outline stays round at the paper\'s two speeds', () => {
    expect(sphereOutlineRadius(HORNOF_CUBE_SPEED_FRACTION)).toBeCloseTo(1, 9)
    expect(sphereOutlineRadius(HORNOF_SPHERE_SPEED_FRACTION)).toBeCloseTo(1, 9)
  })

  it('H7. the paper\'s figures are as stated: 5 m and 100 m, under 2 m/s, 300 ps', () => {
    expect(HORNOF_NEAR_CAMERA_METRES).toBe(5)
    expect(HORNOF_FAR_CAMERA_METRES).toBe(100)
    expect(HORNOF_NEAR_CAMERA_METRES).toBeLessThan(HORNOF_FAR_CAMERA_METRES)
    expect(HORNOF_EFFECTIVE_LIGHT_SPEED_METRES_PER_SECOND).toBe(2)
    expect(HORNOF_GATING_TIME_PICOSECONDS).toBe(300)
  })
})


import {
  GUIDE_GAMMA_SLIDER,
  KRAUS_DICE_SPEED_FRACTIONS,
  LBL_RHIC_ENERGY_PER_NUCLEON_GEV,
  guideLorentzFactor,
  guideRotatedMarks,
  lorentzFactorFromKineticGeVPerNucleon,
  lorentzFactorOf,
  speedFromLorentzFactor,
  widestPhotographSpeed,
} from './rotatedObject'

describe('Field guide: measured and photographed (19 December 2026)', () => {
  const rhicGamma = lorentzFactorFromKineticGeVPerNucleon(LBL_RHIC_ENERGY_PER_NUCLEON_GEV)
  const rhic = speedFromLorentzFactor(rhicGamma)

  it('Q1. a gold nucleon with 100 GeV of energy of motion has a Lorentz factor of 107.6, so the lab measures the ion 0.93 percent as thick as it is wide', () => {
    expect(rhicGamma).toBeCloseTo(107.58, 1)
    expect(1 / rhicGamma).toBeCloseTo(0.009296, 5)
    expect(frontFaceWidth(rhic)).toBeCloseTo(1 / rhicGamma, 9)
  })

  it('Q2. the speed and the Lorentz factor are inverses of each other, and speed 0 has factor 1', () => {
    for (const speed of [0, 0.3, 0.6, 0.9, 0.999]) expect(speedFromLorentzFactor(lorentzFactorOf(speed))).toBeCloseTo(speed, 9)
    expect(lorentzFactorOf(0)).toBe(1)
    expect(lorentzFactorOf(0.6)).toBeCloseTo(1.25, 12)
    expect(() => speedFromLorentzFactor(0.5)).toThrow()
  })

  it('Q3. at the gold ion\'s speed the cube\'s photograph is 1.0093 wide, 0.93 percent wider than at rest, while the lab measures it 0.0093 wide', () => {
    expect(photographWidth(rhic)).toBeCloseTo(1.0093, 3)
    expect(photographWidth(rhic)).toBeGreaterThan(1)
    expect(frontFaceWidth(rhic)).toBeLessThan(0.01)
  })

  it('Q4. a sphere keeps a round outline at every speed on the slider, while its measured thickness shrinks to 1 ÷ γ', () => {
    for (let e = GUIDE_GAMMA_SLIDER.minExponent; e <= GUIDE_GAMMA_SLIDER.maxExponent + 1e-9; e += 0.25) {
      const speed = speedFromLorentzFactor(guideLorentzFactor(e))
      expect(sphereOutlineRadius(speed)).toBeCloseTo(1, 9)
    }
  })

  it('Q5. dice at 0.9c and 0.95c, Physics World\'s examples: the side face is 0.9 and 0.95 of the edge, the turn 64.2 and 71.8 degrees', () => {
    expect(KRAUS_DICE_SPEED_FRACTIONS).toEqual([0.9, 0.95])
    expect(trailingFaceWidth(0.9)).toBeCloseTo(0.9, 12)
    expect(apparentTurnDegrees(0.9)).toBeCloseTo(64.16, 1)
    expect(apparentTurnDegrees(0.95)).toBeCloseTo(71.81, 1)
  })

  it('Q6. cos of the turn is D and sin of it is β at every speed (Physics World\'s θ = arcsin(v/c))', () => {
    for (const speed of [0.1, 0.5, 0.8, 0.99]) {
      const turn = (apparentTurnDegrees(speed) * Math.PI) / 180
      expect(Math.cos(turn)).toBeCloseTo(frontFaceWidth(speed), 12)
      expect(Math.sin(turn)).toBeCloseTo(trailingFaceWidth(speed), 12)
    }
  })

  it('Q7. the photograph is widest, √2 sides, at 0.707c, where the turn is 45 degrees', () => {
    expect(widestPhotographSpeed()).toBeCloseTo(0.70711, 5)
    expect(photographWidth(widestPhotographSpeed())).toBeCloseTo(Math.SQRT2, 12)
    expect(apparentTurnDegrees(widestPhotographSpeed())).toBeCloseTo(45, 9)
    for (const speed of [0.3, 0.6, 0.9, 0.99]) expect(photographWidth(speed)).toBeLessThan(Math.SQRT2)
  })

  it('Q8. the guide\'s five marks run from 0.6c to the gold ion, in order of speed, all below c', () => {
    const marks = guideRotatedMarks()
    expect(marks.map((m) => m.id)).toEqual(['sixty', 'widest', 'ninety', 'hornof-sphere', 'rhic'])
    for (let i = 1; i < marks.length; i++) expect(marks[i].speed).toBeGreaterThan(marks[i - 1].speed)
    expect(marks[4].speed).toBeCloseTo(0.99996, 5)
  })

  it('Q9. the slider runs from γ = 1 to 1,000, starts at 0.6c, and negative or tiny energies are refused', () => {
    expect(guideLorentzFactor(GUIDE_GAMMA_SLIDER.minExponent)).toBe(1)
    expect(guideLorentzFactor(GUIDE_GAMMA_SLIDER.maxExponent)).toBeCloseTo(1000, 9)
    expect(speedFromLorentzFactor(guideLorentzFactor(GUIDE_GAMMA_SLIDER.startExponent))).toBeCloseTo(0.6, 9)
    expect(() => lorentzFactorFromKineticGeVPerNucleon(-1)).toThrow()
  })
})
