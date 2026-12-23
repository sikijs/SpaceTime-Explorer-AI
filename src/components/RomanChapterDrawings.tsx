import type { ReactNode } from 'react'
import {
  EUCLID_FIELD_DEG2,
  HUBBLE_IR,
  hubbleIrFieldDeg2,
  hubbleIrSidesDeg,
  nircamModuleSideDeg,
  romanFieldFromNumbers,
  TRIAL_START,
  trialLayout,
  trialReadout,
  type TrialCamera,
} from '../physics/romanChapter'
import { MOON_WIDTH_DEG, moonAreaDeg2 } from '../physics/euclidChapter'
import { CaptionBlock } from './BlackHoleGrowthPictures'
import { CYAN, MUTED_COLOR, SvgLines, svgStyle, TEXT_COLOR } from './ChandraChapterPictures'
import type { LookFor } from './WideBinariesExperiment'

// Our Eyes in Space, Chapter 8 (Roman), Part 2: Drawing A (the learner's camera's detectors in rows, beside Hubble's one detector, to one scale) and Drawing B (the full Moon, the learner's camera's picture, one Euclid
// picture, one Webb NIRCam module's picture and Hubble's infrared picture, to one scale). The settings are the learner's own trial values: they change these two drawings and nothing else, and the guesses change
// neither (CLAUDE.md §14). Wording is Claude's DRAFT of 2026-12-23, for the owner's approval (CLAUDE.md §28.1). Every number comes from the physics module (CLAUDE.md §9).

const AMBER = '#f59e0b'
const W = 920
const num = (x: number, digits = 3) => Number(x.toPrecision(digits)).toLocaleString('en-US', { maximumFractionDigits: 6 })

// ---- Drawing A ----
const A_SCALE = 330 // pixels per degree
const A_H = 470

export function DrawingDetectors({ camera }: { camera: TrialCamera }) {
  const r = trialReadout(camera)
  const lay = trialLayout(camera.detectors)
  const side = r.detectorSideDeg * A_SCALE
  const hubbleSide = (HUBBLE_IR.pixelsPerSide * HUBBLE_IR.pixelScaleArcsec) / 3600 * A_SCALE
  const x0 = 40
  const y0 = 110
  const drawn = Math.max(side, 1.5)
  return (
    <svg viewBox={`0 0 ${W} ${A_H}`} width="100%" style={svgStyle} role="img" aria-label="Drawing A: the detectors of the learner's trial camera laid out in rows beside Hubble's single infrared detector, to one scale, with the camera's pixels, field and number of Hubble pictures">
      <SvgLines x={20} y={24} lines={['Drawing A. Your camera’s detectors beside Hubble’s one detector']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={42} lines={['Your trial values, not a real camera. Both are drawn to one scale (the same number of pixels on the page for each degree of sky).']} fill={MUTED_COLOR} size={10} />
      <SvgLines x={x0} y={y0 - 14} lines={[`Your camera: ${camera.detectors} detector${camera.detectors === 1 ? '' : 's'}, each ${camera.pixelsPerSide.toLocaleString('en-US')} × ${camera.pixelsPerSide.toLocaleString('en-US')} pixels of ${camera.pixelScaleArcsec}″`]} fill={CYAN} size={11} bold />
      {Array.from({ length: camera.detectors }, (_, k) => (
        <rect key={k} x={x0 + (k % lay.columns) * (drawn + 3)} y={y0 + Math.floor(k / lay.columns) * (drawn + 3)} width={drawn} height={drawn} fill={CYAN} fillOpacity={0.2} stroke={CYAN} strokeWidth={1.5} />
      ))}
      <SvgLines x={x0 + lay.columns * (drawn + 3) + 10} y={y0 + 12} lines={[`One detector sees ${num(r.detectorSideDeg, 3)}° (${num(r.detectorSideDeg * 3600, 4)}″) on a side`]} fill={CYAN} size={10} />
      <rect x={700} y={y0} width={Math.max(hubbleSide, 1.5)} height={Math.max(hubbleSide, 1.5)} fill={AMBER} fillOpacity={0.5} stroke={AMBER} strokeWidth={1.5} />
      <SvgLines x={700} y={y0 - 14} lines={['Hubble’s infrared camera:']} fill={AMBER} size={11} bold />
      <SvgLines x={700} y={y0 + Math.max(hubbleSide, 1.5) + 16} lines={['one detector of 1,014 × 1,014 pixels of 0.13″']} fill={AMBER} size={10} />
      <SvgLines x={x0} y={A_H - 118} lines={['(Detectors are laid in rows of at most six; the real camera’s detectors are arranged in an arch.)']} fill={MUTED_COLOR} size={10} />
      <SvgLines
        x={x0}
        y={A_H - 92}
        lines={[
          `Pixels in all: ${r.pixels.toLocaleString('en-US')} (${num(r.megapixels, 4)} megapixels), which is ${num(r.timesHubblePixels, 3)} times Hubble’s infrared camera’s.`,
          `Field of view: ${num(r.fieldDeg2, 4)} square degrees (${num(r.moons, 3)} full Moons’ worth of sky), which is ${num(r.timesRomanField, 3)} times Roman’s.`,
          `That is ${num(r.hubblePictures, 3)} pictures of Hubble’s infrared camera (${hubbleIrFieldDeg2().toFixed(5)} square degrees each).`,
        ]}
        fill={TEXT_COLOR}
        size={11}
        bold
      />
    </svg>
  )
}

export function drawingDetectorsCaption(): ReactNode {
  const start = trialReadout(TRIAL_START)
  const lookFor: LookFor[] = [
    {
      look: 'the cyan squares, and how they change when you move the three sliders.',
      means: `each square is one detector, drawn at its real size for your settings. The number of squares is the number of detectors. A square gets bigger with more pixels along its side and with a larger pixel size, because it sees ${num(start.detectorSideDeg, 3)}° at the start and the sky it sees is the pixels times the size of one.`,
      matters: 'the field of the whole camera is the sky seen by one detector, multiplied by the number of detectors. The drawing lets you see which of the three numbers changes it most.',
    },
    {
      look: 'the amber square on the right.',
      means: `Hubble’s infrared camera has one detector, which sees ${num((HUBBLE_IR.pixelsPerSide * HUBBLE_IR.pixelScaleArcsec) / 3600, 3)}° on a side (1,014 × 0.13″). It is drawn to the same scale as your squares.`,
      matters: 'it is the camera that the chapter’s question compares Roman with. Try “Hubble’s infrared camera” in the jump buttons: your drawing then becomes this one square.',
    },
    {
      look: 'the three lines of numbers at the bottom.',
      means: 'the pixels, the field and the number of Hubble pictures that your settings give, read from the same sums as Picture 1 and Picture 2.',
      matters: 'at the start they are Roman’s own numbers, so they match the real pictures above. Every change you make moves them, and none of it changes the real pictures or tables.',
    },
  ]
  return (
    <CaptionBlock
      title="Drawing A"
      intro="Your camera’s detectors as squares, beside Hubble’s one detector, to one scale. It changes when you move the sliders or press a jump button, and for nothing else."
      bullets={[
        <>
          <strong>Cyan squares</strong> are your camera’s detectors, in rows. <strong>The amber square</strong> is Hubble’s infrared detector. A detector is the flat chip that holds a camera’s pixels. An arcsecond (″) is 1/3,600 of a degree.
        </>,
        <>
          <strong>The labels</strong> name the camera in each case with its numbers. <strong>The three lines at the bottom</strong> give the results for your settings. A very small camera is drawn at least 1.5 pixels wide, so that it can be seen.
        </>,
      ]}
      worked={
        <>
          At the start (Roman’s camera) one detector sees 4,096 × 0.11″ = {num(start.detectorSideDeg * 3600, 4)}″ = {num(start.detectorSideDeg, 3)}° on a side. 18 detectors of that size see 18 × {num(start.detectorSideDeg, 4)}² = {num(start.fieldDeg2, 4)} square degrees. These sums are this page’s own.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Stated by NASA:</em> Roman’s 18 detectors, their pixels and their pixel size (NASA’s technical sheet). <em>Stated by STScI:</em> Hubble’s infrared detector and pixel size (the Hubble handbook). <em>Calculated here:</em> every other number in the drawing. <em>Drawn here:</em> the squares, to scale, and their rows. <em>Imagined:</em> your own settings. These pages were read on 23 December 2026 through a tool that summarises pages.
        </>
      }
    />
  )
}

// ---- Drawing B ----
const B_SCALE = 240
const B_H = 520

export function DrawingYardsticks({ camera }: { camera: TrialCamera }) {
  const r = trialReadout(camera)
  const moonR = (MOON_WIDTH_DEG / 2) * B_SCALE
  const mine = Math.sqrt(r.fieldDeg2) * B_SCALE
  const euclid = Math.sqrt(EUCLID_FIELD_DEG2) * B_SCALE
  const nircam = nircamModuleSideDeg() * B_SCALE
  const h = hubbleIrSidesDeg()
  const baseY = 330
  return (
    <svg viewBox={`0 0 ${W} ${B_H}`} width="100%" style={svgStyle} role="img" aria-label="Drawing B: the full Moon, the picture of the learner's trial camera, one Euclid picture, one Webb NIRCam module's picture and one Hubble infrared picture, to one scale">
      <SvgLines x={20} y={24} lines={['Drawing B. Your camera’s picture beside the full Moon and other telescopes’ pictures']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={42} lines={['Your trial values, not a real camera. All the shapes are drawn to one scale. Each picture is drawn as a square of the right area; real pictures are rectangles.']} fill={MUTED_COLOR} size={10} />
      <circle cx={30 + moonR} cy={baseY - moonR} r={moonR} fill="#9ca3af" fillOpacity={0.85} stroke="#cbd5e1" strokeWidth={1.5} />
      <SvgLines x={30 + moonR} y={baseY - moonR - 4} lines={['The full Moon', `${MOON_WIDTH_DEG}° across`]} fill="#ffffff" size={11} bold anchor="middle" />
      <rect x={30 + 2 * moonR + 30} y={baseY - mine} width={Math.max(mine, 1.5)} height={Math.max(mine, 1.5)} fill={CYAN} fillOpacity={0.3} stroke={CYAN} strokeWidth={2} />
      <SvgLines x={30 + 2 * moonR + 30} y={baseY + 18} lines={['Your camera’s picture', `${num(r.fieldDeg2, 4)} square degrees`]} fill={CYAN} size={11} bold />
      <rect x={30 + 2 * moonR + 60 + Math.max(mine, 1.5)} y={baseY - euclid} width={euclid} height={euclid} fill="#a78bfa" fillOpacity={0.25} stroke="#a78bfa" strokeWidth={2} />
      <SvgLines x={30 + 2 * moonR + 60 + Math.max(mine, 1.5)} y={baseY + 18} lines={['One Euclid picture', `${EUCLID_FIELD_DEG2} square degrees (ESA)`]} fill="#a78bfa" size={11} bold />
      <rect x={760} y={baseY - nircam} width={Math.max(nircam, 1.5)} height={Math.max(nircam, 1.5)} fill="#f472b6" stroke="#f472b6" strokeWidth={1} />
      <SvgLines x={700} y={baseY + 18} lines={['One Webb NIRCam module:', `2.2′ × 2.2′ (NASA)`]} fill="#f472b6" size={10} bold />
      <rect x={830} y={baseY - h.height * B_SCALE} width={h.width * B_SCALE} height={h.height * B_SCALE} fill={AMBER} stroke={AMBER} strokeWidth={1} />
      <SvgLines x={700} y={baseY + 44} lines={['One Hubble infrared picture:', `${HUBBLE_IR.widthArcsec}″ × ${HUBBLE_IR.heightArcsec}″`]} fill={AMBER} size={10} bold />
      <SvgLines
        x={30}
        y={B_H - 100}
        lines={[
          `Your camera’s picture is ${num(r.timesRomanField, 3)} times Roman’s picture, ${num(r.moons, 3)} full Moons’ worth of sky, and ${num(r.hubblePictures, 3)} Hubble infrared pictures.`,
          `One Euclid picture (${EUCLID_FIELD_DEG2} square degrees) is ${num(EUCLID_FIELD_DEG2 / moonAreaDeg2(), 3)} full Moons’ worth. Roman’s own picture is ${num(romanFieldFromNumbers(), 4)} square degrees.`,
        ]}
        fill={TEXT_COLOR}
        size={11}
        bold
      />
    </svg>
  )
}

export function drawingYardsticksCaption(): ReactNode {
  const start = trialReadout(TRIAL_START)
  const lookFor: LookFor[] = [
    {
      look: 'the cyan square, beside the grey Moon.',
      means: `your camera’s picture at the start is ${num(start.fieldDeg2, 4)} square degrees, about ${num(start.moons, 3)} full Moons’ worth of sky. With fewer detectors, fewer pixels or smaller pixels the square shrinks; with more or larger pixels it grows.`,
      matters: 'it turns a number of square degrees into something you can picture: a camera’s picture compared with the Moon in the sky.',
    },
    {
      look: 'the violet square (Euclid), the pink dot (Webb) and the amber dot (Hubble).',
      means: `one Euclid picture is ${EUCLID_FIELD_DEG2} square degrees (ESA, Chapter 7); one NIRCam module of Webb’s covers 2.2′ × 2.2′, which is ${num(nircamModuleSideDeg() ** 2, 3)} square degrees; one Hubble infrared picture is ${hubbleIrFieldDeg2().toFixed(5)}.`,
      matters: 'it puts Roman’s camera among the other cameras of this group, all to one scale, so you can see which pictures are wide and which are small.',
    },
    {
      look: 'the line of numbers at the bottom.',
      means: 'how your picture compares with Roman’s, with the Moon and with Hubble’s infrared picture.',
      matters: 'at the start every comparison is Roman’s own, so it matches the real pictures above. They move when you change a setting, and the real pictures do not.',
    },
  ]
  return (
    <CaptionBlock
      title="Drawing B"
      intro="Your camera’s picture, the full Moon and three other cameras’ pictures, to one scale. It changes when you move the sliders or press a jump button, and for nothing else."
      bullets={[
        <>
          <strong>The grey disc</strong> is the full Moon, {MOON_WIDTH_DEG}° across (NASA). <strong>The cyan square</strong> is your camera’s picture, drawn as a square of the same area. <strong>The violet square</strong> is one Euclid picture. <strong>The pink and amber dots</strong> are one Webb NIRCam module’s picture and one Hubble infrared picture; they are small, so their labels are written beside them.
        </>,
        <>
          <strong>Units:</strong> a degree is 1/360 of a circle all the way round; an arcminute (′) is 1/60 of a degree; an arcsecond (″) is 1/3,600 of a degree; a square degree is a patch one degree by one degree.
        </>,
      ]}
      worked={
        <>
          The Moon’s disc covers π × (0.5 ÷ 2)² = {moonAreaDeg2().toFixed(3)} square degrees. Roman’s picture of {num(start.fieldDeg2, 4)} ÷ {moonAreaDeg2().toFixed(3)} = {num(start.moons, 3)} Moons’ worth. A square of the same area as your picture has a side of the square root of {num(start.fieldDeg2, 4)} = {num(Math.sqrt(start.fieldDeg2), 3)}°. These sums are this page’s own.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Stated by NASA:</em> the Moon’s width and Webb’s NIRCam fields (NASA’s NIRCam page), and Roman’s numbers. <em>Stated by ESA:</em> Euclid’s picture (Chapter 7). <em>Stated by STScI:</em> Hubble’s infrared picture. <em>Calculated here:</em> the areas and the squares’ sides. <em>Drawn here:</em> every shape, to one scale; real pictures are rectangles and these are squares of the right area. <em>Imagined:</em> your own settings.
        </>
      }
    />
  )
}
