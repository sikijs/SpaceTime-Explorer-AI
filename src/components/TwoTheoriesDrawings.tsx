import type { CSSProperties, ReactNode } from 'react'
import { CHASER_FRACTION_OF_C, chaseArrowsFor, sheetDip } from '../physics/twoTheoriesDrawings'
import { MUTED_COLOR, TEXT_COLOR, svgStyle } from './GravitationalWaveExperiment'
import { LookForList } from './WideBinariesExperiment'

// Four drawings for the Welcome page's "two-minute map" (docs/audit/welcome-page-draft-wording.md, Revision 4; wording approved by the owner on 2026-12-08, "all
// defaults"). They are our own illustrations: every part is labelled on the drawing, nothing is measured, and each has a caption with "Look at / What it means / Why it
// matters" and a "Where this picture comes from" line. The only numbers are the guide's own: a train at a steady 200 km/h, and a chaser at half the speed of light, whose
// arrow lengths (and the same light arrow for both) come from src/physics/twoTheoriesDrawings.ts (CLAUDE.md §9). White is only the learner's guess (§14), so nothing here
// is white. Our own words, not from a page: every label and caption below.

const INK = '#0b1020'
const GROUND = '#1e293b'
const LIGHT_COLOR = '#e6a700' // amber: light, as in the experiments
const BLUE = '#60a5fa'
const COFFEE = '#c08457'
const SKIN = '#cbd5e1'
const halo = { stroke: INK, strokeWidth: 4, paintOrder: 'stroke' } as const
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }

export const TRAIN_SPEED_KMH = 200

function Caption({ title, children, lookAt, means, matters, comes }: { title: string; children: ReactNode; lookAt: string; means: string; matters: string; comes: ReactNode }) {
  return (
    <figcaption style={captionStyle}>
      <p style={{ margin: '0 0 0.5rem' }}>
        <strong>{title}</strong> {children}
      </p>
      <LookForList items={[{ look: lookAt, means, matters }]} />
      <p style={{ margin: '0.5rem 0 0' }}>
        <strong>Where this picture comes from.</strong> {comes}
      </p>
    </figcaption>
  )
}

const ILLUSTRATION = (
  <>
    <em>Imagined for illustration.</em> <em>Measured:</em> nothing.
  </>
)

function Arrow({ x1, y, x2, color, width = 4 }: { x1: number; y: number; x2: number; color: string; width?: number }) {
  const dir = x2 >= x1 ? 1 : -1
  return (
    <g>
      <line x1={x1} y1={y} x2={x2 - dir * 8} y2={y} stroke={color} strokeWidth={width} strokeLinecap="round" />
      <polygon points={`${x2},${y} ${x2 - dir * 14},${y - 7} ${x2 - dir * 14},${y + 7}`} fill={color} />
    </g>
  )
}

// ---- 1. The smooth train ----
export function TrainDrawing() {
  return (
    <figure style={{ margin: '1rem 0 1.5rem', padding: 0 }}>
      <svg
        className="narrow-scroll"
        width={760}
        height={290}
        viewBox="0 0 760 290"
        style={svgStyle}
        role="img"
        aria-label={`A train carriage on smooth, level track, moving to the right at a steady ${TRAIN_SPEED_KMH} kilometres an hour, with its curtains drawn. Inside, a coffee pot pours a stream of coffee that falls straight down into a cup.`}
      >
        <text x={14} y={22} fill={TEXT_COLOR} fontSize="13" fontWeight="bold">
          The smooth train
        </text>
        <rect x={40} y={216} width={680} height={6} fill={GROUND} />
        <text x={720} y={246} fill={MUTED_COLOR} fontSize="11" textAnchor="end">
          smooth, level track
        </text>
        {/* the carriage */}
        <rect x={150} y={70} width={440} height={140} rx={14} fill="#16213a" stroke={BLUE} strokeWidth={2.5} />
        <circle cx={220} cy={216} r={12} fill={INK} stroke={BLUE} strokeWidth={2} />
        <circle cx={520} cy={216} r={12} fill={INK} stroke={BLUE} strokeWidth={2} />
        <text x={370} y={92} fill={BLUE} fontSize="12" fontWeight="bold" textAnchor="middle">
          inside the carriage: curtains drawn
        </text>
        {/* the pot and the stream */}
        <path d="M 300 118 L 340 118 L 334 146 L 306 146 Z" fill="none" stroke={SKIN} strokeWidth={2} />
        <path d="M 340 122 L 352 128" stroke={SKIN} strokeWidth={2} fill="none" />
        <line x1={352} y1={130} x2={352} y2={176} stroke={COFFEE} strokeWidth={3} strokeLinecap="round" />
        <path d="M 336 176 L 368 176 L 364 200 L 340 200 Z" fill="none" stroke={SKIN} strokeWidth={2} />
        <text x={376} y={156} fill={COFFEE} fontSize="12" fontWeight="bold" {...halo}>
          the coffee falls straight down
        </text>
        <text x={296} y={112} fill={SKIN} fontSize="11" textAnchor="start">
          pot
        </text>
        <text x={372} y={196} fill={SKIN} fontSize="11">
          cup
        </text>
        {/* the motion */}
        <Arrow x1={150} y={50} x2={330} color={BLUE} />
        <text x={340} y={55} fill={BLUE} fontSize="12" fontWeight="bold">
          train at a steady {TRAIN_SPEED_KMH} km/h
        </text>
        <text x={14} y={274} fill={MUTED_COLOR} fontSize="11">
          It pours exactly as it would in a parked train.
        </text>
      </svg>
      <Caption
        title="How to read this drawing."
        lookAt="the stream of coffee."
        means="it falls straight down into the cup, exactly as it would in a parked train."
        matters="nothing inside a smoothly moving train can show you that you are &ldquo;really&rdquo; moving; only motion compared with something else means anything."
        comes={
          <>
            {ILLUSTRATION} <em>Calculated here:</em> nothing. The {TRAIN_SPEED_KMH} km/h is the guide&rsquo;s own example.
          </>
        }
      >
        A side view of a train carriage on level track, with its curtains drawn so you cannot see the outside. The <strong>blue arrow</strong> shows the train moving at a steady speed. Inside, a <strong>pot</strong> pours{' '}
        <strong>coffee</strong> into a <strong>cup</strong>.
      </Caption>
    </figure>
  )
}

// ---- 2. The chase ----
const ARROW_PER_C = 400 // pixels for one c

export function ChaseDrawing() {
  const a = chaseArrowsFor(CHASER_FRACTION_OF_C)
  const startX = 120
  const lightEnd = startX + a.lightAtRest * ARROW_PER_C
  const chaserEnd = startX + a.chaser * ARROW_PER_C
  const measuredEnd = startX + a.lightAsChaserMeasures * ARROW_PER_C
  return (
    <figure style={{ margin: '1rem 0 1.5rem', padding: 0 }}>
      <svg
        className="narrow-scroll"
        width={760}
        height={330}
        viewBox="0 0 760 330"
        style={svgStyle}
        role="img"
        aria-label={`Two rows. In the first, a lamp at rest sends out a beam, drawn as an amber arrow labelled light, c. In the second, you chase the beam at half the speed of light, drawn as a shorter blue arrow, and the beam as you measure it is an amber arrow exactly as long as the first one, labelled still c. A dotted line joins the ends of the two amber arrows.`}
      >
        <text x={14} y={22} fill={TEXT_COLOR} fontSize="13" fontWeight="bold">
          The chase
        </text>
        {/* row A */}
        <text x={14} y={58} fill={MUTED_COLOR} fontSize="12" fontWeight="bold">
          A. A lamp at rest
        </text>
        <circle cx={startX - 24} cy={110} r={10} fill={LIGHT_COLOR} />
        <text x={startX - 24} y={92} fill={LIGHT_COLOR} fontSize="11" textAnchor="middle">
          lamp
        </text>
        <Arrow x1={startX} y={110} x2={lightEnd} color={LIGHT_COLOR} />
        <text x={startX} y={134} fill={LIGHT_COLOR} fontSize="12" fontWeight="bold">
          light: c
        </text>
        {/* row B */}
        <text x={14} y={182} fill={MUTED_COLOR} fontSize="12" fontWeight="bold">
          B. You chase the beam at half the speed of light
        </text>
        <circle cx={startX - 24} cy={236} r={10} fill={BLUE} />
        <text x={startX - 24} y={218} fill={BLUE} fontSize="11" textAnchor="middle">
          you
        </text>
        <Arrow x1={startX} y={226} x2={chaserEnd} color={BLUE} />
        <text x={startX} y={212} fill={BLUE} fontSize="12" fontWeight="bold">
          you: {CHASER_FRACTION_OF_C} c
        </text>
        <Arrow x1={startX} y={262} x2={measuredEnd} color={LIGHT_COLOR} />
        <text x={startX} y={286} fill={LIGHT_COLOR} fontSize="12" fontWeight="bold">
          the beam, as you measure it: still c
        </text>
        {/* a guide joining the two ends of the amber arrows */}
        <line x1={lightEnd} y1={96} x2={lightEnd} y2={276} stroke={MUTED_COLOR} strokeWidth={1} strokeDasharray="3 5" />
        <text x={lightEnd + 12} y={200} fill={MUTED_COLOR} fontSize="11">
          same length
        </text>
      </svg>
      <Caption
        title="How to read this drawing."
        lookAt="the two amber light arrows, joined by the dotted line."
        means="they are exactly the same length. The chaser (the shorter blue arrow) moves at half the speed of light, yet still measures the beam at the full speed of light."
        matters="this is the odd fact that makes time and space give: if everyone must get the same speed for light, they cannot all agree on distances and times."
        comes={
          <>
            {ILLUSTRATION} <em>Calculated here:</em> only the arrow lengths, from the half-speed chaser and the single speed of light; the same light arrow is drawn for both rows, as the idea says.
          </>
        }
      >
        <strong>Row A:</strong> a lamp at rest sends out a beam of light, the <strong>amber arrow</strong>; its length is the speed of light, c. <strong>Row B:</strong> you chase the beam. The <strong>blue arrow</strong> is your own
        speed, half of c, so it is half as long. The second <strong>amber arrow</strong> is the same beam as you measure it.
      </Caption>
    </figure>
  )
}

// ---- 3. The sealed cabin ----
function Person({ x, y, label }: { x: number; y: number; label: string }) {
  return (
    <g>
      <circle cx={x} cy={y - 22} r={9} fill={SKIN} />
      <line x1={x} y1={y - 13} x2={x} y2={y + 14} stroke={SKIN} strokeWidth={4} strokeLinecap="round" />
      <line x1={x - 16} y1={y - 6} x2={x + 16} y2={y - 14} stroke={SKIN} strokeWidth={3} strokeLinecap="round" />
      <line x1={x} y1={y + 14} x2={x - 12} y2={y + 32} stroke={SKIN} strokeWidth={3} strokeLinecap="round" />
      <line x1={x} y1={y + 14} x2={x + 12} y2={y + 30} stroke={SKIN} strokeWidth={3} strokeLinecap="round" />
      <text x={x} y={y + 54} fill={SKIN} fontSize="12" fontWeight="bold" textAnchor="middle">
        {label}
      </text>
    </g>
  )
}

export function CabinDrawing() {
  return (
    <figure style={{ margin: '1rem 0 1.5rem', padding: 0 }}>
      <svg
        className="narrow-scroll"
        width={760}
        height={340}
        viewBox="0 0 760 340"
        style={svgStyle}
        role="img"
        aria-label="Two sealed cabins side by side. On the left, a lift falling towards a planet, with a person floating inside. On the right, a ship coasting with its engine off, far from any planet, with a person floating inside in just the same way."
      >
        <text x={14} y={22} fill={TEXT_COLOR} fontSize="13" fontWeight="bold">
          The sealed cabin
        </text>
        {/* left: the falling lift */}
        <text x={190} y={52} fill={BLUE} fontSize="13" fontWeight="bold" textAnchor="middle">
          A lift falling near a planet
        </text>
        <rect x={120} y={70} width={140} height={150} rx={6} fill="#16213a" stroke={BLUE} strokeWidth={2.5} />
        <Person x={190} y={132} label="floating" />
        <line x1={290} y1={110} x2={290} y2={180} stroke={BLUE} strokeWidth={4} />
        <polygon points="290,200 283,184 297,184" fill={BLUE} />
        <text x={304} y={150} fill={BLUE} fontSize="11">
          falling
        </text>
        <path d="M 30 340 Q 190 262 350 340 Z" fill="#1e3a5f" stroke={BLUE} strokeWidth={1.5} />
        <text x={190} y={324} fill={BLUE} fontSize="12" fontWeight="bold" textAnchor="middle">
          planet
        </text>
        {/* right: the coasting ship */}
        <text x={570} y={52} fill={LIGHT_COLOR} fontSize="13" fontWeight="bold" textAnchor="middle">
          A ship coasting, engine off
        </text>
        <rect x={500} y={70} width={140} height={150} rx={6} fill="#16213a" stroke={LIGHT_COLOR} strokeWidth={2.5} />
        <Person x={570} y={132} label="floating" />
        <polygon points="500,150 482,160 500,170" fill="none" stroke={LIGHT_COLOR} strokeWidth={2} />
        <text x={570} y={250} fill={LIGHT_COLOR} fontSize="12" fontWeight="bold" textAnchor="middle">
          far from any planet
        </text>
        {[560, 600, 690, 440, 700, 450].map((x, i) => (
          <circle key={i} cx={x} cy={[290, 310, 270, 300, 140, 120][i]} r={1.6} fill={MUTED_COLOR} />
        ))}
      </svg>
      <Caption
        title="How to read this drawing."
        lookAt="the two floating people."
        means="they float in exactly the same way."
        matters="from inside a small, sealed cabin, nothing you could do would tell them apart."
        comes={<>{ILLUSTRATION} <em>Calculated here:</em> nothing.</>}
      >
        <strong>Left:</strong> a lift whose cable has snapped, falling towards a <strong>planet</strong>. <strong>Right:</strong> a ship coasting with its engine off, far from any planet. In each cabin a person floats.
      </Caption>
    </figure>
  )
}

// ---- 4. The rubber sheet ----
export function SheetDrawing() {
  const W = 760
  const left = 80
  const right = 680
  const top = 90
  const rows = 7
  const gap = 34
  const cx = (left + right) / 2
  const depth = 70
  const half = (right - left) / 2
  const dipAt = (x: number, row: number) => depth * sheetDip((x - cx) / half) * (1 - row / (rows * 1.6))
  const xs = Array.from({ length: 41 }, (_, i) => left + ((right - left) * i) / 40)
  const rowPath = (row: number) => xs.map((x) => `${x},${top + row * gap + dipAt(x, row)}`).join(' ')
  const cols = 13
  const colPath = (col: number) => {
    const x = left + ((right - left) * col) / (cols - 1)
    return Array.from({ length: rows + 1 }, (_, r) => `${x},${top + r * gap + dipAt(x, r)}`).join(' ')
  }
  const ballY = top + 2 * gap + dipAt(cx, 2) - 20
  // the marble rolls round the dip: an arc on the right-hand slope
  const marbleX = cx + 130
  const marbleY = top + 2 * gap + dipAt(marbleX, 2) - 10
  return (
    <figure style={{ margin: '1rem 0 1.5rem', padding: 0 }}>
      <svg
        className="narrow-scroll"
        width={W}
        height={340}
        viewBox={`0 0 ${W} 340`}
        style={svgStyle}
        role="img"
        aria-label="A stretched rubber sheet drawn as a grid, with a dip in the middle where a heavy ball sits, and a small marble on the slope, curving round the dip. The dip is the curving of space."
      >
        <text x={14} y={22} fill={TEXT_COLOR} fontSize="13" fontWeight="bold">
          The rubber sheet
        </text>
        {Array.from({ length: rows + 1 }, (_, r) => (
          <polyline key={`r${r}`} points={rowPath(r)} fill="none" stroke={BLUE} strokeWidth={1} strokeOpacity={0.55} />
        ))}
        {Array.from({ length: cols }, (_, c) => (
          <polyline key={`c${c}`} points={colPath(c)} fill="none" stroke={BLUE} strokeWidth={1} strokeOpacity={0.55} />
        ))}
        <circle cx={cx} cy={ballY} r={22} fill={LIGHT_COLOR} stroke={INK} strokeWidth={2} />
        <text x={cx} y={ballY - 32} fill={LIGHT_COLOR} fontSize="12" fontWeight="bold" textAnchor="middle" {...halo}>
          heavy ball (a planet or star)
        </text>
        <circle cx={marbleX} cy={marbleY} r={8} fill={SKIN} stroke={INK} strokeWidth={1.5} />
        <path d={`M ${marbleX + 40} ${marbleY - 40} Q ${marbleX + 10} ${marbleY - 6} ${marbleX - 10} ${marbleY + 18}`} fill="none" stroke={SKIN} strokeWidth={2} strokeDasharray="4 5" />
        <text x={marbleX + 40} y={marbleY - 46} fill={SKIN} fontSize="12" fontWeight="bold" {...halo}>
          marble following the curve
        </text>
        <text x={left} y={top - 22} fill={BLUE} fontSize="12" fontWeight="bold">
          the dip: space, curved by the ball
        </text>
        <text x={14} y={324} fill={MUTED_COLOR} fontSize="11">
          It helps, but it only shows the curving of space, not of time.
        </text>
      </svg>
      <Caption
        title="How to read this drawing."
        lookAt="the marble and the dip."
        means="the marble simply follows the curve that the heavy ball makes in the sheet."
        matters="matter tells spacetime how to curve, and spacetime tells matter how to move. This picture shows only the curving of space, not of time, so it is a help and not the whole story."
        comes={
          <>
            {ILLUSTRATION} <em>Calculated here:</em> only the shape of the dip, deepest under the ball and smoothly shallower with distance, the same on both sides.
          </>
        }
      >
        A stretched rubber sheet, drawn as a <strong>blue grid</strong>. A <strong>heavy ball</strong> makes a <strong>dip</strong> in it. A small <strong>marble</strong> on the slope curves round the dip.
      </Caption>
    </figure>
  )
}
