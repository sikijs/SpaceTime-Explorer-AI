import type { CSSProperties } from 'react'
import { MUTED_COLOR, TEXT_COLOR, svgStyle } from './GravitationalWaveExperiment'

// Gravitational Waves, Experiment 2: the drawing added in the added-detail pass (docs/audit/gravitational-waves/02-enrichment-draft-wording.md,
// wording approved by the owner on 2026-11-29). It sits in the introduction and says nothing about what the wave does (CLAUDE.md §12): no wave, no
// arms, nothing about pitch or strength. White is the learner's guess and nothing else (§14), so nothing here is white. Its second "look for" item
// was dropped (owner's decision B, default): the draft's mechanism about a spread-out wave had no source read.

const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }
const BACK = '#0b1020'
const ONE = '#a78bfa' // violet: Object 1
const TWO = '#34d399' // green: Object 2
const PATH = '#64748b'
const DETECTOR = '#38bdf8'
const halo = { stroke: BACK, strokeWidth: 4, paintOrder: 'stroke' } as const

const CX = 230
const CY = 190
const OUTER = 150
const INNER = 20
const LOOPS = 3

// A spiral whose radius shrinks steadily as it turns: each loop is smaller than the one before. `offset` turns the second object's path half way round.
function spiralPoints(offset: number): { x: number; y: number }[] {
  const points = []
  const steps = 240
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const r = OUTER + (INNER - OUTER) * t
    const angle = LOOPS * 2 * Math.PI * t + offset
    points.push({ x: CX + r * Math.cos(angle), y: CY + r * Math.sin(angle) })
  }
  return points
}

const toPath = (pts: { x: number; y: number }[]) => pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')

export function SpiralDrawing() {
  const a = spiralPoints(0)
  const b = spiralPoints(Math.PI)
  const endA = a[a.length - 1]
  const endB = b[b.length - 1]
  return (
    <svg
      viewBox="0 0 640 380"
      role="img"
      aria-label="A sketch of two heavy objects on a shrinking spiral, made for this page. Object 1 (violet) and Object 2 (green) circle a centre on opposite sides of it, along two grey spiral paths. Each loop is smaller than the one before, so the objects get closer. An arrow on the right points to the detector, very far away, about 1.3 billion light-years for the first signal LIGO caught. Not to scale. No wave is drawn."
      style={{ ...svgStyle, maxWidth: '640px' }}
    >
      <rect x={0} y={0} width={640} height={380} fill={BACK} rx={8} />
      <text x={16} y={24} fontSize="15" fontWeight="bold" fill={TEXT_COLOR}>
        Two objects on a shrinking spiral
      </text>
      <path d={toPath(a)} fill="none" stroke={PATH} strokeWidth={2.5} />
      <path d={toPath(b)} fill="none" stroke={PATH} strokeWidth={2.5} />
      <circle cx={CX} cy={CY} r={3} fill={MUTED_COLOR} />
      <circle cx={endA.x} cy={endA.y} r={9} fill={ONE} stroke={BACK} strokeWidth={2} />
      <circle cx={endB.x} cy={endB.y} r={9} fill={TWO} stroke={BACK} strokeWidth={2} />
      <text x={endA.x + 14} y={endA.y - 12} fontSize="13" fontWeight="bold" fill={ONE} {...halo}>
        Object 1
      </text>
      <text x={endB.x - 14} y={endB.y + 22} fontSize="13" fontWeight="bold" fill={TWO} textAnchor="end" {...halo}>
        Object 2
      </text>
      <text x={CX + 6} y={CY + 46} fontSize="12" fill={MUTED_COLOR} {...halo}>
        centre they circle
      </text>
      <text fontSize="12" fill={PATH} {...halo}>
        <tspan x={16} y={346}>grey lines: the path each object follows,</tspan>
        <tspan x={16} y={360}>round and round, each loop smaller than the last</tspan>
      </text>
      <line x1={420} y1={CY} x2={612} y2={CY} stroke={DETECTOR} strokeWidth={3} markerEnd="url(#chirp-arrow)" />
      <defs>
        <marker id="chirp-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill={DETECTOR} />
        </marker>
      </defs>
      <text fontSize="12" fill={DETECTOR} {...halo}>
        <tspan x={420} y={CY - 40}>to the detector, very far away</tspan>
        <tspan x={420} y={CY - 26}>(about 1.3 billion light-years for the</tspan>
        <tspan x={420} y={CY - 12}>first signal LIGO caught)</tspan>
      </text>
      <text x={16} y={46} fontSize="12" fill={MUTED_COLOR}>
        Not to scale: drawn for the idea only.
      </text>
    </svg>
  )
}

export function SpiralCaption() {
  return (
    <div style={captionStyle}>
      <strong>How to read this drawing.</strong> It is a sketch made for this page, not a photograph and not a measurement.
      <br />
      &bull; <strong>The two dots</strong> are the two heavy objects, <strong>Object 1</strong> (violet) and <strong>Object 2</strong> (green). <strong>The grey lines</strong> are the path each one follows: round and round, with each loop a little smaller than the one before. That is a spiral.
      <br />
      &bull; <strong>The blue arrow</strong> points to where a detector on Earth would be. The real distance is so large that the drawing cannot show it.
      <br />
      <strong>Look at:</strong> the loops getting smaller. <strong>What it means:</strong> the two objects get closer to each other as they circle. <strong>Why it matters:</strong> this is the story the run below tells in the detector arms, and it ends when the loops would shrink to nothing: your &ldquo;final moment&rdquo;.
      <br />
      <strong>Where the real picture comes from.</strong> <em>Imagined for explanation:</em> a drawing made for this page. It is not a measurement and it carries no guess mark.
    </div>
  )
}
