import type { ReactNode } from 'react'
import {
  HUBBLE_RANGE,
  WAVELENGTH_CHOICES,
  wavelengthGuessUm,
  WEBB_INSTRUMENTS,
  WEBB_RANGE,
  WEBB_TECH,
  webbNumbers,
  GREEN_NM,
  guessWavelengthNm,
  LYMAN_ALPHA_NM,
  MOM_Z14,
  waveExceedsWindow,
  WAVE_WINDOW_NM,
  wavesInWindow,
  type Landing,
  type WavelengthChoiceId,
} from '../physics/webbChapter'
import { CaptionBlock } from './BlackHoleGrowthPictures'
import { CYAN, Diamond, lowerFirst, MUTED_COLOR, SvgLines, svgStyle, TEXT_COLOR } from './ChandraChapterPictures'
import type { LookFor } from './WideBinariesExperiment'

// Our Eyes in Space, Chapter 6 (Webb): NASA's labelled spacecraft diagram (introduction) and Picture 1 ("Where does green light from MoM-z14 land?") with its caption.
// Spec: docs/experiments/our-eyes-in-space/chapter-06-webb.md. All wording is Claude's DRAFT of 2026-12-23, for the owner's approval (CLAUDE.md §28.1).
// Every number drawn or written here is read from the physics module (CLAUDE.md §9); this file only draws it. Colours: cyan is the real value for this page, green marks where the green light starts (a reference),
// grey bars are the telescopes' ranges as NASA states them, and white is always the learner's guess (CLAUDE.md §14). The real marks sit on and below the axis and the guess above it.

const YOURS_COLOR = '#ffffff'
export const GREEN = '#4ade80'

/** A wavelength in micrometres with as few digits as read well: 8.492 becomes "8.49 micrometres", 0.55 "0.55 micrometres", 1 "1 micrometre". */
/** A wavelength number with float noise removed: 121.59999999999995 becomes 121.6. */
export function nmText(x: number): string {
  return Number(x.toPrecision(6)).toLocaleString('en-US', { maximumFractionDigits: 6 })
}

export function micrometreText(um: number): string {
  const digits = um >= 10 ? 3 : um >= 1 ? 3 : 2
  const x = Number(um.toPrecision(digits))
  return `${x.toLocaleString('en-US', { maximumFractionDigits: 4 })} ${x === 1 ? 'micrometre' : 'micrometres'}`
}

export const NASA_DIAGRAM_URL = 'https://science.nasa.gov/asset/webb/webb-telescope-spacecraft-diagram/'
export const NASA_GUIDELINES_URL = 'https://www.nasa.gov/nasa-brand-center/images-and-media/'

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

// ---- NASA's labelled diagram of the spacecraft (used unchanged, full size as downloaded) ----
export function WebbDiagram() {
  return (
    <img
      src={`${import.meta.env.BASE_URL}images/our-eyes-webb/webb-spacecraft-diagram-2400.jpg`}
      width={2400}
      height={1265}
      loading="lazy"
      alt="NASA's labelled diagram of the James Webb Space Telescope. On the left, the cold side, with the primary mirror, the secondary mirror, the sunshield and the Integrated Science Instrument Module labelled. On the right, the hot side, with the solar panel, high gain antenna, momentum trim tab, star trackers, sunshield and spacecraft bus labelled."
      style={{ display: 'block', width: '100%', height: 'auto', borderRadius: '8px', border: '1px solid var(--border-color, #ccc)' }}
    />
  )
}

export function webbDiagramCaption(): ReactNode {
  return (
    <>
      <strong>NASA’s labelled diagram of the James Webb Space Telescope, shown as NASA made it.</strong> The left half shows Webb from its cold side and the right half from its hot side. Every word printed on it is NASA’s.{' '}
      <em>
        Image: STScI, NASA, ESA, CSA, “Webb Telescope Spacecraft Diagram” (released 31 May 2018, last updated 28 August 2025), used unchanged at the size NASA offers it, 2,400 × 1,265 pixels. See{' '}
        <ExternalLink href={NASA_DIAGRAM_URL}>NASA’s page for the picture</ExternalLink> and{' '}
        <ExternalLink href={NASA_GUIDELINES_URL}>NASA’s media guidelines</ExternalLink>: NASA content is “generally … not subject to copyright in the United States”, and “NASA should be acknowledged as the source”.
      </em>
      <br />
      <strong>How to read this diagram.</strong>
      <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.25rem' }}>
        <li>
          <strong>The cold side (left)</strong> is the side that faces away from the Sun, Earth and Moon. The mirrors and the science instruments sit here, shielded from heat. <strong>The hot side (right)</strong> faces the Sun and Earth. The small round pictures above each heading are NASA’s artist’s pictures of the same view.
        </li>
        <li>
          <strong>Primary mirror</strong>: made up of {WEBB_TECH.segments} hexagonal segments that work together as a single mirror 6.5 metres across, made of beryllium. <strong>Secondary mirror</strong>: the small mirror on the long arms in front of the primary, which sends the light on to the instruments and can be adjusted to focus.
        </li>
        <li>
          <strong>Integrated Science Instrument Module</strong> (ISIM): the structure that holds Webb’s four science instruments.
        </li>
        <li>
          <strong>Sunshield</strong> (on both sides): {WEBB_TECH.sunshieldLayers} layers of a plastic called Kapton, which keep the heat of the Sun, Earth and Moon, and of the spacecraft’s own electronics, from reaching the mirrors and instruments.
        </li>
        <li>
          <strong>Spacecraft bus</strong>: the part that keeps the observatory running (power, pointing, radio, computers, thrusters and temperature control). <strong>Solar panel</strong>: turns sunlight into power. <strong>High gain antenna</strong>: Webb’s main data antenna, which sends its science data to Earth. <strong>Star trackers</strong>: use guide stars to point the telescope roughly. <strong>Momentum trim tab</strong>: balances the push of sunlight on the sunshield, like a trim flap on a sailing boat.
        </li>
        <li>
          <strong>Not to scale and not a photograph.</strong> It is a line drawing with labels.
        </li>
      </ul>
      <strong>Where the real picture comes from.</strong> The drawing and its words are NASA’s and STScI’s; the descriptions above are put in plainer words from the text on NASA’s page for the picture (read on 23 December 2026 through a tool that summarises pages). Nothing in it is calculated by this page, and nothing in it is imagined by this page.
    </>
  )
}

// ---- The wavelength line shared by Picture 1 (green) and Picture 2, panel A (ultraviolet): the telescopes' ranges, the axis, the real marks and the guess ----
export const P1_W = 920
const P1_H = 640
const AXIS_X = 70
const AXIS_W = 780
const AXIS_Y = 420
const LOG_MIN = -1 // 0.1 micrometre
const LOG_MAX = Math.log10(30) // 30 micrometres
const xOf = (um: number) => AXIS_X + ((Math.log10(um) - LOG_MIN) / (LOG_MAX - LOG_MIN)) * AXIS_W

const UM_TICKS: { um: number; label: string }[] = [
  { um: 0.1, label: '0.1' },
  { um: 0.2, label: '0.2' },
  { um: 0.5, label: '0.5' },
  { um: 1, label: '1' },
  { um: 2, label: '2' },
  { um: 5, label: '5' },
  { um: 10, label: '10' },
  { um: 20, label: '20' },
]

export const VIOLET = '#a78bfa'

export function VisibleBandDefs() {
  return (
    <defs>
      <linearGradient id="visibleBand" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#8b5cf6" />
        <stop offset="0.25" stopColor="#3b82f6" />
        <stop offset="0.5" stopColor="#22c55e" />
        <stop offset="0.75" stopColor="#eab308" />
        <stop offset="1" stopColor="#ef4444" />
      </linearGradient>
    </defs>
  )
}

export function LandingLineFor({ l, colour, startTitle, arrivalNote = '(calculated here)', guessId = null, guessPrefix = '', guessWord = '', axisY = AXIS_Y }: { l: Landing; colour: string; startTitle: string; arrivalNote?: string; guessId?: WavelengthChoiceId | null; guessPrefix?: string; guessWord?: string; axisY?: number }) {
  const ay = axisY
  const guess = guessId === null ? null : wavelengthGuessUm(guessId)
  const guessLabel = guessId === null ? '' : lowerFirst(WAVELENGTH_CHOICES.find((c) => c.id === guessId)!.label)
  const guessX = guess === null ? 0 : xOf(guess)
  const boxW = 330
  const boxX = Math.min(Math.max(guessX - boxW / 2, 20), P1_W - boxW - 20)
  const startX = xOf(l.emittedNm / 1000)
  const landX = xOf(l.observedUm)
  // When the start and the arrival are close, the two labels would run into each other, so the arrival's goes below the start's.
  const close = Math.abs(landX - startX) < 230
  const nircam = WEBB_INSTRUMENTS.find((i) => i.id === 'nircam')!
  const miri = WEBB_INSTRUMENTS.find((i) => i.id === 'miri')!
  const bar = (fromUm: number, toUm: number, y: number, h: number, fill: string, label: string) => (
    <g>
      <rect x={xOf(fromUm)} y={y} width={xOf(toUm) - xOf(fromUm)} height={h} fill={fill} stroke="#0b1020" strokeWidth={1} rx={2} />
      <SvgLines x={xOf(fromUm) + 6} y={y + h - 6} lines={[label]} fill={TEXT_COLOR} size={10} bold />
    </g>
  )
  return (
    <g>
      {/* the telescopes' ranges, as NASA states them */}
      <SvgLines x={AXIS_X} y={74} lines={['The light each telescope can see, as NASA states it']} fill={TEXT_COLOR} size={10.5} bold />
      {bar(HUBBLE_RANGE.fromUm, HUBBLE_RANGE.toUm, 84, 24, '#475569', `Hubble: ${HUBBLE_RANGE.fromUm} to ${HUBBLE_RANGE.toUm} micrometres`)}
      {bar(WEBB_RANGE.fromUm, WEBB_RANGE.toUm, 116, 24, '#7c3aed', `Webb: ${WEBB_RANGE.fromUm} to ${WEBB_RANGE.toUm} micrometres`)}
      {bar(nircam.range.fromUm, nircam.range.toUm, 146, 20, '#4c1d95', 'NIRCam, NIRSpec, NIRISS: 0.6 to 5')}
      {bar(miri.range.fromUm, miri.range.toUm, 170, 20, '#5b21b6', 'MIRI: 5 to 28')}
      <SvgLines x={AXIS_X + AXIS_W} y={206} lines={['The four Webb instruments’ ranges are the ones on each instrument’s NASA page; other NASA pages give slightly different ends (see the note below).']} fill={MUTED_COLOR} size={9.5} anchor="end" />

      {/* the end of Hubble's range, run down to the axis */}
      <line x1={xOf(HUBBLE_RANGE.toUm)} y1={108} x2={xOf(HUBBLE_RANGE.toUm)} y2={ay} stroke="#94a3b8" strokeWidth={1} strokeDasharray="4 4" />
      <SvgLines x={xOf(HUBBLE_RANGE.toUm) + 5} y={Math.max(ay - 150, 226)} lines={['Hubble’s range', 'ends here']} fill={MUTED_COLOR} size={9.5} />

      {/* the wavelength axis, with the band of visible light drawn on it */}
      <rect x={xOf(0.38)} y={ay - 8} width={xOf(0.7) - xOf(0.38)} height={16} fill="url(#visibleBand)" opacity={0.9} />
      <line x1={AXIS_X} y1={ay} x2={AXIS_X + AXIS_W} y2={ay} stroke={MUTED_COLOR} strokeWidth={2} />
      {UM_TICKS.map((t) => (
        <g key={t.label}>
          <line x1={xOf(t.um)} y1={ay - 6} x2={xOf(t.um)} y2={ay + 6} stroke={MUTED_COLOR} />
          <SvgLines x={xOf(t.um)} y={ay + 22} lines={[t.label]} fill={MUTED_COLOR} size={10} anchor="middle" />
        </g>
      ))}
      <SvgLines x={xOf(0.38) - 6} y={ay - 14} lines={['visible light (0.38 to 0.70)']} fill={MUTED_COLOR} size={9.5} anchor="start" />
      <SvgLines x={AXIS_X} y={ay + 40} lines={['Wavelength in micrometres. Longer waves are to the right; the ones to the right of the rainbow band are infrared.']} fill={MUTED_COLOR} size={10} bold />

      {/* the real marks: where the light starts (a reference) and where it lands (calculated here), joined by an arrow */}
      <line x1={startX + 8} y1={ay + 56} x2={landX - 10} y2={ay + 56} stroke={CYAN} strokeWidth={2} />
      <polygon points={`${landX - 10},${ay + 50} ${landX - 10},${ay + 62} ${landX},${ay + 56}`} fill={CYAN} />
      <line x1={startX} y1={ay + 8} x2={startX} y2={ay + 56} stroke={colour} strokeWidth={1.5} strokeDasharray="3 3" />
      <line x1={landX} y1={ay + 10} x2={landX} y2={ay + 56} stroke={CYAN} strokeWidth={1.5} strokeDasharray="3 3" />
      <circle cx={startX} cy={ay} r={8} fill={colour} stroke="#0b1020" strokeWidth={2} />
      <Diamond x={landX} y={ay} fill={CYAN} />
      <SvgLines x={(startX + landX) / 2} y={ay + 76} lines={[`Every wave is stretched ${l.stretch.toFixed(2)} times longer (calculated here)`]} fill={CYAN} size={10.5} bold anchor="middle" />
      <SvgLines x={startX - 4} y={ay + 100} lines={[startTitle, `${nmText(l.emittedNm)} nm = ${nmText(l.emittedNm / 1000)} micrometres`, '(a reference point, not a result)']} fill={colour} size={10} bold />
      <SvgLines x={close ? startX - 4 : landX + 40} y={close ? ay + 158 : ay + 100} anchor={close ? 'start' : 'end'} lines={['It arrives at Webb at', `${micrometreText(l.observedUm)} = ${Math.round(l.observedNm).toLocaleString('en-US')} nm`, arrivalNote]} fill={CYAN} size={10} bold />

      {/* the learner's guess, above the axis, drawn after the real marks */}
      {guess !== null && (
        <g>
          <line x1={guessX} y1={ay - 56} x2={guessX} y2={ay - 16} stroke={YOURS_COLOR} strokeWidth={4} />
          <polygon points={`${guessX - 11},${ay - 26} ${guessX + 11},${ay - 26} ${guessX},${ay - 8}`} fill={YOURS_COLOR} />
          <line x1={guessX} y1={ay - 56} x2={guessX} y2={ay - 74} stroke={YOURS_COLOR} strokeWidth={2} />
          <rect x={boxX} y={ay - 122} width={boxW} height={48} rx={4} fill="#0b1020" stroke={YOURS_COLOR} strokeWidth={2.5} />
          <SvgLines x={boxX + boxW / 2} y={ay - 104} lines={[`YOUR GUESS (${guessPrefix}):`, `${guessLabel} for ${guessWord} light`]} fill={YOURS_COLOR} size={11} bold anchor="middle" />
        </g>
      )}
    </g>
  )
}

function LandingLine({ kind, guessId, guessPrefix }: { kind: 'green' | 'ultraviolet'; guessId: WavelengthChoiceId | null; guessPrefix: string }) {
  const n = webbNumbers()
  return (
    <LandingLineFor
      l={kind === 'green' ? n.green : n.ultraviolet}
      colour={kind === 'green' ? GREEN : VIOLET}
      startTitle={`${kind === 'green' ? 'Green' : 'Ultraviolet'} light leaves the galaxy at`}
      guessId={guessId}
      guessPrefix={guessPrefix}
      guessWord={kind === 'green' ? 'green' : 'ultraviolet'}
    />
  )
}

// ---- Picture 1: where does green light from MoM-z14 land? ----
export function PictureGreenLanding({ guessId }: { guessId: WavelengthChoiceId | null }) {
  return (
    <svg viewBox={`0 0 ${P1_W} ${P1_H}`} width="100%" style={svgStyle} role="img" aria-label="Picture 1: a wavelength scale from 0.1 to 30 micrometres with the ranges that NASA states for Hubble and for Webb and its instruments, the place where green light leaves the galaxy MoM-z14, the place where it arrives, and the learner's guess">
      <VisibleBandDefs />
      <SvgLines x={20} y={24} lines={['Picture 1. Where does green light from the galaxy MoM-z14 land when Webb receives it?']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={42} lines={['Wavelength in micrometres (a micrometre is a millionth of a metre). Each step to the right is a multiple, not an equal amount (a log scale).']} fill={MUTED_COLOR} size={10} />
      <LandingLine kind="green" guessId={guessId} guessPrefix="Prediction 1" />

      {/* legend */}
      <circle cx={34} cy={P1_H - 24} r={7} fill={GREEN} />
      <SvgLines x={48} y={P1_H - 20} lines={['Where green light starts']} fill={TEXT_COLOR} size={10} />
      <Diamond x={230} y={P1_H - 24} fill={CYAN} />
      <SvgLines x={246} y={P1_H - 20} lines={['The real arrival (calculated here)']} fill={TEXT_COLOR} size={10} />
      <polygon points={`${480 - 8},${P1_H - 32} ${480 + 8},${P1_H - 32} ${480},${P1_H - 16}`} fill={YOURS_COLOR} />
      <SvgLines x={496} y={P1_H - 20} lines={['Your guess (a marker only: it has no size of its own)']} fill={TEXT_COLOR} size={10} />
    </svg>
  )
}


// ---- The caption ("How to read Picture 1"), Claude's DRAFT of 2026-12-23 ----
export function pictureGreenLandingCaption(): ReactNode {
  const n = webbNumbers()
  const lookFor: LookFor[] = [
    {
      look: 'the green dot on the line of numbers, and the cyan diamond far to its right.',
      means: `green light of ${GREEN_NM} nanometres (${micrometreText(GREEN_NM / 1000)}) leaves the galaxy at the dot and arrives at Webb at the diamond, ${micrometreText(n.green.observedUm)}, which is ${Math.round(n.green.observedNm).toLocaleString('en-US')} nanometres. The light that left as green is infrared when it arrives.`,
      matters: 'it is the number your first guess is about. It shows in one picture that a colour can change completely on the way, and that the change is not a small nudge.',
    },
    {
      look: 'the cyan arrow between them, and the words under it.',
      means: `every wave is stretched ${n.stretch.toFixed(2)} times longer, so a wave that was ${GREEN_NM} nanometres long is now ${Math.round(n.green.observedNm).toLocaleString('en-US')} nanometres long. Space is expanding, and the light is stretched with it, as NASA and ESA say.`,
      matters: `the stretch is the same for every colour from this galaxy. The galaxy’s redshift, ${MOM_Z14.z}, is the number that tells us how much.`,
    },
    {
      look: 'the diamond against the grey and violet bars: whether it is inside each telescope’s range, and which of Webb’s instruments’ bars it sits under.',
      means: `the diamond is to the right of the end of Hubble’s range (${HUBBLE_RANGE.toUm} micrometres), about ${n.green.overHubbleUpperEnd.toFixed(1)} times as far along, and inside Webb’s range, under the bar for MIRI (5 to 28 micrometres) and not under the one for the three near-infrared instruments.`,
      matters: 'it shows what the ranges are for. The picture does not say why one telescope or another did or did not find any galaxy; it shows only where this light lands against the ranges that NASA states.',
    },
    {
      look: 'your white arrow above the line of numbers, and how far it sits from the cyan diamond.',
      means: 'where your guess falls on the same scale as the real number. It is only a marker: it has no size of its own.',
      matters: 'it lets you compare your guess with the real number at a glance. The tutor goes through it with you.',
    },
  ]
  return (
    <CaptionBlock
      title="Picture 1"
      intro="A line of wavelengths, from short on the left to long on the right, each step a multiple of the one before. Above it are the ranges that NASA states for Hubble and for Webb. On it is the place where green light starts and the place where it arrives. The picture is the same for every learner; your guess does not change it."
      bullets={[
        <>
          <strong>The line of numbers</strong> is the wavelength of light in micrometres. A wavelength is the length of one wave of light, from one crest to the next. A micrometre is a millionth of a metre, and a nanometre is a thousandth of a micrometre. <strong>The rainbow band on it</strong> is visible light, the colours the eye can see, from 0.38 to 0.70 micrometres (as in Chapter 0). To its right is infrared, which the eye cannot see.
        </>,
        <>
          <strong>The grey bar</strong> is the range that NASA states for Hubble ({HUBBLE_RANGE.fromUm} to {HUBBLE_RANGE.toUm} micrometres). <strong>The violet bars</strong> are the range that NASA states for Webb ({WEBB_RANGE.fromUm} to {WEBB_RANGE.toUm} micrometres) and, beneath it, the ranges of its instruments. A dashed line marks where Hubble’s range ends.
        </>,
        <>
          <strong>The green dot</strong> is where green light starts, a reference point and not a result. <strong>The cyan diamond</strong> is where that light arrives from the galaxy MoM-z14, whose redshift is {MOM_Z14.z}. <strong>The cyan arrow</strong> joins them. <strong>The white arrow and its YOUR GUESS box</strong> are your guess for Prediction 1. They sit above the line, so that they never hide the real marks, and the arrow only marks the place that you chose.
        </>,
      ]}
      worked={
        <>
          The galaxy’s light has been stretched until every wave is {n.stretch.toFixed(2)} times longer, which is the redshift, {MOM_Z14.z}, plus 1. A wave that left at {GREEN_NM} nanometres arrives at {GREEN_NM} × {n.stretch.toFixed(2)} = {Math.round(n.green.observedNm).toLocaleString('en-US')} nanometres, which is {micrometreText(n.green.observedUm)}. No NASA, ESA or STScI page that was read states this rule; it is this page’s own working from the definition of redshift, and the Words and formulas box gives it in full.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Measured and stated by NASA, ESA and the discovery team:</em> the galaxy’s redshift of {MOM_Z14.z} (NASA and ESA, 28 January 2026; Naidu and others, arXiv:2505.11263), and the ranges of Hubble, of Webb and of its instruments (NASA’s pages). <em>Calculated here:</em> the stretch factor and the arrival wavelength; no page read gives them. <em>Chosen by this page:</em> green at {GREEN_NM} nanometres, a typical green in the middle of the visible band, and not a value that any page states. <em>Imagined:</em> nothing, except your own white guess. The pages differ a little on the ends of Webb’s range (28.5 or 28.8 micrometres) and on its instruments’ ranges; this picture uses NASA’s Fact Sheet and the instruments’ own pages, and Chapter 0 uses 28. These pages were read on 23 December 2026 through a tool that summarises pages.
        </>
      }
    />
  )
}

// ---- Picture 2: where does ultraviolet light land, and what does the stretch look like as waves? ----
const P2_H = 1050
const B_Y = 584 // panel B: its title
const WAVE_X = AXIS_X
const WAVE_W = AXIS_W
const AMP = 16

/** A sine wave of the given wavelength (nm) drawn across the window to the scale of panel B, starting at a crest; at least 1 point per pixel. */
export function wavePath(wavelengthNm: number, cy: number, windowNm: number = WAVE_WINDOW_NM): string {
  const lambdaPx = (wavelengthNm * WAVE_W) / windowNm
  const pts: string[] = []
  for (let x = 0; x <= WAVE_W; x += 1) {
    const y = cy - AMP * Math.cos((2 * Math.PI * x) / lambdaPx)
    pts.push(`${x === 0 ? 'M' : 'L'}${(WAVE_X + x).toFixed(1)} ${y.toFixed(2)}`)
  }
  return pts.join(' ')
}

export function WaveRow({ cy, wavelengthNm, stroke, dashed, bracketLabel, labelBelow, windowNm = WAVE_WINDOW_NM }: { cy: number; wavelengthNm: number; stroke: string; dashed?: boolean; bracketLabel: string; labelBelow?: boolean; windowNm?: number }) {
  const lambdaPx = (wavelengthNm * WAVE_W) / windowNm
  const bracketW = Math.min(lambdaPx, WAVE_W)
  const by = cy + 30
  return (
    <g>
      <path d={wavePath(wavelengthNm, cy, windowNm)} fill="none" stroke={stroke} strokeWidth={dashed ? 3 : 2.5} strokeDasharray={dashed ? '8 5' : undefined} />
      <line x1={WAVE_X} y1={by} x2={WAVE_X + bracketW} y2={by} stroke={stroke} strokeWidth={2} />
      <line x1={WAVE_X} y1={by - 5} x2={WAVE_X} y2={by + 5} stroke={stroke} strokeWidth={2} />
      <line x1={WAVE_X + bracketW} y1={by - 5} x2={WAVE_X + bracketW} y2={by + 5} stroke={stroke} strokeWidth={2} />
      {labelBelow ? <SvgLines x={WAVE_X} y={by + 18} lines={[bracketLabel]} fill={stroke} size={10} bold /> : <SvgLines x={WAVE_X + bracketW + 8} y={by + 4} lines={[bracketLabel]} fill={stroke} size={10} bold />}
    </g>
  )
}

export function PictureUltravioletLanding({ guessId }: { guessId: WavelengthChoiceId | null }) {
  const n = webbNumbers()
  const emitted = n.ultraviolet.emittedNm
  const arrived = n.ultraviolet.observedNm
  const guessNm = guessId === null ? null : guessWavelengthNm(guessId)
  const guessLabel = guessId === null ? '' : lowerFirst(WAVELENGTH_CHOICES.find((c) => c.id === guessId)!.label)
  const rowEmitted = B_Y + 90
  const rowArrived = rowEmitted + 112
  const rowGuess = rowArrived + 150
  const fmt = (x: number) => x.toLocaleString('en-US', { maximumFractionDigits: 1 })
  return (
    <svg viewBox={`0 0 ${P1_W} ${P2_H}`} width="100%" style={svgStyle} role="img" aria-label="Picture 2: panel A, a wavelength scale showing where ultraviolet light leaves the galaxy MoM-z14, where it arrives and the learner's guess; panel B, the same wave as it left and as it arrives and the learner's guessed wave, drawn to one scale">
      <VisibleBandDefs />
      <SvgLines x={20} y={24} lines={['Picture 2. Where does ultraviolet light from the same galaxy land, and what does the stretch look like?']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={42} lines={['Panel A: wavelength in micrometres, the same line as Picture 1. Panel B: the waves themselves, drawn to one scale of their own, below.']} fill={MUTED_COLOR} size={10} />
      <LandingLine kind="ultraviolet" guessId={guessId} guessPrefix="Prediction 2" />

      {/* panel B: the waves themselves, to one scale */}
      <line x1={20} y1={B_Y - 22} x2={P1_W - 20} y2={B_Y - 22} stroke="#334155" strokeWidth={1} />
      <SvgLines x={20} y={B_Y} lines={['Panel B. The same ultraviolet wave, as it left the galaxy and as it arrives, drawn to one scale']} fill={TEXT_COLOR} size={12} bold />
      <SvgLines x={20} y={B_Y + 18} lines={[`The length shown is ${WAVE_WINDOW_NM.toLocaleString('en-US')} nm. Along the line, every wave is drawn to the same scale; the height of the waves is only for show.`]} fill={MUTED_COLOR} size={9.5} />

      <SvgLines x={WAVE_X} y={rowEmitted - 30} lines={[`As it left the galaxy: ultraviolet, ${fmt(emitted)} nm. About ${wavesInWindow(emitted).toFixed(1)} waves fit in this length.`]} fill={VIOLET} size={10.5} bold />
      <WaveRow cy={rowEmitted} wavelengthNm={emitted} stroke={VIOLET} bracketLabel={`one wave = ${fmt(emitted)} nm`} />
      <SvgLines x={WAVE_X} y={rowArrived - 30} lines={[`As it arrives at Webb: infrared, ${fmt(arrived)} nm (calculated here). Only ${wavesInWindow(arrived).toFixed(2)} waves fit in the same length.`]} fill={CYAN} size={10.5} bold />
      <WaveRow cy={rowArrived} wavelengthNm={arrived} stroke={CYAN} bracketLabel={`one wave = ${fmt(arrived)} nm`} />

      {/* the learner's guess, a white dashed wave of the guessed length, drawn after the real waves */}
      {guessNm !== null && (
        <g>
          <rect x={WAVE_X} y={rowGuess - 96} width={380} height={48} rx={4} fill="#0b1020" stroke={YOURS_COLOR} strokeWidth={2.5} />
          <SvgLines
            x={WAVE_X + 190}
            y={rowGuess - 78}
            lines={['YOUR GUESS (Prediction 2):', `${guessLabel} for ultraviolet light = ${fmt(guessNm)} nm`]}
            fill={YOURS_COLOR}
            size={11}
            bold
            anchor="middle"
          />
          <line x1={WAVE_X + 190} y1={rowGuess - 48} x2={WAVE_X + 190} y2={rowGuess - AMP - 4} stroke={YOURS_COLOR} strokeWidth={2} />
          <WaveRow cy={rowGuess} wavelengthNm={guessNm} stroke={YOURS_COLOR} dashed bracketLabel={waveExceedsWindow(guessNm) ? 'one wave is longer than this length' : `one wave = ${fmt(guessNm)} nm`} labelBelow={waveExceedsWindow(guessNm)} />
          <SvgLines x={WAVE_X} y={rowGuess + 66} lines={[waveExceedsWindow(guessNm) ? `Your guessed wave is ${fmt(guessNm / WAVE_WINDOW_NM)} times longer than the length shown, so only a small part of one wave is drawn.` : `${wavesInWindow(guessNm).toFixed(2)} waves of your guessed length fit in the same length.`]} fill={YOURS_COLOR} size={10} />
        </g>
      )}

      {/* legend */}
      <circle cx={34} cy={P2_H - 24} r={7} fill={VIOLET} />
      <SvgLines x={48} y={P2_H - 20} lines={['Where ultraviolet light starts']} fill={TEXT_COLOR} size={10} />
      <Diamond x={230} y={P2_H - 24} fill={CYAN} />
      <SvgLines x={246} y={P2_H - 20} lines={['The real arrival (calculated here)']} fill={TEXT_COLOR} size={10} />
      <polygon points={`${480 - 8},${P2_H - 32} ${480 + 8},${P2_H - 32} ${480},${P2_H - 16}`} fill={YOURS_COLOR} />
      <SvgLines x={496} y={P2_H - 20} lines={['Your guess (a marker on the line; a wave of its own length below)']} fill={TEXT_COLOR} size={10} />
    </svg>
  )
}

// ---- The caption ("How to read Picture 2"), Claude's DRAFT of 2026-12-23 ----
export function pictureUltravioletLandingCaption(): ReactNode {
  const n = webbNumbers()
  const u = n.ultraviolet
  const fmt = (x: number) => x.toLocaleString('en-US', { maximumFractionDigits: 1 })
  const lookFor: LookFor[] = [
    {
      look: 'the violet dot and the cyan diamond on the upper line.',
      means: `ultraviolet light of ${LYMAN_ALPHA_NM} nanometres (${LYMAN_ALPHA_NM / 1000} micrometres), which the eye cannot see, leaves the galaxy at the dot and arrives at Webb at the diamond, ${micrometreText(u.observedUm)}, which is ${fmt(u.observedNm)} nanometres. It left as ultraviolet and arrives as infrared.`,
      matters: 'it is the number your second guess is about. It is the same stretch of 15.44 that moved the green light in Picture 1, so a colour that starts far to the left of the visible band lands far to the right of it.',
    },
    {
      look: 'the diamond against the grey and violet bars on the upper line.',
      means: `the diamond is inside the range that NASA states for Hubble (up to ${HUBBLE_RANGE.toUm} micrometres) and inside the range for Webb, under the bar for the three near-infrared instruments and not under MIRI’s.`,
      matters: 'it tells you which instruments cover this light, using only the ranges that NASA states. Picture 1’s green light landed under a different instrument. The picture does not say whether any telescope could or could not find this galaxy.',
    },
    {
      look: 'the three rows of waves in panel B, and the bracket under each.',
      means: `the violet row is the ultraviolet wave as it left, about ${wavesInWindow(u.emittedNm).toFixed(1)} waves in the length shown; the cyan row is the same light as it arrives, only ${wavesInWindow(u.observedNm).toFixed(2)} waves in the same length. Each bracket is one wave, and the cyan bracket is ${n.stretch.toFixed(2)} times as long as the violet one.`,
      matters: 'it shows the stretch as the thing that actually happened to the wave, not just a number on a line. Counting how many waves fit is a second way to see the same factor.',
    },
    {
      look: 'your white dashed wave and its YOUR GUESS box, and the white arrow on the upper line.',
      means: 'your guess for Prediction 2, in two forms: a marker on the line and a wave of that length. A different guess gives a different marker and a different wave. They are drawn from your guess only; they are not the real values.',
      matters: 'it lets you compare your guess with the real wave and the real place at a glance. The tutor goes through it with you.',
    },
  ]
  return (
    <CaptionBlock
      title="Picture 2"
      intro="The same galaxy, and light of a different kind. Panel A, on top, is the same line of wavelengths as Picture 1. Panel B, below it, is a second picture on its own scale: it draws the waves themselves. The picture is the same for every learner; your guess does not change it."
      bullets={[
        <>
          <strong>Panel A: the upper line.</strong> Everything on it is as in Picture 1: the grey and violet bars are the ranges that NASA states for Hubble and Webb, and the rainbow band is visible light. <strong>The violet dot</strong> is where the ultraviolet light starts, <strong>the cyan diamond</strong> is where it arrives, and <strong>the cyan arrow</strong> joins them. The ultraviolet light is the kind that hydrogen atoms give out and absorb, called Lyman alpha. NASA gives its wavelength as {LYMAN_ALPHA_NM} nanometres, and ESA says it is produced when an atom’s electron drops from the second-lowest to the lowest orbit.
        </>,
        <>
          <strong>Panel B: the waves.</strong> A wave is drawn as a wavy line. <strong>The violet wave</strong> is the ultraviolet light as it left the galaxy. <strong>The cyan wave</strong> is the same light as it arrives. Both are drawn to the same scale: the whole length shown is {WAVE_WINDOW_NM.toLocaleString('en-US')} nanometres. <strong>The bracket under each wave</strong> marks the length of one wave, from one crest to the next, so you can compare the lengths directly.
        </>,
        <>
          <strong>The white marks</strong> are your guess for Prediction 2: <strong>the white arrow and its YOUR GUESS box on the upper line</strong>, and <strong>the white dashed wave with its own YOUR GUESS box in panel B</strong>, drawn at the length you guessed. They sit apart from the real marks, so that they never hide them. The arrow on the line is only a marker; the wave in panel B has the length you chose.
        </>,
      ]}
      worked={
        <>
          The galaxy’s light has been stretched until every wave is {n.stretch.toFixed(2)} times longer. A wave that left at {LYMAN_ALPHA_NM} nanometres arrives at {LYMAN_ALPHA_NM} × {n.stretch.toFixed(2)} = {fmt(u.observedNm)} nanometres, which is {micrometreText(u.observedUm)}. Counting waves gives the same factor: {wavesInWindow(u.emittedNm).toFixed(2)} waves fit in the length shown before the stretch and {wavesInWindow(u.observedNm).toFixed(2)} after, and {wavesInWindow(u.emittedNm).toFixed(2)} ÷ {wavesInWindow(u.observedNm).toFixed(2)} = {(wavesInWindow(u.emittedNm) / wavesInWindow(u.observedNm)).toFixed(2)}.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Measured and stated by NASA, ESA, NIST and the discovery team:</em> the galaxy’s redshift of {MOM_Z14.z} (NASA and ESA, 28 January 2026; Naidu and others, arXiv:2505.11263), the ranges of Hubble, Webb and its instruments (NASA), and the wavelength of the ultraviolet line, {LYMAN_ALPHA_NM} nanometres (NASA, 5 January 2020; NIST’s hydrogen table gives 1,215.67 angstroms, which is 121.57 nanometres and rounds to the same). <em>Calculated here:</em> the stretch factor, the arrival wavelength and every count of waves; no page read gives them. <em>Drawn here:</em> the waves in panel B are drawn by this page to a scale it chose (the length shown is a drawing choice), and their height is only for show. <em>Imagined:</em> nothing, except your own white guess. These pages were read on 23 December 2026 through a tool that summarises pages.
        </>
      }
    />
  )
}
