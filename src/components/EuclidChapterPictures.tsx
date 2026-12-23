import type { ReactNode } from 'react'
import {
  EUCLID_FIELD_ESA_DEG2,
  euclidNumbers,
  FIRST_RELEASE,
  MOON_CHOICES,
  moonAreaDeg2,
  moonGuessAreaDeg2,
  moonGuessCount,
  MOON_WIDTH_DEG,
  SHARE_CHOICES,
  shareGuessPercent,
  SKY_AREA_DEG2,
  SURVEY_AREA,
  squareSideDeg,
  type MoonChoiceId,
  type ShareChoiceId,
} from '../physics/euclidChapter'
import { CaptionBlock } from './BlackHoleGrowthPictures'
import { CYAN, Diamond, lowerFirst, MUTED_COLOR, SvgLines, svgStyle, TEXT_COLOR } from './ChandraChapterPictures'
import type { LookFor } from './WideBinariesExperiment'

// Our Eyes in Space, Chapter 7 (Euclid): ESA's labelled spacecraft infographic (introduction) and Picture 1 ("What share of the whole sky does the six-year survey cover?") with its caption.
// Spec: docs/experiments/our-eyes-in-space/chapter-07-euclid.md. All wording is Claude's DRAFT of 2026-12-23, for the owner's approval (CLAUDE.md §28.1).
// Every number drawn or written here is read from the physics module (CLAUDE.md §9); this file only draws it. Colours: cyan is the real value for this page, grey is a reference, and white is always the
// learner's guess (CLAUDE.md §14). The real marks sit on and below the axis and the guess above it, so that a guess close to the real value cannot hide it.

const YOURS_COLOR = '#ffffff'

export const ESA_TERMS_URL = 'https://www.esa.int/terms-and-conditions/terms-and-conditions-for-images-and-videos'
export const ESA_SPACECRAFT_URL = 'https://www.esa.int/ESA_Multimedia/Images/2023/05/Euclid_spacecraft'

/** A share in percent with as few digits as read well: 33.94 becomes "33.9 percent", 4.6 "4.61 percent", 100 "100 percent". */
export function percentOfSkyText(percent: number): string {
  return `${Number(percent.toPrecision(3)).toLocaleString('en-US', { maximumFractionDigits: 4 })} percent`
}

/** An area in square degrees: 41,252.96 becomes "41,253 square degrees", 0.5 "0.5 square degrees". */
export function squareDegreesText(deg2: number): string {
  const x = deg2 >= 100 ? Math.round(deg2) : Number(deg2.toPrecision(3))
  return `${x.toLocaleString('en-US', { maximumFractionDigits: 3 })} square degrees`
}

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

// ---- ESA's labelled infographic of the spacecraft (used unchanged, as downloaded) ----
export function EuclidDiagram() {
  return (
    <img
      src={`${import.meta.env.BASE_URL}images/our-eyes-euclid/euclid-spacecraft-8000.png`}
      width={8000}
      height={4500}
      loading="lazy"
      decoding="async"
      alt="ESA's labelled infographic of the Euclid spacecraft. A drawing of the spacecraft in the middle, with labels for the sunshield, the solar panels, the 1.2 metre telescope, the service module, and the instruments VIS and NISP; a list of its mass in orbit, two tonnes; and a small drawing of the spacecraft beside a person for scale."
      style={{ display: 'block', width: '100%', height: 'auto', borderRadius: '8px', border: '1px solid var(--border-color, #ccc)' }}
    />
  )
}

export function euclidDiagramCaption(): ReactNode {
  return (
    <>
      <strong>ESA’s labelled infographic of the Euclid spacecraft, shown as ESA made it.</strong> The picture was published on 16 May 2023, before the launch, which is why it says “will be”. Every word printed on it is ESA’s.{' '}
      <em>
        Image: ESA (acknowledgement: work performed by ATG under contract to ESA), “Euclid spacecraft”, 16 May 2023, licence “CC BY-SA 3.0 IGO or ESA Standard Licence”. Used unchanged and uncropped, as ESA offers it (one file, 8,000 × 4,500 pixels, 9.9 MB, which the page loads only when you scroll to it); the ESA logo that is part of it is ESA’s. See <ExternalLink href={ESA_SPACECRAFT_URL}>ESA’s page for the picture</ExternalLink> and <ExternalLink href={ESA_TERMS_URL}>ESA’s terms for images</ExternalLink>: free use “for educational, editorial or informational purposes”, with the credit always shown and no use that could imply ESA’s endorsement.
      </em>
      <br />
      <strong>How to read this diagram.</strong>
      <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.25rem' }}>
        <li>
          <strong>The large drawing in the middle</strong> is the spacecraft seen from its telescope end. <strong>Telescope, 1.2 m diameter:</strong> the round opening with the dark mirror inside it. <strong>Sunshield:</strong> the large flat panel behind it, which keeps the telescope and the instruments shaded from the Sun so that their temperature stays steady. <strong>Solar panels:</strong> the label points at the panel side of the spacecraft, which turns sunlight into power. <strong>Service module:</strong> the lower part, with “power distribution, attitude control, propulsion, telecommands, telemetry and data handling”. <strong>Instruments VIS and NISP:</strong> the two cameras. VIS is the VISible instrument and NISP is the Near-Infrared Spectrometer and Photometer.
        </li>
        <li>
          <strong>The text at the top</strong> says that Euclid is designed to give both “excellent quality imaging in the visible” and “spectroscopy and photometry in the near-infrared”, that VIS operates at −33 °C and NISP at −180 °C, and that its memory holds 4 terabits. <strong>The list on the left</strong> gives its mass in orbit, 2 tonnes: 800 kg for the payload module, 850 kg for the service module, 40 kg of balancing mass and 210 kg of propellant. <strong>The small drawing on the right</strong> shows the spacecraft beside a person, to give its size: 4.7 m tall and 3.7 m across.
        </li>
        <li>
          <strong>What it does not label:</strong> the infographic has no label for the “payload module” or for an antenna, and the pages of ESA that were read give two other sizes (4.5 m by 3.1 m, with the appendages stowed, and a launch mass of about 2,100 kg). This page takes no side.
        </li>
        <li>
          <strong>Not to scale and not a photograph.</strong> It is an illustration.
        </li>
      </ul>
      <strong>Where the real picture comes from.</strong> The drawing and its words are ESA’s; the descriptions above put them in plainer words and add nothing of this page’s own, except the sentence on what the picture does not label (this page’s own reading of the picture). Nothing in it is calculated by this page, and nothing in it is imagined by this page. ESA’s page was read on 23 December 2026 through a tool that summarises pages, and the picture was viewed.
    </>
  )
}

// ---- Picture 1: what share of the whole sky does the six-year survey cover? ----
export const P1_W = 920
const P1_H = 640
export const BOX_X = 110
export const BOX_W = 700
export const BOX_Y = 78
export const BOX_H = 200
const AXIS_X = 70
const AXIS_W = 780
const AXIS_Y = 470
const LOG_MIN = Math.log10(0.5)
const LOG_MAX = 2 // 100 percent
const xOf = (percent: number) => AXIS_X + ((Math.log10(percent) - LOG_MIN) / (LOG_MAX - LOG_MIN)) * AXIS_W

const PERCENT_TICKS: { p: number; label: string }[] = [
  { p: 0.5, label: '0.5' },
  { p: 1, label: '1' },
  { p: 2, label: '2' },
  { p: 5, label: '5' },
  { p: 10, label: '10' },
  { p: 20, label: '20' },
  { p: 50, label: '50' },
  { p: 100, label: '100' },
]

export function PictureSurveyShare({ guessId }: { guessId: ShareChoiceId | null }) {
  const n = euclidNumbers()
  const guess = guessId === null ? null : shareGuessPercent(guessId)
  const guessLabel = guessId === null ? '' : lowerFirst(SHARE_CHOICES.find((c) => c.id === guessId)!.label)
  const guessX = guess === null ? 0 : xOf(guess)
  const boxW = 330
  const guessBoxX = Math.min(Math.max(guessX - boxW / 2, 20), P1_W - boxW - 20)
  const realX = xOf(n.surveyPercent)
  const realPatchW = BOX_W * (n.surveyPercent / 100)
  const guessPatchW = guess === null ? 0 : BOX_W * (guess / 100)
  const thirdX = xOf(100 / 3)
  return (
    <svg viewBox={`0 0 ${P1_W} ${P1_H}`} width="100%" style={svgStyle} role="img" aria-label="Picture 1: a box that stands for the whole sky with a patch of the area of Euclid's six-year survey inside it, a percent scale from 0.5 to 100 with the real share, a mark at one third for comparison, and the learner's guess">
      <SvgLines x={20} y={24} lines={['Picture 1. What share of the whole sky does Euclid’s six-year survey cover?']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={42} lines={['Above: the whole sky as a box, and the survey as a patch of the right area in it. Below: the same share on a scale in percent (each step is a multiple, not an equal amount: a log scale).']} fill={MUTED_COLOR} size={10} />

      {/* the whole sky as an equal-area box, and the survey as a patch of the right area */}
      <rect x={BOX_X} y={BOX_Y} width={BOX_W} height={BOX_H} fill="#0b1630" stroke={MUTED_COLOR} strokeWidth={1.5} />
      <rect x={BOX_X} y={BOX_Y} width={realPatchW} height={BOX_H} fill={CYAN} fillOpacity={0.35} stroke={CYAN} strokeWidth={2} />
      <SvgLines x={BOX_X + realPatchW / 2} y={BOX_Y + BOX_H / 2 - 4} lines={['The six-year survey', `${SURVEY_AREA.paper.toLocaleString('en-US')} square degrees`, '(a patch of the right area,', 'not its real shape)']} fill={TEXT_COLOR} size={10} bold anchor="middle" />
      <SvgLines x={BOX_X + BOX_W} y={BOX_Y + BOX_H + 16} lines={[`The whole sky: ${Math.round(SKY_AREA_DEG2).toLocaleString('en-US')} square degrees (this page’s own sum), drawn as a box of equal area`]} fill={MUTED_COLOR} size={10} bold anchor="end" />
      {guess !== null && (
        <g>
          <rect x={BOX_X + BOX_W - guessPatchW} y={BOX_Y + 6} width={guessPatchW} height={BOX_H - 12} fill="none" stroke={YOURS_COLOR} strokeWidth={3} strokeDasharray="8 5" />
          <SvgLines x={BOX_X + BOX_W - guessPatchW / 2} y={BOX_Y + 24} lines={['your guess']} fill={YOURS_COLOR} size={10} bold anchor="middle" />
        </g>
      )}

      {/* the percent axis */}
      <line x1={AXIS_X} y1={AXIS_Y} x2={AXIS_X + AXIS_W} y2={AXIS_Y} stroke={MUTED_COLOR} strokeWidth={2} />
      {PERCENT_TICKS.map((t) => (
        <g key={t.label}>
          <line x1={xOf(t.p)} y1={AXIS_Y - 6} x2={xOf(t.p)} y2={AXIS_Y + 6} stroke={MUTED_COLOR} />
          <SvgLines x={xOf(t.p)} y={AXIS_Y + 22} lines={[t.label]} fill={MUTED_COLOR} size={10} anchor="middle" />
        </g>
      ))}
      <SvgLines x={AXIS_X} y={AXIS_Y + 40} lines={['Share of the whole sky, in percent. More is to the right.']} fill={MUTED_COLOR} size={10} bold />

      {/* a reference: one third */}
      <line x1={thirdX} y1={AXIS_Y - 12} x2={thirdX} y2={AXIS_Y + 12} stroke="#94a3b8" strokeWidth={2} strokeDasharray="3 3" />
      <SvgLines x={thirdX + 12} y={AXIS_Y + 40} lines={['one third (a reference)']} fill={MUTED_COLOR} size={9.5} />

      {/* the real share, a diamond on the axis, joined to the patch by a dashed line */}
      <line x1={realX} y1={AXIS_Y + 8} x2={realX} y2={AXIS_Y + 62} stroke={CYAN} strokeWidth={1.5} strokeDasharray="3 3" />
      <Diamond x={realX} y={AXIS_Y} fill={CYAN} />
      <SvgLines x={realX - 6} y={AXIS_Y + 82} lines={['The planned survey covers', `${percentOfSkyText(n.surveyPercent)} of the whole sky`, '(calculated here)']} fill={CYAN} size={10.5} bold anchor="end" />

      {/* the learner's guess, above the axis, drawn after the real marks */}
      {guess !== null && (
        <g>
          <line x1={guessX} y1={AXIS_Y - 56} x2={guessX} y2={AXIS_Y - 16} stroke={YOURS_COLOR} strokeWidth={4} />
          <polygon points={`${guessX - 11},${AXIS_Y - 26} ${guessX + 11},${AXIS_Y - 26} ${guessX},${AXIS_Y - 8}`} fill={YOURS_COLOR} />
          <line x1={guessX} y1={AXIS_Y - 56} x2={guessX} y2={AXIS_Y - 74} stroke={YOURS_COLOR} strokeWidth={2} />
          <rect x={guessBoxX} y={AXIS_Y - 122} width={boxW} height={48} rx={4} fill="#0b1020" stroke={YOURS_COLOR} strokeWidth={2.5} />
          <SvgLines x={guessBoxX + boxW / 2} y={AXIS_Y - 104} lines={['YOUR GUESS (Prediction 1):', `${guessLabel} of the whole sky`]} fill={YOURS_COLOR} size={11} bold anchor="middle" />
        </g>
      )}

      {/* legend */}
      <rect x={28} y={P1_H - 32} width={16} height={12} fill={CYAN} fillOpacity={0.35} stroke={CYAN} strokeWidth={1.5} />
      <SvgLines x={52} y={P1_H - 22} lines={['The real survey area, as a patch (area calculated here)']} fill={TEXT_COLOR} size={10} />
      <Diamond x={380} y={P1_H - 26} fill={CYAN} />
      <SvgLines x={396} y={P1_H - 22} lines={['Its share on the scale']} fill={TEXT_COLOR} size={10} />
      <polygon points={`${560 - 8},${P1_H - 34} ${560 + 8},${P1_H - 34} ${560},${P1_H - 18}`} fill={YOURS_COLOR} />
      <SvgLines x={576} y={P1_H - 22} lines={['Your guess (a marker, and a dashed patch of that share)']} fill={TEXT_COLOR} size={10} />
    </svg>
  )
}

// ---- The caption ("How to read Picture 1"), Claude's DRAFT of 2026-12-23 ----
export function pictureSurveyShareCaption(): ReactNode {
  const n = euclidNumbers()
  const lookFor: LookFor[] = [
    {
      look: 'the cyan patch inside the box, and how much of the box it takes up.',
      means: `the box stands for the whole sky, ${Math.round(SKY_AREA_DEG2).toLocaleString('en-US')} square degrees, and the cyan patch for the ${SURVEY_AREA.paper.toLocaleString('en-US')} square degrees that Euclid is planned to photograph in six years. The patch takes up ${percentOfSkyText(n.surveyPercent)} of the box: a little over a third.`,
      matters: 'it is the number your first guess is about. A third of the whole sky is a very large map for one telescope to make, and it is why the survey takes six years.',
    },
    {
      look: 'the cyan diamond on the scale, and the grey dashed mark for one third.',
      means: `the diamond sits at ${percentOfSkyText(n.surveyPercent)}, just to the right of the mark for one third, which is 33.3 percent. ESA says the survey covers “more than a third of the sky”, and the planned area gives a little more than a third.`,
      matters: 'it shows the share is a number on a scale and not only a word. With ESA’s older figure of 15,000 square degrees the share would be a little larger still.',
    },
    {
      look: 'the shape of the patch, and the shape of the box.',
      means: 'both are only rectangles. The patch is drawn so that its area, as a share of the box’s area, is right; it does not show where in the sky the survey lies, and the box is not a map of the sky.',
      matters: 'you can compare areas by eye, which is what the picture is for. The real footprint of the survey is not on a page read as a number and is not modelled here.',
    },
    {
      look: 'your white arrow above the scale, and your white dashed patch in the box.',
      means: 'your guess for Prediction 1, drawn in two ways: a marker at the share that you chose, and a patch of that share of the box, drawn from the right-hand side so that it does not hide the real patch. A different guess gives a different marker and a different patch.',
      matters: 'it lets you compare your guess with the real share at a glance. The tutor goes through it with you.',
    },
  ]
  return (
    <CaptionBlock
      title="Picture 1"
      intro="The whole sky as a box, and the part of it that Euclid is planned to photograph in six years. Above is a box with a patch; below is a scale in percent. The picture is the same for every learner; your guess does not change it."
      bullets={[
        <>
          <strong>The large box</strong> stands for the whole sky, all the way round, as one box of the same area. A square degree is a patch of sky one degree by one degree; the full Moon is about {MOON_WIDTH_DEG} of a degree across. <strong>The cyan patch</strong> is the area of Euclid’s six-year survey, {SURVEY_AREA.paper.toLocaleString('en-US')} square degrees, drawn as a patch of the right share of the box.
        </>,
        <>
          <strong>The line of numbers</strong> is the share of the whole sky, in percent, with each step a multiple of the one before. <strong>The cyan diamond</strong> is the real share. <strong>The grey dashed mark</strong> is one third, for comparison. <strong>The white arrow and its YOUR GUESS box</strong> are your guess, and <strong>the white dashed patch in the box</strong> is a patch of the share you chose. They sit apart from the real marks, so that they never hide them.
        </>,
      ]}
      worked={
        <>
          The share is the survey’s area divided by the whole sky’s area. {SURVEY_AREA.paper.toLocaleString('en-US')} ÷ {Math.round(SKY_AREA_DEG2).toLocaleString('en-US')} = {(n.surveyPercent / 100).toFixed(4)}, which is {percentOfSkyText(n.surveyPercent)}. The whole sky’s area is this page’s own sum from geometry: a sphere has 4π steradians, and one steradian is (180 ÷ π)² square degrees, so 4π × (180 ÷ π)² = {Math.round(SKY_AREA_DEG2).toLocaleString('en-US')}. No official page that was read states it.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Stated by ESA and the discovery team:</em> that the survey covers “more than a third of the sky” (ESA), its planned area of about {SURVEY_AREA.paper.toLocaleString('en-US')} square degrees (the overview paper, Mellier and others, arXiv:2405.13491; ESA’s older pre-launch page says {SURVEY_AREA.esaPreLaunch.toLocaleString('en-US')}), and the six years (ESA). <em>Stated by NASA:</em> the Moon’s width. <em>Calculated here:</em> the whole sky’s area and the share; no official page read gives them. <em>Imagined:</em> the shapes of the box and the patch, and your own white guess. These pages were read on 23 December 2026 through a tool that summarises pages.
        </>
      }
    />
  )
}


// ---- Picture 2: how many full Moons would cover the first big release, and how big is one Euclid picture beside the Moon? ----
const P2_H = 1010
const MOON_LOG_MIN = 0 // 1 Moon
const MOON_LOG_MAX = 6 // 1,000,000 Moons
const P2_AXIS_Y = 450
const xOfMoons = (moons: number) => AXIS_X + ((Math.log10(moons) - MOON_LOG_MIN) / (MOON_LOG_MAX - MOON_LOG_MIN)) * AXIS_W
const MOON_TICKS: { m: number; label: string }[] = [
  { m: 1, label: '1' },
  { m: 10, label: '10' },
  { m: 100, label: '100' },
  { m: 1000, label: '1,000' },
  { m: 10000, label: '10,000' },
  { m: 100000, label: '100,000' },
  { m: 1000000, label: '1,000,000' },
]
const B_TOP = 600 // panel B: its title
const DEG_PX = 280 // panel B: pixels per degree

export function PictureMoonCount({ guessId }: { guessId: MoonChoiceId | null }) {
  const n = euclidNumbers()
  const guess = guessId === null ? null : moonGuessCount(guessId)
  const guessLabel = guessId === null ? '' : lowerFirst(MOON_CHOICES.find((c) => c.id === guessId)!.label)
  const guessArea = guessId === null ? null : moonGuessAreaDeg2(guessId)
  const guessX = guess === null ? 0 : xOfMoons(guess)
  const boxW = 330
  const guessBoxX = Math.min(Math.max(guessX - boxW / 2, 20), P1_W - boxW - 20)
  const realX = xOfMoons(n.releaseMoons)
  const realPatchW = BOX_W * (n.releaseSharePercent / 100)
  const guessPatchW = guessArea === null ? 0 : BOX_W * (guessArea.areaDeg2 / SKY_AREA_DEG2)
  const moonDiameter = MOON_WIDTH_DEG * DEG_PX
  const sideDeg = squareSideDeg(EUCLID_FIELD_ESA_DEG2)
  const side = sideDeg * DEG_PX
  const squareX = 150
  const squareY = B_TOP + 70
  const moonCx = 560
  const moonCy = squareY + side / 2
  return (
    <svg viewBox={`0 0 ${P1_W} ${P2_H}`} width="100%" style={svgStyle} role="img" aria-label="Picture 2: panel A, a box that stands for the whole sky with a patch of the area of Euclid's first big release, and a scale of full Moons from 1 to 1,000,000 with the real count and the learner's guess; panel B, the full Moon beside one Euclid picture, drawn to one scale">
      <SvgLines x={20} y={24} lines={['Picture 2. How many full Moons would it take to cover the area of Euclid’s first big release?']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={42} lines={['Panel A: the whole sky as a box, the first release as a patch, and a scale of full Moons (a log scale). Panel B: the Moon beside one Euclid picture, to one scale.']} fill={MUTED_COLOR} size={10} />

      {/* panel A: the whole sky as an equal-area box, and the first release as a patch of the right area */}
      <rect x={BOX_X} y={BOX_Y} width={BOX_W} height={BOX_H} fill="#0b1630" stroke={MUTED_COLOR} strokeWidth={1.5} />
      <rect x={BOX_X} y={BOX_Y} width={Math.max(realPatchW, 2)} height={BOX_H} fill={CYAN} fillOpacity={0.35} stroke={CYAN} strokeWidth={2} />
      <SvgLines x={BOX_X} y={BOX_Y + BOX_H + 16} lines={[`The first big release: ${FIRST_RELEASE.areaDeg2.toLocaleString('en-US')} square degrees, ${percentOfSkyText(n.releaseSharePercent)} of the whole sky (calculated here)`]} fill={CYAN} size={10} bold />
      <SvgLines x={BOX_X + BOX_W} y={BOX_Y + BOX_H + 32} lines={[`The whole sky: ${Math.round(SKY_AREA_DEG2).toLocaleString('en-US')} square degrees, drawn as a box of equal area (the patch’s shape is not its real shape)`]} fill={MUTED_COLOR} size={10} anchor="end" />
      {guessArea !== null && (
        <g>
          <rect x={BOX_X + BOX_W - guessPatchW} y={BOX_Y + 6} width={guessPatchW} height={BOX_H - 12} fill="none" stroke={YOURS_COLOR} strokeWidth={3} strokeDasharray="8 5" />
          <line x1={BOX_X + BOX_W - guessPatchW / 2} y1={BOX_Y - 2} x2={BOX_X + BOX_W - guessPatchW / 2} y2={BOX_Y - 14} stroke={YOURS_COLOR} strokeWidth={2} />
          <SvgLines x={BOX_X + BOX_W - guessPatchW / 2} y={BOX_Y - 20} lines={[guessArea.exceeds ? 'your guess: more than the whole sky, so the whole box' : 'your guess’s area']} fill={YOURS_COLOR} size={10} bold anchor="end" />
        </g>
      )}

      {/* the scale of full Moons */}
      <line x1={AXIS_X} y1={P2_AXIS_Y} x2={AXIS_X + AXIS_W} y2={P2_AXIS_Y} stroke={MUTED_COLOR} strokeWidth={2} />
      {MOON_TICKS.map((t) => (
        <g key={t.label}>
          <line x1={xOfMoons(t.m)} y1={P2_AXIS_Y - 6} x2={xOfMoons(t.m)} y2={P2_AXIS_Y + 6} stroke={MUTED_COLOR} />
          <SvgLines x={xOfMoons(t.m)} y={P2_AXIS_Y + 22} lines={[t.label]} fill={MUTED_COLOR} size={10} anchor="middle" />
        </g>
      ))}
      <SvgLines x={AXIS_X} y={P2_AXIS_Y + 40} lines={['Number of full Moons, side by side, needed to cover the area. More is to the right.']} fill={MUTED_COLOR} size={10} bold />
      <line x1={realX} y1={P2_AXIS_Y + 8} x2={realX} y2={P2_AXIS_Y + 62} stroke={CYAN} strokeWidth={1.5} strokeDasharray="3 3" />
      <Diamond x={realX} y={P2_AXIS_Y} fill={CYAN} />
      <SvgLines x={realX - 6} y={P2_AXIS_Y + 82} lines={[`It takes about ${Math.round(n.releaseMoons).toLocaleString('en-US')} full Moons`, `(calculated here: ${FIRST_RELEASE.areaDeg2.toLocaleString('en-US')} ÷ ${moonAreaDeg2().toFixed(5)})`]} fill={CYAN} size={10.5} bold anchor="end" />

      {/* the learner's guess, above the scale, drawn after the real marks */}
      {guess !== null && (
        <g>
          <line x1={guessX} y1={P2_AXIS_Y - 56} x2={guessX} y2={P2_AXIS_Y - 16} stroke={YOURS_COLOR} strokeWidth={4} />
          <polygon points={`${guessX - 11},${P2_AXIS_Y - 26} ${guessX + 11},${P2_AXIS_Y - 26} ${guessX},${P2_AXIS_Y - 8}`} fill={YOURS_COLOR} />
          <line x1={guessX} y1={P2_AXIS_Y - 56} x2={guessX} y2={P2_AXIS_Y - 74} stroke={YOURS_COLOR} strokeWidth={2} />
          <rect x={guessBoxX} y={P2_AXIS_Y - 122} width={boxW} height={48} rx={4} fill="#0b1020" stroke={YOURS_COLOR} strokeWidth={2.5} />
          <SvgLines x={guessBoxX + boxW / 2} y={P2_AXIS_Y - 104} lines={['YOUR GUESS (Prediction 2):', guessLabel]} fill={YOURS_COLOR} size={11} bold anchor="middle" />
        </g>
      )}

      {/* panel B: one Euclid picture and the full Moon, to one scale (the yardstick; it carries no guess) */}
      <line x1={20} y1={B_TOP - 22} x2={P1_W - 20} y2={B_TOP - 22} stroke="#334155" strokeWidth={1} />
      <SvgLines x={20} y={B_TOP} lines={['Panel B. One Euclid picture beside the full Moon, to one scale']} fill={TEXT_COLOR} size={12} bold />
      <SvgLines x={20} y={B_TOP + 18} lines={[`Both are drawn at ${DEG_PX} pixels to the degree. This panel is the yardstick for panel A, so it carries no guess.`]} fill={MUTED_COLOR} size={9.5} />
      <rect x={squareX} y={squareY} width={side} height={side} fill={CYAN} fillOpacity={0.25} stroke={CYAN} strokeWidth={2} />
      <SvgLines x={squareX + side / 2} y={squareY + side / 2 - 4} lines={['One Euclid picture', `${EUCLID_FIELD_ESA_DEG2} square degrees (ESA)`, `a square ${sideDeg.toFixed(2)}° on a side`]} fill={TEXT_COLOR} size={10} bold anchor="middle" />
      <circle cx={moonCx} cy={moonCy} r={moonDiameter / 2} fill="#cbd5e1" fillOpacity={0.9} stroke="#e2e8f0" strokeWidth={2} />
      <SvgLines x={moonCx} y={moonCy + moonDiameter / 2 + 18} lines={['The full Moon', `${MOON_WIDTH_DEG}° across`, `${moonAreaDeg2().toFixed(3)} square degrees`]} fill={TEXT_COLOR} size={10} bold anchor="middle" />
      <SvgLines x={moonCx + moonDiameter / 2 + 24} y={moonCy - 14} lines={[`One Euclid picture is about`, `${n.oneFieldMoons.toFixed(2)} full Moons`, '(calculated here;', 'ESA says “2.5 full moons”)']} fill={CYAN} size={10.5} bold />

      {/* legend */}
      <rect x={28} y={P2_H - 32} width={16} height={12} fill={CYAN} fillOpacity={0.35} stroke={CYAN} strokeWidth={1.5} />
      <SvgLines x={52} y={P2_H - 22} lines={['The real area (calculated here)']} fill={TEXT_COLOR} size={10} />
      <Diamond x={290} y={P2_H - 26} fill={CYAN} />
      <SvgLines x={306} y={P2_H - 22} lines={['Its count of Moons on the scale']} fill={TEXT_COLOR} size={10} />
      <polygon points={`${530 - 8},${P2_H - 34} ${530 + 8},${P2_H - 34} ${530},${P2_H - 18}`} fill={YOURS_COLOR} />
      <SvgLines x={546} y={P2_H - 22} lines={['Your guess (a marker, and a dashed patch of that area)']} fill={TEXT_COLOR} size={10} />
    </svg>
  )
}

// ---- The caption ("How to read Picture 2"), Claude's DRAFT of 2026-12-23 ----
export function pictureMoonCountCaption(): ReactNode {
  const n = euclidNumbers()
  const moons = Math.round(n.releaseMoons).toLocaleString('en-US')
  const lookFor: LookFor[] = [
    {
      look: 'the cyan diamond on the scale of Moons, and the number beside it.',
      means: `the first big release covers ${FIRST_RELEASE.areaDeg2.toLocaleString('en-US')} square degrees, and a full Moon covers ${moonAreaDeg2().toFixed(3)} of one, so it takes about ${moons} full Moons, side by side, to cover it. ESA gives “9500 full Moons”, a little fewer, which is the same answer to within a few percent.`,
      matters: 'it is the number your second guess is about. It turns an area that is hard to picture into a number of something familiar.',
    },
    {
      look: 'the small cyan patch in the box, next to the large patch of Picture 1.',
      means: `the first release is ${percentOfSkyText(n.releaseSharePercent)} of the whole sky, only a sliver of the box, against the third of the sky that the whole six-year survey is planned to cover. ESA says the release is “14%” of the survey’s target; this page’s own sum for that is 13.6 percent.`,
      matters: 'the survey is a long job: what has been released so far is a small part of what is planned, and the map will grow.',
    },
    {
      look: 'the full Moon and the cyan square in panel B.',
      means: `the Moon is half a degree across and one Euclid picture is a square about ${squareSideDeg(EUCLID_FIELD_ESA_DEG2).toFixed(2)} degrees on a side, which holds about ${n.oneFieldMoons.toFixed(1)} Moons. ESA says “2.5 full moons”. So a single Euclid picture shows several Moons’ worth of sky at once.`,
      matters: 'it is the yardstick of panel A, and it shows how wide Euclid’s picture is next to something you have seen in the sky.',
    },
    {
      look: 'your white arrow on the scale, your white dashed patch in the box, and how they compare with the cyan marks.',
      means: 'your guess for Prediction 2, in two forms: a marker on the scale at the number of Moons you chose, and a patch whose area is that number of Moons, drawn from the right-hand side of the box so that it does not hide the real patch. A different guess gives a different marker and a different patch. A guess of more Moons than the whole sky holds is drawn as the whole box, and says so.',
      matters: 'it lets you compare your guess with the real count at a glance. The tutor goes through it with you.',
    },
  ]
  return (
    <CaptionBlock
      title="Picture 2"
      intro="The area of Euclid’s first big release, counted in full Moons. Panel A is a box for the whole sky with the release as a patch, and a scale of full Moons. Panel B is the Moon beside one Euclid picture, to one scale. The picture is the same for every learner; your guess does not change it."
      bullets={[
        <>
          <strong>Panel A, the box:</strong> the same box as in Picture 1, standing for the whole sky. <strong>The thin cyan patch</strong> is the first big release, {FIRST_RELEASE.areaDeg2.toLocaleString('en-US')} square degrees, drawn as a patch of the right share of the box. <strong>The scale below it</strong> counts full Moons, each step a multiple of the one before. <strong>The cyan diamond</strong> is the real count.
        </>,
        <>
          <strong>Panel B:</strong> <strong>the grey disc</strong> is the full Moon, half a degree across (NASA). <strong>The cyan square</strong> is one Euclid picture, drawn as a square of ESA’s {EUCLID_FIELD_ESA_DEG2} square degrees; the pages of ESA that were read give 0.787° × 0.709° and 0.763° × 0.722° for the two cameras, so the real picture is a rectangle a little different from the square.
        </>,
        <>
          <strong>The white marks</strong> are your guess for Prediction 2: <strong>the white arrow and its YOUR GUESS box on the scale</strong> and <strong>the white dashed patch in the box</strong>. Panel B has no guess, because it is the yardstick.
        </>,
      ]}
      worked={
        <>
          A full Moon is a disc half a degree across, so its area is π × (0.5 ÷ 2)² = {moonAreaDeg2().toFixed(5)} square degrees. The number of Moons is the area divided by one Moon’s area: {FIRST_RELEASE.areaDeg2.toLocaleString('en-US')} ÷ {moonAreaDeg2().toFixed(5)} = {moons}. One Euclid picture of {EUCLID_FIELD_ESA_DEG2} square degrees holds {EUCLID_FIELD_ESA_DEG2} ÷ {moonAreaDeg2().toFixed(5)} = {n.oneFieldMoons.toFixed(2)} Moons. These sums are this page’s own.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Stated by ESA:</em> the first release’s area, “around 1900 square degrees”, its “14%” of the target, and the comparisons “9500 full Moons” and “2.5 full moons” (one picture). <em>Stated by NASA:</em> the Moon’s width, “about half a degree”. <em>Calculated here:</em> the Moon’s area, the counts of Moons, and the whole sky’s area. <em>Drawn here:</em> the box, the patch, and the square, which is a simplification of the cameras’ real fields. <em>Imagined:</em> your own white guess. The papers of November 2026 give other area figures for the same release (1,975 plus 77, and 2,100 of which 1,900 is validated), which measure other things. These pages were read on 23 December 2026 through a tool that summarises pages.
        </>
      }
    />
  )
}
