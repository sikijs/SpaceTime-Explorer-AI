import type { ReactNode } from 'react'
import {
  arcsecToMicro,
  DISTANCE_SLIDER_PC,
  distanceReadout,
  FACTSHEET_PRECISION_MICRO_ARCSEC,
  GUESS_STAR_PARSEC,
  precisionReadout,
  PREDICTED_PARALLAX_ERRORS_MICRO_ARCSEC,
} from '../physics/gaiaChapter'
import { CaptionBlock } from './BlackHoleGrowthPictures'
import { CYAN, Diamond, MUTED_COLOR, svgStyle, SvgLines, TEXT_COLOR } from './ChandraChapterPictures'
import { PINK } from './ChandraChapterDrawings'
import { shiftText, shortShiftText } from './GaiaChapterPictures'
import type { LookFor } from './WideBinariesExperiment'

// Our Eyes in Space, Chapter 4 (Gaia), Part 2: Drawing A (Earth's orbit, the two views six months apart, and what the telescope sees, for a trial distance) and Drawing B (a ruler of shifts with a trial star's shift
// and a trial error on one scale), with their captions. Spec: docs/experiments/our-eyes-in-space/chapter-04-gaia.md. All wording is Claude's DRAFT of 2026-12-22, for the owner's approval (CLAUDE.md §28.1).
// Every number is read from the physics module (CLAUDE.md §9). Colours: pink is the learner's own trial setting (CLAUDE.md §14), cyan is a real figure, grey is a reference. No white: these drawings carry no guess.
// The ANGLES in Drawing A are drawn far bigger than they really are, so that they can be seen; the true numbers are written on the drawing.

const SUN = '#fde047'
const EARTH = '#60a5fa'

// How big the drawn angle is for a trial distance. A presentation mapping only: it is monotonic (a farther star is drawn with a smaller angle) and spans 30 degrees at the closest slider value to 1.5 degrees at the farthest.
const LOG_NEAR = Math.log10(DISTANCE_SLIDER_PC.min)
const LOG_FAR = Math.log10(DISTANCE_SLIDER_PC.max)
const HALF_ANGLE_NEAR_DEG = 30
const HALF_ANGLE_FAR_DEG = 1.5
/** The half-angle, in degrees, with which Drawing A draws a star at the given distance in parsecs. Exaggerated: the real angle is between 2 arcseconds and 10 microarcseconds. */
export function drawnHalfAngleDegrees(distanceParsec: number): number {
  const t = (Math.log10(distanceParsec) - LOG_NEAR) / (LOG_FAR - LOG_NEAR)
  return HALF_ANGLE_NEAR_DEG - t * (HALF_ANGLE_NEAR_DEG - HALF_ANGLE_FAR_DEG)
}

// ---- Drawing A: the two views, and what the telescope sees ----
const A_W = 920
const A_H = 610
const SUN_X = 235
const SUN_Y = 390
const ORBIT_R = 105
const TOP_Y = 110

export function DrawingViews({ distanceParsec }: { distanceParsec: number }) {
  const r = distanceReadout(distanceParsec)
  const half = drawnHalfAngleDegrees(distanceParsec)
  const tan = Math.tan((half * Math.PI) / 180)
  const h = ORBIT_R / tan // how high above the Sun the star would be, in this drawing
  const starVisible = h <= SUN_Y - TOP_Y - 20
  const endY = starVisible ? SUN_Y - h : TOP_Y
  const rise = SUN_Y - endY
  const endDx = starVisible ? ORBIT_R : rise * tan // how far each line has moved in towards the middle by the top (all the way, if the star is on the drawing)
  const ax = SUN_X - ORBIT_R
  const bx = SUN_X + ORBIT_R
  // the right-hand panel: the strip of far-away stars and the star's two apparent positions
  const frac = (half - HALF_ANGLE_FAR_DEG) / (HALF_ANGLE_NEAR_DEG - HALF_ANGLE_FAR_DEG)
  const sep = 10 + 170 * frac
  const cx = 690
  const cy = 240
  const background = [
    [520, 170],
    [575, 290],
    [640, 190],
    [745, 310],
    [820, 200],
    [850, 285],
    [600, 235],
    [790, 250],
  ]
  return (
    <svg viewBox={`0 0 ${A_W} ${A_H}`} width="100%" style={svgStyle} role="img" aria-label="Drawing A: Earth's orbit seen from above with two positions of Earth six months apart and the two lines of sight to a star at the distance you chose, drawn with an exaggerated angle, and beside it the strip of far-away stars with the star's two apparent positions">
      <SvgLines x={20} y={24} lines={['Drawing A. The two views of a star six months apart, for the distance you chose.']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={42} lines={['The angles are drawn much bigger than they really are, so that you can see them. The true numbers are written under each side.']} fill={MUTED_COLOR} size={10} />

      {/* left: Earth's orbit from above */}
      <SvgLines x={20} y={74} lines={['Left: Earth’s orbit seen from above (not to scale)']} fill={TEXT_COLOR} size={11} bold />
      <circle cx={SUN_X} cy={SUN_Y} r={ORBIT_R} fill="none" stroke={MUTED_COLOR} strokeWidth={1.5} strokeDasharray="5 4" />
      <circle cx={SUN_X} cy={SUN_Y} r={11} fill={SUN} stroke="#0b1020" strokeWidth={2} />
      <SvgLines x={SUN_X} y={SUN_Y + 30} lines={['Sun']} fill={SUN} size={10} bold anchor="middle" />
      <SvgLines x={SUN_X} y={SUN_Y + ORBIT_R + 22} lines={['Earth’s orbit']} fill={MUTED_COLOR} size={10} bold anchor="middle" />
      {/* the two lines of sight, in pink: the learner's trial star */}
      <line x1={ax} y1={SUN_Y} x2={ax + endDx} y2={endY} stroke={PINK} strokeWidth={2.5} />
      <line x1={bx} y1={SUN_Y} x2={bx - endDx} y2={endY} stroke={PINK} strokeWidth={2.5} />
      <line x1={SUN_X} y1={SUN_Y} x2={SUN_X} y2={endY} stroke={MUTED_COLOR} strokeWidth={1} strokeDasharray="3 4" />
      {starVisible ? (
        <g>
          <polygon points={`${SUN_X},${endY - 12} ${SUN_X + 11},${endY} ${SUN_X},${endY + 12} ${SUN_X - 11},${endY}`} fill={PINK} stroke="#0b1020" strokeWidth={2} />
          <SvgLines x={SUN_X + 20} y={endY + 4} lines={['Your trial star']} fill={PINK} size={10} bold />
        </g>
      ) : (
        <SvgLines x={SUN_X} y={TOP_Y - 12} lines={['… on to your trial star, far off the top of this drawing']} fill={PINK} size={10} bold anchor="middle" />
      )}
      <circle cx={ax} cy={SUN_Y} r={9} fill={EARTH} stroke="#0b1020" strokeWidth={2} />
      <circle cx={bx} cy={SUN_Y} r={9} fill={EARTH} stroke="#0b1020" strokeWidth={2} />
      <SvgLines x={ax - 16} y={SUN_Y + 4} lines={['Earth, view 1']} fill={EARTH} size={10} bold anchor="end" />
      <SvgLines x={bx + 16} y={SUN_Y - 2} lines={['Earth, view 2', '(six months later)']} fill={EARTH} size={10} bold />
      <SvgLines x={SUN_X} y={SUN_Y + ORBIT_R + 46} lines={[`True angle between the two lines of sight: ${shiftText(r.swingArcsec)}`, `(twice the star’s shift of ${shiftText(r.shiftArcsec)})`]} fill={PINK} size={10} bold anchor="middle" />

      {/* right: what the telescope sees */}
      <line x1={470} y1={60} x2={470} y2={A_H - 20} stroke={MUTED_COLOR} strokeWidth={1} strokeDasharray="2 4" />
      <SvgLines x={490} y={74} lines={['Right: what the telescope sees, against the far-away stars']} fill={TEXT_COLOR} size={11} bold />
      <rect x={490} y={110} width={410} height={250} rx={6} fill="#0f172a" stroke={MUTED_COLOR} strokeWidth={1} />
      {background.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={3} fill={MUTED_COLOR} />
      ))}
      <SvgLines x={500} y={128} lines={['Grey dots: far-away stars that do not seem to move']} fill={MUTED_COLOR} size={10} />
      <circle cx={cx - sep / 2} cy={cy} r={8} fill="none" stroke={PINK} strokeWidth={2.5} />
      <circle cx={cx + sep / 2} cy={cy} r={8} fill={PINK} stroke="#0b1020" strokeWidth={2} />
      <SvgLines x={cx - sep / 2} y={cy - 22} lines={['View 1']} fill={PINK} size={10} bold anchor="middle" />
      <SvgLines x={cx + sep / 2} y={cy - 22} lines={['View 2']} fill={PINK} size={10} bold anchor="middle" />
      <line x1={cx - sep / 2} y1={cy + 28} x2={cx + sep / 2} y2={cy + 28} stroke={PINK} strokeWidth={2} />
      <line x1={cx - sep / 2} y1={cy + 22} x2={cx - sep / 2} y2={cy + 34} stroke={PINK} strokeWidth={2} />
      <line x1={cx + sep / 2} y1={cy + 22} x2={cx + sep / 2} y2={cy + 34} stroke={PINK} strokeWidth={2} />
      <SvgLines x={cx} y={cy + 52} lines={['The star seems to jump by this much', '(drawn far bigger than it really is)']} fill={PINK} size={10} bold anchor="middle" />
      <SvgLines x={490} y={392} lines={[`True jump between the two views: ${shiftText(r.swingArcsec)}.`, `The parallax p, the star’s shift, is half of it: ${shiftText(r.shiftArcsec)}.`]} fill={PINK} size={11} bold />
      <SvgLines x={490} y={430} lines={[`Your trial star: ${Number(distanceParsec.toPrecision(3)).toLocaleString('en-US')} parsecs, ${Number(r.lightYears.toPrecision(3)).toLocaleString('en-US')} light-years.`]} fill={TEXT_COLOR} size={11} bold />

      {/* legend */}
      <circle cx={34} cy={A_H - 22} r={6} fill={EARTH} />
      <SvgLines x={46} y={A_H - 18} lines={['Earth']} fill={TEXT_COLOR} size={10} />
      <line x1={110} y1={A_H - 22} x2={134} y2={A_H - 22} stroke={PINK} strokeWidth={2.5} />
      <SvgLines x={142} y={A_H - 18} lines={['Your trial setting (the learner’s own, not a real star)']} fill={TEXT_COLOR} size={10} />
    </svg>
  )
}

export function drawingViewsCaption(): ReactNode {
  const near = distanceReadout(1.3)
  const mid = distanceReadout(GUESS_STAR_PARSEC)
  const far = distanceReadout(1000)
  const lookFor: LookFor[] = [
    {
      look: 'the two pink lines on the left, and how far apart they are at the top of the drawing.',
      means: 'they are the two lines of sight from Earth’s two positions to your trial star. For a nearby star they lean in sharply and meet in the drawing; for a far star they are almost parallel and the star is off the top of the page.',
      matters: 'the angle between the two lines is the whole of the measurement. The farther the star, the smaller the angle, until it is too small to tell from nothing.',
    },
    {
      look: 'the pink circles on the right, and how far apart they are.',
      means: `the star seems to jump against the grey dots between the two views. For a star at ${GUESS_STAR_PARSEC} parsecs the true jump is ${shiftText(mid.swingArcsec)}, and for one at 1,000 parsecs it is ${shiftText(far.swingArcsec)}, though both are drawn with a visible gap.`,
      matters: 'the grey dots are so far away that they stay put, so the star’s jump against them can be measured. The drawn gap follows your setting, but the real jump is always much smaller than the drawing shows.',
    },
    {
      look: 'the true numbers in pink under each side.',
      means: `the jump between the two views is twice the star’s shift p, because the two views are one astronomical unit on either side of the Sun. At ${GUESS_STAR_PARSEC} parsecs, p is ${shiftText(mid.shiftArcsec)} and the jump is ${shiftText(mid.swingArcsec)}.`,
      matters: 'this is the shift of Picture 1: p, the angle seen from the Sun’s side, which is half of the swing between the two Earth views.',
    },
  ]
  return (
    <CaptionBlock
      title="Drawing A"
      intro="A drawing that changes with the distance you choose. On the left is Earth’s orbit seen from above, with Earth at two places six months apart. On the right is what the telescope sees at each place. The angles are drawn far bigger than they really are, so that you can see them; the true numbers are written under each side."
      bullets={[
        <>
          <strong>The dashed circle</strong> is Earth’s orbit round the Sun (the yellow dot). <strong>The two blue dots</strong> are Earth in January and six months later, on opposite sides of the Sun. <strong>The two pink lines</strong> are the lines of sight from Earth to your trial star. <strong>The pink diamond</strong> is the star, when it is near enough to fit on the drawing.
        </>,
        <>
          <strong>On the right,</strong> <strong>the grey dots</strong> are far-away stars that do not seem to move. <strong>The hollow pink circle</strong> is where your star seems to be at view 1, and <strong>the filled pink circle</strong> where it seems to be at view 2. <strong>The pink bracket</strong> is the jump between them.
        </>,
        <>
          <strong>Why “twice”.</strong> The shift p of Picture 1 is the angle that the Earth–Sun distance would make at the star. The two views are on opposite sides of the Sun, so the jump between them is p on one side and p on the other, 2 × p in all. There is no white in this drawing, because it carries no guess.
        </>,
      ]}
      worked={
        <>
          For your trial star at {GUESS_STAR_PARSEC} parsecs: p = 1 ÷ {GUESS_STAR_PARSEC} = {mid.shiftArcsec} arcsecond, so the jump between the two views is 2 × {mid.shiftArcsec} = {mid.swingArcsec} arcsecond. For Proxima Centauri at {Number((1.3006).toPrecision(3))} parsecs: p is {Number(near.shiftArcsec.toPrecision(2))} arcsecond and the jump is {Number(near.swingArcsec.toPrecision(2))} arcsecond. For a star at 1,000 parsecs: p is {shiftText(far.shiftArcsec)} and the jump {shiftText(far.swingArcsec)}.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Stated by ESA:</em> Earth moves halfway round its orbit in six months, so the two views are on opposite sides of the Sun (ESA, “Parallax”). <em>Calculated here:</em> every number written on the drawing, from p = 1 ÷ distance in parsecs and the swing as twice p. <em>Imagined for the question:</em> the pink star, which is your own trial distance, and the size of the drawn angles and gaps, which are exaggerated so that you can see them and are not to scale. It does not say that any real star is like this.
        </>
      }
    />
  )
}

// ---- Drawing B: a ruler of shifts, with the trial star's shift and the trial error ----
const B_W = 920
const B_H = 520
const R_X = 90
const R_WIDTH = 740
const R_Y = 270
const RB_LOG_MIN = 0 // 1 microarcsecond
const RB_LOG_MAX = 7 // 10 arcseconds
const xOfMicro = (micro: number) => R_X + ((Math.log10(micro) - RB_LOG_MIN) / (RB_LOG_MAX - RB_LOG_MIN)) * R_WIDTH
const B_TICKS: { micro: number; label: string }[] = [
  { micro: 1, label: '1 µas' },
  { micro: 10, label: '10 µas' },
  { micro: 100, label: '100 µas' },
  { micro: 1e3, label: '1 mas' },
  { micro: 1e4, label: '10 mas' },
  { micro: 1e5, label: '100 mas' },
  { micro: 1e6, label: '1″' },
  { micro: 1e7, label: '10″' },
]

export function DrawingRuler({ distanceParsec, errorMicroArcsec }: { distanceParsec: number; errorMicroArcsec: number }) {
  const r = distanceReadout(distanceParsec)
  const p = precisionReadout(errorMicroArcsec, distanceParsec)
  const shiftMicro = r.shiftMicroArcsec
  const shiftX = xOfMicro(shiftMicro)
  const errX = xOfMicro(errorMicroArcsec)
  const gaiaX = xOfMicro(FACTSHEET_PRECISION_MICRO_ARCSEC)
  const errs = PREDICTED_PARALLAX_ERRORS_MICRO_ARCSEC
  const bandLo = xOfMicro(errs[0].dr4)
  const bandHi = xOfMicro(errs[errs.length - 1].dr4)
  const left = Math.min(shiftX, errX)
  const right = Math.max(shiftX, errX)
  const multiple = p.shiftOverError
  const multipleText = multiple >= 10 ? Math.round(multiple).toLocaleString('en-US') : Number(multiple.toPrecision(2)).toString()
  const percentText = p.percent >= 10 ? Math.round(p.percent).toLocaleString('en-US') : Number(p.percent.toPrecision(2)).toString()
  const shiftAnchor = shiftX > 600 ? 'end' : 'start'
  const errAnchor = errX > 600 ? 'end' : 'start'
  return (
    <svg viewBox={`0 0 ${B_W} ${B_H}`} width="100%" style={svgStyle} role="img" aria-label="Drawing B: a ruler of shifts from 1 microarcsecond to 10 arcseconds with the shift of the star at the distance you chose, the error you chose, Gaia's own 24 microarcseconds and ESA's predicted errors, and how many times bigger the shift is than the error">
      <SvgLines x={20} y={24} lines={['Drawing B. How big is the shift beside the error of the measurement?']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={42} lines={['One ruler of shifts: each step to the right is ten times bigger (a log scale). µas is a microarcsecond, mas a milliarcsecond, ″ an arcsecond.']} fill={MUTED_COLOR} size={10} />

      <line x1={R_X} y1={R_Y} x2={R_X + R_WIDTH} y2={R_Y} stroke={MUTED_COLOR} strokeWidth={2} />
      {B_TICKS.map((tk) => (
        <g key={tk.label}>
          <line x1={xOfMicro(tk.micro)} y1={R_Y - 6} x2={xOfMicro(tk.micro)} y2={R_Y + 6} stroke={MUTED_COLOR} />
          <SvgLines x={xOfMicro(tk.micro)} y={R_Y + 22} lines={[tk.label]} fill={MUTED_COLOR} size={10} anchor="middle" />
        </g>
      ))}

      {/* ESA's predicted errors: a grey-blue band (grey: a reference) */}
      <rect x={bandLo} y={R_Y - 7} width={bandHi - bandLo} height={14} fill="#64748b" fillOpacity={0.55} stroke={MUTED_COLOR} strokeWidth={1} />
      <line x1={(bandLo + bandHi) / 2} y1={R_Y + 30} x2={(bandLo + bandHi) / 2} y2={R_Y + 96} stroke={MUTED_COLOR} strokeWidth={1} strokeDasharray="3 3" />
      <SvgLines x={(bandLo + bandHi) / 2} y={R_Y + 110} lines={[`ESA’s predicted errors for Release 4: ${errs[0].dr4} to ${errs[errs.length - 1].dr4} µas`, '(predictions made before the release, not measured values)']} fill={TEXT_COLOR} size={10} bold anchor="middle" />
      {/* Gaia's smallest (cyan: a real figure) */}
      <line x1={gaiaX} y1={R_Y + 9} x2={gaiaX} y2={R_Y + 62} stroke={CYAN} strokeWidth={1.5} strokeDasharray="3 3" />
      <Diamond x={gaiaX} y={R_Y} fill={CYAN} />
      <SvgLines x={gaiaX - 8} y={R_Y + 76} lines={[`Gaia’s smallest: ${FACTSHEET_PRECISION_MICRO_ARCSEC} µas`, '(ESA factsheet, faint stars)']} fill={CYAN} size={10} bold anchor="end" />

      {/* the trial star's shift (pink diamond) and the trial error (pink bar) */}
      <line x1={shiftX} y1={R_Y - 9} x2={shiftX} y2={R_Y - 96} stroke={PINK} strokeWidth={1.5} strokeDasharray="3 3" />
      <Diamond x={shiftX} y={R_Y} fill={PINK} />
      <SvgLines x={shiftAnchor === 'end' ? shiftX - 8 : shiftX + 8} y={R_Y - 118} lines={['YOUR TRIAL STAR’S SHIFT:', `${Number(distanceParsec.toPrecision(3)).toLocaleString('en-US')} parsecs gives ${shortShiftText(r.shiftArcsec)}`]} fill={PINK} size={10.5} bold anchor={shiftAnchor} />
      <line x1={errX} y1={R_Y - 9} x2={errX} y2={R_Y - 164} stroke={PINK} strokeWidth={1.5} strokeDasharray="3 3" />
      <rect x={errX - 4} y={R_Y - 12} width={8} height={24} fill={PINK} stroke="#0b1020" strokeWidth={1.5} />
      <SvgLines x={errAnchor === 'end' ? errX - 8 : errX + 8} y={R_Y - 186} lines={['YOUR TRIAL ERROR:', `${Number(errorMicroArcsec.toPrecision(3))} µas`]} fill={PINK} size={10.5} bold anchor={errAnchor} />

      {/* the bracket that joins the error to the shift */}
      <line x1={left} y1={R_Y - 40} x2={right} y2={R_Y - 40} stroke={PINK} strokeWidth={2} />
      <line x1={left} y1={R_Y - 46} x2={left} y2={R_Y - 34} stroke={PINK} strokeWidth={2} />
      <line x1={right} y1={R_Y - 46} x2={right} y2={R_Y - 34} stroke={PINK} strokeWidth={2} />
      <SvgLines x={(left + right) / 2} y={R_Y - 52} lines={[`The shift is ${multipleText} times the error`]} fill={PINK} size={10.5} bold anchor="middle" />

      {/* the plain reading */}
      <SvgLines x={20} y={R_Y + 150} lines={[`The error is ${percentText} percent of the shift.`]} fill={PINK} size={12} bold />
      <SvgLines x={20} y={R_Y + 168} lines={[`(${Number(errorMicroArcsec.toPrecision(3))} µas ÷ ${(Math.round(arcsecToMicro(r.shiftArcsec) * 100) / 100).toLocaleString('en-US')} µas, the same ratio as the “times” above)`]} fill={MUTED_COLOR} size={10} />

      {/* legend */}
      <Diamond x={34} y={B_H - 26} fill={PINK} />
      <SvgLines x={50} y={B_H - 22} lines={['Your trial settings (not a real star)']} fill={TEXT_COLOR} size={10} />
      <Diamond x={300} y={B_H - 26} fill={CYAN} />
      <SvgLines x={316} y={B_H - 22} lines={['A real figure (ESA factsheet)']} fill={TEXT_COLOR} size={10} />
      <rect x={540} y={B_H - 33} width={22} height={12} fill="#64748b" fillOpacity={0.55} stroke={MUTED_COLOR} />
      <SvgLines x={570} y={B_H - 22} lines={['A reference, for scale']} fill={TEXT_COLOR} size={10} />
    </svg>
  )
}

export function drawingRulerCaption(): ReactNode {
  const a = precisionReadout(FACTSHEET_PRECISION_MICRO_ARCSEC, 10)
  const b = precisionReadout(FACTSHEET_PRECISION_MICRO_ARCSEC, 10_000)
  const lookFor: LookFor[] = [
    {
      look: 'the pink bracket between the pink diamond and the pink bar, and the words above it.',
      means: `the bracket is the gap between your trial star’s shift and your trial error, and the words say how many times the shift is bigger than the error. With the starting values, 24 µas against a star at ${GUESS_STAR_PARSEC} parsecs (100,000 µas), the shift is about ${Math.round(a.shiftOverError).toLocaleString('en-US')} times the error.`,
      matters: 'a measurement is only as good as the error is small beside the thing measured. The wider the gap, the more certain the distance.',
    },
    {
      look: 'the pink diamond as you slide the distance, and the pink bar as you slide the precision.',
      means: 'a farther star moves the diamond to the left, towards smaller shifts. A better precision (a smaller error) moves the bar to the left too. The line below says what the error is as a percent of the shift.',
      matters: `you can find, by trying, how the two settings trade off. At 24 µas, a star at 10,000 parsecs has a shift of ${Math.round(arcsecToMicro(distanceReadout(10_000).shiftArcsec))} µas, and the error is ${Number(b.percent.toPrecision(2))} percent of it.`,
    },
    {
      look: 'the cyan diamond and the grey-blue band.',
      means: 'the cyan diamond is Gaia’s smallest figure from ESA’s factsheet, and the band is ESA’s range of predicted errors for Release 4, from bright stars to the faintest.',
      matters: 'they are the real numbers to compare your trial values with. The band is a prediction made before the release, not a measured value.',
    },
  ]
  return (
    <CaptionBlock
      title="Drawing B"
      intro="The ruler of Picture 2, panel B, with your own two settings on it. Each step to the right is ten times a bigger shift. Nothing here is a guess, so there is no white."
      bullets={[
        <>
          <strong>The pink diamond and its YOUR TRIAL STAR’S SHIFT label</strong> are the shift of a star at the distance you chose. <strong>The pink bar and its YOUR TRIAL ERROR label</strong> are the precision you chose. <strong>The pink bracket</strong> joins them and says how many times the shift is the error.
        </>,
        <>
          <strong>The cyan diamond</strong> is Gaia’s smallest figure, 24 µas, from ESA’s factsheet. <strong>The grey-blue band</strong> is ESA’s predicted Release 4 errors, from 10 to 835 µas.
        </>,
        <>
          <strong>Units.</strong> A microarcsecond (µas) is a millionth of an arcsecond, a milliarcsecond (mas) a thousandth. The “percent” line is the error divided by the shift, times 100. This page names no cut-off for a good measurement.
        </>,
      ]}
      worked={
        <>
          A star at {GUESS_STAR_PARSEC} parsecs has a shift of 1 ÷ {GUESS_STAR_PARSEC} = {distanceReadout(GUESS_STAR_PARSEC).shiftArcsec} arcsecond = 100,000 µas. An error of 24 µas is 24 ÷ 100,000 = {Number(a.percent.toPrecision(2))} percent of that, and the shift is 100,000 ÷ 24 = about {Math.round(a.shiftOverError).toLocaleString('en-US')} times the error. A star at 10,000 parsecs has a shift of 100 µas, so the same 24 µas is {Number(b.percent.toPrecision(2))} percent of it.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Stated by ESA:</em> the 24 µas (the Gaia factsheet) and the predicted errors (ESA’s science-performance table, last updated in 2022, so predictions and not measured values). <em>Calculated here:</em> the shift from the distance, the percent and the “times”. <em>Imagined for the question:</em> the pink star’s distance and the pink error, which are your own trial values. They do not say that any real star or any real measurement is like this.
        </>
      }
    />
  )
}
