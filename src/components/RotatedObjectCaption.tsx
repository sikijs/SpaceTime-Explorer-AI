import type { CSSProperties } from 'react'
import { frontFaceWidth, runRotatedCube } from '../physics/rotatedObject'

// The captions of Experiment 10 (CLAUDE.md §14), rebuilt in the audit of 2026-11-25 from docs/audit/spacetime-geometry/10-draft-wording.md, section 5
// (approved by the owner on 2026-11-25, "all defaults", §28.1). Each guide sits under its picture. The parts of Picture 3's guide that explain the moving
// cube's photograph appear when that photograph is drawn (“The photograph is assembled”), and the parts that explain the comparison appear when it is drawn (“The comparison”), so that
// nothing is explained before it is shown (§12). Every number comes from the physics module (CLAUDE.md §9).

export const CAPTION_STYLE: CSSProperties = {
  fontSize: '0.875rem',
  color: 'var(--text-muted)',
  padding: '0.75rem 1rem',
  border: '1px solid var(--border-color, #ccc)',
  borderRadius: '8px',
}

export interface CaptionStage {
  showLight: boolean
  showMoving: boolean
  showTurned: boolean
}

export function CaptionOpening() {
  return (
    <div style={CAPTION_STYLE}>
      <strong>How to read this diagram</strong>
      <p style={{ margin: '0.5rem 0' }}>
        <strong>The idea behind the pictures.</strong> There are three pictures. They all show the same cube at the same moment, in three different ways, and you read them from the top. Picture 1 is
        what a ruler would find. Picture 2 shows where the light that reaches the camera came from. Picture 3 is the photograph itself. Under each picture is a short guide to every label in it.
      </p>
      <p style={{ margin: '0.5rem 0' }}>
        <strong>Who is looking.</strong> The <em>lab</em> is the room that the camera and the ruler belong to. It is not moving, and the cube moves past it. “At the instant of the photograph” means
        the moment the cube is exactly opposite the camera and the shutter opens.
      </p>
      <p style={{ margin: '0.5rem 0 0' }}>
        <strong>The units.</strong> Every width is written as a fraction of the cube’s side at rest, so 1.00 means one full side. All the pictures use the same scale. For example, if the cube’s side at
        rest were 100 centimetres, then 0.60 would mean 60 centimetres.
      </p>
      <p style={{ margin: '0.5rem 0 0' }}>
        <strong>The colors.</strong> White is used only for your guesses. Orange arrows show a motion or a distance. Blue is what the lab measures, purple is light, and yellow is the photograph.
      </p>
    </div>
  )
}

export function GuideOne({ speed }: { speed: number }) {
  return (
    <div style={CAPTION_STYLE}>
      <strong>Guide to Picture 1: the cube as the lab’s ruler measures it</strong>
      <p style={{ margin: '0.5rem 0' }}>
        <strong>Whose view it is:</strong> the lab’s. Imagine freezing time in the lab at the instant of the photograph, and laying a ruler along the cube. This picture is a map from above. Imagine looking straight down at the cube from the ceiling, like a floor plan. The cube is then a flat
        square or rectangle. Up in the picture means farther from the camera, not higher in the air. It is on screen from the start. While “The cube flies past the camera” is shown, the cube slides in from the left until it sits opposite the camera.
      </p>
      <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
        <li><strong>“dashed outline: the cube when it is not moving”</strong> is the cube at rest, as a dashed grey square. It is there to compare with.</li>
        <li>
          <strong>“solid blue: the cube while it moves, as the ruler measures it”</strong> is the blue rectangle. Compare its width with the dashed square’s. A ruler finds a moving cube shorter along
          its motion (Experiment 6). For example, at {speed}c the ruler finds {frontFaceWidth(speed).toFixed(2)} of the side, which is {Math.round(frontFaceWidth(speed) * 100)} centimetres for a cube that is
          100 centimetres at rest. Its depth, toward the camera, does not change.
          <div style={{ marginTop: '0.35rem' }}>
            <em>The calculation, step by step</em> (the factor <em>D</em> from Experiment 3, which is the same factor as in Experiment 6):
          </div>
          <ol style={{ margin: '0.25rem 0 0', paddingLeft: '1.25rem' }}>
            <li>Square the speed: {speed} × {speed} = {(speed * speed).toFixed(2)}.</li>
            <li>Take that away from 1: 1 − {(speed * speed).toFixed(2)} = {(1 - speed * speed).toFixed(2)}.</li>
            <li>Take the square root: √{(1 - speed * speed).toFixed(2)} = {frontFaceWidth(speed).toFixed(2)}. This is <em>D</em>.</li>
            <li>
              Multiply the cube’s length at rest by <em>D</em>: 100 cm × {frontFaceWidth(speed).toFixed(2)} = {Math.round(frontFaceWidth(speed) * 100)} cm.
            </li>
          </ol>
        </li>
        <li><strong>“This picture is a map from above, like a floor plan. Up in the picture means farther from the camera, not higher in the air.”</strong> tells you the viewpoint. Imagine looking straight down at the cube from the ceiling: it is then a flat square or rectangle, and “top” in the picture means farther from the camera.</li>
        <li><strong>“the cube moves this way”</strong> is the orange arrow. It shows the direction the cube travels.</li>
        <li><strong>“back face”</strong> is the side of the square at the top of the picture, the side farthest from the camera. <strong>“front face”</strong> is the side at the bottom, nearest the camera.</li>
        <li><strong>“leading face”</strong> is the right side, the one that points the way the cube moves. <strong>“trailing face”</strong> is the left side, the one that points the opposite way. These two sides are the same distance from the camera.</li>
        <li><strong>“light going to the camera”</strong> are the purple dashed arrows. They show the direction the light travels, from the cube down to the camera.</li>
        <li><strong>“camera”</strong> is the camera. It is very far away, far below the bottom of the picture, so the drawing only shows its direction.</li>
      </ul>
    </div>
  )
}

export function GuideTwo({ speed }: { speed: number }) {
  return (
    <div style={CAPTION_STYLE}>
      <strong>Guide to Picture 2: where the light that reaches the camera came from</strong>
      <p style={{ margin: '0.5rem 0' }}>
        <strong>The idea.</strong> The camera records the light that reaches it <em>now</em>. But light takes time to travel, so that light left the cube a little while ago. Think of light as a letter in
        the post. A letter that reaches you today was posted a few days ago, from where the sender was <em>then</em>. If the sender has moved house since, today’s address is not the place the letter
        was posted from. A letter with a longer way to travel was posted earlier. Picture 2 asks, for each corner of the cube: where was the corner when the light now reaching the camera was “posted”?
        It is empty until “Where the light left from” is shown during the run.
      </p>
      <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
        <li><strong>“the cube now (as in Picture 1)”</strong> is the faint blue rectangle. It is the cube at the instant of the photograph, the same rectangle as in Picture 1.</li>
        <li><strong>“light from a corner, going to the camera”</strong> are the purple lines. Each line is the light from one corner of the cube, going straight down to the camera. They are parallel because the camera is very far away.</li>
        <li>
          <strong>“double arrow on the left: the back corners are 1.00 (one cube side) farther from the camera”</strong> goes with the orange double-headed arrow on the left, which has 1.00 written beside
          it. The top corners (the back corners) are one full side of the cube farther from the camera than the bottom corners (the front corners). So the light from a back corner had one side more to
          travel, and it left earlier. The front corners have no extra distance, so we use them as the reference: their purple lines simply start on the corners.
        </li>
        <li><strong>“back corner now”</strong> is a filled blue dot. It marks where a back corner is at the instant of the photograph, the same place as in Picture 1.</li>
        <li>
          <strong>“back corner when its light left”</strong> is a dashed purple circle. It marks where that back corner was when it sent out the light that is reaching the camera now. The purple line of
          that corner starts from this circle, because that is where the light began its trip. (In the letter example: the dot is today’s address and the circle is the place the letter was posted from.)
        </li>
        <li>
          <strong>“arrow and number: how far the cube moved in between”</strong> is the short orange arrow and the number above it. The arrow goes from the dot to the circle, and the number is the
          distance between them, in cube sides. This is how far the cube travelled while the light went the extra distance.
        </li>
      </ul>
      <p style={{ margin: '0.5rem 0 0' }}>
        <strong>Example with real numbers.</strong> At <strong>{speed}c</strong>, the light from a back corner took one side’s worth of light travel time longer to arrive. In that time the cube moves{' '}
        {speed.toFixed(2)} of its side (for a cube that is 100 centimetres at rest, {Math.round(speed * 100)} centimetres). That is the number above the arrow, and it is the distance between each dot and
        its circle.
      </p>
    </div>
  )
}

export function GuideThree({ speed, stage, withGuesses }: { speed: number; stage: CaptionStage; withGuesses: boolean }) {
  const result = runRotatedCube(speed)
  return (
    <div style={CAPTION_STYLE}>
      <strong>Guide to Picture 3: the photographs</strong>
      <p style={{ margin: '0.5rem 0' }}>
        <strong>Whose view it is:</strong> the camera’s. A photograph is flat. It is made only of the light that reached the camera, so Picture 3 is built from the light lines of Picture 2, not from
        Picture 1’s ruler. Each photograph is drawn as the faces it shows, side by side, as you would see them in the picture.
      </p>
      <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
        <li>
          <strong>The numbers inside the boxes</strong> (such as 1.00) are the width of that face in the photograph, in cube sides. For example, a face marked 0.50 is half as wide as one full side of the
          cube at rest.
        </li>
        <li>
          <strong>“photograph of the cube at rest (the reference)”</strong> is the top-left photograph, drawn first, when “The cube at rest is photographed” is shown. The cube is standing still, so the camera sees one plain square face, 1.00
          wide. It shows you what an ordinary photograph of the cube looks like.
        </li>
        <li>
          <strong>The dashed boxes</strong> on the right are empty places. “appears during the run” will hold the photograph of the moving cube, and the lower one will hold a comparison photograph. They are
          drawn 1.00 wide, the width of the cube at rest, only so that there is room. Their size is not an answer.
        </li>
        {stage.showMoving && (
          <>
            <li>
              <strong>“photograph of the cube moving at {speed}c”</strong> is the top-right photograph. It appears when “The photograph is assembled” is shown. It is what the camera records from the moving cube at the speed you chose. Under it,{' '}
              <strong>“total width”</strong> is the width of the whole photograph, all its faces added together. You can compare it with the 1.00 of the cube at rest.
            </li>
            <li>
              <strong>The names above the boxes</strong> (“front face”, and any other face the photograph shows) say which face of the cube each box is. The paler box is the front face and the darker box is
              any other face. Do not go by the shade alone. The number and the name tell you which face it is.
            </li>
            {withGuesses && (
              <li>
                <strong>The white boxes “YOUR GUESS 1” and “YOUR GUESS 2”</strong> are your two guesses, each joined by a white line to its mark above the photograph. The marks are only markers. They show
                which answer you chose, not a size: an arrow pointing in does not mean a particular width, and a pointer at one edge does not mean a particular width either. They do not change with the
                run.
              </li>
            )}
          </>
        )}
        {stage.showTurned && (
          <>
            <li>
              <strong>“the same cube at rest, seen from above, turned by …°, with the camera below”</strong> is the sketch at the lower left. It appears when “The comparison” is shown. It is a map from above, like Picture 1, of a
              cube standing still but turned, the way you would turn a box on a table to see two of its faces at once. The faint dashed square is the cube before it is turned. “Turned by 0°” would leave
              it exactly on the dashed square, showing only its front face. The two <strong>bold coloured sides</strong>, “front” (bright yellow, at the bottom) and “side” (darker yellow, at the left), are
              the two sides the camera can see. The two <strong>thin dashed sides</strong> (“back (hidden)” and “leading”) face away from the camera, so they are not in its photograph. The width of each
              box in the photograph is how wide that side looks from the camera’s point of view, straight across the picture. A side that is turned toward the camera looks wider, and a side that is turned
              away looks narrower.
            </li>
            <li>
              <strong>“photograph of the cube at rest, turned by …°”</strong> is the lower right photograph. It shows what the camera records from that turned cube, as two boxes with their widths written on
              them. It is chosen so that its two widths match the moving cube’s. The words <strong>“Same two widths”</strong> under it mark the match.
            </li>
          </>
        )}
      </ul>
      {stage.showMoving && (
        <p style={{ margin: '0.5rem 0 0' }}>
          <strong>Where the real picture comes from.</strong> <em>Measured:</em> nothing. No camera has photographed a cube moving at {speed}c, and this page does not show a real photograph.{' '}
          <em>Calculated here:</em> the widths of the faces, the total width{stage.showTurned ? ', the turn angle and the comparison cube’s widths' : ''}, from the light lines of Picture 2 and the
          contraction of Experiment 6, for a camera that is very far away: front face {result.frontFaceWidth.toFixed(2)}, other face {result.trailingFaceWidth.toFixed(2)}, total{' '}
          {result.photographWidth.toFixed(2)}. <em>Imagined for the question:</em> the cube, the very distant camera that looks straight across its path, the instant shutter, and the flat slice (we look only
          at the plan of the cube from above, and its flat photograph). The white marks are your guesses, not part of the calculation.
        </p>
      )}
    </div>
  )
}

export function CaptionEnd({ speed, stage }: { speed: number; stage: CaptionStage }) {
  const result = runRotatedCube(speed)
  return (
    <div style={CAPTION_STYLE}>
      <p style={{ margin: '0 0 0.25rem' }}><strong>What appears when.</strong></p>
      <ol style={{ margin: 0, paddingLeft: '1.25rem' }}>
        <li>The cube at rest is photographed. The reference photograph is the only thing in Picture 3.</li>
        <li>The cube flies past the camera: the cube slides into place in Picture 1.</li>
        <li>Where the light left from: Picture 2 fills in.</li>
        <li>The photograph is assembled: the moving cube’s photograph appears in Picture 3, with your two white guesses above it.</li>
        <li>The comparison: a comparison photograph appears in Picture 3.</li>
      </ol>
      <p style={{ margin: '0.5rem 0 0.25rem' }}>
        <strong>A moment with real numbers.</strong> At <strong>{speed}c</strong>, the lab’s ruler measures the cube at <strong>{frontFaceWidth(speed).toFixed(2)}</strong> of its side at rest (1.00): that is
        Picture 1’s solid rectangle against the dashed square. In Picture 2, the back corners’ light left one side’s light travel time earlier, and in that time the cube moved{' '}
        <strong>{speed.toFixed(2)}</strong> of its side. Picture 3 then adds up what the camera records.
      </p>
      <p style={{ margin: '0.5rem 0 0.25rem' }}><strong>What to look for.</strong></p>
      {!stage.showMoving && <p style={{ margin: 0 }}>The things to look for appear as each part of Picture 3 is drawn.</p>}
      {stage.showMoving && (
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          <li>
            <strong>Look at:</strong> the number under the moving cube’s photograph, “total width”. <strong>What it means:</strong> the width of the whole photograph, with all its faces added together, in cube
            sides: {result.photographWidth.toFixed(2)} at {speed}c, against 1.00 for the cube at rest. <strong>Why it matters:</strong> it is the width the camera records, which is a different question from the{' '}
            {frontFaceWidth(speed).toFixed(2)} that the lab’s ruler finds in Picture 1.
          </li>
          <li>
            <strong>Look at:</strong> the boxes inside the moving cube’s photograph and the number in each. <strong>What it means:</strong> each box is one face of the cube as the camera records it, and its
            number is its width: {result.frontFaceWidth.toFixed(2)} for the front face and {result.trailingFaceWidth.toFixed(2)} for the other face at {speed}c. <strong>Why it matters:</strong> it shows which
            faces the photograph contains and how wide each is, which is what the two predictions asked about.
          </li>
        </ul>
      )}
      {stage.showTurned && (
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          <li>
            <strong>Look at:</strong> the two numbers under “photograph of the cube at rest, turned by …°”, beside the two numbers in the moving cube’s photograph. <strong>What it means:</strong> the turned
            cube’s two widths, {result.turnedFrontFaceWidth.toFixed(2)} and {result.turnedSideFaceWidth.toFixed(2)} at {speed}c, are the same two numbers, in the same order. <strong>Why it matters:</strong> it
            says what an ordinary still cube looks like when it shows those widths, which gives a familiar picture for the photograph.
          </li>
          <li>
            <strong>Look at:</strong> your white YOUR GUESS boxes and the pictures beside them. <strong>What it means:</strong> each white mark shows the answer you chose and does not change with the run.{' '}
            <strong>Why it matters:</strong> you can compare your answer with what is drawn, and the tutor goes through each guess afterwards.
          </li>
        </ul>
      )}
      <p style={{ margin: '0.5rem 0 0' }}>
        <strong>Why the numbers come out this way.</strong> This is not explained here. After the run, the tutor explains it, and the “Words and formulas” panel above gains the formulas.
      </p>
    </div>
  )
}
