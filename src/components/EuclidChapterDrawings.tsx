import type { ReactNode } from 'react'
import {
  areaReadout,
  cameraReadout,
  EUCLID_FIELD_ABOUT_DEG2,
  EUCLID_FIELD_ESA_DEG2,
  EUCLID_PART_TWO_DEFAULTS,
  ESA_TIMES_HUBBLE,
  moonAreaDeg2,
  MOON_WIDTH_DEG,
  SKY_AREA_DEG2,
  squareSideDeg,
  type HubbleCamera,
} from '../physics/euclidChapter'
import { CaptionBlock } from './BlackHoleGrowthPictures'
import { CYAN, MUTED_COLOR, SvgLines, svgStyle, TEXT_COLOR } from './ChandraChapterPictures'
import { BOX_H, BOX_W, BOX_X, BOX_Y, P1_W, percentOfSkyText, squareDegreesText } from './EuclidChapterPictures'
import type { LookFor } from './WideBinariesExperiment'

// Our Eyes in Space, Chapter 7 (Euclid), Part 2: Drawing A (a trial area as a patch of the whole sky, with its share, its Moons and its pictures) and Drawing B (the full Moon, one Euclid picture and a chosen
// Hubble camera's picture, to one scale). The settings are the learner's own trial values: they change these two drawings and nothing else, and the guesses change neither (CLAUDE.md §14). Wording is Claude's DRAFT of
// 2026-12-23, for the owner's approval (CLAUDE.md §28.1). Every number comes from the physics module (§9).

const count = (x: number) => (x >= 100 ? Math.round(x) : Number(x.toPrecision(3))).toLocaleString('en-US', { maximumFractionDigits: 3 })

// ---- Drawing A ----
const A_H = 430

export function DrawingArea({ areaDeg2, camera }: { areaDeg2: number; camera: HubbleCamera['id'] }) {
  const r = areaReadout(areaDeg2, camera)
  const cam = cameraReadout(camera)
  const patchW = Math.max(BOX_W * (r.sharePercent / 100), 2)
  const tiny = BOX_W * (r.sharePercent / 100) < 2
  return (
    <svg viewBox={`0 0 ${P1_W} ${A_H}`} width="100%" style={svgStyle} role="img" aria-label="Drawing A: a box that stands for the whole sky with a patch of the learner's chosen area in it, and the share of the sky, the number of full Moons and the number of Euclid pictures and Hubble pictures that the area comes to">
      <SvgLines x={20} y={24} lines={['Drawing A. Your chosen area as a patch of the whole sky']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={42} lines={['Your trial values, not measured ones. The box is the whole sky as one box of equal area; the patch is your area, drawn as a patch of the right share.']} fill={MUTED_COLOR} size={10} />
      <rect x={BOX_X} y={BOX_Y} width={BOX_W} height={BOX_H} fill="#0b1630" stroke={MUTED_COLOR} strokeWidth={1.5} />
      <rect x={BOX_X} y={BOX_Y} width={patchW} height={BOX_H} fill={CYAN} fillOpacity={0.35} stroke={CYAN} strokeWidth={2} />
      <SvgLines x={BOX_X + BOX_W} y={BOX_Y + BOX_H + 16} lines={[`The whole sky: ${Math.round(SKY_AREA_DEG2).toLocaleString('en-US')} square degrees (this page’s own sum), drawn as a box of equal area`]} fill={MUTED_COLOR} size={10} bold anchor="end" />
      {tiny && <SvgLines x={BOX_X + 8} y={BOX_Y + BOX_H + 32} lines={['This patch is far less than a pixel wide, so it is drawn 2 pixels wide.']} fill={MUTED_COLOR} size={9.5} />}
      <SvgLines x={BOX_X} y={BOX_Y + BOX_H + 66} lines={[`Your area: ${squareDegreesText(r.areaDeg2)}`]} fill={CYAN} size={12} bold />
      <SvgLines
        x={BOX_X}
        y={BOX_Y + BOX_H + 90}
        lines={[
          `That is ${percentOfSkyText(r.sharePercent)} of the whole sky (calculated here).`,
          `It would take ${count(r.moons)} full Moons, side by side, to cover it (a Moon is ${moonAreaDeg2().toFixed(3)} square degrees).`,
          `It would take ${count(r.euclidPictures)} Euclid pictures of ${EUCLID_FIELD_ESA_DEG2} square degrees (with no overlap or gaps).`,
          `It would take ${count(r.hubblePictures)} pictures of Hubble’s ${cam.camera.name} camera (${cam.widthDeg.toFixed(3)}° by ${cam.heightDeg.toFixed(3)}°, ${cam.fieldDeg2.toFixed(6)} square degrees).`,
        ]}
        fill={TEXT_COLOR}
        size={11}
      />
    </svg>
  )
}

export function drawingAreaCaption(): ReactNode {
  const start = areaReadout(EUCLID_PART_TWO_DEFAULTS.areaDeg2, EUCLID_PART_TWO_DEFAULTS.camera)
  const whole = areaReadout(SKY_AREA_DEG2, EUCLID_PART_TWO_DEFAULTS.camera)
  const lookFor: LookFor[] = [
    {
      look: 'the patch in the box, and its share, as you slide the area up from one Euclid picture to the whole sky.',
      means: `the patch grows from a mark too thin to see to the whole box. At the whole sky, the share is ${percentOfSkyText(whole.sharePercent)} and the count of full Moons is about ${count(whole.moons)}.`,
      matters: 'it shows how large the sky is next to what a telescope can photograph at once, and why covering a third of it takes years.',
    },
    {
      look: 'the three counts under the box (full Moons, Euclid pictures, Hubble pictures), as you change the area or the camera.',
      means: `the same area is a few Moons, thousands of Euclid pictures, or a very large number of Hubble pictures. With the starting values, ${count(start.areaDeg2)} square degrees is about ${count(start.moons)} Moons, ${count(start.euclidPictures)} Euclid pictures and ${count(start.hubblePictures)} pictures of Hubble’s UVIS camera.`,
      matters: 'the size of one picture decides how many it takes. This is the idea of a survey, and the reason that a wide picture matters to a survey.',
    },
    {
      look: 'the counts when you change the Hubble camera, with the area the same.',
      means: 'the number of Hubble pictures changes with the camera, because the cameras’ fields differ, while the Moons and the Euclid pictures stay the same.',
      matters: 'ESA says Euclid’s picture is “270 times larger than Hubble’s field of view” without naming a camera, and this is where the camera matters: Drawing B shows the three fields to scale.',
    },
  ]
  return (
    <CaptionBlock
      title="Drawing A"
      intro="Your chosen area, shown as a patch of the whole sky, with what it comes to in three ways. It changes when you change the area or the camera."
      bullets={[
        <>
          <strong>The large box</strong> stands for the whole sky, as in Pictures 1 and 2. <strong>The cyan patch</strong> is your chosen area, drawn as a patch of the right share of the box. It is only a rectangle; it does not show where in the sky that area lies.
        </>,
        <>
          <strong>The lines under the box</strong> give the share of the sky, the number of full Moons, the number of Euclid pictures of {EUCLID_FIELD_ESA_DEG2} square degrees, and the number of pictures of the Hubble camera you chose, all counted as if the pictures fitted side by side with no overlap and no gaps.
        </>,
        <>
          <strong>No white marks.</strong> Your guesses from Part 1 are not drawn here, because this drawing follows your settings and your guesses are about the starting values only.
        </>,
      ]}
      worked={
        <>
          With the starting values, {count(start.areaDeg2)} square degrees is {count(start.areaDeg2)} ÷ 41,253 = {(start.sharePercent / 100).toFixed(4)} of the whole sky, which is {percentOfSkyText(start.sharePercent)}. It holds {count(start.areaDeg2)} ÷ {moonAreaDeg2().toFixed(5)} = {count(start.moons)} full Moons, {count(start.areaDeg2)} ÷ {EUCLID_FIELD_ESA_DEG2} = {count(start.euclidPictures)} Euclid pictures, and {count(start.areaDeg2)} ÷ 0.002025 = {count(start.hubblePictures)} pictures of the UVIS camera. These sums are this page’s own.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Stated by ESA:</em> the areas of the jump buttons (one picture, the quick release, the first big release, and the planned survey, with the paper’s 14,000 and ESA’s older 15,000). <em>Stated by STScI:</em> Hubble’s fields. <em>Calculated here:</em> every share and every count, and the whole sky’s area. <em>Imagined for the question:</em> any area that you choose with the slider. These are your own trial values and do not say that any real survey is like this.
        </>
      }
    />
  )
}

// ---- Drawing B ----
const B_H = 450
const DEG_PX = 280

export function DrawingFields({ camera }: { camera: HubbleCamera['id'] }) {
  const cam = cameraReadout(camera)
  const side = squareSideDeg(EUCLID_FIELD_ESA_DEG2) * DEG_PX
  const moonD = MOON_WIDTH_DEG * DEG_PX
  const hw = Math.max(cam.widthDeg * DEG_PX, 3)
  const hh = Math.max(cam.heightDeg * DEG_PX, 3)
  const baseY = 300
  const squareX = 70
  const moonCx = 380
  const hubbleX = 620
  return (
    <svg viewBox={`0 0 ${P1_W} ${B_H}`} width="100%" style={svgStyle} role="img" aria-label="Drawing B: one Euclid picture, the full Moon and a picture of the learner's chosen Hubble camera, drawn to one scale">
      <SvgLines x={20} y={24} lines={['Drawing B. One Euclid picture, the full Moon and one Hubble picture, to one scale']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={42} lines={[`Your trial camera, not a measured value. All three are drawn at ${DEG_PX} pixels to the degree, standing on one line.`]} fill={MUTED_COLOR} size={10} />
      <rect x={squareX} y={baseY - side} width={side} height={side} fill={CYAN} fillOpacity={0.25} stroke={CYAN} strokeWidth={2} />
      <SvgLines x={squareX + side / 2} y={baseY - side / 2 - 4} lines={['One Euclid picture', `${EUCLID_FIELD_ESA_DEG2} square degrees (ESA)`]} fill={TEXT_COLOR} size={10} bold anchor="middle" />
      <circle cx={moonCx} cy={baseY - moonD / 2} r={moonD / 2} fill="#cbd5e1" fillOpacity={0.9} stroke="#e2e8f0" strokeWidth={2} />
      <SvgLines x={moonCx} y={baseY + 18} lines={['The full Moon', `${MOON_WIDTH_DEG}° across`]} fill={TEXT_COLOR} size={10} bold anchor="middle" />
      <rect x={hubbleX} y={baseY - hh} width={hw} height={hh} fill="#f59e0b" fillOpacity={0.5} stroke="#f59e0b" strokeWidth={2} />
      <SvgLines x={hubbleX + hw + 14} y={baseY - hh - 40} lines={[`One picture of Hubble’s ${cam.camera.name} camera`, `${cam.camera.widthArcsec} by ${cam.camera.heightArcsec} arcseconds`, `= ${cam.widthDeg.toFixed(3)}° by ${cam.heightDeg.toFixed(3)}°`, `= ${cam.fieldDeg2.toFixed(6)} square degrees`]} fill="#f59e0b" size={10} bold />
      <SvgLines x={squareX} y={baseY + 18} lines={['A square', `${squareSideDeg(EUCLID_FIELD_ESA_DEG2).toFixed(2)}° on a side`]} fill={MUTED_COLOR} size={10} />
      <SvgLines
        x={20}
        y={B_H - 66}
        lines={[
          `Euclid’s picture is ${count(cam.ratioEsa)} times this camera’s (with ESA’s ${EUCLID_FIELD_ESA_DEG2} square degrees)`,
          `or ${count(cam.ratioAbout)} times (with about ${EUCLID_FIELD_ABOUT_DEG2} square degrees). ESA says “${ESA_TIMES_HUBBLE} times”, without naming a camera.`,
          'All calculated here.',
        ]}
        fill={CYAN}
        size={10.5}
        bold
      />
      <SvgLines x={20} y={B_H - 12} lines={['The Hubble picture is a small rectangle, a few pixels wide; the three shapes are to one scale.']} fill={MUTED_COLOR} size={9.5} />
    </svg>
  )
}

export function drawingFieldsCaption(): ReactNode {
  const u = cameraReadout('uvis')
  const lookFor: LookFor[] = [
    {
      look: 'the cyan square and the small amber rectangle, side by side.',
      means: `the square is one Euclid picture and the rectangle is one picture of the Hubble camera you chose. With the starting camera, UVIS, the rectangle is ${u.widthDeg.toFixed(3)}° on a side, against ${squareSideDeg(EUCLID_FIELD_ESA_DEG2).toFixed(2)}° for the square: Euclid’s picture is about ${count(u.ratioEsa)} to ${count(u.ratioAbout)} times as much sky.`,
      matters: 'it is the width of Euclid’s picture, drawn rather than said. A telescope with so wide a picture can lay a map down far faster than one with a narrow one.',
    },
    {
      look: 'the grey disc: the Moon, next to the amber rectangle.',
      means: 'the full Moon is about half a degree across, many times wider than a Hubble picture, and a little narrower than one Euclid picture. A Hubble picture holds only a small part of the Moon’s disc.',
      matters: 'it puts the two telescopes’ pictures next to something you can see in the sky.',
    },
    {
      look: 'the line at the bottom, as you change the camera.',
      means: 'the ratio changes with the camera, because the cameras’ fields differ. ESA’s “270 times larger than Hubble’s field of view” is reproduced by the UVIS camera if Euclid’s field is about 0.55 square degrees; no page read says which camera ESA meant.',
      matters: 'a ratio of fields is only as definite as the camera it is made with; this page shows all three so that you can see the range, and takes no side.',
    },
  ]
  return (
    <CaptionBlock
      title="Drawing B"
      intro="One Euclid picture, the full Moon and one picture of the Hubble camera you chose, all drawn to the same scale. It changes when you change the camera."
      bullets={[
        <>
          <strong>The cyan square</strong> is one Euclid picture, drawn as a square of ESA’s {EUCLID_FIELD_ESA_DEG2} square degrees. <strong>The grey disc</strong> is the full Moon, half a degree across (NASA). <strong>The amber rectangle</strong> is one picture of the Hubble camera you chose, with the size that STScI’s handbooks give in arcseconds, shown in degrees (an arcsecond is 1/3,600 of a degree).
        </>,
        <>
          <strong>The line at the bottom</strong> gives how many times Euclid’s picture is the camera’s, with ESA’s 0.5 square degrees and with about 0.55, beside ESA’s own “270 times”.
        </>,
      ]}
      worked={
        <>
          Hubble’s UVIS camera sees 162 by 162 arcseconds, which is 162 ÷ 3,600 = {u.widthDeg.toFixed(3)} degrees on a side, so its field is {u.widthDeg.toFixed(3)} × {u.heightDeg.toFixed(3)} = {u.fieldDeg2.toFixed(6)} square degrees. Euclid’s {EUCLID_FIELD_ESA_DEG2} square degrees is {EUCLID_FIELD_ESA_DEG2} ÷ {u.fieldDeg2.toFixed(6)} = {count(u.ratioEsa)} times as big, and about {EUCLID_FIELD_ABOUT_DEG2} square degrees is {count(u.ratioAbout)} times. Moon: π × 0.25² = {moonAreaDeg2().toFixed(3)} square degrees. These sums are this page’s own.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Stated by ESA:</em> Euclid’s field, {EUCLID_FIELD_ESA_DEG2} square degrees, and the “270 times”. <em>Stated by STScI:</em> the three cameras’ fields in arcseconds. <em>Stated by NASA:</em> the Moon’s width. <em>Calculated here:</em> the fields in degrees, the ratios and the Moon’s area. <em>Drawn here:</em> the Euclid picture as a square, which simplifies the cameras’ real fields. <em>Imagined for the question:</em> your choice of camera among the three. These are your own trial values and do not say that any real survey is like this.
        </>
      }
    />
  )
}

export { squareDegreesText }
