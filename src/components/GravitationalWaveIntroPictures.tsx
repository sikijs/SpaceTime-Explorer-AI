import type { CSSProperties } from 'react'
import { ligoDetectorFacts } from '../physics/gravitationalWaveExperiment'
import { MUTED_COLOR, TEXT_COLOR, svgStyle } from './GravitationalWaveExperiment'
import { ExternalLink } from './TidalEffectExperiment'

// Gravitational Waves, Experiment 1: the pictures added in the added-detail pass (docs/audit/gravitational-waves/01-enrichment-draft-wording.md,
// approved by the owner on 2026-11-28 with "all defaults"). The set-up drawing and the photograph are in the introduction and say nothing about
// what a wave does (CLAUDE.md §12); the two-panel drawing is in the tutor's explanation. White is the learner's guess and nothing else (§14), so
// nothing here is white. Every number comes from the physics module (§9). The photograph was viewed before its caption was written. LIGO Lab's
// image-use policy says its images "may be used for any purpose without prior permission" and asks for the credit "Courtesy Caltech/MIT/LIGO
// Laboratory" (read 2026-11-28); it is shown at a smaller size, with no other change.

const BASE = import.meta.env.BASE_URL
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }
const BACK = '#0b1020'
const BEAM = '#22d3ee' // cyan: laser light
const ARM = '#94a3b8'
const MIRROR = '#facc15' // yellow: a mirror
const STATION = '#38bdf8'
const halo = { stroke: BACK, strokeWidth: 4, paintOrder: 'stroke' } as const

function Arrow({ x1, y1, x2, y2, color = BEAM }: { x1: number; y1: number; x2: number; y2: number; color?: string }) {
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={2} markerEnd="url(#gw-arrow)" />
}

function Defs() {
  return (
    <defs>
      <marker id="gw-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M0,0 L10,5 L0,10 z" fill={BEAM} />
      </marker>
    </defs>
  )
}

// The set-up drawing: a real detector seen from above. No wave and no change in any length.
export function SetupDrawing() {
  const f = ligoDetectorFacts()
  const cx = 150
  const cy = 296
  const len = 226
  return (
    <svg
      viewBox="0 0 640 424"
      role="img"
      aria-label={`A sketch of how a real detector is built, seen from above. Two arms at right angles make an L. At the corner is the corner station, which holds the laser, a splitter and a light detector. Arm X runs to the right and Arm Y runs up. Each has a mirror at its far end, and each is ${f.armKm} kilometres long in a real detector but drawn much smaller. Cyan arrows go out along each arm and come back. The two returning beams are compared at the corner. No wave is drawn and no length changes.`}
      style={{ ...svgStyle, maxWidth: '640px' }}
    >
      <Defs />
      <rect x={0} y={0} width={640} height={424} fill={BACK} rx={8} />
      <text x={16} y={24} fontSize="15" fontWeight="bold" fill={TEXT_COLOR}>
        A real detector, seen from above
      </text>
      <line x1={cx} y1={cy} x2={cx + len} y2={cy} stroke={ARM} strokeWidth={10} strokeLinecap="butt" opacity={0.55} />
      <line x1={cx} y1={cy} x2={cx} y2={cy - len} stroke={ARM} strokeWidth={10} strokeLinecap="butt" opacity={0.55} />
      <Arrow x1={cx + 14} y1={cy - 7} x2={cx + len - 8} y2={cy - 7} />
      <Arrow x1={cx + len - 8} y1={cy + 7} x2={cx + 14} y2={cy + 7} />
      <Arrow x1={cx - 7} y1={cy - 14} x2={cx - 7} y2={cy - len + 8} />
      <Arrow x1={cx + 7} y1={cy - len + 8} x2={cx + 7} y2={cy - 14} />
      <rect x={cx + len} y={cy - 14} width={6} height={28} fill={MIRROR} />
      <rect x={cx - 14} y={cy - len - 6} width={28} height={6} fill={MIRROR} />
      <rect x={cx - 34} y={cy - 34} width={68} height={68} rx={6} fill="#1e293b" stroke={STATION} strokeWidth={2} />
      <text x={cx} y={cy + 4} fontSize="12" fontWeight="bold" fill={TEXT_COLOR} textAnchor="middle">
        corner
      </text>
      <text x={cx} y={cy + 18} fontSize="12" fontWeight="bold" fill={TEXT_COLOR} textAnchor="middle">
        station
      </text>
      <text x={cx + len / 2} y={cy + 32} fontSize="13" fontWeight="bold" fill={ARM} textAnchor="middle" {...halo}>
        Arm X
      </text>
      <text x={cx - 26} y={cy - len / 2} fontSize="13" fontWeight="bold" fill={ARM} textAnchor="end" {...halo}>
        Arm Y
      </text>
      <text x={cx + len + 14} y={cy + 4} fontSize="12" fill={MIRROR} {...halo}>
        mirror
      </text>
      <text x={cx + 22} y={cy - len - 2} fontSize="12" fill={MIRROR} {...halo}>
        mirror
      </text>
      <text fontSize="12" fill={STATION} {...halo}>
        <tspan x={cx + 50} y={cy + 68}>corner station: the laser, a splitter that</tspan>
        <tspan x={cx + 50} y={cy + 82}>sends the light down both arms, and a</tspan>
        <tspan x={cx + 50} y={cy + 96}>light detector</tspan>
      </text>
      <text fontSize="12" fill={BEAM} {...halo}>
        <tspan x={cx + 70} y={cy - len + 40}>cyan arrows: laser light going out</tspan>
        <tspan x={cx + 70} y={cy - len + 54}>along each arm and coming back</tspan>
      </text>
      <text fontSize="12" fill={MUTED_COLOR} {...halo}>
        <tspan x={cx + 70} y={cy - len + 84}>The two returning beams are</tspan>
        <tspan x={cx + 70} y={cy - len + 98}>compared at the corner.</tspan>
      </text>
      <text x={16} y={414} fontSize="12" fill={MUTED_COLOR}>
        Not to scale: each arm is {f.armKm} km long in a real detector and is drawn much smaller here.
      </text>
    </svg>
  )
}

export function SetupCaption() {
  const f = ligoDetectorFacts()
  return (
    <div style={captionStyle}>
      <strong>How to read this drawing.</strong> It is a sketch of how a real detector is built, made for this page. It shows what is involved, not what a wave does.
      <br />
      &bull; <strong>The L</strong> is the detector seen from above. <strong>Arm X</strong> and <strong>Arm Y</strong> are the two arms, each with a mirror (yellow) at the far end. <strong>The cyan arrows</strong> are the laser light going down each arm and coming back.
      <br />
      &bull; <strong>The corner station</strong> holds the laser, the splitter and the light detector. The returning beams are compared there.
      <br />
      &bull; It is not to scale: in a real detector each arm is {f.armKm} km long, and the page draws the arms as one rest length, 1.000.
      <br />
      <strong>Look at:</strong> the two cyan paths, one down each arm. <strong>What it means:</strong> the same light is sent both ways and brought back together, so the corner can compare the two arms. <strong>Why it matters:</strong> this is why a real detector has two arms and not one: it compares
      them, and this page lets you watch both.
      <br />
      <strong>Look at:</strong> the mirrors at the ends. <strong>What it means:</strong> each arm&rsquo;s length is the distance from the corner to its mirror. <strong>Why it matters:</strong> the &ldquo;arm lengths&rdquo; on the rest of the page are exactly these distances.
      <br />
      <strong>Where the real picture comes from.</strong> <em>Imagined for explanation:</em> a drawing made for this page. It is not a photograph and not a measurement, and it carries no guess mark.
    </div>
  )
}

// The photograph. Viewed: LIGO Hanford from the air; the corner station and its buildings at the bottom; one arm running to the upper right with a
// yellow arrow marked "4km (2.5mi)", a "Mid Station @2km (1.25mi)" and an "End Station @4km (2.5mi)"; the second arm running off to the left.
export function HanfordFigure() {
  return (
    <figure style={{ margin: '1rem 0', padding: 0 }}>
      <img
        src={`${BASE}images/ligo/hanford-aerial-2023.jpg`}
        alt="An aerial photograph of the LIGO detector at Hanford, Washington, over flat, dry ground. The corner station, a group of white buildings, is at the bottom. One long straight arm runs from it to the upper right, with a yellow arrow marked 4 km (2.5 miles) and labels for a Mid Station at 2 km and an End Station at 4 km. A second arm runs off to the left, at right angles, so the two make an L."
        width={1400}
        height={933}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 700px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>LIGO Hanford from the air.</strong>{' '}
        <em>
          Credit: Courtesy Caltech/MIT/LIGO Laboratory. Source:{' '}
          <ExternalLink href="https://www.ligo.caltech.edu/page/ligo-detectors">LIGO Lab</ExternalLink>. LIGO Lab&rsquo;s{' '}
          <ExternalLink href="https://www.ligo.caltech.edu/page/image-use-policy">image-use policy</ExternalLink> says its images may be used for any purpose without prior permission. Shown at a smaller size, with no other change. The yellow arrow and labels were added by LIGO.
        </em>
        <br />
        <strong>How to read this picture.</strong> It is a real photograph of one of the two detectors, taken from the air. The long straight lines running off across the flat ground are the two arms, each a tube 4 km long. <strong>The yellow arrow and labels</strong> show the distances: 4 km (2.5 miles) from the Corner Station to the End Station, with a Mid Station halfway.
        <br />
        <strong>Look at:</strong> the Corner Station and the arm that runs away from it. <strong>What it means:</strong> the buildings at the corner are where the laser and the light detector sit; the arm is a steel tube running 4 km to the End Station. <strong>Why it matters:</strong> this is the thing the page&rsquo;s drawings stand for, and it shows how large it is.
        <br />
        <strong>Look at:</strong> the second arm, running off to the left. <strong>What it means:</strong> the two arms are at right angles, making an L. <strong>Why it matters:</strong> the two-arm shape is what the page&rsquo;s two arms copy.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> a photograph of LIGO Hanford, credited to Caltech/MIT/LIGO Laboratory. It is a real picture, not a drawing, and it carries no guess mark.
      </figcaption>
    </figure>
  )
}

// The tutor's two-panel drawing (point 6): the same detector at two moments, with the light that reaches the detector.
export function InterferometerDrawing() {
  const f = ligoDetectorFacts()
  const unit = 120
  const [a, b] = f.drawingArms.noWave
  const panel = (ox: number, lx: number, ly: number, lit: boolean, label: string, sub: string, subColor: string) => {
    const cx = ox + 110
    const cy = 250
    return (
      <g key={label}>
        <text x={ox + 150} y={52} fontSize="14" fontWeight="bold" fill={TEXT_COLOR} textAnchor="middle">
          {label}
        </text>
        <line x1={cx} y1={cy} x2={cx + lx * unit} y2={cy} stroke={ARM} strokeWidth={9} opacity={0.55} />
        <line x1={cx} y1={cy} x2={cx} y2={cy - ly * unit} stroke={ARM} strokeWidth={9} opacity={0.55} />
        <Arrow x1={cx + 14} y1={cy - 6} x2={cx + lx * unit - 8} y2={cy - 6} />
        <Arrow x1={cx - 6} y1={cy - 14} x2={cx - 6} y2={cy - ly * unit + 8} />
        <rect x={cx + lx * unit} y={cy - 12} width={6} height={24} fill={MIRROR} />
        <rect x={cx - 12} y={cy - ly * unit - 6} width={24} height={6} fill={MIRROR} />
        <rect x={cx - 26} y={cy - 26} width={52} height={52} rx={6} fill="#1e293b" stroke={STATION} strokeWidth={2} />
        <rect x={cx - 24} y={cy + 40} width={48} height={22} rx={4} fill={lit ? '#fde047' : '#020617'} stroke={lit ? '#fde047' : '#475569'} strokeWidth={2} />
        <text x={cx + 34} y={cy + 58} fontSize="12" fill={subColor} {...halo}>
          {sub}
        </text>
        <text x={cx + 40} y={cy + 30} fontSize="12" fontWeight="bold" fill={ARM} {...halo}>
          Arm X {lx.toFixed(3)}
        </text>
        <text x={cx - 22} y={cy - (ly * unit) / 2} fontSize="12" fontWeight="bold" fill={ARM} textAnchor="end" {...halo}>
          Arm Y {ly.toFixed(3)}
        </text>
      </g>
    )
  }
  return (
    <svg
      viewBox="0 0 760 364"
      role="img"
      aria-label={`The same detector at two moments. On the left, no wave: both arms are ${a.toFixed(3)} long, the two returning beams cancel, and the light detector below the corner stays dark. On the right, a wave is passing and the effect is hugely exaggerated: Arm X is ${f.drawingArms.waveX.toFixed(3)} and Arm Y is ${f.drawingArms.waveY.toFixed(3)}, the beams no longer cancel, and some light reaches the detector, shown lit. The lengths are chosen to be visible, not measured.`}
      style={{ ...svgStyle, maxWidth: '760px' }}
    >
      <Defs />
      <rect x={0} y={0} width={760} height={364} fill={BACK} rx={8} />
      <text x={16} y={24} fontSize="15" fontWeight="bold" fill={TEXT_COLOR}>
        The same detector at two moments
      </text>
      {panel(20, a, b, false, 'No wave', 'dark: no light reaches the detector', MUTED_COLOR)}
      {panel(400, f.drawingArms.waveX, f.drawingArms.waveY, true, 'A wave passing (hugely exaggerated)', 'some light reaches the detector', '#fde047')}
      <text fontSize="12" fill={MUTED_COLOR}>
        <tspan x={16} y={338}>Not to scale. The lengths in the right panel are chosen so that you can see them;</tspan>
        <tspan x={16} y={352}>a real wave changes them by far less than the width of a proton.</tspan>
      </text>
    </svg>
  )
}

export function InterferometerCaption() {
  const f = ligoDetectorFacts()
  return (
    <div style={captionStyle}>
      <strong>How to read this drawing.</strong> It shows the same detector at two moments, made for this page. <strong>Left:</strong> no wave; both arms are {f.drawingArms.noWave[0].toFixed(3)}, the two returning beams cancel, and the detector (the small box below the corner) sees nothing, so it is dark.{' '}
      <strong>Right:</strong> a wave is passing, Arm X is {f.drawingArms.waveX.toFixed(3)} and Arm Y is {f.drawingArms.waveY.toFixed(3)} (hugely exaggerated), the beams no longer cancel, and some light reaches the detector, shown lit.
      <br />
      <strong>Look at:</strong> the detector box in each panel. <strong>What it means:</strong> it stays dark when the two arms are the same length and lights up when they are different. <strong>Why it matters:</strong> this is how a length change smaller than a proton is turned into something a light sensor can read.
      <br />
      <strong>Where the real picture comes from.</strong> <em>Imagined for explanation:</em> a drawing made for this page. The lengths are chosen for visibility, not measured, and it carries no guess mark.
    </div>
  )
}
