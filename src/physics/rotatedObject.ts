import { PROTON_REST_ENERGY_MEV } from './energyMomentum'
import { lorentzTransform } from './lorentzTransform'
import { timeDilationFactorFor } from './movingClockExperiment'

// Spacetime Geometry, Experiment 10: a fast object looks rotated, not squashed
// (docs/experiments/spacetime-geometry/10-rotated-not-squashed.md).
// Units: c = 1, so a speed is a fraction of the speed of light (written β in the specification), and lengths are in the cube's own
// units (the cube's side at rest is `side`). The cube moves along x (the leading face points toward +x). The camera is very far away in
// the direction of -y, looking straight across the cube's path, so the light from every part of the cube travels along parallel lines
// toward -y. The depth `y` of a point is how far it is from the camera's side of the cube: the front face is at depth 0 and the back
// face at depth `side`. The photograph records the light that arrives at one moment: the same moment for every point, so light from
// a point at depth y left y ÷ c earlier than light from a point at depth 0.
//
// The rule: the lab measures the cube's width along the motion at one lab time as D × side (length contraction, Experiment 6). The
// light from a point at depth y left y earlier, and the cube moved β y in that time, so that point appears β y behind where it is
// measured to be at the moment of the photograph. The corners' positions in the photograph therefore give the front face (D × side) and
// the trailing face (β × side), and the same widths as a cube at rest turned by arcsin β.

function assertSpeed(speed: number): void {
  if (!(Number.isFinite(speed) && speed >= 0 && speed < 1)) throw new RangeError(`the speed must be from 0 up to, but not including, c, got ${speed}`)
}

function assertPositive(value: number, name: string): void {
  if (!(Number.isFinite(value) && value > 0)) throw new RangeError(`${name} must be a positive number, got ${value}`)
}

// The front face's width as the lab measures it at one lab time: D × side (Experiment 6).
export function frontFaceWidth(speed: number, side = 1): number {
  assertSpeed(speed)
  assertPositive(side, 'the side')
  return timeDilationFactorFor(speed) * side
}

// The trailing face's apparent width in the photograph: β × side. The back face's light left `side` ÷ c earlier, and the cube moved
// β × side in that time.
export function trailingFaceWidth(speed: number, side = 1): number {
  assertSpeed(speed)
  assertPositive(side, 'the side')
  return speed * side
}

// The photograph's total width: the front face plus the trailing face.
export function photographWidth(speed: number, side = 1): number {
  return frontFaceWidth(speed, side) + trailingFaceWidth(speed, side)
}

// The angle, in degrees, by which a cube at rest would have to be turned to look the same in a photograph: sin θ = β.
export function apparentTurnDegrees(speed: number): number {
  assertSpeed(speed)
  return (Math.asin(speed) * 180) / Math.PI
}

export type CornerName = 'frontTrailing' | 'frontLeading' | 'backTrailing' | 'backLeading'

export interface CubeCorner {
  name: CornerName
  restX: number // position along the motion in the cube's own frame (0 for trailing corners, side for leading ones)
  depth: number // distance from the camera's side of the cube: 0 at the front face, side at the back face
  labX: number // where the lab measures the corner at the moment of the photograph (one lab time)
  emittedEarlierBy: number // how much earlier than the photograph the light now arriving left this corner: depth ÷ c
  labXWhenLightLeft: number // where the corner was when that light left it
  imageX: number // where the corner appears in the photograph (parallel rays, so the same as labXWhenLightLeft)
}

export interface RotatedCubeResult {
  speed: number
  side: number
  timeDilationFactor: number // D
  corners: CubeCorner[]
  measuredWidth: number // the lab's measured width along the motion, D × side
  frontFaceWidth: number // the front face as it appears in the photograph
  trailingFaceWidth: number // the trailing face as it appears in the photograph
  photographWidth: number
  leadingFaceVisible: boolean
  turnDegrees: number // arcsin β
  restPhotographWidth: number // a cube at rest: the plain square, `side`
  turnedFrontFaceWidth: number // a cube at rest turned by `turnDegrees`: side × cos θ
  turnedSideFaceWidth: number // and its side face: side × sin θ
}

// Works out, for each corner of the cube, where it appears in the photograph, by asking when the light that arrives now left it. The
// cube's corners at rest are built in its own frame, and the lab's measurement at one lab time is found with the Lorentz transformation
// (the same position as D × the rest position, Experiment 6). The corners' apparent positions then give the widths; nothing here
// uses the closed forms `frontFaceWidth`, `trailingFaceWidth` or `photographWidth`.
export function runRotatedCube(speed: number, side = 1): RotatedCubeResult {
  assertSpeed(speed)
  assertPositive(side, 'the side')
  const D = timeDilationFactorFor(speed)
  const specs: { name: CornerName; restX: number; depth: number }[] = [
    { name: 'frontTrailing', restX: 0, depth: 0 },
    { name: 'frontLeading', restX: side, depth: 0 },
    { name: 'backTrailing', restX: 0, depth: side },
    { name: 'backLeading', restX: side, depth: side },
  ]
  const corners: CubeCorner[] = specs.map(({ name, restX, depth }) => {
    // The corner's worldline in the cube's own frame is x' = restX. The event on it that the lab assigns the lab time 0 is the one at
    // time t' = −β x'. The lab's coordinates of that event come from the transformation by velocity −β (the lab, as the cube's frame
    // sees it).
    const labEvent = lorentzTransform({ time: -speed * restX, position: restX }, -speed)
    const labX = labEvent.position
    const emittedEarlierBy = depth // c = 1: the extra distance to the camera, as a travel time
    const labXWhenLightLeft = labX - speed * emittedEarlierBy
    return { name, restX, depth, labX, emittedEarlierBy, labXWhenLightLeft, imageX: labXWhenLightLeft }
  })
  const at = (name: CornerName) => corners.find((corner) => corner.name === name) as CubeCorner
  const frontWidth = at('frontLeading').imageX - at('frontTrailing').imageX
  const trailingWidth = at('frontTrailing').imageX - at('backTrailing').imageX
  const xs = corners.map((corner) => corner.imageX)
  const turn = apparentTurnDegrees(speed)
  const turnRadians = (turn * Math.PI) / 180
  return {
    speed,
    side,
    timeDilationFactor: D,
    corners,
    measuredWidth: at('frontLeading').labX - at('frontTrailing').labX,
    frontFaceWidth: frontWidth,
    trailingFaceWidth: trailingWidth,
    photographWidth: Math.max(...xs) - Math.min(...xs),
    // The leading face would show if a back leading corner appeared beyond the front leading corner.
    leadingFaceVisible: at('backLeading').imageX > at('frontLeading').imageX + 1e-12,
    turnDegrees: turn,
    restPhotographWidth: side,
    turnedFrontFaceWidth: side * Math.cos(turnRadians),
    turnedSideFaceWidth: side * Math.sin(turnRadians),
  }
}

// The radius of a moving sphere's outline in the photograph. The lab measures the sphere as an ellipse with semi-axes D R along the
// motion and R across it, and the lag shears it by β per unit of depth, so its outline's half-width is √((D R)² + (β R)²) = R, the
// sphere's own radius, at every speed.
export function sphereOutlineRadius(speed: number, radius = 1): number {
  assertSpeed(speed)
  assertPositive(radius, 'the radius')
  const D = timeDilationFactorFor(speed)
  return Math.sqrt((D * radius) ** 2 + (speed * radius) ** 2)
}

// ---- Added for the audit (docs/audit/spacetime-geometry/10-draft-wording.md, approved 2026-11-25). Nothing above this line changed. ----

export type ShapeGuess = 'squashed' | 'same' | 'stretched' | 'turned'
export type FaceGuess = 'none' | 'leading' | 'trailing'

// How a guess is drawn on the photograph. None of the answers has a size of its own, so a marker is a kind of mark and never a width, a
// distance or an angle, and it is the same at every speed: two arrows pointing in ("squashed"), a flat bar with two heads ("the same as
// at rest"), two arrows pointing out ("stretched") or one curved arrow ("turned").
export type ShapeMarkerKind = 'in' | 'same' | 'out' | 'curved'

export function shapeGuessMarker(guess: ShapeGuess): ShapeMarkerKind {
  return guess === 'squashed' ? 'in' : guess === 'stretched' ? 'out' : guess === 'turned' ? 'curved' : 'same'
}

// Where the marker for the face guess stands: above the front face only ("none"), at the edge of the front face on the leading side
// (+x, the right in the pictures) or at its edge on the trailing side (−x, the left in the pictures).
export type FaceMarkerPlace = 'front-only' | 'right-edge' | 'left-edge'

export function faceGuessMarker(guess: FaceGuess): FaceMarkerPlace {
  return guess === 'leading' ? 'right-edge' : guess === 'trailing' ? 'left-edge' : 'front-only'
}

const FACE_TOLERANCE = 1e-9

// What the run shows for Prediction 1. A trailing face beside the contracted front face makes the photograph look like a cube at rest
// turned by arcsin β; with no trailing face (a cube at rest) the photograph is the same as at rest. A photograph is never squashed or
// stretched in the sense of the four answers, because its total width is the front face plus the trailing face.
export function outcomeOfShape(result: RotatedCubeResult): ShapeGuess {
  return result.trailingFaceWidth > FACE_TOLERANCE ? 'turned' : 'same'
}

// What the run shows for Prediction 2: the other face the camera sees besides the front face. The leading face shows only if a back
// leading corner appears beyond the front leading corner (`leadingFaceVisible`).
export function outcomeOfFace(result: RotatedCubeResult): FaceGuess {
  return result.leadingFaceVisible ? 'leading' : result.trailingFaceWidth > FACE_TOLERANCE ? 'trailing' : 'none'
}

// ---- Added detail (2 December 2026, docs/audit/spacetime-geometry/10-enrichment-draft-wording.md, approved by the owner the same day).
// Source: D. Hornof, V. Helm, E. de Dios Rodriguez, T. Juffmann, P. Haslinger and P. Schattschneider, "A Snapshot of Relativistic Motion: Visualizing the Terrell
// Effect" (arXiv 2409.04296, 6 September 2024, CC BY 4.0; published in Communications Physics, 2025, per TU Wien; the abstract and the arXiv text were read on
// 2 December 2026). The objects in their experiment were built already Lorentz-contracted and the light was slowed: nothing moved near the speed of light.
export const HORNOF_CUBE_SPEED_FRACTION = 0.8 // "a cube moving from left to right at 0.8 c"
export const HORNOF_SPHERE_SPEED_FRACTION = 0.999 // "Lorentz contraction at 0.999 c, the sphere has to be virtually flat"
export const HORNOF_CUBE_SIDE_METRES = 1 // "the cube of 1 m side length" (in the paper's simulation)
export const HORNOF_NEAR_CAMERA_METRES = 5 // "at 5 m distance ... the distorted vertical edges are hyperbolae"
export const HORNOF_FAR_CAMERA_METRES = 100 // "at a distance of 100 m (almost parallel illumination)"
export const HORNOF_EFFECTIVE_LIGHT_SPEED_METRES_PER_SECOND = 2 // "a virtual reduction of the speed of light to less than 2 m/s"
export const HORNOF_GATING_TIME_PICOSECONDS = 300 // "gating times as short as 300 ps"


// ---- Field guide (Step 10, 19 December 2026; docs/audit/spacetime-geometry/10-fieldguide-draft-wording.md) ----
// Sources read on 19 December 2026 (through helpers, not by me): Berkeley Lab, "RHIC Records First Head-on Collisions" (19 June 2000: gold nuclei accelerated "to energies as high as 100 billion
// electron volts (100 GeV) per nucleon"); Brookhaven's "The Physics of RHIC" (the ions "appear as flat disks because of a relativistic effect called "Lorentz contraction""; no thickness, energy or
// speed is given); Appell, "The invisibility of length contraction" (Physics World, 13 August 2019: dice at "90% of the speed of light" and "95%"; a sphere keeps "a circular outline no matter what
// its speed"; the cube's left side is L(v/c) and θ = arcsin(v/c)); the opening of Weisskopf, "The visual appearance of rapidly moving objects" (Physics Today, September 1960).
export const LBL_RHIC_ENERGY_PER_NUCLEON_GEV = 100
export const KRAUS_DICE_SPEED_FRACTIONS = [0.9, 0.95] as const

// γ = 1 ÷ D, the factor by which the lab measures a moving object's length along its motion shortened (Experiment 6).
export function lorentzFactorOf(speed: number): number {
  assertSpeed(speed)
  return 1 / timeDilationFactorFor(speed)
}

// The speed, a fraction of c, of an object whose Lorentz factor is γ: β = √(1 − 1 ÷ γ²).
export function speedFromLorentzFactor(gamma: number): number {
  if (!(Number.isFinite(gamma) && gamma >= 1)) throw new RangeError(`the Lorentz factor must be 1 or more, got ${gamma}`)
  return Math.sqrt((1 - 1 / gamma) * (1 + 1 / gamma))
}

// A nucleon with `kineticGeV` of energy of motion has γ = 1 + (its energy of motion) ÷ (its rest energy). The proton's rest energy is used for a nucleon (a rough figure: a neutron's is 0.14 percent more).
export function lorentzFactorFromKineticGeVPerNucleon(kineticGeV: number): number {
  if (!(Number.isFinite(kineticGeV) && kineticGeV >= 0)) throw new RangeError(`the energy must be zero or more, got ${kineticGeV}`)
  return 1 + (kineticGeV * 1000) / PROTON_REST_ENERGY_MEV
}

// The speed at which the photograph of a cube is widest: β = 1 ÷ √2, where the matching turn is 45 degrees and the photograph is √2 sides wide.
export function widestPhotographSpeed(): number {
  return 1 / Math.SQRT2
}

export interface GuideRotatedMark {
  id: 'sixty' | 'widest' | 'ninety' | 'hornof-sphere' | 'rhic'
  label: string
  speed: number
}
export function guideRotatedMarks(): GuideRotatedMark[] {
  return [
    { id: 'sixty', label: 'The page’s cube (0.6c)', speed: 0.6 },
    { id: 'widest', label: 'The widest photograph (0.707c)', speed: widestPhotographSpeed() },
    { id: 'ninety', label: 'Dice at 0.9c', speed: 0.9 },
    { id: 'hornof-sphere', label: 'The laboratory’s sphere (0.999c)', speed: HORNOF_SPHERE_SPEED_FRACTION },
    { id: 'rhic', label: 'A gold ion at RHIC (100 GeV a nucleon)', speed: speedFromLorentzFactor(lorentzFactorFromKineticGeVPerNucleon(LBL_RHIC_ENERGY_PER_NUCLEON_GEV)) },
  ]
}

// The guide's slider: the Lorentz factor from 1 to 1,000, each step multiplying it by the same amount.
export const GUIDE_GAMMA_SLIDER = { minExponent: 0, maxExponent: 3, step: 0.01, startExponent: Math.log10(1 / 0.8) }
export function guideLorentzFactor(exponent: number): number {
  return 10 ** exponent
}
