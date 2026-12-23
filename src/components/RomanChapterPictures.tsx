import type { ReactNode } from 'react'
import {
  DETECTOR_GRID,
  detectorSideDeg,
  FIELD_CHOICES,
  fieldGuessCount,
  fieldGuessPatch,
  hubbleGridInBox,
  hubbleOverRomanPixelArea,
  PIXEL_CHOICES,
  pixelGuessCount,
  pixelGuessSquares,
  PIXEL_BLOCK_CAP,
  cameraPixels,
  type PixelChoiceId,
  hubbleIrFieldDeg2,
  hubbleIrSidesDeg,
  HUBBLE_IR,
  moonsIn,
  romanNumbers,
  WFI,
  type FieldChoiceId,
} from '../physics/romanChapter'
import { MOON_WIDTH_DEG } from '../physics/euclidChapter'
import { CaptionBlock } from './BlackHoleGrowthPictures'
import { CYAN, Diamond, lowerFirst, MUTED_COLOR, SvgLines, svgStyle, TEXT_COLOR } from './ChandraChapterPictures'
import type { LookFor } from './WideBinariesExperiment'

// Our Eyes in Space, Chapter 8 (Roman): Picture 1 ("How many of Hubble's infrared pictures fit in one of Roman's?") and its caption. Spec: docs/experiments/our-eyes-in-space/chapter-08-roman.md.
// All wording is Claude's DRAFT of 2026-12-23, for the owner's approval (CLAUDE.md §28.1). Every number drawn or written here is read from the physics module (CLAUDE.md §9); this file only draws it.
// Colours: cyan is the real value for this page, amber is one Hubble picture, grey is a reference, and white is always the learner's guess (CLAUDE.md §14).

const YOURS_COLOR = '#ffffff'
const AMBER = '#f59e0b'

export const P1_W = 920
const P1_H = 700
const SCALE = 600 // pixels per degree, for the box and the Moon
const BOX_X = 40
const BOX_Y = 120
const BOX_W = WFI.widthDeg * SCALE // 480
const BOX_H = WFI.heightDeg * SCALE // 240
const MOON_R = (MOON_WIDTH_DEG / 2) * SCALE
const MOON_CX = 750
const MOON_CY = BOX_Y + BOX_H / 2
const AXIS_X = 70
const AXIS_W = 780
const AXIS_Y = 520
const LOG_MAX = 3 // 1,000
const xOf = (count: number) => AXIS_X + (Math.log10(count) / LOG_MAX) * AXIS_W
const TICKS = [1, 3, 10, 30, 100, 300, 1000]

/** "217.7" becomes "218". */
const roundedText = (x: number) => Math.round(x).toLocaleString('en-US')

export function PictureField({ guessId }: { guessId: FieldChoiceId | null }) {
  const n = romanNumbers()
  const grid = hubbleGridInBox()
  const h = hubbleIrSidesDeg()
  const side = detectorSideDeg()
  const tileW = h.width * SCALE
  const tileH = h.height * SCALE
  const blockW = DETECTOR_GRID.columns * side * SCALE
  const blockH = DETECTOR_GRID.rows * side * SCALE
  const blockX = BOX_X + (BOX_W - blockW) / 2
  const blockY = BOX_Y + (BOX_H - blockH) / 2
  const guess = guessId === null ? null : fieldGuessCount(guessId)
  const patch = guessId === null ? null : fieldGuessPatch(guessId)
  const guessLabel = guessId === null ? '' : lowerFirst(FIELD_CHOICES.find((c) => c.id === guessId)!.label)
  const guessX = guess === null ? 0 : xOf(guess)
  const boxW = 300
  const guessBoxX = Math.min(Math.max(guessX - boxW / 2, 20), P1_W - boxW - 20)
  const realX = xOf(n.fieldRatio)
  return (
    <svg viewBox={`0 0 ${P1_W} ${P1_H}`} width="100%" style={svgStyle} role="img" aria-label="Picture 1: Roman's camera picture as a box of 18 detectors with a grid of Hubble infrared pictures drawn to the same scale and the full Moon beside it, a count scale with the real number of Hubble pictures in one Roman picture, and the learner's guess">
      <SvgLines x={20} y={24} lines={['Picture 1. How many of Hubble’s infrared pictures fit in one of Roman’s?']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={42} lines={['Above: both cameras’ pictures and the full Moon, drawn to one scale. Below: the count on a scale in which each step is a multiple (a log scale).']} fill={MUTED_COLOR} size={10} />

      {/* the box NASA gives for Roman's picture, with a grid of Hubble-size pictures drawn at the same scale */}
      <rect x={BOX_X} y={BOX_Y} width={BOX_W} height={BOX_H} fill="#0b1630" stroke={MUTED_COLOR} strokeWidth={1.5} />
      {Array.from({ length: grid.columns + 1 }, (_, i) => (
        <line key={`c${i}`} x1={BOX_X + i * tileW} y1={BOX_Y} x2={BOX_X + i * tileW} y2={BOX_Y + grid.rows * tileH} stroke={AMBER} strokeOpacity={0.28} strokeWidth={0.6} />
      ))}
      {Array.from({ length: grid.rows + 1 }, (_, j) => (
        <line key={`r${j}`} x1={BOX_X} y1={BOX_Y + j * tileH} x2={BOX_X + grid.columns * tileW} y2={BOX_Y + j * tileH} stroke={AMBER} strokeOpacity={0.28} strokeWidth={0.6} />
      ))}
      {Array.from({ length: DETECTOR_GRID.rows * DETECTOR_GRID.columns }, (_, k) => {
        const col = k % DETECTOR_GRID.columns
        const row = Math.floor(k / DETECTOR_GRID.columns)
        return <rect key={k} x={blockX + col * side * SCALE} y={blockY + row * side * SCALE} width={side * SCALE - 3} height={side * SCALE - 3} fill={CYAN} fillOpacity={0.14} stroke={CYAN} strokeWidth={1.5} />
      })}
      {/* one Hubble picture, in solid amber */}
      <rect x={BOX_X} y={BOX_Y} width={tileW} height={tileH} fill={AMBER} fillOpacity={0.9} stroke={AMBER} strokeWidth={1} />
      <line x1={BOX_X + tileW / 2} y1={BOX_Y - 4} x2={BOX_X + 40} y2={BOX_Y - 30} stroke={AMBER} strokeWidth={1.5} />
      <SvgLines x={BOX_X + 40} y={BOX_Y - 34} lines={[`One Hubble infrared picture (${HUBBLE_IR.widthArcsec}″ × ${HUBBLE_IR.heightArcsec}″)`]} fill={AMBER} size={11} bold />
      <SvgLines x={BOX_X} y={BOX_Y + BOX_H + 18} lines={['Roman’s picture: NASA’s box of 0.8° × 0.4°, with its 18 detectors in cyan']} fill={TEXT_COLOR} size={11} bold />
      <SvgLines x={BOX_X} y={BOX_Y + BOX_H + 33} lines={[`(the detectors are drawn as 3 rows of 6; the amber grid has ${grid.columns} × ${grid.rows} = ${grid.total} Hubble-size cells)`]} fill={MUTED_COLOR} size={10} />
      {patch !== null && (
        <g>
          <rect x={BOX_X + 3} y={BOX_Y + 6} width={Math.max(patch.share * BOX_W - 6, 2)} height={BOX_H - 12} fill="none" stroke={YOURS_COLOR} strokeWidth={3} strokeDasharray="8 5" />
          <SvgLines x={BOX_X + (patch.share * BOX_W) / 2} y={BOX_Y + BOX_H - 14} lines={['your guess']} fill={YOURS_COLOR} size={10} bold anchor="middle" />
        </g>
      )}

      {/* the full Moon, to the same scale */}
      <circle cx={MOON_CX} cy={MOON_CY} r={MOON_R} fill="#9ca3af" fillOpacity={0.85} stroke="#cbd5e1" strokeWidth={1.5} />
      <SvgLines x={MOON_CX} y={MOON_CY - 4} lines={['The full Moon', `${MOON_WIDTH_DEG}° across`]} fill="#ffffff" size={11} bold anchor="middle" />
      <SvgLines x={MOON_CX} y={MOON_CY + MOON_R + 20} lines={[`Roman’s picture holds about ${moonsIn(WFI.activeFieldDeg2).toFixed(1)} full Moons’ worth of sky`]} fill={MUTED_COLOR} size={10} anchor="middle" />

      {/* the count scale */}
      <line x1={AXIS_X} y1={AXIS_Y} x2={AXIS_X + AXIS_W} y2={AXIS_Y} stroke={MUTED_COLOR} strokeWidth={2} />
      {TICKS.map((t) => (
        <g key={t}>
          <line x1={xOf(t)} y1={AXIS_Y - 5} x2={xOf(t)} y2={AXIS_Y + 5} stroke={MUTED_COLOR} strokeWidth={1.5} />
          <SvgLines x={xOf(t)} y={AXIS_Y + 22} lines={[t.toLocaleString('en-US')]} fill={TEXT_COLOR} size={11} anchor="middle" />
        </g>
      ))}
      <SvgLines x={AXIS_X + AXIS_W / 2} y={AXIS_Y + 44} lines={['Hubble infrared pictures that fit in one Roman picture (a log scale)']} fill={MUTED_COLOR} size={10} anchor="middle" />
      <Diamond x={realX} y={AXIS_Y + 8} fill={CYAN} />
      <line x1={realX} y1={AXIS_Y + 18} x2={realX} y2={AXIS_Y + 62} stroke={CYAN} strokeWidth={1.5} />
      <SvgLines x={realX} y={AXIS_Y + 76} lines={[`Real: about ${roundedText(n.fieldRatio)} (${n.fieldRatio.toFixed(1)}), calculated here`]} fill={CYAN} size={11} bold anchor="middle" />
      {guess !== null && (
        <g>
          <line x1={guessX} y1={AXIS_Y - 56} x2={guessX} y2={AXIS_Y - 16} stroke={YOURS_COLOR} strokeWidth={4} />
          <polygon points={`${guessX - 11},${AXIS_Y - 26} ${guessX + 11},${AXIS_Y - 26} ${guessX},${AXIS_Y - 8}`} fill={YOURS_COLOR} />
          <line x1={guessX} y1={AXIS_Y - 56} x2={guessX} y2={AXIS_Y - 74} stroke={YOURS_COLOR} strokeWidth={2} />
          <rect x={guessBoxX} y={AXIS_Y - 122} width={boxW} height={48} rx={4} fill="#0b1020" stroke={YOURS_COLOR} strokeWidth={2.5} />
          <SvgLines x={guessBoxX + boxW / 2} y={AXIS_Y - 104} lines={['YOUR GUESS (Prediction 1):', guessLabel]} fill={YOURS_COLOR} size={11} bold anchor="middle" />
        </g>
      )}
      {patch !== null && patch.exceeds && (
        <SvgLines x={BOX_X} y={BOX_Y + BOX_H + 52} lines={[`Your guess of ${guess!.toLocaleString('en-US')} Hubble pictures would be ${patch.uncappedShare.toFixed(2)} times`, 'the whole box, so its dashed patch is cut off at the box.']} fill={YOURS_COLOR} size={10} bold />
      )}

      {/* legend */}
      <rect x={28} y={P1_H - 36} width={16} height={12} fill={CYAN} fillOpacity={0.3} stroke={CYAN} strokeWidth={1.5} />
      <SvgLines x={52} y={P1_H - 26} lines={['A Roman detector (real size and shape: 4,096 × 4,096 pixels of 0.11″)']} fill={TEXT_COLOR} size={10} />
      <rect x={470} y={P1_H - 36} width={16} height={12} fill={AMBER} />
      <SvgLines x={494} y={P1_H - 26} lines={['One Hubble infrared picture, to the same scale']} fill={TEXT_COLOR} size={10} />
    </svg>
  )
}

export function pictureFieldCaption(): ReactNode {
  const n = romanNumbers()
  const grid = hubbleGridInBox()
  const hubbleDeg2 = hubbleIrFieldDeg2()
  const lookFor: LookFor[] = [
    {
      look: 'the amber cell in the corner of the box, and the grid of amber lines that fills the box.',
      means: `the amber cell is one picture from Hubble’s infrared camera, ${HUBBLE_IR.widthArcsec} by ${HUBBLE_IR.heightArcsec} arcseconds, drawn at the same scale as the box. The grid repeats that cell across NASA’s box of 0.8° by 0.4°: ${grid.columns} cells across and ${grid.rows} down, ${grid.total} whole cells.`,
      matters: 'it lets you count, by eye, how many of Hubble’s pictures one Roman picture holds. The cell is tiny beside the box: that is the difference between the two cameras that this chapter is about.',
    },
    {
      look: 'the cyan diamond on the scale.',
      means: `the real count from the areas: ${n.fieldRatio.toFixed(1)}, which is about ${roundedText(n.fieldRatio)}. It is Roman’s ${WFI.activeFieldDeg2} square degrees divided by Hubble’s ${hubbleDeg2.toFixed(5)} square degrees. It is not ${grid.total}, the grid count, because NASA’s box of 0.8° × 0.4° (${grid.boxDeg2.toFixed(2)} square degrees) includes the gaps between the detectors, and ${WFI.activeFieldDeg2} is the area of the detectors without those gaps.`,
      matters: 'it is the number your first guess is about. It is a count of areas, so it does not depend on how the cells are laid in the box.',
    },
    {
      look: 'the full Moon beside the box.',
      means: `the Moon is ${MOON_WIDTH_DEG}° across, drawn at the same scale. Roman’s picture is about ${(WFI.widthDeg / MOON_WIDTH_DEG).toFixed(1)} Moons wide, and holds about ${moonsIn(WFI.activeFieldDeg2).toFixed(1)} Moons’ worth of sky.`,
      matters: 'it gives the sizes an everyday yardstick: one Roman picture covers more sky than the full Moon, while one Hubble picture is a tiny part of the Moon.',
    },
    {
      look: 'your white arrow above the scale, and your white dashed patch in the box.',
      means: 'your guess for Prediction 1, drawn in two ways: a marker at the count that you chose, and a dashed patch whose area is that many Hubble pictures, as a share of Roman’s picture. A different guess gives a different marker and a different patch. A guess larger than the real count gives a patch that fills the box and is cut off there.',
      matters: 'it lets you compare your guess with the real count at a glance. The tutor goes through it with you.',
    },
  ]
  return (
    <CaptionBlock
      title="Picture 1"
      intro="Two cameras’ pictures to one scale, and how many of the small one fit in the large one. Above is Roman’s picture as a box, with Hubble’s picture drawn inside it as an amber cell and the full Moon beside it. Below is a scale of the count. The picture is the same for every learner; your guess does not change it."
      bullets={[
        <>
          <strong>The large box</strong> is the area that NASA gives for Roman’s Wide Field Instrument: 0.8 by 0.4 degrees. <strong>The 18 cyan squares</strong> are its detectors, each {detectorSideDeg().toFixed(3)} degree across (4,096 pixels of 0.11 arcsecond); this page lays them out as three rows of six, while NASA’s drawing shows them in an arch. <strong>The amber cell and grid</strong> show Hubble’s infrared picture, in solid amber in the top corner and repeated as faint lines. <strong>The grey disc</strong> is the full Moon, {MOON_WIDTH_DEG} of a degree across (NASA).
        </>,
        <>
          <strong>The line of numbers</strong> counts Hubble infrared pictures, with each step a multiple of the one before (1, 3, 10, 30, 100, 300, 1,000). <strong>The cyan diamond</strong> is the real count. <strong>The white arrow and its YOUR GUESS box</strong> are your guess, and <strong>the white dashed patch in the box</strong> is a patch of the area you chose. They sit apart from the real marks, so that they never hide them.
        </>,
        <>
          <strong>Units.</strong> An arcsecond (″) is 1/3,600 of a degree. A square degree is a patch of sky one degree by one degree. “Field” means the patch of sky that a camera sees in one picture.
        </>,
      ]}
      worked={
        <>
          Hubble’s infrared picture is {HUBBLE_IR.widthArcsec}″ × {HUBBLE_IR.heightArcsec}″ = {(HUBBLE_IR.widthArcsec * HUBBLE_IR.heightArcsec).toLocaleString('en-US')} square arcseconds. A square degree is 3,600 × 3,600 = 12,960,000 square arcseconds, so that is {hubbleDeg2.toFixed(5)} square degrees. Roman’s picture is {WFI.activeFieldDeg2} square degrees. The count is {WFI.activeFieldDeg2} ÷ {hubbleDeg2.toFixed(5)} = {n.fieldRatio.toFixed(1)}. These sums are this page’s own.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Stated by NASA:</em> Roman’s field, “0.8 deg × 0.4 deg (0.281 deg², excluding gaps)”, its 18 detectors of 4,096 × 4,096 pixels at 0.11 arcsecond per pixel (NASA’s Wide Field Instrument technical sheet), and the Moon’s width. <em>Stated by STScI:</em> Hubble’s infrared camera’s field, 136 by 123 arcseconds (the Hubble handbook). <em>Calculated here:</em> the areas, the count, the detector size, the grid and the Moon’s area; no page read states this count in this form. <em>Drawn here:</em> the box, the grid, the layout of the detectors and the disc, to one scale. <em>Imagined:</em> your own white guess. These pages were read on 23 December 2026 through a tool that summarises pages.
        </>
      }
    />
  )
}


// ---- Picture 2: how many times more pixels does Roman's camera have? ----
const P2_H = 960
const SQ = 10 // one square, in pixels
const PITCH = 12
const COLS = 20
const P2_AXIS_Y = 600
const PX_LOG_MAX = Math.log10(3000)
const xOfPx = (times: number) => AXIS_X + (Math.log10(times) / PX_LOG_MAX) * AXIS_W
const PX_TICKS = [1, 3, 10, 30, 100, 300, 1000, 3000]
const B_TOP = 720

function SquareBlock({ x, y, count, stroke, fill, fillOpacity = 0.55, dashed = false }: { x: number; y: number; count: number; stroke: string; fill: string; fillOpacity?: number; dashed?: boolean }) {
  return (
    <g>
      {Array.from({ length: count }, (_, k) => (
        <rect key={k} x={x + (k % COLS) * PITCH} y={y + Math.floor(k / COLS) * PITCH} width={SQ} height={SQ} fill={dashed ? 'none' : fill} fillOpacity={fillOpacity} stroke={stroke} strokeWidth={dashed ? 1.6 : 0.8} />
      ))}
    </g>
  )
}

export function PicturePixels({ guessId }: { guessId: PixelChoiceId | null }) {
  const n = romanNumbers()
  const romanSquares = Math.round(n.romanPixels / 1e6)
  const hubbleSquares = Math.max(1, Math.round(n.hubblePixels / 1e6))
  const g = guessId === null ? null : pixelGuessSquares(guessId)
  const guess = guessId === null ? null : pixelGuessCount(guessId)
  const guessLabel = guessId === null ? '' : lowerFirst(PIXEL_CHOICES.find((c) => c.id === guessId)!.label)
  const guessX = guess === null ? 0 : xOfPx(guess)
  const boxW = 300
  const guessBoxX = Math.min(Math.max(guessX - boxW / 2, 20), P1_W - boxW - 20)
  const realX = xOfPx(n.pixelRatio)
  const A_Y = 96
  const romanX = 40
  const guessBlockX = 330
  const hubbleX = 640
  const romanPx = WFI.pixelScaleArcsec * 1000
  const hubblePx = HUBBLE_IR.pixelScaleArcsec * 1000
  return (
    <svg viewBox={`0 0 ${P1_W} ${P2_H}`} width="100%" style={svgStyle} role="img" aria-label="Picture 2: a block of squares for each camera, one square for each million pixels, a scale of how many times more pixels Roman's camera has with the real number, one Roman pixel and one Hubble pixel drawn large, and the learner's guess">
      <SvgLines x={20} y={24} lines={['Picture 2. How many times more pixels does Roman’s camera have?']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={42} lines={['Panel A: a block of squares for each camera, one square for each million pixels, then the same ratio on a scale. Panel B: one pixel of each camera.']} fill={MUTED_COLOR} size={10} />

      <SvgLines x={romanX} y={A_Y - 16} lines={[`Roman: ${romanSquares} squares`]} fill={CYAN} size={11} bold />
      <SquareBlock x={romanX} y={A_Y} count={romanSquares} stroke={CYAN} fill={CYAN} />
      <SvgLines x={romanX} y={A_Y + Math.ceil(romanSquares / COLS) * PITCH + 16} lines={[`${n.romanPixels.toLocaleString('en-US')} pixels (this page’s own sum)`]} fill={CYAN} size={10} />

      <SvgLines x={hubbleX} y={A_Y - 16} lines={['Hubble’s infrared camera:']} fill={AMBER} size={11} bold />
      <SquareBlock x={hubbleX} y={A_Y} count={hubbleSquares} stroke={AMBER} fill={AMBER} fillOpacity={0.9} />
      <SvgLines x={hubbleX + 20} y={A_Y + 9} lines={[`${hubbleSquares} square`]} fill={AMBER} size={11} bold />
      <SvgLines x={hubbleX} y={A_Y + 30} lines={[`${n.hubblePixels.toLocaleString('en-US')} pixels`, '(this page’s own sum)']} fill={AMBER} size={10} />

      {g !== null && (
        <g>
          <SvgLines x={guessBlockX} y={A_Y - 16} lines={[`Your guess: ${g.drawn} squares`]} fill={YOURS_COLOR} size={11} bold />
          <SquareBlock x={guessBlockX} y={A_Y} count={g.drawn} stroke={YOURS_COLOR} fill={YOURS_COLOR} dashed />
          <SvgLines x={guessBlockX} y={A_Y + Math.ceil(g.drawn / COLS) * PITCH + 16} lines={[g.exceeds ? `Your guess would be ${Math.round(g.squares).toLocaleString('en-US')} squares; the drawing stops at ${PIXEL_BLOCK_CAP}.` : `about ${Math.round(g.squares).toLocaleString('en-US')} squares’ worth of pixels`]} fill={YOURS_COLOR} size={10} bold />
        </g>
      )}

      {/* the ratio scale */}
      <line x1={AXIS_X} y1={P2_AXIS_Y} x2={AXIS_X + AXIS_W} y2={P2_AXIS_Y} stroke={MUTED_COLOR} strokeWidth={2} />
      {PX_TICKS.map((t) => (
        <g key={t}>
          <line x1={xOfPx(t)} y1={P2_AXIS_Y - 5} x2={xOfPx(t)} y2={P2_AXIS_Y + 5} stroke={MUTED_COLOR} strokeWidth={1.5} />
          <SvgLines x={xOfPx(t)} y={P2_AXIS_Y + 22} lines={[t.toLocaleString('en-US')]} fill={TEXT_COLOR} size={11} anchor="middle" />
        </g>
      ))}
      <SvgLines x={AXIS_X + AXIS_W / 2} y={P2_AXIS_Y + 44} lines={['Times as many pixels as Hubble’s infrared camera (a log scale)']} fill={MUTED_COLOR} size={10} anchor="middle" />
      <Diamond x={realX} y={P2_AXIS_Y + 8} fill={CYAN} />
      <line x1={realX} y1={P2_AXIS_Y + 18} x2={realX} y2={P2_AXIS_Y + 62} stroke={CYAN} strokeWidth={1.5} />
      <SvgLines x={realX} y={P2_AXIS_Y + 76} lines={[`Real: about ${roundedText(n.pixelRatio)} (${n.pixelRatio.toFixed(1)}), calculated here`]} fill={CYAN} size={11} bold anchor="middle" />
      {guess !== null && (
        <g>
          <line x1={guessX} y1={P2_AXIS_Y - 56} x2={guessX} y2={P2_AXIS_Y - 16} stroke={YOURS_COLOR} strokeWidth={4} />
          <polygon points={`${guessX - 11},${P2_AXIS_Y - 26} ${guessX + 11},${P2_AXIS_Y - 26} ${guessX},${P2_AXIS_Y - 8}`} fill={YOURS_COLOR} />
          <line x1={guessX} y1={P2_AXIS_Y - 56} x2={guessX} y2={P2_AXIS_Y - 74} stroke={YOURS_COLOR} strokeWidth={2} />
          <rect x={guessBoxX} y={P2_AXIS_Y - 122} width={boxW} height={48} rx={4} fill="#0b1020" stroke={YOURS_COLOR} strokeWidth={2.5} />
          <SvgLines x={guessBoxX + boxW / 2} y={P2_AXIS_Y - 104} lines={['YOUR GUESS (Prediction 2):', guessLabel]} fill={YOURS_COLOR} size={11} bold anchor="middle" />
        </g>
      )}

      {/* panel B: one pixel of each camera, drawn large and to one scale (it carries no guess) */}
      <line x1={20} y1={B_TOP - 22} x2={P1_W - 20} y2={B_TOP - 22} stroke="#334155" strokeWidth={1} />
      <SvgLines x={20} y={B_TOP} lines={['Panel B. One pixel of each camera, drawn large and to one scale']} fill={TEXT_COLOR} size={12} bold />
      <rect x={60} y={B_TOP + 30} width={romanPx} height={romanPx} fill={CYAN} fillOpacity={0.35} stroke={CYAN} strokeWidth={2} />
      <SvgLines x={60 + romanPx / 2} y={B_TOP + 30 + romanPx + 18} lines={[`One Roman pixel: ${WFI.pixelScaleArcsec}″ wide`]} fill={CYAN} size={11} bold anchor="middle" />
      <rect x={340} y={B_TOP + 30} width={hubblePx} height={hubblePx} fill={AMBER} fillOpacity={0.35} stroke={AMBER} strokeWidth={2} />
      <SvgLines x={340 + hubblePx / 2} y={B_TOP + 30 + hubblePx + 18} lines={[`One Hubble pixel: ${HUBBLE_IR.pixelScaleArcsec}″ wide`]} fill={AMBER} size={11} bold anchor="middle" />
      <SvgLines x={560} y={B_TOP + 60} lines={['In area, one Hubble pixel is', `${hubbleOverRomanPixelArea().toFixed(2)} times one Roman pixel`, '(this page’s own sum, from the rounded sizes)']} fill={TEXT_COLOR} size={11} />

      {/* legend */}
      <rect x={28} y={P2_H - 36} width={16} height={12} fill={CYAN} fillOpacity={0.5} stroke={CYAN} strokeWidth={1.5} />
      <SvgLines x={52} y={P2_H - 26} lines={['Roman’s pixels: one square for each million']} fill={TEXT_COLOR} size={10} />
      <rect x={380} y={P2_H - 36} width={16} height={12} fill={AMBER} fillOpacity={0.9} />
      <SvgLines x={404} y={P2_H - 26} lines={['Hubble’s pixels, to the same scale']} fill={TEXT_COLOR} size={10} />
    </svg>
  )
}

export function picturePixelsCaption(): ReactNode {
  const n = romanNumbers()
  const camPx = cameraPixels(WFI.detectors, WFI.pixelsPerSide)
  const lookFor: LookFor[] = [
    {
      look: 'the cyan block of squares, and the single amber square.',
      means: `each square stands for a million pixels. Roman’s camera is ${Math.round(n.romanPixels / 1e6)} squares, about ${Math.round(n.romanMegapixels)} megapixels; Hubble’s infrared camera is about one square, ${n.hubblePixels.toLocaleString('en-US')} pixels.`,
      matters: 'it is the number your second guess is about. Counting pixels is a way to count how many separate dots of the sky a camera can record in one picture.',
    },
    {
      look: 'the cyan diamond on the scale.',
      means: `the real ratio: ${n.pixelRatio.toFixed(1)}, about ${roundedText(n.pixelRatio)}. It is Roman’s ${camPx.toLocaleString('en-US')} pixels divided by Hubble’s ${n.hubblePixels.toLocaleString('en-US')}. It is close to the field ratio of Picture 1 (${n.fieldRatio.toFixed(1)}), but it is a different number: one counts pixels, the other counts area of sky.`,
      matters: 'one ratio counts dots and the other counts area of sky. Seeing them side by side is what the tutor’s questions come back to.',
    },
    {
      look: 'the two pixels in Panel B.',
      means: `one Roman pixel is ${WFI.pixelScaleArcsec} arcsecond across and one Hubble pixel ${HUBBLE_IR.pixelScaleArcsec}: Roman’s is a little smaller, so in area one Hubble pixel is ${hubbleOverRomanPixelArea().toFixed(2)} times one Roman pixel.`,
      matters: 'the two pixels are of similar size, Roman’s a little smaller. So the difference between the cameras is mostly in how many pixels there are, not in how big each one is.',
    },
    {
      look: 'your white arrow above the scale, and your white dashed block of squares.',
      means: 'your guess for Prediction 2, drawn in two ways: a marker at the number that you chose, and a dashed block with that many times Hubble’s squares. A different guess gives a different marker and a different block. The drawing stops at 600 squares; a larger guess says so.',
      matters: 'it lets you compare your guess with the real block of pixels at a glance. The tutor goes through it with you.',
    },
  ]
  return (
    <CaptionBlock
      title="Picture 2"
      intro="Each camera’s pixels as a block of squares, one square for each million pixels, and the ratio on a scale. Panel B shows one pixel of each camera, to one scale. The picture is the same for every learner; your guess does not change it."
      bullets={[
        <>
          <strong>The cyan block</strong> is Roman’s camera: one square for each million of its pixels, laid in rows of 20. <strong>The amber square</strong> is Hubble’s infrared camera, to the same scale. <strong>The dashed white block</strong> is your guess: your number of times as many squares as Hubble’s, with a label above it.
        </>,
        <>
          <strong>The line of numbers</strong> is how many times as many pixels, with each step a multiple of the one before. <strong>The cyan diamond</strong> is the real ratio. <strong>The white arrow and its YOUR GUESS box</strong> are your guess; they sit apart from the real marks, so that they never hide them.
        </>,
        <>
          <strong>Panel B</strong> draws one pixel of each camera very large, to one scale: <strong>cyan</strong> for Roman’s ({WFI.pixelScaleArcsec}″ wide) and <strong>amber</strong> for Hubble’s ({HUBBLE_IR.pixelScaleArcsec}″, rounded). An arcsecond is 1/3,600 of a degree. Panel B carries no guess, because it is the yardstick.
        </>,
      ]}
      worked={
        <>
          Roman’s camera has {WFI.detectors} detectors of {WFI.pixelsPerSide.toLocaleString('en-US')} × {WFI.pixelsPerSide.toLocaleString('en-US')} pixels: {WFI.detectors} × {WFI.pixelsPerSide.toLocaleString('en-US')} × {WFI.pixelsPerSide.toLocaleString('en-US')} = {camPx.toLocaleString('en-US')}. Hubble’s infrared camera has one detector of {HUBBLE_IR.pixelsPerSide.toLocaleString('en-US')} × {HUBBLE_IR.pixelsPerSide.toLocaleString('en-US')} light-sensitive pixels: {n.hubblePixels.toLocaleString('en-US')}. The ratio is {camPx.toLocaleString('en-US')} ÷ {n.hubblePixels.toLocaleString('en-US')} = {n.pixelRatio.toFixed(1)}. These sums are this page’s own.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Stated by NASA:</em> Roman’s 18 detectors of 4,096 × 4,096 pixels at 0.11 arcsecond per pixel (NASA’s Wide Field Instrument technical sheet); NASA says “300 megapixels” and JPL’s page 288, so this page’s own sum is shown. <em>Stated by STScI:</em> Hubble’s infrared camera’s detector, with 1,014 × 1,014 light-sensitive pixels (the Hubble handbook), and its pixel size of about 0.13 arcsecond, a rounded figure. <em>Calculated here:</em> both pixel counts, the ratio and the pixel areas. <em>Drawn here:</em> the squares and the pixels, to scale. <em>Imagined:</em> your own white guess. These pages were read on 23 December 2026 through a tool that summarises pages.
        </>
      }
    />
  )
}
