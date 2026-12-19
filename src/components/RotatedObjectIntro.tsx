import type { CSSProperties, ReactNode } from 'react'
import { RotatedObjectHook } from './RotatedObjectFieldGuide'

// The introduction, the "Words and formulas" entries and the "Want to know more?" links of Experiment 10, rebuilt in the audit of 2026-11-25 from
// docs/audit/spacetime-geometry/10-draft-wording.md, section 1 and section 9 (approved by the owner on 2026-11-25, "all defaults", §28.1). Nothing
// here says what a photograph of a moving cube looks like, which faces it shows or which way its width changes (§12): the two drawings show a cube
// standing still, and the train and sound example is kept for the tutor.

export const PART_ONE_SPEED = 0.6

const small: CSSProperties = { fontSize: '0.875rem', color: 'var(--text-muted)' }
const para: CSSProperties = { marginTop: 0, marginBottom: '0.75rem' }
const linkItem: CSSProperties = { marginBottom: '0.4rem' }
const TEXT = '#e2e8f0'
const MUTED = '#94a3b8'
const ARROW = '#fb923c'
const LIGHT = '#c4b5fd'
const SVG: CSSProperties = { display: 'block', width: '100%', maxWidth: '640px', height: 'auto', border: '1px solid var(--border-color, #ccc)', borderRadius: '8px', backgroundColor: '#0b1020' }

// Terms the introduction defines, repeated in the "Words and formulas" panel with no new claims. The two formulas are added to this panel after the run.
export const REFERENCE_ENTRIES: { term: string; meaning: string }[] = [
  { term: 'Photograph', meaning: 'the picture a camera records of the light that reaches it at one instant. It is not the same as measuring the cube with a ruler.' },
  { term: 'The faces of the cube', meaning: 'the front face is the one toward the camera, the back face is the one away from it, the leading face is the one that points the way the cube is moving, and the trailing face is the one that points the opposite way. Seen from above, the cube is a square and the four faces are its four sides.' },
  { term: 'Contracted', meaning: 'shorter along the direction of motion, as measured by the lab (Experiment 6 of the first chapter). The factor is D = √(1 − β²), the time dilation factor of Experiment 3, where β is the speed as a fraction of c.' },
  { term: 'Turned (rotated)', meaning: 'a cube is turned when you look at it from an angle, so that you see two of its faces at once. A photograph “looks turned” if it looks like that.' },
  { term: 'Speed written as 0.6c', meaning: 'a fraction of the speed of light, c. 0.6c is six tenths of the speed of light.' },
  { term: 'Lab', meaning: 'the room that the camera and the ruler belong to. It is not moving, and the cube moves past it.' },
  { term: 'Light’s travel time', meaning: 'light takes time to cross a distance: the distance divided by the speed of light, c (about 300,000 km every second). A point that is farther from the camera takes longer, so its light left it earlier. Example: light from a lamp 300,000 km away takes 1 second and light from a lamp 600,000 km away takes 2 seconds, so if both reach the camera at the same instant, the farther lamp’s light left 1 second earlier. Letters work the same way: a letter from a town 3 days away that arrives on the same morning as one from a town 1 day away was posted 2 days earlier.' },
  { term: 'Instant shutter', meaning: 'a camera that records the light of one single instant, with no exposure time.' },
]

// Added to the panel only after the run: the formulas show how wide each face is, which the predictions ask (§12).
export const FORMULA_ENTRIES: { term: string; meaning: string }[] = [
  {
    term: 'The widths in the photograph',
    meaning:
      'With L the cube’s side at rest, β the speed as a fraction of c and D = √(1 − β²): the front face is D × L wide (the contraction of Experiment 6), the trailing face is β × L wide (the back corners’ light left one side’s light travel time earlier, and in that time the cube moved β × L), and the whole photograph is L × (D + β) wide. Example: β = 0.6, so D = 0.8. The front face is 0.8 wide, the trailing face 0.6 wide, and the photograph 1.4 wide, for a cube whose side at rest is 1.',
  },
  {
    term: 'The turn angle θ',
    meaning:
      'A cube at rest, turned by θ, shows a front face L × cos θ wide and a side face L × sin θ wide. These match the moving cube’s photograph when cos θ = D and sin θ = β, which is possible because D² + β² = 1. Example: β = 0.6 gives θ = 36.9°, cos θ = 0.8 and sin θ = 0.6. The cube has not turned. Only its photograph looks as if it had.',
  },
]

// Drawing A: the four faces of a cube seen from above. A cube with no photograph and no widths.
function DrawingA() {
  return (
    <svg
      className="narrow-scroll"
      viewBox="0 0 640 350"
      style={SVG}
      role="img"
      aria-label="Drawing A. A cube seen from above is a square. The back face is the top side, away from the camera, and the front face is the bottom side, toward the camera. The leading face is the right side, pointing the way the cube moves, and the trailing face is the left side, pointing the other way. The camera is far below."
    >
      <text x="12" y="24" fill={TEXT} fontSize="18" fontWeight="bold">Drawing A: the four faces, seen from above</text>
      <line x1="200" y1="56" x2="440" y2="56" stroke={ARROW} strokeWidth="3" />
      <polygon points="440,56 428,49 428,63" fill={ARROW} />
      <text x="320" y="78" fill={ARROW} fontSize="15" textAnchor="middle">the cube moves this way</text>
      <rect x="245" y="110" width="150" height="150" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" strokeWidth="3" />
      <text x="320" y="102" fill={TEXT} fontSize="14" textAnchor="middle">back face: farthest from the camera</text>
      <text x="320" y="282" fill={TEXT} fontSize="14" textAnchor="middle">front face: nearest the camera</text>
      <text x="405" y="182" fill={TEXT} fontSize="14">leading face:</text>
      <text x="405" y="200" fill={MUTED} fontSize="13">points the way</text>
      <text x="405" y="216" fill={MUTED} fontSize="13">the cube moves</text>
      <text x="235" y="182" fill={TEXT} fontSize="14" textAnchor="end">trailing face:</text>
      <text x="235" y="200" fill={MUTED} fontSize="13" textAnchor="end">points the other</text>
      <text x="235" y="216" fill={MUTED} fontSize="13" textAnchor="end">way</text>
      <rect x="292" y="306" width="56" height="26" rx="5" fill="#334155" stroke={TEXT} strokeWidth="2" />
      <circle cx="320" cy="319" r="7" fill="#0b1020" stroke={TEXT} strokeWidth="2" />
      <text x="360" y="324" fill={TEXT} fontSize="14">camera (far below)</text>
    </svg>
  )
}

// Drawing B: a camera records the light that reaches it at one instant. A cube standing still; no emission times and no moving cube.
function DrawingB() {
  return (
    <svg
      className="narrow-scroll"
      viewBox="0 0 640 330"
      style={SVG}
      role="img"
      aria-label="Drawing B. A cube standing still sits above a camera. Three lines of light go from the cube down to the camera. The shutter opens, and the photograph is made of the light that reaches the camera at that instant."
    >
      <text x="12" y="24" fill={TEXT} fontSize="18" fontWeight="bold">Drawing B: a photograph is made of the light that arrives at one instant</text>
      <rect x="270" y="50" width="100" height="100" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" strokeWidth="3" />
      <text x="320" y="42" fill={TEXT} fontSize="14" textAnchor="middle">a cube standing still</text>
      {[290, 320, 350].map((x) => (
        <g key={x}>
          <line x1={x} y1="154" x2={x} y2="236" stroke={LIGHT} strokeWidth="1.5" strokeDasharray="5 4" />
          <polygon points={`${x},244 ${x - 5},234 ${x + 5},234`} fill={LIGHT} />
        </g>
      ))}
      <text x="380" y="202" fill={LIGHT} fontSize="14">light going to the camera</text>
      <rect x="292" y="252" width="56" height="30" rx="5" fill="#334155" stroke={TEXT} strokeWidth="2" />
      <circle cx="320" cy="267" r="8" fill="#0b1020" stroke={TEXT} strokeWidth="2" />
      <text x="360" y="272" fill={TEXT} fontSize="14">camera</text>
      <rect x="12" y="296" width="616" height="28" rx="4" fill="none" stroke={MUTED} />
      <text x="320" y="315" fill={TEXT} fontSize="13" textAnchor="middle">the shutter opens: the photograph is made of the light that reaches the camera at this instant</text>
    </svg>
  )
}

// Drawing C: light from a near lamp and a far lamp reaching the camera at the same instant. Two lamps standing still; no cube, no motion.
function DrawingC() {
  const camera = 580
  const near = camera - 160
  const far = camera - 320
  return (
    <svg
      className="narrow-scroll"
      viewBox="0 0 640 300"
      style={SVG}
      role="img"
      aria-label="Drawing C. Two lamps stand in a row with a camera at the right end. The near lamp is 300,000 kilometres from the camera and its light takes 1 second. The far lamp is 600,000 kilometres from the camera and its light takes 2 seconds. Both lights reach the camera at the same instant, so the far lamp's light left 1 second earlier."
    >
      <text x="12" y="24" fill={TEXT} fontSize="18" fontWeight="bold">Drawing C: a farther lamp’s light left earlier</text>
      <circle cx={far} cy="100" r="12" fill="#facc15" stroke={TEXT} strokeWidth="2" />
      <text x={far} y="70" fill={TEXT} fontSize="14" textAnchor="middle">far lamp</text>
      <text x={far} y="136" fill={MUTED} fontSize="13" textAnchor="middle">600,000 km away</text>
      <circle cx={near} cy="100" r="12" fill="#facc15" stroke={TEXT} strokeWidth="2" />
      <text x={near} y="70" fill={TEXT} fontSize="14" textAnchor="middle">near lamp</text>
      <text x={near} y="136" fill={MUTED} fontSize="13" textAnchor="middle">300,000 km away</text>
      <rect x={camera - 8} y="84" width="56" height="30" rx="5" fill="#334155" stroke={TEXT} strokeWidth="2" />
      <circle cx={camera + 20} cy="99" r="8" fill="#0b1020" stroke={TEXT} strokeWidth="2" />
      <text x={camera + 20} y="70" fill={TEXT} fontSize="14" textAnchor="middle">camera</text>
      <line x1={far + 16} y1="168" x2={camera - 14} y2="168" stroke={LIGHT} strokeWidth="1.5" strokeDasharray="5 4" />
      <polygon points={`${camera - 10},168 ${camera - 20},163 ${camera - 20},173`} fill={LIGHT} />
      <text x={(far + camera) / 2} y="190" fill={LIGHT} fontSize="14" textAnchor="middle">light from the far lamp: takes 2 seconds</text>
      <line x1={near + 16} y1="214" x2={camera - 14} y2="214" stroke={LIGHT} strokeWidth="1.5" strokeDasharray="5 4" />
      <polygon points={`${camera - 10},214 ${camera - 20},209 ${camera - 20},219`} fill={LIGHT} />
      <text x={(near + camera) / 2} y="236" fill={LIGHT} fontSize="14" textAnchor="middle">light from the near lamp: takes 1 second</text>
      <rect x="12" y="258" width="616" height="32" rx="4" fill="none" stroke={MUTED} />
      <text x="320" y="279" fill={TEXT} fontSize="13" textAnchor="middle">both lights reach the camera at the same instant, so the far lamp’s light left 1 second earlier</text>
    </svg>
  )
}

export function RotatedObjectIntroduction() {
  return (
    <div style={{ marginBottom: '2rem', ...small }}>
      <RotatedObjectHook />
      <p style={para}>
        <strong>The question.</strong> In Experiment 6 of the first chapter we saw that a fast-moving object is shorter along its direction of motion, as the lab measures it with a ruler. In
        Experiment 4 of this group we saw that what a camera records is not what a ruler measures, because light takes time to arrive. So what does a <em>photograph</em> of a fast cube look like,
        compared with a photograph of the same cube standing still?
      </p>

      <div style={{ marginBottom: '0.75rem' }}>
        <p style={{ marginTop: 0, marginBottom: '0.5rem' }}>
          <strong>Some new words.</strong> The new ones are photograph, the four faces of the cube, turned, lab, light’s travel time and instant shutter.
        </p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          <li>
            <strong>Photograph:</strong> the picture a camera records of the light that reaches it at one instant. It is not the same as measuring the cube with a ruler.
          </li>
          <li>
            <strong>The faces of the cube:</strong> the <strong>front</strong> face is the one toward the camera, and the <strong>back</strong> face is the one away from it. The{' '}
            <strong>leading</strong> face is the one that points the way the cube is moving, and the <strong>trailing</strong> face is the one that points the opposite way. Seen from above, the
            cube is a square. In the pictures the camera is at the bottom, far away, and the motion is to the right, so the four faces are the four sides of the square: the back face at the top of
            the picture, the front face at the bottom, the leading face on the right and the trailing face on the left. (The pictures are a map from above, like a floor plan: imagine looking straight down at the cube from the ceiling. Up in the picture means farther from the camera, not higher in the air.) Drawing A shows this.
          </li>
          <li>
            <strong>Contracted</strong> (from Experiment 6): shorter along the direction of motion, as the lab measures it. The factor is <em>D</em>, the time dilation factor of Experiment 3. For
            example, at 0.6c, <em>D</em> = 0.8, so a cube that is 1 unit long at rest is measured as 0.8 units long.
          </li>
          <li>
            <strong>Turned (rotated):</strong> a cube is turned when you look at it from an angle, so that you see two of its faces at once. A photograph “looks turned” if it looks like that.
          </li>
          <li>
            <strong>Speed written as 0.6c:</strong> a fraction of the speed of light, <em>c</em>. So 0.6c is six tenths of the speed of light, and 0.9c is nine tenths.
          </li>
          <li>
            <strong>Lab:</strong> the room that the camera and the ruler belong to. It is not moving, and the cube moves past it.
          </li>
          <li>
            <strong>Light’s travel time:</strong> light takes time to cross a distance. It travels about 300,000 kilometres every second (that speed is <em>c</em>), so the time it takes is the
            distance divided by <em>c</em>.
            <div style={{ marginTop: '0.35rem' }}>
              <em>An everyday example: letters.</em> A letter from a town 1 day away and a letter from a town 3 days away both arrive on the same morning. The letter from the farther town must have been
              posted 2 days earlier. Light works the same way.
            </div>
            <div style={{ marginTop: '0.35rem' }}>
              <em>The same idea with light, and real numbers.</em> Light from a lamp 300,000 km from the camera takes 300,000 ÷ 300,000 = 1 second to arrive. Light from a lamp 600,000 km away takes 2
              seconds. Suppose both lights reach the camera at the same instant, which is what a photograph records. Then the light from the farther lamp left 2 − 1 = 1 second earlier than the light from
              the nearer lamp. So a point that is farther from the camera takes longer, and its light left it earlier. Drawing C shows this.
            </div>
          </li>
          <li>
            <strong>Instant shutter:</strong> a camera that records the light of one single instant, with no exposure time.
          </li>
        </ul>
      </div>

      <DrawingA />
      <p style={{ margin: '0.5rem 0 0.75rem' }}>
        <strong>Drawing A.</strong> A cube seen from above is a square. The arrow shows the way a cube moves, and the four sides are named. This cube is only labelled: nothing is photographed or
        measured, and nothing here says what a moving cube looks like.
      </p>

      <p style={para}>
        <strong>What a camera records.</strong> A camera does not record everything about an object at one moment in some magical way. It records the light that reaches it at one instant. Light
        takes time to travel, so how long it took depends on how far each part of the object is from the camera. (A very long train beside a track works the same way for sound, and the tutor will
        come back to it after your run.)
      </p>

      <DrawingB />
      <p style={{ margin: '0.5rem 0 0.75rem' }}>
        <strong>Drawing B.</strong> A cube standing still sits above a camera. Light goes from the cube to the camera, and when the shutter opens, the photograph is made of the light that reaches
        the camera at that instant. The drawing shows a cube that is not moving, so it does not say what a moving cube would look like.
      </p>

      <DrawingC />
      <p style={{ margin: '0.5rem 0 0.75rem' }}>
        <strong>Drawing C.</strong> Two lamps stand still in a row with a camera at the end. The far lamp is twice as far from the camera as the near lamp, so its light takes twice as long to
        arrive: 2 seconds, against 1 second. (The distances are far larger than a real room so that the times are easy to read; the idea is the same for any distances.) For the two lights to
        reach the camera at the same instant, the far lamp’s light has to set off 1 second before the near lamp’s. This is the idea the pictures in Part 1 use, with the front and back of the
        cube in the place of the near and far lamps. Drawing C has no cube and nothing moving.
      </p>

      <div style={{ marginBottom: '0.75rem' }}>
        <p style={{ marginTop: 0, marginBottom: '0.5rem' }}>
          <strong>What happens.</strong> A cube flies past a camera, and you watch the experiment happen in five steps, one after another. Part 1 of this page, further down, has three pictures, called <strong>Picture 1</strong>, <strong>Picture 2</strong> and <strong>Picture 3</strong>. They are
          not the small Drawings A and B above, which only explain the words. The three pictures fill in one step at a time as you run the experiment, and the guide under them explains each one.
          Here is what each step adds, and which picture it is drawn in.
        </p>
        <ol style={{ margin: 0, paddingLeft: '1.25rem' }}>
          <li>
            <strong>The cube at rest is photographed.</strong> First the cube is standing still, and the camera takes a photograph of it. This is your reference, so you know what an ordinary
            photograph of the cube looks like.
          </li>
          <li>
            <strong>The cube flies past.</strong> Now the cube moves at {PART_ONE_SPEED}c. The camera is very far away and looks straight across the cube’s path. Picture 1 (in Part 1) shows the cube from above at
            the moment it is exactly opposite the camera. This is the cube as the lab measures it at that one moment, with a ruler, drawn beside the cube at rest for comparison.
          </li>
          <li>
            <strong>Where the light left from.</strong> The camera records the light that arrives now, and different corners of the cube sent that light at different times. Picture 2 (in Part 1) shows where
            each corner was when the light now reaching the camera left it.
          </li>
          <li>
            <strong>The photograph is assembled.</strong> Picture 3 (in Part 1) shows what the camera records from that light: the photograph of the moving cube, with the width of each face written on it. Your
            two guesses are drawn on it in white.
          </li>
          <li>
            <strong>The comparison.</strong> Finally a comparison picture is added to Picture 3, so you can see how the photograph compares with a photograph of a cube standing still. The tutor will
            help you read it.
          </li>
        </ol>
      </div>
      <p style={para}>
        <strong>Your job.</strong> In Part 1 the cube flies at {PART_ONE_SPEED}c. Predict what the photograph will look like, and which faces it will show. Then run the experiment. You are not graded
        while you predict. <strong>Your predictions never change the real pictures or tables. They are drawn on Picture 3 in white, in a box marked YOUR GUESS, and shown again beside the results.
        Once you press Run your guesses are locked; to change them, press Start over.</strong> In Part 2 you can try other speeds, which do change the drawings and the table. The tutor will
        compare your predictions with the result afterwards.
      </p>
      <p style={{ marginTop: 0, marginBottom: 0 }}>
        <strong>What we assume.</strong> The camera is very far away and looks straight across the cube’s path, and its shutter is instant. The cube moves at a steady speed. We show a flat slice:
        the cube from above, and its photograph. We show only the shape, not color or brightness. The cube is the same cube at all times.
      </p>
      <p style={{ marginTop: '0.75rem', marginBottom: 0 }}>
        <strong>One more thing.</strong> This is the last experiment in this group. Once you have run it, scroll down to “Putting It All Together” below. It steps back and sorts what all ten
        experiments showed into what everyone agrees on and what depends on who is looking.
      </p>
    </div>
  )
}

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

// Every link below was fetched on 2026-11-25 through a fetch helper (docs/audit/spacetime-geometry/10-draft-wording.md, section 9). The notes say only what the
// helper reported. The NASA pages were read for Experiment 4's links list and not re-read here.
export function RotatedObjectLinks() {
  return (
    <div style={{ marginBottom: '1.5rem', ...small }}>
      <h4 style={{ margin: '0 0 0.5rem' }}>Want to know more?</h4>
      <p style={{ margin: '0 0 0.25rem', fontWeight: 'bold' }}>Plain pages</p>
      <ul style={{ marginTop: 0, marginBottom: '0.75rem', paddingLeft: '1.25rem' }}>
        <li style={linkItem}>
          <Ext href="https://www.tuwien.at/en/all-news/news/spezielle-relativitaetstheorie-sichtbar-gemacht">TU Wien, “A Snapshot of Relativistic Motion: Special relativity made visible”</Ext> (a news
          page from the university, 2 May 2025, in plain language; page read on 25 November 2026): a laboratory recreation of how a fast object is photographed, using very short laser pulses and a
          high-speed camera at an effective speed of light of 2 metres a second, with a cube and a sphere. It says the two physicists Terrell and Penrose independently worked this out in 1959, and
          that it had not been demonstrated before this experiment. It links the journal paper and a free copy.
        </li>
        <li style={linkItem}>
          <Ext href="https://science.nasa.gov/solar-system/cosmic-distances/">NASA Science, “Cosmic Distances”</Ext> (the page Experiment 4’s list uses; read for that experiment, not re-read here): why
          looking at something far away is looking at light that left it a while ago.
        </li>
        <li style={linkItem}>
          <Ext href="https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/time-travel-observing-cosmic-history/">NASA Science, “Time Travel: Observing Cosmic History”</Ext> (also from
          Experiment 4’s list; read for that experiment, not re-read here): the same idea, with the Hubble telescope’s view of the distant past.
        </li>
      </ul>
      <p style={{ margin: '0 0 0.25rem', fontWeight: 'bold' }}>The original paper</p>
      <ul style={{ marginTop: 0, marginBottom: '0.75rem', paddingLeft: '1.25rem' }}>
        <li style={linkItem}>
          <Ext href="https://www.cambridge.org/core/journals/mathematical-proceedings-of-the-cambridge-philosophical-society/article/abs/apparent-shape-of-a-relativistically-moving-sphere/DD30A7EBF858269BB2B258C29037AC67">
            Penrose, “The apparent shape of a relativistically moving sphere” (1959)
          </Ext>{' '}
          (a physics research note, not a plain page; page read on 25 November 2026): the citation of Roger Penrose’s one-page note in the <em>Mathematical Proceedings of the Cambridge Philosophical
          Society</em> (volume 55, January 1959, pages 137 to 139). The page has no abstract and the paper is behind a paywall.
        </li>
      </ul>
      <p style={{ margin: '0 0 0.5rem', fontSize: '0.8125rem' }}>
        <strong>A note before you click:</strong> some of these pages describe the result. You may prefer to read them after you have made your predictions.
      </p>
      <p style={{ margin: 0, fontSize: '0.75rem' }}>
        Not linked, because the page was not read (§29 rule 3(c)): James Terrell’s 1959 paper, “Invisibility of the Lorentz Contraction” (<em>Physical Review</em>, volume 116, page 1041), because its
        publisher’s page refused to load when it was fetched on 25 November 2026; and the 2025 journal paper by Hornof and others in <em>Communications Physics</em> that the TU Wien page describes,
        because its page redirected to a login and was not read. A plain official page on the difference between a camera and a ruler, apart from the TU Wien page, was searched for on 25 November
        2026 and not found. A link is added only after the page has been read.
      </p>
    </div>
  )
}
