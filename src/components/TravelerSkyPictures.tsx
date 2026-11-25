import type { CSSProperties } from 'react'
import { guessMarkerFactor } from '../physics/travelerSky'
import type { BrightnessGuess } from '../physics/travelerSky'

// The pictures of Experiment 9: the sky (one round picture, used for the lab's and the traveler's sky) and the brightness bar. Split out of
// TravelerSkyExperiment.tsx in the audit of 2026-11-24 (docs/audit/spacetime-geometry/09-draft-wording.md). White on the bar means only the
// learner's guess (CLAUDE.md §14), so "straight ahead" is drawn in orange.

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
export const TRAVELER_COLOR = '#c4b5fd'
export const FOLLOW_COLOR = '#facc15'
// "Straight ahead" is orange, so that white means only the learner's guess.
export const AHEAD_COLOR = '#fb923c'
export const HALO: CSSProperties = { paintOrder: 'stroke', stroke: '#0b1020', strokeWidth: 3 }

const VIEW_WIDTH = 650
const VIEW_HEIGHT = 480
const CENTER_X = 325
const CENTER_Y = 250
const RADIUS = 150
const STAR_RADIUS = 6
const KEY_STAR_RADIUS = 8
const WEDGE_HALF_ANGLE = 30
export const STARS_ON_RING = 24
// Each layer of the run is built in 13 steps: the star the lab sees at 15k degrees and its mirror image below the line of travel.
export const STEP_COUNT = 13

// A color for a wavelength in the visible range (400 to 700 nm), by the usual piecewise approximation of the spectrum. This is only for
// drawing; the physics gives the wavelength. Outside the visible range it is not used: those stars are drawn as UV or IR markers.
export function colorOfWavelength(nm: number): string {
  let r = 0
  let g = 0
  let b = 0
  if (nm < 440) {
    r = -(nm - 440) / 60
    b = 1
  } else if (nm < 490) {
    g = (nm - 440) / 50
    b = 1
  } else if (nm < 510) {
    g = 1
    b = -(nm - 510) / 20
  } else if (nm < 580) {
    r = (nm - 510) / 70
    g = 1
  } else if (nm < 645) {
    r = 1
    g = -(nm - 645) / 65
  } else {
    r = 1
  }
  const edge = nm < 420 ? 0.3 + (0.7 * (nm - 400)) / 20 : nm > 680 ? 0.3 + (0.7 * (700 - nm)) / 20 : 1
  const channel = (value: number) => Math.round(255 * Math.pow(value * edge, 0.8))
  return `rgb(${channel(r)}, ${channel(g)}, ${channel(b)})`
}

// Where a star at `angle` degrees from straight ahead is drawn. Straight ahead is to the right; angles above the line of travel go up.
function pointAt(angle: number, radius: number): { x: number; y: number } {
  const radians = (angle * Math.PI) / 180
  return { x: CENTER_X + radius * Math.cos(radians), y: CENTER_Y - radius * Math.sin(radians) }
}

// A pie-shaped wedge of the ring, within WEDGE_HALF_ANGLE degrees of the line of travel, on the front (right) or back (left) side.
function wedgePath(front: boolean): string {
  const sign = front ? 1 : -1
  const half = (WEDGE_HALF_ANGLE * Math.PI) / 180
  const x = CENTER_X + sign * RADIUS * Math.cos(half)
  const top = CENTER_Y - RADIUS * Math.sin(half)
  const bottom = CENTER_Y + RADIUS * Math.sin(half)
  return front
    ? `M ${CENTER_X} ${CENTER_Y} L ${x} ${top} A ${RADIUS} ${RADIUS} 0 0 1 ${x} ${bottom} Z`
    : `M ${CENTER_X} ${CENTER_Y} L ${x} ${bottom} A ${RADIUS} ${RADIUS} 0 0 1 ${x} ${top} Z`
}

interface SkyPictureProps {
  title: string
  color: string // the outline color of the picture (sky blue for the lab, purple for the traveler)
  // The stars to draw, or null while the picture waits for the run. An entry is null until its star has been built. A star with a fill is
  // drawn in that color (and each star has a glow scaled by its brightness factor); a star with no fill is outside the visible range and is drawn as a hollow marker with its letters.
  stars: ({ angle: number; fill: string | null; range: 'ultraviolet' | 'visible' | 'infrared'; brightness: number } | null)[] | null
  showWedges: boolean
  followAngle: number // where the star we follow is drawn (90 for the lab; the traveler's angle for the traveler)
  crossingAngle?: number | null // the traveler's angle where the factor is 1 (blue turns to red, brighter turns to dimmer); drawn only when given
  numbers?: { ahead: number; follow: number; behind: number } | null // the brightness factors written on the labeled stars, when given
  layerLabel?: string | null // which layer of the run is being shown
  frontCount: number | null
  backCount: number | null
  idSuffix: string
}

// One picture of the sky: the ring, the traveler at the centre with the direction of travel, and (once there are stars to draw) the
// stars in their colors, the labeled ones, the star we follow and the two shaded wedges with their counts.
export function SkyPicture({ title, color, stars, showWedges, followAngle, crossingAngle, numbers, layerLabel, frontCount, backCount, idSuffix }: SkyPictureProps) {
  const frontPattern = `tsky-front-${idSuffix}`
  const backPattern = `tsky-back-${idSuffix}`
  const arrowHead = `tsky-arrow-${idSuffix}`
  const glowFilter = `tsky-glow-${idSuffix}`
  const filled = stars !== null
  const follow = pointAt(followAngle, RADIUS)
  const ahead = pointAt(0, RADIUS)
  return (
    <svg
      className="narrow-scroll"
      viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
      style={SVG_STYLE}
      role="img"
      aria-label={`${title}. A ring of stars around a traveler at the centre, with the direction of travel pointing right. ${
        filled ? `${stars.filter((star) => star !== null).length} stars are drawn${showWedges ? `, ${frontCount} within 30 degrees of straight ahead and ${backCount} within 30 degrees of straight behind` : ''}.` : 'The stars appear here after the run.'
      }`}
    >
      <defs>
        <filter id={glowFilter} x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
        <marker id={arrowHead} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M 0 0 L 8 4 L 0 8 Z" fill={TEXT_COLOR} />
        </marker>
        {/* Forward wedge: diagonal stripes. Backward wedge: dots. Two different fill patterns, so the wedges do not rely on colour alone. */}
        <pattern id={frontPattern} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="8" height="8" fill={color} fillOpacity="0.1" />
          <line x1="0" y1="0" x2="0" y2="8" stroke={color} strokeWidth="3" strokeOpacity="0.55" />
        </pattern>
        <pattern id={backPattern} width="9" height="9" patternUnits="userSpaceOnUse">
          <rect width="9" height="9" fill={color} fillOpacity="0.1" />
          <circle cx="4.5" cy="4.5" r="1.8" fill={color} fillOpacity="0.6" />
        </pattern>
      </defs>

      <text x="14" y="30" fill={color} fontSize="24" fontWeight="bold" style={HALO}>
        {title}
      </text>

      {showWedges && <path d={wedgePath(true)} fill={`url(#${frontPattern})`} stroke={color} strokeOpacity="0.5" strokeDasharray="4 3" />}
      {showWedges && <path d={wedgePath(false)} fill={`url(#${backPattern})`} stroke={color} strokeOpacity="0.5" strokeDasharray="4 3" />}
      <circle cx={CENTER_X} cy={CENTER_Y} r={RADIUS} fill="none" stroke={MUTED_COLOR} strokeWidth="1.5" strokeDasharray={filled ? undefined : '6 5'} />

      {/* The traveler at the centre, drawn as a small spaceship pointing along the direction of travel, and the arrow. */}
      <polygon points={`${CENTER_X + 14},${CENTER_Y} ${CENTER_X - 9},${CENTER_Y - 8} ${CENTER_X - 9},${CENTER_Y + 8}`} fill={TEXT_COLOR} />
      <text x={CENTER_X} y={CENTER_Y + 34} fill={TEXT_COLOR} fontSize="20" textAnchor="middle" style={HALO}>
        traveler
      </text>
      <line x1={CENTER_X + 22} y1={CENTER_Y} x2={CENTER_X + 82} y2={CENTER_Y} stroke={TEXT_COLOR} strokeWidth="2.5" markerEnd={`url(#${arrowHead})`} />
      <text x={CENTER_X + 56} y={CENTER_Y - 12} fill={TEXT_COLOR} fontSize="18" textAnchor="middle" style={HALO}>
        direction of travel
      </text>

      {crossingAngle != null && (
        <>
          {/* After the run: the line where blue turns to red (dashed, drawn above and below the line of travel) and, for comparison, the
              line at exactly 90 degrees (dotted). */}
          <line x1={CENTER_X} y1={CENTER_Y - RADIUS - 4} x2={CENTER_X} y2={CENTER_Y + RADIUS + 4} stroke={MUTED_COLOR} strokeWidth="1.5" strokeDasharray="2 4" />
          {[1, -1].map((side) => {
            const end = pointAt(side * crossingAngle, RADIUS)
            return <line key={side} x1={CENTER_X} y1={CENTER_Y} x2={end.x} y2={end.y} stroke={FOLLOW_COLOR} strokeWidth="2" strokeDasharray="7 4" />
          })}
          <text x={Math.min(Math.max(pointAt(-crossingAngle, RADIUS).x, 150), 500)} y={CENTER_Y + RADIUS + 34} fill={FOLLOW_COLOR} fontSize="18" textAnchor="middle" style={HALO}>
            blue turns to red here ({crossingAngle.toFixed(1)}°)
          </text>
          <text x={CENTER_X} y={CENTER_Y + RADIUS + 60} fill={MUTED_COLOR} fontSize="18" textAnchor="middle" style={HALO}>
            dotted line: 90°
          </text>
        </>
      )}

      {stars &&
        stars.map((star, index) => {
          if (star === null) return null
          const { x, y } = pointAt(star.angle, RADIUS)
          // The four labeled stars are the ones the lab sees at 0, 90, 180 and 270 degrees (every sixth star of the ring).
          const isKey = index % (STARS_ON_RING / 4) === 0
          const r = isKey ? KEY_STAR_RADIUS : STAR_RADIUS
          const glow = (
            <circle cx={x} cy={y} r={glowRadius(star.brightness)} fill={star.fill ?? TEXT_COLOR} fillOpacity={glowOpacity(star.brightness)} filter={`url(#${glowFilter})`} />
          )
          if (star.fill !== null)
            return (
              <g key={index}>
                {glow}
                <circle cx={x} cy={y} r={r} fill={star.fill} stroke="#0b1020" strokeWidth="1.5" />
              </g>
            )
          // Outside the visible range: a hollow marker (solid outline for ultraviolet, dashed for infrared) with its letters just inside
          // the ring, so the picture never shows a color the eye cannot see and never relies on color alone.
          const letters = pointAt(star.angle, RADIUS - 24)
          return (
            <g key={index}>
              {glow}
              <circle cx={x} cy={y} r={r} fill="none" stroke={TEXT_COLOR} strokeWidth="2" strokeDasharray={star.range === 'infrared' ? '3 2' : undefined} />
              <text x={letters.x} y={letters.y + 5} fill={TEXT_COLOR} fontSize="14" fontWeight="bold" textAnchor="middle" style={HALO}>
                {star.range === 'ultraviolet' ? 'UV' : 'IR'}
              </text>
            </g>
          )
        })}

      {filled && (
        <>
          {/* Two stars the predictions ask about: the one straight ahead and the one the lab sees exactly sideways (the star we follow,
              drawn with a yellow ring). Labels sit in the corners with lines to the stars, so they can be found wherever the stars are. */}
          {stars[0] !== null && <circle cx={ahead.x} cy={ahead.y} r="14" fill="none" stroke={AHEAD_COLOR} strokeWidth="2" strokeDasharray="3 3" />}
          {stars[6] !== null && <circle cx={follow.x} cy={follow.y} r="14" fill="none" stroke={FOLLOW_COLOR} strokeWidth="2.5" />}
          {stars[6] !== null && <line x1={follow.x} y1={follow.y - 14} x2="480" y2="72" stroke={FOLLOW_COLOR} strokeWidth="1.5" strokeDasharray="4 3" />}
          {stars[6] !== null && (
            <>
              <text x={VIEW_WIDTH - 12} y="44" fill={FOLLOW_COLOR} fontSize="18" textAnchor="end" style={HALO}>
                the star we follow
              </text>
              <text x={VIEW_WIDTH - 12} y="66" fill={TEXT_COLOR} fontSize="18" textAnchor="end" style={HALO}>
                sideways (90°) in the lab’s sky
              </text>
              {numbers && (
                <text x={VIEW_WIDTH - 12} y="88" fill={FOLLOW_COLOR} fontSize="20" fontWeight="bold" textAnchor="end" style={HALO}>
                  ×{formatFactor(numbers.follow)}
                </text>
              )}
            </>
          )}

          <text x={CENTER_X + RADIUS + 22} y={CENTER_Y - 8} fill={TEXT_COLOR} fontSize="20" style={HALO}>
            straight ahead
          </text>
          <text x={CENTER_X + RADIUS + 22} y={CENTER_Y + 16} fill={TEXT_COLOR} fontSize="20" style={HALO}>
            (0°)
          </text>
          {numbers && (
            <text x={CENTER_X + RADIUS + 22} y={CENTER_Y - 34} fill={TEXT_COLOR} fontSize="20" fontWeight="bold" style={HALO}>
              ×{formatFactor(numbers.ahead)}
            </text>
          )}
          {showWedges && (
            <>
              <text x={CENTER_X + RADIUS + 22} y={CENTER_Y + 38} fill={color} fontSize="18" style={HALO}>
                {frontCount} in the striped
              </text>
              <text x={CENTER_X + RADIUS + 22} y={CENTER_Y + 56} fill={color} fontSize="18" style={HALO}>
                wedge
              </text>
            </>
          )}

          <text x={CENTER_X - RADIUS - 22} y={CENTER_Y - 8} fill={TEXT_COLOR} fontSize="20" textAnchor="end" style={HALO}>
            straight behind
          </text>
          <text x={CENTER_X - RADIUS - 22} y={CENTER_Y + 16} fill={TEXT_COLOR} fontSize="20" textAnchor="end" style={HALO}>
            (180°)
          </text>
          {numbers && (
            <text x={CENTER_X - RADIUS - 22} y={CENTER_Y - 34} fill={TEXT_COLOR} fontSize="20" fontWeight="bold" textAnchor="end" style={HALO}>
              ×{formatFactor(numbers.behind)}
            </text>
          )}
          {showWedges && (
            <>
              <text x={CENTER_X - RADIUS - 22} y={CENTER_Y + 38} fill={color} fontSize="18" textAnchor="end" style={HALO}>
                {backCount} in the dotted
              </text>
              <text x={CENTER_X - RADIUS - 22} y={CENTER_Y + 56} fill={color} fontSize="18" textAnchor="end" style={HALO}>
                wedge
              </text>
            </>
          )}
        </>
      )}

      {layerLabel && (
        <text x="14" y="58" fill={color} fontSize="20" fontWeight="bold" style={HALO}>
          {layerLabel}
        </text>
      )}

      {!filled && (
        <text x={CENTER_X} y={CENTER_Y - RADIUS - 36} fill={MUTED_COLOR} fontSize="20" textAnchor="middle" style={HALO}>
          The stars appear here after the run.
        </text>
      )}
    </svg>
  )
}


// Brightness is drawn as a soft glow around each star. The factor runs from about 0.005 to 199 across the speeds, so the glow uses a
// compressed (logarithmic) scale: a factor of 1 gives a middling glow, ten times the factor adds a fixed step, and a tenth takes one
// away. The number is always written on the labeled stars as well, so the picture never has to be read by eye alone (CLAUDE.md §14).
function glowRadius(factor: number): number {
  return Math.min(Math.max(STAR_RADIUS + 7 + 5 * Math.log10(factor), STAR_RADIUS + 1), STAR_RADIUS + 26)
}
function glowOpacity(factor: number): number {
  return Math.min(Math.max(0.3 + 0.2 * Math.log10(factor), 0.1), 0.85)
}

// The brightness bar: the brightness factor B′ ÷ B on a logarithmic scale from 0.1 to 100. Each step of the scale multiplies the number by
// ten, so equal distances along the bar are equal ratios. A mark for the lab (always 1) stands on it, and the traveler's marks are added
// in a later step.
const BAR_MIN = 0.1
const BAR_MAX = 100
const BAR_LEFT = 40
const BAR_RIGHT = 610
const BAR_TOP = 60
const BAR_HEIGHT = 40

export function barX(factor: number): number {
  const fraction = (Math.log10(factor) - Math.log10(BAR_MIN)) / (Math.log10(BAR_MAX) - Math.log10(BAR_MIN))
  return BAR_LEFT + fraction * (BAR_RIGHT - BAR_LEFT)
}

export interface BarMark {
  label: string
  factor: number
  color: string
  dash?: string
}

const GUESS_COLOR = '#ffffff'
const GUESS_BOX_WIDTH = 250
const GUESS_BOX_HEIGHT = 44
// The room above the bar for the two "YOUR GUESS" boxes (one row each), drawn only when guesses are given.
const GUESS_AREA = 118

export interface BarGuess {
  starName: string // for example "star straight ahead"
  guess: BrightnessGuess
}

const GUESS_WORDS: Record<BrightnessGuess, string> = { brighter: 'brighter', same: 'the same brightness', dimmer: 'dimmer' }
// Shorter words for the box, so a label never runs past it.
const BOX_WORDS: Record<BrightnessGuess, string> = { brighter: 'brighter', same: 'same brightness', dimmer: 'dimmer' }

// Marks for the traveler's stars, each on its own row under the bar, so they never cover each other. A factor past either end of the bar
// is drawn at that end and says so. `guesses` (Part 1 only, and only once the real marks are drawn) adds the learner's two guesses in
// white, above the bar: a marker, a box labelled YOUR GUESS, and a line joining them. A guess has no size, so its marker stands at the
// position `guessMarkerFactor` gives (one step to the right of the lab's line, on it, or one step to the left); if both guesses fall on the
// same spot the markers stand a few pixels apart. A marker is only a marker; it says nothing about how much brighter or dimmer.
export function BrightnessBar({ marks, guesses = null }: { marks: BarMark[]; guesses?: BarGuess[] | null }) {
  const guessArea = guesses && guesses.length > 0 ? GUESS_AREA : 0
  const top = BAR_TOP + guessArea
  const rowTop = top + BAR_HEIGHT + 86
  const height = marks.length > 0 ? rowTop + marks.length * 26 + 44 : top + 155
  // The guess markers, and the boxes that hold their labels. The second box is kept clear of the first marker's line.
  const placed: { x: number; boxLeft: number; boxTop: number; guess: BarGuess }[] = []
  if (guesses) {
    guesses.forEach((guess, index) => {
      let x = barX(guessMarkerFactor(guess.guess))
      if (index > 0 && Math.abs(x - placed[0].x) < 12) x = placed[0].x + 16
      const boxTop = 44 + index * (GUESS_BOX_HEIGHT + 8)
      let boxLeft = Math.min(Math.max(x - GUESS_BOX_WIDTH + 8, 10), 640 - GUESS_BOX_WIDTH)
      if (index > 0) {
        const first = placed[0].x
        if (x > first - 8) boxLeft = Math.min(first + 12, 640 - GUESS_BOX_WIDTH)
        else boxLeft = Math.max(Math.min(x - 8, first - 12 - GUESS_BOX_WIDTH), 10)
      }
      placed.push({ x, boxLeft, boxTop, guess })
    })
  }
  return (
    <svg
      className="narrow-scroll"
      viewBox={`0 0 650 ${height}`}
      style={SVG_STYLE}
      role="img"
      aria-label={`A bar of brightness factors on a scale that multiplies by ten at each step, from ${BAR_MIN} to ${BAR_MAX}. Factors below 1 mean dimmer than the lab sees the star, and factors above 1 mean brighter. The lab sees every star at 1.${
        guesses && guesses.length > 0 ? ` Your guesses are drawn above the bar in white: ${guesses.map((g) => `${g.starName}, ${GUESS_WORDS[g.guess]}`).join('; ')}.` : ''
      }`}
    >
      <defs>
        <linearGradient id="tsky-bar" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#1e293b" />
          <stop offset="1" stopColor="#f8fafc" />
        </linearGradient>
      </defs>
      <text x="14" y="30" fill={TEXT_COLOR} fontSize="20" fontWeight="bold" style={HALO}>
        The brightness bar: B′ ÷ B (the lab’s brightness is 1)
      </text>
      {placed.map(({ x, boxLeft, boxTop, guess }, index) => {
        const lineStartX = Math.min(Math.max(x, boxLeft + 10), boxLeft + GUESS_BOX_WIDTH - 10)
        return (
          <g key={`guess-${index}`}>
            <line x1={lineStartX} y1={boxTop + GUESS_BOX_HEIGHT} x2={x} y2={top - 15} stroke={GUESS_COLOR} strokeWidth="2" />
            <rect x={boxLeft} y={boxTop} width={GUESS_BOX_WIDTH} height={GUESS_BOX_HEIGHT} rx="4" fill="#0b1020" stroke={GUESS_COLOR} strokeWidth="2.5" />
            <text x={boxLeft + 10} y={boxTop + 18} fill={GUESS_COLOR} fontSize="16" fontWeight="bold">
              YOUR GUESS {index + 1}
            </text>
            <text x={boxLeft + 10} y={boxTop + 37} fill={GUESS_COLOR} fontSize="13">
              {guess.starName}: {BOX_WORDS[guess.guess]}
            </text>
            <polygon points={`${x - 9},${top - 17} ${x + 9},${top - 17} ${x},${top - 2}`} fill={GUESS_COLOR} stroke="#0b1020" strokeWidth="1.5" />
          </g>
        )
      })}
      <rect x={BAR_LEFT} y={top} width={BAR_RIGHT - BAR_LEFT} height={BAR_HEIGHT} fill="url(#tsky-bar)" stroke={MUTED_COLOR} strokeWidth="1.5" />
      {/* The two end labels sit inside the bar, so a guess marker above the bar's ends never runs through them. */}
      <text x={BAR_LEFT + 8} y={top + 25} fill={TEXT_COLOR} fontSize="15" style={HALO}>
        ← dimmer than the lab
      </text>
      <text x={BAR_RIGHT - 8} y={top + 25} fill="#0b1020" fontSize="15" fontWeight="bold" textAnchor="end">
        brighter than the lab →
      </text>
      {/* The lab's mark stops at the bar, and a short line below the tick numbers leads to its label, so it never covers the "1". */}
      <line x1={barX(1)} y1={top - 4} x2={barX(1)} y2={top + BAR_HEIGHT} stroke={LAB_COLOR} strokeWidth="3" />
      <line x1={barX(1)} y1={top + BAR_HEIGHT + 36} x2={barX(1)} y2={top + BAR_HEIGHT + 48} stroke={LAB_COLOR} strokeWidth="3" />
      <text x={barX(1)} y={top + BAR_HEIGHT + 64} fill={LAB_COLOR} fontSize="18" textAnchor="middle" style={HALO}>
        lab: 1 (every star)
      </text>
      {marks.map((mark, index) => {
        const off = mark.factor < BAR_MIN ? 'left' : mark.factor > BAR_MAX ? 'right' : null
        // A mark past either end is drawn a few pixels inside that end, so its line does not run through the end's tick number.
        const x = Math.min(Math.max(barX(mark.factor), BAR_LEFT + 10), BAR_RIGHT - 10)
        const y = rowTop + index * 26
        // Labels start at the mark (or end at it, near the right end), so that another mark's line never runs through the text.
        const anchor = x > 430 ? 'end' : 'start'
        return (
          <g key={mark.label}>
            <line x1={x} y1={top + BAR_HEIGHT} x2={x} y2={y - 6} stroke={mark.color} strokeWidth="2.5" strokeDasharray={mark.dash} />
            <circle cx={x} cy={y - 6} r="4" fill={mark.color} />
            <text x={anchor === 'start' ? x + 8 : x - 8} y={y + 14} fill={mark.color} fontSize="16" textAnchor={anchor} style={HALO}>
              {mark.label}: ×{formatFactor(mark.factor)}
              {off ? ` (off the ${off} end of the bar)` : ''}
            </text>
          </g>
        )
      })}
      {/* The tick numbers are drawn after the marks, so their outline keeps a mark's line from running through them. */}
      {[0.1, 1, 10, 100].map((value) => (
        <g key={value}>
          <line x1={barX(value)} y1={top + BAR_HEIGHT} x2={barX(value)} y2={top + BAR_HEIGHT + 8} stroke={MUTED_COLOR} />
          <text x={barX(value)} y={top + BAR_HEIGHT + 26} fill={MUTED_COLOR} fontSize="16" textAnchor="middle" style={HALO}>
            {value}
          </text>
        </g>
      ))}
      <text x="14" y={height - 15} fill={MUTED_COLOR} fontSize="16" style={HALO}>
        Each step along the bar multiplies the number by 10. The bar is cut off at 0.1 and 100.
      </text>
    </svg>
  )
}

// Two decimals, or three for a factor below 0.1 (so that 0.005 does not show as 0.01).
export function formatFactor(factor: number): string {
  return factor >= 0.1 ? factor.toFixed(2) : factor.toFixed(3)
}

export function formatNm(nm: number): string {
  return nm >= 100 ? String(Math.round(nm)) : String(Number(nm.toPrecision(2)))
}
