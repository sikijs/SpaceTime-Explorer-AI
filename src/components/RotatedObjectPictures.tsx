import type { CSSProperties } from 'react'
import { faceGuessMarker, frontFaceWidth, runRotatedCube, shapeGuessMarker } from '../physics/rotatedObject'
import type { FaceGuess, ShapeGuess } from '../physics/rotatedObject'

// The three pictures of Experiment 10 (docs/experiments/spacetime-geometry/10-rotated-not-squashed.md), rebuilt in the audit of 2026-11-25 from
// docs/audit/spacetime-geometry/10-draft-wording.md (approved by the owner on 2026-11-25, "all defaults", §28.1). Changes from the earlier pictures:
// the arrows that were near-white are light orange (white means only the learner's guess); the empty boxes in Picture 3 are 1.00 wide (the width of
// the cube at rest, so they do not show the answer); Picture 3 carries the learner's two guesses in white, once the moving cube's photograph is drawn;
// and each picture has the shared `narrow-scroll` class, so that at narrow widths its labels stay readable. Every number drawn comes from the physics
// module (CLAUDE.md §9).

export const SVG_STYLE: CSSProperties = {
  display: 'block',
  width: '100%',
  height: 'auto',
  border: '1px solid var(--border-color, #ccc)',
  borderRadius: '8px',
  overflow: 'hidden',
  backgroundColor: '#0b1020',
}
export const TEXT_COLOR = '#e2e8f0'
export const MUTED_COLOR = '#94a3b8'
export const LAB_COLOR = '#38bdf8'
export const LIGHT_COLOR = '#c4b5fd'
export const PHOTO_COLOR = '#facc15'
// The arrows that show a motion or a distance (the cube's direction, how far the cube moved, how much farther the back corners are). White is kept for
// the learner's guess.
export const ARROW_COLOR = '#fb923c'
export const GUESS_COLOR = '#ffffff'
export const HALO: CSSProperties = { paintOrder: 'stroke', stroke: '#0b1020', strokeWidth: 3 }

export const VIEW_WIDTH = 650
export const CENTER_X = 325
// The cube's side at rest, in drawing units. Every picture uses this scale.
export const SIDE = 150

function PictureTitle({ children, color }: { children: string; color: string }) {
  return (
    <text x="14" y="26" fill={color} fontSize="18" fontWeight="bold" style={HALO}>
      {children}
    </text>
  )
}

// A camera drawn at the bottom of Pictures 1 and 2.
export function Camera({ y }: { y: number }) {
  return (
    <g>
      <rect x={CENTER_X - 28} y={y - 58} width="56" height="30" rx="5" fill="#334155" stroke={TEXT_COLOR} strokeWidth="2" />
      <circle cx={CENTER_X} cy={y - 43} r="8" fill="#0b1020" stroke={TEXT_COLOR} strokeWidth="2" />
      <text x={CENTER_X} y={y - 8} fill={TEXT_COLOR} fontSize="15" textAnchor="middle" style={HALO}>
        camera (very far away, below the bottom of this picture)
      </text>
    </g>
  )
}

// Picture 1: the cube from above at the instant of the photograph, as the lab measures it. Motion is to the right, and the camera is far
// away below the picture. The cube at rest is a faint dashed square for comparison; the solid rectangle is the contracted cube, drawn
// about the same centre.
export function LabMeasuredPicture({ speed, offset }: { speed: number; offset: number }) {
  const width = SIDE * frontFaceWidth(speed)
  const left = CENTER_X - width / 2
  const right = CENTER_X + width / 2
  const top = 175
  const bottom = top + SIDE
  const restLeft = CENTER_X - SIDE / 2
  const height = 475
  const sideLabelRight = Math.max(right, restLeft + SIDE) + 10
  const sideLabelLeft = Math.min(left, restLeft) - 10
  return (
    <svg className="narrow-scroll" viewBox={`0 0 ${VIEW_WIDTH} ${height}`} style={SVG_STYLE} role="img" aria-label="The cube as the lab measures it, seen from above">
      <PictureTitle color={LAB_COLOR}>Picture 1: the cube as the lab’s ruler measures it</PictureTitle>
      <line x1="16" y1="52" x2="46" y2="52" stroke={MUTED_COLOR} strokeWidth="2" strokeDasharray="6 5" />
      <text x="54" y="57" fill={MUTED_COLOR} fontSize="14" style={HALO}>
        dashed outline: the cube when it is not moving
      </text>
      <line x1="16" y1="76" x2="46" y2="76" stroke={LAB_COLOR} strokeWidth="3" />
      <text x="54" y="81" fill={LAB_COLOR} fontSize="14" style={HALO}>
        solid blue: the cube while it moves, as the ruler measures it
      </text>
      <text x="16" y="104" fill={TEXT_COLOR} fontSize="14" style={HALO}>
        This picture is a map from above, like a floor plan.
      </text>
      <text x="16" y="120" fill={TEXT_COLOR} fontSize="14" style={HALO}>
        Up in the picture means farther from the camera, not higher in the air.
      </text>
      <line x1={CENTER_X - 60} y1={136} x2={CENTER_X + 60} y2={136} stroke={ARROW_COLOR} strokeWidth="2" />
      <polygon points={`${CENTER_X + 60},136 ${CENTER_X + 50},131 ${CENTER_X + 50},141`} fill={ARROW_COLOR} />
      <text x={CENTER_X + 70} y={141} fill={ARROW_COLOR} fontSize="14" style={HALO}>
        the cube moves this way
      </text>
      <rect x={restLeft} y={top} width={SIDE} height={SIDE} fill="none" stroke={MUTED_COLOR} strokeWidth="2" strokeDasharray="6 5" />
      <rect x={left + offset} y={top} width={width} height={SIDE} fill="rgba(56,189,248,0.25)" stroke={LAB_COLOR} strokeWidth="3" />
      <text x={CENTER_X} y={top - 10} fill={TEXT_COLOR} fontSize="14" textAnchor="middle" style={HALO}>
        back face (the side of the square farthest from the camera)
      </text>
      <text x={CENTER_X} y={bottom + 20} fill={TEXT_COLOR} fontSize="14" textAnchor="middle" style={HALO}>
        front face (the side of the square nearest the camera)
      </text>
      <text x={sideLabelRight} y={top + SIDE / 2 - 4} fill={TEXT_COLOR} fontSize="14" style={HALO}>
        leading face
      </text>
      <text x={sideLabelRight} y={top + SIDE / 2 + 14} fill={MUTED_COLOR} fontSize="13" style={HALO}>
        (the side facing
      </text>
      <text x={sideLabelRight} y={top + SIDE / 2 + 30} fill={MUTED_COLOR} fontSize="13" style={HALO}>
        the way it moves)
      </text>
      <text x={sideLabelLeft} y={top + SIDE / 2 - 4} fill={TEXT_COLOR} fontSize="14" textAnchor="end" style={HALO}>
        trailing face
      </text>
      <text x={sideLabelLeft} y={top + SIDE / 2 + 14} fill={MUTED_COLOR} fontSize="13" textAnchor="end" style={HALO}>
        (the side facing
      </text>
      <text x={sideLabelLeft} y={top + SIDE / 2 + 30} fill={MUTED_COLOR} fontSize="13" textAnchor="end" style={HALO}>
        away from the way it moves)
      </text>
      {[-1, 0, 1].map((k) => (
        <g key={k}>
          <line x1={CENTER_X + k * 60} y1={bottom + 38} x2={CENTER_X + k * 60} y2={height - 70} stroke={LIGHT_COLOR} strokeWidth="1.5" strokeDasharray="5 4" />
          <polygon
            points={`${CENTER_X + k * 60},${height - 62} ${CENTER_X + k * 60 - 5},${height - 72} ${CENTER_X + k * 60 + 5},${height - 72}`}
            fill={LIGHT_COLOR}
          />
        </g>
      ))}
      <text x={CENTER_X + 90} y={bottom + 70} fill={LIGHT_COLOR} fontSize="14" style={HALO}>
        light going to the camera
      </text>
      <Camera y={height} />
    </svg>
  )
}

// Picture 2: the same view, with where each corner was when the light now reaching the camera left it. The front corners did not move
// in that time. The back corners' light left earlier by one side's light travel time, when they were farther back by β × side.
export function LightPicture({ speed }: { speed: number }) {
  const result = runRotatedCube(speed)
  const width = SIDE * result.measuredWidth
  const left = CENTER_X - width / 2
  const top = 90
  const bottom = top + SIDE
  const height = 400
  const xOf = (labUnits: number) => left + SIDE * labUnits
  const back = result.corners.filter((corner) => corner.depth > 0)
  const front = result.corners.filter((corner) => corner.depth === 0)
  const lag = result.trailingFaceWidth // how far the cube moved while the extra light travelled: β × side, from the physics module
  const legendX = 440
  return (
    <svg className="narrow-scroll" viewBox={`0 0 ${VIEW_WIDTH} ${height}`} style={SVG_STYLE} role="img" aria-label="Where each corner was when the light now reaching the camera left it">
      <PictureTitle color={LIGHT_COLOR}>Picture 2: where the light that reaches the camera came from</PictureTitle>
      <rect x={left} y={top} width={width} height={SIDE} fill="rgba(56,189,248,0.12)" stroke={LAB_COLOR} strokeWidth="2" />
      {front.map((corner) => (
        <g key={corner.name}>
          <line x1={xOf(corner.imageX)} y1={bottom} x2={xOf(corner.imageX)} y2={height - 70} stroke={LIGHT_COLOR} strokeWidth="2" />
          <circle cx={xOf(corner.imageX)} cy={bottom} r="5" fill={LIGHT_COLOR} />
        </g>
      ))}
      {back.map((corner) => (
        <g key={corner.name}>
          <line x1={xOf(corner.imageX)} y1={top} x2={xOf(corner.imageX)} y2={height - 70} stroke={LIGHT_COLOR} strokeWidth="2" />
          <circle cx={xOf(corner.imageX)} cy={top} r="6" fill="none" stroke={LIGHT_COLOR} strokeWidth="2" strokeDasharray="3 2" />
          <circle cx={xOf(corner.labX)} cy={top} r="5" fill={LAB_COLOR} />
          <line x1={xOf(corner.labX)} y1={top - 10} x2={xOf(corner.imageX) + 6} y2={top - 10} stroke={ARROW_COLOR} strokeWidth="1.5" />
          <polygon points={`${xOf(corner.imageX) + 6},${top - 10} ${xOf(corner.imageX) + 14},${top - 14} ${xOf(corner.imageX) + 14},${top - 6}`} fill={ARROW_COLOR} />
          <text x={(xOf(corner.labX) + xOf(corner.imageX)) / 2} y={top - 16} fill={ARROW_COLOR} fontSize="13" textAnchor="middle" style={HALO}>
            {lag.toFixed(2)}
          </text>
        </g>
      ))}
      <line x1="30" y1={top} x2="30" y2={bottom} stroke={ARROW_COLOR} strokeWidth="2" />
      <polygon points={`30,${top} 25,${top + 10} 35,${top + 10}`} fill={ARROW_COLOR} />
      <polygon points={`30,${bottom} 25,${bottom - 10} 35,${bottom - 10}`} fill={ARROW_COLOR} />
      <text x="40" y={top + SIDE / 2 + 5} fill={ARROW_COLOR} fontSize="14" style={HALO}>
        1.00
      </text>
      <rect x={legendX - 8} y="100" width="16" height="12" fill="rgba(56,189,248,0.12)" stroke={LAB_COLOR} strokeWidth="2" />
      <text x={legendX + 14} y="111" fill={TEXT_COLOR} fontSize="13" style={HALO}>
        the cube now (as in Picture 1)
      </text>
      <circle cx={legendX} cy="136" r="5" fill={LAB_COLOR} />
      <text x={legendX + 14} y="141" fill={TEXT_COLOR} fontSize="13" style={HALO}>
        back corner now
      </text>
      <circle cx={legendX} cy="166" r="6" fill="none" stroke={LIGHT_COLOR} strokeWidth="2" strokeDasharray="3 2" />
      <text x={legendX + 14} y="171" fill={TEXT_COLOR} fontSize="13" style={HALO}>
        back corner when its
      </text>
      <text x={legendX + 14} y="187" fill={TEXT_COLOR} fontSize="13" style={HALO}>
        light left
      </text>
      <line x1={legendX - 8} y1="212" x2={legendX + 8} y2="212" stroke={ARROW_COLOR} strokeWidth="1.5" />
      <text x={legendX + 14} y="217" fill={TEXT_COLOR} fontSize="13" style={HALO}>
        arrow and number: how far
      </text>
      <text x={legendX + 14} y="233" fill={TEXT_COLOR} fontSize="13" style={HALO}>
        the cube moved in between
      </text>
      <text x={legendX + 14} y="249" fill={MUTED_COLOR} fontSize="13" style={HALO}>
        (in cube sides)
      </text>
      <line x1={legendX - 8} y1="274" x2={legendX + 8} y2="274" stroke={LIGHT_COLOR} strokeWidth="2" />
      <text x={legendX + 14} y="279" fill={TEXT_COLOR} fontSize="13" style={HALO}>
        light from a corner,
      </text>
      <text x={legendX + 14} y="295" fill={TEXT_COLOR} fontSize="13" style={HALO}>
        going to the camera
      </text>
      <line x1={legendX} y1="312" x2={legendX} y2="334" stroke={ARROW_COLOR} strokeWidth="2" />
      <polygon points={`${legendX},312 ${legendX - 4},320 ${legendX + 4},320`} fill={ARROW_COLOR} />
      <polygon points={`${legendX},334 ${legendX - 4},326 ${legendX + 4},326`} fill={ARROW_COLOR} />
      <text x={legendX + 14} y="319" fill={TEXT_COLOR} fontSize="13" style={HALO}>
        double arrow on the left:
      </text>
      <text x={legendX + 14} y="335" fill={TEXT_COLOR} fontSize="13" style={HALO}>
        the back corners are 1.00
      </text>
      <text x={legendX + 14} y="351" fill={TEXT_COLOR} fontSize="13" style={HALO}>
        (one cube side) farther
      </text>
      <text x={legendX + 14} y="367" fill={TEXT_COLOR} fontSize="13" style={HALO}>
        from the camera
      </text>
      <Camera y={height} />
    </svg>
  )
}

// A picture whose contents appear only after the run (a later step), so the answer to the predictions is not shown in advance (§12).
export function HeldPicture({ title, color, note, height }: { title: string; color: string; note: string; height: number }) {
  return (
    <svg className="narrow-scroll" viewBox={`0 0 ${VIEW_WIDTH} ${height}`} style={SVG_STYLE} role="img" aria-label={title}>
      <PictureTitle color={color}>{title}</PictureTitle>
      <rect x="40" y="46" width={VIEW_WIDTH - 80} height={height - 70} rx="8" fill="none" stroke={MUTED_COLOR} strokeWidth="2" strokeDasharray="8 6" />
      <text x={CENTER_X} y={46 + (height - 70) / 2 + 5} fill={MUTED_COLOR} fontSize="16" textAnchor="middle" style={HALO}>
        {note}
      </text>
    </svg>
  )
}

// A photograph drawn as faces side by side, trailing (or side) face on the left, darker, then the front face. Every width is written on
// it, so the picture never relies on shade alone.
function Photograph({ x, y, sideWidth, frontWidth, sideName, label, total }: { x: number; y: number; sideWidth: number; frontWidth: number; sideName: string; label: string[]; total?: number }) {
  const sideW = SIDE * sideWidth
  const frontW = SIDE * frontWidth
  const lines = total === undefined ? label : [...label, `total width ${total.toFixed(2)}`]
  return (
    <g>
      {sideWidth > 0 && (
        <g>
          <rect x={x} y={y} width={sideW} height={SIDE} fill="rgba(250,204,21,0.45)" stroke={PHOTO_COLOR} strokeWidth="3" />
          <text x={x + sideW / 2} y={y + SIDE / 2 + 6} fill={TEXT_COLOR} fontSize="16" textAnchor="middle" style={HALO}>
            {sideWidth.toFixed(2)}
          </text>
          <text x={x + sideW - 4} y={y - 8} fill={TEXT_COLOR} fontSize="13" textAnchor="end" style={HALO}>
            {sideName}
          </text>
        </g>
      )}
      <rect x={x + sideW} y={y} width={frontW} height={SIDE} fill="rgba(250,204,21,0.2)" stroke={PHOTO_COLOR} strokeWidth="3" />
      <text x={x + sideW + frontW / 2} y={y + SIDE / 2 + 6} fill={TEXT_COLOR} fontSize="16" textAnchor="middle" style={HALO}>
        {frontWidth.toFixed(2)}
      </text>
      <text x={x + sideW + 4} y={y - 8} fill={TEXT_COLOR} fontSize="13" style={HALO}>
        front face
      </text>
      {lines.map((line, index) => (
        <text key={line} x={x} y={y + SIDE + 22 + index * 18} fill={index === 0 ? TEXT_COLOR : MUTED_COLOR} fontSize="14" style={HALO}>
          {line}
        </text>
      ))}
    </g>
  )
}

// The cube at rest, turned by `degrees`, seen from above with the camera below, so the learner can see what "turned" means. The turn is
// the one that brings the left (trailing) side toward the camera, which is the side that shows in the moving cube's photograph. The
// front and side edges are the two the camera can see; the other two edges face away from it. The dashed square is the cube before it
// is turned.
function TurnedCubeTopView({ cx, cy, degrees }: { cx: number; cy: number; degrees: number }) {
  const radians = (degrees * Math.PI) / 180
  const c = Math.cos(radians)
  const s = Math.sin(radians)
  const h = SIDE / 2
  // Turn a point (x, y) of the cube at rest by -θ (screen coordinates, y down), about the centre.
  const turn = (x: number, y: number) => ({ x: cx + x * c + y * s, y: cy - x * s + y * c })
  const bottomLeft = turn(-h, h)
  const bottomRight = turn(h, h)
  const topRight = turn(h, -h)
  const topLeft = turn(-h, -h)
  const edge = (a: { x: number; y: number }, b: { x: number; y: number }, color: string, dashed: boolean) => (
    <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={color} strokeWidth={dashed ? 2 : 4} strokeDasharray={dashed ? '6 5' : undefined} />
  )
  const label = (a: { x: number; y: number }, b: { x: number; y: number }, nx: number, ny: number, text: string, color: string) => {
    const x = (a.x + b.x) / 2 + nx * 16
    const y = (a.y + b.y) / 2 + ny * 16 + 4
    return (
      <text x={x} y={y} fill={color} fontSize="13" textAnchor={nx > 0.3 ? 'start' : nx < -0.3 ? 'end' : 'middle'} style={HALO}>
        {text}
      </text>
    )
  }
  return (
    <g>
      <rect x={cx - h} y={cy - h} width={SIDE} height={SIDE} fill="none" stroke={MUTED_COLOR} strokeWidth="1.5" strokeDasharray="3 4" opacity="0.6" />
      <polygon
        points={[bottomLeft, bottomRight, topRight, topLeft].map((point) => `${point.x},${point.y}`).join(' ')}
        fill="rgba(250,204,21,0.1)"
      />
      {edge(topLeft, topRight, MUTED_COLOR, true)}
      {edge(bottomRight, topRight, MUTED_COLOR, true)}
      {edge(topLeft, bottomLeft, '#b8860b', false)}
      {edge(bottomLeft, bottomRight, PHOTO_COLOR, false)}
      {label(bottomLeft, bottomRight, s, c, 'front', TEXT_COLOR)}
      {label(topLeft, bottomLeft, -c, s, 'side', TEXT_COLOR)}
      {label(topLeft, topRight, -s, -c, 'back (hidden)', MUTED_COLOR)}
      {label(bottomRight, topRight, c, -s, 'leading', MUTED_COLOR)}
    </g>
  )
}

export interface PhotoGuesses {
  shape: ShapeGuess
  face: FaceGuess
}

const SHAPE_BOX_WORDS: Record<ShapeGuess, string> = { squashed: 'squashed', same: 'same as at rest', stretched: 'stretched', turned: 'turned' }
const FACE_BOX_WORDS: Record<FaceGuess, string> = { none: 'front face only', leading: 'the leading face', trailing: 'the trailing face' }

// The space above the photographs that holds the guess boxes and their marks (drawn only when the learner's two guesses are given).
const GUESS_AREA = 150
const GUESS_BOX_WIDTH = 250
const GUESS_BOX_HEIGHT = 40

// A small white arrowhead at (x, y) pointing in the direction `dir` (1 right, −1 left).
function sideHead(x: number, y: number, dir: 1 | -1) {
  return <polygon points={`${x},${y} ${x - dir * 9},${y - 5} ${x - dir * 9},${y + 5}`} fill={GUESS_COLOR} stroke="#0b1020" strokeWidth="1" />
}

// The mark for the shape guess, centred at (cx, y). A kind of mark, never a size: it is the same for every speed and does not show a width or an angle.
function ShapeMark({ kind, cx, y }: { kind: ReturnType<typeof shapeGuessMarker>; cx: number; y: number }) {
  const stroke = { stroke: GUESS_COLOR, strokeWidth: 3 }
  if (kind === 'in')
    return (
      <g>
        <line x1={cx - 40} y1={y} x2={cx - 14} y2={y} {...stroke} />
        {sideHead(cx - 8, y, 1)}
        <line x1={cx + 40} y1={y} x2={cx + 14} y2={y} {...stroke} />
        {sideHead(cx + 8, y, -1)}
      </g>
    )
  if (kind === 'out')
    return (
      <g>
        <line x1={cx - 14} y1={y} x2={cx - 38} y2={y} {...stroke} />
        {sideHead(cx - 44, y, -1)}
        <line x1={cx + 14} y1={y} x2={cx + 38} y2={y} {...stroke} />
        {sideHead(cx + 44, y, 1)}
      </g>
    )
  if (kind === 'curved')
    return (
      <g>
        <path d={`M ${cx - 32} ${y + 10} Q ${cx} ${y - 24} ${cx + 26} ${y + 4}`} fill="none" {...stroke} />
        <polygon points={`${cx + 34},${y + 12} ${cx + 20},${y + 2} ${cx + 30},${y - 6}`} fill={GUESS_COLOR} stroke="#0b1020" strokeWidth="1" />
      </g>
    )
  return (
    <g>
      <line x1={cx - 30} y1={y} x2={cx + 30} y2={y} {...stroke} />
      {sideHead(cx - 38, y, -1)}
      {sideHead(cx + 38, y, 1)}
      <line x1={cx} y1={y - 12} x2={cx} y2={y + 12} {...stroke} />
    </g>
  )
}

// The mark for the face guess: a white pointer above the photograph's left edge (the trailing side) or right edge (the leading side), or a short bar
// over the front face ("front face only"). Fixed in size.
function FaceMark({ place, x, y }: { place: ReturnType<typeof faceGuessMarker>; x: number; y: number }) {
  if (place === 'front-only')
    return (
      <g>
        <line x1={x - 24} y1={y + 8} x2={x + 24} y2={y + 8} stroke={GUESS_COLOR} strokeWidth="3" />
        <line x1={x - 24} y1={y + 2} x2={x - 24} y2={y + 14} stroke={GUESS_COLOR} strokeWidth="3" />
        <line x1={x + 24} y1={y + 2} x2={x + 24} y2={y + 14} stroke={GUESS_COLOR} strokeWidth="3" />
      </g>
    )
  return <polygon points={`${x - 10},${y - 4} ${x + 10},${y - 4} ${x},${y + 16}`} fill={GUESS_COLOR} stroke="#0b1020" strokeWidth="1.5" />
}

// Picture 3: the cube at rest is always shown (the reference). The moving cube's photograph appears once it is assembled, and the cube at
// rest turned by the matching angle after that. The two guesses (when given) are drawn above the moving photograph once it is drawn.
export function PhotographsPicture({ speed, showMoving, showTurned, guesses = null }: { speed: number; showMoving: boolean; showTurned: boolean; guesses?: PhotoGuesses | null }) {
  const result = runRotatedCube(speed)
  const area = guesses ? GUESS_AREA : 0
  const height = 580 + area
  const rowOne = 72 + area
  const rowTwo = 325 + area
  const left = 40
  const right = 330
  const photoLeft = right
  const photoRight = right + SIDE * result.photographWidth
  const photoCenter = (photoLeft + photoRight) / 2
  const frontCenter = right + SIDE * result.trailingFaceWidth + (SIDE * result.frontFaceWidth) / 2
  const shapeY = rowOne - 92
  const faceY = rowOne - 38
  const facePlace = guesses ? faceGuessMarker(guesses.face) : 'front-only'
  const faceX = facePlace === 'left-edge' ? photoLeft : facePlace === 'right-edge' ? photoRight : frontCenter
  const box1Left = 340
  const box2Left = 14
  return (
    <svg className="narrow-scroll" viewBox={`0 0 ${VIEW_WIDTH} ${height}`} style={SVG_STYLE} role="img" aria-label="The photographs: the cube at rest, the moving cube, and the cube at rest turned">
      <PictureTitle color={PHOTO_COLOR}>Picture 3: the photographs</PictureTitle>
      <Photograph x={left} y={rowOne} sideWidth={0} frontWidth={1} sideName="" label={[`photograph of the cube`, `at rest (the reference)`]} />
      {showMoving ? (
        <Photograph x={right} y={rowOne} sideWidth={result.trailingFaceWidth} frontWidth={result.frontFaceWidth} sideName="trailing face" label={[`photograph of the cube`, `moving at ${speed}c`]} total={result.photographWidth} />
      ) : (
        <g>
          <rect x={right} y={rowOne} width={SIDE * 1} height={SIDE} fill="none" stroke={MUTED_COLOR} strokeWidth="2" strokeDasharray="8 6" />
          <text x={right + SIDE * 0.5} y={rowOne + SIDE / 2 + 5} fill={MUTED_COLOR} fontSize="13" textAnchor="middle" style={HALO}>
            appears during the run
          </text>
          <text x={right + SIDE * 0.5} y={rowOne + SIDE + 22} fill={TEXT_COLOR} fontSize="15" textAnchor="middle" style={HALO}>
            photograph of the moving cube
          </text>
        </g>
      )}
      {guesses && showMoving && (
        <g>
          {/* Guess 1: the shape. The box sits above the photograph, joined to its mark by a short line. */}
          <line x1={photoCenter} y1={44 + GUESS_BOX_HEIGHT} x2={photoCenter} y2={shapeY - 16} stroke={GUESS_COLOR} strokeWidth="2" />
          <rect x={box1Left} y={44} width={GUESS_BOX_WIDTH} height={GUESS_BOX_HEIGHT} rx="4" fill="#0b1020" stroke={GUESS_COLOR} strokeWidth="2.5" />
          <text x={box1Left + 10} y={44 + 17} fill={GUESS_COLOR} fontSize="16" fontWeight="bold">
            YOUR GUESS 1
          </text>
          <text x={box1Left + 10} y={44 + 34} fill={GUESS_COLOR} fontSize="13">
            the photograph: {SHAPE_BOX_WORDS[guesses.shape]}
          </text>
          <ShapeMark kind={shapeGuessMarker(guesses.shape)} cx={photoCenter} y={shapeY} />
          {/* Guess 2: the other face. The box sits at the left, joined by a line that runs along and then down to its mark. */}
          <polyline
            points={`${box2Left + GUESS_BOX_WIDTH},${44 + GUESS_BOX_HEIGHT / 2} ${box2Left + GUESS_BOX_WIDTH + 16},${44 + GUESS_BOX_HEIGHT / 2} ${box2Left + GUESS_BOX_WIDTH + 16},${faceY - 20} ${faceX},${faceY - 20} ${faceX},${faceY - 4}`}
            fill="none"
            stroke={GUESS_COLOR}
            strokeWidth="2"
          />
          <rect x={box2Left} y={44} width={GUESS_BOX_WIDTH} height={GUESS_BOX_HEIGHT} rx="4" fill="#0b1020" stroke={GUESS_COLOR} strokeWidth="2.5" />
          <text x={box2Left + 10} y={44 + 17} fill={GUESS_COLOR} fontSize="16" fontWeight="bold">
            YOUR GUESS 2
          </text>
          <text x={box2Left + 10} y={44 + 34} fill={GUESS_COLOR} fontSize="13">
            the other face: {FACE_BOX_WORDS[guesses.face]}
          </text>
          <FaceMark place={facePlace} x={faceX} y={faceY} />
        </g>
      )}
      {showTurned ? (
        <g>
          <Photograph x={right} y={rowTwo} sideWidth={result.turnedSideFaceWidth} frontWidth={result.turnedFrontFaceWidth} sideName="side face" label={[`photograph of the cube at rest,`, `turned by ${result.turnDegrees.toFixed(1)}°`]} />
          <TurnedCubeTopView cx={left + 140} cy={rowTwo + SIDE / 2 + 5} degrees={result.turnDegrees} />
          <text x={left + 140} y={rowTwo + SIDE + 55} fill={TEXT_COLOR} fontSize="14" textAnchor="middle" style={HALO}>
            the same cube at rest, seen from above,
          </text>
          <text x={left + 140} y={rowTwo + SIDE + 73} fill={TEXT_COLOR} fontSize="14" textAnchor="middle" style={HALO}>
            turned by {result.turnDegrees.toFixed(1)}°, with the camera below
          </text>
          <text x={right} y={rowTwo + SIDE + 62} fill={PHOTO_COLOR} fontSize="16" fontWeight="bold" style={HALO}>
            Same two widths
          </text>
          <text x={right} y={rowTwo + SIDE + 80} fill={MUTED_COLOR} fontSize="14" style={HALO}>
            as the moving cube’s photograph above
          </text>
        </g>
      ) : (
        <g>
          <rect x={right} y={rowTwo} width={SIDE * 1} height={SIDE} fill="none" stroke={MUTED_COLOR} strokeWidth="2" strokeDasharray="8 6" />
          <text x={right + SIDE * 0.5} y={rowTwo + SIDE / 2 + 5} fill={MUTED_COLOR} fontSize="13" textAnchor="middle" style={HALO}>
            appears at the end of the run
          </text>
          <text x={right + SIDE * 0.5} y={rowTwo + SIDE + 22} fill={TEXT_COLOR} fontSize="15" textAnchor="middle" style={HALO}>
            a comparison photograph
          </text>
        </g>
      )}
    </svg>
  )
}
