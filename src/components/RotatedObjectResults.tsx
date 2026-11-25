import type { CSSProperties, ReactNode } from 'react'
import { runRotatedCube } from '../physics/rotatedObject'
import type { FaceGuess, ShapeGuess } from '../physics/rotatedObject'

// The Results of Experiment 10 (CLAUDE.md §14), rebuilt in the audit of 2026-11-25 from docs/audit/spacetime-geometry/10-draft-wording.md, section 7
// (approved by the owner on 2026-11-25, "all defaults", §28.1). There is no check-up table: the two 1959 papers could not be read, so there is no published
// value to compare with (Question 7). Every number comes from the physics module (`runRotatedCube`). The learner's guesses are shown beside the results as
// guesses only: never "matched" or "right" (the tutor does that).

export const SHAPE_WORDS: Record<ShapeGuess, string> = {
  squashed: 'squashed along its direction of motion',
  same: 'the same as at rest',
  stretched: 'stretched along its direction of motion',
  turned: 'turned, as though the cube were rotated',
}
// Short forms for the tags on the table rows.
const SHAPE_TAG_WORDS: Record<ShapeGuess, string> = { squashed: 'squashed', same: 'the same as at rest', stretched: 'stretched', turned: 'turned' }
export const FACE_WORDS: Record<FaceGuess, string> = { none: 'no other face', leading: 'the leading face', trailing: 'the trailing face' }

const text: CSSProperties = { fontSize: '0.875rem', color: 'var(--text-muted)' }
const cell: CSSProperties = { padding: '0.3rem 1rem 0.3rem 0' }
const tableStyle: CSSProperties = { fontSize: '0.875rem', borderCollapse: 'collapse', marginBottom: '1rem' }

function GuessTag({ n, words }: { n: 1 | 2; words: string }) {
  return (
    <span
      style={{
        marginLeft: '0.5rem',
        padding: '0.05rem 0.4rem',
        fontSize: '0.75rem',
        fontWeight: 'bold',
        color: '#0b1020',
        backgroundColor: '#ffffff',
        border: '2px solid #0b1020',
        borderRadius: '4px',
        whiteSpace: 'nowrap',
      }}
    >
      your guess {n}: {words}
    </span>
  )
}

export interface TableGuesses {
  shape: ShapeGuess
  face: FaceGuess
}

// The table of widths, for one speed. With `guesses` (Part 3) the rows where a guess's answer lives carry a white tag; without them (Part 2) there are none.
export function RotatedObjectTable({ speed, guesses = null }: { speed: number; guesses?: TableGuesses | null }) {
  const result = runRotatedCube(speed)
  const rows: { label: string; rest: string; moving: string; tag?: ReactNode }[] = [
    { label: 'Width along the motion, measured by the lab’s ruler', rest: '1.00', moving: result.measuredWidth.toFixed(2) },
    { label: 'Front face in the photograph', rest: '1.00', moving: result.frontFaceWidth.toFixed(2) },
    {
      label: 'Trailing face in the photograph',
      rest: '0.00',
      moving: result.trailingFaceWidth.toFixed(2),
      tag: guesses ? <GuessTag n={2} words={FACE_WORDS[guesses.face]} /> : undefined,
    },
    {
      label: 'Total width of the photograph',
      rest: result.restPhotographWidth.toFixed(2),
      moving: result.photographWidth.toFixed(2),
      tag: guesses ? <GuessTag n={1} words={SHAPE_TAG_WORDS[guesses.shape]} /> : undefined,
    },
    {
      label: 'Turn angle of the turned cube',
      rest: '0°',
      moving: `${result.turnDegrees.toFixed(1)}°`,
      tag: guesses ? <GuessTag n={1} words={SHAPE_TAG_WORDS[guesses.shape]} /> : undefined,
    },
  ]
  return (
    <div style={{ overflowX: 'auto', maxWidth: '100%' }}>
      <table style={tableStyle}>
        <thead>
          <tr>
            {['', 'The cube at rest', `The cube moving at ${speed}c`].map((h) => (
              <th key={h} style={{ textAlign: 'left', ...cell }}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label}>
              <td style={cell}>
                {row.label}
                {row.tag}
              </td>
              <td style={cell}>{row.rest}</td>
              <td style={cell}>{row.moving}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// The three bullets under the table, for one speed.
export function RotatedObjectBullets({ speed }: { speed: number }) {
  const result = runRotatedCube(speed)
  return (
    <ul style={{ ...text, margin: 0, paddingLeft: '1.25rem' }}>
      <li>
        <strong>The turned cube’s widths.</strong> Its front face is {result.turnedFrontFaceWidth.toFixed(2)} wide and its side face is {result.turnedSideFaceWidth.toFixed(2)} wide.
      </li>
      <li>
        <strong>The leading face.</strong> {result.leadingFaceVisible ? 'It appears in the photograph.' : 'It does not appear in the photograph.'}
      </li>
      <li>
        <strong>The number D.</strong> At {speed}c, D = √(1 − {speed}²) = {result.timeDilationFactor.toFixed(3)}, the same factor that the moving clock of Experiment 3 used.
      </li>
    </ul>
  )
}

interface RotatedObjectResultsProps {
  speed: number
  predictedShape: ShapeGuess
  predictedFace: FaceGuess
}

export function RotatedObjectResults({ speed, predictedShape, predictedFace }: RotatedObjectResultsProps) {
  const result = runRotatedCube(speed)
  const two = (value: number) => value.toFixed(2)
  return (
    <div>
      <p style={{ ...text, marginTop: 0 }}>
        <strong>What you ran.</strong> A cube flew past a camera at {speed}c, and the camera took one photograph at the instant the cube was opposite it.
      </p>
      <p style={text}>
        <strong>Your guesses, shown again.</strong> The photograph would look {SHAPE_WORDS[predictedShape]}; besides the front face, the camera could see {FACE_WORDS[predictedFace]}. Each is tagged in
        white on the table row where its number appears, and drawn on Picture 3 in Part 1. The tags show your guess only. The guesses never changed the tables or the pictures. The tutor, in Part 4,
        goes through each one.
      </p>
      <p style={text}>
        <strong>The numbers.</strong> Every width is in units of the cube’s side at rest, so 1.00 is one full side. “Turned cube” means the cube at rest, turned until it shows the same two widths as
        the moving cube’s photograph.
      </p>
      <RotatedObjectTable speed={speed} guesses={{ shape: predictedShape, face: predictedFace }} />
      <RotatedObjectBullets speed={speed} />

      <div style={{ ...text, marginTop: '1rem' }}>
        <p style={{ margin: '0 0 0.25rem', fontWeight: 'bold' }}>What this table tells us</p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          <li>
            <strong>Width along the motion, measured by the lab’s ruler (1.00 to {two(result.measuredWidth)}).</strong> <em>What it is:</em> how wide the lab’s ruler finds the cube along its motion at one
            lab time. <em>What it means:</em> {two(result.measuredWidth)} of its side at {speed}c, so a cube 100 centimetres long at rest measures {Math.round(result.measuredWidth * 100)} centimetres.{' '}
            <em>Why it matters:</em> it is the contraction of Experiment 6, and it is the measurement the photograph is compared with.
          </li>
          <li>
            <strong>Front face in the photograph (1.00 to {two(result.frontFaceWidth)}).</strong> <em>What it is:</em> the width of the face that points at the camera, as the camera records it.{' '}
            <em>What it means:</em> {two(result.frontFaceWidth)}, the same number as the ruler’s. <em>Why it matters:</em> it shows that the camera and the ruler agree about this face.
          </li>
          <li>
            <strong>Trailing face in the photograph (0.00 to {two(result.trailingFaceWidth)}).</strong> <em>What it is:</em> the width of a second face, the one that points away from the way the cube
            moves. <em>What it means:</em> it is 0.00 for the cube at rest, where only the front face shows, and {two(result.trailingFaceWidth)} at {speed}c. <em>Why it matters:</em> the photograph holds
            more than the front face, so its width is not simply the ruler’s {two(result.measuredWidth)}.
          </li>
          <li>
            <strong>Total width of the photograph (1.00 to {two(result.photographWidth)}).</strong> <em>What it is:</em> the front face and the trailing face added together. <em>What it means:</em>{' '}
            {two(result.frontFaceWidth)} + {two(result.trailingFaceWidth)} = {two(result.photographWidth)} at {speed}c, against 1.00 at rest. <em>Why it matters:</em> it is the width the camera records,
            so a photograph answers a different question from a ruler.
          </li>
          <li>
            <strong>Turn angle of the turned cube (0° to {result.turnDegrees.toFixed(1)}°).</strong> <em>What it is:</em> the angle by which a cube at rest would have to be turned to show the same two widths.{' '}
            <em>What it means:</em> {result.turnDegrees.toFixed(1)}° at {speed}c, and a cube at rest turned by {result.turnDegrees.toFixed(1)}° shows a front face of {two(result.turnedFrontFaceWidth)} and a
            side face of {two(result.turnedSideFaceWidth)}. <em>Why it matters:</em> it ties the photograph to a familiar picture. The cube has not turned. Only its photograph looks as if it had.
          </li>
          <li>
            <strong>How sure these numbers are.</strong> They are this page’s own calculation for a camera very far away, with parallel light lines, an instant shutter and a flat slice. They are checked
            against the specification’s secondary sources (a university course page on “Terrell rotation” and Wikipedia), but the two original 1959 papers have not been read, so no check-up against a
            published value is shown.
          </li>
        </ul>
      </div>
      <p style={{ ...text, fontSize: '0.8125rem', marginTop: '1rem', marginBottom: 0 }}>
        These numbers are for Part 1’s run at {speed}c. Part 2 shows other speeds as trial values for an imagined cube. They do not say that any real cube can fly like that.
      </p>
    </div>
  )
}
