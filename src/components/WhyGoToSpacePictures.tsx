import type { ReactNode } from 'react'
import {
  aboveAtmosphereOpacity,
  bandAtWavelength,
  bandOpacityRange,
  bandShareThrough,
  bandVerdict,
  FAR_INFRARED_STRETCH,
  GROUND_OPACITY,
  groundOpacityAt,
  guessMarkerLane,
  LIGHT_BANDS,
  MOSTLY_BLOCKED_SHARE,
  MOSTLY_REACHES_SHARE,
  OPACITY_BLOCK_THRESHOLD,
  OPACITY_LOG_START,
  OPACITY_LOG_STEP,
  TELESCOPE_BANDS,
  telescopeMiddleWavelengthM,
  telescopeShareThroughOnGround,
  VERDICT_LABELS,
  VERDICT_LANES,
  verdictLane,
  type Guesses,
  type LightBandId,
  type TelescopeId,
  type Verdict,
} from '../physics/whyGoToSpace'
import { CaptionBlock } from './BlackHoleGrowthPictures'
import type { LookFor } from './WideBinariesExperiment'

// Our Eyes in Space, Chapter 0: Picture 1 ("Which kinds of light get through the air?") and its caption.
// Spec: docs/experiments/our-eyes-in-space/chapter-00-why-go-to-space.md ("Picture 1" and "How to read Picture 1"). The caption wording is Claude's DRAFT of 2026-12-20, for the owner's approval (CLAUDE.md §28.1).
// Every verdict, share and range drawn or written here is read from the physics module (CLAUDE.md §9); this file only draws it. Colours: cyan is calculated here (the verdict), grey is
// the far-infrared stretch, the visible band is drawn in its real colours, and white is always the learner's guess (CLAUDE.md §14). The picture fills in one band at a time, left to right (stage 1 to 7),
// and a band's white ring is drawn only once that band's real dot has been drawn (CLAUDE.md §14, rule 4).

const TEXT_COLOR = '#e2e8f0'
const MUTED_COLOR = '#94a3b8'
const CYAN = '#22d3ee'
const YOURS_COLOR = '#ffffff'
const STRETCH_GREY = '#64748b'
const BAND_FILL = '#1e293b'

const svgStyle = {
  display: 'block',
  maxWidth: '100%',
  height: 'auto',
  border: '1px solid var(--border-color, #ccc)',
  borderRadius: '8px',
  overflow: 'hidden',
  backgroundColor: '#0b1020',
} as const

function SvgLines({ x, y, lines, fill, size = 10, bold = false, anchor = 'start' }: { x: number; y: number; lines: string[]; fill: string; size?: number; bold?: boolean; anchor?: 'start' | 'middle' | 'end' }) {
  return (
    <text x={x} y={y} fill={fill} fontSize={size} fontWeight={bold ? 'bold' : 'normal'} textAnchor={anchor} stroke="#0b1020" strokeWidth={3} paintOrder="stroke" strokeLinejoin="round">
      {lines.map((line, i) => (
        <tspan key={i} x={x} dy={i === 0 ? 0 : size + 3}>
          {line}
        </tspan>
      ))}
    </text>
  )
}

// ---- Wavelength words, from the module's numbers ----
function unitOf(m: number): { unit: string; value: number } {
  if (m >= 1) return { unit: 'm', value: m }
  if (m >= 1e-3) return { unit: 'mm', value: m * 1e3 }
  if (m >= 1e-6) return { unit: 'µm', value: m * 1e6 }
  return { unit: 'nm', value: m * 1e9 }
}
const clean = (x: number) => String(Number(x.toPrecision(3)))
export function wavelengthText(m: number): string {
  const { unit, value } = unitOf(m)
  return `${clean(value)} ${unit}`
}
/** "3 to 380 nm", "1 mm to 1 m", "shorter than 0.03 nm", "longer than 1 m". */
export function bandRangeText(id: LightBandId): string {
  const band = LIGHT_BANDS.find((b) => b.id === id)!
  if (band.minM === null) return `shorter than ${wavelengthText(band.maxM)}`
  if (id === 'radio') return `longer than ${wavelengthText(band.minM)}`
  const lo = unitOf(band.minM)
  const hi = unitOf(band.maxM)
  if (lo.unit === hi.unit) return `${clean(lo.value)} to ${clean(hi.value)} ${hi.unit}`
  // Different units: share the larger one when the smaller end is still a plain number in it (0.7 to 100 µm), otherwise name both (1 mm to 1 m).
  const loInHiUnit = band.minM / (band.maxM / hi.value)
  return loInHiUnit >= 0.1 ? `${clean(loInHiUnit)} to ${clean(hi.value)} ${hi.unit}` : `${wavelengthText(band.minM)} to ${wavelengthText(band.maxM)}`
}
const LANE_LABEL_LINES: Record<Verdict, string[]> = { mostlyReaches: ['Mostly reaches', 'the ground'], partly: ['Partly'], mostlyBlocked: ['Mostly blocked'] }
const percent = (x: number) => `${Math.round(x * 100)}%`

// ---- Layout ----
const P1_W = 920
const P1_H = 490
const LANE_LABEL_X = 20
const COLUMNS_X = 205
const BAND_W = 90
const STRETCH_W = 66
const STRIP_Y = 44
const STRIP_H = 44
const LANE_TOP = 140
const LANE_H = 60

interface Column {
  kind: 'band' | 'stretch'
  id?: LightBandId
  x: number
  w: number
}
const COLUMNS: Column[] = (() => {
  const out: Column[] = []
  let x = COLUMNS_X
  for (const band of LIGHT_BANDS) {
    if (band.id === 'microwave') {
      out.push({ kind: 'stretch', x, w: STRETCH_W })
      x += STRETCH_W
    }
    out.push({ kind: 'band', id: band.id, x, w: BAND_W })
    x += BAND_W
  }
  return out
})()

/** The stage at which a band's real dot (and then its white ring) is drawn: 1 for gamma rays, up to 7 for radio. The far-infrared mark is drawn at the stage of microwaves. */
export function stageOfBand(id: LightBandId): number {
  return LIGHT_BANDS.findIndex((b) => b.id === id) + 1
}
export const FIRST_STAGE_OF_STRETCH = 6
export const LAST_STAGE = 7

function GuessBox({ x, y, w, lines, fromX, fromY }: { x: number; y: number; w: number; lines: string[]; fromX: number; fromY: number }) {
  const h = 14 + lines.length * 13
  return (
    <g>
      <line x1={fromX} y1={fromY} x2={fromX} y2={y} stroke={YOURS_COLOR} strokeWidth={2} />
      <rect x={x} y={y} width={w} height={h} rx={4} fill="#0b1020" stroke={YOURS_COLOR} strokeWidth={2.5} />
      <SvgLines x={x + w / 2} y={y + 16} lines={lines} fill={YOURS_COLOR} bold size={10} anchor="middle" />
    </g>
  )
}

export function PictureOne({ stage, guesses }: { stage: number; guesses: Guesses }) {
  const laneY = (lane: number) => LANE_TOP + lane * LANE_H
  const laneMid = (lane: number) => laneY(lane) + LANE_H / 2
  const lanesBottom = laneY(VERDICT_LANES.length)
  return (
    <svg viewBox={`0 0 ${P1_W} ${P1_H}`} width="100%" style={svgStyle} role="img" aria-label="Picture 1: seven kinds of light, from gamma rays to radio waves, and whether each reaches the ground">
      <defs>
        <linearGradient id="why-visible-colours" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7c3aed" />
          <stop offset="0.2" stopColor="#2563eb" />
          <stop offset="0.4" stopColor="#16a34a" />
          <stop offset="0.65" stopColor="#facc15" />
          <stop offset="1" stopColor="#dc2626" />
        </linearGradient>
      </defs>
      <SvgLines x={20} y={22} lines={['Picture 1. Which kinds of light get through the air to the ground?']} fill={TEXT_COLOR} size={13} bold />

      {/* the strip: seven bands, and the far-infrared stretch between infrared and microwave */}
      <SvgLines x={LANE_LABEL_X} y={STRIP_Y + 18} lines={['Kind of light', '(wavelength)']} fill={MUTED_COLOR} size={10} bold />
      {COLUMNS.map((c) => {
        if (c.kind === 'stretch') {
          if (stage < FIRST_STAGE_OF_STRETCH) return null
          return (
            <g key="stretch">
              <rect x={c.x + 2} y={STRIP_Y} width={c.w - 4} height={STRIP_H} fill={STRETCH_GREY} fillOpacity={0.35} stroke={STRETCH_GREY} strokeWidth={1.5} strokeDasharray="4 3" />
              <SvgLines x={c.x + c.w / 2} y={STRIP_Y + 17} lines={['Far infrared', 'and sub-mm']} fill={TEXT_COLOR} size={9} bold anchor="middle" />
              <SvgLines x={c.x + c.w / 2} y={STRIP_Y + STRIP_H + 14} lines={[`${wavelengthText(FAR_INFRARED_STRETCH.minM)} to`, wavelengthText(FAR_INFRARED_STRETCH.maxM)]} fill={MUTED_COLOR} size={8} anchor="middle" />
            </g>
          )
        }
        const band = LIGHT_BANDS.find((b) => b.id === c.id)!
        return (
          <g key={band.id}>
            <rect x={c.x + 2} y={STRIP_Y} width={c.w - 4} height={STRIP_H} fill={band.id === 'visible' ? 'url(#why-visible-colours)' : BAND_FILL} stroke={MUTED_COLOR} strokeWidth={1.5} />
            <SvgLines x={c.x + c.w / 2} y={STRIP_Y + 27} lines={[band.name]} fill={TEXT_COLOR} size={12} bold anchor="middle" />
            <SvgLines x={c.x + c.w / 2} y={STRIP_Y + STRIP_H + 14} lines={[bandRangeText(band.id)]} fill={MUTED_COLOR} size={9} anchor="middle" />
          </g>
        )
      })}
      <line x1={COLUMNS_X + 4} y1={STRIP_Y + STRIP_H + 34} x2={COLUMNS_X + 150} y2={STRIP_Y + STRIP_H + 34} stroke={MUTED_COLOR} strokeWidth={1.5} />
      <SvgLines x={COLUMNS_X + 4} y={STRIP_Y + STRIP_H + 46} lines={['◀ shorter waves']} fill={MUTED_COLOR} size={9} />
      <line x1={P1_W - 150} y1={STRIP_Y + STRIP_H + 34} x2={P1_W - 14} y2={STRIP_Y + STRIP_H + 34} stroke={MUTED_COLOR} strokeWidth={1.5} />
      <SvgLines x={P1_W - 14} y={STRIP_Y + STRIP_H + 46} lines={['longer waves ▶']} fill={MUTED_COLOR} size={9} anchor="end" />

      {/* the three lanes */}
      {VERDICT_LANES.map((verdict, lane) => (
        <g key={verdict}>
          <rect x={COLUMNS_X} y={laneY(lane)} width={P1_W - COLUMNS_X - 12} height={LANE_H} fill={lane % 2 === 0 ? '#111a33' : '#0f1730'} stroke="#334155" strokeWidth={1} />
          <SvgLines x={LANE_LABEL_X} y={laneMid(lane) - 2} lines={LANE_LABEL_LINES[verdict]} fill={TEXT_COLOR} size={11} bold />
        </g>
      ))}

      {/* the real verdicts (calculated here from NASA's picture), then the white guesses */}
      {COLUMNS.map((c) => {
        if (c.kind !== 'band' || c.id === undefined) return null
        const id = c.id
        if (stage < stageOfBand(id)) return null
        const cx = c.x + c.w / 2
        const real = verdictLane(bandVerdict(id))
        const guessLane = guessMarkerLane(guesses, id)
        const guessWord = guessLane === null ? null : VERDICT_LABELS[VERDICT_LANES[guessLane]].replace(' the ground', '').toLowerCase()
        const share = bandShareThrough(id)
        return (
          <g key={id}>
            <circle cx={cx - 18} cy={laneMid(real)} r={11} fill={CYAN} stroke="#0b1020" strokeWidth={2} />
            <SvgLines x={cx} y={lanesBottom + 84} lines={id === 'gamma' ? ['from the source', 'text (off the chart)'] : [`${percent(share)} of the`, 'band gets through']} fill={CYAN} size={8.5} bold anchor="middle" />
            {guessLane !== null && guessWord !== null && (
              <g>
                <circle cx={cx + 18} cy={laneMid(guessLane)} r={13} fill="none" stroke={YOURS_COLOR} strokeWidth={4} />
                <GuessBox x={cx - 43} y={lanesBottom + 18} w={86} lines={['YOUR GUESS:', guessWord]} fromX={cx + 18} fromY={laneMid(guessLane) + 13} />
              </g>
            )}
          </g>
        )
      })}

      {/* legend */}
      <circle cx={34} cy={P1_H - 30} r={8} fill={CYAN} stroke="#0b1020" strokeWidth={2} />
      <SvgLines x={50} y={P1_H - 26} lines={["The verdict from NASA's picture of the air (calculated here)"]} fill={TEXT_COLOR} size={10} />
      <circle cx={450} cy={P1_H - 30} r={9} fill="none" stroke={YOURS_COLOR} strokeWidth={3.5} />
      <SvgLines x={466} y={P1_H - 26} lines={['Your guess (a marker only: it has no size)']} fill={TEXT_COLOR} size={10} />
    </svg>
  )
}

// ---- The caption ("How to read Picture 1"), Claude's DRAFT of 2026-12-20 ----
export function pictureOneCaption(stage: number): ReactNode {
  const visible = bandOpacityRange('visible')!
  const reaches = percent(MOSTLY_REACHES_SHARE)
  const blocked = percent(MOSTLY_BLOCKED_SHARE)
  const lookFor: LookFor[] = [
    ...(stage >= 1
      ? [
          {
            look: 'the row each cyan dot sits in, band by band.',
            means: 'whether that kind of light mostly reaches the ground, only partly reaches it, or is mostly blocked, on a clear day at sea level.',
            matters: 'a telescope on the ground can only use the kinds of light that get through.',
          },
          {
            look: 'your white ring next to the cyan dot, band by band.',
            means: 'where your guess and NASA’s picture sit side by side.',
            matters: 'it shows where your guesses were close to the picture and where they were not. The tutor goes through why.',
          },
        ]
      : []),
    ...(stage >= FIRST_STAGE_OF_STRETCH
      ? [
          {
            look: 'the grey dashed mark between infrared and microwave.',
            means: `a stretch (${wavelengthText(FAR_INFRARED_STRETCH.minM)} to ${wavelengthText(FAR_INFRARED_STRETCH.maxM)}) that NASA’s picture shows as fully blocked. It is not one of the seven you guessed.`,
            matters: 'it shows that infrared and microwave are not separated by a clean line in how the air behaves.',
          },
        ]
      : []),
  ]
  return (
    <CaptionBlock
      title="Picture 1"
      intro="A map of seven kinds of light, from the shortest waves (gamma rays) on the left to the longest (radio waves) on the right, showing whether each reaches the ground. It is NASA’s picture of the air, reduced to a verdict for each kind. It is the same for every learner; your guesses do not change it. It fills in one kind of light at a time, left to right."
      bullets={[
        <>
          <strong>The strip across the top</strong> is the spectrum. Each box is one kind of light, with its range of wavelengths beneath it. Only the visible box is in colour, because it is the only kind your eyes can see.
        </>,
        <>
          <strong>The three rows</strong> are the three possible answers. The row a dot sits in is the verdict for that kind of light.
        </>,
        <>
          <strong>A cyan dot</strong> is the verdict calculated here from NASA’s picture. <strong>A white ring joined to a YOUR GUESS box</strong> is your guess. The ring only marks the row you chose; it has no size or position of its own.
        </>,
        ...(stage >= FIRST_STAGE_OF_STRETCH
          ? [
              <>
                <strong>The grey dashed box</strong> between infrared and microwave is a stretch that NASA’s picture shows as blocked. It sits in the gap between the two ranges used here, and it was not one of your seven guesses.
              </>,
            ]
          : []),
        <>
          <strong>Units.</strong> A nanometre (nm) is a billionth of a metre. A micrometre (µm) is a millionth of a metre, a millimetre (mm) a thousandth, and m is a metre. “Mostly reaches” means that at least {reaches} of that kind’s wavelengths get through; “mostly
          blocked” means that at most {blocked} do; “partly” is anything in between. The percentage under each dot is the share of that kind’s wavelengths that get through, worked out from NASA’s picture.
        </>,
      ]}
      worked={
        stage >= stageOfBand('visible') ? (
          <>
            For visible light ({bandRangeText('visible')}) the dot sits in “Mostly reaches the ground”: across that range, NASA’s picture shows between about {percent(visible.min)} and {percent(visible.max)} of the light blocked, and all of the range is below the halfway mark, so{' '}
            {percent(bandShareThrough('visible'))} of it counts as getting through. Find your white ring beside the dot for visible light and for each of the other six kinds. The tutor will go through all seven with you.
          </>
        ) : null
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Measured:</em> how much of each wavelength the air blocks was measured by NASA, shown in NASA’s published picture of atmospheric opacity (an illustration, so every value is approximate, for a clear day at sea level). <em>Calculated here:</em> each verdict and
          percentage is worked out from that picture by a rule (the share of each kind’s wavelengths where less than half the light is blocked). Gamma rays are shorter than the picture’s scale, so their verdict comes from NASA’s statement that the atmosphere blocks them. <em>Imagined:</em>{' '}
          nothing, except your own white guesses.
        </>
      }
    />
  )
}


// ---- Picture 2: how much of this wavelength does the air block? (Part 2) ----
// Drawn from the traced curve (131 values read from NASA's chart; see the physics module). The marker follows the slider. Pink is the learner's own trial value (Part 2); the filled shape is
// NASA's picture, coloured by band; the right-hand panel is a stated fact (above the atmosphere nothing blocks the light), not a measurement. White is not used here: Picture 2 carries no guess.
const P2_W = 920
const P2_H = 450
const PLOT_X = 70
const PLOT_W = 600
const PLOT_TOP = 92
const PLOT_BOTTOM = 292
const PLOT_H = PLOT_BOTTOM - PLOT_TOP
const LOG_MIN = OPACITY_LOG_START // -10
const LOG_MAX = OPACITY_LOG_START + OPACITY_LOG_STEP * (GROUND_OPACITY.length - 1) // 3
const PINK = '#f472b6'
const SKY = '#93c5fd'

const xOfLog = (log: number) => PLOT_X + ((log - LOG_MIN) / (LOG_MAX - LOG_MIN)) * PLOT_W
const yOfOpacity = (opacity: number) => PLOT_BOTTOM - opacity * PLOT_H

const BAND_COLOURS: Record<LightBandId | 'farInfrared', string> = {
  gamma: '#a78bfa',
  xray: '#818cf8',
  ultraviolet: '#60a5fa',
  visible: 'url(#why-visible-colours-2)',
  infrared: '#f87171',
  farInfrared: '#94a3b8',
  microwave: '#fbbf24',
  radio: '#34d399',
}

interface Region {
  id: LightBandId | 'farInfrared'
  name: string
  lo: number
  hi: number
}
/** The regions along the axis, each clipped to the chart's range: the seven bands and the far-infrared stretch. Gamma rays are shorter than the chart and have no region. */
function regions(): Region[] {
  const out: Region[] = []
  const clip = (m: number) => Math.min(Math.max(Math.log10(m), LOG_MIN), LOG_MAX)
  for (const band of LIGHT_BANDS) {
    if (band.minM === null) continue
    out.push({ id: band.id, name: band.name, lo: clip(band.minM), hi: clip(band.maxM) })
    if (band.id === 'infrared') out.push({ id: 'farInfrared', name: 'Far infrared and sub-mm', lo: clip(FAR_INFRARED_STRETCH.minM), hi: clip(FAR_INFRARED_STRETCH.maxM) })
  }
  return out
}

const TICKS: { log: number; label: string }[] = [
  { log: -10, label: '0.1 nm' },
  { log: -9, label: '1 nm' },
  { log: -8, label: '10 nm' },
  { log: -7, label: '100 nm' },
  { log: -6, label: '1 µm' },
  { log: -5, label: '10 µm' },
  { log: -4, label: '100 µm' },
  { log: -3, label: '1 mm' },
  { log: -2, label: '1 cm' },
  { log: -1, label: '10 cm' },
  { log: 0, label: '1 m' },
  { log: 1, label: '10 m' },
  { log: 2, label: '100 m' },
  { log: 3, label: '1 km' },
]

/** Where the slider sits, as log10 of the wavelength in metres (the slider's value). */
export const SLIDER_LOG_MIN = LOG_MIN
export const SLIDER_LOG_MAX = LOG_MAX
export const SLIDER_DEFAULT_LOG = -6.26 // about 550 nanometres, in the middle of the visible range

export function PictureTwo({ log, telescope }: { log: number; telescope: TelescopeId | null }) {
  const wavelength = Math.pow(10, log)
  const opacity = groundOpacityAt(wavelength)
  const markerX = xOfLog(log)
  const curve = GROUND_OPACITY.map((o, i) => `${xOfLog(LOG_MIN + OPACITY_LOG_STEP * i).toFixed(1)},${yOfOpacity(o).toFixed(1)}`)
  const shape = `M ${PLOT_X},${PLOT_BOTTOM} L ${curve.join(' L ')} L ${PLOT_X + PLOT_W},${PLOT_BOTTOM} Z`
  const regionList = regions()
  const labelText = `At the ground: ${percent(opacity)} blocked`
  const labelW = 190
  const labelX = Math.min(Math.max(markerX - labelW / 2, PLOT_X), PLOT_X + PLOT_W - labelW)
  const tele = telescope === null ? null : TELESCOPE_BANDS.find((b) => b.id === telescope)!
  const PANEL_X = 722
  const PANEL_W = 150
  return (
    <svg viewBox={`0 0 ${P2_W} ${P2_H}`} width="100%" style={svgStyle} role="img" aria-label="Picture 2: how much of each wavelength of light the air blocks on the way to the ground, with a marker you move">
      <defs>
        <linearGradient id="why-visible-colours-2" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7c3aed" />
          <stop offset="0.2" stopColor="#2563eb" />
          <stop offset="0.4" stopColor="#16a34a" />
          <stop offset="0.65" stopColor="#facc15" />
          <stop offset="1" stopColor="#dc2626" />
        </linearGradient>
        {regionList.map((r) => (
          <clipPath key={r.id} id={`why-clip-${r.id}`}>
            <rect x={xOfLog(r.lo)} y={PLOT_TOP - 2} width={Math.max(xOfLog(r.hi) - xOfLog(r.lo), 0.5)} height={PLOT_H + 4} />
          </clipPath>
        ))}
      </defs>
      <SvgLines x={20} y={22} lines={['Picture 2. How much of each wavelength does the air block on its way down to the ground?']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={PLOT_X} y={PLOT_TOP - 40} lines={['At the ground (NASA’s picture of the air)']} fill={TEXT_COLOR} size={11} bold />

      {/* grid and the vertical axis */}
      {[0, 0.5, 1].map((o) => (
        <g key={o}>
          <line x1={PLOT_X} y1={yOfOpacity(o)} x2={PLOT_X + PLOT_W} y2={yOfOpacity(o)} stroke="#334155" strokeWidth={1} strokeDasharray={o === 0.5 ? '3 4' : undefined} />
          <SvgLines x={PLOT_X - 8} y={yOfOpacity(o) + 3} lines={[percent(o)]} fill={MUTED_COLOR} size={10} anchor="end" />
        </g>
      ))}
      <g transform={`rotate(-90 22 ${PLOT_TOP + PLOT_H / 2})`}>
        <SvgLines x={22} y={PLOT_TOP + PLOT_H / 2 + 4} lines={['How much of the light is blocked']} fill={MUTED_COLOR} size={10} bold anchor="middle" />
      </g>

      {/* the filled shape, coloured by band, and its outline */}
      <rect x={PLOT_X} y={PLOT_TOP} width={PLOT_W} height={PLOT_H} fill="#0e1630" />
      {regionList.map((r) => (
        <path key={r.id} d={shape} fill={BAND_COLOURS[r.id]} fillOpacity={0.7} clipPath={`url(#why-clip-${r.id})`} />
      ))}
      <polyline points={curve.join(' ')} fill="none" stroke="#f8fafc" strokeWidth={1.5} strokeLinejoin="round" />
      <SvgLines x={PLOT_X + 6} y={PLOT_TOP + 14} lines={['◀ Gamma rays: shorter still']} fill={TEXT_COLOR} size={9} />

      {/* the horizontal axis: wavelength, ticks and the bands */}
      <line x1={PLOT_X} y1={PLOT_BOTTOM} x2={PLOT_X + PLOT_W} y2={PLOT_BOTTOM} stroke={MUTED_COLOR} strokeWidth={1.5} />
      {TICKS.map((tick) => (
        <g key={tick.log}>
          <line x1={xOfLog(tick.log)} y1={PLOT_BOTTOM} x2={xOfLog(tick.log)} y2={PLOT_BOTTOM + 5} stroke={MUTED_COLOR} />
          <SvgLines x={xOfLog(tick.log)} y={PLOT_BOTTOM + 17} lines={[tick.label]} fill={MUTED_COLOR} size={9} anchor="middle" />
        </g>
      ))}
      <SvgLines x={PLOT_X + PLOT_W / 2} y={PLOT_BOTTOM + 34} lines={['Wavelength (each step to the right is ten times longer)']} fill={MUTED_COLOR} size={10} bold anchor="middle" />
      {regionList.map((r) => {
        const mid = (xOfLog(r.lo) + xOfLog(r.hi)) / 2
        const narrow = xOfLog(r.hi) - xOfLog(r.lo) < 62
        const y = PLOT_BOTTOM + (narrow ? 66 : 50)
        return (
          <g key={`label-${r.id}`}>
            {narrow && <line x1={mid} y1={PLOT_BOTTOM + 38} x2={mid} y2={y - 11} stroke={BAND_COLOURS[r.id].startsWith('url') ? '#facc15' : BAND_COLOURS[r.id]} strokeWidth={1.5} />}
            <SvgLines x={mid} y={y} lines={[r.name]} fill={BAND_COLOURS[r.id].startsWith('url') ? '#facc15' : BAND_COLOURS[r.id]} size={10} bold anchor="middle" />
          </g>
        )
      })}

      {/* a telescope's range, when a telescope button is chosen */}
      {tele !== null && (
        <g>
          <rect x={xOfLog(Math.log10(tele.minM))} y={PLOT_TOP} width={Math.max(xOfLog(Math.log10(tele.maxM)) - xOfLog(Math.log10(tele.minM)), 2)} height={PLOT_H} fill={PINK} fillOpacity={0.18} stroke={PINK} strokeWidth={1.5} strokeDasharray="5 3" />
          <SvgLines x={xOfLog(Math.log10(tele.minM))} y={PLOT_BOTTOM + 92} lines={[`${tele.name} sees ${wavelengthText(tele.minM)} to ${wavelengthText(tele.maxM)}`]} fill={PINK} size={10} bold />
        </g>
      )}

      {/* the marker that follows the slider */}
      <line x1={markerX} y1={PLOT_TOP - 4} x2={markerX} y2={PLOT_BOTTOM} stroke={PINK} strokeWidth={2.5} />
      <circle cx={markerX} cy={yOfOpacity(opacity)} r={6} fill={PINK} stroke="#0b1020" strokeWidth={2} />
      <rect x={labelX} y={PLOT_TOP - 36} width={labelW} height={30} rx={4} fill="#0b1020" stroke={PINK} strokeWidth={2} />
      <SvgLines x={labelX + labelW / 2} y={PLOT_TOP - 22} lines={[labelText]} fill={PINK} size={10} bold anchor="middle" />
      <SvgLines x={labelX + labelW / 2} y={PLOT_TOP - 10} lines={[`wavelength ${wavelengthText(wavelength)}`]} fill={TEXT_COLOR} size={9} anchor="middle" />

      {/* the panel on the right: the same wavelength above the atmosphere */}
      <SvgLines x={PANEL_X} y={PLOT_TOP - 40} lines={['Above the atmosphere']} fill={TEXT_COLOR} size={11} bold />
      <rect x={PANEL_X} y={PLOT_TOP} width={PANEL_W} height={PLOT_H} fill="#0e1630" stroke="#334155" strokeWidth={1} />
      {[0, 1].map((o) => (
        <SvgLines key={o} x={PANEL_X + PANEL_W + 6} y={yOfOpacity(o) + 3} lines={[percent(o)]} fill={MUTED_COLOR} size={9} />
      ))}
      <line x1={PANEL_X} y1={yOfOpacity(aboveAtmosphereOpacity(wavelength))} x2={PANEL_X + PANEL_W} y2={yOfOpacity(aboveAtmosphereOpacity(wavelength))} stroke={SKY} strokeWidth={3} />
      <circle cx={PANEL_X + PANEL_W / 2} cy={yOfOpacity(aboveAtmosphereOpacity(wavelength))} r={6} fill={PINK} stroke="#0b1020" strokeWidth={2} />
      <SvgLines x={PANEL_X + PANEL_W / 2} y={yOfOpacity(0.5)} lines={[`${percent(aboveAtmosphereOpacity(wavelength))} blocked`, 'nothing in the way']} fill={SKY} size={11} bold anchor="middle" />
      <SvgLines x={PANEL_X + PANEL_W / 2} y={yOfOpacity(0.5) + 42} lines={['(a stated fact,', 'not a measurement)']} fill={MUTED_COLOR} size={9} anchor="middle" />
      <SvgLines x={PANEL_X + PANEL_W / 2} y={PLOT_BOTTOM + 17} lines={[`at ${wavelengthText(wavelength)}`]} fill={MUTED_COLOR} size={9} anchor="middle" />

      {/* legend */}
      <circle cx={30} cy={P2_H - 26} r={6} fill={PINK} stroke="#0b1020" strokeWidth={2} />
      <SvgLines x={44} y={P2_H - 22} lines={['The wavelength you chose with the slider (a trial value, yours to change)']} fill={TEXT_COLOR} size={10} />
      <rect x={470} y={P2_H - 32} width={22} height={11} fill="#60a5fa" fillOpacity={0.7} stroke="#f8fafc" strokeWidth={1} />
      <SvgLines x={500} y={P2_H - 22} lines={['NASA’s picture of the air, coloured by kind of light']} fill={TEXT_COLOR} size={10} />
    </svg>
  )
}

/** The words under the slider: which kind of light the chosen wavelength is, how much is blocked at the ground, and whether it counts as getting through. */
export function readoutLines(log: number): { band: string; blocked: string; verdict: string } {
  const wavelength = Math.pow(10, log)
  const id = bandAtWavelength(wavelength)
  const opacity = groundOpacityAt(wavelength)
  const band = id === 'farInfrared' ? 'far infrared and sub-millimetre' : id === null ? 'beyond the chart' : (id === 'xray' ? 'X-ray' : LIGHT_BANDS.find((b) => b.id === id)!.name.toLowerCase())
  const gets = opacity < OPACITY_BLOCK_THRESHOLD
  return {
    band,
    blocked: percent(opacity),
    verdict: gets ? `Less than half is blocked, so this wavelength counts as getting through.` : `Half or more is blocked, so this wavelength does not count as getting through.`,
  }
}

/** A telescope's line for the note under Picture 2: how much of its range would get through at the ground. Every number is the module's. */
export function telescopeLine(id: TelescopeId): string {
  const t = TELESCOPE_BANDS.find((b) => b.id === id)!
  return `${t.name} sees ${wavelengthText(t.minM)} to ${wavelengthText(t.maxM)}. If it stood on the ground, about ${percent(telescopeShareThroughOnGround(id))} of that range would get through (less than half blocked).`
}

// ---- The caption ("How to read Picture 2"), Claude's DRAFT of 2026-12-20 ----
export function pictureTwoCaption(): ReactNode {
  const infrared = bandOpacityRange('infrared')!
  const webbMid = telescopeMiddleWavelengthM('webb')
  const webbOpacity = groundOpacityAt(webbMid)
  const webbShare = telescopeShareThroughOnGround('webb')
  const lookFor: LookFor[] = [
    {
      look: 'the pink marker and its label, after you press each telescope button in turn.',
      means: 'how much of the light at that telescope’s wavelengths the air would block if the telescope stood on the ground.',
      matters: 'the more that is blocked, the stronger the reason to fly the telescope above the air.',
    },
    {
      look: 'the panel on the right, "Above the atmosphere".',
      means: 'nothing blocks any wavelength above the air, so the marker sits at 0% whatever you choose.',
      matters: 'this is why a telescope in space can look at every kind of light.',
    },
    {
      look: 'the narrow dips in the infrared part of the shape.',
      means: `a few wavelengths of infrared get through, the lowest dip being about ${percent(infrared.min)} blocked, between stretches that do not.`,
      matters: 'this is why some telescopes on high, dry mountains can still do some infrared work, while others need space.',
    },
  ]
  return (
    <CaptionBlock
      title="Picture 2"
      intro="NASA’s picture of how much of each wavelength the air blocks on the way down to the ground, drawn as a graph. You choose a wavelength with the slider or a telescope button, and the picture marks it. The graph is the same for everyone; only the marker moves."
      bullets={[
        <>
          <strong>The coloured, filled shape</strong> is how much light is blocked at each wavelength. Where the shape reaches the top (100%), none of that light reaches the ground. Where it sits at the bottom (0%), all of it does. Each kind of light has its own colour; visible light is in its
          real colours.
        </>,
        <>
          <strong>The labels along the bottom</strong> name the seven kinds of light, and the far-infrared stretch that sits between infrared and microwave. Each step to the right is a wavelength ten times longer, so the scale is not even: it is a “log scale”, which lets one graph hold
          waves from a tenth of a nanometre to a kilometre. Gamma rays are shorter than the left edge of the graph.
        </>,
        <>
          <strong>The pink marker</strong> follows the slider. Beside it: “At the ground: X% blocked”, the share of the light at that wavelength that the air takes in. Pink marks your own trial value, not a measurement.
        </>,
        <>
          <strong>The panel on the right</strong> shows the same wavelength above the atmosphere: 0% blocked, because there is nothing in the way. It is a stated fact about what “above the atmosphere” means, not something measured.
        </>,
        <>
          <strong>The pink dashed box</strong> appears when you press a telescope button. It covers the wavelengths that telescope looks at.
        </>,
        <>
          <strong>Units.</strong> nm is a billionth of a metre, µm a millionth, mm a thousandth, cm a hundredth, m a metre and km a thousand metres. “100% blocked” means none gets through; “0% blocked” means all of it does.
        </>,
      ]}
      worked={
        <>
          Press the Webb button. Webb looks at {wavelengthText(TELESCOPE_BANDS.find((b) => b.id === 'webb')!.minM)} to {wavelengthText(TELESCOPE_BANDS.find((b) => b.id === 'webb')!.maxM)}. The button puts the marker in the middle of that range, at about {wavelengthText(webbMid)}, where NASA’s picture shows
          about {percent(webbOpacity)} blocked at the ground. Across Webb’s whole range, about {percent(webbShare)} of the wavelengths would get through if it stood on the ground. Above the air, every one of them gets through.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Measured:</em> how much of each wavelength the air blocks was measured by NASA, shown in NASA’s published picture of atmospheric opacity (an illustration, so every value is approximate, for a clear day at sea level). <em>Calculated here:</em> the numbers on the graph are read from that
          picture (131 points, smoothed), and each telescope’s share is worked out from them. The wavelengths of the telescope buttons come from each mission’s official pages; Chandra’s and Planck’s are converted here from energy and from frequency. <em>Imagined:</em> nothing. “Above the atmosphere”
          is a stated fact, and your slider setting is your own trial value.
        </>
      }
    />
  )
}

// ---- Picture 3 (the field guide): where each of the eight telescopes looks ----
// The same wavelength scale as Picture 2, with a small copy of NASA's curve on top and one bar per telescope below. Green is a range stated by the mission's own page; cyan is converted here (Chandra from energy,
// Planck from frequency). Every number is the physics module's (CLAUDE.md §9). Nothing here is white: Picture 3 carries no guess.
const P3_W = 920
const P3_H = 470
const P3_X = 130
const P3_PLOT_W = 760
const P3_CURVE_TOP = 56
const P3_CURVE_BOTTOM = 136
const P3_ROW_TOP = 186
const P3_ROW_STEP = 30
const xOfLog3 = (log: number) => P3_X + ((log - LOG_MIN) / (LOG_MAX - LOG_MIN)) * P3_PLOT_W
const yOfOpacity3 = (opacity: number) => P3_CURVE_BOTTOM - opacity * (P3_CURVE_BOTTOM - P3_CURVE_TOP)
const GREEN = '#4ade80'
const CONVERTED: TelescopeId[] = ['chandra', 'planck']

export function PictureThree() {
  const curve = GROUND_OPACITY.map((o, i) => `${xOfLog3(LOG_MIN + OPACITY_LOG_STEP * i).toFixed(1)},${yOfOpacity3(o).toFixed(1)}`)
  const shape = `M ${P3_X},${P3_CURVE_BOTTOM} L ${curve.join(' L ')} L ${P3_X + P3_PLOT_W},${P3_CURVE_BOTTOM} Z`
  return (
    <svg viewBox={`0 0 ${P3_W} ${P3_H}`} width="100%" style={svgStyle} role="img" aria-label="Picture 3: the wavelengths each of the eight space telescopes looks at, under NASA's picture of how much the air blocks">
      <SvgLines x={20} y={22} lines={['Picture 3. Where each of the eight telescopes looks, beside how much the air blocks']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={P3_CURVE_TOP + 14} lines={['The air blocks', '(NASA’s picture)']} fill={MUTED_COLOR} size={10} bold />
      <SvgLines x={P3_X - 8} y={P3_CURVE_TOP + 4} lines={['100%']} fill={MUTED_COLOR} size={9} anchor="end" />
      <SvgLines x={P3_X - 8} y={P3_CURVE_BOTTOM + 3} lines={['0%']} fill={MUTED_COLOR} size={9} anchor="end" />
      <rect x={P3_X} y={P3_CURVE_TOP} width={P3_PLOT_W} height={P3_CURVE_BOTTOM - P3_CURVE_TOP} fill="#0e1630" />
      <path d={shape} fill="#94a3b8" fillOpacity={0.4} />
      <polyline points={curve.join(' ')} fill="none" stroke="#f8fafc" strokeWidth={1.25} strokeLinejoin="round" />

      <line x1={P3_X} y1={P3_CURVE_BOTTOM} x2={P3_X + P3_PLOT_W} y2={P3_CURVE_BOTTOM} stroke={MUTED_COLOR} strokeWidth={1.5} />
      {TICKS.map((tick) => (
        <g key={tick.log}>
          <line x1={xOfLog3(tick.log)} y1={P3_CURVE_BOTTOM} x2={xOfLog3(tick.log)} y2={P3_CURVE_BOTTOM + 5} stroke={MUTED_COLOR} />
          <line x1={xOfLog3(tick.log)} y1={P3_ROW_TOP - 14} x2={xOfLog3(tick.log)} y2={P3_ROW_TOP + 8 * P3_ROW_STEP - 12} stroke="#334155" strokeWidth={1} strokeDasharray="2 4" />
          <SvgLines x={xOfLog3(tick.log)} y={P3_CURVE_BOTTOM + 17} lines={[tick.label]} fill={MUTED_COLOR} size={9} anchor="middle" />
        </g>
      ))}
      <SvgLines x={P3_X + P3_PLOT_W / 2} y={P3_CURVE_BOTTOM + 34} lines={['Wavelength (each step to the right is ten times longer)']} fill={MUTED_COLOR} size={10} bold anchor="middle" />

      {TELESCOPE_BANDS.map((tele, i) => {
        const y = P3_ROW_TOP + i * P3_ROW_STEP
        const x1 = xOfLog3(Math.log10(tele.minM))
        const x2 = xOfLog3(Math.log10(tele.maxM))
        const colour = CONVERTED.includes(tele.id) ? CYAN : GREEN
        const label = `${wavelengthText(tele.minM)} to ${wavelengthText(tele.maxM)}, ${percent(telescopeShareThroughOnGround(tele.id))} gets through at the ground`
        const labelOnRight = x2 < P3_X + P3_PLOT_W * 0.55
        return (
          <g key={tele.id}>
            <SvgLines x={20} y={y + 12} lines={[tele.name]} fill={TEXT_COLOR} size={12} bold />
            <rect x={x1} y={y} width={Math.max(x2 - x1, 4)} height={16} fill={colour} fillOpacity={0.55} stroke={colour} strokeWidth={1.5} />
            {labelOnRight ? <SvgLines x={x2 + 8} y={y + 12} lines={[label]} fill={colour} size={10} bold /> : <SvgLines x={x1 - 8} y={y + 12} lines={[label]} fill={colour} size={10} bold anchor="end" />}
          </g>
        )
      })}

      <rect x={30} y={P3_H - 32} width={22} height={11} fill={GREEN} fillOpacity={0.55} stroke={GREEN} strokeWidth={1.5} />
      <SvgLines x={60} y={P3_H - 22} lines={['A range stated by the mission’s own page']} fill={TEXT_COLOR} size={10} />
      <rect x={330} y={P3_H - 32} width={22} height={11} fill={CYAN} fillOpacity={0.55} stroke={CYAN} strokeWidth={1.5} />
      <SvgLines x={360} y={P3_H - 22} lines={['A range converted here (Chandra from energy, Planck from frequency)']} fill={TEXT_COLOR} size={10} />
    </svg>
  )
}

export function pictureThreeCaption(): ReactNode {
  const webb = TELESCOPE_BANDS.find((b) => b.id === 'webb')!
  const lookFor: LookFor[] = [
    {
      look: 'the bars for Chandra and Planck, and the faint shape directly above each.',
      means: `both bars sit under stretches where NASA’s picture reaches the top (100% blocked); only ${percent(telescopeShareThroughOnGround('chandra'))} of Chandra’s range and ${percent(telescopeShareThroughOnGround('planck'))} of Planck’s would get through at the ground.`,
      matters: 'for these two, the air’s blocking makes a strong case for flying the telescope.',
    },
    {
      look: 'the bars for Hubble and Webb, which reach across both low and high parts of the faint shape.',
      means: `about ${percent(telescopeShareThroughOnGround('hubble'))} of Hubble’s range and ${percent(telescopeShareThroughOnGround('webb'))} of Webb’s would get through, with the rest blocked.`,
      matters: 'these are the telescopes for which the air blocks part of what they look at and lets the rest through.',
    },
    {
      look: 'the bars for TESS, Gaia, Euclid and Roman, which lie mostly under the low part of the faint shape.',
      means: `most of what they look at gets through at the ground: ${percent(telescopeShareThroughOnGround('tess'))} for TESS, ${percent(telescopeShareThroughOnGround('gaia'))} for Gaia, ${percent(telescopeShareThroughOnGround('euclid'))} for Euclid and ${percent(telescopeShareThroughOnGround('roman'))} for Roman.`,
      matters: 'the air’s blocking does not explain on its own why these four fly. NASA’s page on Hubble names other reasons, such as blur from the air and light from cities, and each telescope’s own chapter asks what it was built to do.',
    },
  ]
  return (
    <CaptionBlock
      title="Picture 3"
      intro="The wavelengths each of the eight telescopes in this group looks at, drawn on the same scale as Picture 2, with a small copy of NASA’s picture of the air above them. The telescopes are listed in the order they were launched. The picture is the same for everyone and has no controls."
      bullets={[
        <>
          <strong>The grey, filled shape at the top</strong> is NASA’s picture from Picture 2, made smaller. Where it reaches the top (100%), none of the light reaches the ground; where it sits at the bottom (0%), all of it does.
        </>,
        <>
          <strong>Each bar</strong> is the range of wavelengths one telescope looks at. A longer bar means a wider range on this scale, not a bigger telescope. The writing beside it gives the range and the share of that range that would get through to the ground (Table 2).
        </>,
        <>
          <strong>Green bars</strong> are ranges stated on the mission’s own pages. <strong>Cyan bars</strong> are converted here: Chandra’s from energy (0.2 to 10 keV) and Planck’s from frequency (27 GHz to 1 THz).
        </>,
        <>
          <strong>The dotted lines</strong> run down from each tick so that you can follow a wavelength from the shape above to the bars below. Each step to the right is ten times longer, which is why one picture can hold wavelengths from a tenth of a nanometre to a kilometre.
        </>,
        <>
          <strong>Units.</strong> nm is a billionth of a metre, µm a millionth, mm a thousandth, cm a hundredth, m a metre and km a thousand metres.
        </>,
      ]}
      worked={
        <>
          Find Webb. Its bar runs from {wavelengthText(webb.minM)} to {wavelengthText(webb.maxM)}, which is {Math.log10(webb.maxM / webb.minM).toFixed(2)} steps of ten on this scale. Under it the faint shape rises and falls, and about {percent(telescopeShareThroughOnGround('webb'))} of that range has less than half
          of its light blocked at the ground.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Measured:</em> how much of each wavelength the air blocks was measured by NASA (an illustration, so approximate, for a clear day at sea level). <em>Stated by the missions:</em> the wavelength ranges of Hubble, Gaia, TESS, Webb, Euclid and Roman, from their own pages, read on
          20 and 21 December 2026 through a tool that summarises pages. <em>Calculated here:</em> Chandra’s and Planck’s ranges (converted), and every share. <em>Imagined:</em> nothing.
        </>
      }
    />
  )
}
